#!/usr/bin/env python3
"""Upload an .aab to Google Play and send the release for review.

    python3 tools/play-publish/publish.py PlayStoreThings/kids-quiz-1.0.16-18.aab \
        --notes PlayStoreThings/release-notes/1.0.16-18.txt [--track production] \
        [--rollout 0.2] [--listing es-419=PlayStoreThings/Languages/es-419 ...] [--dry-run]

--dry-run uploads into a draft edit, has Google validate it, then throws the
draft away: nothing is published.
--listing     also update the store page in these languages (see listing.py), in the same edit.
--hold        save only; needed after a rejection, when Google does not accept automatic review.
              Then press Send for review in Play Console > Publishing overview.
--also        put the same build on these tracks too (e.g. alpha internal), replacing what is
              there: Play's target-API check also counts old bundles left on testing tracks.
--rollout F  staged rollout to fraction F (0 < F < 1) instead of 100 %.

Key: a service-account JSON invited in Play Console (Users and permissions)
with "Release to production" for Kids Quiz. Looked for in $PLAY_PUBLISH_KEY,
else ~/keystores/kidsquiz/play-publisher.json. Never put it in the repo.

Notes file: blocks like <en-US> ... </en-US>, <hi-IN> ... </hi-IN>
(the same text you'd paste into Play Console), max 500 characters each.

Needs: pip install google-auth requests
"""
import argparse, os, re, sys
import requests
import listing
from google.oauth2 import service_account
from google.auth.transport.requests import Request

PKG = "com.mk.kidsquiz"
API = f"https://androidpublisher.googleapis.com/androidpublisher/v3/applications/{PKG}"
UPLOAD = f"https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/{PKG}"


def die(msg, r=None):
    if r is not None:
        msg += f"\nHTTP {r.status_code}: {r.text[:1500]}"
    sys.exit("ERROR: " + msg)


def read_notes(path):
    text = open(path, encoding="utf-8").read()
    notes = []
    for lang, body in re.findall(r"<([a-z]{2,3}(?:-[A-Z0-9]{2,3})?)>\s*(.*?)\s*</\1>", text, re.S):
        if len(body) > 500:
            die(f"release notes for {lang} are {len(body)} characters (max 500)")
        notes.append({"language": lang, "text": body})
    if not notes:
        die(f"no <lang>...</lang> blocks found in {path}")
    return notes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("aab")
    ap.add_argument("--notes", required=True)
    ap.add_argument("--track", default="production")
    ap.add_argument("--rollout", type=float)
    ap.add_argument("--listing", nargs="+", default=[], metavar="lang=folder")
    ap.add_argument("--also", nargs="+", default=[], metavar="track")
    ap.add_argument("--hold", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    key = os.environ.get("PLAY_PUBLISH_KEY") or os.path.expanduser("~/keystores/kidsquiz/play-publisher.json")
    if not os.path.isfile(key):
        die(f"service-account key not found: {key}")
    if a.rollout is not None and not 0 < a.rollout < 1:
        die("--rollout must be between 0 and 1 (e.g. 0.2 = 20 %)")
    hold = {"changesNotSentForReview": "true"} if a.hold else {}
    notes = read_notes(a.notes)
    pages = [(p.split("=", 1)[0], p.split("=", 1)[1]) + listing.read_listing(p.split("=", 1)[1]) for p in a.listing]

    cred = service_account.Credentials.from_service_account_file(
        key, scopes=["https://www.googleapis.com/auth/androidpublisher"])
    cred.refresh(Request())
    s = requests.Session()
    s.headers["Authorization"] = "Bearer " + cred.token

    r = s.post(f"{API}/edits")
    if not r.ok:
        die("could not open an edit (is the service account invited in Play Console?)", r)
    edit = r.json()["id"]
    print("edit", edit)
    try:
        print(f"uploading {a.aab} ({os.path.getsize(a.aab) / 1e6:.1f} MB) ...")
        with open(a.aab, "rb") as f:
            r = s.post(f"{UPLOAD}/edits/{edit}/bundles", params={"uploadType": "media"},
                       data=f, headers={"Content-Type": "application/octet-stream"}, timeout=900)
        if not r.ok:
            die("bundle upload failed", r)
        vc = r.json()["versionCode"]
        print("uploaded versionCode", vc)

        release = {"versionCodes": [str(vc)], "releaseNotes": notes,
                   "status": "inProgress" if a.rollout else "completed"}
        if a.rollout:
            release["userFraction"] = a.rollout
        r = s.put(f"{API}/edits/{edit}/tracks/{a.track}", json={"track": a.track, "releases": [release]})
        if not r.ok:
            die(f"could not set the {a.track} track", r)
        print(f"track {a.track}: versionCode {vc}, {release['status']}"
              + (f" {a.rollout:.0%}" if a.rollout else "") + ", notes: " + ", ".join(n["language"] for n in notes))

        for t in a.also:
            r = s.put(f"{API}/edits/{edit}/tracks/{t}", json={"track": t, "releases": [
                {"versionCodes": [str(vc)], "releaseNotes": notes, "status": "completed"}]})
            if not r.ok:
                die(f"could not set the {t} track", r)
            print(f"track {t}: versionCode {vc}, completed")

        for page in pages:
            listing.put(s, edit, *page)

        # after a rejection validate always fails ("cannot be sent for review automatically"); commit checks the same things
        r = None if a.hold and not a.dry_run else s.post(f"{API}/edits/{edit}:validate")
        if r is not None and not r.ok:
            die("Google rejected the release", r)
        if r is not None:
            print("validated OK")
        if a.dry_run:
            print("dry run: nothing published")
            return
        r = s.post(f"{API}/edits/{edit}:commit", params=hold)
        if not r.ok:
            kept, edit = edit, None      # keep the uploads: the commit can be tried again
            die(f"commit failed (edit {kept} kept)", r)
        edit = None
        print(f"DONE: versionCode {vc} " + ("saved. NOT in review yet: Play Console > Publishing overview > Send for review" if a.hold
              else f"sent to Google for review on the {a.track} track"))
    finally:
        if edit:
            s.delete(f"{API}/edits/{edit}")


if __name__ == "__main__":
    main()

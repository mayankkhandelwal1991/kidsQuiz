#!/usr/bin/env python3
"""Update the Google Play main store listing from PlayStoreThings/<folder>/LISTING.md.

    python3 tools/play-publish/listing.py en-US=PlayStoreThings/Default hi-IN=PlayStoreThings/Hindi [--dry-run]

For each language: app name, short and full description (the ``` blocks under
"## App name", "## Short description", "## Full description"), the feature
graphic (feature-graphic.png) and the phone screenshots (screenshots/*.png, in
name order) replace what is on Play. The TV banner too, on the pages that
have one. Icon, tablet pictures and TV screenshots are left alone.
Custom store listings can't be changed through Google's API (do them by hand).

Key: $PLAY_PUBLISH_KEY or ~/keystores/kidsquiz/play-publisher.json.
"""
import argparse, glob, os, re, sys
import requests
from google.oauth2 import service_account
from google.auth.transport.requests import Request

PKG = "com.mk.kidsquiz"
API = f"https://androidpublisher.googleapis.com/androidpublisher/v3/applications/{PKG}"
UPLOAD = f"https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/{PKG}"
TV_BANNER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../PlayStoreThings/TV/tv-banner-1280x720.png")
TV_LANGS = ("en-US", "hi-IN", "en-IN")   # the pages with their own TV pictures; the others show the en-US ones
LIMITS = {"title": 30, "shortDescription": 80, "fullDescription": 4000}


def die(msg, r=None):
    sys.exit("ERROR: " + msg + (f"\nHTTP {r.status_code}: {r.text[:1500]}" if r is not None else ""))


def read_listing(folder):
    md = open(os.path.join(folder, "LISTING.md"), encoding="utf-8").read()
    out = {}
    for key, head in [("title", "App name"), ("shortDescription", "Short description"), ("fullDescription", "Full description")]:
        m = re.search(r"^## " + head + r"[^\n]*\n+```\n(.*?)\n```", md, re.S | re.M)
        if not m:
            die(f"{folder}/LISTING.md: no ``` block under '## {head}'")
        out[key] = m.group(1).strip()
        if len(out[key]) > LIMITS[key]:
            die(f"{folder}: {key} is {len(out[key])} characters (max {LIMITS[key]})")
    shots = sorted(glob.glob(os.path.join(folder, "screenshots", "*.png")))
    fg = os.path.join(folder, "feature-graphic.png")
    if not shots or not os.path.isfile(fg):
        die(f"{folder}: needs feature-graphic.png and screenshots/*.png")
    return out, fg, shots


def put(s, edit, lang, folder, text, fg, shots):
    """One language of the store page inside an open edit."""
    r = s.put(f"{API}/edits/{edit}/listings/{lang}", json=dict(language=lang, **text))
    if not r.ok:
        die(f"{lang}: text update failed", r)
    print(f"{lang}: name '{text['title']}', short {len(text['shortDescription'])}, full {len(text['fullDescription'])} chars")
    kinds = [("featureGraphic", [fg]), ("phoneScreenshots", shots)]
    if lang in TV_LANGS and os.path.isfile(TV_BANNER):
        kinds.append(("tvBanner", [TV_BANNER]))
    for kind, files in kinds:
        r = s.delete(f"{API}/edits/{edit}/listings/{lang}/{kind}")
        if not r.ok:
            die(f"{lang}: could not clear {kind}", r)
        for f in files:
            with open(f, "rb") as fh:
                r = s.post(f"{UPLOAD}/edits/{edit}/listings/{lang}/{kind}", params={"uploadType": "media"},
                           data=fh, headers={"Content-Type": "image/png"}, timeout=300)
            if not r.ok:
                die(f"{lang}: upload of {f} failed", r)
        print(f"{lang}: {kind} <- {len(files)} file(s) from {folder}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pairs", nargs="+", help="lang=folder")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    todo = []
    for p in a.pairs:
        lang, folder = p.split("=", 1)
        todo.append((lang, folder) + read_listing(folder))

    key = os.environ.get("PLAY_PUBLISH_KEY") or os.path.expanduser("~/keystores/kidsquiz/play-publisher.json")
    cred = service_account.Credentials.from_service_account_file(key, scopes=["https://www.googleapis.com/auth/androidpublisher"])
    cred.refresh(Request())
    s = requests.Session()
    s.headers["Authorization"] = "Bearer " + cred.token
    r = s.post(f"{API}/edits")
    if not r.ok:
        die("could not open an edit", r)
    edit = r.json()["id"]
    try:
        for lang, folder, text, fg, shots in todo:
            put(s, edit, lang, folder, text, fg, shots)
        r = s.post(f"{API}/edits/{edit}:validate")
        if not r.ok:
            die("Google rejected the listing", r)
        print("validated OK")
        if a.dry_run:
            print("dry run: nothing changed on Play")
            return
        r = s.post(f"{API}/edits/{edit}:commit")
        if not r.ok:
            die("commit failed", r)
        edit = None
        print("DONE: listing saved and sent to Google")
    finally:
        if edit:
            s.delete(f"{API}/edits/{edit}")


if __name__ == "__main__":
    main()

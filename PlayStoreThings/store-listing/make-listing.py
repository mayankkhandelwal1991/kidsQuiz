#!/usr/bin/env python3
"""Make the Play Store graphics for the three listings (Dec 2026):

  PlayStoreThings/Default/   main listing, English          8 screenshots + feature graphic
  PlayStoreThings/Hindi/     Hindi translation (hi-IN)       8 screenshots + feature graphic
  PlayStoreThings/Change 1/  "Teachers" custom store listing 6 screenshots + feature graphic
  PlayStoreThings/TV/        Android TV banner 1280x720 (then run tools/make-android-icon.py for the app's banners)

  PlayStoreThings/Languages/<code>/     main-listing translations  } texts/<set>.txt
  PlayStoreThings/Countries/<country>/  custom listings by country } (sets: see LOC below, or 'all')

Pages: src/store.html?set=en|hi|teach&n=N and src/fg.html?set=...  (real app pages
in a phone frame). Needs the local web server and google-chrome:
  python3 PlayStoreThings/store-listing/make-listing.py [en,hi,teach,tv,tab]
  PlayStoreThings/Tablet/    10-inch tablet screenshots 1920x1080 (tab)
Firebase is blocked while rendering, so nothing is written to the real app data.
Chrome runs with its own profile folder and is closed properly (hb.py)."""
import base64, json, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from hb import B

BASE = os.environ.get("BASE", "http://localhost/mayank/MK/kidsQuiz") + "/PlayStoreThings/store-listing/src/"
OUT = {"en": "Default", "hi": "Hindi", "teach": "Change 1"}
COUNT = {"en": 8, "hi": 8, "teach": 6}
NAMES = {
    "en": ["syllabus", "read-aloud-quiz", "stories", "draw-and-match", "activity-zone", "games", "olympiad", "weekly-report"],
    "hi": ["syllabus", "read-aloud-quiz", "stories", "draw-and-match", "activity-zone", "games", "olympiad", "weekly-report"],
    "teach": ["class-code", "subjects", "story-homework", "fast-maths", "olympiad", "parents-report"],
}


# set: [folder, Play language code, app language, name, time zone for the class names]
LOC = {
    "es": ["Languages/es-419", "es-419", "es", "Spanish (Latin America)", "America/Mexico_City"],
    "pt": ["Languages/pt-BR", "pt-BR", "pt", "Portuguese (Brazil)", "America/Sao_Paulo"],
    "id": ["Languages/id", "id", "id", "Indonesian", "Asia/Jakarta"],
    "fil": ["Languages/fil", "fil", "fil", "Filipino", "Asia/Manila"],
    "ru": ["Languages/ru-RU", "ru-RU", "ru", "Russian", "Europe/Moscow"],
    "tr": ["Languages/tr-TR", "tr-TR", "tr", "Turkish", "Europe/Istanbul"],
    "vi": ["Languages/vi", "vi", "vi", "Vietnamese", "Asia/Ho_Chi_Minh"],
    "mr": ["Languages/mr-IN", "mr-IN", "mr", "Marathi", "Asia/Kolkata"],
    "bn": ["Languages/bn-BD", "bn-BD", "bn", "Bengali", "Asia/Kolkata"],
    "ta": ["Languages/ta-IN", "ta-IN", "ta", "Tamil", "Asia/Kolkata"],
    "te": ["Languages/te-IN", "te-IN", "te", "Telugu", "Asia/Kolkata"],
    "gu": ["Languages/gu", "gu", "gu", "Gujarati", "Asia/Kolkata"],
    "kn": ["Languages/kn-IN", "kn-IN", "kn", "Kannada", "Asia/Kolkata"],
    "us": ["Countries/United States/en-US", "en-US", "en", "United States, English", "America/New_York"],
    "us-es": ["Countries/United States/es-US", "es-US", "es", "United States, Spanish", "America/New_York"],
    "uk": ["Countries/United Kingdom/en-GB", "en-GB", "en", "United Kingdom, English", "Europe/London"],
    "ph": ["Countries/Philippines/en-US", "en-US", "en", "Philippines, English", "Asia/Manila"],
    "bd": ["Countries/Bangladesh/bn-BD", "bn-BD", "bn", "Bangladesh, Bengali", "Asia/Dhaka"],
}
SCREENS = [("home", "1f3e0", "home"), ("words", "1f30d", "first-words"), ("pquiz", "1f50a", "read-aloud-quiz"), ("story", "1f4d6", "stories"),
           ("games", "1f3ae", "games"), ("zone", "26a1", "activity-zone"), ("syl", "1f4d8", "syllabus")]
OWN = {"es": "Español", "us-es": "Español", "pt": "Português", "id": "Bahasa Indonesia", "fil": "Filipino", "ru": "Русский", "tr": "Türkçe", "vi": "Tiếng Việt",
       "mr": "मराठी", "bn": "বাংলা", "bd": "বাংলা", "ta": "தமிழ்", "te": "తెలుగు", "gu": "ગુજરાતી", "kn": "ಕನ್ನಡ", "us": "Ages 3–10", "uk": "Ages 3–10", "ph": "Ages 3–10"}


def texts(s):
    """texts/<set>.txt: name, short text, banner title, 4 banner chips, one 'title|line' per screen, ---, full text, ---, what's new"""
    head, full, new = open(os.path.join(HERE, "texts", s + ".txt"), encoding="utf8").read().strip().split("\n---\n")
    h = head.split("\n"); t = {"name": h[0], "short": h[1], "h2": h[2], "chips": h[3].split("|"), "caps": [x.split("|") for x in h[4:]], "full": full.strip(), "new": new.strip()}
    for k, m in (("name", 30), ("short", 80), ("full", 4000), ("new", 500)):
        if len(t[k]) > m: sys.exit(f"texts/{s}.txt: {k} has {len(t[k])} characters (max {m})")
    if len(t["chips"]) != 4 or len(t["caps"]) not in (6, 7): sys.exit(f"texts/{s}.txt: wrong number of chips or screens")
    return t


def write_texts():
    """src/locales.json (for the pictures), LISTING.md in every folder and the release notes of the languages"""
    out = {}
    for s, (folder, code, app, name, tz) in LOC.items():
        t = texts(s); d = os.path.join(os.path.dirname(HERE), folder); os.makedirs(os.path.join(d, "screenshots"), exist_ok=True)
        scr = list(zip(SCREENS, t["caps"]))
        if len(scr) == 7: scr = [scr[0], scr[6]] + scr[1:6]     # India: the syllabus comes second
        out[s] = {"app": app, "caps": [[a[0], a[1], OWN[s], c[0].replace("&", "&amp;"), c[1].replace("&", "&amp;")] for a, c in scr],
                  "files": [f"{i + 1:02d}-{a[2]}.png" for i, (a, c) in enumerate(scr)],
                  "fg": [t["h2"].replace("&", "&amp;"), list(map(list, zip(["1f3af", "1f4d6", "1f3ae", "1f3c5" if app in ("mr", "bn", "ta", "te", "gu", "kn") and s != "bd" else "1f524"], t["chips"]))),
                         "linear-gradient(120deg, #7c3aed 0%, #db2777 55%, #f97316 100%)"]}
        md = [f"# {name} ({code})", "", "Made by `store-listing/make-listing.py` from `store-listing/texts/" + s + ".txt`. Change the text there, not here.", ""]
        for title, k in (("App name (max 30)", "name"), ("Short description (max 80)", "short"), ("Full description (max 4000)", "full"), ("What's new (max 500)", "new")):
            md += ["## " + title, "", "```", t[k], "```", f"({len(t[k])} characters)", ""]
        md += ["## Pictures", "", "- Feature graphic: `feature-graphic.png`", "- Phone screenshots, in this order: " + ", ".join(f"`{x}`" for x in out[s]["files"]), ""]
        open(os.path.join(d, "LISTING.md"), "w", encoding="utf8").write("\n".join(md))
    json.dump(out, open(os.path.join(HERE, "src", "locales.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
    return out


def shot(b, url, w, h, path, wait):
    b.c("Emulation.setDeviceMetricsOverride", width=w, height=h, deviceScaleFactor=2 if w == 540 else 1, mobile=False)
    b.c("Page.navigate", url=url)
    b.drain(wait)
    data = b.c("Page.captureScreenshot", format="png", clip={"x": 0, "y": 0, "width": w, "height": h, "scale": 1})["data"]
    open(path, "wb").write(base64.b64decode(data))
    print(os.path.relpath(path, os.path.dirname(HERE)))


# TV screenshots (1920x1080): real pages in TV mode (?kqtv=1) under a short headline (src/tvshot.html).
# keys: pressed one by one like the remote; a number waits that many seconds,
# "wait:<css>" waits for that on the page (reloads it once if it does not come). The first ones are games being played.
TV_SHOTS = [("01-car-race", "Play on your big screen", "games/threed/car_race_3d.html", ["Enter", 6]),
            ("02-jungle-runner", "Exciting 3D games", "games/threed/endless_runner_3d.html", ["Enter", 4]),
            ("03-cricket", "Super Over Cricket", "games/action/cricket_superover.html", ["Enter", 7]),
            ("04-quiz", "Fun quizzes for every class", "quiz/play.html#/play/2/animals/1", ["wait:.opts .opt", 2, "ArrowDown", "ArrowDown", "ArrowDown"]),
            ("05-stories", "Stories that read aloud", "stories/index.html", ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", 5]),
            ("06-bubble-shooter", "Puzzles for clever minds", "games/puzzle/bubble_shooter.html", ["Enter", 3]),
            ("07-games", "50+ games for your remote", "games/index.html", ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowRight"]),
            ("08-my-school", "Learn your school subjects", "syllabus/index.html", ["ArrowDown", "ArrowDown"])]
KC = {"ArrowDown": 40, "ArrowUp": 38, "ArrowLeft": 37, "ArrowRight": 39, "Enter": 13}


def wait_js(b, test, sec=60):
    """until the page says so: a fixed wait is too short on a busy computer"""
    end = time.time() + sec
    while time.time() < end:
        if b.ev_js(test) is True: return
        b.drain(0.5)
    sys.exit("the page did not get ready: " + test)


def tv_screens(b, out, only=None):
    os.makedirs(out, exist_ok=True)
    app = BASE.replace("PlayStoreThings/store-listing/src/", "")
    b.c("Emulation.setDeviceMetricsOverride", width=960, height=540, deviceScaleFactor=2, mobile=False)
    b.c("Page.navigate", url=app + "privacy_policy.html"); b.drain(2)
    b.ev_js("localStorage.setItem('kq_tv','1');localStorage.setItem('kq_champ_seen','1');localStorage.setItem('kq_guest_session','1');localStorage.setItem('kq_nick','Aarav');localStorage.setItem('kq_last_class','2');"
            "localStorage.setItem('kq_tour_done','1');localStorage.setItem('kq_playbar_off',String(Date.now()+864e5));localStorage.setItem('kq_prefs',JSON.stringify({likes:['maths'],lv:2,cls:2}))")
    for name, title, page, keys in TV_SHOTS:
        if only and name not in only: continue
        b.c("Emulation.setDeviceMetricsOverride", width=960, height=540, deviceScaleFactor=2, mobile=False)
        b.c("Page.navigate", url="about:blank"); b.c("Page.navigate", url=app + page)
        wait_js(b, "location.href!=='about:blank'&&document.readyState==='complete'&&document.documentElement.classList.contains('kq-tv')"); b.drain(5)
        for k in keys:
            if not isinstance(k, str): b.drain(k); continue
            if k.startswith("wait:"):
                t = "!!document.querySelector(" + json.dumps(k[5:]) + ")"
                for _ in range(15):
                    if b.ev_js(t): break
                    b.drain(1)
                else: b.c("Page.reload"); b.drain(3); wait_js(b, t)
                continue
            b.c("Input.dispatchKeyEvent", type="keyDown", key=k, code=k, windowsVirtualKeyCode=KC[k], **({"text": "\r"} if k == "Enter" else {}))
            b.c("Input.dispatchKeyEvent", type="keyUp", key=k, code=k, windowsVirtualKeyCode=KC[k])
            b.drain(0.5)
        b.drain(1)
        screen = b.c("Page.captureScreenshot", format="png")["data"]
        b.c("Emulation.setDeviceMetricsOverride", width=1920, height=1080, deviceScaleFactor=1, mobile=False)
        b.c("Page.navigate", url=BASE + "tvshot.html"); wait_js(b, "typeof window.show==='function'&&document.readyState==='complete'")
        if b.ev_js("show(" + json.dumps(title) + ",'data:image/png;base64," + screen + "')") is not True: sys.exit(f"{name}: the headline does not fit, or the picture did not load")
        b.drain(0.5)
        path = os.path.join(out, name + ".png")
        open(path, "wb").write(base64.b64decode(b.c("Page.captureScreenshot", format="png")["data"]))
        print(os.path.relpath(path, os.path.dirname(HERE)), flush=True)


# 10-inch tablet screenshots (1920x1080, landscape): real app pages at a tablet width
TAB_SHOTS = [("01-home", "quiz-home.html"), ("02-syllabus", "syllabus/index.html"), ("03-stories", "stories/index.html"),
             ("04-games", "games/index.html"), ("05-olympiad", "Olympiad/index.html"), ("06-activity-zone", "activities/index.html")]


def tab_screens(b, out):
    os.makedirs(out, exist_ok=True)
    app = BASE.replace("PlayStoreThings/store-listing/src/", "")
    b.c("Emulation.setDeviceMetricsOverride", width=1280, height=720, deviceScaleFactor=1.5, mobile=False)
    b.c("Page.navigate", url=app + "quiz2.html"); b.drain(2)
    b.ev_js("localStorage.setItem('kq_guest_session','1');localStorage.setItem('kq_nick','Aarav');localStorage.setItem('kq_last_class','2');"
            "localStorage.setItem('kq_tour_done','1');localStorage.setItem('kq_playbar_off',String(Date.now()+864e5));localStorage.setItem('kq_prefs',JSON.stringify({likes:['maths'],lv:2,cls:2}))")
    for name, page in TAB_SHOTS:
        b.c("Page.navigate", url=app + page); b.drain(6)
        # no daily-gift sheet or scrollbars in a store picture
        b.ev_js("document.querySelectorAll('.kqp-ov').forEach(function(e){e.remove()});var s=document.createElement('style');"
                "s.textContent='::-webkit-scrollbar{display:none!important}*{scrollbar-width:none!important}';document.head.appendChild(s)")
        b.drain(0.6)
        path = os.path.join(out, name + ".png")
        open(path, "wb").write(base64.b64decode(b.c("Page.captureScreenshot", format="png")["data"]))
        print(os.path.relpath(path, os.path.dirname(HERE)))


def main():
    sets = (sys.argv[1] if len(sys.argv) > 1 else "en,hi,teach").split(",")
    b = B()
    try:
        b.c("Network.enable")
        b.c("Network.setBlockedURLs", urls=["*firebasedatabase.app*", "*firebaseio.com*"])
        if "tv" in sets or "tvbanner" in sets:   # tvbanner = only the banner
            os.makedirs(os.path.join(os.path.dirname(HERE), "TV"), exist_ok=True)
            shot(b, f"{BASE}tvbanner.html?w=1280", 1280, 720, os.path.join(os.path.dirname(HERE), "TV", "tv-banner-1280x720.png"), 3)
            if "tvbanner" not in sets: tv_screens(b, os.path.join(os.path.dirname(HERE), "TV", "screenshots"))
        if "tab" in sets:
            sets = [x for x in sets if x != "tab"]
            tab_screens(b, os.path.join(os.path.dirname(HERE), "Tablet", "screenshots"))
        if "all" in sets: sets = [x for x in sets if x != "all"] + list(LOC)
        loc = write_texts()
        for s in [x for x in sets if x in LOC]:
            d = os.path.join(os.path.dirname(HERE), LOC[s][0])
            b.c("Emulation.setTimezoneOverride", timezoneId=LOC[s][4])
            for i, f in enumerate(loc[s]["files"]):
                shot(b, f"{BASE}store.html?set={s}&n={i + 1}", 540, 960, os.path.join(d, "screenshots", f), 7)
            shot(b, f"{BASE}fg.html?set={s}", 1024, 500, os.path.join(d, "feature-graphic.png"), 3)
            print(LOC[s][0])
        b.c("Emulation.setTimezoneOverride", timezoneId="")
        for s in [x for x in sets if x not in LOC and x not in ("tv", "tvbanner")]:
            d = os.path.join(os.path.dirname(HERE), OUT[s])
            os.makedirs(os.path.join(d, "screenshots"), exist_ok=True)
            for i in range(1, COUNT[s] + 1):
                shot(b, f"{BASE}store.html?set={s}&n={i}", 540, 960, os.path.join(d, "screenshots", f"{i:02d}-{NAMES[s][i-1]}.png"), 7)
            shot(b, f"{BASE}fg.html?set={s}", 1024, 500, os.path.join(d, "feature-graphic.png"), 3)
    finally:
        b.close()


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Make the Play Store graphics for the three listings (Dec 2026):

  PlayStoreThings/Default/   main listing, English          8 screenshots + feature graphic
  PlayStoreThings/Hindi/     Hindi translation (hi-IN)       8 screenshots + feature graphic
  PlayStoreThings/Change 1/  "Teachers" custom store listing 6 screenshots + feature graphic
  PlayStoreThings/TV/        Android TV banner 1280x720 (Play) + the app's 320x180 banner

Pages: src/store.html?set=en|hi|teach&n=N and src/fg.html?set=...  (real app pages
in a phone frame). Needs the local web server and google-chrome:
  python3 PlayStoreThings/store-listing/make-listing.py [en,hi,teach,tv]
Firebase is blocked while rendering, so nothing is written to the real app data.
Chrome runs with its own profile folder and is closed properly (hb.py)."""
import base64, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from hb import B

BASE = os.environ.get("BASE", "http://localhost/mayank/MK/kidsQuiz") + "/PlayStoreThings/store-listing/src/"
OUT = {"en": "Default", "hi": "Hindi", "teach": "Change 1"}
COUNT = {"en": 8, "hi": 8, "teach": 6}
NAMES = {
    "en": ["learn-and-play", "stories", "read-aloud-quiz", "activity-zone", "speak-english", "games", "olympiad", "weekly-report"],
    "hi": ["learn-and-play", "stories", "read-aloud-quiz", "activity-zone", "speak-english", "games", "olympiad", "weekly-report"],
    "teach": ["class-code", "subjects", "story-homework", "fast-maths", "olympiad", "parents-report"],
}


def shot(b, url, w, h, path, wait):
    b.c("Emulation.setDeviceMetricsOverride", width=w, height=h, deviceScaleFactor=2 if w == 540 else 1, mobile=False)
    b.c("Page.navigate", url=url)
    b.drain(wait)
    data = b.c("Page.captureScreenshot", format="png", clip={"x": 0, "y": 0, "width": w, "height": h, "scale": 1})["data"]
    open(path, "wb").write(base64.b64decode(data))
    print(os.path.relpath(path, os.path.dirname(HERE)))


# TV screenshots (1920x1080): real pages in TV mode (?kqtv=1), the remote's highlight moved with arrow keys
TV_SHOTS = [("01-games", "games/index.html", ["ArrowDown"] * 3 + ["ArrowRight"]),
            ("02-quiz-subjects", "quiz/play.html#/c/2", ["ArrowDown", "ArrowRight", "ArrowDown"]),
            ("03-stories", "stories/index.html", ["ArrowDown"] * 4),
            ("04-activity-zone", "activities/index.html", ["ArrowDown"] * 3 + ["ArrowRight"]),
            ("05-olympiad", "Olympiad/index.html", ["ArrowDown", "ArrowDown", "ArrowLeft", "ArrowLeft"])]
KC = {"ArrowDown": 40, "ArrowUp": 38, "ArrowLeft": 37, "ArrowRight": 39, "Enter": 13}


def tv_screens(b, out):
    os.makedirs(out, exist_ok=True)
    app = BASE.replace("PlayStoreThings/store-listing/src/", "")
    b.c("Emulation.setDeviceMetricsOverride", width=960, height=540, deviceScaleFactor=2, mobile=False)
    b.c("Page.navigate", url=app + "quiz2.html?kqtv=1"); b.drain(2)
    b.ev_js("localStorage.setItem('kq_guest_session','1');localStorage.setItem('kq_nick','Aarav');localStorage.setItem('kq_last_class','2');"
            "localStorage.setItem('kq_tour_done','1');localStorage.setItem('kq_prefs',JSON.stringify({likes:['maths'],lv:2}))")
    for name, page, keys in TV_SHOTS:
        b.c("Page.navigate", url=app + page); b.drain(5)
        for k in keys:
            for t in ("rawKeyDown", "keyUp"):
                b.c("Input.dispatchKeyEvent", type=t, key=k, code=k, windowsVirtualKeyCode=KC[k])
            b.drain(0.5)
        b.drain(1)
        path = os.path.join(out, name + ".png")
        open(path, "wb").write(base64.b64decode(b.c("Page.captureScreenshot", format="png")["data"]))
        print(os.path.relpath(path, os.path.dirname(HERE)))
    try: b.ev_js("localStorage.removeItem('kq_tv')")
    except Exception: pass


def main():
    sets = (sys.argv[1] if len(sys.argv) > 1 else "en,hi,teach").split(",")
    b = B()
    try:
        b.c("Network.enable")
        b.c("Network.setBlockedURLs", urls=["*firebasedatabase.app*", "*firebaseio.com*"])
        if "tv" in sets:
            sets = [x for x in sets if x != "tv"]
            app = os.path.join(os.path.dirname(os.path.dirname(HERE)), "android", "app", "src", "main", "res", "drawable-xhdpi", "tv_banner.png")
            shot(b, f"{BASE}tvbanner.html?w=320", 320, 180, app, 3)
            os.makedirs(os.path.join(os.path.dirname(HERE), "TV"), exist_ok=True)
            shot(b, f"{BASE}tvbanner.html?w=1280", 1280, 720, os.path.join(os.path.dirname(HERE), "TV", "tv-banner-1280x720.png"), 3)
            tv_screens(b, os.path.join(os.path.dirname(HERE), "TV", "screenshots"))
        for s in sets:
            d = os.path.join(os.path.dirname(HERE), OUT[s])
            os.makedirs(os.path.join(d, "screenshots"), exist_ok=True)
            for i in range(1, COUNT[s] + 1):
                shot(b, f"{BASE}store.html?set={s}&n={i}", 540, 960, os.path.join(d, "screenshots", f"{i:02d}-{NAMES[s][i-1]}.png"), 7)
            shot(b, f"{BASE}fg.html?set={s}", 1024, 500, os.path.join(d, "feature-graphic.png"), 3)
    finally:
        b.close()


if __name__ == "__main__":
    main()

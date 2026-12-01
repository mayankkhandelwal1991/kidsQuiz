#!/usr/bin/env python3
"""Make the Play Store graphics for the three listings (Dec 2026):

  PlayStoreThings/Default/   main listing, English          8 screenshots + feature graphic
  PlayStoreThings/Hindi/     Hindi translation (hi-IN)       8 screenshots + feature graphic
  PlayStoreThings/Change 1/  "Teachers" custom store listing 6 screenshots + feature graphic

Pages: src/store.html?set=en|hi|teach&n=N and src/fg.html?set=...  (real app pages
in a phone frame). Needs the local web server and google-chrome:
  python3 PlayStoreThings/store-listing/make-listing.py [en,hi,teach]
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


def main():
    sets = (sys.argv[1] if len(sys.argv) > 1 else "en,hi,teach").split(",")
    b = B()
    try:
        b.c("Network.enable")
        b.c("Network.setBlockedURLs", urls=["*firebasedatabase.app*", "*firebaseio.com*"])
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

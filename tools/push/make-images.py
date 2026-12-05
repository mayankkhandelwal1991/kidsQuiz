#!/usr/bin/env python3
"""Pictures for the daily notifications (images/push/<name>.jpg, 1024x512, 2:1 as Android's
big-picture notification shows them). Each one is a bright card: big emoji pictures from
images/emoji, a short line, and the app icon. Made with headless Chrome:

    python3 tools/push/make-images.py          # all
    python3 tools/push/make-images.py story    # one

The notification's title and text are shown above the picture, so the picture only needs
a few words. Add a card to CARDS and run again; tools/social/daily_push.py says which
card goes with which message.
"""
import os, shutil, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'images', 'push')

# name: (colour 1, colour 2, [emoji pictures], big line, small line)
CARDS = {
    'story':    ('#7c3aed', '#ec4899', ['📖', '🦁', '🐭', '🌙'], 'Story time!', 'Read aloud · with pictures'),
    'rhyme':    ('#f97316', '#facc15', ['🎵', '🐟', '⭐', '🎤'], 'Sing a rhyme!', 'Hindi & English rhymes'),
    'maths':    ('#2563eb', '#06b6d4', ['🔢', '➕', '🧮', '🏆'], 'Maths practice', 'Your class syllabus'),
    'english':  ('#16a34a', '#84cc16', ['🔤', '📖', '✏️', '⭐'], 'English practice', 'Words, spelling & grammar'),
    'hindi':    ('#e11d48', '#fb923c', ['🌸', '📝', '🪔', '⭐'], 'हिंदी अभ्यास', 'Hindi practice'),
    'evs':      ('#0d9488', '#22c55e', ['🌍', '🌳', '🐘', '💧'], 'My World / EVS', 'Plants, animals & us'),
    'computer': ('#4f46e5', '#0ea5e9', ['💻', '🖱️', '⌨️', '🤖'], 'Computer class', 'Fun computer lessons'),
    'olympiad': ('#b45309', '#f59e0b', ['🏅', '🧠', '⏱️', '🏆'], 'Olympiad practice', 'Timed paper with marks'),
    'games':    ('#db2777', '#8b5cf6', ['🎮', '🚀', '🧩', '🏎️'], '50+ fun games', 'Learn while you play'),
    'quiz':     ('#0891b2', '#6366f1', ['🧠', '❓', '⭐', '🎯'], 'Quiz of the day', 'Can you get all right?'),
    'streak':   ('#ea580c', '#dc2626', ['🔥', '⭐', '🏆', '👑'], 'Keep your streak!', 'Play 5 minutes today'),
    'abc':      ('#f43f5e', '#f59e0b', ['🍎', '🅰️', '🐝', '🐱'], 'ABC & 123 time', 'Picture quiz that talks'),
}


def emoji_file(e):
    cps = [c for c in (ord(ch) for ch in e) if c != 0xfe0f]
    for name in ('-'.join('%x' % c for c in cps), '%x' % cps[0]):
        p = os.path.join(ROOT, 'images', 'emoji', name + '.svg')
        if os.path.exists(p):
            return p
    raise SystemExit('No picture for ' + e)


def html(c1, c2, emojis, big, small):
    pos = [(60, 60, 150, -10), (90, 300, 130, 8), (800, 50, 140, 10), (810, 260, 150, -8)]
    imgs = ''.join('<img src="file://%s" style="position:absolute;left:%dpx;top:%dpx;width:%dpx;transform:rotate(%ddeg);'
                   'filter:drop-shadow(0 10px 14px rgba(0,0,0,.25))">' % (emoji_file(e), x, y, w, r) for e, (x, y, w, r) in zip(emojis, pos))
    return '''<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&display=block" rel="stylesheet"><style>
html,body{margin:0;width:1024px;height:512px;overflow:hidden}
body{background:linear-gradient(135deg,%(c1)s,%(c2)s);font-family:"Baloo 2","Noto Sans Devanagari",system-ui,sans-serif;position:relative}
.dot{position:absolute;border-radius:50%%;background:rgba(255,255,255,.14)}
.card{position:absolute;left:252px;top:126px;width:520px;height:260px;display:flex;flex-direction:column;justify-content:center;background:#fff;border-radius:44px;box-shadow:0 18px 40px rgba(0,0,0,.25);text-align:center}
h1{margin:0;font-size:66px;line-height:1.05;color:#1e1b4b;font-weight:800}
p{margin:14px 0 0;font-size:30px;color:%(c1)s;font-weight:800}
.logo{position:absolute;right:22px;bottom:18px;width:84px;height:84px;border-radius:22px;border:4px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.play{position:absolute;left:24px;bottom:22px;background:#111827;color:#fff;border-radius:999px;padding:8px 22px;font-size:26px;font-weight:800}
</style></head><body>
<div class="dot" style="left:-60px;top:300px;width:260px;height:260px"></div><div class="dot" style="left:600px;top:-90px;width:220px;height:220px"></div>
<div class="dot" style="left:420px;top:430px;width:140px;height:140px"></div>
%(imgs)s
<div class="card"><h1>%(big)s</h1><p>%(small)s</p></div>
<img class="logo" src="file://%(root)s/images/splash-logo.png">
<div class="play">▶ Kids Quiz</div>
</body></html>''' % dict(root=ROOT, c1=c1, c2=c2, imgs=imgs, big=big, small=small)


def chrome():
    for b in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'):
        if shutil.which(b):
            return b
    raise SystemExit('Google Chrome is not installed.')


def main():
    os.makedirs(OUT, exist_ok=True)
    names = sys.argv[1:] or list(CARDS)
    tmp = tempfile.mkdtemp(prefix='kq-push-img-')
    try:
        for n in names:
            page, png = os.path.join(tmp, n + '.html'), os.path.join(tmp, n + '.png')
            with open(page, 'w', encoding='utf-8') as f:
                f.write(html(*CARDS[n]))
            subprocess.run([chrome(), '--headless=new', '--no-sandbox', '--hide-scrollbars', '--allow-file-access-from-files',
                            '--user-data-dir=' + os.path.join(tmp, 'prof'), '--window-size=1024,700', '--virtual-time-budget=3000',
                            '--screenshot=' + png, 'file://' + page], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
            jpg = os.path.join(OUT, n + '.jpg')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', png, '-vf', 'crop=1024:512:0:0', '-q:v', '4', jpg], check=True)
            print(n, os.path.getsize(jpg) // 1024, 'KB')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == '__main__':
    main()

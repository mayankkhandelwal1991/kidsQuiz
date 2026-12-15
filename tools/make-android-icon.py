#!/usr/bin/env python3
"""Make the Android launcher icons and the TV banners (rules: developer.android.com, "TV app icon guidelines").

    python3 tools/make-android-icon.py [preview.png]

Google Play's Android TV check rejected 1.0.19: on a round icon the letters were cut off.
An adaptive icon is 108dp wide, only the middle 72dp is shown and only a 66dp circle is safe
on every phone and TV. The picture is therefore 56dp wide, so every letter (also the A B and
1 2 3 blocks) is inside that circle; sky and grass fill the rest."""
import os, sys
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
RES = os.path.join(ROOT, 'android/app/src/main/res')
S, ART = 1296, 56          # 12 px per dp
art = Image.open(os.path.join(ROOT, 'PlayStoreThings/original_icon.png')).convert('RGB')
a = ART * 12; art = art.resize((a, a), Image.LANCZOS); o = (S - a) // 2
# around the picture: sky on top, grass below, like the picture's own edges
big = Image.new('RGB', (1, S)); STOP = [(0, (10, 92, 226)), (.45, (64, 176, 244)), (.60, (70, 170, 190)), (.70, (44, 132, 32)), (1, (14, 84, 8))]
for y in range(S):
    p = y / (S - 1)
    for (p0, c0), (p1, c1) in zip(STOP, STOP[1:]):
        if p0 <= p <= p1: k = (p - p0) / (p1 - p0); big.putpixel((0, y), tuple(round(u + (v - u) * k) for u, v in zip(c0, c1))); break
big = big.resize((S, S)); m = Image.new('L', (S, S), 0); f = 22
ImageDraw.Draw(m).rectangle((o + f, o + f, o + a - f, o + a - f), fill=255)
m = m.filter(ImageFilter.GaussianBlur(f * .45))
lay = big.copy(); lay.paste(art, (o, o)); big.paste(lay, (0, 0), m)
def circle(px, dp):        # the middle dp of the icon, cut round
    c = (108 - dp) * 6; i = big.crop((c, c, S - c, S - c)).resize((px * 4, px * 4), Image.LANCZOS).convert('RGBA')
    k = Image.new('L', i.size, 0); ImageDraw.Draw(k).ellipse((0, 0, i.width - 1, i.height - 1), fill=255); i.putalpha(k)
    return i.resize((px, px), Image.LANCZOS)
for d, n in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
    big.resize((n * 108 // 48,) * 2, Image.LANCZOS).save(f'{RES}/mipmap-{d}/ic_launcher_foreground.png', optimize=True)
    # before Android 8 and on TVs: at least 80dp (Google's TV icon rules: 160x160 in xhdpi)
    Image.open(os.path.join(ROOT, 'PlayStoreThings/original_icon.png')).convert('RGB').resize((n * 80 // 48,) * 2, Image.LANCZOS).save(f'{RES}/mipmap-{d}/ic_launcher.png', optimize=True)
    circle(n * 80 // 48, 72).save(f'{RES}/mipmap-{d}/ic_launcher_round.png', optimize=True)
    # Android TV home screen banner: 320x180 in xhdpi, larger for 4K
    Image.open(os.path.join(ROOT, 'PlayStoreThings/TV/tv-banner-1280x720.png')).convert('RGB').resize((n * 160 // 48, n * 90 // 48), Image.LANCZOS).save(f'{RES}/mipmap-{d}/tv_banner.png', optimize=True)
if len(sys.argv) > 1:
    p = Image.new('RGB', (1380, 460), '#181818')
    p.paste(circle(440, 72), (10, 10), circle(440, 72)); p.paste(circle(403, 66), (470, 28), circle(403, 66))
    p.paste(big.crop((216, 216, 1080, 1080)).resize((440, 440)), (920, 10)); p.save(sys.argv[1])

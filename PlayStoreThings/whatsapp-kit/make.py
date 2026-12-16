#!/usr/bin/env python3
"""Make the WhatsApp pictures from picture.html (needs Google Chrome and pdftoppm).
All 6:  python3 make.py      Some:  python3 make.py worksheets-en worksheets-hi"""
import os, shutil, subprocess, sys, tempfile
D = os.path.dirname(os.path.abspath(__file__))
S = D + '/sheets-tmp'   # worksheet pages shown in the worksheets pictures, removed at the end
os.makedirs(S, exist_ok=True)
for slug, p in (('lkg', 1), ('ukg', 1), ('class-1', 5), ('class-4', 2)):
    subprocess.run(['pdftoppm', '-png', '-singlefile', '-r', '130', '-f', str(p), '-l', str(p), f'{D}/../../worksheets/kids-quiz-worksheets-{slug}.pdf', f'{S}/{slug}-{p}'], check=True, stderr=subprocess.DEVNULL)
for n in sys.argv[1:] or ('parents-en', 'parents-hi', 'teachers-en', 'teachers-hi', 'worksheets-en', 'worksheets-hi'):
    t = tempfile.mkdtemp()
    try:
        subprocess.run(['google-chrome', '--headless=new', '--user-data-dir=' + t, '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1080,1500',
                        '--virtual-time-budget=8000', f'--screenshot={t}/o.png', f'file://{D}/picture.html#{n}'], timeout=60, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        from PIL import Image
        Image.open(t + '/o.png').convert('RGB').crop((0, 0, 1080, 1350)).save(f'{D}/{n}.jpg', quality=90)
    finally: shutil.rmtree(t, ignore_errors=True)
shutil.rmtree(S, ignore_errors=True)

#!/usr/bin/env python3
"""Make the 4 WhatsApp pictures from picture.html (needs Google Chrome)."""
import os, shutil, subprocess, tempfile
D = os.path.dirname(os.path.abspath(__file__))
for n in ('parents-en', 'parents-hi', 'teachers-en', 'teachers-hi'):
    t = tempfile.mkdtemp()
    try:
        subprocess.run(['google-chrome', '--headless=new', '--user-data-dir=' + t, '--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1080,1500',
                        '--virtual-time-budget=8000', f'--screenshot={t}/o.png', f'file://{D}/picture.html#{n}'], timeout=60, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        from PIL import Image
        Image.open(t + '/o.png').convert('RGB').crop((0, 0, 1080, 1350)).save(f'{D}/{n}.jpg', quality=90)
    finally: shutil.rmtree(t, ignore_errors=True)

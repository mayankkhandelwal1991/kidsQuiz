#!/usr/bin/env python3
"""Make i18n/<lang>.js from tools/i18n/<lang>.txt. Run after changing a .txt file, then tools/bump-assets.py.

Every .txt has the same rows and cells as en.txt, split by |. # = a number, @ = the child's name.
The last 5 rows are the words of activities/words.html (numbers, colours, animals, food, me and the sky)."""
import glob, json, os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(D, '../../i18n')
if subprocess.call([sys.executable, D + '/check.py'], stdout=subprocess.DEVNULL): sys.exit('check.py found mistakes: run it')
rows = lambda l: [x.split('|') for x in open(f'{D}/{l}.txt', encoding='utf8').read().strip().split('\n')]
E = rows('en'); os.makedirs(OUT, exist_ok=True)
for f in sorted(glob.glob(D + '/*.txt')):
    l = os.path.basename(f)[:-4]; R = rows(l)
    t = {a.replace('’', "'"): b for x, y in zip(E[:-5], R[:-5]) for a, b in zip(x, y)}
    js = json.dumps({'t': {} if l == 'en' else t, 'w': R[-5:]}, ensure_ascii=False, separators=(',', ':'))
    open(f'{OUT}/{l}.js', 'w', encoding='utf8').write('window.KQ_I18N_D=' + js + ';\n')
print(len(glob.glob(D + '/*.txt')), 'languages')

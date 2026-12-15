#!/usr/bin/env python3
"""Check that every language file here has the same rows and cells as en.txt (and the same # and @ marks)."""
import glob, os, sys
D = os.path.dirname(os.path.abspath(__file__)); bad = 0
rows = lambda f: [l.rstrip('\n').split('|') for l in open(f, encoding='utf8') if l.strip()]
E = rows(D + '/en.txt')
for f in sorted(glob.glob(D + '/*.txt')):
    R = rows(f); n = os.path.basename(f)
    if len(R) != len(E): print(n, 'rows', len(R), 'not', len(E)); bad = 1
    for i, (a, b) in enumerate(zip(E, R)):
        if len(a) != len(b): print(n, 'row', i + 1, 'has', len(b), 'not', len(a)); bad = 1; continue
        for x, y in zip(a, b):
            if x.count('#') != y.count('#') or x.count('@') != y.count('@') or not y.strip(): print(n, i + 1, x, '->', y); bad = 1
    print(n, 'ok' if not bad else 'see above', sum(map(len, R)))
sys.exit(bad)

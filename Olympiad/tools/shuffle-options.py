#!/usr/bin/env python3
"""Shuffle the 4 options of every Olympiad question (fixed seed per question) and update
the answer key, so the right answer is not always in the same place (Class 7 had 58% 'A').
Options that point at other options ('Both A and B', 'All of the above') stay in order.
Run again any time after generating papers: python3 Olympiad/tools/shuffle-options.py"""
import json, glob, random, re, os, collections
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
REF = re.compile(r'\b(both|all of (the )?(above|these)|none of (the )?(above|these)|neither|either)\b|\b[A-D] and [A-D]\b|\([a-d]\)', re.I)
pos = collections.Counter(); skipped = done = 0
for qf in sorted(glob.glob(ROOT + '/class*/*/questions/*.json')):
    af = qf.replace('/questions/', '/answers/')
    Q = json.load(open(qf, encoding='utf8')); A = json.load(open(af, encoding='utf8'))
    ans = A['answers']; is_list = isinstance(ans, list)
    get = (lambda i, q: ans[i]) if is_list else (lambda i, q: ans[str(q['id'])])
    for i, q in enumerate(Q['questions']):
        o = q['options']; a = get(i, q)
        if len(o) != 4 or not isinstance(a, int) or any(REF.search(str(x)) for x in o):
            skipped += 1; pos[a] += 1; continue
        r = random.Random(f"{Q.get('class')}|{Q.get('subject')}|{Q.get('paper')}|{q['id']}|{o[a]}")
        order = list(range(4)); r.shuffle(order)
        q['options'] = [o[k] for k in order]; na = order.index(a)
        if is_list: ans[i] = na
        else: ans[str(q['id'])] = na
        pos[na] += 1; done += 1
    json.dump(Q, open(qf, 'w', encoding='utf8'), ensure_ascii=False, indent=2); open(qf, 'a').write('\n')
    json.dump(A, open(af, 'w', encoding='utf8'), ensure_ascii=False, indent=2); open(af, 'a').write('\n')
print('shuffled', done, 'kept in order', skipped, 'answer positions A-D', [pos[i] for i in range(4)])

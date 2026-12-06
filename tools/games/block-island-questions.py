#!/usr/bin/env python3
"""Questions for the quiz boxes of Block Island 3D (single player and multiplayer).
Picks short 4-option questions for each class (LKG 0, UKG -1, Class 1..5) from
data/quizzes.json and writes games/threed/block_island_q.js:
    window.BI_Q = { "<class>": [[question, [4 options], right index], ...] }
Maths questions are made in the game itself. Run again after the quiz bank changes:
    python3 tools/games/block-island-questions.py
"""
import json, os, random

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CATS = ['gk', 'animals', 'science', 'space', 'plants', 'humanbody', 'geography', 'computers', 'english', 'sports', 'riddles']
PER_CLASS = 60

d = json.load(open(os.path.join(ROOT, 'data', 'quizzes.json'), encoding='utf-8'))
out = {}
for lv in ['-1', '0', '1', '2', '3', '4', '5']:
    pool = []
    for c in CATS:
        for q in (d.get(c) or {}).get(lv, []):
            opts = q.get('options') or []
            if q.get('mode') or len(opts) != 4 or q.get('answer') not in opts or len(set(opts)) != 4:
                continue
            if len(q['question']) > 95 or max(len(o) for o in opts) > 28:
                continue
            pool.append((c, q))
    rnd = random.Random('block-island-' + lv)
    rnd.shuffle(pool)
    seen, picked, per = set(), [], {}
    for c, q in pool:                       # mix the subjects: at most a quarter from one
        if q['question'] in seen or per.get(c, 0) >= PER_CLASS // 4:
            continue
        seen.add(q['question']); per[c] = per.get(c, 0) + 1
        picked.append([q['question'], q['options'], q['options'].index(q['answer'])])
        if len(picked) >= PER_CLASS:
            break
    out[lv] = picked
    print(lv, len(picked), per)

with open(os.path.join(ROOT, 'games', 'threed', 'block_island_q.js'), 'w', encoding='utf-8') as f:
    f.write('/* Quiz-box questions for Block Island 3D: made by tools/games/block-island-questions.py from data/quizzes.json */\n')
    f.write('window.BI_Q = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')

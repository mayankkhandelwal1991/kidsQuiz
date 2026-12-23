#!/usr/bin/env python3
"""Olympiad question pools: one file per class and subject holds every DIFFERENT question.
Papers are packed from the pool, so no question appears twice in a subject.

  python3 Olympiad/tools/pool.py extract   # current papers -> tools/pool/classN/subject.json (once)
  python3 Olympiad/tools/pool.py build     # pools -> data/classN/subject/{questions,answers}/paperK.json

Each paper keeps the section plan of the subject (e.g. Science: Logical Reasoning 10, Science 35,
Achievers 5 x 3 marks). The number of papers is how many full plans the pool can fill (1 to 5);
extra questions wait in the pool for the next paper. Reading questions stay with their passage.
Options are shuffled with a fixed seed, so a paper is the same for every child."""
import json, glob, os, re, sys, random
HERE = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(HERE, '..', 'data'); POOL = os.path.join(HERE, 'pool')
MAXP = 5
NAMES = {'gk': 'General Knowledge', 'mathematics': 'Mathematics', 'science': 'Science', 'english': 'English', 'computer': 'Computer',
         'reasoning': 'Reasoning', 'socialstudies': 'Social Studies', 'creativearts': 'Creative Arts'}
norm = lambda s: re.sub(r'\s+', ' ', str(s)).strip().lower()
REF = re.compile(r'\b(both|all of (the )?(above|these)|none of (the )?(above|these)|neither|either)\b|\b[A-D] and [A-D]\b|\([a-d]\)', re.I)

def extract():
    for sd in sorted(glob.glob(DATA + '/class*/*/')):
        cls, subj = sd.rstrip('/').split('/')[-2:]
        files = sorted(glob.glob(sd + 'questions/paper*.json'), key=lambda f: int(re.findall(r'\d+', os.path.basename(f))[0]))
        if not files: continue
        meta = None; plan = []; items = []; seen = set()
        for qf in files:
            P = json.load(open(qf, encoding='utf8')); A = json.load(open(qf.replace('/questions/', '/answers/'), encoding='utf8'))['answers']
            if meta is None:
                meta = {k: v for k, v in P.items() if k not in ('questions', 'paper', 'title', 'totalQuestions', 'totalMarks')}
                for q in P['questions']:
                    if not plan or plan[-1]['section'] != q['section']: plan.append({'section': q['section'], 'marks': q['marks'], 'n': 0})
                    plan[-1]['n'] += 1
            group = None
            for i, q in enumerate(P['questions']):
                a = A[i] if isinstance(A, list) else A[str(q['id'])]
                it = {'section': q['section'], 'marks': q['marks'], 'question': q['question'], 'options': q['options'], 'answer': q['options'][a]}
                if q['section'] == 'Reading':
                    if q['question'].lower().startswith('read the passage') or group is None:
                        group = {'section': 'Reading', 'marks': q['marks'], 'group': [it]}; key = norm(q['question'])
                        if key in seen: group['dup'] = True
                        else: seen.add(key); items.append(group)
                    elif not group.get('dup'): group['group'].append(it)
                    continue
                group = None
                key = norm(q['question'] + '|' + it['answer'])
                if key in seen: continue
                seen.add(key); items.append(it)
        os.makedirs(f'{POOL}/{cls}', exist_ok=True)
        json.dump({'meta': meta, 'plan': plan, 'items': items}, open(f'{POOL}/{cls}/{subj}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
        print(cls, subj, 'plan', [(p['section'][:18], p['n']) for p in plan], 'pool', sum(len(x.get('group', [x])) for x in items))

def build(only=None):
    out = []
    for pf in sorted(glob.glob(POOL + '/class*/*.json')):
        cls, subj = pf.split('/')[-2], os.path.basename(pf)[:-5]
        if only and cls not in only: continue
        S = json.load(open(pf, encoding='utf8')); plan = S['plan']
        by = {p['section']: [x for x in S['items'] if x['section'] == p['section']] for p in plan}
        size = lambda x: len(x.get('group', [x]))
        def fits(sec, need):   # how many papers this section can fill
            n = 0; tot = 0
            for x in by[sec]:
                tot += size(x)
                if tot >= need: n += 1; tot = 0
            return n
        N = max(1, min(MAXP, min(fits(p['section'], p['n']) for p in plan)))
        papers = [[] for _ in range(N)]
        for p in plan:
            pool = list(by[p['section']]); k = 0
            for i in range(N):
                got = 0
                while k < len(pool) and got < p['n']:
                    papers[i].append(pool[k]); got += size(pool[k]); k += 1
        d = f'{DATA}/{cls}/{subj}'
        for old in glob.glob(d + '/questions/paper*.json') + glob.glob(d + '/answers/paper*.json'): os.remove(old)
        cnum = int(cls[5:])
        for i, items in enumerate(papers, 1):
            qs = []; ans = {}
            for x in items:
                for it in x.get('group', [x]):
                    o = list(it['options']); a = o.index(it['answer'])
                    if len(o) == 4 and not any(REF.search(str(v)) for v in o):
                        r = random.Random(f'{cls}|{subj}|{it["question"]}|{it["answer"]}'); order = list(range(4)); r.shuffle(order)
                        o = [o[j] for j in order]; a = order.index(a)
                    qid = len(qs) + 1
                    qs.append({'id': qid, 'question': it['question'], 'options': o, 'section': it['section'], 'marks': it['marks']}); ans[str(qid)] = a
            meta = dict(S['meta']); nm = NAMES.get(subj, subj.title()); meta['subject'] = nm
            Q = dict(meta, paper=i, title=f'Class {cnum} {nm} — Paper {i}', totalQuestions=len(qs), totalMarks=sum(q['marks'] for q in qs), questions=qs)
            os.makedirs(d + '/questions', exist_ok=True); os.makedirs(d + '/answers', exist_ok=True)
            json.dump(Q, open(f'{d}/questions/paper{i}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=2)
            json.dump({'class': cnum, 'subject': nm, 'paper': i, 'answers': ans}, open(f'{d}/answers/paper{i}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=2)
        used = sum(size(x) for p in papers for x in p); total = sum(size(x) for x in S['items'])
        out.append(f'{cls:8} {subj:14} papers {N}  questions {used:4}  waiting in pool {total - used}')
    print('\n'.join(out))

if __name__ == '__main__':
    {'extract': extract, 'build': lambda: build(sys.argv[2:] or None)}[sys.argv[1]]()

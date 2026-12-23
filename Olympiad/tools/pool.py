#!/usr/bin/env python3
"""Olympiad question pools: one file per class and subject holds every DIFFERENT question.
Papers are packed from the pool, so no question appears twice in a subject.

  python3 Olympiad/tools/pool.py extract   # current papers -> tools/pool/classN/subject.json (once)
  python3 Olympiad/tools/pool.py check new.txt   # look for repeats / mistakes, change nothing
  python3 Olympiad/tools/pool.py add new.txt     # put new questions into the pools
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

def words(t): return set(re.findall(r"[a-z0-9]+", str(t).lower()))

def add(path, write=False):
    """Add new questions from a text file. One per line:
         class6|science|Science|Question?|right answer|wrong 1|wrong 2|wrong 3
       A reading passage starts a group:  @passage class6|english|Passage text (use \\n for a new line)
       and the Reading lines after it belong to that passage. Lines starting with # are notes.
       Skips (and lists) any question already in the pool, or nearly the same with the same answer."""
    pools = {}; added = 0; skipped = []; group = None
    def pool(c, sj):
        k = (c, sj)
        if k not in pools: pools[k] = json.load(open(f'{POOL}/{c}/{sj}.json', encoding='utf8'))
        return pools[k]
    for ln, line in enumerate(open(path, encoding='utf8'), 1):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        if line.startswith('@passage '):
            c, sj, text = line[9:].split('|', 2); S = pool(c, sj)
            marks = next(p['marks'] for p in S['plan'] if p['section'] == 'Reading')
            group = {'section': 'Reading', 'marks': marks, 'group': [], 'passage': text.replace('\\n', '\n')}
            S['items'].append(group); continue
        f = [x.strip() for x in line.split('|')]
        if len(f) != 8 or len(set(map(str.lower, f[4:]))) != 4: raise SystemExit(f'{path}:{ln}: need 8 fields with 4 different options: {line[:80]}')
        c, sj, sec, q, a = f[:5]; S = pool(c, sj)
        plan = {p['section']: p['marks'] for p in S['plan']}
        if sec not in plan: raise SystemExit(f'{path}:{ln}: section {sec!r} not in {list(plan)}')
        it = {'section': sec, 'marks': plan[sec], 'question': q, 'options': f[4:], 'answer': a}
        W = words(q) | words(a); dup = None
        for x in S['items']:
            for o in x.get('group', [x]):
                if (norm(o['question']) == norm(q) and (norm(o['answer']) == norm(a) or len({norm(v) for v in o['options']} & {norm(v) for v in f[4:]}) >= 2)) or (norm(o['answer']) == norm(a) and len(W & (words(o['question']) | words(o['answer']))) / max(1, len(W | words(o['question']) | words(o['answer']))) > 0.75):
                    dup = o['question']; break
            if dup: break
        if dup: skipped.append(f'{ln}: {q[:60]}  ~  {dup[:60]}'); continue
        if sec == 'Reading':
            if group is None or group['section'] != 'Reading': raise SystemExit(f'{path}:{ln}: Reading question without @passage')
            if not group['group']: it['question'] = 'Read the passage: ' + group.pop('passage') + '\n\n' + q
            group['group'].append(it)
        else:
            group = None; S['items'].append(it)
        added += 1
    for g in [x for S in pools.values() for x in S['items'] if 'passage' in x]: raise SystemExit('a passage has no questions')
    print(f'{path}: {added} new, {len(skipped)} skipped as repeats')
    for s_ in skipped: print('   skip', s_)
    if write:
        for (c, sj), S in pools.items(): json.dump(S, open(f'{POOL}/{c}/{sj}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

if __name__ == '__main__':
    {'extract': extract, 'build': lambda: build(sys.argv[2:] or None),
     'check': lambda: [add(f) for f in sys.argv[2:]], 'add': lambda: [add(f, True) for f in sys.argv[2:]]}[sys.argv[1]]()

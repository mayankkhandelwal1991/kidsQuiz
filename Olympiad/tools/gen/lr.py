#!/usr/bin/env python3
"""Logical Reasoning questions for Olympiad Classes 6-10, answers computed.

Usage: python3 lr.py classN seed subject:count [subject:count ...] > add-file
Prints pool.py add lines (section 'Logical Reasoning'). Each question is new
within this run; pool.py check/add skips anything already in a pool.
"""
import random, sys, math, datetime, itertools

C = int(sys.argv[1].replace('class', ''))
R = random.Random(int(sys.argv[2]) * 1000 + C)
WANT = [(a.split(':')[0], int(a.split(':')[1])) for a in sys.argv[3:]]
L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
NM = ['Aarav', 'Diya', 'Kabir', 'Meher', 'Rohan', 'Tara', 'Vihaan', 'Isha', 'Arjun', 'Naina', 'Dev', 'Zara', 'Neel', 'Pihu', 'Kiaan', 'Avni']
D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def ords(n): return f"{n}{'th' if 10 <= n % 100 <= 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"
def near(a, k=3):
    c = [a + d for d in (1, -1, 2, -2, 3, 5, -3, 10) if a + d >= 0 and a + d != a]
    R.shuffle(c); return c[:k]

def series():
    k = R.choice(['sq', 'cube', 'diff', 'mul', 'prime', 'fib', 'alt', 'sqp'][:8 if C > 7 else 6])
    if k == 'sq': s = R.randint(2, 9); xs = [(s + i) ** 2 for i in range(5)]
    elif k == 'cube': s = R.randint(1, 4); xs = [(s + i) ** 3 for i in range(5)]
    elif k == 'diff': a, d0, dd = R.randint(1, 20), R.randint(1, 5), R.randint(1, 3); xs = [a]
    elif k == 'mul': a, m, p = R.randint(1, 5), R.choice([2, 3]), R.choice([1, -1, 2]); xs = [a]
    elif k == 'prime':
        P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]; s = R.randint(0, 10); xs = P[s:s + 5]
    elif k == 'fib': a, b = R.randint(1, 5), R.randint(2, 7); xs = [a, b]
    elif k == 'alt': a, b, p, q = R.randint(2, 9), R.randint(20, 40), R.randint(2, 5), R.randint(2, 4); xs = []
    else: s = R.randint(1, 6); xs = [(s + i) ** 2 + (s + i) for i in range(5)]
    if k == 'diff':
        d = d0
        for _ in range(4): xs.append(xs[-1] + d); d += dd
    if k == 'mul':
        for _ in range(4): xs.append(xs[-1] * m + p)
    if k == 'fib':
        while len(xs) < 5: xs.append(xs[-1] + xs[-2])
    if k == 'alt':
        for i in range(5): xs.append(a + (i // 2) * p if i % 2 == 0 else b - (i // 2) * q)
    st = R.choice(['Which number comes next in the series', 'What is the next term of the series', 'Choose the number that continues the series'])
    return f"{st}: {', '.join(map(str, xs[:4]))}, ?", xs[4], near(xs[4])

def missing():
    a, d = R.randint(3, 30), R.randint(3, 12); r = R.randint(2, 3)
    xs = [a * r ** i for i in range(5)] if R.random() < .5 else [a + d * i * i for i in range(5)]
    i = R.randint(1, 3); ans = xs[i]; show = [str(x) if j != i else '?' for j, x in enumerate(xs)]
    return f"Which number should replace the question mark: {', '.join(show)}?", ans, near(ans)

def lseries():
    if R.random() < .5:
        s, d = R.randint(0, 3), 1; xs = []; p = s
        for _ in range(5): xs.append(L[p]); p += d; d += 1
        if p - d + 1 > 25: return None
        return f"Which letter comes next: {', '.join(xs[:4])}, ?", xs[4], [L[L.index(xs[4]) + 1], L[L.index(xs[4]) - 1], L[L.index(xs[3]) + 1]]
    s = R.randint(0, 5)
    xs = [L[s + i] + L[25 - s - i] for i in range(5)]
    return f"Which pair comes next: {', '.join(xs[:4])}, ?", xs[4], [xs[4][0] + L[25 - s - 3], L[s + 5] + xs[4][1], xs[4][::-1]]

WORDS = ['MANGO', 'GRAPE', 'TIGER', 'CLOUD', 'RIVER', 'PLANT', 'SMILE', 'BRAIN', 'CHAIR', 'FRUIT', 'LIGHT', 'OCEAN', 'STONE', 'TRAIN', 'MOUSE', 'PAPER', 'WATER', 'EARTH', 'LEMON', 'QUEEN']
def code():
    w1, w2 = R.sample(WORDS, 2); kind = R.choice(['shift', 'rev', 'opp', 'shiftrev'])
    k = R.choice([1, 2, 3, -1])
    f = {'shift': lambda w: ''.join(L[(L.index(c) + k) % 26] for c in w),
         'rev': lambda w: w[::-1],
         'opp': lambda w: ''.join(L[25 - L.index(c)] for c in w),
         'shiftrev': lambda w: ''.join(L[(L.index(c) + k) % 26] for c in w)[::-1]}[kind]
    a = f(w2)
    wr = {''.join(L[(L.index(c) + k + 1) % 26] for c in w2), w2[::-1], ''.join(L[(L.index(c) - k) % 26] for c in w2), ''.join(L[25 - L.index(c)] for c in w2), a[::-1]} - {a}
    wr = list(wr); R.shuffle(wr)
    return f"In a certain code, {w1} is written as {f(w1)}. How is {w2} written in that code?", a, wr[:3]

def numcode():
    w1, w2 = R.sample(['CAT', 'DOG', 'BAT', 'SUN', 'PEN', 'BOOK', 'GAME', 'FISH', 'KITE', 'STAR', 'MOON', 'BALL'], 2)
    v = lambda w: sum(L.index(c) + 1 for c in w)
    return f"If each letter stands for its place in the alphabet (A = 1, B = 2 … Z = 26) and {w1} = {v(w1)}, what is {w2}?", v(w2), near(v(w2))

TRIP = [(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15), (12, 16, 20)]
def walkdist():
    a, b, c = R.choice(TRIP); n = R.choice(NM)
    d1, d2 = R.choice([('North', 'East'), ('South', 'West'), ('East', 'North'), ('West', 'South'), ('North', 'West')])
    return f"{n} walks {a} km {d1}, then turns and walks {b} km {d2}. How far is {n} from the starting point (in a straight line)?", f"{c} km", [f"{a+b} km", f"{c+1} km", f"{b-a} km" if b - a != c else f"{c+2} km"]

DIRS = ['North', 'East', 'South', 'West']
def turns():
    n = R.choice(NM); s = R.randint(0, 3); seq = [R.choice(['left', 'right', 'right', 'left', 'about']) for _ in range(R.randint(3, 4))]
    p = s
    for t in seq: p = (p + {'left': -1, 'right': 1, 'about': 2}[t]) % 4
    txt = ', then '.join('turns ' + ({'about': 'around (180°)'}.get(t, t)) for t in seq)
    return f"{n} faces {DIRS[s]}, {txt}. Which direction does {n} face now?", DIRS[p], [d for d in DIRS if d != DIRS[p]]

def rank():
    a, b = R.randint(5, 25), R.randint(5, 25); n = R.choice(NM)
    if R.random() < .5:
        return f"In a class, {n} ranks {ords(a)} from the top and {ords(b)} from the bottom. How many students are in the class?", a + b - 1, [a + b, a + b - 2, a + b + 1]
    t = a + b + R.randint(2, 10)
    return f"In a row of {t} children, {n} is {ords(a)} from the left. What is {n}'s position from the right?", ords(t - a + 1), [ords(t - a), ords(t - a + 2), ords(a)]

def calendar():
    s = R.randint(0, 6); m = R.randint(1, 11); leap = R.random() < .3
    days = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    off = sum(days[:m]); ans = D[(s + off) % 7]
    yr = 'a leap year' if leap else 'a non-leap year'
    return f"In {yr}, 1 January is a {D[s]}. What day of the week is 1 {M[m]}?", ans, [D[(s + off + 1) % 7], D[(s + off - 1) % 7], D[(s + off + 2) % 7]]

def realdate():
    y = R.randint(1950, 2024); mo = R.randint(1, 12); d = R.randint(1, 28)
    base = datetime.date(y, mo, d); k = R.choice([30, 45, 60, 100])
    t = base + datetime.timedelta(days=k)
    return f"{d} {M[mo-1]} {y} was a {D[base.weekday()]}. What day of the week was it {k} days later?", D[t.weekday()], [D[(t.weekday() + 1) % 7], D[(t.weekday() - 1) % 7], D[(t.weekday() + 3) % 7]]

def clockangle():
    h = R.randint(1, 11); m = R.choice([10, 20, 25, 30, 40, 50, 15, 45])
    a = abs(30 * h - 5.5 * m); a = min(a, 360 - a)
    f = lambda x: (f"{x:g}°")
    return f"What is the smaller angle between the hour hand and the minute hand of a clock at {h}:{m:02d}?", f(a), [f(abs(30 * h - 6 * m) % 360 or 15), f(a + 15), f(abs(a - 30) or 45)]

def mirror():
    h = R.randint(1, 11); m = R.choice([5, 10, 15, 20, 25, 35, 40, 50])
    tot = 12 * 60 - (h * 60 + m); ah, am = divmod(tot, 60); ah = ah or 12
    return f"A clock seen in a mirror shows {h}:{m:02d}. What is the actual time?", f"{ah}:{am:02d}", [f"{h}:{60-m:02d}", f"{12-h}:{m:02d}", f"{ah}:{(am+5)%60:02d}"]

REL = [("Pointing to a man, Riya says, 'He is the son of my grandfather's only son.' How is the man related to Riya?", 'Brother', ['Cousin', 'Uncle', 'Father']),
       ("A is the brother of B. B is the daughter of C. How is A related to C?", 'Son', ['Brother', 'Father', 'Nephew']),
       ("P is the father of Q. Q is the sister of R. R is the son of S. How is S related to P (if S is a woman)?", 'Wife', ['Sister', 'Mother', 'Daughter']),
       ("Introducing a girl, Aman says, 'She is the daughter of my father's only son.' How is the girl related to Aman?", 'Daughter', ['Sister', 'Niece', 'Cousin']),
       ("X is the mother of Y. Y is the brother of Z. Z is the father of W. How is X related to W?", 'Grandmother', ['Mother', 'Aunt', 'Sister']),
       ("M's father is N's son. How is N related to M?", 'Grandparent', ['Uncle', 'Brother', 'Son']),
       ("If D is the brother of E, and E is the mother of F, how is D related to F?", 'Uncle (mother\'s brother)', ['Father', 'Brother', 'Grandfather']),
       ("Pointing to a photo, Kabir says, 'Her mother is the only daughter of my mother.' How is Kabir related to the girl in the photo?", 'Uncle (mother\'s brother)', ['Father', 'Brother', 'Cousin']),
       ("A woman says, 'My son's sister's grandfather is my father.' How is the grandfather related to the woman's children?", 'Maternal grandfather', ['Paternal grandfather', 'Uncle', 'Father']),
       ("G is the husband of H. I is the daughter of H. J is the brother of G. How is J related to I?", 'Uncle', ['Father', 'Brother', 'Cousin'])]
def rel(i=[0]):
    x = REL[(i[0] + C) % len(REL)]; i[0] += 1; return x

def numanalogy():
    k = R.choice(['sq', 'cube', 'sq1', 'dbl3'])
    f = {'sq': lambda n: n * n, 'cube': lambda n: n ** 3, 'sq1': lambda n: n * n + 1, 'dbl3': lambda n: 2 * n + 3}[k]
    a, b = R.sample(range(3, 13 if k != 'cube' else 9), 2)
    return f"Find the missing term: {a} : {f(a)} :: {b} : ?", f(b), near(f(b))

def oddnum():
    k = R.choice(['prime', 'square', 'cube'])
    if k == 'prime': xs = R.sample([11, 13, 17, 19, 23, 29, 31, 37, 41, 43], 3); o = R.choice([21, 27, 33, 39, 49, 51, 57])
    elif k == 'square': xs = [x * x for x in R.sample(range(4, 15), 3)]; o = R.choice([x * x + 2 for x in range(4, 15)])
    else: xs = [x ** 3 for x in R.sample(range(2, 8), 3)]; o = R.choice([x ** 3 + 1 for x in range(2, 8)] + [50, 100])
    allx = xs + [o]; R.shuffle(allx)
    return f"Which number is the odd one out: {', '.join(map(str, allx))}?", o, xs

def symop():
    a, b, c, d = R.randint(2, 9), R.randint(2, 9), R.randint(2, 6), R.randint(2, 9)
    # '+' means '×', '×' means '−', '−' means '+'
    real = a * b - c + d
    return f"If '+' means '×', '×' means '−' and '−' means '+', what is the value of {a} + {b} × {c} − {d}?", real, [a + b * c - d, (a + b) * c - d, real + c]

def age():
    b = R.randint(6, 20); k = R.choice([2, 3]); y = R.randint(3, 6)
    a = k * b
    # find m such that (a - y) = m (b - y)
    if (b - y) <= 0 or (a - y) % (b - y): return None
    m = (a - y) // (b - y)
    if m <= k: return None
    return f"A father is {k} times as old as his son. {y} years ago, he was {m} times as old as the son. How old is the son now?", b, near(b)

def between():
    a, b = sorted(R.sample(range(26), 2))
    if b - a < 4: return None
    return f"How many letters are there between {L[a]} and {L[b]} in the English alphabet?", b - a - 1, [b - a, b - a + 1, b - a - 2]

def posletter():
    r = R.randint(8, 18); k = R.randint(3, 7)
    p = 26 - r + 1 - k
    if p < 1: return None
    return f"Which letter is {ords(k)} to the left of the {ords(r)} letter from the right end of the English alphabet?", L[p - 1], [L[p], L[p - 2], L[26 - r + k]]

def squares():
    n = R.randint(3, 6)
    return f"How many squares of all sizes are there in a {n} × {n} grid of small squares?", sum(i * i for i in range(1, n + 1)), [n * n, n * n + n, sum(i * i for i in range(1, n + 1)) + 1]

def hands():
    n = R.randint(6, 20)
    return f"At a party, each of {n} people shakes hands once with every other person. How many handshakes take place?", n * (n - 1) // 2, [n * (n - 1), n * n // 2, n * (n - 1) // 2 + n]

def digits():
    d = R.randint(1, 9); N = R.choice([50, 100, 200])
    c = sum(str(i).count(str(d)) for i in range(1, N + 1))
    return f"How many times does the digit {d} appear when you write all the numbers from 1 to {N}?", c, near(c)

def dictorder():
    base = R.choice([['CAPTAIN', 'CAPITAL', 'CAPTURE', 'CAPSULE', 'CAPABLE'], ['PRESENT', 'PREVENT', 'PREDICT', 'PREPARE', 'PRECISE'], ['STATION', 'STATUS', 'STATUE', 'STATE', 'STATIC'], ['MOTION', 'MOTHER', 'MOTIVE', 'MOTOR', 'MOTTO']])
    w = R.sample(base, 4); k = R.randint(2, 3); s = sorted(w)
    return f"When the words {', '.join(w)} are arranged in dictionary order, which word comes {ords(k)}?", s[k - 1], [x for x in w if x != s[k - 1]]

def syllog():
    S = [("All pens are pencils. All pencils are erasers.", "All pens are erasers"), ("All roses are flowers. Some flowers are red.", "No definite conclusion about roses being red"),
         ("No cat is a dog. All dogs are animals.", "Some animals are not cats"), ("All squares are rectangles. All rectangles are quadrilaterals.", "All squares are quadrilaterals"),
         ("Some books are pens. All pens are boxes.", "Some books are boxes"), ("All mangoes are fruits. No fruit is a vegetable.", "No mango is a vegetable")]
    st, a = R.choice(S)
    wr = {"All pens are erasers": ["All erasers are pens", "No pen is an eraser", "Some erasers are not pencils"],
          "No definite conclusion about roses being red": ["All roses are red", "No rose is red", "All red things are roses"],
          "Some animals are not cats": ["All animals are dogs", "Some cats are dogs", "All animals are cats"],
          "All squares are quadrilaterals": ["All quadrilaterals are squares", "No rectangle is a square", "Some squares are not rectangles"],
          "Some books are boxes": ["All boxes are books", "No book is a box", "All books are pens"],
          "No mango is a vegetable": ["Some mangoes are vegetables", "All vegetables are mangoes", "All fruits are mangoes"]}[a]
    return f"Statements: {st} Which conclusion definitely follows?", a, wr

T = [series, missing, lseries, code, numcode, walkdist, turns, rank, calendar, clockangle, mirror, rel, numanalogy, oddnum, symop, between, posletter, squares, hands, digits, dictorder]
if C >= 8: T += [realdate, age, syllog]
out, seen = [], set()
for subj, n in WANT:
    got, tries, use = 0, 0, {}
    while got < n and tries < 5000:
        tries += 1; f = R.choice(T)
        if use.get(f, 0) >= max(2, n // 10 + 1): continue
        r = f()
        if not r: continue
        q, a, wr = r; a = str(a); opts = [a]
        for w in wr:
            w = str(w)
            if w.lower() not in [o.lower() for o in opts]: opts.append(w)
        if len(opts) < 4 or q in seen: continue
        seen.add(q); use[f] = use.get(f, 0) + 1; got += 1
        out.append(f"class{C}|{subj}|Logical Reasoning|{q}|" + '|'.join(opts[:4]))
print('\n'.join(out))

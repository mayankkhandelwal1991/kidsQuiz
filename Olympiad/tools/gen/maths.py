#!/usr/bin/env python3
"""Mathematics questions (Mathematical Reasoning + Achievers) for Olympiad Classes 6-10, answers computed.

Usage: python3 maths.py classN seed MR_count ACH_count > add-file
"""
import random, sys, math
from fractions import Fraction as F

C = int(sys.argv[1].replace('class', ''))
R = random.Random(int(sys.argv[2]) * 1000 + C + 77)
N_MR, N_ACH = int(sys.argv[3]), int(sys.argv[4])
NM = ['Aarav', 'Diya', 'Kabir', 'Meher', 'Rohan', 'Tara', 'Vihaan', 'Isha', 'Arjun', 'Naina']
def near(a, k=3, step=None):
    s = step or max(1, abs(a) // 10 or 1)
    c = [a + d for d in (s, -s, 2 * s, 1, -1, 3 * s) if a + d != a]
    R.shuffle(c); return c[:k]
def fr(x):
    x = F(x); return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

# ---- Class 6 ----
def c6_hcf():
    g = R.randint(3, 12); a, b = g * R.choice([2, 3, 5, 7]), g * R.choice([4, 9, 11, 13])
    if math.gcd(a, b) != g: return None
    return f"What is the HCF of {a} and {b}?", g, [g * 2, a * b // g, g + 1]
def c6_lcm():
    a, b = R.sample([4, 6, 8, 9, 10, 12, 14, 15, 18], 2); l = a * b // math.gcd(a, b)
    return f"Two bells ring together now. One rings every {a} minutes and the other every {b} minutes. After how many minutes will they next ring together?", f"{l} minutes", [f"{a*b} minutes" if a * b != l else f"{l*2} minutes", f"{a+b} minutes", f"{math.gcd(a,b)} minutes"]
def c6_prime():
    lo = R.choice([20, 30, 40, 50, 60, 70]); P = [p for p in range(lo, lo + 10) if all(p % d for d in range(2, int(p ** .5) + 1))]
    return f"How many prime numbers are there between {lo} and {lo+10}?", len(P), near(len(P), step=1)
def c6_int():
    a, b = R.randint(-30, -5), R.randint(8, 40)
    return f"The temperature at night was {a} °C. By noon it rose by {b} °C. What was the temperature at noon?", f"{a+b} °C", [f"{a-b} °C", f"{-a+b} °C", f"{a+b+2} °C"]
def c6_frac():
    d1, d2 = R.sample([2, 3, 4, 5, 6, 8], 2); n1, n2 = R.randint(1, d1 - 1), R.randint(1, d2 - 1)
    s = F(n1, d1) + F(n2, d2)
    return f"What is {n1}/{d1} + {n2}/{d2}?", fr(s), [f"{n1+n2}/{d1+d2}", fr(s + F(1, d1 * d2)), fr(abs(F(n1, d1) - F(n2, d2)) or F(1, 2))]
def c6_perim():
    s = R.randint(5, 30); k = R.choice([('square', 4), ('regular hexagon', 6), ('regular pentagon', 5), ('equilateral triangle', 3)])
    return f"A {k[0]} has each side {s} cm. What is its perimeter?", f"{k[1]*s} cm", [f"{s*s} cm", f"{(k[1]+1)*s} cm", f"{k[1]+s} cm"]
def c6_area():
    a, b, c = R.randint(6, 20), R.randint(4, 12), R.randint(2, 5)
    if c >= b: return None
    return f"A rectangular sheet is {a} cm by {b} cm. A square of side {c} cm is cut from one corner. What area is left?", f"{a*b-c*c} sq cm", [f"{a*b} sq cm", f"{a*b-c} sq cm", f"{2*(a+b)} sq cm"]
def c6_angle():
    h = R.randint(1, 11)
    a = min(30 * h, 360 - 30 * h)
    return f"What angle do the hands of a clock make at exactly {h} o'clock (the smaller angle)?", f"{a}°", [f"{a+30}°", f"{abs(a-30) or 15}°", f"{360-a}°"]
def c6_pattern():
    n = R.randint(4, 12)
    return f"Matchsticks are used to make a row of squares joined side by side. How many matchsticks are needed for {n} squares?", 3 * n + 1, [4 * n, 3 * n, 3 * n + 2]
def c6_tri():
    n = R.randint(5, 15)
    return f"What is the {n}th triangular number (1, 3, 6, 10, …)?", n * (n + 1) // 2, [n * n, n * (n - 1) // 2, n * (n + 1)]
def c6_div():
    n = R.choice([1236, 4512, 7344, 9180, 2475, 3618, 5049, 8125])
    ds = [d for d in (3, 4, 5, 9, 11) if n % d == 0]; nd = [d for d in (2, 3, 4, 5, 6, 8, 9, 11) if n % d]
    if not ds or len(nd) < 3: return None
    return f"Which of these numbers divides {n} exactly?", R.choice(ds), R.sample(nd, 3)
def c6_data():
    xs = [R.randint(10, 40) for _ in range(5)]; tot = sum(xs)
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    return f"A shop sold {', '.join(f'{d}: {x}' for d, x in zip(days, xs))} pens. How many pens were sold in all?", tot, near(tot)
# ---- Class 7 ----
def c7_mean():
    xs = [R.randint(20, 90) for _ in range(5)]; s = sum(xs); xs[-1] += (5 - s % 5) % 5; s = sum(xs)
    return f"Find the mean of {', '.join(map(str, xs))}.", s // 5, [sorted(xs)[2] if sorted(xs)[2] != s // 5 else s // 5 + 3, s // 5 + 2, s // 4]
def c7_median():
    xs = R.sample(range(5, 60), 7)
    return f"What is the median of {', '.join(map(str, xs))}?", sorted(xs)[3], [xs[3] if xs[3] != sorted(xs)[3] else sorted(xs)[2], sorted(xs)[4], sum(xs) // 7 if sum(xs) // 7 != sorted(xs)[3] else sorted(xs)[1]]
def c7_eq():
    x, a, b = R.randint(2, 15), R.randint(2, 9), R.randint(1, 30)
    return f"Solve: {a}x + {b} = {a*x+b}", f"x = {x}", [f"x = {x+1}", f"x = {x-1}", f"x = {a*x+b-b+a}" if a * x + a != x else f"x = {x+2}"]
def c7_pct():
    p = R.choice([12, 15, 20, 25, 30, 35, 40]); n = R.choice([200, 300, 400, 500, 600, 800, 1200])
    return f"A shirt costs ₹{n}. It is sold at {p}% off. What is the sale price?", f"₹{n - n*p//100}", [f"₹{n*p//100}", f"₹{n - p}", f"₹{n + n*p//100}"]
def c7_ratio():
    a, b = R.randint(1, 5), R.randint(2, 7)
    if math.gcd(a, b) != 1 or a == b: return None
    t = (a + b) * R.randint(5, 20)
    return f"₹{t} is shared between two friends in the ratio {a} : {b}. What is the larger share?", f"₹{t*max(a,b)//(a+b)}", [f"₹{t*min(a,b)//(a+b)}", f"₹{t//2}", f"₹{t*max(a,b)//(a+b)+a}"]
def c7_exp():
    a, m, n = R.choice([2, 3, 5]), R.randint(2, 6), R.randint(2, 5)
    return f"Simplify: {a}^{m} × {a}^{n}", f"{a}^{m+n}", [f"{a}^{m*n}", f"{a*a}^{m+n}", f"{a}^{abs(m-n) or 1}"]
def c7_dec():
    a, b = R.randint(11, 99) / 10, R.randint(2, 9)
    return f"What is {a} × {b}?", f"{round(a*b, 1):g}", [f"{round(a*b/10, 2):g}", f"{round(a*b+0.1*b, 1):g}", f"{round(a+b, 1):g}"]
def c7_tri():
    a, b = R.sample(range(25, 85, 5), 2)
    if a + b >= 170: return None
    return f"In a triangle, two angles are {a}° and {b}°. What is the exterior angle at the third vertex?", f"{a+b}°", [f"{180-a-b}°", f"{360-a-b}°", f"{a+b+10}°"]
def c7_rat():
    n1, d1, n2, d2 = R.randint(1, 5), R.choice([3, 4, 5, 7]), R.randint(1, 5), R.choice([2, 3, 6, 8])
    if math.gcd(n1, d1) != 1 or math.gcd(n2, d2) != 1 or n1 == d1 or n2 == d2: return None
    r = F(-n1, d1) * F(n2, d2)
    return f"Multiply: (−{n1}/{d1}) × ({n2}/{d2})", fr(r).replace('-', '−'), [fr(-r), fr(F(-n1 * d2, d1 * n2)).replace('-', '−'), fr(F(-n1 - n2, d1 + d2)).replace('-', '−')]
def c7_si():
    p, r, t = R.choice([1000, 2000, 5000, 4000, 2500]), R.choice([4, 5, 6, 8, 10]), R.randint(2, 5)
    si = p * r * t // 100
    return f"Find the simple interest on ₹{p} at {r}% per year for {t} years.", f"₹{si}", [f"₹{p*r//100}", f"₹{p+si}", f"₹{si+p*r//100}"]
def c7_algebra():
    a, b, x = R.randint(2, 6), R.randint(1, 9), R.randint(-4, 5)
    v = a * x * x - b * x
    return f"Find the value of {a}x² − {b}x when x = {x}.", v, [a * x * x + b * x if a * x * x + b * x != v else v + 2, (a * x) ** 2 - b * x if (a * x) ** 2 - b * x != v else v - 3, v + a]
# ---- Class 8 ----
def c8_sqrt():
    n = R.randint(21, 99)
    return f"What is the square root of {n*n}?", n, [n + 1, n - 1, n + 10]
def c8_cbrt():
    n = R.randint(4, 22)
    return f"What is the cube root of {n**3}?", n, [n + 1, n - 1, n * 3]
def c8_pfit():
    cp = R.randrange(200, 2000, 50); p = R.choice([5, 10, 12, 15, 20, 25])
    if cp * p % 100: return None
    return f"An article bought for ₹{cp} is sold at a profit of {p}%. What is the selling price?", f"₹{cp + cp*p//100}", [f"₹{cp - cp*p//100}", f"₹{cp + p}", f"₹{cp*p//100}"]
def c8_ci():
    p, r = R.choice([1000, 2000, 5000, 10000, 8000]), R.choice([5, 10, 20])
    a = p * (100 + r) ** 2 // 10000
    return f"Find the compound interest on ₹{p} for 2 years at {r}% per year, compounded yearly.", f"₹{a-p}", [f"₹{2*p*r//100}", f"₹{a}", f"₹{a-p+p*r//100}"]
def c8_ident():
    a = R.choice([101, 99, 102, 98, 103, 97, 1001, 51, 49])
    return f"Using an identity, find {a}².", a * a, [a * a + 10, a * a - 100, a * a + 1]
def c8_quad():
    k = R.choice([('pentagon', 5), ('hexagon', 6), ('octagon', 8), ('decagon', 10)])
    return f"What is the sum of the interior angles of a {k[0]}?", f"{(k[1]-2)*180}°", [f"{k[1]*180}°", f"{(k[1]-1)*180}°", f"{360}°"]
def c8_ext():
    n = R.choice([5, 6, 8, 9, 10, 12, 15, 18, 20])
    return f"Each exterior angle of a regular polygon is {360//n}°. How many sides does it have?", n, [n + 1, n - 1, 360 // n]
def c8_trap():
    a, b, h = R.randint(6, 20), R.randint(4, 18), R.randint(4, 12)
    if (a + b) * h % 2: return None
    return f"Find the area of a trapezium with parallel sides {a} cm and {b} cm and height {h} cm.", f"{(a+b)*h//2} sq cm", [f"{(a+b)*h} sq cm", f"{a*b} sq cm", f"{(a+b)*h//2 + h} sq cm"]
def c8_cuboid():
    l, b, h = R.randint(3, 12), R.randint(2, 9), R.randint(2, 8)
    return f"What is the total surface area of a cuboid {l} cm × {b} cm × {h} cm?", f"{2*(l*b+b*h+h*l)} sq cm", [f"{l*b*h} sq cm", f"{l*b+b*h+h*l} sq cm", f"{2*(l*b+b*h+h*l)+l} sq cm"]
def c8_prop():
    w, d = R.randint(4, 12), R.randint(6, 24); w2 = R.choice([x for x in range(2, 30) if (w * d) % x == 0 and x != w] or [w * 2])
    return f"{w} workers can build a wall in {d} days. How many days will {w2} workers take (working at the same rate)?", w * d // w2, [d * w2 // w if d * w2 // w != w * d // w2 else d + 1, w * d // w2 + 2, d]
def c8_lineq():
    x = R.randint(2, 20); a, b = R.randint(2, 5), R.randint(1, 4)
    if a == b: return None
    c = R.randint(1, 20); d = a * x + c - b * x
    return f"Solve: {a}x + {c} = {b}x + {d}", f"x = {x}", [f"x = {x+1}", f"x = {-x}", f"x = {x+2}"]
def c8_expo():
    a, m = R.choice([2, 3, 5, 10]), R.randint(2, 4)
    return f"What is the value of {a}^(−{m})?", f"1/{a**m}", [f"−{a**m}", f"{a*m}", f"1/{a*m}"]
# ---- Class 9 ----
def c9_rem():
    a, b, c, k = R.randint(1, 4), R.randint(-6, 6), R.randint(-9, 9), R.randint(-3, 3)
    v = a * k ** 3 + b * k + c
    p = f"{a}x³ {'+' if b >= 0 else '−'} {abs(b)}x {'+' if c >= 0 else '−'} {abs(c)}"
    return f"What is the remainder when {p} is divided by (x {'−' if k >= 0 else '+'} {abs(k)})?", v, [a * (-k) ** 3 - b * k + c, v + a, c]
def c9_quad():
    x, y = R.choice([-1, 1]) * R.randint(1, 9), R.choice([-1, 1]) * R.randint(1, 9)
    q = {(1, 1): 'Quadrant I', (-1, 1): 'Quadrant II', (-1, -1): 'Quadrant III', (1, -1): 'Quadrant IV'}[(1 if x > 0 else -1, 1 if y > 0 else -1)]
    return f"In which quadrant does the point ({x}, {y}) lie?", q, [z for z in ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'] if z != q]
def c9_heron():
    a, b, c = R.choice([(13, 14, 15), (5, 12, 13), (6, 8, 10), (9, 10, 17), (7, 15, 20), (10, 13, 13), (8, 15, 17)])
    s = (a + b + c) // 2; A = int(math.isqrt(s * (s - a) * (s - b) * (s - c)))
    return f"Using Heron's formula, find the area of a triangle with sides {a} cm, {b} cm and {c} cm.", f"{A} sq cm", [f"{A*2} sq cm", f"{a*b//2} sq cm" if a * b // 2 != A else f"{A+6} sq cm", f"{s} sq cm"]
def c9_sphere():
    r = R.choice([7, 14, 21, 3.5])
    sa = F(22, 7) * 4 * F(r) ** 2
    return f"Find the surface area of a sphere of radius {r:g} cm (π = 22/7).", f"{float(sa):g} sq cm", [f"{float(sa/2):g} sq cm", f"{float(sa*F(r)/3):g} sq cm", f"{float(sa/4):g} sq cm"]
def c9_cone():
    r, h = R.choice([(7, 24), (5, 12), (6, 8), (9, 12), (8, 15)]); l = int(math.isqrt(r * r + h * h))
    return f"A cone has radius {r} cm and height {h} cm. What is its slant height?", f"{l} cm", [f"{r+h} cm", f"{h-r} cm", f"{l+1} cm"]
def c9_rationalise():
    a = R.choice([2, 3, 5, 7])
    return f"Rationalise the denominator of 1/(√{a} + 1).", f"(√{a} − 1)/{a-1}", [f"(√{a} + 1)/{a-1}", f"(√{a} − 1)/{a+1}", f"√{a} − 1"]
def c9_lin():
    a, b = R.randint(1, 5), R.randint(1, 5); x = R.randint(0, 6); c = a * x + b * R.randint(0, 6)
    sols = [(x0, (c - a * x0) // b) for x0 in range(0, 12) if (c - a * x0) % b == 0 and (c - a * x0) >= 0]
    if not sols: return None
    s = R.choice(sols)
    wr = [(s[0] + 1, s[1]), (s[1], s[0]) if (s[1], s[0]) != s and a * s[1] + b * s[0] != c else (s[0], s[1] + 1), (s[0], s[1] + 2)]
    return f"Which of these is a solution of {a}x + {b}y = {c}?", f"({s[0]}, {s[1]})", [f"({p}, {q})" for p, q in wr if a * p + b * q != c]
def c9_mean():
    xs = [R.randint(1, 9) for _ in range(4)]; fs = [R.randint(1, 6) for _ in range(4)]
    tot = sum(x * f for x, f in zip(xs, fs)); n = sum(fs)
    if tot % n: return None
    return f"Find the mean: values {', '.join(map(str, xs))} with frequencies {', '.join(map(str, fs))}.", tot // n, [sum(xs) // 4 if sum(xs) // 4 != tot // n else tot // n + 1, tot // n + 2, tot // 4]
def c9_angle():
    a = R.randrange(25, 80, 5)
    return f"Two parallel lines are cut by a transversal. One interior angle on the same side is {a}°. What is the other?", f"{180-a}°", [f"{a}°", f"{90-a if a < 90 else a-90}°", f"{360-a}°"]
def c9_circle():
    a = R.randrange(40, 140, 10)
    return f"An arc of a circle makes an angle of {a}° at the centre. What angle does it make at any point on the remaining part of the circle?", f"{a//2}°", [f"{a}°", f"{2*a}°", f"{180-a}°"]
# ---- Class 10 ----
def c10_ap():
    a, d, n = R.randint(-10, 20), R.choice([-4, -3, 2, 3, 5, 7]), R.randint(8, 25)
    return f"How many terms of the AP {a}, {a+d}, {a+2*d}, … are needed so that the last term is {a+(n-1)*d}?", n, [n + 1, n - 1, n + 2]
def c10_quad():
    p, q = R.sample(range(-9, 10), 2)
    if 0 in (p, q): return None
    b, c = -(p + q), p * q
    eq = f"x² {'+' if b >= 0 else '−'} {abs(b)}x {'+' if c >= 0 else '−'} {abs(c)} = 0"
    return f"What are the roots of {eq}?", f"{min(p,q)} and {max(p,q)}", [f"{-max(p,q)} and {-min(p,q)}", f"{min(p,q)+1} and {max(p,q)-1}", f"{min(p,q)*2} and {max(p,q)}"]
def c10_trig():
    T = [('sin 60° × cos 30°', '3/4'), ('tan 30° × tan 60°', '1'), ('2 sin 30° cos 30°', '√3/2'), ('cos²45° + sin²45°', '1'), ('sin 45° × cos 45°', '1/2'), ('tan²60° − 1', '2'), ('1 + tan²45°', '2'), ('sin 90° − cos 60°', '1/2'), ('cos 0° + sin 0°', '1'), ('2 tan 45°', '2')]
    q, a = R.choice(T)
    return f"Find the value of {q}.", a, [x for x in ['3/4', '1', '√3/2', '1/2', '2', '0', '√3'] if x != a][:3] if R.random() < .5 else [x for x in ['0', '√3', '1/4', '3/2', '2', '1'] if x != a][:3]
def c10_prob():
    r, b, g = R.randint(2, 8), R.randint(2, 8), R.randint(1, 6); t = r + b + g
    return f"A bag has {r} red, {b} blue and {g} green balls. One ball is picked at random. What is the probability that it is NOT blue?", fr(F(r + g, t)), [fr(F(b, t)), fr(F(r, t)), fr(F(r + g, t + 1))]
def c10_dist():
    x1, y1 = R.randint(-5, 5), R.randint(-5, 5); a, b, c = R.choice([(3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 6, 10)])
    return f"Find the distance between ({x1}, {y1}) and ({x1+a}, {y1+b}).", c, [a + b, c + 1, c * c]
def c10_vol():
    r, h = R.choice([7, 14, 3.5]), R.choice([6, 9, 12, 15, 21])
    v = F(22, 7) * F(r) ** 2 * h
    return f"Find the volume of a cone of radius {r:g} cm and height {h} cm (π = 22/7).", f"{float(v/3):g} cubic cm", [f"{float(v):g} cubic cm", f"{float(v*2/3):g} cubic cm", f"{float(v/6):g} cubic cm"]

POOL = {6: ([c6_hcf, c6_prime, c6_int, c6_frac, c6_perim, c6_area, c6_angle, c6_pattern, c6_tri, c6_div, c6_data], [c6_lcm, c6_area, c6_pattern, c6_hcf]),
        7: ([c7_mean, c7_median, c7_eq, c7_pct, c7_ratio, c7_exp, c7_dec, c7_tri, c7_rat, c7_si, c7_algebra, c6_int], [c7_ratio, c7_si, c7_algebra, c7_tri, c7_pct]),
        8: ([c8_sqrt, c8_cbrt, c8_pfit, c8_ident, c8_quad, c8_ext, c8_trap, c8_cuboid, c8_lineq, c8_expo, c7_mean], [c8_ci, c8_prop, c8_trap, c8_cuboid, c8_ext]),
        9: ([c9_rem, c9_quad, c9_heron, c9_sphere, c9_cone, c9_rationalise, c9_lin, c9_mean, c9_angle, c9_circle], [c9_rem, c9_heron, c9_lin, c9_mean, c9_sphere]),
        10: ([c10_ap, c10_quad, c10_trig, c10_prob, c10_dist, c10_vol, c9_heron, c9_mean], [c10_ap, c10_quad, c10_prob, c10_vol, c9_rem])}
out, seen = [], set()
for fl, n, sec in [(POOL[C][0], N_MR, 'Mathematical Reasoning'), (POOL[C][1], N_ACH, 'Achievers Section')]:
    got, tries, use = 0, 0, {}
    while got < n and tries < 5000:
        tries += 1; f = R.choice(fl)
        if use.get(f, 0) >= max(2, n // len(fl) + 2): continue
        r = f()
        if not r: continue
        q, a, wr = r; a = str(a); opts = [a]
        for w in wr:
            w = str(w)
            if w.lower() not in [o.lower() for o in opts]: opts.append(w)
        if len(opts) < 4 or q in seen: continue
        seen.add(q); use[f] = use.get(f, 0) + 1; got += 1
        out.append(f"class{C}|mathematics|{sec}|{q}|" + '|'.join(opts[:4]))
import re
print('\n'.join(re.sub(r'(?<![\w])-(\d)', r'−\1', l) for l in out))

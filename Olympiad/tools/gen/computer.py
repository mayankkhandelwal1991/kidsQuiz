#!/usr/bin/env python3
"""Computer questions with calculated answers for Olympiad Classes 6-10:
binary/hex, spreadsheet formulas, Python output, storage units, Scratch moves.

Usage: python3 computer.py classN seed main_count ach_count > add-file
"""
import random, sys

C = int(sys.argv[1].replace('class', ''))
R = random.Random(int(sys.argv[2]) * 1000 + C + 313)
N_MAIN, N_ACH = int(sys.argv[3]), int(sys.argv[4])
SEC = {6: 'Computers and IT', 7: 'Computers and Information Technology', 8: 'Computers', 9: 'Computers and IT', 10: 'Computers and IT'}[C]
def near(a, k=3):
    c = [a + d for d in (1, -1, 2, -2, 10, 4) if a + d >= 0 and a + d != a]; R.shuffle(c); return c[:k]

def bin2dec():
    n = R.randint(9, 60 if C < 8 else 250)
    return f"What is the binary number {bin(n)[2:]} in decimal?", n, near(n)
def dec2bin():
    n = R.randint(9, 60 if C < 8 else 250); b = bin(n)[2:]
    w = {bin(n + 1)[2:], bin(n - 1)[2:], b[::-1] if b[::-1] != b else bin(n + 2)[2:], bin(n ^ 2)[2:]} - {b}
    return f"Convert the decimal number {n} to binary.", b, list(w)
def binadd():
    a, b = R.randint(3, 20), R.randint(3, 20); s = a + b
    return f"Add the binary numbers {bin(a)[2:]} + {bin(b)[2:]}.", bin(s)[2:], [bin(s + 1)[2:], bin(abs(a - b))[2:] or '0', bin(s - 1)[2:]]
def hex2dec():
    n = R.randint(17, 255)
    return f"What is the hexadecimal number {hex(n)[2:].upper()} in decimal?", n, near(n)
def dec2hex():
    n = R.randint(17, 255); h = hex(n)[2:].upper()
    return f"Convert the decimal number {n} to hexadecimal.", h, [hex(n + 1)[2:].upper(), hex(n - 1)[2:].upper(), hex(n + 16)[2:].upper()]
def octal():
    n = R.randint(9, 63)
    return f"What is the octal number {oct(n)[2:]} in decimal?", n, near(n)
def units():
    k = R.choice([('KB', 'bytes', 1024), ('MB', 'KB', 1024), ('GB', 'MB', 1024)]); m = R.randint(2, 8)
    return f"How many {k[1]} are there in {m} {k[0]} (1 {k[0]} = 1024 {k[1]})?", m * 1024, [m * 1000, m * 1024 // 2, m * 1024 + 1024]
def bits():
    m = R.randint(2, 16)
    return f"How many bits are there in {m} bytes?", m * 8, [m * 4, m * 10, m * 16]
def files():
    size = R.choice([2, 4, 5, 8]); cap = R.choice([1, 2, 4])
    n = cap * 1024 // size
    return f"How many {size} MB photos can fit on a {cap} GB pen drive (1 GB = 1024 MB)?", n, [cap * 1000 // size, n // 2, n * 2]
def sheet():
    xs = [R.randint(2, 40) for _ in range(4)]
    f, v = R.choice([('SUM', sum(xs)), ('MAX', max(xs)), ('MIN', min(xs)), ('AVERAGE', sum(xs) / 4), ('COUNT', 4)])
    if f == 'AVERAGE' and sum(xs) % 4: return None
    v = int(v)
    cells = ', '.join(f"A{i+1} = {x}" for i, x in enumerate(xs))
    return f"In a spreadsheet, {cells}. What does =" + f"{f}(A1:A4) show?", v, near(v) if f != 'COUNT' else [3, 5, sum(xs)]
def sheet2():
    a, b, c = R.randint(2, 20), R.randint(2, 20), R.randint(2, 6)
    return f"In a spreadsheet, B1 = {a}, B2 = {b} and B3 = {c}. What does =(B1+B2)*B3 show?", (a + b) * c, [a + b * c, a * b * c, (a + b) * c + c]
def sheetif():
    m = R.randint(20, 90)
    return f"Cell C2 has {m}. What does =IF(C2>=40,\"Pass\",\"Fail\") show?", 'Pass' if m >= 40 else 'Fail', ['Fail' if m >= 40 else 'Pass', 'TRUE', 'Error']
def scratch():
    k, n, s = R.randint(2, 6), R.randint(5, 20), R.randint(-50, 50)
    return f"A Scratch sprite is at x = {s}. It runs 'repeat {k}: change x by {n}'. What is x now?", s + k * n, [s + n, k * n, s + k * n + n]
def turtle():
    a = R.choice([(3, 120), (4, 90), (5, 72), (6, 60), (8, 45)])
    return f"To draw a regular polygon with {a[0]} sides, a turtle repeats 'move, then turn'. What angle should it turn each time?", f"{a[1]}°", [f"{180-a[1]}°", f"{360//(a[0]+1)}°", f"{a[1]*2}°"]
def py_arith():
    a, b = R.randint(5, 30), R.randint(2, 9)
    op = R.choice(['//', '%', '**' if b < 4 else '*', '+'])
    v = eval(f"{a}{op}{b}")
    return f"What is the output of print({a} {op} {b}) in Python?", v, near(v) + [a / b if op == '//' else a + b]
def py_str():
    w = R.choice(['PYTHON', 'OLYMPIAD', 'COMPUTER', 'KEYBOARD', 'NETWORK', 'BINARY'])
    i, j = sorted(R.sample(range(len(w) + 1), 2))
    if j - i < 2: return None
    return f"In Python, if s = '{w}', what is s[{i}:{j}]?", w[i:j], [w[i:j + 1], w[i + 1:j + 1], w[i:j - 1] if j - 1 > i else w[0]]
def py_len():
    w = R.choice(['hello world', 'kids quiz', 'India 2025', 'data', 'Python 3'])
    return f"What does len('{w}') return in Python?", len(w), near(len(w))
def py_loop():
    a, b, s = R.randint(1, 5), R.randint(6, 12), R.choice([1, 2])
    v = sum(range(a, b, s))
    return f"What is printed?  total = 0; for i in range({a}, {b}{', ' + str(s) if s != 1 else ''}): total += i; print(total)", v, near(v) + [sum(range(a, b + 1, s))]
def py_list():
    xs = R.sample(range(1, 30), 5); i = R.randint(-3, 4)
    return f"In Python, if nums = {xs}, what is nums[{i}]?", xs[i], [xs[(i + 1) % 5], xs[(i - 1) % 5], i]
def py_bool():
    a, b = R.randint(1, 20), R.randint(1, 20)
    e = R.choice([f"{a} > {b} and {b} > 5", f"{a} < {b} or {a} == {b}", f"not {a} == {b}"])
    v = str(eval(e))
    return f"What does print({e}) show in Python?", v, ['False' if v == 'True' else 'True', 'Error', 'None']
def logic():
    a, b = R.randint(0, 1), R.randint(0, 1)
    g, f = R.choice([('AND', lambda x, y: x & y), ('OR', lambda x, y: x | y), ('XOR', lambda x, y: x ^ y), ('NAND', lambda x, y: 1 - (x & y)), ('NOR', lambda x, y: 1 - (x | y))])
    return f"What is the output of a {g} gate when the inputs are A = {a} and B = {b}?", f(a, b), [1 - f(a, b), 'Undefined', 2]
def ip():
    k = R.choice([('IPv4', '32 bits'), ('IPv6', '128 bits')])
    return f"How long is an {k[0]} address?", k[1], [x for x in ['32 bits', '128 bits', '64 bits', '16 bits'] if x != k[1]]

T = {6: [bin2dec, dec2bin, units, bits, files, sheet, scratch, turtle],
     7: [bin2dec, dec2bin, binadd, units, files, sheet, sheet2, scratch, turtle, octal],
     8: [bin2dec, dec2bin, binadd, hex2dec, octal, sheet, sheet2, sheetif, py_arith, py_len, logic, files],
     9: [dec2bin, binadd, hex2dec, dec2hex, sheet2, sheetif, py_arith, py_str, py_len, py_loop, py_list, py_bool, logic, ip],
     10: [hex2dec, dec2hex, binadd, sheetif, py_arith, py_str, py_loop, py_list, py_bool, logic, ip, sheet2]}[C]
out, seen = [], set()
for n, sec in [(N_MAIN, SEC), (N_ACH, 'Achievers Section')]:
    got, tries, use = 0, 0, {}
    while got < n and tries < 5000:
        tries += 1; f = R.choice(T)
        if use.get(f, 0) >= max(2, n // len(T) + 2): continue
        r = f()
        if not r: continue
        q, a, wr = r; a = str(a); opts = [a]
        for w in wr:
            w = str(w)
            if w.lower() not in [o.lower() for o in opts]: opts.append(w)
        if len(opts) < 4 or q in seen: continue
        seen.add(q); use[f] = use.get(f, 0) + 1; got += 1
        out.append(f"class{C}|computer|{sec}|{q}|" + '|'.join(opts[:4]))
print('\n'.join(out))

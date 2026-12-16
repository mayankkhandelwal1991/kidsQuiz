#!/usr/bin/env python3
"""Make the free printable worksheets: worksheets/<class>.pdf, their preview pictures and worksheets/index.html.

  ~/.venvs/worksheets/bin/python tools/worksheets/make.py            (pip: segno for the QR codes; needs Google Chrome, pdftoppm)

Questions: content.py. Every sheet has its own QR code: app/?s=worksheet&m=print&p=<class>_<sheet> opens Google Play,
so Play Console (and Admin: promo clicks) shows which sheet brings families."""
import glob, html, json, os, random, re, shutil, subprocess, sys, tempfile
import segno
from content import C, NAMES
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(D + '/../..'); OUT = ROOT + '/worksheets'
SITE = 'https://mayankkhandelwal1991.github.io/kidsQuiz/'
esc = lambda s: html.escape(str(s), quote=False)
def emo(e, px):
    f = '-'.join('%x' % ord(c) for c in e if ord(c) != 0xfe0f); p = f'{ROOT}/images/emoji/{f}.svg'
    if not os.path.exists(p): sys.exit('no picture for ' + e)
    return f'<img class="e" src="file://{p}" style="width:{px}px;height:{px}px">'
def txt(s, ans=None):   # ___ = a line to write on, a/b = a fraction
    s = re.sub(r'(?<![\w<])(\d+)/(\d+)', r'<span class="fr"><i>\1</i><i>\2</i></span>', s.replace(' & ', ' &amp; '))
    s = s.replace('____', '<span class="ln wide"></span>')
    return s.replace('___', '<span class="ln"></span>')
def is_pic(s): return not re.search(r'[\wऀ-ॿ]', s)
SH = {'c': '<circle cx="50" cy="50" r="40"/>', 's': '<rect x="12" y="12" width="76" height="76"/>', 't': '<polygon points="50,8 93,90 7,90"/>'}

def block(b, rnd):
    """-> (html, answers as text or '')"""
    kind, title, data, o = b; h = ''; A = []
    if kind == 'trace':
        for t, p, w in data:
            big = 'sm' if o.get('small') else ''
            pics = emo(p, 34) * w if isinstance(w, int) else (emo(p, 54) + f'<b>{w}</b>' if p else '')
            h += f'<div class="tr {big}"><div class="pics">{pics}</div><div class="row"><span class="ink">{t}</span>' + f'<span class="dim">{t}</span>' * 4 + '<span class="box"></span>' * (2 if p else 4) + '</div></div>'
    elif kind == 'count':
        for p, n in data:
            if o.get('choose'):
                ch = sorted({n, *rnd.sample([x for x in range(max(1, n - 2), n + 3) if x != n], 2)}); r = ''.join(f'<span class="num">{x}</span>' for x in ch)
            else: r = '<span class="wb"></span>'
            h += f'<div class="cnt"><div class="many">{emo(p, 46 if n <= 6 else 42) * n}</div><div class="r">{r}</div></div>'; A += [] if o.get('noans') else [n]
    elif kind == 'fill':
        h = f'<div class="g" style="--c:{o.get("cols", 1)}">' + ''.join(f'<div class="q" style="min-height:{o.get("space", 0) + 30}px"><em>{i + 1}.</em><span>{txt(q)}</span></div>' for i, (q, a) in enumerate(data)) + '</div>'; A = [a for q, a in data]
    elif kind == 'picword':
        h = '<div class="g" style="--c:2">' + ''.join(f'<div class="q pw"><em>{i + 1}.</em>{emo(p, 70)}<span class="w">{w.replace("_", "<u></u>")}</span></div>' for i, (p, w, a) in enumerate(data)) + '</div>'; A = [w.replace('_', a) for p, w, a in data]
    elif kind == 'pick':
        h = f'<div class="g" style="--c:{o.get("cols", 1)}">' + ''.join(f'<div class="q"><em>{i + 1}.</em><span class="pk">' + (f'<span class="pq">{emo(q, 46) if is_pic(q) else txt(q)}</span>' if q else '') + ''.join(f'<span class="ch{" cp" if is_pic(c) else ""}">{emo(c, 84) if is_pic(c) else esc(c)}</span>' for c in cs) + '</span></div>' for i, (q, cs, a) in enumerate(data)) + '</div>'
        for q, cs, a in data: assert a in cs, (q, a)
        A = [] if o.get('noans') else [a for q, cs, a in data]
    elif kind == 'match':
        L = [a for a, b in data]; Rr = [b for a, b in data]; M = Rr[:]
        while any(x == y for x, y in zip(M, Rr)): rnd.shuffle(M)
        pic = lambda s, px: emo(s, px) if is_pic(s) else esc(s); cls = 'mt pic' if any(map(is_pic, Rr)) else 'mt'
        h = f'<div class="{cls}">' + ''.join(f'<div><span>{pic(a, 64)}</span><i></i><i></i><span>{pic(b, 64)}</span></div>' for a, b in zip(L, M)) + '</div>'
        nm = o.get('ans', {}); A = [] if o.get('big') else [f'{a} – {nm.get(b, b)}' for a, b in data]
    elif kind == 'shapes':
        order = [('c', 96), ('t', 80), ('s', 100), ('s', 66), ('c', 70), ('t', 104), ('t', 72), ('s', 90), ('c', 108), ('s', 78), ('t', 92), ('c', 84)]
        h = '<div class="shp">' + ''.join(f'<svg viewBox="0 0 100 100" width="{w}" height="{w}" fill="#fff" stroke="#1e1b4b" stroke-width="3">{SH[k]}</svg>' for k, w in order) + '</div>'
    elif kind == 'bigger':
        h = '<div class="big3">' + ''.join('<div>' + (emo(e, 120) + emo(e, 56) if i % 2 else emo(e, 56) + emo(e, 120)) + '</div>' for i, e in enumerate(data)) + '</div>'
    return f'<section><h2>{title}</h2>{h}</section>', A

CSS = open(D + '/sheet.css', encoding='utf8').read()
def qr(url): return segno.make(url, error='m').svg_inline(border=2, dark='#1e1b4b', omitsize=True)
def build(slug):
    name, age = NAMES[slug]; rnd = random.Random('kq' + slug); S = C[slug]; pages = ''; ans = ''
    code = slug.replace('class-', 'c')
    for n, s in enumerate(S, 1):
        hi = ' lang="hi"' if s.get('lang') else ''; body = ''; al = ''
        for k, b in enumerate(s['blocks'], 1):
            h, A = block(b, rnd); body += h
            if A: al += f'<p><b>{b[1].split(".")[0].split("।")[0].rstrip("?")}:</b> ' + ' &nbsp; '.join(f'<nobr>{i}) {txt(str(a))}</nobr>' for i, a in enumerate(A, 1)) + '</p>'
        url = f'{SITE}app/?s=worksheet&m=print&p={code}_{s["id"]}'
        pages += f'''<div class="pg"><header><img src="file://{ROOT}/images/app-logo.png"><div><b>{name} · {s["sub"]}</b><h1{hi}>{s["t"]}</h1></div><div class="nm">Name <i></i><br>Date <i></i></div></header>
<main{hi} class="{slug}">{body}</main><footer>{qr(url)}<div><b>Play more {name} practice, free</b><span>Scan with a parent’s phone: quizzes, stories and games</span></div><small>Sheet {n} of {len(S)}<br>Pictures: Twemoji, CC-BY 4.0</small></footer></div>'''
        if al: ans += f'<div class="an"{hi}><h3>{n}. {s["sub"]}: {s["t"]}</h3>{al}</div>'
    if ans: pages += f'<div class="pg ans"><header><img src="file://{ROOT}/images/app-logo.png"><div><b>{name}</b><h1>Answers for parents and teachers</h1></div></header><main>{ans}</main><footer>{qr(SITE + "worksheets/")}<div><b>More free worksheets</b><span>{SITE.replace("https://", "")}worksheets/</span></div></footer></div>'
    return f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Kids Quiz worksheets: {name}</title><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Andika:wght@400;700&display=block" rel="stylesheet"><style>{CSS}</style></head><body>{pages}<script>document.title+="|"+[].map.call(document.querySelectorAll(".pg"),function(p,i){{var m=p.querySelector("main");var l=m.lastElementChild.getBoundingClientRect().bottom-m.getBoundingClientRect().top;return Math.round(100*l/m.clientHeight)}}).join(",")</script></body></html>'

def chrome(*a):
    t = tempfile.mkdtemp()
    try: return subprocess.run(['google-chrome', '--headless=new', '--user-data-dir=' + t, '--allow-file-access-from-files', '--virtual-time-budget=10000', *a], timeout=90, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL).stdout.decode()
    finally: shutil.rmtree(t, ignore_errors=True)
def main():
    os.makedirs(OUT, exist_ok=True); info = {}
    for slug in C:
        t = tempfile.mkdtemp(); f = t + '/s.html'; open(f, 'w', encoding='utf8').write(build(slug))
        full = re.search(r'<title>[^|]*\|([\d,]+)', chrome('--dump-dom', 'file://' + f)).group(1)
        pdf = f'{OUT}/kids-quiz-worksheets-{slug}.pdf'
        for k in range(5):   # the web fonts sometimes arrive late: print again until both are in the PDF
            chrome('--no-pdf-header-footer', '--print-to-pdf=' + pdf, 'file://' + f)
            fonts = subprocess.check_output(['pdffonts', pdf], stderr=subprocess.DEVNULL).decode()
            if 'Andika' in fonts and 'Serif' not in fonts and 'Times' not in fonts: break   # without Baloo 2 the headings fall back to a serif font
        else: sys.exit('fonts missing in ' + pdf)
        subprocess.check_call(['pdftoppm', '-jpeg', '-r', '50', '-f', '1', '-l', '2', pdf, t + '/p'])
        for i, p in enumerate(sorted(glob.glob(t + '/p*.jpg')), 1): shutil.copy(p, f'{OUT}/{slug}-{i}.jpg')
        n = int(re.search(r'Pages:\s+(\d+)', subprocess.check_output(['pdfinfo', pdf]).decode()).group(1)); info[slug] = n
        print(slug, 'pages', n, 'page fill % :', full, '%d KB' % (os.path.getsize(pdf) // 1024)); shutil.rmtree(t)
        if any(int(x) > 100 for x in full.split(',')): print('  TOO FULL: a page overflows')
    import page; page.write(info)
if __name__ == '__main__': main()

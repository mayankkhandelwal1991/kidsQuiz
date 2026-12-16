"""worksheets/index.html: the download page (found by Google; linked from the class pages)."""
import html, json, os
from content import C, NAMES
ROOT = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../..')
BASE = 'https://mayankkhandelwal1991.github.io/kidsQuiz/'
def write(info):
    cards = ''
    for s, (name, age) in NAMES.items():
        f = f'kids-quiz-worksheets-{s}.pdf'; subs = ', '.join(dict.fromkeys(x['sub'] for x in C[s])); n = len(C[s]); kb = round(os.path.getsize(f'{ROOT}/worksheets/{f}') / 1e6, 1)
        topics = ''.join(f'<li{" lang=hi" if x.get("lang") else ""}>{html.escape(x["sub"])}: {html.escape(x["t"])}</li>' for x in C[s])
        cards += f'''<article class="card" id="{s}"><a class="pv" href="{f}"><img src="{s}-1.jpg" alt="{name} worksheet 1" width="413" height="585" loading="lazy"><img src="{s}-2.jpg" alt="{name} worksheet 2" width="413" height="585" loading="lazy"></a>
<div><h2>{name} worksheets</h2><p class="muted">Age {age} · {subs}</p><ul>{topics}</ul><a class="btn" href="{f}" download data-c="{s}">⬇ Download {n} sheets (PDF{", with answers" if info[s] > n else ""})</a><p class="muted">{info[s]} A4 pages · {max(kb, .1)} MB</p></div></article>'''
    ld = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Kids Quiz', 'item': 'https://mayankkhandelwal1991.github.io/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Free printable worksheets', 'item': BASE + 'worksheets/'}]}
    desc = 'Free printable worksheets for LKG, UKG and Class 1 to 5: Maths, English, Hindi, EVS, Science, Social Studies and Computer practice sheets in PDF, with answers. No sign-up.'
    open(ROOT + '/worksheets/index.html', 'w', encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="en">
<head>
<!-- made by tools/worksheets/make.py: change it there -->
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Free Printable Worksheets: LKG, UKG, Class 1 to 5 (PDF with Answers) | Kids Quiz</title>
<meta name="description" content="{desc}"><link rel="canonical" href="{BASE}worksheets/">
<meta property="og:title" content="Free printable worksheets: LKG to Class 5"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:url" content="{BASE}worksheets/"><meta property="og:image" content="{BASE}worksheets/class-1-1.jpg">
<link rel="icon" href="../images/favicon/favicon.ico" sizes="any">
<style>*{{box-sizing:border-box}}body{{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif;color:#1e1b4b;background:#f5f3ff;line-height:1.5}}
header{{background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;padding:22px 16px;text-align:center}}header a{{color:#fff}}h1{{font-size:clamp(25px,5vw,38px);line-height:1.2;margin:6px 0}}main{{max-width:900px;margin:0 auto;padding:16px}}
.chips{{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0 0}}.chips a{{background:#fff;color:#4c1d95;border-radius:999px;padding:10px 16px;text-decoration:none;font-weight:700}}
.card{{background:#fff;border-radius:20px;padding:16px;margin:14px 0;box-shadow:0 4px 14px rgba(30,27,75,.08);display:flex;gap:18px;flex-wrap:wrap;scroll-margin-top:10px}}.card>div{{flex:1 1 280px}}.pv{{display:flex;gap:8px;flex:0 1 330px}}.pv img{{width:calc(50% - 4px);height:auto;border:1px solid #ddd6fe;border-radius:8px}}
h2{{margin:0;font-size:24px}}ul{{padding-left:20px;margin:8px 0}}.btn{{display:inline-block;background:#16a34a;color:#fff;border-radius:999px;padding:13px 20px;font-weight:700;text-decoration:none}}.dark{{background:#111827}}.muted{{color:#6b7280;font-size:14px;margin:4px 0}}footer{{max-width:900px;margin:0 auto;padding:0 16px 40px;color:#6b7280;font-size:14px}}</style>
<script type="application/ld+json">{json.dumps(ld)}</script>
</head>
<body>
<header><nav><a href="../class/">Syllabus by class</a> · <a href="../quiz-home.html">Play online</a></nav><h1>Free printable worksheets</h1><p>LKG, UKG and Class 1 to 5 · Maths, English, Hindi, EVS, Science, Social Studies and Computer · print in colour or black and white</p>
<div class="chips">{''.join(f'<a href="#{s}">{v[0]}</a>' for s, v in NAMES.items())}</div></header>
<main>{cards}
<section class="card"><div><h2>For teachers</h2><p>You may print and copy these sheets for your class, free. To give the same kind of practice as homework and see every score, make a class code in the free Kids Quiz app.</p><a class="btn dark" href="https://play.google.com/store/apps/details?id=com.mk.kidsquiz&amp;referrer=utm_source%3Dwebsite%26utm_medium%3Dworksheets%26utm_campaign%3Dseo">▶ Get the free app on Google Play</a></div></section></main>
<footer><p>Questions are written in our own words on the usual topics for each class. Pictures: Twemoji, CC-BY 4.0. <a href="../privacy_policy.html">Privacy policy</a></p></footer>
</body></html>
''')
    print('worksheets/index.html')

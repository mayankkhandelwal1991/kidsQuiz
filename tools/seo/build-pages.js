#!/usr/bin/env node
/* ============================================================
   SEO pages for Google web search (static HTML, no script needed to read them):
     class/<lkg|ukg|class-1..class-5>.html   chapter-wise syllabus practice with answers
     class/index.html                        all classes
     sitemap.xml                             for the main site (copy to the root site repo)
   Made from the app's own syllabus data, so the pages stay true to the app.
   Run after changing the syllabus:   node tools/seo/build-pages.js
   ============================================================ */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const SITE = 'https://mayankkhandelwal1991.github.io';
const BASE = SITE + '/kidsQuiz/';
const PLAY = (medium) => 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz&referrer=' + encodeURIComponent('utm_source=website&utm_medium=' + medium + '&utm_campaign=seo');

// same questions every build (the maths sums are made fresh in the app)
let seed = 20261205;
Math.random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const { SYL, books } = require('./load-syllabus.js')(ROOT);

const CLASSES = [
  { lv: 0, slug: 'lkg', name: 'LKG', age: '3–4', long: 'LKG (Lower Kindergarten / Nursery)' },
  { lv: -1, slug: 'ukg', name: 'UKG', age: '4–5', long: 'UKG (Upper Kindergarten)' },
  { lv: 1, slug: 'class-1', name: 'Class 1', age: '5–6', long: 'Class 1' },
  { lv: 2, slug: 'class-2', name: 'Class 2', age: '6–7', long: 'Class 2' },
  { lv: 3, slug: 'class-3', name: 'Class 3', age: '7–8', long: 'Class 3' },
  { lv: 4, slug: 'class-4', name: 'Class 4', age: '8–9', long: 'Class 4' },
  { lv: 5, slug: 'class-5', name: 'Class 5', age: '9–10', long: 'Class 5' },
  { lv: 6, slug: 'class-6', name: 'Class 6', age: '10–11', long: 'Class 6' },
  { lv: 7, slug: 'class-7', name: 'Class 7', age: '11–12', long: 'Class 7' },
  { lv: 8, slug: 'class-8', name: 'Class 8', age: '12–13', long: 'Class 8' },
  { lv: 9, slug: 'class-9', name: 'Class 9', age: '13–14', long: 'Class 9' },
  { lv: 10, slug: 'class-10', name: 'Class 10', age: '14–15', long: 'Class 10' },
];
// what is in each class's printable worksheets (tools/worksheets/content.py)
const WS = { lkg: '9 A4 sheets: tracing, counting, letters, shapes, Hindi, My World, Science and Social Studies', ukg: '8 A4 sheets with answers: counting, numbers, English words, Hindi letters, My World, Science and Social Studies',
  'class-1': '8 A4 sheets with answers: Maths, English, EVS, Science, Social Studies, Hindi and Computer', 'class-2': '8 A4 sheets with answers: Maths, English, EVS, Science, Social Studies, Hindi and Computer', 'class-3': '8 A4 sheets with answers: Maths, English, EVS, Science, Social Studies, Hindi and Computer',
  'class-4': '8 A4 sheets with answers: Maths, English, EVS, Science, Social Studies, Hindi and Computer', 'class-5': '8 A4 sheets with answers: Maths, English, Science, Social Studies, EVS, Hindi and Computer' };
const SUBJ_EN = { maths: 'Maths', english: 'English', grammar: 'English Grammar', evs: 'EVS', science: 'Science', social: 'Social Studies', hindi: 'Hindi', vyakaran: 'Hindi Grammar (Vyakaran)', computer: 'Computer' };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = (s) => String(s).replace(/<[^>]*>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

function questionsOf(ch, max) {
  const out = [], seen = {};
  for (const ex of ch.ex || []) {
    let qs = [];
    try { qs = SYL.draw(ex, 3); } catch (e) { continue; }
    for (const q of qs) {
      if (q.h || q.hc || !q.q || !q.a) continue;
      const t = plain(q.q);
      if (t.length < 8 || t.length > 160 || seen[t] || /<|\{/.test(q.q)) continue;
      seen[t] = 1; out.push({ q: t, a: plain(q.a), ex: ex.t });
      if (out.length >= max) return out;
      break;   // one per exercise first, so every kind of question shows
    }
  }
  return out;
}

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif;color:#1e1b4b;background:#f5f3ff;line-height:1.55}
main{max-width:860px;margin:0 auto;padding:18px 16px 48px}header.top{background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;padding:22px 16px;text-align:center}
header.top a{color:#fff}header.top a.web{color:#1e1b4b}h1{font-size:clamp(24px,5vw,36px);margin:6px 0}h2{margin:28px 0 8px;font-size:24px}h3{margin:18px 0 6px;font-size:18px}
.card{background:#fff;border-radius:18px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 14px rgba(30,27,75,.08)}
.cta{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:14px 0}.btn{display:inline-block;padding:12px 18px;border-radius:999px;font-weight:700;text-decoration:none}
.play{background:#111827;color:#fff}.web{background:#fde68a;color:#1e1b4b}ol.q{padding-left:22px;margin:6px 0}ol.q li{margin:4px 0}.ans{color:#047857;font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips a{background:#ede9fe;color:#4c1d95;border-radius:999px;padding:6px 12px;text-decoration:none;font-weight:600}
.muted{color:#6b7280;font-size:14px}nav.crumb{font-size:14px;margin-bottom:6px}footer{max-width:860px;margin:0 auto;padding:0 16px 40px;color:#6b7280;font-size:14px}`;

// Google ads (paused inside the Android app). String.raw keeps the \) as it is.
const ADS = String.raw`<script>(function(){var a=false;try{a=(typeof Android!=='undefined'&&!!Android)||/; wv\)/.test(navigator.userAgent||'');}catch(e){}window.adsbygoogle=window.adsbygoogle||[];window.adsbygoogle.requestNonPersonalizedAds=1;if(a)window.adsbygoogle.pauseAdRequests=1;})();</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6850862418034067"
     data-tag-for-age-treatment="1" data-max-ad-content-rating="G" crossorigin="anonymous"></script>`;

function page({ title, desc, canon, h1, sub, body, crumbs, ld }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
<meta property="og:url" content="${canon}"><meta property="og:image" content="${BASE}share-preview.png">
<meta name="google-play-app" content="app-id=com.mk.kidsquiz">
<link rel="icon" href="../images/favicon/favicon.ico" sizes="any"><link rel="icon" href="../images/favicon/favicon.svg" type="image/svg+xml">
<style>${CSS}</style>
${ld ? [].concat(ld).map((x) => '<script type="application/ld+json">' + JSON.stringify(x) + '</script>').join('\n') : ''}
${ADS}
</head>
<body>
<header class="top"><nav class="crumb">${crumbs}</nav><h1>${esc(h1)}</h1><p>${sub}</p>
<div class="cta"><a class="btn play" href="${PLAY('class-page')}">▶ Get the free app on Google Play</a><a class="btn web" href="../quiz-home.html">Play in the browser</a></div></header>
<main>${body}</main>
<footer><p>Kids Quiz is a free learning app for LKG, UKG and Class 1 to 10: syllabus practice, quizzes that read aloud, stories and rhymes, Olympiad papers and learning games. Child-safe, no chat, nothing to buy.
<a href="../privacy_policy.html">Privacy policy</a></p></footer>
</body>
</html>
`;
}

const allLinks = (cur) => '<div class="chips">' + CLASSES.map((c) => c.slug === cur ? '' : `<a href="${c.slug}.html">${esc(c.name)} syllabus</a>`).join('') + '</div>';
const urls = [];

for (const C of CLASSES) {
  const subs = SYL.SUBJECTS[C.lv] || [];
  const got = subs.map((s) => ({ s, b: books[C.lv + '/' + s.id] })).filter((x) => x.b && x.b.ch && x.b.ch.length);
  if (!got.length) continue;
  const names = got.map((x) => SUBJ_EN[x.s.id] || x.s.t);
  let nQ = 0, nCh = 0;
  let body = `<div class="card"><p>Free chapter-wise practice for <b>${esc(C.long)}</b> (age ${C.age}): ${esc(names.join(', '))}. Every chapter has an easy explanation, games and exercises in the Kids Quiz app — below are sample questions with answers for each chapter.</p>
<p class="muted">Chapters follow the usual CBSE / NCERT ${esc(C.name)} topics. Questions are written in our own words.</p>
<p><b>Subjects:</b> ${got.map((x) => `<a href="#${x.s.id}">${esc(SUBJ_EN[x.s.id] || x.s.t)}</a>`).join(' · ')}</p></div>`;
  if (WS[C.slug]) body += `<div class="card"><h2 style="margin-top:0">🖨️ Free ${esc(C.name)} worksheets to print</h2><p>${WS[C.slug]}.</p><a class="btn web" href="../worksheets/#${C.slug}">Get the free worksheets (PDF)</a></div>`;
  for (const { s, b } of got) {
    const nm = SUBJ_EN[s.id] || s.t, hi = s.lang === 'hi-IN';
    body += `<h2 id="${s.id}">${esc(C.name)} ${esc(nm)}${hi ? ' (' + esc(s.t) + ')' : ''}</h2><p class="muted">${b.ch.length} chapters</p>`;   // no book names: not linked to any publisher, and private
    for (const ch of b.ch) {
      if (!ch.ex || !ch.ex.length || ch.unit === true) continue;
      const qs = questionsOf(ch, 5); if (!qs.length) continue;
      nCh++; nQ += qs.length;
      const label = ch.kind ? ch.kind + (ch.lbl ? ' ' + ch.lbl : '') : 'Chapter ' + ch.n;
      body += `<div class="card"${hi ? ' lang="hi"' : ''}><h3>${esc(label)}: ${esc(plain(ch.t))}</h3>` +
        `<p class="muted">Practice: ${esc(ch.ex.map((e) => plain(e.t)).filter(Boolean).slice(0, 6).join(', '))}</p><ol class="q">` +
        qs.map((q) => `<li>${esc(q.q)} <span class="ans">Answer: ${esc(q.a)}</span></li>`).join('') +
        `</ol><a href="../syllabus/index.html#${C.lv}/${s.id}/${encodeURIComponent(ch.n)}">Practise “${esc(plain(ch.t))}” with games and more questions ›</a></div>`;
    }
  }
  // Questions parents ask (also given to Google as FAQPage data). Only facts that are true of the app.
  const faq = [
    [`What does my child learn in ${C.name} here?`, `${names.join(', ')}, chapter by chapter, for ${C.long} (age ${C.age}). Each chapter has a simple lesson, games and practice questions with answers.`],
    [`Is Kids Quiz free?`, `Yes. The app and this website are free to use. Some screens show ads; there is no chat with strangers.`],
    [`How long should my child practise each day?`, `About 10 to 15 minutes a day is enough: one chapter, one game and a few questions. Short, regular practice works better than long sessions.`],
    [`Can we practise without signing up?`, `Yes. Children can start as a guest. Signing in with Google keeps scores and progress safe across phones.`]
  ];
  body += `<h2>Questions parents ask</h2>` + faq.map(([q, a]) => `<div class="card"><h3 style="margin:0 0 4px;font-size:17px">${esc(q)}</h3><p style="margin:0">${esc(a)}</p></div>`).join('');
  body += `<h2>Other classes</h2>${allLinks(C.slug)}`;
  const title = `${C.name} Syllabus Practice: ${names.slice(0, 4).join(', ')} Questions with Answers | Kids Quiz`;
  const desc = `Free ${C.name} practice for every chapter of ${names.join(', ')}: ${nQ} sample questions with answers, plus lessons, games and tests in the Kids Quiz app (age ${C.age}).`;
  const canon = BASE + 'class/' + C.slug + '.html';
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Kids Quiz', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: 'Syllabus by class', item: BASE + 'class/' },
    { '@type': 'ListItem', position: 3, name: C.name + ' syllabus', item: canon }] };
  const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  fs.mkdirSync(path.join(ROOT, 'class'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'class', C.slug + '.html'), page({ title, desc, canon, h1: `${C.name} syllabus practice with answers`,
    sub: `${esc(names.join(' · '))} — chapter by chapter, free`, body, ld: [ld, ldFaq],
    crumbs: `<a href="${SITE}/">Kids Quiz</a> › <a href="./">Syllabus by class</a> › ${esc(C.name)}` }));
  urls.push(canon);
  console.log(C.slug, got.length, 'subjects', nCh, 'chapters', nQ, 'questions');
}

// class/index.html
{
  const body = '<div class="card"><p>Pick a class to see every subject and chapter with sample questions and answers. Practise each chapter with lessons, games and tests in the free Kids Quiz app.</p><p><a class="btn web" href="../worksheets/">🖨️ Free worksheets to print (PDF)</a></p></div>' +
    CLASSES.map((C) => {
      const subs = (SYL.SUBJECTS[C.lv] || []).filter((s) => books[C.lv + '/' + s.id]);
      return `<div class="card"><h2 style="margin-top:0"><a href="${C.slug}.html">${esc(C.name)} syllabus</a></h2><p>Age ${C.age} · ${esc(subs.map((s) => SUBJ_EN[s.id] || s.t).join(', '))}</p></div>`;
    }).join('');
  const canon = BASE + 'class/';
  fs.writeFileSync(path.join(ROOT, 'class', 'index.html'), page({ title: 'LKG, UKG and Class 1 to 10 Syllabus Practice with Answers | Kids Quiz', desc: 'Chapter-wise practice questions with answers for LKG, UKG and Class 1–10: Maths, English, Hindi, EVS, Science, Social Science and Computer. Free lessons, games and tests in the Kids Quiz app.',
    canon, h1: 'Syllabus practice: LKG to Class 10', sub: 'Maths · English · Hindi · EVS · Science · Social Science · Computer', body, crumbs: `<a href="${SITE}/">Kids Quiz</a> › Syllabus by class` }));
  urls.unshift(canon);
}

// sitemap for the main site (https://mayankkhandelwal1991.github.io/sitemap.xml)
const today = new Date().toISOString().slice(0, 10);
const more = ['', 'mayank-logic/', 'kidsQuiz/worksheets/', 'kidsQuiz/quiz-home.html', 'kidsQuiz/stories/index.html', 'kidsQuiz/Olympiad/index.html', 'kidsQuiz/games/index.html', 'kidsQuiz/games/threed/block_island_3d.html', 'kidsQuiz/activities/create.html', 'kidsQuiz/activities/maths.html', 'kidsQuiz/privacy_policy.html'].map((p) => SITE + '/' + p);
const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [...more.slice(0, 1), ...urls, ...more.slice(1)].map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'tools', 'seo', 'sitemap.xml'), sm);
console.log('sitemap', urls.length + more.length, 'urls -> tools/seo/sitemap.xml (copy to the root site repo)');

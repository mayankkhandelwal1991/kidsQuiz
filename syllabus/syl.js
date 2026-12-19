/* ============================================================
   SYLLABUS — the child's school books, chapter by chapter.
   Class → subjects (SUBJECTS below) → chapters → at least 3 exercises each,
   plus "unit mix" tests that take questions from several chapters.
   A subject's chapters live in syllabus/data/c<class>-<subject>.js, loaded only
   when it is opened; that file calls SYL.book({...}):
     { cls: 3, id: 'maths', ch: [ { n: 1, t: 'Numbers up to 10000', ex: [ EX, EX, EX ] } ],
       units: [ { t: 'Unit Test 1', s: 'Chapters 1–6', from: [1,2,3,4,5,6], n: 12 } ] }
   lf: the subject's lessons file (learn.js has its format: cards, solved examples, ways, games, home activities).
   A chapter can have kind: 'Poem' (shown instead of "Chapter n") and lbl: the badge (default n).
   EX = { t: 'Place value', q: [ ITEM… ], keep: 1 (questions in this order, e.g. a story) }   or   { t: …, g: function () { return ITEM; }, n: 8 }
   ITEM = [question, right answer, wrong, wrong, …]   (the choices are shuffled)
        or { q, a, w: [wrong…], tip, h: 1 (q is HTML), hc: 1 (choices are HTML) }
   Progress: kq_syl = { "3/maths/4/1": stars } (per child: profiles.js swaps kq_ keys).
   Wrong answers go to kq_mistakes, so "Fix my mistakes" brings them back.
   ============================================================ */
(function () {
  'use strict';
  if (window.SYL) return;
  // f: the data file (a literal path, so tools/bump-assets.py keeps its ?v= fresh); none = coming soon. lang: speech + font. Order = order on the page.
  var SUBJECTS = {
    0: [
      { id: 'english', t: 'English', ic: '🔤', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · letters and sounds', f: 'data/lkg-english.js?v=add9be80' },
      { id: 'maths', t: 'Maths', ic: '🔢', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · numbers, shapes, colours', f: 'data/lkg-maths.js?v=64a494d8' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · स्वर, व्यंजन, गिनती', lang: 'hi-IN', f: 'data/lkg-hindi.js?v=3caef1a5' },
      { id: 'evs', t: 'My World', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · me, family, animals', f: 'data/lkg-evs.js?v=7c677e1f' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · living things, colours, hot and cold, sky', f: 'data/lkg-science.js?v=8361d650' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · home, school, helpers, India', f: 'data/lkg-social.js?v=5d16fe2f' }
    ],
    '-1': [
      { id: 'english', t: 'English', ic: '🔤', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · phonics, words, sentences', f: 'data/ukg-english.js?v=9e979708' },
      { id: 'maths', t: 'Maths', ic: '🔢', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · numbers to 100, add, subtract', f: 'data/ukg-maths.js?v=5c3a6686' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · शब्द और मात्राएँ', lang: 'hi-IN', f: 'data/ukg-hindi.js?v=ad44cbae' },
      { id: 'evs', t: 'My World', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · senses, plants, helpers, safety', f: 'data/ukg-evs.js?v=51fc6723' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · animals, materials, light, movement', f: 'data/ukg-science.js?v=854a45c6' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · family, places, travel, India', f: 'data/ukg-social.js?v=30501562' }
    ],
    1: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · CBSE Class 1 topics', f: 'data/c1-maths.js?v=5a6ccf70' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · reading and grammar', f: 'data/c1-english.js?v=9a70be90' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · CBSE Class 1 topics', f: 'data/c1-evs.js?v=0773386c' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 1 science topics', f: 'data/c1-science.js?v=e664c746' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · family, places, work, our country', f: 'data/c1-social.js?v=7a598ce8' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · मात्राएँ, पाठ, व्याकरण', lang: 'hi-IN', f: 'data/c1-hindi.js?v=28b47c20' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer basics', f: 'data/c1-computer.js?v=c58def84' }
    ],
    2: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · CBSE Class 2 topics', f: 'data/c2-maths.js?v=91673938' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · reading and grammar', f: 'data/c2-english.js?v=f5f1a60d' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · CBSE Class 2 topics', f: 'data/c2-evs.js?v=c0a9471b' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 2 science topics', f: 'data/c2-science.js?v=515a26a2' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · places, maps, India and long ago', f: 'data/c2-social.js?v=8c2009db' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · पाठ और व्याकरण', lang: 'hi-IN', f: 'data/c2-hindi.js?v=5928f877' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer basics', f: 'data/c2-computer.js?v=201045a0' }
    ],
    3: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: "'I Did It' Mathematics 3", f: 'data/c3-maths.js?v=dbd2f327', lf: 'data/c3-maths-learn.js?v=9baeb5f8' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'I Care 3 · Environmental Studies', f: 'data/c3-evs.js?v=5aa34624', lf: 'data/c3-evs-learn.js?v=9a406c00' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 3 science topics', f: 'data/c3-science.js?v=ce730d79' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · Earth, India, work and long ago', f: 'data/c3-social.js?v=1234298b' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Communicate with Cambridge 3', f: 'data/c3-english.js?v=998c1646', lf: 'data/c3-english-learn.js?v=1572f5ec' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Grammar Gear 3', f: 'data/c3-grammar.js?v=f3918cab', lf: 'data/c3-grammar-learn.js?v=91c41a91' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'वितान हिंदी पाठमाला', lang: 'hi-IN', f: 'data/c3-hindi.js?v=45d2dd1b', lf: 'data/c3-hindi-learn.js?v=432badaa' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'व्याकरण संबोध 3', lang: 'hi-IN', f: 'data/c3-vyakaran.js?v=7a412974', lf: 'data/c3-vyakaran-learn.js?v=6202f188' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: "Let's Decode 3", f: 'data/c3-computer.js?v=f6c1543d', lf: 'data/c3-computer-learn.js?v=7b7577f1' }
    ],
    4: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · CBSE Class 4 topics', f: 'data/c4-maths.js?v=2037ca27' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · reading and grammar', f: 'data/c4-english.js?v=f254163a' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · CBSE Class 4 topics', f: 'data/c4-evs.js?v=7884d9bb' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 4 science topics', f: 'data/c4-science.js?v=4ce9a3fc' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · India, its people and government', f: 'data/c4-social.js?v=da2b86e3' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · पाठ और व्याकरण', lang: 'hi-IN', f: 'data/c4-hindi.js?v=9a35f5c4' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c4-computer.js?v=17ca3f13' }
    ],
    5: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · CBSE Class 5 topics', f: 'data/c5-maths.js?v=107b21c7' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · reading and grammar', f: 'data/c5-english.js?v=f6295797' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · science and social studies', f: 'data/c5-evs.js?v=bf55a017' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 5 science topics', f: 'data/c5-science.js?v=6502d381' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · the world, history and government', f: 'data/c5-social.js?v=485733f4' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · पाठ और व्याकरण', lang: 'hi-IN', f: 'data/c5-hindi.js?v=d3075205' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c5-computer.js?v=a1d3952d' }
    ],
    6: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics', f: 'data/c6-maths.js?v=3eb0097f' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c6-science.js?v=04162edc' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics', f: 'data/c6-social.js?v=35491ca7' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Grammar and writing · Poorvi themes', f: 'data/c6-english.js?v=b4574044' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'मल्हार के पाठ · व्याकरण और लेखन', lang: 'hi-IN', f: 'data/c6-hindi.js?v=b1d7a33b' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c6-computer.js?v=c3fd3a24' }
    ]
,
    7: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics (Parts 1 and 2)', f: 'data/c7-maths.js?v=967ea603' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c7-science.js?v=310e2ac8' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c7-social.js?v=942a3a06' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Grammar and writing · Poorvi themes', f: 'data/c7-english.js?v=868c6612' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'मल्हार के पाठ · व्याकरण और लेखन', lang: 'hi-IN', f: 'data/c7-hindi.js?v=ec1cb619' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c7-computer.js?v=602444a0' }
    ]
,
    8: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics (Parts 1 and 2)', f: 'data/c8-maths.js?v=229cd62a' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c8-science.js?v=3cbee892' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c8-social.js?v=79645afc' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Grammar and writing · Poorvi themes', f: 'data/c8-english.js?v=aa9da76f' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'मल्हार के पाठ · व्याकरण और लेखन', lang: 'hi-IN', f: 'data/c8-hindi.js?v=d5ee0575' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c8-computer.js?v=39d674ba' }
    ],
    9: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Manjari topics (Parts 1 and 2)', f: 'data/c9-maths.js' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Exploration topics', f: 'data/c9-science.js' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Understanding Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c9-social.js' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Grammar and writing · Kaveri themes', f: 'data/c9-english.js' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'गंगा के पाठ · व्याकरण और लेखन', lang: 'hi-IN', f: 'data/c9-hindi.js' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · IT, Python and AI', f: 'data/c9-computer.js' }
    ],
    10: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Mathematics topics', f: 'data/c10-maths.js' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Science topics', f: 'data/c10-science.js' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT History, Geography, Political Science and Economics topics', f: 'data/c10-social.js' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'First Flight · Footprints without Feet · grammar', f: 'data/c10-english.js' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'क्षितिज · कृतिका · व्याकरण और लेखन', lang: 'hi-IN', f: 'data/c10-hindi.js' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · IT, Python and AI', f: 'data/c10-computer.js' }
    ]
  };
  var books = {};
  function key(c, s) { return c + '/' + s; }
  function subjects(c) { return SUBJECTS[c] || []; }
  function subject(c, s) { return subjects(c).filter(function (x) { return x.id === s; })[0] || null; }
  function classes() { return Object.keys(SUBJECTS).map(Number); }
  function book(b) { books[key(b.cls, b.id)] = b; }
  var ROOT = (function () { var sc = document.currentScript && document.currentScript.src; return sc ? sc.replace(/[^/]*$/, '') : ''; })();
  /** Load a subject's chapters (once). Resolves with the book, or null. */
  function load(c, s) {
    var k = key(c, s);
    if (books[k]) return Promise.resolve(books[k]);
    var sub = subject(c, s); if (!sub || !sub.f) return Promise.resolve(null);
    function js(f) {
      return new Promise(function (res) {
        var el = document.createElement('script');
        el.src = ROOT + f;
        el.onload = function () { res(true); };
        el.onerror = function () { res(false); };
        document.head.appendChild(el);
      });
    }
    // the chapters, then the lessons (lf: "learn the chapter" pages, if the subject has them)
    return js(sub.f).then(function () { return sub.lf && books[k] ? js(sub.lf) : null; }).then(function () { return books[k] || null; });
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /** One question in the common form { q, a, w, tip, h, hc }. */
  function norm(it) {
    if (Array.isArray(it)) return { q: String(it[0]), a: String(it[1]), w: it.slice(2).map(String) };
    return { q: String(it.q), a: String(it.a), w: (it.w || []).map(String), tip: it.tip || '', h: it.h, hc: it.hc };
  }
  /** n questions from an exercise (all of them, shuffled, when it has fewer). */
  function draw(ex, n) {
    var out = [], seen = {};
    if (ex.g) {
      for (var t = 0; out.length < (n || ex.n || 8) && t < 200; t++) {
        var x = norm(ex.g()); if (seen[x.q]) continue; seen[x.q] = 1; out.push(x);
      }
      return out;
    }
    if (ex.keep) return ex.q.map(norm).slice(0, n || ex.n || 8);   // a story read in order
    return shuffle(ex.q.map(norm)).slice(0, n || ex.n || 8);
  }
  /** The answer and the wrong ones, shuffled; repeats removed. */
  function choices(x) {
    var seen = {}, l = [x.a].concat(x.w).filter(function (v) { if (seen[v]) return false; seen[v] = 1; return true; });
    return shuffle(l);
  }
  /** Questions for a unit mix: about the same number from every chapter it covers. */
  function mix(bk, from, n) {
    n = n || 12;
    var chs = bk.ch.filter(function (c) { return from.indexOf(c.n) >= 0; }), pool = [];
    chs.forEach(function (c) {
      var each = Math.max(1, Math.ceil(n / chs.length / c.ex.length));
      c.ex.forEach(function (ex) { draw(ex, each).forEach(function (x) { x.from = c.kind ? c.t : c.n; pool.push(x); }); });
    });
    var seen = {};
    return shuffle(pool).filter(function (x) { if (seen[x.q]) return false; seen[x.q] = 1; return true; }).slice(0, n);
  }

  function lsJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function stars(id) { return lsJ('kq_syl', {})[id] || 0; }
  /** Keep the best stars; returns how many more than before (0 = not better). */
  function setStars(id, n) {
    var all = lsJ('kq_syl', {}), old = all[id] || 0;
    if (n > old) { all[id] = n; setJ('kq_syl', all); return n - old; }
    return 0;
  }

  function got(c, s) { return books[key(c, s)] || null; }
  window.SYL = { SUBJECTS: SUBJECTS, got: got, subjects: subjects, subject: subject, classes: classes, book: book, load: load,
    norm: norm, draw: draw, choices: choices, mix: mix, shuffle: shuffle, stars: stars, setStars: setStars };
})();

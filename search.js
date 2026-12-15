/* 🔍 KQSearch: one search for every game, friends game, quiz, story and rhyme.
   KQSearch.open()   opens a full-screen search (type or tap a suggestion).
   Data is read on first open from the same files the pages use:
     data/games.json, data/stories.json, data/rhymes.json,
     the quiz topics (CATEGORIES in quiz-shared.js) and the friends games (multiplayer/index.html).
   Kids type loosely: every word may match the start of any word in a name or its tags,
   a small typo is forgiven, and "maths" finds the maths games and quizzes. */
(function () {
  if (window.KQSearch) return;
  var me = document.currentScript && document.currentScript.src || '';
  var ROOT = me ? me.replace(/search\.js(\?.*)?$/, '') : '';
  var ITEMS = null, loading = null, box = null;
  var KIND = {
    game: { t: 'Games', one: 'Game', ic: '1f3ae', c: '#FF5D73' }, multi: { t: 'Play with friends', one: 'Friends game', ic: '1f465', c: '#9B6BFF' },
    quiz: { t: 'Quizzes', one: 'Quiz', ic: '1f3af', c: '#38B6FF' }, story: { t: 'Stories', one: 'Story', ic: '1f4d6', c: '#FF9A2E' }, rhyme: { t: 'Rhymes', one: 'Rhyme', ic: '1f3b5', c: '#FF6FB5' }
  };
  var ORDER = ['game', 'quiz', 'story', 'rhyme', 'multi'];
  var SUGGEST = ['Maths', 'Animals', 'Snake', 'Space', 'Lion', 'Puzzle', 'Hindi', 'Riddles', 'Cricket', 'Words'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pic(e, px) { return typeof emojiImgHtml === 'function' ? emojiImgHtml(e, px, ROOT) : '<span style="font-size:' + Math.round(px * .8) + 'px">' + esc(e) + '</span>'; }
  function J(u) { return fetch(ROOT + u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function T(u) { return fetch(ROOT + u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }); }
  function myClass() { var l = null; try { l = parseInt(localStorage.getItem('kq_last_class'), 10); } catch (e) {} return isNaN(l) ? 1 : l; }

  function load() {
    if (ITEMS) return Promise.resolve(ITEMS);
    if (loading) return loading;
    var gamesP = (window.KQData && KQData.loadGames ? KQData.loadGames(ROOT + 'data/games.json').then(function (r) { return r.data; }) : J('data/games.json'));
    loading = Promise.all([gamesP.catch(function () { return null; }), J('data/stories.json'), J('data/rhymes.json'), T('multiplayer/index.html'),
      typeof CATEGORIES !== 'undefined' ? Promise.resolve('') : T('quiz-shared.js')]).then(function (r) {
      var out = [], m = r[0] || {}, cats = {};
      (m.categories || []).forEach(function (c) { cats[c.id] = c.title; });
      (m.games || []).forEach(function (g) { out.push({ k: 'game', t: g.title, ic: g.icon, tags: (cats[g.category] || '') + ' ' + (g.category || '') + ' ' + (g.how || '').slice(0, 120), go: 'games/index.html#g=' + encodeURIComponent(g.id || g.file) }); });
      ((r[1] || {}).stories || []).forEach(function (s) { out.push({ k: 'story', t: s.title, ic: s.cover, tags: (s.genres || []).join(' ') + ' story', go: 'stories/index.html#/s/' + encodeURIComponent(s.id) }); });
      ((r[2] || {}).rhymes || []).forEach(function (s) { out.push({ k: 'rhyme', t: s.title, ic: s.cover, tags: 'rhyme song poem', go: 'stories/index.html#/s/' + encodeURIComponent(s.id) }); });
      // friends games: the GAMES list in multiplayer/index.html  {f:'..',id:'..',ic:'..',nm:'..'}
      String(r[3] || '').replace(/\{\s*f:'([^']+)',\s*id:'([^']+)',\s*ic:'([^']+)',\s*nm:'([^']+)'/g, function (_, f, id, ic, nm) { out.push({ k: 'multi', t: nm, ic: ic, tags: 'friends two players multiplayer', go: 'multiplayer/index.html#g=' + encodeURIComponent(id) }); return _; });
      // quiz topics
      var qc = [];
      if (typeof CATEGORIES !== 'undefined') qc = CATEGORIES.slice();
      else String(r[4] || '').replace(/\{\s*id:\s*'([^']+)',\s*icon:\s*'([^']+)',\s*title:\s*'([^']+)'\s*\}/g, function (_, id, ic, t) { qc.push({ id: id, icon: ic, title: t }); return _; });
      qc.forEach(function (c) { out.push({ k: 'quiz', t: c.title + ' quiz', ic: c.icon, tags: c.id + (MATHS.indexOf(c.id) >= 0 ? ' maths' : '') + ' quiz questions', cat: c.id }); });
      var kid = 'You'; try { kid = ((JSON.parse(localStorage.getItem('kq_cached_auth') || 'null') || {}).name || localStorage.getItem('kq_nick') || 'You').trim().split(/\s+/)[0] || 'You'; } catch (e) {}
      out.forEach(function (x) { x.t = String(x.t || '').replace(/\{name\}/g, kid); x.n = norm(x.t); x.w = norm(x.t + ' ' + (x.tags || '')).split(' '); x.tw = x.n.split(' ').length; });
      ITEMS = out; return out;
    });
    return loading;
  }
  // Not every topic is offered to every class (same table as CAT_CLASS_RANGE / PRE_POOL_CATS in
  // quiz-shared.js, which the game hubs don't load): use the nearest class that has it.
  var RANGE = { multiply: [2, 5], reasoning: [2, 5], divide: [3, 5], mixedmath: [3, 5], animals: [1, 3], plants: [1, 4], geography: [2, 5], riddles: [2, 5], history: [3, 5], capitals: [3, 5] };
  var PRE = { 0: ['hindi', 'gk', 'english'], '-1': ['english', 'hindi', 'gk', 'space', 'science'] };
  var MATHS = ['addsub', 'multiply', 'divide', 'mixedmath', 'patterns', 'reasoning'];
  function classFor(cat) {
    var l = myClass(), g = (typeof CAT_CLASS_RANGE !== 'undefined' && CAT_CLASS_RANGE[cat]) || RANGE[cat] || [1, 5];
    if (l < 1 && ((typeof PRE_POOL_CATS !== 'undefined' ? PRE_POOL_CATS : PRE)[l] || []).indexOf(cat) >= 0) return l;
    return Math.max(g[0], Math.min(g[1], l));
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/math\b/g, 'maths').replace(/[^a-z0-9ऀ-ॿ]+/g, ' ').trim(); }
  function near(a, b) {   // one letter wrong, missing or extra (for words of 4+ letters)
    if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false;
    var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  function score(x, words, q) {
    var s = 0;
    if (x.n === q) s += 100; else if (x.n.indexOf(q) === 0) s += 60; else if (x.n.indexOf(q) >= 0) s += 40;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], hit = 0;
      for (var j = 0; j < x.w.length; j++) {
        var v = x.w[j]; if (!v) continue;
        if (v === w) { hit = Math.max(hit, j < x.tw ? 12 : 6); } else if (v.indexOf(w) === 0) { hit = Math.max(hit, j < x.tw ? 9 : 4); }
        else if (j < x.tw && (near(w, v) || w.length > 3 && near(w, v.slice(0, w.length)))) hit = Math.max(hit, 3);   // small typos: only in the name
      }
      if (!hit) return 0;
      s += hit;
    }
    return s;
  }
  function search(q) {
    q = norm(q); if (!q || !ITEMS) return [];
    var words = q.split(' ');
    return ITEMS.map(function (x) { return { x: x, s: score(x, words, q) }; }).filter(function (r) { return r.s > 0; })
      .sort(function (a, b) { return b.s - a.s; }).map(function (r) { return r.x; });
  }

  function css() {
    if (document.getElementById('kqsCss')) return;
    var st = document.createElement('style'); st.id = 'kqsCss'; st.textContent =
      '#kqs{position:fixed;inset:0;z-index:120;background:#EFF8FF;display:flex;flex-direction:column;font-family:Fredoka,"Baloo 2",sans-serif;color:#23305C;animation:kqsIn .22s ease-out}' +
      '@keyframes kqsIn{from{opacity:0;transform:translateY(16px)}}' +
      '#kqs .bar{display:flex;gap:10px;align-items:center;padding:max(14px,env(safe-area-inset-top)) 14px 10px;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}' +
      '#kqs .back{flex:none;width:48px;height:48px;border:0;border-radius:50%;background:#fff;font-size:22px;box-shadow:0 4px 0 rgba(35,48,92,.12);cursor:pointer;color:#23305C}' +
      '#kqs .in{flex:1;min-width:0;display:flex;align-items:center;gap:8px;background:#fff;border-radius:999px;padding:0 8px 0 16px;height:52px;box-shadow:0 4px 0 rgba(35,48,92,.12),0 0 0 3px #38B6FF inset}' +
      '#kqs input{flex:1;width:100%;min-width:0;border:0;outline:0;background:none;font:600 19px Fredoka,"Baloo 2",sans-serif;color:#23305C;-webkit-user-select:text;user-select:text}' +
      '#kqs input::placeholder{color:#94a3b8}' +
      '#kqs .x,#kqs .mic{flex:none;width:38px;height:38px;border:0;border-radius:50%;background:#EFF8FF;font-size:18px;cursor:pointer;color:#23305C}' +
      '#kqs .mic{background:#FF5D73;color:#fff}#kqs .mic.on{animation:kqsMic 1s ease-in-out infinite}@keyframes kqsMic{50%{transform:scale(1.15)}}' +
      '#kqs .body{flex:1;overflow-y:auto;padding:4px 14px calc(30px + env(safe-area-inset-bottom));max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}' +
      '#kqs h3{display:flex;align-items:center;gap:8px;margin:14px 2px 8px;font-size:18px;font-weight:700}#kqs h3 img{width:24px;height:24px}#kqs h3 small{color:#64748b;font-size:14px}' +
      '#kqs .sug{display:flex;flex-wrap:wrap;gap:8px}#kqs .sug button{border:0;border-radius:999px;background:#fff;padding:8px 14px;font:600 16px Fredoka,"Baloo 2",sans-serif;color:#23305C;box-shadow:0 3px 0 rgba(35,48,92,.1);cursor:pointer}' +
      '#kqs .rs{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:620px){#kqs .rs{grid-template-columns:1fr 1fr}}' +
      '#kqs .r{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:22px;background:#fff;padding:8px 14px 8px 8px;text-align:left;cursor:pointer;box-shadow:0 4px 0 rgba(35,48,92,.1);font-family:inherit;color:#23305C}' +
      '#kqs .r:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(35,48,92,.1)}' +
      '#kqs .r .p{flex:none;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:var(--c)}#kqs .r .p img{width:36px;height:36px}' +
      '#kqs .r b{display:block;font-size:17px;font-weight:600;line-height:1.15}#kqs .r small{display:block;font-size:13px;color:#64748b;font-weight:500}' +
      '#kqs .r i{margin-left:auto;font-style:normal;font-size:20px;color:var(--c);font-weight:700}' +
      '#kqs .none{text-align:center;padding:30px 10px;font-size:18px;font-weight:600}#kqs .none img{width:70px;height:70px;display:block;margin:0 auto 8px}';
    document.head.appendChild(st);
  }
  function row(x) {
    var K = KIND[x.k];
    return '<button type="button" class="r" data-i="' + ITEMS.indexOf(x) + '" style="--c:' + K.c + '"><span class="p">' + pic(x.ic, 36) + '</span><span><b>' + esc(x.t) + '</b><small>' + esc(K.one) + '</small></span><i>›</i></button>';
  }
  function paint(q) {
    var body = box.querySelector('.body');
    if (!ITEMS) { body.innerHTML = '<div class="none">Loading…</div>'; return; }
    if (!norm(q)) {
      var recent = []; try { recent = JSON.parse(localStorage.getItem('kq_search_recent') || '[]'); } catch (e) {}
      body.innerHTML = (recent.length ? '<h3>' + pic('🕘', 24) + ' You searched</h3><div class="sug">' + recent.map(function (s) { return '<button type="button" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' : '') +
        '<h3>' + pic('✨', 24) + ' Try these</h3><div class="sug">' + SUGGEST.map(function (s) { return '<button type="button" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>' +
        '<h3>' + pic('📦', 24) + ' Everything <small>' + ITEMS.length + '</small></h3><div class="sug">' + ORDER.map(function (k) { var n = ITEMS.filter(function (x) { return x.k === k; }).length; return n ? '<button type="button" data-k="' + k + '">' + pic(String.fromCodePoint(parseInt(KIND[k].ic, 16)), 22) + ' ' + KIND[k].t + ' ' + n + '</button>' : ''; }).join('') + '</div>';
      return;
    }
    var res = search(q), html = '';
    if (q.indexOf('\u0001k:') === 0) res = ITEMS.filter(function (x) { return x.k === q.slice(3); });
    if (!res.length) { body.innerHTML = '<div class="none">' + pic('🦉', 70) + 'No match for “' + esc(q) + '”.<br>Try a shorter word!</div><div class="sug" style="justify-content:center">' + SUGGEST.slice(0, 6).map(function (s) { return '<button type="button" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>'; return; }
    var kinds = []; res.forEach(function (x) { if (kinds.indexOf(x.k) < 0) kinds.push(x.k); });   // the group with the best match comes first
    kinds.forEach(function (k) {
      var g = res.filter(function (x) { return x.k === k; }); if (!g.length) return;
      html += '<h3>' + pic(String.fromCodePoint(parseInt(KIND[k].ic, 16)), 24) + ' ' + KIND[k].t + ' <small>' + g.length + '</small></h3><div class="rs">' + g.slice(0, 30).map(row).join('') + '</div>';
    });
    body.innerHTML = html;
  }
  function go(x, q) {
    try { if (q && norm(q).length > 1) { var r = JSON.parse(localStorage.getItem('kq_search_recent') || '[]').filter(function (s) { return s.toLowerCase() !== q.toLowerCase(); }); r.unshift(q.trim()); localStorage.setItem('kq_search_recent', JSON.stringify(r.slice(0, 6))); } } catch (e) {}
    try { if (window.KQFX) KQFX.play('tap'); } catch (e) {}
    var url = x.go;
    if (x.k === 'quiz') url = 'quiz/play.html#/c/' + classFor(x.cat) + '/' + encodeURIComponent(x.cat);
    var target = new URL(ROOT + url, location.href);
    if (target.pathname === location.pathname && target.hash) { close(); location.hash = target.hash; if (/#g=/.test(target.hash)) location.reload(); return; }
    location.href = target.href;
  }
  function close() { if (box) { box.remove(); box = null; document.documentElement.style.overflow = ''; } }
  function open(q0) {
    css(); close();
    box = document.createElement('div'); box.id = 'kqs'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Search');
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    box.innerHTML = '<div class="bar"><button type="button" class="back" aria-label="Back">←</button><label class="in">' + pic('🔍', 22) +
      '<input type="search" enterkeyhint="search" autocomplete="off" placeholder="Search games, quizzes, stories…" aria-label="Search">' +
      '<button type="button" class="x" aria-label="Clear" style="display:none">✕</button>' + (SR ? '<button type="button" class="mic" aria-label="Say it">🎤</button>' : '') + '</label></div><div class="body"></div>';
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden';
    var inp = box.querySelector('input'), x = box.querySelector('.x'), t = 0, cur = '';
    function set(q) { cur = q; x.style.display = q ? '' : 'none'; paint(q); }
    inp.oninput = function () { clearTimeout(t); t = setTimeout(function () { set(inp.value); }, 120); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { var f = box.querySelector('.r'); inp.blur(); if (f && search(inp.value).length === 1) f.click(); } if (e.key === 'Escape') close(); };
    x.onclick = function () { inp.value = ''; set(''); inp.focus(); };
    box.querySelector('.back').onclick = close;
    box.querySelector('.body').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.q) { inp.value = b.dataset.q; set(b.dataset.q); }
      else if (b.dataset.k) { inp.value = KIND[b.dataset.k].t; cur = '\u0001k:' + b.dataset.k; x.style.display = ''; paint(cur); }
      else if (b.dataset.i != null) go(ITEMS[+b.dataset.i], cur.charAt(0) === '\u0001' ? '' : inp.value);
    };
    var mic = box.querySelector('.mic');
    if (mic) mic.onclick = function () {
      try {
        var r = new SR(); r.lang = 'en-IN'; r.interimResults = false; r.maxAlternatives = 1;
        mic.classList.add('on'); r.onresult = function (e) { var s = e.results[0][0].transcript; inp.value = s; set(s); };
        r.onend = r.onerror = function () { mic.classList.remove('on'); }; r.start();
      } catch (e) { mic.classList.remove('on'); }
    };
    set(q0 || ''); if (q0) inp.value = q0;
    setTimeout(function () { inp.focus(); }, 80);
    load().then(function () { if (box) paint(cur); });
    return box;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box) close(); });
  window.addEventListener('popstate', function () { if (box) close(); });
  window.KQSearch = { open: open, close: close, search: function (q) { return load().then(function () { return search(q); }); } };
})();

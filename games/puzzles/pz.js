/* ============================================================================
   Brain Puzzles engine (games/puzzles/*.html) — one engine, many puzzle games.
   A game page sets up and calls:

     PZ.start({
       id: 'rebus', title: 'Rebus Puzzles', icon: '🧩',
       how: 'one line for grown-ups',
       levels: 15, perLevel: 5,                 // levels per class, puzzles per level
       make: function (c) { return puzzle; }     // c = context, below
     });

   Context c: c.cls 0..6 (0 LKG, 1 UKG, 2 Class 1 … 6 Class 5), c.level 1..levels,
   c.n (puzzle number in the level, 0-based), c.k (overall slot = (level-1)*perLevel+n),
   c.d = difficulty 0..1 inside the class (level 1 → 0, last level → 1),
   c.rnd() seeded 0..1 (same level = same puzzles), c.int(a,b), c.pick(arr), c.shuffle(arr),
   c.bank(items, tiersByClass) → an item from a hand-written bank (see PZ.bank).

   Puzzle: { show: html (big picture / question), ask: 'text read aloud and shown',
             options: ['A','B',…], answer: 'A',        // multiple choice (2–4)
             tiles: 'WORD',                           // OR: spell it with letter tiles
             why: 'short explanation after answering' }
   Emojis in show/options are drawn from images/emoji (same on every phone).
   Progress per game + class: localStorage kq_pz_<id>_<cls> = { "1": stars, … }.
   ========================================================================== */
(function () {
  'use strict';
  // 🎨 Sticker look (sticker.js loads sticker.css and the Fredoka font)
  try { if (!window.Sticker && !document.querySelector('script[src*="sticker.js"]')) { var stk = document.createElement('script'); stk.src = (document.currentScript ? document.currentScript.src.replace(/games\/puzzles\/pz\.js[^/]*$/, '') : '../../') + 'sticker.js?v=c2aaee95'; document.head.appendChild(stk); } } catch (e) {}
  var CLASSES = ['LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];
  var TYPE_FROM = 4;   // from Class 3 the answer is typed, not picked (Hint shows the choices)
  var MAX_TRIES = 3;   // wrong typed answers before the answer is shown
  var EMO_BASE = (function () {
    var s = document.currentScript && document.currentScript.src || '';
    return s ? s.replace(/games\/puzzles\/pz\.js.*$/, 'images/emoji/') : '../../images/emoji/';
  })();

  /* ------------------------------------------------------------ helpers */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function J(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function seeded(seed) {   // mulberry32
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // emoji → Twemoji picture (falls back to the emoji text if a picture is missing)
  // built at run time: older phone browsers cannot read \p{…} and would stop the whole page
  var EMOJI_RE;
  try { EMOJI_RE = new RegExp('(\\p{Extended_Pictographic}(?:\uFE0F|\u20E3)?(?:\u200D\\p{Extended_Pictographic}(?:\uFE0F)?)*|[\\u{1F1E6}-\\u{1F1FF}]{2}|[#*0-9]\uFE0F?\u20E3)', 'gu'); }
  catch (e) { EMOJI_RE = /(?:[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF])\uFE0F?(?:\u200D(?:[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2600-\u27BF])\uFE0F?)*/g; }
  function isEmoji(s) { EMOJI_RE.lastIndex = 0; var m = EMOJI_RE.exec(String(s)); EMOJI_RE.lastIndex = 0; return !!m && m.index === 0; }
  function cp(e) {
    var zwj = e.indexOf('‍') >= 0, out = [];
    for (var i = 0; i < e.length; i++) { var n = e.codePointAt(i); if (n > 0xffff) i++; var c = n.toString(16); if (c === 'fe0f' && !zwj) continue; out.push(c); }
    return out.join('-');
  }
  function emo(html) {
    try {
      return String(html).replace(EMOJI_RE, function (e) {
        return '<img class="pz-e" draggable="false" alt="' + e + '" src="' + EMO_BASE + cp(e) + '.svg" onerror="this.replaceWith(document.createTextNode(this.alt))">';
      });
    } catch (e) { return html; }
  }

  function ctxFor(cfg, cls, level, n) {
    var rnd = seeded(hash(cfg.id + '|' + cls + '|' + level + '|' + n));
    var c = {
      cls: cls, level: level, n: n, k: (level - 1) * cfg.perLevel + n,
      d: cfg.levels > 1 ? (level - 1) / (cfg.levels - 1) : 0,
      rnd: rnd,
      int: function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); },
      pick: function (arr) { return arr[Math.floor(rnd() * arr.length)]; },
      shuffle: function (arr) { arr = arr.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
    };
    c.bank = function (items, tiers) { return PZ.bank(cfg, c, items, tiers); };
    c.typed = cls >= TYPE_FROM;   // Class 3 up type the answer (a game may show more in the puzzle then)
    return c;
  }

  /* ------------------------------------------------------------ state */
  var CFG = null, cls = 0, level = 1, list = [], idx = 0, mistakes = 0, wrongNow = 0, hinted = false, built = '', typing = false;
  var $ = function (id) { return document.getElementById(id); };
  function progKey() { return 'kq_pz_' + CFG.id + '_' + cls; }
  function prog() { return J(progKey(), {}); }
  function clsFromProfile() {
    var forced = parseInt(localStorage.getItem('kq_pz_cls'), 10);
    if (!isNaN(forced) && forced >= 0 && forced <= 6) return forced;
    var l = parseInt(localStorage.getItem('kq_last_class'), 10);
    if (isNaN(l)) return 2;
    return l === 0 ? 0 : l === -1 ? 1 : Math.max(2, Math.min(6, l + 1));
  }
  function sfx(n) { try { if (window.KQFX) KQFX.play(n); } catch (e) {} }
  function say(text) {
    try {
      if (!window.speechSynthesis || !text) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ' ').replace(EMOJI_RE, ' ')); u.rate = 0.9; u.lang = 'en-IN';
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ------------------------------------------------------------ screens */
  function home() {
    document.body.classList.remove('pz-sheet');
    var p = prog(), total = 0, open = 1;
    for (var l = 1; l <= CFG.levels; l++) { if (p[l]) { total += p[l]; open = l + 1; } }
    var h = '<div class="pz-top"><a class="pz-back" href="../index.html" aria-label="Back to games">‹</a><div class="pz-tt">' + emo(CFG.icon) + ' ' + esc(CFG.title) + '</div><div class="pz-star">⭐ ' + total + '</div></div>' +
      '<div class="pz-cls"><span>' + esc(CLASSES[cls]) + '</span><button id="pzCls" class="pz-chip">Change</button></div>' +
      '<div id="pzClsList" class="pz-clslist hidden">' + CLASSES.map(function (c, i) { return '<button class="pz-chip' + (i === cls ? ' on' : '') + '" data-cls="' + i + '">' + c + '</button>'; }).join('') + '</div>' +
      '<p class="pz-how">' + esc(CFG.how) + '</p>' +
      '<div class="pz-levels">';
    for (var L = 1; L <= CFG.levels; L++) {
      var st = p[L] || 0, locked = L > open;
      h += '<button class="pz-lv' + (locked ? ' locked' : st ? ' done' : L === open ? ' next' : '') + '" data-lv="' + L + '"' + (locked ? ' disabled' : '') + '>' +
        '<b>' + (locked ? '🔒' : L) + '</b><i>' + (st ? '★★★'.slice(0, st) + '<s>' + '★★★'.slice(st) + '</s>' : locked ? '' : 'Play') + '</i></button>';
    }
    h += '</div>';
    $('pz').innerHTML = h;
    $('pz').querySelectorAll('[data-lv]').forEach(function (b) { b.onclick = function () { sfx('click'); startLevel(+b.dataset.lv); }; });
    $('pzCls').onclick = function () { $('pzClsList').classList.toggle('hidden'); };
    $('pz').querySelectorAll('[data-cls]').forEach(function (b) { b.onclick = function () { cls = +b.dataset.cls; try { localStorage.setItem('kq_pz_cls', String(cls)); } catch (e) {} sfx('click'); home(); }; });
  }

  function startLevel(L) {
    level = L; idx = 0; mistakes = 0;
    list = [];
    for (var n = 0; n < CFG.perLevel; n++) {
      var c = ctxFor(CFG, cls, L, n), p = null, tries = 0, seen = list.map(function (x) { return x.show + '|' + x.answer + '|' + x.tiles; });
      do { p = CFG.make(c); tries++; c = ctxFor(CFG, cls, L, n + 100 * tries); } while (p && seen.indexOf(p.show + '|' + p.answer + '|' + p.tiles) >= 0 && tries < 6);
      if (p) list.push(p);
    }
    if (location.hash !== '#play') { try { history.pushState({ pz: 1 }, '', '#play'); } catch (e) {} }
    show();
  }

  function show() {
    var p = list[idx]; wrongNow = 0; hinted = false; built = '';
    typing = cls >= TYPE_FROM && !p.tiles && !p.choose && !isEmoji(p.answer);
    var dots = list.map(function (_, i) { return '<i class="' + (i < idx ? 'ok' : i === idx ? 'now' : '') + '"></i>'; }).join('');
    var h = '<div class="pz-top"><button class="pz-back" id="pzHome" aria-label="Levels">‹</button><div class="pz-tt">' + esc(CFG.title) + ' · Level ' + level + '</div><div class="pz-star">' + esc(CLASSES[cls]) + '</div></div>' +
      '<div class="pz-dots">' + dots + '</div>' +
      '<div class="pz-card"><div class="pz-show">' + emo(p.show) + '</div>' +
      '<div class="pz-ask">' + emo(esc(p.ask || '')) + ' <button class="pz-say" id="pzSay" aria-label="Read aloud">🔊</button></div></div>';
    if (p.tiles) {
      var letters = p.tiles.split('');
      var mixed = ctxFor(CFG, cls, level, 500 + idx).shuffle(letters.map(function (l, i) { return { l: l, i: i }; }));
      if (mixed.map(function (x) { return x.l; }).join('') === p.tiles && letters.length > 1) mixed.push(mixed.shift());
      h += '<div class="pz-slots" id="pzSlots">' + letters.map(function () { return '<span></span>'; }).join('') + '</div>' +
        '<div class="pz-tiles">' + mixed.map(function (x, i) { return '<button class="pz-tile" data-t="' + i + '" data-l="' + esc(x.l) + '">' + esc(x.l) + '</button>'; }).join('') + '</div>' +
        '<div class="pz-row"><button class="pz-btn ghost" id="pzUndo">↩ Undo</button><button class="pz-btn ghost" id="pzHint">💡 Hint</button></div>';
    } else if (typing) {
      var num = /^-?\d+$/.test(String(p.answer));
      h += '<form class="pz-type" id="pzForm" autocomplete="off" novalidate><input id="pzIn" ' + (num ? 'inputmode="numeric" ' : '') +
        'autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + (num ? 'Type the number' : 'Type your answer') + '" aria-label="Your answer">' +
        '<button class="pz-btn" type="submit">Check</button></form><div class="pz-msg" id="pzMsg"></div>' +
        '<div class="pz-opts hidden" id="pzOpts">' + p.options.map(function (o, i) { return '<button class="pz-opt" data-o="' + i + '">' + emo(esc(o)) + '</button>'; }).join('') + '</div>' +
        '<div class="pz-row"><button class="pz-btn ghost" id="pzHint">💡 Hint: show choices</button></div>';
    } else {
      h += '<div class="pz-opts' + (p.options.length > 2 && p.options.every(function (o) { return String(o).length <= 3 || isEmoji(o); }) ? ' grid' : '') + '">' +
        p.options.map(function (o, i) { return '<button class="pz-opt" data-o="' + i + '">' + emo(esc(o)) + '</button>'; }).join('') + '</div>' +
        '<div class="pz-row"><button class="pz-btn ghost" id="pzHint">💡 Hint</button></div>';
    }
    h += '<div class="pz-why hidden" id="pzWhy"></div>';
    $('pz').innerHTML = h;
    $('pzHome').onclick = function () { history.back(); };
    $('pzSay').onclick = function () { say((p.say || p.ask || '')); };
    if (cls <= 1) setTimeout(function () { say(p.say || p.ask); }, 250);   // little ones: read it out
    $('pzHint').onclick = hint;
    if (p.tiles) {
      $('pz').querySelectorAll('.pz-tile').forEach(function (b) { b.onclick = function () { if (b.disabled) return; tapTile(b); }; });
      $('pzUndo').onclick = undoTile;
    } else {
      $('pz').querySelectorAll('.pz-opt').forEach(function (b) { b.onclick = function () { choose(b); }; });
      if (typing) {
        $('pzForm').onsubmit = function (e) { e.preventDefault(); check(); };
        try { $('pzIn').focus({ preventScroll: true }); } catch (e) {}
      }
    }
  }

  /* typed answers: forgiving about capitals, spaces, a/an/the and one small typo */
  function norm(t) {
    return String(t).toLowerCase().replace(/&/g, ' and ').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ')
      .replace(/\b(a|an|the|your|its)\b/g, ' ').replace(/\bo ?clock\b/g, ' ').replace(/\s+/g, '');
  }
  function dist(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function matches(input, p) {
    var t = norm(input); if (!t) return false;
    return [p.answer].concat(p.accept || []).some(function (a) {
      var w = norm(a);
      if (t === w) return true;
      if (/^\d+$/.test(w) || p.exact) return false;           // numbers and codes must be exact
      var max = w.length >= 10 ? 2 : 1;
      if (w.length < 5 || dist(t, w) > max) return false;
      // a small typo is fine, unless what was typed is (nearly) one of the wrong choices
      return !(p.options || []).some(function (o) { return o !== p.answer && dist(t, norm(o)) <= max; });
    });
  }
  function check() {
    var p = list[idx], inp = $('pzIn'), v = inp.value;
    if (inp.disabled) return;
    if (!v.trim()) { inp.focus(); return; }
    if (matches(v, p)) { inp.classList.add('ok'); inp.blur(); right(); return; }
    mistake();
    inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
    if (wrongNow >= MAX_TRIES) { inp.blur(); right(true); return; }
    $('pzMsg').textContent = 'Not quite! Try again (' + (MAX_TRIES - wrongNow) + (MAX_TRIES - wrongNow === 1 ? ' try' : ' tries') + ' left)';
    inp.select();
  }

  function tapTile(b) {
    var p = list[idx]; if (built.length >= p.tiles.length) return;
    sfx('tap');
    b.disabled = true; b.classList.add('used');
    built += b.dataset.l;
    b.dataset.pos = built.length - 1;
    var slots = $('pzSlots').children; slots[built.length - 1].textContent = b.dataset.l;
    if (built.length === p.tiles.length) {
      if (built === p.tiles) right();
      else {
        mistake(); $('pzSlots').classList.add('bad');
        setTimeout(function () { if (!$('pzSlots')) return; $('pzSlots').classList.remove('bad'); clearTiles(); }, 700);
      }
    }
  }
  function clearTiles() {
    built = ''; var slots = $('pzSlots').children;
    for (var i = 0; i < slots.length; i++) slots[i].textContent = '';
    $('pz').querySelectorAll('.pz-tile').forEach(function (t) { t.disabled = false; t.classList.remove('used'); });
    if (hinted) hintTiles();
  }
  function undoTile() {
    var p = list[idx]; if (!built.length || (hinted && built.length <= 1)) return;
    var pos = built.length - 1, t = $('pz').querySelector('.pz-tile.used[data-pos="' + pos + '"]');
    if (t) { t.disabled = false; t.classList.remove('used'); }
    built = built.slice(0, -1); $('pzSlots').children[pos].textContent = '';
  }
  function hintTiles() {   // put the first letter in place
    var p = list[idx], first = p.tiles[0];
    if (built.length) return;
    var t = $('pz').querySelector('.pz-tile:not(.used)[data-l="' + first + '"]');
    if (t) tapTile(t);
  }
  function hint() {
    var p = list[idx]; if (hinted) return; hinted = true; sfx('pop');
    $('pzHint').disabled = true;
    if (p.tiles) { clearTiles(); return; }
    if (typing) { $('pzOpts').classList.remove('hidden'); try { $('pzOpts').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} return; }   // tap one, or still type
    // take away wrong answers so two are left
    var wrong = [].slice.call($('pz').querySelectorAll('.pz-opt')).filter(function (b) { return p.options[+b.dataset.o] !== p.answer && !b.disabled; });
    wrong.slice(0, Math.max(0, wrong.length - 1)).forEach(function (b) { b.disabled = true; b.classList.add('gone'); });
  }

  function choose(b) {
    var p = list[idx], o = p.options[+b.dataset.o];
    if (b.disabled) return;
    if (o === p.answer) { b.classList.add('right'); right(); }
    else { b.classList.add('wrong'); b.disabled = true; mistake(); }
  }
  function mistake() {
    mistakes++; wrongNow++; sfx('wrong');
    try { if (window.KQFX && KQFX.shake) KQFX.shake($('pz').querySelector('.pz-card')); } catch (e) {}
  }
  function right(gaveUp) {
    var p = list[idx]; sfx(gaveUp ? 'pop' : 'success');
    $('pz').querySelectorAll('.pz-opt, .pz-tile, #pzHint, #pzUndo, #pzForm button, #pzIn').forEach(function (b) { b.disabled = true; });
    if ($('pzMsg')) $('pzMsg').textContent = '';
    var w = $('pzWhy');
    w.classList.toggle('miss', !!gaveUp);
    w.innerHTML = '<b>' + (gaveUp ? 'The answer is: ' + emo(esc(p.answer)) : wrongNow ? '👍 Got it!' : ['🎉 Super!', '🌟 Brilliant!', '✅ Correct!', '🧠 Smart!'][idx % 4]) + '</b>' + (p.why ? '<span>' + emo(esc(p.why)) + '</span>' : '') +
      '<button class="pz-btn" id="pzNext">' + (idx + 1 < list.length ? 'Next ›' : 'Finish ›') + '</button>';
    w.classList.remove('hidden');
    document.body.classList.add('pz-sheet');      // the sheet sits at the bottom of the screen, Next always in view
    if (cls <= 1 && p.why) say(p.why);
    $('pzNext').onclick = function () { sfx('click'); document.body.classList.remove('pz-sheet'); idx++; if (idx < list.length) { show(); window.scrollTo(0, 0); } else finish(); };
  }

  function finish() {
    document.body.classList.remove('pz-sheet');
    var stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    var p = prog(); if (!p[level] || p[level] < stars) p[level] = stars; S(progKey(), p);
    var total = 0; for (var k in p) total += +p[k] || 0;
    try { if (window.KQFX) { stars === 3 ? KQFX.win() : KQFX.gameComplete(); } } catch (e) {}
    var last = level >= CFG.levels;
    $('pz').innerHTML = '<div class="pz-top"><button class="pz-back" id="pzHome2" aria-label="Levels">‹</button><div class="pz-tt">' + esc(CFG.title) + '</div><div class="pz-star">⭐ ' + total + '</div></div>' +
      '<div class="pz-card pz-end"><div class="pz-bigstars">' + '★★★'.slice(0, stars) + '<s>' + '★★★'.slice(stars) + '</s></div>' +
      '<h2>Level ' + level + ' done!</h2><p>' + (mistakes ? mistakes + ' wrong ' + (mistakes === 1 ? 'try' : 'tries') + (stars < 3 ? ' — play again for 3 stars!' : '') : 'No mistakes — perfect!') + '</p>' +
      (last ? '<p><b>🏆 You finished every level for ' + esc(CLASSES[cls]) + '!</b>' + (cls < 6 ? ' Try ' + esc(CLASSES[cls + 1]) + ' next.' : '') + '</p>' : '') +
      '<div class="pz-row">' + (last ? '' : '<button class="pz-btn" id="pzNextLv">Level ' + (level + 1) + ' ›</button>') + '<button class="pz-btn ghost" id="pzAgain">↻ Again</button><button class="pz-btn ghost" id="pzLevels">Levels</button></div>' +
      (window.KQShare && KQShare.on() ? '<button class="pz-btn" id="pzShare" style="color:#fff!important;width:100%;margin-top:10px;background:linear-gradient(135deg,#7c3aed,#ec4899)"><span>⚔️ </span><span>Challenge a friend</span></button>' : '') + '</div>';
    if ($('pzShare')) $('pzShare').onclick = function () { KQShare.game({ title: CFG.title, sub: 'Level ' + level, stars: stars }); };
    if (cls <= 1) say('Level ' + level + ' done! ' + stars + ' stars!');
    try { if (window.Sticker) Sticker.confetti(stars * 18); } catch (e) {}
    try { if (typeof window.onGameComplete === 'function') window.onGameComplete(total); } catch (e) {}
    var toLevels = function () { history.back(); };
    $('pzHome2').onclick = toLevels; $('pzLevels').onclick = toLevels;
    $('pzAgain').onclick = function () { startLevel(level); };
    if (!last) $('pzNextLv').onclick = function () { startLevel(level + 1); };
  }

  /* ------------------------------------------------------------ banks */
  // tiersByClass: for each class 0..6 the tiers of the bank it uses, easiest first,
  // e.g. [[1],[1,2],[1,2],[2,3],[3,4],[3,4,5],[4,5]]. Items: {t: tier, …}.
  // Levels walk through the class's items from easy to hard; a small bank repeats.
  var bankCache = {};
  function bank(cfg, c, items, tiers) {
    var key = cfg.id + '|' + c.cls;
    var ord = bankCache[key];
    if (!ord) {
      var ok = (tiers && tiers[c.cls]) || [1, 2, 3, 4, 5];
      var r = seeded(hash(key));
      ord = [];
      ok.forEach(function (t) {
        var part = items.filter(function (it) { return (it.t || 1) === t; });
        for (var i = part.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var x = part[i]; part[i] = part[j]; part[j] = x; }
        ord = ord.concat(part);
      });
      if (!ord.length) ord = items.slice();
      bankCache[key] = ord;
    }
    return ord[c.k % ord.length];
  }

  // multiple-choice helper: the answer + wrong ones (unique), shuffled
  function choices(c, answer, wrongs, n) {
    n = n || 4;
    var seen = {}, out = [String(answer)]; seen[String(answer)] = 1;
    c.shuffle(wrongs).forEach(function (w) { w = String(w); if (out.length < n && !seen[w]) { seen[w] = 1; out.push(w); } });
    return c.shuffle(out);
  }

  window.PZ = {
    start: function (cfg) {
      CFG = cfg; cfg.levels = cfg.levels || 15; cfg.perLevel = cfg.perLevel || 5;
      cls = clsFromProfile();
      window.addEventListener('popstate', function () { if (location.hash !== '#play') { try { speechSynthesis.cancel(); } catch (e) {} home(); } });
      if (location.hash === '#play') { try { history.replaceState(null, '', location.pathname); } catch (e) {} }
      home();
    },
    bank: bank, choices: choices, emo: emo, esc: esc, CLASSES: CLASSES
  };
})();

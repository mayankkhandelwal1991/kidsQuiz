/* ============================================================
   EXPLORER PASSPORT — helps a child find everything in the app.
   Every place in the app is a stamp (stories, rhymes, maths games, Olympiad,
   Speak English …). The first visit to a place collects its stamp: a small
   "New stamp!" note and coins. Stamps raise the explorer rank
   (Rookie → Scout → Ranger → Adventurer → Master Explorer).
   · Loaded on every page by games/kq-leaderboard.js: stampHere() runs by itself.
   · Home: KQExplore.mountCard(el) = "Try something new today" + passport progress.
   · activities/explore.html: the passport (every stamp, tap one to go there).
   Saved per child in kq_explore = { id: first-visit time } (profiles.js swaps kq_ keys).
   ============================================================ */
(function () {
  'use strict';
  if (window.KQExplore) return;
  var KEY = 'kq_explore', COINS = 10, RANK_COINS = 50;
  var ROOT = (function () { var sc = document.currentScript && document.currentScript.src; return sc ? sc.replace(/[^/]*$/, '') : ''; })();
  function lsJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lvl() { var l = parseInt(localStorage.getItem('kq_last_class'), 10); return isNaN(l) ? 1 : l; }
  function rank(l) { return l === 0 ? 0 : l === -1 ? 1 : l + 1; }   // LKG 0, UKG 1, Class n = n + 1

  // p: path test (lower case); r: class ranks it fits; hash: test on location.hash too
  var AREAS = [
    { id: 'tour', ic: '1f989', t: 'Tour with Ollie', s: 'Ollie shows you around', go: 'quiz-home.html#tour', p: /^$/ },   // stamped by app-tour.js
    { id: 'quiz', ic: '1f3af', t: 'Quiz', s: 'Questions for your class', go: 'quiz/play.html', p: /\/quiz\/play\.html/ },
    { id: 'stories', ic: '1f4d6', t: 'Story Time', s: 'Picture stories read aloud', go: 'stories/index.html', p: /\/stories\//, hash: function (h) { return !/^#\/r/.test(h); } },
    { id: 'rhymes', ic: '1f3b5', t: 'Rhymes', s: 'Sing along', go: 'stories/index.html#/r/', p: /\/stories\//, hash: function (h) { return /^#\/r/.test(h); }, cls: true },
    { id: 'maths', ic: '1f9ee', t: 'Maths games', s: '21 maths learning games', go: 'games/index.html#tab=maths', p: /\/games\/maths\// },
    { id: 'word', ic: '1f524', t: 'Word games', s: 'Spell, rhyme and build words', go: 'games/index.html', p: /\/games\/word\/(?!tracing)/ },
    { id: 'tracing', ic: '270f', t: 'Letter tracing', s: 'Write with your finger', go: 'games/word/tracing.html', p: /\/games\/word\/tracing/, r: [0, 3] },
    { id: 'threed', ic: '1f680', t: '3D games', s: 'Race, run and jump in 3D', go: 'games/index.html', p: /\/games\/threed\// },
    { id: 'brain', ic: '1f9e0', t: 'Brain games', s: 'Think fast', go: 'games/index.html', p: /\/games\/brain\// },
    { id: 'puzzle', ic: '1f9e9', t: 'Puzzle games', s: 'Sudoku, 2048, water sort …', go: 'games/index.html', p: /\/games\/puzzle\// },
    { id: 'action', ic: '1f388', t: 'Action games', s: 'Pop, catch and fly', go: 'games/index.html', p: /\/games\/(action|shooting|funny)\// },
    { id: 'friends', ic: '1f465', t: 'Play with friends', s: 'Online, or the Computer', go: 'multiplayer/index.html', p: /\/multiplayer\// },
    { id: 'syllabus', ic: '1f4da', t: 'My School Syllabus', s: 'Your school book chapters', go: 'syllabus/index.html', p: /\/syllabus\//, r: [4, 4] },
    { id: 'olympiad', ic: '1f3c5', t: 'Olympiad', s: 'Test papers and certificates', go: 'Olympiad/index.html', p: /\/olympiad\//, r: [2, 6] },
    { id: 'fastmath', ic: '26a1', t: 'Fast maths', s: 'Race the clock', go: 'activities/fastmath.html', p: /\/activities\/fastmath/ },
    { id: 'speak', ic: '1f5e3', t: 'Speak English', s: 'Talk with the owl', go: 'activities/speak.html', p: /\/activities\/speak/ },
    { id: 'braingym', ic: '1f3cb', t: 'Brain gym', s: 'Train your memory', go: 'activities/brain.html', p: /\/activities\/brain/ },
    { id: 'read', ic: '1f4da', t: 'Sight words', s: 'Learn words to read', go: 'activities/read.html', p: /\/activities\/read/, r: [0, 4] },
    { id: 'create', ic: '1f3a8', t: 'Creative corner', s: 'Colour, draw and make music', go: 'activities/create.html', p: /\/activities\/create/ },
    { id: 'move', ic: '1f438', t: 'Move like an animal', s: 'Hop, stretch and dance', go: 'activities/move.html', p: /\/activities\/move/ },
    { id: 'gamemaker', ic: '1f3ae', t: 'Game Maker', s: 'Make your own game', go: 'activities/gamemaker.html', p: /\/activities\/gamemaker/, r: [1, 6] },
    { id: 'computer', ic: '1f4bb', t: 'Computer fun', s: 'Learn about computers', go: 'activities/computer.html', p: /\/activities\/computer/ },
    { id: 'mistakes', ic: '1fa79', t: 'Fix my mistakes', s: 'Fix wrong answers', go: 'activities/mistakes.html', p: /\/activities\/mistakes/ },
    { id: 'leaderboard', ic: '1f3c6', t: 'Leaderboard', s: 'See the top players', go: 'leaderboard.html', p: /\/leaderboard\.html/ }
  ];
  var RANKS = [[0, '🐣', 'Rookie'], [4, '🧭', 'Scout'], [8, '🎒', 'Ranger'], [13, '🗺️', 'Adventurer'], [99, '👑', 'Master Explorer']];

  function mine() { var r = rank(lvl()); return AREAS.filter(function (a) { return !a.r || (r >= a.r[0] && r <= a.r[1]); }); }
  function stamps() { return lsJ(KEY, {}); }
  function count() { var s = stamps(); return mine().filter(function (a) { return s[a.id]; }).length; }
  function rankOf(n) {
    var all = mine().length, r = RANKS[0];
    for (var i = 0; i < RANKS.length; i++) if (n >= (i === RANKS.length - 1 ? all : RANKS[i][0])) r = RANKS[i];
    return { ic: r[1], name: r[2] };
  }
  function nextRank(n) {
    var all = mine().length;
    for (var i = 0; i < RANKS.length; i++) { var need = i === RANKS.length - 1 ? all : RANKS[i][0]; if (n < need) return { need: need - n, name: RANKS[i][2], ic: RANKS[i][1] }; }
    return null;
  }
  function href(a) { return ROOT + a.go + (a.cls ? lvl() : ''); }
  function img(ic, px) { return '<img src="' + ROOT + 'images/emoji/' + ic + '.svg" alt="" width="' + px + '" height="' + px + '" style="width:' + px + 'px;height:' + px + 'px;vertical-align:middle">'; }

  // something not tried yet, for this class; the same one all day
  function suggestion() {
    var s = stamps(), todo = mine().filter(function (a) { return !s[a.id]; });
    if (!todo.length) return null;
    return todo[Math.floor(Date.now() / 86400000) % todo.length];
  }

  function toast(text) {
    try { if (window.KQCoins && KQCoins.toast) { KQCoins.toast(text, true); return; } } catch (e) {}
    if (!document.body) return;
    var t = document.createElement('div');
    t.style.cssText = 'position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:2147483600;background:#fff;color:#1e1b4b;border-radius:18px;padding:10px 18px;font:800 17px "Baloo 2",system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);pointer-events:none;transition:opacity .4s';
    t.textContent = text; document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; }, 2600); setTimeout(function () { t.remove(); }, 3100);
  }
  function pay(n, label) { try { if (window.KQCoins && KQCoins.enabled() && KQCoins.tx) { KQCoins.tx(n, label); return true; } } catch (e) {} return false; }

  // the place this page belongs to
  function here() {
    var p = (location.pathname || '').toLowerCase(), h = location.hash || '';
    for (var i = 0; i < AREAS.length; i++) { var a = AREAS[i]; if (a.p.test(p) && (!a.hash || a.hash(h))) return a; }
    return null;
  }
  function stamp(a) {
    var s = stamps(); if (!a || s[a.id]) return false;
    var before = count();
    s[a.id] = Date.now(); setJ(KEY, s);
    var n = count(), coins = pay(COINS, 'New stamp: ' + a.t);
    setTimeout(function () { toast('🛂 New stamp: ' + a.t + '!' + (coins ? ' +' + COINS + ' coins' : '')); }, 1200);
    if (rankOf(n).name !== rankOf(before).name) {
      var rk = rankOf(n), c2 = pay(RANK_COINS, 'Explorer rank: ' + rk.name);
      setTimeout(function () { toast(rk.ic + ' You are now a ' + rk.name + '!' + (c2 ? ' +' + RANK_COINS + ' coins' : '')); try { if (window.KQFX && KQFX.celebrate) KQFX.celebrate(); } catch (e) {} }, 4200);
    }
    try { if (window.KQEvents) KQEvents.log('explore_' + a.id); } catch (e) {}
    return true;
  }
  function stampHere() {   // wait a moment for the coin wallet (kq-coins.js loads next to this)
    var a = here(); if (!a || stamps()[a.id]) return;
    var n = 0; (function wait() { if (!window.KQCoins && n++ < 15) return setTimeout(wait, 200); stamp(a); })();
  }

  /* Home card: try something new + passport progress */
  var CSS = '.kqx{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#fef3c7,#fde68a);border-radius:22px;padding:10px 12px;margin-top:12px;box-shadow:0 5px 0 #fcd34d;text-decoration:none;color:#78350f;font-family:"Baloo 2",system-ui,sans-serif}' +
    '.kqx .ic{width:54px;height:54px;flex:0 0 54px;border-radius:16px;background:#fff;display:grid;place-items:center;animation:kqxB 2s ease-in-out infinite}@keyframes kqxB{50%{transform:rotate(-6deg) scale(1.06)}}' +
    '.kqx .tx{flex:1;min-width:0;line-height:1.2}.kqx b{display:block;font-size:17px;color:#1e1b4b}.kqx small{font-weight:700;font-size:13px}' +
    '.kqx .bar{height:8px;border-radius:6px;background:rgba(255,255,255,.7);margin-top:5px;overflow:hidden}.kqx .bar i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#16a34a);border-radius:6px}' +
    '.kqx .go{flex:0 0 auto;background:#7c3aed;color:#fff;border-radius:14px;padding:6px 12px;font-weight:800;font-size:15px;box-shadow:0 3px 0 #5b21b6}' +
    '.kqx-p{display:block;text-align:right;font:800 14px "Baloo 2",system-ui,sans-serif;color:#7c3aed;margin:6px 6px 0;text-decoration:none}';
  function mountCard(el) {
    if (!el) return;
    if (!document.getElementById('kqxCss')) { var st = document.createElement('style'); st.id = 'kqxCss'; st.textContent = CSS; document.head.appendChild(st); }
    var n = count(), all = mine().length, sg = suggestion(), rk = rankOf(n);
    var pct = Math.round(n / all * 100);
    el.innerHTML = sg
      ? '<a class="kqx" href="' + href(sg) + '"><span class="ic">' + img(sg.ic, 40) + '</span><span class="tx"><small>✨ Try something new today</small><b>' + sg.t + '</b><small>' + sg.s + ' · new stamp +' + COINS + ' coins</small><span class="bar"><i style="width:' + pct + '%"></i></span></span><span class="go">Go ›</span></a>' +
        '<a class="kqx-p" href="' + ROOT + 'activities/explore.html">' + rk.ic + ' ' + rk.name + ' · ' + n + '/' + all + ' stamps · My passport ›</a>'
      : '<a class="kqx" href="' + ROOT + 'activities/explore.html"><span class="ic">' + img('1f451', 40) + '</span><span class="tx"><small>You found everything!</small><b>Master Explorer</b><small>' + n + '/' + all + ' stamps</small></span><span class="go">Passport ›</span></a>';
  }

  window.KQExplore = { AREAS: AREAS, mine: mine, stamps: stamps, count: count, rankOf: rankOf, nextRank: nextRank, suggestion: suggestion, href: href, stamp: stamp, stampHere: stampHere, mountCard: mountCard, here: here };
  stampHere();
  window.addEventListener('hashchange', stampHere);   // stories ↔ rhymes on one page
})();

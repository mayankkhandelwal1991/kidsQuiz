/* ============================================================
   FESTIVAL EVENTS — a themed season on the home page: a banner in the
   festival's colours, 5 picked things to play (ticked off as the child opens
   them), and a badge + coins for doing all 5. Winter Fest gets falling snow.
   · Loaded on every page by games/kq-leaderboard.js: visiting one of the
     event's places ticks it (kq_event_<id>_<year> = { done: {k: time}, won }).
   · Home: KQFest.mountBanner(el).
   Seasons are date windows (month-day), the same every year; festivals whose
   day moves (Holi, Diwali) use a wide window around the usual time.
   ============================================================ */
(function () {
  'use strict';
  if (window.KQFest) return;
  var REWARD = 50;
  var ROOT = (function () { var sc = document.currentScript && document.currentScript.src; return sc ? sc.replace(/[^/]*$/, '') : ''; })();
  function lsJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lvl() { var l = parseInt(localStorage.getItem('kq_last_class'), 10); return isNaN(l) ? 1 : l; }

  // k: id; go: address from the app root; p: path test that ticks it
  var EVENTS = [
    { id: 'winter', from: '12-01', to: '12-31', ic: '2744', badge: '26c4', name: 'Winter Fest', tag: 'Snowy games all December!', c: ['#1d4ed8', '#38bdf8'], snow: true,
      items: [
        { k: 'bubbles', ic: '1fae7', t: 'Maths Bubbles', go: 'games/maths/maths_bubbles.html', p: /maths_bubbles/ },
        { k: 'runner', ic: '1f3c3', t: '3D Maths Runner', go: 'games/maths/maths_runner_3d.html', p: /maths_runner_3d/ },
        { k: 'spell', ic: '1f41d', t: 'Spelling Bee', go: 'games/word/spelling_bee.html', p: /spelling_bee/ },
        { k: 'story', ic: '1f4d6', t: 'A bedtime story', go: 'stories/index.html', p: /\/stories\// },
        { k: 'sudoku', ic: '1f532', t: 'Maths Sudoku', go: 'games/maths/maths_sudoku.html', p: /maths_sudoku/ }
      ] },
    { id: 'newyear', from: '01-01', to: '01-10', ic: '1f386', badge: '1f389', name: 'New Year Party', tag: 'A happy new year of learning!', c: ['#7c3aed', '#ec4899'],
      items: [
        { k: 'quiz', ic: '1f3af', t: 'A quiz', go: 'quiz/play.html', p: /\/quiz\/play/ },
        { k: 'tables', ic: '2716', t: 'Times tables', go: 'games/brain/times_tables.html', p: /times_tables/ },
        { k: 'bingo', ic: '1f3b1', t: 'Maths Bingo', go: 'games/maths/maths_bingo.html', p: /maths_bingo/ },
        { k: 'rhymes', ic: '1f3b5', t: 'Sing a rhyme', go: 'stories/index.html#/r/', cls: true, p: /\/stories\// },
        { k: 'friends', ic: '1f465', t: 'Play a friend', go: 'multiplayer/index.html', p: /\/multiplayer\// }
      ] },
    { id: 'republic', from: '01-20', to: '01-31', ic: '1f1ee-1f1f3', badge: '1f3c5', name: 'Republic Day Week', tag: 'Learn about our India!', c: ['#ea580c', '#16a34a'],
      items: [
        { k: 'gk', ic: '1f30d', t: 'GK quiz', go: 'quiz/play.html', p: /\/quiz\/play/ },
        { k: 'olympiad', ic: '1f3c5', t: 'An Olympiad paper', go: 'Olympiad/index.html', p: /\/olympiad\// },
        { k: 'speak', ic: '1f5e3', t: 'Speak English', go: 'activities/speak.html', p: /\/activities\/speak/ },
        { k: 'tug', ic: '1f4aa', t: 'Maths Tug of War', go: 'games/maths/tug_of_war.html', p: /tug_of_war/ },
        { k: 'story', ic: '1f4d6', t: 'A story', go: 'stories/index.html', p: /\/stories\// }
      ] },
    { id: 'colours', from: '03-01', to: '03-25', ic: '1f308', badge: '1f3a8', name: 'Festival of Colours', tag: 'Holi season: a rainbow of games!', c: ['#db2777', '#f59e0b'],
      items: [
        { k: 'create', ic: '1f3a8', t: 'Colour a picture', go: 'activities/create.html', p: /\/activities\/create/ },
        { k: 'colortap', ic: '1f308', t: 'Colour Tap', go: 'games/brain/color_tap.html', p: /color_tap/ },
        { k: 'fractions', ic: '1f967', t: 'Fraction Fun', go: 'games/maths/fractions.html', p: /fractions/ },
        { k: 'rhyme', ic: '1f3b5', t: 'Rhyme Time', go: 'games/word/rhyme_time.html', p: /rhyme_time/ },
        { k: 'catch', ic: '1f9fa', t: 'Number Catch', go: 'games/maths/number_catch.html', p: /number_catch/ }
      ] },
    { id: 'summer', from: '05-15', to: '06-15', ic: '2600', badge: '1f3d5', name: 'Summer Camp', tag: 'Holiday fun that keeps you sharp!', c: ['#f59e0b', '#16a34a'],
      items: [
        { k: 'move', ic: '1f438', t: 'Move like an animal', go: 'activities/move.html', p: /\/activities\/move/ },
        { k: 'maze', ic: '1f42d', t: 'Number Maze', go: 'games/maths/number_maze.html', p: /number_maze/ },
        { k: 'gamemaker', ic: '1f3ae', t: 'Make a game', go: 'activities/gamemaker.html', p: /\/activities\/gamemaker/ },
        { k: 'wordsearch', ic: '1f50d', t: 'Word Search', go: 'games/word/word_search.html', p: /word_search/ },
        { k: 'fastmath', ic: '26a1', t: 'Fast maths', go: 'activities/fastmath.html', p: /\/activities\/fastmath/ }
      ] },
    { id: 'independence', from: '08-08', to: '08-15', ic: '1f1ee-1f1f3', badge: '1f3c5', name: 'Independence Day Week', tag: 'Fly high with learning!', c: ['#ea580c', '#16a34a'],
      items: [
        { k: 'gk', ic: '1f30d', t: 'GK quiz', go: 'quiz/play.html', p: /\/quiz\/play/ },
        { k: 'story', ic: '1f4d6', t: 'A story', go: 'stories/index.html', p: /\/stories\// },
        { k: 'balance', ic: '2696', t: 'Balance Scale', go: 'games/maths/balance_scale.html', p: /balance_scale/ },
        { k: 'speak', ic: '1f5e3', t: 'Speak English', go: 'activities/speak.html', p: /\/activities\/speak/ },
        { k: 'friends', ic: '1f465', t: 'Play a friend', go: 'multiplayer/index.html', p: /\/multiplayer\// }
      ] },
    { id: 'lights', from: '10-15', to: '11-10', ic: '1fa94', badge: '2728', name: 'Festival of Lights', tag: 'Diwali season: light up your brain!', c: ['#b45309', '#db2777'],
      items: [
        { k: 'mines', ic: '1f4a3', t: 'Maths Mines', go: 'games/maths/maths_mines.html', p: /maths_mines/ },
        { k: 'path', ic: '1f463', t: 'Number Path', go: 'games/maths/number_path.html', p: /number_path/ },
        { k: 'create', ic: '1f3a8', t: 'Draw a diya', go: 'activities/create.html', p: /\/activities\/create/ },
        { k: 'story', ic: '1f4d6', t: 'A festival story', go: 'stories/index.html', p: /\/stories\// },
        { k: 'quiz', ic: '1f3af', t: 'A quiz', go: 'quiz/play.html', p: /\/quiz\/play/ }
      ] },
    { id: 'children', from: '11-11', to: '11-20', ic: '1f9d2', badge: '1f381', name: 'Children’s Day Week', tag: 'It’s your week! Play everything!', c: ['#0891b2', '#7c3aed'],
      items: [
        { k: 'racer', ic: '1f3ce', t: 'Maths Racer', go: 'games/maths/maths_racer.html', p: /maths_racer/ },
        { k: 'threed', ic: '1f680', t: 'A 3D game', go: 'games/index.html', p: /\/games\/threed\// },
        { k: 'friends', ic: '1f465', t: 'Play a friend', go: 'multiplayer/index.html', p: /\/multiplayer\// },
        { k: 'rhymes', ic: '1f3b5', t: 'Sing a rhyme', go: 'stories/index.html#/r/', cls: true, p: /\/stories\// },
        { k: 'brain', ic: '1f9e0', t: 'Brain gym', go: 'activities/brain.html', p: /\/activities\/brain/ }
      ] }
  ];

  function md(d) { return ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function current(now) {
    var d = now || new Date(), t = md(d), test = null;
    try { test = new URLSearchParams(location.search).get('kqevent'); } catch (e) {}   // testing: ?kqevent=<id>
    for (var i = 0; i < EVENTS.length; i++) { var e = EVENTS[i]; if (test ? e.id === test : (t >= e.from && t <= e.to)) return e; }
    return null;
  }
  function key(e) { return 'kq_event_' + e.id + '_' + new Date().getFullYear(); }
  function state(e) { var s = lsJ(key(e), {}); s.done = s.done || {}; return s; }
  function daysLeft(e) {
    var d = new Date(), end = new Date(d.getFullYear(), +e.to.slice(0, 2) - 1, +e.to.slice(3), 23, 59);
    var n = Math.ceil((end - d) / 86400000); return n <= 1 ? 'Last day!' : n + ' days left';
  }
  function img(ic, px) { return '<img src="' + ROOT + 'images/emoji/' + ic + '.svg" alt="" width="' + px + '" height="' + px + '" style="width:' + px + 'px;height:' + px + 'px">'; }
  function toast(t) { try { if (window.KQCoins && KQCoins.toast) KQCoins.toast(t, true); } catch (e) {} }

  // this page is one of the event's things: tick it
  function tickHere() {
    var e = current(); if (!e) return;
    var p = (location.pathname || '').toLowerCase(), it = null;
    for (var i = 0; i < e.items.length; i++) if (e.items[i].p.test(p)) { it = e.items[i]; break; }
    if (!it) return;
    var s = state(e); if (s.done[it.k]) return;
    s.done[it.k] = Date.now();
    var n = Object.keys(s.done).length, all = n >= e.items.length && !s.won;
    if (all) s.won = Date.now();
    setJ(key(e), s);
    var w = 0; (function wait() {   // the coin wallet loads next to this
      if (!window.KQCoins && w++ < 15) return setTimeout(wait, 200);
      setTimeout(function () { toast(e.name + ': ' + n + ' of ' + e.items.length + ' done!'); }, 2400);
      if (all) {
        var paid = false; try { if (window.KQCoins && KQCoins.enabled() && KQCoins.tx) { KQCoins.tx(REWARD, e.name + ' badge'); paid = true; } } catch (x) {}
        setTimeout(function () { toast('🏅 You won the ' + e.name + ' badge!' + (paid ? ' +' + REWARD + ' coins' : '')); try { if (window.KQFX && KQFX.celebrate) KQFX.celebrate(); } catch (x) {} }, 5200);
      }
    })();
  }

  var CSS = '.kqev{position:relative;overflow:hidden;border-radius:24px;padding:12px 12px 10px;margin:0 0 14px;color:#fff;font-family:"Baloo 2",system-ui,sans-serif;box-shadow:0 7px 0 rgba(0,0,0,.15)}' +
    '.kqev-h{display:flex;align-items:center;gap:10px}.kqev-h .ic{animation:kqevS 3s ease-in-out infinite}@keyframes kqevS{50%{transform:rotate(12deg) scale(1.08)}}' +
    '.kqev-h b{display:block;font-size:20px;line-height:1.1}.kqev-h small{font-weight:700;opacity:.92;font-size:13px}' +
    '.kqev-h .left{margin-left:auto;background:rgba(255,255,255,.22);border-radius:999px;padding:2px 10px;font-weight:800;font-size:12px;white-space:nowrap}' +
    '.kqev-row{display:flex;gap:6px;margin-top:10px;overflow-x:auto;scrollbar-width:none}.kqev-row::-webkit-scrollbar{display:none}' +
    '.kqev-it{flex:0 0 auto;width:74px;background:rgba(255,255,255,.95);border-radius:16px;padding:6px 4px;text-align:center;text-decoration:none;color:#1e1b4b;font-weight:800;font-size:11px;line-height:1.1;position:relative}' +
    '.kqev-it img{display:block;margin:0 auto 3px}.kqev-it.ok{background:#bbf7d0}.kqev-it.ok:after{content:"✓";position:absolute;top:2px;right:6px;color:#16a34a;font-size:14px}' +
    '.kqev-pb{height:8px;border-radius:6px;background:rgba(255,255,255,.3);margin-top:9px;overflow:hidden}.kqev-pb i{display:block;height:100%;background:#fde047;border-radius:6px}' +
    '.kqev-won{margin-top:8px;background:rgba(255,255,255,.2);border-radius:14px;padding:4px 10px;font-weight:800;display:flex;align-items:center;gap:8px}' +
    '.kqev-sn{position:absolute;top:-10px;color:#fff;opacity:.85;pointer-events:none;animation:kqevF linear infinite}@keyframes kqevF{to{transform:translateY(240px) translateX(20px)}}';
  function mountBanner(el) {
    var e = current(); if (!el) return;
    if (!e) { el.innerHTML = ''; return; }
    if (!document.getElementById('kqevCss')) { var st = document.createElement('style'); st.id = 'kqevCss'; st.textContent = CSS; document.head.appendChild(st); }
    var s = state(e), n = Object.keys(s.done).length;
    var snow = e.snow ? Array.apply(null, Array(14)).map(function (_, i) { return '<i class="kqev-sn" style="left:' + (i * 7 + 3) + '%;font-size:' + (8 + (i % 3) * 4) + 'px;animation-duration:' + (4 + (i % 5)) + 's;animation-delay:-' + (i % 4) + 's">❄</i>'; }).join('') : '';
    el.innerHTML = '<div class="kqev" style="background:linear-gradient(135deg,' + e.c[0] + ',' + e.c[1] + ')">' + snow +
      '<div class="kqev-h"><span class="ic">' + img(e.ic, 44) + '</span><span><b>' + e.name + '</b><small>' + e.tag + '</small></span><span class="left">' + daysLeft(e) + '</span></div>' +
      '<div class="kqev-row">' + e.items.map(function (it) {
        return '<a class="kqev-it' + (s.done[it.k] ? ' ok' : '') + '" href="' + ROOT + it.go + (it.cls ? lvl() : '') + '">' + img(it.ic, 32) + it.t + '</a>';
      }).join('') + '</div>' +
      (s.won ? '<div class="kqev-won">' + img(e.badge, 30) + 'You won the ' + e.name + ' badge! 🎉</div>'
        : '<div class="kqev-pb"><i style="width:' + Math.round(n / e.items.length * 100) + '%"></i></div><small style="font-weight:800">' + n + ' of ' + e.items.length + ' done · all 5 = ' + img(e.badge, 18) + ' badge + ' + REWARD + ' coins</small>') +
      '</div>';
  }

  window.KQFest = { EVENTS: EVENTS, current: current, state: state, mountBanner: mountBanner, tickHere: tickHere };
  tickHere();
})();

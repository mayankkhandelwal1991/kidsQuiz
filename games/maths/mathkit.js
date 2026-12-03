/* ============================================================
   MK — shared engine for the Maths games (games/maths/*.html)
   ------------------------------------------------------------
   Load order:  ../threed/kq3d.js -> ../ads.js -> mathkit.js -> game script

   const G = MK.start({
     id, title, bestKey, hero, colors, how, scoreIcon, stars,
     twoPlayer: true,                // offer "1 player / 2 players (same phone)"
     onReset(ctx) {}                 // ctx = { cls, diff, two, clsName, diffName }
   });
   MK.q(cls, diff[, kinds])  -> { text: '7 + 5', a: 12 }   sums for the class + difficulty
   MK.options(a, n)          -> n answer choices (a + near misses), shuffled
   MK.panel(el, { flip, color, onAnswer(ok) })  -> a question + 4 answer buttons
   Classes: 0 = LKG, -1 = UKG, 1..5 = Class 1..5.  Difficulty: 0 easy, 1 medium, 2 hard.
   ============================================================ */
(function () {
  'use strict';
  var LV = [0, -1, 1, 2, 3, 4, 5];
  var CLASSES = [
    { icon: '🐣', name: 'LKG', value: 0 }, { icon: '🐥', name: 'UKG', value: -1 },
    { icon: '🌱', name: 'Class 1', value: 1 }, { icon: '🌿', name: 'Class 2', value: 2 }, { icon: '🌳', name: 'Class 3', value: 3 },
    { icon: '🚀', name: 'Class 4', value: 4 }, { icon: '🏆', name: 'Class 5', value: 5 }
  ];
  var DIFFS = [{ icon: '🟢', name: 'Easy', value: 0 }, { icon: '🟡', name: 'Medium', value: 1 }, { icon: '🔴', name: 'Hard', value: 2 }];
  var PLAYERS = [{ icon: '🧒', name: '1 Player', value: 1 }, { icon: '👫', name: '2 Players', value: 2 }];

  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rank(cls) { return cls === 0 ? 0 : cls === -1 ? 1 : cls + 1; }

  // ---- sums for each class and difficulty -------------------------------
  function add(max, min) { var s = R(min || 2, max), a = R(1, s - 1); return { text: a + ' + ' + (s - a), a: s }; }
  function sub(max, min) { var a = R(min || 2, max), b = R(1, a - 1); return { text: a + ' − ' + b, a: a - b }; }
  function mul(tables, maxB) { var a = pick(tables), b = R(2, maxB || 10); return Math.random() < 0.5 ? { text: a + ' × ' + b, a: a * b } : { text: b + ' × ' + a, a: a * b }; }
  function div(tables, maxB) { var a = pick(tables), b = R(2, maxB || 10); return { text: (a * b) + ' ÷ ' + a, a: b }; }
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  var LEVELS = [
    /* LKG     */ [function () { return add(5); }, function () { return add(10); }, function () { return Math.random() < 0.7 ? add(10) : sub(10); }],
    /* UKG     */ [function () { return add(10); }, function () { return Math.random() < 0.5 ? add(10) : sub(10); }, function () { return Math.random() < 0.5 ? add(20, 8) : sub(20, 8); }],
    /* Class 1 */ [function () { return Math.random() < 0.5 ? add(20) : sub(20); }, function () { return Math.random() < 0.5 ? add(50, 15) : sub(50, 15); }, function () { return Math.random() < 0.5 ? add(100, 30) : sub(100, 30); }],
    /* Class 2 */ [function () { return Math.random() < 0.5 ? add(100, 20) : sub(100, 20); }, function () { return mul([2, 3, 4, 5, 10]); }, function () { var k = Math.random(); return k < 0.35 ? add(200, 60) : k < 0.6 ? sub(200, 60) : mul([2, 3, 4, 5, 10]); }],
    /* Class 3 */ [function () { return mul(range(2, 10)); }, function () { return Math.random() < 0.5 ? div(range(2, 10)) : (Math.random() < 0.5 ? add(1000, 150) : sub(1000, 150)); }, function () { var k = Math.random(); return k < 0.4 ? mul(range(3, 10)) : k < 0.75 ? div(range(3, 10)) : sub(1000, 300); }],
    /* Class 4 */ [function () { return Math.random() < 0.6 ? mul(range(2, 12), 12) : div(range(2, 12), 12); }, function () { var a = R(12, 49), b = R(2, 9); return { text: a + ' × ' + b, a: a * b }; }, function () { var k = Math.random(); if (k < 0.4) { var a = R(12, 99), b = R(3, 9); return { text: a + ' × ' + b, a: a * b }; } if (k < 0.7) { var d = R(3, 9), q = R(11, 40); return { text: (d * q) + ' ÷ ' + d, a: q }; } return Math.random() < 0.5 ? add(2000, 500) : sub(2000, 500); }],
    /* Class 5 */ [function () { var k = Math.random(); return k < 0.5 ? mul(range(6, 12), 12) : k < 0.8 ? div(range(6, 12), 12) : add(5000, 1000); }, function () { var a = R(11, 25), b = R(11, 19); return Math.random() < 0.6 ? { text: a + ' × ' + b, a: a * b } : (function () { var d = R(11, 19), q = R(5, 25); return { text: (d * q) + ' ÷ ' + d, a: q }; })(); }, function () { var k = Math.random(); if (k < 0.4) { var a = R(2, 20), b = R(2, 9), c = R(2, 9); return { text: a + ' + ' + b + ' × ' + c, a: a + b * c }; } if (k < 0.7) { var x = R(21, 45), y = R(12, 29); return { text: x + ' × ' + y, a: x * y }; } var p = pick([10, 20, 25, 50]), n = pick([40, 60, 80, 100, 120, 200, 300]); return { text: p + '% of ' + n, a: p * n / 100 }; }]
  ];
  function q(cls, diff) { return LEVELS[rank(cls)][Math.max(0, Math.min(2, diff))](); }
  function options(a, n) {
    n = n || 4; var set = [a], spread = Math.max(3, Math.round(Math.abs(a) * 0.15)), tries = 0;
    var near = [a + 1, a - 1, a + 10, a - 10, a + 2, a - 2];
    while (set.length < n && tries++ < 60) {
      var o = tries < 8 ? pick(near) : a + R(-spread, spread);
      if (o >= 0 && set.indexOf(o) < 0) set.push(o);
    }
    while (set.length < n) set.push(a + set.length * 3);
    return shuffle(set);
  }

  var CSS = '\
.mk-panel{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px 12px;color:#fff;font-family:"Baloo 2",sans-serif}\
.mk-panel.flip{transform:rotate(180deg)}\
.mk-q{font-size:34px;font-weight:800;line-height:1.1;background:rgba(255,255,255,.18);border-radius:18px;padding:4px 18px;min-width:150px;text-align:center}\
.mk-q.bad{animation:mkShake .35s;background:rgba(239,68,68,.55)}\
@keyframes mkShake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}\
.mk-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:340px}\
.mk-o{border:none;border-radius:16px;padding:8px 4px;font:800 26px "Baloo 2",sans-serif;color:#1e293b;background:#fff;box-shadow:0 5px 0 rgba(0,0,0,.22);cursor:pointer}\
.mk-o:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.22)}\
.mk-o.ok{background:#bbf7d0}.mk-o.no{background:#fecaca}\
.mk-lock .mk-o{opacity:.55}';

  /* A question + 4 answers for one player. A wrong answer locks the buttons for a moment. */
  function panel(el, o) {
    el.classList.add('mk-panel'); if (o.flip) el.classList.add('flip');
    var cur = null, locked = false, gen = 0;
    function ask(item) {
      cur = item; locked = false; gen++;
      el.classList.remove('mk-lock');
      el.innerHTML = '<div class="mk-q">' + item.text + ' = ?</div><div class="mk-opts">' +
        options(item.a, 4).map(function (v) { return '<button type="button" class="mk-o" data-v="' + v + '">' + v + '</button>'; }).join('') + '</div>';
      el.querySelectorAll('.mk-o').forEach(function (b) {
        b.addEventListener('pointerdown', function (e) {
          e.preventDefault(); if (locked || !o.live()) return;
          var ok = +b.dataset.v === cur.a;
          b.classList.add(ok ? 'ok' : 'no');
          if (!ok) {
            var qd = el.querySelector('.mk-q'); qd.classList.remove('bad'); void qd.offsetWidth; qd.classList.add('bad');
            locked = true; el.classList.add('mk-lock'); var g = gen;
            setTimeout(function () { if (g === gen) { locked = false; el.classList.remove('mk-lock'); b.classList.remove('no'); } }, o.lockMs || 900);
          }
          o.onAnswer(ok, cur);
        });
      });
    }
    return { ask: ask, el: el };
  }

  function start(o) {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    // first time: open on the child's class
    try {
      if (localStorage.getItem('k3pick_' + o.id + '_cls') == null) {
        var i = LV.indexOf(parseInt(localStorage.getItem('kq_last_class'), 10));
        if (i >= 0) localStorage.setItem('k3pick_' + o.id + '_cls', i);
      }
    } catch (e) {}
    var picks = [{ key: 'cls', label: 'Your class', options: CLASSES, def: 2 }, { key: 'diff', label: 'Difficulty', options: DIFFS }];
    if (o.twoPlayer) picks.push({ key: 'pl', label: 'Players', options: PLAYERS });
    var G = KQ3D.init({
      id: o.id, title: o.title, bestKey: o.bestKey, music: true, hero: o.hero, colors: o.colors, how: o.how,
      scoreIcon: o.scoreIcon || '➕', stars: o.stars || [50, 120, 200], picks: picks,
      onReset: function (c, ch) {
        var ctx = { cls: ch.cls.value, diff: ch.diff.value, two: !!(ch.pl && ch.pl.value === 2), clsName: ch.cls.name, diffName: ch.diff.name };
        G.ctx = ctx; o.onReset(ctx);
      },
      onPause: o.onPause
    });
    return G;
  }
  window.MK = { start: start, q: q, options: options, panel: panel, shuffle: shuffle, R: R, pick: pick, rank: rank, CLASSES: CLASSES, DIFFS: DIFFS };
})();

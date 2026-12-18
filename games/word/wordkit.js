/* ============================================================
   WK — shared engine for the class-level word games
   (word_scramble, sentence_builder, spell_check, word_join).
   ------------------------------------------------------------
   Load order in a game page:  ../threed/kq3d.js -> ../ads.js -> wordkit.js -> game script

   WK.start({
     id, title, bestKey, hero, colors, how, scoreIcon, bg,
     data: { 0:[[...level 1 items], [...level 2], [...level 3]], -1:[...], 1:[...] ... 5:[...] },
                                  // class value: 0 = LKG, -1 = UKG, 1..5 = Class 1..5
     render(item, api)            // draw one question into api.box; call api.done(slips) when solved
   });
   api: { box, level, cls, say(text), done(slips), slip(), sfx(name), pop(text, el) }
   A game = the child's class (picked on the start screen, opens on the class the
   child last used in the app) -> 3 levels x 4 questions, easy to hard.
   ============================================================ */
(function () {
  'use strict';
  var LV = [0, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  var CLASSES = [
    { icon: '🐣', name: 'LKG', value: 0 }, { icon: '🐥', name: 'UKG', value: -1 },
    { icon: '🌱', name: 'Class 1', value: 1 }, { icon: '🌿', name: 'Class 2', value: 2 }, { icon: '🌳', name: 'Class 3', value: 3 },
    { icon: '🚀', name: 'Class 4', value: 4 }, { icon: '🏆', name: 'Class 5', value: 5 }, { icon: '🎓', name: 'Class 6', value: 6 }, { icon: '🧭', name: 'Class 7', value: 7 }, { icon: '🔭', name: 'Class 8', value: 8 }, { icon: '🧪', name: 'Class 9', value: 9 }, { icon: '🎯', name: 'Class 10', value: 10 }
  ];
  var PER_LEVEL = 4, LEVEL_NAMES = ['Easy', 'Medium', 'Hard'];

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // jumbled, but never left in the right order
  function jumble(a, same) { if (a.length < 2) return a.slice(); for (var k = 0; k < 20; k++) { var s = shuffle(a); if (!same(s)) return s; } return a.slice().reverse(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function say(t) {
    try { if (localStorage.getItem('kq_muted') === '1') return; } catch (e) {}
    try { if (window.Android && Android.speak) { Android.speak(t, 'en'); return; } } catch (e) {}
    try { var u = new SpeechSynthesisUtterance(String(t).toLowerCase()); u.rate = 0.85; u.pitch = 1.15; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
  }

  var CSS = '\
.wk{position:absolute;inset:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;padding:74px 12px 24px;font-family:"Baloo 2",sans-serif}\
.wk-card{position:relative;overflow:hidden;width:100%;max-width:480px;background:#fff;border-radius:30px;padding:14px 12px 18px;text-align:center;color:#1e293b;box-shadow:0 8px 0 rgba(0,0,0,.14),0 16px 30px rgba(0,0,0,.12)}\
.wk-top{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:800;color:#64748b;margin-bottom:4px}\
.wk-lv{padding:2px 10px;border-radius:999px;color:#fff;background:var(--wk1)}\
.wk-dots{display:flex;gap:4px;justify-content:center;margin:2px 0 6px}.wk-dots i{width:16px;height:6px;border-radius:3px;background:#e2e8f0}.wk-dots i.ok{background:#22c55e}.wk-dots i.cur{background:var(--wk1)}\
.wk-pic{width:104px;height:104px;margin:2px auto 0;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle,#fff 55%,var(--wk3));animation:wkIn .45s cubic-bezier(.34,1.56,.64,1)}\
.wk-pic img{width:76px;height:76px}\
@keyframes wkIn{from{transform:scale(.3) rotate(-20deg);opacity:0}}\
.wk-clue{font-size:17px;font-weight:700;line-height:1.3;margin:6px 4px 2px;color:#334155}\
.wk-tools{display:flex;justify-content:center;gap:8px;margin:8px 0 10px}\
.wk-tool{border:none;border-radius:14px;padding:5px 12px;font:800 15px "Baloo 2",sans-serif;background:#e0f2fe;color:#0369a1;box-shadow:0 3px 0 #bae6fd;cursor:pointer}\
.wk-tool:active{transform:translateY(2px);box-shadow:none}\
.wk-shake{animation:wkShake .35s}@keyframes wkShake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}\
.wk-pop{animation:wkPop .3s}@keyframes wkPop{50%{transform:scale(1.15)}}\
.wk-banner{position:absolute;inset:0;display:grid;place-items:center;z-index:5;pointer-events:none}\
.wk-banner div{background:#fff;color:#1e293b;border-radius:26px;padding:16px 26px;font-size:26px;font-weight:800;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:wkIn .5s cubic-bezier(.34,1.56,.64,1)}\
.wk-banner small{display:block;font-size:15px;color:#64748b}';

  function start(o) {
    // first time: open on the class the child last picked anywhere in the app
    try {
      if (localStorage.getItem('k3pick_' + o.id) == null) {
        var i = LV.indexOf(parseInt(localStorage.getItem('kq_last_class'), 10));
        if (i >= 0) localStorage.setItem('k3pick_' + o.id, i);
      }
    } catch (e) {}
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var G = KQ3D.init({
      id: o.id, title: o.title, bestKey: o.bestKey, music: true, hero: o.hero, colors: o.colors, how: o.how,
      scoreIcon: o.scoreIcon || '⭐', stars: [60, 120, 165],
      pick: { label: 'Pick your class', options: CLASSES, shared: 'kq_last_class' },
      onReset: function (c) { reset(c); }
    });
    var wrap = document.createElement('div'); wrap.className = 'wk';
    wrap.style.background = o.bg; wrap.style.setProperty('--wk1', o.colors[0]); wrap.style.setProperty('--wk3', o.soft || '#fef3c7');
    G.scene.appendChild(wrap);
    var cls, queue, qi, score, right, streak, lastLevel, slips, solved;

    function reset(c) {
      cls = c || CLASSES[0];
      var levels = o.data[cls.value] || o.data[Math.min(5, cls.value)] || o.data[1];   // Class 6: the Class 5 words
      queue = [];
      levels.forEach(function (items, L) { shuffle(items).slice(0, PER_LEVEL).forEach(function (it) { queue.push({ L: L, it: it }); }); });
      qi = 0; score = 0; right = 0; streak = 0; lastLevel = 0; G.score(0);
      draw();
    }
    function draw() {
      var q = queue[qi]; slips = 0; solved = false;
      var inLevel = queue.filter(function (x) { return x.L === q.L; }), k = inLevel.indexOf(q);
      wrap.innerHTML = '<div class="wk-card"><div class="wk-top"><span>' + esc(cls.name) + '</span><span class="wk-lv">Level ' + (q.L + 1) + ' · ' + LEVEL_NAMES[q.L] + '</span><span>' + (k + 1) + ' / ' + inLevel.length + '</span></div>' +
        '<div class="wk-dots">' + inLevel.map(function (x, j) { return '<i class="' + (j < k ? 'ok' : j === k ? 'cur' : '') + '"></i>'; }).join('') + '</div><div id="wkQ"></div></div>';
      o.render(q.it, api(q));
    }
    function api(q) {
      return {
        box: document.getElementById('wkQ'), level: q.L, cls: cls.value, say: say, esc: esc, shuffle: shuffle, jumble: jumble,
        pic: function (e, px) { return '<img src="' + KQ3D.emojiFile(e) + '" alt="" style="width:' + (px || 76) + 'px;height:' + (px || 76) + 'px">'; },
        sfx: function (n) { KQ3D.sfx(n); },
        slip: function (quiet) { slips++; streak = 0; KQ3D.sfx(quiet ? 'tap' : 'wrong'); },
        shake: function (el) { if (!el) return; el.classList.remove('wk-shake'); void el.offsetWidth; el.classList.add('wk-shake'); },
        done: function () { if (!solved && G.state === 'play') { solved = true; finishQ(q); } },
        playing: function () { return G.state === 'play' && !solved; }
      };
    }
    function finishQ(q) {
      right += slips ? 0 : 1; streak = slips ? 0 : streak + 1;
      var pts = 10 + (slips ? 0 : 5) + (streak >= 3 ? 2 : 0);
      score += pts; G.score(score); KQ3D.sfx('success');
      var r = wrap.querySelector('.wk-card').getBoundingClientRect();
      G.pop((slips ? 'Good! +' : 'Perfect! +') + pts, r.left + r.width / 2, r.top + 40, '#fde047');
      qi++;
      G.later(function () {
        if (qi >= queue.length) { G.over({ score: score, title: o.doneTitle || 'Word star! 🌟', lines: ['✅ ' + right + ' of ' + queue.length + ' right first time', '🎓 ' + cls.name] }); return; }
        if (queue[qi].L !== lastLevel) {
          lastLevel = queue[qi].L; KQ3D.sfx('levelup'); try { if (window.KQFX) KQFX.celebrate({ power: 0.4 }); } catch (e) {}
          var b = document.createElement('div'); b.className = 'wk-banner'; b.innerHTML = '<div>🎉 Level ' + (lastLevel + 1) + '<small>' + LEVEL_NAMES[lastLevel] + ' words</small></div>'; wrap.appendChild(b);
          G.later(function () { draw(); }, 1300);
        } else draw();
      }, 1100);
    }
    reset(G.choice);
    return G;
  }
  window.WK = { start: start, CLASSES: CLASSES, shuffle: shuffle, say: say };
})();

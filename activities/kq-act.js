/* ============================================================
   KQA — shared bits for the activity pages in activities/
   (fast maths, speaking, computer, brain gym, game maker, activity zone).
   · Class: the child's class (kq_last_class: 0 = LKG, -1 = UKG, 1..5), with
     chips to try another class on the page. rank(): LKG 0, UKG 1, Class n = n + 1.
   · Bar with 🏠 (or ‹ back), cards, big buttons, tiles, sounds, confetti, stars,
     best scores (kq_act_best), and KQ.finished() so play counts for the app.
   ============================================================ */
(function () {
  'use strict';
  if (window.KQA) return;
  // 🎨 Sticker look for every activity page (sticker.js loads sticker.css and the Fredoka font)
  try { if (!window.Sticker && !document.querySelector('script[src*="sticker.js"]')) { var stk = document.createElement('script'); stk.src = (document.currentScript ? document.currentScript.src.replace(/activities\/kq-act\.js[^/]*$/, '') : '../') + 'sticker.js?v=b10a14df'; document.head.appendChild(stk); } } catch (e) {}
  var LEVELS = [0, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  function lsJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var cur = (function () { var l = parseInt(localStorage.getItem('kq_last_class'), 10); return LEVELS.indexOf(l) >= 0 ? l : 1; })();
  function level() { return cur; }
  function setLevel(l) { cur = +l; }
  function rank(l) { l = l == null ? cur : +l; return l === 0 ? 0 : l === -1 ? 1 : Math.min(6, l + 1); }
  function label(l) { l = +l; return l === 0 ? 'LKG' : l === -1 ? 'UKG' : 'Class ' + l; }
  function say(t, o) { try { if (typeof speak === 'function') speak(t, Object.assign({ raw: true, rate: 0.92, pitch: 1.15 }, o || {})); } catch (e) {} }
  function stopSay() { try { speechSynthesis.cancel(); } catch (e) {} }
  function emo(e, px) {
    if (typeof emojiImgHtml === 'function') return emojiImgHtml(String(e), px || 40, '../');
    var cp = Array.from(String(e)).map(function (c) { return c.codePointAt(0); }).filter(function (c) { return c !== 0xfe0f; }).map(function (c) { return c.toString(16); }).join('-');
    return '<img src="../images/emoji/' + cp + '.svg" alt="" width="' + (px || 40) + '" height="' + (px || 40) + '" style="vertical-align:middle">';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  /* sounds without files */
  var ac = null;
  function tone(f, d, type, vol, when) {
    try {
      if (typeof isSoundMuted === 'function' && isSoundMuted()) return;
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var t = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(vol || 0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  }
  var sfx = {
    ok: function () { tone(660, 0.12, 'triangle'); tone(990, 0.18, 'triangle', 0.15, 0.1); },
    no: function () { tone(220, 0.25, 'sawtooth', 0.08); },
    tap: function () { tone(520, 0.06, 'square', 0.05); },
    note: function (i) { tone([262, 330, 392, 523, 587, 659][i % 6], 0.35, 'triangle', 0.18); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.25, 'triangle', 0.15, i * 0.12); }); }
  };
  function confetti(n) {
    var c = ['#f59e0b', '#ec4899', '#22c55e', '#3b82f6', '#a855f7', '#ef4444'];
    for (var i = 0; i < (n || 40); i++) {
      var d = document.createElement('i'); d.className = 'kqa-cf';
      d.style.cssText = 'left:' + Math.random() * 100 + 'vw;background:' + c[i % c.length] + ';animation-duration:' + (1.4 + Math.random() * 1.4) + 's;animation-delay:' + Math.random() * 0.3 + 's';
      document.body.appendChild(d); setTimeout(function (x) { return function () { x.remove(); }; }(d), 3200);
    }
  }
  function best(key, v) { var b = lsJ('kq_act_best', {}); if (v != null && (b[key] == null || v > b[key])) { b[key] = v; setJ('kq_act_best', b); return true; } return b[key] == null ? null : (v == null ? b[key] : false); }
  function getBest(key) { return lsJ('kq_act_best', {})[key]; }
  function finished(name) { try { if (window.KQ && KQ.finished) KQ.finished(); } catch (e) {} try { if (window.KQEvents) KQEvents.log('activity_done', name || ''); } catch (e) {} }

  var CSS =
    '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;min-height:100%}' +
    'body{font-family:"Baloo 2",system-ui,sans-serif;color:#1e1b4b;background:var(--bg,linear-gradient(180deg,#e0e7ff,#fdf4ff 60%,#fef3c7));min-height:100dvh}' +
    'button{font-family:inherit;cursor:pointer}' +
    '.kqa{max-width:620px;margin:0 auto;padding:max(10px,env(safe-area-inset-top)) 14px 40px}' +
    '.kqa-bar{display:flex;align-items:center;gap:10px}.kqa-bar h1{flex:1;margin:0;font-size:22px;line-height:1.15}' +
    '.kqa-rb{width:48px;height:48px;border:none;border-radius:16px;background:#fff;font-size:22px;box-shadow:0 4px 0 rgba(0,0,0,.1);flex:0 0 auto}' +
    '.kqa-cls{display:flex;gap:6px;overflow-x:auto;padding:8px 0 4px;scrollbar-width:none}.kqa-cls button{border:none;border-radius:999px;padding:5px 12px;font-weight:800;font-size:14px;background:rgba(255,255,255,.75);color:#5b21b6;white-space:nowrap}.kqa-cls button.on{background:#7c3aed;color:#fff}' +
    '.kqa-card{background:#fff;border-radius:28px;padding:16px 14px;box-shadow:0 8px 0 rgba(124,58,237,.14),0 14px 30px rgba(0,0,0,.07);margin-top:12px;text-align:center}' +
    '.kqa-card h2{margin:4px 0;font-size:24px;line-height:1.2}.kqa-note{color:#64748b;font-weight:700;font-size:15px;margin:4px 0}' +
    '.kqa-btn{width:100%;border:none;border-radius:20px;padding:13px;font-size:20px;font-weight:800;color:#fff;margin-top:10px;box-shadow:0 5px 0 rgba(0,0,0,.18);background:linear-gradient(135deg,#8b5cf6,#6366f1)}' +
    '.kqa-btn.g{background:linear-gradient(135deg,#22c55e,#16a34a)}.kqa-btn.o{background:linear-gradient(135deg,#f59e0b,#f97316)}.kqa-btn.l{background:#ede9fe;color:#5b21b6;box-shadow:0 4px 0 #ddd6fe}' +
    '.kqa-btn:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.18)}' +
    '.kqa-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}' +
    '.kqa-tile{border:none;border-radius:24px;padding:14px 10px;color:#fff;text-align:left;display:flex;flex-direction:column;gap:2px;min-height:118px;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 6px 0 rgba(0,0,0,.12);position:relative;overflow:hidden}' +
    '.kqa-tile b{font-size:18px;line-height:1.15}.kqa-tile small{font-weight:700;opacity:.92;font-size:13px;line-height:1.2}.kqa-tile .st{position:absolute;right:10px;top:8px;font-size:13px;font-weight:800;background:rgba(255,255,255,.25);border-radius:999px;padding:0 8px}' +
    '.kqa-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.kqa-opt{border:none;border-radius:20px;background:#f5f3ff;font-size:26px;font-weight:800;color:#1e1b4b;padding:14px 6px;box-shadow:0 5px 0 #ddd6fe;min-height:70px}' +
    '.kqa-opt.ok{background:#bbf7d0;box-shadow:0 5px 0 #4ade80}.kqa-opt.no{background:#fecaca;box-shadow:0 5px 0 #f87171;animation:kqaShake .4s}' +
    '@keyframes kqaShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '.kqa-pop{animation:kqaPop .35s ease-out}@keyframes kqaPop{from{transform:scale(.7);opacity:0}}' +
    '.kqa-row{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}' +
    '.kqa-stars{font-size:40px;letter-spacing:4px}.kqa-big{font-size:44px;font-weight:800;line-height:1.1}' +
    '.kqa-cf{position:fixed;top:-12px;width:10px;height:14px;border-radius:2px;z-index:999;animation:kqaFall linear forwards;pointer-events:none}@keyframes kqaFall{to{transform:translateY(105vh) rotate(720deg)}}' +
    '.kqa-pbar{height:12px;background:rgba(0,0,0,.08);border-radius:6px;overflow:hidden;margin-top:8px}.kqa-pbar i{display:block;height:100%;background:linear-gradient(90deg,#22c55e,#facc15,#ef4444);transition:width .2s linear}' +
    '@media (prefers-reduced-motion: reduce){.kqa-pop,.kqa-cf{animation:none!important}}';
  function css() { if (document.getElementById('kqaCss')) return; var s = document.createElement('style'); s.id = 'kqaCss'; s.textContent = CSS; document.head.appendChild(s); }
  css();

  // the page bar: 🏠 home (or ‹ back with a function) + title (+ class chips with onClass)
  function bar(title, back) {
    return '<div class="kqa-bar"><button class="kqa-rb" id="kqaBack" aria-label="' + (back ? 'Back' : 'Home') + '">' + (back ? '‹' : '🏠') + '</button><h1>' + title + '</h1>' +
      '<button class="kqa-rb" id="kqaMute" aria-label="Sound">' + (typeof isSoundMuted === 'function' && isSoundMuted() ? '🔇' : '🔊') + '</button></div>';
  }
  function classChips() { return '<div class="kqa-cls" role="group" aria-label="Class">' + LEVELS.map(function (l) { return '<button data-kqal="' + l + '" class="' + (l === cur ? 'on' : '') + '">' + label(l) + '</button>'; }).join('') + '</div>'; }
  function bind(root, back, onClass) {
    root = root || document;
    var b = root.querySelector('#kqaBack'); if (b) b.onclick = function () { stopSay(); if (back) back(); else location.href = '../quiz-home.html'; };
    var m = root.querySelector('#kqaMute'); if (m) m.onclick = function () { var on = typeof isSoundMuted === 'function' && isSoundMuted(); try { localStorage.setItem('kq_muted', on ? '0' : '1'); } catch (e) {} m.textContent = on ? '🔊' : '🔇'; if (!on) stopSay(); };
    root.querySelectorAll('[data-kqal]').forEach(function (x) { x.onclick = function () { setLevel(+x.getAttribute('data-kqal')); sfx.tap(); if (onClass) onClass(cur); }; });
  }
  function starsFor(c, t) { return c >= t ? 3 : c >= Math.ceil(t * 0.7) ? 2 : c >= Math.ceil(t * 0.4) ? 1 : 0; }
  function starsHtml(n) { return '<div class="kqa-stars">' + [0, 1, 2].map(function (i) { return '<span style="opacity:' + (i < n ? 1 : 0.2) + '">⭐</span>'; }).join('') + '</div>'; }

  window.KQA = { LEVELS: LEVELS, level: level, setLevel: setLevel, rank: rank, label: label, say: say, stopSay: stopSay, emo: emo, esc: esc, shuffle: shuffle, pick: pick, rnd: rnd,
    sfx: sfx, confetti: confetti, best: best, getBest: getBest, finished: finished, bar: bar, classChips: classChips, bind: bind, starsFor: starsFor, starsHtml: starsHtml, lsJ: lsJ, setJ: setJ };
})();

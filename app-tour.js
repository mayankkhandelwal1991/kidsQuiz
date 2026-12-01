/* ============================================================
   APP TOUR — a short "how this app works" for a new family, shown once per
   phone after the first-day questions (onboard.js), on the home page.
   Each step lights up the real button on the screen when it is there:
     1. welcome  2. switch child (the picture)  3. Student / Teacher mode
     4. join the teacher's class  5. For parents  6. let's play
   KQTour.maybe()  -> shows it once (kq_tour_done, device-wide)
   KQTour.open()   -> again, from For parents -> App tour
   ============================================================ */
(function () {
  'use strict';
  if (window.KQTour) return;
  var KEY = 'kq_tour_done';
  var BASE = (function () { try { return document.currentScript.src.replace(/app-tour\.js[^/]*$/, ''); } catch (e) { return ''; } })();
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var STEPS = [
    { ic: '1f44b', t: 'Welcome to Kids Quiz!', s: 'Quizzes, stories, rhymes and 50+ games for LKG to Class 5. A quick 30-second tour for grown-ups.' },
    { sel: '#pfAvatar', ic: '1f46a', t: 'Brothers and sisters? Switch child', s: 'Tap the picture to switch child or add a child. Each child keeps their own class, stars and scores.' },
    { sel: '#hmRole', ic: '1f9d1-200d-1f3eb', t: 'Student mode or Teacher mode', s: 'Teachers tap “Teacher mode” to make a class, give tests with a timer and see every child’s answers. Tap “Student mode” to come back.' },
    { sel: '#hmTasks', ic: '1f3eb', t: 'Join your teacher’s class', s: 'More → “Join my teacher’s class”, then type the class code. Tests from the teacher appear right here, with a notification.' },
    { sel: '.hm-parent', ic: '1f46a', t: 'For parents', s: 'Weekly report, daily time limit, sound, notifications and this tour. A grown-up question keeps children out.' },
    { ic: '1f680', t: 'Ready? Let’s play!', s: 'Answer quizzes, collect stars and climb the leaderboard.', last: true }
  ];

  var CSS = '.kqtr{position:fixed;inset:0;z-index:2147483646;font-family:"Baloo 2",system-ui,sans-serif}' +
    '.kqtr-dim{position:fixed;inset:0;background:rgba(30,16,70,.78)}' +
    '.kqtr-hole{position:fixed;border-radius:22px;box-shadow:0 0 0 9999px rgba(30,16,70,.78),0 0 0 4px #fde047 inset;pointer-events:none;transition:all .35s ease;animation:kqtrP 1.4s ease-in-out infinite}' +
    '@keyframes kqtrP{50%{box-shadow:0 0 0 9999px rgba(30,16,70,.78),0 0 0 7px #fde047 inset}}' +
    '.kqtr-c{position:fixed;left:50%;transform:translateX(-50%);width:calc(100% - 28px);max-width:440px;background:#fff;border-radius:26px;padding:16px 16px 14px;color:#1e1b4b;box-shadow:0 20px 50px rgba(0,0,0,.35);text-align:center;transition:top .35s ease,bottom .35s ease}' +
    '.kqtr-c img{width:62px;height:62px;animation:kqtrB 1.6s ease-in-out infinite}@keyframes kqtrB{50%{transform:translateY(-6px) rotate(-4deg)}}' +
    '.kqtr-c h3{margin:4px 0 2px;font-size:21px;line-height:1.2}.kqtr-c p{margin:0;color:#4b5563;font-weight:700;font-size:15px;line-height:1.35}' +
    '.kqtr-d{display:flex;gap:6px;justify-content:center;margin:12px 0 10px}.kqtr-d i{width:8px;height:8px;border-radius:50%;background:#ddd6fe}.kqtr-d i.on{background:#7c3aed;width:22px;border-radius:8px}' +
    '.kqtr-r{display:flex;gap:8px}.kqtr-r button{flex:1;border:none;border-radius:16px;padding:11px;font:800 17px "Baloo 2",system-ui,sans-serif;cursor:pointer}' +
    '.kqtr-r .n{background:#7c3aed;color:#fff;box-shadow:0 3px 0 #5b21b6}.kqtr-r .k{background:#f3f4f6;color:#6b7280;flex:0 0 auto;padding:11px 16px}';

  var open = false;
  function visible(el) { if (!el) return null; var r = el.getBoundingClientRect(); return r.width > 20 && r.height > 14 ? el : null; }

  function show(done) {
    if (open) return; open = true;
    if (!document.getElementById('kqtrCss')) { var st = document.createElement('style'); st.id = 'kqtrCss'; st.textContent = CSS; document.head.appendChild(st); }
    var w = document.createElement('div'); w.className = 'kqtr';
    w.innerHTML = '<div class="kqtr-dim"></div><div class="kqtr-hole" style="display:none"></div><div class="kqtr-c" role="dialog" aria-live="polite"></div>';
    document.body.appendChild(w);
    var dim = w.querySelector('.kqtr-dim'), hole = w.querySelector('.kqtr-hole'), card = w.querySelector('.kqtr-c');
    var steps = STEPS.filter(function (s) { return !s.sel || visible(document.querySelector(s.sel)) || s.sel === '#hmTasks'; });
    var i = 0;
    function finish() { set(KEY, '1'); open = false; w.remove(); try { if (window.KQEvents) KQEvents.log('app_tour_' + (i >= steps.length - 1 ? 'done' : 'skipped')); } catch (e) {} if (done) done(); }
    function place() {
      var s = steps[i], el = s.sel ? visible(document.querySelector(s.sel)) : null;
      // the class-tests box is empty for a child with no class: point at "More" instead
      if (!el && s.sel === '#hmTasks') el = visible(document.querySelector('.kh-tab[data-tab="more"]')) || visible(document.querySelector('.hm-morebtn'));
      if (!el) { hole.style.display = 'none'; dim.style.display = ''; card.style.top = '50%'; card.style.bottom = ''; card.style.transform = 'translate(-50%,-50%)'; return; }
      var r = el.getBoundingClientRect(), pad = 8;
      dim.style.display = 'none'; hole.style.display = '';
      hole.style.left = (r.left - pad) + 'px'; hole.style.top = (r.top - pad) + 'px'; hole.style.width = (r.width + pad * 2) + 'px'; hole.style.height = (r.height + pad * 2) + 'px';
      card.style.transform = 'translateX(-50%)';
      if (r.top + r.height / 2 < innerHeight / 2) { card.style.top = Math.min(innerHeight - 260, r.bottom + pad + 14) + 'px'; card.style.bottom = ''; }
      else { card.style.top = ''; card.style.bottom = Math.min(innerHeight - 260, innerHeight - r.top + pad + 14) + 'px'; }
    }
    function render() {
      var s = steps[i];
      card.innerHTML = '<img src="' + BASE + 'images/emoji/' + s.ic + '.svg" alt=""><h3>' + s.t + '</h3><p>' + s.s + '</p>' +
        '<div class="kqtr-d">' + steps.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<div class="kqtr-r">' + (s.last ? '' : '<button type="button" class="k" data-x="skip">Skip</button>') + '<button type="button" class="n" data-x="next">' + (s.last ? 'Let’s play! 🎉' : i ? 'Next ›' : 'Show me ›') + '</button></div>';
      card.querySelector('[data-x=next]').onclick = function () { if (i >= steps.length - 1) finish(); else { i++; go(); } };
      var sk = card.querySelector('[data-x=skip]'); if (sk) sk.onclick = finish;
      place();
    }
    function go() {
      var s = steps[i], el = s.sel ? visible(document.querySelector(s.sel)) : null;
      if (el) { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} setTimeout(render, 380); } else render();
    }
    window.addEventListener('resize', function () { if (open) place(); });
    window.addEventListener('scroll', function () { if (open) place(); }, { passive: true });
    try { window.scrollTo(0, 0); } catch (e) {}
    go();
  }

  // once per phone: wait until no other popup (name box, "Who is playing?", questions) is open
  function maybe() {
    if (ls(KEY) || (window.KQRole && KQRole.isTeacher())) return;
    var n = 0;
    (function wait() {
      var busy = document.querySelector('.kqpf, #kqNameBox, .kqob, .kqr-ask, #kqFollowBox, .kqc-bg, #kqGateBox, .kqp-ov');
      if (busy && n++ < 120) return setTimeout(wait, 500);
      if (!busy) setTimeout(function () { if (!ls(KEY)) show(); }, 600);
    })();
  }
  window.KQTour = { maybe: maybe, open: function () { show(); } };
})();

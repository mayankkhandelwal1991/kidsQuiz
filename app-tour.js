/* ============================================================
   APP TOUR — Ollie the owl shows a new family around the home page, once per
   phone after the first-day questions (onboard.js). Ollie flies to each real
   button on the screen (it lights up), says the line out loud (unless the sound
   is off), and the child can go Back / Next / Skip. 14 short stops:
     hello · festival season (when one is on) · today's plan · try something new · maths games · quiz · stories ·
     learning games · skills · leaderboard · More (Fun zone) · switch child ·
     Student / Teacher mode · For parents · finish (Tour guide stamp + coins)
   A stop whose button is not on the screen is left out.
   KQTour.maybe()  -> shows it once (kq_tour_done, device-wide)
   KQTour.open()   -> again (For parents -> App tour, the passport, quiz-home.html#tour)
   ============================================================ */
(function () {
  'use strict';
  if (window.KQTour) return;
  var KEY = 'kq_tour_done', REWARD = 20;
  var BASE = (function () { try { return document.currentScript.src.replace(/app-tour\.js[^/]*$/, ''); } catch (e) { return ''; } })();
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function name() { var n = (ls('kq_nick') || '').trim().split(/\s+/)[0]; return n ? n.slice(0, 14) : 'friend'; }
  function muted() { try { return typeof isSoundMuted === 'function' ? isSoundMuted() : ls('kq_muted') === '1'; } catch (e) { return false; } }

  // t: title, s: what Ollie says; sel: the button to light up (first one on screen wins)
  var STEPS = [
    { ic: '1f989', t: 'Hi {name}! I’m Ollie 🦉', s: 'Welcome to Kids Quiz! Let me show you around. It only takes a minute.', mood: 'wave' },
    { sel: '#hmFestT,#hmEvent .kqev', ic: '1f389', t: 'Festival fun', s: 'In festival seasons, a festival card with five special games appears here. Play all five to win a badge and coins!' },
    { sel: '#hmPlan', ic: '1f31f', t: 'Today for you', s: 'Every day I make a little plan just for you: three fun things. Do all three to fill your day!' },
    { sel: '#hmExplore', ic: '1f6c2', t: 'Try something new', s: 'Each new place you visit gives you a stamp in your Explorer Passport, and coins too!' },
    { sel: '.hm-tile.t-quiz', ic: '1f3af', t: 'Quiz', s: 'Questions for your class in 20 subjects. Wrong answers go to Fix my mistakes, so you can try again.' },
    { sel: '.hm-tile.t-olym', ic: '1f3c5', t: 'Olympiad', s: 'Practice test papers for your class, just like a real Olympiad. See your marks at the end.' },
    { sel: '.hm-tile.t-maths', ic: '1f9ee', t: 'Maths Learning Games', s: '21 maths games. They get harder as you get better, so they are always just right.' },
    { sel: '.hm-tile.t-story', ic: '1f4d6', t: 'Stories & Rhymes', s: 'Picture stories that are read out loud, and rhymes to sing along.' },
    { sel: '.hm-tile.t-games', ic: '1f3ae', t: 'Learning Games', s: 'Word games, puzzles, brain games and 3D games. Learn while you play!' },
    { sel: '.hm-tile.t-skill,.kh-tab[data-tab="skills"]', ic: '1f9e0', t: 'Skills', s: 'Speak English, fast maths, brain gym, drawing and music.' },
    { sel: '.hm-tile.t-lead,.kh-tab[data-tab="ranks"]', ic: '1f3c6', t: 'Leaderboard', s: 'Win stars and see your name with the top players.' },
    { sel: '.hm-tile.t-fun', ic: '1f381', t: 'Fun Corner', s: 'Your learning pet, the sticker album, and a lucky wheel to spin.' },
    { sel: '.hm-tile.t-more,.kh-tab[data-tab="more"]', ic: '2728', t: 'More', s: 'Brain puzzles, word games, and the Fun zone with a free gift every day and a shop for Ollie’s hats.' },
    { sel: '#pfAvatar', ic: '1f46a', t: 'Brother or sister?', s: 'Grown-ups: tap the picture to switch child or add a child. Each child keeps their own class and stars.', grown: true },
    { sel: '#hmRole', ic: '1f9d1-200d-1f3eb', t: 'Teacher mode', s: 'Teachers can make a class, give tests with a timer and see every answer. Children join with the class code under More.', grown: true },
    { sel: '#hmMenuBtn,.hm-parent', ic: '1f46a', t: 'For parents', s: 'Tap ☰ for grown-up things. Weekly report, a daily time limit, sound and this tour. A grown-up question keeps children out.', grown: true },
    { ic: '1f389', t: 'You did the tour!', s: 'You earned the Tour guide stamp. Now let’s play and learn!', last: true, mood: 'party' }
  ];

  var CSS = '.kqtr{position:fixed;inset:0;z-index:2147483646;font-family:"Baloo 2",system-ui,sans-serif}' +
    '.kqtr-dim{position:fixed;inset:0;background:rgba(30,16,70,.8)}' +
    '.kqtr-hole{position:fixed;border-radius:22px;box-shadow:0 0 0 9999px rgba(30,16,70,.8),0 0 0 4px #fde047 inset;pointer-events:none;transition:all .45s cubic-bezier(.34,1.3,.64,1);animation:kqtrP 1.4s ease-in-out infinite}' +
    '@keyframes kqtrP{50%{box-shadow:0 0 0 9999px rgba(30,16,70,.8),0 0 0 8px #fde047 inset}}' +
    '.kqtr-c{position:fixed;left:50%;transform:translateX(-50%);width:calc(100% - 28px);max-width:440px;background:#fff;border-radius:26px;padding:14px 16px 14px;color:#1e1b4b;box-shadow:0 20px 50px rgba(0,0,0,.35);text-align:left;transition:top .4s ease,bottom .4s ease}' +
    '.kqtr-top{display:flex;gap:12px;align-items:flex-start}' +
    '.kqtr-owl{flex:0 0 64px;width:64px;height:64px;animation:kqtrB 1.6s ease-in-out infinite}.kqtr-owl.wave{animation:kqtrW .9s ease-in-out 3}.kqtr-owl.party{animation:kqtrJ .6s ease-in-out infinite}' +
    '@keyframes kqtrB{50%{transform:translateY(-5px) rotate(-4deg)}}@keyframes kqtrW{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}@keyframes kqtrJ{50%{transform:translateY(-12px) scale(1.08)}}' +
    '.kqtr-b{flex:1;min-width:0;background:#f5f3ff;border-radius:18px;padding:8px 12px;position:relative}.kqtr-b:before{content:"";position:absolute;left:-8px;top:20px;border:8px solid transparent;border-right-color:#f5f3ff;border-left:0}' +
    '.kqtr-b h3{margin:0 0 2px;font-size:19px;line-height:1.2;display:flex;align-items:center;gap:6px}.kqtr-b h3 img{width:26px;height:26px}' +
    '.kqtr-b p{margin:0;color:#4b5563;font-weight:700;font-size:15px;line-height:1.35}.kqtr-b .gw{display:inline-block;background:#fef3c7;color:#92400e;border-radius:999px;padding:0 8px;font-size:12px;margin-bottom:2px}' +
    '.kqtr-pb{height:8px;border-radius:6px;background:#ede9fe;margin:12px 0 4px;overflow:hidden}.kqtr-pb i{display:block;height:100%;background:linear-gradient(90deg,#8b5cf6,#ec4899);border-radius:6px;transition:width .4s}' +
    '.kqtr-n{display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#7c3aed;margin-bottom:8px}.kqtr-n button{border:none;background:none;font:inherit;color:#7c3aed;cursor:pointer;padding:0}' +
    '.kqtr-r{display:flex;gap:8px}.kqtr-r button{flex:1;border:none;border-radius:16px;padding:11px;font:800 17px "Baloo 2",system-ui,sans-serif;cursor:pointer}' +
    '.kqtr-r .n{background:#7c3aed;color:#fff;box-shadow:0 3px 0 #5b21b6}.kqtr-r .k{background:#f3f4f6;color:#6b7280;flex:0 0 auto;padding:11px 14px}' +
    '.kqtr-cf{position:fixed;top:-20px;width:10px;height:14px;border-radius:3px;z-index:2147483647;animation:kqtrF 2.6s linear forwards;pointer-events:none}@keyframes kqtrF{to{transform:translateY(110vh) rotate(720deg)}}';

  var open = false;
  function visible(el) { if (!el) return null; var r = el.getBoundingClientRect(); return r.width > 20 && r.height > 14 ? el : null; }
  function say(t) {
    if (muted()) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/[🦉’]/g, function (c) { return c === '’' ? "'" : ''; })); u.rate = 0.95; u.pitch = 1.25; u.lang = 'en-IN'; speechSynthesis.speak(u); } catch (e) {}
  }
  function confetti() {
    var cols = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    for (var i = 0; i < 50; i++) { var d = document.createElement('i'); d.className = 'kqtr-cf'; d.style.left = Math.random() * 100 + 'vw'; d.style.background = cols[i % cols.length]; d.style.animationDelay = Math.random() * 0.8 + 's'; document.body.appendChild(d); setTimeout(function (x) { return function () { x.remove(); }; }(d), 3600); }
  }
  function reward() {
    if (ls('kq_tour_reward')) return false;
    set('kq_tour_reward', '1');
    try { var x = JSON.parse(ls('kq_explore') || '{}'); if (!x.tour) { x.tour = Date.now(); set('kq_explore', JSON.stringify(x)); } } catch (e) {}
    try { if (window.KQCoins && KQCoins.enabled() && KQCoins.tx) { KQCoins.tx(REWARD, 'Tour guide'); return true; } } catch (e) {}
    return false;
  }

  function show(done) {
    if (open) return; open = true;
    if (!document.getElementById('kqtrCss')) { var st = document.createElement('style'); st.id = 'kqtrCss'; st.textContent = CSS; document.head.appendChild(st); }
    var w = document.createElement('div'); w.className = 'kqtr';
    w.innerHTML = '<div class="kqtr-dim"></div><div class="kqtr-hole" style="display:none"></div><div class="kqtr-c" role="dialog" aria-live="polite"></div>';
    document.body.appendChild(w);
    var dim = w.querySelector('.kqtr-dim'), hole = w.querySelector('.kqtr-hole'), card = w.querySelector('.kqtr-c');
    var steps = STEPS.filter(function (s) { return !s.sel || s.sel.split(',').some(function (q) { return visible(document.querySelector(q)); }); });
    var i = 0;
    function target(s) { if (!s.sel) return null; var qs = s.sel.split(','); for (var k = 0; k < qs.length; k++) { var e = visible(document.querySelector(qs[k])); if (e) return e; } return null; }
    function finish() {
      set(KEY, '1'); open = false; try { speechSynthesis.cancel(); } catch (e) {} w.remove();
      try { if (window.KQEvents) KQEvents.log('app_tour_' + (i >= steps.length - 1 ? 'done' : 'skipped')); } catch (e) {}
      try { if (window.KQExplore) KQExplore.mountCard(document.getElementById('hmExplore')); } catch (e) {}
      if (done) done();
    }
    function place() {
      var el = target(steps[i]);
      if (!el) { hole.style.display = 'none'; dim.style.display = ''; card.style.top = '50%'; card.style.bottom = ''; card.style.transform = 'translate(-50%,-50%)'; return; }
      var r = el.getBoundingClientRect(), pad = 8;
      dim.style.display = 'none'; hole.style.display = '';
      hole.style.left = (r.left - pad) + 'px'; hole.style.top = (r.top - pad) + 'px'; hole.style.width = (r.width + pad * 2) + 'px'; hole.style.height = Math.min(r.height + pad * 2, innerHeight * 0.5) + 'px';
      card.style.transform = 'translateX(-50%)';
      if (r.top + Math.min(r.height, innerHeight * 0.5) / 2 < innerHeight / 2) { card.style.top = Math.min(innerHeight - 270, Math.min(r.bottom, r.top + innerHeight * 0.5) + pad + 14) + 'px'; card.style.bottom = ''; }
      else { card.style.top = ''; card.style.bottom = Math.min(innerHeight - 270, innerHeight - r.top + pad + 14) + 'px'; }
    }
    function render() {
      var s = steps[i], t = s.t.replace('{name}', name());
      var paid = s.last ? reward() : false;
      var line = s.s + (s.last && paid ? ' Here are ' + REWARD + ' coins!' : '');
      card.innerHTML = '<div class="kqtr-top"><img class="kqtr-owl ' + (s.mood || '') + '" src="' + BASE + 'images/emoji/1f989.svg" alt="Ollie">' +
        '<div class="kqtr-b">' + (s.grown ? '<span class="gw">For grown-ups</span>' : '') + '<h3><img src="' + BASE + 'images/emoji/' + s.ic + '.svg" alt="">' + t + '</h3><p>' + line + '</p></div></div>' +
        '<div class="kqtr-pb"><i style="width:' + Math.round((i + 1) / steps.length * 100) + '%"></i></div>' +
        '<div class="kqtr-n">' + (i ? '<button type="button" data-x="back">‹ Back</button>' : '<span></span>') + '<span>' + (i + 1) + ' of ' + steps.length + '</span>' +
        '<button type="button" data-x="voice">' + (muted() ? '' : '🔊 Again') + '</button></div>' +
        '<div class="kqtr-r">' + (s.last ? '' : '<button type="button" class="k" data-x="skip">Skip</button>') + '<button type="button" class="n" data-x="next">' + (s.last ? 'Let’s play! 🎉' : i ? 'Next ›' : 'Show me ›') + '</button></div>';
      card.querySelector('[data-x=next]').onclick = function () { if (i >= steps.length - 1) finish(); else { i++; go(); } };
      var sk = card.querySelector('[data-x=skip]'); if (sk) sk.onclick = finish;
      var bk = card.querySelector('[data-x=back]'); if (bk) bk.onclick = function () { i--; go(); };
      card.querySelector('[data-x=voice]').onclick = function () { say(t + '. ' + line); };
      place();
      if (s.last) confetti();
      say(t + '. ' + line);
    }
    function go() {
      var el = target(steps[i]);
      if (el) { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} setTimeout(render, 420); } else render();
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
  // quiz-home.html#tour (from the passport): take the tour again
  if (/^#tour$/.test(location.hash)) setTimeout(function () { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} show(); }, 1500);
})();

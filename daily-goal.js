/* ============================================================
   HOME: 📣 promo banner · 🔟 Daily 10 · ⚔️ / 🤝 friends row  (quiz-home.html)

   Daily 10 — finish 10 things today: any quiz, game, story, Olympiad paper or activity
   (KQ.todayDone(), counted in kq-leaderboard.js countFinish), and play 10 minutes
   (KQ.todaySeconds()). Coins (only when the admin has coins on) are for PLAYING:
   +20 for 10 things and +10 for 10 minutes, once a day each (w.d10 / w.d10m in the
   wallet, so a second phone does not pay again). Never for sharing, inviting or rating.

   Friends row — "Challenge a friend" explains the challenge link (it is sent from a
   score screen, behind the grown-up question in kq-share.js), "Play with a friend"
   opens multiplayer/index.html.

   Promo banner — admin App settings -> Promo banner (config/app/promo): off unless
   enabled, with emoji, title, text, an optional link (a page of this app, or an https
   page that opens only after the grown-up question) and an optional last day.
   The child can close it; it comes back only when the admin saves a new one.

   📺 TV card — in the same place when the admin has no promo running: tells phone families that
   the app is on Android TV too, with 3 steps on a sheet (no link out). Not on a TV, not for
   teachers, not on a family's first day; ✕ or reading the steps removes it for good.

     KQDaily.mount(promoEl, dailyEl)   draw both (again) — home calls it on load and on pageshow
   ============================================================ */
(function () {
  'use strict';
  if (window.KQDaily) return;
  var GOAL = 10, MINS = 10, R_DONE = 20, R_MIN = 10;
  var BASE = (function () { try { return document.currentScript.src.replace(/daily-goal\.js[^/]*$/, ''); } catch (e) { return ''; } })();
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { try { return (window.KQI18n && KQI18n.t && KQI18n.t(s)) || s; } catch (e) { return s; } }
  function emo(e, size) {
    var cp = Array.from(String(e)).map(function (c) { return c.codePointAt(0); }).filter(function (c) { return c !== 0xfe0f; }).map(function (c) { return c.toString(16); }).join('-');
    return '<img src="' + BASE + 'images/emoji/' + cp + '.svg" alt="' + esc(e) + '" width="' + size + '" height="' + size + '" style="width:' + size + 'px;height:' + size + 'px;flex:0 0 auto" onerror="this.replaceWith(document.createTextNode(this.alt))">';
  }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function done() { try { return window.KQ && KQ.todayDone ? KQ.todayDone() : 0; } catch (e) { return 0; } }
  function mins() { try { return window.KQ && KQ.todaySeconds ? Math.floor(KQ.todaySeconds() / 60) : 0; } catch (e) { return 0; } }
  function teacher() { return ls('kq_role') === 'teacher'; }

  function css() {
    if (document.getElementById('kqd-css')) return;
    var st = document.createElement('style'); st.id = 'kqd-css';
    st.textContent =
      '.kqd{background:#fff;border-radius:24px;padding:12px 14px;margin:12px 0 0;box-shadow:0 6px 0 #ede9fe,0 8px 18px rgba(30,27,75,.08);color:#1e1b4b;font-family:inherit}' +
      '.kqd-h{display:flex;align-items:center;gap:10px}.kqd-h b{font-size:19px;line-height:1.15;display:block}.kqd-h small{display:block;color:#6b7280;font-weight:700;font-size:13px;line-height:1.25}' +
      '.kqd-dots{display:flex;gap:5px;margin:10px 0 6px}.kqd-dots i{flex:1;height:12px;border-radius:6px;background:#ede9fe}.kqd-dots i.on{background:linear-gradient(90deg,#22c55e,#16a34a)}' +
      '.kqd-row{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:14px;color:#4c1d95;gap:8px;flex-wrap:wrap}' +
      '.kqd-min{display:flex;align-items:center;gap:6px}.kqd-mb{width:70px;height:8px;border-radius:5px;background:#ede9fe;overflow:hidden}.kqd-mb i{display:block;height:100%;background:#0ea5e9}' +
      '.kqd-win{background:#dcfce7;color:#166534;border-radius:14px;padding:4px 10px}' +
      '.kqd-fr{display:flex;gap:8px;margin-top:10px}.kqd-fr button{flex:1;min-width:0;border:none;border-radius:18px;padding:9px 8px;display:flex;align-items:center;gap:8px;font:800 15px "Baloo 2",system-ui,sans-serif;line-height:1.1;text-align:left;cursor:pointer;color:#fff}' +
      '.kqd-fr .ch{background:linear-gradient(135deg,#f97316,#ef4444);box-shadow:0 4px 0 #b91c1c}.kqd-fr .pl{background:linear-gradient(135deg,#8b5cf6,#6366f1);box-shadow:0 4px 0 #4338ca}' +
      '.kqd-p{position:relative;display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;border:none;border-radius:22px;padding:12px 40px 12px 14px;margin:10px 0 0;color:#fff;text-align:left;font-family:inherit;cursor:pointer;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 6px 0 rgba(0,0,0,.12)}' +
      '.kqd-p b{display:block;font-size:18px;line-height:1.15}.kqd-p small{display:block;font-size:14px;font-weight:700;opacity:.95;line-height:1.3}' +
      '.kqd-px{position:absolute;top:6px;right:8px;border:none;background:rgba(255,255,255,.25);color:#fff;border-radius:50%;width:28px;height:28px;font:800 15px system-ui;cursor:pointer}' +
      '.kqd-ov{position:fixed;inset:0;z-index:2147483640;background:rgba(15,10,40,.6);display:flex;align-items:center;justify-content:center;padding:14px}' +
      '.kqd-sh{background:#fffdf7;color:#1e1b4b;border-radius:26px;width:100%;max-width:400px;padding:18px 16px 16px;font-family:"Baloo 2",system-ui,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.35)}' +
      '.kqd-sh h3{margin:0 0 8px;font-size:22px;display:flex;align-items:center;gap:8px}.kqd-sh ol{margin:0 0 12px;padding-left:22px;font-weight:700;font-size:16px;line-height:1.4;color:#374151}.kqd-sh ol li{margin:4px 0}' +
      '.kqd-sh .r{display:flex;gap:8px}.kqd-sh .r button{flex:1;border:none;border-radius:16px;padding:11px;font:800 17px "Baloo 2",system-ui,sans-serif;cursor:pointer;background:#7c3aed;color:#fff;box-shadow:0 3px 0 #5b21b6}.kqd-sh .r .k{background:#f3f4f6;color:#6b7280;box-shadow:none;flex:0 0 auto;padding:11px 14px}';
    document.head.appendChild(st);
  }

  /* ---- coins for playing (once a day each, kept in the wallet) ---- */
  function pay() {
    try {
      var C = window.KQCoins; if (!C || !C.enabled() || !C.tx || teacher()) return;
      var w = C.wallet ? C.wallet() : null; if (!w) return;
      var d = dayKey();
      if (done() >= GOAL && w.d10 !== d) { C.tx(R_DONE, 'Daily 10', function (x) { x.d10 = d; }); if (C.toast) C.toast('🔟 Daily 10 done! +' + R_DONE, true); }
      if (mins() >= MINS && w.d10m !== d) { C.tx(R_MIN, '10 minutes played', function (x) { x.d10m = d; }); }
    } catch (e) {}
  }
  function coinImg() { try { return KQCoins.coinImg ? KQCoins.coinImg(16) : emo('🪙', 16); } catch (e) { return ''; } }
  function coinsOn() { try { return !!(window.KQCoins && KQCoins.enabled()); } catch (e) { return false; } }

  function daily(el) {
    if (!el) return;
    if (teacher()) { el.innerHTML = ''; return; }
    var n = Math.min(GOAL, done()), m = mins(), dots = '';
    for (var i = 0; i < GOAL; i++) dots += '<i class="' + (i < n ? 'on' : '') + '"></i>';
    var full = n >= GOAL;
    el.innerHTML = '<div class="kqd" id="kqD10">' +
      '<div class="kqd-h">' + emo(full ? '🏆' : '🔟', 40) + '<span><b>' + t(full ? 'Daily 10 done!' : 'Daily 10') + '</b><small>' +
        t('Finish 10 things today: quizzes, games, stories or activities') + (coinsOn() ? ' · +' + R_DONE + ' ' + coinImg() : '') + '</small></span></div>' +
      '<div class="kqd-dots" aria-label="' + n + ' of ' + GOAL + '">' + dots + '</div>' +
      '<div class="kqd-row"><span class="' + (full ? 'kqd-win' : '') + '">' + n + ' / ' + GOAL + ' ' + t('done') + '</span>' +
        '<span class="kqd-min">' + emo('⏱️', 18) + Math.min(m, MINS) + ' / ' + MINS + ' ' + t('min') + '<span class="kqd-mb"><i style="width:' + Math.min(100, m * 10) + '%"></i></span></span></div>' +
      '<div class="kqd-fr"><button type="button" class="ch" id="kqdCh">' + emo('⚔️', 28) + '<span>' + t('Challenge a friend') + '</span></button>' +
        '<button type="button" class="pl" id="kqdPl">' + emo('🤝', 28) + '<span>' + t('Play with a friend') + '</span></button></div>' +
      '</div>';
    document.getElementById('kqdCh').onclick = howToChallenge;
    document.getElementById('kqdPl').onclick = function () { location.href = BASE + 'multiplayer/index.html'; };
    pay();
  }

  function howToChallenge() {
    var ov = document.createElement('div'); ov.className = 'kqd-ov';
    ov.innerHTML = '<div class="kqd-sh" role="dialog" aria-label="Challenge a friend"><h3>' + emo('⚔️', 30) + '<span>' + t('Challenge a friend') + '</span></h3><ol>' +
      '<li>' + t('Play any quiz or game.') + '</li>' +
      '<li>' + t('On your score screen, tap “Challenge a friend”.') + '</li>' +
      '<li>' + t('A grown-up sends the link. Your friend plays the same questions. Who wins?') + '</li></ol>' +
      '<div class="r"><button type="button" data-go="quiz">' + t('Quiz') + '</button><button type="button" data-go="games">' + t('Games') + '</button><button type="button" class="k" data-go="x">✕</button></div></div>';
    ov.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-go]') : null;
      if (e.target === ov || (b && b.getAttribute('data-go') === 'x')) { ov.remove(); return; }
      if (!b) return; ov.remove();
      try { if (window.KQEvents) KQEvents.log('challenge_howto', b.getAttribute('data-go')); } catch (x) {}
      if (b.getAttribute('data-go') === 'quiz') { if (typeof openQuizFlow === 'function') openQuizFlow(); else location.href = BASE + 'quiz/play.html'; }
      else { if (typeof skGames === 'function') skGames(); else location.href = BASE + 'games/index.html'; }
    };
    document.body.appendChild(ov);
  }

  /* ---- promo banner (config/app/promo) ---- */
  function cfg() { try { return (window.KQ && KQ.appConfig && KQ.appConfig()) || {}; } catch (e) { return {}; } }
  function safeLink(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
    if (/^[a-z0-9_\-][a-z0-9_\-\/.]*\.html([#?][a-z0-9_\-\/.#?=&%]*)?$/i.test(u) && u.indexOf('..') < 0) return u;   // a page of this app
    return '';
  }
  function promoId(p) { return String(p.id || p.updatedAt || p.title || ''); }
  /* ---- 📺 "Play on your TV too!" ---- */
  var tvClosed = false;   // a promo was just closed: don't put another card in its place at once
  function tvCard(el) {
    var first = +ls('kq_first_seen') || Date.now();
    if (tvClosed || ls('kq_tvtip_x') === '1' || teacher() || (window.KQTV && KQTV.on) || ls('kq_tv') === '1' || Date.now() - first < 864e5) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="kqd-p" id="kqTvCard" role="button" tabindex="0" style="--a:#7c3aed;--b:#0ea5e9">' + emo('📺', 44) +
      '<span><b>' + t('Play on your TV too!') + '</b><small>' + t('Big screen, same games. See how') + '</small></span>' +
      '<button type="button" class="kqd-px" aria-label="Close">✕</button></div>';
    var box = document.getElementById('kqTvCard');
    function log(k) { try { if (window.KQEvents) KQEvents.log('tv_tip', k); } catch (x) {} }
    function gone() { set('kq_tvtip_x', '1'); el.innerHTML = ''; }
    box.querySelector('.kqd-px').onclick = function (e) { e.stopPropagation(); log('close'); gone(); };
    box.onclick = function () { log('open'); gone(); tvSteps(); };
  }
  function tvSteps() {
    var ov = document.createElement('div'); ov.className = 'kqd-ov';
    ov.innerHTML = '<div class="kqd-sh" role="dialog" aria-label="Play on your TV"><h3>' + emo('📺', 30) + '<span>' + t('Play on your TV') + '</span></h3><ol>' +
      '<li>' + t('On your Android TV or Google TV, open the Play Store.') + '</li>' +
      '<li>' + t('Search for “Kids Game Quiz” and install it.') + '</li>' +
      '<li>' + t('Use the remote: arrows to move, OK to choose.') + '</li></ol>' +
      '<div class="r"><button type="button" data-x>OK</button></div></div>';
    ov.onclick = function (e) { if (e.target === ov || (e.target.closest && e.target.closest('[data-x]'))) ov.remove(); };
    document.body.appendChild(ov);
  }

  function promo(el) {
    if (!el) return;
    var p = cfg().promo || {};
    var ends = p.until ? new Date(p.until + 'T23:59:59').getTime() : 0;
    if (p.enabled !== true || !(p.title || p.text) || (ends && Date.now() > ends) || ls('kq_promo_x') === promoId(p) || teacher()) { tvCard(el); return; }
    var link = safeLink(p.link), a = /^#[0-9a-f]{6}$/i.test(p.c1 || '') ? p.c1 : '#f59e0b', b = /^#[0-9a-f]{6}$/i.test(p.c2 || '') ? p.c2 : '#ec4899';
    el.innerHTML = '<div class="kqd-p" id="kqPromo" role="' + (link ? 'button' : 'note') + '" tabindex="0" style="--a:' + a + ';--b:' + b + (link ? '' : ';cursor:default') + '">' +
      emo(p.emoji || '🎉', 44) + '<span>' + (p.title ? '<b>' + esc(p.title) + '</b>' : '') + (p.text ? '<small>' + esc(p.text) + '</small>' : '') + '</span>' +
      '<button type="button" class="kqd-px" aria-label="Close">✕</button></div>';
    var box = document.getElementById('kqPromo');
    box.querySelector('.kqd-px').onclick = function (e) { e.stopPropagation(); set('kq_promo_x', promoId(p)); el.innerHTML = ''; tvClosed = true; };
    if (link) box.onclick = function () {
      try { if (window.KQEvents) KQEvents.log('promo_tap', promoId(p).slice(0, 40)); } catch (x) {}
      if (!/^https:/i.test(link)) { location.href = BASE + link; return; }
      var go = function () {   // pages outside the app: only after the grown-up question (Google Play Families)
        try { if (typeof Android !== 'undefined' && Android && typeof Android.openUrl === 'function') { Android.openUrl(link); return; } } catch (x) {}
        var w = null; try { w = window.open(link, '_blank', 'noopener'); } catch (x) {}
        if (!w) location.href = link;
      };
      if (window.kqParentGate) window.kqParentGate(go);
      else { var s = document.createElement('script'); s.src = BASE + 'parent-gate.js'; s.onload = function () { if (window.kqParentGate) window.kqParentGate(go); }; document.head.appendChild(s); }
    };
  }

  var els = null;
  function mount(pEl, dEl) {
    css(); els = [pEl, dEl];
    promo(pEl); daily(dEl);
  }
  function redraw() { if (els) { promo(els[0]); daily(els[1]); } }
  var hooked = false, langed = false;
  function hook() {
    // the language file loads after the first drawing: draw again in that language
    try { if (!langed && window.KQI18n && KQI18n.ready) { langed = true; if (KQI18n.lang !== 'en') KQI18n.ready(redraw); } } catch (e) {}
    try { if (!hooked && window.KQ && KQ.onConfig) { hooked = true; KQ.onConfig(function () { if (els) promo(els[0]); }); } } catch (e) {} }
  hook();
  // KQ / KQCoins load after this file: draw again when they are there
  var tries = 0, iv = setInterval(function () {
    tries++; hook();
    if ((window.KQCoins && KQCoins.wallet && KQCoins.wallet()) || tries > 20) { clearInterval(iv); redraw(); }
  }, 500);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) redraw(); });
  window.KQDaily = { mount: mount, redraw: redraw, done: done };
})();

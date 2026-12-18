/* ============================================================
   KQShare — one way to share, everywhere: ⚔️ Challenge a friend, 📤 share the app.
   Loaded by kq-leaderboard.js on every page (quiz/play.html loads it itself, earlier).

   The challenge link is  <site>/c/?q=<class>.<topic>.<paper>.<score>   (a quiz paper: the same
   questions for everyone) or  <site>/c/?g=<folder>/<game>&s=<score>    (a game). It opens
   c/index.html, which keeps the friend's score for this tab and starts the same quiz or game.
   There is no name, photo or player id in the link, the message or the picture, and nothing is
   saved in the database: only anonymous daily counts (challenge_sent / _open / _done / _app).

   Google Play Families: every share starts behind the grown-up question (parent-gate.js) and
   the phone's own share menu sends it. Sharing never gives coins.

     KQShare.quiz({ level, cat, paper, score, total, title, cls, stars })
     KQShare.game({ title, score, stars, rec, sub })      (path from the address)
     KQShare.app(where)                                    share the app itself
     KQShare.send(text, picture promise or null)           (already behind the gate)
     KQShare.friend(key)       the friend's score for this quiz/game in this tab, or null
     KQShare.versus(key, mine) HTML: you against your friend ('' when there is no challenge)
   ============================================================ */
(function () {
  'use strict';
  if (window.KQShare) return;
  var ROOT = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/games\/[^/]*$/, '') : ''; })();
  var SITE = 'https://mayankkhandelwal1991.github.io/kidsQuiz/';
  var KEY = 'kq_ch';
  function ev(n, f) { try { if (window.KQEvents) KQEvents.log(n, f); } catch (e) {} }
  function t(s) { try { return (window.KQI18n && KQI18n.t && KQI18n.t(s)) || s; } catch (e) { return s; } }
  function android(fn) { try { return typeof Android !== 'undefined' && Android && typeof Android[fn] === 'function'; } catch (e) { return false; } }
  function inApp() { try { return (typeof Android !== 'undefined' && !!Android) || /; wv\)/.test(navigator.userAgent || ''); } catch (e) { return false; } }
  function on() { try { var c = window.KQ && KQ.appConfig ? KQ.appConfig() : {}; return !(c.share && c.share.enabled === false); } catch (e) { return true; } }   // admin: App settings -> Share score
  // install links that show in Play Console where the family came from (app/index.html)
  function appLink(medium, code) { return SITE + 'app/?s=share&m=' + medium + '&p=' + code; }

  function gate(fn) {
    if (window.kqParentGate) { window.kqParentGate(fn); return; }
    var s = document.createElement('script'); s.src = ROOT + 'parent-gate.js?v=168e286d';
    s.onload = function () { if (window.kqParentGate) window.kqParentGate(fn); };
    document.head.appendChild(s);
  }

  /* ---- sending: the phone's share menu; WhatsApp in a browser without one ---- */
  function toast(m) {
    var d = document.createElement('div'); d.textContent = m;
    d.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147483646;background:#1e1b4b;color:#fff;border-radius:999px;padding:12px 18px;font:800 16px "Baloo 2",system-ui,sans-serif;text-align:center;max-width:90vw';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3200);
  }
  function sendText(text) {
    if (android('shareText')) { Android.shareText(text); return; }
    if (navigator.share) { navigator.share({ text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') whatsapp(text); }); return; }
    whatsapp(text);
  }
  function whatsapp(text) {
    var u = 'https://wa.me/?text=' + encodeURIComponent(text);
    if (android('openUrl')) { Android.openUrl(u); return; }
    var w = null; try { w = window.open(u, '_blank'); if (w) w.opener = null; } catch (e) {}
    if (w) return;
    try { navigator.clipboard.writeText(text).then(function () { toast('✅ Copied! Paste it in WhatsApp.'); }, function () {}); } catch (e) {}
  }
  function send(text, pic) {
    ev('share_tapped');
    if (!pic) { sendText(text); return; }
    var done = false, go = function (url) {
      if (done) return; done = true;
      if (!url) { sendText(text); return; }
      if (android('shareImage')) { Android.shareImage(url, text); return; }
      if (inApp()) { sendText(text); return; }
      try {
        var b = atob(url.split(',')[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
        var f = new File([a], 'kids-quiz.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: text }).catch(function (e) { if (!e || e.name !== 'AbortError') sendText(text); }); return; }
      } catch (e) {}
      sendText(text);
    };
    pic.then(go, function () { go(null); });
    setTimeout(function () { go(null); }, 2500);   // the picture is a nice extra: never wait long for it
  }

  /* ---- the score picture (no name on it) ---- */
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function card(o) {
    return new Promise(function (ok) {
      var S = 1080, cv = document.createElement('canvas'); cv.width = cv.height = S; var g = cv.getContext('2d');
      var logo = new Image(), drawn = false;
      var draw = function () {
        if (drawn) return; drawn = true;
        var bg = g.createLinearGradient(0, 0, S, S); bg.addColorStop(0, '#7c3aed'); bg.addColorStop(.55, '#ec4899'); bg.addColorStop(1, '#f59e0b');
        g.fillStyle = bg; g.fillRect(0, 0, S, S);
        g.fillStyle = 'rgba(255,255,255,.14)'; [[90, 130, 70], [990, 210, 110], [60, 900, 120], [1010, 930, 80]].forEach(function (c) { g.beginPath(); g.arc(c[0], c[1], c[2], 0, 7); g.fill(); });
        g.fillStyle = '#fff'; rr(g, 80, 170, S - 160, S - 340, 60); g.fill();
        var line = function (s, y, size, col, max) {
          g.textAlign = 'center'; g.fillStyle = col;
          do { g.font = '800 ' + size + 'px "Baloo 2","Fredoka",system-ui,sans-serif'; size -= 4; } while (g.measureText(s).width > (max || S - 230) && size > 24);
          g.fillText(s, S / 2, y);
        };
        if (logo.naturalWidth) { g.save(); rr(g, S / 2 - 90, 70, 180, 180, 42); g.clip(); g.drawImage(logo, S / 2 - 90, 70, 180, 180); g.restore(); }
        line(o.title, 340, 66, '#1e1b4b');
        if (o.sub) line(o.sub, 400, 42, '#6b7280');
        for (var i = 0; o.stars && i < 3; i++) {
          var cx = S / 2 - 150 + i * 150, cy = 490; g.beginPath();
          for (var k = 0; k < 10; k++) { var a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 28 : 62; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
          g.closePath(); g.fillStyle = i < (o.stars || 0) ? '#facc15' : '#e5e7eb'; g.fill();
        }
        line(String(o.big), 710, 190, '#7c3aed');
        rr(g, 150, 770, S - 300, 100, 50); g.fillStyle = '#f97316'; g.fill();
        line(t('Can you beat me?'), 838, 52, '#fff', S - 360);
        line('Kids Quiz · Google Play', S - 70, 44, '#fff');
        try { ok(cv.toDataURL('image/png')); } catch (e) { ok(null); }
      };
      logo.onload = logo.onerror = draw; logo.src = ROOT + 'images/app-logo.png'; setTimeout(draw, 1500);
    });
  }

  /* ---- challenge ---- */
  function quiz(o) {
    var what = o.title + (o.cls ? ' (' + o.cls + ')' : '');
    var link = SITE + 'c/?q=' + [o.level, encodeURIComponent(o.cat), o.paper, o.score].join('.');
    var text = '⚔️ ' + o.score + '/' + o.total + ' · ' + what + '\n' + t('Can you beat me?') + '\n' + t('Same questions, free, no sign-in') + ' 👇\n' + link;
    var pic = card({ title: o.title, sub: o.cls || '', stars: o.stars, big: o.score + '/' + o.total });
    gate(function () { ev('challenge_sent', 'challenge-quiz'); send(text, pic); });
  }
  function gamePath() { var m = /\/games\/([a-z0-9_]+\/[a-z0-9_]+)\.html$/i.exec(location.pathname || ''); return m ? m[1] : ''; }
  function game(o) {
    var p = gamePath(), sc = o.score == null ? null : Math.max(0, Math.round(o.score));
    var link = p ? SITE + 'c/?g=' + p + (sc == null ? '' : '&s=' + sc) : appLink('game', 'score');
    var text = '⚔️ ' + o.title + (sc == null ? (o.sub ? ' · ' + o.sub : '') : ': ' + sc) + '\n' + t('Can you beat me?') + '\n' + t('Play free, no sign-in') + ' 👇\n' + link;
    var pic = card({ title: o.title, sub: sc == null ? '' : o.sub || '', stars: o.stars, big: sc == null ? o.sub || '⭐' : sc });
    gate(function () { ev('challenge_sent', 'challenge-game'); send(text, pic); });
  }
  function app(where) {
    send('🎮 Kids Quiz: free quizzes, games, stories and rhymes for LKG to Class 10.\n\n' + appLink('app', where || 'home'), null);
  }

  /* ---- the friend's side ---- */
  function friend(k) { try { var c = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return c && c.k === k && typeof c.s === 'number' ? c.s : null; } catch (e) { return null; } }
  function playUrl(code) { return 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz&referrer=' + encodeURIComponent('utm_source=challenge&utm_medium=link&utm_campaign=' + code); }
  /* Coins for PLAYING a friend's challenge (never for sending one): once per challenge in this
     tab, at most 3 a day (w.chd in the wallet), and only when the admin has coins on. */
  var PLAY_COINS = 15;
  function playCoins() {
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY) || 'null'), C = window.KQCoins;
      if (!c || c.paid || !C || !C.enabled() || !C.tx || localStorage.getItem('kq_role') === 'teacher') return 0;
      var w = C.wallet ? C.wallet() : null, d = new Date().toDateString(), n = w && w.chd && w.chd.d === d ? +w.chd.n || 0 : 0;
      if (!w || n >= 3) return 0;
      c.paid = 1; sessionStorage.setItem(KEY, JSON.stringify(c));
      C.tx(PLAY_COINS, 'Played a friend’s challenge', function (x) { x.chd = { d: d, n: n + 1 }; });
      return PLAY_COINS;
    } catch (e) { return 0; }
  }
  function versus(k, mine) {
    var f = friend(k); if (f == null) return '';
    var win = mine > f, tie = mine === f;
    ev('challenge_done', win ? 'challenge-won' : tie ? 'challenge-tie' : 'challenge-lost');
    var paid = playCoins();
    var box = function (l, n, hot) { return '<span style="flex:1;border-radius:18px;padding:8px 6px;background:' + (hot ? '#dcfce7;color:#166534' : '#f1f0fb;color:#4b5563') + '"><small style="display:block;font-size:14px;font-weight:800">' + l + '</small><b style="font-size:34px;line-height:1.1">' + n + '</b></span>'; };
    return '<div class="kq-vs" style="background:#fff;color:#1e1b4b;border:3px solid #fbbf24;border-radius:24px;padding:12px;margin:10px 0;text-align:center;font-family:\'Baloo 2\',system-ui,sans-serif">' +
      '<div style="font-size:21px;font-weight:800;margin-bottom:8px"><span>' + (win ? '🏆 ' : tie ? '🤝 ' : '💪 ') + '</span><span>' + (win ? 'You beat your friend!' : tie ? 'It is a tie!' : 'So close! Try again!') + '</span></div>' +
      (paid ? '<div style="font-size:16px;font-weight:800;color:#92400e;margin:-2px 0 8px">🪙 +' + paid + ' <span>for playing your friend’s challenge</span></div>' : '') +
      '<div style="display:flex;gap:8px;align-items:center">' + box('<span>You</span>', mine, win || tie) + '<span style="font-size:24px">⚔️</span>' + box('<span>Your friend</span>', f, !win) + '</div>' +
      (inApp() ? '' : '<a href="' + playUrl('result') + '" target="_blank" rel="noopener" onclick="try{KQEvents.log(\'challenge_app\')}catch(e){}" style="display:block;margin-top:10px;background:#22c55e;color:#052e12;text-decoration:none;border-radius:18px;padding:12px;font-size:18px;font-weight:800"><span>📲 </span><span>Get the free app</span></a>') + '</div>';
  }
  window.KQShare = { on: on, gate: gate, quiz: quiz, game: game, app: app, send: send, card: card, friend: friend, versus: versus, gamePath: gamePath, playUrl: playUrl, appLink: appLink, inApp: inApp };
})();

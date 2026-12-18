/* 🏆 The two events on the Leaderboard page (leaderboard.html tabs "Daily Star" and "Weekly Cup").
   KQChampions.mount(element, 'day' | 'week') draws a podium, the child's place and progress, the prize,
   the next names and past winners. It lives in a shadow root, so its styles and the leaderboard's
   never touch each other.
   Points for every finished quiz / game / friends game / Olympiad paper (games/kq-play.js leagueAdd:
   quiz 10 · game 5 · friends 8 · Olympiad 20), read from Firebase each time it is shown:
     leagues/<week>/d<day>/<player>   Daily Star      leagues/<week>/all/<player>   Weekly Cup
   Before the contest began (14 Dec 2026) older lists come from the dated plays (KQ.fetchPlays).
   The No.1 of a finished event is paid by the server (admin/champ-prizes.php); kq-play.js champClaim shows it. */
(function () {
  'use strict';
  var CSS = `
.ch { position: relative; z-index: 1; max-width: 560px; margin: 0 auto; padding: 0 16px 40px; box-sizing: border-box; }
/* which day / week: ‹ Tue 15 Dec › */
.when { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; }
.when b { flex: 1; text-align: center; font-size: 19px; line-height: 1.15; } .when b small { display: block; font-size: 14px; font-weight: 600; opacity: .9; }
.when button { flex: none; width: 46px; height: 46px; border: 0; border-radius: 50%; background: rgba(255,255,255,.25); color: #fff; font: 700 26px/1 var(--stk-font); cursor: pointer; }
.when button:disabled { opacity: .25; }
/* past winners */
.past { margin-top: 14px; background: #fff; border-radius: 26px; padding: 14px 10px 10px; box-shadow: var(--stk-shadow-s); }
.past h2 { margin: 0 6px 6px; font-size: 20px; display: flex; align-items: center; gap: 8px; } .past h2 img { width: 26px; height: 26px; }
.past button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 52px; padding: 4px 10px; border: 0; border-radius: 18px; background: none; font: 600 17px var(--stk-font); color: inherit; text-align: left; cursor: pointer; }
.past button.on { background: #FFF4D1; } .past .d { width: 122px; white-space: nowrap; flex: none; font-size: 15px; color: #6b7699; } .past .w { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .past .w img { width: 20px; height: 20px; vertical-align: -4px; } .past .pt { color: #4F7BFF; font-weight: 700; }
/* the podium card */
.hero { position: relative; border-radius: 34px; padding: 18px 12px 0; overflow: hidden; color: #fff;
  background: radial-gradient(circle at 15% 15%, rgba(255,255,255,.35) 0 10px, transparent 11px), radial-gradient(circle at 85% 25%, rgba(255,255,255,.3) 0 6px, transparent 7px),
              linear-gradient(160deg, #8F6BFF, #4F7BFF); box-shadow: 0 8px 0 #3B55C9, 0 18px 30px -14px #3B55C9; }
.ends { display: table; margin: 0 auto 10px; padding: 5px 14px; border-radius: 999px; background: rgba(255,255,255,.22); font-size: 16px; font-weight: 600; }
.pod { display: grid; grid-template-columns: 1fr 1.2fr 1fr; align-items: end; gap: 6px; }
.pod > div { display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }
.av { width: 60px; height: 60px; border-radius: 50%; background: #fff; color: var(--c); display: grid; place-items: center; font: 700 28px var(--stk-font); box-shadow: 0 0 0 5px var(--c); }
.p1 .av { width: 76px; height: 76px; font-size: 36px; }
.crown { width: 44px; height: 44px; margin-bottom: -6px; animation: bob 1.6s ease-in-out infinite; }
@keyframes bob { 50% { transform: translateY(-6px) rotate(-8deg); } }
.pod b { font-size: 19px; margin-top: 8px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 2px 0 rgba(0,0,0,.15); }
.pod small { font-size: 15px; font-weight: 600; opacity: .9; }
.step { width: 100%; margin-top: 8px; border-radius: 18px 18px 0 0; background: var(--c); display: grid; place-items: start center; padding-top: 6px; font: 700 30px var(--stk-font); color: #fff; text-shadow: 0 2px 0 rgba(0,0,0,.18); }
.p1 .step { height: 84px; } .p2 .step { height: 60px; } .p3 .step { height: 44px; }
.empty .av { background: rgba(255,255,255,.25); color: #fff; box-shadow: none; }
.none { text-align: center; padding: 10px 8px 26px; font-size: 19px; font-weight: 600; }
#again { margin-top: 10px; border: 0; border-radius: 999px; padding: 10px 22px; background: #FFC21A; color: #23305C; font: 700 17px var(--stk-font); cursor: pointer; }
.none img { width: 64px; height: 64px; display: block; margin: 0 auto 6px; }
/* you */
.me { display: flex; align-items: center; gap: 12px; margin: 18px 0 0; padding: 12px 16px; border-radius: 26px; background: #fff; box-shadow: var(--stk-shadow-s); font-size: 18px; font-weight: 600; line-height: 1.25; }
.me .n { flex: none; min-width: 56px; height: 56px; padding: 0 6px; box-sizing: border-box; border-radius: 18px; display: grid; place-items: center; background: var(--stk-sky, #38B6FF); color: #fff; font-size: 24px; font-weight: 700; box-shadow: 0 4px 0 #1E8FD6; }
.me .n img { width: 34px; height: 34px; }
/* my progress: points against a goal, what I did, quick play buttons */
.mine { margin-top: 14px; padding: 14px 16px 16px; border-radius: 26px; background: #fff; box-shadow: var(--stk-shadow-s); }
.mine h2 { margin: 0 0 8px; font-size: 20px; display: flex; align-items: center; gap: 8px; }
.mine h2 img { width: 26px; height: 26px; }
.bar { height: 22px; border-radius: 999px; background: #EEF3FB; overflow: hidden; position: relative; }
.bar i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #3DD47C, #1CCFC0); transition: width .8s cubic-bezier(.2,1,.3,1); }
.bar span { position: absolute; inset: 0; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: #23305C; }
.did { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 12px; }
.did span { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: #F2ECFF; font-size: 15px; font-weight: 600; }
.did img { width: 20px; height: 20px; }
.goal { font-size: 16px; font-weight: 600; margin: 8px 0 0; color: #23305C; }
.plays { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.plays button { min-height: 58px; border: 0; border-radius: 20px; color: #fff; font: 700 17px var(--stk-font); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; text-shadow: 0 2px 0 rgba(0,0,0,.15); }
.plays button img { width: 28px; height: 28px; }
.plays .q { background: #38B6FF; box-shadow: 0 5px 0 #1E8FD6; } .plays .g { background: #FF5D73; box-shadow: 0 5px 0 #D63A52; }
.plays button:active { transform: translateY(3px); box-shadow: none; }
/* prize */
.prize { display: flex; align-items: center; gap: 12px; margin-top: 14px; padding: 12px 16px; border-radius: 26px; color: #fff; background: linear-gradient(135deg, #FFB020, #FF8A3D); box-shadow: 0 6px 0 #E07000; text-shadow: 0 2px 0 rgba(0,0,0,.15); }
.prize > img { width: 48px; height: 48px; flex: none; }
.prize b { display: block; font-size: 19px; }
.prize span { font-size: 16px; font-weight: 600; }
.prize span img { width: 20px; height: 20px; vertical-align: -4px; }
/* list */
.list { margin-top: 14px; background: #fff; border-radius: 26px; padding: 6px; box-shadow: var(--stk-shadow-s); }
.row { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 0 12px; border-radius: 20px; font-size: 18px; font-weight: 600; }
.row + .row { margin-top: 2px; }
.row .r { width: 30px; height: 30px; border-radius: 50%; background: #EEF3FB; display: grid; place-items: center; font-size: 15px; font-weight: 700; color: #6b7699; flex: none; }
.row .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row .pt { font-weight: 700; color: #4F7BFF; }
.row img { width: 22px; height: 22px; }
.row.you { background: #E6F5FF; }
.foot { margin: 16px 4px 0; text-align: center; font-size: 15px; color: #6b7699; line-height: 1.5; }
.foot a { color: #4F7BFF; font-weight: 700; text-decoration: none; }
`;
  var HTML = '<div class="ch"><div class="hero" id="hero"><div class="none">Loading…</div></div><div class="me" id="me" style="display:none"></div><div class="mine" id="mine" style="display:none"></div>' +
    '<div class="prize" id="prize"></div><div class="list" id="list" style="display:none"></div><div class="past" id="past" style="display:none"></div><p class="foot" id="foot"></p></div>';
  function mount(host, first) {
  host.setAttribute('data-i18n-shadow', '');
  var root = host.attachShadow({ mode: 'open' }); root.innerHTML = '<style>' + CSS + '</style>' + HTML;
  var kind = first === 'week' ? 'week' : 'day';
  var back = 0;   // 0 = the event running now, 1 = the one before, ...
  var COLORS = ['#FFC21A', '#38B6FF', '#FF6FB5'];
  var $ = function (id) { return root.getElementById(id); };
  var E = function (c) { return '<img src="images/emoji/' + c + '.svg" alt="">'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function P() { return window.KQPlay && KQPlay.champ; }
  function me() { try { return (window.KQ && KQ.user && KQ.user().key) || ''; } catch (e) { return ''; } }
  var NAME = { day: 'Daily Star', week: 'Weekly Cup' };
  var CONTEST = new Date(2026, 11, 14).getTime(), FIRST = new Date(2026, 10, 23).getTime();   // contest points from; first dated play
  // noon of the day / Monday, n events ago (noon: safe when clocks change)
  function at(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (kind === 'day' ? n : n * 7 + (d.getDay() + 6) % 7)); return d.getTime(); }
  function fmt(t, wd) { return new Date(t).toLocaleDateString([], { weekday: wd ? 'short' : undefined, day: 'numeric', month: 'short' }); }
  function dates(t) { return kind === 'day' ? fmt(t, 1) : fmt(t) + ' – ' + fmt(t + 6 * 86400000); }
  var plays = null;
  function rowsOf(k, t, n) {
    if (t >= CONTEST) return KQ.live(function () { return P().list(k, t, n); });
    if (!plays) plays = KQ.live(function () { return KQ.fetchPlays(); }).then(function (l) { if (!l.length) throw new Error('no data'); return l; });
    var a = new Date(t); a.setHours(0, 0, 0, 0); var b = new Date(a); b.setDate(b.getDate() + (k === 'day' ? 1 : 7));
    return plays.then(function (list) {
      var who = {};
      list.forEach(function (x) {
        var p = P().pts[x.cat]; if (!p || x.at < a || x.at >= b) return;
        var w = who[x.key] = who[x.key] || { k: x.key, n: '', p: 0, t: 0, cc: '' };
        w.p += p; if (x.at > w.t) { w.t = x.at; w.n = String(x.name).trim().split(/\s+/)[0] || 'Player'; w.cc = x.cc; }
      });
      return Object.keys(who).map(function (key) { return who[key]; }).sort(function (x, y) { return y.p - x.p || x.t - y.t; }).slice(0, n);
    });
  }
  function boardLink() {   // the same dates on the full leaderboard
    if (back < 2) return 'leaderboard.html?range=' + (kind === 'day' ? ['today', 'yesterday'] : ['week', 'lastweek'])[back];
    var iso = function (t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }, t = at(back);
    return 'leaderboard.html?range=custom&from=' + iso(t) + '&to=' + iso(kind === 'day' ? t : t + 6 * 86400000);
  }
  function go(n) { back = Math.max(0, n); if (window.Sticker) Sticker.sound('pop'); paint(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function head() {
    var t = at(back), older = at(back + 1) + (kind === 'week' ? 6 * 86400000 : 0) >= FIRST;
    return '<div class="when"><button type="button" id="older" aria-label="Older"' + (older ? '' : ' disabled') + '>‹</button><b>' + NAME[kind] + '<small>' + dates(t) + '</small></b>' +
      '<button type="button" id="newer" aria-label="Newer"' + (back ? '' : ' disabled') + '>›</button></div><div class="ends" id="ends"></div>';
  }
  function bindHead() { $('older').onclick = function () { go(back + 1); }; $('newer').onclick = function () { go(back - 1); }; ends(); }
  // the last 7 days / 4 weeks with their No.1; tap one to open it
  var pastFor = '';
  function paintPast() {
    var mark = function () { $('past').querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', +b.dataset.n === back); }); };
    if (pastFor === kind) return mark();
    var my = pastFor = kind, ns = (kind === 'day' ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4]).filter(function (n) { return at(n) + (my === 'week' ? 6 * 86400000 : 0) >= FIRST; });
    $('past').style.display = 'none';
    Promise.all(ns.map(function (n) { return rowsOf(my, at(n), 10); })).then(function (all) {
      if (my !== kind) return;
      $('past').innerHTML = '<h2>' + E('1f451') + ' Past winners</h2>' + ns.map(function (n, i) {
        var r = all[i][0];
        return '<button type="button" data-n="' + n + '"><span class="d">' + (n === 1 ? (my === 'day' ? 'Yesterday' : 'Last week') : my === 'day' ? dates(at(n)) : fmt(at(n)) + ' – ' + fmt(at(n) + 6 * 86400000)) + '</span><span class="w">' + (r ? P().flag(r.cc) + ' ' + esc(r.k === me() ? 'You!' : r.n) : 'Nobody played') + '</span><span class="pt">' + (r ? r.p : '') + '</span></button>';
      }).join('');
      $('past').style.display = '';
      $('past').querySelectorAll('button').forEach(function (b) { b.onclick = function () { go(+b.dataset.n); }; });
      mark();
    }).catch(function () { if (pastFor === my) pastFor = ''; });
  }
  function left() {
    if (back) return 'Finished';
    var now = new Date();
    if (kind === 'day') { var end = new Date(now); end.setHours(24, 0, 0, 0); var m = Math.max(0, Math.round((end - now) / 60000)); return 'Ends in ' + (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60) + ' min'; }
    var d = Math.ceil((P().nextMonday() - now) / 86400000); return d <= 1 ? 'Last day!' : 'Ends in ' + d + ' days';
  }
  var SMALL = 'alt="" style="width:18px;height:18px;vertical-align:-3px"';
  function ends() { if ($('ends')) $('ends').innerHTML = E('23f0').replace('alt=""', SMALL) + ' ' + left(); }
  function podium(rows) {
    var spot = function (r, i) {
      var cls = 'p' + (i + 1), c = COLORS[i];
      if (!r) return '<div class="' + cls + ' empty" style="--c:' + c + '"><div class="av">?</div><b>' + (back ? '&nbsp;' : 'You?') + '</b><small>&nbsp;</small><div class="step">' + (i + 1) + '</div></div>';
      return '<div class="' + cls + '" style="--c:' + c + '">' + (i === 0 ? '<img class="crown" src="images/emoji/1f451.svg" alt="">' : '') +
        '<div class="av">' + esc(r.n.charAt(0).toUpperCase()) + '</div><b>' + esc(r.k === me() ? 'You!' : r.n) + '</b><small>' + r.p + ' points</small><div class="step">' + (i + 1) + '</div></div>';
    };
    return '<div class="pod">' + spot(rows[1], 1) + spot(rows[0], 0) + spot(rows[2], 2) + '</div>';
  }
  function paintPrize() {
    if (!P()) return;
    var pr = P().prizes[kind], coinsOn = window.KQCoins && KQCoins.enabled && KQCoins.enabled();
    $('prize').innerHTML = E('1f381') + '<div><b>No.1 wins!</b><span>' + (coinsOn ? E('1fa99') + ' ' + pr.coins + ' coins + ' : '') + E('1f451') + ' ' + pr.gold + ' golden sticker pack' + (pr.gold > 1 ? 's' : '') + '</span></div>';
  }
  /* 📈 what I already did today / this week, a goal to finish, and two quick ways to earn points */
  var GOAL = { day: 50, week: 300 };
  function paintMine() {
    if (!P() || back) return;
    var day = kind === 'day', my = kind, w = (window.KQCoins && KQCoins.wallet && KQCoins.wallet()) || {};
    var wk = w.wk && w.wk.id === P().weekKey(Date.now()) ? w.wk : null, wd = (new Date().getDay() + 6) % 7;
    var done = day ? (wk && wk.d ? +wk.d[wd] || 0 : 0) : (wk ? +wk.total || 0 : 0);
    P().mine(kind).then(function (row) {
      if (my !== kind || back) return;
      var pts = row ? +row.p || 0 : 0, goal = GOAL[kind], left = Math.max(0, goal - pts), pc = Math.min(100, Math.round(pts / goal * 100));
      var chips = day ? (done ? '<span>' + E('2705') + ' ' + done + ' finished today</span>' : '')
        : (wk ? [['quiz', '1f3af', 'quiz'], ['single', '1f3ae', 'game'], ['multi', '1f465', 'with friends'], ['olympiad', '1f3c5', 'Olympiad']].filter(function (x) { return +wk[x[0]] > 0; })
            .map(function (x) { var n = +wk[x[0]]; return '<span>' + E(x[1]) + ' ' + n + ' ' + x[2] + (n > 1 && x[2] !== 'with friends' && x[2] !== 'Olympiad' ? (x[2] === 'quiz' ? 'zes' : 's') : '') + '</span>'; }).join('') : '');
      $('mine').innerHTML = '<h2>' + E(day ? '1f31f' : '1f4c5') + (day ? ' Your day so far' : ' Your week so far') + '</h2>' +
        '<div class="bar"><i style="width:0"></i><span>' + pts + ' / ' + goal + ' points</span></div>' +
        (chips ? '<div class="did">' + chips + '</div>' : '<div style="height:10px"></div>') +
        '<p class="goal" style="margin:0 0 12px">' + (left ? '<span>' + (pts ? 'Great start!' : 'Let’s go!') + '</span> <span>' + left + ' more points to reach your ' + (day ? 'daily' : 'weekly') + ' goal</span> <span>— that’s ' + Math.ceil(left / 10) + ' quiz' + (Math.ceil(left / 10) > 1 ? 'zes' : '') + '!</span>' : '🎉 Goal done! Every extra point helps you climb.') + '</p>' +
        '<div class="plays"><button type="button" class="q" data-go="quiz">' + E('1f3af') + ' Quiz +10</button><button type="button" class="g" data-go="games">' + E('1f3ae') + ' Game +5</button></div>';
      $('mine').style.display = '';
      setTimeout(function () { var i = $('mine').querySelector('.bar i'); if (i) i.style.width = Math.max(pc, pts ? 6 : 0) + '%'; }, 60);
      $('mine').querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { location.href = b.dataset.go === 'quiz' ? 'quiz-home.html#quiz' : 'games/index.html'; }; });
    }).catch(function () {});
  }
  function paint() {
    if (!P() || !window.KQ) return;
    var day = kind === 'day', my = kind;
    var n = back, same = function () { return my === kind && n === back; };
    paintPrize(); if (!back) paintMine(); paintPast();
    $('prize').style.display = back ? 'none' : ''; if (back) $('mine').style.display = 'none';
    $('hero').innerHTML = head() + '<div class="none">Loading…</div>'; bindHead();
    $('me').style.display = 'none'; $('list').style.display = 'none';
    rowsOf(kind, n ? at(n) : Date.now(), 10).then(function (rows) {
      if (!same()) return;
      var k = me(), i = rows.findIndex(function (r) { return r.k === k; });
      $('hero').innerHTML = head() + (rows.length ? podium(rows) : '<div class="none">' + E('1f331') + (n ? 'Nobody played.' : 'No one has played yet.<br>Be the first champion!') + '</div>'); bindHead();
      // where am I: one short line
      var txt;
      if (n) txt = i === 0 ? 'You won! Well done!' : 'You finished No.' + (i + 1) + '!';
      else if (i === 0) txt = 'You are No.1! Keep playing!';
      else if (i > 0) txt = (rows[i - 1].p - rows[i].p + 1) + ' more points to pass ' + esc(rows[i - 1].n) + '!';
      else txt = 'Finish a quiz or game to join!';
      $('me').innerHTML = '<span class="n">' + (i >= 0 ? 'No.' + (i + 1) : E('1f3c3')) + '</span><span>' + txt + '</span>';
      $('me').style.display = n && i < 0 ? 'none' : '';
      var rest = rows.slice(3);
      if (rest.length) {
        $('list').innerHTML = rest.map(function (r, j) {
          return '<div class="row' + (r.k === k ? ' you' : '') + '"><span class="r">' + (j + 4) + '</span>' + P().flag(r.cc) + '<span class="nm">' + esc(r.k === k ? 'You' : r.n) + '</span><span class="pt">' + r.p + '</span></div>';
        }).join('');
        $('list').style.display = '';
      }
      if (window.Sticker && rows.length) Sticker.stagger($('hero').querySelector('.pod'));
    }).catch(function (e) {
      if (!same()) return;
      $('hero').innerHTML = head() + '<div class="none">' + E('1f4f6') + (/permission/i.test((e && e.message) || '') ? 'Not switched on yet.' : 'Could not connect.<br><button type="button" id="again">Try again</button>') + '</div>'; bindHead();
      if ($("again")) $("again").onclick = function () { if (!window.firebase) return location.reload(); plays = null; pastFor = ''; paint(); };
    });
    $('foot').innerHTML = 'Quiz +10 · Game +5 · Friends +8 · Olympiad +20<br><a href="' + boardLink() + '">See the full leaderboard ›</a>';
  }
  if (window.KQ && KQ.onConfig) KQ.onConfig(paintPrize);
  setTimeout(paintPrize, 2500); setTimeout(paintPrize, 6000);
  try { localStorage.setItem('kq_champ_seen', '1'); } catch (e) {}
  (function w(n) { if (window.KQCoins && KQCoins.onChange) KQCoins.onChange(function () { clearTimeout(w.t); w.t = setTimeout(paintMine, 300); }); else if (n < 40) setTimeout(function () { w(n + 1); }, 250); })(0);   // the coins code can load after the settings
  (function wait(n) { if (P() && window.KQ) paint(); else if (n < 60) setTimeout(function () { wait(n + 1); }, 150); })(0);
  setInterval(function () { if (P()) ends(); }, 30000);
  return {
    // open an event again: always from today / this week, with fresh numbers
    show: function (k) { kind = k === 'week' ? 'week' : 'day'; back = 0; plays = null; pastFor = ''; paint(); }
  };
  }
  window.KQChampions = { mount: mount };
})();

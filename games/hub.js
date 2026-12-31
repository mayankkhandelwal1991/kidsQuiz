/* ============================================================
   GAME HUB — shared kid-friendly hub for Single-player
   (games/index.html) and Multiplayer (multiplayer/index.html).

   KQHub.render({
     mode: 'single' | 'multi',
     base: '../',                 // path to the app root (for images)
     title, subtitle,
     tabs: [{id, label, icon}],   // filter chips ('all' is added first)
     games: [{id, file, icon, title, how, tab, badge, players}],
     boardCat: 'single' | 'multi'
   })
   Needs: emoji-images.js (pictures), quiz/kids-sound.js (sounds),
          quiz-shared.js is optional (player name, mute).
   ============================================================ */
(function () {
  'use strict';
  const CSS = `
  :root { --ink:#2b1d4f; --muted:#6b6185; --sky1:#e0e7ff; --sky2:#fce7f3; --hill1:#c4b5fd; --hill2:#8b5cf6; }
  body.hub-multi { --sky1:#cffafe; --sky2:#e0f2fe; --hill1:#7dd3fc; --hill2:#0ea5e9; }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  html, body { margin:0; }
  body.hub { font-family:'Baloo 2','Nunito',system-ui,sans-serif; color:var(--ink); min-height:100dvh; overflow-x:hidden;
    background:linear-gradient(180deg,var(--sky1),var(--sky2) 70%); background-attachment:fixed; display:block !important; padding:0 !important; height:auto !important; animation:none !important; }
  body.hub button { font-family:inherit; cursor:pointer; }
  .hub img.emoji-img { pointer-events:none; user-select:none; -webkit-user-drag:none; vertical-align:middle; }
  .h-scene { position:fixed; inset:0; z-index:0; pointer-events:none; overflow:hidden; }
  .h-scene .hills { position:absolute; left:0; right:0; bottom:0; width:100%; height:24vh; min-height:130px; }
  .h-scene .sun { position:absolute; top:4vh; right:6vw; width:84px; height:84px; border-radius:50%; background:radial-gradient(circle,#fde047 55%,rgba(253,224,71,0) 72%); }
  .h-cloud { position:absolute; width:120px; height:40px; background:#fff; border-radius:40px; opacity:.85; animation:hdrift 45s linear infinite; }
  .h-cloud::before,.h-cloud::after { content:''; position:absolute; background:#fff; border-radius:50%; }
  .h-cloud::before { width:54px; height:54px; top:-26px; left:18px; } .h-cloud::after { width:40px; height:40px; top:-18px; left:58px; }
  .h-cloud.c1 { top:12vh; left:-140px; } .h-cloud.c2 { top:28vh; left:-140px; animation-duration:60s; animation-delay:-25s; transform:scale(.7); }
  @keyframes hdrift { to { left:110vw; } }
  .h-app { position:relative; z-index:1; max-width:1040px; margin:0 auto; padding:max(12px,env(safe-area-inset-top)) 14px 120px; }
  .h-bar { display:flex; align-items:center; gap:10px; }
  .h-btn { width:46px; height:46px; border-radius:16px; border:none; background:#fff; color:var(--ink); font-size:22px; font-weight:800; box-shadow:0 5px 0 rgba(0,0,0,.12); display:grid; place-items:center; flex:0 0 auto; }
  .h-btn:active { transform:translateY(3px); box-shadow:0 2px 0 rgba(0,0,0,.12); }
  .h-bar h1 { flex:1; min-width:0; margin:0; font-size:26px; line-height:1.1; }
  .h-hello { display:flex; align-items:center; gap:12px; margin:8px 0 12px; }
  .h-hello h2 { margin:0; font-size:24px; line-height:1.1; } .h-hello p { margin:2px 0 0; font-weight:700; color:var(--muted); }
  .h-owl { width:88px; height:88px; flex:0 0 auto; filter:drop-shadow(0 6px 6px rgba(0,0,0,.15)); animation:hbob 3s ease-in-out infinite; }
  @keyframes hbob { 50% { transform:translateY(-6px) rotate(-3deg); } }
  .h-chips { display:flex; gap:8px; overflow-x:auto; padding:4px 2px 10px; scrollbar-width:none; }
  .h-chips::-webkit-scrollbar { display:none; }
  .h-chip { flex:0 0 auto; border:3px solid #fff; background:rgba(255,255,255,.75); border-radius:999px; padding:6px 14px 6px 8px; font-size:14px; font-weight:800; color:var(--ink); display:flex; align-items:center; gap:6px; box-shadow:0 4px 0 rgba(0,0,0,.08); }
  .h-chip.on { background:var(--chip,#6366f1); color:#fff; box-shadow:0 4px 0 rgba(0,0,0,.18); }
  .h-sec { display:flex; align-items:center; gap:8px; margin:12px 2px 8px; font-size:18px; font-weight:800; }
  .h-row { display:flex; gap:12px; overflow-x:auto; padding:4px 2px 12px; scrollbar-width:none; }
  .h-row::-webkit-scrollbar { display:none; }
  .h-row .h-card { flex:0 0 132px; }
  .h-exp { background:linear-gradient(135deg,#9B6BFF,#38B6FF); color:#fff; border-radius:26px; padding:14px 16px; margin:4px 0 6px; box-shadow:0 7px 0 color-mix(in srgb,#9B6BFF 72%,#1a1446); display:flex; gap:12px; align-items:center; }
  .h-exp .lv { font-size:13px; font-weight:800; opacity:.9; } .h-exp h3 { margin:0; font-size:19px; line-height:1.15; }
  .h-exp .bar { height:12px; border-radius:99px; background:rgba(255,255,255,.3); margin:8px 0 2px; overflow:hidden; } .h-exp .bar i { display:block; height:100%; background:#FFC21A; border-radius:99px; transition:width .8s; }
  .h-exp .tx { flex:1; min-width:0; }
  .h-dice { flex:0 0 auto; border:none; border-radius:20px; background:#FFC21A; color:#23305C; font:800 14px 'Baloo 2',sans-serif; padding:8px 10px 6px; box-shadow:0 5px 0 #c98a00; display:grid; place-items:center; gap:0; min-width:84px; }
  .h-dice:active { transform:translateY(3px); box-shadow:0 2px 0 #c98a00; } .h-dice .d { font-size:30px; line-height:1; } .h-dice.spin .d { animation:hdice .5s linear infinite; }
  @keyframes hdice { to { transform:rotate(360deg); } }
  .h-sec .lb { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .h-sec .all { margin-left:auto; white-space:nowrap; flex:0 0 auto; border:none; background:#fff; color:#38B6FF; font:800 14px 'Baloo 2',sans-serif; border-radius:99px; padding:4px 12px; box-shadow:0 3px 0 rgba(0,0,0,.08); }
  .h-grid { display:grid; gap:14px; grid-template-columns:repeat(2,1fr); }
  .h-card { position:relative; border:none; padding:14px 8px 12px; border-radius:22px; background:linear-gradient(160deg,var(--c1),var(--c2)); box-shadow:0 6px 0 rgba(0,0,0,.22),0 10px 18px rgba(0,0,0,.1); overflow:hidden; text-align:center; color:#fff; display:flex; flex-direction:column; align-items:center; gap:3px; animation:hpop .4s cubic-bezier(.34,1.56,.64,1) both; font-family:inherit; }
  .h-card::after { content:''; position:absolute; width:110px; height:110px; right:-44px; top:-54px; border-radius:50%; background:rgba(255,255,255,.18); pointer-events:none; }
  .h-card:active { transform:translateY(4px); box-shadow:0 2px 0 rgba(0,0,0,.22); }
  @keyframes hpop { from { transform:scale(.7); opacity:0; } to { transform:none; opacity:1; } }
  .h-card .top { height:70px; display:grid; place-items:center; position:relative; margin-top:4px; }
  .h-card .pic { animation:hwig 3.2s ease-in-out infinite; position:relative; z-index:1; filter:drop-shadow(0 5px 3px rgba(0,0,0,.25)); }
  .h-card:nth-child(3n) .pic { animation-delay:.6s; } .h-card:nth-child(3n+1) .pic { animation-delay:1.2s; }
  @keyframes hwig { 0%,80%,100% { transform:rotate(0) scale(1); } 86% { transform:rotate(-10deg) scale(1.08); } 92% { transform:rotate(8deg) scale(1.08); } }
  .h-card .nm { display:block; font-size:16px; font-weight:800; line-height:1.12; text-shadow:0 2px 0 rgba(0,0,0,.15); }
  .h-card .hw { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; font-size:12px; font-weight:600; line-height:1.25; opacity:.92; }
  .h-row .h-card .hw { display:none; }
  .h-card .bdg { position:absolute; top:8px; left:8px; z-index:2; background:#FFD23F; color:#1e1b4b; font-size:11px; font-weight:900; border-radius:999px; padding:2px 8px; box-shadow:0 2px 0 rgba(0,0,0,.15); }
  .h-card .pl { position:absolute; top:8px; right:8px; z-index:2; background:rgba(0,0,0,.25); color:#fff; font-size:11px; font-weight:800; border-radius:999px; padding:2px 8px; }
  .h-card .ok { position:absolute; right:8px; top:8px; z-index:2; width:22px; height:22px; border-radius:50%; background:#fff; color:#16a34a; font-size:13px; font-weight:900; display:grid; place-items:center; box-shadow:0 2px 0 rgba(0,0,0,.15); }
  .h-card .pl ~ .ok { top:34px; }
  .h-card.pick::before { content:''; position:absolute; inset:5px; border:3px dashed rgba(255,255,255,.65); border-radius:18px; pointer-events:none; }
  .h-sheet-bg { position:fixed; inset:0; z-index:40; background:rgba(20,10,50,.5); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); opacity:0; pointer-events:none; transition:opacity .25s; }
  .h-sheet-bg.on { opacity:1; pointer-events:auto; }
  .h-sheet { position:fixed; left:50%; bottom:0; z-index:41; width:100%; max-width:520px; max-height:92dvh; overflow-y:auto; transform:translate(-50%,110%); transition:transform .4s cubic-bezier(.34,1.3,.64,1); background:#fff; border-radius:32px 32px 0 0; text-align:center; box-shadow:0 -10px 40px rgba(0,0,0,.3); scrollbar-width:none; }
  .h-sheet::-webkit-scrollbar { display:none; }
  .h-sheet.on { transform:translate(-50%,0); }
  .h-hero { position:relative; height:150px; border-radius:32px 32px 0 0; z-index:1; }
  .h-hero::before { content:''; position:absolute; inset:0; border-radius:inherit; background:radial-gradient(circle at 20% 20%,rgba(255,255,255,.35) 0 40px,transparent 41px),radial-gradient(circle at 88% 70%,rgba(255,255,255,.22) 0 60px,transparent 61px),radial-gradient(circle at 60% 110%,rgba(255,255,255,.18) 0 80px,transparent 81px); }
  .h-hero .grab { position:absolute; top:8px; left:50%; transform:translateX(-50%); width:48px; height:6px; border-radius:3px; background:rgba(255,255,255,.6); }
  .h-hero .spark { position:absolute; font-size:18px; animation:htwinkle 2.4s ease-in-out infinite; }
  @keyframes htwinkle { 0%,100% { transform:scale(.6) rotate(0); opacity:.5; } 50% { transform:scale(1.15) rotate(20deg); opacity:1; } }
  .h-hero .bub { position:absolute; left:50%; bottom:-34px; width:132px; height:132px; margin-left:-66px; border-radius:50%; background:#fff; display:grid; place-items:center; box-shadow:0 10px 0 rgba(0,0,0,.08),0 14px 30px rgba(0,0,0,.18); animation:hfloat 2.6s ease-in-out infinite; }
  @keyframes hfloat { 50% { transform:translateY(-8px) rotate(-4deg); } }
  .h-x { position:absolute; top:12px; right:12px; z-index:2; width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,.9); color:var(--ink); font-size:20px; font-weight:800; box-shadow:0 3px 0 rgba(0,0,0,.12); }
  .h-tagrow { position:absolute; top:14px; left:14px; z-index:2; display:flex; gap:6px; flex-wrap:wrap; max-width:70%; }
  .h-tag { background:rgba(255,255,255,.92); color:var(--ink); border-radius:999px; padding:3px 10px 3px 6px; font-size:12px; font-weight:800; display:flex; align-items:center; gap:4px; box-shadow:0 2px 0 rgba(0,0,0,.1); }
  .h-tag.hot { color:#e11d48; padding-left:10px; }
  .h-body { padding:44px 18px calc(18px + env(safe-area-inset-bottom)); }
  .h-body h2 { margin:4px 0 2px; font-size:30px; line-height:1.05; }
  .h-meta { display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:8px 0 12px; }
  .h-meta span { background:#f5f3ff; border-radius:999px; padding:4px 12px; font-size:13px; font-weight:800; color:#6d28d9; }
  .h-meta span.on { background:#ecfdf5; color:#047857; } .h-meta span.net { background:#e0f2fe; color:#0369a1; }
  .h-steps { margin:0 0 14px; padding:12px; background:#faf8ff; border:2px dashed #ddd6fe; border-radius:22px; text-align:left; }
  .h-steps h3 { margin:0 0 6px; font-size:15px; display:flex; align-items:center; gap:6px; }
  .h-steps li { display:flex; gap:10px; align-items:flex-start; padding:5px 0; font-weight:700; font-size:15px; line-height:1.35; color:#3f3a5a; }
  .h-steps li i { flex:0 0 26px; height:26px; border-radius:50%; display:grid; place-items:center; font-style:normal; font-weight:800; font-size:14px; color:#fff; box-shadow:0 2px 0 rgba(0,0,0,.15); }
  .h-play { width:100%; border:none; border-radius:24px; padding:15px; font-size:24px; font-weight:800; color:#fff; background:linear-gradient(135deg,#22c55e,#16a34a); box-shadow:0 7px 0 #15803d; animation:hpulse 1.6s ease-in-out infinite; display:flex; align-items:center; justify-content:center; gap:10px; }
  .h-play:active { transform:translateY(5px); box-shadow:0 2px 0 #15803d; animation:none; }
  @keyframes hpulse { 50% { transform:scale(1.03); } }
  .h-row2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:12px; }
  .h-alt { border:none; border-radius:18px; padding:11px; font-size:16px; font-weight:800; background:#f1f0fb; color:var(--ink); box-shadow:0 4px 0 #ddd6fe; display:flex; align-items:center; justify-content:center; gap:6px; }
  .h-alt:active { transform:translateY(3px); box-shadow:0 1px 0 #ddd6fe; }
  .h-like { margin-top:16px; text-align:left; }
  .h-like h3 { margin:0 0 8px; font-size:15px; display:flex; align-items:center; gap:6px; }
  .h-like .lr { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
  .h-mini { border:none; border-radius:18px; padding:8px 4px 6px; color:#fff; font-weight:800; font-size:12px; line-height:1.1; display:flex; flex-direction:column; align-items:center; gap:4px; box-shadow:0 4px 0 rgba(0,0,0,.12); }
  .h-mini:active { transform:translateY(3px); box-shadow:0 1px 0 rgba(0,0,0,.12); }
  @media (min-width:700px) {
    .h-sheet { top:50%; bottom:auto; border-radius:32px; transform:translate(-50%,-40%) scale(.85); opacity:0; pointer-events:none; transition:transform .35s cubic-bezier(.34,1.4,.64,1),opacity .2s; }
    .h-sheet.on { transform:translate(-50%,-50%) scale(1); opacity:1; pointer-events:auto; }
    .h-hero .grab { display:none; }
  }
  .h-empty { text-align:center; color:var(--muted); font-weight:800; padding:30px; }
  @media (max-width:420px) { .h-bar { gap:6px !important; } .h-bar .h-btn { width:40px; height:40px; font-size:19px; border-radius:14px; } .h-bar h1 { font-size:21px !important; min-width:0; } }
  @media (min-width:640px) { .h-grid { grid-template-columns:repeat(3,1fr); } }
  @media (min-width:900px) { .h-grid { grid-template-columns:repeat(5,1fr); } .h-card .top { height:84px; } .h-owl { width:110px; height:110px; } .h-bar h1 { font-size:32px; } }
  @media (prefers-reduced-motion: reduce) { .hub *, .hub *::before, .hub *::after { animation:none !important; transition:none !important; } }
  `;
  // Sticker look: flat bright colours (sticker.css)
  const COLORS = [['#FF5D73', '#FF5D73'], ['#9B6BFF', '#9B6BFF'], ['#3DD47C', '#3DD47C'], ['#38B6FF', '#38B6FF'], ['#FFB020', '#FFB020'], ['#FF6FB5', '#FF6FB5']];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function owl() {
    return '<svg class="h-owl" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 30 L40 12 L50 30Z" fill="#7c3aed"/><path d="M70 30 L80 12 L90 30Z" fill="#7c3aed"/><ellipse cx="60" cy="70" rx="42" ry="44" fill="#8b5cf6"/><ellipse cx="60" cy="82" rx="26" ry="28" fill="#ede9fe"/><path d="M18 66 Q8 86 26 100 Q30 82 24 66Z" fill="#7c3aed"/><path d="M102 66 Q112 86 94 100 Q90 82 96 66Z" fill="#7c3aed"/><circle cx="44" cy="50" r="17" fill="#fff"/><circle cx="76" cy="50" r="17" fill="#fff"/><circle cx="46" cy="51" r="8" fill="#1e1b4b"/><circle cx="74" cy="51" r="8" fill="#1e1b4b"/><circle cx="49" cy="48" r="3" fill="#fff"/><circle cx="77" cy="48" r="3" fill="#fff"/><path d="M54 62 L66 62 L60 72Z" fill="#f59e0b"/><ellipse cx="46" cy="114" rx="8" ry="4" fill="#f59e0b"/><ellipse cx="74" cy="114" rx="8" ry="4" fill="#f59e0b"/><rect x="34" y="88" width="52" height="16" rx="8" fill="#1e1b4b"/><circle cx="44" cy="96" r="3" fill="#f43f5e"/><circle cx="76" cy="96" r="3" fill="#22c55e"/></svg>';
  }

  function render(cfg) {
    const base = cfg.base || '../';
    const img = (t, px) => (typeof emojiImgHtml === 'function' ? emojiImgHtml(t, px, base) : esc(t));
    const snd = window.KidSound || { tap() {}, correct() {}, setTheme() {}, unlock() {} };
    snd.setTheme && snd.setTheme(cfg.mode === 'multi' ? 'jungle' : 'arcade');
    const muted = () => { try { return localStorage.getItem('kq_muted') === '1'; } catch (e) { return false; } };
    const RECENT_KEY = 'kq_recent_games_' + cfg.mode;
    const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; } };
    const name = (() => { try { const a = JSON.parse(localStorage.getItem('kq_cached_auth') || 'null'); return (a && a.name) || localStorage.getItem('kq_nick') || 'Champ'; } catch (e) { return 'Champ'; } })();

    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    document.body.className = 'hub' + (cfg.mode === 'multi' ? ' hub-multi' : '');
    document.body.innerHTML =
      '<div class="h-scene" aria-hidden="true"><div class="sun"></div><div class="h-cloud c1"></div><div class="h-cloud c2"></div>' +
      '<svg class="hills" viewBox="0 0 1200 260" preserveAspectRatio="none"><path d="M0 140 Q 200 40 420 130 T 860 110 T 1200 120 V260 H0Z" fill="var(--hill1)"/><path d="M0 190 Q 260 110 520 185 T 1000 170 T 1200 175 V260 H0Z" fill="var(--hill2)"/></svg></div>' +
      '<div class="h-app" id="hApp"></div><div class="h-sheet-bg" id="hBg"></div><div class="h-sheet" id="hSheet" role="dialog" aria-modal="true"></div>';
    const $app = document.getElementById('hApp');
    // a link can open one section: games/index.html#tab=maths
    let tab = (/[#&]tab=([^&]+)/.exec(location.hash || '') || [])[1] || 'all';
    if (tab !== 'all' && !(cfg.tabs || []).some((t) => t.id === tab)) tab = 'all';
    const tabColor = {}; (cfg.tabs || []).forEach((t, i) => { tabColor[t.id] = (t.color && t.color[0]) ? [t.color[0], t.color[1] || t.color[0]] : COLORS[i % COLORS.length]; });   // one flat sticker colour per kind
    // every card its own bright colour (mixed, like the website), fixed per game so it does not change between visits
    const MIX = [['#7C5CFC', '#5A3FD1'], ['#FF6B57', '#D6432F'], ['#22C55E', '#158A3E'], ['#3B82F6', '#1D4ED8'], ['#FF4FA3', '#D6337F'], ['#F97316', '#C2410C'], ['#16C2C2', '#0E8F8F'], ['#A855F7', '#7E22CE'], ['#EF4444', '#B91C1C'], ['#EAB308', '#B45309']];
    const colorOf = (g) => MIX[(cfg.games.indexOf(g) * 7 + 3) % MIX.length];

    // 🧭 explorer: which games this child already tried (same keys the play button writes)
    const triedMap = () => { try { return Object.assign({}, JSON.parse(localStorage.getItem('kq_plays_' + cfg.mode) || '{}'), Object.fromEntries(recent().map((x) => [x, 1]))); } catch (e) { return {}; } };
    let TM = triedMap();
    const tried = (id) => !!TM[id];
    const LEVELS = [[0, '🐣 Rookie'], [5, '🧭 Explorer'], [15, '🚀 Adventurer'], [30, '🦁 Ranger'], [60, '👑 Game Legend']];
    const daySeed = (() => { const d = new Date(); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); })();
    function todayPicks() {   // 3 games not tried yet, from different sections, same all day
      const fresh = cfg.games.filter((g) => !tried(g.id)), pool = fresh.length >= 3 ? fresh : cfg.games.slice();
      const out = [], seen = {}; let k = daySeed;
      for (let n = 0; n < pool.length * 2 && out.length < 3; n++) { k = (k * 9301 + 49297) % 233280; const g = pool[k % pool.length]; if (out.indexOf(g) < 0 && (!seen[g.tab] || n > pool.length)) { out.push(g); seen[g.tab] = 1; } }
      return out;
    }
    function surprise(btn) {
      const fresh = cfg.games.filter((g) => !tried(g.id)), pool = fresh.length ? fresh : cfg.games;
      const g = pool[Math.floor(Math.random() * pool.length)], d = btn.querySelector('.d');
      btn.classList.add('spin'); let n = 0;
      const t = setInterval(() => { snd.tap(); if (d) d.innerHTML = img(cfg.games[Math.floor(Math.random() * cfg.games.length)].icon, 30); if (++n > 7) { clearInterval(t); btn.classList.remove('spin'); snd.correct(); open(g.id); setTimeout(() => { if (d) d.textContent = '🎲'; }, 400); } }, 110);
    }
    function hint(t) { t = (String(t).match(/^[^.!?]*[.!?]?/) || [''])[0]; return t.length > 60 ? t.slice(0, 58).replace(/\s\S*$/, '') + '…' : t; }
    function card(g, i) {
      const c = colorOf(g, i);
      return '<button class="h-card" data-id="' + esc(g.id) + '" data-kq-cost="' + (cfg.mode === 'multi' ? 'multi' : 'single') + '/' + esc(g.id) + '" style="--c1:' + c[0] + ';--c2:' + c[1] + ';animation-delay:' + Math.min(i, 20) * 30 + 'ms">' +
        (g.badge ? '<span class="bdg">' + esc(g.badge) + '</span>' : '') + (g.players ? '<span class="pl">👥 ' + esc(g.players) + '</span>' : '') + (tried(g.id) ? '<span class="ok" title="Played">✓</span>' : '') +
        '<span class="top"><span class="pic">' + img(g.icon, 58) + '</span></span>' +
        '<span class="nm">' + esc(g.title) + '</span>' + (g.how ? '<span class="hw">' + esc(hint(g.how)) + '</span>' : '') + '</button>';
    }
    function draw() {
      const list = cfg.games.filter((g) => tab === 'all' || g.tab === tab);
      const rec = recent().map((id) => cfg.games.find((g) => g.id === id)).filter(Boolean).slice(0, 8);
      let h = '<div class="h-bar"><button class="h-btn" id="hHome" aria-label="Home">🏠</button><h1>' + esc(cfg.title) + '</h1>' +
        '<button class="h-btn" id="hFind" aria-label="Search">🔍</button><button class="h-btn" id="hBoard" aria-label="Leaderboard">🏆</button><button class="h-btn" id="hMute" aria-label="Sound">' + (muted() ? '🔇' : '🔊') + '</button></div>' +
        '<div class="h-hello">' + owl() + '<div><h2>Let’s play, ' + esc(name) + '!</h2><p>' + esc(cfg.subtitle) + '</p></div></div>';
      if (cfg.tabs && cfg.tabs.length) {
        h += '<div class="h-chips"><button class="h-chip' + (tab === 'all' ? ' on' : '') + '" data-tab="all" style="--chip:#FFB020">' + img('🕹️', 26) + 'All</button>' +
          cfg.tabs.map((t) => '<button class="h-chip' + (tab === t.id ? ' on' : '') + '" data-tab="' + esc(t.id) + '" style="--chip:' + tabColor[t.id][1] + '">' + img(t.icon, 26) + esc(t.label) + '</button>').join('') + '</div>';
      }
      // (no 'New & popular' row: fewer things on the screen; the new games carry their badge in the list)
      TM = triedMap();
      if (tab === 'all' && cfg.games.length > 12 && cfg.tabs && cfg.tabs.length) {
        // a tour instead of one long list: explorer card, today's picks, one shelf per section
        const all = cfg.games.length, done = cfg.games.filter((g) => tried(g.id)).length, lv = LEVELS.filter((l) => done >= l[0]).pop(), nx = LEVELS.find((l) => done < l[0]);
        h += '<div class="h-exp"><div class="tx"><div class="lv">' + esc(lv[1]) + '</div><h3>You tried ' + done + ' of ' + all + ' games!</h3><div class="bar"><i style="width:' + Math.max(done ? 4 : 0, Math.round(done / all * 100)) + '%"></i></div>' +
          '<div class="lv">' + (nx ? '<span>' + (nx[0] - done) + ' new games</span> → ' + esc(nx[1]) : 'You played them all — amazing!') + '</div></div>' +
          '<button class="h-dice" id="hDice" aria-label="Surprise me"><span class="d">🎲</span>Surprise me!</button></div>';
        const picks = todayPicks();
        h += '<div class="h-sec">' + img('✨', 24) + ' Try today</div><div class="h-row">' + picks.map((g, i) => card(g, i).replace('class="h-card"', 'class="h-card pick"')).join('') + '</div>';
        if (rec.length) h += '<div class="h-sec">' + img('▶️', 24) + ' Play again</div><div class="h-row">' + rec.map(card).join('') + '</div>';
        cfg.tabs.forEach((t) => {
          const gs = cfg.games.filter((g) => g.tab === t.id); if (!gs.length) return;
          const nt = gs.filter((g) => tried(g.id)).length;
          const sorted = gs.filter((g) => !tried(g.id)).concat(gs.filter((g) => tried(g.id)));   // new-to-you first
          h += '<div class="h-sec">' + img(t.icon, 24) + '<span class="lb">' + esc(t.label) + '</span><span style="color:var(--muted);font-size:14px;white-space:nowrap">' + nt + '/' + gs.length + '</span>' +
            (gs.length > 3 ? '<button class="all" data-tab="' + esc(t.id) + '">See all ›</button>' : '') + '</div><div class="h-row">' + sorted.map(card).join('') + '</div>';
        });
      } else {
        if (tab === 'all' && rec.length) h += '<div class="h-sec">' + img('▶️', 24) + ' Play again</div><div class="h-row">' + rec.map(card).join('') + '</div>';
        const tl = tab === 'all' ? 'All games' : (cfg.tabs.find((t) => t.id === tab) || {}).label;
        const nt = list.filter((g) => tried(g.id)).length;
        h += '<div class="h-sec">' + img('🎮', 24) + ' ' + esc(tl) + ' <span style="color:var(--muted);font-size:14px">(' + (nt ? nt + ' of ' + list.length + ' played' : list.length) + ')</span></div>';
        h += list.length ? '<div class="h-grid">' + list.map(card).join('') + '</div>' : '<div class="h-empty">No games here yet.</div>';
      }
      $app.innerHTML = h;
      $app.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => { snd.unlock(); snd.tap(); tab = b.dataset.tab; draw(); if (b.classList.contains('all')) window.scrollTo({ top: 0, behavior: 'smooth' }); });
      const dc = document.getElementById('hDice'); if (dc) dc.onclick = () => { snd.unlock(); surprise(dc); };
      $app.querySelectorAll('.h-card').forEach((b) => b.onclick = () => { snd.unlock(); snd.tap(); open(b.dataset.id); });
      document.getElementById('hFind').onclick = () => { snd.tap(); if (window.KQSearch) KQSearch.open(); else { const sc = document.createElement('script'); sc.src = base + 'search.js'; sc.onload = () => KQSearch.open(); document.head.appendChild(sc); } };
      document.getElementById('hHome').onclick = () => { location.href = base + 'quiz-home.html'; };
      document.getElementById('hBoard').onclick = () => { location.href = base + 'leaderboard.html?cat=' + cfg.boardCat; };
      const m = document.getElementById('hMute');
      m.onclick = () => { try { localStorage.setItem('kq_muted', muted() ? '0' : '1'); } catch (e) {} m.textContent = muted() ? '🔇' : '🔊'; if (!muted()) snd.tap(); };
    }
    const sheet = document.getElementById('hSheet'), bg = document.getElementById('hBg');
    function close() { sheet.classList.remove('on'); bg.classList.remove('on'); }
    bg.onclick = close;
    const PLAYS_KEY = 'kq_plays_' + cfg.mode;
    const plays = () => { try { return JSON.parse(localStorage.getItem(PLAYS_KEY) || '{}'); } catch (e) { return {}; } };
    const STEP_COL = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
    function steps(how) {
      const parts = (String(how || '').match(/[^.!?]+[.!?]*(\s+|$)/g) || []).map((x) => x.trim()).filter(Boolean);
      return parts.length ? parts : [String(how || '')];
    }
    function open(id) {
      const i = cfg.games.findIndex((g) => g.id === id); const g = cfg.games[i]; if (!g) return;
      const c = colorOf(g, i);
      const t = (cfg.tabs || []).find((x) => x.id === g.tab);
      const n = plays()[g.id] || 0;
      const like = cfg.games.filter((x) => x.tab === g.tab && x.id !== g.id).sort(() => Math.random() - 0.5).slice(0, 3);
      sheet.innerHTML =
        '<div class="h-hero" style="background:linear-gradient(135deg,' + c[0] + ',' + c[1] + ')"><span class="grab"></span>' +
          '<span class="spark" style="left:12%;top:58%">✨</span><span class="spark" style="right:16%;top:34%;animation-delay:.8s">⭐</span><span class="spark" style="left:30%;top:22%;animation-delay:1.5s">✨</span>' +
          '<div class="h-tagrow">' + (t ? '<span class="h-tag">' + img(t.icon, 18) + esc(t.label) + '</span>' : '') + (g.badge ? '<span class="h-tag hot">' + esc(g.badge) + '</span>' : '') + '</div>' +
          '<button class="h-x" id="hClose" aria-label="Close">✕</button>' +
          '<div class="bub">' + img(g.icon, 84) + '</div></div>' +
        '<div class="h-body"><h2>' + esc(g.title) + '</h2>' +
          '<div class="h-meta">' + (g.players ? '<span class="net">👥 ' + esc(g.players) + (g.local ? ' players • one screen</span>' : ' players • online</span>') : '<span>🧒 1 player</span>') +
          (n ? '<span class="on">🎮 Played ' + n + (n === 1 ? ' time' : ' times') + '</span>' : '<span class="on">🌟 New for you!</span>') + '</div>' +
          '<div class="h-steps"><h3>' + img('📖', 20) + ' How to play</h3><ul style="list-style:none;margin:0;padding:0">' +
            steps(g.how).map((s, k) => '<li><i style="background:' + STEP_COL[k % STEP_COL.length] + '">' + (k + 1) + '</i><span>' + esc(s) + '</span></li>').join('') + '</ul></div>' +
          '<button class="h-play" id="hPlay">' + img('▶️', 30) + ' Play now!</button>' +
          '<div class="h-row2">' + (g.local ? '' : '<button class="h-alt" id="hLb">' + img('🏆', 22) + ' Top players</button>') + '<button class="h-alt" id="hRand">' + img('🎲', 22) + ' Surprise me</button></div>' +
          (like.length ? '<div class="h-like"><h3>' + img('💡', 20) + ' You may also like</h3><div class="lr">' +
            like.map((x) => { const cc = colorOf(x, cfg.games.indexOf(x)); return '<button class="h-mini" data-id="' + esc(x.id) + '" style="background:linear-gradient(135deg,' + cc[0] + ',' + cc[1] + ')">' + img(x.icon, 34) + '<span>' + esc(x.title) + '</span></button>'; }).join('') + '</div></div>' : '') +
        '</div>';
      sheet.scrollTop = 0;
      sheet.classList.add('on'); bg.classList.add('on'); try { if (window.KQFX) KQFX.play('whoosh'); } catch (e) {}
      document.getElementById('hClose').onclick = () => { snd.tap(); close(); };
      if (!g.local) document.getElementById('hLb').onclick = () => { if (window.KQ && KQ.open) KQ.open(cfg.boardCat, g.boardId || g.id, g.title); else location.href = base + 'leaderboard.html?cat=' + cfg.boardCat; };
      document.getElementById('hRand').onclick = () => { snd.tap(); const o = cfg.games.filter((x) => x.id !== g.id); open(o[Math.floor(Math.random() * o.length)].id); };
      sheet.querySelectorAll('.h-mini').forEach((b) => b.onclick = () => { snd.tap(); open(b.dataset.id); });
      document.getElementById('hPlay').onclick = () => {
        snd.correct();
        try { const r = recent().filter((x) => x !== g.id); r.unshift(g.id); localStorage.setItem(RECENT_KEY, JSON.stringify(r.slice(0, 12))); } catch (e) {}
        try { const p = plays(); p[g.id] = (p[g.id] || 0) + 1; localStorage.setItem(PLAYS_KEY, JSON.stringify(p)); } catch (e) {}
        setTimeout(() => { location.href = g.file; }, 250);
      };
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    draw();
    const deep = /[#&]g=([^&]+)/.exec(location.hash || '');
    if (deep) setTimeout(() => open(decodeURIComponent(deep[1])), 50);
    return { redraw: draw, open };
  }
  window.KQHub = { render };
})();

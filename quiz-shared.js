/* ============================================================
   SHARED ACROSS QUIZ PAGES (quiz-home.html, quiz/index.html)
   Categories, palette, local storage, cached-auth, daily
   challenge helpers, and the math question generators.
   Edit here once and every quiz page picks it up.
   ============================================================ */

const CATEGORIES = [
  { id: 'addsub',    icon: '➕', title: 'Add & Subtract' },
  { id: 'multiply',  icon: '✖️', title: 'Multiplication' },
  { id: 'divide',    icon: '➗', title: 'Division' },
  { id: 'mixedmath', icon: '🔢', title: 'Mixed Math' },
  { id: 'hindi',     icon: '🇮🇳', title: 'Hindi' },
  { id: 'english',   icon: '🔤', title: 'English' },
  { id: 'gk',        icon: '🌍', title: 'GK' },
  { id: 'science',   icon: '🔬', title: 'Science' },
  { id: 'history',   icon: '📜', title: 'History' },
  { id: 'geography', icon: '🗺️', title: 'Geography' },
  { id: 'sports',    icon: '⚽', title: 'Sports' },
  { id: 'computers', icon: '💻', title: 'Computers' },
  { id: 'animals',   icon: '🐾', title: 'Animals' },
  { id: 'plants',    icon: '🌱', title: 'Plants' },
  { id: 'humanbody', icon: '👤', title: 'Human Body' },
  { id: 'space',     icon: '🚀', title: 'Space' },
  { id: 'capitals',  icon: '🏛️', title: 'Capitals' },
  { id: 'riddles',   icon: '🧩', title: 'Riddles' },
  { id: 'patterns',  icon: '🔁', title: 'Patterns' },
  { id: 'reasoning', icon: '🧠', title: 'Reasoning' }
];

// Bright, high-contrast, kid-friendly palette reused for quiz categories,
// class-level buttons, and the single/multiplayer mode cards so the whole
// app feels like one consistent, playful design.
const KID_COLORS = [
  {bg:'#FF6B57',shadow:'#D6432F'},
  {bg:'#7C5CFC',shadow:'#5A3FD1'},
  {bg:'#22C55E',shadow:'#158A3E'},
  {bg:'#3B82F6',shadow:'#1D4ED8'},
  {bg:'#FFC93C',shadow:'#E0A800'},
  {bg:'#FF4FA3',shadow:'#D6337F'},
  {bg:'#16C2C2',shadow:'#0E8F8F'},
  {bg:'#F97316',shadow:'#C2410C'},
  {bg:'#A855F7',shadow:'#7E22CE'},
  {bg:'#06B6D4',shadow:'#0891B2'}
];
function kidColor(i) { return KID_COLORS[i % KID_COLORS.length]; }
function styleKidCard(el, color, delayIndex) {
  el.style.background = color.bg;
  el.style.boxShadow = '0 6px 0 ' + color.shadow + ', 0 10px 16px rgba(0,0,0,.18)';
  el.style.animationDelay = (delayIndex * 0.05) + 's';
}
function getCatInfo(id) {
  const c = CATEGORIES.find(c => c.id === id);
  if (c) return c;
  // LKG/UKG interactive categories live in quiz/kids-engine.js
  if (typeof window !== 'undefined' && window.KidsQuiz) return window.KidsQuiz.CATS.find(k => k.id === id);
  return undefined;
}

/* ============================================
   CATEGORIES PER CLASS (Quiz: Class -> Category -> Paper)
   ============================================ */
/** Which classes each Class 1–5 subject is offered for: [from, to]. */
const CAT_CLASS_RANGE = {
  addsub: [1, 5], patterns: [1, 10], multiply: [2, 10], reasoning: [2, 10], divide: [3, 10], mixedmath: [3, 10],
  english: [1, 10], hindi: [1, 10], gk: [1, 10], science: [1, 10], computers: [1, 10], sports: [1, 10],
  humanbody: [1, 10], space: [1, 10], animals: [1, 3], plants: [1, 4], geography: [2, 10], riddles: [2, 10],
  history: [3, 10], capitals: [3, 10]
};
/** Picture-question subjects (existing class0.js / ukg.js pools) also shown for LKG / UKG. */
const PRE_POOL_CATS = { 0: ['hindi', 'gk', 'english'], '-1': ['english', 'hindi', 'gk', 'space', 'science'] };
const MATH_CATS = ['addsub', 'multiply', 'divide', 'mixedmath', 'patterns', 'reasoning'];
/** Categories for a class level, in display order. Each: {id, icon, title, kind}
    kind: 'kids' (interactive LKG/UKG), 'math' (generated), 'pool' (question files). */
function quizCategoriesFor(level) {
  level = parseInt(level, 10);
  const out = [];
  if (isPicoLevel(level)) {
    if (window.KidsQuiz) KidsQuiz.CATS.forEach(c => { if (c.levels.indexOf(level) !== -1) out.push(Object.assign({ kind: 'kids' }, c)); });
    (PRE_POOL_CATS[String(level)] || []).forEach(id => { const c = getCatInfo(id); if (c) out.push(Object.assign({ kind: 'pool' }, c)); });
    return out;
  }
  CATEGORIES.forEach(c => {
    const r = CAT_CLASS_RANGE[c.id];
    if (r && level >= r[0] && level <= r[1]) out.push(Object.assign({ kind: MATH_CATS.indexOf(c.id) !== -1 ? 'math' : 'pool' }, c));
  });
  return out;
}


/* ============================================
   MATH HELPERS (used by the procedural generators)
   ============================================ */
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function buildNumericOptions(correct, range) {
  const options = new Set();
  options.add(correct);
  let attempts = 0;
  const allowNeg = correct < 0 || range > 20;
  while (options.size < 4 && attempts < 80) {
    let delta = rand(-range, range);
    if (delta === 0) delta = rand(1, Math.max(1, range));
    const distractor = correct + delta;
    if (allowNeg || distractor >= 0) options.add(distractor);
    attempts++;
  }
  let fb = correct + 1;
  while (options.size < 4) { options.add(fb); fb += (fb >= correct ? 1 : -1) || 1; }
  return shuffle(Array.from(options));
}

/* ============================================
   CACHED AUTH (so a returning, already-logged-in user
   skips straight past the loader/sign-in screen)
   ============================================ */
function getCachedAuth() {
  try { return JSON.parse(localStorage.getItem('kq_cached_auth') || 'null'); } catch (e) { return null; }
}
function setCachedAuth(u) {
  try { localStorage.setItem('kq_cached_auth', JSON.stringify({ name: (u && (u.accountName || u.name)) || 'Player', photo: (u && u.photo) || '', uid: (u && u.uid) || '' })); } catch (e) {}
}
function clearCachedAuth() {
  try { localStorage.removeItem('kq_cached_auth'); } catch (e) {}
}
function getCachedGuest() {
  try { return localStorage.getItem('kq_guest_session') === '1'; } catch (e) { return false; }
}
function setCachedGuest(on) {
  try {
    if (on) localStorage.setItem('kq_guest_session', '1');
    else localStorage.removeItem('kq_guest_session');
  } catch (e) {}
}

/* ============================================
   NAVIGATION LOOP-BREAKER
   Safety net against any residual quiz2.html <-> quiz-home.html ping-pong.
   Each page calls kqNavHop() right before it navigates to the OTHER page.
   Normal use makes at most one hop; five hops within 6s of each other means
   the two pages are bouncing a user in a loop, so we stop and force the
   sign-in gate to show (a dead-simple screen the user can act on) instead of
   reloading forever.
   ============================================ */
function kqNavHop() {
  try {
    var now = Date.now();
    var last = +(sessionStorage.getItem('kq_hop_ts') || 0);
    var n = (now - last < 6000) ? (+(sessionStorage.getItem('kq_hop_n') || 0) + 1) : 1;
    sessionStorage.setItem('kq_hop_ts', String(now));
    sessionStorage.setItem('kq_hop_n', String(n));
    return n >= 5; // looping
  } catch (e) { return false; }
}
function kqNavReset() {
  // Call once a page has settled successfully (no bounce), to clear the counter.
  try { sessionStorage.removeItem('kq_hop_n'); sessionStorage.removeItem('kq_hop_ts'); } catch (e) {}
}
function kqForceGate(on) {
  try {
    if (on) sessionStorage.setItem('kq_force_gate', '1');
    else sessionStorage.removeItem('kq_force_gate');
  } catch (e) {}
}
function kqGateForced() {
  try { return sessionStorage.getItem('kq_force_gate') === '1'; } catch (e) { return false; }
}

/* ============================================
   LOCAL STORAGE: per-user history & best scores
   ============================================ */
const STORAGE_KEY = 'quizMaster_v1';
let currentUser = null;

function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { users: {}, lastUser: null };
    const parsed = JSON.parse(raw);
    if (!parsed.users) parsed.users = {};
    return parsed;
  } catch (e) {
    return { users: {}, lastUser: null };
  }
}

function saveStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save:', e);
  }
}

function getOrCreateUser(name) {
  const data = loadStorage();
  if (!data.users[name]) {
    data.users[name] = { history: [], best: {}, created: Date.now() };
  }
  data.lastUser = name;
  saveStorage(data);
  return data.users[name];
}

function saveScoreToHistory(cat, level, score, correct, wrong) {
  if (!currentUser) return;
  const data = loadStorage();
  if (!data.users[currentUser]) data.users[currentUser] = { history: [], best: {}, created: Date.now() };
  const user = data.users[currentUser];
  user.history.push({ cat: cat, level: level, score: score, correct: correct, wrong: wrong, date: Date.now() });
  if (user.history.length > 50) user.history = user.history.slice(-50);
  const key = cat + '_' + level;
  if (user.best[key] === undefined || score > user.best[key]) user.best[key] = score;
  saveStorage(data);
}

function getBestScore(cat, level) {
  if (!currentUser) return null;
  const data = loadStorage();
  if (!data.users[currentUser]) return null;
  const key = cat + '_' + level;
  const v = data.users[currentUser].best[key];
  return v === undefined ? null : v;
}

function clearUserHistory() {
  if (!currentUser) return;
  const data = loadStorage();
  if (data.users[currentUser]) {
    data.users[currentUser].history = [];
    data.users[currentUser].best = {};
    saveStorage(data);
  }
}

/* ============================================
   DAILY CHALLENGE (same pick for everyone each day)
   ============================================ */
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function dateKeyOffset(days) {
  const d = new Date(); d.setDate(d.getDate() + days);
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
/** Highest class level offered in the quiz (Class 1 … MAX_CLASS). */
const MAX_CLASS = 10;
/** Lowest class level offered — 0 is LKG (pre-Class-1, pictorial questions). */
const MIN_CLASS = 0;
/** UKG level id. Levels are plain numbers everywhere (URL, history,
    leaderboard keys), and 0 is already LKG, so UKG uses -1 as its ID.
    It is only an id — display order comes from quizLevels(), which puts
    UKG between LKG and Class 1. Questions live in quiz/<subject>/ukg.js. */
const UKG_LEVEL = -1;
/** Highest class currently SHOWN in pickers. Class 6–10 content and code
    are kept; raise this back to MAX_CLASS to show them again. */
const VISIBLE_MAX_CLASS = 10;
/** Display label for a level: 0 -> "LKG", -1 -> "UKG", otherwise "Class N". */
function classLabel(n) {
  n = parseInt(n, 10);
  if (n === 0) return 'LKG';
  if (n === UKG_LEVEL) return 'UKG';
  return 'Class ' + n;
}
/** Subjects with pictorial LKG (level 0) content — everything else only
    goes down to Class 1, since LKG-age content doesn't exist for them yet. */
const LKG_SUBJECTS = ['addsub', 'english', 'hindi', 'gk', 'science', 'animals', 'plants', 'humanbody', 'space', 'geography', 'computers', 'sports'];
function hasLkg(catId) { return LKG_SUBJECTS.indexOf(catId) !== -1; }
/** UKG is offered for the same subjects as LKG. */
const UKG_SUBJECTS = LKG_SUBJECTS;
function hasUkg(catId) { return UKG_SUBJECTS.indexOf(catId) !== -1; }
/** Pre-primary levels (LKG/UKG) use the big picture cards + read-aloud. */
function isPicoLevel(n) { n = parseInt(n, 10); return n === 0 || n === UKG_LEVEL; }
/** Levels to show for a subject, in display order: LKG, UKG, Class 1…5.
    Pass no catId to get every pre-primary level (e.g. leaderboard hub). */
function quizLevels(catId) {
  const out = [];
  if (!catId || hasLkg(catId)) out.push(0);
  if (!catId || hasUkg(catId)) out.push(UKG_LEVEL);
  for (let n = 1; n <= VISIBLE_MAX_CLASS; n++) out.push(n);
  return out;
}
/** Every level that may have saved scores (incl. hidden Class 6–10),
    in display order — used for showing past history. */
function allQuizLevels() {
  const out = [0, UKG_LEVEL];
  for (let n = 1; n <= MAX_CLASS; n++) out.push(n);
  return out;
}

/* ============================================
   READ-ALOUD (LKG) — speaks questions/prompts so pre-readers don't need
   to read. Reuses the same mute flag as kq-fx.js ("kq_muted") so the one
   mute button silences both sound effects and narration together.
   ============================================ */
function isSoundMuted() {
  try { return localStorage.getItem('kq_muted') === '1'; } catch (e) { return false; }
}
/** Strip emoji/pictographs before speaking so TTS doesn't stumble on them. */
function stripEmojiForSpeech(text) {
  return String(text)
    .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}
let __kqVoicesReady = false;
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = function () { __kqVoicesReady = true; };
}
/** Speak `text` aloud (kid-pitched, unhurried). opts.raw skips emoji-stripping. */
function speak(text, opts) {
  try {
    if (isSoundMuted()) return;
    opts = opts || {};
    let clean = opts.raw ? String(text) : stripEmojiForSpeech(text);
    if (!clean) return;
    if (!opts.lang && window.KQI18n) { const v = KQI18n.say(clean); if (v) { clean = v.text; opts = Object.assign({}, opts, { lang: v.lang }); } }   // our own sentences in the chosen language
    // Inside the Android app, prefer the phone's own text-to-speech through the
    // app bridge (Android WebViews often have no speechSynthesis at all).
    // App side: @JavascriptInterface fun speak(text: String, lang: String)
    try {
      if (typeof Android !== 'undefined' && Android && typeof Android.speakEx === 'function') {   // app 1.0.14+: our own speed (Android.speak is always 0.9, too fast for children)
        Android.speakEx(clean, opts.lang || 'en-US', String(opts.rate || 0.85), String(opts.pitch || 1.1));
        return;
      }
      if (typeof Android !== 'undefined' && Android && typeof Android.speak === 'function') {
        Android.speak(clean, opts.lang || 'en-US');
        return;
      }
    } catch (e) {}
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = opts.rate || 0.85;
    u.pitch = opts.pitch || 1.15;
    if (opts.lang) u.lang = opts.lang;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function dailyHash(str) {
  let h = 0; for (let i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) >>> 0; } return h;
}
function getDailyChallenge() {
  const seed = dailyHash(todayKey());
  const cat = CATEGORIES[seed % CATEGORIES.length];
  const level = (Math.floor(seed / 7) % VISIBLE_MAX_CLASS) + 1;
  return { catId: cat.id, level: level, title: cat.title, icon: cat.icon };
}
function loadDaily() {
  try { return JSON.parse(localStorage.getItem('kq_daily_' + currentUser) || '{}'); } catch (e) { return {}; }
}
function saveDaily(o) { try { localStorage.setItem('kq_daily_' + currentUser, JSON.stringify(o)); } catch (e) {} }

/* ============================================
   ANDROID-STYLE TOUCH RIPPLE (shared across every page)
   ============================================ */
function attachRipple(selector) {
  document.querySelectorAll(selector).forEach(el => {
    if (el.dataset.rippleBound) return;
    el.dataset.rippleBound = '1';
    el.addEventListener('click', function(e) {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.4;
      const ripple = document.createElement('span');
      ripple.className = 'android-ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      const x = (e.clientX || rect.left + rect.width / 2) - rect.left - size / 2;
      const y = (e.clientY || rect.top + rect.height / 2) - rect.top - size / 2;
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ============================================
   DECORATIVE FLOATING BACKGROUND (shared across every page)
   ============================================ */
function initBackgroundDecor() {
  const emojis = ['⭐','🎈','🎉','🌟','🎨','🚀','🍎','🦋'];
  const holder = document.getElementById('bgDecor');
  if (!holder) return;
  const count = window.innerWidth < 600 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.textContent = emojis[i % emojis.length];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (14 + Math.random() * 12) + 's';
    el.style.animationDelay = (Math.random() * 12) + 's';
    el.style.fontSize = (18 + Math.random() * 20) + 'px';
    holder.appendChild(el);
  }
}

/* ============================================
   SHARE & RATE (used on the landing page and the end screen)
   ============================================ */
const KQ_LINKS = {
  play: 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz',
  rate: 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz&showAllReviews=true',
  dev: 'https://play.google.com/store/apps/developer?id=Mayank+Logic',
  insta: 'https://www.instagram.com/kidsgames_quiz?igsh=dHVkdWVtNnFleXV1',
  youtube: 'https://www.youtube.com/@KidsGameQuiz?sub_confirmation=1'
};
/* Open an external link: Android app bridge first, then a new browser tab,
   and if the browser blocks the tab, the same tab. */
function kqOpenExternal(url) {
  try {
    if (typeof Android !== "undefined" && Android.openUrl) { Android.openUrl(url); return; }
  } catch (e) {}
  // Note: window.open(..., 'noopener') ALWAYS returns null, which made this
  // fall through and ALSO load the link in the current page (two Instagrams).
  // Open without the flag, then cut the opener link ourselves.
  var w = null;
  try { w = window.open(url, '_blank'); } catch (e) {}
  if (w) { try { w.opener = null; } catch (e) {} return; }
  window.location.href = url; // pop-up really blocked: use this tab
}

/* Share the app. Started only by a grown-up (behind the parent gate) through
   the phone's own share sheet — nothing is sent automatically, no contacts
   are read and there are no rewards. The link shows in Play Console as "share". */
const KQ_SHARE_LINK = 'https://mayankkhandelwal1991.github.io/kidsQuiz/app/?s=share&m=app&p=home';
const KQ_SHARE_TEXT = '🎮 Kids Quiz: free quizzes, games, stories and rhymes for LKG to Class 10.\n\nGet it here 👇\n' + KQ_SHARE_LINK;
async function shareApp() {
  const playStoreLink = KQ_SHARE_LINK, shareText = KQ_SHARE_TEXT;
  try { if (window.KQEvents) KQEvents.log('share_tapped', 'share-app'); } catch (e) {}
  if (typeof Android !== "undefined" && Android.shareText) { Android.shareText(shareText); return; }      // native Android share sheet
  if (typeof Android !== "undefined" && Android.shareAppContent) { Android.shareAppContent('Kids Quiz', shareText); return; }
  if (typeof Android !== "undefined" && Android.shareApp) { Android.shareApp(); return; }
  // Phones / browsers with a native share sheet.
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Kids Quiz & Game', text: shareText });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return; // user closed the sheet
    }
  }
  // Desktop browsers: our own share panel.
  kqShowSharePanel(shareText, playStoreLink);
}

function kqShowSharePanel(text, link) {
  var old = document.getElementById('kqSharePanel');
  if (old) old.remove();
  var enc = encodeURIComponent;
  var items = [
    { ic: '💬', nm: 'WhatsApp', bg: '#25D366', url: 'https://wa.me/?text=' + enc(text) },
    { ic: '📘', nm: 'Facebook', bg: '#1877F2', url: 'https://www.facebook.com/sharer/sharer.php?u=' + enc(link) },
    { ic: '✖️', nm: 'X', bg: '#111827', url: 'https://twitter.com/intent/tweet?text=' + enc('Kids Quiz — Play, Learn & Grow 🎮🧠') + '&url=' + enc(link) },
    { ic: '✈️', nm: 'Telegram', bg: '#229ED9', url: 'https://t.me/share/url?url=' + enc(link) + '&text=' + enc('Kids Quiz — Play, Learn & Grow 🎮🧠') },
    { ic: '✉️', nm: 'Email', bg: '#F97316', url: 'mailto:?subject=' + enc('Kids Quiz — fun learning for kids') + '&body=' + enc(text) }
  ];
  var wrap = document.createElement('div');
  wrap.id = 'kqSharePanel';
  wrap.setAttribute('role', 'dialog');
  wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit';
  wrap.innerHTML =
    '<div style="background:#fff;color:#1e1b4b;border-radius:24px;padding:20px 18px 16px;width:100%;max-width:380px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center;position:relative">' +
      '<button type="button" data-x aria-label="Close" style="position:absolute;top:10px;right:10px;width:32px;height:32px;border:none;border-radius:50%;background:#f1f0fb;font-size:16px;font-weight:900;cursor:pointer">✕</button>' +
      '<div style="font-size:34px">🚀</div>' +
      '<div style="font-size:19px;font-weight:900;margin:4px 0 2px">Share Kids Quiz</div>' +
      '<div style="font-size:13px;color:#6b7280;font-weight:700;margin-bottom:14px">Invite friends to play and learn!</div>' +
      '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px">' +
        items.map(function (it, i) {
          return '<button type="button" data-i="' + i + '" style="border:none;background:none;cursor:pointer;padding:0;font-family:inherit">' +
            '<span style="display:grid;place-items:center;width:48px;height:48px;margin:0 auto 4px;border-radius:16px;background:' + it.bg + ';font-size:22px;box-shadow:0 4px 0 rgba(0,0,0,.15)">' + it.ic + '</span>' +
            '<span style="font-size:11px;font-weight:800;color:#374151">' + it.nm + '</span></button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:6px;background:#f5f3ff;border-radius:14px;padding:6px">' +
        '<input readonly value="' + link.replace(/"/g, '&quot;') + '" style="flex:1;min-width:0;border:none;background:transparent;font-size:12.5px;font-weight:700;color:#4c1d95;padding:0 6px;outline:none">' +
        '<button type="button" data-copy style="border:none;border-radius:10px;background:#6d28d9;color:#fff;font-weight:900;font-size:12.5px;padding:9px 14px;cursor:pointer">Copy link</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(wrap);
  function close() { wrap.remove(); document.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', function (e) {
    if (e.target === wrap || e.target.closest('[data-x]')) return close();
    var b = e.target.closest('[data-i]');
    if (b) { kqOpenExternal(items[+b.getAttribute('data-i')].url); return close(); }
    var c = e.target.closest('[data-copy]');
    if (c) {
      var done = function () { c.textContent = 'Copied! ✓'; c.style.background = '#16a34a'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { wrap.querySelector('input').select(); document.execCommand('copy'); done(); });
      else { wrap.querySelector('input').select(); try { document.execCommand('copy'); } catch (x) {} done(); }
    }
  });
}

function rateApp() {
  try { localStorage.setItem('kq_review_rated', String(Date.now())); } catch (e) {}   // no "Rate us" card after this (kq-leaderboard.js)
  if (typeof Android !== "undefined" && Android.rateApp) {
    Android.rateApp();
    return;
  }
  // Browsers: open the Play Store page where reviews are written.
  kqOpenExternal(KQ_LINKS.rate);
}

/* ============================================
   PROMOTIONS: our other children's apps, as chosen in the admin console
   (admin/promo.html -> Firebase config/promo, public read). Kids Quiz only
   ever lists children's apps. "Apps" button (behind the parent gate) opens
   the list; once a day, after a few minutes here, a small card. Every link
   out goes through kqParentGate. Falls back to our Play developer page.
   ============================================ */
const KQ_PROMO_URL = 'https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app/config/promo.json';
let kqPromoCache = null;
function kqPromo() {
  if (kqPromoCache) return kqPromoCache;
  kqPromoCache = fetch(KQ_PROMO_URL, { cache: 'no-store' }).then((r) => r.ok ? r.json() : null).catch(() => null).then((o) => {
    if (o) { try { localStorage.setItem('kq_promo', JSON.stringify(o)); } catch (e) {} }
    else { try { o = JSON.parse(localStorage.getItem('kq_promo') || 'null'); } catch (e) {} }
    if (!o || o.on === false) return null;
    const self = 'com.mk.kidsquiz';
    const all = (o.apps || []).filter((a) => a && a.pkg && a.name && a.live !== false);
    const own = o.show && o.show[self.replace(/\./g, '_')];
    const list = (own ? own.map((p) => all.find((a) => a.pkg === p)) : all).filter((a) => a && a.kids && a.pkg !== self);
    return { list, places: Object.assign({ button: true, fill: true, exit: true, timer: true, timerMin: 3 }, o.places || {}) };
  });
  return kqPromoCache;
}
function kqPromoEsc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function kqPromoRow(a) {
  return '<button type="button" data-pkg="' + kqPromoEsc(a.pkg) + '" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:none;cursor:pointer;font-family:inherit;background:#' + kqPromoEsc(a.color || '7c3aed') + '1f;border-radius:16px;padding:10px">' +
    '<span style="width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;flex:none;background:#' + kqPromoEsc(a.color || '7c3aed') + '">' + kqPromoEsc(a.emoji || '🎮') + '</span>' +
    '<span style="flex:1;min-width:0"><b style="display:block;font-size:16px;color:#1e1b4b">' + kqPromoEsc(a.name) + '</b><small style="color:#6b7280;font-size:13px">' + kqPromoEsc(a.line || '') + '</small></span>' +
    '<span style="color:#4f46e5;font-weight:800;font-size:13px">Play ↗</span></button>';
}
function kqPromoBox(title, rows, close) {
  const old = document.getElementById('kqPromoBox'); if (old) old.remove();
  const w = document.createElement('div'); w.id = 'kqPromoBox'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.style.cssText = 'position:fixed;inset:0;z-index:2147483645;background:rgba(15,10,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Baloo 2",system-ui,sans-serif';
  w.innerHTML = '<div style="background:#fff;color:#1e1b4b;border-radius:24px;padding:16px;width:100%;max-width:380px;max-height:86vh;display:flex;flex-direction:column;gap:8px;box-shadow:0 24px 60px rgba(0,0,0,.35)">' +
    '<h3 style="margin:0;font-size:21px;text-align:center">' + title + '</h3><small style="color:#6b7280;text-align:center">Advert · our other games on Google Play</small>' +
    '<div style="overflow:auto;display:grid;gap:8px">' + rows + '</div>' +
    '<button type="button" data-x="1" style="border:none;border-radius:14px;padding:12px;font-size:16px;font-weight:800;font-family:inherit;cursor:pointer;background:#ede9fe;color:#4c1d95">' + (close || 'Close') + '</button></div>';
  document.body.appendChild(w);
  w.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pkg]');
    if (b) { const pkg = b.dataset.pkg; w.remove(); kqParentGate(() => kqOpenExternal('https://play.google.com/store/apps/details?id=' + pkg)); return; }
    if (e.target === w || e.target.closest('[data-x]')) w.remove();
  });
}
/* "Try another game!" spotlight: the game's colours, its icon bobbing on a glowing halo, sparkles. */
function kqPromoSpot(a) {
  if (!document.getElementById('kqPromoCss')) {
    const st = document.createElement('style'); st.id = 'kqPromoCss';
    st.textContent = '@keyframes kqBob{0%,100%{transform:translateY(-7px) rotate(-6deg)}50%{transform:translateY(7px) rotate(6deg)}}' +
      '@keyframes kqGlow{0%,100%{transform:scale(.86)}50%{transform:scale(1.08)}}@keyframes kqTw{0%,100%{opacity:.25}50%{opacity:1}}' +
      '@keyframes kqPop{0%{transform:scale(.6)}70%{transform:scale(1.05)}100%{transform:scale(1)}}';
    document.head.appendChild(st);
  }
  const c = '#' + kqPromoEsc(a.color || '7c3aed');
  const old = document.getElementById('kqPromoBox'); if (old) old.remove();
  const w = document.createElement('div'); w.id = 'kqPromoBox'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.style.cssText = 'position:fixed;inset:0;z-index:2147483645;background:rgba(15,10,40,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Baloo 2",system-ui,sans-serif';
  w.innerHTML = '<div style="box-sizing:border-box;background:#fff;color:#2b2140;border-radius:32px;padding:18px;width:100%;max-width:360px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35);animation:kqPop .45s ease-out">' +
    '<div style="font-size:24px;font-weight:800">🎁 Try another game!</div><div style="color:#8a82a0;font-size:13px;margin-bottom:10px">Free, from the makers of Kids Quiz</div>' +
    '<button type="button" data-pkg="' + kqPromoEsc(a.pkg) + '" style="box-sizing:border-box;position:relative;display:block;width:100%;border:none;cursor:pointer;font-family:inherit;border-radius:28px;padding:18px 14px;color:#fff;background:linear-gradient(135deg,color-mix(in srgb,' + c + ' 55%,#fff),' + c + ',color-mix(in srgb,' + c + ' 70%,#000))">' +
      '<span style="position:absolute;left:12px;top:8px;font-size:22px;animation:kqTw 1.4s infinite">✨</span><span style="position:absolute;right:16px;bottom:10px;font-size:18px;animation:kqTw 1.4s .7s infinite">✨</span>' +
      '<span style="position:absolute;right:10px;top:10px;background:#ffd54f;color:#3c3c3c;font-size:11px;font-weight:800;border-radius:4px;padding:1px 6px">AD</span>' +
      '<span style="position:relative;display:flex;align-items:center;justify-content:center;width:120px;height:120px;margin:0 auto">' +
        '<span style="position:absolute;inset:4px;border-radius:50%;background:rgba(255,255,255,.28);animation:kqGlow 2.2s ease-in-out infinite"></span>' +
        '<span style="position:relative;width:90px;height:90px;border-radius:26px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:54px;box-shadow:0 10px 24px rgba(0,0,0,.25);animation:kqBob 1.8s ease-in-out infinite">' + kqPromoEsc(a.emoji || '🎮') + '</span></span>' +
      '<b style="display:block;font-size:25px;text-shadow:0 3px 6px rgba(0,0,0,.25)">' + kqPromoEsc(a.name) + '</b>' +
      '<span style="display:block;font-size:15px;font-weight:600;opacity:.92">' + kqPromoEsc(a.line || '') + '</span>' +
      '<span style="display:inline-block;margin-top:8px;background:#fff;color:color-mix(in srgb,' + c + ' 65%,#000);font-size:12px;font-weight:800;border-radius:999px;padding:3px 12px">FREE on Google Play</span></button>' +
    '<button type="button" data-pkg="' + kqPromoEsc(a.pkg) + '" style="box-sizing:border-box;display:block;width:100%;margin-top:12px;border:none;border-radius:20px;height:58px;font-size:21px;font-weight:800;font-family:inherit;color:#fff;cursor:pointer;background:' + c + ';box-shadow:0 6px 0 color-mix(in srgb,' + c + ' 70%,#000)">▶ Play free</button>' +
    '<button type="button" data-x="1" style="margin-top:8px;border:none;background:none;color:#8a82a0;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;padding:6px">Not now</button></div>';
  document.body.appendChild(w);
  w.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pkg]');
    if (b) { const pkg = b.dataset.pkg; w.remove(); kqParentGate(() => kqOpenExternal('https://play.google.com/store/apps/details?id=' + pkg)); return; }
    if (e.target === w || e.target.closest('[data-x]')) w.remove();
  });
}
function moreGames() {
  kqPromo().then((p) => {
    if (!p || !p.places.button || !p.list.length) { kqOpenExternal(KQ_LINKS.dev); return; }
    kqPromoBox('🎮 More games', p.list.map(kqPromoRow).join(''));
  });
}
/* Once a day, after the admin's number of minutes on our pages (counted across pages of this visit). */
(function kqPromoTimer() {
  if (typeof window === 'undefined' || !window.fetch) return;
  let start = 0;
  try { start = +sessionStorage.getItem('kq_promo_t0') || 0; if (!start) { start = Date.now(); sessionStorage.setItem('kq_promo_t0', String(start)); } } catch (e) { start = Date.now(); }
  // A natural break only: the home page (never in the middle of a quiz or game).
  if (!/(quiz-home\.html|\/kidsQuiz\/?)$/.test(location.pathname)) return;
  kqPromo().then((p) => {
    if (!p || !p.places.timer || !p.list.length) return;
    const today = new Date().toISOString().slice(0, 10);
    try { if (localStorage.getItem('kq_promo_day') === today) return; } catch (e) {}
    const wait = Math.max(0, (+p.places.timerMin || 3) * 60000 - (Date.now() - start));
    setTimeout(() => {
      if (document.hidden || document.getElementById('kqPromoBox') || document.getElementById('kqGateBox')) return;
      try { localStorage.setItem('kq_promo_day', today); } catch (e) {}
      const a = p.list[Math.floor(Math.random() * p.list.length)];
      kqPromoSpot(a);
    }, wait);
  });
})();

function openInstagram() { kqOpenExternal(KQ_LINKS.insta); }
/* YouTube channel (call behind kqParentGate). follow-us.js also remembers it was opened. */
function openYouTube() { if (window.KQFollow) KQFollow.go(); else kqOpenExternal(KQ_LINKS.youtube); }

function onRewardEarned(type, amount) { console.log(type, amount); }
function onAdClosed(type) { console.log(type + " closed"); }

/* ============================================
   ANDROID APP DETECTION
   The same pages run inside the Android app's WebView. Google blocks its
   web sign-in there, so Google sign-in is offered on the WEBSITE only.
   We're "in the app" if the app's JS bridge (window.Android) exists or the
   browser reports itself as an Android WebView ("; wv)").
   ============================================ */
function kqIsAndroidApp() {
  try { if (typeof Android !== 'undefined' && Android) return true; } catch (e) {}
  var ua = navigator.userAgent || '';
  return /; wv\)/.test(ua);
}
/* True when the Android app provides native Google Sign-In (Android.googleSignIn).
   Then Google login is offered inside the app too: the app signs in natively and
   hands the ID token back via window.onGoogleIdToken(token). Older app versions
   don't have it, so they keep the guest-only screen. */
function kqHasNativeGoogle() {
  // Needs the new app build (1.0.11+): it exposes isGoogleSignInReady(). Older builds
  // had a googleSignIn bridge without a valid client ID, so we don't offer it there.
  try {
    return typeof Android !== 'undefined' && Android && typeof Android.googleSignIn === 'function' &&
      typeof Android.isGoogleSignInReady === 'function' && !!Android.isGoogleSignInReady();
  } catch (e) { return false; }
}
/* Google sign-in can be offered here: a normal browser, or the app with native sign-in. */
function kqCanGoogleSignIn() { return !kqIsAndroidApp() || kqHasNativeGoogle(); }

/* ============================================
   PLAYER NAME (guests)
   Google users get their Google name automatically (kq-leaderboard.js
   stores it as kq_nick). Guests are asked once; the name is shown on the
   home screen and used for their leaderboard profile.
   ============================================ */
function kqGetNick() {
  try { return (localStorage.getItem('kq_nick') || '').trim(); } catch (e) { return ''; }
}
function kqSetNick(name) {
  name = String(name || '').replace(/\s+/g, ' ').trim().split(' ')[0].slice(0, 12);
  if (!name) return '';
  if (window.KQ && KQ.setNick) KQ.setNick(name);
  else { try { localStorage.setItem('kq_nick', name); } catch (e) {} }
  return name;
}
/** Shows a friendly "What's your name?" box. Resolves with the saved name.
    opts.canCancel: show a Cancel button (resolves with '' if cancelled). */
function kqAskName(opts) {
  opts = opts || {};
  return new Promise(function (resolve) {
    var old = document.getElementById('kqNameBox');
    if (old) old.remove();
    var cur = kqGetNick();
    if (cur === 'Guest' || cur === 'Player') cur = '';
    var box = document.createElement('div');
    box.id = 'kqNameBox';
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,40,.6);display:flex;align-items:center;justify-content:center;padding:16px';
    box.innerHTML =
      '<form style="background:#fff;color:#1e1b4b;border-radius:26px;padding:22px 18px 18px;width:100%;max-width:360px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center;font-family:inherit">' +
        '<div style="font-size:42px;line-height:1">🧒</div>' +
        '<div style="font-size:20px;font-weight:900;margin:8px 0 2px">' + (opts.title || 'What’s your name?') + '</div>' +
        '<div style="font-size:13px;color:#6b7280;font-weight:700;margin-bottom:14px">Just your first name or a nickname. It shows on the leaderboard 🏆</div>' +
        '<input name="nm" maxlength="12" autocomplete="nickname" placeholder="Type your name" style="width:100%;box-sizing:border-box;border:2px solid #ddd6fe;border-radius:14px;padding:12px 14px;font-size:17px;font-weight:800;color:#1e1b4b;outline:none;text-align:center;font-family:inherit">' +
        '<div data-err style="color:#dc2626;font-size:12px;font-weight:800;min-height:16px;margin-top:6px"></div>' +
        '<div style="display:flex;gap:8px;margin-top:4px">' +
          (opts.canCancel ? '<button type="button" data-cancel style="flex:1;border:none;border-radius:14px;padding:12px;font-size:15px;font-weight:900;background:#f1f0fb;color:#4c1d95;cursor:pointer;font-family:inherit">Cancel</button>' : '') +
          '<button type="submit" style="flex:2;border:none;border-radius:14px;padding:12px;font-size:15px;font-weight:900;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);box-shadow:0 4px 0 #3730a3;cursor:pointer;font-family:inherit">Let’s go! 🚀</button>' +
        '</div>' +
      '</form>';
    document.body.appendChild(box);
    var form = box.querySelector('form'), input = box.querySelector('input'), err = box.querySelector('[data-err]');
    input.value = cur;
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.replace(/\s+/g, ' ').trim();
      if (v.length < 2) { err.textContent = 'Please type at least 2 letters'; input.focus(); return; }
      // Children's privacy: one word, letters only (no numbers, emails or phone numbers).
      if (/[0-9@]/.test(v) || /\s/.test(v) || /[^\p{L}\p{M}'-]/u.test(v)) { err.textContent = 'Only your first name or a nickname, letters only'; input.focus(); return; }
      var saved = kqSetNick(v);
      box.remove();
      resolve(saved);
    });
    var c = box.querySelector('[data-cancel]');
    if (c) c.onclick = function () { box.remove(); resolve(''); };
  });
}


/* ============================================
   PARENT GATE + PARENTS AREA
   Google Play Families policy: links out of the app, sharing and
   purchases must sit behind something a young child can't pass.
   The gate asks a multiplication sum typed on a keypad (no multiple
   choice to guess). Passing it is remembered for 5 minutes.
   ============================================ */
/* kqParentGate(onPass) lives in parent-gate.js (also used by the games). */
/* Parents: progress per subject (from this child's quiz history on the phone), reading,
   stories, and the daily time limit. */
function kqParentProgressHtml() {
  const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  let hist = []; try { const u = loadStorage().users[currentUser || 'Guest']; hist = (u && u.history) || []; } catch (e) {}
  const by = {};
  hist.forEach((h) => { const b = by[h.cat] || (by[h.cat] = { c: 0, w: 0, n: 0 }); b.c += +h.correct || 0; b.w += +h.wrong || 0; b.n++; });
  const rows = Object.keys(by).map((id) => { const b = by[id], ci = getCatInfo(id) || { icon: '📘', title: id }; return { ci, n: b.n, acc: b.c + b.w ? Math.round(b.c / (b.c + b.w) * 100) : 0 }; })
    .sort((a, b) => b.n - a.n).slice(0, 8);
  const bar = (r) => '<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="width:118px;font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + r.ci.icon + ' ' + r.ci.title + '</span>' +
    '<span style="flex:1;height:12px;border-radius:6px;background:#f1f5f9;overflow:hidden"><i style="display:block;height:100%;width:' + r.acc + '%;background:' + (r.acc >= 70 ? '#22c55e' : r.acc >= 50 ? '#f59e0b' : '#ef4444') + '"></i></span>' +
    '<b style="width:42px;text-align:right;font-size:14px">' + r.acc + '%</b></div>';
  const weak = rows.filter((r) => r.acc < 70 && r.n >= 1).map((r) => r.ci.icon + ' ' + r.ci.title);
  const stories = Object.keys(J('kq_story_done', {})).length, sight = J('kq_sight', {});
  const words = Object.keys(sight).reduce((a, k) => a + Object.values(sight[k] || {}).filter((v) => v >= 2).length, 0);
  const tables = Object.keys(J('kq_tt_stars', {})).length;
  const today = (window.KQ && KQ.todaySeconds) ? Math.round(KQ.todaySeconds() / 60) : 0;
  const lim = +(localStorage.getItem('kq_time_limit') || 0);
  const chip = (v, t) => '<button type="button" data-a="limit" data-v="' + v + '" style="border:none;border-radius:999px;padding:7px 12px;font:800 14px inherit;font-family:inherit;cursor:pointer;background:' + (lim === v ? '#7c3aed;color:#fff' : '#f1f5f9;color:#1e1b4b') + '">' + t + '</button>';
  return '<div style="margin-top:12px;background:#faf5ff;border-radius:20px;padding:12px 14px">' +
    '<b style="font-size:18px">📈 Progress</b><div style="font-size:13px;color:#6b7280;font-weight:700">Quiz answers right, per subject (this child, this phone)</div>' +
    (rows.length ? rows.map(bar).join('') : '<p style="margin:8px 0;font-weight:700;color:#6b7280">No quizzes yet.</p>') +
    (weak.length ? '<div style="margin-top:6px;background:#fff7ed;border-radius:14px;padding:8px 10px;font-weight:700;font-size:14px;color:#9a3412">🎯 Needs practice: ' + weak.join(', ') + '<br><small>The owl’s daily plan gives these first.</small></div>' : '') +
    '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px;text-align:center">' +
    [['📖', stories, 'stories'], ['🔤', words, 'sight words'], ['✖️', tables, 'tables'], ['⏱️', today + 'm', 'today']].map((x) => '<div style="background:#fff;border-radius:14px;padding:6px 2px"><div style="font-size:20px">' + x[0] + '</div><b style="font-size:17px">' + x[1] + '</b><div style="font-size:11px;color:#6b7280;font-weight:800">' + x[2] + '</div></div>').join('') + '</div>' +
    '<div style="margin-top:12px"><b>⏱️ Daily play time limit</b><div style="font-size:13px;color:#6b7280;font-weight:700">After this, the app shows “Time for a break”. A grown-up can add 15 minutes.</div>' +
    '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">' + chip(0, 'Off') + chip(30, '30 min') + chip(45, '45 min') + chip(60, '1 hour') + chip(90, '1½ hours') + '</div></div></div>';
}
/** A grown-up can switch off online games with friends for this child (Play Families: adults manage social features). */
function kqFriendsOff() { try { return localStorage.getItem('kq_friends_off') === '1'; } catch (e) { return false; } }
function kqOpenParents() {
  kqParentGate(function () {
    const old = document.getElementById('kqParents'); if (old) old.remove();
    const muted = (() => { try { return localStorage.getItem('kq_muted') === '1'; } catch (e) { return false; } })();
    const w = document.createElement('div'); w.id = 'kqParents'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.style.cssText = 'position:fixed;inset:0;z-index:2147483645;background:rgba(15,10,40,.55);display:flex;align-items:flex-end;justify-content:center;font-family:"Baloo 2",system-ui,sans-serif';
    const btn = (id, ic, t, sub, bg) => '<button type="button" data-a="' + id + '" style="display:flex;align-items:center;gap:12px;width:100%;min-height:64px;border:none;border-radius:20px;padding:10px 14px;margin-top:10px;background:' + bg + ';color:#1e1b4b;font-family:inherit;text-align:left;cursor:pointer"><span style="font-size:30px">' + ic + '</span><span style="flex:1"><b style="font-size:18px;display:block;line-height:1.1">' + t + '</b><small style="color:#4b5563;font-weight:700">' + sub + '</small></span><span style="font-size:20px;color:#6b7280">›</span></button>';
    w.innerHTML = '<div style="background:#fff;color:#1e1b4b;border-radius:28px 28px 0 0;padding:18px 16px max(18px,env(safe-area-inset-bottom));width:100%;max-width:560px;max-height:92vh;overflow-y:auto">' +
      '<div style="display:flex;align-items:center;gap:10px"><span style="font-size:36px">👨‍👩‍👧</span><h2 style="margin:0;flex:1;font-size:24px">For parents</h2><button type="button" data-a="close" aria-label="Close" style="width:44px;height:44px;border-radius:50%;border:none;background:#f3f4f6;font-size:20px;cursor:pointer">✕</button></div>' +
      kqParentProgressHtml() +
      (window.KQProfiles ? btn('kids', '👪', 'Children on this phone', 'Add or switch a brother or sister', '#fce7f3') : '') +
      btn('teacher', '🏫', 'Teacher mode', 'Give quizzes and stories to a class, see who finished', '#e0f2fe') +
      btn('share', '📤', 'Share Kids Quiz', 'Tell other parents — opens your phone’s share menu', '#ede9fe') +
      btn('rate', '⭐', 'Rate us on Google Play', 'Your review helps other families find us', '#fef3c7') +
      btn('youtube', '▶️', 'Kids Quiz on YouTube', 'Quiz videos and stories to watch with your child · subscribe', '#fee2e2') +
      (window.KQReport || (window.KQPlay && KQPlay.openReport) ? btn('report', '📊', 'Weekly progress report', 'Last 7 days: subjects, stories, play time · share on WhatsApp', '#dcfce7') : '') +
      btn('sound', muted ? '🔇' : '🔊', 'Sounds: ' + (muted ? 'off' : 'on'), 'Tap to turn ' + (muted ? 'on' : 'off'), '#e0f2fe') +
      (window.KQPush && KQPush.inApp() ? btn('push', KQPush.off() ? '🔕' : '🔔', 'Notifications: ' + (KQPush.off() ? 'off' : 'on'), 'News, reminders and the weekly report. Tap to turn ' + (KQPush.off() ? 'on' : 'off'), '#fef9c3') : '') +
      btn('friends', kqFriendsOff() ? '🚫' : '👫', 'Play with friends: ' + (kqFriendsOff() ? 'off' : 'on'), 'Online games with friends (no chat). Tap to turn ' + (kqFriendsOff() ? 'on' : 'off') + ' for this child', '#e0f2fe') +
      (window.KQRef ? btn('invite', '🎁', 'Invite a family', 'One tap: send the link to another family on WhatsApp', '#fef3c7') : '') +
      (window.KQTour ? btn('tour', '🧭', 'App tour', 'Switch child, Teacher mode, classes and more', '#ede9fe') : '') +
      (window.KQOnboard && KQOnboard.promise ? btn('promise', '🤝', 'Our promise to parents', 'No chat, no real money, child-safe ads', '#f0fdf4') : '') +
      btn('privacy', '🔒', 'Privacy policy', 'What we collect and why', '#f3f4f6') +
      '<div style="margin-top:14px;background:#f0fdf4;border-radius:18px;padding:12px 14px;font-size:14px;font-weight:600;color:#166534;line-height:1.4">' +
      '✅ Made for children: no chat with strangers, leagues show first names only.<br>✅ Ads are child-safe (rated G) and never personalised.<br>✅ Sharing and links to other apps always ask a grown-up first.</div></div>';
    document.body.appendChild(w);
    w.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]'); if (!b) { if (e.target === w) w.remove(); return; }
      const a = b.dataset.a;
      if (a === 'close') w.remove();
      else if (a === 'share') shareApp();
      else if (a === 'friends') { try { localStorage.setItem('kq_friends_off', kqFriendsOff() ? '0' : '1'); } catch (er) {} w.remove(); kqOpenParents(); }
      else if (a === 'tour') { w.remove(); KQTour.open(); }
      else if (a === 'promise') { w.remove(); KQOnboard.promise(true); }
      else if (a === 'push') { KQPush.setOff(!KQPush.off()); w.remove(); kqOpenParents(); }
      else if (a === 'invite') { w.remove(); KQRef.open(); }
      else if (a === 'rate') rateApp();
      else if (a === 'youtube') openYouTube();
      else if (a === 'report') { w.remove(); if (window.KQReport) KQReport.open(); else KQPlay.openReport(); }
      else if (a === 'kids') { w.remove(); KQProfiles.open(); }
      else if (a === 'teacher') { if (window.KQRole) KQRole.set('teacher'); location.href = (location.pathname.indexOf('/quiz/') >= 0 || location.pathname.indexOf('/stories/') >= 0 ? '../' : '') + 'teacher.html'; }
      else if (a === 'limit') { try { localStorage.setItem('kq_time_limit', b.dataset.v); localStorage.removeItem('kq_time_extra'); } catch (er) {} w.remove(); kqOpenParents(); }
      else if (a === 'privacy') kqOpenExternal('https://mayankkhandelwal1991.github.io/kidsQuiz/privacy_policy.html');
      else if (a === 'sound') { try { localStorage.setItem('kq_muted', muted ? '0' : '1'); } catch (er) {} w.remove(); kqOpenParents(); }
    });
  });
}

/* ============================================
   TEACHER TASKS — a child opened a task from their teacher (kq_task_active);
   when they finish that quiz/story, report it (first name + score).
   ============================================ */
function kqTaskStart(t) { try { localStorage.setItem('kq_task_active', JSON.stringify(t)); } catch (e) {} }
function kqTaskDone(type, ref, lv, score, extra) {   // extra (teacher tests): { a: '1101…' answers, t: seconds }
  let t = null; try { t = JSON.parse(localStorage.getItem('kq_task_active') || 'null'); } catch (e) {}
  if (!t || t.type !== type || t.ref !== ref || (type === 'quiz' && +t.lv !== +lv)) return;
  if (t.preview || (window.KQRole && KQRole.isTeacher())) return;   // teacher preview
  try { if (window.KQEvents) KQEvents.log('homework_finished', 'homework-' + type); } catch (e) {}
  const go = function () {
    try {
      const u = KQ.user(), nm = String(u.name || 'Player').split(' ')[0].slice(0, 14);
      const rec = { n: nm, at: Date.now(), s: String(score == null ? '' : score).slice(0, 12) };
      if (extra && extra.a) rec.a = String(extra.a).slice(0, 40);
      if (extra && extra.t > 0) rec.t = Math.round(extra.t);
      firebase.database().ref('tasks/' + t.code + '/' + t.id + '/done/' + u.key).set(rec)
        .then(function () { try { localStorage.removeItem('kq_task_active'); } catch (e) {} }).catch(function () {});
    } catch (e) {}
  };
  if (window.KQ && KQ.ready) KQ.ready.then(go); else setTimeout(function () { if (window.KQ && KQ.ready) KQ.ready.then(go); }, 2000);
}

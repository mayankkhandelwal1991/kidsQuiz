/* ============================================================================
   kq-leaderboard.js  —  Shared Google Login + Firebase Leaderboards
   ----------------------------------------------------------------------------
   ONE file powers login + leaderboards across ALL three parts of the app:
     • Single-player games   (category: "single")
     • Multiplayer games      (category: "multi")
     • Quiz                    (category: "quiz")

   It is buildless: it injects the Firebase *compat* SDK from the CDN itself,
   so any page only needs a single <script src=".../kq-leaderboard.js"></script>.

   PUBLIC API  (all under window.KQ)
   ---------------------------------------------------------------------------
     KQ.ready                      -> Promise, resolves once Firebase is up
     KQ.user()                     -> { key, name, photo, uid, isGuest }
     KQ.signIn()                   -> Google popup sign-in (optional)
     KQ.signOut()
     KQ.onAuth(fn)                 -> fn(user) whenever auth state changes
     KQ.setNick(name)              -> set a display name for a guest player
     KQ.submit(cat, gameId, score, opts)
                                   -> keep this player's BEST score for a level
                                      opts = { lowerIsBetter:false, meta:{} }
     KQ.addWin(cat, gameId, opts)  -> +1 win (atomic) — for win/lose games
     KQ.addResult(cat, gameId, seat, winner) -> a finished game: win, loss or tie
     KQ.open(cat, gameId, title)   -> go to the full leaderboard PAGE
                                      (leaderboard.html, not a popup)
     KQ.openModal(cat, gameId, title) -> old popup viewer (kept, unused)
     KQ.fetchAll()                 -> every board: {cat:{gameId:{player:row}}}
     KQ.fetchAttempts(userKey)     -> that player's dated attempt history

   Every submit()/addWin() also appends a dated row to
   attempts/<playerKey>/<pushId>  so the leaderboard page can show a
   per-player history. That path needs a Firebase rule — see
   LEADERBOARD rules note in leaderboard.html.

   Set  window.KQ_NO_WIDGET = true  before loading to skip the floating
   login/🏆 widget (used by leaderboard.html and the Olympiad).
     KQ.gameName(gameId)           -> pretty display name for a game id

   CONTEXT
   ---------------------------------------------------------------------------
   A page tells the widget which board its 🏆 button should open by setting,
   before this script runs (or any time after):
        window.KQ_CONTEXT = { category:'single', gameId:'snake', title:'Snake' };
   ========================================================================== */
(function () {
  "use strict";
  if (window.KQ) return; // guard against double-inclusion

  // Directory this script lives in (so we can load siblings like kq-fx.js).
  var SELF_BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, "") : "";
  })();

  /* ----- Firebase project config (same project as the multiplayer game) --- */
  var FIREBASE_CONFIG = {
    apiKey: "AIzaSyB0eMyeIUtCsuMVk-8LtRQs_iwOJV3ksv8",
    authDomain: "kidsgames-3987c.firebaseapp.com",
    databaseURL: "https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "kidsgames-3987c",
    storageBucket: "kidsgames-3987c.appspot.com",
    messagingSenderId: "851797718600",
    appId: "1:851797718600:web:e990b3435751d209228a7d",
    measurementId: "G-3JDMHBXKRK"
  };

  var SDK_VERSION = "10.12.2";
  var CDN = "https://www.gstatic.com/firebasejs/" + SDK_VERSION + "/";

  /* Pretty display names for the built-in games (id = html filename stem).
     Anything not listed is auto-prettified, so NEW games work with no edits. */
  var GAME_NAMES = {
    egg_jump:"Egg Jump", car_race:"Car Race", memory_match:"Memory Match", snake:"Snake",
    whack_mole:"Whack-a-Mole", tic_tac_toe:"Tic Tac Toe", balloon_pop:"Balloon Pop",
    fruit_catch:"Fruit Catch", simon_says:"Copy Cat", quick_math:"Quick Math",
    flappy_bee:"Flappy Bee", brick_breaker:"Brick Breaker", ping_pong:"Ping Pong",
    maze_run:"Maze Run", slide_puzzle:"Slide Puzzle", word_scramble:"Word Scramble",
    rock_paper:"Rock Paper Scissors", odd_one_out:"Odd One Out", color_tap:"Color Tap",
    number_order:"Number Rush", car_race_3d:"Car Race 3D", game_2048:"2048", tetris:"Block Drop",
    piano_tiles:"Piano Tiles", stack_tower:"Stack Tower", bubble_shooter:"Bubble Shooter",
    space_shooter:"Space Shooter", doodle_jump:"Sky Hopper", water_sort:"Juice Sort",
    slingshot:"Sling Blast", connect_four:"Four in a Row", sudoku_mini:"Sudoku Mini",
    reaction_test:"Reaction Test", typing_speed:"Typing Speed", endless_runner_3d:"Jungle Runner 3D",
    block_island_3d:"Block Island 3D", crossy_road_3d:"Lane Hopper 3D", basketball_3d:"Hoops 3D", ball_maze_3d:"Gravity Maze 3D",
    drift_racer_3d:"Neon Drift 3D", platform_runner:"Platform Runner", neon_lane_dash:"Neon Lane Dash",
    target_gallery:"Target Gallery", feed_monster:"Feed the Monster", ant_attack:"Ant Attack", cricket_superover:"Super Over Cricket",
    word_search:"Word Search", spelling_bee:"Spelling Bee", hangman:"Balloon Rescue",
    missing_letter:"Letter Fun", word_match:"Word Match", rhyme_time:"Word Wizard",
    first_letter_find:"First Letter Find", category_sort:"Category Sort", word_ladder:"Word Ladder", word_scramble:"Word Scramble", sentence_builder:"Sentence Builder", spell_check:"Spell Check", word_join:"Word Join", tug_of_war:"Maths Tug of War", maths_runner_3d:"3D Maths Runner", maths_mines:"Maths Mines", number_maze:"Number Maze", number_path:"Number Path", maths_sudoku:"Maths Sudoku", number_crossword:"Number Crossword", maths_bingo:"Maths Bingo", number_sort:"Number Sort", maths_racer:"Maths Racer", number_catch:"Number Catch", balance_scale:"Balance Scale", fractions:"Fraction Fun", equation_builder:"Equation Builder", place_value:"Place Value", sum_match:"Sum Match", maths_bubbles:"Maths Bubbles", skip_count:"Skip Count", greater_less:"Greater or Less", odd_even:"Odd or Even", tables_battle:"Times Table Battle",
    synonym_match:"Synonym Match", word_builder:"Word Builder", speed_spell:"Speed Spell",
    train_the_robot:"Train the Robot", ai_quiz_master:"AI Quiz Master",
    "tic-tac-toe":"Tic Tac Toe"
  };

  /* ---------------------------------------------------------------- helpers */
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.async = false;
      s.onload = res; s.onerror = function () { rej(new Error("load " + src)); };
      document.head.appendChild(s);
    });
  }
  function loadAll(list) {
    return list.reduce(function (p, src) {
      return p.then(function () { return loadScript(src); });
    }, Promise.resolve());
  }

  // Languages (sticker.js loads it first on most pages)
  if (!window.KQI18n && !document.querySelector('script[src*="i18n.js"]')) { loadScript(SELF_BASE + "../i18n.js?v=06ad2c82").catch(function () {}); }
  // Load the shared sounds + animations module (sits next to this file).
  if (!window.KQFX) { loadScript(SELF_BASE + "kq-fx.js?v=b8f4adcc").catch(function () {}); }
  // End-of-game animations (win / game over / lose) — on every page, even ones with their own sounds.
  if (!window.KQEnd) { loadScript(SELF_BASE + "kq-endfx.js?v=3b917a2e").catch(function () {}); }
  // ⚔️ Challenge a friend + sharing
  if (!window.KQShare) { loadScript(SELF_BASE + "kq-share.js?v=45178ffd").catch(function () {}); }
  // Coins + achievements (switched on/off in the admin console)
  if (!window.KQCoins) { loadScript(SELF_BASE + "kq-coins.js?v=71521b0f").catch(function () {}); }
  // Fun zone: owl shop, daily gift, question of the day, learning path, leagues, weekly report
  if (!window.KQPlay) { loadScript(SELF_BASE + "kq-play.js?v=6daf9be2").catch(function () {}); }
  // Explorer passport: the first visit to each place in the app collects a stamp (explore.js)
  if (!window.KQExplore) { loadScript(SELF_BASE + "../explore.js?v=6a1f669d").catch(function () {}); }
  // Festival events: visiting one of the season's picks ticks it (events.js)
  if (!window.KQFest) { loadScript(SELF_BASE + "../events.js?v=8b9740e2").catch(function () {}); }
  // Google accounts: the same progress on every device (sync.js)
  if (!window.KQSync) { loadScript(SELF_BASE + "../sync.js?v=882a7485").catch(function () {}); }
  function prettify(id) {
    if (GAME_NAMES[id]) return GAME_NAMES[id];
    if (/^maths-/.test(id)) return prettify(id.slice(6)) + " · online";   // multiplayer/maths-duel
    return String(id || "").replace(/[_-]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function guestId() {
    var k = "kq_guest_id", v = null;
    try { v = localStorage.getItem(k); } catch (e) {}
    if (!v) {
      v = "g_" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
      try { localStorage.setItem(k, v); } catch (e) {}
    }
    return v;
  }
  function firstOnly(n) { return String(n || "").trim().split(/\s+/)[0].slice(0, 14); }
  function guestNick() {
    try { return localStorage.getItem("kq_nick") || ""; } catch (e) { return ""; }
  }

  /* --------------------------------------------------------------- KQ state */
  var db = null, auth = null;
  var authUser = null;                 // firebase user, or null
  var authCbs = [];
  var readyResolve, ready = new Promise(function (r) { readyResolve = r; });
  /* Phone clocks can be wrong (a child's tablet set to 25 Dec showed in admin -> Players
     as "active 25 Dec"). Firebase tells how far this phone's clock is from the server's;
     times we save ourselves (sessions, the day of play time and stats) use server time.
     SRV_OFF stays null until Firebase has answered. */
  var SRV_OFF = null;
  function srvNow() { return Date.now() + (SRV_OFF || 0); }
  ready.then(function () { try { if (db) db.ref(".info/serverTimeOffset").on("value", function (sn) { SRV_OFF = +sn.val() || 0; }); } catch (e) {} });

  /* Child profiles on a Google account (profiles.js): the child who first used the
     account plays as the uid; brothers/sisters as "<uid>_<sfx>", with their own name. */
  function googleChild(uid) {
    try {
      var id = localStorage.getItem("kq_profile_active"), ps = JSON.parse(localStorage.getItem("kq_profiles") || "[]");
      for (var i = 0; i < ps.length; i++) if (ps[i].id === id && ps[i].acct === uid) return ps[i];
    } catch (e) {}
    return null;
  }
  function currentUser() {
    if (authUser) {
      var ch = googleChild(authUser.uid);
      return {
        key: ch && ch.sfx ? authUser.uid + "_" + ch.sfx : authUser.uid,
        uid: authUser.uid,
        child: ch ? (ch.sfx || "main") : null,
        // Children's app: only a first name is ever shown or published, never the full Google name.
        name: (ch && ch.name) || firstOnly(authUser.displayName) || "Player",
        accountName: authUser.displayName || "",   // the Google account itself (kept in kq_cached_auth)
        photo: ch && ch.sfx ? "" : (authUser.photoURL || ""),
        email: authUser.email || "",
        isGuest: false
      };
    }
    return {
      key: guestId(),
      uid: null,
      name: guestNick() || "Guest",
      photo: "",
      isGuest: true
    };
  }

  function notifyAuth() {
    var u = currentUser();
    authCbs.forEach(function (fn) { try { fn(u); } catch (e) {} });
    renderWidget();
  }

  /* ------------------------------------------------------------- bootstrap
     Some pages (e.g. the multiplayer game) already load the Firebase compat
     SDK and even call initializeApp themselves. We must NOT load duplicate
     copies or re-initialize, or Firebase throws. So: load only the pieces
     that are missing, and reuse any app that already exists. */
  function ensureSDK() {
    var need = [];
    if (typeof window.firebase === "undefined" || !firebase.initializeApp) {
      need.push(CDN + "firebase-app-compat.js");
    }
    return loadAll(need).then(function () {
      var extra = [];
      if (!firebase.database) extra.push(CDN + "firebase-database-compat.js");
      if (!firebase.auth) extra.push(CDN + "firebase-auth-compat.js");
      return loadAll(extra);
    });
  }

  ensureSDK().then(function () {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    db = firebase.database();
    try { auth = firebase.auth(); } catch (e) { auth = null; }
    if (auth) {
      // IMPORTANT: `ready` must not resolve until we actually know the auth
      // state. Firebase reports null->real-user asynchronously, and until the
      // first callback fires `currentUser()` falls back to a *guest*. If we
      // resolved `ready` (or let onAuth fire) before this point, callers would
      // mistake a logged-in user for a guest and route them to the sign-in
      // page. So we resolve `ready` from inside the first auth callback.
      var firstAuth = false;

      // (1) Force LOCAL persistence so a completed Google login SURVIVES the
      //     reloads/redirects the app does between quiz2.html and quiz-home.html.
      //     Without this, some browsers drop the session on the next page load
      //     and the two pages bounce the user back and forth forever.
      var persistReady = auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
        .catch(function (e) { console.warn("[KQ] setPersistence failed:", e); });

      // (2) THE reload-loop fix: after a signInWithRedirect() the browser comes
      //     back to this page and Firebase has a PENDING result that must be
      //     collected with getRedirectResult(). The previous version never
      //     called it, so on mobile / when popups are blocked the redirect
      //     login never "landed": onAuthStateChanged stayed null, the gate
      //     showed again, the user tapped Sign in, redirected again… endlessly.
      persistReady.then(function () {
        return auth.getRedirectResult();
      }).then(function (result) {
        // Success: clear the redirect-in-progress guard. onAuthStateChanged
        // below will fire with the user and routing sends them home.
        try { sessionStorage.removeItem("kq_redirecting"); } catch (e) {}
        if (result && result.user) {
          try { sessionStorage.removeItem("kq_redirect_failed"); } catch (e) {}
        } else {
          // Came back from a redirect we started, but with no user -> the
          // browser (in-app webview / partitioned storage) blocked it. Flag it
          // so signIn() shows a clear message instead of redirecting AGAIN.
          var wasRedirecting = false;
          try { wasRedirecting = sessionStorage.getItem("kq_redirecting") === "1"; } catch (e) {}
          if (wasRedirecting) {
            try { sessionStorage.setItem("kq_redirect_failed", "1"); } catch (e) {}
          }
        }
      }).catch(function (e) {
        console.warn("[KQ] getRedirectResult failed:", e);
        try {
          if (sessionStorage.getItem("kq_redirecting") === "1") {
            sessionStorage.setItem("kq_redirect_failed", "1");
          }
          sessionStorage.removeItem("kq_redirecting");
        } catch (x) {}
      }).then(function () {
        // (3) Only NOW start listening for auth state — after the redirect
        //     result (if any) has been folded in, so the very first callback
        //     already reflects the just-completed Google login.
        auth.onAuthStateChanged(function (u) {
          authUser = u || null;
          // Persist Google name as the guest nick fallback too (nice for quiz).
          // Only when the child has no name yet: kq_nick is the playing child's own name
          // (child profiles / rename), never to be overwritten by the account's name.
          if (u && u.displayName) { try { if (!localStorage.getItem("kq_nick")) localStorage.setItem("kq_nick", firstOnly(u.displayName)); } catch (e) {} }
          if (!firstAuth) { firstAuth = true; readyResolve(); }
          notifyAuth();
        });
      });

      // If the auth callback never arrives (offline/blocked), don't hang forever.
      setTimeout(function () {
        if (!firstAuth) { firstAuth = true; readyResolve(); notifyAuth(); }
      }, 6000);
    } else {
      readyResolve();
      notifyAuth();
    }
    injectWidget();
  }).catch(function (e) {
    console.warn("[KQ] Firebase failed to load:", e);
    readyResolve(); // resolve anyway so games never hang
    injectWidget(); // still show login widget shell (will just log errors)
  });

  /* -------------------------------------------------------- submit / read  */
  function playerRef(cat, gameId) {
    var u = currentUser();
    return db.ref("leaderboards/" + cat + "/" + gameId + "/" + u.key);
  }

  /* Append one dated attempt to attempts/<player>. Fire-and-forget: if the
     Firebase rules don't allow it yet, the best-score board still works. */
  /* ---- play time: each attempt carries how long it took (seconds) ----
     Measured from KQ.markStart() (called when a game/quiz starts), or from
     page load / the previous attempt when a game doesn't call it. */
  var playStart = Date.now(), hiddenMs = 0, hiddenAt = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) hiddenAt = Date.now(); else if (hiddenAt) { hiddenMs += Date.now() - hiddenAt; hiddenAt = 0; }
  });
  function markStart() { playStart = Date.now(); hiddenMs = 0; }
  function takeDuration() {
    var d = Math.round((Date.now() - playStart - hiddenMs) / 1000);
    markStart();
    return Math.max(1, Math.min(3600, d));
  }

  function logAttempt(cat, gameId, score, extra) {
    try {
      if (!db) return;
      var u = currentUser();
      var ctx = window.KQ_CONTEXT;
      var row = {
        cat: cat, gameId: String(gameId), score: Number(score) || 0,
        name: u.name, at: firebase.database.ServerValue.TIMESTAMP,
        dur: (extra && extra.dur) || takeDuration()
      };
      if (ctx && ctx.gameId === gameId && ctx.title) row.title = String(ctx.title).slice(0, 80);
      if (CC) row.cc = CC;
      // Coins for finishing (multiplayer is paid at match end in multiplayer/common/ads.js)
      if (cat !== "multi" && !(extra && extra.result)) { try { if (window.KQCoins) KQCoins.earn(cat, gameId); } catch (e) {} }
      if (extra) for (var k in extra) if (extra[k] != null) row[k] = extra[k];
      db.ref("attempts/" + u.key).push(row).catch(function () {});
    } catch (e) {}
  }

  /* ---- Player's country (ISO code like "IN") — found on the device only ----
     Android app: SIM / network / phone setting (Android.getCountry).
     Otherwise: the device time zone (Asia/Kolkata -> IN), then the language
     region (en-IN -> IN). No IP lookup, nothing sent to other services. */
  var TZ_CC = {
    "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Karachi": "PK", "Asia/Dhaka": "BD", "Asia/Kathmandu": "NP", "Asia/Katmandu": "NP",
    "Asia/Colombo": "LK", "Asia/Thimphu": "BT", "Indian/Maldives": "MV", "Asia/Kabul": "AF", "Asia/Dubai": "AE", "Asia/Muscat": "OM",
    "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW", "Asia/Bahrain": "BH", "Asia/Tehran": "IR", "Asia/Baghdad": "IQ",
    "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Jakarta": "ID", "Asia/Makassar": "ID", "Asia/Manila": "PH", "Asia/Bangkok": "TH",
    "Asia/Ho_Chi_Minh": "VN", "Asia/Saigon": "VN", "Asia/Yangon": "MM", "Asia/Hong_Kong": "HK", "Asia/Shanghai": "CN", "Asia/Taipei": "TW",
    "Asia/Tokyo": "JP", "Asia/Seoul": "KR", "Asia/Jerusalem": "IL", "Europe/Istanbul": "TR", "Europe/London": "GB", "Europe/Dublin": "IE",
    "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL", "Europe/Brussels": "BE",
    "Europe/Zurich": "CH", "Europe/Vienna": "AT", "Europe/Stockholm": "SE", "Europe/Oslo": "NO", "Europe/Copenhagen": "DK", "Europe/Helsinki": "FI",
    "Europe/Warsaw": "PL", "Europe/Lisbon": "PT", "Europe/Athens": "GR", "Europe/Moscow": "RU", "Europe/Kiev": "UA", "Europe/Kyiv": "UA",
    "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US", "America/Phoenix": "US",
    "America/Anchorage": "US", "Pacific/Honolulu": "US", "America/Detroit": "US", "America/Toronto": "CA", "America/Vancouver": "CA",
    "America/Edmonton": "CA", "America/Winnipeg": "CA", "America/Halifax": "CA", "America/Mexico_City": "MX", "America/Sao_Paulo": "BR",
    "America/Argentina/Buenos_Aires": "AR", "America/Bogota": "CO", "America/Lima": "PE", "America/Santiago": "CL", "America/Port_of_Spain": "TT",
    "America/Guyana": "GY", "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU", "Australia/Perth": "AU",
    "Australia/Adelaide": "AU", "Pacific/Auckland": "NZ", "Pacific/Fiji": "FJ", "Africa/Johannesburg": "ZA", "Africa/Lagos": "NG",
    "Africa/Nairobi": "KE", "Africa/Cairo": "EG", "Africa/Accra": "GH", "Africa/Dar_es_Salaam": "TZ", "Africa/Kampala": "UG", "Indian/Mauritius": "MU"
  };
  var CC = (function () {
    try { if (typeof Android !== "undefined" && Android && typeof Android.getCountry === "function") { var a = String(Android.getCountry() || "").toUpperCase(); if (/^[A-Z]{2}$/.test(a)) return a; } } catch (e) {}
    try { var tz = Intl.DateTimeFormat().resolvedOptions().timeZone; if (TZ_CC[tz]) return TZ_CC[tz]; } catch (e) {}
    try { var ls = navigator.languages || [navigator.language || ""]; for (var i = 0; i < ls.length; i++) { var m = /[-_]([A-Za-z]{2})$/.exec(ls[i] || ""); if (m) return m[1].toUpperCase(); } } catch (e) {}
    return "";
  })();
  function countryCode() { return CC; }

  /* Coins gate before starting a quiz/game/paper/match. Waits (max 4 s) for the
     coins module + wallet so a page that starts right away is still charged;
     if coins are off or not ready, it just starts. */
  function gate(sec, id, start, onCancel) {
    var t0 = Date.now(), done = false;
    var go = function () { if (done) return; done = true; start(); };
    (function wait() {
      if (window.KQCoins && (KQCoins.wallet() || !KQCoins.enabled())) { try { KQCoins.gate(sec, id, function () { if (!done) { done = true; start(); } }, onCancel); } catch (e) { go(); } return; }
      if (Date.now() - t0 > 4000) { go(); return; }
      setTimeout(wait, 100);
    })();
  }

  /* ---- Anonymous usage counters (admin "How the app is used") ----
     stats/<YYYYMMDD>/e/<event> and stats/<YYYYMMDD>/f/<feature> are plain daily totals:
     no player key, no name, no device id. Each write adds exactly 1 (Firebase rules check it). */
  function statDay() { var d = new Date(srvNow()); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0"); }
  function logEvent(name, feature) {
    if (!/^[a-z_]{3,30}$/.test(String(name))) return Promise.resolve();
    return ready.then(function () {
      if (!db) return;
      var day = statDay(), bump = function (path) { return db.ref(path).transaction(function (v) { return (+v || 0) + 1; }).catch(function () {}); };
      var f = String(feature || "").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 40);
      return Promise.all([bump("stats/" + day + "/e/" + name), f.length >= 2 ? bump("stats/" + day + "/f/" + f) : null]);
    }).catch(function () {});
  }
  window.KQEvents = { log: logEvent };
  /* A tapped notification: its link carries #kqn.<id> (admin/push-lib.php), or app 1.0.18+ hands the id
     over (Android.consumePushOpen / window.kqPushOpened). Counted once: stats/<day>/e/push_open and
     stats/<day>/f/push-<id> (admin -> Notifications -> Sent shows the opens). */
  function pushOpened(id) {
    id = String(id || "").toLowerCase();
    if (!/^[a-z0-9_-]{1,35}$/.test(id)) return Promise.resolve();
    try { if (localStorage.getItem("kq_nid_" + id)) return Promise.resolve(); localStorage.setItem("kq_nid_" + id, "1"); } catch (e) {}
    // this child's own list (saved with the visit: admin -> Players -> ▸ shows which ones were opened)
    try { var po = (localStorage.getItem("kq_po") || "").split(",").filter(Boolean).filter(function (x) { return x !== id; }); po.push(id); localStorage.setItem("kq_po", po.slice(-30).join(",")); sesPushedSoon(); } catch (e) {}
    return logEvent("push_open", "push-" + id);
  }
  window.kqPushOpened = pushOpened;
  // quiz-home.html#kqn.<id>[/<page>]: count, then go on to the page (after the count is saved, at most 2 s)
  function pushHash() {
    var m = /^#kqn\.([A-Za-z0-9_-]{1,35})(?:\/([A-Za-z0-9_\-\/.]+(?:\.html)?))?$/.exec(location.hash || "");
    if (!m) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    var to = m[2] && !/\.\./.test(m[2]) ? m[2] : "", went = false, go = function () { if (!went && to) { went = true; location.replace((window.KQ_ROOT || "") + to); } };
    pushOpened(m[1]).then(go, go); setTimeout(go, 2000);
  }
  pushHash(); window.addEventListener("hashchange", pushHash);
  try { if (typeof Android !== "undefined" && Android && typeof Android.consumePushOpen === "function") { var po = Android.consumePushOpen(); if (po) pushOpened(po); } } catch (e) {}
  // one app_open per app session
  try { if (!sessionStorage.getItem("kq_open_logged")) { sessionStorage.setItem("kq_open_logged", "1"); logEvent("app_open", inAndroidApp() ? "open-app" : "open-web"); } } catch (e) {}

  /* One finished game is often sent twice: a new best is saved (…Best, picked up
     by games/ads.js) AND the game calls onGameComplete(score). The same game +
     score again within 10 s is the same finish: no second play, coins or count. */
  var lastSubmit = {};
  function isRepeat(cat, gameId, score) {
    var k = cat + "|" + gameId + "|" + score, now = Date.now(), dup = now - (lastSubmit[k] || 0) < 10000;
    lastSubmit[k] = now;
    return dup;
  }
  function submit(cat, gameId, score, opts) {
    opts = opts || {};
    try { if (localStorage.getItem('kq_role') === 'teacher') return Promise.resolve(false); } catch (e) {}   // teacher preview
    score = Number(score);
    if (!isFinite(score)) return Promise.resolve(false);
    if (isRepeat(cat, gameId, score)) return Promise.resolve(true);
    try {   // what was finished (quiz paper, game, friends game, Olympiad paper)
      var gid = String(gameId || "").split("__")[0];
      if (cat === "quiz") logEvent("quiz_done", "quiz-" + gid);
      else if (cat === "olympiad") logEvent("quiz_done", "olympiad-" + gid);
      else if (cat === "multi") logEvent("game_done", "friends-" + gid);
      else logEvent("game_done", "game-" + gid);
    } catch (e) {}
    return ready.then(function () {
      if (!db) return false;
      var u = currentUser();
      var lower = !!opts.lowerIsBetter;
      logAttempt(cat, gameId, score, { meta: opts.meta || null, lowerIsBetter: lower || null });
      var ref = playerRef(cat, gameId);
      return ref.transaction(function (cur) {
        if (cur && typeof cur.score === "number") {
          var better = lower ? score < cur.score : score > cur.score;
          if (!better) { cur.name = u.name; cur.photo = ""; if (CC) cur.cc = CC; return cur; } // keep best, refresh name
        }
        return {
          name: u.name, photo: "", uid: u.uid || null, guest: u.isGuest,
          score: score, lowerIsBetter: lower, meta: opts.meta || null, cc: CC || null,
          updatedAt: firebase.database.ServerValue.TIMESTAMP
        };
      }).then(function () { return true; }).catch(function (e) {
        console.warn("[KQ] submit failed:", e); return false;
      });
    });
  }

  /* One finished win/lose game: "win", "loss" or "draw". The board row keeps
       score  = wins (all time),  played = games finished (win, loss or tie),
       day / dayWon / dayPlayed = the same for the last day played ("Today" on the leaderboard).
     Rows from before losses were saved have no "played": their wins are the games we know of. */
  function saveResult(cat, gameId, result) {
    return ready.then(function () {
      if (!db) return false;
      var u = currentUser(), won = result === "win" ? 1 : 0, day = statDay();
      logAttempt(cat, gameId, won, { result: result });
      return playerRef(cat, gameId).transaction(function (cur) {
        cur = cur || { name: u.name, photo: "", uid: u.uid || null, guest: u.isGuest, score: 0 };
        cur.name = u.name; cur.photo = ""; if (CC) cur.cc = CC;
        var wins = Number(cur.score) || 0;
        cur.played = Math.max(Number(cur.played) || 0, wins) + 1;
        cur.score = wins + won;
        if (cur.day !== day) { cur.day = day; cur.dayWon = 0; cur.dayPlayed = 0; }
        cur.dayWon = (Number(cur.dayWon) || 0) + won;
        cur.dayPlayed = (Number(cur.dayPlayed) || 0) + 1;
        cur.updatedAt = firebase.database.ServerValue.TIMESTAMP;
        return cur;
      }).then(function () { return true; }).catch(function (e) {
        console.warn("[KQ] save result failed:", e); return false;
      });
    });
  }
  function addWin(cat, gameId) { return saveResult(cat, gameId, "win"); }
  /* End of a multiplayer game, called on every player's phone. seat = this player's
     seat, winner = the winning seat (none or "draw" = tie). Spectators are skipped.
     winner may be a function, for games whose winner arrives just after the status. */
  function addResult(cat, gameId, seat, winner) {
    if (!seat || seat === "spectator") return Promise.resolve(false);
    if (typeof winner === "function") {
      return new Promise(function (ok) { setTimeout(function () { ok(addResult(cat, gameId, seat, winner())); }, 500); });
    }
    return saveResult(cat, gameId, winner === seat ? "win" : (!winner || winner === "draw" || winner === "tie") ? "draw" : "loss");
  }

  function fetchBoard(cat, gameId, limit) {
    limit = limit || 50;
    return ready.then(function () {
      if (!db) return [];
      return db.ref("leaderboards/" + cat + "/" + gameId).once("value").then(function (snap) {
        var rows = [];
        snap.forEach(function (c) {
          var v = c.val() || {};
          rows.push({
            key: c.key, name: firstOnly(v.name) || "Player", photo: "",
            score: Number(v.score) || 0, lowerIsBetter: !!v.lowerIsBetter,
            guest: !!v.guest, updatedAt: v.updatedAt || 0
          });
        });
        var lower = rows.length && rows[0].lowerIsBetter;
        rows.sort(function (a, b) { return lower ? a.score - b.score : b.score - a.score; });
        return rows.slice(0, limit);
      });
    });
  }

  /* The top player of one game board (higher score = better): { key, name, score } or null.
     Kept 10 minutes in this tab, so a game's start screen and game-over screen don't
     read the board again. Games show it to motivate: "Riya: 340 — 85 more to beat!" */
  function topScore(cat, gameId) {
    var ck = "kq_top_" + cat + "_" + gameId;
    try { var c = JSON.parse(sessionStorage.getItem(ck) || "null"); if (c && Date.now() - c.at < 600000) return Promise.resolve(c.top); } catch (e) {}
    return ready.then(function () {
      if (!db) return null;
      return db.ref("leaderboards/" + cat + "/" + gameId).orderByChild("score").limitToLast(1).once("value").then(function (snap) {
        var top = null;
        snap.forEach(function (ch) { var v = ch.val() || {}; if (!v.lowerIsBetter && typeof v.score === "number") top = { key: ch.key, name: firstOnly(v.name) || "Player", score: v.score }; });
        try { sessionStorage.setItem(ck, JSON.stringify({ at: Date.now(), top: top })); } catch (e) {}
        return top;
      });
    }).catch(function () { return null; });
  }

  /* ---- sessions: one per visit (a new one after 30 min idle) ----------
     sessions/<player>/<id> = { start, last, dur (active seconds), pages,
       t: { quiz, single, multi, olympiad, school, act, story, fun, home } seconds per section, name, guest }
     Only visible (foreground) time is counted. */
  var SES_GAP = 30 * 60 * 1000, SES_TICK = 15000, sesPushed = 0;
  /* Section of this page, for "time doing activities" (admin -> Players / Dashboard).
     Everything except "home" is doing something: quiz, games, friends games, Olympiad,
     My School, activities, stories, Fun corner. "home" = home page, menus (the games and
     activities lists), leaderboard, settings and the rest. */
  function section() {
    var p = (location.pathname || "").toLowerCase();
    if (/\/olympiad\//.test(p)) return "olympiad";
    if (/\/multiplayer\//.test(p)) return "multi";
    if (/\/games\/(index\.html)?$/.test(p)) return "home";        // games list = a menu
    if (/\/games\//.test(p)) return "single";
    if (/\/quiz\/|quiz2\.html/.test(p)) return "quiz";
    if (/\/syllabus\//.test(p)) return "school";
    if (/\/activities\/(index\.html)?$/.test(p)) return "home";   // activities list = a menu
    if (/\/activities\//.test(p)) return "act";
    if (/\/stories\//.test(p)) return "story";
    if (/\/fun\.html$/.test(p)) return "fun";
    return "home";
  }
  function sesLoad() { try { return JSON.parse(localStorage.getItem("kq_session") || "null"); } catch (e) { return null; } }
  function sesSave(s) { try { localStorage.setItem("kq_session", JSON.stringify(s)); } catch (e) {} }
  var lastTick = Date.now();
  /* Only time someone is really using the app counts:
     • idle: no touch, tap, key or scroll for 5 min stops the clock (an app or browser window
       left open on a table, or behind other windows on a computer, still counts as "visible");
     • two pages open at once (two windows, a game in a frame) share one session: s.cnt is the
       last moment already counted, so the same minutes are not added twice. */
  var IDLE_MS = 5 * 60 * 1000, lastInput = Date.now();
  function noteInput() {
    var n = Date.now(); if (n - lastInput < 5000) return; lastInput = n;
    try { localStorage.setItem("kq_input", String(n)); } catch (e) {}
  }
  ["pointerdown", "touchstart", "keydown", "wheel", "scroll"].forEach(function (ev) {
    try { window.addEventListener(ev, noteInput, { capture: true, passive: true }); } catch (e) {}
  });
  noteInput();
  function inputAgo(now) {
    var t = lastInput; try { t = Math.max(t, +localStorage.getItem("kq_input") || 0); } catch (e) {}
    return now - t;
  }
  /* The visit is kept per device (kq_session), so it must start again when the player changes:
     adding or switching a child (or signing in / out) carried the running visit, with its start
     time and minutes, over to the new child. s.who = the player the visit belongs to. */
  var sesAuthKnown = false;
  function sesTick(push) {
    var now = Date.now(), s = sesLoad();
    if (s && s.who && sesAuthKnown) { try { if (currentUser().key !== s.who) s = null; } catch (e) {} }
    if (!s || now - s.last > SES_GAP) { s = { id: now.toString(36) + Math.random().toString(36).slice(2, 6), start: now, last: now, act: 0, pages: 0, t: {} }; }
    if (!document.hidden && inputAgo(now) < IDLE_MS) {
      var d = Math.min(SES_TICK * 2, Math.max(0, now - Math.max(lastTick, s.cnt || 0)));
      s.cnt = now;
      s.act += d; var sec = section(); s.t[sec] = (s.t[sec] || 0) + d;
      try {   // today's total play time on this device (home page goal bar)
        var day = new Date().toDateString(), td = JSON.parse(localStorage.getItem("kq_today") || "null");
        if (!td || td.day !== day) td = { day: day, ms: 0 };
        td.ms += d; localStorage.setItem("kq_today", JSON.stringify(td));
      } catch (e) {}
    }
    lastTick = now; s.last = now; sesSave(s);
    if (push || now - sesPushed > 60000) sesPush(s);
    return s;
  }
  /* App version + device of this visit, saved with each session (admin -> Players).
     App 1.0.16+ tells it (Android.getAppInfo); older apps are told apart by the
     bridge functions each version added. Device = model from the WebView user agent. */
  var appDevCache = null;
  function appDev() {
    if (appDevCache) return appDevCache;
    var ua = navigator.userAgent || "", app = "web", dev = "", tv = false, A = null;
    try { A = (typeof Android !== "undefined" && Android) ? Android : null; } catch (e) {}
    var has = function (f) { try { return !!A && typeof A[f] === "function"; } catch (e) { return false; } };
    try {
      if (has("getAppInfo")) {
        var j = JSON.parse(A.getAppInfo() || "{}");
        if (j.vn) app = j.vn + " (" + j.vc + ")";
        if (j.model) dev = ((j.maker && j.model.toLowerCase().indexOf(j.maker.toLowerCase()) !== 0) ? j.maker + " " : "") + j.model + (j.os ? " · Android " + j.os : "");
        tv = !!j.tv;
        // Same fallback as the remote-nav check below (games/kq-leaderboard.js KQTV): some TV
        // boxes report the wrong UI mode here, so also treat "no pointer device at all" as TV.
        if (!tv) { try { tv = matchMedia("(any-pointer: none)").matches; } catch (e2) {} }
      } else if (A || /; wv\)/.test(ua)) {
        app = has("consumeLaunchAction") ? "1.0.15 (17)" : has("speakEx") ? "1.0.14 (16)" : has("getAdNetworks") ? "1.0.13 (15)" :
          has("getCountry") ? "1.0.12 (14)" : has("getAppConfig") ? "1.0.12 (13)" : has("isGoogleSignInReady") ? "1.0.11 (12)" : A ? "1.0.10 or older" : "app (unknown)";
      }
    } catch (e) {}
    if (!dev) {
      var m = ua.match(/Android ([\d.]+)(?:; ([^;)]+?))?(?: Build\/[^;)]*)?(?:;|\))/);
      if (m) { var md = (m[2] || "").trim(); if (md === "K" || md === "wv") md = ""; dev = (md || "Android phone") + " · Android " + m[1]; }
      else dev = /iPad/.test(ua) ? "iPad" : /iPhone/.test(ua) ? "iPhone" : /CrOS/.test(ua) ? "Chromebook" : /Windows/.test(ua) ? "Windows PC" : /Macintosh/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux PC" : "Other";
    }
    if (tv) dev += " · TV";
    appDevCache = { app: app.slice(0, 40), dev: dev.slice(0, 80), tv: tv };
    return appDevCache;
  }
  /* With each visit (admin only): notifications this child opened (kq_po) and the rating
     state of this phone: a = Google's sheet asked, s = it was likely shown (flow over 1.5 s),
     r = tapped "Rate now" -> Play Store (times; Google never says whether a review was written). */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function reviewState() {
    var a = +lsGet("kq_review_last") || 0, sh = +lsGet("kq_review_sheet") || 0, r = +lsGet("kq_review_rated") || 0;
    return a || sh || r ? { a: a, s: sh, r: r } : null;
  }
  function sesPushedSoon() { try { sesPushed = 0; } catch (e) {} }
  function isBot() { return !!navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|whatsapp/i.test(navigator.userAgent || ""); }
  function sesPush(s) {
    try {
      if (!db || !s || window.KQ_NO_SESSION) return;
      if (SRV_OFF === null) return;   // not yet known: the next tick saves it, with the right dates
      if (isBot()) return;            // search engines run the page too: not a player
      var u = currentUser(), t = {};
      // A guest without a name who leaves within seconds (a search visitor on one page, or the app
      // closed before the name question) is not saved: admin Players showed them as "Guest".
      // Saved once they have a name, or after 30 s of use (the next tick).
      if (u.isGuest && !guestNick() && (s.act || 0) < 30000) return;
      Object.keys(s.t || {}).forEach(function (k) { t[k] = Math.round(s.t[k] / 1000); });
      sesPushed = Date.now();
      if (!s.who) { s.who = u.key; sesSave(s); }
      if (s.who !== u.key) return;   // belongs to the player before a switch: the next tick starts a new visit
      // full session detail: admin only (Firebase rules)
      db.ref("sessions/" + u.key + "/" + s.id).set({
        start: s.start + SRV_OFF, last: s.last + SRV_OFF, dur: Math.round(s.act / 1000), pages: s.pages || 1, t: t,
        name: u.name, guest: !!u.isGuest, cc: CC || null, app: appDev().app, dev: appDev().dev,
        po: lsGet("kq_po") || null, rv: reviewState()
      }).catch(function () {});
      // public: only today's total seconds (no times, names or country) for the
      // leaderboard's "time played" — playtime/<player>/<YYYYMMDD> = seconds
      try {
        var td = JSON.parse(localStorage.getItem("kq_today") || "null"), d = new Date(srvNow());
        var day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
        if (td && td.day === new Date().toDateString()) db.ref("playtime/" + u.key + "/" + day).set(Math.min(86400, Math.round(td.ms / 1000))).catch(function () {});
      } catch (e) {}
    } catch (e) {}
  }
  if (!window.KQ_NO_SESSION) {
    (function () {
      var s = sesTick(false); s.pages = (s.pages || 0) + 1; sesSave(s);
      setInterval(function () { sesTick(false); }, SES_TICK);
      document.addEventListener("visibilitychange", function () { if (document.hidden) sesTick(true); else lastTick = Date.now(); });
      window.addEventListener("pagehide", function () { sesTick(true); });
      ready.then(function () { sesAuthKnown = true; sesTick(true); });
    })();
  }

  /* ---- growth: new devices + day-1 / day-7 retention (admin -> Growth) ----
     Child-safe: a random device id made on this device (no name, no email,
     no advertising id), the first day it was seen, where it runs (app or
     web) and which days it was used. Written at most once a day.
       growth/d/<device>/f    first day "YYYYMMDD" (written once)
       growth/d/<device>/t    first time (ms)      (written once)
       growth/d/<device>/s    "app" | "web"        (written once)
       growth/d/<device>/tv   true (TV, only written when true)  (written once)
       growth/d/<device>/days/<YYYYMMDD> = true */
  function growthTick() {
    try {
      if (!db || window.KQ_NO_SESSION) return;
      var d = new Date(), day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      if (localStorage.getItem("kq_dev_day") === day) return;
      var id = localStorage.getItem("kq_dev");
      if (!id || !/^[a-z0-9]{12,24}$/.test(id)) { id = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)).slice(0, 16); localStorage.setItem("kq_dev", id); }
      var ref = db.ref("growth/d/" + id), first = localStorage.getItem("kq_dev_first");
      var inApp = false; try { inApp = typeof Android !== "undefined" && !!Android; } catch (e) {}
      var isTvDev = false; try { isTvDev = inApp && !!appDev().tv; } catch (e) {}
      var w = first ? Promise.resolve() : Promise.all([
        ref.child("f").set(day), ref.child("t").set(Date.now()), ref.child("s").set(inApp ? "app" : "web")
      ].concat(isTvDev ? [ref.child("tv").set(true)] : []))
        .then(function () { localStorage.setItem("kq_dev_first", day); }, function () { localStorage.setItem("kq_dev_first", day); });
      w.then(function () { return ref.child("days/" + day).set(true); })
        .then(function () { localStorage.setItem("kq_dev_day", day); }).catch(function () {});
    } catch (e) {}
  }
  if (!window.KQ_NO_SESSION) ready.then(function () { setTimeout(growthTick, 1500); });

  /* Nodes the database rules refused to read (set by the fetchers below). */
  var denied = {};
  /* All sessions of all players (leaderboard stats). {} if rules block it. */
  /* Daily play time of every player: { player: { YYYYMMDD: seconds } } (public). */
  function fetchPlaytime() {
    return ready.then(function () {
      if (!db) return {};
      return db.ref("playtime").once("value").then(function (snap) { return snap.val() || {}; }).catch(function (e) { denied.playtime = !!(e && /permission/i.test(e.code + " " + e.message)); return {}; });
    });
  }
  function fetchSessions() {
    return ready.then(function () {
      if (!db) return {};
      return db.ref("sessions").once("value").then(function (snap) { return snap.val() || {}; }).catch(function (e) { denied.sessions = !!(e && /permission/i.test(e.code + " " + e.message)); return {}; });
    });
  }
  /* Every player's attempts (leaderboard stats). {} if rules block it. */
  function fetchAllAttempts() {
    return ready.then(function () {
      if (!db) return {};
      return db.ref("attempts").once("value").then(function (snap) { return snap.val() || {}; }).catch(function (e) { denied.attempts = !!(e && /permission/i.test(e.code + " " + e.message)); return {}; });
    });
  }

  /* For pages that show data: fn() is the read. Fails (so the page can say "no internet") when Firebase
     did not load or does not answer, instead of an empty list that looks like "nobody played". */
  function live(fn, ms) {
    return new Promise(function (ok, no) {
      var t = setTimeout(function () { no(new Error("offline")); }, ms || 15000);
      ready.then(function () { if (!db) throw new Error("offline"); return fn(); }).then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); no(e); });
    });
  }

  /* Points for finishing something: the one points system of the app and the admin console.
     Same numbers as PTS in kq-play.js (leagueAdd) and CUP_PTS in admin/users.html. */
  var POINTS = { quiz: 10, single: 5, multi: 8, olympiad: 20 };

  /* Every finished play with its date, as one flat list (newest first per player, saved doubles
     removed). The boards only keep each player's best, so "who played yesterday?" needs this. */
  function fetchPlays() {
    return fetchAllAttempts().then(function (tree) {
      var out = [];
      Object.keys(tree).forEach(function (key) {
        if (key === "g_3xbgurirmp") return;   // our own test guest (made-up scores)
        var rows = Object.keys(tree[key] || {}).map(function (id) { return tree[key][id]; }).filter(function (a) { return a && a.at && a.cat; });
        rows.sort(function (a, b) { return b.at - a.at; });
        dedupeAttempts(rows).forEach(function (a) { out.push({ key: key, name: a.name || "Player", cc: a.cc || "", cat: a.cat, gameId: String(a.gameId), score: Number(a.score) || 0, lower: !!a.lowerIsBetter, meta: a.meta || null, at: a.at }); });
      });
      return out;
    });
  }

  /* Whole leaderboard tree (all categories/boards) — used by leaderboard.html */
  function fetchAll() {
    return ready.then(function () {
      if (!db) return {};
      return db.ref("leaderboards").once("value").then(function (snap) { return snap.val() || {}; });
    });
  }
  /* Older saved doubles (before the isRepeat fix): same game + score within 10 s
     is one play. Rows are newest first; keep the one with the real play time. */
  function dedupeAttempts(rows) {
    var out = [];
    rows.forEach(function (r) {
      var p = out[out.length - 1];
      if (p && p.cat === r.cat && p.gameId === r.gameId && Number(p.score) === Number(r.score) && Math.abs((p.at || 0) - (r.at || 0)) < 10000) {
        if ((r.dur || 0) > (p.dur || 0)) out[out.length - 1] = r;
        return;
      }
      out.push(r);
    });
    return out;
  }
  window.KQDedupeAttempts = dedupeAttempts;
  /* A player's dated attempts, newest first. Empty if rules block it. */
  function fetchAttempts(userKey, limit) {
    return ready.then(function () {
      if (!db || !userKey) return [];
      return db.ref("attempts/" + userKey).orderByChild("at").limitToLast(limit || 300).once("value")
        .then(function (snap) {
          var rows = [];
          snap.forEach(function (c) { var v = c.val(); if (v) { v.id = c.key; rows.push(v); } });
          rows.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
          return dedupeAttempts(rows);
        }).catch(function () { return []; });
    });
  }

  /* ------------------------------------------------------------- auth ops  */
  // True when we're running inside an Android WebView (Google blocks its web
  // OAuth flow here, so we must use a native token instead).
  function isAndroidWebView() {
    var ua = navigator.userAgent || "";
    return /; wv\)/.test(ua) || (/\bAndroid\b/.test(ua) && /\bVersion\/[\d.]+/.test(ua) && /\bChrome\//.test(ua));
  }
  // True when the native app exposes a Google sign-in method for us to call.
  function hasNativeGoogle() {
    try { return typeof Android !== "undefined" && Android && typeof Android.googleSignIn === "function"; }
    catch (e) { return false; }
  }

  // Complete Firebase sign-in using a Google ID token obtained natively.
  // silent = true: the app's automatic sign-in (no alert; caller handles failure).
  function signInWithIdToken(idToken, silent) {
    return ready.then(function () {
      if (!auth || !idToken) return null;
      var cred = firebase.auth.GoogleAuthProvider.credential(idToken);
      return auth.signInWithCredential(cred).then(function (r) { return r.user; })
        .catch(function (e) {
          console.warn("[KQ] signInWithCredential failed:", e);
          if (!silent) alert("Google sign-in failed on this device. Please try again.");
          return null;
        });
    });
  }
  // Android calls this (via evaluateJavascript) after native Google Sign-In.
  window.onGoogleIdToken = function (idToken, silent) { return signInWithIdToken(idToken, silent); };

  /* ---- In-app ad breaks (AdMob interstitial via Android.showAd) ----------
     One shared rule for quizzes, games, Olympiad and multiplayer:
       'complete' -> every 2nd finished quiz/game/paper/match, at most 1 per minute
       'quit'     -> leaving a game/quiz early, at most 1 per 90 s
     Website: nothing here (AdSense Auto ads shows its own page-change ads). */
  var AD_RULES = { everyNCompletions: 2, minGapMs: 60000, quitMinGapMs: 90000, completeDelayMs: 1500 };
  // Admin console -> App settings -> Ads can change these (config/app/ads).
  /* New families get no full-screen ads for their first hours (admin: ads.graceHours, default 24):
     Play stats showed most uninstalls on day 1. Phones that already played before this change
     (an ad counter or saved answers) count as old. The bottom banner is not affected. */
  var FIRST_SEEN = (function () {
    try {
      var f = +localStorage.getItem("kq_first_seen");
      if (!f) { f = (localStorage.getItem("kq_adCounter") || localStorage.getItem("kq_prefs") || localStorage.getItem("kq_lastAdTime")) ? 1 : Date.now(); localStorage.setItem("kq_first_seen", String(f)); }
      return f;
    } catch (e) { return 1; }
  })();
  function adRules() {
    var a = (APP_CFG && APP_CFG.ads) || {};
    var grace = (a.graceHours != null ? Math.max(0, +a.graceHours) : 24) * 3600000;
    return {
      on: a.interstitial !== false && Date.now() - FIRST_SEEN >= grace,
      everyN: Math.max(1, +a.everyN || AD_RULES.everyNCompletions),
      minGapMs: Math.max(0, (a.minGapSec != null ? +a.minGapSec : AD_RULES.minGapMs / 1000) * 1000),
      quit: a.quit !== false,
      quitGapMs: Math.max(0, (a.quitGapSec != null ? +a.quitGapSec : AD_RULES.quitMinGapMs / 1000) * 1000)
    };
  }
  // A finished quiz/game/paper/match ('complete') or leaving early ('quit').
  // finished quizzes / games / papers since the owl last spoke (guide-owl.js on home)
  // Daily 10 (daily-goal.js): things finished today on this phone
  function countToday() { try { var d = new Date().toDateString(), c = JSON.parse(localStorage.getItem("kq_d10") || "null"); if (!c || c.d !== d) c = { d: d, n: 0 }; c.n++; localStorage.setItem("kq_d10", JSON.stringify(c)); } catch (e) {} }
  function todayDone() { try { var c = JSON.parse(localStorage.getItem("kq_d10") || "null"); return c && c.d === new Date().toDateString() ? +c.n || 0 : 0; } catch (e) { return 0; } }
  function countFinish() { try { localStorage.setItem("kq_owl_done", String((parseInt(localStorage.getItem("kq_owl_done"), 10) || 0) + 1)); } catch (e) {} countToday(); funEarn(); setTimeout(function () { askNameHere("finish"); }, 1800); }

  /* A guest who has not given a name yet is asked on any page, not only home (which asks at
     once): at the first finished quiz / game / story (on the result screen, never during play),
     or after 25 s on a page that is not a game. "Later" asks again on a page 2 min on. Same
     rules as home (quiz-shared.js kqAskName): one word, letters only. */
  function askNameHere(why) {
    try {
      var u = currentUser();
      if (!u || !u.isGuest || guestNick() || isBot() || window.top !== window || document.getElementById("kqNameBox")) return;
      try { var ca = JSON.parse(localStorage.getItem("kq_cached_auth") || "null"); if (ca && ca.name && localStorage.getItem("kq_guest_session") !== "1") return; } catch (e) {}   // Google sign-in still loading
      if (/(^|\/)(quiz-home|index)\.html$|\/$/.test(location.pathname) && typeof window.kqAskName === "function") return;   // home asks itself
      if (/\/admin\//.test(location.pathname) || adQuiet) return;
      if (why !== "finish" && /\/games\//.test(location.pathname)) return;   // games: only at the result screen
      if (Date.now() - (+localStorage.getItem("kq_name_later") || 0) < 120000) return;
    } catch (e) { return; }
    var box = document.createElement("div"); box.id = "kqNameBox";
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:rgba(15,10,40,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Baloo 2",system-ui,sans-serif';
    box.innerHTML = '<form style="background:#fff;color:#1e1b4b;border-radius:26px;padding:22px 18px 18px;width:100%;max-width:360px;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center">' +
      '<div style="font-size:42px;line-height:1">🧒</div><div style="font-size:20px;font-weight:900;margin:8px 0 2px">' + (why === "finish" ? "Well done! What’s your name?" : "What’s your name?") + '</div>' +
      '<div style="font-size:13px;color:#6b7280;font-weight:700;margin-bottom:14px">Just your first name or a nickname. It shows on the leaderboard 🏆</div>' +
      '<input name="nm" maxlength="12" autocomplete="nickname" placeholder="Type your name" style="width:100%;box-sizing:border-box;border:2px solid #ddd6fe;border-radius:14px;padding:12px 14px;font-size:17px;font-weight:800;color:#1e1b4b;outline:none;text-align:center;font-family:inherit">' +
      '<div data-err style="color:#dc2626;font-size:12px;font-weight:800;min-height:16px;margin-top:6px"></div>' +
      '<div style="display:flex;gap:8px;margin-top:4px"><button type="button" data-later style="flex:1;border:none;border-radius:14px;padding:12px;font-size:15px;font-weight:900;background:#f1f0fb;color:#4c1d95;cursor:pointer;font-family:inherit">Later</button>' +
      '<button type="submit" style="flex:2;border:none;border-radius:14px;padding:12px;font-size:15px;font-weight:900;color:#fff;background:linear-gradient(135deg,#7c3aed,#4f46e5);box-shadow:0 4px 0 #3730a3;cursor:pointer;font-family:inherit">Let’s go! 🚀</button></div></form>';
    document.body.appendChild(box);
    var form = box.querySelector("form"), input = box.querySelector("input"), err = box.querySelector("[data-err]");
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
    box.querySelector("[data-later]").onclick = function () { try { localStorage.setItem("kq_name_later", String(Date.now())); } catch (e) {} box.remove(); logEvent("name_later"); };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.replace(/\s+/g, " ").trim();
      if (v.length < 2) { err.textContent = "Please type at least 2 letters"; input.focus(); return; }
      if (/[0-9@]/.test(v) || /\s/.test(v) || /[^\p{L}\p{M}'-]/u.test(v)) { err.textContent = "Only your first name or a nickname, letters only"; input.focus(); return; }
      window.KQ.setNick(v.slice(0, 12)); box.remove(); logEvent("name_given", "name-" + (why === "finish" ? "finish" : "page"));
      sesPushedSoon();
    });
  }
  setTimeout(function () { askNameHere("page"); }, 25000);
  /* My fun corner (fun.js / fun.html): every finished quiz, game, story or activity gives
     1 sticker pack + 1 pet food, at most 8 a day; the first one of the day opens the wheel.
     Several calls for one finish (a page that reports twice) within 20 s count once. */
  var funLast = 0, KQ_ROOT = ((document.currentScript && document.currentScript.src) || "").replace(/games\/kq-leaderboard\.js.*$/, "");
  function funEarn() {
    try {
      if (Date.now() - funLast < 20000) return;
      funLast = Date.now();
      var f = JSON.parse(localStorage.getItem("kq_fun") || "{}") || {}, d = statDay();
      if (f.day !== d) { f.day = d; f.today = 0; }
      if ((f.today || 0) >= 8) return;
      f.today = (f.today || 0) + 1; f.packs = (f.packs || 0) + 1; f.food = (f.food || 0) + 1; f.got = (f.got || 0) + 1;
      localStorage.setItem("kq_fun", JSON.stringify(f));
      funToast(f.today === 1 && f.spun !== d);
    } catch (e) {}
  }
  function funToast(wheel) {
    if (window.KQFun && KQFun.earned) { KQFun.earned({ wheel: wheel }); return; }
    setTimeout(function () {
      try {
        var t = document.createElement("div"), em = function (c) { return '<img src="' + KQ_ROOT + 'images/emoji/' + c + '.svg" alt="" style="width:24px;height:24px;vertical-align:-6px">'; };
        t.style.cssText = 'position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(30px);opacity:0;z-index:2147483000;background:#1e1b4b;color:#fff;border-radius:999px;padding:9px 16px;font:800 16px "Baloo 2",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3);transition:all .35s;white-space:nowrap;pointer-events:none';
        t.innerHTML = em("1f381") + " +1 sticker pack &nbsp;" + em("1f34e") + " +1 pet food" + (wheel ? " &nbsp;" + em("1f3a1") + " wheel ready!" : "");
        document.body.appendChild(t);
        requestAnimationFrame(function () { t.style.opacity = "1"; t.style.transform = "translateX(-50%) translateY(0)"; });
        setTimeout(function () { t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 400); }, 3400);
      } catch (e) {}
    }, 900);
  }
  // good: false when the child did poorly (quiz/test score under 70%): no rating question then -
  // a parent asked right after a bad score rates lower. Unknown (games) counts as fine.
  function adBreak(reason, good) {
    if (reason !== "quit") { countFinish(); try { localStorage.setItem("kq_follow_n", String((parseInt(localStorage.getItem("kq_follow_n"), 10) || 0) + 1)); } catch (e) {} }   // follow-us.js
    // the rating sheet waits only when a full-screen ad REALLY showed at this finish
    return adBreakAd(reason, function (adShown) { if (reason !== "quit") { try { maybeAskReview(adShown || good === false, good === true); } catch (e) {} } });
  }
  /* A finished story / rhyme / activity: counts towards the rating sheet, no ad. */
  function finished() { countFinish(); try { maybeAskReview(false); } catch (e) {} }

  /* ---- Native Play rating sheet (Google In-App Review) --------------------
     After N finished quizzes/games (admin: App settings -> Rating, default 3)
     the app shows Google's star-rating sheet inside the app. Not on top of a
     full-screen ad (waits for the next finish), then waits repeatDays before
     asking again. Google also limits how often a person actually sees it. */
  var reviewPending = false, reviewAskedAt = 0;
  // the app calls this when Google's review flow ends. Google never says whether the
  // sheet was really shown (it isn't for people who already rated, over its quota, or in
  // an install that is not from Play). A flow that ends within 1.5 s never showed it
  // (a person needs longer than that to tap stars); then our own small card asks instead.
  // App 1.0.18+ also calls it with "failed" when Google could not start the flow.
  window.onReviewDone = function (how) {
    var quick = reviewAskedAt && Date.now() - reviewAskedAt < 1500;
    logEvent(how === "failed" ? "review_flow_failed" : quick ? "review_sheet_skipped" : "review_flow_done");
    if (!quick && how !== "failed" && reviewAskedAt) try { localStorage.setItem("kq_review_sheet", String(Date.now())); } catch (e) {}
    if ((quick || how === "failed") && reviewAskedAt) rateCard();
    reviewAskedAt = 0;
  };
  /* Our own "Rate us" card when Google's sheet did not show: a plain request (no "do you
     like us?" question first, as Google's rules ask), the Play Store behind the grown-up
     question. Never again after "Rate now"; at most 3 times in all. */
  function rateCard() {
    try {
      if (localStorage.getItem("kq_review_rated") || (+localStorage.getItem("kq_review_cards") || 0) >= 3 || document.getElementById("kqRateCard")) return;
      localStorage.setItem("kq_review_cards", String((+localStorage.getItem("kq_review_cards") || 0) + 1));
      var w = document.createElement("div"); w.id = "kqRateCard";
      w.style.cssText = 'position:fixed;inset:0;z-index:2147483640;background:rgba(15,10,40,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Baloo 2",system-ui,sans-serif';
      w.innerHTML = '<div style="background:#fff;color:#1e1b4b;border-radius:26px;padding:18px;width:100%;max-width:340px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35)">' +
        '<div style="display:inline-block;background:#ede9fe;color:#5b21b6;border-radius:999px;padding:4px 14px;font-weight:800">Please give this to a grown-up</div><div style="font-size:38px;letter-spacing:2px">⭐⭐⭐⭐⭐</div><h3 style="margin:6px 0 2px;font-size:22px">Rate Kids Quiz on Google Play</h3>' +
        '<p style="margin:4px 0 12px;color:#6b7280;font-weight:700">Your stars help other families find free learning for their children.</p>' +
        '<button type="button" data-r="go" style="width:100%;border:none;border-radius:18px;padding:12px;font:800 19px inherit;font-family:inherit;color:#fff;background:linear-gradient(135deg,#f59e0b,#f97316);box-shadow:0 5px 0 #c2410c;cursor:pointer">⭐ Rate now</button>' +
        '<button type="button" data-r="later" style="margin-top:10px;border:none;background:none;color:#6b7280;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;padding:8px">Maybe later</button></div>';
      w.addEventListener("click", function (e) {
        var b = e.target.closest("[data-r]"); if (!b && e.target !== w) return;
        w.remove();
        if (!b || b.getAttribute("data-r") !== "go") { logEvent("review_card_later"); return; }
        logEvent("review_card_rate");
        var open = function () { try { localStorage.setItem("kq_review_rated", String(Date.now())); } catch (x) {} openStore(); };
        if (typeof window.kqParentGate === "function") window.kqParentGate(open); else open();
      });
      document.body.appendChild(w);
      logEvent("review_card_shown");
    } catch (e) {}
  }
  window.kqRateCard = rateCard;
  /* A happy moment: a good quiz score, a win (KQEnd 'win' / a certificate in the last seconds) or a
     play streak of 3 days or more. A parent asked then is glad to rate; never after a lost game. */
  function happyNow() {
    if (window.kqHappyAt && Date.now() - window.kqHappyAt < 15000) return true;
    try { return ((KQCoins.wallet().stats || {}).streak || 0) >= 3 && !(window.kqSadAt && Date.now() - window.kqSadAt < 15000); } catch (e) { return false; }
  }
  function maybeAskReview(adShown, good) {
    if (typeof Android === "undefined" || !Android || typeof Android.requestReview !== "function") return;
    var r = (APP_CFG && APP_CFG.rating) || {};
    if (r.enabled === false) return;
    var afterN = Math.max(1, +r.afterN || 3), repeatDays = r.repeatDays != null ? Math.max(0, +r.repeatDays) : 30;
    var n = (+(localStorage.getItem("kq_review_n") || 0)) + 1;
    localStorage.setItem("kq_review_n", n);
    var last = +(localStorage.getItem("kq_review_last") || 0);
    if (n < afterN || adShown || reviewPending) return;
    if (last && Date.now() - last < repeatDays * 86400000) return;
    reviewPending = true;
    // after the result screen + animation; only counts as "asked" if the child is
    // still here (leaving the page cancels it, and the next finish tries again)
    setTimeout(function () {
      reviewPending = false;
      if (document.hidden || document.getElementById("kqGateBox")) return;
      if (!good && !happyNow()) return;   // not now: the next finish tries again
      localStorage.setItem("kq_review_n", 0);
      localStorage.setItem("kq_review_last", Date.now());
      logEvent("review_asked");
      reviewAskedAt = Date.now();
      try { Android.requestReview(); } catch (e) {}
    }, 2500);
  }

  /* ---- Quiet while a full-screen ad is on screen ----
     Web audio, the browser voice, the app voice and <audio>/<video> all stop when
     an ad opens and come back when it closes (window.onAdClosed, or the page being
     shown again). New sounds made meanwhile stay silent. */
  var adQuiet = false, adCtxs = [], adMedia = [], adQuietTimer = null;
  (function patchAudio() {
    try {
      var AN = window.AudioNode && AudioNode.prototype, conn = AN && AN.connect;
      if (conn && !conn.__kq) {
        AN.connect = function () {
          var c = this.context;
          if (c && adCtxs.indexOf(c) < 0) adCtxs.push(c);
          if (adQuiet && c && c.state === "running") { c.__kqAd = true; try { c.suspend(); } catch (e) {} }
          return conn.apply(this, arguments);
        };
        AN.connect.__kq = true;
      }
    } catch (e) {}
    try {
      var ss = window.speechSynthesis, sp = ss && ss.speak;
      if (sp && !sp.__kq) { ss.speak = function (u) { if (adQuiet) return; return sp.call(ss, u); }; ss.speak.__kq = true; }
    } catch (e) {}
    try {   // the app voice (when the bridge lets us wrap it)
      if (typeof Android !== "undefined" && Android && typeof Android.speak === "function" && !Android.speak.__kq) {
        var as = Android.speak;
        var w = function (t, l) { if (adQuiet) return; return as.call(Android, t, l); }; w.__kq = true;
        Android.speak = w;
      }
    } catch (e) {}
    try {
      var MP = window.HTMLMediaElement && HTMLMediaElement.prototype, pl = MP && MP.play;
      if (pl && !pl.__kq) {
        MP.play = function () { if (adQuiet) { if (adMedia.indexOf(this) < 0) adMedia.push(this); return Promise.resolve(); } return pl.apply(this, arguments); };
        MP.play.__kq = true;
      }
    } catch (e) {}
  })();
  function setAdQuiet(on) {
    if (on === adQuiet) return;
    adQuiet = on;
    clearTimeout(adQuietTimer);
    if (on) {
      adCtxs.forEach(function (c) { if (c.state === "running") { c.__kqAd = true; try { c.suspend(); } catch (e) {} } });
      try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
      try { if (typeof Android !== "undefined" && Android.stopSpeaking) Android.stopSpeaking(); } catch (e) {}
      try { document.querySelectorAll("audio,video").forEach(function (m) { if (!m.paused) { m.pause(); if (adMedia.indexOf(m) < 0) adMedia.push(m); } }); } catch (e) {}
      // the ad closing is reported by the app; this only stops sound being lost forever
      adQuietTimer = setTimeout(function () { setAdQuiet(false); }, 90000);
      var prev = window.onAdClosed;
      window.onAdClosed = function (t) { window.onAdClosed = prev; setAdQuiet(false); try { if (prev) prev(t); } catch (e) {} };
    } else {
      adCtxs.forEach(function (c) { if (c.__kqAd) { c.__kqAd = false; try { c.resume(); } catch (e) {} } });
      var m = adMedia; adMedia = [];
      m.forEach(function (x) { try { var r = x.play(); if (r && r.catch) r.catch(function () {}); } catch (e) {} });
    }
  }
  // the page coming back after being hidden also means the ad is gone
  document.addEventListener("visibilitychange", function () { if (!document.hidden && adQuiet) setTimeout(function () { setAdQuiet(false); }, 400); });

  /* ---- ad counts per player and day (admin -> 📺 Ads & coins) ----------
     wallets/<player>/ads/<YYYYMMDD>/<kind> += 1  (inside the coin wallet, so
     the existing wallet rule covers it; numbers only, nothing about the child).
       req    an ad was asked from the app        shown  one was ready and shown
       ask    "You need coins" popup seen         click  "Watch an ad & play" tapped
       got    ...and an ad came                   none   ...no ad ready, played free
       no     "Not now" tapped                                                   */
  var AD_KINDS = { req: 1, shown: 1, ask: 1, click: 1, got: 1, none: 1, no: 1 };
  function adLog(kind) {
    try {
      if (!AD_KINDS[kind] || !db || !firebase.database.ServerValue) return;
      if (localStorage.getItem("kq_role") === "teacher") return;
      var u = currentUser(); if (!u || !u.key) return;
      var d = new Date(), day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      db.ref("wallets/" + u.key + "/ads/" + day + "/" + kind).set(firebase.database.ServerValue.increment(1)).catch(function () {});
    } catch (e) {}
  }
  /* Ask the app for an ad and count it. Returns what the app answered
     (false = no ad was ready; older apps answer nothing = shown). */
  function showAdCounted(type) {
    var shown;
    adLog("req");
    try { shown = Android.showAd(type || "interstitial"); } catch (e) { shown = false; }
    if (shown !== false) adLog("shown");
    return shown;
  }

  function adBreakAd(reason, after) {
    var done = function (v) { if (after) { try { after(v); } catch (e) {} after = null; } };
    try {
      if (typeof Android === "undefined" || !Android || typeof Android.showAd !== "function") { done(false); return false; }
      var rule = adRules(); if (!rule.on) { done(false); return false; }
      var now = Date.now(), last = +(localStorage.getItem("kq_lastAdTime") || 0), n = null;
      if (reason === "quit") {
        if (!rule.quit || now - last < rule.quitGapMs) { done(false); return false; }
      } else {
        n = (+(localStorage.getItem("kq_adCounter") || 0)) + 1;
        localStorage.setItem("kq_adCounter", n);
        if (n % rule.everyN !== 0 || now - last < rule.minGapMs) { done(false); return false; }
      }
      localStorage.setItem("kq_lastAdTime", now);
      setTimeout(function () {
        var shown;
        shown = showAdCounted("interstitial");
        if (shown !== false) setAdQuiet(true);
        done(shown !== false);
        // The app answers false when no ad was ready (it starts loading one).
        // Then this break doesn't count: the next finished game tries again.
        // (Older app versions return nothing - treated as shown.)
        if (shown === false) {
          try {
            localStorage.setItem("kq_lastAdTime", last);
            if (n != null) localStorage.setItem("kq_adCounter", n - 1);
          } catch (e) {}
        }
      }, reason === "quit" ? 0 : AD_RULES.completeDelayMs);
      return true;
    } catch (e) { done(false); return false; }
  }

  /* ---- App settings from the admin console (config/app in Firebase) -------
     Read instantly from the app's saved copy (Android.getAppConfig) or this
     browser's last copy, then refreshed from Firebase. The app also pushes a
     fresh copy with window.onAppConfig(cfg). */
  var APP_CFG = (function () {
    var c = null;
    try { if (typeof Android !== "undefined" && Android && typeof Android.getAppConfig === "function") c = JSON.parse(Android.getAppConfig() || "null"); } catch (e) {}
    if (!c || !Object.keys(c).length) { try { c = JSON.parse(localStorage.getItem("kq_app_config") || "null"); } catch (e) {} }
    return c || {};
  })();
  var cfgCbs = [];
  function setAppConfig(c) {
    APP_CFG = (c && typeof c === "object") ? c : {};
    try { localStorage.setItem("kq_app_config", JSON.stringify(APP_CFG)); } catch (e) {}
    cfgCbs.forEach(function (f) { try { f(APP_CFG); } catch (e) {} });
    try { renderWidget(); } catch (e) {}
  }
  window.onAppConfig = setAppConfig;
  ready.then(function () {
    if (db) db.ref("config/app").once("value").then(function (snap) { setAppConfig(snap.val() || {}); }).catch(function () {});
  });
  function inAndroidApp() { try { return typeof Android !== "undefined" && !!Android; } catch (e) { return false; } }

  /* ---- Update popup for OLD app versions -------------------------------------
     Apps before version code 13 (e.g. 1.0.9) have no update check of their own,
     so the page shows it: admin console -> App settings -> App update ->
     "Update is mandatory". Newer apps (they have Android.getAppConfig) do it
     natively with Google Play's update screen, so they are skipped here. */
  function oldAndroidApp() { try { return inAndroidApp() && typeof Android.getAppConfig !== "function"; } catch (e) { return false; } }
  function openStore() {
    // Old apps open https://play.google.com links INSIDE the WebView (Google then
    // redirects to intent://, which they can't handle). Android.rateApp() opens our
    // listing in the Play Store app itself (market://details, the Rate button's bridge).
    try { if (typeof Android.rateApp === "function") { Android.rateApp(); return; } } catch (e) {}
    try { if (typeof Android.openUrl === "function") { Android.openUrl("market://details?id=com.mk.kidsquiz"); return; } } catch (e) {}
    location.href = "market://details?id=com.mk.kidsquiz";
  }
  function webUpdatePopup(c) {
    var u = c && c.update;
    if (!u || !u.mandatory || !oldAndroidApp()) return;
    if (u.minVersionCode > 0 && u.minVersionCode <= 12) return;          // these old apps are codes 10-12: a minimum at or below that means "they are fine"
    if (document.getElementById("kqUpdate")) return;
    var show = function () {
      if (document.getElementById("kqUpdate") || !document.body) return;
      var o = document.createElement("div"); o.id = "kqUpdate";
      o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
      o.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:20px;font-family:'Baloo 2',system-ui,sans-serif";
      o.innerHTML = '<div style="background:#fff;border-radius:26px;max-width:360px;width:100%;padding:26px 22px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)">' +
        '<div style="font-size:64px;line-height:1">🚀</div>' +
        '<h2 style="margin:10px 0 6px;color:#1e1b4b;font-size:26px">Update needed</h2>' +
        '<p style="margin:0 0 18px;color:#475569;font-size:17px;line-height:1.4"></p>' +
        '<button type="button" style="border:0;border-radius:999px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font:800 20px \'Baloo 2\',system-ui,sans-serif;padding:14px 34px;cursor:pointer;box-shadow:0 6px 0 #15803d">⬇ Update now</button></div>';
      o.querySelector("p").textContent = u.message || "A new version of Kids Quiz is ready with new games and fixes. Please update to keep playing.";
      o.querySelector("button").onclick = openStore;
      o.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
      document.body.appendChild(o);
    };
    if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
  }
  cfgCbs.push(webUpdatePopup);
  webUpdatePopup(APP_CFG);
  // old apps: read the setting straight away (public REST read), without waiting for sign-in
  if (oldAndroidApp() && window.fetch) {
    fetch(FIREBASE_CONFIG.databaseURL.replace(/\/$/, "") + "/config/app.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (c) { if (c && typeof c === "object") setAppConfig(c); })
      .catch(function () {});
  }

  /* The Android app's own login (native login screen), or null on the website /
     older app builds: { mode: 'google'|'guest'|'', name, email, photo, idToken }.
     idToken is '' when it's too old: ask the app with Android.refreshGoogleToken(). */
  function appSession() {
    try {
      if (typeof Android === "undefined" || !Android || typeof Android.getAuthSession !== "function") return null;
      var s = JSON.parse(Android.getAuthSession() || "null");
      return s && typeof s === "object" ? s : null;
    } catch (e) { return null; }
  }

  function signIn() {
    return ready.then(function () {
      // Inside the Android app: hand off to native Google Sign-In. The app
      // then calls window.onGoogleIdToken('<idToken>') to finish the login.
      if (hasNativeGoogle()) {
        try { Android.googleSignIn(); return null; } catch (e) { console.warn("[KQ] native googleSignIn() threw:", e); }
      }
      if (!auth) { alert("Login is unavailable right now."); return null; }

      // If a previous redirect attempt already came back empty (blocked by an
      // in-app webview or partitioned storage), do NOT silently redirect again
      // — that is exactly what caused the endless reload. Tell the user once.
      var redirectFailed = false;
      try { redirectFailed = sessionStorage.getItem("kq_redirect_failed") === "1"; } catch (e) {}
      if (redirectFailed) {
        try { sessionStorage.removeItem("kq_redirect_failed"); } catch (e) {}
        alert("Google sign-in couldn't complete in this browser. Try opening the app in Chrome, or use \"Continue as Guest\".");
        return null;
      }

      // Real browsers: normal Google popup (with a ONE-SHOT redirect fallback).
      var provider = new firebase.auth.GoogleAuthProvider();
      return auth.signInWithPopup(provider).then(function (r) {
        return r.user;
      }).catch(function (e) {
        console.warn("[KQ] signIn failed:", e);
        var canRedirect = e && (e.code === "auth/popup-blocked" ||
          e.code === "auth/cancelled-popup-request" ||
          e.code === "auth/operation-not-supported-in-this-environment");
        if (canRedirect) {
          try {
            // Mark that a redirect is in flight so getRedirectResult() on the
            // way back knows whether an empty result means "blocked" (and must
            // NOT auto-redirect a second time).
            sessionStorage.setItem("kq_redirecting", "1");
          } catch (x) {}
          try {
            auth.signInWithRedirect(new firebase.auth.GoogleAuthProvider());
            return null; // page navigates away to Google now
          } catch (x2) {
            try { sessionStorage.removeItem("kq_redirecting"); } catch (x3) {}
          }
        }
        var disallowed = e && (e.code === "auth/operation-not-supported-in-this-environment" ||
          /disallowed_useragent/i.test(e.message || ""));
        if (disallowed || isAndroidWebView()) {
          alert("Google sign-in isn't allowed inside the app's browser view. Please update the app so it can sign you in.");
        } else if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
          alert("Google sign-in failed. Make sure Google is enabled in Firebase Auth and this domain is authorized.");
        }
        return null;
      });
    });
  }
  // opts.webOnly: sign out of Firebase here but keep the app's login
  // (used when the app's account changed and the page must switch to it).
  function signOut(opts) {
    try {
      if (!(opts && opts.webOnly) && typeof Android !== "undefined" && Android && typeof Android.googleSignOut === "function") {
        Android.googleSignOut();
      }
    } catch (e) {}
    return ready.then(function () { return auth ? auth.signOut() : null; });
  }

  /* =====================================================================  UI
     Floating widget  (login button / avatar)  +  🏆 leaderboard button
     +  a full-screen leaderboard viewer modal.
     Everything is Shadow-DOM-free but heavily namespaced (kqlb-) to avoid
     clashing with each game's own CSS.
  ===================================================================== */
  var STYLE = "\
.kqlb-fab{position:fixed;top:10px;right:10px;z-index:2147483000;display:flex;gap:6px;align-items:center;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}\
.kqlb-fab.kqlb-multi{right:60px}\
.kqlb-fab.kqlb-multi .kqlb-trophy,.kqlb-fab.kqlb-multi .kqlb-nm{display:none}\
.kqlb-fab.kqlb-multi .kqlb-user{padding:3px;max-width:none}\
.kqlb-fab *{box-sizing:border-box}\
.kqlb-btn{border:none;border-radius:999px;cursor:pointer;font-weight:800;font-size:12px;padding:7px 12px;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);display:flex;align-items:center;gap:6px;line-height:1}\
.kqlb-trophy{background:linear-gradient(135deg,#f59e0b,#f43f5e)}\
.kqlb-login{background:linear-gradient(135deg,#4285F4,#7c3aed)}\
.kqlb-user{background:rgba(255,255,255,.92);color:#222;padding:4px 6px 4px 4px;border-radius:999px;display:flex;align-items:center;gap:6px;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer;font-weight:700;font-size:12px;max-width:150px}\
.kqlb-user img{width:24px;height:24px;border-radius:50%;object-fit:cover}\
.kqlb-user .kqlb-av{width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#4285F4,#f43f5e);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px}\
.kqlb-user .kqlb-nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:90px}\
.kqlb-menu{position:absolute;top:44px;right:0;background:#fff;color:#222;border-radius:14px;box-shadow:0 12px 34px rgba(0,0,0,.28);padding:8px;min-width:180px;display:none}\
.kqlb-menu.open{display:block}\
.kqlb-menu .kqlb-mi{padding:9px 10px;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}\
.kqlb-menu .kqlb-mi:hover{background:#f1f2f6}\
.kqlb-menu .kqlb-head{font-size:11px;color:#888;padding:4px 10px}\
.kqlb-overlay{position:fixed;inset:0;z-index:2147483600;background:rgba(10,10,25,.55);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:14px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}\
.kqlb-overlay.open{display:flex}\
.kqlb-modal{background:#fff;color:#1f2430;width:100%;max-width:440px;max-height:88vh;border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,.4);display:flex;flex-direction:column;overflow:hidden;animation:kqlbpop .25s cubic-bezier(.34,1.56,.64,1)}\
@keyframes kqlbpop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}\
.kqlb-mtop{background:linear-gradient(135deg,#7c3aed,#4285F4);color:#fff;padding:16px 18px;display:flex;align-items:center;justify-content:space-between}\
.kqlb-mtop h3{margin:0;font-size:17px;font-weight:800;display:flex;align-items:center;gap:8px}\
.kqlb-x{background:rgba(255,255,255,.2);border:none;color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer;font-weight:800}\
.kqlb-sub{font-size:12px;opacity:.9;margin-top:2px}\
.kqlb-body{overflow-y:auto;padding:10px 12px 16px}\
.kqlb-row{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px}\
.kqlb-row+.kqlb-row{margin-top:4px}\
.kqlb-row.me{background:linear-gradient(135deg,#fff7ed,#fef2f2);outline:2px solid #f59e0b33}\
.kqlb-rk{width:30px;text-align:center;font-weight:800;color:#7c3aed;font-size:14px}\
.kqlb-rk.g{color:#f59e0b}.kqlb-rk.s{color:#94a3b8}.kqlb-rk.b{color:#b45309}\
.kqlb-pa{width:32px;height:32px;border-radius:50%;object-fit:cover;background:#eee;flex:0 0 auto}\
.kqlb-pav{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:13px;background:linear-gradient(135deg,#4285F4,#f43f5e);flex:0 0 auto}\
.kqlb-pn{flex:1;min-width:0;font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\
.kqlb-tag{font-size:10px;font-weight:700;color:#9ca3af;margin-left:5px}\
.kqlb-sc{font-weight:800;font-size:15px;color:#111827}\
.kqlb-empty{text-align:center;color:#8a8fa3;padding:34px 10px;font-size:14px}\
.kqlb-load{text-align:center;color:#8a8fa3;padding:30px;font-size:14px}\
.kqlb-tabs{display:flex;gap:6px;padding:10px 12px 0}\
.kqlb-tab{flex:1;text-align:center;padding:8px;border-radius:10px 10px 0 0;background:#f1f2f6;font-weight:700;font-size:12px;cursor:pointer;color:#555}\
.kqlb-tab.active{background:#fff;color:#7c3aed;box-shadow:0 -2px 6px rgba(0,0,0,.05)}\
.kqlb-note{font-size:11px;color:#9aa0b0;text-align:center;padding:8px 12px}\
";

  var widgetEl = null, menuEl = null, overlayEl = null;

  function injectWidget() {
    if (window.KQ_NO_WIDGET) return;
    if (document.getElementById("kqlb-style")) { renderWidget(); return; }
    if (!document.body) { document.addEventListener("DOMContentLoaded", injectWidget); return; }
    var st = document.createElement("style");
    st.id = "kqlb-style"; st.textContent = STYLE;
    document.head.appendChild(st);

    widgetEl = document.createElement("div");
    widgetEl.className = "kqlb-fab" + (window.KQ_CONTEXT && window.KQ_CONTEXT.category === "multi" ? " kqlb-multi" : "");
    document.body.appendChild(widgetEl);

    overlayEl = document.createElement("div");
    overlayEl.className = "kqlb-overlay";
    overlayEl.addEventListener("click", function (e) { if (e.target === overlayEl) closeModal(); });
    document.body.appendChild(overlayEl);

    document.addEventListener("click", function (e) {
      if (menuEl && menuEl.classList.contains("open") && widgetEl && !widgetEl.contains(e.target)) {
        menuEl.classList.remove("open");
      }
    });
    renderWidget();
  }

  function initials(name) {
    var p = String(name || "?").trim().split(/\s+/);
    return ((p[0] || "?")[0] + (p[1] ? p[1][0] : "")).toUpperCase();
  }

  function renderWidget() {
    if (!widgetEl) return;
    var ctx = window.KQ_CONTEXT;
    var u = currentUser();
    var html = "";

    // Inside the Android app the floating 🏆 is hidden (pages have their own
    // leaderboard buttons) unless the admin turns it back on.
    var hideFab = inAndroidApp() && ((APP_CFG.app || {}).hideLeaderboardFab !== false);
    if (ctx && ctx.gameId && !hideFab) {
      html += '<button class="kqlb-btn kqlb-trophy" id="kqlb-open">🏆 <span>Leaderboard</span></button>';
    }
    // No floating name / sign-out chip: it sat on top of the pages' own buttons
    // (home header 📊 / Out). Pages use their own user button instead.
    if (false && !u.isGuest) {
      var av = u.photo
        ? '<img src="' + esc(u.photo) + '" referrerpolicy="no-referrer" alt="">'
        : '<span class="kqlb-av">' + esc(initials(u.name)) + '</span>';
      html += '<div class="kqlb-user" id="kqlb-userchip">' + av +
              '<span class="kqlb-nm">' + esc(u.name) + '</span></div>';
    }
    html += '<div class="kqlb-menu" id="kqlb-menu"></div>';
    widgetEl.innerHTML = html;
    menuEl = document.getElementById("kqlb-menu");

    var openBtn = document.getElementById("kqlb-open");
    if (openBtn) openBtn.onclick = function () { open(ctx.category, ctx.gameId, ctx.title); };

    var chip = document.getElementById("kqlb-userchip");
    if (chip) chip.onclick = function (e) {
      e.stopPropagation();
      menuEl.innerHTML =
        '<div class="kqlb-head">Signed in as</div>' +
        '<div class="kqlb-mi" style="pointer-events:none;color:#111;font-weight:800">' + esc(u.name) + '</div>' +
        (ctx && ctx.gameId ? '<div class="kqlb-mi" id="kqlb-mopen">🏆 View leaderboard</div>' : '') +
        '<div class="kqlb-mi" id="kqlb-mout">Sign out</div>';
      menuEl.classList.toggle("open");
      var mo = document.getElementById("kqlb-mopen");
      if (mo) mo.onclick = function () { menuEl.classList.remove("open"); open(ctx.category, ctx.gameId, ctx.title); };
      document.getElementById("kqlb-mout").onclick = function () { menuEl.classList.remove("open"); signOut(); };
    };
  }

  /* ------------------------------------------------------- viewer modal --- */
  function medal(i) { return i === 0 ? "g" : i === 1 ? "s" : i === 2 ? "b" : ""; }

  function rowHtml(r, i, meKey) {
    var rc = medal(i);
    var rankTxt = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : (i + 1);
    var av = r.photo
      ? '<img class="kqlb-pa" src="' + esc(r.photo) + '" referrerpolicy="no-referrer" alt="">'
      : '<span class="kqlb-pav">' + esc(initials(r.name)) + '</span>';
    var tag = r.guest ? '<span class="kqlb-tag">guest</span>' : "";
    return '<div class="kqlb-row' + (r.key === meKey ? " me" : "") + '">' +
      '<div class="kqlb-rk ' + rc + '">' + rankTxt + '</div>' +
      av +
      '<div class="kqlb-pn">' + esc(r.name) + tag + '</div>' +
      '<div class="kqlb-sc">' + r.score + '</div>' +
    '</div>';
  }

  /* Leaderboards open as a full PAGE (leaderboard.html at the app root),
     never a popup. The page lives one folder above this script. */
  function open(cat, gameId, title) {
    var url = SELF_BASE + "../leaderboard.html";
    var q = [];
    if (cat) q.push("cat=" + encodeURIComponent(cat));
    if (gameId) q.push("game=" + encodeURIComponent(gameId));
    if (title) q.push("title=" + encodeURIComponent(title));
    window.location.href = url + (q.length ? "?" + q.join("&") : "");
  }

  /* Old popup viewer — kept for reference / fallback, not used by open(). */
  function openModal(cat, gameId, title) {
    if (!overlayEl) injectWidget();
    if (!overlayEl) return;
    var meKey = currentUser().key;
    var nice = title || prettify(gameId);
    var catLabel = { single: "Single Player", multi: "Multiplayer", quiz: "Quiz" }[cat] || cat;
    overlayEl.innerHTML =
      '<div class="kqlb-modal">' +
        '<div class="kqlb-mtop"><div><h3>🏆 ' + esc(nice) + '</h3>' +
          '<div class="kqlb-sub">' + esc(catLabel) + ' • top scores</div></div>' +
          '<button class="kqlb-x" id="kqlb-close">✕</button></div>' +
        '<div class="kqlb-body" id="kqlb-list"><div class="kqlb-load">Loading leaderboard…</div></div>' +
        '<div class="kqlb-note" id="kqlb-note"></div>' +
      '</div>';
    overlayEl.classList.add("open");
    document.getElementById("kqlb-close").onclick = closeModal;

    fetchBoard(cat, gameId, 50).then(function (rows) {
      var list = document.getElementById("kqlb-list");
      if (!list) return;
      if (!rows.length) {
        list.innerHTML = '<div class="kqlb-empty">No scores yet.<br>Be the first on the board! 🎮</div>';
      } else {
        list.innerHTML = rows.map(function (r, i) { return rowHtml(r, i, meKey); }).join("");
      }
      var note = document.getElementById("kqlb-note");
      if (note) note.textContent = currentUser().isGuest
        ? "You're playing as a guest — sign in to save your name across devices."
        : "";
    }).catch(function () {
      var list = document.getElementById("kqlb-list");
      if (list) list.innerHTML = '<div class="kqlb-empty">Could not load the leaderboard.<br>Check your connection.</div>';
    });
  }
  function closeModal() { if (overlayEl) overlayEl.classList.remove("open"); }

  /* --------------------------------------------------------------- export */
  window.KQ = {
    ready: ready,
    user: currentUser,
    onAuth: function (fn) { if (typeof fn === "function") { authCbs.push(fn); try { fn(currentUser()); } catch (e) {} } },
    signIn: signIn,
    signInWithIdToken: signInWithIdToken,
    appSession: appSession,
    country: countryCode,
    gate: gate,
    adBreak: adBreak,
    showAd: showAdCounted,
    adLog: adLog,
    adQuiet: function (on) { if (on === undefined) return adQuiet; setAdQuiet(!!on); },
    finished: finished,
    appConfig: function () { return APP_CFG; },
    onConfig: function (fn) { if (typeof fn === "function") { cfgCbs.push(fn); try { fn(APP_CFG); } catch (e) {} } },
    inApp: inAndroidApp,
    signOut: signOut,
    setNick: function (name) {
      name = String(name || "").trim().slice(0, 24);
      if (name) { try { localStorage.setItem("kq_nick", name); } catch (e) {} notifyAuth(); }
    },
    submit: submit,
    /* a finished piece with no leaderboard (My School exercise / lesson game): history only */
    logDone: function (cat, gameId, score, extra) {
      try { if (localStorage.getItem('kq_role') === 'teacher') return; } catch (e) {}
      ready.then(function () { var x = extra || {}, t = x.title; delete x.title; if (t) x.title = String(t).slice(0, 80); logAttempt(cat, gameId, score, x); });
    },
    addWin: addWin,
    addResult: addResult,
    fetchBoard: fetchBoard,
    topScore: topScore,
    fetchAll: fetchAll,
    fetchAttempts: fetchAttempts,
    denied: denied,
    fetchSessions: fetchSessions,
    fetchPlaytime: fetchPlaytime,
    fetchAllAttempts: fetchAllAttempts,
    fetchPlays: fetchPlays,
    live: live,
    POINTS: POINTS,
    markStart: markStart,
    todayDone: todayDone,
    todaySeconds: function () { try { var td = JSON.parse(localStorage.getItem("kq_today") || "null"); return td && td.day === new Date().toDateString() ? Math.round(td.ms / 1000) : 0; } catch (e) { return 0; } },
    open: open,
    openModal: openModal,
    gameName: prettify
  };
})();

/* ⏱️ Daily play time limit (set by a grown-up in Parents). Checked on every page;
   when today's play time reaches the limit, a "time for a break" screen covers the
   app. A grown-up can answer a sum to add 15 minutes. */
(function () {
  'use strict';
  function J(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function limitMin() { var l = +(localStorage.getItem('kq_time_limit') || 0); var x = J('kq_time_extra'); return l > 0 ? l + (x && x.d === new Date().toDateString() ? x.m : 0) : 0; }
  function playedMin() { return (window.KQ && KQ.todaySeconds) ? KQ.todaySeconds() / 60 : 0; }
  var box = null;
  function show() {
    if (box) return;
    var nick = ''; try { nick = (localStorage.getItem('kq_nick') || '').split(' ')[0]; } catch (e) {}
    box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:linear-gradient(180deg,#312e81,#7c3aed);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Baloo 2",system-ui,sans-serif;color:#fff;text-align:center';
    var a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 7);
    box.innerHTML = '<div style="max-width:380px"><div style="font-size:84px;line-height:1">🦉</div><h2 style="font-size:30px;margin:8px 0">Time for a break' + (nick ? ', ' + nick.replace(/[<>&]/g, '') : '') + '!</h2>' +
      '<p style="font-size:18px;font-weight:700;opacity:.95;margin:0 0 18px">You played ' + Math.round(playedMin()) + ' minutes today. Rest your eyes, drink some water and play outside. See you tomorrow! 🌳</p>' +
      '<div style="background:rgba(255,255,255,.14);border-radius:20px;padding:12px"><b>Grown-ups: add 15 minutes</b><div style="margin:8px 0">What is ' + a + ' × ' + b + '?</div>' +
      '<input inputmode="numeric" style="width:120px;border:none;border-radius:12px;padding:10px;font:800 20px inherit;text-align:center" aria-label="Answer">' +
      '<button style="margin-left:6px;border:none;border-radius:12px;padding:10px 16px;font:800 18px inherit;font-family:inherit;background:#facc15;color:#1e1b4b;cursor:pointer">OK</button><div data-err style="min-height:20px;color:#fecaca;font-weight:800"></div></div></div>';
    document.body.appendChild(box);
    var inp = box.querySelector('input');
    box.querySelector('button').onclick = function () {
      if (+inp.value === a * b) {
        var x = J('kq_time_extra'), d = new Date().toDateString(); x = x && x.d === d ? x : { d: d, m: 0 }; x.m += 15;
        try { localStorage.setItem('kq_time_extra', JSON.stringify(x)); } catch (e) {}
        box.remove(); box = null;
      } else { box.querySelector('[data-err]').textContent = 'Not quite — ask a grown-up 🙂'; inp.value = ''; }
    };
  }
  function check() { var l = limitMin(); if (l > 0 && playedMin() >= l) show(); }
  setTimeout(check, 1500);
  setInterval(check, 30000);
})();

/* ============================================================
   ANDROID BACK = THE SCREEN THIS ONE BELONGS TO
   The app's Back button used to walk the raw page history, so after
   Home -> Games -> Egg Jump -> (🏠 button) Home, Back opened Egg Jump again.
   Now Back first goes back inside the page (a quiz paper -> its subject list,
   a story -> the story list, an open sheet), and when there is nothing left
   on this page it opens the page's parent:
     game -> games list -> Home · friends game -> Friends -> Home
     activity -> Activity Zone -> Home · Olympiad paper -> Olympiad -> Home
     anything else -> Home · Home -> the "exit the app?" dialog
   App 1.0.16+ asks window.kqBack() on every Back press (MainActivity).
   Older apps: a guard step in the history catches Back on the same pages.
   Steps inside the page are counted with the Navigation API (Chrome 102+);
   without it, Back works as before.
   ============================================================ */
(function () {
  'use strict';
  try {
    if (window.top !== window || window.kqBack) return;
    var A = null; try { A = (typeof Android !== 'undefined' && Android) ? Android : null; } catch (e) {}
    var nav = window.navigation;
    if (!A || !nav || !nav.currentEntry || typeof nav.currentEntry.index !== 'number') return;
    var src = (document.currentScript && document.currentScript.src) || '';
    var ROOT = src.replace(/games\/kq-leaderboard\.js.*$/, '');
    if (!ROOT || ROOT === src || location.href.indexOf(ROOT) !== 0) return;
    var path = function (u) { return String(u || '').split('#')[0].split('?')[0]; };
    var PAGE = path(location.href).slice(ROOT.length);
    if (/^admin\//.test(PAGE)) return;
    var role = ''; try { role = localStorage.getItem('kq_role') || ''; } catch (e) {}
    function parentOf(p) {
      if (p === '' || p === 'index.html' || p === 'quiz2.html' || p === 'quiz-home.html' || (p === 'teacher.html' && role === 'teacher')) return null;   // home: exit
      if (/^games\/[^/]+\/[^/]+\.html$/.test(p)) return 'games/index.html';
      if (/^multiplayer\/./.test(p) && p !== 'multiplayer/index.html') return 'multiplayer/index.html';
      if (/^activities\/./.test(p) && p !== 'activities/index.html') return 'activities/index.html';
      if (/^Olympiad\/./.test(p) && p !== 'Olympiad/index.html') return 'Olympiad/index.html';
      return role === 'teacher' ? 'teacher.html' : 'quiz-home.html';
    }
    // first history entry of this page: walk back over entries with the same address
    var es = [], BASE = nav.currentEntry.index;
    try { es = nav.entries(); } catch (e) {}
    while (BASE > 0 && es[BASE - 1] && path(es[BASE - 1].url) === path(location.href)) BASE--;
    var steps = function () { return nav.currentEntry.index - BASE; };
    var leaving = false;
    function leave() {
      var p = parentOf(PAGE);
      if (p === null) { try { A.showExitConfirmation(); } catch (e) {} return; }
      if (leaving) return; leaving = true;
      location.replace(ROOT + p);
    }
    window.kqBack = function () {
      if (steps() > 0) { history.back(); return true; }
      leave(); return true;
    };
    window.kqBackParent = function () { return parentOf(PAGE); };
    // Older apps call webView.goBack() themselves: keep one guard step on pages
    // without their own Back handling, and catch the press when it is popped.
    var native = typeof A.getAppInfo === 'function';
    var ownBack = /^quiz\/|^teacher\.html$|^leaderboard\.html$/.test(PAGE);
    if (!native && !ownBack) {
      var guard = function () { try { history.pushState({ kqGuard: 1 }, '', location.href); } catch (e) {} };
      if (steps() === 0) guard();
      window.addEventListener('popstate', function () {
        if (steps() > 0) return;                    // still a step inside the page
        if (parentOf(PAGE) === null) { guard(); leave(); } else leave();
      });
    }
  } catch (e) {}
})();

/* ============================================================
   ANDROID TV — remote / game controller / mouse
   On a TV (app 1.0.16+: Android.getAppInfo().tv; or ?kqtv=1 to try it in a
   browser, ?kqtv=0 to switch off) the page gets:
   · a big yellow highlight that the arrow keys move between buttons, cards
     and links; OK / Enter / controller A presses it
   · in games that already use the keyboard, the arrows and OK go to the game
     while it is being played (OK = Space); menus and result screens get the
     highlight again
   · html.kq-tv for TV-only styles, a small safe margin at the screen edges
   · KQTV.on / KQTV.hidden(file): games that need a touch screen are hidden
     from the lists on TV (games/index.html, skills.js)
   Back is the remote's Back button (kqBack above).
   ============================================================ */
(function () {
  'use strict';
  var on = false;
  try {
    var A = (typeof Android !== 'undefined' && Android) ? Android : null;
    if (A && typeof A.getAppInfo === 'function') {
      on = !!JSON.parse(A.getAppInfo() || '{}').tv;
      // Some TV boxes/launchers report the wrong UI mode to the app here (ads still
      // turn off correctly for them — that is a separate, more reliable check) — this
      // left the whole remote-highlight system below off, so the remote's arrows had
      // nothing to move between and OK did nothing (menus, game tiles, everything).
      // A device with this app bridge and literally no pointer device at all (no
      // touch, no mouse) is as good as certain to be a TV too, fixed app build or not.
      if (!on) { try { on = matchMedia('(any-pointer: none)').matches; } catch (e2) {} }
      localStorage.setItem('kq_tv', on ? '1' : '0');
    }
    var m = /[?&]kqtv=([01])/.exec(location.search); if (m) localStorage.setItem('kq_tv', m[1]);
    on = localStorage.getItem('kq_tv') === '1';
  } catch (e) {}
  // made for a touch screen (tap moving things, drag, draw): on TV they get the REMOTE POINTER
  // (a hand the arrows move; OK taps). DRAG ones: OK grabs, arrows move, OK lets go.
  var POINTER_TAP = ['action/balloon_pop.html', 'action/piano_tiles.html', 'action/whack_mole.html', 'puzzle/hidden_objects.html', 'puzzle/slide_puzzle.html', 'strategy/ant_attack.html'];
  var POINTER_DRAG = ['action/slingshot.html', 'funny/feed_monster.html', 'word/category_sort.html', 'word/word_search.html', 'word/tracing.html'];
  var TOUCH_ONLY = [];   // nothing is hidden on TV any more (Phase 2: the remote pointer)
  // games played with buttons on the page (no keyboard of their own): the highlight works in them
  var BUTTON_GAMES = ['ai/train_the_robot.html', 'brain/color_tap.html', 'brain/math_games.html', 'brain/number_order.html', 'brain/odd_one_out.html', 'brain/pattern_detective.html',
    'brain/quick_math.html', 'brain/reaction_test.html', 'brain/times_tables.html', 'puzzle/memory_match.html', 'puzzle/water_sort.html', 'strategy/simon_says.html',
    'strategy/tic_tac_toe.html', 'word/spelling_bee.html', 'word/word_builder.html', 'word/word_ladder.html',
    'word/word_scramble.html', 'word/sentence_builder.html', 'word/spell_check.html', 'word/word_join.html',
    'maths/tug_of_war.html', 'maths/maths_runner_3d.html', 'maths/maths_mines.html', 'maths/number_maze.html', 'maths/number_path.html', 'maths/maths_sudoku.html', 'maths/number_crossword.html', 'maths/maths_bingo.html', 'maths/number_sort.html', 'maths/maths_racer.html', 'maths/number_catch.html', 'maths/balance_scale.html', 'maths/fractions.html', 'maths/equation_builder.html', 'maths/place_value.html', 'maths/sum_match.html', 'maths/maths_bubbles.html', 'maths/skip_count.html', 'maths/greater_less.html', 'maths/odd_even.html', 'maths/tables_battle.html'];
  var gameOf = function (p) { var x = /games\/([^/]+\/[^/]+\.html)/.exec(p || ''); return x ? x[1] : ''; };
  window.KQTV = {
    on: on,
    hidden: function (file) { return on && TOUCH_ONLY.indexOf(String(file).replace(/^.*games\//, '').replace(/^\.\.\//, '')) >= 0; },
    touchOnly: TOUCH_ONLY.slice()
  };
  if (!on || window.top !== window) return;

  var here = location.pathname, game = gameOf(here);
  var APPROOT = ((document.currentScript && document.currentScript.src) || '').replace(/games\/kq-leaderboard\.js.*$/, '');
  var DRAGPAGE = POINTER_DRAG.indexOf(game) >= 0 || /\/activities\/create\.html$/.test(here);
  var POINTER = DRAGPAGE || POINTER_TAP.indexOf(game) >= 0;
  var KEYGAME = !POINTER && ((!!game && BUTTON_GAMES.indexOf(game) < 0) || /\/multiplayer\/[^/]+\/./.test(here));
  document.documentElement.classList.add('kq-tv');
  var st = document.createElement('style');
  st.textContent =
    'html.kq-tv body{padding-left:max(2.5vw,env(safe-area-inset-left));padding-right:max(2.5vw,env(safe-area-inset-right))}' +
    'html.kq-tv .kq-tvf{outline:5px solid #facc15!important;outline-offset:3px!important;box-shadow:0 0 0 10px rgba(250,204,21,.35),0 10px 24px rgba(0,0,0,.25)!important;border-radius:14px}' +
    'html.kq-tv *:focus{outline:none}';
  (document.head || document.documentElement).appendChild(st);

  var SEL = 'a[href],button,input,select,textarea,summary,[tabindex]:not([tabindex="-1"]),[onclick],[role=button],[role=tab],[role=link],[role=option],label[for]';
  var cur = null;
  function visible(el) {
    if (!el || el.disabled || el.getAttribute('aria-hidden') === 'true') return false;
    var r = el.getBoundingClientRect();
    if (r.width < 6 || r.height < 6) return false;
    var cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0 || cs.pointerEvents === 'none') return false;
    // on screen (or in the page above/below): not covered by something else
    if (r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) {
      var x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
      var hit = document.elementFromPoint(x, y);
      if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) return false;
    }
    return true;
  }
  // the open popup (a fixed layer over most of the screen with buttons), else the page
  function scope() {
    var best = null, bz = -1;
    var all = document.body ? document.body.querySelectorAll('*') : [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i], cs;
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
      cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = el.getBoundingClientRect();
      if (r.width * r.height < innerWidth * innerHeight * 0.3) continue;
      var z = parseInt(cs.zIndex, 10) || 0;
      if (z >= bz && el.querySelector(SEL)) { best = el; bz = z; }
    }
    return best;
  }
  function candidates(root) {
    var list = Array.prototype.slice.call((root || document).querySelectorAll(SEL));
    // cards that are clickable divs (cursor: pointer)
    var extra = (root || document.body).querySelectorAll('div,li,span,img,section,article,td,figure');
    for (var i = 0; i < extra.length; i++) {
      var e = extra[i];
      if (getComputedStyle(e).cursor === 'pointer' && !(e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer')) list.push(e);
    }
    return list.filter(function (el, i) { return list.indexOf(el) === i && visible(el) && !list.some(function (o) { return o !== el && o.contains(el) && o.tagName !== 'DIV' && o.tagName !== 'LI'; }); });
  }
  function mark(el) {
    if (cur && cur !== el) cur.classList.remove('kq-tvf');
    cur = el; if (!el) return;
    el.classList.add('kq-tvf');
    if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
    try { el.focus({ preventScroll: true }); } catch (e) {}
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(false); }
  }
  function move(dir) {
    var sc = scope(), list = candidates(sc);
    if (!list.length) return false;
    if (!cur || list.indexOf(cur) < 0) {
      list.sort(function (a, b) { var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return (Math.max(0, ra.top) - Math.max(0, rb.top)) || (ra.left - rb.left); });
      var first = list.filter(function (el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })[0] || list[0];
      mark(first); return true;
    }
    var a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2, best = null, bs = Infinity;
    list.forEach(function (el) {
      if (el === cur || el.contains(cur) || cur.contains(el)) return;
      var b = el.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2, main, side;
      if (dir === 'down') { main = b.top - a.bottom; side = Math.abs(bx - ax); if (by <= ay + a.height * 0.3) return; }
      else if (dir === 'up') { main = a.top - b.bottom; side = Math.abs(bx - ax); if (by >= ay - a.height * 0.3) return; }
      else if (dir === 'right') { main = b.left - a.right; side = Math.abs(by - ay); if (bx <= ax + a.width * 0.3) return; }
      else { main = a.left - b.right; side = Math.abs(by - ay); if (bx >= ax - a.width * 0.3) return; }
      var s = Math.max(0, main) + side * 2.2 + (main < -8 ? 40 : 0);
      if (s < bs) { bs = s; best = el; }
    });
    if (best) { mark(best); return true; }
    // nothing further that way: scroll the page a bit
    if (dir === 'down' || dir === 'up') { var y = (dir === 'down' ? 1 : -1) * innerHeight * 0.45; window.scrollBy({ top: y, behavior: 'smooth' }); return true; }
    return false;
  }
  // a real menu / result popup: a fixed layer with at least one big button (not just a 🏠 🔊 ⏸ toolbar)
  function menuOpen() {
    var sc = scope(); if (!sc) return false;
    return candidates(sc).some(function (el) { var r = el.getBoundingClientRect(); return r.width * r.height >= 4000; });
  }
  function playing() {
    if (!KEYGAME) return false;
    var g = null; try { g = window.KQ3D && KQ3D.game; } catch (e) {}
    var p = g && g.state ? g.state === 'play' : !menuOpen();
    if (p && cur) { cur.classList.remove('kq-tvf'); cur = null; }   // the game has the keys now
    return p;
  }
  var KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Up: 'up', Down: 'down', Left: 'left', Right: 'right' };
  if (POINTER) { remotePointer(DRAGPAGE); return; }
  window.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.__kqtv) return;
    var t = e.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
    var dir = KEYS[e.key];
    if (playing()) {
      // OK / A in a keyboard game = Space (jump, shoot, flap…)
      if (e.key === 'Enter') {
        e.preventDefault(); e.stopImmediatePropagation();
        ['keydown', 'keyup'].forEach(function (type, i) {
          setTimeout(function () { var k = new KeyboardEvent(type, { key: ' ', code: 'Space', keyCode: 32, which: 32, bubbles: true, cancelable: true }); k.__kqtv = true; (document.activeElement || document.body).dispatchEvent(k); }, i * 80);
        });
      }
      return;
    }
    if (dir) {
      if (typing && (dir === 'left' || dir === 'right')) return;   // move the text cursor
      if (move(dir)) { e.preventDefault(); e.stopImmediatePropagation(); }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && !typing) {
      if (!cur || !document.contains(cur) || !visible(cur)) { if (move('down')) { e.preventDefault(); } return; }
      e.preventDefault(); e.stopImmediatePropagation();
      cur.click();
      setTimeout(function () { if (cur && (!document.contains(cur) || !visible(cur))) { cur.classList.remove('kq-tvf'); cur = null; } }, 400);
    }
  }, true);
  // the mouse / touch takes over: hide the highlight until the next arrow press
  window.addEventListener('pointerdown', function () { if (cur) { cur.classList.remove('kq-tvf'); cur = null; } }, true);

  /* REMOTE POINTER — a hand on the screen for games made for a finger.
     Arrows move it (faster the longer they are held), OK taps where it points.
     drag = true: OK presses down (grab / start drawing), the arrows move with the
     finger down, OK again lifts it (no movement in between = a plain tap). */
  function remotePointer(drag) {
    var x = innerWidth / 2, y = innerHeight / 2, held = {}, t0 = 0, down = null, moved = false, raf = 0, last = 0;
    var hand = document.createElement('div');
    hand.setAttribute('aria-hidden', 'true');
    hand.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:64px;height:64px;margin:-6px 0 0 -18px;transition:none';
    hand.innerHTML = '<div style="position:absolute;left:12px;top:0;width:14px;height:14px;border-radius:50%;background:rgba(250,204,21,.9);box-shadow:0 0 0 4px rgba(250,204,21,.35)"></div>' +
      '<img src="' + APPROOT + 'images/emoji/1f446.svg" style="position:absolute;left:0;top:4px;width:44px;height:44px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))" alt="">';
    var mount = function () { if (document.body && !hand.parentNode) document.body.appendChild(hand); };
    function place() { hand.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; hand.firstChild.style.background = down ? 'rgba(34,197,94,.95)' : 'rgba(250,204,21,.9)'; }
    // the fake finger: pointer + mouse events at (x, y); while pressed, moves go to the pressed element
    var orig = Element.prototype.setPointerCapture;
    Element.prototype.setPointerCapture = function (id) { if (id === 77) return; return orig.apply(this, arguments); };
    function fire(type, target) {
      target = target || document.elementFromPoint(x, y) || document.body;
      var o = { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, screenX: x, screenY: y, button: 0, buttons: /down|move/.test(type) && down ? 1 : 0, view: window };
      var p = Object.assign({ pointerId: 77, pointerType: 'touch', isPrimary: true, width: 20, height: 20, pressure: down ? 0.5 : 0 }, o);
      var pt = { down: 'pointerdown', move: 'pointermove', up: 'pointerup' }[type], mt = { down: 'mousedown', move: 'mousemove', up: 'mouseup' }[type];
      var ev = new PointerEvent(pt, p); ev.__kqtv = true; target.dispatchEvent(ev);
      if (!ev.defaultPrevented) target.dispatchEvent(new MouseEvent(mt, o));
      return target;
    }
    function tap() { down = document.elementFromPoint(x, y); fire('down', down); var t = down; fire('up', t); down = null; t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window })); place(); }
    // scroll the box under the hand (a popup that scrolls on its own), else the page
    function scrollAt(by) {
      var el = document.elementFromPoint(x, Math.max(1, Math.min(innerHeight - 2, y)));
      for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        var cs = getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) { el.scrollTop += by; return; }
      }
      window.scrollBy(0, by);
    }
    function step(now) {
      raf = 0;
      var dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dy = (held.down ? 1 : 0) - (held.up ? 1 : 0);
      if (!dx && !dy) return;
      var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      if (now - t0 < 200) { raf = requestAnimationFrame(step); return; }   // a short press is only the 20 px nudge
      var speed = Math.min(1100, 300 + (now - t0 - 200) * 0.9);   // px per second, faster the longer it is held
      x = Math.max(0, Math.min(innerWidth - 1, x + dx * speed * dt)); y = Math.max(0, Math.min(innerHeight - 1, y + dy * speed * dt));
      // at the top / bottom edge: scroll the page
      if ((y <= 2 && dy < 0) || (y >= innerHeight - 3 && dy > 0)) scrollAt(dy * speed * dt);
      place();
      if (down) { moved = true; fire('move', down); } else fire('move');
      raf = requestAnimationFrame(step);
    }
    window.addEventListener('keydown', function (e) {
      var d = KEYS[e.key];
      if (d) {
        e.preventDefault(); e.stopImmediatePropagation(); mount();
        if (!held[d]) {
          held[d] = true;
          if (Object.keys(held).filter(function (k) { return held[k]; }).length === 1) { t0 = performance.now(); last = 0; }
          // one press = a small exact step (aim at small things)
          var n = { left: [-20, 0], right: [20, 0], up: [0, -20], down: [0, 20] }[d];
          x = Math.max(0, Math.min(innerWidth - 1, x + n[0])); y = Math.max(0, Math.min(innerHeight - 1, y + n[1]));
          if ((y <= 2 && n[1] < 0) || (y >= innerHeight - 3 && n[1] > 0)) scrollAt(n[1] * 3);
          place(); if (down) { moved = true; fire('move', down); } else fire('move');
        }
        if (!raf) raf = requestAnimationFrame(step);
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        e.preventDefault(); e.stopImmediatePropagation(); mount();
        if (e.repeat) return;
        if (!drag) { tap(); return; }
        if (!down) { down = fire('down'); moved = false; place(); }
        else { var tg = down; fire('up', tg); down = null; if (!moved) tg.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window })); place(); }
      }
    }, true);
    window.addEventListener('keyup', function (e) { var d = KEYS[e.key]; if (d) { held[d] = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    // a real finger or mouse: the hand hides until the next arrow press
    window.addEventListener('pointerdown', function (e) { if (!e.__kqtv && hand.parentNode) hand.remove(); }, true);
    if (document.body) { mount(); place(); } else document.addEventListener('DOMContentLoaded', function () { mount(); place(); });
  }
})();

/* ---- 📲 "Get the app" bar for the WEBSITE --------------------------------------
   Browser visitors (never inside the Android app, never in a frame such as the store
   screenshots) see a small bar on the main pages: Kids Quiz is free on Google Play.
   ✕ hides it for 7 days. The link carries a referrer so Play Console shows where
   installs came from (utm_source=website, utm_medium=bar, utm_campaign=<page>). */
(function () {
  try {
    if (window.top !== window || window.KQ_NO_PLAYBAR) return;
    if (typeof Android !== 'undefined' && Android) return;
    if (/; wv\)|KidsQuizApp/i.test(navigator.userAgent || '')) return;
    var p = (location.pathname || '').toLowerCase();
    var page = /quiz-home\.html$|\/kidsquiz\/?$|\/kidsquiz\/index\.html$/.test(p) ? 'home'
      : /\/stories\//.test(p) ? 'stories' : /\/syllabus\//.test(p) ? 'syllabus' : /\/olympiad\/index\.html$|\/olympiad\/?$/.test(p) ? 'olympiad'
      : /\/games\/index\.html$|\/games\/?$/.test(p) ? 'games' : /\/quiz\/play\.html$/.test(p) ? 'quiz' : '';
    if (!page) return;
    var until = +(localStorage.getItem('kq_playbar_off') || 0); if (until > Date.now()) return;
    var url = 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz&referrer=' + encodeURIComponent('utm_source=website&utm_medium=bar&utm_campaign=' + page);
    var show = function () {
      if (document.getElementById('kqPlayBar')) return;
      var b = document.createElement('div'); b.id = 'kqPlayBar';
      b.style.cssText = 'position:fixed;left:10px;right:10px;margin:0 auto;bottom:10px;z-index:9998;display:flex;align-items:center;gap:10px;max-width:520px;box-sizing:border-box;' +
        'background:#111827;color:#fff;border-radius:999px;padding:7px 8px 7px 16px;box-shadow:0 8px 24px rgba(0,0,0,.3);font:700 14px/1.25 system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
      b.innerHTML = '<span style="flex:1">📲 Get the free Kids Quiz app</span>' +
        '<a href="' + url + '" target="_blank" rel="noopener" style="background:#22c55e;color:#06210f;text-decoration:none;border-radius:999px;padding:8px 14px;white-space:nowrap">▶ Get the app</a>' +
        '<button aria-label="Close" style="background:none;border:0;color:#9ca3af;font-size:18px;cursor:pointer;padding:4px 6px">✕</button>';
      b.querySelector('button').onclick = function () { try { localStorage.setItem('kq_playbar_off', String(Date.now() + 7 * 864e5)); } catch (e) {} b.remove(); };
      b.querySelector('a').onclick = function () { try { if (window.KQEvents && KQEvents.log) KQEvents.log('playbar_tap_' + page); } catch (e) {} };
      document.body.appendChild(b);
    };
    // a moment after the page opens, so it never covers the first tap
    var go = function () { setTimeout(show, 2500); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  } catch (e) {}
})();

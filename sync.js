/* ============================================================
   PROGRESS SYNC — Google accounts: the same child shows the same progress on
   every phone, tablet and computer signed in with that account.
   Coins (wallets/), scores (leaderboards/) and play history (attempts/) are
   already in Firebase. Everything else a child has (stars, streaks, class,
   passport, mistakes, levels, plan, badges …) lives in this device's
   localStorage, so it is copied to users/<uid>/kids/<kid>/d (kid = "main" or
   the child's sfx; profiles.js keeps the name next to it).
   How a key is decided (three-way, with what was last synced = "base"):
     only this device changed it → this device; only the cloud changed it →
     the cloud; both → merged (numbers: the higher, lists: both, objects: key by
     key), choices such as the class → this device. A device syncing for the
     first time (no base) takes the cloud's choices, so a new computer does
     not overwrite the phone.
   Runs on page load, when the page is hidden, and before switching child.
   Nothing is ever deleted from Firebase except a key the child cleared.
   ============================================================ */
(function () {
  'use strict';
  if (window.KQSync) return;
  // same list as profiles.js: keys kept for the whole device, never per child
  var DEVICE = /^(kq_muted|kq_adCounter|kq_lastAdTime|kq_guest_session|kq_cached_auth|kq_dev.*|kq_app_config|kq_manifest_.*|kq_rating.*|kq_review_.*|kq_session|kq_profiles|kq_profile_active|kq_profile_data_.*|kq_story_autoplay|kq_lb_range|kq_lb_guests|kq_child_named|kq_profiles_hidden|kq_promise_seen|kq_ref_code|kq_ref_used|kq_push_off|kq_nid_.*|kq_role|kq_role_asked|kq_teacher_codes|kq_teacher_name|kq_teacher_guide)$/;
  // per child but not copied: the sync's own record, coins (own cloud copy), the name
  // (profiles.js), today's minutes, pictures, one-off flags of this device
  var SKIP = /^(kq_sync_base|kq_wallet_.*|kq_nick|kq_today|kq_drawing.*|kq_colour_.*|kq_signing_out|kq_redirect.*|kq_task_active|kq_admin.*|kq_push_.*|kq_nid_.*|kq_parent_ok|kq_force_gate)$/;
  var PREF = /^(kq_last_class|kq_mk_lvl_.*|kq_prefs|kq_time_limit|kq_piano_speed|kq_friends_off)$/;   // a choice, not a count
  var BASE = 'kq_sync_base', MAXV = 30000, MAXALL = 600000;

  function ownKey(k) { return !DEVICE.test(k) && k.indexOf(':') < 0 && !/^(firebase|goog|_|ga|google|adsby|__)/i.test(k); }
  function syncKey(k) { return ownKey(k) && !SKIP.test(k); }
  function J(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function h(s) { var x = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36) + '.' + s.length; }
  // Firebase keys cannot hold . # $ [ ] / — keep them as %XX
  function enc(k) { return k.replace(/[.#$\[\]\/%]/g, function (c) { return '%' + ('0' + c.charCodeAt(0).toString(16).toUpperCase()).slice(-2); }); }
  function dec(k) { return k.replace(/%([0-9A-F]{2})/g, function (m, x) { return String.fromCharCode(parseInt(x, 16)); }); }
  function pj(s) { try { return JSON.parse(s); } catch (e) { return undefined; } }

  /** The signed-in account and the child playing: { uid, kid } or null (guest / not ready). */
  function who() {
    try {
      if (localStorage.getItem('kq_guest_session') === '1') return null;
      var a = J('kq_cached_auth'); if (!a || !a.uid) return null;
      var id = localStorage.getItem('kq_profile_active'), ps = J('kq_profiles') || [];
      for (var i = 0; i < ps.length; i++) if (ps[i].id === id && ps[i].acct === a.uid) return { uid: a.uid, kid: ps[i].sfx || 'main' };
    } catch (e) {}
    return null;
  }
  function local() {
    var o = {}, n = 0;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!k || !syncKey(k)) continue;
      var v = localStorage.getItem(k); if (v == null || v.length > MAXV) continue;
      if ((n += v.length) > MAXALL) break;
      o[k] = v;
    }
    return o;
  }
  function mv(x, y) {
    if (typeof x === 'number' && typeof y === 'number') return Math.max(x, y);
    if (Array.isArray(x) && Array.isArray(y)) {
      var seen = {}, out = [];
      x.concat(y).forEach(function (v) { var s = JSON.stringify(v); if (!seen[s]) { seen[s] = 1; out.push(v); } });
      return out.length > 400 ? x : out;
    }
    if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) {
      var o = {};
      Object.keys(y).forEach(function (k) { o[k] = y[k]; });
      Object.keys(x).forEach(function (k) { o[k] = Object.prototype.hasOwnProperty.call(y, k) ? mv(x[k], y[k]) : x[k]; });
      return o;
    }
    return x;
  }
  /** Both sides changed key k: a is the side that wins a choice. */
  function merge(k, a, b) {
    if (PREF.test(k)) return a;
    var x = pj(a), y = pj(b);
    if (x === undefined || y === undefined) return a;
    var m = mv(x, y);
    return m === x ? a : JSON.stringify(m);
  }
  function decide(L, C, B) {
    var R = {}, first = !B, keys = {};
    Object.keys(L).forEach(function (k) { keys[k] = 1; });
    Object.keys(C).forEach(function (k) { keys[k] = 1; });
    Object.keys(keys).forEach(function (k) {
      if (!syncKey(k)) return;
      var l = L[k], c = C[k], b = B ? B[k] : undefined;
      if (l === c) { if (l != null) R[k] = l; return; }
      if (first) {   // never synced on this device: add both, the cloud wins a choice
        R[k] = l == null ? c : c == null ? l : merge(k, c, l);
        return;
      }
      var lc = (l == null ? undefined : h(l)) !== b, cc = (c == null ? undefined : h(c)) !== b;
      var v = lc && cc ? (l == null ? c : c == null ? l : merge(k, l, c)) : lc ? l : c;
      if (v != null) R[k] = v;
    });
    return R;
  }
  function same(a, b) {
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) if (a[ka[i]] !== b[ka[i]]) return false;
    return true;
  }

  var busy = null, lastRun = 0;
  /** Sync the child playing now. Resolves with the number of keys this device took from the cloud. */
  function now() {
    if (busy) return busy;
    var w = who(); if (!w || !window.KQ || !KQ.ready) return Promise.resolve(0);
    busy = KQ.ready.then(function () {
      var u = KQ.user && KQ.user(); if (!u || u.isGuest || u.uid !== w.uid || !window.firebase || !firebase.database) return 0;
      var ref = firebase.database().ref('users/' + w.uid + '/kids/' + w.kid);
      return ref.once('value').then(function (snap) {
        var cur = who(); if (!cur || cur.uid !== w.uid || cur.kid !== w.kid) return 0;   // the child changed meanwhile
        var node = snap.val() || {}, raw = (node.d && node.d.k) || {}, C = {};
        Object.keys(raw).forEach(function (k) { if (typeof raw[k] === 'string') C[dec(k)] = raw[k]; });
        var L = local(), B = J(BASE), R = decide(L, C, B), took = 0;
        Object.keys(R).forEach(function (k) { if (L[k] !== R[k]) { try { localStorage.setItem(k, R[k]); took++; } catch (e) {} } });
        Object.keys(L).forEach(function (k) { if (!(k in R)) { try { localStorage.removeItem(k); took++; } catch (e) {} } });
        var nb = {}; Object.keys(R).forEach(function (k) { nb[k] = h(R[k]); });
        var save = function () { try { localStorage.setItem(BASE, JSON.stringify(nb)); } catch (e) {} };
        if (same(R, C)) { save(); return took; }
        if (!node.n) return took;   // the child's card is not in the cloud yet (profiles.js adds it); try next time
        var out = {}; Object.keys(R).forEach(function (k) { out[enc(k)] = R[k]; });
        return ref.child('d').set({ k: out, t: firebase.database.ServerValue.TIMESTAMP }).then(function () { save(); return took; }, function () { return took; });
      });
    }).catch(function () { return 0; }).then(function (n) {
      busy = null; lastRun = Date.now();
      if (n > 0) {
        try { window.dispatchEvent(new CustomEvent('kq-synced', { detail: { n: n } })); } catch (e) {}
        // home shows stars, streak, plan …: show the new numbers (once in a while, never in a loop)
        var home = /quiz-home\.html$/.test(location.pathname);
        var t = 0; try { t = +sessionStorage.getItem('kq_sync_reload') || 0; } catch (e) {}
        if (home && Date.now() - t > 60000 && !document.querySelector('.kqpf, #kqNameBox, .kqob, .kqtr')) {
          try { sessionStorage.setItem('kq_sync_reload', String(Date.now())); } catch (e) {}
          location.reload();
        }
      }
      return n;
    });
    return busy;
  }
  /** Sync, but give up waiting after ms (used before switching child / signing out). */
  function flush(ms) { return Promise.race([now(), new Promise(function (r) { setTimeout(function () { r(0); }, ms || 1500); })]); }

  if (!window.KQ_NO_SYNC) {
    var start = function () { setTimeout(now, 1200); };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) now();
      else if (Date.now() - lastRun > 30000) now();   // back to the app: maybe played on another device
    });
  }
  window.KQSync = { now: now, flush: flush, _decide: decide };
})();

/* ============================================================
   APP THEME — chosen in the admin console (App settings → 🎨 Theme,
   saved at Firebase config/app/theme, public read).
   Loaded by sticker.js on the main pages (home, quiz, games and friends
   hubs, stories, Olympiad, fun corner, leaderboard, activities).
   Single games keep their own look.
   • The last theme is kept on the phone (localStorage kq_theme), so a page
     opens straight in it; the setting is checked again on every page load,
     so a change in the admin reaches children on their next screen.
   • Preview without saving: add ?kqtheme=arcade to a page address (stays for
     this browser tab; ?kqtheme=off ends the preview).
   ============================================================ */
(function () {
  'use strict';
  if (window.KQTheme) return;
  var THEMES = {
    classic: { name: 'Classic', dark: false },
    arcade: { name: 'Night Arcade', dark: true },
    ocean: { name: 'Deep Ocean', dark: true },
    candy: { name: 'Candy Pop', dark: false }
  };
  var URL_CFG = 'https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app/config/app/theme.json';
  var BASE = (function () { try { return document.currentScript.src.replace(/theme\.js[^/]*$/, ''); } catch (e) { return ''; } })();
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  var cur = null;
  function apply(t) {
    if (!THEMES[t]) t = 'classic';
    if (t === cur) return;
    cur = t;
    var h = document.documentElement;
    h.setAttribute('data-kqtheme', t);
    h.classList.toggle('thm', t !== 'classic');
    h.classList.toggle('thm-dark', THEMES[t].dark);
    if (t !== 'classic' && !document.querySelector('link[href*="theme.css"]')) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'theme.css?v=2569f035'; document.head.appendChild(l);
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'arcade' ? '#120b3a' : t === 'ocean' ? '#062a3a' : t === 'candy' ? '#ffd6ec' : m.getAttribute('data-kq-orig') || m.getAttribute('content'));
  }
  // preview from the address (admin "Preview" buttons)
  try {
    var q = new URLSearchParams(location.search).get('kqtheme');
    if (q === 'off') ss('kq_theme_preview', null); else if (q && THEMES[q]) ss('kq_theme_preview', q);
  } catch (e) {}
  var preview = ss('kq_theme_preview');
  apply(preview || ls('kq_theme') || 'classic');
  if (!preview && window.fetch) {
    fetch(URL_CFG, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
      var t = v && THEMES[v.name] && v.enabled !== false ? v.name : 'classic';
      ls('kq_theme', t); apply(t);
    }).catch(function () {});
  }
  window.KQTheme = { list: THEMES, current: function () { return cur; }, apply: apply };
})();

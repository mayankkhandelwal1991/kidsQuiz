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
  // font: Google Fonts families for this theme (body font + title font); color: phone status bar
  var THEMES = {
    classic: { name: 'Classic', dark: false },
    arcade: { name: 'Night Arcade', dark: true, color: '#120b3a', font: 'family=Baloo+2:wght@500;600;700&family=Bungee' },
    ocean: { name: 'Deep Ocean', dark: true, color: '#062a3a', font: 'family=Quicksand:wght@500;600;700&family=Comfortaa:wght@700' },
    candy: { name: 'Candy Pop', dark: false, color: '#ffd6ec', font: 'family=Nunito:wght@600;700;800&family=Chewy' },
    jungle: { name: 'Jungle', dark: false, color: '#2e7d32', font: 'family=Baloo+2:wght@500;600;700&family=Luckiest+Guy' },
    comic: { name: 'Comic Pop', dark: false, color: '#ffd400', font: 'family=Comic+Neue:wght@400;700&family=Bangers' }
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
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'theme.css?v=7fd20caa'; document.head.appendChild(l);
    }
    var f = document.getElementById('kqThemeFont');
    if (THEMES[t].font) {
      var href = 'https://fonts.googleapis.com/css2?' + THEMES[t].font + '&display=swap';
      if (!f) { f = document.createElement('link'); f.id = 'kqThemeFont'; f.rel = 'stylesheet'; document.head.appendChild(f); }
      if (f.getAttribute('href') !== href) f.setAttribute('href', href);
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) {
      if (!m.hasAttribute('data-kq-orig')) m.setAttribute('data-kq-orig', m.getAttribute('content') || '');
      m.setAttribute('content', THEMES[t].color || m.getAttribute('data-kq-orig'));
    }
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

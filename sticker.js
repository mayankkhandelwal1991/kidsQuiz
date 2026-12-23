/* ============================================================
   STICKER THEME — behaviour (pairs with sticker.css).
   • Loads the Fredoka font and sticker.css, marks <body class="stk">.
   • Tap sounds come from games/kq-fx.js (every button already clicks);
     Sticker.sound() plays through it, or its own little Web Audio tones,
     and respects the app mute key (localStorage kq_muted = '1').
   • Sticker.stagger(el): its children pop in one after another.
   • Sticker.bubbles(): soft bubbles float up behind the page.
   • Sticker.sheet({title, items, rows}): a bottom sheet of big choices.
   • Sticker.confetti(), Sticker.sound('pop'|'whoosh'|'yay'|'boing').
   ============================================================ */
(function () {
  'use strict';
  if (window.Sticker) return;
  var BASE = (function () { try { return document.currentScript.src.replace(/sticker\.js[^/]*$/, ''); } catch (e) { return ''; } })();

  function addHead(tag, attrs) { var el = document.createElement(tag); for (var k in attrs) el.setAttribute(k, attrs[k]); document.head.appendChild(el); return el; }
  if (!document.querySelector('link[href*="family=Fredoka"]')) addHead('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap' });
  if (!document.querySelector('link[href*="sticker.css"]')) addHead('link', { rel: 'stylesheet', href: BASE + 'sticker.css?v=ad1b7100' });

  // 🎨 app theme (theme.js / theme.css, chosen in the admin): set the saved one right now so the page never flashes
  (function () {
    var t = null; try { t = sessionStorage.getItem('kq_theme_preview') || localStorage.getItem('kq_theme'); } catch (e) {}
    if (t && t !== 'classic' && /^[a-z]+$/.test(t)) {
      document.documentElement.setAttribute('data-kqtheme', t); document.documentElement.classList.add('thm');
      if (t === 'arcade' || t === 'ocean') document.documentElement.classList.add('thm-dark');
      addHead('link', { rel: 'stylesheet', href: BASE + 'theme.css?v=7fd20caa' });
    }
    if (!window.KQTheme) addHead('script', { src: BASE + 'theme.js?v=e68f479c' });
  })();
  if (!window.KQI18n && !document.querySelector('script[src*="i18n.js"]')) addHead('script', { src: BASE + 'i18n.js?v=ef65dca3' });   // languages

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  document.documentElement.classList.add('stk');   // on <html>: some pages set body.className themselves (games/hub.js)
  ready(function () { document.body.classList.add('stk'); });

  /* ---------- sounds (made in code, nothing to download) ---------- */
  var ctx = null;
  function muted() { try { return localStorage.getItem('kq_muted') === '1'; } catch (e) { return false; } }
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ctx = new C(); } catch (e) { return null; } }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  function note(f, at, len, wave, vol, slide) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain();
    o.type = wave || 'sine'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + len + 0.03);
  }
  var SOUNDS = {
    pop: function () { var f = 520 + Math.random() * 160; note(f, 0, 0.09, 'sine', 0.13, f * 1.7); },
    whoosh: function () { note(300, 0, 0.22, 'triangle', 0.07, 900); },
    boing: function () { note(220, 0, 0.25, 'sine', 0.14, 520); note(520, 0.12, 0.2, 'sine', 0.08, 260); },
    yay: function () { [523, 659, 784, 1047].forEach(function (f, i) { note(f, i * 0.09, 0.3, 'triangle', 0.12); }); note(1568, 0.4, 0.35, 'sine', 0.06); }
  };
  function sound(name) { if (muted()) return; window.__kqSfxAt = Date.now(); try { if (window.KQFX && KQFX.play) { KQFX.play(name === 'yay' ? 'win' : name); return; } (SOUNDS[name] || SOUNDS.pop)(); } catch (e) {} }

  // Taps already click: games/kq-fx.js (loaded on every page by kq-leaderboard.js) gives every button a sound
  // and a press bounce. Sticker.sound() uses its sounds when it is there, else the little ones above.

  /* ---------- motion helpers ---------- */
  function stagger(el) {
    if (!el) return;
    Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty('--i', i); });
    el.classList.remove('stk-pop'); void el.offsetWidth; el.classList.add('stk-pop');
  }
  function bubbles(colors) {
    if (document.querySelector('.stk-bg')) return;
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var cs = colors || ['#38B6FF', '#FFC21A', '#FF6FB5', '#3DD47C', '#9B6BFF', '#FF9A2E'], bg = document.createElement('div');
    bg.className = 'stk-bg'; bg.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 9; i++) {
      var b = document.createElement('i'), s = 18 + Math.round(Math.random() * 46);
      b.style.cssText = 'left:' + Math.round(Math.random() * 96) + '%;width:' + s + 'px;height:' + s + 'px;background:' + cs[i % cs.length] + ';animation-duration:' + (16 + Math.random() * 18) + 's;animation-delay:-' + (Math.random() * 30) + 's';
      bg.appendChild(b);
    }
    document.body.insertBefore(bg, document.body.firstChild);
  }
  function confetti(n) {
    try { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var cs = ['#38B6FF', '#FFB020', '#FF6FB5', '#3DD47C', '#9B6BFF', '#FF5D73'];
    for (var i = 0; i < (n || 40); i++) {
      var c = document.createElement('i'); c.className = 'stk-cf';
      c.style.cssText = 'left:' + Math.random() * 100 + 'vw;background:' + cs[i % cs.length] + ';--dx:' + (Math.random() * 120 - 60) + 'px;animation-duration:' + (1.6 + Math.random() * 1.6) + 's;animation-delay:' + Math.random() * 0.4 + 's;' + (i % 3 ? '' : 'border-radius:50%');
      document.body.appendChild(c);
      setTimeout(function (x) { return function () { x.remove(); }; }(c), 3800);
    }
  }

  /* ---------- a sheet of big choices ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var open = null;
  function closeSheet() { if (open) { var o = open; open = null; o.remove(); } }
  function sheet(o) {
    closeSheet(); sound("whoosh");
    var bg = document.createElement('div'); bg.className = 'stk-sheetbg';
    var items = o.items || [], rows = o.rows || [];
    bg.innerHTML = '<div class="stk-sheet" role="dialog" aria-label="' + esc(o.title) + '"><div class="stk-sheet-h"><b>' + esc(o.title) + '</b><button type="button" class="stk-round" data-x aria-label="Close">✕</button></div>' +
      (items.length ? '<div class="stk-choices">' + items.map(function (it, i) {
        return '<button type="button" class="stk-choice" data-i="' + i + '" style="--c:' + (it.c || '#38B6FF') + '"><span class="ic">' + (it.ic ? '<img src="' + esc(it.ic) + '" alt="">' : '') + '</span><span>' + esc(it.t) + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '</span></button>';
      }).join('') + '</div>' : '') +
      (rows.length ? '<div class="stk-list"' + (items.length ? ' style="margin-top:16px"' : '') + '>' + rows.map(function (r, i) {
        return '<button type="button" class="stk-row" data-r="' + i + '">' + (r.ic ? '<img src="' + esc(r.ic) + '" alt="">' : '') + '<span style="flex:1">' + esc(r.t) + '</span>' + (r.right ? '<b>' + esc(r.right) + '</b>' : '') + '</button>';
      }).join('') + '</div>' : '') + '</div>';
    function run(x) { if (!x) return; if (x.keep !== true) closeSheet(); if (x.fn) x.fn(); else if (x.go) location.href = x.go; }
    bg.addEventListener('click', function (e) {
      if (e.target === bg || e.target.closest('[data-x]')) { closeSheet(); return; }
      var c = e.target.closest('[data-i]'), r = e.target.closest('[data-r]');
      if (c) run(items[+c.getAttribute('data-i')]); else if (r) run(rows[+r.getAttribute('data-r')]);
    });
    document.body.appendChild(bg); open = bg;
    stagger(bg.querySelector('.stk-choices'));
    if (o.onOpen) try { o.onOpen(bg); } catch (e) {}
    return bg;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) closeSheet(); });

  /* Material ripple: a circle grows from the finger on cards and buttons */
  var RIP = '.hm-tile,.stk-choice,.stk-row,.stk-btn,.stk-round,.h-card,.h-chip,.kqa-tile,.sk-nav button,.selection-card,.k3go,#kqFab,.tabs button,.ch-tabs button,.plays button,.hm-actions > button';
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest(RIP); if (!el || el.disabled) return;
    try {
      var cs = getComputedStyle(el); if (cs.position === 'static') el.style.position = 'relative';
      var r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, box = document.createElement('span'), dot = document.createElement('i');
      box.className = 'stk-rip' + (/rgba?\((2[3-5]\d|1\d\d), ?(2[3-5]\d|1\d\d), ?(2[3-5]\d|1\d\d)/.test(cs.backgroundColor) || cs.backgroundColor === 'rgba(0, 0, 0, 0)' ? ' dark' : '');
      dot.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
      box.appendChild(dot); el.appendChild(box);
      setTimeout(function () { box.remove(); }, 600);
    } catch (x) {}
  }, { passive: true });

  window.Sticker = { sound: sound, stagger: stagger, bubbles: bubbles, confetti: confetti, sheet: sheet, closeSheet: closeSheet, base: BASE };
})();

/* ============================================================
   LANGUAGES: the app's menus and buttons in 15 languages.
   The pages are written in English. When another language is chosen, this file swaps the
   English words on the page for that language (i18n/<code>.js, made by tools/i18n/build.py),
   also in parts drawn later. English users load nothing more than this file.
     kq_dev_lang (localStorage, one choice for the phone) = 'es' …; nothing saved = the phone's own
     language for a new family, English for a phone that already uses the app.
   Questions, stories and rhymes are NOT translated: on pages that show them only whole
   sentences of ours and a few button words change (STRICT), never a single answer word.
     KQI18n.lang, KQI18n.pick(), KQI18n.t(text), KQI18n.words(), KQI18n.say(text)
   ============================================================ */
(function () {
  'use strict';
  if (window.KQI18n) return;
  var BASE = (function () { try { return document.currentScript.src.replace(/i18n\.js[^/]*$/, ''); } catch (e) { return ''; } })();
  var KEY = 'kq_dev_lang';
  // code: [own name, speech code, file]
  var L = {
    en: ['English', 'en-US', 'i18n/en.js?v=fb94857d'], hi: ['हिंदी', 'hi-IN', 'i18n/hi.js?v=d1bb45d1'], mr: ['मराठी', 'mr-IN', 'i18n/mr.js?v=96c472a6'], bn: ['বাংলা', 'bn-IN', 'i18n/bn.js?v=ce15d1e3'],
    ta: ['தமிழ்', 'ta-IN', 'i18n/ta.js?v=b1cd3994'], te: ['తెలుగు', 'te-IN', 'i18n/te.js?v=ef4d03ae'], gu: ['ગુજરાતી', 'gu-IN', 'i18n/gu.js?v=e8b2abdd'], kn: ['ಕನ್ನಡ', 'kn-IN', 'i18n/kn.js?v=c75c7074'],
    es: ['Español', 'es-MX', 'i18n/es.js?v=8f3a2065'], pt: ['Português', 'pt-BR', 'i18n/pt.js?v=b8b8662c'], id: ['Bahasa Indonesia', 'id-ID', 'i18n/id.js?v=ecb128e6'], fil: ['Filipino', 'fil-PH', 'i18n/fil.js?v=6c58eda9'],
    ru: ['Русский', 'ru-RU', 'i18n/ru.js?v=3eef46ea'], tr: ['Türkçe', 'tr-TR', 'i18n/tr.js?v=184f270e'], vi: ['Tiếng Việt', 'vi-VN', 'i18n/vi.js?v=d61eee94']
  };
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function keep(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function phoneLang() {
    var a = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase().split('-')[0];
    a = { in: 'id', tl: 'fil' }[a] || a; return L[a] ? a : 'en';
  }
  var lang = ls(KEY);
  if (!L[lang]) {
    var used = ls('kq_prefs') || ls('kq_nick') || ls('kq_profiles') || ls('kq_last_class');   // already plays in English: do not change it by itself
    lang = used ? 'en' : phoneLang(); keep(KEY, lang);
  }
  // English outside India: the class names that country uses (by the phone's time zone; many Indian phones say "en-US")
  var REG = null;
  if (lang === 'en') {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var N = /^(America|US|Canada)\/|^Pacific\/Honolulu$|^Asia\/Manila$/.test(tz) ? ['Preschool', 'Kindergarten', 'Grade', 'grade'] : /^Europe\/(London|Belfast)$|^GB$/.test(tz) ? ['Nursery', 'Reception', 'Year', 'year'] : null;
    if (N) REG = { LKG: N[0], UKG: N[1], 'Class #': N[2] + ' #', 'Which class are you in?': 'Which ' + N[3] + ' are you in?', 'Hi @! Which class are you in?': 'Hi @! Which ' + N[3] + ' are you in?', 'Select Class': 'Select ' + N[2], 'Change class': 'Change ' + N[3], "Choose the student's class to begin.": "Choose the student's " + N[3] + ' to begin.' };
  }
  var D = REG && { t: REG }, waiting = [];

  /* ---- one text ---- */
  var EDGE = /^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u;
  function nick() { var n = (ls('kq_nick') || '').trim().split(/\s+/)[0] || ''; return n.length > 1 ? n : ''; }
  // the same words with another ending or a symbol in front: "🎯 Quiz", "Next ›", "Hi Aarav!"
  function look(s, strict) {
    var nums = [], me = nick(), k = s.replace(/’/g, "'");
    if (me && k.indexOf(me) >= 0) k = k.split(me).join('@');
    k = k.replace(/\d+/g, function (n) { nums.push(n); return '#'; });
    var v = D.t[k]; if (v == null) return null;
    if (strict && k.indexOf(' ') < 0 && !UI[k]) return null;
    return v.replace(/#/g, function () { return nums.length ? nums.shift() : ''; }).split('@').join(me);
  }
  var UI = {}; 'Start Next Back Close Cancel Skip Play! Leave Pause Previous Done Finish Score Easy Medium Hard Loading… Correct! Oops! Grown-ups Change LKG UKG'.split(' ').forEach(function (x) { UI[x] = 1; });
  function one(s, strict) {
    var v = look(s, strict); if (v != null) return v;
    var m = EDGE.exec(s); if (!m || !m[2]) return null;
    // keep . ! ? … when the list has them, else leave them outside
    var end = /^[.!?…]+/.exec(m[3]); if (end) { v = look(m[2] + end[0], strict); if (v != null) return m[1] + v + m[3].slice(end[0].length); }
    v = look(m[2], strict); return v == null ? null : m[1] + v + m[3];
  }
  function tr(text, strict) {
    if (!D || !/[A-Za-z]/.test(text)) return null;
    var s = text.replace(/\s+/g, ' ').trim(); if (!s || s.length > 160) return null;
    var v = one(s, strict);
    if (v == null && / [·•] /.test(s)) {   // "Today • Tue 15 Dec • points …": each part on its own
      var hit = false; v = s.split(/( [·•] )/).map(function (p) { var r = / [·•] /.test(p) ? null : one(p, strict); if (r != null) hit = true; return r == null ? p : r; }).join(''); if (!hit) v = null;
    }
    return v == null ? null : (/^\s/.test(text) ? ' ' : '') + v + (/\s$/.test(text) ? ' ' : '');
  }

  /* ---- the page ---- */
  var path = location.pathname.replace(/\/$/, '/index.html');
  var MENU = /\/(quiz-home|leaderboard|fun|teacher)\.html$|\/(games|multiplayer|activities|c)\/index\.html$/;
  var STRICT = !MENU.test(path);
  // never touched: question and answer text, story pages, players' names, code typed by a child
  var OFF = 'script,style,noscript,textarea,code,[translate="no"],.opts,.opt,.spool,.kqa-opts,.kqa-opt,.question-card,.reader,.q h3,.nm-user,.pname,#currentUserDisplay,.kq-keep';
  // single words are safe here: the names of topics and story shelves
  var TILES = '.gate-or,.kcard,.tab,.info small,.ccard,.kqa-tile,.chip,.chips,.kqa-chips,h1,h2,.kqa-bar,.kq-vs';
  function doText(n) {
    var p = n.parentElement; if (!p || p.closest(OFF)) return;
    var v = tr(n.data, STRICT && !p.closest(TILES)); if (v != null && v !== n.data) n.data = v;
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && root.closest(OFF)) return;
    var w = document.createTreeWalker(root, 4), n, all = []; while ((n = w.nextNode())) all.push(n); all.forEach(doText);
    if (root.querySelectorAll) root.querySelectorAll('input[placeholder]').forEach(function (i) { var v = tr(i.placeholder, false); if (v) i.placeholder = v; });
    if (root.shadowRoot) watch(root.shadowRoot);
    if (root.querySelectorAll) root.querySelectorAll('[data-i18n-shadow]').forEach(function (h) { if (h.shadowRoot) watch(h.shadowRoot); });
  }
  function watch(root) {
    if (root.__kqI) return; root.__kqI = 1; walk(root);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { if (m.type === 'characterData') doText(m.target); else m.addedNodes.forEach(walk); });
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }
  function start() {
    document.documentElement.lang = lang; if (D && D.w) { waiting.forEach(function (f) { f(); }); waiting = []; }
    if (lang === 'en' && !REG) return;
    var go = function () { watch(document.body); };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  }
  function load() { var s = document.createElement('script'); s.src = BASE + L[lang][2]; s.onload = function () { D = window.KQ_I18N_D; if (REG) D.t = REG; start(); }; document.head.appendChild(s); }

  /* ---- voice: our own sentences are read in the chosen language when the phone can ---- */
  function canSpeak(c) {
    c = c || lang; if (c === 'en') return true;
    try { if (typeof Android !== 'undefined' && Android && typeof Android.speak === 'function') return c === 'hi' || (typeof Android.ttsCan === 'function' && !!Android.ttsCan(L[c][1])); } catch (e) { return false; }
    return !!window.speechSynthesis;
  }
  function say(text) {   // -> {text, lang} or null (leave it as it is)
    if (lang === 'en' || !D) return null;
    var v = tr(String(text), true); return v && canSpeak() ? { text: v.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/gu, '').trim(), lang: L[lang][1] } : null;
  }

  /* ---- choose ---- */
  function pick() {
    var old = document.getElementById('kqLang'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'kqLang'; o.setAttribute('translate', 'no'); o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Language');
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:rgba(30,16,70,.6);display:flex;align-items:center;justify-content:center;padding:14px;font-family:Fredoka,"Baloo 2",system-ui,sans-serif';
    var note = lang === 'en' ? 'Questions and stories are in English and Hindi' : tr('Questions and stories are in English and Hindi') || '';
    o.innerHTML = '<div style="background:#fff;border-radius:28px;max-width:440px;width:100%;max-height:92vh;overflow:auto;padding:16px;color:#1e1b4b">' +
      '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px"><b style="flex:1;font-size:21px">🌐 ' + (tr('Choose your language') || 'Choose your language') + '</b><button type="button" data-x aria-label="Close" style="border:0;background:#ede9fe;border-radius:50%;width:40px;height:40px;font-size:18px;cursor:pointer">✕</button></div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">' + Object.keys(L).map(function (c) {
        return '<button type="button" lang="' + c + '" data-l="' + c + '" style="border:3px solid ' + (c === lang ? '#7c3aed' : '#e5e7eb') + ';background:' + (c === lang ? '#f5f3ff' : '#fff') + ';border-radius:16px;padding:11px 6px;font:600 17px Fredoka,system-ui,sans-serif;color:#1e1b4b;cursor:pointer">' + L[c][0] + '</button>'; }).join('') +
      '</div><p style="margin:12px 2px 0;font-size:13px;color:#6b7280">' + note + '</p></div>';
    o.onclick = function (e) {
      var b = e.target.closest('[data-l]');
      if (b) { keep(KEY, b.dataset.l); if (b.dataset.l === lang) o.remove(); else location.reload(); return; }
      if (e.target === o || e.target.closest('[data-x]')) o.remove();
    };
    document.body.appendChild(o);
  }
  window.KQI18n = { lang: lang, LANGS: L, pick: pick, say: say, canSpeak: canSpeak, speech: L[lang][1],
    t: function (s) { return tr(s, false) || s; }, words: function () { return D && D.w; }, ready: function (f) { if (D && D.w) f(); else { waiting.push(f); if (lang === 'en' && !window.KQ_I18N_D) load(); } } };
  if (lang !== 'en') load(); else start();
})();

/* ============================================================
   SYLLABUS LESSONS — "learn the chapter" pages for syllabus/index.html.
   A subject's lessons live in syllabus/data/c<class>-<subject>-learn.js (SUBJECTS[].lf
   in syl.js), which calls SYL.lessons({ cls, id, ch: { <chapter n>: LESSON } }).
   LESSON = {
     learn:  [ SLIDE… ]                          animated cards, read aloud one by one
     worked: [ { t, head, st: [ SLIDE… ] }  or  { t, g: function () { return { head, st }; } } ]   solved step by step
     ways:   [ { t: 'problem', head, m: [ { t: 'method', ic: '🔢', st: [ SLIDE… ] } ] } ]          one problem, several methods
     games:  [ { t, s, ty: 'order'|'match'|'sort'|'build'|'keypad'|'clock'|'shade', n: rounds, g: function () { return ROUND; } } ]
     home:   [ { t, ic, x: 'what to do', list: [ 'step'… ] } ]                                      things to try at home
   }
   SLIDE = { t: 'title', x: 'text (spoken; **bold**)', v: HTML (from SYLL.V helpers below) }
   Visuals are plain HTML/SVG with CSS animations (delays set by the helpers), so they replay
   every time a card is shown. SYLL.steps.add/sub/mul/div make the column-method steps.
   ============================================================ */
(function () {
  'use strict';
  var A = KQA, esc = A.esc;
  var PL = ['O', 'T', 'H', 'Th', 'TTh'], PN = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands'];
  var PC = ['#2563eb', '#16a34a', '#ea580c', '#dc2626', '#7c3aed'];

  /* ---------- styles ---------- */
  var CSS =
    '.lcard{text-align:left}.lcard h2{text-align:center}' +
    '.ldots{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin:2px 0 6px}.ldots i{width:9px;height:9px;border-radius:50%;background:#e2e8f0}.ldots i.on{background:#8b5cf6;transform:scale(1.3)}.ldots i.done{background:#c4b5fd}' +
    '.lv{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;min-height:60px;margin:8px 0;text-align:center}' +
    '.lv svg{max-width:100%;height:auto}' +
    '.lx{font-size:19px;font-weight:700;line-height:1.4;margin:8px 2px;color:#1e1b4b}.lx b{color:#7c3aed}' +
    '.lhead{background:#fef3c7;border-radius:16px;padding:8px 12px;font-weight:800;font-size:19px;text-align:center;margin:6px 0}' +
    '.lnav{display:flex;gap:8px;margin-top:8px}.lnav .kqa-btn{margin-top:0}.lnav .sm{flex:0 0 64px;padding:13px 0}' +
    '.lbig{font-size:28px;font-weight:800;line-height:1.35;text-align:center}.lbig.s{font-size:22px}' +
    '.lp{display:inline-block;animation:lpop .45s cubic-bezier(.3,1.6,.5,1) both;animation-delay:var(--d,0s)}' +
    '@keyframes lpop{from{transform:scale(.2);opacity:0}}' +
    '.lfade{animation:lfade .6s both;animation-delay:var(--d,0s)}@keyframes lfade{from{opacity:0;transform:translateY(8px)}}' +
    '.lx-out{animation:lout .6s both;animation-delay:var(--d,0s)}@keyframes lout{to{opacity:.15;transform:scale(.8) rotate(-12deg)}}' +
    '.ldraw{stroke-dasharray:1;stroke-dashoffset:1;animation:ldraw .7s ease-out forwards;animation-delay:var(--d,0s)}@keyframes ldraw{to{stroke-dashoffset:0}}' +
    '.lgrow{transform-box:fill-box;transform-origin:bottom;animation:lgrow .8s ease-out both;animation-delay:var(--d,0s)}@keyframes lgrow{from{transform:scaleY(0)}}' +
    '.lhand{transform-origin:60px 60px;transform:rotate(var(--e));animation:lrot 2.2s ease-in-out .6s both}@keyframes lrot{from{transform:rotate(var(--s))}}' +
    '@keyframes lgrowx{from{transform:scaleX(0)}}' +
    '.lfill{animation:lfill .5s both;animation-delay:var(--d,0s)}@keyframes lfill{from{fill:#fff}}' +
    '.lgrp{display:inline-flex;flex-direction:column;align-items:center;gap:2px;margin:0 4px}.lgrp small{font-weight:800;font-size:13px}' +
    '.lpcs{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;max-width:150px;align-items:flex-end}' +
    '.lk0{color:' + PC[0] + '}.lk1{color:' + PC[1] + '}.lk2{color:' + PC[2] + '}.lk3{color:' + PC[3] + '}.lk4{color:' + PC[4] + '}' +
    '.lhl{background:#fde68a;border-radius:8px;padding:0 4px}' +
    '.ltab{border-collapse:collapse;margin:0 auto;font-weight:800;font-size:20px}.ltab td,.ltab th{border:2px solid #c4b5fd;padding:4px 10px;text-align:center}.ltab th{background:#ede9fe;font-size:15px}' +
    '.lcol{display:inline-grid;gap:0;font-weight:800;font-size:28px;font-family:"Baloo 2",monospace}.lcol>span{width:36px;height:40px;display:grid;place-items:center;position:relative}' +
    '.lcol .h{font-size:14px;height:22px}.lcol .c{font-size:17px;height:22px;color:#ea580c}.lcol .on{background:#fef08a;border-radius:6px}' +
    '.lcol .x{text-decoration:line-through;text-decoration-color:#ef4444;opacity:.55}.lcol .ln{border-top:3px solid #1e1b4b;height:4px}' +
    '.lcol .r{color:#16a34a}' +
    '.lpics{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:330px}' +
    '.lplate{display:inline-flex;flex-wrap:wrap;gap:2px;justify-content:center;align-content:center;width:84px;min-height:84px;border-radius:50%;background:#fef3c7;border:3px dashed #f59e0b;padding:8px;margin:3px}' +
    '.lring{display:inline-flex;flex-wrap:wrap;gap:2px;justify-content:center;border-radius:18px;border:3px solid #8b5cf6;padding:4px;margin:3px;max-width:110px}' +
    '.lnote{display:inline-grid;place-items:center;width:78px;height:40px;border-radius:6px;font-weight:800;color:#fff;font-size:17px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.45)}' +
    '.lcoin{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;font-weight:800;font-size:15px;background:radial-gradient(circle at 35% 30%,#fef9c3,#eab308);color:#713f12;box-shadow:inset 0 0 0 3px #ca8a04}' +
    '.lcoin.s{background:radial-gradient(circle at 35% 30%,#f8fafc,#94a3b8);color:#1e293b;box-shadow:inset 0 0 0 3px #64748b}' +
    /* hub on the chapter page */
    '.lhub{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}' +
    '.lhub button{border:none;border-radius:22px;padding:12px 10px;color:#fff;text-align:left;font-weight:800;font-size:17px;line-height:1.15;min-height:86px;box-shadow:0 5px 0 rgba(0,0,0,.12);position:relative}' +
    '.lhub button small{display:block;font-size:13px;opacity:.92;margin-top:2px}.lhub button .ok{position:absolute;right:8px;top:6px;font-size:16px}' +
    '.lhub button img{display:block;margin-bottom:4px}' +
    '.lhub .b1{background:linear-gradient(135deg,#8b5cf6,#ec4899)}.lhub .b2{background:linear-gradient(135deg,#0ea5e9,#6366f1)}.lhub .b3{background:linear-gradient(135deg,#f59e0b,#ef4444)}.lhub .b4{background:linear-gradient(135deg,#22c55e,#0d9488)}' +
    '.lmeth{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.lmeth button{border:none;border-radius:18px;background:#f5f3ff;box-shadow:0 4px 0 #ddd6fe;padding:10px 6px;font-weight:800;font-size:16px;color:#1e1b4b;min-height:74px}.lmeth button.seen{background:#dcfce7;box-shadow:0 4px 0 #86efac}' +
    '.lact{text-align:left}.lact ol{margin:6px 0 0 0;padding-left:22px;font-weight:700;font-size:17px;line-height:1.45}' +
    /* games */
    '.gq{font-size:22px;font-weight:800;line-height:1.3;margin:8px 0;text-align:center}' +
    '.gpool,.gslots{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}' +
    '.gb{border:none;border-radius:16px;background:#f5f3ff;box-shadow:0 4px 0 #ddd6fe;padding:10px 14px;font-weight:800;font-size:21px;color:#1e1b4b;min-width:64px}' +
    '.gb.ok{background:#bbf7d0;box-shadow:0 4px 0 #4ade80}.gb.no{background:#fecaca;box-shadow:0 4px 0 #f87171;animation:kqaShake .4s}.gb.sel{background:#fde68a;box-shadow:0 4px 0 #f59e0b}.gb.gone{visibility:hidden}' +
    '.gslots .gb{background:#dcfce7}.gslot{min-width:64px;min-height:50px;border:3px dashed #c4b5fd;border-radius:16px}' +
    '.gslot{display:grid;place-items:center;color:#c4b5fd;font-weight:800;font-size:18px}' +
    '.gml{position:relative;display:grid;grid-template-columns:1fr 1fr;column-gap:54px;row-gap:12px;margin:10px 0;touch-action:none;-webkit-user-select:none;user-select:none}' +
    '.gml svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}' +
    '.gml .gb{width:100%;font-size:17px;min-height:58px;position:relative;padding:8px 10px;line-height:1.2;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;transition:background .2s,box-shadow .2s}' +
    '.gml .gb::after{content:"";position:absolute;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:#fff;border:3px solid #a78bfa;box-sizing:border-box}' +
    '.gml .gb[data-s=l]::after{right:-10px}.gml .gb[data-s=r]::after{left:-10px}' +
    '.gml .gb.sel::after{background:#f59e0b;border-color:#f59e0b;animation:kqaPulse .8s infinite alternate}' +
    '.gml .gb.done{background:var(--pl);box-shadow:0 4px 0 var(--pc)}.gml .gb.done::after{background:var(--pc);border-color:var(--pc)}' +
    '.gml line{stroke-linecap:round;stroke-width:6}.gml line.drawn{stroke-dasharray:400;stroke-dashoffset:400;animation:gDraw .45s ease-out forwards}.gml line.bad{stroke:#ef4444;stroke-dasharray:8 8;transition:opacity .4s}' +
    '@keyframes gDraw{to{stroke-dashoffset:0}}@keyframes kqaPulse{from{transform:scale(1)}to{transform:scale(1.3)}}' +
    '.gitem{font-size:30px;font-weight:800;margin:10px 0;min-height:60px;display:flex;align-items:center;justify-content:center}' +
    '.gbins{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.gbins .gb{min-height:64px;font-size:18px;overflow-wrap:anywhere;padding:10px 6px}' +
    '.gdisp{font-size:34px;font-weight:800;background:#f8fafc;border:3px solid #c4b5fd;border-radius:16px;min-height:58px;display:grid;place-items:center;margin:8px auto;max-width:240px}' +
    '.gkeys{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:0 auto}.gkeys .gb{font-size:26px;padding:10px 0}' +
    '.gbuild{display:flex;flex-direction:column;gap:6px;margin:8px 0}.gbrow{display:flex;align-items:center;gap:8px;background:#f8fafc;border-radius:16px;padding:6px 8px}' +
    '.gbrow .gb{min-width:46px;padding:6px 0;font-size:24px}.gbrow .pcs{flex:1;display:flex;flex-wrap:wrap;gap:2px;align-items:center;min-height:40px}.gbrow .lb{font-weight:800;min-width:58px;text-align:center}' +
    '.gclk{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:320px;margin:0 auto}' +
    '@media (prefers-reduced-motion: reduce){.lp,.lfade,.ldraw,.lgrow,.lhand,.lfill,.lx-out{animation:none!important;stroke-dashoffset:0}}';
  (function () { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); })();

  /* ---------- helpers ---------- */
  function ico(e, px, d) {
    var code = Array.from(String(e)).map(function (c) { return c.codePointAt(0); }).filter(function (c) { return c !== 0xfe0f; }).map(function (c) { return c.toString(16); }).join('-');
    return '<img class="' + (d != null ? 'lp' : '') + '" style="vertical-align:middle;' + (d != null ? '--d:' + d + 's' : '') + '" src="../images/emoji/' + code + '.svg" alt="' + e + '" width="' + px + '" height="' + px + '" onerror="this.replaceWith(document.createTextNode(this.alt))">';
  }
  function F(n) { return Number(n).toLocaleString('en-IN'); }
  function digits(n) { return String(n).split('').reverse().map(Number); }   // ones first
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  // what the voice says: the sums' signs as words
  function speakable(s) {
    return String(s).replace(/<[^>]*>/g, ' ').replace(/\*\*/g, '')
      .replace(/(\d),(\d)/g, '$1$2')
      .replace(/(\d)\s*\/\s*(\d)/g, '$1 by $2')
      .replace(/(\d)\s*>\s*(\d)/g, '$1 is greater than $2').replace(/(\d)\s*<\s*(\d)/g, '$1 is less than $2')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/(\s)-(\s)/g, '$1minus$2')
      .replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/→/g, ', ')
      .replace(/₹\s?([\d.]+)/g, '$1 rupees').replace(/\s+/g, ' ').trim();
  }
  var HI = false;                                   // the subject is Hindi: Hindi labels and voice
  function T(en, hi) { return HI ? hi : en; }
  function say(s) { if (HI) A.say(String(s).replace(/<[^>]*>/g, ' ').replace(/\*\*/g, ''), { lang: 'hi-IN', rate: 0.9 }); else A.say(speakable(s), { lang: 'en-IN', rate: 0.9 }); }

  /* ---------- visuals (HTML strings) ---------- */
  var V = {};
  V.ico = ico;
  V.big = function (h, small) { return '<div class="lbig lfade' + (small ? ' s' : '') + '">' + h + '</div>'; };
  V.k = function (t, i) { return '<span class="lk' + i + '">' + t + '</span>'; };       // coloured by place: 0 ones … 3 thousands
  V.hl = function (t) { return '<span class="lhl">' + t + '</span>'; };
  V.row = function () { return '<div class="lv" style="margin:0">' + Array.prototype.slice.call(arguments).join('') + '</div>'; };
  V.col = function () { return '<div style="display:flex;flex-direction:column;align-items:center;gap:6px">' + Array.prototype.slice.call(arguments).join('') + '</div>'; };
  V.txt = function (t, sz, d) { return '<span class="lp" style="font-size:' + (sz || 30) + 'px;font-weight:800;--d:' + (d || 0) + 's">' + t + '</span>'; };
  /** a number with each digit in its place colour */
  V.num = function (n, sz) {
    var s = String(n), L = s.length;
    return '<span style="font-size:' + (sz || 40) + 'px;font-weight:800;letter-spacing:2px">' + s.split('').map(function (c, i) { return V.k(c, L - 1 - i); }).join('') + '</span>';
  };
  /* base-ten blocks: th (cube), h (flat), t (rod), o (unit) */
  function piece(kind, d) {
    var c = { th: PC[3], h: PC[2], t: PC[1], o: PC[0] }[kind], st = 'class="lp" style="--d:' + d + 's"', s;
    if (kind === 'o') return '<svg ' + st + ' viewBox="0 0 10 10" width="12" height="12"><rect x="1" y="1" width="8" height="8" rx="1.5" fill="' + c + '"/></svg>';
    if (kind === 't') {
      s = '<svg ' + st + ' viewBox="0 0 10 50" width="10" height="46"><rect x="1" y="1" width="8" height="48" rx="1.5" fill="' + c + '"/>';
      for (var i = 1; i < 10; i++) s += '<line x1="1" x2="9" y1="' + (1 + i * 4.8) + '" y2="' + (1 + i * 4.8) + '" stroke="#fff" stroke-width=".6"/>';
      return s + '</svg>';
    }
    if (kind === 'h') {
      s = '<svg ' + st + ' viewBox="0 0 50 50" width="44" height="44"><rect x="1" y="1" width="48" height="48" rx="2" fill="' + c + '"/>';
      for (var j = 1; j < 10; j++) s += '<line x1="' + (1 + j * 4.8) + '" x2="' + (1 + j * 4.8) + '" y1="1" y2="49" stroke="#fff" stroke-width=".6"/><line y1="' + (1 + j * 4.8) + '" y2="' + (1 + j * 4.8) + '" x1="1" x2="49" stroke="#fff" stroke-width=".6"/>';
      return s + '</svg>';
    }
    return '<svg ' + st + ' viewBox="0 0 60 60" width="50" height="50"><path d="M4 18 L18 4 L56 4 L42 18Z" fill="#f87171"/><path d="M42 18 L56 4 L56 42 L42 56Z" fill="#991b1b"/><rect x="4" y="18" width="38" height="38" fill="' + c + '"/>' +
      '<path d="M4 30.6H42M4 43.3H42M16.6 18V56M29.3 18V56" stroke="#fff" stroke-width=".8" opacity=".6"/></svg>';
  }
  V.piece = function (kind, count, d0) {
    var s = '', d = d0 || 0;
    for (var i = 0; i < count; i++) s += piece(kind, d + i * 0.12);
    return '<span class="lpcs" style="max-width:' + (kind === 'h' || kind === 'th' ? 160 : 140) + 'px">' + s + '</span>';
  };
  /** a number as blocks, grouped by place */
  V.blocks = function (n, opt) {
    opt = opt || {};
    var dg = digits(n), kinds = ['o', 't', 'h', 'th'], out = '', d = 0;
    for (var i = Math.min(dg.length, 4) - 1; i >= 0; i--) {
      if (!dg[i] && !opt.zeros) continue;
      out += '<span class="lgrp">' + V.piece(kinds[i], dg[i], d) + '<small class="lk' + i + '">' + dg[i] + ' ' + PN[i] + '</small></span>';
      d += dg[i] * 0.12 + 0.2;
    }
    return '<div class="lv" style="margin:0;align-items:flex-end">' + (out || '<b>0</b>') + '</div>';
  };
  /** spike abacus */
  V.abacus = function (n, places) {
    var dg = digits(n), P = places || Math.max(4, dg.length), w = P * 56 + 20, s = '<svg viewBox="0 0 ' + w + ' 190" width="' + Math.min(w, 300) + '">';
    s += '<rect x="4" y="150" width="' + (w - 8) + '" height="16" rx="6" fill="#92400e"/>';
    for (var i = 0; i < P; i++) {
      var x = 10 + (P - 1 - i) * 56 + 28, c = dg[i] || 0;
      s += '<line x1="' + x + '" x2="' + x + '" y1="20" y2="150" stroke="#78716c" stroke-width="4"/>';
      for (var b = 0; b < c; b++) s += '<ellipse class="lp" style="--d:' + ((P - 1 - i) * 0.4 + b * 0.1) + 's" cx="' + x + '" cy="' + (140 - b * 13) + '" rx="22" ry="7" fill="' + PC[i] + '" stroke="#fff"/>';
      s += '<text x="' + x + '" y="184" text-anchor="middle" font-size="17" font-weight="800" fill="' + PC[i] + '">' + PL[i] + '</text>';
    }
    return s + '</svg>';
  };
  /** place value chart; opt.val adds a row with each digit's value */
  V.chart = function (n, opt) {
    opt = opt || {};
    var dg = digits(n), P = Math.max(opt.places || 4, dg.length), h = '<table class="ltab lfade"><tr>';
    for (var i = P - 1; i >= 0; i--) h += '<th class="lk' + i + '">' + PL[i] + '</th>';
    h += '</tr><tr>';
    for (i = P - 1; i >= 0; i--) h += '<td class="lk' + i + '"><span class="lp" style="--d:' + (0.3 + (P - 1 - i) * 0.3) + 's">' + (dg[i] != null ? dg[i] : 0) + '</span></td>';
    h += '</tr>';
    if (opt.val) {
      h += '<tr>';
      for (i = P - 1; i >= 0; i--) h += '<td class="lk' + i + '" style="font-size:16px"><span class="lp" style="--d:' + (1.6 + (P - 1 - i) * 0.3) + 's">' + F((dg[i] || 0) * Math.pow(10, i)) + '</span></td>';
      h += '</tr>';
    }
    return h + '</table>';
  };
  /** a number line from lo to hi; hops = [[from, to], …] drawn as arcs one after another; mark = numbers circled */
  V.line = function (lo, hi, tick, hops, opt) {
    opt = opt || {};
    var W = 340, x0 = 26, x1 = W - 26, X = function (v) { return x0 + (v - lo) / (hi - lo) * (x1 - x0); };
    var every = opt.every || tick, s = '<svg viewBox="0 0 ' + W + ' 120" width="' + W + '">';
    s += '<line x1="8" x2="' + (W - 8) + '" y1="80" y2="80" stroke="#1e1b4b" stroke-width="3"/>';
    for (var v = lo; v <= hi + 1e-9; v += tick) {
      var lab = Math.abs((v - lo) % every) < 1e-9;
      s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + (lab ? 72 : 75) + '" y2="' + (lab ? 88 : 85) + '" stroke="#1e1b4b" stroke-width="2"/>';
      if (lab) s += '<text x="' + X(v) + '" y="106" text-anchor="middle" font-size="' + (opt.fs || 13) + '" font-weight="700" fill="#1e1b4b">' + (opt.fmt ? opt.fmt(v) : v) + '</text>';
    }
    (opt.mark || []).forEach(function (m, i) { s += '<circle class="lp" style="--d:' + (0.2 + i * 0.3) + 's" cx="' + X(m) + '" cy="80" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>'; });
    var d = 0.4;
    (hops || []).forEach(function (h, i) {
      var a = X(h[0]), b = X(h[1]), up = 80 - Math.min(52, 16 + Math.abs(b - a) * 0.35), col = h[1] >= h[0] ? '#16a34a' : '#dc2626';
      s += '<path class="ldraw" style="--d:' + d + 's" pathLength="1" d="M' + a + ' 76 Q' + (a + b) / 2 + ' ' + (up * 2 - 76) + ' ' + b + ' 76" fill="none" stroke="' + col + '" stroke-width="3"/>';
      s += '<text class="lp" style="--d:' + (d + 0.4) + 's" x="' + (a + b) / 2 + '" y="' + (up - 4) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + col + '">' + (h[2] || ((h[1] >= h[0] ? '+' : '−') + Math.abs(h[1] - h[0]))) + '</text>';
      s += '<circle class="lp" style="--d:' + (d + 0.6) + 's" cx="' + b + '" cy="80" r="6" fill="' + col + '"/>';
      d += 0.8;
    });
    return s + '</svg>';
  };
  /** emoji pictures; opt.cross = how many (at the end) get crossed out, opt.per = pictures per row */
  V.pics = function (e, n, opt) {
    opt = opt || {};
    var s = '', px = opt.px || (n > 20 ? 26 : 34);
    for (var i = 0; i < n; i++) {
      var out = opt.cross && i >= n - opt.cross;
      s += '<span class="lp" style="--d:' + (i * (opt.dt || 0.08)) + 's">' + (out ? '<span class="lx-out" style="display:inline-block;--d:' + (n * (opt.dt || 0.08) + 0.4 + (i - n + opt.cross) * 0.15) + 's">' + ico(e, px) + '</span>' : ico(e, px)) + '</span>';
      if (opt.per && (i + 1) % opt.per === 0 && i < n - 1) s += '<span style="flex-basis:100%;height:0"></span>';
    }
    return '<div class="lpics">' + s + '</div>';
  };
  /** an array: r rows of c, appearing row by row */
  V.array = function (r, c, e, px) {
    var s = '<div style="display:inline-flex;flex-direction:column;gap:3px">';
    for (var i = 0; i < r; i++) {
      s += '<div class="lp" style="--d:' + i * 0.35 + 's;display:flex;gap:3px">';
      for (var j = 0; j < c; j++) s += ico(e, px || (c > 8 ? 22 : 30));
      s += '</div>';
    }
    return s + '</div>';
  };
  /** sharing: total things dealt one by one onto g plates; the leftovers wait outside */
  V.share = function (total, g, e) {
    var each = Math.floor(total / g), rem = total % g, plates = [];
    for (var p = 0; p < g; p++) plates.push('');
    for (var i = 0; i < each * g; i++) plates[i % g] += ico(e, 22, 0.3 + i * 0.13);
    var s = plates.map(function (x) { return '<span class="lplate">' + x + '</span>'; }).join('');
    if (rem) { var r = ''; for (var k = 0; k < rem; k++) r += ico(e, 22, 0.5 + each * g * 0.13 + k * 0.2); s += '<div style="flex-basis:100%;font-weight:800;color:#b45309">Left over: ' + r + '</div>'; }
    return '<div class="lv" style="margin:0">' + s + '</div>';
  };
  /** grouping: total things put in rings of `size` */
  V.groups = function (total, size, e) {
    var s = '', i = 0, d = 0.2;
    while (i + size <= total) { var x = ''; for (var k = 0; k < size; k++) x += ico(e, 20); s += '<span class="lring lp" style="--d:' + d + 's">' + x + '</span>'; i += size; d += 0.4; }
    if (i < total) { var r = ''; for (; i < total; i++) r += ico(e, 20); s += '<span class="lp" style="--d:' + d + 's;font-weight:800;color:#b45309">+ ' + r + '</span>'; }
    return '<div class="lv" style="margin:0">' + s + '</div>';
  };
  /** a fraction picture: shape 'circle' | 'bar' | 'square'; k of n parts coloured (shown one by one) */
  V.frac = function (shape, n, k, opt) {
    opt = opt || {};
    var col = opt.c || '#f59e0b', sz = opt.px || 130, s, i;
    function fill(i) { return i < k ? '" class="lfill" style="--d:' + (0.4 + i * 0.3) + 's" fill="' + col : '" fill="#fff'; }
    if (shape === 'circle') {
      s = '<svg viewBox="0 0 120 120" width="' + sz + '" height="' + sz + '">';
      if (n === 1) return s + '<circle cx="60" cy="60" r="54' + fill(0) + '" stroke="#1e1b4b" stroke-width="2.5"/></svg>';
      for (i = 0; i < n; i++) {
        var a1 = i / n * 2 * Math.PI, a2 = (i + 1) / n * 2 * Math.PI;
        s += '<path data-i="' + i + '" d="M60 60 L' + (60 + 54 * Math.sin(a1)).toFixed(1) + ' ' + (60 - 54 * Math.cos(a1)).toFixed(1) + ' A54 54 0 0 1 ' + (60 + 54 * Math.sin(a2)).toFixed(1) + ' ' + (60 - 54 * Math.cos(a2)).toFixed(1) + ' Z' + fill(i) + '" stroke="#1e1b4b" stroke-width="2.5"/>';
      }
      return s + '</svg>';
    }
    if (shape === 'square' && (n === 4 || n === 9 || n === 16)) {
      var m = Math.sqrt(n), w = 110 / m;
      s = '<svg viewBox="0 0 120 120" width="' + sz + '" height="' + sz + '">';
      for (i = 0; i < n; i++) s += '<rect data-i="' + i + '" x="' + (5 + (i % m) * w) + '" y="' + (5 + Math.floor(i / m) * w) + '" width="' + w + '" height="' + w + fill(i) + '" stroke="#1e1b4b" stroke-width="2.5"/>';
      return s + '</svg>';
    }
    var bw = 220 / n;
    s = '<svg viewBox="0 0 230 60" width="' + Math.round(sz * 1.9) + '" height="' + Math.round(sz * 0.5) + '">';
    for (i = 0; i < n; i++) s += '<rect data-i="' + i + '" x="' + (5 + i * bw) + '" y="5" width="' + bw + '" height="50' + fill(i) + '" stroke="#1e1b4b" stroke-width="2.5"/>';
    return s + '</svg>';
  };
  /** a fraction written a over b */
  V.fr = function (a, b, sz) {
    sz = sz || 30;
    return '<span style="display:inline-flex;flex-direction:column;align-items:center;font-weight:800;font-size:' + sz + 'px;line-height:1;vertical-align:middle;margin:0 4px"><span class="lk3">' + a + '</span><span style="border-top:3px solid #1e1b4b;width:100%;margin:2px 0"></span><span class="lk0">' + b + '</span></span>';
  };
  /* flat and solid shapes */
  var SH = {
    square: '<rect x="15" y="15" width="70" height="70" rx="2" fill="C"/>',
    rectangle: '<rect x="5" y="25" width="90" height="50" rx="2" fill="C"/>',
    triangle: '<path d="M50 10 L92 85 L8 85Z" fill="C"/>',
    circle: '<circle cx="50" cy="50" r="40" fill="C"/>',
    oval: '<ellipse cx="50" cy="50" rx="45" ry="28" fill="C"/>',
    pentagon: '<path d="M50 8 L92 39 L76 88 L24 88 L8 39Z" fill="C"/>',
    hexagon: '<path d="M28 12 L72 12 L94 50 L72 88 L28 88 L6 50Z" fill="C"/>',
    rhombus: '<path d="M50 6 L88 50 L50 94 L12 50Z" fill="C"/>',
    cube: '<path d="M14 34 L34 16 L86 16 L66 34Z" fill="L"/><path d="M66 34 L86 16 L86 66 L66 86Z" fill="D"/><rect x="14" y="34" width="52" height="52" fill="C"/>',
    cuboid: '<path d="M6 42 L22 26 L94 26 L78 42Z" fill="L"/><path d="M78 42 L94 26 L94 64 L78 82Z" fill="D"/><rect x="6" y="42" width="72" height="40" fill="C"/>',
    sphere: '<defs><radialGradient id="gS" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="C"/></radialGradient></defs><circle cx="50" cy="50" r="40" fill="url(#gS)"/>',
    cylinder: '<rect x="22" y="22" width="56" height="58" fill="C"/><ellipse cx="50" cy="80" rx="28" ry="10" fill="D"/><ellipse cx="50" cy="22" rx="28" ry="10" fill="L"/>',
    cone: '<path d="M50 8 L80 78 L20 78Z" fill="C"/><ellipse cx="50" cy="78" rx="30" ry="10" fill="D"/>',
    pyramid: '<path d="M50 8 L88 74 L58 90Z" fill="D"/><path d="M50 8 L58 90 L12 76Z" fill="C"/>'
  };
  var SHC = { square: '#3b82f6', rectangle: '#22c55e', triangle: '#f59e0b', circle: '#ec4899', oval: '#a855f7', pentagon: '#14b8a6', hexagon: '#ef4444', rhombus: '#6366f1', cube: '#3b82f6', cuboid: '#f59e0b', sphere: '#ec4899', cylinder: '#22c55e', cone: '#f97316', pyramid: '#eab308' };
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function c(x) { return Math.max(0, Math.min(255, Math.round(f > 0 ? x + (255 - x) * f : x * (1 + f)))); } return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')'; }
  V.shape = function (name, px, d, label) {
    var c = SHC[name] || '#3b82f6';
    var body = SH[name].replace(/fill="C"/g, 'fill="' + c + '"').replace(/stop-color="C"/g, 'stop-color="' + c + '"').replace(/fill="L"/g, 'fill="' + shade(c, 0.45) + '"').replace(/fill="D"/g, 'fill="' + shade(c, -0.35) + '"');
    return '<span class="lgrp lp" style="--d:' + (d || 0) + 's"><svg viewBox="0 0 100 100" width="' + (px || 80) + '" height="' + (px || 80) + '">' + body + '</svg>' + (label === false ? '' : '<small>' + (label || name.charAt(0).toUpperCase() + name.slice(1)) + '</small>') + '</span>';
  };
  /** a clock; with toH/toM the hands turn from (h, m) to (toH, toM) */
  V.clock = function (h, m, toH, toM, px) {
    var s = '<svg viewBox="0 0 120 120" width="' + (px || 170) + '" height="' + (px || 170) + '"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#6366f1" stroke-width="5"/>';
    for (var i = 0; i < 60; i++) { var a = i * Math.PI / 30, r1 = i % 5 ? 52 : 49; s += '<line x1="' + (60 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (60 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (60 + 54 * Math.sin(a)).toFixed(1) + '" y2="' + (60 - 54 * Math.cos(a)).toFixed(1) + '" stroke="#94a3b8" stroke-width="' + (i % 5 ? 0.8 : 1.8) + '"/>'; }
    for (i = 1; i <= 12; i++) { var b = i * Math.PI / 6; s += '<text x="' + (60 + 40 * Math.sin(b)).toFixed(1) + '" y="' + (65 - 40 * Math.cos(b)).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#1e1b4b">' + i + '</text>'; }
    function ang(hh, mm) { return [((hh % 12) + mm / 60) * 30, mm * 6]; }
    var s0 = ang(h, m), e0 = toH != null ? ang(toH, toM) : s0;
    if (toH != null && e0[1] < s0[1]) e0[1] += 360;   // the minute hand goes forward
    if (toH != null && e0[0] < s0[0]) e0[0] += 360;
    s += '<line class="lhand" style="--s:' + s0[0] + 'deg;--e:' + e0[0] + 'deg" x1="60" y1="60" x2="60" y2="34" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>';
    s += '<line class="lhand" style="--s:' + s0[1] + 'deg;--e:' + e0[1] + 'deg" x1="60" y1="60" x2="60" y2="18" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"/>';
    return s + '<circle cx="60" cy="60" r="4" fill="#1e1b4b"/></svg>';
  };
  /** notes and coins: V.money([500, 100, 10, 5, 2, 1]) */
  var NOTE = { 2000: '#d946ef', 500: '#78716c', 200: '#f59e0b', 100: '#8b5cf6', 50: '#06b6d4', 20: '#84cc16', 10: '#b45309' };
  V.money = function (list, d0) {
    return '<div class="lv" style="margin:0">' + list.map(function (v, i) {
      var st = ' lp" style="--d:' + ((d0 || 0) + i * 0.15) + 's';
      if (NOTE[v]) return '<span class="lnote' + st + ';background:' + NOTE[v] + '">₹' + v + '</span>';
      if (v < 1) return '<span class="lcoin s' + st + '">' + Math.round(v * 100) + 'p</span>';
      return '<span class="lcoin' + st + '">₹' + v + '</span>';
    }).join('') + '</div>';
  };
  /** one small note or coin (for games) */
  V.cash = function (v) {
    if (NOTE[v]) return '<span class="lnote" style="width:44px;height:24px;font-size:11px;background:' + NOTE[v] + '">₹' + v + '</span>';
    return '<span class="lcoin" style="width:26px;height:26px;font-size:10px">₹' + v + '</span>';
  };
  /** a bar graph that grows */
  V.bars = function (labels, vals, opt) {
    opt = opt || {};
    var mx = Math.max.apply(null, vals), top = Math.ceil(mx / (opt.step || 1)) * (opt.step || 1), W = 60 + labels.length * 62, H = 190, c = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + Math.min(W, 340) + '">', Y = function (v) { return 150 - v / top * 130; };
    for (var v = 0; v <= top; v += (opt.step || 1)) s += '<line x1="36" x2="' + (W - 6) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#e2e8f0"/><text x="30" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="11" font-weight="700">' + v + '</text>';
    labels.forEach(function (l, i) {
      var x = 46 + i * 62;
      s += '<rect class="lgrow" style="--d:' + (0.3 + i * 0.3) + 's" x="' + x + '" y="' + Y(vals[i]) + '" width="40" height="' + (150 - Y(vals[i])) + '" rx="4" fill="' + c[i % c.length] + '"/>';
      s += '<text x="' + (x + 20) + '" y="168" text-anchor="middle" font-size="12" font-weight="800">' + l + '</text>';
      if (opt.show) s += '<text class="lp" style="--d:' + (1 + i * 0.3) + 's" x="' + (x + 20) + '" y="' + (Y(vals[i]) - 4) + '" text-anchor="middle" font-size="12" font-weight="800">' + vals[i] + '</text>';
    });
    return s + '<line x1="36" x2="36" y1="14" y2="150" stroke="#1e1b4b" stroke-width="2"/><line x1="36" x2="' + (W - 6) + '" y1="150" y2="150" stroke="#1e1b4b" stroke-width="2"/></svg>';
  };
  /** tally marks, drawn stroke by stroke */
  V.tally = function (n, d0) {
    var s = '<svg viewBox="0 0 ' + (Math.ceil(n / 5) * 46 + 6) + ' 50" height="46">', d = d0 || 0.2;
    for (var g = 0; g * 5 < n; g++) {
      var x = 6 + g * 46, k = Math.min(5, n - g * 5);
      for (var i = 0; i < Math.min(4, k); i++) { s += '<line class="ldraw" pathLength="1" style="--d:' + d + 's" x1="' + (x + i * 8) + '" x2="' + (x + i * 8) + '" y1="6" y2="44" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>'; d += 0.2; }
      if (k === 5) { s += '<line class="ldraw" pathLength="1" style="--d:' + d + 's" x1="' + (x - 4) + '" x2="' + (x + 28) + '" y1="40" y2="10" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>'; d += 0.3; }
    }
    return s + '</svg>';
  };
  V.table = function (rows, head) {
    var h = '<table class="ltab lfade">';
    if (head) h += '<tr>' + head.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>';
    return h + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  };
  /** a ruler 0…cm with something lying on it, `len` cm long */
  V.ruler = function (cm, e, len, from) {
    from = from || 0;
    var W = 330, u = (W - 30) / cm, s = '<svg viewBox="0 0 ' + W + ' 110" width="' + W + '">';
    if (len) s += '<rect class="lgrow" style="transform-origin:left;transform-box:fill-box;animation-name:lgrowx" x="' + (15 + from * u) + '" y="14" width="' + len * u + '" height="26" rx="13" fill="#f59e0b"/>' + (e ? '<text x="' + (15 + (from + len / 2) * u) + '" y="34" text-anchor="middle" font-size="18">' + e + '</text>' : '');
    s += '<rect x="5" y="48" width="' + (W - 10) + '" height="52" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
    for (var i = 0; i <= cm * 2; i++) { var x = 15 + i * u / 2, big = i % 2 === 0; s += '<line x1="' + x + '" x2="' + x + '" y1="48" y2="' + (big ? 68 : 60) + '" stroke="#78350f" stroke-width="' + (big ? 2 : 1) + '"/>'; if (big) s += '<text x="' + x + '" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">' + i / 2 + '</text>'; }
    return s + '<text x="' + (W - 14) + '" y="96" text-anchor="end" font-size="10" font-weight="800" fill="#78350f">cm</text></svg>';
  };
  /** a balance: left and right HTML, tilt -1 (left down), 0, 1 (right down) */
  V.balance = function (left, right, tilt) {
    var deg = (tilt || 0) * 10;
    return '<div style="position:relative;width:300px;height:170px;margin:0 auto">' +
      '<div style="position:absolute;left:146px;top:40px;width:8px;height:110px;background:#78716c;border-radius:4px"></div><div style="position:absolute;left:110px;top:146px;width:80px;height:14px;background:#57534e;border-radius:7px"></div>' +
      '<div class="lfade" style="position:absolute;left:10px;top:30px;width:280px;transform:rotate(' + deg + 'deg);transition:transform 1s">' +
      '<div style="height:6px;background:#57534e;border-radius:3px"></div>' +
      '<div style="position:absolute;left:0;top:6px;width:110px;display:flex;flex-direction:column;align-items:center"><div style="transform:rotate(' + (-deg) + 'deg);text-align:center;min-height:50px">' + left + '</div><div style="width:110px;height:10px;border-radius:0 0 50px 50px;background:#a8a29e"></div></div>' +
      '<div style="position:absolute;right:0;top:6px;width:110px;display:flex;flex-direction:column;align-items:center"><div style="transform:rotate(' + (-deg) + 'deg);text-align:center;min-height:50px">' + right + '</div><div style="width:110px;height:10px;border-radius:0 0 50px 50px;background:#a8a29e"></div></div></div></div>';
  };
  /** a measuring jug filled to ml (of max) */
  V.jug = function (ml, max, label) {
    max = max || 1000;
    var h = 120 * ml / max, s = '<svg viewBox="0 0 120 160" width="110">';
    s += '<rect class="lgrow" x="20" y="' + (140 - h) + '" width="70" height="' + h + '" fill="#38bdf8"/>';
    s += '<path d="M20 15 V140 H90 V15 M90 40 Q112 45 110 70 Q108 92 90 96" fill="none" stroke="#1e1b4b" stroke-width="3"/>';
    for (var i = 1; i <= 4; i++) { var y = 140 - i * 30; s += '<line x1="20" x2="34" y1="' + y + '" y2="' + y + '" stroke="#1e1b4b" stroke-width="2"/><text x="38" y="' + (y + 4) + '" font-size="10" font-weight="800">' + (max * i / 4 >= 1000 ? max * i / 4 / 1000 + ' L' : max * i / 4 + ' mL') + '</text>'; }
    return '<span class="lgrp">' + s + '</svg>' + (label ? '<small>' + label + '</small>' : '') + '</span>';
  };
  /** something with its line of symmetry (dashed, drawn in) */
  V.sym = function (inner, px, horiz) {
    px = px || 120;
    return '<span style="position:relative;display:inline-block;width:' + px + 'px;height:' + px + 'px;line-height:' + px + 'px;font-size:' + Math.round(px * 0.8) + 'px;font-weight:800;text-align:center">' + inner +
      '<svg viewBox="0 0 100 100" width="' + px + '" height="' + px + '" style="position:absolute;left:0;top:0"><line class="ldraw" pathLength="1" style="--d:.4s" ' + (horiz ? 'x1="0" x2="100" y1="50" y2="50"' : 'x1="50" x2="50" y1="0" y2="100"') + ' stroke="#dc2626" stroke-width="3" stroke-dasharray="6 5"/></svg></span>';
  };
  /** a month: days, first weekday (0 = Sunday), days to ring */
  V.month = function (name, days, first, ring) {
    ring = ring || [];
    var h = '<table class="ltab lfade" style="font-size:15px"><tr><th colspan="7">' + name + '</th></tr><tr>' + ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr><tr>', c = 0;
    for (var i = 0; i < first; i++, c++) h += '<td></td>';
    for (var d = 1; d <= days; d++, c++) { if (c && c % 7 === 0) h += '</tr><tr>'; h += '<td style="padding:2px 6px' + (ring.indexOf(d) >= 0 ? ';background:#fde68a' : '') + '">' + d + '</td>'; }
    return h + '</tr></table>';
  };

  /* ---------- column methods, step by step ---------- */
  // grid: cols = places (ones = 0); rows of {cells: {place: text}, op, cls}
  function grid(P, rows, hi) {
    var h = '<div class="lcol" style="grid-template-columns:repeat(' + (P + 1) + ',36px)">';
    rows.forEach(function (r) {
      h += '<span class="' + (r.cls || '') + '">' + (r.op || '') + '</span>';
      for (var i = P - 1; i >= 0; i--) {
        var c = r.cells[i], cls = (r.cls || '') + (hi === i && r.cls !== 'h' && r.cls !== 'ln' ? ' on' : '');
        if (r.cls === 'h') cls += ' lk' + i;
        if (c && typeof c === 'object') { cls += ' ' + c.c; c = c.t; }
        h += '<span class="' + cls + '">' + (c == null ? '' : c) + '</span>';
      }
    });
    return h + '</div>';
  }
  function hdr(P) { var c = {}; for (var i = 0; i < P; i++) c[i] = PL[i]; return { cls: 'h', cells: c }; }
  function cellsOf(n) { var c = {}; digits(n).forEach(function (d, i) { c[i] = d; }); return c; }
  var steps = {};
  /** a + b in columns, one place at a time */
  steps.add = function (a, b) {
    var A1 = digits(a), B1 = digits(b), sum = a + b, P = String(sum).length, carry = {}, res = {}, st = [], c = 0;
    var top = cellsOf(a), bot = cellsOf(b);
    function snap(hi) { return grid(P, [hdr(P), { cls: 'c', cells: Object.assign({}, carry) }, { cells: top }, { op: '+', cells: bot }, { cls: 'ln', cells: {} }, { cls: 'r', cells: Object.assign({}, res) }], hi); }
    st.push({ t: 'Set it up', x: 'Write the numbers one below the other: **ones under ones, tens under tens**, hundreds under hundreds. Always start adding from the **ones**.', v: snap(-1) });
    var L = Math.max(A1.length, B1.length);
    for (var i = 0; i < L; i++) {
      var x = A1[i] || 0, y = B1[i] || 0, t = x + y + c, was = c;
      res[i] = t % 10; c = t >= 10 ? 1 : 0;
      if (c) carry[i + 1] = 1;
      var say1 = cap(PN[i]) + ': ' + x + ' + ' + y + (was ? ' + **1 carried**' : '') + ' = ' + t + '. ';
      st.push({ t: cap(PN[i]), x: say1 + (c ? 'That is more than 9, so write **' + t % 10 + '** and **carry 1** to the ' + PN[i + 1] + '.' : 'Write **' + t + '** in the ' + PN[i] + ' place.'), v: snap(i) });
    }
    if (c) { res[L] = 1; st.push({ t: cap(PN[L]), x: 'There is nothing else in the ' + PN[L] + ', so the carried **1** goes down to the answer.', v: snap(L) }); }
    st.push({ t: 'Answer', x: F(a) + ' + ' + F(b) + ' = **' + F(sum) + '**. Check: does it make sense? ' + F(sum) + ' is bigger than both numbers. 👍', v: snap(-1) });
    return { head: F(a) + ' + ' + F(b) + ' = ?', st: st };
  };
  /** a − b in columns with borrowing (also across zeros) */
  steps.sub = function (a, b) {
    var T = digits(a), B1 = digits(b), P = T.length, cur = T.slice(), res = {}, st = [];
    var bot = cellsOf(b);
    function snap(hi) {
      var top = {}, mod = {};
      for (var i = 0; i < P; i++) { if (cur[i] !== T[i]) { top[i] = { t: T[i], c: 'x' }; mod[i] = cur[i]; } else top[i] = T[i]; }
      return grid(P, [hdr(P), { cls: 'c', cells: mod }, { cells: top }, { op: '−', cells: bot }, { cls: 'ln', cells: {} }, { cls: 'r', cells: Object.assign({}, res) }], hi);
    }
    st.push({ t: 'Set it up', x: 'Write the **bigger number on top**, places lined up. Start from the **ones**. If the top digit is smaller, we **borrow** from the next place.', v: snap(-1) });
    for (var i = 0; i < P; i++) {
      var y = B1[i] || 0, txt = '';
      if (cur[i] < y) {
        var j = i + 1; while (cur[j] === 0) j++;
        if (j === i + 1) {
          txt = cur[i] + ' is smaller than ' + y + ', so borrow **1 ' + PN[i + 1].replace(/s$/, '') + '** from the ' + PN[i + 1] + ': ' + cur[j] + ' becomes ' + (cur[j] - 1) + ', and ' + cur[i] + ' becomes ' + (cur[i] + 10) + '. ';
        } else {
          txt = cur[i] + ' is smaller than ' + y + ', but the ' + PN[i + 1] + ' place has 0. So go to the ' + PN[j] + ': ' + cur[j] + ' becomes ' + (cur[j] - 1) + ', the zeros in between become **9**, and ' + cur[i] + ' becomes ' + (cur[i] + 10) + '. ';
        }
        cur[j]--; for (var k = j - 1; k > i; k--) cur[k] = 9; cur[i] += 10;
      }
      res[i] = cur[i] - y;
      if (i === P - 1 && res[i] === 0 && P > 1) { delete res[i]; st.push({ t: cap(PN[i]), x: txt + cur[i] + ' − ' + y + ' = 0. A zero at the very front is not written.', v: snap(i) }); continue; }
      st.push({ t: cap(PN[i]), x: txt + cur[i] + ' − ' + y + ' = **' + (cur[i] - y) + '**.', v: snap(i) });
    }
    st.push({ t: 'Answer', x: F(a) + ' − ' + F(b) + ' = **' + F(a - b) + '**. Check by adding: ' + F(a - b) + ' + ' + F(b) + ' = ' + F(a) + ' ✓', v: snap(-1) });
    return { head: F(a) + ' − ' + F(b) + ' = ?', st: st };
  };
  /** a × b (b one digit) in columns with carrying */
  steps.mul = function (a, b) {
    var A1 = digits(a), prod = a * b, P = String(prod).length, carry = {}, res = {}, st = [], c = 0;
    var top = cellsOf(a), bot = {}; bot[0] = b;
    function snap(hi) { return grid(P, [hdr(P), { cls: 'c', cells: Object.assign({}, carry) }, { cells: top }, { op: '×', cells: bot }, { cls: 'ln', cells: {} }, { cls: 'r', cells: Object.assign({}, res) }], hi); }
    st.push({ t: 'Set it up', x: 'Write ' + F(a) + ' and put **' + b + '** under the ones. We multiply **every digit** of ' + F(a) + ' by ' + b + ', starting from the ones.', v: snap(-1) });
    for (var i = 0; i < A1.length; i++) {
      var p = A1[i] * b, t = p + c, was = c;
      res[i] = t % 10; c = Math.floor(t / 10);
      if (c) carry[i + 1] = c;
      st.push({ t: cap(PN[i]), x: cap(PN[i]) + ': ' + A1[i] + ' × ' + b + ' = ' + p + (was ? ', plus **' + was + ' carried** = ' + t : '') + '. ' + (c ? 'Write **' + t % 10 + '**, carry **' + c + '**.' : 'Write **' + t + '**.'), v: snap(i) });
    }
    if (c) { res[A1.length] = c; st.push({ t: 'Last carry', x: 'Nothing is left to multiply, so the carried **' + c + '** goes down.', v: snap(A1.length) }); }
    st.push({ t: 'Answer', x: F(a) + ' × ' + b + ' = **' + F(prod) + '**.', v: snap(-1) });
    return { head: F(a) + ' × ' + b + ' = ?', st: st };
  };
  /** a ÷ b (b one digit): long division */
  steps.div = function (a, b) {
    var D = String(a).split('').map(Number), K = D.length, q = [], lines = [], st = [], cur = 0, started = false, pre = '';
    function snap(hi) {
      var h = '<div class="lcol" style="grid-template-columns:44px repeat(' + K + ',34px);font-size:26px">';
      h += '<span></span>'; for (var i = 0; i < K; i++) h += '<span class="r' + (hi === i ? ' on' : '') + '">' + (q[i] != null ? q[i] : '') + '</span>';
      h += '<span style="border-right:3px solid #1e1b4b">' + b + '</span>'; for (i = 0; i < K; i++) h += '<span style="border-top:3px solid #1e1b4b">' + D[i] + '</span>';
      lines.forEach(function (l) {
        h += '<span style="color:#dc2626">' + (l.minus ? '−' : '') + '</span>';
        var s = String(l.n), st0 = l.end - s.length + 1;
        for (var i = 0; i < K; i++) h += '<span style="' + (l.ul && i >= st0 && i <= l.end ? 'border-bottom:3px solid #1e1b4b;' : '') + (l.minus ? 'color:#dc2626' : '') + '">' + (i >= st0 && i <= l.end ? s.charAt(i - st0) : (l.down === i ? '<b class="lk0">' + D[i] + '</b>' : '')) + '</span>';
      });
      return h + '</div>';
    }
    st.push({ t: 'Set it up', x: 'Write ' + a + ' inside the house and ' + b + ' outside. We share **from the left**: biggest place first. Each time: **divide, multiply, subtract, bring down**.', v: snap(-1) });
    for (var i = 0; i < K; i++) {
      cur = cur * 10 + D[i];
      if (!started && cur < b && i < K - 1) { pre = cur + ' is smaller than ' + b + ', so we take one more digit: **' + cur + D[i + 1] + '**. '; q[i] = ''; continue; }
      started = true;
      var qd = Math.floor(cur / b), pr = qd * b, rm = cur - pr;
      q[i] = qd;
      lines.push({ n: pr, end: i, minus: true, ul: true });
      lines.push({ n: rm === 0 && i + 1 < K ? '' : rm, end: i, down: i + 1 < K ? i + 1 : null });   // no 0 in front of the digit brought down
      st.push({ t: 'Divide ' + cur + ' by ' + b, x: pre + 'How many ' + b + 's in **' + cur + '**? ' + b + ' × ' + qd + ' = ' + pr + (pr < cur ? ' (' + b + ' × ' + (qd + 1) + ' = ' + (b * (qd + 1)) + ' is too big)' : '') + '. Write **' + qd + '** on top. ' + cur + ' − ' + pr + ' = ' + rm + '.' + (i + 1 < K ? ' Bring down the next digit **' + D[i + 1] + '**.' : ''), v: snap(i) });
      pre = ''; cur = rm;
    }
    var Q = Math.floor(a / b), R = a % b;
    st.push({ t: 'Answer', x: 'Quotient = **' + Q + '**, remainder = **' + R + '**. Check: ' + Q + ' × ' + b + ' + ' + R + ' = ' + (Q * b + R) + ' ✓' + (R ? ' The remainder is always smaller than ' + b + '.' : ''), v: snap(-1) });
    return { head: a + ' ÷ ' + b + ' = ?', st: st };
  };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- pages ---------- */
  var lessons = {};
  function get(cls, id) { return lessons[cls + '/' + id] || null; }

  /** the learning tiles on a chapter page (HTML) */
  function hub(ctx) {
    var L = ctx.les; if (!L) return '';
    HI = ctx.sub.lang === 'hi-IN';
    var base = ctx.base, tiles = '';
    function t(cls, href, ic, title, sub, done) { return '<button class="' + cls + '" data-h="' + href + '">' + (done ? '<span class="ok">✅</span>' : '') + ico(ic, 34) + title + '<small>' + sub + '</small></button>'; }
    if (L.learn) tiles += t('b1', base + '/learn', '📖', T('Learn the chapter', 'पाठ सीखो'), L.learn.length + T(' picture cards', ' चित्र-कार्ड'), SYL.stars(base + '/learn'));
    if (L.worked) tiles += t('b2', base + '/worked', '✏️', 'Solved examples', L.worked.length + ' step by step', 0);
    if (L.qa) tiles += t('b2', base + '/qa', '📘', T('Questions and answers', 'प्रश्न-उत्तर'), L.qa.length + T(' to read and learn', ' पढ़ो और याद करो'), SYL.stars(base + '/qa'));
    if (L.ways) tiles += t('b3', base + '/ways', '🔀', 'Different ways', L.ways.length + (L.ways.length > 1 ? ' problems' : ' problem') + ', many methods', 0);
    if (L.home) tiles += t('b4', base + '/home', '🏠', T('Try at home', 'घर पर करो'), L.home.length + (L.home.length === 1 ? T(' activity', ' गतिविधि') : T(' activities', ' गतिविधियाँ')), 0);
    var h = '<div class="lhub">' + tiles + '</div>';
    if (L.games && L.games.length) {
      h += '<div class="hd">🎮 ' + T('Games', 'खेल') + '</div><div class="chs">' + L.games.map(function (g, i) {
        var st = SYL.stars(base + '/g' + i);
        return '<button class="ch" data-h="' + base + '/g/' + i + '" style="--a:#22c55e;--b:#0ea5e9"><span class="no">' + ico(GI[g.ty] || '🎮', 24) + '</span><span class="tt">' + esc(g.t) + (g.s ? '<small>' + esc(g.s) + '</small>' : '') + '</span><span class="sr">' + (st ? '⭐'.repeat(st) : '▶') + '</span></button>';
      }).join('') + '</div>';
    }
    return h;
  }
  var GI = { order: '🔢', match: '🧩', sort: '🗂️', build: '🧱', keypad: '⌨️', clock: '⏰', shade: '🎨' };

  /** one deck of cards / steps, with ‹ › and the voice */
  function deck(ctx, o) {
    var i = 0, S = o.slides;
    function show() {
      A.stopSay();
      var s = S[i];
      ctx.$app.innerHTML = A.bar(esc(o.title), o.back) + '<div class="kqa-card lcard">' +
        '<div class="ldots">' + S.map(function (x, k) { return '<i class="' + (k === i ? 'on' : k < i ? 'done' : '') + '"></i>'; }).join('') + '</div>' +
        (o.head ? '<div class="lhead">' + o.head + '</div>' : '') +
        (s.t ? '<h2>' + esc(s.t) + '</h2>' : '') + (s.v ? '<div class="lv">' + s.v + '</div>' : '') +
        '<p class="lx">' + md(s.x || '') + '</p>' +
        '<div class="lnav"><button class="kqa-btn l sm" id="lp"' + (i ? '' : ' style="visibility:hidden"') + '>‹</button><button class="kqa-btn l sm" id="ls">🔊</button>' +
        '<button class="kqa-btn ' + (i + 1 < S.length ? '' : 'g') + '" id="ln">' + (i + 1 < S.length ? (o.nextTxt || T('Next', 'आगे')) + ' ▶' : (o.endTxt || T('Done ✓', 'पूरा ✓'))) + '</button></div>' +
        (o.extra && i + 1 === S.length ? o.extra : '') + '</div>';
      A.bind(ctx.$app, o.back);
      document.getElementById('lp').onclick = function () { if (i) { i--; A.sfx.tap(); show(); } };
      document.getElementById('ls').onclick = function () { say((s.t ? s.t + '. ' : '') + (s.x || '')); };
      document.getElementById('ln').onclick = function () { A.sfx.tap(); if (i + 1 < S.length) { i++; show(); } else { A.stopSay(); o.end(); } };
      if (o.onShow) o.onShow(i);
      window.scrollTo(0, 0);
      say((s.t ? s.t + '. ' : '') + (s.x || ''));
    }
    show();
  }

  function learn(ctx) {
    var base = ctx.base;
    deck(ctx, { title: '📖 ' + ctx.ch.t, slides: ctx.les.learn, back: ctx.up, endTxt: T('I learnt it! ✓', 'मैंने सीख लिया! ✓'),
      end: function () {
        var more = SYL.setStars(base + '/learn', 1);
        if (more) coins(5, 'Learnt: ' + ctx.ch.t);
        A.confetti(30); A.sfx.win();
        ctx.go(base);
      } });
  }

  function workedList(ctx) {
    var W = ctx.les.worked;
    ctx.$app.innerHTML = A.bar('✏️ Solved examples', ctx.up) + '<div class="kqa-card"><h2>' + esc(ctx.ch.t) + '</h2><p class="kqa-note">Watch each one step by step. Then try the exercises!</p></div>' +
      '<div class="chs">' + W.map(function (w, i) {
        return '<button class="ch" data-h="' + ctx.base + '/worked/' + i + '" style="--a:#0ea5e9;--b:#6366f1"><span class="no">' + (i + 1) + '</span><span class="tt">' + esc(w.t) + (w.g ? '<small>A new example every time 🔄</small>' : '') + '</span><span class="sr">▶</span></button>';
      }).join('') + '</div>';
    A.bind(ctx.$app, ctx.up); links(ctx);
  }
  function worked(ctx, i) {
    var w = ctx.les.worked[i]; if (!w) return workedList(ctx);
    var x = w.g ? w.g() : w;
    deck(ctx, { title: '✏️ ' + w.t, head: x.head, slides: x.st, back: function () { ctx.go(ctx.base + '/worked'); }, nextTxt: 'Next step',
      endTxt: w.g ? 'Another one 🔄' : 'Done ✓', extra: w.g ? '<button class="kqa-btn l" id="lq">‹ All examples</button>' : '',
      onShow: function () { var q = document.getElementById('lq'); if (q) q.onclick = function () { ctx.go(ctx.base + '/worked'); }; },
      end: function () { if (w.g) worked(ctx, i); else ctx.go(ctx.base + '/worked'); } });
  }

  var seenWays = {};
  function waysList(ctx) {
    var W = ctx.les.ways;
    if (W.length === 1) return ways(ctx, 0);
    ctx.$app.innerHTML = A.bar('🔀 Different ways', ctx.up) + '<div class="kqa-card"><h2>One problem, many ways!</h2><p class="kqa-note">There is more than one way to solve a problem. Pick the way you like best.</p></div>' +
      '<div class="chs">' + W.map(function (w, i) {
        return '<button class="ch" data-h="' + ctx.base + '/ways/' + i + '" style="--a:#f59e0b;--b:#ef4444"><span class="no">' + (i + 1) + '</span><span class="tt">' + esc(w.t) + '<small>' + w.m.length + ' ways</small></span><span class="sr">▶</span></button>';
      }).join('') + '</div>';
    A.bind(ctx.$app, ctx.up); links(ctx);
  }
  function ways(ctx, i, j) {
    var w = ctx.les.ways[i]; if (!w) return waysList(ctx);
    var back = function () { ctx.go(ctx.les.ways.length > 1 ? ctx.base + '/ways' : ctx.base); };
    if (j != null && w.m[j]) {
      var m = w.m[j];
      return deck(ctx, { title: m.t, head: w.head, slides: m.st, back: function () { ctx.go(ctx.base + '/ways/' + i); }, nextTxt: 'Next step',
        end: function () { seenWays[ctx.base + i + '/' + j] = 1; ctx.go(ctx.base + '/ways/' + i); } });
    }
    ctx.$app.innerHTML = A.bar('🔀 ' + esc(w.t), back) + '<div class="kqa-card kqa-pop"><div class="lhead">' + w.head + '</div>' +
      '<p class="kqa-note">' + w.m.length + ' ways to solve it. Try them all, then pick your favourite!</p><div class="lmeth">' +
      w.m.map(function (m, k) { return '<button class="' + (seenWays[ctx.base + i + '/' + k] ? 'seen' : '') + '" data-h="' + ctx.base + '/ways/' + i + '/' + k + '">' + ico(m.ic || '💡', 30) + '<br>' + esc(m.t) + (seenWays[ctx.base + i + '/' + k] ? ' ✅' : '') + '</button>'; }).join('') + '</div></div>';
    A.bind(ctx.$app, back); links(ctx);
    say(plain(w.head) + '. ' + w.m.length + ' ways to solve it.');
  }

  function home(ctx) {
    var H = ctx.les.home;
    ctx.$app.innerHTML = A.bar('🏠 ' + T('Try at home', 'घर पर करो'), ctx.up) + '<div class="kqa-card"><h2>' + esc(ctx.ch.t) + '</h2><p class="kqa-note">' + T('Do these with your family. Tap “I did it!” when you finish.', 'इन्हें परिवार के साथ करो। पूरा होने पर “मैंने कर लिया!” दबाओ।') + '</p></div>' +
      H.map(function (a, i) {
        var done = SYL.stars(ctx.base + '/h' + i);
        return '<div class="kqa-card lact kqa-pop">' + '<div style="display:flex;gap:10px;align-items:center">' + ico(a.ic || '🏠', 44) + '<h2 style="text-align:left;font-size:21px">' + esc(a.t) + '</h2></div>' +
          '<p class="lx" style="font-size:17px">' + md(a.x) + '</p>' + (a.list ? '<ol>' + a.list.map(function (l) { return '<li>' + md(l) + '</li>'; }).join('') + '</ol>' : '') +
          '<button class="kqa-btn ' + (done ? 'l' : 'g') + '" data-i="' + i + '">' + (done ? T('✅ Done! Do it again any time', '✅ हो गया! फिर कभी भी करो') : T('I did it! ✓', 'मैंने कर लिया! ✓')) + '</button></div>';
      }).join('');
    A.bind(ctx.$app, ctx.up);
    ctx.$app.querySelectorAll('[data-i]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i, more = SYL.setStars(ctx.base + '/h' + i, 1);
        A.sfx.win(); A.confetti(25);
        if (more) coins(3, 'Home activity: ' + H[i].t);
        b.className = 'kqa-btn l'; b.textContent = T('✅ Done! Do it again any time', '✅ हो गया! फिर कभी भी करो');
      };
    });
  }

  /* ---------- games ---------- */
  function game(ctx, gi) {
    var G = ctx.les.games[gi]; if (!G) return ctx.go(ctx.base);
    var N = G.n || 5, k = 0, right = 0, id = ctx.base + '/g' + gi, seen = {};
    function round() {
      var r, t = 0;
      do { r = G.g(); t++; } while (seen[JSON.stringify(r.q || '') + JSON.stringify(r.items || r.pairs || r.item || r.a || '')] && t < 30);
      seen[JSON.stringify(r.q || '') + JSON.stringify(r.items || r.pairs || r.item || r.a || '')] = 1;
      return r;
    }
    function frame(r, inner) {
      ctx.$app.innerHTML = A.bar(esc(G.t), ctx.up) + '<div class="kqa-card kqa-pop"><div class="prog"><span>' + (k + 1) + ' / ' + N + '</span><button id="spk" aria-label="Read aloud">🔊</button></div>' +
        '<div class="kqa-pbar"><i style="width:' + Math.round(k / N * 100) + '%"></i></div><div class="gq">' + r.q + '</div>' + inner + '<div class="why" id="why"></div><div id="nx"></div></div>';
      A.bind(ctx.$app, ctx.up);
      document.getElementById('spk').onclick = function () { say(plain(r.q)); };
      say(plain(r.q));
    }
    function finish(ok, r, ans) {
      var why = document.getElementById('why');
      if (ok) {
        right++; A.sfx.ok(); why.className = 'why ok'; why.innerHTML = A.pick(HI ? ['✅ सही!', '✅ शाबाश!', '✅ बहुत बढ़िया!'] : ['✅ Correct!', '✅ Well done!', '✅ Super!', '✅ Yes!']) + (r.tip ? ' ' + esc(r.tip) : '');
        setTimeout(next, r.tip ? 1900 : 1100);
      } else {
        A.sfx.no(); why.className = 'why no'; why.innerHTML = (ans != null ? T('💛 The answer is <b>', '💛 सही उत्तर है <b>') + ans + '</b>' : T('💛 Nearly! Look at the right answer above.', '💛 लगभग! ऊपर सही उत्तर देखो।')) + (r.tip ? '<br>' + esc(r.tip) : '');
        var nb = document.createElement('button'); nb.className = 'kqa-btn'; nb.textContent = k + 1 < N ? T('Next ▶', 'आगे ▶') : T('See my score ▶', 'मेरे अंक देखो ▶');
        nb.onclick = function () { A.sfx.tap(); next(); };
        document.getElementById('nx').appendChild(nb);
      }
    }
    function next() { k++; if (k < N) play(); else done(); }
    function play() {
      var r = round();
      (TY[G.ty] || TY.keypad)(r, frame, finish);
    }
    function done() {
      var st = A.starsFor(right, N), more = SYL.setStars(id, st);
      if (more) coins(more * 3, 'Game: ' + G.t);
      ctx.$app.innerHTML = A.bar(esc(G.t), ctx.up) + '<div class="kqa-card kqa-pop">' + ico(st === 3 ? '🏆' : st ? '🌟' : '💪', 68) +
        '<div class="big">' + right + ' / ' + N + '</div><h2>' + (st === 3 ? T('Excellent!', 'बहुत बढ़िया!') : st ? T('Well done!', 'शाबाश!') : T('Good try! Play again.', 'अच्छी कोशिश! फिर से खेलो।')) + '</h2>' + A.starsHtml(st) +
        (more && window.KQCoins && KQCoins.enabled() ? '<p class="kqa-note">+' + more * 3 + ' coins</p>' : '') +
        '<button class="kqa-btn o" id="again">' + T('↻ Play again', '↻ फिर से खेलो') + '</button><button class="kqa-btn l" id="back">‹ ' + esc(ctx.ch.t) + '</button></div>';
      A.bind(ctx.$app, ctx.up);
      if (st) A.confetti(st * 15);
      A.sfx.win(); SYL.finish(st, { id: id, title: ctx.ch.t + ' · ' + G.t, right: right, of: N });
      say(st === 3 ? T('Excellent!', 'बहुत बढ़िया!') : st ? T('Well done!', 'शाबाश!') : T('Good try!', 'अच्छी कोशिश!'));
      document.getElementById('again').onclick = function () { game(ctx, gi); };
      document.getElementById('back').onclick = ctx.up;
    }
    play();
  }
  function plain(s) { return String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  /* A finished game / exercise / test: the same rule as every other quiz and game in the app
     (KQ.adBreak in games/kq-leaderboard.js: admin -> App settings -> Ads, by default a full-screen
     ad after every 2nd finish, at most one a minute; never in the middle of a lesson). */
  SYL.finish = function (stars, info) {
    try { if (window.KQEvents) KQEvents.log('activity_done', 'syllabus'); } catch (e) {}
    // saved in the player's history (attempts/, cat "school") so admin Players and the dashboard see it
    try { if (info && window.KQ && KQ.logDone) KQ.logDone('school', info.id, info.right, { title: info.title, of: info.of, stars: stars || 0 }); } catch (e) {}
    try { if (window.KQ && KQ.adBreak) { KQ.adBreak('complete', stars == null ? undefined : stars >= 2); return; } } catch (e) {}
    A.finished('syllabus');
  };
  var TY = {};
  /* order: tap the items in the right order. ROUND = { q, items: [..in the right order..], h: 1 if HTML } */
  TY.order = function (r, frame, finish) {
    var pool = A.shuffle(r.items.map(function (v, i) { return { v: v, i: i }; })), pos = 0, bad = false;
    frame(r, '<div class="gslots" id="sl">' + r.items.map(function (x, i) { return '<span class="gslot">' + (i + 1) + '</span>'; }).join('') + '</div><div class="gpool">' +
      pool.map(function (p) { return '<button class="gb" data-i="' + p.i + '">' + (r.h ? p.v : esc(p.v)) + '</button>'; }).join('') + '</div>');
    document.querySelectorAll('.gpool .gb').forEach(function (b) {
      b.onclick = function () {
        if (pos >= r.items.length) return;
        if (+b.dataset.i === pos || r.items[+b.dataset.i] === r.items[pos]) {
          A.sfx.tap(); var slot = document.querySelector('#sl .gslot');   // the first empty box (filled ones are no longer .gslot)
          slot.outerHTML = '<button class="gb ok kqa-pop">' + b.innerHTML + '</button>'; b.classList.add('gone'); pos++;
          if (pos === r.items.length) finish(!bad, r, bad ? r.items.map(function (x) { return r.h ? x : esc(x); }).join(', ') : null);
        } else { bad = true; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); A.sfx.no(); setTimeout(function () { b.classList.remove('no'); }, 700); }
      };
    });
  };
  /* match: draw a line from one side to its partner (drag, or tap one then the other).
     ROUND = { q, pairs: [[left, right]…], h: 1 if HTML } */
  var PAIRC = [['#8b5cf6', '#ede9fe'], ['#0ea5e9', '#e0f2fe'], ['#65a30d', '#ecfccb'], ['#ec4899', '#fce7f3'], ['#22c55e', '#dcfce7'], ['#14b8a6', '#ccfbf1']];
  TY.match = function (r, frame, finish) {
    var Ls = A.shuffle(r.pairs.map(function (p, i) { return { v: p[0], i: i }; })), Rs = A.shuffle(r.pairs.map(function (p, i) { return { v: p[1], i: i }; }));
    var got = 0, bad = false, sel = null, drag = null, made = [], NS = 'http://www.w3.org/2000/svg';
    var cell = function (x, side) { return '<button class="gb" data-s="' + side + '" data-i="' + x.i + '">' + (r.h ? x.v : esc(x.v)) + '</button>'; };
    var h = '<p class="kqa-note" style="margin:0">' + T('✏️ Draw a line from each one to its partner', '✏️ हर एक से उसकी जोड़ी तक रेखा खींचो') + '</p><div class="gml" id="gml"><svg></svg>';
    for (var i = 0; i < Ls.length; i++) h += cell(Ls[i], 'l') + cell(Rs[i], 'r');
    frame(r, h + '</div>');
    var box = document.getElementById('gml'), svg = box.querySelector('svg');
    function dot(b) { var q = b.getBoundingClientRect(), o = box.getBoundingClientRect(); return { x: (b.dataset.s === 'l' ? q.right + 2 : q.left - 2) - o.left, y: q.top + q.height / 2 - o.top }; }
    function line(p, q, col, cls) {
      var l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', p.x); l.setAttribute('y1', p.y); l.setAttribute('x2', q.x); l.setAttribute('y2', q.y);
      if (col) l.setAttribute('stroke', col); if (cls) l.setAttribute('class', cls);
      svg.appendChild(l); return l;
    }
    function redraw() {
      if (!document.body.contains(box)) { window.removeEventListener('resize', redraw); return; }
      made.forEach(function (m) { var p = dot(m[0]), q = dot(m[1]); m[3].setAttribute('x1', p.x); m[3].setAttribute('y1', p.y); m[3].setAttribute('x2', q.x); m[3].setAttribute('y2', q.y); });
    }
    window.addEventListener('resize', redraw);
    function unsel() { if (sel) sel.classList.remove('sel'); sel = null; }
    function join(a, b) {
      unsel();
      var l = a.dataset.s === 'l' ? a : b, rr = l === a ? b : a;
      if (l.dataset.i === rr.dataset.i) {
        var c = PAIRC[got % PAIRC.length];
        [l, rr].forEach(function (x) { x.style.setProperty('--pc', c[0]); x.style.setProperty('--pl', c[1]); x.classList.add('done', 'kqa-pop'); });
        made.push([l, rr, c, line(dot(l), dot(rr), c[0], 'drawn')]); got++; A.sfx.ok();
        if (got === r.pairs.length) finish(!bad, r, bad ? T('All matched now', 'अब सब मिल गए') : null);
      } else {
        bad = true; A.sfx.no();
        var x = line(dot(l), dot(rr), null, 'bad');
        [l, rr].forEach(function (y) { y.classList.remove('no'); void y.offsetWidth; y.classList.add('no'); });
        setTimeout(function () { x.style.opacity = 0; l.classList.remove('no'); rr.classList.remove('no'); }, 600);
        setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x); }, 1000);
      }
    }
    function at(e) { var t = document.elementFromPoint(e.clientX, e.clientY); t = t && t.closest ? t.closest('#gml .gb') : null; return t; }
    box.addEventListener('pointerdown', function (e) {
      var b = e.target.closest ? e.target.closest('.gb') : null;
      if (!b || b.classList.contains('done') || got === r.pairs.length) return;
      e.preventDefault();
      try { box.setPointerCapture(e.pointerId); } catch (x) {}
      var p = dot(b);
      drag = { b: b, x: e.clientX, y: e.clientY, moved: false, l: line(p, p, '#f59e0b', '') };
      drag.l.setAttribute('stroke-dasharray', '2 10');
      b.classList.add('sel');
    });
    box.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 8) drag.moved = true;
      var o = box.getBoundingClientRect(), t = at(e), q = { x: e.clientX - o.left, y: e.clientY - o.top };
      if (t && t.dataset.s !== drag.b.dataset.s && !t.classList.contains('done')) q = dot(t);   // snap onto a partner's dot
      drag.l.setAttribute('x2', q.x); drag.l.setAttribute('y2', q.y);
    });
    function up(e) {
      if (!drag) return;
      var d = drag, t = e.type === 'pointerup' ? at(e) : null; drag = null;
      if (d.l.parentNode) d.l.parentNode.removeChild(d.l);
      if (t && t !== d.b && t.dataset.s !== d.b.dataset.s && !t.classList.contains('done')) { if (sel && sel !== d.b) unsel(); d.b.classList.remove('sel'); return join(d.b, t); }
      if (d.moved || (t && t !== d.b)) { if (sel !== d.b) d.b.classList.remove('sel'); return; }
      // a tap: first tap picks, a tap on the other side joins
      if (sel && sel !== d.b && sel.dataset.s !== d.b.dataset.s) { d.b.classList.remove('sel'); return join(sel, d.b); }
      if (sel && sel !== d.b) sel.classList.remove('sel');
      if (sel === d.b) { unsel(); return; }
      sel = d.b; A.sfx.tap();
    }
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
  };
  /* sort: which box does it go in? ROUND = { q, item (HTML), bins: [..], bin: index } */
  TY.sort = function (r, frame, finish) {
    frame(r, '<div class="gitem kqa-pop">' + r.item + '</div><div class="gbins">' + r.bins.map(function (b, i) { return '<button class="gb" data-i="' + i + '">' + b + '</button>'; }).join('') + '</div>');
    var done = false;
    document.querySelectorAll('.gbins .gb').forEach(function (b) {
      b.onclick = function () {
        if (done) return; done = true;
        var ok = +b.dataset.i === r.bin;
        document.querySelectorAll('.gbins .gb')[r.bin].classList.add('ok'); if (!ok) b.classList.add('no');
        finish(ok, r, ok ? null : r.bins[r.bin]);
      };
    });
  };
  /* keypad: type the answer. ROUND = { q (HTML), a: '123', dot: 1 to allow a point, pre/post: text around the box (₹, cm) } */
  TY.keypad = function (r, frame, finish) {
    var v = '', done = false, keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', r.dot ? '.' : '⌫', '0', '✓'];
    if (r.dot) keys.splice(9, 0);
    frame(r, (r.v || '') + '<div class="gdisp" id="dp">' + (r.pre || '') + '<span id="dv">?</span>' + (r.post || '') + '</div><div class="gkeys">' +
      keys.map(function (k) { return '<button class="gb" data-k="' + k + '"' + (k === '✓' ? ' style="background:#bbf7d0;box-shadow:0 4px 0 #4ade80"' : '') + '>' + k + '</button>'; }).join('') + (r.dot ? '<button class="gb" data-k="⌫" style="grid-column:2">⌫</button>' : '') + '</div>');
    var dv = document.getElementById('dv');
    document.querySelectorAll('.gkeys .gb').forEach(function (b) {
      b.onclick = function () {
        if (done) return;
        var key = b.dataset.k; A.sfx.tap();
        if (key === '⌫') v = v.slice(0, -1);
        else if (key === '✓') { if (!v) return; done = true; var ok = Number(v) === Number(r.a); dv.parentNode.style.borderColor = ok ? '#22c55e' : '#f87171'; finish(ok, r, ok ? null : (r.pre || '') + r.a + (r.post || '')); return; }
        else if (v.length < 7 && !(key === '.' && v.indexOf('.') >= 0)) v += key;
        dv.textContent = v || '?';
      };
    });
  };
  /* build: tap pieces to make the target. ROUND = { q, target, parts: [{ v, l (label HTML), pc (piece HTML) }], tot: 1 to show the running total, fmt } */
  TY.build = function (r, frame, finish) {
    var cnt = r.parts.map(function () { return 0; }), done = false;
    frame(r, '<div class="gbuild">' + r.parts.map(function (p, i) {
      return '<div class="gbrow"><span class="lb">' + p.l + '</span><button class="gb" data-m="' + i + '">−</button><span class="pcs" id="pc' + i + '"></span><button class="gb" data-p="' + i + '">+</button></div>';
    }).join('') + '</div>' + (r.tot ? '<div class="gdisp" id="tt">0</div>' : '') + '<button class="kqa-btn g" id="chk">' + T('Check ✓', 'जाँचो ✓') + '</button>');
    function total() { return r.parts.reduce(function (s, p, i) { return s + p.v * cnt[i]; }, 0); }
    function draw(i) {
      document.getElementById('pc' + i).innerHTML = cnt[i] > 9 ? r.parts[i].pc + ' × ' + cnt[i] : new Array(cnt[i] + 1).join(r.parts[i].pc) + (cnt[i] ? ' <b>' + cnt[i] + '</b>' : '');
      var t = document.getElementById('tt'); if (t) t.textContent = r.fmt ? r.fmt(total()) : total();
    }
    document.querySelectorAll('.gbuild [data-p]').forEach(function (b) { b.onclick = function () { if (done) return; var i = +b.dataset.p; if (cnt[i] < 20) { cnt[i]++; A.sfx.tap(); draw(i); } }; });
    document.querySelectorAll('.gbuild [data-m]').forEach(function (b) { b.onclick = function () { if (done) return; var i = +b.dataset.m; if (cnt[i]) { cnt[i]--; A.sfx.tap(); draw(i); } }; });
    document.getElementById('chk').onclick = function () {
      if (done) return; done = true;
      var ok = Math.abs(total() - r.target) < 1e-9; this.style.display = 'none';
      finish(ok, r, ok ? null : (r.fmt ? r.fmt(r.target) : r.target) + ' (you made ' + (r.fmt ? r.fmt(total()) : total()) + ')');
    };
  };
  /* clock: set the hands. ROUND = { q, h, m } */
  TY.clock = function (r, frame, finish) {
    var h = 12, m = 0, done = false;
    frame(r, '<div id="ck" class="lv">' + V.clock(h, m) + '</div><div class="gclk"><button class="gb" data-a="h-">Hour −</button><button class="gb" data-a="h+">Hour +</button><button class="gb" data-a="m-">Min −5</button><button class="gb" data-a="m+">Min +5</button></div><button class="kqa-btn g" id="chk">Check ✓</button>');
    function draw() { document.getElementById('ck').innerHTML = V.clock(h, m).replace(/class="lhand"/g, 'class="lhand" style="animation:none"').replace(/style="animation:none" style="([^"]*)"/g, 'style="animation:none;$1"'); }
    document.querySelectorAll('.gclk .gb').forEach(function (b) {
      b.onclick = function () {
        if (done) return; A.sfx.tap();
        var a = b.dataset.a;
        if (a === 'h+') h = h % 12 + 1; if (a === 'h-') h = (h + 10) % 12 + 1;
        if (a === 'm+') { m += 5; if (m === 60) { m = 0; h = h % 12 + 1; } }
        if (a === 'm-') { m -= 5; if (m < 0) { m = 55; h = (h + 10) % 12 + 1; } }
        draw();
      };
    });
    draw();
    document.getElementById('chk').onclick = function () {
      if (done) return; done = true; this.style.display = 'none';
      var ok = h % 12 === r.h % 12 && m === r.m;
      if (!ok) document.getElementById('ck').innerHTML = V.clock(h, m, r.h, r.m);
      finish(ok, r, ok ? null : r.h + ':' + (r.m < 10 ? '0' : '') + r.m + ' (watch the hands move)');
    };
  };
  /* shade: colour k parts. ROUND = { q, shape, n, k } */
  TY.shade = function (r, frame, finish) {
    var on = {}, done = false;
    frame(r, '<div class="lv" id="sh">' + V.frac(r.shape, r.n, 0, { px: 170 }) + '</div><p class="kqa-note">' + T('Tap the parts to colour them', 'हिस्सों को छूकर रंग भरो') + '</p><button class="kqa-btn g" id="chk">Check ✓</button>');
    document.querySelectorAll('#sh [data-i]').forEach(function (p) {
      p.style.cursor = 'pointer';
      p.addEventListener('click', function () { if (done) return; var i = p.getAttribute('data-i'); on[i] = !on[i]; p.setAttribute('fill', on[i] ? '#f59e0b' : '#fff'); A.sfx.tap(); });
    });
    document.getElementById('chk').onclick = function () {
      if (done) return; done = true; this.style.display = 'none';
      var c = Object.keys(on).filter(function (x) { return on[x]; }).length, ok = c === r.k;
      finish(ok, r, ok ? null : r.k + ' parts (you coloured ' + c + ')');
    };
  };

  function coins(n, why) { try { if (window.KQCoins && KQCoins.enabled() && KQCoins.tx) KQCoins.tx(n, why); } catch (e) {} }
  function links(ctx) { ctx.$app.querySelectorAll('[data-h]').forEach(function (b) { b.onclick = function () { A.sfx.tap(); ctx.go(b.dataset.h); }; }); }

  /** route a lesson page: rest = what follows the chapter in the address */
  function open(ctx, rest) {
    if (!ctx.les) return false;
    HI = ctx.sub.lang === 'hi-IN';
    var a = rest[0];
    if (a === 'qa' && ctx.les.qa) { deck(ctx, { title: '📘 ' + ctx.ch.t, slides: ctx.les.qa, back: ctx.up, end: function () { if (SYL.setStars(ctx.base + '/qa', 1)) coins(3, 'Read: ' + ctx.ch.t); A.sfx.win(); ctx.go(ctx.base); } }); return true; }
    if (a === 'learn' && ctx.les.learn) { learn(ctx); return true; }
    if (a === 'worked' && ctx.les.worked) { if (rest.length > 1) worked(ctx, +rest[1]); else workedList(ctx); return true; }
    if (a === 'ways' && ctx.les.ways) { if (rest.length > 1) ways(ctx, +rest[1], rest.length > 2 ? +rest[2] : null); else waysList(ctx); return true; }
    if (a === 'home' && ctx.les.home) { home(ctx); return true; }
    if (a === 'g' && ctx.les.games) { game(ctx, +rest[1]); return true; }
    return false;
  }

  /* ---------- the short format for word subjects ----------
     A chapter can be written as QUICK = {
       c: [ [title, text, 'emoji emoji', 'big words (HTML)'] … ]   picture cards
       f: [ [sentence with ____, answer, wrong…] … ]                 fill in the blanks (no wrongs: other answers of the chapter)
       t: [ [statement, 1 true / 0 false, 'why'] … ]                 true or false
       m: [ [left, right] … ]                                         match the following
       q: [ [question, answer, wrong…] … ]                            question answers (also read as cards)
       d: [ [word, meaning] … ]                                       word meanings / definitions
       s: { q, bins: [..], items: [ [item, bin] … ] }                 a sorting game
       o: [ { q, items: [in order] } … ]                              put-in-order game
       h: [ [title, emoji, text, [steps…]] … ]                        try at home
     }
     It becomes the lesson pages AND book exercises added to the chapter (fill, true/false, match, questions, meanings). */
  function others(list, a, k) {
    var seen = {}, out = []; seen[a] = 1;
    A.shuffle(list).forEach(function (x) { if (!seen[x] && out.length < k) { seen[x] = 1; out.push(x); } });
    return out;
  }
  V.emo = function (s, px) {
    return '<div class="lpics">' + String(s).split(/\s+/).filter(Boolean).map(function (e, i) {
      return /^[\x00-\x7F\u0900-\u097F]+$/.test(e) ? '<span class="lp" style="--d:' + i * 0.15 + 's;font-size:22px;font-weight:800;align-self:center">' + esc(e) + '</span>' : ico(e, px || 52, i * 0.15);
    }).join('') + '</div>';
  };
  function quick(Q, hi) {
    var T2 = function (e, h) { return hi ? h : e; }, L = {}, g = [];
    function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
    if (Q.c) L.learn = Q.c.map(function (c) { return { t: c[0], x: c[1], v: (c[3] ? V.big(c[3], 1) : '') + (c[2] ? V.emo(c[2]) : '') }; });
    var qa = [];
    (Q.q || []).forEach(function (x) { qa.push({ t: x[0], x: '**' + x[1] + '**' }); });
    (Q.d || []).forEach(function (x) { qa.push({ t: x[0], x: x[1] }); });
    if (qa.length) L.qa = qa;
    if (Q.m && Q.m.length >= 3) g.push({ t: T2('Match the pairs', 'सही जोड़ी मिलाओ'), ty: 'match', n: 4, g: function () { return { q: T2('Match each one with its partner', 'हर एक को उसकी जोड़ी से मिलाओ'), pairs: A.shuffle(Q.m).slice(0, 4) }; } });
    if (Q.d && Q.d.length >= 3) g.push({ t: T2('Words and meanings', 'शब्द और अर्थ'), ty: 'match', n: 4, g: function () { return { q: T2('Match each word with its meaning', 'हर शब्द को उसके अर्थ से मिलाओ'), pairs: A.shuffle(Q.d).slice(0, 4) }; } });
    if (Q.s) g.push({ t: Q.s.t || T2('Sort it out', 'सही खाने में रखो'), ty: 'sort', n: Math.min(8, Q.s.items.length), g: function () { var x = rnd(Q.s.items); return { q: Q.s.q, item: '<span style="font-size:' + (String(x[0]).length > 14 ? 22 : 30) + 'px">' + esc(x[0]) + '</span>', bins: Q.s.bins, bin: x[1], tip: x[2] || '' }; } });
    if (Q.t && Q.t.length >= 4) g.push({ t: T2('True or false?', 'सही या गलत?'), ty: 'sort', n: Math.min(8, Q.t.length), g: function () { var x = rnd(Q.t); return { q: T2('Is this true or false?', 'यह सही है या गलत?'), item: '<span style="font-size:21px;line-height:1.3">' + esc(x[0]) + '</span>', bins: [T2('True ✔', 'सही ✔'), T2('False ✘', 'गलत ✘')], bin: x[1] ? 0 : 1, tip: x[2] || '' }; } });
    if (Q.f && Q.f.length >= 4) g.push({ t: T2('Fill the gap', 'खाली जगह भरो'), ty: 'sort', n: Math.min(8, Q.f.length), g: function () { var x = rnd(Q.f), w = x.length > 2 ? A.shuffle(x.slice(2)).slice(0, 2) : others(Q.f.map(function (y) { return y[1]; }), x[1], 2), o = A.shuffle([x[1]].concat(w)); return { q: T2('Pick the word that fits', 'सही शब्द चुनो'), item: '<span style="font-size:21px;line-height:1.3">' + esc(x[0]) + '</span>', bins: o.map(esc), bin: o.indexOf(x[1]) }; } });
    if (Q.o && Q.o.length) g.push({ t: T2('Put in order', 'सही क्रम में लगाओ'), ty: 'order', n: Math.min(4, Q.o.length), g: function () { return rnd(Q.o); } });
    if (g.length) L.games = g;
    if (Q.h) L.home = Q.h.map(function (h) { return { t: h[0], ic: h[1], x: h[2], list: h[3] }; });
    return L;
  }
  function quickEx(Q, hi) {
    var T2 = function (e, h) { return hi ? h : e; }, ex = [], P = T2('Book practice', 'पुस्तक अभ्यास');
    function col(l, i) { return l.map(function (x) { return x[i]; }); }
    if (Q.f && Q.f.length) ex.push({ t: T2('Fill in the blanks', 'रिक्त स्थान भरो'), s: P, q: Q.f.map(function (x) { return { q: x[0], a: x[1], w: x.length > 2 ? x.slice(2) : others(col(Q.f, 1), x[1], 3) }; }) });
    if (Q.t && Q.t.length) ex.push({ t: T2('True or false', 'सही या गलत'), s: P, q: Q.t.map(function (x) { return { q: x[0], a: x[1] ? T2('True', 'सही') : T2('False', 'गलत'), w: [x[1] ? T2('False', 'गलत') : T2('True', 'सही')], tip: x[2] || '' }; }) });
    if (Q.m && Q.m.length >= 3) ex.push({ t: T2('Match the following', 'सही मिलान करो'), s: P, q: Q.m.map(function (x) { return { q: x[0] + '  →  ?', a: x[1], w: others(col(Q.m, 1), x[1], 3) }; }) });
    if (Q.q && Q.q.length) ex.push({ t: T2('Answer the questions', 'प्रश्नों के उत्तर दो'), s: P, q: Q.q.map(function (x) { return { q: x[0], a: x[1], w: x.length > 2 ? x.slice(2) : others(col(Q.q, 1), x[1], 3) }; }) });
    if (Q.d && Q.d.length >= 3) ex.push({ t: T2('Word meanings', 'शब्द-अर्थ'), s: P, q: Q.d.map(function (x) { return { q: T2('What does “' + x[0] + '” mean?', '“' + x[0] + '” का अर्थ है:'), a: x[1], w: others(col(Q.d, 1), x[1], 3) }; }) });
    return ex;
  }
  SYL.lessons = function (o) {
    var bk = SYL.got(o.cls, o.id), sub = SYL.subject(o.cls, o.id), hi = !!(sub && sub.lang === 'hi-IN');
    Object.keys(o.ch).forEach(function (n) {
      var L = o.ch[n];
      if (!(L.c || L.f || L.t || L.q || L.m || L.d)) return;
      var q = quick(L, hi);
      Object.keys(q).forEach(function (k) { if (k === 'games' && L.games) L.games = L.games.concat(q.games); else if (!L[k] || k === 'learn' && L.c) L[k] = q[k]; });
      var c = bk && bk.ch.filter(function (x) { return String(x.n) === String(n); })[0];
      if (c && !c._quick) { c._quick = 1; quickEx(L, hi).forEach(function (e) { c.ex.push(e); }); }
    });
    lessons[o.cls + '/' + o.id] = o.ch;
  };
  /* A whole subject in one file: chapters in the quick format, each with title (t is the true/false list) and optional unit, kind, lbl,
     x: [EX…] (extra exercises, e.g. number generators). Builds the book (exercises come from the quick lists)
     and its mix tests: one per half of the book and one for the whole book. */
  SYL.course = function (o) {
    var sub = SYL.subject(o.cls, o.id), hi = !!(sub && sub.lang === 'hi-IN'), T2 = function (e, h) { return hi ? h : e; };
    var ch = o.ch.map(function (c) { return { n: c.n, t: c.title, unit: c.unit, kind: c.kind, lbl: c.lbl, ex: (c.x || []).slice() }; });
    var ns = ch.filter(function (c) { return typeof c.n === 'number'; }).map(function (c) { return c.n; }), units = o.units || [];
    if (!o.units && ns.length >= 4) {
      var h = Math.ceil(ns.length / 2), a = ns.slice(0, h), b = ns.slice(h), rng = function (l) { return l[0] + '–' + l[l.length - 1]; };
      units = [{ t: T2('Mix test 1', 'मिश्रित अभ्यास 1'), s: T2('Chapters ', 'पाठ ') + rng(a), from: a, n: 12 },
        { t: T2('Mix test 2', 'मिश्रित अभ्यास 2'), s: T2('Chapters ', 'पाठ ') + rng(b), from: b, n: 12 },
        { t: T2('Whole book test', 'पूरी पुस्तक का अभ्यास'), s: T2('All chapters', 'सभी पाठ'), from: ns, n: 15 }];
    }
    SYL.book({ cls: o.cls, id: o.id, ch: ch, units: units });
    var m = {}; o.ch.forEach(function (c) { m[c.n] = c; });
    SYL.lessons({ cls: o.cls, id: o.id, ch: m });
  };

  window.SYLL = { V: V, steps: steps, get: get, hub: hub, open: open, F: F, ico: ico, words: null };
})();

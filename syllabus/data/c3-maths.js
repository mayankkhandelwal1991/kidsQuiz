/* Class 3 Maths — chapters of 'I Did It' Mathematics (Book 3). Format: syllabus/syl.js.
   Number questions are made fresh every time (g), so an exercise can be played again. */
(function () {
  'use strict';
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function P(a) { return a[Math.floor(Math.random() * a.length)]; }
  function F(n) { return Number(n).toLocaleString('en-IN'); }
  // up to 3 wrong numbers near a (never a, never below 0)
  function near(a, ds) {
    var out = [], seen = {}; seen[a] = 1;
    ds = (ds || [1, -1, 10, -10, 2, 100]).slice();
    for (var i = 0; out.length < 3 && i < 40; i++) {
      var v = a + (i < ds.length ? ds[i] : R(-9, 9));
      if (v >= 0 && !seen[v]) { seen[v] = 1; out.push(v); }
    }
    return out;
  }
  // a number question: 3 different wrong choices (repeats, the answer and negatives dropped, then filled from near ones)
  // text choices: the first 3 different ones that are not the answer
  function U(a, l) { var seen = {}, w = []; seen[a] = 1; l.forEach(function (v) { v = String(v); if (!seen[v] && w.length < 3) { seen[v] = 1; w.push(v); } }); return w; }
  function Q(q, a, wr, tip) {
    var seen = {}, w = []; seen[a] = 1;
    wr.concat(near(a, [10, -10, 1, -1, 100, 2, -2])).forEach(function (v) { if (v >= 0 && v === Math.floor(v) && !seen[v] && w.length < 3) { seen[v] = 1; w.push(v); } });
    return { q: q, a: F(a), w: w.map(F), tip: tip };
  }
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) {
    var s = [];
    if (n >= 1000) { s.push(ONES[Math.floor(n / 1000)] + ' thousand'); n %= 1000; }
    if (n >= 100) { s.push(ONES[Math.floor(n / 100)] + ' hundred'); n %= 100; }
    if (n >= 20) { s.push(TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '')); } else if (n) s.push(ONES[n]);
    var t = s.join(' ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function d4() { return R(1, 9) * 1000 + R(0, 9) * 100 + R(0, 9) * 10 + R(0, 9); }

  /* ---------- pictures ---------- */
  function clock(h, m) {
    var s = '<svg viewBox="0 0 120 120" width="170" height="170"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#6366f1" stroke-width="5"/>';
    for (var i = 1; i <= 12; i++) {
      var a = i * Math.PI / 6;
      s += '<text x="' + (60 + 43 * Math.sin(a)).toFixed(1) + '" y="' + (65 - 43 * Math.cos(a)).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#1e1b4b">' + i + '</text>';
    }
    var ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    s += '<line x1="60" y1="60" x2="' + (60 + 26 * Math.sin(ha * Math.PI / 180)).toFixed(1) + '" y2="' + (60 - 26 * Math.cos(ha * Math.PI / 180)).toFixed(1) + '" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="60" y1="60" x2="' + (60 + 40 * Math.sin(ma * Math.PI / 180)).toFixed(1) + '" y2="' + (60 - 40 * Math.cos(ma * Math.PI / 180)).toFixed(1) + '" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"/>';
    return s + '<circle cx="60" cy="60" r="4" fill="#1e1b4b"/></svg>';
  }
  function pie(d, n) {
    var s = '<svg viewBox="0 0 120 120" width="140" height="140">';
    for (var i = 0; i < d; i++) {
      var a1 = i / d * 2 * Math.PI, a2 = (i + 1) / d * 2 * Math.PI;
      var x1 = 60 + 54 * Math.sin(a1), y1 = 60 - 54 * Math.cos(a1), x2 = 60 + 54 * Math.sin(a2), y2 = 60 - 54 * Math.cos(a2);
      s += '<path d="M60 60 L' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A54 54 0 0 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + (i < n ? '#f59e0b' : '#fff') + '" stroke="#1e1b4b" stroke-width="2.5"/>';
    }
    return s + '</svg>';
  }
  function bar(d, n) {
    var w = 200 / d, s = '<svg viewBox="0 0 210 70" width="230" height="77">';
    for (var i = 0; i < d; i++) s += '<rect x="' + (5 + i * w).toFixed(1) + '" y="5" width="' + w.toFixed(1) + '" height="60" fill="' + (i < n ? '#22c55e' : '#fff') + '" stroke="#1e1b4b" stroke-width="2.5"/>';
    return s + '</svg>';
  }
  function tally(n) {
    var s = '', x = 6, g = Math.floor(n / 5), r = n % 5, w = g * 42 + r * 9 + 12;
    s = '<svg viewBox="0 0 ' + w + ' 50" width="' + Math.min(300, w * 1.6) + '" height="80">';
    for (var i = 0; i < g; i++) {
      for (var j = 0; j < 4; j++) s += '<line x1="' + (x + j * 8) + '" y1="8" x2="' + (x + j * 8) + '" y2="44" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>';
      s += '<line x1="' + (x - 4) + '" y1="38" x2="' + (x + 28) + '" y2="14" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>';
      x += 42;
    }
    for (var k = 0; k < r; k++) s += '<line x1="' + (x + k * 9) + '" y1="8" x2="' + (x + k * 9) + '" y2="44" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/>';
    return s + '</svg>';
  }
  function emo(e) {   // an emoji as text for the question (the page's emoji font shows it)
    return '<span style="font-size:26px">' + e + '</span>';
  }

  /* ---------- 1. Numbers up to 10000 ---------- */
  var PLACES = [['ones', 1], ['tens', 10], ['hundreds', 100], ['thousands', 1000]];
  var ch1 = [
    { t: 'Place value', g: function () {
      var n = d4(), ds = String(n).split(''), i = R(0, 3), dg = +ds[i], pv = dg * Math.pow(10, 3 - i);
      if (!dg) return Q('Which digit is in the thousands place in ' + F(n) + '?', +ds[0], near(+ds[0], [1, -1, 2, 3]).filter(function (v) { return v < 10; }));
      if (Math.random() < 0.6) return Q('What is the place value of ' + dg + ' in ' + F(n) + '?', pv, [dg, dg * 10, dg * 100, dg * 1000].filter(function (v) { return v !== pv; }));
      return { q: 'In ' + F(n) + ', the digit ' + dg + ' is in which place?', a: PLACES[3 - i][0], w: PLACES.map(function (p) { return p[0]; }).filter(function (p) { return p !== PLACES[3 - i][0]; }) };
    } },
    { t: 'Number names', g: function () {
      var n = d4(); if (Math.random() < 0.3) n = Math.floor(n / 100) * 100 + R(0, 9);
      var sw = +String(n).split('').reverse().join(''), seen = {}, wr = [];
      seen[n] = 1;
      [sw, n + 100, n - 100, n + 10, n - 10, n + 1000, n - 1000].forEach(function (v) { if (v > 999 && v < 10000 && !seen[v] && wr.length < 3) { seen[v] = 1; wr.push(v); } });
      if (Math.random() < 0.5) return Q('Write in figures: ' + words(n), n, wr);
      return { q: 'Which is the number name of ' + F(n) + '?', a: words(n), w: wr.map(words) };
    } },
    { t: 'Expanded form', g: function () {
      var n = d4(), ds = String(n).split('').map(Number);
      var parts = ds.map(function (d, i) { return d * Math.pow(10, 3 - i); }).filter(Boolean);
      if (Math.random() < 0.5) return Q(parts.map(F).join(' + ') + ' = ?', n, near(n, [90, -90, 900, 9]));
      var i = parts.length > 2 ? R(1, parts.length - 2) : 0, miss = parts[i];
      var shown = parts.map(function (p, j) { return j === i ? '___' : F(p); }).join(' + ');
      return Q(F(n) + ' = ' + shown, miss, [miss / 10, miss * 10, miss / 100, miss * 100]);
    } },
    { t: 'Compare, before and after', g: function () {
      var k = R(0, 4), a = d4(), b = d4();
      if (k === 0) { if (Math.random() < 0.4) b = a + P([10, -10, 100, 1, -1]); return { q: F(a) + '  ___  ' + F(b) + '\nWhich sign goes in the blank?', a: a > b ? '>' : a < b ? '<' : '=', w: ['>', '<', '='].filter(function (s) { return s !== (a > b ? '>' : a < b ? '<' : '='); }) }; }
      if (k === 1) { var l = [a, b, d4(), d4()], mx = Math.max.apply(null, l); return Q('Which is the greatest number?', mx, l.filter(function (v) { return v !== mx; }).concat([mx - 1]).slice(0, 3)); }
      if (k === 2) { var m = Math.min(a, 9998); return Q('What comes just after ' + F(m) + '?', m + 1, [m - 1, m + 10, m + 100]); }
      if (k === 3) { var c = Math.max(a, 1001); return Q('What comes just before ' + F(c) + '?', c - 1, [c + 1, c - 10, c - 100]); }
      var dg = [R(1, 9), R(0, 9), R(0, 9), R(0, 9)];
      while (new Set(dg).size < 4 || dg.indexOf(0) >= 0) dg = [R(1, 9), R(1, 9), R(1, 9), R(1, 9)];
      var big = +dg.slice().sort().reverse().join(''), small = +dg.slice().sort().join('');
      return Math.random() < 0.5 ? Q('The greatest 4-digit number made with ' + dg.join(', ') + ' (each once) is:', big, [small, +dg.join(''), big - 9 === small ? big - 90 : +String(big).slice(0, 2) + String(big).slice(3) + String(big).charAt(2)])
        : Q('The smallest 4-digit number made with ' + dg.join(', ') + ' (each once) is:', small, [big, +dg.join(''), +String(small).slice(0, 2) + String(small).charAt(3) + String(small).charAt(2)]);
    } },
    { t: 'Number facts', q: [
      ['The greatest 4-digit number is:', '9,999', '9,000', '1,000', '99,999'],
      ['The smallest 4-digit number is:', '1,000', '1,111', '9,999', '999'],
      ['The greatest 3-digit number is:', '999', '100', '9,999', '900'],
      ['999 + 1 = ?', '1,000', '9,991', '1,999', '990'],
      ['9,999 + 1 = ?', '10,000', '1,000', '99,991', '9,990'],
      ['How many hundreds make one thousand?', '10', '100', '1,000', '1'],
      ['How many tens make one hundred?', '10', '100', '1', '20'],
      ['Ten thousand is written as:', '10,000', '1,000', '1,00,000', '100'],
      ['Which number is odd?', '4,357', '4,356', '2,000', '1,238'],
      ['Which number is even?', '7,312', '7,315', '5,553', '1,001']
    ] }
  ];

  /* ---------- 2. Addition ---------- */
  var ch2 = [
    { t: 'Add (no carrying)', g: function () {
      var a, b, ok = false;
      while (!ok) { a = R(1000, 8000); b = R(100, 9999 - a); ok = true; var x = String(a), y = String(b).padStart(4, '0'); for (var i = 0; i < 4; i++) if (+x[i] + +y[i] > 9) ok = false; }
      return Q(F(a) + ' + ' + F(b) + ' = ?', a + b, near(a + b, [10, -10, 100, -100, 1]));
    } },
    { t: 'Add with carrying', g: function () {
      var a = R(1000, 6999), b = R(1000, 9999 - a);
      if ((a % 10) + (b % 10) < 10) b = Math.min(b + 7, 9999 - a);
      var s = a + b;
      return Q(F(a) + ' + ' + F(b) + ' = ?', s, [s - 10, s - 100, s + 10]);
    } },
    { t: 'Word problems', g: function () {
      var a = R(1200, 4800), b = R(1100, 4900), t = P([
        ['A school has ' + F(a) + ' girls and ' + F(b) + ' boys. How many children in all?'],
        ['A farmer picked ' + F(a) + ' mangoes on Monday and ' + F(b) + ' on Tuesday. How many mangoes did he pick?'],
        ['A library has ' + F(a) + ' English books and ' + F(b) + ' Hindi books. How many books in all?'],
        [F(a) + ' people saw a match on Saturday and ' + F(b) + ' on Sunday. How many people saw it on both days?'],
        ['Riya walked ' + F(a) + ' steps in the morning and ' + F(b) + ' steps in the evening. How many steps in all?']
      ]);
      return Q(t[0], a + b, [a + b - 100, a + b + 10, Math.abs(a - b)], 'Add the two numbers.');
    } },
    { t: 'Missing numbers and rules', g: function () {
      var a = R(1000, 4999), b = R(100, 4000), k = R(0, 3);
      if (k === 0) return Q(F(a) + ' + ___ = ' + F(a + b), b, near(b, [10, -10, 100]));
      if (k === 1) return Q(F(a) + ' + 0 = ?', a, [0, a + 1, a * 10], 'Adding 0 does not change a number.');
      if (k === 2) return Q(F(a) + ' + ' + F(b) + ' = ' + F(b) + ' + ___', a, [b, a + b, 0], 'Changing the order of adding does not change the sum.');
      var x = R(2, 8) * 100 + P([2, -2, 3, -3, 4]), y = R(1, 7) * 100 + P([1, -1, 2, -2]);
      return Q('Estimate by rounding to the nearest hundred: ' + x + ' + ' + y, Math.round(x / 100) * 100 + Math.round(y / 100) * 100, near(Math.round(x / 100) * 100 + Math.round(y / 100) * 100, [100, -100, 200]), 'Round each number to the nearest hundred first.');
    } }
  ];

  /* ---------- 3. Subtraction ---------- */
  var ch3 = [
    { t: 'Subtract (no borrowing)', g: function () {
      var a = d4(), b = 0, x = String(a), s = '';
      for (var i = 0; i < 4; i++) s += R(i ? 0 : 1, +x[i] || 0);
      b = +s; if (b < 100 || b >= a) b = Math.floor(a / 2) - (Math.floor(a / 2) % 10 > +x[3] ? 0 : 0);
      if (b >= a || b < 1) { a = 5876; b = 2345; }
      return Q(F(a) + ' − ' + F(b) + ' = ?', a - b, near(a - b, [10, -10, 100, 1]));
    } },
    { t: 'Subtract with borrowing', g: function () {
      var a = Math.random() < 0.3 ? P([2000, 3000, 4000, 5000, 6000, 7000, 8000, 4005, 6002, 7030]) : R(3000, 9500), b = R(1001, a - 500);
      if ((a % 10) >= (b % 10)) b = Math.min(b + 9 - (b % 10), a - 1);
      var d = a - b;
      return Q(F(a) + ' − ' + F(b) + ' = ?', d, [d + 10, d - 10, d + 100].filter(function (v) { return v >= 0; }));
    } },
    { t: 'Word problems', g: function () {
      var a = R(3000, 9000), b = R(1000, a - 500), t = P([
        ['A shop had ' + F(a) + ' pencils. It sold ' + F(b) + '. How many are left?'],
        ['There were ' + F(a) + ' people in a stadium. ' + F(b) + ' went home. How many are still there?'],
        ['A train had ' + F(a) + ' seats. ' + F(b) + ' seats are full. How many seats are empty?'],
        ['Mount A is ' + F(a) + ' m high. Mount B is ' + F(b) + ' m high. How much higher is Mount A?'],
        ['How much less is ' + F(b) + ' than ' + F(a) + '?']
      ]);
      return Q(t[0], a - b, [a + b, a - b + 100, a - b - 10]);
    } },
    { t: 'Check and find the missing number', g: function () {
      var a = R(3000, 9000), b = R(1000, a - 500), k = R(0, 3);
    if (k === 0) return Q('If ' + F(a) + ' − ' + F(b) + ' = ' + F(a - b) + ', then ' + F(a - b) + ' + ' + F(b) + ' = ?', a, [b, a - b, a + b], 'Subtraction is checked by adding.');
    if (k === 1) return Q(F(a) + ' − ___ = ' + F(a - b), b, near(b, [10, -10, 100]));
    if (k === 2) return Q('___ − ' + F(b) + ' = ' + F(a - b), a, near(a, [10, -100, 100]));
    return Q(F(a) + ' − ' + F(a) + ' = ?', 0, [a, 1, a * 2], 'A number minus itself is 0.');
    } }
  ];

  /* ---------- 4. Multiplication ---------- */
  var ch4 = [
    { t: 'Times table facts', g: function () { var a = R(2, 10), b = R(2, 10); return Q(a + ' × ' + b + ' = ?', a * b, near(a * b, [a, -a, b, -b, 1])); } },
    { t: 'Multiply by 10 and 100', g: function () {
      var a = R(2, 99), m = P([10, 100]); if (m === 100 && a > 99) a = R(2, 99);
      return Q(a + ' × ' + m + ' = ?', a * m, [a * m / 10 === a ? a * 1000 : a * m / 10, a * m * 10, a + m], 'To multiply by ' + m + ', put ' + (m === 10 ? 'one zero' : 'two zeros') + ' after the number.');
    } },
    { t: 'Multiply bigger numbers', g: function () {
      var a = Math.random() < 0.5 ? R(12, 99) : R(101, 999), b = R(2, 9), p = a * b;
      return Q(F(a) + ' × ' + b + ' = ?', p, [p + 10, p - 10, p + b].filter(function (v) { return v > 0; }));
    } },
    { t: 'Rules and word problems', g: function () {
      var k = R(0, 5), a = R(12, 99), b = R(3, 9);
      if (k === 0) return Q(F(a * 10 + 7) + ' × 0 = ?', 0, [a * 10 + 7, 1, 10], 'Any number × 0 = 0.');
      if (k === 1) return Q(F(a * 10 + 3) + ' × 1 = ?', a * 10 + 3, [1, 0, a * 10 + 4], 'Any number × 1 = the same number.');
      if (k === 2) return Q(b + ' × ' + a + ' = ' + a + ' × ___', b, [a, a * b, 1], 'Changing the order does not change the product.');
      var t = P([
        ['A box has ' + a + ' crayons. How many crayons are there in ' + b + ' boxes?'],
        ['One bus can carry ' + a + ' children. How many children can ' + b + ' buses carry?'],
        ['A book costs ₹' + a + '. What do ' + b + ' books cost (in ₹)?'],
        ['There are ' + b + ' rows of chairs with ' + a + ' chairs in each row. How many chairs?']
      ]);
      return Q(t[0], a * b, [a + b, a * b + 10, a * (b - 1)], 'Multiply ' + a + ' × ' + b + '.');
    } }
  ];

  /* ---------- 5. Division ---------- */
  var ch5 = [
    { t: 'Division facts', g: function () { var b = R(2, 10), q = R(2, 10); return Q(b * q + ' ÷ ' + b + ' = ?', q, near(q, [1, -1, 2, b - q || 3]).filter(function (v) { return v > 0; }), b + ' × ' + q + ' = ' + b * q); } },
    { t: 'Divide bigger numbers', g: function () {
      var b = R(2, 9), q = Math.random() < 0.5 ? R(11, 40) : R(101, 300); if (b * q > 999) q = Math.floor(999 / b);
      return Q(F(b * q) + ' ÷ ' + b + ' = ?', q, [q + 1, q - 1, q + 10]);
    } },
    { t: 'Quotient and remainder', g: function () {
      var b = R(2, 9), q = R(2, 12), r = R(1, b - 1), n = b * q + r;
      if (Math.random() < 0.5) return Q(n + ' ÷ ' + b + ': what is the remainder?', r, near(r, [1, -1, b, 2]).filter(function (v) { return v >= 0; }), b + ' × ' + q + ' = ' + b * q + ', and ' + n + ' − ' + b * q + ' = ' + r + '.');
      return Q(n + ' ÷ ' + b + ': what is the quotient?', q, [q + 1, q - 1, r]);
    } },
    { t: 'Sharing and word problems', g: function () {
      var k = R(0, 6), b = R(2, 9), q = R(4, 25);
      if (k === 0) return Q(F(b * q * 10) + ' ÷ 10 = ?', b * q, [b * q * 100, b * q + 10, b * q * 10], 'Dividing by 10 removes one zero from the end.');
      if (k === 1) return { q: 'In 36 ÷ 4 = 9, which number is the divisor?', a: '4', w: ['36', '9', '0'] };
      if (k === 2) return Q(F(b * 37) + ' ÷ 1 = ?', b * 37, [1, 0, b * 37 + 1], 'A number ÷ 1 = the same number.');
      var t = P([
        [b * q + ' sweets are shared equally among ' + b + ' children. How many does each child get?'],
        [b * q + ' eggs are packed in trays of ' + b + '. How many trays are needed?'],
        ['₹' + b * q + ' is shared equally by ' + b + ' friends. How much does each get (in ₹)?'],
        [b * q + ' children stand in ' + b + ' equal lines. How many are in each line?']
      ]);
      return Q(t[0], q, [q + 1, b * q - b, q * 2]);
    } }
  ];

  /* ---------- 6. Fractions ---------- */
  function fr(n, d) { return n + '/' + d; }
  var ch6 = [
    { t: 'What part is coloured?', g: function () {
      var d = P([2, 3, 4, 5, 6, 8]), n = R(1, d - 1), pic = Math.random() < 0.5 ? pie(d, n) : bar(d, n);
      var w = [fr(d - n === n ? n + 1 : d - n, d), fr(n, d + 1), fr(d, n)].filter(function (x) { return x !== fr(n, d); });
      return { q: 'What fraction of the shape is coloured?<br>' + pic, h: 1, a: fr(n, d), w: w, tip: n + ' of the ' + d + ' equal parts are coloured.' };
    } },
    { t: 'Half, third and quarter of a number', g: function () {
      var d = P([2, 3, 4, 5]), q = R(2, 12), n = d * q, name = { 2: 'one half (1/2)', 3: 'one third (1/3)', 4: 'one quarter (1/4)', 5: 'one fifth (1/5)' }[d];
      if (Math.random() < 0.6) return Q('What is ' + name + ' of ' + n + '?', q, [q * 2, n - q, q + 1], 'Divide ' + n + ' by ' + d + '.');
      return Q('There are ' + n + ' balloons. ' + (d === 2 ? 'Half' : '1/' + d) + ' of them are red. How many balloons are red?', q, [n - q, q + 2, d]);
    } },
    { t: 'Numerator, denominator and comparing', g: function () {
      var d = R(5, 12), a = R(1, d - 1), b = R(1, d - 1), k = R(0, 3);
      while (b === a) b = R(1, d - 1);
      if (k === 0) return { q: 'In ' + fr(a, d) + ', what is the denominator?', a: String(d), w: [String(a), String(d + 1), String(d - 1 === a ? d + 2 : d - 1)], tip: 'The number below the line is the denominator.' };
      if (k === 1) return { q: 'In ' + fr(a, d) + ', what is the numerator?', a: String(a), w: U(String(a), [d, d - a, a + 1, d + 1, a + 2]), tip: 'The number above the line is the numerator.' };
      if (k === 2) return { q: 'Which is bigger?', a: fr(Math.max(a, b), d), w: [fr(Math.min(a, b), d)], tip: 'Same denominator: the bigger numerator is bigger.' };
      return { q: 'A pizza is cut into ' + d + ' equal parts. Ravi eats ' + a + '. What fraction did he eat?', a: fr(a, d), w: [fr(d - a === a ? a + 1 : d - a, d), fr(d, a), fr(a, d + a)] };
    } },
    { t: 'Fraction facts', q: [
      ['A whole cut into 2 equal parts: each part is', '1/2', '1/3', '1/4', '2/1'],
      ['A whole cut into 4 equal parts: each part is', '1/4', '1/2', '4/1', '1/3'],
      ['How many halves make a whole?', '2', '1', '4', '3'],
      ['How many quarters make a whole?', '4', '2', '3', '1'],
      ['How many thirds make a whole?', '3', '1', '2', '6'],
      ['Which is bigger: 1/2 or 1/4?', '1/2', '1/4', 'Both are equal'],
      ['Which is smaller: 1/3 or 1/5?', '1/5', '1/3', 'Both are equal'],
      ['2/4 is the same as', '1/2', '1/4', '2/1', '4/2'],
      ['For a fraction, the parts must be', 'equal', 'different', 'coloured', 'round'],
      ['4/4 is the same as', '1 whole', 'one half', 'one quarter', '0']
    ] }
  ];

  /* ---------- 7. Shapes ---------- */
  var ch7 = [
    { t: 'Flat (2D) shapes', q: [
      ['How many sides does a triangle have?', '3', '4', '2', '5'],
      ['How many corners does a rectangle have?', '4', '3', '5', '0'],
      ['How many corners does a circle have?', '0', '1', '2', '4'],
      ['A shape with 5 sides is called a', 'pentagon', 'hexagon', 'square', 'triangle'],
      ['A shape with 6 sides is called a', 'hexagon', 'pentagon', 'octagon', 'rectangle'],
      ['A square has', '4 equal sides', '4 sides, 2 long and 2 short', '3 equal sides', 'no sides'],
      ['Which shape has only one curved line and no corners?', 'circle', 'triangle', 'square', 'rectangle'],
      ['A rectangle has opposite sides that are', 'equal', 'curved', 'missing', 'all different'],
      ['How many sides does an octagon have?', '8', '6', '5', '10'],
      ['The face of a coin is a', 'circle', 'square', 'triangle', 'rectangle']
    ] },
    { t: 'Solid (3D) shapes', q: [
      ['A football is shaped like a', 'sphere', 'cube', 'cone', 'cylinder'],
      ['An ice cream cone is shaped like a', 'cone', 'cube', 'sphere', 'cuboid'],
      ['A dice is shaped like a', 'cube', 'cone', 'cylinder', 'sphere'],
      ['A brick is shaped like a', 'cuboid', 'sphere', 'cone', 'cylinder'],
      ['A tin of paint is shaped like a', 'cylinder', 'cube', 'cone', 'sphere'],
      ['How many faces does a cube have?', '6', '4', '8', '12'],
      ['How many edges does a cube have?', '12', '6', '8', '4'],
      ['How many corners (vertices) does a cube have?', '8', '6', '12', '4'],
      ['Which shape has only one curved face and no flat face?', 'sphere', 'cylinder', 'cone', 'cube'],
      ['A cylinder has how many flat faces?', '2', '1', '0', '6'],
      ['A cone has how many corners (vertices)?', '1', '0', '2', '4'],
      ['Which shape can roll and also slide?', 'cylinder', 'sphere', 'cube', 'cuboid']
    ] },
    { t: 'Lines, corners and shapes around us', q: [
      ['The edge of a ruler is a', 'straight line', 'curved line', 'circle', 'dot'],
      ['The rim of a bangle is a', 'curved line', 'straight line', 'corner', 'square'],
      ['The point where two sides of a shape meet is a', 'corner', 'face', 'circle', 'curve'],
      ['A door is shaped like a', 'rectangle', 'circle', 'triangle', 'hexagon'],
      ['A slice of sandwich cut corner to corner is a', 'triangle', 'circle', 'square', 'pentagon'],
      ['Which has no straight lines?', 'circle', 'square', 'triangle', 'rectangle'],
      ['Each box on a chessboard is shaped like a', 'square', 'circle', 'triangle', 'cone'],
      ['How many triangles make a square when it is cut corner to corner?', '2', '3', '4', '1'],
      ['Which shape has 4 sides and 4 corners, all sides equal?', 'square', 'rectangle', 'triangle', 'circle'],
      ['A line that goes from left to right like the horizon is a', 'horizontal line', 'vertical line', 'curved line', 'slanting line'],
      ['A line that stands straight up like a flagpole is a', 'vertical line', 'horizontal line', 'curved line', 'circle']
    ] }
  ];

  /* ---------- 8. Patterns and Symmetry ---------- */
  var SHAPES = ['🔴', '🔵', '🟡', '🟢', '⭐', '🔺', '🟦', '🟣'];
  var ch8 = [
    { t: 'Number patterns', g: function () {
      var k = R(0, 3), s = R(1, 50), st = P([2, 3, 4, 5, 10, 25, 100]), l = [];
      if (k === 0) { for (var i = 0; i < 4; i++) l.push(s + i * st); return Q(l.map(F).join(', ') + ', ___', s + 4 * st, [s + 4 * st + 1, s + 5 * st, s + 3 * st + 1], 'Add ' + st + ' each time.'); }
      if (k === 1) { s = R(60, 200); st = P([2, 3, 5, 10]); for (var j = 0; j < 4; j++) l.push(s - j * st); return Q(l.map(F).join(', ') + ', ___', s - 4 * st, [s - 4 * st - 1, s - 3 * st, s - 5 * st], 'Take away ' + st + ' each time.'); }
      if (k === 2) { s = R(1, 5); for (var m = 0; m < 4; m++) l.push(s * Math.pow(2, m)); return Q(l.join(', ') + ', ___', s * 16, [s * 10, s * 12, s * 14], 'Each number is double the one before.'); }
      s = R(1, 20); for (var n = 0; n < 5; n++) l.push(n % 2 ? s + 10 : s); return Q(l.join(', ') + ', ___', s + 10, [s, s + 20, s + 5]);
    } },
    { t: 'Shape patterns', g: function () {
      var t = SR(), a = t[0], b = t[1], c = t[2], k = R(0, 2), l, ans;
      if (k === 0) { l = [a, b, a, b, a, b, a]; ans = b; }
      else if (k === 1) { l = [a, b, c, a, b, c, a, b]; ans = c; }
      else { l = [a, a, b, a, a, b, a, a]; ans = b; }
      return { q: 'What comes next?<br>' + emo(l.join(' ')) + ' ' + emo('❓'), h: 1, a: ans, w: [a, b, c].filter(function (x) { return x !== ans; }).concat([P(SHAPES.filter(function (x) { return [a, b, c].indexOf(x) < 0; }))]) };
    } },
    { t: 'Symmetry', q: [
      ['Which letter has a line of symmetry (top to bottom)?', 'A', 'F', 'G', 'J'],
      ['Which letter has a line of symmetry (top to bottom)?', 'M', 'R', 'S', 'P'],
      ['Which letter has a line of symmetry (top to bottom)?', 'T', 'L', 'N', 'Q'],
      ['Which letter has NO line of symmetry?', 'F', 'H', 'O', 'X'],
      ['How many lines of symmetry does a square have?', '4', '2', '1', '0'],
      ['How many lines of symmetry does a rectangle have?', '2', '4', '1', '0'],
      ['How many lines of symmetry does a circle have?', 'Very many', '1', '2', '4'],
      ['How many lines of symmetry does an equilateral triangle have?', '3', '1', '2', '0'],
      ['A line of symmetry divides a shape into', 'two matching halves', 'three parts', 'two different parts', 'four corners'],
      ['Which has a line of symmetry?', 'a butterfly', 'the letter G', 'the number 7', 'the letter Z']
    ] }
  ];
  function SR() { var l = SHAPES.slice().sort(function () { return Math.random() - 0.5; }); return l.slice(0, 3); }

  /* ---------- 9. Measurement ---------- */
  var ch9 = [
    { t: 'Length: m and cm', g: function () {
      var k = R(0, 3), m = R(2, 9), c = R(5, 95);
      if (k === 0) return Q(m + ' m = ___ cm', m * 100, [m * 10, m * 1000, m + 100], '1 m = 100 cm');
      if (k === 1) return Q(m * 100 + ' cm = ___ m', m, [m * 10, m * 100, m + 1], '100 cm = 1 m');
      if (k === 2) return Q(m + ' m ' + c + ' cm = ___ cm', m * 100 + c, [m * 10 + c, m * 1000 + c, m + c]);
      var a = R(20, 70), b = R(10, 29); return Q('A ribbon is ' + a + ' cm long. ' + b + ' cm is cut off. How many cm are left?', a - b, [a + b, a - b + 10, b]);
    } },
    { t: 'Weight: kg and g', g: function () {
      var k = R(0, 3), x = R(2, 9), g = R(1, 9) * 100;
      if (k === 0) return Q(x + ' kg = ___ g', x * 1000, [x * 100, x * 10, x * 10000], '1 kg = 1000 g');
      if (k === 1) return Q(x + ' kg ' + g + ' g = ___ g', x * 1000 + g, [x * 100 + g, x + g, x * 1000 + g / 10]);
      if (k === 2) return Q('Half a kilogram = ___ g', 500, [50, 250, 1000]);
      var a = R(2, 9), b = R(1, 9); return Q('A bag of rice weighs ' + a + ' kg and a bag of sugar weighs ' + b + ' kg. Total weight in kg?', a + b, [Math.abs(a - b), a * b === a + b ? a + b + 1 : a * b, a + b + 10]);
    } },
    { t: 'Capacity: L and mL', g: function () {
      var k = R(0, 3), x = R(2, 9);
      if (k === 0) return Q(x + ' L = ___ mL', x * 1000, [x * 100, x * 10, x + 1000], '1 L = 1000 mL');
      if (k === 1) return Q(x * 1000 + ' mL = ___ L', x, [x * 10, x * 100, x * 1000]);
      if (k === 2) return Q('How many 250 mL glasses fill a 1 L jug?', 4, [2, 5, 10], '250 + 250 + 250 + 250 = 1000 mL');
      var a = R(2, 9), b = R(1, a - 1); return Q('A bucket has ' + a + ' L of water. ' + b + ' L is used. How many litres are left?', a - b, [a + b, b, a - b + 1]);
    } },
    { t: 'Which unit?', q: [
      ['The length of a pencil is measured in', 'cm', 'kg', 'L', 'm'],
      ['The height of a tree is measured in', 'm', 'g', 'mL', 'kg'],
      ['The weight of a watermelon is measured in', 'kg', 'cm', 'L', 'mL'],
      ['The weight of a pen is measured in', 'g', 'kg', 'm', 'L'],
      ['Milk in a bucket is measured in', 'L', 'kg', 'cm', 'g'],
      ['Medicine in a spoon is measured in', 'mL', 'L', 'kg', 'm'],
      ['We measure length with a', 'ruler', 'weighing balance', 'measuring jug', 'clock'],
      ['We measure weight with a', 'weighing balance', 'ruler', 'thermometer', 'clock'],
      ['Which is longest?', '1 m', '90 cm', '50 cm', '99 cm'],
      ['Which is heaviest?', '1 kg', '900 g', '500 g', '999 g']
    ] }
  ];

  /* ---------- 10. Time ---------- */
  function t12(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  var ch10 = [
    { t: 'Read the clock', n: 6, g: function () {
      var h = R(1, 12), m = R(0, 11) * 5, a = t12(h, m);
      var w = [t12(h === 12 ? 1 : h + 1, m), t12(h, (m + 30) % 60), t12(m / 5 || 12, h * 5 % 60)].filter(function (x) { return x !== a; });
      return { q: 'What time does the clock show?<br>' + clock(h, m), h: 1, a: a, w: w, tip: 'The short hand shows the hour, the long hand the minutes.' };
    } },
    { t: 'Hours, minutes and a.m./p.m.', g: function () {
      var k = R(0, 5), s = R(7, 10), d = R(2, 5);
    if (k === 0) return Q('School starts at ' + s + ':00 a.m. and ends ' + d + ' hours later. At what hour does it end?', (s + d - 1) % 12 + 1, [(s + d) % 12 + 1, d, s]);
    if (k === 1) { var x = R(2, 5); return Q(x + ' hours = ___ minutes', x * 60, [x * 100, x * 30, x * 10], '1 hour = 60 minutes'); }
    if (k === 2) return Q('Half an hour = ___ minutes', 30, [15, 50, 60]);
    if (k === 3) return Q('A quarter of an hour = ___ minutes', 15, [25, 30, 45]);
    if (k === 4) { var a = R(1, 4), b = a + R(1, 3); return Q('A film starts at ' + a + ':00 p.m. and ends at ' + b + ':00 p.m. How many hours long is it?', b - a, [a + b, b, b - a + 1]); }
    var e = P([['We eat breakfast at 8:00', 'a.m.'], ['We have dinner at 8:00', 'p.m.'], ['The sun rises at 6:00', 'a.m.'], ['We go to bed at 9:30', 'p.m.'], ['School assembly is at 8:30', 'a.m.'], ['We play in the park at 5:00 in the evening:', 'p.m.']]);
    return { q: e[0] + ' ___ (a.m. or p.m.?)', a: e[1], w: [e[1] === 'a.m.' ? 'p.m.' : 'a.m.'], tip: 'a.m. = midnight to noon, p.m. = noon to midnight.' };
    } },
    { t: 'Calendar', q: [
      ['How many days are there in a week?', '7', '5', '10', '12'],
      ['How many months are there in a year?', '12', '10', '7', '30'],
      ['How many days are there in a year (not a leap year)?', '365', '366', '300', '360'],
      ['February has how many days in a leap year?', '29', '28', '30', '31'],
      ['Which month has 30 days?', 'April', 'May', 'July', 'January'],
      ['Which month has 31 days?', 'August', 'June', 'September', 'November'],
      ['The day after Tuesday is', 'Wednesday', 'Monday', 'Thursday', 'Sunday'],
      ['The day before Saturday is', 'Friday', 'Sunday', 'Thursday', 'Monday'],
      ['The first month of the year is', 'January', 'December', 'March', 'April'],
      ['The last month of the year is', 'December', 'January', 'November', 'October'],
      ['If today is Monday, what day is it after 7 days?', 'Monday', 'Sunday', 'Tuesday', 'Saturday'],
      ['How many days are there in 2 weeks?', '14', '7', '12', '21']
    ] }
  ];

  /* ---------- 11. Money ---------- */
  function rs(p) { return '₹' + Math.floor(p / 100) + (p % 100 ? '.' + String(p % 100).padStart(2, '0') : ''); }
  var ch11 = [
    { t: 'Rupees and paise', g: function () {
      var k = R(0, 3), r = R(2, 20), p = P([25, 50, 75, 10, 40]);
      if (k === 0) return Q('₹' + r + ' = ___ paise', r * 100, [r * 10, r * 1000, r + 100], '₹1 = 100 paise');
      if (k === 1) return Q('₹' + r + '.' + p + ' = ___ paise', r * 100 + p, [r * 10 + p, r + p, r * 1000 + p]);
      if (k === 2) return { q: (r * 100 + p) + ' paise = ?', a: rs(r * 100 + p), w: [rs(r * 10 + p), '₹' + (r * 100 + p), rs((r + 1) * 100 + p)] };
      return Q('How many 50 paise coins make ₹' + r + '?', r * 2, [r, r * 5, r * 50]);
    } },
    { t: 'Add and subtract money', g: function () {
      var a = R(10, 300) * 100 + P([0, 25, 50, 75]), b = R(5, 200) * 100 + P([0, 25, 50, 75]);
      if (Math.random() < 0.5) { var s = a + b; return { q: rs(a) + ' + ' + rs(b) + ' = ?', a: rs(s), w: [rs(s + 100), rs(s - 100), rs(s + 50)] }; }
      var x = Math.max(a, b), y = Math.min(a, b), d = x - y;
      return { q: rs(x) + ' − ' + rs(y) + ' = ?', a: rs(d), w: [rs(d + 100), rs(d + 50), rs(x + y)].filter(function (v) { return v !== rs(d); }) };
    } },
    { t: 'Shopping, bills and change', g: function () {
      var items = [['a notebook', R(25, 60)], ['a pencil box', R(40, 90)], ['a ball', R(30, 80)], ['a story book', R(50, 99)], ['a water bottle', R(60, 120)], ['crayons', R(20, 45)]];
      var i = items.splice(R(0, items.length - 1), 1)[0], j = items[R(0, items.length - 1)], k = R(0, 2);
      if (k === 0) return Q('Meena buys ' + i[0] + ' for ₹' + i[1] + ' and ' + j[0] + ' for ₹' + j[1] + '. How much does she pay (in ₹)?', i[1] + j[1], [i[1] + j[1] + 10, Math.abs(i[1] - j[1]), i[1] + j[1] - 1]);
      if (k === 1) { var pay = i[1] > 100 ? 200 : 100; return Q('Ali buys ' + i[0] + ' for ₹' + i[1] + '. He pays with a ₹' + pay + ' note. How much change does he get (in ₹)?', pay - i[1], [pay - i[1] + 10, i[1], pay + i[1]]); }
      var n = R(2, 6); return Q('One pen costs ₹' + (i[1] % 20 + 5) + '. What do ' + n + ' pens cost (in ₹)?', (i[1] % 20 + 5) * n, [(i[1] % 20 + 5) + n, (i[1] % 20 + 5) * (n + 1), (i[1] % 20 + 5) * n + 5]);
    } }
  ];

  /* ---------- 12. Data Handling ---------- */
  var FRUIT = [['🍎', 'apples'], ['🍌', 'bananas'], ['🥭', 'mangoes'], ['🍊', 'oranges'], ['🍇', 'grapes']];
  var ch12 = [
    { t: 'Tally marks', g: function () {
      var n = R(3, 23), ws = near(n, [5, -5, 1, -1, 2]).filter(function (v) { return v > 0; });
    if (Math.random() < 0.7) return { q: 'What number do these tally marks show?<br>' + tally(n), h: 1, a: String(n), w: ws.map(String), tip: 'Each bundle with a line across = 5.' };
    return { q: 'Which tally marks show ' + n + '?', a: tally(n), w: ws.slice(0, 3).map(tally), hc: 1, tip: 'Each bundle with a line across = 5.' };
    } },
    { t: 'Read a pictograph', g: function () {
      var f = FRUIT.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 3), key = P([1, 2, 5]), cnt = f.map(function () { return R(1, 5); });
      while (new Set(cnt).size < 3) cnt = f.map(function () { return R(1, 5); });
      var tbl = '<div style="font-size:16px;margin:6px auto;display:inline-block;text-align:left">' + f.map(function (x, i) { return '<div>' + x[1] + ': <span style="font-size:22px">' + Array(cnt[i] + 1).join(x[0]) + '</span></div>'; }).join('') +
        '<div style="margin-top:4px;color:#64748b">Key: each picture = ' + key + ' fruit' + (key > 1 ? 's' : '') + '</div></div>';
      var k = R(0, 2), i = R(0, 2);
      if (k === 0) return { q: 'Fruits sold in a shop<br>' + tbl + '<br>How many ' + f[i][1] + ' were sold?', h: 1, a: String(cnt[i] * key), w: [String(cnt[i]), String(cnt[i] * key + key), String(cnt[i] * key + 1)].filter(function (v, j, a) { return v !== String(cnt[i] * key) && a.indexOf(v) === j; }) };
      var mx = cnt.indexOf(Math.max.apply(null, cnt)), mn = cnt.indexOf(Math.min.apply(null, cnt));
      if (k === 1) return { q: 'Fruits sold in a shop<br>' + tbl + '<br>Which fruit was sold the most?', h: 1, a: f[mx][1], w: f.filter(function (x, j) { return j !== mx; }).map(function (x) { return x[1]; }) };
      return { q: 'Fruits sold in a shop<br>' + tbl + '<br>Which fruit was sold the least?', h: 1, a: f[mn][1], w: f.filter(function (x, j) { return j !== mn; }).map(function (x) { return x[1]; }) };
    } },
    { t: 'Read a table', g: function () {
      var c = ['Red', 'Blue', 'Green', 'Yellow'], v = c.map(function () { return R(3, 15); });
      while (new Set(v).size < 4) v = c.map(function () { return R(3, 15); });
      var tbl = '<table style="margin:6px auto;border-collapse:collapse;font-size:16px">' + '<tr><th style="border:2px solid #c4b5fd;padding:2px 10px">Colour</th><th style="border:2px solid #c4b5fd;padding:2px 10px">Children</th></tr>' +
        c.map(function (x, i) { return '<tr><td style="border:2px solid #c4b5fd;padding:2px 10px">' + x + '</td><td style="border:2px solid #c4b5fd;padding:2px 10px">' + v[i] + '</td></tr>'; }).join('') + '</table>';
      var k = R(0, 2), i = R(0, 3), j = (i + R(1, 3)) % 4, tot = v.reduce(function (a, b) { return a + b; }, 0);
      var head = 'Favourite colours of Class 3' + tbl;
      if (k === 0) return { q: head + 'How many children like ' + c[i] + '?', h: 1, a: String(v[i]), w: v.filter(function (x, n) { return n !== i; }).map(String) };
      if (k === 1) return { q: head + 'How many more children like ' + c[i] + ' than ' + c[j] + '?', h: 1, a: String(Math.abs(v[i] - v[j])), w: U(String(Math.abs(v[i] - v[j])), [v[i] + v[j], Math.abs(v[i] - v[j]) + 1, v[i], v[j], Math.abs(v[i] - v[j]) + 2]), tip: v[i] > v[j] ? '' : '(Here ' + c[j] + ' has more, so take the difference.)' };
      return { q: head + 'How many children are there in all?', h: 1, a: String(tot), w: [String(tot + 2), String(tot - 3), String(tot + 10)] };
    } }
  ];

  /* ---------- book-style practice: fill in the blanks, true or false (every chapter) ---------- */
  var TF = function (l) { return l.map(function (x) { return { q: 'True or false? ' + x[0], a: x[1] ? 'True' : 'False', w: [x[1] ? 'False' : 'True'], tip: x[2] || '' }; }); };
  [
    [ch1, [
      ['10 hundreds = 1 ____', 'thousand', 'hundred', 'ten', 'ten thousand'], ['The place value of 7 in 4,723 is ____', '700', '7', '70', '7,000'],
      ['The face value of 5 in 5,281 is ____', '5', '5,000', '500', '50'], ['3,000 + 400 + 6 = ____', '3,406', '3,460', '3,046', '346'],
      ['The number just after 6,999 is ____', '7,000', '6,998', '6,000', '7,999'], ['The number just before 5,000 is ____', '4,999', '5,001', '4,000', '4,990'],
      ['8,420 ____ 8,402 (>, < or =)', '>', '<', '='], ['The smallest 4-digit number made from 3, 0, 7, 1 is ____', '1,037', '0,137', '1,307', '7,310'],
      ['5 thousands 2 tens = ____', '5,020', '5,200', '520', '5,002'], ['Two thousand sixty is written as ____', '2,060', '2,600', '2,006', '20,060'],
      ['47 rounded to the nearest ten is ____', '50', '40', '45', '100'], ['In Roman numerals, 9 is written as ____', 'IX', 'XI', 'VIIII', 'IIX']
    ], [
      ['A 4-digit number is always bigger than a 3-digit number.', 1], ['The smallest 4-digit number is 1,111.', 0, 'It is 1,000.'], ['In 6,305 the digit 0 is in the tens place.', 1],
      ['9,999 + 1 = 10,000.', 1], ['3,708 is an even number.', 1], ['The place value of 0 is always 0.', 1], ['4,560 comes just after 4,561.', 0, '4,560 comes just before.'],
      ['Ascending order means from biggest to smallest.', 0, 'Ascending means smallest first.'], ['In Roman numerals, X stands for 10.', 1], ['The expanded form of 2,045 is 2000 + 40 + 5.', 1]
    ]],
    [ch2, [
      ['The answer of an addition is called the ____', 'sum', 'difference', 'product', 'quotient'], ['345 + 0 = ____', '345', '0', '3,450', '346'],
      ['26 + 48 = 48 + ____', '26', '48', '74', '0'], ['400 + 500 = ____', '900', '9,000', '450', '800'],
      ['2,000 + 3,000 = ____', '5,000', '500', '50,000', '6,000'], ['When the ones add up to 10 or more, we ____ to the tens.', 'carry', 'borrow', 'divide', 'multiply'],
      ['1,234 + 1,111 = ____', '2,345', '2,335', '1,345', '2,445'], ['99 + 1 = ____', '100', '991', '98', '110'],
      ['The words "in all" and "altogether" tell us to ____', 'add', 'subtract', 'divide', 'stop'], ['398 + 205 is about ____ (estimate)', '600', '500', '700', '400']
    ], [
      ['Changing the order of numbers changes their sum.', 0, '4 + 9 = 9 + 4.'], ['Adding 0 to a number gives the same number.', 1], ['567 + 233 = 800.', 1],
      ['We always start adding from the thousands.', 0, 'We start from the ones.'], ['A carried 1 is added to the next place.', 1], ['250 + 250 = 5,000.', 0, '250 + 250 = 500.'],
      ['We can check addition by subtraction.', 1], ['1,000 + 1,000 + 1,000 = 3,000.', 1]
    ]],
    [ch3, [
      ['The answer of a subtraction is called the ____', 'difference', 'sum', 'product', 'remainder'], ['567 − 0 = ____', '567', '0', '566', '5,670'],
      ['789 − 789 = ____', '0', '789', '1', '1,578'], ['800 − 300 = ____', '500', '1,100', '5,000', '400'],
      ['When the top digit is smaller, we ____ from the next place.', 'borrow', 'carry', 'add', 'multiply'], ['1 ten = ____ ones', '10', '1', '100', '9'],
      ['To check 52 − 27 = 25, we add 25 + ____', '27', '52', '25', '0'], ['5,000 − 1 = ____', '4,999', '4,000', '5,001', '4,099'],
      ['"How many are left?" tells us to ____', 'subtract', 'add', 'multiply', 'carry'], ['700 − ____ = 450', '250', '350', '1,150', '150']
    ], [
      ['A number minus itself is 0.', 1], ['Subtracting 0 from a number gives 0.', 0, 'It gives the same number.'], ['600 − 250 = 350.', 1],
      ['When we borrow 1 ten, we get 10 ones.', 1], ['In subtraction, the smaller number is written on top.', 0, 'The bigger number goes on top.'],
      ['1,000 − 1 = 999.', 1], ['Difference + smaller number = bigger number.', 1], ['9 − 4 is the same as 4 − 9.', 0]
    ]],
    [ch4, [
      ['The answer of a multiplication is called the ____', 'product', 'sum', 'quotient', 'difference'], ['5 + 5 + 5 + 5 = 4 × ____', '5', '4', '20', '9'],
      ['Any number × 0 = ____', '0', 'the same number', '1', '10'], ['Any number × 1 = ____', 'the same number', '0', '1', '10'],
      ['7 × 8 = 8 × ____', '7', '8', '56', '15'], ['36 × 10 = ____', '360', '3,600', '46', '36'],
      ['12 × 100 = ____', '1,200', '120', '12,000', '112'], ['3 rows of 6 chairs = ____ chairs', '18', '9', '36', '63'],
      ['9 × 6 = ____', '54', '45', '56', '63'], ['25 × 4 = ____', '100', '29', '80', '125']
    ], [
      ['3 × 4 means 4 + 4 + 4.', 1], ['Any number multiplied by 0 is the number itself.', 0, 'The answer is 0.'], ['6 × 7 = 7 × 6.', 1],
      ['To multiply by 10, put a zero at the end.', 1], ['8 × 9 = 63.', 0, '8 × 9 = 72.'], ['All answers in the table of 5 end in 0 or 5.', 1],
      ['The table of 2 has only even numbers.', 1], ['45 × 2 = 80.', 0, '45 × 2 = 90.']
    ]],
    [ch5, [
      ['In 20 ÷ 4 = 5, the number 4 is the ____', 'divisor', 'dividend', 'quotient', 'remainder'], ['In 20 ÷ 4 = 5, the number 5 is the ____', 'quotient', 'divisor', 'dividend', 'product'],
      ['In 20 ÷ 4 = 5, the number 20 is the ____', 'dividend', 'divisor', 'quotient', 'remainder'], ['15 ÷ 1 = ____', '15', '1', '0', '16'],
      ['15 ÷ 15 = ____', '1', '0', '15', '30'], ['0 ÷ 9 = ____', '0', '9', '1', '90'],
      ['The remainder is always ____ than the divisor.', 'smaller', 'bigger', 'equal to', 'double'], ['If 6 × 7 = 42, then 42 ÷ 6 = ____', '7', '6', '42', '36'],
      ['80 ÷ 10 = ____', '8', '80', '800', '10'], ['17 ÷ 5 = 3, remainder ____', '2', '3', '5', '1']
    ], [
      ['Division is sharing equally.', 1], ['We can divide a number by 0.', 0, 'We can never divide by 0.'], ['24 ÷ 6 = 4.', 1],
      ['The remainder can be bigger than the divisor.', 0, 'It is always smaller.'], ['Division is the opposite of multiplication.', 1],
      ['Quotient × divisor + remainder = dividend.', 1], ['50 ÷ 10 = 500.', 0, '50 ÷ 10 = 5.'], ['In long division we start from the ones.', 0, 'We start from the left (biggest place).']
    ]],
    [ch6, [
      ['A fraction is a ____ of a whole.', 'part', 'double', 'group of ten', 'sum'], ['The bottom number of a fraction is the ____', 'denominator', 'numerator', 'quotient', 'divisor'],
      ['The top number of a fraction is the ____', 'numerator', 'denominator', 'product', 'whole'], ['Two halves make one ____', 'whole', 'quarter', 'third', 'half'],
      ['4 quarters make ____ whole', '1', '4', '2', '0'], ['Half of 18 is ____', '9', '8', '36', '6'],
      ['1/3 of 15 is ____', '5', '3', '15', '45'], ['1/4 is also called one ____', 'quarter', 'half', 'third', 'fifth'],
      ['1/2 ____ 1/4 (>, < or =)', '>', '<', '='], ['3/5 ____ 4/5 (>, < or =)', '<', '>', '=']
    ], [
      ['The parts of a fraction must be equal.', 1], ['1/4 is bigger than 1/2.', 0, 'More parts means smaller pieces.'], ['3/3 means one whole.', 1],
      ['In 2/7, 7 is the numerator.', 0, '7 is the denominator.'], ['Half of 20 is 10.', 1], ['1/3 of 12 is 4.', 1], ['2/5 is more than 4/5.', 0]
    ]],
    [ch7, [
      ['A triangle has ____ sides.', '3', '4', '2', '5'], ['A square has ____ equal sides.', '4', '2', '3', '0'],
      ['A circle has ____ corners.', '0', '1', '2', '4'], ['A cube has ____ faces.', '6', '4', '8', '12'],
      ['A cube has ____ edges.', '12', '6', '8', '4'], ['A cube has ____ corners (vertices).', '8', '6', '12', '4'],
      ['A ball is shaped like a ____', 'sphere', 'cube', 'cone', 'cuboid'], ['A shape that can both roll and slide is a ____', 'cylinder', 'cube', 'sphere', 'cuboid'],
      ['A straight line standing up is a ____ line.', 'vertical', 'horizontal', 'curved', 'slanting'], ['The face of a cuboid is a ____', 'rectangle', 'circle', 'triangle', 'cone']
    ], [
      ['A circle has no corners.', 1], ['A cuboid has 8 faces.', 0, 'It has 6 faces.'], ['A sphere can roll.', 1], ['A cube can roll.', 0, 'It slides.'],
      ['A rectangle has 4 equal sides.', 0, 'Only opposite sides are equal.'], ['A hexagon has 6 sides.', 1], ['A cone has one flat face.', 1], ['A line segment has two end points.', 1]
    ]],
    [ch8, [
      ['2, 4, 6, 8, ____', '10', '9', '12', '16'], ['5, 10, 15, 20, ____', '25', '30', '21', '24'],
      ['100, 90, 80, ____', '70', '60', '79', '90'], ['3, 6, 9, 12, ____', '15', '14', '16', '18'],
      ['The fold line that makes two matching halves is the line of ____', 'symmetry', 'pattern', 'shape', 'number'], ['A square has ____ lines of symmetry.', '4', '1', '2', '0'],
      ['🔺🔵🔺🔵🔺 ____', '🔵', '🔺', '🟩', '⭐'], ['1, 11, 21, 31, ____', '41', '32', '40', '51']
    ], [
      ['The letter A has a line of symmetry.', 1], ['The letter F is symmetrical.', 0], ['A butterfly is symmetrical.', 1],
      ['In 10, 20, 30, 40 the rule is add 10.', 1], ['Bees make honeycombs with hexagons.', 1], ['A circle has only one line of symmetry.', 0, 'It has very many.']
    ]],
    [ch9, [
      ['1 m = ____ cm', '100', '10', '1,000', '50'], ['1 km = ____ m', '1,000', '100', '10', '10,000'],
      ['1 kg = ____ g', '1,000', '100', '10', '500'], ['1 L = ____ mL', '1,000', '100', '10', '500'],
      ['2 m 50 cm = ____ cm', '250', '2,050', '25', '205'], ['3 kg = ____ g', '3,000', '300', '30', '3,100'],
      ['The length of a pencil is measured in ____', 'cm', 'km', 'kg', 'L'], ['Milk in a jug is measured in ____', 'litres', 'metres', 'kilograms', 'centimetres'],
      ['Half a kilogram = ____ g', '500', '50', '250', '5,000'], ['When measuring with a ruler, start at ____', '0', '1', '10', 'any number']
    ], [
      ['1 m = 100 cm.', 1], ['A watermelon is weighed in grams only.', 0, 'We use kilograms for heavy things.'], ['1 L = 100 mL.', 0, '1 L = 1000 mL.'],
      ['The heavier side of a balance goes down.', 1], ['Distance between two cities is measured in km.', 1], ['500 g is more than 1 kg.', 0], ['Hand spans are a standard unit.', 0, 'Different people have different hands.']
    ]],
    [ch10, [
      ['1 hour = ____ minutes', '60', '100', '30', '24'], ['1 day = ____ hours', '24', '12', '60', '7'],
      ['1 week = ____ days', '7', '5', '30', '10'], ['1 year = ____ months', '12', '10', '52', '365'],
      ['The short hand of a clock shows the ____', 'hour', 'minutes', 'seconds', 'date'], ['When the long hand is on 6, it is ____ past.', 'half', 'quarter', '6 minutes', 'nothing'],
      ['Quarter past 3 = ____', '3:15', '3:45', '3:30', '2:45'], ['Quarter to 5 = ____', '4:45', '5:15', '5:45', '4:15'],
      ['A leap year has ____ days.', '366', '365', '360', '364'], ['April has ____ days.', '30', '31', '28', '29']
    ], [
      ['There are 60 minutes in an hour.', 1], ['p.m. is used for the morning.', 0, 'a.m. is morning; p.m. is afternoon and night.'], ['February has 28 or 29 days.', 1],
      ['The long hand moves from one number to the next in 5 minutes.', 1], ['July has 30 days.', 0, 'July has 31 days.'], ['A clock goes round twice in a day.', 1], ['Half past 7 is 7:30.', 1]
    ]],
    [ch11, [
      ['₹ 1 = ____ paise', '100', '10', '1,000', '50'], ['₹ 5 = ____ paise', '500', '50', '5,000', '105'],
      ['250 paise = ₹ ____', '2.50', '25.0', '250', '0.25'], ['₹ 12 and 75 paise = ₹ ____', '12.75', '75.12', '12.075', '1,275'],
      ['₹ 50 + ₹ 20 + ₹ 5 = ₹ ____', '75', '70', '57', '85'], ['Change from ₹ 100 for ₹ 65 = ₹ ____', '35', '45', '165', '25'],
      ['A list of things bought with their prices is a ____', 'bill', 'tally', 'calendar', 'graph'], ['₹ 10 note + ₹ 10 coin = ₹ ____', '20', '10', '100', '1']
    ], [
      ['₹ 1 = 100 paise.', 1], ['₹ 3.50 means 3 rupees 50 paise.', 1], ['₹ 2 = 20 paise.', 0, '₹ 2 = 200 paise.'], ['When adding money, we keep the dots in a line.', 1],
      ['₹ 500 is the same as five ₹ 100 notes.', 1], ['₹ 25.50 + ₹ 4.50 = ₹ 30.', 1]
    ]],
    [ch12, [
      ['Facts and numbers we collect are called ____', 'data', 'tally', 'graph', 'key'], ['In tally marks, a bundle has ____ lines.', '5', '4', '10', '2'],
      ['𝍸 𝍸 ||| stands for ____ (two bundles and 3 lines)', '13', '8', '23', '10'], ['A graph made with pictures is a ____', 'pictograph', 'bar graph', 'table', 'tally'],
      ['If 🙂 = 2 children, then 🙂🙂🙂 = ____ children', '6', '3', '5', '9'], ['If 🙂 = 10, then half a 🙂 = ____', '5', '10', '2', '20'],
      ['In a bar graph, the tallest bar shows the ____', 'most', 'least', 'total', 'key']
    ], [
      ['A tally bundle has 5 lines.', 1], ['In a pictograph, one picture always means 1.', 0, 'The key tells how many.'], ['The tallest bar shows the biggest number.', 1],
      ['Data can be shown in a table.', 1], ['We need a key to read a pictograph.', 1]
    ]]
  ].forEach(function (b) {
    b[0].push({ t: 'Fill in the blanks', s: 'Book practice', q: b[1] }, { t: 'True or false', s: 'Book practice', q: TF(b[2]) });
  });

  SYL.book({ cls: 3, id: 'maths', ch: [
    { n: 1, t: 'Numbers up to 10000', ex: ch1 },
    { n: 2, t: 'Addition', ex: ch2 },
    { n: 3, t: 'Subtraction', ex: ch3 },
    { n: 4, t: 'Multiplication', ex: ch4 },
    { n: 5, t: 'Division', ex: ch5 },
    { n: 6, t: 'Fractions', ex: ch6 },
    { n: 7, t: 'Shapes', ex: ch7 },
    { n: 8, t: 'Patterns and Symmetry', ex: ch8 },
    { n: 9, t: 'Measurement', ex: ch9 },
    { n: 10, t: 'Time', ex: ch10 },
    { n: 11, t: 'Money', ex: ch11 },
    { n: 12, t: 'Data Handling', ex: ch12 }
  ], units: [
    { t: 'Unit Test 1', s: 'Chapters 1–6 · 12 questions', from: [1, 2, 3, 4, 5, 6], n: 12 },
    { t: 'Unit Test 2', s: 'Chapters 7–12 · 12 questions', from: [7, 8, 9, 10, 11, 12], n: 12 },
    { t: 'Mental Maths', s: 'Quick sums from chapters 1–5 · 15 questions', from: [1, 2, 3, 4, 5], n: 15 },
    { t: 'Whole book revision', s: 'All 12 chapters · 20 questions', from: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], n: 20 }
  ] });
})();

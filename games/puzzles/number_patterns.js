/* Number Patterns: what comes next / what is missing? Made fresh for each class.
   LKG/UKG: picture patterns (AB, ABC, AAB) and counting on by 1.
   Class 1–2: skip counting, counting back. Class 3–5: × patterns, growing gaps,
   squares, two-step and Fibonacci-style patterns. */
(function () {
  var SETS = [['🔴', '🔵', '🟡', '🟢'], ['🍎', '🍌', '🍇', '🍓'], ['🐶', '🐱', '🐰', '🐻'], ['⭐', '🌙', '☀️', '☁️'], ['🚗', '🚌', '🚲', '✈️'], ['🌸', '🌻', '🍀', '🌷']];
  var SHAPES = ['AB', 'AB', 'ABC', 'AAB', 'ABB', 'ABBC', 'AABB'];

  function picture(c) {
    var set = c.shuffle(c.pick(SETS)), shape = c.pick(c.cls === 0 ? SHAPES.slice(0, 4) : SHAPES);
    var len = Math.max(shape.length * 2 + 1, 6), seq = [];
    for (var i = 0; i < len; i++) seq.push(set[shape.charCodeAt(i % shape.length) - 65]);
    var hide = c.d < 0.5 || c.cls === 0 ? len - 1 : c.int(Math.floor(len / 2), len - 1);
    var ans = seq[hide];
    var shown = seq.map(function (x, i) { return i === hide ? '<span class="q">?</span>' : x; });
    var used = set.slice(0, new Set(shape.split('')).size);
    var wr = set.filter(function (x) { return x !== ans; });
    return { show: shown.join(' '), ask: 'What picture is missing?', options: PZ.choices(c, ans, wr, Math.min(3, used.length + 1) < 3 ? 3 : 3), answer: ans,
      why: 'The pattern is ' + shape.split('').map(function (l) { return set[l.charCodeAt(0) - 65]; }).join(' ') + ', again and again.' };
  }

  // a rule makes the n-th term; returns {seq, rule}
  function rule(c) {
    var k = c.cls, d = c.d, r, start, step;
    var pickRule = function (list) { return list[Math.min(list.length - 1, Math.floor(d * list.length + c.rnd() * 1.5))]; };
    if (k === 0) { start = c.int(1, 4); return { seq: arith(start, 1, 5), rule: 'Count on by 1.' }; }
    if (k === 1) {
      r = pickRule(['up1', 'up1', 'down1', 'up2']);
      if (r === 'up1') { start = c.int(1, 14); return { seq: arith(start, 1, 5), rule: 'Count on by 1.' }; }
      if (r === 'down1') { start = c.int(6, 20); return { seq: arith(start, -1, 5), rule: 'Count back by 1.' }; }
      start = c.int(0, 5) * 2; return { seq: arith(start, 2, 5), rule: 'Count on by 2.' };
    }
    if (k === 2) {
      r = pickRule(['up2', 'up5', 'up10', 'down2', 'odd', 'down5']);
      if (r === 'up2') { start = c.int(1, 15) * 2; return { seq: arith(start, 2, 5), rule: 'Add 2 each time.' }; }
      if (r === 'up5') { start = c.int(0, 6) * 5; return { seq: arith(start, 5, 5), rule: 'Add 5 each time.' }; }
      if (r === 'up10') { start = c.int(0, 4) * 10 + c.pick([0, 0, 3, 7]); return { seq: arith(start, 10, 5), rule: 'Add 10 each time.' }; }
      if (r === 'down2') { start = c.int(10, 25) * 2; return { seq: arith(start, -2, 5), rule: 'Take away 2 each time.' }; }
      if (r === 'odd') { start = c.int(0, 10) * 2 + 1; return { seq: arith(start, 2, 5), rule: 'Odd numbers: add 2 each time.' }; }
      start = c.int(6, 12) * 5; return { seq: arith(start, -5, 5), rule: 'Take away 5 each time.' };
    }
    if (k === 3) {
      r = pickRule(['add', 'sub', 'add', 'x2', 'grow', 'add100']);
      if (r === 'add') { step = c.pick([3, 4, 5, 10, 11]); start = c.int(1, 30); return { seq: arith(start, step, 5), rule: 'Add ' + step + ' each time.' }; }
      if (r === 'sub') { step = c.pick([3, 4, 10]); start = c.int(50, 99); return { seq: arith(start, -step, 5), rule: 'Take away ' + step + ' each time.' }; }
      if (r === 'x2') { start = c.int(1, 5); return { seq: geo(start, 2, 5), rule: 'Double the number each time.' }; }
      if (r === 'add100') { start = c.int(1, 5) * 100 + c.int(0, 9) * 10; return { seq: arith(start, 100, 5), rule: 'Add 100 each time.' }; }
      start = c.int(1, 10); return { seq: grow(start, 1, 1, 5), rule: 'Add 1, then 2, then 3, then 4 …' };
    }
    if (k === 4) {
      r = pickRule(['add', 'x2', 'x3', 'grow', 'sq', 'half', 'alt']);
      if (r === 'add') { step = c.pick([6, 7, 8, 9, 12, 25]); start = c.int(1, 50); return { seq: arith(start, step, 5), rule: 'Add ' + step + ' each time.' }; }
      if (r === 'x2') { start = c.int(2, 7); return { seq: geo(start, 2, 5), rule: 'Double each time (× 2).' }; }
      if (r === 'x3') { start = c.int(1, 3); return { seq: geo(start, 3, 5), rule: 'Multiply by 3 each time.' }; }
      if (r === 'half') { start = c.pick([64, 96, 128, 160, 192, 320]); return { seq: geo(start, 0.5, 5), rule: 'Halve the number each time.' }; }
      if (r === 'sq') { start = c.int(1, 4); return { seq: map(start, 5, function (n) { return n * n; }), rule: 'Square numbers: 1×1, 2×2, 3×3 …' }; }
      if (r === 'alt') { var a = c.pick([3, 4, 5]), b = c.pick([1, 2]); start = c.int(1, 20); return { seq: alt(start, a, -b, 6), rule: 'Add ' + a + ', take away ' + b + ', again and again.' }; }
      start = c.int(1, 10); return { seq: grow(start, 2, 2, 5), rule: 'Add 2, then 4, then 6, then 8 …' };
    }
    // Class 4 and 5
    r = pickRule(k === 5 ? ['add', 'x3', 'sq', 'grow', 'two', 'fib', 'alt'] : ['sq', 'two', 'fib', 'cube', 'prime', 'x2plus', 'alt2']);
    if (r === 'add') { step = c.pick([11, 15, 25, 50, 125]); start = c.int(10, 200); return { seq: arith(start, step, 5), rule: 'Add ' + step + ' each time.' }; }
    if (r === 'x3') { start = c.int(2, 5); return { seq: geo(start, 3, 5), rule: 'Multiply by 3 each time.' }; }
    if (r === 'sq') { start = c.int(3, 9); return { seq: map(start, 5, function (n) { return n * n; }), rule: 'Square numbers (n × n).' }; }
    if (r === 'grow') { start = c.int(1, 20); step = c.int(1, 3); return { seq: grow(start, step, step, 5), rule: 'The gap grows by ' + step + ' each time.' }; }
    if (r === 'two') { var m = c.pick([2, 3]), p = c.pick([1, 2, 3]); start = c.int(1, 4); return { seq: two(start, m, p, 5), rule: 'Multiply by ' + m + ', then add ' + p + '.' }; }
    if (r === 'fib') { var f0 = c.int(1, 4), f1 = c.int(f0, f0 + 4), s = [f0, f1]; while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]); return { seq: s, rule: 'Add the two numbers before to get the next.' }; }
    if (r === 'cube') { start = c.int(1, 3); return { seq: map(start, 5, function (n) { return n * n * n; }), rule: 'Cube numbers (n × n × n).' }; }
    if (r === 'prime') { var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53], i0 = c.int(0, 8); return { seq: P.slice(i0, i0 + 6), rule: 'Prime numbers: only 1 and themselves divide them.' }; }
    if (r === 'x2plus') { start = c.int(2, 6);   // from 1 it would be 1, 1, 1 …
      return { seq: two(start, 2, -1, 5), rule: 'Double, then take away 1.' }; }
    if (r === 'alt') { var x = c.pick([5, 7, 10]), y = c.pick([2, 3]); start = c.int(5, 30); return { seq: alt(start, x, -y, 6), rule: 'Add ' + x + ', take away ' + y + ', again and again.' }; }
    start = c.int(1, 4); var out = [start]; for (var j = 1; j < 6; j++) out.push(j % 2 ? out[j - 1] * 2 : out[j - 1] + 3);
    return { seq: out, rule: 'Double, then add 3, again and again.' };
  }
  function arith(a, s, n) { var o = []; for (var i = 0; i < n; i++) o.push(a + s * i); return o; }
  function geo(a, m, n) { var o = [a]; for (var i = 1; i < n; i++) o.push(o[i - 1] * m); return o; }
  function grow(a, s, inc, n) { var o = [a]; for (var i = 1; i < n; i++) o.push(o[i - 1] + s + inc * (i - 1)); return o; }
  function map(a, n, f) { var o = []; for (var i = 0; i < n; i++) o.push(f(a + i)); return o; }
  function two(a, m, p, n) { var o = [a]; for (var i = 1; i < n; i++) o.push(o[i - 1] * m + p); return o; }
  function alt(a, x, y, n) { var o = [a]; for (var i = 1; i < n; i++) o.push(o[i - 1] + (i % 2 ? x : y)); return o; }

  PZ.start({
    id: 'number_patterns', title: 'Number Patterns', icon: '🔢', levels: 15, perLevel: 5,
    how: 'Find the rule and fill the gap. LKG–UKG start with picture patterns and counting; by Class 5 there are squares, cubes, primes and two-step rules.',
    make: function (c) {
      if (c.cls <= 1 && (c.cls === 0 ? c.n < 3 : c.n < 2)) return picture(c);
      var R = rule(c), seq = R.seq;
      var hide = c.d < 0.35 || c.cls <= 2 ? seq.length - 1 : c.int(1, seq.length - 1);
      var ans = seq[hide];
      var near = [ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10, seq[hide - 1] || ans + 3, ans + (seq[1] - seq[0]), ans * 2].filter(function (x) { return x >= 0 && x !== ans; });
      return {
        show: seq.map(function (x, i) { return i === hide ? '<span class="q">?</span>' : x; }).join(', '),
        ask: hide === seq.length - 1 ? 'What number comes next?' : 'What number is missing?',
        options: PZ.choices(c, ans, near, c.cls <= 1 ? 3 : 4), answer: String(ans), why: R.rule + ' ' + seq.join(', ')
      };
    }
  });
})();

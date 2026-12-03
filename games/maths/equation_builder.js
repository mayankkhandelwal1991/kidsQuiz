MK.css(`
.eb-eq { white-space: nowrap; }
.eb-eq i { display: inline-block; min-width: 1.1em; font-style: normal; border: 3px dashed currentColor; border-radius: 10px; opacity: .75; margin: 0 3px; }
.eb-sub { display: block; font-size: 16px; opacity: .9; margin-top: 2px; }
.mk-o .eb-op { font-size: 36px; line-height: 1; }
`);
/* Equation Builder — which sign makes it true? 7 ? 3 = 10.  + and − for the little ones,
   × and ÷ from Class 2–3, bigger numbers after that, and two missing signs for Class 5
   Hard (× and ÷ are done before + and −). Only one choice is ever right. */
(function () {
  const R = MK.R, pick = MK.pick;
  const DO = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => (b && a % b === 0 ? a / b : NaN) };
  // [ops, biggest number] per class for easy / medium / hard ('two' = two missing signs)
  const LV = {
    0: [[['+', '−'], 5], [['+', '−'], 8], [['+', '−'], 10]],
    '-1': [[['+', '−'], 10], [['+', '−'], 15], [['+', '−'], 20]],
    1: [[['+', '−'], 20], [['+', '−'], 50], [['+', '−', '×'], 10]],
    2: [[['+', '−'], 100], [['+', '−', '×'], 10], [['+', '−', '×', '÷'], 10]],
    3: [[['+', '−', '×'], 12], [['+', '−', '×', '÷'], 12], [['+', '−', '×', '÷'], 50]],
    4: [[['+', '−', '×', '÷'], 12], [['+', '−', '×', '÷'], 99], 'two'],
    5: [[['+', '−', '×', '÷'], 25], 'two', 'two']
  };
  function one(ops, max) {
    for (let t = 0; t < 200; t++) {
      const op = pick(ops); let a = R(1, max), b = R(1, op === '×' || op === '÷' ? Math.min(max, 12) : max);
      if (op === '÷') { a = b * R(1, Math.min(12, max)); }
      if (op === '−' && b > a) [a, b] = [b, a];
      const c = DO[op](a, b);
      if (!Number.isInteger(c) || c < 0) continue;
      if (ops.filter((o) => DO[o](a, b) === c).length !== 1) continue;   // 2 + 2 = 4 = 2 × 2: skip
      return { ask: '<span class="eb-eq">' + a + ' <i>?</i> ' + b + ' = ' + c + '</span><span class="eb-sub">Which sign?</span>', a: op, opts: ops.map((o) => ({ v: o, label: '<span class="eb-op">' + o + '</span>' })) };
    }
    return one(['+'], max);
  }
  // a ? b ? c = d with × and ÷ first
  function calc(a, o1, b, o2, c) {
    const hi = (o) => o === '×' || o === '÷';
    if (hi(o2) && !hi(o1)) { const r = DO[o2](b, c); return DO[o1](a, r); }
    return DO[o2](DO[o1](a, b), c);
  }
  function two() {
    const OPS = ['+', '−', '×', '÷'], combos = [];
    OPS.forEach((x) => OPS.forEach((y) => combos.push([x, y])));
    for (let t = 0; t < 400; t++) {
      const a = R(2, 20), b = R(2, 9), c = R(2, 9), [o1, o2] = pick(combos), d = calc(a, o1, b, o2, c);
      if (!Number.isInteger(d) || d < 0) continue;
      const ok = combos.filter(([x, y]) => calc(a, x, b, y, c) === d);
      if (ok.length !== 1) continue;
      const wrong = MK.shuffle(combos.filter(([x, y]) => !(x === o1 && y === o2))).slice(0, 3);
      const opts = MK.shuffle([[o1, o2]].concat(wrong)).map(([x, y]) => ({ v: x + y, label: '<span class="eb-op" style="font-size:28px">' + x + ' ' + y + '</span>' }));
      return { ask: '<span class="eb-eq" style="font-size:30px">' + a + ' <i>?</i> ' + b + ' <i>?</i> ' + c + ' = ' + d + '</span><span class="eb-sub">Which two signs? (× ÷ go first)</span>', a: o1 + o2, opts };
    }
    return one(OPS, 12);
  }
  MK.game({
    id: 'equation_builder', title: 'Equation Builder', bestKey: 'equationBuilderBest', scoreIcon: '🔧',
    hero: ['🔧', '➕', '✖️'], colors: ['#7c3aed', '#059669'],
    bg: 'radial-gradient(circle at 50% 30%, #ddd6fe, #8b5cf6 45%, #5b21b6)',
    how: [['🔧', 'A sign is missing'], ['➕', 'Pick + − × or ÷ to make it true'], ['🧠', 'Class 5: × and ÷ go first!']],
    gen: (ctx) => { const l = LV[ctx.cls][ctx.diff]; return l === 'two' ? two() : one(l[0], l[1]); }
  });
})();

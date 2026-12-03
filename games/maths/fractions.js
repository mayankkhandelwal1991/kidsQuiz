MK.css(`
.fr-pic svg { display: block; margin: 0 auto 4px; filter: drop-shadow(0 3px 0 rgba(0,0,0,.18)); }
.fr-sub { display: block; font-size: 17px; opacity: .92; margin-top: 2px; }
.fr-big { font-size: 30px; white-space: nowrap; }
.mk-o .mk-fr { font-size: 24px; }
.mk-o svg { display: block; margin: 0 auto; }
`);
/* Fractions — with pictures. LKG/UKG: count the coloured parts, find the half or the
   quarter. Class 1-2: name the fraction, half / quarter of a number. Class 3-4: fraction
   of a number, equivalent fractions, adding, which is bigger. Class 5: simplest form,
   adding unlike fractions, fractions as percentages. */
(function () {
  const R = MK.R, pick = MK.pick, F = MK.frac;
  const COL = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  // a pie (circle) or a bar cut into n equal parts, k of them coloured
  function pie(k, n, size, col) {
    size = size || 110; col = col || pick(COL);
    const r = size / 2 - 3, c = size / 2;
    if (n === 1) return '<svg width="' + size + '" height="' + size + '"><circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="' + (k ? col : '#fff') + '" stroke="#1e293b" stroke-width="3"/></svg>';
    let h = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">';
    for (let i = 0; i < n; i++) {
      const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      const p = 'M' + c + ',' + c + ' L' + (c + r * Math.cos(a1)).toFixed(1) + ',' + (c + r * Math.sin(a1)).toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a2 - a1 > Math.PI ? 1 : 0) + ' 1 ' + (c + r * Math.cos(a2)).toFixed(1) + ',' + (c + r * Math.sin(a2)).toFixed(1) + ' Z';
      h += '<path d="' + p + '" fill="' + (i < k ? col : '#fff') + '" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>';
    }
    return h + '</svg>';
  }
  function bar(k, n, w, col) {
    w = w || 220; col = col || pick(COL);
    const cw = (w - 6) / n;
    let h = '<svg width="' + w + '" height="50">';
    for (let i = 0; i < n; i++) h += '<rect x="' + (3 + i * cw).toFixed(1) + '" y="3" width="' + cw.toFixed(1) + '" height="44" rx="4" fill="' + (i < k ? col : '#fff') + '" stroke="#1e293b" stroke-width="3"/>';
    return h + '</svg>';
  }
  const picOf = (k, n) => (n > 6 || Math.random() < 0.4 ? bar(k, n) : pie(k, n));
  const box = (svg, sub) => '<div class="fr-pic">' + svg + '</div><span class="fr-sub">' + sub + '</span>';
  // answer choices that are fractions: k/n plus near misses
  function fopts(k, n, extra) {
    const out = [[k, n]], cands = (extra || []).concat([[n - k, n], [k, n + 1], [k + 1, n], [k, n - 1], [k - 1, n], [n, k], [k + 1, n + 1]]);
    for (const [a, b] of MK.shuffle(cands)) if (out.length < 4 && a > 0 && b > 1 && !out.some(([x, y]) => x * b === a * y)) out.push([a, b]);
    return MK.shuffle(out).map(([a, b]) => ({ v: a + '/' + b, label: F(a, b) }));
  }
  const name = (n) => { const k = R(1, n - 1); return { ask: box(picOf(k, n), 'What fraction is coloured?'), a: k + '/' + n, opts: fopts(k, n) }; };
  const count = (max) => { const n = R(2, max), k = R(1, n); return { ask: box(picOf(k, n), 'How many parts are coloured?'), a: k }; };
  // tap the picture that shows a half / a quarter
  function findPart(d, word) {
    const col = pick(COL), right = { v: 'r', label: pie(1 * (d === 2 ? 1 : 1), d, 64, col) };
    const wrongs = MK.shuffle([[1, 3], [2, 3], [3, 4], [1, 1], [0, 2], [2, 2]].filter(([k, n]) => k * d !== n)).slice(0, 2).map(([k, n], i) => ({ v: 'w' + i, label: pie(k, n, 64, col) }));
    return { ask: '<span class="fr-big">Tap the ' + word + '</span>', a: 'r', opts: MK.shuffle([right].concat(wrongs)) };
  }
  function whichWord() {
    const [k, n, w] = pick([[1, 2, 'half'], [1, 4, 'quarter'], [1, 1, 'whole']]);
    return { ask: box(pie(k, n), 'Half, quarter or whole?'), a: w, opts: ['half', 'quarter', 'whole'].map((x) => ({ v: x, label: x })) };
  }
  const partOf = (ds, max) => { const d = pick(ds), k = d <= 4 ? 1 : R(1, d - 1), n = d * R(1, max); return { ask: '<span class="fr-big">' + F(k, d) + ' of ' + n + '</span><span class="fr-sub">How many is that?</span>', a: k * n / d }; };
  function bigger(sameDen) {
    let a, b, c, d;
    do { b = R(3, 10); d = sameDen ? b : R(3, 10); a = R(1, b - 1); c = R(1, d - 1); } while (a * d === c * b);
    return { ask: '<span class="fr-big">Which is more?</span>', a: a * d > c * b ? 'L' : 'R', opts: [{ v: 'L', label: F(a, b) }, { v: 'R', label: F(c, d) }] };
  }
  function equiv() { const d = R(2, 6), k = R(1, d - 1), m = R(2, 5); return { ask: '<span class="fr-big">' + F(k, d) + ' = ' + F('?', d * m) + '</span><span class="fr-sub">Find the missing number</span>', a: k * m }; }
  function addSame() { const d = R(5, 12), a = R(1, d - 2), b = R(1, d - 1 - a); return { ask: '<span class="fr-big">' + F(a, d) + ' + ' + F(b, d) + '</span><span class="fr-sub">= ?</span>', a: (a + b) + '/' + d, opts: fopts(a + b, d, [[a + b, d + d], [a * b, d]]) }; }
  function simplest() { const d = pick([4, 6, 8, 9, 10, 12, 15]), k = R(1, d - 1), m = gcd(k, d); if (m === 1) return simplest(); return { ask: '<span class="fr-big">' + F(k, d) + '</span><span class="fr-sub">Simplest form?</span>', a: (k / m) + '/' + (d / m), opts: fopts(k / m, d / m, [[k, d / m], [k / m, d]]) }; }
  function addUnlike() {
    const [b, d] = pick([[2, 4], [2, 6], [3, 6], [4, 8], [2, 8], [3, 9], [5, 10], [2, 10]]), a = R(1, b - 1), c = R(1, d - 1), n = a * (d / b) + c, g = gcd(n, d);
    if (n >= d) return addUnlike();   // keep the answer below one whole
    return { ask: '<span class="fr-big">' + F(a, b) + ' + ' + F(c, d) + '</span><span class="fr-sub">= ? (simplest form)</span>', a: (n / g) + '/' + (d / g), opts: fopts(n / g, d / g, [[a + c, b + d], [a + c, d]]) };
  }
  function percent() { const [k, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [1, 20], [1, 25]]); return { ask: '<span class="fr-big">' + F(k, d) + ' = ?%</span>', a: k * 100 / d }; }
  const LV = {
    0: [() => count(3), () => count(4), () => findPart(2, 'half')],
    '-1': [() => findPart(2, 'half'), () => whichWord(), () => findPart(4, 'quarter')],
    1: [() => name(pick([2, 3, 4])), () => name(R(2, 6)), () => partOf([2], 10)],
    2: [() => name(R(2, 8)), () => partOf([2, 3, 4], 10), () => bigger(true)],
    3: [() => name(R(3, 10)), () => partOf([3, 4, 5, 6], 10), () => equiv()],
    4: [() => equiv(), () => addSame(), () => bigger(false)],
    5: [() => simplest(), () => addUnlike(), () => (Math.random() < 0.5 ? percent() : partOf([3, 4, 5, 8, 10], 12))]
  };
  MK.game({
    id: 'fractions', title: 'Fraction Fun', bestKey: 'fractionsBest', scoreIcon: '🍕',
    hero: ['🍕', '🥧', '⭐'], colors: ['#ea580c', '#7c3aed'],
    bg: 'radial-gradient(circle at 50% 30%, #fed7aa, #fb923c 45%, #c2410c)',
    how: [['🍕', 'Look at the parts'], ['🥧', 'Half, quarter, thirds and more'], ['👆', 'Tap the answer']],
    gen: (ctx) => LV[ctx.cls][ctx.diff]()
  });
})();

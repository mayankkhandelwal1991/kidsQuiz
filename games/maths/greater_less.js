/* Greater or Less — pick <, = or > between two sides. Plain numbers for the little
   ones; then a sum against a number, two sums, products, decimals and fractions. */
const R = MK.R, OPTS = [['lt', '&lt;'], ['eq', '='], ['gt', '&gt;']].map(([v, t]) => ({ v, label: '<b style="font-size:34px;line-height:1">' + t + '</b>' }));
const fmt = (n) => n.toLocaleString('en-IN');
// one side = [shown text, value]
const num = (lo, hi) => { const n = R(lo, hi); return [fmt(n), n]; };
const add = (hi) => { const a = R(1, hi), b = R(1, hi); return [a + ' + ' + b, a + b]; };
const sub = (hi) => { const a = R(2, hi), b = R(1, a - 1); return [a + ' − ' + b, a - b]; };
const mul = (ha, hb) => { const a = R(2, ha), b = R(2, hb); return [a + ' × ' + b, a * b]; };
const dec = (places) => { const n = R(1, places === 1 ? 99 : 999) / (places === 1 ? 10 : 100); return [n.toFixed(places), n]; };
const frac = (den) => { const d = den || R(3, 10), n = R(1, d - 1); return ['<sup>' + n + '</sup>⁄<sub>' + d + '</sub>', n / d]; };
// "close" partner for a side so it is not too easy: a number near the value (or equal)
const near = (v, spread) => { const n = Math.max(0, v + MK.pick([-1, 1]) * R(1, spread)); return [fmt(n), n]; };
// [easy, medium, hard] per class: each returns [left, right]
const LV = {
  0:    [() => [num(1, 10), num(1, 10)], () => [num(1, 20), num(1, 20)], () => { const l = add(5); return [l, near(l[1], 2)]; }],
  '-1': [() => [num(1, 20), num(1, 20)], () => [num(10, 50), num(10, 50)], () => { const l = add(10); return [l, near(l[1], 3)]; }],
  1:    [() => [num(10, 100), num(10, 100)], () => { const l = MK.pick([add, sub])(20); return [l, near(l[1], 3)]; }, () => [add(20), MK.pick([add, sub])(20)]],
  2:    [() => [num(100, 999), num(100, 999)], () => { const l = MK.pick([add, sub])(100); return [l, near(l[1], 5)]; }, () => { const l = mul(10, 10); return [l, near(l[1], 4)]; }],
  3:    [() => [num(1000, 9999), num(1000, 9999)], () => [add(99), add(99)], () => [mul(10, 10), mul(10, 10)]],
  4:    [() => [num(10000, 99999), num(10000, 99999)], () => [dec(1), dec(1)], () => [mul(30, 9), mul(30, 9)]],
  5:    [() => [num(100000, 9999999), num(100000, 9999999)], () => [dec(2), dec(2)], () => { const d = MK.pick([0, R(4, 12)]); return [frac(d), frac(d)]; }]
};
// an equal partner: a sum's answer, an equivalent fraction, or the same number
function same(l) {
  const f = /<sup>(\d+)<\/sup>⁄<sub>(\d+)<\/sub>/.exec(l[0]);
  if (f) { const k = R(2, 3); return ['<sup>' + f[1] * k + '</sup>⁄<sub>' + f[2] * k + '</sub>', l[1]]; }
  return / [+−×] /.test(l[0]) ? [fmt(l[1]), l[1]] : l;
}
function gen(ctx) {
  let [l, r] = LV[ctx.cls][ctx.diff]();
  if (Math.random() < 0.15) r = same(l);   // sometimes both sides are equal
  const d = Math.abs(l[1] - r[1]) < 1e-9 ? 'eq' : l[1] < r[1] ? 'lt' : 'gt';
  // long sides shrink so the whole line stays on one row
  const len = (l[0] + r[0]).replace(/<[^>]+>/g, '').length, fs = len > 18 ? 22 : len > 14 ? 26 : 0;
  return { ask: '<span style="white-space:nowrap' + (fs ? ';font-size:' + fs + 'px' : '') + '">' + l[0] + ' <span style="display:inline-block;min-width:1.2em;border:3px dashed currentColor;border-radius:10px;opacity:.7">?</span> ' + r[0] + '</span>', a: d, opts: OPTS };
}
MK.game({
  id: 'greater_less', title: 'Greater or Less', bestKey: 'greaterLessBest', scoreIcon: '🐊',
  hero: ['🐊', '⚖️', '⭐'], colors: ['#059669', '#db2777'],
  bg: 'radial-gradient(circle at 50% 30%, #bbf7d0, #22c55e 45%, #15803d)',
  how: [['⚖️', 'Which side is bigger?'], ['👆', 'Tap <  =  or  >'], ['🐊', 'The crocodile mouth opens to the bigger side!']],
  gen
});

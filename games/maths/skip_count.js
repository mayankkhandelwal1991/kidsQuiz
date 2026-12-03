MK.css(`
.sc-row { display: flex; gap: 5px; justify-content: center; flex-wrap: nowrap; }
.sc-row b { min-width: 40px; padding: 4px 5px; border-radius: 12px; background: rgba(255,255,255,.9); color: #1e293b; font-size: 24px; line-height: 1.2; }
.sc-row b.gap { background: transparent; color: #fff; border: 3px dashed #fff; }
.sc-row.small b { font-size: 18px; min-width: 32px; }
.sc-hint { display: block; font-size: 15px; opacity: .85; margin-top: 4px; }
`);
/* Skip Count — a number pattern with one number missing. Counting on by 1s for the
   little ones, then 2s / 5s / 10s, then 3s to 9s, backwards, big jumps, and growing
   patterns (doubling, square numbers) for Class 5. */
const R = MK.R, pick = MK.pick;
// [start, step] makers for easy / medium / hard per class; 'kind' for the growing ones
const LV = {
  0:    [() => [R(1, 5), 1], () => [R(1, 14), 1], () => [R(6, 15), -1]],
  '-1': [() => [R(1, 14), 1], () => [R(0, 5) * 2, 2], () => [R(10, 20), pick([-1, -2])]],
  1:    [() => [R(0, 8) * 2, 2], () => { const s = pick([5, 10]); return [R(0, 9) * s, s]; }, () => { const s = pick([2, 5, 10]); return [R(6, 12) * s, -s]; }],
  2:    [() => { const s = pick([2, 5, 10]); return [R(1, 9) * s, s]; }, () => { const s = pick([3, 4]); return [R(0, 6) * s, s]; }, () => { const s = pick([3, 4, 100]); return [R(6, 9) * s, -s]; }],
  3:    [() => { const s = pick([3, 4, 6]); return [R(1, 6) * s, s]; }, () => { const s = pick([6, 7, 8, 9]); return [R(1, 5) * s, s]; }, () => { const s = pick([25, 50, 100]); return [R(1, 9) * s + pick([0, 3, 7]), pick([s, -s])]; }],
  4:    [() => { const s = pick([7, 8, 9, 11]); return [R(1, 5) * s, s]; }, () => { const s = pick([12, 15, 25]); return [R(0, 6) * s + R(0, 9), s]; }, () => { const s = pick([50, 100, 250, 1000]); return [R(10, 30) * s, pick([s, -s])]; }],
  5:    [() => { const s = pick([11, 12, 15, 20]); return [R(1, 9) * s, pick([s, -s])]; }, () => 'grow', () => 'square']
};
function seq(ctx) {
  const m = LV[ctx.cls][ctx.diff](), n = ctx.cls <= 0 ? 4 : 5;
  if (m === 'grow') { const k = pick([2, 3]), a = R(1, 3); return { n: [0, 1, 2, 3, 4].map((i) => a * Math.pow(k, i)), hint: '× ' + k + ' each time' }; }
  if (m === 'square') { const a = R(1, 6); return { n: [0, 1, 2, 3, 4].map((i) => (a + i) * (a + i)), hint: 'square numbers' }; }
  let [start, step] = m;
  if (step < 0) start = Math.max(start, -step * (n - 1));   // backwards never goes below 0
  return { n: Array.from({ length: n }, (_, i) => start + i * step), hint: (step > 0 ? 'count on in ' : 'count back in ') + Math.abs(step) + 's' };
}
// wrong answers one jump away (or one off), so the jump has to be worked out
function wrongs(a, d) {
  const out = [a];
  for (const v of MK.shuffle([a + d, a - d, a + 2 * d]).concat(MK.shuffle([a + 1, a - 1, a + 10, a + d + 1]))) if (out.length < 4 && v >= 0 && !out.includes(v)) out.push(v);
  return MK.shuffle(out);
}
function gen(ctx) {
  const s = seq(ctx), at = R(ctx.diff ? 0 : 1, s.n.length - 1), a = s.n[at];
  const small = Math.max(...s.n) >= 1000;
  return {
    a,
    ask: '<div class="sc-row' + (small ? ' small' : '') + '">' + s.n.map((v, i) => i === at ? '<b class="gap">?</b>' : '<b>' + MK.fmt(v) + '</b>').join('') + '</div>' +
      (ctx.diff < 2 || ctx.cls <= 0 ? '<span class="sc-hint">' + s.hint + '</span>' : ''),
    opts: wrongs(a, Math.abs(s.n[1] - s.n[0])).map((v) => ({ v, label: MK.fmt(v) }))
  };
}
MK.game({
  id: 'skip_count', title: 'Skip Count', bestKey: 'skipCountBest', scoreIcon: '🐸',
  hero: ['🐸', '🔢', '⭐'], colors: ['#0284c7', '#16a34a'],
  bg: 'radial-gradient(circle at 50% 30%, #bae6fd, #0ea5e9 45%, #0369a1)',
  how: [['🐸', 'Find the missing number'], ['🔢', 'Spot the jump: 2s, 5s, 10s …'], ['👆', 'Tap the answer']],
  gen
});

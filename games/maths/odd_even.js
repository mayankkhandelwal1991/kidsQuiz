/* Odd or Even — is the number odd or even? Bigger numbers each class; at Hard,
   Class 3–5 judge the answer of a sum without working it out. */
const MAX = { 0: [10, 20, 30], '-1': [20, 50, 100], 1: [50, 100, 200], 2: [100, 500, 999], 3: [999, 5000, 0], 4: [9999, 99999, 0], 5: [99999, 999999, 0] };
const OPTS = [{ v: 'odd', label: 'ODD' }, { v: 'even', label: 'EVEN' }];
function gen(ctx) {
  const max = MAX[ctx.cls][ctx.diff];
  if (!max) {   // hard, Class 3–5: odd + odd = even, odd × even = even …
    const big = ctx.cls >= 4, a = MK.R(big ? 100 : 11, big ? 999 : 99), b = MK.R(big ? 10 : 3, big ? 99 : 49);
    const mul = ctx.cls === 5 && Math.random() < 0.5, ans = mul ? a * b : a + b;
    return { ask: (mul ? a + ' × ' + b : a + ' + ' + b) + '<br><small style="font-size:18px">answer: odd or even?</small>', a: ans % 2 ? 'odd' : 'even', opts: OPTS };
  }
  const n = MK.R(1, max);
  return { ask: n.toLocaleString('en-IN') + '<br><small style="font-size:18px">odd or even?</small>', a: n % 2 ? 'odd' : 'even', opts: OPTS };
}
MK.game({
  id: 'odd_even', title: 'Odd or Even', bestKey: 'oddEvenBest', scoreIcon: '🔢',
  hero: ['🔢', '⚖️', '⭐'], colors: ['#0d9488', '#7c3aed'],
  bg: 'radial-gradient(circle at 50% 30%, #99f6e4, #14b8a6 45%, #0f766e)',
  how: [['🔢', 'Look at the number'], ['👆', 'Tap ODD or EVEN'], ['💡', 'Tip: only the last digit matters!']],
  gen
});

/* Times Table Battle — tables practice.
   2 players (one phone): the same sum on both ends; the first right answer wins the
   point, first to 10 wins. 1 player: 60-second sprint, streaks give bonus points.
   Tables follow the class and difficulty (LKG/UKG: adding doubles). */
const TABLES = {   // [tables, biggest number to multiply by] for easy / medium / hard
  1: [[[2, 5, 10], 5], [[2, 5, 10], 10], [[2, 3, 4, 5, 10], 10]],
  2: [[[2, 3, 4, 5, 10], 10], [[2, 3, 4, 5, 6, 10], 10], [[2, 3, 4, 5, 6, 7, 8, 9, 10], 10]],
  3: [[[2, 3, 4, 5, 6, 10], 10], [[3, 4, 6, 7, 8, 9], 10], [[6, 7, 8, 9, 11, 12], 12]],
  4: [[[3, 4, 6, 7, 8, 9], 10], [[6, 7, 8, 9, 11, 12], 12], [[7, 8, 9, 11, 12, 13, 14], 12]],
  5: [[[6, 7, 8, 9, 11, 12], 12], [[11, 12, 13, 14, 15], 12], [[12, 13, 14, 15, 16, 17, 18, 19], 15]]
};
function sum(ctx) {
  if (ctx.cls <= 0) {   // LKG / UKG: doubles and near doubles
    const max = ctx.cls === 0 ? [3, 5, 5][ctx.diff] : [5, 8, 10][ctx.diff], a = MK.R(1, max), b = ctx.diff === 2 ? a + MK.R(0, 1) : a;
    return { text: a + ' + ' + b, a: a + b };
  }
  const [tabs, maxB] = TABLES[ctx.cls][ctx.diff], t = MK.pick(tabs), b = MK.R(ctx.diff ? 2 : 1, maxB);
  return Math.random() < 0.5 ? { text: t + ' × ' + b, a: t * b } : { text: b + ' × ' + t, a: t * b };
}
MK.game({
  id: 'tables_battle', title: 'Times Table Battle', bestKey: 'tablesBattleBest', scoreIcon: '✖️',
  hero: ['✖️', '⚡', '🏆'], colors: ['#4f46e5', '#ea580c'], stars: [100, 250, 400],
  how: [['✖️', 'Answer the times table fast'], ['🏆', 'Streaks and speed win']],
  gen: sum
});

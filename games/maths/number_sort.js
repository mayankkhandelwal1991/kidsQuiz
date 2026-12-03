MK.css(`
.ns-row { display: flex; gap: 6px; justify-content: center; min-height: 52px; margin: 6px 0; flex-wrap: wrap; max-width: 340px; }
.ns-slot { min-width: 48px; height: 46px; border-radius: 12px; border: 3px dashed rgba(255,255,255,.6); }
.ns-t { min-width: 58px; padding: 6px 8px; border: none; border-radius: 14px; font: 800 22px 'Baloo 2', sans-serif; color: #1e293b; background: #fff; box-shadow: 0 5px 0 rgba(0,0,0,.22); cursor: pointer; }
.ns-t.small { font-size: 17px; }
.ns-t.put { background: #bbf7d0; box-shadow: 0 3px 0 rgba(0,0,0,.15); pointer-events: none; animation: nsIn .25s; }
.ns-t.no { background: #fecaca; }
.ns-pool { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; max-width: 340px; }
@keyframes nsIn { from { transform: scale(1.3); } }
`);
/* Number Sort — tap the numbers in order: smallest to biggest (or biggest to smallest
   on Hard). Bigger numbers each class, closer together on harder levels, decimals for
   Class 5. */
(function () {
  const R = MK.R, pick = MK.pick, fmt = MK.fmt;
  const COUNT = { 0: [3, 4, 5], '-1': [3, 4, 5], 1: [4, 5, 6], 2: [4, 5, 6], 3: [4, 5, 6], 4: [4, 5, 6], 5: [4, 5, 6] };
  // a number maker per class: [easy, medium, hard] -> () => value
  const NUM = {
    0: [() => R(1, 10), () => R(1, 10), () => R(1, 15)],
    '-1': [() => R(1, 20), () => R(1, 20), () => R(10, 30)],
    1: [() => R(1, 50), () => R(10, 99), () => R(10, 99)],
    2: [() => R(10, 200), () => R(100, 999), () => R(100, 999)],
    3: [() => R(100, 999), () => R(1000, 9999), (b) => b + R(0, 99)],
    4: [() => R(1000, 9999), () => R(10000, 99999), (b) => b + R(0, 999)],
    5: [() => R(10000, 99999), () => R(1, 99) / 10, () => R(1, 999) / 100]
  };
  function gen(ctx) {
    const n = COUNT[ctx.cls][ctx.diff], mk = NUM[ctx.cls][ctx.diff], base = ctx.cls === 3 ? R(1000, 9000) : R(10000, 90000), set = new Set();
    let t = 0;
    while (set.size < n && t++ < 500) set.add(mk(base));
    const nums = MK.shuffle([...set]), down = ctx.diff === 2 && ctx.cls > 0 ? true : ctx.diff === 1 && ctx.cls >= 3 ? Math.random() < 0.5 : false;
    return { nums, down, ask: down ? 'Biggest ➜ smallest' : 'Smallest ➜ biggest' };
  }
  const show = (v) => (Number.isInteger(v) ? fmt(v) : String(v));
  function sorter(el, o) {
    el.classList.add('mk-panel');
    let order = [], at = 0, lockTill = 0, done = false, tiles = [];
    function ask(item) {
      order = item.nums.slice().sort((a, b) => (item.down ? b - a : a - b)); at = 0; done = false; el.mkItem = item;
      el.innerHTML = '<div class="mk-q" style="font-size:24px">' + item.ask + '</div><div class="ns-row">' + order.map(() => '<div class="ns-slot"></div>').join('') + '</div><div class="ns-pool"></div>';
      const pool = el.querySelector('.ns-pool'), small = order.some((v) => show(v).length > 5);
      tiles = item.nums.map((v) => { const b = MK.el('button', 'ns-t' + (small ? ' small' : ''), show(v)); b.type = 'button'; b.v = v; pool.appendChild(b); MK.tap(b, () => tapT(b)); return b; });
    }
    function tapT(b) {
      if (!o.live() || done || b.used || performance.now() < lockTill) return;
      if (b.v === order[at]) {
        b.used = true; const slot = el.querySelector('.ns-slot'); b.classList.add('put'); slot.replaceWith(b); at++; KQ3D.sfx('pop');
        if (at >= order.length) { done = true; o.onAnswer(true); }
        return;
      }
      b.classList.add('no'); lockTill = performance.now() + 700; setTimeout(() => b.classList.remove('no'), 700);
      MK.shake(el.querySelector('.mk-q')); o.onAnswer(false);
    }
    el.mkTest = () => { const b = tiles.find((x) => !x.used && x.v === order[at]); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
    return { ask, el };
  }
  MK.game({
    id: 'number_sort', title: 'Number Sort', bestKey: 'numberSortBest', scoreIcon: '📶',
    hero: ['📶', '🔢', '⭐'], colors: ['#0369a1', '#16a34a'],
    bg: 'radial-gradient(circle at 50% 30%, #a7f3d0, #10b981 45%, #047857)',
    how: [['🔢', 'Look at all the numbers'], ['📶', 'Tap them smallest to biggest'], ['🔁', 'Hard: biggest to smallest!']],
    gen, panel: sorter, pts: 20, unit: 'rounds', win: 5, botMs: [9000, 8000, 7000], roundSec: 35
  });
})();

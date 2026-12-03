MK.css(`
.np-grid { display: grid; gap: 5px; margin: 4px auto 6px; }
.np-c { border: none; border-radius: 12px; background: #fff; color: #1e293b; font: 800 20px 'Baloo 2', sans-serif; box-shadow: 0 4px 0 rgba(0,0,0,.2); cursor: pointer; padding: 0; }
.np-c.small { font-size: 15px; }
.np-c.on { background: #fde047; box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.np-c.start { background: #4ade80; }
.np-c.end { outline: 4px dashed #fff; outline-offset: -2px; }
.np-c.no { background: #fecaca; }
.np-hint { color: #fff; font-weight: 800; font-size: 16px; text-align: center; }
.np-hint b { background: rgba(0,0,0,.18); border-radius: 10px; padding: 0 8px; }
`);
/* Number Path — start on the green square and count on: tap the next number in a
   square next to the last one (up, down, left or right) until you reach the end.
   1s for LKG, then 2s, 5s, 10s, 3s … backwards and big jumps for older classes. */
(function () {
  const R = MK.R, pick = MK.pick;
  // [grid size, path length, step maker] per class for easy / medium / hard
  const LV = {
    0: [[3, 5, () => [1, 1]], [4, 6, () => [1, 1]], [4, 8, () => [R(1, 5), 1]]],
    '-1': [[4, 6, () => [R(1, 5), 1]], [4, 7, () => [2, 2]], [4, 8, () => [R(10, 15), -1]]],
    1: [[4, 7, () => [2, 2]], [4, 8, () => [5, 5]], [5, 9, () => { const s = pick([2, 5, 10]); return [s * R(1, 4), s]; }]],
    2: [[4, 8, () => [10, 10]], [5, 9, () => { const s = pick([3, 4]); return [s, s]; }], [5, 10, () => { const s = pick([3, 4, 5]); return [s * R(1, 5), s]; }]],
    3: [[5, 8, () => { const s = pick([3, 4, 6]); return [s, s]; }], [5, 9, () => { const s = pick([6, 7, 8, 9]); return [s, s]; }], [5, 10, () => { const s = pick([6, 7, 8, 9]); return [s * 12, -s]; }]],
    4: [[5, 9, () => { const s = pick([7, 8, 9]); return [s * R(1, 3), s]; }], [5, 10, () => { const s = pick([11, 12, 25]); return [s, s]; }], [5, 11, () => { const s = pick([25, 50, 100]); return [s * R(10, 20), -s]; }]],
    5: [[5, 10, () => { const s = pick([12, 15, 25]); return [s * R(1, 4), s]; }], [5, 11, () => [0.5, 0.5]], [5, 12, () => { const s = pick([0.25, 1.5, 2.5]); return [s * R(1, 4), s]; }]]
  };
  // a random walk through the grid that never steps on itself
  function walk(n, len) {
    for (let t = 0; t < 200; t++) {
      const path = [R(0, n * n - 1)];
      while (path.length < len) {
        const k = path[path.length - 1], r = Math.floor(k / n), c = k % n;
        const nb = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n).map(([a, b]) => a * n + b).filter((x) => !path.includes(x));
        if (!nb.length) break;
        path.push(pick(nb));
      }
      if (path.length === len) return path;
    }
    return null;
  }
  const show = (v) => (Number.isInteger(v) ? MK.fmt(v) : String(v));
  function gen(ctx) {
    const [n, len, mk] = LV[ctx.cls][ctx.diff];
    let [start, step] = mk();
    if (step < 0) start = Math.max(start, -step * (len - 1));
    const path = walk(n, len) || walk(n, n);
    const vals = path.map((_, i) => +(start + i * step).toFixed(2));
    const used = new Set(vals), cells = Array(n * n).fill(null);
    path.forEach((k, i) => { cells[k] = vals[i]; });
    const d = Math.abs(step);
    for (let k = 0; k < n * n; k++) if (cells[k] == null) {   // other squares: near misses that are never on the path
      let v, t = 0;
      do { v = +(pick(vals) + pick([-1, 1]) * pick(d < 1 ? [d / 2, d * 1.5] : d === 1 ? [2, 3, 4, 5] : [1, 2, Math.ceil(d / 2), d + 1])).toFixed(2); } while ((used.has(v) || v < 0) && t++ < 50);
      if (used.has(v) || v < 0) v = Math.max(...vals) + d * 3 + k;
      cells[k] = v;
    }
    return { n, cells, path, step, ask: (step > 0 ? 'Count on in ' : 'Count back in ') + show(d) + 's' };
  }
  function grid(el, o) {
    el.classList.add('mk-panel');
    let it, at, btns, lockTill = 0, done = false;
    function ask(item) {
      it = item; at = 0; done = false; el.mkItem = item;
      const n = item.n, size = n === 3 ? 72 : n === 4 ? 62 : 54, small = item.cells.some((v) => show(v).length > 3);
      el.innerHTML = '<div class="np-hint">🟩 ' + show(item.cells[item.path[0]]) + ' → … <b>' + item.ask + '</b></div><div class="np-grid" style="grid-template-columns:repeat(' + n + ',' + size + 'px);grid-auto-rows:' + (size - 6) + 'px"></div>';
      const g = el.querySelector('.np-grid');
      btns = item.cells.map((v, k) => { const b = MK.el('button', 'np-c' + (small ? ' small' : ''), show(v)); b.type = 'button'; g.appendChild(b); MK.tap(b, () => tapC(k)); return b; });
      btns[item.path[0]].classList.add('start', 'on'); btns[item.path[item.path.length - 1]].classList.add('end');
    }
    function tapC(k) {
      if (!o.live() || done || performance.now() < lockTill || k === it.path[at] || btns[k].classList.contains('on')) return;
      if (k === it.path[at + 1]) {
        at++; btns[k].classList.add('on'); KQ3D.sfx('pop');
        if (at === it.path.length - 1) { done = true; o.onAnswer(true); }
        return;
      }
      btns[k].classList.add('no'); setTimeout(() => btns[k].classList.remove('no'), 600); lockTill = performance.now() + 700;
      MK.shake(el.querySelector('.np-hint')); o.onAnswer(false);
    }
    el.mkTest = () => { if (!done && it) btns[it.path[at + 1]].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
    return { ask, el };
  }
  MK.game({
    id: 'number_path', title: 'Number Path', bestKey: 'numberPathBest', scoreIcon: '👣',
    hero: ['👣', '🔢', '⭐'], colors: ['#15803d', '#ca8a04'],
    bg: 'radial-gradient(circle at 50% 30%, #bbf7d0, #22c55e 45%, #14532d)',
    how: [['🟩', 'Start on the green square'], ['👣', 'Tap the next number next to it'], ['🏁', 'Count all the way to the end']],
    gen, panel: grid, big: true, pts: 30, unit: 'paths', win: 3, sprint: 90, botMs: [14000, 18000, 22000], roundSec: 50
  });
})();

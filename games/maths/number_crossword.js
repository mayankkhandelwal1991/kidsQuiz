MK.css(`
.cw-grid { display: grid; gap: 5px; margin: 4px auto 8px; }
.cw-c { width: 54px; height: 50px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font: 800 22px 'Baloo 2', sans-serif; background: #fff; color: #1e293b; box-shadow: 0 3px 0 rgba(0,0,0,.18); }
.cw-c.blank { background: rgba(255,255,255,.35); border: 3px dashed #fff; box-shadow: none; cursor: pointer; color: #fff; }
.cw-c.sel { background: #fde047; border-color: #ca8a04; color: #1e293b; }
.cw-c.put { background: #bbf7d0; animation: cwIn .25s; }
.cw-c.sum { background: transparent; box-shadow: none; color: #fff; font-size: 20px; }
.cw-c.sum b { background: rgba(0,0,0,.2); border-radius: 10px; padding: 0 6px; }
.cw-c.op { background: transparent; box-shadow: none; color: #fff; }
.cw-tiles { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; max-width: 340px; }
.cw-t { min-width: 52px; padding: 6px 8px; border: none; border-radius: 14px; font: 800 22px 'Baloo 2', sans-serif; background: #fff; color: #7c3aed; box-shadow: 0 5px 0 rgba(0,0,0,.22); cursor: pointer; }
.cw-t.used { visibility: hidden; }
.cw-t.no { background: #fecaca; }
.cw-hint { color: #fff; font-weight: 800; font-size: 15px; margin-bottom: 2px; }
@keyframes cwIn { from { transform: scale(1.25); } }
`);
/* Number Crossword — every row and every column adds up to the number at its end.
   Fill the gaps with the number tiles. 2 x 2 for LKG / UKG, 3 x 3 after; more gaps
   and bigger numbers on harder levels. Only grids that can be worked out are used. */
(function () {
  const R = MK.R;
  // [size, biggest number, gaps] per class for easy / medium / hard
  const LV = {
    0: [[2, 3, 1], [2, 4, 1], [2, 5, 2]],
    '-1': [[2, 5, 1], [2, 6, 2], [2, 9, 2]],
    1: [[2, 9, 2], [3, 5, 3], [3, 9, 3]],
    2: [[3, 9, 3], [3, 9, 4], [3, 15, 4]],
    3: [[3, 12, 3], [3, 20, 4], [3, 30, 5]],
    4: [[3, 25, 4], [3, 50, 4], [3, 50, 5]],
    5: [[3, 50, 4], [3, 99, 5], [3, 99, 5]]
  };
  // can it be filled one gap at a time (a row or column with just one gap)?
  function solvable(n, gaps) {
    const left = new Set(gaps);
    let moved = true;
    while (left.size && moved) {
      moved = false;
      for (let i = 0; i < n; i++) for (const line of [[...Array(n)].map((_, j) => i * n + j), [...Array(n)].map((_, j) => j * n + i)]) {
        const g = line.filter((c) => left.has(c));
        if (g.length === 1) { left.delete(g[0]); moved = true; }
      }
    }
    return !left.size;
  }
  function gen(ctx) {
    const [n, max, gapsN] = LV[ctx.cls][ctx.diff], cells = [...Array(n * n)].map(() => R(1, max));
    let gaps = [0];
    for (let g = gapsN; g >= 1; g--) {   // as many gaps as asked, if that can still be worked out
      let ok = false;
      for (let t = 0; t < 300 && !ok; t++) { const try1 = MK.shuffle([...Array(n * n).keys()]).slice(0, g); if (solvable(n, try1)) { gaps = try1; ok = true; } }
      if (ok) break;
    }
    const rows = [...Array(n)].map((_, i) => cells.slice(i * n, i * n + n).reduce((a, b) => a + b, 0));
    const cols = [...Array(n)].map((_, i) => cells.filter((_, k) => k % n === i).reduce((a, b) => a + b, 0));
    const tiles = gaps.map((g) => cells[g]);
    if (ctx.diff > 0) { let d; do { d = R(1, max); } while (tiles.includes(d)); tiles.push(d); }   // one tile too many
    return { n, cells, gaps: gaps.sort((a, b) => a - b), rows, cols, tiles: MK.shuffle(tiles) };
  }
  function grid(el, o) {
    el.classList.add('mk-panel');
    let it, sel, open, tiles, cellEls, lockTill = 0, done = false;
    function ask(item) {
      it = item; open = new Set(item.gaps); done = false; el.mkItem = item;
      const n = item.n;
      let h = '<div class="cw-hint">Every row and column adds up</div><div class="cw-grid" style="grid-template-columns:repeat(' + (n + 1) + ',auto)">';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) { const k = r * n + c; h += open.has(k) ? '<div class="cw-c blank" data-k="' + k + '">?</div>' : '<div class="cw-c">' + item.cells[k] + '</div>'; }
        h += '<div class="cw-c sum"><b>' + item.rows[r] + '</b></div>';
      }
      for (let c = 0; c < n; c++) h += '<div class="cw-c sum"><b>' + item.cols[c] + '</b></div>';
      h += '<div class="cw-c op">+</div></div><div class="cw-tiles"></div>';
      el.innerHTML = h;
      cellEls = {}; el.querySelectorAll('.cw-c.blank').forEach((d) => { cellEls[d.dataset.k] = d; MK.tap(d, () => { if (open.has(+d.dataset.k)) select(+d.dataset.k); }); });
      const box = el.querySelector('.cw-tiles');
      tiles = item.tiles.map((v) => { const b = MK.el('button', 'cw-t', String(v)); b.type = 'button'; b.v = v; box.appendChild(b); MK.tap(b, () => place(b)); return b; });
      select(item.gaps[0]);
    }
    function select(k) { sel = k; Object.values(cellEls).forEach((d) => d.classList.toggle('sel', +d.dataset.k === k && open.has(k))); }
    function place(b) {
      if (!o.live() || done || b.used || sel == null || !open.has(sel) || performance.now() < lockTill) return;
      if (b.v === it.cells[sel]) {
        b.used = true; b.classList.add('used'); open.delete(sel);
        const d = cellEls[sel]; d.className = 'cw-c put'; d.textContent = b.v; KQ3D.sfx('pop');
        if (!open.size) { done = true; o.onAnswer(true); return; }
        select([...open][0]); return;
      }
      b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); lockTill = performance.now() + 700;
      MK.shake(cellEls[sel]); o.onAnswer(false);
    }
    el.mkTest = () => {
      if (done || !open.size) return;
      const k = [...open].find((g) => { const n = it.n, r = Math.floor(g / n), c = g % n; return [...Array(n)].every((_, j) => j === c || !open.has(r * n + j)) || [...Array(n)].every((_, j) => j === r || !open.has(j * n + c)); });
      if (k == null) return;
      cellEls[k].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      const b = tiles.find((x) => !x.used && x.v === it.cells[k]); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    };
    return { ask, el };
  }
  MK.game({
    id: 'number_crossword', title: 'Number Crossword', bestKey: 'numberCrosswordBest', scoreIcon: '🧩',
    hero: ['🧩', '➕', '⭐'], colors: ['#7c3aed', '#0d9488'],
    bg: 'radial-gradient(circle at 50% 30%, #c4b5fd, #8b5cf6 45%, #4c1d95)',
    how: [['➕', 'Every row and column adds up'], ['❓', 'Tap a gap, then a number tile'], ['🧩', 'Fill every gap to solve it']],
    gen, big: true, panel: grid, pts: 40, unit: 'puzzles', win: 3, sprint: 120, botMs: [18000, 24000, 30000], roundSec: 70
  });
})();

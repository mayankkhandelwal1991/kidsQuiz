MK.css(`
.sd-grid { display: grid; gap: 0; border: 4px solid #1e293b; border-radius: 12px; overflow: hidden; background: #1e293b; margin: 4px auto 10px; }
.sd-c { display: flex; align-items: center; justify-content: center; background: #fff; color: #1e293b; font: 800 24px 'Baloo 2', sans-serif; margin: 0 1px 1px 0; cursor: default; }
.sd-c.gap { background: #e0f2fe; color: #0369a1; cursor: pointer; }
.sd-c.sel { background: #fde047; }
.sd-c.put { background: #bbf7d0; color: #166534; animation: sdIn .25s; }
.sd-c.no { background: #fecaca; }
.sd-c img { width: 70%; height: 70%; }
.sd-keys { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
.sd-k { width: 48px; height: 50px; border: none; border-radius: 14px; background: #fff; color: #0369a1; font: 800 26px 'Baloo 2', sans-serif; box-shadow: 0 5px 0 rgba(0,0,0,.22); cursor: pointer; display: flex; align-items: center; justify-content: center; }
.sd-k img { width: 34px; height: 34px; }
.sd-hint { color: #fff; font-weight: 800; font-size: 15px; margin-bottom: 2px; text-align: center; }
@keyframes sdIn { from { transform: scale(1.25); } }
`);
/* Maths Sudoku — every row, column and box has each number once. 4 x 4 (2 x 2 boxes),
   6 x 6 (2 x 3 boxes) for Class 4–5 on Medium and Hard. LKG / UKG use pictures instead
   of numbers. Every puzzle has exactly one answer. */
(function () {
  const R = MK.R;
  const PICS = [['🍎', '🍌', '🍇', '🍊', '🍓', '🍐'], ['🐶', '🐱', '🐰', '🐻', '🐸', '🐵'], ['⭐', '🌙', '☀️', '☁️', '🌈', '⚡']];
  // [size, gaps] per class for easy / medium / hard
  const LV = {
    0: [[4, 3], [4, 4], [4, 5]], '-1': [[4, 4], [4, 6], [4, 7]], 1: [[4, 5], [4, 7], [4, 8]], 2: [[4, 6], [4, 8], [4, 9]],
    3: [[4, 7], [4, 9], [4, 10]], 4: [[4, 9], [6, 12], [6, 15]], 5: [[4, 10], [6, 15], [6, 18]]
  };
  const boxOf = (n) => (n === 4 ? [2, 2] : [2, 3]);   // [rows, cols] in a box
  function solved(n) {
    const [br, bc] = boxOf(n), g = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g.push(((r % br) * bc + Math.floor(r / br) + c) % n);
    // mix it up: swap rows inside a band, bands, columns inside a stack, and the numbers
    const rows = [], bands = MK.shuffle([...Array(n / br).keys()]);
    bands.forEach((b) => MK.shuffle([...Array(br).keys()]).forEach((i) => rows.push(b * br + i)));
    const cols = [], stacks = MK.shuffle([...Array(n / bc).keys()]);
    stacks.forEach((s) => MK.shuffle([...Array(bc).keys()]).forEach((i) => cols.push(s * bc + i)));
    const num = MK.shuffle([...Array(n).keys()]);
    const out = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out.push(num[g[rows[r] * n + cols[c]]] + 1);
    return out;
  }
  function count(n, cells, limit) {   // how many ways to finish it (stops at limit)
    const [br, bc] = boxOf(n), i = cells.indexOf(0);
    if (i < 0) return 1;
    const r = Math.floor(i / n), c = i % n; let ways = 0;
    for (let v = 1; v <= n && ways < limit; v++) {
      let ok = true;
      for (let k = 0; k < n && ok; k++) if (cells[r * n + k] === v || cells[k * n + c] === v) ok = false;
      const r0 = r - (r % br), c0 = c - (c % bc);
      for (let a = 0; a < br && ok; a++) for (let b = 0; b < bc && ok; b++) if (cells[(r0 + a) * n + c0 + b] === v) ok = false;
      if (ok) { cells[i] = v; ways += count(n, cells, limit - ways); cells[i] = 0; }
    }
    return ways;
  }
  function gen(ctx) {
    const [n, want] = LV[ctx.cls][ctx.diff], sol = solved(n), cells = sol.slice(), gaps = [];
    for (const k of MK.shuffle([...Array(n * n).keys()])) {   // take numbers away while the answer stays the only one
      if (gaps.length >= want) break;
      const keep = cells[k]; cells[k] = 0;
      if (count(n, cells.slice(), 2) === 1) gaps.push(k); else cells[k] = keep;
    }
    return { n, sol, gaps: gaps.sort((a, b) => a - b), pics: ctx.cls <= 0 ? MK.pick(PICS).slice(0, n) : null };
  }
  function board(el, o) {
    el.classList.add('mk-panel');
    let it, open, sel, cellEls, lockTill = 0, done = false;
    const face = (v) => (it.pics ? '<img src="' + KQ3D.emojiFile(it.pics[v - 1]) + '" alt="">' : String(v));
    function ask(item) {
      it = item; open = new Set(item.gaps); done = false; el.mkItem = item;
      const n = item.n, [br, bc] = boxOf(n), size = n === 4 ? 62 : 46;
      let h = '<div class="sd-hint">Each row, column and box: every ' + (item.pics ? 'picture' : 'number') + ' once</div><div class="sd-grid" style="grid-template-columns:repeat(' + n + ',' + size + 'px);grid-auto-rows:' + size + 'px">';
      for (let k = 0; k < n * n; k++) {
        const r = Math.floor(k / n), c = k % n, mr = (c % bc === bc - 1 && c < n - 1) ? 3 : 1, mb = (r % br === br - 1 && r < n - 1) ? 3 : 1;
        h += '<div class="sd-c' + (open.has(k) ? ' gap' : '') + '" data-k="' + k + '" style="margin:0 ' + mr + 'px ' + mb + 'px 0">' + (open.has(k) ? '' : face(item.sol[k])) + '</div>';
      }
      h += '</div><div class="sd-keys">' + [...Array(n)].map((_, i) => '<button type="button" class="sd-k" data-v="' + (i + 1) + '">' + face(i + 1) + '</button>').join('') + '</div>';
      el.innerHTML = h;
      cellEls = {}; el.querySelectorAll('.sd-c.gap').forEach((d) => { cellEls[d.dataset.k] = d; MK.tap(d, () => { if (open.has(+d.dataset.k)) select(+d.dataset.k); }); });
      el.querySelectorAll('.sd-k').forEach((b) => MK.tap(b, () => put(+b.dataset.v)));
      select(item.gaps[0]);
    }
    function select(k) { sel = k; Object.values(cellEls).forEach((d) => d.classList.toggle('sel', +d.dataset.k === k && open.has(k))); }
    function put(v) {
      if (!o.live() || done || sel == null || !open.has(sel) || performance.now() < lockTill) return;
      const d = cellEls[sel];
      if (v === it.sol[sel]) {
        open.delete(sel); d.className = 'sd-c put'; d.innerHTML = face(v); KQ3D.sfx('pop');
        if (!open.size) { done = true; o.onAnswer(true); return; }
        select([...open][0]); return;
      }
      d.classList.add('no'); setTimeout(() => d.classList.remove('no'), 600); lockTill = performance.now() + 700; o.onAnswer(false);
    }
    el.mkTest = () => { if (done || !open.size) return; const k = [...open][0]; select(k); put(it.sol[k]); };
    return { ask, el };
  }
  MK.game({
    id: 'maths_sudoku', title: 'Maths Sudoku', bestKey: 'mathsSudokuBest', scoreIcon: '🔲',
    hero: ['🔲', '🔢', '⭐'], colors: ['#0369a1', '#ca8a04'],
    bg: 'radial-gradient(circle at 50% 30%, #bae6fd, #38bdf8 45%, #075985)',
    how: [['🔲', 'Each row, column and box has every number once'], ['👆', 'Tap a gap, then the number'], ['🐣', 'LKG and UKG: pictures!']],
    gen, big: true, panel: board, pts: 40, unit: 'puzzles', win: 3, sprint: 120, botMs: [20000, 28000, 36000], roundSec: 80
  });
})();

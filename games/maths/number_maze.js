MK.css(`
.mz-wrap { position: relative; }
.mz { display: grid; background: #fef3c7; border-radius: 10px; border: 4px solid #7c2d12; margin: 2px auto 8px; touch-action: none; }
.mz-c { position: relative; box-sizing: border-box; border: 0 solid #7c2d12; display: flex; align-items: center; justify-content: center; font-size: 22px; cursor: pointer; }
.mz-c img { width: 78%; height: 78%; }
.mz-c.seen { background: #fde68a; }
.mz-lock { width: 80%; height: 80%; border-radius: 8px; background: #7c3aed; color: #fff; font: 800 14px 'Baloo 2', sans-serif; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 0 rgba(0,0,0,.25); }
.mz-pad { display: grid; grid-template-columns: repeat(3, 56px); grid-template-rows: repeat(2, 46px); gap: 6px; justify-content: center; }
.mz-pad button { border: none; border-radius: 14px; background: #fff; font-size: 24px; box-shadow: 0 4px 0 rgba(0,0,0,.22); cursor: pointer; }
.mz-pad .u { grid-column: 2; } .mz-pad .l { grid-column: 1; grid-row: 2; } .mz-pad .d { grid-column: 2; grid-row: 2; } .mz-pad .r { grid-column: 3; grid-row: 2; }
.mz-q { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; background: rgba(76, 29, 149, .9); border-radius: 14px; z-index: 3; }
.mz-q .mk-q { color: #fff; }
.mz-q .mk-opts { max-width: 280px; }
`);
/* Number Maze — walk the mouse to the cheese. Number locks block the way: answer the
   sum to open each one. Bigger mazes and more locks for older classes. Tap a square
   next to the mouse, or use the arrows. */
(function () {
  const R = MK.R, N = 1, E = 2, S = 4, W = 8;
  // [maze size, locks] per class for easy / medium / hard
  const LV = { 0: [[4, 1], [4, 1], [5, 2]], '-1': [[5, 1], [5, 2], [5, 2]], 1: [[5, 2], [6, 2], [6, 3]], 2: [[6, 2], [6, 3], [7, 3]], 3: [[6, 3], [7, 3], [7, 4]], 4: [[6, 3], [7, 3], [7, 4]], 5: [[6, 3], [7, 4], [7, 4]] };
  const MOVE = { [N]: [-1, 0, S], [E]: [0, 1, W], [S]: [1, 0, N], [W]: [0, -1, E] };
  function gen(ctx) {
    const [n, lockN] = LV[ctx.cls][ctx.diff], walls = Array(n * n).fill(15), seen = new Set([0]), stack = [0];
    while (stack.length) {   // carve the maze (depth first)
      const k = stack[stack.length - 1], r = Math.floor(k / n), c = k % n;
      const nb = [N, E, S, W].map((d) => [d, r + MOVE[d][0], c + MOVE[d][1]]).filter(([, a, b]) => a >= 0 && b >= 0 && a < n && b < n && !seen.has(a * n + b));
      if (!nb.length) { stack.pop(); continue; }
      const [d, a, b] = MK.pick(nb), j = a * n + b;
      walls[k] &= ~d; walls[j] &= ~MOVE[d][2]; seen.add(j); stack.push(j);
    }
    const end = n * n - 1, prev = { 0: -1 }, q = [0];   // the way out
    while (q.length) { const k = q.shift(), r = Math.floor(k / n), c = k % n; for (const d of [N, E, S, W]) if (!(walls[k] & d)) { const j = (r + MOVE[d][0]) * n + c + MOVE[d][1]; if (!(j in prev)) { prev[j] = k; q.push(j); } } }
    const path = []; for (let k = end; k !== -1; k = prev[k]) path.unshift(k);
    const locks = [];
    for (let i = 1; i <= lockN; i++) {
      const k = path[Math.max(1, Math.min(path.length - 2, Math.round(i * (path.length - 1) / (lockN + 1))))];
      if (locks.some((l) => l.k === k)) continue;
      const s = MK.q(ctx.cls, ctx.diff); locks.push({ k, text: s.text, a: s.a, opts: MK.options(s.a, 3) });
    }
    return { n, walls, path, locks, end };
  }
  function maze(el, o) {
    el.classList.add('mk-panel');
    let it, pos, open, cellEls, quiz = null, lockTill = 0, done = false;
    const img = (e) => '<img src="' + KQ3D.emojiFile(e) + '" alt="">';
    function ask(item) {
      it = item; pos = 0; open = new Set(); quiz = null; done = false; el.mkItem = item;
      const n = item.n, size = Math.floor(Math.min(300, (innerWidth - 40)) / n);
      el.innerHTML = '<div class="mz-wrap"><div class="mz" style="grid-template-columns:repeat(' + n + ',' + size + 'px);grid-auto-rows:' + size + 'px"></div></div>' +
        '<div class="mz-pad"><button type="button" class="u" data-d="' + N + '">⬆️</button><button type="button" class="l" data-d="' + W + '">⬅️</button><button type="button" class="d" data-d="' + S + '">⬇️</button><button type="button" class="r" data-d="' + E + '">➡️</button></div>';
      const g = el.querySelector('.mz');
      cellEls = item.walls.map((w, k) => {
        const d = MK.el('div', 'mz-c'); d.style.borderWidth = (w & N ? 3 : 0) + 'px ' + (w & E ? 3 : 0) + 'px ' + (w & S ? 3 : 0) + 'px ' + (w & W ? 3 : 0) + 'px';
        g.appendChild(d); MK.tap(d, () => toCell(k)); return d;
      });
      el.querySelectorAll('.mz-pad button').forEach((b) => MK.tap(b, () => step(+b.dataset.d)));
      draw();
    }
    function draw() {
      cellEls.forEach((d, k) => {
        const lock = it.locks.find((l) => l.k === k && !open.has(k));
        d.innerHTML = k === pos ? img('🐭') : k === it.end ? img('🧀') : lock ? '<div class="mz-lock">🔒</div>' : '';
      });
      cellEls[pos].classList.add('seen');
    }
    function step(d) {
      if (!o.live() || done || quiz || performance.now() < lockTill || (it.walls[pos] & d)) return;
      const n = it.n, r = Math.floor(pos / n) + MOVE[d][0], c = pos % n + MOVE[d][1];
      enter(r * n + c);
    }
    function toCell(k) {
      const n = it.n, dr = Math.floor(k / n) - Math.floor(pos / n), dc = k % n - pos % n;
      const d = dr === -1 && !dc ? N : dr === 1 && !dc ? S : dc === -1 && !dr ? W : dc === 1 && !dr ? E : 0;
      if (d) step(d);
    }
    function enter(k) {
      const lock = it.locks.find((l) => l.k === k && !open.has(k));
      if (lock) return askLock(lock);
      pos = k; KQ3D.sfx('pop'); draw();
      if (pos === it.end) { done = true; o.onAnswer(true); }
    }
    function askLock(lock) {
      quiz = lock;
      const box = MK.el('div', 'mz-q', '<div class="mk-q">' + lock.text + ' = ?</div><div class="mk-opts three">' + lock.opts.map((v) => '<button type="button" class="mk-o" data-v="' + v + '">' + MK.fmt(v) + '</button>').join('') + '</div>');
      el.querySelector('.mz-wrap').appendChild(box);
      box.querySelectorAll('.mk-o').forEach((b) => MK.tap(b, () => {
        if (!o.live() || performance.now() < lockTill) return;
        if (+b.dataset.v === lock.a) { open.add(lock.k); box.remove(); quiz = null; KQ3D.sfx('coin'); enter(lock.k); return; }
        b.classList.add('no'); lockTill = performance.now() + 800; MK.shake(box.querySelector('.mk-q')); o.onAnswer(false);
      }));
    }
    el.mkTest = () => {
      if (done || !it) return;
      if (quiz) { const b = [...el.querySelectorAll('.mz-q .mk-o')].find((x) => +x.dataset.v === quiz.a); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return; }
      const i = it.path.indexOf(pos); if (i >= 0 && i < it.path.length - 1) toCell(it.path[i + 1]);
    };
    return { ask, el };
  }
  MK.game({
    id: 'number_maze', title: 'Number Maze', bestKey: 'numberMazeBest', scoreIcon: '🐭',
    hero: ['🐭', '🧀', '🔒'], colors: ['#7c2d12', '#7c3aed'],
    bg: 'radial-gradient(circle at 50% 30%, #fed7aa, #f97316 45%, #9a3412)',
    how: [['🐭', 'Walk the mouse to the cheese'], ['🔒', 'Answer the sum to open a lock'], ['⬆️', 'Tap a square next door, or the arrows']],
    gen, panel: maze, big: true, pts: 40, unit: 'mazes', win: 3, sprint: 120, botMs: [18000, 22000, 26000], roundSec: 70
  });
})();

MK.css(`
.mn-t { display: flex; align-items: center; gap: 8px; }
.mn-t b { background: #fde047; color: #1e293b; border-radius: 12px; padding: 0 12px; }
.mn-left { color: #fff; font-weight: 800; font-size: 15px; }
.mn-grid { display: grid; gap: 6px; margin: 6px auto; }
.mn-c { border: none; border-radius: 14px; background: linear-gradient(160deg, #64748b, #334155); color: #fff; font: 800 18px 'Baloo 2', sans-serif; box-shadow: 0 5px 0 #1e293b; cursor: pointer; padding: 2px; line-height: 1.1; }
.mn-c.pics { background: #fff; display: flex; flex-wrap: wrap; align-content: center; justify-content: center; gap: 1px; }
.mn-c.pics img { width: 18px; height: 18px; }
.mn-c.ok { background: #4ade80; color: #14532d; box-shadow: 0 2px 0 #15803d; pointer-events: none; animation: mnOk .3s; }
.mn-c.boom { background: #ef4444; animation: mnBoom .45s; }
@keyframes mnOk { 50% { transform: scale(1.12); } }
@keyframes mnBoom { 20% { transform: scale(1.2) rotate(-6deg); } 60% { transform: scale(.95) rotate(5deg); } }
`);
/* Maths Mines — tap every tile that makes the target number. The others are mines! 💥
   LKG counts pictures, UKG adds, then + − × ÷ with bigger targets. A mine does not end
   the game: it shakes, and the round goes on. */
(function () {
  const R = MK.R, pick = MK.pick;
  const PICS = ['🍎', '⭐', '🐟', '🌸', '🎈', '🍪'];
  // ways to write t
  const ADD = (t) => { const a = R(0, t); return a + ' + ' + (t - a); };
  const SUB = (t, max) => { const b = R(1, Math.max(1, max - t)); return (t + b) + ' − ' + b; };
  const MUL = (t) => { const f = []; for (let i = 2; i <= 12; i++) if (t % i === 0 && t / i <= 12 && t / i >= 2) f.push(i); if (!f.length) return null; const a = pick(f); return a + ' × ' + t / a; };
  const DIV = (t) => { const d = R(2, 9); return (t * d) + ' ÷ ' + d; };
  // [size, safe tiles, target maker, ways] per class (easy / medium / hard)
  const LV = {
    0: [[3, 3, () => R(2, 4), 'pics'], [3, 3, () => R(2, 5), 'pics'], [3, 4, () => R(3, 6), 'pics']],
    '-1': [[3, 3, () => R(3, 6), [ADD]], [3, 3, () => R(5, 10), [ADD]], [3, 4, () => R(5, 10), [ADD, SUB]]],
    1: [[3, 3, () => R(6, 12), [ADD, SUB]], [4, 4, () => R(10, 20), [ADD, SUB]], [4, 5, () => R(12, 20), [ADD, SUB]]],
    2: [[4, 4, () => R(15, 40), [ADD, SUB]], [4, 4, () => pick([12, 16, 18, 20, 24, 30]), [ADD, SUB, MUL]], [4, 5, () => pick([12, 18, 20, 24, 30, 36, 40]), [ADD, SUB, MUL]]],
    3: [[4, 4, () => pick([12, 16, 18, 24, 30, 36]), [MUL, ADD]], [4, 5, () => pick([24, 30, 36, 40, 42, 48]), [MUL, DIV, ADD, SUB]], [4, 5, () => pick([36, 42, 48, 54, 56, 60, 63, 72]), [MUL, DIV, SUB]]],
    4: [[4, 4, () => pick([36, 48, 54, 60, 72]), [MUL, DIV, SUB]], [4, 5, () => pick([60, 72, 84, 96]), [MUL, DIV, ADD, SUB]], [4, 5, () => pick([72, 84, 96, 108, 120, 132]), [MUL, DIV, SUB]]],
    5: [[4, 5, () => pick([72, 84, 96, 120, 144]), [MUL, DIV, SUB]], [4, 5, () => pick([96, 120, 132, 144]), [MUL, DIV, ADD, SUB]], [4, 6, () => pick([120, 144, 150, 180]), [MUL, DIV, SUB, ADD]]]
  };
  function gen(ctx) {
    const [n, safeN, tMk, ways] = LV[ctx.cls][ctx.diff], t = tMk(), tiles = [], seen = new Set();
    const make = (v) => {
      if (ways === 'pics') return { pics: v, e: pick(PICS) };
      for (let k = 0; k < 20; k++) { const s = pick(ways)(v, Math.max(20, t * 2)); if (s && !seen.has(s)) { seen.add(s); return { text: s }; } }
      return null;
    };
    for (let tries = 0; tiles.length < safeN && tries < 100; tries++) { const x = make(t); if (x) tiles.push(Object.assign(x, { ok: 1 })); }
    for (let tries = 0; tiles.length < n * n && tries < 400; tries++) {
      const off = pick([-3, -2, -1, 1, 2, 3]) * (t > 30 ? pick([1, 2, 6]) : 1), v = t + off;
      if (v < 1 || (ways === 'pics' && v > 9)) continue;
      const x = make(v); if (x) tiles.push(Object.assign(x, { ok: 0 }));
    }
    while (tiles.length < n * n) tiles.push(ways === 'pics' ? { pics: t + 1 + tiles.length % 3, e: pick(PICS), ok: 0 } : { text: String(t + 10 + tiles.length), ok: 0 });
    return { n, t, tiles: MK.shuffle(tiles), pic: ways === 'pics' ? tiles[0].e : null };
  }
  function field(el, o) {
    el.classList.add('mk-panel');
    let it, left, btns, lockTill = 0, done = false;
    const img = (e) => '<img src="' + KQ3D.emojiFile(e) + '" alt="">';
    function ask(item) {
      it = item; done = false; el.mkItem = item; left = item.tiles.filter((x) => x.ok).length;
      const n = item.n, size = n === 3 ? 84 : 72;
      el.innerHTML = '<div class="mk-q mn-t">Make <b>' + item.t + '</b></div><div class="mn-left"></div><div class="mn-grid" style="grid-template-columns:repeat(' + n + ',' + size + 'px);grid-auto-rows:' + (size - 14) + 'px"></div>';
      const g = el.querySelector('.mn-grid');
      btns = item.tiles.map((x, i) => {
        const b = MK.el('button', 'mn-c' + (x.pics ? ' pics' : ''), x.pics ? img(x.e).repeat(x.pics) : x.text); b.type = 'button';
        if (!x.pics && x.text.length > 7) b.style.fontSize = '15px';
        g.appendChild(b); MK.tap(b, () => tapT(i)); return b;
      });
      count();
    }
    function count() { el.querySelector('.mn-left').textContent = left + ' left to find'; }
    function tapT(i) {
      const x = it.tiles[i];
      if (!o.live() || done || x.done || performance.now() < lockTill) return;
      if (x.ok) {
        x.done = true; btns[i].classList.add('ok'); left--; count(); KQ3D.sfx('pop');
        if (!left) { done = true; o.onAnswer(true); }
        return;
      }
      btns[i].classList.remove('boom'); void btns[i].offsetWidth; btns[i].classList.add('boom'); KQ3D.sfx('wrong');
      lockTill = performance.now() + 700; o.onAnswer(false);
    }
    el.mkTest = () => { if (!it || done) return; const i = it.tiles.findIndex((x) => x.ok && !x.done); if (i >= 0) btns[i].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
    return { ask, el };
  }
  MK.game({
    id: 'maths_mines', title: 'Maths Mines', bestKey: 'mathsMinesBest', scoreIcon: '💣',
    hero: ['💣', '🎯', '⭐'], colors: ['#334155', '#16a34a'],
    bg: 'radial-gradient(circle at 50% 30%, #cbd5e1, #64748b 45%, #1e293b)',
    how: [['🎯', 'Look at the target number'], ['👆', 'Tap every tile that makes it'], ['💣', 'Careful: the others are mines!']],
    gen, panel: field, big: true, pts: 30, unit: 'boards', win: 3, sprint: 90, botMs: [12000, 15000, 18000], roundSec: 45
  });
})();

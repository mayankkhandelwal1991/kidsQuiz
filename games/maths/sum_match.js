MK.css(`
.mm-grid { display: grid; gap: 7px; width: 100%; max-width: 360px; }
.mm-c { position: relative; height: 62px; perspective: 400px; cursor: pointer; }
.mm-c > div { position: absolute; inset: 0; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; align-content: center;
  backface-visibility: hidden; transition: transform .3s; font: 800 19px 'Baloo 2', sans-serif; box-shadow: 0 4px 0 rgba(0,0,0,.2); padding: 2px; line-height: 1.05; text-align: center; }
.mm-back { background: repeating-linear-gradient(45deg, #f472b6 0 8px, #ec4899 8px 16px); color: #fff; font-size: 26px !important; }
.mm-face { background: #fff; color: #1e293b; transform: rotateY(180deg); }
.mm-face.n { color: #7c3aed; font-size: 24px; }
.mm-face img { width: 17px; height: 17px; margin: 0 1px; }
.mm-c.open .mm-back { transform: rotateY(180deg); } .mm-c.open .mm-face { transform: rotateY(360deg); }
.mm-c.done .mm-face { background: #bbf7d0; }
.mm-c.done { animation: mmDone .4s; pointer-events: none; }
@keyframes mmDone { 50% { transform: scale(1.1); } }
.mm-c.no .mm-face { background: #fecaca; }
.mm-left { color: #fff; font-weight: 800; font-size: 15px; text-shadow: 0 1px 0 rgba(0,0,0,.2); }
`);
/* Sum Match — flip two cards: a sum and its answer make a pair. Clear the board.
   LKG / UKG easy: a group of pictures and its number. 1 player: as many boards as you
   can in 2 minutes. 2 players: each has the same cards (mixed differently), first to
   clear the board wins the round, best of 3. */
const PAIRS = [4, 5, 6];
const PICS = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐞'];
function gen(ctx) {
  const n = PAIRS[ctx.diff], out = [], used = new Set();
  let tries = 0;
  while (out.length < n && tries++ < 300) {
    let p;
    if (ctx.cls === 0 || (ctx.cls === -1 && ctx.diff === 0)) {   // pictures ↔ number
      const k = MK.R(1, ctx.cls === 0 ? [5, 8, 10][ctx.diff] : 10), e = MK.pick(PICS);
      p = { a: k, face: Array(k).fill('<img src="' + KQ3D.emojiFile(e) + '" alt="">').join('') };
    } else { const s = MK.q(ctx.cls, ctx.diff); p = { a: s.a, face: s.text }; }
    if (used.has(p.a)) continue;
    used.add(p.a); out.push(p);
  }
  return { pairs: out };
}
function board(el, o) {
  el.classList.add('mk-panel'); if (o.flip) el.classList.add('flip');
  let cards = [], open = [], busy = false, left = 0;
  function ask(item) {
    const n = item.pairs.length, cols = n === 5 ? 5 : 4;
    el.innerHTML = '<div class="mm-grid" style="grid-template-columns:repeat(' + cols + ',1fr)"></div><div class="mm-left"></div>';
    const g = el.firstChild;
    cards = MK.shuffle(item.pairs.flatMap((p, i) => [{ id: i, html: p.face, n: false }, { id: i, html: MK.fmt(p.a), n: true }]));
    cards.forEach((c) => {
      c.d = MK.el('div', 'mm-c', '<div class="mm-back">?</div><div class="mm-face' + (c.n ? ' n' : '') + '">' + c.html + '</div>');
      if (!c.n && c.html.length >= 7 && c.html.indexOf('<img') < 0) c.d.lastChild.style.cssText = 'font-size:' + (c.html.length > 9 ? 13 : 15) + 'px;white-space:nowrap';
      g.appendChild(c.d); MK.tap(c.d, () => flip(c));
    });
    open = []; busy = false; left = n; count();
  }
  function count() { el.lastChild.textContent = left + ' pair' + (left === 1 ? '' : 's') + ' left'; }
  function flip(c) {
    if (!o.live() || busy || c.done || open.includes(c)) return;
    c.d.classList.add('open'); open.push(c); KQ3D.sfx('pop');
    if (open.length < 2) return;
    const [a, b] = open;
    if (a.id === b.id) {
      a.done = b.done = true; a.d.classList.add('done'); b.d.classList.add('done'); open = []; left--; count();
      KQ3D.sfx('coin');
      if (!left) o.onAnswer(true);
      return;
    }
    busy = true; a.d.classList.add('no'); b.d.classList.add('no');
    setTimeout(() => { a.d.classList.remove('open', 'no'); b.d.classList.remove('open', 'no'); open = []; busy = false; }, 800);
  }
  el.mkTest = () => {
    if (busy) return;
    const tapC = (c) => c.d.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    const a = open[0] || cards.find((c) => !c.done); if (!a) return;
    if (!open.length) tapC(a);
    const b = cards.find((c) => c !== a && c.id === a.id); if (b) tapC(b);
  };
  return { ask, el };
}
MK.game({
  id: 'sum_match', title: 'Sum Match', bestKey: 'sumMatchBest', scoreIcon: '🃏',
  hero: ['🃏', '🧠', '⭐'], colors: ['#db2777', '#7c3aed'],
  bg: 'radial-gradient(circle at 50% 30%, #fbcfe8, #ec4899 45%, #9d174d)',
  how: [['🃏', 'Flip two cards'], ['🧠', 'A sum and its answer make a pair'], ['🏁', 'Clear the whole board']],
  gen, panel: board, win: 3, sprint: 120, pts: 50, unit: 'boards', stars: [100, 250, 400]
});

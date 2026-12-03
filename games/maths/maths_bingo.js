MK.css(`
.bg-call { display: flex; align-items: center; gap: 8px; }
.bg-call small { font-size: 14px; opacity: .85; display: block; }
.bg-pic { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px; max-width: 230px; background: #fff; border-radius: 14px; padding: 4px 8px; }
.bg-pic img { width: 30px; height: 30px; }
.bg-card { display: grid; gap: 6px; padding: 8px; border-radius: 18px; background: rgba(255,255,255,.2); width: min(300px, 86vw); }
.bg-c { position: relative; border: none; border-radius: 12px; background: #fff; color: #1e293b; font: 800 22px 'Baloo 2', sans-serif; aspect-ratio: 1 / 0.8; box-shadow: 0 4px 0 rgba(0,0,0,.2); cursor: pointer; }
.bg-c.small { font-size: 17px; }
.bg-c.on { background: #fde047; box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.bg-c.on::after { content: ''; position: absolute; inset: 22%; border: 4px solid rgba(220, 38, 38, .75); border-radius: 50%; }
.bg-c.win { background: #4ade80; animation: bgWin .5s; }
.bg-c.no { background: #fecaca; }
@keyframes bgWin { 50% { transform: scale(1.12); } }
`);
/* Maths Bingo — your card is full of answers. A sum is called: find its answer and tap
   it. Get a full line (row, column or corner to corner) for BINGO! 3 x 3 cards for the
   little ones and on Easy, 4 x 4 after that. LKG counts pictures instead of sums. */
(function () {
  const PICS = ['🍎', '⭐', '🐟', '🌸', '🎈', '🍪'];
  function gen(ctx) {
    let size = ctx.cls <= 0 || ctx.diff === 0 ? 3 : 4;
    const need = size * size, calls = [], seen = new Set();
    if (ctx.cls === 0) {   // LKG: count the pictures, 1 to 9
      MK.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).forEach((n) => calls.push({ pic: MK.pick(PICS), n, a: n }));
    } else {
      for (let t = 0; t < 800 && calls.length < need; t++) { const s = MK.q(ctx.cls, ctx.diff); if (!seen.has(s.a)) { seen.add(s.a); calls.push(s); } }
      if (calls.length < need) { size = 3; calls.length = Math.min(calls.length, 9); }
    }
    const cards = calls.slice(0, size * size);
    return { size, cells: MK.shuffle(cards.map((c) => c.a)), calls: MK.shuffle(cards) };
  }
  const LINES = (n) => {
    const L = [];
    for (let i = 0; i < n; i++) { L.push([...Array(n)].map((_, j) => i * n + j)); L.push([...Array(n)].map((_, j) => j * n + i)); }
    L.push([...Array(n)].map((_, j) => j * n + j)); L.push([...Array(n)].map((_, j) => j * n + n - 1 - j));
    return L;
  };
  function card(el, o) {
    el.classList.add('mk-panel');
    let item, marked, k, btns, lockTill = 0, done = false;
    function callHtml(c) {
      if (c.pic) return '<div class="bg-pic">' + ('<img src="' + KQ3D.emojiFile(c.pic) + '" alt="">').repeat(c.n) + '</div>';
      return c.text + ' = ?';
    }
    function nextCall() {
      while (k < item.calls.length && marked.has(item.cells.indexOf(item.calls[k].a))) k++;
      const c = item.calls[k];
      el.querySelector('.mk-q').innerHTML = c ? '<div class="bg-call"><div>' + callHtml(c) + '</div></div>' : '';
      el.mkItem = c;
    }
    function ask(it) {
      item = it; marked = new Set(); k = 0; done = false;
      el.innerHTML = '<div class="mk-q" style="font-size:28px;min-height:46px"></div><div class="bg-card" style="grid-template-columns:repeat(' + it.size + ',1fr)"></div>';
      const g = el.querySelector('.bg-card'), small = it.cells.some((v) => String(v).length > 3);
      btns = it.cells.map((v, i) => { const b = MK.el('button', 'bg-c' + (small ? ' small' : ''), MK.fmt(v)); b.type = 'button'; g.appendChild(b); MK.tap(b, () => tapC(i)); return b; });
      nextCall();
    }
    function tapC(i) {
      const c = item.calls[k];
      if (!o.live() || done || !c || marked.has(i) || performance.now() < lockTill) return;
      if (item.cells[i] === c.a) {
        marked.add(i); btns[i].classList.add('on'); KQ3D.sfx('pop'); k++;
        const line = LINES(item.size).find((l) => l.every((j) => marked.has(j)));
        if (line) { done = true; line.forEach((j) => btns[j].classList.add('win')); el.querySelector('.mk-q').innerHTML = 'BINGO! 🎉'; o.onAnswer(true); return; }
        nextCall(); return;
      }
      btns[i].classList.add('no'); setTimeout(() => btns[i].classList.remove('no'), 600); lockTill = performance.now() + 700;
      MK.shake(el.querySelector('.mk-q')); o.onAnswer(false);
    }
    el.mkTest = () => { const c = item && item.calls[k]; if (!c || done) return; const i = item.cells.indexOf(c.a); if (i >= 0) btns[i].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
    return { ask, el };
  }
  MK.game({
    id: 'maths_bingo', title: 'Maths Bingo', bestKey: 'mathsBingoBest', scoreIcon: '🎱',
    hero: ['🎱', '🎉', '⭐'], colors: ['#be185d', '#0284c7'],
    bg: 'radial-gradient(circle at 50% 30%, #fbcfe8, #f472b6 45%, #9d174d)',
    how: [['📣', 'A sum is called'], ['👆', 'Find its answer on your card'], ['🎉', 'A full line is BINGO!']],
    gen, big: true, panel: card, pts: 40, unit: 'bingos', win: 3, sprint: 90, botMs: [22000, 26000, 30000], roundSec: 60
  });
})();

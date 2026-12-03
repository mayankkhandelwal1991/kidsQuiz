MK.css(`
.bb { width: 100%; height: 100%; padding-left: 0 !important; padding-right: 0 !important; gap: 0 !important; justify-content: stretch !important; }
.bb.flip { padding-top: 4px !important; padding-bottom: 62px !important; }
.bb-sky { position: relative; flex: 1 1 0; width: 100%; overflow: hidden; }
.bb-q { margin: 6px 0 4px; }
.bb-b { position: absolute; left: 0; top: 0; width: 66px; height: 66px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font: 800 22px 'Baloo 2', sans-serif; color: #0f172a; cursor: pointer; touch-action: none;
  background: radial-gradient(circle at 32% 28%, #fff 0 9%, rgba(255,255,255,.75) 10% 22%, rgba(186,230,253,.55) 55%, rgba(125,211,252,.8) 100%);
  box-shadow: inset 0 -6px 12px rgba(14,116,144,.35), 0 3px 8px rgba(0,0,0,.15); }
.bb-b.big { font-size: 17px; }
.bb-b.pop { animation: bbPop .3s forwards; pointer-events: none; }
.bb-b.no { background: radial-gradient(circle at 32% 28%, #fff 0 9%, #fecaca 30%, #f87171); animation: bbNo .4s; }
@keyframes bbPop { to { transform: scale(1.6); opacity: 0; } }
@keyframes bbNo { 25% { margin-left: -6px; } 75% { margin-left: 6px; } }
`);
/* Maths Bubbles — answers float up in bubbles; pop the one that answers the sum.
   Bubbles rise faster on harder levels. Sums come from the class (mathkit.js). */
const SPEED = [26, 38, 52];   // px per second, easy / medium / hard
function bubbles(el, o) {
  el.classList.add('mk-panel', 'bb'); if (o.flip) el.classList.add('flip');
  el.innerHTML = '<div class="bb-sky"></div><div class="mk-q bb-q"></div>';
  const sky = el.firstChild, qEl = el.lastChild;
  let cur = null, list = [], lockTill = 0, last = performance.now();
  function place(b, y) {
    const w = sky.clientWidth || 300, lane = list.indexOf(b), lanes = list.length;
    b.x = Math.max(2, Math.min(w - 68, (w - 68) * (lane + 0.5) / lanes + MK.R(-14, 14)));
    b.y = y; b.v = SPEED[o.ctx.diff] * (0.8 + Math.random() * 0.45);
  }
  function value(b, v) { b.val = v; b.d.textContent = MK.fmt(v); b.d.classList.toggle('big', String(v).length > 3); }
  function ask(item) {
    cur = item; el.mkItem = item; qEl.textContent = item.text + ' = ?';
    sky.innerHTML = ''; list = [];
    const h = sky.clientHeight || 300, vals = MK.options(item.a, 5);
    vals.forEach((v) => {
      const b = { d: MK.el('div', 'bb-b') }; list.push(b); sky.appendChild(b.d); value(b, v);
      MK.tap(b.d, () => hit(b));
    });
    MK.shuffle(list).forEach((b, i) => place(b, h * 0.25 + i * h * 0.17));
    draw();
  }
  function hit(b) {
    if (!o.live() || !cur || performance.now() < lockTill || b.d.classList.contains('pop')) return;
    if (b.val === cur.a) { b.d.classList.add('pop'); cur = null; o.onAnswer(true); return; }
    b.d.classList.remove('no'); void b.d.offsetWidth; b.d.classList.add('no'); lockTill = performance.now() + 600;
    MK.shake(qEl); o.onAnswer(false);
  }
  function draw() { list.forEach((b) => { b.d.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)'; }); }
  function frame(t) {
    if (!el.isConnected) return;
    const dt = Math.min(0.1, (t - last) / 1000); last = t;
    if (o.live() && cur) {
      const h = sky.clientHeight;
      list.forEach((b) => {
        b.y -= b.v * dt;
        if (b.y < -70) {   // floated away: back in at the bottom; a wrong one may change its number
          place(b, h + MK.R(0, 40));
          if (b.val !== cur.a && Math.random() < 0.5) { const n = MK.options(cur.a, 6).find((v) => !list.some((x) => x.val === v)); if (n != null) value(b, n); }
        }
      });
      draw();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  el.mkTest = () => { const b = list.find((x) => cur && x.val === cur.a); if (b) b.d.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
  return { ask, el };
}
MK.game({
  id: 'maths_bubbles', title: 'Maths Bubbles', bestKey: 'mathsBubblesBest', scoreIcon: '🫧',
  hero: ['🫧', '➕', '⭐'], colors: ['#0891b2', '#7c3aed'],
  bg: 'linear-gradient(180deg, #0369a1 0%, #0ea5e9 40%, #67e8f9 100%)',
  how: [['➕', 'Solve the sum at the bottom'], ['🫧', 'Pop the bubble with the answer'], ['⚡', 'Be quick, bubbles float away!']],
  gen: (ctx) => MK.q(ctx.cls, ctx.diff), panel: bubbles
});

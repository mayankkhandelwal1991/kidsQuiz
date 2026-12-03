MK.css(`
.nc { width: 100%; height: 100%; padding-left: 0 !important; padding-right: 0 !important; gap: 0 !important; justify-content: stretch !important; }
.nc-sky { position: relative; flex: 1 1 0; width: 100%; overflow: hidden; }
.nc-q { margin: 6px 0 2px; font-size: 22px !important; }
.nc-got { color: #fff; font-weight: 800; font-size: 15px; margin-bottom: 4px; }
.nc-got i { display: inline-block; width: 16px; height: 16px; border-radius: 50%; background: rgba(255,255,255,.3); margin: 0 2px; vertical-align: middle; }
.nc-got i.on { background: #fde047; box-shadow: 0 0 8px #fde047; }
.nc-n { position: absolute; left: 0; top: 0; width: 62px; height: 62px; display: flex; align-items: center; justify-content: center;
  font: 800 22px 'Baloo 2', sans-serif; color: #1e293b; cursor: pointer; touch-action: none;
  background: radial-gradient(circle at 35% 30%, #fff, #e0e7ff 60%, #a5b4fc); border-radius: 50%; border: 3px solid #fff; box-shadow: 0 4px 0 rgba(0,0,0,.2); }
.nc-n.ok { animation: ncOk .35s forwards; pointer-events: none; background: #bbf7d0; }
.nc-n.no { background: #fecaca; animation: ncNo .4s; }
@keyframes ncOk { to { transform: var(--t) scale(1.5); opacity: 0; } }
@keyframes ncNo { 25% { margin-left: -6px; } 75% { margin-left: 6px; } }
`);
/* Number Catch — numbers fall from the sky: catch only the ones that fit the rule
   (the 3s, bigger than 5, even, odd, multiples, factors, primes, square numbers).
   Catch 5 to finish the round. */
(function () {
  const R = MK.R, pick = MK.pick, NEED = 5, SPEED = [40, 55, 72];
  const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  // a rule: { k: kind, n: number, max: biggest number that falls }
  const TEST = {
    eq: (v, r) => v === r.n, gt: (v, r) => v > r.n, even: (v) => v % 2 === 0, odd: (v) => v % 2 === 1,
    mult: (v, r) => v % r.n === 0, factor: (v, r) => r.n % v === 0, prime: isPrime, square: (v) => Number.isInteger(Math.sqrt(v))
  };
  const TEXT = {
    eq: (r) => 'Catch the ' + r.n + 's', gt: (r) => 'Catch numbers bigger than ' + r.n, even: () => 'Catch EVEN numbers', odd: () => 'Catch ODD numbers',
    mult: (r) => 'Catch multiples of ' + r.n, factor: (r) => 'Catch factors of ' + r.n, prime: () => 'Catch PRIME numbers', square: () => 'Catch SQUARE numbers'
  };
  const LV = {
    0: [() => ({ k: 'eq', n: R(1, 5), max: 5 }), () => ({ k: 'eq', n: R(1, 9), max: 9 }), () => ({ k: 'gt', n: 5, max: 10 })],
    '-1': [() => ({ k: 'gt', n: R(4, 7), max: 12 }), () => ({ k: 'even', max: 20 }), () => ({ k: pick(['even', 'odd']), max: 30 })],
    1: [() => ({ k: pick(['even', 'odd']), max: 50 }), () => ({ k: 'mult', n: pick([5, 10]), max: 100 }), () => ({ k: 'gt', n: R(40, 70), max: 100 })],
    2: [() => ({ k: 'mult', n: pick([2, 5, 10]), max: 100 }), () => ({ k: 'mult', n: pick([3, 4]), max: 50 }), () => ({ k: 'mult', n: pick([3, 4, 6]), max: 60 })],
    3: [() => ({ k: 'mult', n: pick([3, 4, 6]), max: 60 }), () => ({ k: 'mult', n: pick([6, 7, 8, 9]), max: 90 }), () => ({ k: 'factor', n: pick([12, 18, 24, 36]), max: 40 })],
    4: [() => ({ k: 'mult', n: pick([7, 8, 9, 11, 12]), max: 144 }), () => ({ k: 'factor', n: pick([36, 48, 60, 72]), max: 72 }), () => ({ k: 'prime', max: 30 })],
    5: [() => ({ k: 'prime', max: 50 }), () => ({ k: 'square', max: 150 }), () => ({ k: pick(['prime', 'factor']), n: pick([84, 90, 96, 100]), max: 100 })]
  };
  function gen(ctx) { const r = LV[ctx.cls][ctx.diff](); r.ask = TEXT[r.k](r); return r; }
  // a falling number: about half the time one that fits
  function draw(r) {
    const fit = [], all = [];
    for (let v = r.k === 'factor' || r.k === 'eq' ? 1 : 1; v <= r.max; v++) (TEST[r.k](v, r) ? fit : all).push(v);
    return () => (Math.random() < 0.5 && fit.length ? pick(fit) : pick(all.length ? all : fit));
  }
  function catcher(el, o) {
    el.classList.add('mk-panel', 'nc');
    el.innerHTML = '<div class="nc-sky"></div><div class="mk-q nc-q"></div><div class="nc-got"></div>';
    const sky = el.children[0], qEl = el.children[1], gotEl = el.children[2];
    let rule = null, next = null, list = [], got = 0, spawnAt = 0, lockTill = 0, last = performance.now(), done = false;
    function dots() { gotEl.innerHTML = 'Caught ' + Array.from({ length: NEED }, (_, i) => '<i class="' + (i < got ? 'on' : '') + '"></i>').join(''); }
    function ask(item) {
      rule = item; next = draw(item); got = 0; done = false; el.mkItem = item;
      qEl.textContent = item.ask; sky.innerHTML = ''; list = []; spawnAt = 0; dots();
    }
    function spawn() {
      const w = sky.clientWidth || 300, b = { v: next(), y: -64, x: MK.R(4, Math.max(5, w - 68)), s: SPEED[o.ctx.diff] * (0.85 + Math.random() * 0.4) };
      b.d = MK.el('div', 'nc-n', MK.fmt(b.v)); sky.appendChild(b.d); list.push(b);
      MK.tap(b.d, () => hit(b));
    }
    function hit(b) {
      if (!o.live() || done || performance.now() < lockTill || b.gone) return;
      if (TEST[rule.k](b.v, rule)) {
        b.gone = true; b.d.style.setProperty('--t', b.d.style.transform); b.d.classList.add('ok'); got++; dots(); KQ3D.sfx('pop');
        if (got >= NEED) { done = true; o.onAnswer(true); }
        return;
      }
      b.d.classList.remove('no'); void b.d.offsetWidth; b.d.classList.add('no'); lockTill = performance.now() + 700;
      MK.shake(qEl); o.onAnswer(false);
    }
    function frame() {
      if (!el.isConnected) { clearInterval(loop); return; }
      const t = performance.now();
      const dt = Math.min(0.1, (t - last) / 1000); last = t;
      if (o.live() && rule && !done) {
        if (t > spawnAt) { spawn(); spawnAt = t + 1050 - o.ctx.diff * 150; }
        const h = sky.clientHeight;
        list = list.filter((b) => {
          b.y += b.s * dt; b.d.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)';
          if (b.y > h + 10 || (b.gone && b.y > -100 && !b.d.isConnected)) { b.d.remove(); return false; }
          return true;
        });
      }
    }
    const loop = setInterval(frame, 16);
    el.mkTest = () => { const b = list.find((x) => !x.gone && x.y > 0 && TEST[rule.k](x.v, rule)); if (b) b.d.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); };
    return { ask, el };
  }
  MK.game({
    id: 'number_catch', title: 'Number Catch', bestKey: 'numberCatchBest', scoreIcon: '🧺',
    hero: ['🧺', '🔢', '⭐'], colors: ['#4f46e5', '#0891b2'],
    bg: 'linear-gradient(180deg, #312e81 0%, #4f46e5 45%, #818cf8 100%)',
    how: [['🔢', 'Numbers fall from the sky'], ['🧺', 'Catch only the ones that fit the rule'], ['✋', 'Catch 5 to win the round']],
    gen, panel: catcher, pts: 30, unit: 'rounds', win: 5, sprint: 90, botMs: [16000, 13000, 11000], roundSec: 45
  });
})();

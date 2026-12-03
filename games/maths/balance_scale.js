MK.css(`
.bs { position: relative; width: 300px; height: 150px; margin: 0 auto -4px; }
.bs-post { position: absolute; left: 50%; bottom: 0; width: 14px; height: 62px; margin-left: -7px; background: linear-gradient(90deg, #92400e, #b45309); border-radius: 6px 6px 0 0; }
.bs-base { position: absolute; left: 50%; bottom: 0; width: 110px; height: 14px; margin-left: -55px; background: #78350f; border-radius: 8px; }
.bs-beam { position: absolute; left: 24px; right: 24px; top: 82px; height: 10px; background: #fbbf24; border-radius: 5px; transform: rotate(var(--tilt, 0deg)); transition: transform .5s cubic-bezier(.34,1.56,.64,1); }
.bs-beam::after { content: ''; position: absolute; left: 50%; top: -6px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; background: #f59e0b; border: 3px solid #fff; }
.bs-pan { position: absolute; bottom: 8px; width: 128px; text-align: center; }
.bs-pan.l { left: -40px; } .bs-pan.r { right: -40px; }
.bs-pan b { display: inline-block; min-width: 96px; background: #fff; color: #1e293b; border-radius: 0 0 40px 40px; padding: 6px 8px 10px; font-size: 22px; white-space: nowrap; box-shadow: 0 4px 0 rgba(0,0,0,.2); }
.bs-pan b i { font-style: normal; color: #db2777; }
.bs-sub { display: block; font-size: 16px; opacity: .92; }
`);
/* Balance Scale — both pans must weigh the same: find the missing number.
   3 + ? = 5 for LKG, up to 4 × ? + 7 = 31 for Class 5. */
(function () {
  const R = MK.R, pick = MK.pick;
  const Q = '<i>?</i>';
  // each maker returns [left, right, answer]; left/right are what the pans show
  const T = {
    addTo: (max) => { const c = R(2, max), x = R(1, c - 1), a = c - x; return Math.random() < 0.5 ? [a + ' + ' + Q, c, x] : [Q + ' + ' + a, c, x]; },
    subTo: (max) => { const a = R(3, max), x = R(1, a - 1); return [a + ' − ' + Q, a - x, x]; },
    sums: (max) => { const b = R(1, max), c = R(1, max), a = R(1, b + c - 1), x = b + c - a; return [a + ' + ' + Q, b + ' + ' + c, x]; },
    mulTo: (tabs, m) => { const a = pick(tabs), x = R(2, m || 10); return [a + ' × ' + Q, a * x, x]; },
    divTo: (tabs) => { const a = pick(tabs), c = R(2, 10); return [Q + ' ÷ ' + a, c, a * c]; },
    mulMul: () => { const b = R(2, 9), c = R(2, 9), p = b * c, ds = []; for (let d = 2; d <= 12; d++) if (p % d === 0 && d !== b && d !== c && p / d <= 20) ds.push(d); if (!ds.length) return T.mulMul(); const a = pick(ds); return [a + ' × ' + Q, b + ' × ' + c, p / a]; },
    twoStep: () => { const a = R(2, 9), x = R(2, 12), b = R(1, 20); return Math.random() < 0.5 || b >= a * x ? [a + ' × ' + Q + ' + ' + b, a * x + b, x] : [a + ' × ' + Q + ' − ' + b, a * x - b, x]; },
    bracket: () => { const a = R(1, 9), b = R(2, 6), x = R(1, 12); return ['(' + Q + ' + ' + a + ') × ' + b, (x + a) * b, x]; }
  };
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const LV = {
    0: [() => T.addTo(5), () => T.addTo(8), () => T.addTo(10)],
    '-1': [() => T.addTo(10), () => T.addTo(20), () => T.sums(5)],
    1: [() => T.addTo(20), () => T.subTo(20), () => T.sums(10)],
    2: [() => pick([T.addTo, T.subTo])(100), () => T.mulTo([2, 3, 4, 5, 10]), () => T.sums(40)],
    3: [() => T.mulTo(range(2, 10)), () => T.divTo(range(2, 10)), () => T.mulMul()],
    4: [() => T.mulTo(range(3, 12), 12), () => T.mulMul(), () => T.twoStep()],
    5: [() => T.mulMul(), () => T.twoStep(), () => pick([T.twoStep, T.bracket])()]
  };
  function gen(ctx) {
    const [l, r, x] = LV[ctx.cls][ctx.diff]();
    const long = (String(l) + String(r)).replace(/<[^>]+>/g, '').length > 18;
    const tilt = R(0, 1) ? 7 : -7;   // the scale leans until the right number is found
    return {
      a: x,
      ask: '<div class="bs" style="--tilt:' + tilt + 'deg"><div class="bs-post"></div><div class="bs-base"></div><div class="bs-beam">' +
        '<div class="bs-pan l"><b' + (long ? ' style="font-size:17px"' : '') + '>' + l + '</b></div><div class="bs-pan r"><b' + (long ? ' style="font-size:17px"' : '') + '>' + r + '</b></div></div></div>' +
        '<span class="bs-sub">Make it balance: what is ?</span>'
    };
  }
  MK.game({
    id: 'balance_scale', title: 'Balance Scale', bestKey: 'balanceScaleBest', scoreIcon: '⚖️',
    hero: ['⚖️', '➕', '⭐'], colors: ['#0f766e', '#b45309'],
    bg: 'radial-gradient(circle at 50% 30%, #99f6e4, #14b8a6 45%, #115e59)',
    how: [['⚖️', 'Both pans must weigh the same'], ['❓', 'Find the missing number'], ['👆', 'Tap the answer']],
    gen
  });
})();

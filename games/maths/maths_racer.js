MK.css(`
.mr { position: absolute; inset: 0; display: flex; flex-direction: column; font-family: 'Baloo 2', sans-serif; background: linear-gradient(180deg, #38bdf8 0%, #7dd3fc 30%, #86efac 31%, #4ade80 100%); }
.mr-road { flex: 1 1 0; display: flex; flex-direction: column; justify-content: center; gap: 14px; padding: 70px 10px 0; }
.mr-lane { position: relative; height: 62px; background: #475569; border-radius: 14px; box-shadow: inset 0 -4px 0 rgba(0,0,0,.25); overflow: hidden; }
.mr-lane::before { content: ''; position: absolute; left: 0; right: 0; top: 29px; height: 4px; background: repeating-linear-gradient(90deg, #fff 0 18px, transparent 18px 36px); opacity: .7; }
.mr-fin { position: absolute; right: 0; top: 0; bottom: 0; width: 22px; background: repeating-conic-gradient(#fff 0 25%, #111 0 50%) 0 0 / 11px 11px; }
.mr-car { position: absolute; top: 5px; left: 4px; width: 52px; height: 52px; transition: left .45s cubic-bezier(.34,1.56,.64,1); transform: scaleX(-1); }
.mr-who { position: absolute; left: 8px; top: -18px; color: #fff; font-weight: 800; font-size: 13px; text-shadow: 0 1px 0 rgba(0,0,0,.3); }
.mr-tag { color: #fff; font-weight: 800; font-size: 14px; margin: 0 0 -10px 6px; text-shadow: 0 1px 0 rgba(0,0,0,.3); }
.mr-bot { flex: 1 1 0; display: flex; align-items: center; justify-content: center; padding-bottom: 14px; }
.mr-cpu { height: 8px; width: 160px; margin: 2px 0 0 6px; border-radius: 4px; background: rgba(255,255,255,.4); overflow: hidden; }
.mr-cpu i { display: block; height: 100%; width: 0; background: #fff; }
`);
/* Maths Racer — every right answer drives your car one step. Reach the flag first!
   Single Player: against the robot car (faster on harder levels). Multiplayer
   (duel.js): against a friend online or the Computer. Sums follow the class (mathkit.js). */
(function () {
  const STEPS = 10;
  const RACE = {
    id: 'maths_racer', title: 'Maths Racer', bestKey: 'mathsRacerBest', scoreIcon: '🏎️',
    hero: ['🏎️', '🏁', '🏆'], colors: ['#dc2626', '#2563eb'], stars: [100, 150, 200],
    how: [['➕', 'Solve the sum'], ['🏎️', 'Each right answer drives your car'], ['🏁', 'Reach the flag first!']],
    bg: 'linear-gradient(180deg, #38bdf8, #4ade80)',
    gen: (ctx) => MK.q(ctx.cls, ctx.diff), track: 'race', racers: ['🏎️', '🚙'], win: STEPS, botMs: [5600, 4200, 3100]
  };
  if (window.MK_ONLINE) { MK.game(RACE); return; }
  const G = MK.start(Object.assign({}, RACE, { onReset: (c) => reset(c) }));
  const box = MK.el('div', 'mr'); G.scene.appendChild(box);
  let ctx, me, cpu, right, cpuNext, p1;
  const pic = (e) => '<img class="mr-car" src="' + KQ3D.emojiFile(e) + '" alt="">';
  function reset(c) {
    ctx = c; me = 0; cpu = 0; right = 0; cpuNext = 0;
    box.innerHTML = '<div class="mr-road"><div class="mr-tag">🤖 Robot car</div><div class="mr-lane" id="mrL2"><div class="mr-fin"></div>' + pic('🚙') + '</div><div class="mr-cpu"><i id="mrBar"></i></div>' +
      '<div class="mr-tag">🧒 You</div><div class="mr-lane" id="mrL1"><div class="mr-fin"></div>' + pic('🏎️') + '</div></div><div class="mr-bot" id="mrBot"></div>';
    p1 = MK.panel(document.getElementById('mrBot'), { live: () => G.state === 'play', ctx, onAnswer: answer });
    p1.ask(MK.q(ctx.cls, ctx.diff)); draw();
  }
  function draw() {
    [['mrL1', me], ['mrL2', cpu]].forEach(([id, n]) => { const l = document.getElementById(id); if (!l) return; l.querySelector('.mr-car').style.left = 'calc(' + (n / STEPS) + ' * (100% - 82px) + 4px)'; });
  }
  function answer(ok) {
    if (!ok) { KQ3D.sfx('wrong'); return; }
    right++; me++; KQ3D.sfx('coin'); draw();
    if (me >= STEPS) return finish(true);
    p1.ask(MK.q(ctx.cls, ctx.diff));
  }
  setInterval(() => {
    if (!ctx || G.state === 'pause') { if (cpuNext) cpuNext += 100; return; }
    if (G.state !== 'play') return;
    const ms = RACE.botMs[ctx.diff];
    if (!cpuNext) cpuNext = performance.now() + ms * (0.75 + Math.random() * 0.5);
    const left = cpuNext - performance.now(), bar = document.getElementById('mrBar');
    if (bar) bar.style.width = Math.max(0, Math.min(100, 100 - left / ms * 100)) + '%';
    if (left <= 0) { cpuNext = 0; cpu++; KQ3D.sfx('whoosh'); draw(); if (cpu >= STEPS) finish(false); }
  }, 100);
  function finish(won) {
    KQ3D.sfx(won ? 'levelup' : 'lose');
    G.over({
      score: right * 10 + (won ? 50 : 0) + (won ? (STEPS - cpu) * 10 : 0), result: won ? 'win' : 'lose',
      title: won ? 'You won the race! 🏁' : 'The robot car won! 🤖',
      lines: ['✅ ' + right + ' right answers', won ? '🚙 Robot was ' + (STEPS - cpu) + ' steps behind' : '🏎️ You needed ' + (STEPS - me) + ' more', '🎓 ' + ctx.clsName + ' · ' + ctx.diffName]
    });
  }
})();

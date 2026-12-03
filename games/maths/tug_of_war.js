MK.css(`
.tw { position: absolute; inset: 0; display: flex; flex-direction: column; background: linear-gradient(180deg, #fb7185 0%, #fda4af 34%, #bbf7d0 50%, #93c5fd 66%, #3b82f6 100%); font-family: 'Baloo 2', sans-serif; }
.tw-top, .tw-bot { flex: 1 1 0; display: flex; align-items: center; justify-content: center; min-height: 0; }
.tw-top { padding-top: 62px; }
.tw-bot { padding-bottom: 14px; }
.tw-cpu { text-align: center; color: #fff; font-weight: 800; font-size: 18px; text-shadow: 0 2px 0 rgba(0,0,0,.2); }
.tw-cpu img { width: 64px; height: 64px; display: block; margin: 0 auto 4px; animation: twBob 1.2s ease-in-out infinite; }
.tw-cpu .bar { width: 180px; height: 10px; border-radius: 5px; background: rgba(255,255,255,.4); overflow: hidden; margin: 6px auto 0; }
.tw-cpu .bar i { display: block; height: 100%; width: 0; background: #fff; border-radius: 5px; }
@keyframes twBob { 50% { transform: translateY(-5px) rotate(-4deg); } }
.tw-mid { flex: 0 0 auto; height: 120px; position: relative; overflow: hidden; }
.tw-line { position: absolute; left: 50%; top: 14px; bottom: 14px; width: 4px; margin-left: -2px; background: repeating-linear-gradient(180deg, #fff 0 8px, transparent 8px 14px); opacity: .9; }
.tw-goal { position: absolute; top: 18px; bottom: 18px; width: 6px; border-radius: 3px; }
.tw-goal.l { background: #2563eb; } .tw-goal.r { background: #e11d48; }
.tw-pull { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transition: transform .35s cubic-bezier(.34,1.56,.64,1); }
.tw-rope { position: absolute; left: -150px; width: 300px; top: -4px; height: 8px; border-radius: 4px; background: repeating-linear-gradient(60deg, #a16207 0 6px, #ca8a04 6px 12px); box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.tw-knot { position: absolute; left: -9px; top: -13px; width: 18px; height: 26px; border-radius: 6px; background: #facc15; border: 3px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,.3); }
.tw-team { position: absolute; top: -34px; display: flex; gap: 0; }
.tw-team img { width: 50px; height: 50px; }
.tw-team.l { left: -176px; } .tw-team.r { left: 76px; }
.tw-team.tug img { animation: twTug .35s; }
@keyframes twTug { 50% { transform: translateY(-6px) rotate(-8deg); } }
.tw-score { position: absolute; top: 4px; font-weight: 800; font-size: 15px; color: #fff; text-shadow: 0 1px 0 rgba(0,0,0,.3); }
.tw-score.l { left: 10px; } .tw-score.r { right: 10px; }
`);
/* Maths Tug of War — every right answer pulls the rope one step to your team.
   Pull the knot over your line to win. Single Player: against the robot team (faster on
   harder levels). Multiplayer (duel.js): against a friend online or the Computer, the
   same rope in the middle. Sums follow the class and difficulty (mathkit.js). */
const STEPS = 5;
const TUG = {
  id: 'tug_of_war', title: 'Maths Tug of War', bestKey: 'tugBest', scoreIcon: '💪',
  hero: ['💪', '➕', '🏆'], colors: ['#2563eb', '#e11d48'], stars: [60, 120, 180],
  how: [['➕', 'Solve the sum: tap the right answer'], ['💪', 'Each right answer pulls the rope to your team'], ['🏁', 'Pull the knot over your line to win']],
  gen: (ctx) => MK.q(ctx.cls, ctx.diff), track: 'rope', win: STEPS, botMs: [5200, 3800, 2700]
};
if (window.MK_ONLINE) MK.game(TUG); else tugSingle();
function tugSingle() {
const CPU_MS = [5200, 3800, 2700];   // computer pulls every … ms (easy / medium / hard)
const G = MK.start(Object.assign({}, TUG, { onReset: (ctx) => reset(ctx) }));
const box = document.createElement('div'); box.className = 'tw'; G.scene.appendChild(box);
let ctx, pos, right, cpuNext, cpuTimer, p1, gen = 0;

function reset(c) {
  ctx = c; pos = 0; right = [0, 0]; gen++; clearInterval(cpuTimer);
  const me = ['🧒', '👦'], them = ['🤖', '🤖'];
  box.innerHTML = '<div class="tw-top" id="twTop"></div>' +
    '<div class="tw-mid"><div class="tw-score l" id="twS1">🔵 0</div><div class="tw-score r" id="twS2">🤖 0</div>' +
    '<div class="tw-goal l" style="left:calc(50% - ' + (STEPS * stepPx() + 4) + 'px)"></div><div class="tw-goal r" style="left:calc(50% + ' + (STEPS * stepPx() - 2) + 'px)"></div><div class="tw-line"></div>' +
    '<div class="tw-pull" id="twPull"><div class="tw-rope"></div><div class="tw-knot"></div>' +
    '<div class="tw-team l" id="twT1">' + me.map((e) => pic(e)).join('') + '</div><div class="tw-team r" id="twT2">' + them.map((e) => pic(e)).join('') + '</div></div></div>' +
    '<div class="tw-bot" id="twBot"></div>';
  p1 = MK.panel(document.getElementById('twBot'), { live, onAnswer: (ok) => answer(0, ok) });
  p1.ask(MK.q(ctx.cls, ctx.diff));
  document.getElementById('twTop').innerHTML = '<div class="tw-cpu">' + pic('🤖') + 'Robot team<div class="bar"><i id="twBar"></i></div></div>';
  cpuNext = 0;
  draw();
}
function pic(e) { return '<img src="' + KQ3D.emojiFile(e) + '" alt="">'; }
function stepPx() { return Math.min(30, Math.floor((innerWidth / 2 - 30) / STEPS)); }
function live() { return G.state === 'play'; }
// the computer pulls on a timer while playing (paused / ad on screen = it waits)
function cpuTick() {
  if (!ctx || G.state !== 'play') return;
  const ms = CPU_MS[ctx.diff];
  if (!cpuNext) cpuNext = performance.now() + ms * (0.75 + Math.random() * 0.5);
  const left = cpuNext - performance.now(), bar = document.getElementById('twBar');
  if (bar) bar.style.width = Math.max(0, Math.min(100, 100 - left / ms * 100)) + '%';
  if (left <= 0) { cpuNext = 0; pull(1); }
}
setInterval(() => { if (G.state === 'pause') { if (cpuNext) cpuNext += 100; return; } cpuTick(); }, 100);

function answer(who, ok) {
  if (!ok) { KQ3D.sfx('wrong'); return; }
  right[who]++; KQ3D.sfx('pop');
  pull(who);
  if (G.state === 'play') p1.ask(MK.q(ctx.cls, ctx.diff));
}
function pull(who) {
  if (G.state !== 'play') return;
  pos += who === 0 ? -1 : 1;
  const t = document.getElementById(who === 0 ? 'twT1' : 'twT2'); t.classList.remove('tug'); void t.offsetWidth; t.classList.add('tug');
  if (who === 1) { right[1]++; KQ3D.sfx('whoosh'); }
  draw();
  if (Math.abs(pos) >= STEPS) finish(pos < 0 ? 0 : 1);
}
function draw() {
  document.getElementById('twPull').style.transform = 'translateX(' + (pos * stepPx()) + 'px)';
  document.getElementById('twS1').textContent = '🔵 ' + right[0];
  document.getElementById('twS2').textContent = '🤖 ' + right[1];
}
function finish(winner) {
  KQ3D.sfx(winner === 0 ? 'levelup' : 'lose');
  G.over({
    score: right[0] * 10 + (winner === 0 ? 50 : 0), result: winner === 0 ? 'win' : 'lose',
    title: winner === 0 ? 'You won the tug! 💪' : 'The robots won! 🤖',
    lines: ['✅ ' + right[0] + ' right answers', '🎓 ' + ctx.clsName + ' · ' + ctx.diffName]
  });
}
}

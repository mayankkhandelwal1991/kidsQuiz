/* 3D Maths Runner — run down a 3-lane road. A sum shows at the top and three answer
   gates come towards you: swipe (or tap the arrows) into the lane with the right answer.
   A wrong gate costs a heart; 3 hearts. The road gets faster as you go.
   Online (maths duel), the same sums are asked with 3 answers to tap. */
(function () {
  const DEF = {
    id: 'maths_runner_3d', title: '3D Maths Runner', bestKey: 'mathsRunner3dBest', scoreIcon: '🏃',
    hero: ['🏃', '🔢', '🚪'], colors: ['#2563eb', '#16a34a'],
    bg: 'radial-gradient(circle at 50% 30%, #bae6fd, #3b82f6 45%, #1e3a8a)',
    how: [['🔢', 'Read the sum at the top'], ['👆', 'Swipe ⬅️ ➡️ to the lane with the answer'], ['🚪', 'Run through the right gate!'], ['❤️', 'A wrong gate costs a heart']],
    gen: (ctx) => { const s = MK.q(ctx.cls, ctx.diff); return Object.assign(s, { opts: MK.options(s.a, 3).map((v) => ({ v, label: MK.fmt(v) })) }); },
    pts: 10, unit: 'answers', win: 7, track: 'race', racers: ['🏃', '🤖'], botMs: [5000, 6500, 8000]
  };
  if (window.MK_ONLINE || !window.THREE) { MK.game(DEF); return; }   // the duel has no 3D: the same sums, tap the answer

  MK.css(`
.mr-q { position: absolute; left: 50%; top: max(64px, calc(env(safe-area-inset-top) + 58px)); transform: translateX(-50%); z-index: 4; pointer-events: none;
  font: 800 34px 'Baloo 2', sans-serif; color: #1e293b; background: #fff; border-radius: 20px; padding: 2px 22px; box-shadow: 0 5px 0 rgba(0,0,0,.2); white-space: nowrap; }
.mr-q.ok { background: #bbf7d0; } .mr-q.no { background: #fecaca; animation: mkShake .35s; }
.mr-hearts { position: absolute; right: 10px; top: max(120px, calc(env(safe-area-inset-top) + 112px)); z-index: 4; font-size: 22px; pointer-events: none; letter-spacing: 2px; }
`);
  const LANES = [-2.4, 0, 2.4];
  let ctx = null, ln = 1, hearts = 3, score = 0, right = 0, streak = 0, bestStreak = 0, speed = 9, baseSpeed = 9, gate = null, nextIn = 1.2, dist = 0, ended = false;
  const G = MK.start({
    id: DEF.id, title: DEF.title, bestKey: DEF.bestKey, hero: DEF.hero, colors: DEF.colors, scoreIcon: DEF.scoreIcon, stars: [80, 200, 350],
    how: DEF.how, hint: 'Swipe ⬅️ ➡️ to change lanes',
    buttons: [{ icon: '⬅️', label: 'Left', down: () => lane(-1) }, { icon: '➡️', label: 'Right', down: () => lane(1) }],
    onReset: (c) => reset(c)
  });
  const qEl = MK.el('div', 'mr-q'), hEl = MK.el('div', 'mr-hearts');
  G.scene.appendChild(qEl); G.scene.appendChild(hEl); qEl.style.display = 'none';
  const R3 = KQ3D.renderer(G.scene, { fov: 60, far: 200, shadows: true });
  if (!R3) return;
  const { scene, camera, renderer } = R3;
  const L = (c) => new THREE.MeshLambertMaterial({ color: c });

  /* ---- world ---- */
  scene.background = new THREE.Color(0x93c5fd);
  scene.fog = new THREE.Fog(0x93c5fd, 50, 120);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4d7c0f, 0.85));
  const sun = new THREE.DirectionalLight(0xffffff, 0.65);
  sun.position.set(6, 16, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
  scene.add(sun, sun.target);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(160, 300), L(0x65a30d)); grass.rotation.x = -Math.PI / 2; grass.position.z = -100; grass.receiveShadow = true; scene.add(grass);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 300), L(0x475569)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -100); road.receiveShadow = true; scene.add(road);
  const scrollers = [];
  const addS = (m, span) => { m.userData.span = span; scrollers.push(m); scene.add(m); };
  for (let i = 0; i < 40; i++) {
    [-1.2, 1.2].forEach((x) => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.02, 1.4), L(0xffffff)); d.position.set(x, 0.03, 10 - i * 3); addS(d, 120); });
    [-4, 4].forEach((x) => { const e = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 1.5), L(i % 2 ? 0xef4444 : 0xffffff)); e.position.set(x, 0.15, 10 - i * 3); addS(e, 120); });
  }
  const PROPS = ['🌳', '🌲', '🌻', '🏠', '🌳', '🌷'];
  for (let i = 0; i < 24; i++) {
    const e = PROPS[i % PROPS.length], s = KQ3D.emojiSprite(e, e === '🏠' ? 3 : 2.2);
    s.position.set((i % 2 ? 1 : -1) * (6 + Math.random() * 5), e === '🏠' ? 1.5 : 1.1, 10 - i * 5); addS(s, 120);
  }
  const clouds = [];
  for (let i = 0; i < 6; i++) { const c = KQ3D.emojiSprite('☁️', 5 + Math.random() * 3); c.position.set(-50 + i * 18, 18 + Math.random() * 6, -80); scene.add(c); clouds.push(c); }

  /* ---- runner ---- */
  const hero = new THREE.Group(), rig = {};
  (function () {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.45), L(0x2563eb)); body.position.y = 1.25; body.castShadow = true; hero.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), L(0xf5c39b)); head.position.y = 1.95; head.castShadow = true; hero.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), L(0xfacc15)); cap.position.y = 2.0; hero.add(cap);
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.55, 0.25), L(0xef4444)); bag.position.set(0, 1.3, 0.33); hero.add(bag);
    const limb = (w, h, c, x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), L(c)); m.position.y = -h / 2; m.castShadow = true; p.add(m); hero.add(p); return p; };
    rig.legL = limb(0.26, 0.85, 0x1e3a8a, -0.18, 0.85); rig.legR = limb(0.26, 0.85, 0x1e3a8a, 0.18, 0.85);
    rig.armL = limb(0.2, 0.7, 0xf5c39b, -0.48, 1.6); rig.armR = limb(0.2, 0.7, 0xf5c39b, 0.48, 1.6);
  })();
  hero.position.set(0, 0, 2); hero.rotation.y = Math.PI; scene.add(hero);

  /* ---- answer gates ---- */
  function numTex(text, col) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 160;
    const x = c.getContext('2d');
    x.fillStyle = '#fff'; KQ3D.roundRect ? KQ3D.roundRect(x, 6, 6, 244, 148, 30) : x.rect(6, 6, 244, 148); x.fill();
    x.lineWidth = 10; x.strokeStyle = col; x.stroke();
    x.fillStyle = '#1e293b'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '800 ' + (text.length > 4 ? 64 : 92) + 'px "Baloo 2", sans-serif'; x.fillText(text, 128, 86);
    return new THREE.CanvasTexture(c);
  }
  const COLS = [0xf97316, 0xa855f7, 0x14b8a6], CSSC = ['#f97316', '#a855f7', '#14b8a6'];
  function makeGate(item) {
    const g = new THREE.Group(), parts = [];
    item.opts.forEach((o, i) => {
      const p = new THREE.Group(); p.position.x = LANES[i];
      [-1, 1].forEach((s) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.8, 8), L(COLS[i])); post.position.set(s * 1.05, 1.4, 0); post.castShadow = true; p.add(post); });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.3), new THREE.MeshBasicMaterial({ map: numTex(String(o.label), CSSC[i]), transparent: true }));
      sign.position.set(0, 3.2, 0); p.add(sign);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.16), L(COLS[i])); bar.position.y = 2.55; p.add(bar);
      g.add(p); parts.push(p);
    });
    g.position.z = -70; scene.add(g);
    return { g, parts, item, done: false };
  }
  function clearGate() { if (gate) { scene.remove(gate.g); gate = null; } }

  /* ---- game ---- */
  function hShow() { hEl.textContent = '❤️'.repeat(hearts) + '🤍'.repeat(3 - hearts); }
  function reset(c) {
    ctx = c; ln = 1; hearts = 3; score = 0; right = 0; streak = 0; bestStreak = 0; dist = 0; ended = false; nextIn = 1.2;
    baseSpeed = 9 + c.diff * 1.5 - Math.max(0, MK.rank(c.cls) - 3) * 0.5;   // time to think: older classes get harder sums, not a faster road
    speed = baseSpeed; clearGate(); hero.position.x = 0; hero.rotation.x = 0;
    qEl.style.display = 'none'; qEl.className = 'mr-q'; hShow();
  }
  function lane(d) { if (G.state !== 'play' || ended) return; const n = Math.max(0, Math.min(2, ln + d)); if (n !== ln) { ln = n; KQ3D.sfx('whoosh'); } }
  addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'a') lane(-1); else if (e.key === 'ArrowRight' || e.key === 'd') lane(1); });
  KQ3D.swipe(G.scene, (dir, e) => {
    if (dir === 'left') lane(-1); else if (dir === 'right') lane(1);
    else if (dir === 'tap' && e && G.state === 'play') { const x = e.clientX / innerWidth; lane(x < 0.33 ? -1 : x > 0.67 ? 1 : 0); }
  });
  function newQ() {
    const item = DEF.gen(ctx); gate = makeGate(item);
    qEl.innerHTML = item.text + ' = ?'; qEl.className = 'mr-q'; qEl.style.display = '';
  }
  function pass() {
    const it = gate.item, ok = String(it.opts[ln].v) === String(it.a); gate.done = true;
    const s = KQ3D.toScreen(new THREE.Vector3(hero.position.x, 2.5, 2), camera, G.scene);
    if (ok) {
      right++; streak++; bestStreak = Math.max(bestStreak, streak);
      const add = 10 + Math.min(10, Math.floor(streak / 3) * 2); score += add; G.score(score);
      KQ3D.sfx(streak % 5 === 0 ? 'levelup' : 'coin'); G.pop('+' + add + (streak >= 3 ? ' 🔥' : ''), s.x, s.y, '#fde047');
      qEl.innerHTML = it.text + ' = ' + MK.fmt(it.a) + ' ✅'; qEl.className = 'mr-q ok';
      speed = Math.min(baseSpeed * 1.7, baseSpeed * (1 + right * 0.03));
      gate.parts[ln].children.forEach((m) => { if (m.material && m.material.color) m.material.color.set(0x22c55e); });
    } else {
      streak = 0; hearts--; hShow(); KQ3D.sfx('wrong'); G.flash('#ef4444'); MK.noteMistake(it, DEF, ctx);
      qEl.innerHTML = it.text + ' = ' + MK.fmt(it.a); qEl.className = 'mr-q no';
      const k = it.opts.findIndex((o) => String(o.v) === String(it.a));
      gate.parts[k].children.forEach((m) => { if (m.material && m.material.color) m.material.color.set(0x22c55e); });
      if (hearts <= 0) {
        ended = true;
        setTimeout(() => G.over({ score, title: 'Out of hearts! ❤️', lines: ['✅ ' + right + ' right', '🔥 Best streak: ' + bestStreak, '🎓 ' + ctx.clsName + ' · ' + ctx.diffName] }), 700);
      }
    }
  }
  // tests: steer to the right lane
  G.scene.mkTest = () => { if (gate && !gate.done) ln = gate.item.opts.findIndex((o) => String(o.v) === String(gate.item.a)); };
  G.scene.mkItem = () => gate && gate.item;

  let last = performance.now(), ph = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const playing = G.state === 'play' && !ended;
    const v = playing ? speed : (G.state === 'menu' ? 5 : 0);
    if (playing) {
      dist += v * dt;
      if (!gate) { nextIn -= dt; if (nextIn <= 0) newQ(); }
    }
    scrollers.forEach((s) => { s.position.z += v * dt; if (s.position.z > 14) s.position.z -= s.userData.span; });
    clouds.forEach((c) => { c.position.x += dt * 0.8; if (c.position.x > 55) c.position.x = -55; });
    if (gate) {
      gate.g.position.z += v * dt;
      if (playing && !gate.done && gate.g.position.z >= hero.position.z) pass();
      if (gate.done) { gate.t = (gate.t || 0) + dt; gate.g.position.y = -gate.t * 14; }   // sinks away so the runner stays in view
      if (gate.g.position.z > 12 || (gate && gate.t > 0.5)) { clearGate(); nextIn = 0.5; }
    }
    hero.position.x += (LANES[ln] - hero.position.x) * Math.min(1, dt * 12);
    ph += dt * (v * 0.9 + 2);
    const sw = Math.sin(ph) * (v ? 0.9 : 0.1);
    rig.legL.rotation.x = sw; rig.legR.rotation.x = -sw; rig.armL.rotation.x = -sw * 0.8; rig.armR.rotation.x = sw * 0.8;
    hero.position.y = Math.abs(Math.sin(ph)) * 0.08 * (v ? 1 : 0);
    if (ended) hero.rotation.x = Math.max(-1.4, hero.rotation.x - dt * 4);
    const wide = innerWidth > innerHeight;
    camera.position.set(hero.position.x * 0.4, wide ? 4.4 : 5.4, 2 + (wide ? 6.5 : 8));
    camera.lookAt(hero.position.x * 0.3, 1.6, -8);
    sun.position.set(hero.position.x + 6, 16, 10); sun.target.position.set(hero.position.x, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
})();

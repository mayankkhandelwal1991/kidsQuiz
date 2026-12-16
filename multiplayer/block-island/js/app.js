/**
 * block-island/js/app.js — Block Island Race
 * -----------------------------------------------------------------------
 * Two players on the same blocky island (games/threed/blockworld.js): the
 * island is made from room.seed, so both phones build the same one, and
 * only the changes travel through Firebase.
 *
 *   gem rock +2 · gold rock +1 · quiz box: right answer +5, wrong +1
 *   most gems when the 3 minutes end wins (or the first to WIN_SCORE).
 *
 * Room: games/block-island/rooms/<code>
 *   seed, status 'waiting'|'playing'|'finished', mode 'human'|'bot',
 *   startAt (server ms), scores {P1, P2}, winner 'P1'|'P2'|'draw',
 *   edits/<x_y_z> = block id (0 = dug). Gems and quiz boxes are claimed with
 *   a transaction on their edit, so only one player can take each.
 *   pos/<seat> = {x, y, z, a}  (5 times a second)
 * No one waiting after 10 s: P1's phone plays the Computer (P2): it walks to
 * the nearest gem or box, digs it, and answers boxes right 2 times in 3.
 * -----------------------------------------------------------------------
 */
import { GameShell } from '../../common/shell.js';
import { QuickMatch, claimSeat, setupPresence, watchConnectionState } from '../../common/net.js';
import { generateRoomCode, generatePlayerId, sanitizeNickname, SoundManager } from '../../common/utils.js';

const GAME_ID = 'block-island';
const MATCH_WAIT_SECONDS = 10;
const SEATS = ['P1', 'P2'];
const GAME_MS = 180000;
const START_DELAY_MS = 3500;
const WIN_SCORE = 60;
const COLOURS = { P1: '#f97316', P2: '#3b82f6' };

const db = firebase.database();
const quickMatch = new QuickMatch(db, GAME_ID);
const shell = new GameShell({ gameTitle: 'Block Island Race' });
const sounds = new SoundManager();
const $ = (id) => document.getElementById(id);

let offset = 0;
db.ref('.info/serverTimeOffset').on('value', (s) => { offset = s.val() || 0; });
const now = () => Date.now() + offset;

let roomRef = null, playersRef = null, selfRef = null, editsRef = null, posRef = null;
let playerId = null, mySeat = null, nickname = '', playersMap = {}, room = null;
let W = null, worldSeed = null, avatars = {}, lastStatus = null, finishedShown = false;
let matchmakingInterval = null, matchmakingSecondsLeft = MATCH_WAIT_SECONDS;
let quizOpen = false, lastPosSent = 0, lastPos = '';
const cls = () => +($('class-select').value || 1);

try { const c = localStorage.getItem('kq_last_class'); if (c != null && $('class-select').querySelector('option[value="' + c + '"]')) $('class-select').value = c; } catch (e) {}
$('class-select').addEventListener('change', () => { try { localStorage.setItem('kq_last_class', $('class-select').value); } catch (e) {} });

const newSeed = () => Math.floor(Math.random() * 1e9);
function buildInitialRoom() {
  return { createdAt: firebase.database.ServerValue.TIMESTAMP, mode: 'human', status: 'waiting', seed: newSeed(), startAt: 0, scores: { P1: 0, P2: 0 }, winner: null };
}

async function handlePlay(rawNickname) {
  nickname = sanitizeNickname(rawNickname);
  shell.setBusy(true);
  try {
    const { roomCode } = await quickMatch.findOrCreateMatch(buildInitialRoom, generateRoomCode);
    await enterRoom(roomCode);
  } catch (err) {
    console.error(err);
    shell.showError('Could not find or create a match. Please check your internet.');
  } finally { shell.setBusy(false); }
}

async function handleJoinCode(rawNickname, rawCode) {
  nickname = sanitizeNickname(rawNickname);
  const code = (rawCode || '').trim().toUpperCase();
  if (!code) { shell.showError('Enter a room code to join.'); return; }
  shell.setBusy(true);
  try {
    if (!(await quickMatch.roomExists(code))) { shell.showError(`Room "${code}" doesn't exist.`); return; }
    await enterRoom(code);
  } catch (err) {
    console.error(err);
    shell.showError('Could not join room. Please check your internet.');
  } finally { shell.setBusy(false); }
}

async function enterRoom(roomCode) {
  playerId = generatePlayerId();
  roomRef = quickMatch.roomRef(roomCode);
  playersRef = roomRef.child('players');
  editsRef = roomRef.child('edits');
  posRef = roomRef.child('pos');
  selfRef = playersRef.child(playerId);
  mySeat = await claimSeat(playersRef, SEATS, playerId, nickname);
  setupPresence(selfRef);
  if (mySeat !== 'spectator') posRef.child(mySeat).onDisconnect().remove();

  if (mySeat === 'P2') {
    await roomRef.transaction((r) => {
      if (r && r.status === 'waiting') { r.status = 'playing'; r.startAt = now() + START_DELAY_MS; r.scores = { P1: 0, P2: 0 }; }
      return r;
    });
    await quickMatch.clearIfMatches(roomCode);
  }

  playersMap = (await playersRef.once('value')).val() || {};
  shell.showGameScreen(roomCode);
  shell.setSoundIcon(sounds.enabled);
  sounds.playJoin();
  attachListeners();
  renderPlayers();
  shell.toast(mySeat === 'spectator' ? "Both seats are taken — you're watching." : 'You are the ' + (mySeat === 'P1' ? 'orange' : 'blue') + ' player', 'info');
}

/* ---------------- the island ---------------- */
function makeWorld(seed) {
  if (W) { W.active = false; W.dispose(); }
  $('world').innerHTML = ''; avatars = {}; worldSeed = seed;
  W = BW.create({
    el: $('world'), seed, root: '../../', boxes: 8, gems: 20,
    hint: '👈 Move here · 👆 tap gems 💎 and quiz boxes ❓',
    sfx: (n) => { const m = { dig: 'playDrop', place: 'playDrop', gem: 'playDing', gold: 'playDing', jump: 'playBoing', pop: 'playClick', bump: 'playTick' }[n]; if (m && sounds[m]) sounds[m](); },
    canEdit: () => playing() && (mySeat === 'P1' || mySeat === 'P2') && !quizOpen,
    onDig: (h) => {
      if (h.id === W.B.GEM || h.id === W.B.GOLD) {
        claim(h.x, h.y, h.z).then((ok) => {
          if (!ok) { shell.toast('Too slow — someone got it!', 'warn'); return; }
          W.breakFx(h.x, h.y, h.z, h.id); W.setBlock(h.x, h.y, h.z, 0);
          addScore(mySeat, h.id === W.B.GEM ? 2 : 1, h);
        });
        return false;
      }
      editsRef.child(key(h.x, h.y, h.z)).set(0);
      return true;
    },
    onPlace: (x, y, z, id) => editsRef.child(key(x, y, z)).set(id),
    onBox: (h) => openBox(h)
  });
  if (!W) return;
  W.active = true;
  // other players' changes (and ours, which come back the same)
  editsRef.off();
  const apply = (snap) => {
    const p = snap.key.split('_').map(Number), id = snap.val();
    if (!W || id == null || W.get(p[0], p[1], p[2]) === id) return;
    if (id === 0) W.breakFx(p[0], p[1], p[2], W.get(p[0], p[1], p[2]));
    W.setBlock(p[0], p[1], p[2], id);
  };
  editsRef.on('child_added', apply);
  editsRef.on('child_changed', apply);
  Object.keys(lastSeen).forEach(drawPos);
}
const key = (x, y, z) => x + '_' + y + '_' + z;
async function claim(x, y, z) {
  const r = await editsRef.child(key(x, y, z)).transaction((cur) => (cur === null ? 0 : undefined));
  return r.committed;
}
const playing = () => room && room.status === 'playing' && now() >= (room.startAt || 0);

function openBox(h) {
  if (quizOpen) return;
  quizOpen = true;
  claim(h.x, h.y, h.z).then((ok) => {
    if (!ok) { quizOpen = false; shell.toast('Someone opened that box first!', 'warn'); return; }
    W.breakFx(h.x, h.y, h.z, W.B.BOX); W.setBlock(h.x, h.y, h.z, 0);
    W.active = false;
    BW.quiz($('game-screen'), BW.question(cls()), (right) => {
      quizOpen = false; if (W) W.active = true;
      if (right) sounds.playSuccess(); else sounds.playError();
      addScore(mySeat, right ? 5 : 1, h);
    }, { title: '🎁 Quiz box! Right answer = +5 💎', read: cls() <= 0 });
  }).catch(() => { quizOpen = false; });
}

async function addScore(seat, n, h) {
  if (h && W && seat === mySeat) W.popText('+' + n + ' 💎', h.x, h.y, h.z, '#a5f3fc');
  const r = await roomRef.child('scores/' + seat).transaction((v) => (v || 0) + n);
  if (r.committed && r.snapshot.val() >= WIN_SCORE) endGame(seat);
}

async function endGame(forcedWinner) {
  await roomRef.transaction((r) => {
    if (!r || r.status !== 'playing') return;
    const s = r.scores || {};
    r.status = 'finished';
    r.winner = forcedWinner || ((s.P1 || 0) > (s.P2 || 0) ? 'P1' : (s.P2 || 0) > (s.P1 || 0) ? 'P2' : 'draw');
    return r;
  });
}

/* ---------------- the Computer (runs on P1's phone) ---------------- */
const bot = { x: 0, y: 0, z: 0, a: 0, target: null, wait: 0, busy: false, game: null };
function botStep(dt) {
  if (!room || room.mode !== 'bot' || mySeat !== 'P1' || !W || !playing()) return;
  if (bot.game !== room.startAt) {   // new game: start next to the player
    bot.game = room.startAt; bot.x = W.spawn[0] + 2; bot.z = W.spawn[2] + 1; bot.y = W.spawn[1]; bot.target = null; bot.wait = 1.5; bot.busy = false;
  }
  if (bot.busy) return;
  if (bot.wait > 0) { bot.wait -= dt; sendBotPos(); return; }
  if (!bot.target || W.get(bot.target[0], bot.target[1], bot.target[2]) !== bot.target[3]) {
    const all = W.find(W.B.GEM).map((p) => p.concat(W.B.GEM)).concat(W.find(W.B.GOLD).map((p) => p.concat(W.B.GOLD)), W.find(W.B.BOX).map((p) => p.concat(W.B.BOX)))
      .filter((p) => W.get(p[0], p[1] + 1, p[2]) !== W.B.WATER && p[1] >= W.water - 1 && !W.get(p[0], p[1] + 2, p[2]));
    if (!all.length) return;
    all.sort((a, b) => Math.hypot(a[0] - bot.x, a[2] - bot.z) - Math.hypot(b[0] - bot.x, b[2] - bot.z));
    bot.target = all[Math.floor(Math.random() * Math.min(3, all.length))];
  }
  const t = bot.target, dx = t[0] + 0.5 - bot.x, dz = t[2] + 0.5 - bot.z, d = Math.hypot(dx, dz);
  if (d > 1.4) {
    const sp = 2.5 * dt;
    bot.x += dx / d * sp; bot.z += dz / d * sp; bot.a = Math.atan2(-dx, -dz);
    const g = W.groundAt(bot.x, bot.z); bot.y += ((g < 0 ? W.water + 0.4 : g) - bot.y) * Math.min(1, dt * 8);
    sendBotPos(); return;
  }
  bot.busy = true;
  setTimeout(async () => {
    try {
      if (!playing() || !W) return;
      const ok = await claim(t[0], t[1], t[2]);
      if (ok) {
        W.breakFx(t[0], t[1], t[2], t[3]); W.setBlock(t[0], t[1], t[2], 0);
        await addScore('P2', t[3] === W.B.BOX ? (Math.random() < 0.66 ? 5 : 1) : t[3] === W.B.GEM ? 2 : 1);
      }
    } finally { bot.busy = false; bot.target = null; bot.wait = 1.6 + Math.random() * 2.2; }
  }, 700);
}
let botPosT = 0;
function sendBotPos() {
  if (performance.now() - botPosT < 200) return; botPosT = performance.now();
  posRef.child('P2').set({ x: +bot.x.toFixed(2), y: +bot.y.toFixed(2), z: +bot.z.toFixed(2), a: +bot.a.toFixed(2) });
}

/* ---------------- room events ---------------- */
function attachListeners() {
  roomRef.on('value', (snap) => {
    const r = snap.val(); if (!r) return;
    room = r;
    if (r.seed !== worldSeed) makeWorld(r.seed);
    handleStatus(r);
    renderRoom(r);
    handleMatchmakingCountdown(r);
  });
  posRef.on('child_added', onPos); posRef.on('child_changed', onPos);
  posRef.on('child_removed', (s) => { delete lastSeen[s.key]; if (avatars[s.key]) { avatars[s.key].remove(); delete avatars[s.key]; } });

  playersRef.on('child_added', (snap) => {
    if (snap.key === playerId) return;
    playersMap[snap.key] = snap.val(); renderPlayers();
    shell.toast(`${snap.val().nickname} joined`, 'info'); sounds.playJoin();
  });
  playersRef.on('child_removed', (snap) => {
    const p = snap.val(); delete playersMap[snap.key]; renderPlayers();
    if (!p) return;
    shell.toast(`${p.nickname} left`, 'info'); sounds.playLeave();
    if ((p.seat === 'P1' || p.seat === 'P2') && p.seat !== mySeat && mySeat !== 'spectator' && room && room.mode !== 'bot') friendLeft();
  });
  watchConnectionState(db, (c) => { if (!c) shell.toast('Connection lost — reconnecting…', 'warn'); });
  shell.bindChromeActions({
    onShare: () => { sounds.playClick(); shell.shareRoom(roomRef.key); },
    onSoundToggle: () => { const n = !sounds.enabled; sounds.setEnabled(n); shell.setSoundIcon(n); },
    onLeave: handleLeave
  });
}
const lastSeen = {};   // latest position of each seat: a player standing still is drawn too once the island is ready
function onPos(snap) { lastSeen[snap.key] = snap.val(); drawPos(snap.key); }
function drawPos(seat) {
  const v = lastSeen[seat];
  if (!v || seat === mySeat || !W) return;
  if (!avatars[seat]) {
    const p = Object.values(playersMap).find((q) => q.seat === seat);
    avatars[seat] = W.addPlayer(seat, (p && p.nickname) || (room && room.mode === 'bot' && seat === 'P2' ? 'Computer' : seat), COLOURS[seat]);
  }
  avatars[seat].set(v.x, v.y, v.z, v.a);
}

function friendLeft() {
  if (!room || room.status === 'finished' && finishedShown) return;
  showEnd('😮', 'Your friend left', 'The island is all yours. Find a new game?', 'Find a new game', async () => { const n = nickname; await handleLeave(); handlePlay(n); });
}

function handleStatus(r) {
  if (lastStatus === r.status && !(r.status === 'playing' && finishedShown)) return;
  const prev = lastStatus; lastStatus = r.status;
  if (r.status === 'playing') { finishedShown = false; $('bi-end').classList.add('hidden'); quizOpen = false; document.querySelectorAll('.bwq').forEach((q) => q.remove()); }
  if (r.status === 'finished' && !finishedShown) {
    finishedShown = true;
    if (W) W.active = false;
    document.querySelectorAll('.bwq').forEach((q) => q.remove()); quizOpen = false;
    const s = r.scores || {}, mine = s[mySeat] || 0, other = s[mySeat === 'P1' ? 'P2' : 'P1'] || 0;
    if (prev !== null) {
      try { onMultiplayerGameComplete(); } catch (e) {}
      try { if (window.KQ && KQ.addResult) KQ.addResult('multi', GAME_ID, mySeat, r.winner); } catch (e) {}
    }
    if (mySeat === 'spectator') showEnd('🏁', r.winner === 'draw' ? 'It’s a draw!' : nameOf(r.winner) + ' wins!', `💎 ${s.P1 || 0} – ${s.P2 || 0}`, 'Watch again', null);
    else if (r.winner === mySeat) { sounds.playWin(); showEnd('🏆', 'You win!', `💎 ${mine} vs ${other}`, 'Play Again', playAgain); }
    else if (r.winner === 'draw') { sounds.playDraw(); showEnd('🤝', 'It’s a draw!', `💎 ${mine} vs ${other}`, 'Play Again', playAgain); }
    else { sounds.playLose(); showEnd('💪', 'Good try!', `💎 ${mine} vs ${other} · play again?`, 'Play Again', playAgain); }
  }
}
function showEnd(face, title, line, btn, fn) {
  $('bi-end-face').textContent = face; $('bi-end-title').textContent = title; $('bi-end-score').textContent = line;
  const b = $('play-again-btn'); b.textContent = btn; b.style.display = fn ? '' : 'none';
  b.onclick = () => { sounds.playClick(); if (fn) fn(); };
  $('bi-end').classList.remove('hidden');
}
async function playAgain() {
  const others = Object.values(playersMap).filter((p) => p.seat === 'P1' || p.seat === 'P2').length;
  await roomRef.transaction((r) => {
    if (!r || r.status !== 'finished') return r;
    const two = r.mode === 'bot' || others >= 2;
    r.seed = newSeed(); r.edits = null; r.scores = { P1: 0, P2: 0 }; r.winner = null;
    r.status = two ? 'playing' : 'waiting'; r.startAt = two ? now() + START_DELAY_MS : 0;
    if (!two) r.mode = 'human';
    return r;
  });
}
const nameOf = (seat) => { const p = Object.values(playersMap).find((q) => q.seat === seat); return p ? p.nickname : seat === 'P2' && room && room.mode === 'bot' ? 'Computer' : seat; };

async function activateBot() {
  const r = await roomRef.transaction((x) => {
    if (!x || x.status !== 'waiting') return;
    x.mode = 'bot'; x.status = 'playing'; x.startAt = now() + START_DELAY_MS; x.scores = { P1: 0, P2: 0 };
    x.players = x.players || {}; x.players.bot = { nickname: 'Computer', seat: 'P2', joinedAt: Date.now() };
    return x;
  });
  if (r.committed) await quickMatch.clearIfMatches(roomRef.key);
}
function handleMatchmakingCountdown(r) {
  const alone = mySeat === 'P1' && r.status === 'waiting';
  if (!alone) { stopMatchmakingCountdown(); return; }
  if (matchmakingInterval) return;
  matchmakingSecondsLeft = window.kqBotWaitSeconds ? kqBotWaitSeconds() : MATCH_WAIT_SECONDS;
  shell.showWaitingCountdown(matchmakingSecondsLeft);
  matchmakingInterval = setInterval(() => {
    if (window.kqInvited) { shell.showWaitingFriend(); return; }   // a friend was invited: no Computer
    matchmakingSecondsLeft -= 1;
    if (matchmakingSecondsLeft <= 0) { stopMatchmakingCountdown(); activateBot(); return; }
    shell.showWaitingCountdown(matchmakingSecondsLeft);
  }, 1000);
}
function stopMatchmakingCountdown() {
  if (matchmakingInterval) { clearInterval(matchmakingInterval); matchmakingInterval = null; }
  shell.hideWaitingCountdown();
}

async function handleLeave() {
  stopMatchmakingCountdown();
  if (selfRef) { selfRef.onDisconnect().cancel(); await selfRef.remove(); }
  if (posRef && (mySeat === 'P1' || mySeat === 'P2')) { posRef.child(mySeat).onDisconnect().cancel(); await posRef.child(mySeat).remove(); if (room && room.mode === 'bot') await posRef.child('P2').remove(); }
  [roomRef, playersRef, editsRef, posRef].forEach((r) => r && r.off());
  if (W) { W.active = false; W.dispose(); W = null; }
  $('world').innerHTML = ''; worldSeed = null; avatars = {}; Object.keys(lastSeen).forEach((k) => delete lastSeen[k]); playersMap = {}; lastStatus = null; room = null; finishedShown = false; quizOpen = false;
  $('bi-end').classList.add('hidden');
  roomRef = null;
  shell.showLandingScreen();
}

/* ---------------- drawing ---------------- */
function renderRoom(r) {
  const s = r.scores || {};
  $('score-p1').textContent = s.P1 || 0; $('score-p2').textContent = s.P2 || 0;
}
function renderPlayers() {
  let p1 = '--', p2 = '--', spect = 0;
  for (const [id, p] of Object.entries(playersMap)) {
    const label = id === playerId ? `${p.nickname} (you)` : p.nickname;
    if (p.seat === 'P1') p1 = label; else if (p.seat === 'P2') p2 = label; else spect++;
  }
  $('name-p1').textContent = p1; $('name-p2').textContent = p2;
  $('card-p1').classList.toggle('me', mySeat === 'P1'); $('card-p2').classList.toggle('me', mySeat === 'P2');
  $('spectator-count').textContent = spect > 0 ? `👀 ${spect} watching` : '';
}
let lastSec = -1;
function hudTick() {
  if (!room) return;
  const st = $('status-bar'), t = now();
  let left = GAME_MS;
  if (room.status === 'waiting') st.textContent = 'Waiting for a friend… explore the island!';
  else if (room.status === 'playing' && t < room.startAt) {
    const c = Math.ceil((room.startAt - t) / 1000); st.textContent = 'Get ready… ' + c;
    if (c !== lastSec) { lastSec = c; sounds.playCountdown(); }
  } else if (room.status === 'playing') {
    left = Math.max(0, room.startAt + GAME_MS - t);
    st.textContent = quizOpen ? '' : 'Find gems 💎 and quiz boxes ❓!';
    if (left <= 0 && mySeat !== 'spectator') endGame();
  } else st.textContent = '';
  if (room.status === 'finished') left = 0;
  const sec = Math.ceil(left / 1000);
  $('bi-timer').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  $('bi-timer').parentNode.classList.toggle('low', room.status === 'playing' && sec <= 20);
}

let lastT = performance.now();
function loop(t) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
  if (!W) return;
  if (!quizOpen && !(room && room.status === 'finished')) W.active = true;
  W.step(dt); W.render();
  hudTick();
  botStep(dt);
  if ((mySeat === 'P1' || mySeat === 'P2') && t - lastPosSent > 200) {
    const P = W.player, v = { x: +P.x.toFixed(2), y: +P.y.toFixed(2), z: +P.z.toFixed(2), a: +P.yaw.toFixed(2) }, s = JSON.stringify(v);
    if (s !== lastPos) { lastPos = s; lastPosSent = t; posRef.child(mySeat).set(v); }
  }
}
requestAnimationFrame(loop);

shell.bindLandingActions({ onPlay: handlePlay, onJoinCode: handleJoinCode });

// test hook (only with ?debug=1): lets an automated test dig a block like a player
if (/[?&]debug=1/.test(location.search)) window.BI = { world: () => W, seat: () => mySeat, room: () => room, avatars: () => Object.keys(avatars), claim, addScore };

/**
 * maths-duel/js/duel.js
 * -----------------------------------------------------------------------
 * Online version of every Maths game (games/maths/<id>.js), in the same
 * manner as Math Blitz: nickname, quick match with anyone waiting at the
 * same class + difficulty, or the Computer after the wait.
 *
 * The game file is loaded with window.MK_ONLINE set, so its MK.game(def)
 * call hands the definition here instead of starting the 1-player run:
 *   def.gen(ctx)  -> one question / puzzle (plain JSON, written into the room
 *                    so both players see exactly the same one)
 *   def.panel     -> the game's own play area (default: question + answers)
 *   def.win       -> first to this many points (def.track 'rope': this far ahead)
 *   def.botMs     -> how fast the Computer answers [easy, medium, hard] ms
 *   def.roundSec  -> seconds before an unanswered round moves on
 * Room data: games/maths-<id>/rooms/<code>; lobby per level: games/maths-<id>/lobby/L<class>_<diff>.
 * -----------------------------------------------------------------------
 */
import { GameShell } from '../../common/shell.js';
import { QuickMatch, claimSeat, setupPresence, watchConnectionState } from '../../common/net.js';
import { generateRoomCode, generatePlayerId, sanitizeNickname, SoundManager } from '../../common/utils.js';

const G_ID = window.MD_GAME;
const GAME_ID = 'maths-' + G_ID;
const GAME_V = '20261204d';   // the game scripts it loads (raise when a maths game changes)
const MATCH_WAIT_SECONDS = 10;
const SEATS = ['P1', 'P2'];
const NEXT_ROUND_DELAY_MS = 1400;

const db = firebase.database();
const sounds = new SoundManager();
const $ = (id) => document.getElementById(id);

// the maths games call KQ3D.sfx / KQ3D.emojiFile: the same names here, with this section's sounds
const emojiFile = (e) => { const c = []; for (let i = 0; i < e.length; i++) { const p = e.codePointAt(i); if (p > 0xffff) i++; if (p !== 0xfe0f) c.push(p.toString(16)); } return '../../images/emoji/' + c.join('-') + '.svg'; };
const pic = (e, px) => '<img src="' + emojiFile(e) + '" alt="" style="width:' + px + 'px;height:' + px + 'px;vertical-align:middle">';
window.KQ3D = window.KQ3D || {
  emojiFile,
  sfx: (n) => { const m = { wrong: 'playError', coin: 'playDing', levelup: 'playSuccess', pop: 'playClick', whoosh: 'playWhoosh', lose: 'playLose' }[n]; if (m && sounds[m]) sounds[m](); }
};

// ---- load the game's definition -------------------------------------------
const def = await new Promise((resolve) => {
  window.MK_ONLINE = (d) => { resolve(d); return null; };
  const s = document.createElement('script');
  s.src = '../../games/maths/' + G_ID + '.js?v=' + GAME_V;
  s.onerror = () => { document.body.innerHTML = '<p style="color:#fff;text-align:center;padding:40px;font-family:sans-serif">Game not found. <a href="../index.html" style="color:#33e5ff">All multiplayer games</a></p>'; };
  document.head.appendChild(s);
});
const WIN = def.win || 10;
const ROPE = def.track === 'rope', RACE = def.track === 'race';
const ROUND_SECONDS = def.roundSec || 20;
const BOT_MS = def.botMs || [6500, 5000, 4000];
document.title = def.title + ' · Online';
$('md-logo').innerHTML = pic(def.hero && def.hero[0] || '➕', 40);
$('md-title').textContent = def.title.toUpperCase();
$('win-target').textContent = WIN;
if (ROPE) $('md-goal').innerHTML = 'PULL <span id="win-target">' + WIN + '</span> AHEAD';
$('md-sub').textContent = 'Online 1v1 · ' + (def.unit ? 'first to finish wins the ' + def.unit.replace(/s$/, '') : 'first right answer scores');

const shell = new GameShell({ gameTitle: def.title });

// ---- landing: class -> difficulty -> name + Play ---------------------------
const K = 'k3pick_' + G_ID + '_';   // shared with the 1-player game
let clsIdx = 2, diffIdx = 0;
try {
  const c = localStorage.getItem(K + 'cls'), d = localStorage.getItem(K + 'diff');
  if (c != null && MK.CLASSES[+c]) clsIdx = +c;
  if (myClsIdx() >= 0) clsIdx = myClsIdx();   // the child's class (asked once, in the profile) wins
  if (d != null && MK.DIFFS[+d]) diffIdx = +d;
  const lv = localStorage.getItem('kq_mk_lvl_' + G_ID); if (lv != null && MK.DIFFS[+lv]) diffIdx = +lv;   // the level the 1-player game reached
} catch (e) {}
function myClsIdx() { const v = localStorage.getItem('kq_last_class'); return v == null || v === '' ? -1 : MK.CLASSES.findIndex((x) => String(x.value) === v); }
function lvlKnown() { const v = localStorage.getItem('kq_mk_lvl_' + G_ID); return v != null && !!MK.DIFFS[+v]; }
// The class comes from the child's profile and the level from the 1-player game (it moves up
// and down as the child plays), so usually only the name is left: both show with a Change button.
let force = 0;   // 1 = Change class was tapped, 2 = Change level
function step(n) {
  if (n === 1 && myClsIdx() >= 0 && force !== 1) n = 2;
  if (n === 2 && lvlKnown() && force !== 2 && force !== 1) n = 3;
  const asks = [myClsIdx() < 0 || force === 1, !lvlKnown() || force === 2 || force === 1, true], total = asks.filter(Boolean).length;
  let k = 0; asks.forEach((a, i) => { if (a) k++; const e = document.querySelector('#md-step-' + (i + 1) + ' .md-step-no'); if (e) e.textContent = total > 1 ? 'Step ' + k + ' of ' + total : ''; });
  const known = myClsIdx() >= 0 && force !== 1;
  $('md-mycls').classList.toggle('hidden', !known);
  $('md-back2').classList.toggle('hidden', known);
  if (known) { $('md-mycls').innerHTML = pic(MK.CLASSES[clsIdx].icon, 22) + ' ' + MK.CLASSES[clsIdx].name + ' <button type="button" id="md-chg">Change</button>'; $('md-chg').onclick = () => { sounds.playClick(); force = 1; step(1); }; }
  [1, 2, 3].forEach((i) => $('md-step-' + i).classList.toggle('hidden', i !== n));
  if (n === 3) {
    force = 0;
    const bk = document.querySelector('#md-step-3 .md-back'); if (bk) bk.classList.toggle('hidden', myClsIdx() >= 0 && lvlKnown());   // nothing to go back to
    $('md-level').innerHTML = pic(MK.CLASSES[clsIdx].icon, 22) + ' ' + MK.CLASSES[clsIdx].name + ' <button type="button" class="md-mini" id="md-c1">Change</button> · ' +
      pic(MK.DIFFS[diffIdx].icon, 22) + ' ' + MK.DIFFS[diffIdx].name + ' <button type="button" class="md-mini" id="md-c2">Change</button>';
    $('md-c1').onclick = () => { sounds.playClick(); force = 1; step(1); };
    $('md-c2').onclick = () => { sounds.playClick(); force = 2; step(2); };
  }
}
function options(box, list, cur, onPick) {
  box.innerHTML = list.map((o, i) => '<button type="button" class="md-opt' + (i === cur ? ' on' : '') + '" data-i="' + i + '">' + pic(o.icon, 32) + o.name + '</button>').join('');
  box.querySelectorAll('.md-opt').forEach((b) => b.addEventListener('click', () => { sounds.playClick(); onPick(+b.dataset.i); }));
}
function renderCls() { options($('md-cls'), MK.CLASSES, clsIdx, (i) => { clsIdx = i; try { localStorage.setItem(K + 'cls', i); localStorage.setItem('kq_last_class', String(MK.CLASSES[i].value)); } catch (e) {} renderCls(); if (force === 1) force = 0; step(2); }); }
function renderDiff() { options($('md-diff'), MK.DIFFS, diffIdx, (i) => { diffIdx = i; try { localStorage.setItem(K + 'diff', i); localStorage.setItem('kq_mk_lvl_' + G_ID, String(i)); } catch (e) {} renderDiff(); force = 0; step(3); }); }
renderCls(); renderDiff();
document.querySelectorAll('.md-back').forEach((b) => b.addEventListener('click', () => { sounds.playClick(); step(+b.dataset.to); }));
if (new URLSearchParams(location.search).get('room')) { step(3); $('advanced-panel').classList.remove('hidden'); $('family-btn').classList.add('hidden'); }   // a friend's link: straight to the name and the code
else step(1);

// ---- room state ------------------------------------------------------------
let roomRef = null, playersRef = null, selfRef = null, playerId = null, mySeat = null;
let playersMap = {}, lastStatus = null, room = null, panel = null, lastRound = -1;
let matchmakingInterval = null, matchmakingSecondsLeft = MATCH_WAIT_SECONDS;
let botTimer = null, botKey = null, roundTimer = null, timeoutFired = null;

const ctxOf = (r) => ({ cls: r.cls, diff: r.diff, two: false, clsName: (MK.CLASSES.find((c) => c.value === r.cls) || {}).name, diffName: (MK.DIFFS[r.diff] || {}).name });
const clean = (o) => JSON.parse(JSON.stringify(o));
function newRound(r) {
  r.item = clean(def.gen(ctxOf(r)));
  r.round = (r.round || 0) + 1;
  r.roundStartAt = Date.now();
  r.solvedBy = null;
  return r;
}
function freshScores(r) { r.scores = { P1: 0, P2: 0 }; r.winner = null; return r; }
function buildInitialRoom() {
  return newRound(freshScores({ createdAt: firebase.database.ServerValue.TIMESTAMP, mode: 'human', status: 'waiting', round: 0, cls: MK.CLASSES[clsIdx].value, diff: diffIdx }));
}
function lobbyFor(qm) { qm.lobbyRef = db.ref('games/' + GAME_ID + '/lobby/L' + clsIdx + '_' + diffIdx); return qm; }
const quickMatch = new QuickMatch(db, GAME_ID);

async function handlePlay(rawNickname) {
  const nickname = sanitizeNickname(rawNickname);
  shell.setBusy(true);
  try {
    const { roomCode } = await lobbyFor(quickMatch).findOrCreateMatch(buildInitialRoom, generateRoomCode);
    await enterRoom(roomCode, nickname);
  } catch (err) {
    console.error(err);
    shell.showError('Could not find or create a match. Please try again.');
  } finally { shell.setBusy(false); }
}
// Family room: a private room (not in the QuickMatch lobby, no Computer); share the code or link
async function handleFamily(rawNickname) {
  const nickname = sanitizeNickname(rawNickname);
  shell.setBusy(true);
  try {
    const code = generateRoomCode(), r = buildInitialRoom(); r.priv = true;
    await quickMatch.roomRef(code).set(r);
    await enterRoom(code, nickname);
    setTimeout(() => { try { shell.shareRoom(code, true); } catch (e) {} }, 600);
  } catch (err) { console.error(err); shell.showError('Could not make a family room. Please try again.'); }
  finally { shell.setBusy(false); }
}
$('family-btn').addEventListener('click', () => {
  const nm = $('nickname-input').value;
  const go = () => handleFamily(nm);
  if (window.KQ && KQ.gate) KQ.gate('multi', 'maths-duel', go); else go();
});
async function handleJoinCode(rawNickname, rawCode) {
  const nickname = sanitizeNickname(rawNickname), code = (rawCode || '').trim().toUpperCase();
  if (!code) { shell.showError('Enter a room code to join.'); return; }
  shell.setBusy(true);
  try {
    if (!(await quickMatch.roomExists(code))) { shell.showError(`Room "${code}" doesn't exist.`); return; }
    await enterRoom(code, nickname);
  } catch (err) { console.error(err); shell.showError('Could not join room.'); }
  finally { shell.setBusy(false); }
}

async function enterRoom(roomCode, nickname) {
  playerId = generatePlayerId();
  roomRef = quickMatch.roomRef(roomCode);
  playersRef = roomRef.child('players');
  selfRef = playersRef.child(playerId);
  mySeat = await claimSeat(playersRef, SEATS, playerId, nickname);
  setupPresence(selfRef);
  if (mySeat === 'P2') {
    await roomRef.transaction((r) => { if (r && r.status === 'waiting') { r.status = 'playing'; r.roundStartAt = Date.now(); } return r; });
    await lobbyFor(quickMatch).clearIfMatches(roomCode);
  }
  attachListeners();
  playersMap = (await playersRef.once('value')).val() || {};
  renderPlayers();
  shell.showGameScreen(roomCode);
  shell.setSoundIcon(sounds.enabled);
  sounds.playJoin();
  shell.toast(mySeat === 'spectator' ? "Both seats are taken — you're watching." : 'You are ' + (mySeat === 'P1' ? 'on the left' : 'on the right'), 'info');
}

let listenersBound = false;
function attachListeners() {
  roomRef.on('value', (snap) => {
    const r = snap.val(); if (!r) return;
    room = r;
    handleStatusTransition(r);
    render(r);
    handleMatchmakingCountdown(r);
    manageRoundTimer(r);
    maybeBot(r);
  });
  playersRef.on('child_added', (snap) => {
    if (snap.key === playerId) return;
    playersMap[snap.key] = snap.val(); renderPlayers();
    shell.toast(`${snap.val().nickname} joined`, 'info'); sounds.playJoin();
  });
  playersRef.on('child_removed', (snap) => {
    const d = snap.val(); delete playersMap[snap.key]; renderPlayers();
    if (d) { shell.toast(`${d.nickname} left`, 'info'); sounds.playLeave(); if (d.seat === 'P1' || d.seat === 'P2') resetForDisconnect(); }
  });
  if (listenersBound) return;
  listenersBound = true;
  watchConnectionState(db, (ok) => { if (!ok) shell.toast('Connection lost — reconnecting…', 'warn'); });
  shell.bindChromeActions({
    onShare: () => { sounds.playClick(); shell.shareRoom(roomRef.key, !!(room && room.priv && room.status === 'waiting')); },
    onSoundToggle: () => { const n = !sounds.enabled; sounds.setEnabled(n); shell.setSoundIcon(n); },
    onLeave: handleLeave
  });
  $('play-again-btn').addEventListener('click', () => {
    sounds.playClick();
    roomRef.transaction((r) => { if (!r) return r; freshScores(r); r.status = 'playing'; return newRound(r); });
  });
}
async function resetForDisconnect() {
  await roomRef.transaction((r) => {
    if (!r) return r;
    freshScores(r); newRound(r); r.status = 'waiting'; r.mode = 'human';
    if (r.players && r.players.bot) delete r.players.bot;
    return r;
  });
}

// ---- answering -------------------------------------------------------------
const other = (s) => (s === 'P1' ? 'P2' : 'P1');
async function solve(seat, round) {
  const tx = await roomRef.transaction((r) => {
    if (!r || r.status !== 'playing' || r.round !== round || r.solvedBy) return;   // too late: nothing changes
    r.scores = r.scores || { P1: 0, P2: 0 };
    r.scores[seat] = (r.scores[seat] || 0) + 1;
    r.solvedBy = seat;
    const lead = r.scores[seat] - (r.scores[other(seat)] || 0);
    if (ROPE ? lead >= WIN : r.scores[seat] >= WIN) { r.status = 'finished'; r.winner = seat; }
    return r;
  });
  if (tx.committed) {
    const r = tx.snapshot.val();
    if (r.status === 'playing') setTimeout(() => advance(round), NEXT_ROUND_DELAY_MS);
  }
  return tx.committed;
}
async function advance(prevRound) {
  await roomRef.transaction((r) => {
    if (!r || r.status !== 'playing' || r.round !== prevRound) return;
    return newRound(r);
  });
}
function onAnswer(ok) {
  if (!room || (mySeat !== 'P1' && mySeat !== 'P2')) return;
  if (!ok) { sounds.playError(); return; }
  sounds.playSuccess();
  solve(mySeat, room.round);
}
const live = () => !!room && room.status === 'playing' && !room.solvedBy && (mySeat === 'P1' || mySeat === 'P2');

// the Computer: P1's client answers for it after a while (sometimes it misses)
function maybeBot(r) {
  if (r.mode !== 'bot' || r.status !== 'playing' || r.solvedBy || mySeat !== 'P1') return;
  const key = r.round + ':' + r.roundStartAt;
  if (botKey === key) return;
  botKey = key; clearTimeout(botTimer);
  const ms = BOT_MS[r.diff] || 5000, delay = ms * (0.7 + Math.random() * 0.7);
  botTimer = setTimeout(() => { if (Math.random() < 0.8) solve('P2', r.round); }, delay);
}
async function activateBot() {
  const tx = await roomRef.transaction((r) => {
    if (!r || r.status !== 'waiting') return;
    r.mode = 'bot'; r.status = 'playing'; r.roundStartAt = Date.now();
    r.players = r.players || {};
    r.players.bot = { nickname: 'Computer', seat: 'P2', joinedAt: Date.now() };
    return r;
  });
  if (tx.committed) await lobbyFor(quickMatch).clearIfMatches(roomRef.key);
}
function handleMatchmakingCountdown(r) {
  const alone = mySeat === 'P1' && r.status === 'waiting';
  if (!alone) { stopCountdown(); return; }
  if (r.priv) {   // family room: wait for the family, never the Computer
    stopCountdown();
    shell.waitingBar.textContent = '👨‍👩‍👧 Family room ' + roomRef.key + ': on the other phone open this game, tap “Have a friend’s room code?” and type ' + roomRef.key + ' (or send the link with 🔗).';
    shell.waitingBar.classList.remove('hidden');
    return;
  }
  if (matchmakingInterval) return;
  matchmakingSecondsLeft = window.kqBotWaitSeconds ? kqBotWaitSeconds() : MATCH_WAIT_SECONDS;   // admin: App settings -> Multiplayer
  shell.showWaitingCountdown(matchmakingSecondsLeft);
  matchmakingInterval = setInterval(() => {
    if (window.kqInvited) { shell.showWaitingFriend(); return; }   // a friend was invited: no Computer
    matchmakingSecondsLeft -= 1;
    if (matchmakingSecondsLeft <= 0) { stopCountdown(); activateBot(); return; }
    shell.showWaitingCountdown(matchmakingSecondsLeft);
  }, 1000);
}
function stopCountdown() { if (matchmakingInterval) { clearInterval(matchmakingInterval); matchmakingInterval = null; } shell.hideWaitingCountdown(); }

function manageRoundTimer(r) {
  clearInterval(roundTimer);
  const fill = $('timer-fill');
  if (r.status !== 'playing' || r.solvedBy) { fill.style.width = r.solvedBy ? fill.style.width : '100%'; return; }
  const tick = () => {
    const left = Math.max(0, ROUND_SECONDS - (Date.now() - (r.roundStartAt || Date.now())) / 1000);
    fill.style.width = (left / ROUND_SECONDS * 100) + '%';
    fill.classList.toggle('low', left < 4);
    if (left <= 0 && timeoutFired !== r.round) { timeoutFired = r.round; advance(r.round); }
  };
  tick(); roundTimer = setInterval(tick, 250);
}

function handleStatusTransition(r) {
  if (lastStatus === r.status) return;
  const prev = lastStatus; lastStatus = r.status;
  if (prev === null) return;
  if (r.status === 'finished') {
    try { onMultiplayerGameComplete(); } catch (e) {}
    if (mySeat === r.winner) sounds.playWin(); else if (mySeat !== 'spectator') sounds.playLose();
    try { if (window.KQ && KQ.addResult) KQ.addResult('multi', GAME_ID, mySeat, r.winner); } catch (e) {}
  }
}
async function handleLeave() {
  stopCountdown(); clearTimeout(botTimer); botKey = null; clearInterval(roundTimer); timeoutFired = null;
  if (selfRef) { selfRef.onDisconnect().cancel(); await selfRef.remove(); }
  if (roomRef) roomRef.off(); if (playersRef) playersRef.off();
  playersMap = {}; lastStatus = null; roomRef = null; room = null; panel = null; lastRound = -1;
  $('md-area').innerHTML = '';
  shell.showLandingScreen(); step(3);
}

// ---- drawing ---------------------------------------------------------------
function nameOf(seat) {
  for (const [id, p] of Object.entries(playersMap)) if (p.seat === seat) return id === playerId ? 'You' : p.nickname;
  return seat === 'P2' && room && room.mode === 'bot' ? 'Computer' : seat;
}
function render(r) {
  const area = $('md-area');
  if (!panel) {
    area.style.background = def.bg || 'radial-gradient(circle at 50% 30%,#fde68a,#f59e0b 45%,#c2410c)';
    area.innerHTML = '<div class="md-panel"></div>';
    panel = (def.panel || MK.panel)(area.firstChild, { live, ctx: ctxOf(r), onAnswer });
  }
  if (lastRound !== r.round && r.item) { lastRound = r.round; panel.ask(r.item); }
  area.classList.toggle('wait', r.status !== 'playing');
  let got = area.querySelector('.md-got');
  if (r.solvedBy && r.status === 'playing') {
    if (!got) { got = document.createElement('div'); got.className = 'md-got'; area.appendChild(got); }
    got.textContent = r.solvedBy === mySeat ? '✅ You got it!' : '⚡ ' + nameOf(r.solvedBy) + ' got it first!';
  } else if (got) got.remove();

  const s = r.scores || { P1: 0, P2: 0 };
  $('score-p1').textContent = s.P1 || 0; $('score-p2').textContent = s.P2 || 0;
  drawTrack(s);
  let text = '';
  if (r.status === 'waiting') text = 'Waiting for an opponent to join…';
  else if (r.status === 'playing') text = r.solvedBy ? 'Next one coming…' : (def.unit ? 'Finish it first!' : 'Answer as fast as you can!');
  else if (r.status === 'finished') text = mySeat === r.winner ? 'You win! 🎉' : mySeat === 'spectator' ? nameOf(r.winner) + ' wins!' : 'You lost this time — play again?';
  $('status-bar').textContent = text;
  $('status-bar').className = 'status-bar ' + (r.status === 'finished' ? (mySeat === r.winner ? 'status-won' : 'status-lost') : '');
  $('play-again-btn').classList.toggle('hidden', r.status !== 'finished');
}
function drawTrack(s) {
  const t = $('md-track');
  if (!ROPE && !RACE) return;
  t.classList.remove('hidden');
  if (ROPE) {
    const lead = (s.P2 || 0) - (s.P1 || 0), x = 50 + Math.max(-1, Math.min(1, lead / WIN)) * 42;
    if (!t.firstChild) t.innerHTML = '<div class="md-line l" style="left:8%"></div><div class="md-line r" style="left:92%"></div><div class="md-rope"></div><div class="md-knot"></div>';
    t.querySelector('.md-knot').style.left = x + '%';
  } else {
    if (!t.firstChild) t.innerHTML = ['P1', 'P2'].map((p, i) => '<div class="md-lane"><img src="' + emojiFile(i ? (def.racers || ['🚗', '🚙'])[1] : (def.racers || ['🚗', '🚙'])[0]) + '" alt=""><span class="fin">🏁</span></div>').join('');
    t.querySelectorAll('.md-lane img').forEach((img, i) => { img.style.left = (6 + Math.min(1, (s[i ? 'P2' : 'P1'] || 0) / WIN) * 82) + '%'; });
  }
}
function renderPlayers() {
  let p1 = '--', p2 = '--', watching = 0;
  for (const [id, p] of Object.entries(playersMap)) {
    const label = id === playerId ? `${p.nickname} (you)` : p.nickname;
    if (p.seat === 'P1') p1 = label; else if (p.seat === 'P2') p2 = label; else watching++;
  }
  $('name-p1').textContent = p1; $('name-p2').textContent = p2;
  $('spectator-count').textContent = watching > 0 ? `👀 ${watching} watching` : '';
}

shell.bindLandingActions({ onPlay: handlePlay, onJoinCode: handleJoinCode });
// tests: one right move in my play area
window.MD_TEST = () => { const el = $('md-area').firstChild; if (!el || !live()) return; if (el.mkTest) el.mkTest(); else { const b = [...el.querySelectorAll('.mk-o')].find((x) => String(x.dataset.v) === String(el.mkItem.a)); if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } };

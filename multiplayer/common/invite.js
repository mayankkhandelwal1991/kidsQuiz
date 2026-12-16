/**
 * common/invite.js
 * -----------------------------------------------------------------------
 * Playing with a friend you invite, the same in every game:
 *   - the waiting bar has a "📤 Invite a friend" button;
 *   - after inviting, no Computer joins (window.kqInvited stops each game's
 *     countdown), no stranger is paired into the room, and our seat is kept
 *     while we are away in WhatsApp;
 *   - the friend's link (?room=CODE) shows one big "Join your friend" button.
 * Sending goes through games/kq-share.js (grown-up question, phone's share menu).
 * -----------------------------------------------------------------------
 */
const tr = (s) => { try { return (window.KQI18n && window.KQI18n.t(s)) || s; } catch (e) { return s; } };
const linkRoom = () => (new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);

/** Send the room link. waiting = the second seat is still free. */
export function inviteFriend(title, roomCode, waiting) {
  const u = new URL(location.href); u.hash = '';
  ['kqtv', 'room'].forEach((k) => u.searchParams.delete(k));
  if (waiting) { u.searchParams.set('room', roomCode); window.kqInvited = true; }   // stops the countdown already while the grown-up answers
  const go = () => {
    if (waiting) {
      if (window.kqHoldSeat) window.kqHoldSeat();
      if (window.kqLeaveLobby) window.kqLeaveLobby(roomCode);
    }
    try { window.KQEvents.log('challenge_sent', 'challenge-friends'); } catch (e) {}
    window.KQShare.send('🤝 ' + title + '\n' + tr(waiting ? 'Your friend is waiting for you!' : 'Play with me!') + ' ' + tr('Free, no sign-in') + ' 👇\n' + u, null);
  };
  if (window.KQShare) window.KQShare.gate(go);
}

/** The line above the board while we wait. mode 'count' (seconds left) or 'friend'. */
export function waitingBar(bar, mode, seconds, onInvite) {
  if (bar.dataset.mode !== mode || !bar.firstChild) {
    bar.dataset.mode = mode; bar.textContent = '';
    const txt = document.createElement('div'); txt.className = 'wtxt'; bar.appendChild(txt);
    const btn = (label, bg, fn) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.style.cssText = 'margin:6px 4px 2px;border:none;border-radius:999px;padding:10px 18px;min-height:44px;font:800 16px "Baloo 2",system-ui,sans-serif;color:#fff;cursor:pointer;background:' + bg;
      b.addEventListener('click', fn); bar.appendChild(b);
    };
    btn('📤 ' + tr(mode === 'friend' ? 'Send again' : 'Invite a friend'), '#7c3aed', onInvite);
    if (mode === 'friend') btn('🤖 ' + tr('Play with the Computer'), '#0ea5e9', () => { window.kqInvited = false; });
  }
  const text = mode === 'friend' ? '🤝 ' + tr('Waiting for your friend…') : `No opponent yet — the Computer plays in ${seconds}s…`;
  if (bar.firstChild.textContent !== text) bar.firstChild.textContent = text;
  bar.classList.remove('hidden');
}

/** Opened from a friend's link: one big button. Returns the room code or ''. */
export function friendLanding(playBtn) {
  const code = linkRoom(); if (!code) return '';
  playBtn.textContent = '🤝 ' + tr('Join your friend');
  const note = document.querySelector('.landing-footnote'); if (note) note.textContent = tr('Your friend is waiting for you!');
  const adv = document.getElementById('advanced-toggle'); if (adv) adv.classList.add('hidden');
  const pan = document.getElementById('advanced-panel'); if (pan) pan.classList.add('hidden');
  try { window.KQEvents.log('challenge_open', 'challenge-friends'); } catch (e) {}
  return code;
}

/**
 * Our seat is removed the moment the connection drops, but not while we wait for an
 * invited friend: the phone may drop the connection while WhatsApp is open. Back to
 * normal as soon as the friend is here and we are looking at the game.
 */
export function presence(selfRef) {
  let held = false, seats = null;
  window.kqInvited = false;
  selfRef.onDisconnect().remove();
  const check = () => {
    if (!held || !seats) return;
    if (!seats[selfRef.key]) { held = false; return; }   // we left the room
    if (document.visibilityState === 'visible' && Object.keys(seats).filter((k) => k !== 'bot').length > 1) { held = false; selfRef.onDisconnect().remove(); }
  };
  window.kqHoldSeat = () => {
    if (held) return;
    held = true; selfRef.onDisconnect().cancel();
    selfRef.parent.on('value', (s) => { seats = s.val(); check(); });
  };
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pagehide', () => { if (held) selfRef.remove(); });   // closed or left the page
}

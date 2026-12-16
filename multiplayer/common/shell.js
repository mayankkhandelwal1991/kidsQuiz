/**
 * common/shell.js
 * -----------------------------------------------------------------------
 * Every game's index.html includes the same landing screen and in-game
 * "chrome" markup (topbar, share/sound/leave buttons, toast container,
 * waiting-for-opponent bar) with the same element ids. This class wires
 * all of that up once so each game's own app.js only has to deal with
 * its actual gameplay UI.
 * -----------------------------------------------------------------------
 */

import { loadSavedNickname, saveNickname, useKnownName } from './utils.js';
import { keepFieldsVisible } from './keyboard.js';
import { inviteFriend, waitingBar, friendLanding } from './invite.js';

keepFieldsVisible();   // the phone keyboard must not cover the nickname / room code box

export class GameShell {
  constructor({ gameTitle }) {
    this.gameTitle = gameTitle;

    this.landing = document.getElementById('landing-screen');
    this.nicknameInput = document.getElementById('nickname-input');
    this.playBtn = document.getElementById('play-btn');
    this.landingError = document.getElementById('landing-error');

    this.advancedToggle = document.getElementById('advanced-toggle');
    this.advancedPanel = document.getElementById('advanced-panel');
    this.roomCodeInput = document.getElementById('roomcode-input');
    this.joinRoomBtn = document.getElementById('join-room-btn');

    this.gameScreen = document.getElementById('game-screen');
    this.shareRoomBtn = document.getElementById('share-room-btn');
    this.soundToggleBtn = document.getElementById('sound-toggle-btn');
    this.leaveRoomBtn = document.getElementById('leave-room-btn');
    this.hudRoomCode = document.getElementById('hud-room-code');

    this.waitingBar = document.getElementById('waiting-bar');
    this.toastContainer = document.getElementById('toast-container');
    this._addMultiplayerHubNavigation();
    this._addSettingsMenu();

    // Use the name the kid already gave the app (Google sign-in / quiz / earlier game);
    // only ask for a nickname when we have none.
    if (this.nicknameInput) {
      this.nicknameInput.value = loadSavedNickname();
      useKnownName(this.nicknameInput);
    }

    this._checkUrlRoomParam();
  }

  _addMultiplayerHubNavigation() {
    const goToHub = () => { window.location.href = '../index.html'; };

    const landingCard = this.landing.querySelector('.landing-card');
    if (landingCard) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'multiplayer-hub-btn';
      button.textContent = '← All Multiplayer Games';
      button.addEventListener('click', goToHub);
      landingCard.appendChild(button);
    }

    const chromeButtons = document.querySelector('.chrome-buttons');
    if (chromeButtons) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'icon-btn multiplayer-hub-icon';
      button.title = 'All Multiplayer Games';
      button.setAttribute('aria-label', 'All Multiplayer Games');
      button.textContent = '←';
      button.addEventListener('click', goToHub);
      chromeButtons.prepend(button);
    }
  }

  _addSettingsMenu() {
    const chromeButtons = document.querySelector('.chrome-buttons');
    if (!chromeButtons) return;

    const settingsButton = document.createElement('button');
    settingsButton.type = 'button';
    settingsButton.className = 'icon-btn settings-btn';
    settingsButton.title = 'Game settings';
    settingsButton.setAttribute('aria-label', 'Game settings');
    settingsButton.textContent = '⚙️';
    chromeButtons.prepend(settingsButton);

    Array.from(chromeButtons.querySelectorAll('.icon-btn:not(.settings-btn)'))
      .forEach((button, index) => {
        button.style.setProperty('--settings-index', index);
        button.addEventListener('click', () => chromeButtons.classList.remove('settings-open'));
      });

    settingsButton.addEventListener('click', (event) => {
      event.stopPropagation();
      chromeButtons.classList.toggle('settings-open');
    });
    document.addEventListener('click', (event) => {
      if (!chromeButtons.contains(event.target)) chromeButtons.classList.remove('settings-open');
    });
  }

  _checkUrlRoomParam() {
    if (!this.roomCodeInput) return;
    const params = new URLSearchParams(location.search);
    const room = params.get('room');
    if (room) this.roomCodeInput.value = room.toUpperCase();
  }

  bindLandingActions({ onPlay, onJoinCode }) {
    // Coins (admin setting): pay to start, or watch a video; free when coins are off.
    const gameId = (location.pathname.split('/').filter(Boolean).slice(-2, -1)[0]) || 'multi';
    const paid = (fn) => { if (window.KQ && KQ.gate) KQ.gate('multi', gameId, fn); else fn(); };
    let friendRoom = friendLanding(this.playBtn);   // a friend's link: Play joins their room (free)
    this.playBtn.addEventListener('click', () => {
      saveNickname(this.nicknameInput.value.trim());
      const name = this.nicknameInput.value;
      if (friendRoom) { const code = friendRoom; friendRoom = ''; this.playBtn.textContent = 'Play'; onJoinCode(name, code); return; }
      paid(() => onPlay(name));
    });
    this.nicknameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.playBtn.click();
    });

    if (this.advancedToggle) {
      this.advancedToggle.addEventListener('click', () => {
        this.advancedPanel.classList.toggle('hidden');
      });
      this.joinRoomBtn.addEventListener('click', () => {
        saveNickname(this.nicknameInput.value.trim());
        const name = this.nicknameInput.value, code = this.roomCodeInput.value;
        paid(() => onJoinCode(name, code));
      });
      this.roomCodeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.joinRoomBtn.click();
      });
    }
  }

  bindChromeActions({ onShare, onSoundToggle, onLeave }) {
    this.shareRoomBtn.addEventListener('click', onShare);
    this.soundToggleBtn.addEventListener('click', onSoundToggle);
    this.leaveRoomBtn.addEventListener('click', () => {
      try { if (window.KQ && KQ.adBreak) KQ.adBreak('quit'); } catch (e) {}
      onLeave();
    });
  }

  showError(message) {
    this.landingError.textContent = message;
    this.landingError.classList.add('visible');
    setTimeout(() => this.landingError.classList.remove('visible'), 3500);
  }

  setBusy(busy) {
    this.playBtn.disabled = busy;
    this.playBtn.classList.toggle('busy', busy);
    if (this.joinRoomBtn) {
      this.joinRoomBtn.disabled = busy;
      this.joinRoomBtn.classList.toggle('busy', busy);
    }
  }

  showGameScreen(roomCode) {
    this.landing.classList.add('fade-out');
    setTimeout(() => this.landing.classList.add('hidden'), 500);
    this.gameScreen.classList.remove('hidden');
    requestAnimationFrame(() => this.gameScreen.classList.add('visible'));
    this.hudRoomCode.textContent = roomCode;
  }

  showLandingScreen() {
    this.gameScreen.classList.add('hidden');
    this.gameScreen.classList.remove('visible');
    this.landing.classList.remove('hidden', 'fade-out');
  }

  setSoundIcon(enabled) {
    this.soundToggleBtn.textContent = enabled ? '🔊' : '🔇';
    this.soundToggleBtn.classList.toggle('muted', !enabled);
  }

  // waiting: the second seat is free (the waiting bar is on the screen, or a family room says so)
  shareRoom(roomCode, waiting) {
    const lobby = document.getElementById('lobby-panel');   // group games: seats are free until the match starts
    inviteFriend(this.gameTitle, roomCode, waiting || window.kqInvited || (lobby && !lobby.classList.contains('hidden')) || !this.waitingBar.classList.contains('hidden'));
  }

  toast(message, kind = 'info') {
    const el = document.createElement('div');
    el.className = `toast toast-${kind}`;
    el.textContent = message;
    this.toastContainer.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 400);
    }, 3000);
  }

  showWaitingCountdown(secondsLeft) {
    waitingBar(this.waitingBar, 'count', secondsLeft, () => this.shareRoomBtn.click());
  }

  showWaitingFriend() { waitingBar(this.waitingBar, 'friend', 0, () => this.shareRoomBtn.click()); }

  hideWaitingCountdown() {
    this.waitingBar.classList.add('hidden');
  }
}

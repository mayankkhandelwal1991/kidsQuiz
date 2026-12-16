/* ============================================================
   INVITE A FAMILY — parents only (For parents, behind the grown-up question).
   One tap sends the app link with the phone's share menu. No code to type and no coins:
   Google Play does not allow rewards for installs (the old invite codes gave 50 coins).
   Families who joined with an old code before 16 Dec 2026 still get the coins they earned (claim).
     Old data: referrals/<CODE>/owner, referrals/<CODE>/uses/<player> — kept, nothing new is written.
   ============================================================ */
(function () {
  'use strict';
  if (window.KQRef) return;
  var BONUS = 50, CAP = 5;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function db() { try { return firebase.database(); } catch (e) { return null; } }
  function ready() { return (window.KQ && KQ.ready) ? KQ.ready : Promise.reject(new Error('offline')); }
  function wallet() { return window.KQCoins && KQCoins.wallet ? KQCoins.wallet() : null; }

  /** Inviting family: collect coins for new uses of our code (up to CAP). */
  function claim(n) {
    var code = ls('kq_ref_code'); if (!code) return;
    var w = wallet(); if (!w) { if ((n || 0) < 20) setTimeout(function () { claim((n || 0) + 1); }, 1000); return; }
    ready().then(function () {
      return db().ref('referrals/' + code + '/uses').once('value').then(function (s) {
        var used = Math.min(CAP, s.numChildren()), had = +(wallet().refClaimed || 0), add = used - had;
        if (add > 0 && KQCoins.tx) {
          KQCoins.tx(add * BONUS, '🎁 ' + add + ' famil' + (add === 1 ? 'y' : 'ies') + ' joined with your code', function (x) { x.refClaimed = used; });
          try { if (KQCoins.toast) KQCoins.toast('🎁 +' + add * BONUS + ' coins: a family joined with your invite code!', true); } catch (e) {}
        }
      });
    }).catch(function () {});
  }

  function open() {
    if (window.KQShare) KQShare.app('family'); else if (typeof shareApp === 'function') shareApp();
  }

  window.KQRef = { open: open, claim: claim };
  setTimeout(function () { claim(0); }, 4000);
})();

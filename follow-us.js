/* ============================================================
   FOLLOW US ON YOUTUBE — KQFollow
   The channel link (@KidsGameQuiz) for grown-ups:
   • a ▶️ button in the home "grown-ups" row and in For parents;
   • a popup on home after the child has finished 3 quizzes/games
     (counted in games/kq-leaderboard.js -> kq_follow_n).

   Google Play Families policy: the popup speaks to grown-ups, the
   link only opens after the grown-up question (kqParentGate), and
   there is no reward for following. YouTube itself is for 13+, so
   it is never offered to the child as something to do alone.
   The popup shows at most twice (again after 7 days if "Not now"),
   never on top of another box, and never again once a grown-up
   opened the channel.
   ============================================================ */
(function () {
  var URL = 'https://www.youtube.com/@KidsGameQuiz?sub_confirmation=1';
  var AFTER = 3, AGAIN_DAYS = 7, MAX_ASKS = 2;
  function num(k) { try { return +(localStorage.getItem(k) || 0); } catch (e) { return 0; } }
  function put(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function ev(name) { try { if (window.KQEvents) KQEvents.log(name, 'youtube'); } catch (e) {} }

  /** Open the channel. Call only behind the grown-up question. */
  function go() {
    put('kq_follow_done', 1); ev('youtube_opened');
    if (typeof kqOpenExternal === 'function') kqOpenExternal(URL);
    else window.open(URL, '_blank');
  }
  /** Button for a child-facing place: grown-up question first. */
  function open() { if (typeof kqParentGate === 'function') kqParentGate(go); }

  function popup() {
    var old = document.getElementById('kqFollowBox'); if (old) old.remove();
    var w = document.createElement('div'); w.id = 'kqFollowBox'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.style.cssText = 'position:fixed;inset:0;z-index:2147483640;background:rgba(15,10,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Baloo 2",system-ui,sans-serif';
    w.innerHTML = '<div style="background:#fff;color:#1e1b4b;border-radius:26px;padding:20px 18px 14px;width:100%;max-width:360px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35)">' +
      '<div style="font-size:44px;line-height:1">👨‍👩‍👧</div>' +
      '<div style="display:inline-block;margin-top:6px;background:#f5f3ff;color:#7c3aed;border-radius:999px;padding:2px 12px;font-size:13px;font-weight:800">For grown-ups</div>' +
      '<h3 style="margin:8px 0 4px;font-size:22px;line-height:1.2">Kids Quiz is on YouTube ▶️</h3>' +
      '<p style="margin:0 0 14px;color:#4b5563;font-weight:700;font-size:15px;line-height:1.4">Short quiz videos and stories to watch <b>with your child</b>. Subscribe to see new ones every week.</p>' +
      '<button type="button" data-k="yes" style="width:100%;min-height:54px;border:none;border-radius:18px;background:#dc2626;color:#fff;font-size:19px;font-weight:800;font-family:inherit;cursor:pointer">▶️ Subscribe on YouTube</button>' +
      '<button type="button" data-k="no" style="margin-top:6px;border:none;background:none;color:#6b7280;font-size:16px;font-weight:700;font-family:inherit;cursor:pointer;padding:10px 16px">Not now</button></div>';
    document.body.appendChild(w);
    ev('youtube_prompt');
    w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]');
      if (!b) { if (e.target === w) w.remove(); return; }
      w.remove();
      if (b.dataset.k === 'yes') open();
    });
  }

  /** Home: show the popup once the child finished AFTER quizzes/games. */
  function maybe() {
    if (num('kq_follow_done') || num('kq_follow_asks') >= MAX_ASKS || num('kq_follow_n') < AFTER) return;
    var last = num('kq_follow_last');
    if (last && Date.now() - last < AGAIN_DAYS * 86400000) return;
    try { if (window.KQRole && KQRole.isTeacher && KQRole.isTeacher()) return; } catch (e) {}
    var calm = 0, n = 0;
    (function wait() {   // not on top of any other box (name, profiles, onboarding, gate…)
      var busy = document.hidden || document.querySelector('[role="dialog"][aria-modal="true"], .kqpf, #kqNameBox, .kqob, .kqgo, .kqgo-bg, .kqc-bg, .kqr-ask, .kqrp, .kqr-pv, #kqRef, #whatsNewModal, .hm-moresheet[aria-hidden="false"]');
      calm = busy ? 0 : calm + 1;
      if (calm < 4) { if (n++ < 120) setTimeout(wait, 500); return; }
      put('kq_follow_asks', num('kq_follow_asks') + 1); put('kq_follow_last', Date.now());
      popup();
    })();
  }

  window.KQFollow = { open: open, go: go, maybe: maybe, url: URL };
})();

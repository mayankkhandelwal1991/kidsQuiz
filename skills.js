/* ============================================================
   SKILLS — one list for the home "Pick a skill" grid and the Activity zone
   (activities/index.html). Each skill fits some classes only:
     r: [from, to] in class rank — LKG 0, UKG 1, Class 1 = 2 … Class 5 = 6
   go: address from the app root. "k_…" = a picture quiz topic (quiz/play.html),
       "…#/r/" gets the class added (rhymes of this class).
   grp: learn · speak · brain · make (Activity zone sections)
   KQSkills.forLevel(lv) -> the skills for that class, in list order
   ============================================================ */
(function () {
  'use strict';
  var ALL = [
    // new (Dec 2026)
    { t: 'Explorer passport', s: 'Collect a stamp everywhere', ic: '1f6c2', go: 'activities/explore.html', a: '#f59e0b', b: '#16a34a', r: [0, 6], grp: 'brain', isNew: 1 },
    { t: 'Fix my mistakes', s: 'Fix wrong answers, win coins', ic: '1fa79', go: 'activities/mistakes.html', a: '#16a34a', b: '#0ea5e9', r: [0, 6], grp: 'brain', isNew: 1 },
    { t: 'Maths Lab', s: 'Tables, √, speed tricks', ic: '1f9ee', go: 'activities/maths.html', a: '#f59e0b', b: '#7c3aed', r: [0, 6], grp: 'learn', isNew: 1 },
    { t: 'Fast Maths', s: 'Quick mental maths', ic: '26a1', go: 'activities/fastmath.html', a: '#f97316', b: '#ef4444', r: [0, 6], grp: 'brain', isNew: 1 },
    { t: 'Speak English', s: 'Listen & talk', ic: '1f5e3', go: 'activities/speak.html', a: '#0ea5e9', b: '#6366f1', r: [0, 6], grp: 'speak', isNew: 1 },
    { t: 'Memory', s: 'Remember more', ic: '1f9e0', go: 'activities/brain.html#memory', a: '#ec4899', b: '#a855f7', r: [0, 6], grp: 'brain', isNew: 1 },
    { t: 'Mind Gym', s: 'Think smart', ic: '1f9e9', go: 'activities/brain.html#mind', a: '#14b8a6', b: '#6366f1', r: [0, 6], grp: 'brain', isNew: 1 },
    { t: 'Computer', s: 'Learn & type', ic: '1f4bb', go: 'activities/computer.html', a: '#0284c7', b: '#7c3aed', r: [0, 6], grp: 'learn', isNew: 1 },
    { t: 'Game Maker', s: 'Design a game', ic: '1f3ae', go: 'activities/gamemaker.html', a: '#a855f7', b: '#ec4899', r: [1, 6], grp: 'make', isNew: 1 },
    { t: 'ABC Stories', s: 'A to Z tales', ic: '1f524', go: 'stories/index.html#/g/abc', a: '#f59e0b', b: '#ec4899', r: [0, 2], grp: 'speak', isNew: 1 },
    { t: 'Lesson Stories', s: 'From your syllabus', ic: '1f4d8', go: 'stories/index.html#/g/lesson', a: '#16a34a', b: '#0ea5e9', r: [0, 6], grp: 'learn', isNew: 1 },
    { t: 'Activities', s: 'Everything fun', ic: '1f3af', go: 'activities/index.html', a: '#7c3aed', b: '#f59e0b', r: [0, 6], grp: '', isNew: 1 },
    { t: 'First Words', s: 'Listen and learn', ic: '1f310', go: 'activities/words.html', a: '#0ea5e9', b: '#22c55e', r: [0, 2], grp: 'learn', isNew: 1 },
    // learning
    { t: 'Stories', s: 'Read along', ic: '1f4d6', go: 'stories/index.html', a: '#f97316', b: '#ec4899', r: [0, 6], grp: 'speak' },
    { t: 'Rhymes', s: 'Sing along', ic: '1f3b5', go: 'stories/index.html#/r/', a: '#db2777', b: '#a855f7', r: [0, 4], grp: 'speak' },
    { t: 'ABC', s: 'Letters', ic: '1f524', go: 'k_abc', a: '#8b5cf6', b: '#a78bfa', r: [0, 1], grp: 'learn' },
    { t: 'Phonics', s: 'Sounds', ic: '1f50a', go: 'k_phonics', a: '#0d9488', b: '#2dd4bf', r: [0, 2], grp: 'learn' },
    { t: 'Tracing', s: 'Write A–Z', ic: '270f', go: 'games/word/tracing.html', a: '#7c3aed', b: '#ec4899', r: [0, 2], grp: 'learn' },
    { t: 'Read', s: 'Sight words', ic: '1f4da', go: 'activities/read.html#go', a: '#0ea5e9', b: '#6366f1', r: [0, 3], grp: 'speak' },
    { t: 'Counting', s: '1 to 20', ic: '1f522', go: 'k_count', a: '#f97316', b: '#fb923c', r: [0, 2], grp: 'learn' },
    { t: 'Colours', s: 'Rainbow', ic: '1f3a8', go: 'k_colours', a: '#ec4899', b: '#f472b6', r: [0, 1], grp: 'learn' },
    { t: 'Shapes', s: 'Circle…', ic: '1f53a', go: 'k_shapes', a: '#14b8a6', b: '#2dd4bf', r: [0, 2], grp: 'learn' },
    { t: 'Tables', s: '2 to 20', ic: '2716', go: 'games/brain/times_tables.html', a: '#ea580c', b: '#facc15', r: [3, 6], grp: 'learn' },
    { t: 'Spelling', s: 'Spell it', ic: '1f41d', go: 'games/word/spelling_bee.html', a: '#eab308', b: '#f59e0b', r: [2, 6], grp: 'learn' },
    { t: 'Maths', s: '+ − × ÷', ic: '2795', go: 'learn.html#math', a: '#f59e0b', b: '#ef4444', r: [2, 6], grp: 'learn' },
    { t: 'Science', s: 'Facts', ic: '1f52c', go: 'learn.html#science', a: '#16a34a', b: '#0d9488', r: [2, 6], grp: 'learn' },
    { t: 'Brain', s: 'Puzzles', ic: '1f9e0', go: 'learn.html#brain', a: '#6366f1', b: '#8b5cf6', r: [2, 6], grp: 'brain' },
    { t: 'Typing', s: 'Type fast', ic: '2328', go: 'games/brain/typing_speed.html', a: '#334155', b: '#6366f1', r: [4, 6], grp: 'make' },
    { t: 'Create', s: 'Colour & music', ic: '1f3a8', go: 'activities/create.html', a: '#ec4899', b: '#f59e0b', r: [0, 6], grp: 'make' },
    { t: 'Move', s: 'Animal moves', ic: '1f438', go: 'activities/move.html', a: '#22c55e', b: '#14b8a6', r: [0, 4], grp: 'make' },
  ];
  function rank(l) { l = parseInt(l, 10); if (isNaN(l)) l = 1; return l === 0 ? 0 : l === -1 ? 1 : Math.min(6, l + 1); }
  // Android TV: a skill can be left out with KQTV.hidden (none now: tracing and colouring get the remote pointer)
  function tvOff(k) { return !!(window.KQTV && KQTV.hidden(k.go)); }
  function forLevel(lv) { var r = rank(lv); return ALL.filter(function (k) { return r >= k.r[0] && r <= k.r[1] && !tvOff(k); }); }
  // the address of a skill for this class (from the app root)
  function href(k, lv) {
    lv = parseInt(lv, 10); if (isNaN(lv)) lv = 1;
    if (/^k_/.test(k.go)) return 'quiz/play.html#/c/' + (lv === 0 || lv === -1 ? lv : 0) + '/' + k.go;
    if (/#\/r\/$/.test(k.go)) return k.go + lv;
    return k.go;
  }
  window.KQSkills = { ALL: ALL, rank: rank, forLevel: forLevel, href: href };
})();

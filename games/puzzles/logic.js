/* Brain Logic: think it through.
   LKG–UKG: biggest / smallest, what comes next in the day, who is in the middle.
   Class 1–2: who is tallest (2 clues), tomorrow / yesterday.
   Class 3–5: order 4–5 friends from clues, day and month puzzles, clock and age puzzles. */
(function () {
  var BIG = ['🐜', '🐭', '🐱', '🐶', '🐷', '🐴', '🦒', '🐘', '🐳'];   // small → big
  var DAY = ['🌅', '☀️', '🌇', '🌙'];
  var DAYW = ['Morning', 'Afternoon', 'Evening', 'Night'];
  var GROW = [['🌱', '🌿', '🌳'], ['🥚', '🐣', '🐔'], ['🥚', '🐛', '🦋'], ['👶', '🧒', '🧑']];
  var NAMES = ['Ria', 'Sam', 'Ali', 'Meera', 'Kabir', 'Zoya', 'Arjun', 'Tara', 'Dev', 'Anu', 'Ishaan', 'Neha'];
  var KIDS = ['👧', '👦', '🧒', '👩', '🧑'];
  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var ADJ = [['taller', 'shorter', 'tallest', 'shortest'], ['older', 'younger', 'oldest', 'youngest'], ['faster', 'slower', 'fastest', 'slowest'], ['heavier', 'lighter', 'heaviest', 'lightest']];

  function biggest(c) {   // no giraffe here: it is taller than an elephant but not bigger
    var span = c.cls === 0 ? 3 : 4, pick = c.shuffle([0, 1, 2, 3, 4, 5, 7, 8]).slice(0, span).sort(function (a, b) { return a - b; });
    var big = c.rnd() < 0.6, ans = BIG[big ? pick[pick.length - 1] : pick[0]];
    var opts = c.shuffle(pick.map(function (i) { return BIG[i]; }));
    return { show: '🤔', ask: big ? 'Which animal is the biggest?' : 'Which animal is the smallest?', options: opts, answer: ans,
      why: 'From small to big: ' + pick.map(function (i) { return BIG[i]; }).join(' ') };
  }
  function nextInDay(c) {
    var i = c.int(0, 2), ans = DAY[i + 1];
    return { show: DAY.slice(0, i + 1).join(' ') + ' <span class="op">→</span> <span class="q">?</span>', ask: 'What comes next in the day?', options: c.shuffle(DAY.slice()), answer: ans,
      why: DAYW.join(' → ') + '.' };
  }
  function growUp(c) {
    var g = c.pick(GROW), ans = g[2];
    return { show: g[0] + ' <span class="op">→</span> ' + g[1] + ' <span class="op">→</span> <span class="q">?</span>', ask: 'What does it grow into?',
      options: PZ.choices(c, ans, [g[0], g[1]].concat(GROW.filter(function (x) { return x !== g; }).map(function (x) { return x[2]; })), 3), answer: ans, why: g.join(' → ') };
  }
  function middle(c) {
    var row = c.shuffle(BIG.slice(0, 7)).slice(0, c.cls === 0 ? 3 : 5), which = c.cls === 0 ? 'middle' : c.pick(['middle', 'first', 'last', 'second']);
    var at = { middle: Math.floor(row.length / 2), first: 0, last: row.length - 1, second: 1 }[which];
    return { show: row.join(' '), ask: which === 'middle' ? 'Who is in the middle?' : 'Who is ' + which + ' in the line? (Start from the left.)', options: PZ.choices(c, row[at], row, 4), answer: row[at],
      why: row[at] + ' is ' + which + '.' };
  }
  function order(c, n, flipSome, askPos) {
    var names = c.shuffle(NAMES).slice(0, n), a = c.pick(ADJ), q;
    // names[0] is the most (tallest…), names[n-1] the least
    var clues = [];
    for (var i = 0; i < n - 1; i++) {
      if (flipSome && c.rnd() < 0.45) clues.push(names[i + 1] + ' is ' + a[1] + ' than ' + names[i] + '.');
      else clues.push(names[i] + ' is ' + a[0] + ' than ' + names[i + 1] + '.');
    }
    clues = c.shuffle(clues);
    var most = c.rnd() < 0.5, ans, ask;
    if (askPos && n >= 4 && c.rnd() < 0.5) { var p = c.int(1, n - 2); ans = names[p]; ask = 'Who is number ' + (p + 1) + ' from the ' + a[2] + '?'; }
    // typed answers need the names in view: they are all in the clues
    else { ans = most ? names[0] : names[n - 1]; ask = 'Who is the ' + (most ? a[2] : a[3]) + '?'; }
    q = '<span class="xs">' + clues.map(PZ.esc).join('<br>') + '</span>';
    return { show: q, ask: ask, say: clues.join(' ') + ' ' + ask, options: PZ.choices(c, ans, names, 4),
      answer: ans, why: 'From ' + a[2] + ' to ' + a[3] + ': ' + names.join(', ') + '.' };
  }
  function dayPuzzle(c, hard) {
    var t = c.int(0, 6), ask, ans, steps;
    if (!hard) {
      var fwd = c.rnd() < 0.6; ans = DAYS[(t + (fwd ? 1 : 6)) % 7];
      ask = 'Today is ' + DAYS[t] + '. What day ' + (fwd ? 'will tomorrow be' : 'was yesterday') + '?';
      return { show: '📅', ask: ask, options: PZ.choices(c, ans, DAYS, 4), answer: ans, why: DAYS.join(' → ') };
    }
    var kind = c.int(0, 2);
    if (kind === 0) { steps = c.int(2, 10); ans = DAYS[(t + steps) % 7]; ask = 'Today is ' + DAYS[t] + '. What day will it be in ' + steps + ' days?'; }
    else if (kind === 1) { ans = DAYS[(t + 2) % 7]; ask = 'Yesterday was ' + DAYS[t] + '. What day is tomorrow?'; }
    else { steps = c.int(2, 5); ans = DAYS[(t - steps + 7) % 7]; ask = 'Today is ' + DAYS[t] + '. What day was it ' + steps + ' days ago?'; }
    return { show: '📅', ask: ask, options: PZ.choices(c, ans, DAYS, 4), answer: ans, why: 'Count on (or back) through the week: ' + DAYS.join(', ') + '.' };
  }
  function monthPuzzle(c) {
    var m = c.int(0, 11), s = c.int(2, 9), back = c.rnd() < 0.4, ans = MONTHS[(m + (back ? -s : s) + 12) % 12];
    return { show: '🗓️', ask: back ? 'Which month comes ' + s + ' months before ' + MONTHS[m] + '?' : 'Which month comes ' + s + ' months after ' + MONTHS[m] + '?',
      options: PZ.choices(c, ans, MONTHS, 4), answer: ans, why: 'Count ' + s + ' months ' + (back ? 'back' : 'on') + ' from ' + MONTHS[m] + ': ' + ans + '.' };
  }
  function clock(c) {
    var h = c.int(1, 12), s = c.int(2, 5), back = c.cls >= 5 && c.rnd() < 0.4;
    var to = ((h - 1 + (back ? -s : s)) % 12 + 12) % 12 + 1;
    return { show: '🕰️', ask: 'It is ' + h + ' o\'clock. What time ' + (back ? 'was it ' + s + ' hours ago' : 'will it be in ' + s + ' hours') + '?',
      options: PZ.choices(c, to + ' o\'clock', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (x) { return x + ' o\'clock'; }), 4), answer: to + ' o\'clock',
      why: 'Count ' + s + ' hours ' + (back ? 'back' : 'on') + ' from ' + h + ': ' + to + ' o\'clock.' };
  }
  function age(c) {
    var n = c.shuffle(NAMES), a = c.int(5, 10), diff = c.int(2, 6), later = c.int(1, 5), older = c.rnd() < 0.5;
    var b = older ? a + diff : a - diff; if (b < 1) { b = a + diff; older = true; }
    var ans = b + later;
    return { show: '🎂', ask: n[0] + ' is ' + a + ' years old. ' + n[1] + ' is ' + diff + ' years ' + (older ? 'older' : 'younger') + ' than ' + n[0] + '. How old will ' + n[1] + ' be in ' + later + ' years?',
      options: PZ.choices(c, ans, [b, ans + 1, ans - 1, a + later, ans + diff, ans - diff].filter(function (x) { return x > 0; }), 4), answer: String(ans),
      why: n[1] + ' is ' + b + ' now (' + a + (older ? ' + ' : ' − ') + diff + '), so in ' + later + ' years: ' + b + ' + ' + later + ' = ' + ans + '.' };
  }
  function legs(c) {   // animals and legs
    var h = c.int(1, 5), d = c.int(1, 4), ans = h * 2 + d * 4;
    return { show: Array(h + 1).join('🐔') + ' ' + Array(d + 1).join('🐶'), ask: 'Hens have 2 legs, dogs have 4. How many legs in all?', options: PZ.choices(c, ans, [ans + 2, ans - 2, ans + 4, h + d, ans + 1], 4), answer: String(ans),
      why: h + ' × 2 + ' + d + ' × 4 = ' + ans + '.' };
  }

  PZ.start({
    id: 'logic', title: 'Brain Logic', icon: '🧠', levels: 15, perLevel: 5,
    how: 'Think step by step! Little ones find the biggest and what comes next; older children order friends from clues and solve day, clock and age puzzles.',
    make: function (c) {
      var k = c.cls, n = c.n, d = c.d;
      if (k === 0) return [biggest, nextInDay, growUp, middle, biggest][n](c);
      if (k === 1) return [biggest, middle, growUp, nextInDay, d < 0.5 ? middle : legs][n](c);
      if (k === 2) return n < 2 ? order(c, 3, false, false) : n === 2 ? dayPuzzle(c, false) : n === 3 ? legs(c) : middle(c);
      if (k === 3) return n < 2 ? order(c, d < 0.5 ? 3 : 4, false, false) : n === 2 ? dayPuzzle(c, d > 0.5) : n === 3 ? clock(c) : legs(c);
      if (k === 4) return n < 2 ? order(c, 4, d > 0.4, d > 0.4) : n === 2 ? dayPuzzle(c, true) : n === 3 ? monthPuzzle(c) : clock(c);
      if (k === 5) return n < 2 ? order(c, d < 0.5 ? 4 : 5, true, true) : n === 2 ? dayPuzzle(c, true) : n === 3 ? age(c) : monthPuzzle(c);
      return n < 2 ? order(c, 5, true, true) : n === 2 ? age(c) : n === 3 ? dayPuzzle(c, true) : c.pick([monthPuzzle, clock, legs])(c);
    }
  });
})();

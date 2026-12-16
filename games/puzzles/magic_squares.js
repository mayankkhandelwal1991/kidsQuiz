/* Number Bonds & Magic Squares.
   LKG–Class 1: number bonds (the two parts make the whole) up to 5, 10, 20.
   Class 2: bonds to 100 and the first magic squares. Class 3–5: magic squares
   with bigger numbers and more cells hidden (every row, column and diagonal adds up the same). */
(function () {
  var LOSHU = [8, 1, 6, 3, 5, 7, 4, 9, 2];
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  function turn(g) { return [g[6], g[3], g[0], g[7], g[4], g[1], g[8], g[5], g[2]]; }
  function flip(g) { return [g[2], g[1], g[0], g[5], g[4], g[3], g[8], g[7], g[6]]; }
  function near(a) { return [a + 1, a - 1, a + 2, a - 2, a + 10, a - 10, a + 5].filter(function (x) { return x >= 0 && x !== a; }); }

  function bond(c, max, lo) {
    var whole = c.int(lo || 2, max), part = c.int(0, whole), other = whole - part;
    var askWhole = c.cls >= 2 && c.rnd() < 0.35;
    var cell = function (v, top, q) { return '<span class="' + (top ? 'top ' : '') + (q ? 'q' : '') + '">' + (q ? '?' : v) + '</span>'; };
    var show = '<div class="pz-bond">' + cell(whole, true, askWhole) + '<i><b class="bl"></b><b class="br"></b></i>' + cell(part, false, false) + cell(other, false, !askWhole) + '</div>';
    var ans = askWhole ? whole : other;
    return { show: show, ask: askWhole ? 'The two parts make the whole. What is the whole?' : 'The two parts make the top number. What is the missing part?',
      options: PZ.choices(c, ans, near(ans), c.cls <= 1 ? 3 : 4), answer: String(ans),
      why: part + ' + ' + other + ' = ' + whole + '.' };
  }

  function tens(c) {   // bonds to 100
    var a = c.int(1, 9) * 10, b = 100 - a;
    if (c.rnd() < 0.5) { a = c.int(1, 19) * 5; b = 100 - a; }
    return { show: '<div class="pz-eq"><div>' + a + ' <span class="op">+</span> <span class="q">?</span> <span class="op">=</span> 100</div></div>', ask: 'What makes 100?',
      options: PZ.choices(c, b, near(b).concat([b + 10, b - 5]), 4), answer: String(b), why: a + ' + ' + b + ' = 100.' };
  }

  function magic(c, hideMore, base, step) {
    var g = LOSHU.slice(), t = c.int(0, 3); while (t--) g = turn(g); if (c.rnd() < 0.5) g = flip(g);
    g = g.map(function (v) { return base + step * (v - 1); });
    var sum = g[0] + g[1] + g[2];
    var target = c.int(0, 8), hidden = [target], tries = 0;
    while (hidden.length < hideMore + 1 && tries++ < 40) {
      var h = c.int(0, 8); if (hidden.indexOf(h) >= 0) continue;
      var test = hidden.concat([h]);
      // the asked cell must still sit in a line where it is the only hidden cell
      var ok = LINES.some(function (L) { return L.indexOf(target) >= 0 && L.every(function (i) { return i === target || test.indexOf(i) < 0; }); });
      if (ok) hidden = test;
    }
    var line = LINES.filter(function (L) { return L.indexOf(target) >= 0 && L.every(function (i) { return i === target || hidden.indexOf(i) < 0; }); })[0];
    var others = line.filter(function (i) { return i !== target; });
    var full = LINES.filter(function (L) { return L.every(function (i) { return hidden.indexOf(i) < 0; }); })[0];
    var showSum = c.cls <= 4 || c.n % 2 === 0 || !full;   // no full line to add up: the sum has to be told
    var cells = g.map(function (v, i) { return i === target ? '<span class="q">?</span>' : hidden.indexOf(i) >= 0 ? '<span style="background:#ede9fe;color:#c4b5fd">·</span>' : '<span>' + v + '</span>'; });
    var show = '<div><div class="pz-grid" style="grid-template-columns:repeat(3,54px)">' + cells.join('') + '</div>' +
      (showSum ? '<div class="sm" style="margin-top:6px">Every line adds up to ' + sum + '</div>' : '') + '</div>';
    var ans = g[target];
    return { show: show, ask: showSum ? 'Rows, columns and diagonals all add up to ' + sum + '. What is “?”' : 'Every row, column and diagonal adds up to the same number. What is “?”',
      options: PZ.choices(c, ans, near(ans).concat([ans + step, ans - step]), 4), answer: String(ans),
      why: (showSum ? '' : 'A full line: ' + (full ? full.map(function (i) { return g[i]; }).join(' + ') + ' = ' + sum : 'the sum is 3 × the middle = ' + sum) + '. ') +
        sum + ' − ' + others.map(function (i) { return g[i]; }).join(' − ') + ' = ' + ans + '.' };
  }

  PZ.start({
    id: 'magic_squares', title: 'Number Bonds & Magic Squares', icon: '✨', levels: 15, perLevel: 5,
    how: 'Little ones find the missing part of a number bond. From Class 2, fill the magic square: every row, column and diagonal adds up to the same number.',
    make: function (c) {
      var d = c.d, k = c.cls;
      if (k === 0) return bond(c, d < 0.5 ? 5 : 6, 2);
      if (k === 1) return bond(c, d < 0.4 ? 6 : 10, 3);
      if (k === 2) return bond(c, d < 0.4 ? 10 : 20, 5);
      if (k === 3) return c.n < 2 ? tens(c) : magic(c, 0, 1, 1);
      if (k === 4) return c.n === 0 && d < 0.5 ? tens(c) : magic(c, d < 0.5 ? 1 : 2, c.int(1, 6), 1);
      if (k === 5) return magic(c, d < 0.4 ? 2 : 3, c.int(1, 20), c.pick([1, 2, 3]));
      return magic(c, d < 0.4 ? 3 : 4, c.int(5, 40), c.pick([2, 3, 5, 10]));
    }
  });
})();

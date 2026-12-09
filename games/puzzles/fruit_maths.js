/* Fruit Maths: pictures stand for numbers.
   LKG: count the fruits. UKG: add two groups. Class 1: 🍎 + 🍎 = 6, so 🍎 = ?
   Class 2: two lines. Class 3–5: the classic three/four-line puzzles, with × at the top. */
(function () {
  var F = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉', '🍒', '🥝', '🍍', '🥕', '🌽', '🍋'];
  function row(parts, res) { return '<div>' + parts.join(' ') + ' <span class="op">=</span> ' + res + '</div>'; }
  var P = ' <span class="op">+</span> ', T = ' <span class="op">×</span> ', M = ' <span class="op">−</span> ';
  function rep(f, n) { var o = []; for (var i = 0; i < n; i++) o.push(f); return o.join(''); }
  function near(c, a, lo) { return [a + 1, a - 1, a + 2, a - 2, a + 3, a * 2, a + 5].filter(function (x) { return x >= (lo || 0) && x !== a; }); }

  PZ.start({
    id: 'fruit_maths', title: 'Fruit Maths', icon: '🍎', levels: 15, perLevel: 5,
    how: 'Each fruit stands for a number. Work out the first lines to find the answer. LKG counts fruits; by Class 5 there are three fruits with + and ×.',
    make: function (c) {
      var f = c.shuffle(F), k = c.cls, d = c.d, a, b, x, ans, show, why;
      if (k === 0) {
        if (c.n % 2 === 0 || d < 0.3) {
          a = c.int(1, d < 0.5 ? 5 : 9);
          return { show: '<span style="max-width:300px;display:inline-block">' + rep(f[0], a) + '</span>', ask: 'How many fruits?', say: 'How many fruits can you count?',
            options: PZ.choices(c, a, near(c, a, 1), 3), answer: String(a), why: 'Count them: ' + a + '.' };
        }
        a = c.int(1, 3); b = c.int(1, 5 - a);
        return { show: rep(f[0], a) + P + rep(f[0], b), ask: 'How many in all?', options: PZ.choices(c, a + b, near(c, a + b, 1), 3), answer: String(a + b), why: a + ' and ' + b + ' make ' + (a + b) + '.' };
      }
      if (k === 1) {
        a = c.int(1, d < 0.5 ? 5 : 6); b = c.int(1, Math.min(4, 10 - a));
        if (c.n === 4 && d > 0.4) { a = c.int(4, 8); b = c.int(1, a - 1); return { show: rep(f[0], a) + M + rep(f[0], b), ask: 'How many are left?', options: PZ.choices(c, a - b, near(c, a - b, 0), 3), answer: String(a - b), why: a + ' take away ' + b + ' leaves ' + (a - b) + '.' }; }
        return { show: rep(f[0], a) + P + rep(f[1], b), ask: 'How many fruits in all?', options: PZ.choices(c, a + b, near(c, a + b, 1), 3), answer: String(a + b), why: a + ' + ' + b + ' = ' + (a + b) };
      }
      if (k === 2) {   // 🍎 + 🍎 = 6 → 🍎 = ?
        x = c.int(1, d < 0.5 ? 5 : 10);
        var cnt = d < 0.6 ? 2 : c.pick([2, 3]);
        show = '<div class="pz-eq">' + row([Array(cnt).fill(f[0]).join(P)], cnt * x) + row([f[0]], '<span class="q">?</span>') + '</div>';
        return { show: show, ask: 'What number is one ' + f[0] + '?', options: PZ.choices(c, x, near(c, x, 1), 4), answer: String(x), why: cnt + ' × ' + x + ' = ' + cnt * x + ', so ' + f[0] + ' = ' + x + '.' };
      }
      if (k === 3) {   // two lines
        a = c.int(1, d < 0.5 ? 6 : 12); b = c.int(1, d < 0.5 ? 6 : 12);
        show = '<div class="pz-eq">' + row([f[0], '<span class="op">+</span>', f[0]], 2 * a) + row([f[0], '<span class="op">+</span>', f[1]], a + b) + row([f[1]], '<span class="q">?</span>') + '</div>';
        return { show: show, ask: 'What is ' + f[1] + '?', options: PZ.choices(c, b, near(c, b, 1), 4), answer: String(b),
          why: f[0] + ' = ' + a + ' (' + a + ' + ' + a + ' = ' + 2 * a + '), so ' + f[1] + ' = ' + (a + b) + ' − ' + a + ' = ' + b + '.' };
      }
      var mul3 = k === 6 && c.n % 2 === 1;          // Class 5: some puzzles use × in line 3
      a = c.int(2, 10); b = c.int(2, 10); x = mul3 ? c.int(2, 6) : c.int(1, b - 1);
      var useX = k >= 5 && (d > 0.3 || c.n % 2 === 1);
      var l1 = row([f[0], '<span class="op">+</span>', f[0], '<span class="op">+</span>', f[0]], 3 * a);
      var l2 = row([f[0], '<span class="op">+</span>', f[1], '<span class="op">+</span>', f[1]], a + 2 * b);
      var l3 = row([f[1], '<span class="op">' + (mul3 ? '×' : '−') + '</span>', f[2]], mul3 ? b * x : b - x);
      var q;
      if (k === 4) { q = row([f[0], '<span class="op">+</span>', f[1]], '<span class="q">?</span>'); ans = a + b; why = f[0] + ' = ' + a + ', ' + f[1] + ' = ' + b + ', so ' + a + ' + ' + b + ' = ' + ans + '.'; show = '<div class="pz-eq">' + l1 + l2 + q + '</div>'; }
      else {
        q = useX ? row([f[0], '<span class="op">+</span>', f[1], '<span class="op">×</span>', f[2]], '<span class="q">?</span>') : row([f[0], '<span class="op">+</span>', f[1], '<span class="op">+</span>', f[2]], '<span class="q">?</span>');
        ans = useX ? a + b * x : a + b + x;
        why = f[0] + ' = ' + a + ', ' + f[1] + ' = ' + b + ', ' + f[2] + ' = ' + x + '. ' + (useX ? 'Multiply first: ' + a + ' + ' + b + ' × ' + x + ' = ' + ans + '.' : a + ' + ' + b + ' + ' + x + ' = ' + ans + '.');
        show = '<div class="pz-eq">' + l1 + l2 + l3 + q + '</div>';
      }
      var wr = near(c, ans, 0).concat(useX ? [(a + b) * x] : []);
      return { show: show, ask: 'Find each fruit, then solve the last line.', options: PZ.choices(c, ans, wr, 4), answer: String(ans), why: why };
    }
  });
})();

/* Secret Code: crack the code to read the word.
   LKG–UKG: a picture key (🍎 = C …) spells a 3-letter word.
   Class 1–2: number code A=1, B=2 …  Class 3: the next letter (+1).
   Class 4: backwards words and +2 shifts. Class 5: mirror alphabet (A↔Z) and number sums. */
(function () {
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var E3 = ['CAT', 'DOG', 'SUN', 'BUS', 'HAT', 'PIG', 'COW', 'BAT', 'CUP', 'PEN', 'BOX', 'HEN', 'FOX', 'BED', 'JAM', 'MAP', 'NET', 'RUN', 'TOP', 'ZOO'];
  var E4 = ['FISH', 'BIRD', 'CAKE', 'MOON', 'STAR', 'TREE', 'BOOK', 'DUCK', 'LION', 'BEAR', 'KITE', 'SHIP', 'MILK', 'FROG', 'BALL', 'RAIN', 'SNOW', 'GOLD', 'PLAY', 'JUMP'];
  var E5 = ['APPLE', 'HORSE', 'TRAIN', 'HOUSE', 'CLOCK', 'TIGER', 'ZEBRA', 'MOUSE', 'SMILE', 'PIZZA', 'GRAPE', 'MANGO', 'ROBOT', 'WATER', 'LIGHT', 'MUSIC', 'PLANT', 'HAPPY', 'CLOUD', 'BRAIN'];
  var E6 = ['PLANET', 'ROCKET', 'FOREST', 'MAGNET', 'ISLAND', 'GARDEN', 'SCHOOL', 'FRIEND', 'PUZZLE', 'SECRET', 'WINTER', 'SUMMER', 'MARKET', 'TEMPLE', 'JUNGLE', 'BRIDGE', 'CASTLE', 'DRAGON', 'SILVER', 'TURTLE'];
  var PICS = ['🍎', '🍌', '⭐', '🌙', '🐟', '🌸', '⚽', '🎈', '🚗', '🐱', '🍓', '🔔'];

  function shift(w, n) { return w.split('').map(function (l) { return ABC[(ABC.indexOf(l) + n + 26) % 26]; }).join(''); }
  function mirror(w) { return w.split('').map(function (l) { return ABC[25 - ABC.indexOf(l)]; }).join(''); }
  function nums(w) { return w.split('').map(function (l) { return ABC.indexOf(l) + 1; }); }
  function word(list, c) { return list[(c.k * 7 + c.cls * 5) % list.length]; }
  // wrong answers: words of the same length from the list, and near-misses (two letters swapped)
  function wrongs(list, w, c) {
    var same = list.filter(function (x) { return x !== w && x.length === w.length; });
    var sw = w.length > 2 ? w[1] + w[0] + w.slice(2) : '';
    return c.shuffle(same).slice(0, 3).concat(sw && sw !== w ? [sw] : []);
  }
  function keyRow(pairs) { return '<div class="sm" style="flex-basis:100%;display:flex;gap:4px 12px;flex-wrap:wrap;justify-content:center">' + pairs.map(function (p) { return '<span>' + p[0] + ' = ' + p[1] + '</span>'; }).join('') + '</div>'; }

  var cfg = {
    id: 'secret_code', title: 'Secret Code', icon: '🔐', levels: 15, perLevel: 5,
    how: 'Use the key to crack the secret word. LKG–UKG use a picture key; then A = 1, B = 2 …; then shifting letters; Class 5 cracks mirror codes.',
    make: function (c) {
      var k = c.cls, d = c.d, w, show, why, list, ask = 'What is the secret word?';
      if (k <= 1) {   // picture key
        list = k === 0 || d < 0.5 ? E3 : E4; w = word(list, c);
        var pics = c.shuffle(PICS), map = {}, used = [];
        w.split('').forEach(function (l) { if (!map[l]) { map[l] = pics[used.length]; used.push(l); } });
        // the key also shows one extra letter so it is not a straight read
        var extra = ABC.split('').filter(function (l) { return !map[l]; }); var ex = c.pick(extra); map[ex] = pics[used.length]; used.push(ex);
        show = '<div style="flex-basis:100%">' + w.split('').map(function (l) { return map[l]; }).join(' ') + '</div>' + keyRow(c.shuffle(used).map(function (l) { return [map[l], l]; }));
        why = w.split('').map(function (l) { return map[l] + ' = ' + l; }).join(', ') + ': ' + w + '.';
        return { show: show, ask: 'Each picture is a letter. What word do the pictures spell?', say: 'Look at the key. Each picture is a letter. What word is it?', options: PZ.choices(c, w, wrongs(list, w, c), 3), answer: w, why: why };
      }
      if (k <= 3) {   // A = 1
        list = k === 2 ? (d < 0.5 ? E3 : E4) : (d < 0.5 ? E4 : E5); w = word(list, c);
        show = '<div style="flex-basis:100%">' + nums(w).join(' - ') + '</div>' + (k === 2 || d < 0.5 ? keyRow([['A', 1], ['B', 2], ['C', 3], ['…', '…'], ['Z', 26]]) : '');
        if (k === 3 && c.n === 4 && d > 0.3) {   // reverse: word → numbers
          var n = nums(w), ans = n.join('-');
          var wr = [n.map(function (x) { return x + 1; }).join('-'), n.slice().reverse().join('-'), n.map(function (x, i) { return i === 0 ? x - 1 : x; }).join('-')];
          return { show: '<div style="flex-basis:100%">' + w + '</div>' + keyRow([['A', 1], ['B', 2], ['…', '…'], ['Z', 26]]), ask: 'Write ' + w + ' in the number code.', options: PZ.choices(c, ans, wr, 4), answer: ans, why: w.split('').map(function (l, i) { return l + ' = ' + n[i]; }).join(', ') + '.' };
        }
        why = w.split('').map(function (l, i) { return nums(w)[i] + ' = ' + l; }).join(', ') + '.';
        return { show: show, ask: 'A = 1, B = 2, C = 3 … What is the secret word?', options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w, why: why };
      }
      if (k === 4) {   // next letter
        list = d < 0.5 ? E4 : E5; w = word(list, c);
        var back = d > 0.6 && c.n % 2;
        var code = shift(w, back ? -1 : 1);
        return { show: '<div style="flex-basis:100%">' + code + '</div>' + keyRow(back ? [['B', 'A'], ['C', 'B'], ['A', 'Z']] : [['A', 'B'], ['B', 'C'], ['Z', 'A']]),
          ask: back ? 'Each letter was moved one step back (B → A). Move it forward to crack it!' : 'Each letter was moved one step forward (A → B). What is the real word?',
          options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w,
          why: code.split('').map(function (l, i) { return l + ' → ' + w[i]; }).join(', ') + '.' };
      }
      if (k === 5) {   // backwards and +2
        list = d < 0.4 ? E5 : E6; w = word(list, c);
        var type = c.n % 3;
        if (type === 0) { var rev = w.split('').reverse().join(''); return { show: rev, ask: 'This word is written backwards. What is it?', options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w, why: 'Read ' + rev + ' from right to left: ' + w + '.' }; }
        var s = type === 1 ? 2 : 3, cd = shift(w, s);
        return { show: '<div style="flex-basis:100%">' + cd + '</div>' + keyRow([['A', ABC[s]], ['B', ABC[s + 1]], ['C', ABC[s + 2]]]), ask: 'Each letter moved ' + s + ' steps forward. What is the real word?',
          options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w, why: 'Move each letter ' + s + ' steps back: ' + cd.split('').map(function (l, i) { return l + '→' + w[i]; }).join(' ') + '.' };
      }
      // Class 5: mirror alphabet, letter sums, mixed codes
      list = d < 0.3 ? E5 : E6; w = word(list, c);
      var t = c.n % 3;
      if (t === 0) { var m = mirror(w); return { show: '<div style="flex-basis:100%">' + m + '</div>' + keyRow([['A', 'Z'], ['B', 'Y'], ['C', 'X'], ['…', '…'], ['M', 'N']]), ask: 'Mirror code: A ↔ Z, B ↔ Y … Crack it!', options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w, why: m.split('').map(function (l, i) { return l + '→' + w[i]; }).join(' ') + '.' }; }
      if (t === 1) {
        var ww = E3[(c.k * 3 + 1) % E3.length], sum = nums(ww).reduce(function (a, b) { return a + b; }, 0);
        return { show: ww, ask: 'A = 1, B = 2 … Z = 26. Add up the letters. What is ' + ww + ' worth?', options: PZ.choices(c, sum, [sum + 1, sum - 1, sum + 2, sum - 3, sum + 10], 4), answer: String(sum),
          why: nums(ww).join(' + ') + ' = ' + sum + '.' };
      }
      var sh = c.int(1, 4), code2 = shift(w, sh).split('').reverse().join('');
      return { show: '<div style="flex-basis:100%">' + code2 + '</div>', ask: 'Two tricks: the word was moved ' + sh + ' step' + (sh > 1 ? 's' : '') + ' forward and then written backwards. Crack it!',
        options: PZ.choices(c, w, wrongs(list, w, c), 4), answer: w, why: 'Backwards: ' + code2.split('').reverse().join('') + ', then ' + sh + ' back: ' + w + '.' };
    }
  };
  var make = cfg.make;   // every answer here is an exact word: no allowance for typos
  cfg.make = function (c) { var p = make(c); p.exact = true; return p; };
  PZ.start(cfg);
})();

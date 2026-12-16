/* Which One Doesn't Belong? Three go together, one is different.
   LKG–Class 1: pictures from very different groups. Class 2–3: closer groups
   (fruit or vegetable, lives in water or on land). Class 4–5: words and numbers. */
(function () {
  // tier 1: easy picture groups
  var G1 = {
    'fruits': ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉', '🍒', '🍍'],
    'animals': ['🐶', '🐱', '🐄', '🐷', '🐴', '🐑', '🐰', '🐘'],
    'vehicles': ['🚗', '🚌', '🚚', '🚕', '🚑', '🚒', '🚜', '🚙'],
    'clothes': ['👕', '👖', '🧦', '🧢', '👗', '🧥', '🧣', '👟'],
    'sky things': ['☀️', '🌙', '⭐', '☁️', '🌈', '⚡'],
    'toys': ['🧸', '⚽', '🪀', '🧩', '🎲']
  };
  // every group: no member may stand out by another rule (a penguin among flying birds, a boat among cars)
  // tier 2–3: closer groups [name, members, other group name, others]
  var G2 = [
    ['fruits', ['🍎', '🍌', '🍇', '🍓', '🍊', '🍒'], 'vegetables', ['🥕', '🌽', '🍆', '🥦', '🥔', '🧅']],
    ['animals that live in water', ['🐟', '🐙', '🐬', '🦈', '🐳', '🐠'], 'land animals', ['🐶', '🐄', '🐘', '🦁', '🐰', '🐒']],
    ['birds', ['🐦', '🦆', '🦉', '🦜', '🦅', '🦚'], 'insects', ['🐝', '🐞', '🦋', '🦗', '🪰', '🦟']],
    ['things that fly', ['✈️', '🚁', '🚀', '🛸'], 'things on roads', ['🚗', '🚌', '🚕', '🚙', '🚚']],
    ['hot things', ['🔥', '☀️', '🌋', '♨️'], 'cold things', ['🧊', '❄️', '🍦', '⛄']],
    ['wild animals', ['🦁', '🐯', '🐻', '🦊', '🐺'], 'farm animals', ['🐄', '🐑', '🐷', '🐐', '🐴']],
    ['things for school', ['✏️', '📏', '📚', '🎒', '🖍️', '✂️'], 'kitchen things', ['🍳', '🥄', '🍴', '🫖', '🔪', '🥣']],
    ['musical instruments', ['🎸', '🥁', '🎺', '🎻', '🎹', '🪈'], 'sports things', ['⚽', '🏏', '🏀', '🎾', '🏸', '🏓']],
    ['things with wheels', ['🚗', '🚲', '🛴', '🚂', '🚌', '🚜'], 'things without wheels', ['⛵', '🚀', '🛶', '🪂', '🛷']],
    ['things that give light', ['💡', '🕯️', '🔦', '🏮'], 'things that make sound', ['🔔', '📯', '🥁', '📢', '🎺']]
  ];
  // tier 4–5: words [group, members, others, why]
  var W = [
    ['colours', ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple'], ['Circle', 'Square', 'Chair', 'Happy']],
    ['days of the week', ['Monday', 'Tuesday', 'Friday', 'Sunday', 'Thursday'], ['March', 'June', 'Summer', 'Noon']],
    ['months', ['January', 'March', 'July', 'October', 'December'], ['Monday', 'Winter', 'Morning', 'Weekend']],
    ['planets', ['Mars', 'Venus', 'Jupiter', 'Saturn', 'Earth', 'Neptune'], ['Moon', 'Sun', 'Comet', 'Asteroid']],
    ['action words (verbs)', ['Run', 'Jump', 'Swim', 'Write', 'Sing', 'Climb'], ['Table', 'Happy', 'Blue', 'Garden']],
    ['describing words (adjectives)', ['Tall', 'Happy', 'Soft', 'Bright', 'Tiny', 'Brave'], ['Run', 'Apple', 'Quickly', 'Teacher']],
    ['mammals', ['Dog', 'Tiger', 'Goat', 'Cow', 'Elephant', 'Horse'], ['Shark', 'Eagle', 'Frog', 'Snake']],
    ['shapes', ['Triangle', 'Circle', 'Square', 'Rectangle', 'Oval'], ['Seven', 'Monday', 'Chair', 'Ruler']],
    ['solids (3D shapes)', ['Cube', 'Sphere', 'Cone', 'Cylinder', 'Cuboid'], ['Circle', 'Square', 'Triangle']],
    ['things made of wood', ['Table', 'Pencil', 'Door', 'Cricket bat', 'Chair'], ['Spoon', 'Window glass', 'Coin', 'Bottle']],
    ['states of India', ['Rajasthan', 'Kerala', 'Punjab', 'Gujarat', 'Assam', 'Bihar'], ['Delhi', 'Mumbai', 'Chennai', 'Nepal']],
    ['rivers', ['Ganga', 'Yamuna', 'Godavari', 'Narmada', 'Kaveri'], ['Himalaya', 'Thar', 'Deccan', 'Arabian']],
    ['body organs', ['Heart', 'Lungs', 'Brain', 'Liver', 'Kidney'], ['Elbow', 'Hair', 'Nail', 'Knee']],
    ['naming words (nouns)', ['Book', 'Teacher', 'City', 'River', 'Dog', 'Ball'], ['Quickly', 'Jump', 'Pretty', 'Under']],
    ['units of length', ['Metre', 'Centimetre', 'Kilometre', 'Millimetre'], ['Litre', 'Kilogram', 'Hour', 'Gram']],
    ['things that are magnetic', ['Iron nail', 'Steel pin', 'Paper clip', 'Iron key'], ['Wooden spoon', 'Plastic cup', 'Rubber', 'Paper']]
  ];
  // numbers [rule test, name]
  var NUM = [
    [function (n) { return n % 2 === 0; }, 'even numbers', 'odd', 2, 40],
    [function (n) { return n % 2 === 1; }, 'odd numbers', 'even', 1, 39],
    [function (n) { return n % 5 === 0; }, 'in the 5 times table', 'not', 5, 60],
    [function (n) { return n % 3 === 0; }, 'in the 3 times table', 'not', 3, 45],
    [function (n) { return n % 4 === 0; }, 'in the 4 times table', 'not', 4, 60],
    [function (n) { return Math.sqrt(n) % 1 === 0; }, 'square numbers', 'not', 1, 100],
    [function (n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }, 'prime numbers', 'not', 2, 50]
  ];

  // is there a second number that could be "the odd one"? (2, 4, 16, 9: 9 is odd, but 2 is the only one that is not a square)
  var isSq = function (n) { return Math.sqrt(n) % 1 === 0; }, isPr = function (n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  var LOOKS = [function (n) { return n % 2 === 0; }, function (n) { return n % 3 === 0; }, function (n) { return n % 4 === 0; }, function (n) { return n % 5 === 0; }, function (n) { return n % 10 === 0; }, isSq, isPr, function (n) { return n > 9; }];
  function oneOdd(set, odd) {
    return LOOKS.every(function (f) {
      var yes = set.filter(f), no = set.filter(function (n) { return !f(n); });
      return (yes.length !== 1 || yes[0] === odd) && (no.length !== 1 || no[0] === odd);
    });
  }

  function pics(c, cls, tier) {
    var name, memb, oname, other;
    if (tier === 1) {
      var keys = c.shuffle(Object.keys(G1)); name = keys[0]; oname = keys[1]; memb = G1[name]; other = G1[oname];
    } else {
      var g = c.pick(G2), sw = c.rnd() < 0.5;
      name = sw ? g[2] : g[0]; memb = sw ? g[3] : g[1]; oname = sw ? g[0] : g[2]; other = sw ? g[1] : g[3];
    }
    var three = c.shuffle(memb).slice(0, 3), odd = c.pick(other);
    var opts = c.shuffle(three.concat([odd]));
    return { show: '🕵️', ask: 'Three go together. Which one does not belong?', options: opts, answer: odd,
      why: three.join(' ') + ' are ' + name + '. ' + odd + ' is not.' };
  }
  function words(c) {
    var g = c.pick(W), three = c.shuffle(g[1]).slice(0, 3), odd = c.pick(g[2]);
    var opts = c.shuffle(three.concat([odd]));
    return { show: c.typed ? '<span class="sm">' + opts.join(' · ') + '</span>' : '🕵️', ask: c.typed ? 'Three words go together. Type the one that does not belong.' : 'Three words go together. Which word does not belong?', options: opts, answer: odd,
      why: three.join(', ') + ' are ' + g[0] + '. ' + odd + ' is not.' };
  }
  function nums(c, hard) {
    var r = c.pick(hard ? NUM : NUM.slice(0, 5)), yes = [], no = [];
    for (var n = r[3]; n <= r[4]; n++) (r[0](n) ? yes : no).push(n);
    var three, odd, t = 0;
    do { three = c.shuffle(yes).slice(0, 3); odd = c.pick(no); } while (!oneOdd(three.concat([odd]), odd) && t++ < 2000);
    var opts = c.shuffle(three.concat([odd]).map(String));
    return { show: c.typed ? opts.join(', ') : '🕵️', ask: c.typed ? 'Three numbers go together. Type the one that does not belong.' : 'Three numbers go together. Which number does not belong?', options: opts, answer: String(odd),
      why: three.join(', ') + ' are ' + r[1] + '. ' + odd + ' is not.' };
  }

  PZ.start({
    id: 'odd_one', title: 'Which One Doesn\'t Belong?', icon: '🕵️', levels: 15, perLevel: 5,
    how: 'Three things go together and one is different. Find the odd one out! Pictures first; words and numbers from Class 3.',
    make: function (c) {
      var k = c.cls, d = c.d;
      if (k === 0) return pics(c, k, 1);
      if (k === 1) return pics(c, k, d < 0.4 ? 1 : (c.n % 2 ? 2 : 1));
      if (k === 2) return pics(c, k, d < 0.3 && c.n % 2 ? 1 : 2);
      if (k === 3) return c.n === 4 ? nums(c, false) : pics(c, k, 2);
      if (k === 4) return c.n < 2 ? pics(c, k, 2) : c.n < 4 ? words(c) : nums(c, false);
      if (k === 5) return c.n < 3 ? words(c) : nums(c, d > 0.4);
      return c.n < 3 ? words(c) : nums(c, true);
    }
  });
})();

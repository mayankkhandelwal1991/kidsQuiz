/* Rebus Puzzles: pictures and letters that make a word or a saying.
   Tier 1: two pictures make a new picture (answer is a picture) — LKG/UKG/Class 1
   Tier 2: two pictures make a word (answer is a word)
   Tier 3: pictures + letters make a word
   Tier 4–5: classic word rebuses (where and how the words are written is the clue) */
(function () {
  // [a, b, result picture, word]
  var PIC = [
    ['❄️', '👨', '⛄', 'Snowman'], ['🌧️', '🏹', '🌈', 'Rainbow'], ['☀️', '🌸', '🌻', 'Sunflower'], ['☕', '🎂', '🧁', 'Cupcake'],
    ['🦶', '🎾', '⚽', 'Football'], ['🧈', '🪰', '🦋', 'Butterfly'], ['🍳', '🎂', '🥞', 'Pancake'], ['🦷', '🖌️', '🪥', 'Toothbrush'],
    ['✋', '🎒', '👜', 'Handbag'], ['🐄', '👦', '🤠', 'Cowboy'], ['☀️', '👓', '🕶️', 'Sunglasses'], ['💥', '🌽', '🍿', 'Popcorn'],
    ['💧', '🍈', '🍉', 'Watermelon'], ['🌲', '🍎', '🍍', 'Pineapple'], ['🥤', '🫐', '🍓', 'Strawberry'], ['🔥', '🚚', '🚒', 'Fire truck'],
    ['👩', '🐛', '🐞', 'Ladybug'], ['🔥', '🐶', '🌭', 'Hot dog'], ['🥇', '🐟', '🐠', 'Goldfish'], ['📧', '📦', '📬', 'Mailbox'],
    ['🔧', '📦', '🧰', 'Toolbox'], ['🛞', '🪑', '🦽', 'Wheelchair'], ['🫛', '🐓', '🦚', 'Peacock'], ['🥚', '🪴', '🍆', 'Eggplant'],
    ['🐂', '👁️', '🎯', 'Bullseye'], ['🧺', '⚽', '🏀', 'Basketball'], ['🔑', '🪵', '⌨️', 'Keyboard']
  ];
  // [shown, word] — pictures + letters (tier 3)
  var MIX = [
    ['🐝 + ACH', 'Beach'], ['👁️ + 🥫', 'I can'], ['🐝 + 🍃', 'Belief'], ['🦶 + PRINT', 'Footprint'], ['🚗 + PET', 'Carpet'],
    ['💡 + NING', 'Lightning'], ['☀️ + DAY', 'Sunday'], ['🌙 + DAY', 'Monday'], ['MON + 🔑', 'Monkey'], ['🐻 + FOOT', 'Barefoot'],
    ['⭐ + 🐟', 'Starfish'], ['👂 + 💍', 'Earring'], ['🐉 + 🪰', 'Dragonfly'], ['🛏️ + ROOM', 'Bedroom'], ['🚪 + 🔔', 'Doorbell'],
    ['🐱 + 🐟', 'Catfish'], ['🏖️ + 🏰', 'Sandcastle'], ['💡 + 🏠', 'Lighthouse'], ['🔥 + 🪵', 'Firewood'], ['🌧️ + 🧥', 'Raincoat'],
    ['🦷 + 🧚', 'Tooth fairy'], ['🐄 + 🔔', 'Cowbell'], ['❄️ + ⚽', 'Snowball'], ['🌧️ + 💧', 'Raindrop'], ['🥚 + 🐚', 'Eggshell'],
    ['🐴 + 👟', 'Horseshoe'], ['🌙 + 💡', 'Moonlight'], ['🔥 + 🪰', 'Firefly'], ['🦶 + PATH', 'Footpath'], ['🧈 + 🥛', 'Buttermilk'],
    ['🐜 + ARCTIC', 'Antarctic'], ['🌊 + 🐚', 'Seashell'], ['🍯 + 🐝', 'Honeybee'], ['🐟 + 🎣 + ING', 'Fishing'], ['🎅 + A', 'Santa']
  ];
  // [html, answer, wrongs[], why] — classic word rebuses (tier 4 easier, tier 5 harder)
  var S = function (top, bottom) { return '<span class="rb-stack"><span>' + top + '</span><span class="ln"></span><span>' + bottom + '</span></span>'; };
  var V = function (w) { return '<span class="rb-vert">' + w.split('').map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</span>'; };
  var WORD = [
    [4, S('HEAD', 'HEELS'), 'Head over heels', ['Head and heels', 'Heels up', 'Big head'], 'HEAD is written over HEELS.'],
    [4, S('MAN', 'BOARD'), 'Man overboard', ['Board man', 'Big man', 'Man in a boat'], 'MAN is over BOARD.'],
    [4, S('STAND', 'I'), 'I understand', ['I stand up', 'Stand by me', 'I am standing'], 'I is under STAND.'],
    [4, 'CYCLE CYCLE CYCLE', 'Tricycle', ['Bicycle', 'Motorcycle', 'Recycle'], 'Three (tri) cycles.'],
    [4, '<span class="sm">PA</span> WALK <span class="sm">RK</span>', 'Walk in the park', ['Park the car', 'Walking stick', 'Run in the park'], 'WALK is in PARK.'],
    [4, 'MILL<span class="q">1</span>ON', 'One in a million', ['Millionaire', 'One more time', 'Number one'], 'The 1 is in MILLION.'],
    [4, 'NOON GOOD', 'Good afternoon', ['Good morning', 'Good night', 'Noon time'], 'GOOD comes after NOON.'],
    [4, 'HIJKLMNO', 'Water', ['Alphabet', 'Letters', 'Ocean'], 'H to O — H₂O is water!'],
    [4, 'GOOD 4 U', 'Good for you', ['Good food', 'Four good', 'Good luck'], '4 sounds like “for”, U like “you”.'],
    [4, 'C U L8R', 'See you later', ['Call you later', 'See you', 'Cool later'], 'C = see, U = you, L8R = later.'],
    [4, 'DICE DICE', 'Paradise', ['Two dice', 'Dice game', 'Lucky dice'], 'A pair of dice — “pair-a-dice”!'],
    [4, S('ALL', 'WORLD'), 'All over the world', ['World cup', 'All in all', 'Around the town'], 'ALL is over WORLD.'],
    [4, V('TOUCH'), 'Touchdown', ['Touch up', 'Touch the sky', 'Keep in touch'], 'TOUCH goes down.'],
    [4, '1 <span class="q">T</span> 3 4 5', 'Tea for two', ['One to five', 'T-shirt', 'Count to three'], 'T is in the place of 2: “T for 2”.'],
    [5, S('STOOD', 'MIS'), 'Misunderstood', ['Mistake', 'Stood up', 'Missing'], 'MIS is under STOOD.'],
    [5, 'ARREST YOU\'RE', 'You\'re under arrest', ['Arrest me', 'You\'re free', 'Stop right there'], 'YOU\'RE is under (after, lower) ARREST — read the other way.'],
    [5, 'HISTORY HISTORY', 'History repeats itself', ['Old history', 'Two stories', 'History class'], 'HISTORY is written again.'],
    [5, S('WEAR', 'LONG'), 'Long underwear', ['Wear long', 'Long way', 'Sportswear'], 'LONG is under WEAR.'],
    [5, S('MIND', 'MATTER'), 'Mind over matter', ['Never mind', 'It doesn\'t matter', 'Make up your mind'], 'MIND is over MATTER.'],
    [5, S('ONCE', 'TIME'), 'Once upon a time', ['One time', 'Time out', 'Just in time'], 'ONCE is upon TIME.'],
    [5, 'ECNALG', 'Backward glance', ['Glance', 'Look ahead', 'Upside down'], 'GLANCE is written backwards.'],
    [5, 'BAN ANA', 'Banana split', ['Banana shake', 'Ban a car', 'Two bananas'], 'BANANA is split in two.'],
    [5, S('WEATHER', 'FEELING'), 'Feeling under the weather', ['Good weather', 'Weather report', 'Feeling happy'], 'FEELING is under the WEATHER: feeling ill.'],
    [5, S('TRAVEL', 'CCCCCCC'), 'Travel overseas', ['Travel by sea', 'Seven seas', 'Sea travel'], 'TRAVEL is over the Cs (seas).'],
    [5, 'XQQME', 'Excuse me', ['Ex queue', 'Cute me', 'Exam'], 'X-Q-Q-ME sounds like “ex-queue-queue-me”: excuse me.'],
    [5, 'SIDE SIDE', 'Side by side', ['Two sides', 'Beside', 'Inside out'], 'Two SIDEs next to each other.'],
    [5, '<span class="rb-big">FISH</span>', 'Big fish', ['Goldfish', 'Fish fry', 'Swordfish'], 'A big FISH!'],
    [5, '<span class="rb-upside">MAKE</span>', 'Make up', ['Make over', 'Makeup kit', 'Made it'], 'MAKE is turned up (upside down).']
  ];
  // other answers that count when Class 3 up type the answer
  var ACCEPT = {
    'Water': ['H2O'], 'Tea for two': ['tea for 2', 't for 2', 't for two'], 'Good for you': ['good 4 you', 'good 4 u'], 'See you later': ['c u later', 'see u later'],
    'Backward glance': ['backwards glance', 'glance backwards', 'glance backward'], 'Touchdown': ['touch down'], 'I understand': ['understand'],
    'Misunderstood': ['mis understood'], 'You\'re under arrest': ['you are under arrest', 'under arrest'], 'Make up': ['makeup'], 'Side by side': ['side side'],
    'Once upon a time': ['once upon time'], 'Feeling under the weather': ['under the weather'], 'Travel overseas': ['travel over seas', 'travel over sea', 'overseas travel'],
    'History repeats itself': ['history repeats', 'history repeat itself'], 'All over the world': ['all over world', 'around the world'], 'Banana split': ['banana splits']
  };
  var ITEMS = [];
  PIC.forEach(function (p) { ITEMS.push({ t: 1, show: p[0] + ' <span class="op">+</span> ' + p[1], ans: p[2], pool: 'pic', word: p[3] }); });
  PIC.forEach(function (p) { ITEMS.push({ t: 2, show: p[0] + ' <span class="op">+</span> ' + p[1], ans: p[3], pool: 'w2' }); });
  MIX.forEach(function (m) { ITEMS.push({ t: 3, show: m[0].replace(/ \+ /g, ' <span class="op">+</span> ').replace(/([A-Z]{2,})/g, '<span class="sm">$1</span>'), ans: m[1], pool: 'w3' }); });
  WORD.forEach(function (w) { ITEMS.push({ t: w[0], show: w[1], ans: w[2], wrong: w[3], why: w[4] }); });
  var POOLS = { pic: PIC.map(function (p) { return p[2]; }), w2: PIC.map(function (p) { return p[3]; }), w3: MIX.map(function (m) { return m[1]; }) };

  PZ.start({
    id: 'rebus', title: 'Rebus Puzzles', icon: '🧩', levels: 15, perLevel: 5,
    how: 'Pictures and letters hide a word! Add the pictures together, or look at where the words are written. LKG starts with picture sums, Class 4–5 get tricky word rebuses.',
    make: function (c) {
      var it = c.bank(ITEMS, [[1], [1, 2], [1, 2, 3], [2, 3], [3, 4], [3, 4, 5], [4, 5]]);
      var wrongs = it.wrong || POOLS[it.pool].filter(function (x) { return x !== it.ans; });
      return {
        show: it.show,
        ask: it.t === 1 ? 'Put the two pictures together. What do they make?' : it.t <= 3 ? 'Which word do the pictures make?' : 'What does this rebus mean?',
        options: PZ.choices(c, it.ans, wrongs, 4), answer: it.ans, accept: ACCEPT[it.ans],
        why: it.why || (it.t === 1 ? it.show.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') + ' = ' + it.ans + ' ' + it.word : it.show.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ') + ' = ' + it.ans)
      };
    }
  });
})();

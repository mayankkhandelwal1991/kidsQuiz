/* UKG Maths — general pre-primary topics, in our own words. Format: SYL.course in syllabus/learn.js. x: number exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function near(n, lo, hi, not) { var s = {}, o = []; s[n] = 1; if (not != null) s[not] = 1; [1, -1, 2, -2, 10, -10, 3].forEach(function (d) { var v = n + d; if (v >= lo && v <= hi && !s[v] && o.length < 3) { s[v] = 1; o.push(String(v)); } }); return o; }
  var OBJ = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐤', '🍌', '🚗'];
  function rep(e, n) { return new Array(n + 1).join(e + ' '); }
  function after(hi) { return { t: 'What comes after?', n: 8, g: function () { var n = R(1, hi - 1); return ['What comes after ' + n + '?', String(n + 1)].concat(near(n + 1, 1, hi, n)); } }; }
  function before(hi) { return { t: 'What comes before?', n: 8, g: function () { var n = R(2, hi); return ['What comes before ' + n + '?', String(n - 1)].concat(near(n - 1, 1, hi, n)); } }; }
  function between(hi) { return { t: 'What comes in between?', n: 8, g: function () { var n = R(3, hi - 2); return [(n - 1) + ', ____, ' + (n + 1), String(n), String(n + 2), String(n - 2), String(n + 10 <= hi ? n + 10 : n - 10)]; } }; }
  function cmp(hi) { return { t: 'Bigger or smaller?', n: 8, g: function () { var a = R(1, hi), b = R(1, hi); while (b === a) b = R(1, hi); return [a + ' ___ ' + b, a > b ? '>' : '<', a > b ? '<' : '>', '=']; } }; }
  function add(hi) { return { t: 'Add', n: 8, g: function () { var a = R(1, hi - 1), b = R(1, hi - a); return [a + ' + ' + b + ' = ?', String(a + b)].concat(near(a + b, 1, hi + 3)); } }; }
  function addPic(hi) { return { t: 'Add the pictures', n: 8, g: function () { var a = R(1, hi - 1), b = R(1, hi - a), e = OBJ[R(0, 7)]; return [rep(e, a) + '+ ' + rep(e, b) + '= ?', String(a + b)].concat(near(a + b, 1, hi + 3)); } }; }
  function sub(hi) { return { t: 'Take away', n: 8, g: function () { var a = R(2, hi), b = R(1, a - 1); return [a + ' − ' + b + ' = ?', String(a - b)].concat(near(a - b, 0, hi)); } }; }
  function tens() { return { t: 'Tens and ones', n: 8, g: function () { var t = R(1, 9), o = R(0, 9), n = t * 10 + o; return [t + ' tens and ' + o + ' ones = ?', String(n)].concat([String(o * 10 + t), String(n + 10), String(n - 1)].filter(function (v) { return v !== String(n) && +v > 0; }).slice(0, 3)); } }; }
  SYL.course({ cls: -1, id: 'maths', ch: [
    { n: 1, title: 'Numbers 1 to 50', unit: 'Numbers',
      c: [['Count on', 'Count: **21, 22, 23 … 30**. After **29** comes **30**. After **39** comes **40**.', '🔢', '29 → 30'], ['Tens', '**10, 20, 30, 40, 50** — count in tens, like bundles of 10 sticks.', '🥢', '10 · 20 · 30 · 40 · 50'], ['Number names', '**11** eleven, **12** twelve, **13** thirteen, **15** fifteen, **20** twenty, **30** thirty, **40** forty, **50** fifty.', '']],
      f: [['After 29 comes ____.', '30', '28', '20', '39'], ['Ten tens make ____.', '100', '10', '50', '20'], ['Twenty is ____.', '20', '12', '2', '200'], ['Forty is ____.', '40', '14', '4', '400']],
      t: [['After 39 comes 40.', 1], ['Fifteen is 50.', 0, 'Fifteen is 15.'], ['30 comes after 29.', 1]],
      m: [['11', 'eleven'], ['12', 'twelve'], ['15', 'fifteen'], ['20', 'twenty'], ['30', 'thirty']],
      o: [{ q: 'Count in tens', items: ['10', '20', '30', '40', '50'] }],
      x: [after(50), before(50)],
      h: [['Number line', '📏', 'Make a number line on the floor.', ['Write 1 to 20 on paper squares.', 'Put them in a line.', 'Jump and count.']]] },
    { n: 2, title: 'Numbers to 100', unit: 'Numbers',
      c: [['Tens and ones', '**34** = **3 tens** and **4 ones**. Bundles of ten and loose sticks!', '🥢', '34 = 30 + 4'], ['Up to 100', '**60** sixty, **70** seventy, **80** eighty, **90** ninety, **100** one hundred.', '💯'], ['Between', '**45, ___, 47** → **46** is between 45 and 47.', '', '45 · 46 · 47']],
      f: [['3 tens and 4 ones = ____', '34', '43', '7', '304'], ['After 99 comes ____.', '100', '98', '90', '1000'], ['Ninety is ____.', '90', '19', '9', '900'], ['5 tens = ____', '50', '5', '15', '500']],
      t: [['100 comes after 99.', 1], ['Seventy is 17.', 0, 'Seventy is 70.'], ['46 is between 45 and 47.', 1]],
      m: [['60', 'sixty'], ['70', 'seventy'], ['80', 'eighty'], ['90', 'ninety'], ['100', 'one hundred']],
      x: [tens(), between(100), after(100)],
      h: [['Stick bundles', '🥢', 'Make tens with sticks.', ['Tie 10 ice-cream sticks with a band.', 'Make 3 bundles and 5 loose sticks.', 'How many? (35)']]] },
    { n: 3, title: 'Before, after, between and comparing', unit: 'Numbers',
      c: [['Before and after', '**Before 10** is **9**. **After 10** is **11**.', '⬅️ ➡️', '9 · 10 · 11'], ['Bigger and smaller', 'The crocodile eats the **bigger** number: **7 > 3** (7 is greater). **2 < 5** (2 is less).', '🐊', '7 > 3 · 2 < 5'], ['Equal', 'When both sides are the same: **4 = 4**.', '', '4 = 4']],
      f: [['Before 20 comes ____.', '19', '21', '10', '18'], ['After 45 comes ____.', '46', '44', '54', '50'], ['8 ____ 5', '>', '<', '=', '+'], ['3 ____ 9', '<', '>', '=', '−']],
      t: [['9 > 4', 1], ['2 > 6', 0, '2 < 6'], ['5 = 5', 1]],
      m: [['>', 'greater than'], ['<', 'less than'], ['=', 'equal to'], ['+', 'plus']],
      x: [before(100), between(50), cmp(50)],
      h: [['Crocodile mouth', '🐊', 'Make a crocodile with paper.', ['Fold paper into a crocodile mouth.', 'Write two numbers; point the mouth at the bigger one.', 'Do it 5 times.']]] },
    { n: 4, title: 'Addition', unit: 'Adding and taking away',
      c: [['Adding is putting together', '**3** balloons and **2** balloons make **5** balloons. **3 + 2 = 5**.', '🎈', '3 + 2 = 5'], ['On a number line', 'Start at **4**, jump **3** times: 5, 6, **7**. So **4 + 3 = 7**.', '🐸', '4 + 3 = 7'], ['Adding 0', 'Adding **0** keeps the number the same: **6 + 0 = 6**.', '', '6 + 0 = 6']],
      f: [['2 + 3 = ____', '5', '4', '6', '23'], ['4 + 4 = ____', '8', '6', '7', '44'], ['6 + 0 = ____', '6', '0', '60', '7'], ['5 + 2 = ____', '7', '3', '8', '52']],
      t: [['1 + 1 = 2', 1], ['3 + 3 = 7', 0, '3 + 3 = 6'], ['Adding 0 keeps the number the same.', 1]],
      x: [addPic(10), add(10), add(20)],
      h: [['Snack sums', '🍪', 'Add with snacks.', ['Put 3 biscuits and 2 biscuits on a plate.', 'Count them all.', 'Write the sum: 3 + 2 = 5.']]] },
    { n: 5, title: 'Subtraction', unit: 'Adding and taking away',
      c: [['Taking away', 'You have **5** apples. You eat **2**. Now **3** are left. **5 − 2 = 3**.', '🍎', '5 − 2 = 3'], ['Count back', 'Start at **8**, jump back **3**: 7, 6, **5**. So **8 − 3 = 5**.', '🐸', '8 − 3 = 5'], ['Take away all', 'If you take away all, nothing is left: **4 − 4 = 0**.', '', '4 − 4 = 0']],
      f: [['5 − 2 = ____', '3', '7', '2', '4'], ['9 − 4 = ____', '5', '13', '4', '6'], ['6 − 6 = ____', '0', '6', '12', '1'], ['7 − 1 = ____', '6', '8', '7', '5']],
      t: [['8 − 3 = 5', 1], ['4 − 1 = 5', 0, '4 − 1 = 3'], ['Taking away makes the number smaller.', 1]],
      x: [sub(10), sub(20)],
      h: [['Bowling', '🎳', 'Play bottle bowling.', ['Stand 10 empty bottles.', 'Roll a ball. How many fell?', 'Say: 10 − 4 = 6 left standing.']]] },
    { n: 6, title: 'Shapes and patterns', unit: 'Shapes and measuring',
      c: [['Flat shapes', '**Circle** (0 corners), **triangle** (3), **square** (4 equal sides), **rectangle** (4), **oval** (egg shape), **star**.', '⚪ 🔺 🟥 ⭐'], ['Solid shapes', '**Ball** — sphere. **Dice** — cube. **Can** — cylinder. **Ice-cream cone** — cone.', '⚽ 🎲 🥫 🍦'], ['Patterns', '1, 2, 1, 2, 1, … **2**. ▲ ● ▲ ● ▲ … **●**.', '🔺 ⚪']],
      f: [['A dice is a ____.', 'cube', 'sphere', 'cone', 'cylinder'], ['A ball is a ____.', 'sphere', 'cube', 'cone', 'square'], ['A triangle has ____ corners.', '3', '4', '0', '5'], ['An egg looks like an ____.', 'oval', 'square', 'triangle', 'star'], ['1, 2, 1, 2, 1, ____', '2', '1', '3', '0']],
      t: [['A square has 4 equal sides.', 1], ['A circle has 3 corners.', 0, 'A circle has no corners.'], ['An ice-cream cone is a cone shape.', 1]],
      m: [['⚽ ball', 'sphere'], ['🎲 dice', 'cube'], ['🥫 can', 'cylinder'], ['🍦 cone', 'cone']],
      s: { q: 'Which shape?', bins: ['Circle', 'Triangle', 'Rectangle'], items: [['🪙 coin', 0], ['🍩 doughnut', 0], ['🍕 slice', 1], ['⛺ tent', 1], ['🚪 door', 2], ['📱 phone', 2]] },
      h: [['Shape robot', '🤖', 'Make a robot from shapes.', ['Cut circles, squares and triangles from paper.', 'Stick them to make a robot.', 'Count each shape.']]] },
    { n: 7, title: 'Time and days', unit: 'Shapes and measuring',
      c: [['Day and night', 'We wake up in the **morning**, eat lunch in the **afternoon**, and sleep at **night**.', '🌅 ☀️ 🌙'], ['Days of the week', 'There are **7 days**: **Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday**.', '📅'], ['The clock', 'A clock has a **long hand** (minutes) and a **short hand** (hours). When the long hand is at **12**, it is "**o\'clock**".', '🕒', '3 o\'clock']],
      f: [['A week has ____ days.', '7', '5', '10', '12'], ['After Monday comes ____.', 'Tuesday', 'Sunday', 'Friday', 'Wednesday'], ['We sleep at ____.', 'night', 'morning', 'noon', 'lunch'], ['The short hand shows the ____.', 'hour', 'minute', 'day', 'month']],
      t: [['Sunday comes after Saturday.', 1], ['A week has 10 days.', 0, 'A week has 7 days.'], ['We eat breakfast in the morning.', 1]],
      m: [['🌅', 'morning'], ['☀️', 'afternoon'], ['🌙', 'night'], ['🕒', 'clock']],
      o: [{ q: 'Put the days in order', items: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] }, { q: 'Put the day in order', items: ['🌅 wake up', '🏫 go to school', '🍽️ lunch', '🌙 sleep'] }],
      h: [['My day', '🕒', 'Draw your day.', ['Draw 4 things you do: morning, afternoon, evening, night.', 'Look at the clock when you have lunch.', 'Say the days of the week at dinner.']]] },
    { n: 8, title: 'Money and measuring', unit: 'Shapes and measuring',
      c: [['Our money', 'Indian money is the **rupee** (₹). Coins: **₹1, ₹2, ₹5, ₹10**. Notes: **₹10, ₹20, ₹50, ₹100**.', '🪙 💵', '₹'], ['Heavy and light', 'A **watermelon** is **heavy**. A **feather** is **light**.', '🍉 🪶'], ['Long and short, full and empty', 'A **snake** is long, a **worm** is short. A glass can be **full** or **empty**.', '🐍 🪱 🥛']],
      f: [['Indian money is the ____.', 'rupee', 'dollar', 'pound', 'yen'], ['A feather is ____.', 'light', 'heavy', 'long', 'full'], ['A watermelon is ____.', 'heavy', 'light', 'tiny', 'empty'], ['₹5 + ₹5 = ₹____', '10', '5', '55', '15']],
      t: [['₹ is the sign for rupee.', 1], ['A feather is heavier than a brick.', 0], ['A ₹10 note and a ₹10 coin have the same value.', 1]],
      m: [['🍉', 'heavy'], ['🪶', 'light'], ['🐍', 'long'], ['🪱', 'short']],
      s: { q: 'Heavy or light?', bins: ['Heavy', 'Light'], items: [['🐘 elephant', 0], ['🍉 watermelon', 0], ['🧱 brick', 0], ['🪶 feather', 1], ['🎈 balloon', 1], ['🍃 leaf', 1]] },
      h: [['Shop game', '🛒', 'Play shop.', ['Put prices on 5 toys: ₹2, ₹5, ₹10 …', 'Use paper coins to buy them.', 'Count your change.']]] }
  ] });
})();

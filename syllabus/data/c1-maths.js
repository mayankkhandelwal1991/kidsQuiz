/* Class 1 Maths — general CBSE topics, in our own words (not a particular school book). Format: SYL.course in syllabus/learn.js.
   x: number exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (v >= 0 && !s[v] && o.length < 3) { s[v] = 1; o.push(String(v)); } }); return o; }
  function ex(t, f) { return { t: t, n: 8, g: f }; }
  var OBJ = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐤'];
  var add = function (hi) { return ex('Add', function () { var a = R(1, hi - 1), b = R(1, hi - a), s = a + b; return [a + ' + ' + b + ' = ?', String(s)].concat(W(s, [s + 1, s - 1, s + 2, s + 10, s - 2])); }); };
  var sub = function (hi) { return ex('Subtract', function () { var a = R(3, hi), b = R(1, a - 1), d = a - b; return [a + ' − ' + b + ' = ?', String(d)].concat(W(d, [d + 1, d - 1, a + b, d + 2])); }); };
  var story = ex('Word problems', function () {
    var k = R(0, 3), a = R(3, 9), b = R(1, 8);
    if (k === 0) return ['Riya has ' + a + ' pencils. She gets ' + b + ' more. How many now?', String(a + b)].concat(W(a + b, [a + b + 1, a + b - 1, Math.abs(a - b)]));
    if (k === 1) { a = a + b; return ['There are ' + a + ' birds on a tree. ' + b + ' fly away. How many are left?', String(a - b)].concat(W(a - b, [a - b + 1, a + b, a - b - 1])); }
    if (k === 2) return ['Aman has ' + a + ' red balloons and ' + b + ' blue balloons. How many balloons in all?', String(a + b)].concat(W(a + b, [a + b + 1, a + b - 2, Math.abs(a - b)]));
    a = a + b; return ['A box has ' + a + ' laddoos. ' + b + ' are eaten. How many are left?', String(a - b)].concat(W(a - b, [a - b + 1, a + b, a - b - 2]));
  });
  var tens = ex('Tens and ones', function () { var t = R(1, 9), o = R(0, 9), n = t * 10 + o; return [t + ' tens and ' + o + ' ones = ?', String(n)].concat(W(n, [o * 10 + t, n + 10, n - 10, n + 1])); });
  var place = ex('Place value', function () { var n = R(11, 99), k = R(0, 1); return ['In ' + n + ', how many ' + (k ? 'tens' : 'ones') + '?', String(k ? Math.floor(n / 10) : n % 10)].concat(W(k ? Math.floor(n / 10) : n % 10, [k ? n % 10 : Math.floor(n / 10), n, 10, 0, 1])); });
  var cmp = ex('Compare', function () { var a = R(10, 99), b = R(10, 99); if (a === b) b = a + 1; return ['Which is bigger: ' + a + ' or ' + b + '?', String(Math.max(a, b)), String(Math.min(a, b))]; });
  var next = ex('What comes next?', function () { var n = R(10, 98); return [n + ', ' + (n + 1) + ', ____', String(n + 2)].concat(W(n + 2, [n + 3, n, n + 12, n + 1])); });
  var skip = ex('Skip counting', function () { var st = [2, 5, 10][R(0, 2)], a = st * R(1, 6); return [a + ', ' + (a + st) + ', ' + (a + 2 * st) + ', ____', String(a + 3 * st)].concat(W(a + 3 * st, [a + 3 * st + 1, a + 2 * st + 1, a + 4 * st])); });
  var count = ex('Count', function () { var n = R(6, 15), e = OBJ[R(0, 5)]; return [new Array(n + 1).join(e + ' ') + '— how many?', String(n)].concat(W(n, [n + 1, n - 1, n + 2])); });
  var money = ex('Money', function () { var c = [1, 2, 5, 10], a = c[R(0, 3)], b = c[R(0, 3)], s = a + b; return ['₹' + a + ' + ₹' + b + ' = ?', '₹' + s].concat(W(s, [s + 1, s + 5, s - 1]).map(function (v) { return '₹' + v; })); });
  SYL.course({ cls: 1, id: 'maths', ch: [
    { n: 1, title: 'Shapes and space', unit: 'Term 1',
      c: [['Where is it?', 'The cat is **on** the table. The ball is **under** the table. The bird is **above** the tree. The dog is **inside** the house.', '🐱 ⚽ 🐦 🐶'], ['Near and far, left and right', 'My **right hand** holds the spoon. The bus stop is **near**; the mountain is **far**.', '✋ 🏔️'], ['Flat shapes', '**Circle** — no corners. **Triangle** — 3 sides. **Square** — 4 equal sides. **Rectangle** — 4 sides, 2 long and 2 short.', '⚪ 🔺 🟥 ▭'], ['Solid shapes', '**Sphere** — ball. **Cube** — dice. **Cuboid** — brick, box. **Cylinder** — can, pipe. **Cone** — party hat. A sphere **rolls**, a cube **slides**.', '⚽ 🎲 🧱 🥫 🥳']],
      f: [['A dice is a ____.', 'cube', 'sphere', 'cone', 'cylinder'], ['A party hat is a ____.', 'cone', 'cube', 'cuboid', 'sphere'], ['A triangle has ____ sides.', '3', '4', '5', '0'], ['A ball can ____.', 'roll', 'only slide', 'fly', 'stand on a corner'], ['A brick is a ____.', 'cuboid', 'sphere', 'cone', 'circle']],
      t: [['A circle has no corners.', 1], ['A cube can roll like a ball.', 0, 'A cube slides; a ball rolls.'], ['A can is a cylinder.', 1], ['A square has 4 equal sides.', 1]],
      m: [['⚽ ball', 'sphere'], ['🎲 dice', 'cube'], ['🧱 brick', 'cuboid'], ['🥫 can', 'cylinder'], ['🥳 party hat', 'cone']],
      s: { q: 'Rolls or slides?', bins: ['Rolls', 'Slides'], items: [['⚽ ball', 0], ['🥫 can (on its side)', 0], ['🟠 orange', 0], ['🎲 dice', 1], ['📦 box', 1], ['📕 book', 1]] },
      q: [['A ball is shaped like a?', 'Sphere', 'Cube', 'Triangle', 'Square'],
        ['How many sides does a square have?', '4', '3', '5', '6'],
        ['How many sides does a triangle have?', '3', '4', '2', '5'],
        ['A coin is shaped like a?', 'Circle', 'Square', 'Triangle', 'Rectangle'],
        ['The cat is on the table. The table is ___ the cat.', 'Below', 'Above', 'Inside', 'Behind']],
      h: [['Shape hunt', '🔍', 'Find solid shapes at home.', ['Find a sphere, cube, cuboid, cylinder and cone.', 'Try to roll each one.', 'Make a table: rolls / slides.']]] },
    { n: 2, title: 'Numbers 1 to 20', unit: 'Term 1',
      c: [['Counting', 'Count objects one by one and **touch** each one. The last number you say is **how many**.', '👆', '1 2 3 … 20'], ['Number names', '**11** eleven, **12** twelve, **13** thirteen, **14** fourteen, **15** fifteen, **16** sixteen, **17** seventeen, **18** eighteen, **19** nineteen, **20** twenty.', ''], ['Zero', '**0** means **nothing**. An empty plate has 0 apples.', '🍽️', '0'], ['More and less', '**8 is more than 5.** **3 is less than 7.** On a number line, numbers get **bigger to the right**.', '➡️']],
      f: [['An empty basket has ____ fruits.', '0', '1', '10', '2'], ['Fifteen is ____.', '15', '50', '5', '51'], ['After 19 comes ____.', '20', '18', '21', '10'], ['Before 11 comes ____.', '10', '12', '1', '9'], ['Eighteen is ____.', '18', '80', '8', '81']],
      t: [['0 means nothing.', 1], ['12 is less than 9.', 0, '12 is more than 9.'], ['Twenty comes after nineteen.', 1]],
      m: [['11', 'eleven'], ['13', 'thirteen'], ['16', 'sixteen'], ['19', 'nineteen'], ['20', 'twenty']],
      x: [count],
      q: [['What comes after 9?', '10', '8', '11', '19'],
        ['How many fingers are on one hand?', '5', '4', '10', '6'],
        ['Which number is bigger: 15 or 12?', '15', '12', 'Same', 'Cannot tell'],
        ['“Seven” is the number?', '7', '6', '8', '17'],
        ['Zero means?', 'Nothing', 'One', 'Many', 'Ten']],
      h: [['Count and write', '✏️', 'Count things at home.', ['Count shoes, spoons and windows.', 'Write the numbers and number names.', 'Which is most?']]] },
    { n: 3, title: 'Numbers up to 100', unit: 'Term 1',
      c: [['Tens and ones', '**10 ones make 1 ten.** **47** = **4 tens and 7 ones**.', '🥢', '47 = 40 + 7'], ['Counting in tens', '**10, 20, 30, 40, 50, 60, 70, 80, 90, 100**.', '🔟'], ['Before, after, between', '**Before 50** is 49. **After 50** is 51. **Between 49 and 51** is 50.', '', '49 · 50 · 51'], ['Bigger number', 'Compare the **tens** first: **62 > 58** because 6 tens > 5 tens. If tens are the same, compare **ones**: **45 > 43**.', '🐊', '62 > 58']],
      f: [['6 tens and 3 ones = ____', '63', '36', '9', '603'], ['10 tens = ____', '100', '10', '1000', '110'], ['Between 79 and 81 is ____.', '80', '78', '82', '70'], ['In 58 the tens digit is ____.', '5', '8', '58', '0'], ['After 99 comes ____.', '100', '98', '90', '101']],
      t: [['34 has 3 tens and 4 ones.', 1], ['58 > 62', 0, '62 > 58'], ['10 ones make 1 ten.', 1]],
      m: [['30', 'thirty'], ['40', 'forty'], ['50', 'fifty'], ['70', 'seventy'], ['90', 'ninety']],
      x: [tens, place, cmp, next],
      q: [['How many tens are in 40?', '4', '40', '10', '14'],
        ['What comes between 56 and 58?', '57', '55', '59', '65'],
        ['Which is the biggest number?', '91', '19', '79', '89'],
        ['3 tens and 5 ones make?', '35', '53', '8', '305'],
        ['Count in tens: 10, 20, 30, ...?', '40', '31', '35', '50']],
      h: [['Stick bundles', '🥢', 'Make numbers with sticks.', ['Tie bundles of 10 sticks.', 'Show 23, 41 and 35.', 'Ask someone to check.']]] },
    { n: 4, title: 'Addition', unit: 'Term 1',
      c: [['Putting together', '**4** mangoes and **3** mangoes = **7** mangoes. **4 + 3 = 7**.', '🥭', '4 + 3 = 7'], ['Count on', 'Start with the **bigger** number and count on: **8 + 3** → 9, 10, **11**.', '👆', '8 + 3 = 11'], ['Order does not matter', '**2 + 5 = 5 + 2 = 7**.', '🔄', '2 + 5 = 5 + 2'], ['Adding tens', '**20 + 30 = 50** (2 tens + 3 tens = 5 tens). **23 + 4 = 27** — add the ones.', '', '23 + 4 = 27']],
      f: [['6 + 3 = ____', '9', '8', '10', '63'], ['8 + 5 = ____', '13', '12', '14', '3'], ['20 + 30 = ____', '50', '23', '5', '60'], ['7 + 0 = ____', '7', '0', '70', '8'], ['32 + 5 = ____', '37', '82', '35', '36']],
      t: [['3 + 4 = 4 + 3', 1], ['9 + 1 = 11', 0, '9 + 1 = 10'], ['Adding 0 keeps the number the same.', 1]],
      x: [add(10), add(20), story],
      q: [['2 + 3 = ?', '5', '4', '6', '23'],
        ['4 + 4 = ?', '8', '6', '9', '44'],
        ['You have 3 apples and get 2 more. How many now?', '5', '1', '6', '32'],
        ['10 + 7 = ?', '17', '3', '71', '107'],
        ['5 + 0 = ?', '5', '0', '50', '1']],
      h: [['Domino sums', '🁫', 'Add with dominoes or dice.', ['Roll two dice.', 'Add the dots.', 'Write 10 sums.']]] },
    { n: 5, title: 'Subtraction', unit: 'Term 1',
      c: [['Taking away', '**9** balloons, **4** burst. **9 − 4 = 5** left.', '🎈', '9 − 4 = 5'], ['Count back', '**12 − 3** → 11, 10, **9**.', '⬅️', '12 − 3 = 9'], ['How many more?', '**Riya** has 8 stickers, **Aman** has 5. Riya has **8 − 5 = 3** more.', '⭐', '8 − 5 = 3'], ['Check with adding', 'If **9 − 4 = 5**, then **5 + 4 = 9**. Adding checks subtracting!', '✅']],
      f: [['10 − 4 = ____', '6', '14', '5', '7'], ['15 − 5 = ____', '10', '20', '5', '11'], ['8 − 8 = ____', '0', '8', '16', '1'], ['48 − 6 = ____', '42', '54', '44', '41']],
      t: [['9 − 4 = 5 and 5 + 4 = 9', 1], ['7 − 2 = 9', 0, '7 − 2 = 5'], ['Subtracting 0 keeps the number the same.', 1]],
      x: [sub(10), sub(20), story],
      q: [['5 − 2 = ?', '3', '7', '2', '4'],
        ['9 − 4 = ?', '5', '13', '4', '6'],
        ['There were 8 birds. 3 flew away. How many are left?', '5', '11', '3', '6'],
        ['10 − 10 = ?', '0', '10', '20', '1'],
        ['7 − 1 = ?', '6', '8', '5', '71']],
      h: [['Snack subtraction', '🍪', 'Subtract with snacks.', ['Put 10 grapes on a plate.', 'Eat some and count what is left.', 'Write the sum: 10 − 3 = 7.']]] },
    { n: 6, title: 'Patterns and ordinal numbers', unit: 'Term 2',
      c: [['Patterns', 'A **pattern** repeats in order: **🔴🟢🔴🟢**, **AB AB**, **1 2 3, 1 2 3**.', '🔴 🟢'], ['Number patterns', 'Skip count by **2**: 2, 4, 6, 8. By **5**: 5, 10, 15, 20. By **10**: 10, 20, 30.', '', '2 4 6 8'], ['Ordinal numbers', 'Position in a line: **1st** first, **2nd** second, **3rd** third, **4th** fourth, **5th** fifth.', '🥇 🥈 🥉']],
      f: [['2, 4, 6, ____', '8', '7', '10', '9'], ['5, 10, 15, ____', '20', '16', '25', '30'], ['10, 20, 30, ____', '40', '31', '50', '35'], ['The winner of a race comes ____.', 'first', 'last', 'third', 'fifth'], ['After 2nd comes ____.', '3rd', '4th', '1st', '5th']],
      t: [['1st means first.', 1], ['5, 10, 15, 25 is counting by 5.', 0, 'After 15 comes 20.'], ['A pattern repeats.', 1]],
      m: [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['4th', 'fourth'], ['5th', 'fifth']],
      o: [{ q: 'Put in order', items: ['first', 'second', 'third', 'fourth', 'fifth'] }],
      x: [skip],
      q: [['Next in the pattern 2, 4, 6, 8, ...?', '10', '9', '12', '7'],
        ['Next in the pattern 🔴🔵🔴🔵🔴 ...?', '🔵', '🔴', '🟢', '🟡'],
        ['The child who comes after the 2nd is the?', '3rd', '1st', '4th', '5th'],
        ['Next in 5, 10, 15, 20, ...?', '25', '21', '30', '22'],
        ['Who wins the race?', 'The one who is 1st', 'The one who is last', 'The 5th', 'The 10th']],
      h: [['Make a pattern', '🎨', 'Make a pattern with things at home.', ['Use spoons and forks: spoon, fork, spoon, fork.', 'Make a 3-colour bead pattern.', 'Ask someone what comes next.']]] },
    { n: 7, title: 'Measurement', unit: 'Term 2',
      c: [['Long and short', 'A **train** is longer than a **car**. We can measure with **hand spans**, **footsteps** or a **ruler**.', '🚆 🚗 📏'], ['Heavy and light', 'A **bag of rice** is heavier than a **pencil**. A **weighing balance** tells which is heavier: the heavier side goes **down**.', '⚖️'], ['Tall and short', 'A **giraffe** is taller than a **dog**.', '🦒 🐕'], ['Holds more', 'A **bucket** holds more water than a **glass**.', '🪣 🥛']],
      f: [['A bucket holds ____ water than a cup.', 'more', 'less', 'no', 'the same'], ['On a balance, the heavier side goes ____.', 'down', 'up', 'left', 'away'], ['We measure length with a ____.', 'ruler', 'clock', 'balance', 'jug'], ['A giraffe is ____ than a goat.', 'taller', 'shorter', 'smaller', 'lighter']],
      t: [['A pencil is heavier than a schoolbag.', 0], ['A train is longer than a car.', 1], ['We can measure with hand spans.', 1]],
      m: [['📏 ruler', 'length'], ['⚖️ balance', 'weight'], ['🫙 jug', 'how much it holds'], ['🕐 clock', 'time']],
      s: { q: 'Heavy or light?', bins: ['Heavy', 'Light'], items: [['🍉 watermelon', 0], ['🧱 brick', 0], ['📚 pile of books', 0], ['🪶 feather', 1], ['🍃 leaf', 1], ['📄 paper', 1]] },
      q: [['Which is longer?', 'A train', 'A pencil', 'A spoon', 'An eraser'],
        ['Which is heavier?', 'An elephant', 'A mouse', 'A feather', 'A leaf'],
        ['Which is taller?', 'A giraffe', 'A cat', 'A hen', 'A rabbit'],
        ['Which holds more water?', 'A bucket', 'A cup', 'A spoon', 'A bottle cap'],
        ['Which is lighter?', 'A balloon', 'A brick', 'A bag of rice', 'A table']],
      h: [['Hand spans', '✋', 'Measure with your hand.', ['How many hand spans long is your table?', 'How many footsteps long is your room?', 'Compare with an adult\'s span.']]] },
    { n: 8, title: 'Time', unit: 'Term 2',
      c: [['Parts of the day', '**Morning** (wake up), **afternoon** (lunch), **evening** (play), **night** (sleep).', '🌅 ☀️ 🌇 🌙'], ['Days of the week', '**Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday** — 7 days.', '📅'], ['O\'clock', 'When the **long hand** is at **12**, read the **short hand**: short hand at 3 → **3 o\'clock**.', '🕒', '3:00'], ['Months', 'A year has **12 months**: January, February, March … December.', '🗓️']],
      f: [['A week has ____ days.', '7', '5', '12', '30'], ['A year has ____ months.', '12', '7', '10', '30'], ['The day after Friday is ____.', 'Saturday', 'Thursday', 'Sunday', 'Monday'], ['We sleep at ____.', 'night', 'noon', 'morning', 'afternoon'], ['The first month is ____.', 'January', 'December', 'March', 'June']],
      t: [['Sunday comes after Saturday.', 1], ['The long hand shows the hour.', 0, 'The short hand shows the hour.'], ['December is the last month.', 1]],
      m: [['🌅', 'morning'], ['☀️', 'afternoon'], ['🌇', 'evening'], ['🌙', 'night'], ['🗓️', '12 months']],
      o: [{ q: 'Put the days in order', items: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] }, { q: 'Put my day in order', items: ['🌅 wake up', '🪥 brush', '🏫 school', '🍽️ lunch', '🌙 sleep'] }],
      q: [['How many days are in a week?', '7', '5', '6', '10'],
        ['The day after Monday is?', 'Tuesday', 'Sunday', 'Friday', 'Thursday'],
        ['We eat breakfast in the?', 'Morning', 'Night', 'Afternoon only', 'Midnight'],
        ['When both clock hands point to 12 at noon, it is?', '12 o’clock', '6 o’clock', '3 o’clock', '9 o’clock'],
        ['The first month of the year is?', 'January', 'December', 'March', 'June']],
      h: [['Paper clock', '🕒', 'Make a paper clock.', ['Draw a circle and write 1 to 12.', 'Make two hands with a pin.', 'Show 7 o\'clock and 9 o\'clock.']]] },
    { n: 9, title: 'Money', unit: 'Term 2',
      c: [['Our money', 'Indian money is the **rupee (₹)**. Coins: **₹1, ₹2, ₹5, ₹10, ₹20**. Notes: **₹10, ₹20, ₹50, ₹100, ₹200, ₹500**.', '🪙 💵'], ['Making amounts', '**₹10** = two **₹5** coins = five **₹2** coins = ten **₹1** coins.', '', '₹5 + ₹5 = ₹10'], ['Shopping', 'A pencil costs **₹5**. An eraser costs **₹3**. Together **₹8**.', '✏️ 🧽', '₹5 + ₹3 = ₹8']],
      f: [['₹5 + ₹5 = ₹____', '10', '5', '55', '15'], ['Two ₹2 coins make ₹____.', '4', '2', '22', '3'], ['₹10 − ₹3 = ₹____', '7', '13', '3', '6'], ['The sign for rupee is ____.', '₹', '$', '£', '€']],
      t: [['₹ is the sign for rupee.', 1], ['Five ₹2 coins make ₹10.', 1], ['A ₹1 coin is worth more than a ₹5 coin.', 0]],
      x: [money],
      q: [['₹5 + ₹5 = ?', '₹10', '₹5', '₹55', '₹15'],
        ['Which is more money?', '₹10', '₹2', '₹5', '₹1'],
        ['A pencil costs ₹3. Two pencils cost?', '₹6', '₹5', '₹3', '₹9'],
        ['You have ₹10 and spend ₹4. Left?', '₹6', '₹14', '₹4', '₹5'],
        ['Our money is called?', 'Rupee', 'Dollar', 'Pound', 'Yen']],
      h: [['Toy shop', '🛒', 'Play shop.', ['Put price tags on 5 toys.', 'Pay with paper coins.', 'Give change.']]] },
    { n: 10, title: 'Data handling', unit: 'Term 2',
      c: [['Collecting information', 'Ask friends: **Which fruit do you like?** Write a mark for each answer.', '🍎 🍌 🥭'], ['Tally marks', 'Make a line **|** for each one. The 5th line goes **across**: **卌** = 5.', '', '|||| = 4 · 卌 = 5'], ['Pictures to count', 'A **pictograph** uses pictures: 🍎🍎🍎 = 3 children like apples.', '📊']],
      f: [['卌 stands for ____.', '5', '4', '6', '10'], ['|||| stands for ____.', '4', '5', '3', '6'], ['卌 || stands for ____.', '7', '5', '2', '8']],
      t: [['Tally marks help us count.', 1], ['卌 means 4.', 0, '卌 means 5.'], ['A pictograph uses pictures.', 1]],
      q: [['Tally marks help us to?', 'Count things', 'Draw pictures', 'Colour', 'Read stories'], ['If there are 3 🍎 and 5 🍌, which fruit is more?', 'Banana', 'Apple', 'Both are same', 'Neither'], ['|||| means?', '4', '3', '5', '2'], ['If 4 children like red and 2 like blue, how many children in all?', '6', '2', '8', '4'], ['🍎🍎🍎 apples, 🍌🍌 bananas. Which is liked more?', 'Apples', 'Bananas', 'Both same', 'None']],
      m: [['|', '1'], ['||', '2'], ['|||', '3'], ['卌', '5']],
      h: [['Family survey', '📋', 'Ask your family a question.', ['Ask: "Tea, milk or juice?"', 'Make tally marks.', 'Which is the favourite?']]] }
  ] });
})();

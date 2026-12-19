/* Class 2 Maths — general CBSE topics, in our own words. Format: SYL.course in syllabus/learn.js. x: exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (v >= 0 && !s[v] && o.length < 3) { s[v] = 1; o.push(String(v)); } }); return o; }
  function ex(t, f) { return { t: t, n: 8, g: f }; }
  var NAMES = ['Riya', 'Aman', 'Sara', 'Kabir', 'Meera', 'Arjun'];
  function nm() { return NAMES[R(0, NAMES.length - 1)]; }
  var place3 = ex('Place value', function () { var n = R(101, 999), k = R(0, 2), d = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10][k], v = d * [100, 10, 1][k]; return ['What is the place value of the ' + ['hundreds', 'tens', 'ones'][k] + ' digit in ' + n + '?', String(v)].concat(W(v, [d, v * 10, d * 100 === v ? d * 10 : d * 100, v + 1])); });
  var expand = ex('Expanded form', function () { var h = R(1, 9), t = R(0, 9), o = R(0, 9), n = h * 100 + t * 10 + o; return [h * 100 + ' + ' + t * 10 + ' + ' + o + ' = ?', String(n)].concat(W(n, [h * 100 + o * 10 + t, t * 100 + h * 10 + o, n + 100])); });
  var cmp = ex('Biggest number', function () { var a = R(100, 999), b = R(100, 999), c = R(100, 999); if (a === b || b === c || a === c) { b = a + 11; c = a + 101 > 999 ? a - 37 : a + 101; } return ['Which is the biggest: ' + a + ', ' + b + ', ' + c + '?', String(Math.max(a, b, c))].concat([a, b, c].filter(function (v) { return v !== Math.max(a, b, c); }).map(String)); });
  var add2 = ex('Add (with carrying)', function () { var a = R(15, 79), b = R(12, 99 - a), s = a + b; return [a + ' + ' + b + ' = ?', String(s)].concat(W(s, [s - 10, s + 10, s + 1, s - 1])); });
  var add3 = ex('Add 3-digit numbers', function () { var a = R(105, 599), b = R(102, 999 - a), s = a + b; return [a + ' + ' + b + ' = ?', String(s)].concat(W(s, [s - 10, s + 10, s - 100])); });
  var sub2 = ex('Subtract (with borrowing)', function () { var a = R(31, 99), b = R(12, a - 5), d = a - b; return [a + ' − ' + b + ' = ?', String(d)].concat(W(d, [d + 10, d - 10, d + 1, a + b])); });
  var sub3 = ex('Subtract 3-digit numbers', function () { var a = R(300, 999), b = R(101, a - 50), d = a - b; return [a + ' − ' + b + ' = ?', String(d)].concat(W(d, [d + 10, d - 10, d + 100])); });
  var story = ex('Word problems', function () { var k = R(0, 3), a = R(20, 60), b = R(10, 35), n = nm();
    if (k === 0) return [n + ' has ' + a + ' stickers and gets ' + b + ' more. How many stickers now?', String(a + b)].concat(W(a + b, [a + b + 10, a - b, a + b - 1]));
    if (k === 1) { var t = a + b; return ['A bus has ' + t + ' people. ' + b + ' get off. How many are left?', String(a)].concat(W(a, [t + b, a + 10, a - 1])); }
    if (k === 2) return ['A shop sold ' + a + ' pens on Monday and ' + b + ' on Tuesday. How many in all?', String(a + b)].concat(W(a + b, [a + b - 10, a - b, a + b + 1]));
    var tt = a + b; return [n + ' had ₹' + tt + ' and spent ₹' + b + '. How much is left?', '₹' + a].concat(W(a, [tt + b, a + 10, a - 1]).map(function (v) { return '₹' + v; })); });
  var mul = ex('Multiplication tables', function () { var a = R(2, 5), b = R(1, 10), p = a * b; return [a + ' × ' + b + ' = ?', String(p)].concat(W(p, [p + a, p - a, a + b, p + 1])); });
  var mulPic = ex('Groups', function () { var a = R(2, 5), b = R(2, 5), e = ['🍎', '⭐', '🐟', '🌸'][R(0, 3)], g = []; for (var i = 0; i < a; i++) g.push('(' + new Array(b + 1).join(e) + ')'); return [g.join(' ') + ' — ' + a + ' groups of ' + b + ' = ?', String(a * b)].concat(W(a * b, [a + b, a * b + b, a * b - 1])); });
  var div = ex('Sharing equally', function () { var a = R(2, 5), b = R(2, 6), t = a * b; return [t + ' sweets shared equally among ' + a + ' children. Each gets?', String(b)].concat(W(b, [b + 1, b - 1, t - a, a])); });
  var money = ex('Money', function () { var a = R(10, 60), b = R(5, 35), s = a + b; return ['A book costs ₹' + a + ' and a pen ₹' + b + '. Total?', '₹' + s].concat(W(s, [s + 10, s - 10, a - b]).map(function (v) { return '₹' + v; })); });
  var clock = ex('Telling time', function () { var h = R(1, 12), m = [0, 15, 30, 45][R(0, 3)], wd = ['o\'clock', 'quarter past', 'half past', 'quarter to'][m / 15]; var ans = m === 0 ? h + ' o\'clock' : m === 45 ? 'quarter to ' + (h % 12 + 1) : wd + ' ' + h; return ['How do we say ' + h + ':' + (m < 10 ? '0' : '') + m + '?', ans, h + ' o\'clock' === ans ? 'half past ' + h : h + ' o\'clock', 'quarter past ' + (h % 12 + 1), 'half past ' + (h % 12 + 1)]; });
  SYL.course({ cls: 2, id: 'maths', ch: [
    { n: 1, title: 'Numbers up to 1000', unit: 'Term 1',
      c: [['Hundreds', '**10 tens = 1 hundred.** Three-digit numbers have **hundreds, tens and ones**.', '💯', '100 = 10 tens'], ['Place value', 'In **358**: 3 is in the **hundreds** place (300), 5 in the **tens** place (50), 8 in the **ones** place (8).', '', '358 = 300 + 50 + 8'], ['Number names', '**358** — three hundred fifty-eight. **604** — six hundred four. **1000** — one thousand.', ''], ['Comparing', 'Compare **hundreds** first, then tens, then ones: **452 > 425**. **Ascending** = small to big. **Descending** = big to small.', '🐊', '452 > 425']],
      f: [['10 tens make ____.', '100', '10', '1000', '110'], ['In 472, the digit in the tens place is ____.', '7', '4', '2', '70'], ['300 + 40 + 6 = ____', '346', '364', '643', '3406'], ['The number just after 999 is ____.', '1000', '998', '9999', '100'], ['Small to big order is called ____.', 'ascending', 'descending', 'sideways', 'random']],
      t: [['In 815, 8 is in the hundreds place.', 1], ['425 > 452', 0, '452 > 425'], ['604 is read as six hundred four.', 1]],
      m: [['100', 'one hundred'], ['250', 'two hundred fifty'], ['509', 'five hundred nine'], ['1000', 'one thousand']],
      o: [{ q: 'Ascending order', items: ['128', '281', '382', '812', '821'] }],
      x: [place3, expand, cmp],
      q: [['How many hundreds are in 600?', '6', '60', '600', '16'],
        ['In 472, the digit 7 is in which place?', 'Tens', 'Ones', 'Hundreds', 'Thousands'],
        ['Which number is greater: 589 or 598?', '598', '589', 'Both are equal', 'Cannot tell'],
        ['What comes just after 399?', '400', '398', '390', '500'],
        ['Three hundred and five is written as?', '305', '350', '3005', '530']],
      h: [['Number cards', '🃏', 'Make 3-digit numbers.', ['Write digits 0-9 on cards.', 'Pick 3 cards and make the biggest and smallest number.', 'Read them aloud.']]] },
    { n: 2, title: 'Addition', unit: 'Term 1',
      c: [['Adding in columns', 'Write **ones under ones, tens under tens**. Add the **ones** first.', '', '34 + 25 = 59'], ['Carrying', 'If the ones add up to **10 or more**, carry **1 ten** to the tens column: **38 + 25** → 8 + 5 = 13, write 3 carry 1 → **63**.', '🎒', '38 + 25 = 63'], ['Adding in your head', '**46 + 30** — add tens: 76. **46 + 9** — add 10 then take 1: 55.', '🧠', '46 + 9 = 55']],
      f: [['34 + 25 = ____', '59', '69', '58', '9'], ['38 + 25 = ____', '63', '53', '513', '64'], ['46 + 9 = ____', '55', '45', '56', '65'], ['120 + 230 = ____', '350', '340', '250', '3500']],
      t: [['We add the ones first.', 1], ['47 + 6 = 43', 0, '47 + 6 = 53'], ['When ones add to more than 9, we carry.', 1]],
      x: [add2, add3, story],
      q: [['245 + 132 = ?', '377', '367', '387', '477'],
        ['68 + 27 = ?', '95', '85', '96', '105'],
        ['There are 36 boys and 45 girls. How many children in all?', '81', '71', '91', '9'],
        ['300 + 400 = ?', '700', '600', '7000', '70'],
        ['When ones add up to more than 9, we?', 'Carry to the tens', 'Stop', 'Subtract', 'Write zero']],
      h: [['Shopping bill', '🧾', 'Add a real bill.', ['Take a shop bill with 2–3 items.', 'Add the prices yourself.', 'Check with the total.']]] },
    { n: 3, title: 'Subtraction', unit: 'Term 1',
      c: [['Subtracting in columns', 'Ones under ones. Subtract **ones first**, then tens.', '', '58 − 23 = 35'], ['Borrowing', '**52 − 27**: 2 − 7 cannot be done, so borrow 1 ten: 12 − 7 = 5, then 4 − 2 = 2 → **25**.', '🔄', '52 − 27 = 25'], ['Check it', 'Add the answer to the smaller number: **25 + 27 = 52** ✔.', '✅']],
      f: [['58 − 23 = ____', '35', '81', '45', '25'], ['52 − 27 = ____', '25', '35', '79', '24'], ['90 − 40 = ____', '50', '130', '40', '60'], ['If 70 − 25 = 45, then 45 + 25 = ____', '70', '45', '20', '95']],
      t: [['We subtract ones first.', 1], ['61 − 9 = 58', 0, '61 − 9 = 52'], ['We can check subtraction by adding.', 1]],
      x: [sub2, sub3, story],
      q: [['85 − 32 = ?', '53', '63', '43', '117'],
        ['70 − 26 = ?', '44', '54', '56', '46'],
        ['Riya had 50 stickers and gave away 18. How many are left?', '32', '42', '68', '22'],
        ['500 − 200 = ?', '300', '700', '200', '250'],
        ['To check 64 − 20 = 44, we add?', '44 + 20', '64 + 20', '44 + 64', '20 − 44']],
      h: [['How much change?', '🪙', 'Play shop.', ['Pay ₹50 for a toy worth ₹32.', 'Work out the change.', 'Do it for 3 toys.']]] },
    { n: 4, title: 'Multiplication', unit: 'Term 2',
      c: [['Repeated adding', '**3 + 3 + 3 + 3** = 4 threes = **4 × 3 = 12**.', '🍎', '4 × 3 = 12'], ['Groups', '**5 groups of 2** = 5 × 2 = **10**. × means "**groups of**" or "**times**".', '🧺'], ['Tables', 'Table of **2**: 2, 4, 6, 8, 10 … Table of **5**: 5, 10, 15, 20 … Table of **10**: 10, 20, 30 …', '📋'], ['Order does not matter', '**3 × 4 = 4 × 3 = 12**.', '🔄']],
      f: [['4 × 3 = ____', '12', '7', '43', '1'], ['5 × 2 = ____', '10', '7', '52', '3'], ['2 + 2 + 2 = 3 × ____', '2', '3', '6', '0'], ['5 × 10 = ____', '50', '15', '510', '5'], ['Any number × 1 = ____', 'the same number', '1', '0', '10']],
      t: [['3 × 4 = 4 × 3', 1], ['5 × 3 = 8', 0, '5 × 3 = 15'], ['Multiplication is repeated addition.', 1]],
      x: [mulPic, mul],
      q: [['3 × 4 = ?', '12', '7', '15', '9'],
        ['5 + 5 + 5 + 5 is the same as?', '4 × 5', '5 × 5', '4 + 5', '20 × 5'],
        ['How many legs do 3 cows have?', '12', '9', '6', '15'],
        ['2 × 9 = ?', '18', '11', '16', '29'],
        ['10 × 6 = ?', '60', '16', '66', '600']],
      h: [['Table song', '🎵', 'Say tables while skipping.', ['Skip and say the table of 2.', 'Clap the table of 5.', 'Stamp the table of 10.']]] },
    { n: 5, title: 'Division (sharing)', unit: 'Term 2',
      c: [['Sharing equally', '**12** laddoos shared by **3** friends → each gets **4**. **12 ÷ 3 = 4**.', '🍬', '12 ÷ 3 = 4'], ['Grouping', '**10** socks in pairs → **5** pairs. **10 ÷ 2 = 5**.', '🧦'], ['Link with tables', '**3 × 4 = 12**, so **12 ÷ 3 = 4** and **12 ÷ 4 = 3**.', '🔗']],
      f: [['12 ÷ 3 = ____', '4', '3', '9', '15'], ['10 ÷ 2 = ____', '5', '8', '12', '2'], ['20 ÷ 5 = ____', '4', '5', '15', '25'], ['If 6 × 3 = 18, then 18 ÷ 3 = ____', '6', '3', '18', '21']],
      t: [['Division means sharing equally.', 1], ['15 ÷ 5 = 10', 0, '15 ÷ 5 = 3'], ['8 ÷ 2 = 4', 1]],
      x: [div],
      q: [['12 sweets shared equally by 3 children. Each gets?', '4', '3', '6', '9'],
        ['20 ÷ 5 = ?', '4', '5', '15', '25'],
        ['10 pencils in groups of 2. How many groups?', '5', '2', '8', '12'],
        ['18 ÷ 2 = ?', '9', '8', '16', '20'],
        ['Sharing equally is called?', 'Division', 'Addition', 'Subtraction', 'Counting']],
      h: [['Fair share', '🍪', 'Share snacks equally.', ['Take 12 biscuits.', 'Share them among 3 or 4 people.', 'Is anything left over?']]] },
    { n: 6, title: 'Shapes and patterns', unit: 'Term 2',
      c: [['Faces, edges, corners', 'A **cube** has 6 faces, 12 edges, 8 corners. A **sphere** has 1 curved face and no corners.', '🎲 ⚽'], ['Straight and curved lines', 'A **ruler** draws **straight** lines. A **bangle** has a **curved** line.', '📏 ⭕'], ['Patterns', 'Shapes and numbers repeat or grow: **2, 4, 6, 8**; **△○△○**; **1, 3, 5, 7**.', '🔺 ⚪']],
      f: [['A cube has ____ faces.', '6', '4', '8', '12'], ['A cube has ____ corners.', '8', '6', '12', '4'], ['1, 3, 5, 7, ____', '9', '8', '10', '11'], ['A ____ draws straight lines.', 'ruler', 'bangle', 'coin', 'ball']],
      t: [['A sphere has no corners.', 1], ['A cube has 4 faces.', 0, 'A cube has 6 faces.'], ['A bangle is curved.', 1]],
      m: [['🎲 cube', '6 faces'], ['⚽ sphere', 'no corners'], ['🔺 triangle', '3 sides'], ['🟥 square', '4 equal sides']],
      q: [['How many corners does a triangle have?', '3', '4', '2', '0'],
        ['A ball is shaped like a?', 'Sphere', 'Cube', 'Cone', 'Cylinder'],
        ['A dice is shaped like a?', 'Cube', 'Sphere', 'Cone', 'Cylinder'],
        ['How many faces does a cube have?', '6', '4', '8', '12'],
        ['Next in the pattern ○ △ ○ △ ○ ...?', '△', '○', '□', '☆']],
      h: [['Rangoli pattern', '🎨', 'Make a pattern.', ['Draw a repeating pattern border with shapes.', 'Use 2 colours.', 'Explain the rule.']]] },
    { n: 7, title: 'Measurement', unit: 'Term 3',
      c: [['Length', 'We measure length in **centimetres (cm)** and **metres (m)**. **100 cm = 1 m**.', '📏'], ['Weight', 'We weigh in **grams (g)** and **kilograms (kg)**. **1000 g = 1 kg**.', '⚖️'], ['Capacity', 'We measure liquids in **litres (L)**. A big bottle holds 1 litre.', '🧴']],
      f: [['100 cm = ____ m', '1', '10', '100', '1000'], ['1000 g = ____ kg', '1', '10', '100', '0'], ['Milk is measured in ____.', 'litres', 'metres', 'kilograms', 'centimetres'], ['A pencil is about 15 ____ long.', 'cm', 'm', 'kg', 'L']],
      t: [['We measure weight in kilograms.', 1], ['A door is about 2 cm tall.', 0, 'It is about 2 m tall.'], ['1 m = 100 cm', 1]],
      m: [['length', 'metre'], ['weight', 'kilogram'], ['liquid', 'litre'], ['short length', 'centimetre']],
      s: { q: 'What do we use?', bins: ['cm / m', 'g / kg', 'litres'], items: [['height of a door', 0], ['length of a pencil', 0], ['weight of rice', 1], ['weight of an apple', 1], ['water in a bucket', 2], ['milk in a jug', 2]] },
      q: [['We measure length in?', 'Metres and centimetres', 'Kilograms', 'Litres', 'Hours'],
        ['We measure weight in?', 'Kilograms and grams', 'Metres', 'Litres', 'Minutes'],
        ['We measure milk in?', 'Litres', 'Metres', 'Kilograms', 'Days'],
        ['Which is heavier?', 'A watermelon', 'A feather', 'A leaf', 'A paper'],
        ['1 metre = ?', '100 centimetres', '10 centimetres', '1000 centimetres', '50 centimetres']],
      h: [['Measure me', '📏', 'Measure with a tape.', ['Measure your height in cm.', 'Weigh a bag of rice on a kitchen scale.', 'Write your results.']]] },
    { n: 8, title: 'Time and calendar', unit: 'Term 3',
      c: [['Reading the clock', 'Short hand = **hours**. Long hand = **minutes**. Long hand at 6 → **half past**. At 3 → **quarter past**. At 9 → **quarter to**.', '🕧', '4:30 = half past 4'], ['Time facts', '**60 minutes = 1 hour.** **24 hours = 1 day.** **7 days = 1 week.**', '⏰'], ['Calendar', 'A year has **12 months** and **365 days**. Months have 30 or 31 days; **February** has 28 (29 in a leap year).', '📅']],
      f: [['1 hour = ____ minutes', '60', '100', '30', '24'], ['1 day = ____ hours', '24', '12', '60', '7'], ['A year has ____ months.', '12', '10', '7', '365'], ['February usually has ____ days.', '28', '30', '31', '27'], ['When the long hand is at 6 it is ____.', 'half past', 'o\'clock', 'quarter past', 'quarter to']],
      t: [['A week has 7 days.', 1], ['An hour has 100 minutes.', 0, 'An hour has 60 minutes.'], ['December has 31 days.', 1]],
      o: [{ q: 'Months in order', items: ['January', 'February', 'March', 'April', 'May', 'June'] }],
      x: [clock],
      q: [['How many days are there in a week?', '7', '5', '10', '12'],
        ['How many months are there in a year?', '12', '10', '7', '30'],
        ['How many minutes make 1 hour?', '60', '100', '30', '24'],
        ['The short hand of a clock shows the?', 'Hour', 'Minute', 'Second', 'Day'],
        ['Which month comes after March?', 'April', 'May', 'February', 'June']],
      h: [['My timetable', '🗓️', 'Write your day.', ['Note the time you wake up, eat and sleep.', 'Read them on a clock.', 'Find your birthday month on a calendar.']]] },
    { n: 9, title: 'Money', unit: 'Term 3',
      c: [['Rupees and paise', '**100 paise = ₹1.** We write ₹25.50 for 25 rupees 50 paise.', '🪙 💵'], ['Adding money', 'A pencil ₹8 + eraser ₹5 = **₹13**.', '✏️', '₹8 + ₹5 = ₹13'], ['Change', 'Pay ₹50 for something worth ₹35 → change = **₹15**.', '🧾', '₹50 − ₹35 = ₹15']],
      f: [['100 paise = ₹____', '1', '10', '100', '50'], ['₹20 + ₹15 = ₹____', '35', '25', '5', '45'], ['₹50 − ₹35 = ₹____', '15', '25', '85', '10'], ['Two ₹50 notes = ₹____', '100', '50', '25', '150']],
      t: [['100 paise make one rupee.', 1], ['Five ₹10 notes make ₹100.', 0, 'They make ₹50.'], ['Change is the money we get back.', 1]],
      x: [money],
      q: [['₹1 = how many paise?', '100', '10', '50', '1000'],
        ['₹10 + ₹5 + ₹2 = ?', '₹17', '₹15', '₹12', '₹18'],
        ['A toy costs ₹30. You give ₹50. How much change?', '₹20', '₹30', '₹80', '₹10'],
        ['Which is the most money?', '₹100 note', '₹50 note', '₹20 note', '₹10 coin'],
        ['Two ₹5 coins make?', '₹10', '₹5', '₹15', '₹25']],
      h: [['Market maths', '🛒', 'Go shopping with an adult.', ['Choose 2 items and add their prices.', 'Pay and count the change.', 'Write it down.']]] },
    { n: 10, title: 'Data handling', unit: 'Term 3',
      c: [['Tally marks', 'Count with tallies: **卌 ||** = 7.', '', '卌 = 5'], ['Pictographs', 'A **pictograph** shows data with pictures. 🍎 = 1 child. Count pictures to compare.', '📊'], ['Reading data', 'Find the **most**, **least** and **difference**.', '🔍']],
      f: [['卌 卌 = ____', '10', '5', '8', '2'], ['卌 ||| = ____', '8', '5', '3', '7'], ['A ____ uses pictures to show data.', 'pictograph', 'clock', 'ruler', 'calendar']],
      t: [['Tally marks are grouped in fives.', 1], ['卌 means 4.', 0, '卌 means 5.'], ['A pictograph uses pictures.', 1]],
      q: [['Tally marks for 5 are?', 'Four lines with one line across', 'Five dots', 'One circle', 'Two lines'], ['A chart that uses pictures to show numbers is a?', 'Pictograph', 'Map', 'Clock', 'Calendar'], ['If 🍎 = 2 apples, then 🍎🍎🍎 = ?', '6 apples', '3 apples', '5 apples', '2 apples'], ['Mango: 🥭🥭🥭🥭🥭, Apple: 🍎🍎🍎. How many more like mango?', '2', '8', '3', '5'], ['Cats: 卌 |, Dogs: 卌 卌. Which pet is liked more?', 'Dogs', 'Cats', 'Same', 'None']],
      m: [['卌', '5'], ['卌 |', '6'], ['卌 卌', '10'], ['||||', '4']],
      h: [['Class survey', '📋', 'Make a survey.', ['Ask 10 people their favourite colour.', 'Make tally marks.', 'Draw a pictograph.']]] }
  ] });
})();

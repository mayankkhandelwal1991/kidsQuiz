/* Class 4 Maths — general CBSE topics, in our own words. Format: SYL.course in syllabus/learn.js. x: exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (v >= 0 && !s[v] && o.length < 3) { s[v] = 1; o.push(String(v)); } }); return o; }
  function ex(t, f) { return { t: t, n: 8, g: f }; }
  function c(n) { return Number(n).toLocaleString('en-IN'); }
  var NAMES = ['Riya', 'Aman', 'Sara', 'Kabir', 'Meera', 'Arjun'];
  function nm() { return NAMES[R(0, 5)]; }
  var pv = ex('Place value', function () { var n = R(10000, 99999), k = R(0, 4), p = [10000, 1000, 100, 10, 1][k], d = Math.floor(n / p) % 10; if (!d) { n += p; d = 1; } var v = d * p; return ['Place value of ' + d + ' in ' + c(n) + ' (the ' + ['ten thousands', 'thousands', 'hundreds', 'tens', 'ones'][k] + ' digit)?', c(v)].concat(W(v, [d, v * 10, v / 10 >= 1 ? v / 10 : v * 100]).map(function (x) { return c(+x); })); });
  var round = ex('Rounding to nearest 10 / 100', function () { var k = R(0, 1), n = R(101, 9899), p = k ? 100 : 10, r = Math.round(n / p) * p; if (n % p === p / 2) n += 1, r = Math.round(n / p) * p; return ['Round ' + n + ' to the nearest ' + p + '.', String(r)].concat(W(r, [r + p, r - p, Math.floor(n / p) * p === r ? r + p : Math.floor(n / p) * p])); });
  var add = ex('Add', function () { var a = R(1200, 6000), b = R(1100, 3900), s = a + b; return [c(a) + ' + ' + c(b) + ' = ?', c(s)].concat(W(s, [s + 100, s - 10, s + 1000]).map(function (x) { return c(+x); })); });
  var sub = ex('Subtract', function () { var a = R(4000, 9999), b = R(1000, a - 500), d = a - b; return [c(a) + ' − ' + c(b) + ' = ?', c(d)].concat(W(d, [d + 100, d - 10, d + 1000]).map(function (x) { return c(+x); })); });
  var mul1 = ex('Multiply by 1 digit', function () { var a = R(112, 999), b = R(2, 9), p = a * b; return [a + ' × ' + b + ' = ?', c(p)].concat(W(p, [p + b, p - a, p + 10 * b]).map(function (x) { return c(+x); })); });
  var mul2 = ex('Multiply by 2 digits', function () { var a = R(12, 99), b = R(11, 49), p = a * b; return [a + ' × ' + b + ' = ?', c(p)].concat(W(p, [p + a, p - 10 * a, a * (b % 10)]).map(function (x) { return c(+x); })); });
  var mul10 = ex('Multiply by 10 and 100', function () { var a = R(12, 999), k = R(0, 1), m = k ? 100 : 10, p = a * m; return [a + ' × ' + m + ' = ?', c(p)].concat(W(p, [a * (k ? 10 : 100), p + m, a + m]).map(function (x) { return c(+x); })); });
  var div = ex('Divide', function () { var d = R(2, 9), q = R(12, 120), r = R(0, d - 1), n = d * q + r; return [n + ' ÷ ' + d + ' = ? (quotient, remainder)', 'Q ' + q + ', R ' + r, 'Q ' + (q + 1) + ', R ' + r, 'Q ' + q + ', R ' + ((r + 1) % d), 'Q ' + (q - 1) + ', R ' + (r + d > d - 1 ? r : r + d)]; });
  var story = ex('Word problems', function () { var k = R(0, 3), n = nm();
    if (k === 0) { var a = R(15, 48), b = R(12, 36); return ['A box holds ' + a + ' pencils. How many pencils in ' + b + ' boxes?', c(a * b)].concat(W(a * b, [a + b, a * b + a, a * (b - 1)]).map(function (x) { return c(+x); })); }
    if (k === 1) { var p = R(3, 9), q = R(14, 60); return [c(p * q) + ' mangoes are packed equally in ' + p + ' crates. How many in each crate?', String(q)].concat(W(q, [q + 1, q - 2, p * q - p])); }
    if (k === 2) { var x = R(1500, 4500), y = R(800, 2500); return ['A school has ' + c(x) + ' girls and ' + c(y) + ' boys. How many children in all?', c(x + y)].concat(W(x + y, [x - y, x + y + 100, x + y - 10]).map(function (v) { return c(+v); })); }
    var m = R(2000, 9000), s = R(500, m - 500); return [n + ' had ₹' + c(m) + ' and spent ₹' + c(s) + '. How much is left?', '₹' + c(m - s)].concat(W(m - s, [m + s, m - s + 100, m - s - 10]).map(function (v) { return '₹' + c(+v); })); });
  var frac = ex('Fraction of a number', function () { var d = [2, 3, 4, 5][R(0, 3)], q = R(2, 12), n = d * q; return ['1/' + d + ' of ' + n + ' = ?', String(q)].concat(W(q, [n - q, q + d, n / 2 === q ? q * 2 : n / 2])); });
  var eqf = ex('Equivalent fractions', function () { var a = R(1, 3), b = a + R(1, 4), m = R(2, 4); return [a + '/' + b + ' = ?/' + (b * m), String(a * m)].concat(W(a * m, [a + m, a * m + 1, b * m - a])); });
  var dec = ex('Money and decimals', function () { var r = R(12, 95), p = [25, 50, 75][R(0, 2)], r2 = R(5, 40), p2 = [25, 50][R(0, 1)], t = (r + r2) * 100 + p + p2; return ['₹' + r + '.' + p + ' + ₹' + r2 + '.' + p2 + ' = ?', '₹' + (t / 100).toFixed(2)].concat([(t + 100) / 100, (t - 50) / 100, (t + 10) / 100].map(function (v) { return '₹' + v.toFixed(2); })); });
  var peri = ex('Perimeter and area', function () { var l = R(3, 15), b = R(2, 12), k = R(0, 1), v = k ? l * b : 2 * (l + b); return [(k ? 'Area' : 'Perimeter') + ' of a rectangle ' + l + ' cm × ' + b + ' cm = ?', v + (k ? ' sq cm' : ' cm')].concat(W(v, [k ? 2 * (l + b) : l * b, l + b, v + 2]).map(function (x) { return x + (k ? ' sq cm' : ' cm'); })); });
  var time = ex('Time', function () { var h = R(1, 11), m = R(0, 11) * 5, d = R(1, 3) * 60 + [0, 15, 30, 45][R(0, 3)], e = h * 60 + m + d, eh = Math.floor(e / 60), em = e % 60; var f = function (hh, mm) { return ((hh - 1) % 12 + 1) + ':' + (mm < 10 ? '0' : '') + mm; }; return ['A film starts at ' + f(h, m) + ' and lasts ' + Math.floor(d / 60) + ' h ' + (d % 60) + ' min. When does it end?', f(eh, em), f(eh + 1, em), f(eh, (em + 30) % 60), f(eh - 1, em)]; });
  SYL.course({ cls: 4, id: 'maths', ch: [
    { n: 1, title: 'Large numbers', unit: 'Term 1',
      c: [['5-digit numbers', 'After **9,999** comes **10,000** (ten thousand). Places: **Ten Thousands, Thousands, Hundreds, Tens, Ones**.', '', 'TTh Th H T O'], ['Indian commas', 'Put a comma after the thousands: **45,672** — forty-five thousand six hundred seventy-two.', '', '45,672'], ['Expanded form', '**45,672 = 40,000 + 5,000 + 600 + 70 + 2**.', ''], ['Rounding', 'To the nearest **10**: look at the ones — 5 or more, round **up**. **347 → 350**. To the nearest **100**: look at the tens. **347 → 300**.', '🎯', '347 ≈ 350'], ['Roman numerals', '**I = 1, V = 5, X = 10, L = 50, C = 100**. **IV = 4, IX = 9, XIV = 14, XL = 40**.', '🏛️']],
      f: [['The smallest 5-digit number is ____.', '10,000', '9,999', '99,999', '11,111'], ['The greatest 4-digit number is ____.', '9,999', '1,000', '10,000', '9,000'], ['347 rounded to the nearest 10 is ____.', '350', '340', '300', '400'], ['XIV = ____', '14', '16', '9', '41'], ['L = ____', '50', '5', '100', '10']],
      t: [['10,000 comes just after 9,999.', 1], ['IX = 11', 0, 'IX = 9'], ['Rounding 862 to the nearest 100 gives 900.', 1]],
      m: [['I', '1'], ['V', '5'], ['X', '10'], ['L', '50'], ['C', '100']],
      o: [{ q: 'Ascending order', items: ['9,876', '10,234', '12,340', '23,401', '32,410'] }],
      x: [pv, round],
      q: [['The smallest 5-digit number is?', '10,000', '9,999', '99,999', '11,111'],
        ['Expanded form of 45,302?', '40,000 + 5,000 + 300 + 2', '4 + 5 + 3 + 0 + 2', '45,000 + 32', '40,000 + 500 + 30 + 2'],
        ['Roman numeral for 14?', 'XIV', 'XVI', 'IVX', 'XIIII'],
        ['Round 6,749 to the nearest hundred.', '6,700', '6,800', '7,000', '6,750'],
        ['Place value of 8 in 38,215?', '8,000', '800', '80,000', '8']],
      h: [['Number in news', '📰', 'Find big numbers.', ['Find 3 five-digit numbers in a newspaper.', 'Write them in words and expanded form.', 'Round each to the nearest hundred.']]] },
    { n: 2, title: 'Addition and subtraction', unit: 'Term 1',
      c: [['Column method', 'Line up the places. Add or subtract from the **ones** column. **Carry** or **borrow** when needed.', '', '3,456 + 2,789 = 6,245'], ['Estimate first', 'Round, then add to check: **3,456 + 2,789 ≈ 3,500 + 2,800 = 6,300**. The real answer should be close.', '🎯'], ['Check', 'Check subtraction by adding: **6,245 − 2,789 = 3,456**, and **3,456 + 2,789 = 6,245** ✔.', '✅']],
      f: [['3,456 + 2,789 = ____', '6,245', '5,245', '6,145', '6,235'], ['8,000 − 3,250 = ____', '4,750', '5,750', '4,850', '11,250'], ['Any number − 0 = ____', 'the same number', '0', '1', '10']],
      t: [['We can check subtraction by addition.', 1], ['5,000 + 5,000 = 50,000', 0, 'It is 10,000.'], ['Estimating helps check an answer.', 1]],
      x: [add, sub, story],
      q: [['4,567 + 2,345 = ?', '6,912', '6,812', '7,912', '6,902'],
        ['8,000 − 3,456 = ?', '4,544', '5,544', '4,654', '4,456'],
        ['Estimate 398 + 503 to the nearest hundred.', '900', '800', '1,000', '850'],
        ['A shop had 2,500 pens and sold 1,275. How many are left?', '1,225', '1,325', '1,275', '3,775'],
        ['To check 750 − 320 = 430, we add?', '430 + 320', '750 + 320', '430 + 750', '320 − 430']],
      h: [['Family budget', '🧾', 'Add up a monthly bill.', ['Take electricity, milk and grocery amounts with an adult.', 'Add them in columns.', 'Estimate first, then check.']]] },
    { n: 3, title: 'Multiplication', unit: 'Term 1',
      c: [['By 10, 100, 1000', 'Add zeros: **36 × 10 = 360**, **36 × 100 = 3,600**.', '0️⃣', '36 × 100 = 3,600'], ['By 1 digit', '**234 × 6**: 4×6 = 24 (write 4, carry 2) → 3×6+2 = 20 (write 0, carry 2) → 2×6+2 = 14 → **1,404**.', '', '234 × 6 = 1,404'], ['By 2 digits', '**46 × 23** = 46 × 3 + 46 × 20 = 138 + 920 = **1,058**.', '', '46 × 23 = 1,058'], ['Lattice method', 'Draw a grid, multiply digit by digit into boxes, then add along the **diagonals**. A different way to get the same answer!', '🔲']],
      f: [['36 × 10 = ____', '360', '3,600', '46', '306'], ['234 × 6 = ____', '1,404', '1,204', '1,424', '240'], ['46 × 23 = ____', '1,058', '1,068', '238', '920'], ['Any number × 0 = ____', '0', '1', 'the number', '10']],
      t: [['25 × 4 = 100', 1], ['12 × 100 = 120', 0, '12 × 100 = 1,200'], ['5 × 7 = 7 × 5', 1]],
      x: [mul10, mul1, mul2, story],
      q: [['56 × 10 = ?', '560', '5,600', '56', '66'],
        ['23 × 100 = ?', '2,300', '230', '23,000', '123'],
        ['125 × 4 = ?', '500', '450', '400', '525'],
        ['34 × 12 = ?', '408', '398', '348', '418'],
        ['A box has 24 pencils. How many in 15 boxes?', '360', '340', '390', '39']],
      h: [['Shopping multiply', '🛒', 'Multiply real prices.', ['Find the price of one item, e.g. a notebook ₹35.', 'Work out the cost of 12.', 'Check with a calculator.']]] },
    { n: 4, title: 'Division', unit: 'Term 1',
      c: [['Words', '**Dividend ÷ Divisor = Quotient**, with a **Remainder** left over. **Remainder < divisor**.', '', '17 ÷ 5 = 3 R 2'], ['Long division', '**Divide, Multiply, Subtract, Bring down** — repeat. **156 ÷ 4 = 39**.', '🪜', '156 ÷ 4 = 39'], ['Check', '**Quotient × Divisor + Remainder = Dividend**: 3 × 5 + 2 = 17 ✔.', '✅'], ['Rules', 'Number ÷ 1 = the number. Number ÷ itself = 1. 0 ÷ number = 0.', '']],
      f: [['17 ÷ 5 gives remainder ____.', '2', '3', '5', '0'], ['156 ÷ 4 = ____', '39', '38', '40', '41'], ['45 ÷ 45 = ____', '1', '45', '0', '90'], ['0 ÷ 9 = ____', '0', '9', '1', '90'], ['The remainder is always ____ than the divisor.', 'smaller', 'bigger', 'equal', 'double']],
      t: [['Q × D + R = Dividend', 1], ['A remainder can be bigger than the divisor.', 0], ['96 ÷ 8 = 12', 1]],
      m: [['dividend', 'number being divided'], ['divisor', 'number we divide by'], ['quotient', 'answer'], ['remainder', 'left over']],
      x: [div, story],
      q: [['84 ÷ 4 = ?', '21', '24', '20', '42'],
        ['In 45 ÷ 5 = 9, the number 45 is the?', 'Dividend', 'Divisor', 'Quotient', 'Remainder'],
        ['Any number divided by 1 gives?', 'The same number', '1', '0', '10'],
        ['250 sweets shared equally among 10 children. Each gets?', '25', '24', '20', '2,500'],
        ['Remainder when 29 is divided by 4?', '1', '2', '3', '0']],
      h: [['Fair shares', '🍬', 'Share sweets.', ['Take 25 sweets and share among 4 people.', 'How many each? How many left over?', 'Write it as division.']]] },
    { n: 5, title: 'Factors and multiples', unit: 'Term 2',
      c: [['Multiples', 'Multiples of **4**: 4, 8, 12, 16, 20 … (the 4 times table). There are **endless** multiples.', '♾️'], ['Factors', 'Factors of **12**: numbers that divide 12 exactly — **1, 2, 3, 4, 6, 12**.', '🧩'], ['Even and odd', '**Even** numbers end in 0, 2, 4, 6, 8. **Odd** numbers end in 1, 3, 5, 7, 9.', ''], ['Divisibility', 'By **2**: ends in an even digit. By **5**: ends in 0 or 5. By **10**: ends in 0.', '']],
      f: [['The first multiple of 7 is ____.', '7', '0', '1', '14'], ['A factor of 15 is ____.', '5', '4', '6', '7'], ['A number ending in 0 is divisible by ____.', '10', '3', '7', '9'], ['1 is a factor of ____ number.', 'every', 'no', 'only even', 'only odd']],
      t: [['24 is a multiple of 6.', 1], ['9 is a factor of 20.', 0, '9 does not divide 20 exactly.'], ['45 is divisible by 5.', 1]],
      m: [['factors of 6', '1, 2, 3, 6'], ['factors of 10', '1, 2, 5, 10'], ['multiples of 3', '3, 6, 9, 12'], ['multiples of 5', '5, 10, 15, 20']],
      s: { q: 'Even or odd?', bins: ['Even', 'Odd'], items: [['24', 0], ['108', 0], ['76', 0], ['330', 0], ['37', 1], ['91', 1], ['155', 1], ['209', 1]] },
      q: [['First three multiples of 6?', '6, 12, 18', '1, 2, 3', '6, 16, 26', '1, 6, 12'],
        ['Factors of 10?', '1, 2, 5, 10', '1, 10 only', '2, 4, 6, 8, 10', '10, 20, 30'],
        ['Which is an even number?', '346', '345', '347', '349'],
        ['A number ending in 0 is divisible by?', '10', '3', '7', '9'],
        ['Common factor of 8 and 12 (besides 1)?', '4', '3', '5', '6']],
      h: [['Factor rainbow', '🌈', 'Draw factor pairs.', ['Write factors of 24 in a line.', 'Join pairs that multiply to 24 with rainbow arcs.', 'Try 36.']]] },
    { n: 6, title: 'Fractions', unit: 'Term 2',
      c: [['Parts of a whole', 'In **3/4**, the **numerator** (3) is the parts taken, the **denominator** (4) is equal parts in all.', '🍕', '3/4'], ['Equivalent fractions', '**1/2 = 2/4 = 3/6** — multiply top and bottom by the same number.', '🟰'], ['Like fractions', 'Same denominator: compare numerators. **3/7 > 2/7**. Add: **2/7 + 3/7 = 5/7**.', ''], ['Fraction of a number', '**1/4 of 20** = 20 ÷ 4 = **5**.', '🍬', '1/4 of 20 = 5']],
      f: [['In 3/4 the denominator is ____.', '4', '3', '7', '1'], ['1/2 = ____/4', '2', '1', '3', '4'], ['2/7 + 3/7 = ____', '5/7', '5/14', '6/7', '1/7'], ['1/4 of 20 = ____', '5', '4', '16', '80']],
      t: [['1/2 = 2/4', 1], ['1/3 > 1/2', 0, '1/2 is bigger; fewer parts means bigger parts.'], ['3/7 > 2/7', 1]],
      m: [['1/2', 'half'], ['1/4', 'quarter'], ['3/4', 'three-quarters'], ['1/3', 'one-third']],
      x: [frac, eqf],
      q: [['Which fraction shows half?', '1/2', '1/3', '2/3', '1/4'],
        ['2/4 is equal to?', '1/2', '1/4', '3/4', '2/3'],
        ['1/5 + 2/5 = ?', '3/5', '3/10', '2/5', '1/5'],
        ['1/2 of 18 = ?', '9', '6', '36', '8'],
        ['Which is bigger: 3/4 or 1/4?', '3/4', '1/4', 'Equal', 'Cannot say']],
      h: [['Roti fractions', '🫓', 'Fractions with a roti.', ['Fold a roti (or paper circle) into 4.', 'Colour 3/4.', 'Show that 2/4 = 1/2.']]] },
    { n: 7, title: 'Decimals and money', unit: 'Term 2',
      c: [['Tenths', '**1/10 = 0.1** (one tenth). **3/10 = 0.3**.', '', '0.3 = 3/10'], ['Money', '**₹1 = 100 paise.** ₹12.50 = 12 rupees 50 paise.', '🪙', '₹12.50'], ['Adding money', 'Line up the **decimal points**: ₹25.50 + ₹14.75 = **₹40.25**.', '🧾']],
      f: [['3/10 = ____', '0.3', '3.0', '0.03', '30'], ['₹1 = ____ paise', '100', '10', '1000', '50'], ['₹25.50 + ₹14.75 = ₹____', '40.25', '39.25', '40.75', '39.75'], ['250 paise = ₹____', '2.50', '25.0', '0.25', '250']],
      t: [['0.5 = 1/2', 1], ['₹5.75 means 5 rupees 75 paise.', 1], ['0.1 is bigger than 0.9.', 0]],
      x: [dec],
      q: [['0.5 means?', '5 tenths', '5 hundredths', '5 ones', '50 tens'],
        ['₹1 = how many paise?', '100', '10', '1000', '50'],
        ['₹25.50 + ₹10.25 = ?', '₹35.75', '₹35.25', '₹36.75', '₹34.75'],
        ['350 paise = ?', '₹3.50', '₹35.00', '₹0.35', '₹30.50'],
        ['A pen costs ₹15. How much for 4 pens?', '₹60', '₹45', '₹19', '₹50']],
      h: [['Bill check', '🧾', 'Check a shop bill.', ['Take a bill with paise.', 'Add the items yourself.', 'Does it match?']]] },
    { n: 8, title: 'Geometry: lines, angles and circles', unit: 'Term 3',
      c: [['Lines', '**Line segment** has 2 end points. **Ray** has 1 end point. **Line** goes on in both directions.', '📏'], ['Angles', 'Two rays from one point make an **angle**. **Right angle** = 90° (corner of a book). **Acute** < 90°. **Obtuse** > 90°.', '📐'], ['Circle', '**Centre** in the middle. **Radius** — centre to edge. **Diameter** — edge to edge through the centre = **2 × radius**.', '⭕', 'd = 2r']],
      f: [['A right angle is ____°.', '90', '180', '45', '60'], ['If radius = 4 cm, diameter = ____ cm.', '8', '4', '2', '16'], ['An angle smaller than a right angle is ____.', 'acute', 'obtuse', 'straight', 'full'], ['A ray has ____ end point.', '1', '2', '0', '3']],
      t: [['The corner of a book is a right angle.', 1], ['Diameter is half the radius.', 0, 'Diameter is twice the radius.'], ['A line segment has two end points.', 1]],
      m: [['line segment', '2 end points'], ['ray', '1 end point'], ['right angle', '90°'], ['diameter', '2 × radius']],
      s: { q: 'Acute, right or obtuse?', bins: ['Acute', 'Right', 'Obtuse'], items: [['30°', 0], ['60°', 0], ['90°', 1], ['corner of a page', 1], ['120°', 2], ['150°', 2]] },
      q: [['A straight line that goes on forever in both directions is a?', 'Line', 'Ray', 'Line segment', 'Point'],
        ['An angle less than a right angle is?', 'Acute', 'Obtuse', 'Straight', 'Reflex'],
        ['The centre to the edge of a circle is the?', 'Radius', 'Diameter', 'Chord', 'Arc'],
        ['How many right angles does a square have?', '4', '2', '3', '0'],
        ['If the radius is 4 cm, the diameter is?', '8 cm', '2 cm', '4 cm', '16 cm']],
      h: [['Angle hunt', '📐', 'Find angles at home.', ['Find 3 right angles.', 'Open a door to make acute and obtuse angles.', 'Draw them.']]] },
    { n: 9, title: 'Measurement, perimeter and area', unit: 'Term 3',
      c: [['Units', '**1 km = 1000 m**, **1 m = 100 cm**, **1 kg = 1000 g**, **1 L = 1000 mL**.', '📏 ⚖️ 🧴'], ['Perimeter', 'Distance **around** a shape. Rectangle: **2 × (length + breadth)**.', '🔲', 'P = 2(l + b)'], ['Area', 'Space **inside** a shape, in **square units**. Rectangle: **length × breadth**.', '🟩', 'A = l × b']],
      f: [['1 km = ____ m', '1000', '100', '10', '10,000'], ['1 L = ____ mL', '1000', '100', '10', '500'], ['Perimeter of a 5 cm × 3 cm rectangle = ____ cm', '16', '15', '8', '30'], ['Area of a 5 cm × 3 cm rectangle = ____ sq cm', '15', '16', '8', '30']],
      t: [['Area is measured in square units.', 1], ['Perimeter is the space inside a shape.', 0, 'That is area; perimeter is the distance around.'], ['2 kg = 2000 g', 1]],
      m: [['km', 'distance between towns'], ['kg', 'weight of rice'], ['mL', 'medicine'], ['sq cm', 'area']],
      x: [peri],
      q: [['1 metre = ?', '100 cm', '10 cm', '1000 cm', '1 cm'],
        ['Perimeter of a square of side 7 cm?', '28 cm', '49 cm', '14 cm', '21 cm'],
        ['Area of a rectangle 6 cm × 4 cm?', '24 sq cm', '20 sq cm', '10 sq cm', '12 sq cm'],
        ['1 litre = ?', '1000 mL', '100 mL', '10 mL', '500 mL'],
        ['Perimeter of a rectangle 6 cm × 4 cm?', '20 cm', '24 cm', '10 cm', '12 cm']],
      h: [['Measure your room', '📏', 'Find perimeter and area.', ['Measure your room\'s length and breadth in metres.', 'Find the perimeter.', 'Find the area.']]] },
    { n: 10, title: 'Time, patterns and data', unit: 'Term 3',
      c: [['24-hour clock', '**1 p.m. = 13:00**, **6:30 p.m. = 18:30**. a.m. is midnight to noon; p.m. is noon to midnight.', '🕐', '18:30 = 6:30 p.m.'], ['Calendar', '**1 year = 12 months = 365 days** (366 in a leap year). **1 week = 7 days.**', '📅'], ['Patterns', 'Find the rule: **3, 6, 12, 24** (×2). **5, 9, 13, 17** (+4).', '🔁'], ['Bar graphs', 'A **bar graph** uses bars of different heights to compare data.', '📊']],
      f: [['6:30 p.m. in 24-hour time is ____.', '18:30', '06:30', '16:30', '12:30'], ['A leap year has ____ days.', '366', '365', '360', '364'], ['3, 6, 12, 24, ____', '48', '30', '36', '27'], ['5, 9, 13, 17, ____', '21', '20', '22', '19']],
      t: [['13:00 is 1 p.m.', 1], ['A.m. is from noon to midnight.', 0, 'That is p.m.'], ['Bar graphs compare data.', 1]],
      m: [['13:00', '1 p.m.'], ['20:00', '8 p.m.'], ['00:00', 'midnight'], ['12:00', 'noon']],
      x: [time],
      q: [['6 p.m. in the 24-hour clock is?', '18:00', '16:00', '06:00', '20:00'],
        ['How many days are in a leap year?', '366', '365', '364', '360'],
        ['Next in 3, 6, 9, 12, ...?', '15', '14', '16', '18'],
        ['A bar graph shows data using?', 'Bars', 'Circles', 'Words only', 'Stars only'],
        ['How many months have 31 days?', '7', '6', '5', '8']],
      h: [['Weekly bar graph', '📊', 'Make a bar graph.', ['Record minutes you read each day for a week.', 'Draw a bar graph.', 'Which day was highest?']]] }
  ] });
})();

/* Class 5 Maths — general CBSE topics, in our own words. Format: SYL.course in syllabus/learn.js. x: exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (v >= 0 && !s[v] && o.length < 3) { s[v] = 1; o.push(v); } }); return o; }
  function ex(t, f) { return { t: t, n: 8, g: f }; }
  function c(n) { return Number(n).toLocaleString('en-IN'); }
  function cc(l) { return l.map(function (x) { return c(x); }); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  var pv = ex('Place value (lakhs)', function () { var n = R(100000, 9999999), k = R(0, 3), p = [100000, 10000, 1000, 100][k], d = Math.floor(n / p) % 10; if (!d) { n += p; d = 1; } var v = d * p; return ['Place value of the ' + ['lakhs', 'ten thousands', 'thousands', 'hundreds'][k] + ' digit in ' + c(n) + '?', c(v)].concat(cc(W(v, [d, v * 10, v / 10]))); });
  var round = ex('Rounding to nearest 1000', function () { var n = R(10001, 98999); if (n % 1000 === 500) n++; var r = Math.round(n / 1000) * 1000; return ['Round ' + c(n) + ' to the nearest thousand.', c(r)].concat(cc(W(r, [r + 1000, r - 1000, Math.round(n / 100) * 100]))); });
  var mul = ex('Multiply (3-digit × 2-digit)', function () { var a = R(105, 999), b = R(12, 99), p = a * b; return [a + ' × ' + b + ' = ?', c(p)].concat(cc(W(p, [p + a, p - 10 * a, a * (b % 10)]))); });
  var div = ex('Long division', function () { var d = R(11, 48), q = R(12, 99), r = R(0, d - 1), n = d * q + r; return [c(n) + ' ÷ ' + d + ' = ? (quotient, remainder)', 'Q ' + q + ', R ' + r, 'Q ' + (q + 1) + ', R ' + r, 'Q ' + q + ', R ' + ((r + 1) % d), 'Q ' + (q - 1) + ', R ' + r]; });
  var hcf = ex('HCF', function () { var g = R(2, 12), a = g * R(2, 9), b = g * R(2, 9); while (a === b) b = g * R(2, 9); var h = gcd(a, b); return ['HCF of ' + a + ' and ' + b + ' = ?', String(h)].concat(W(h, [h * 2, a * b / h, 1, h + 1]).map(String)); });
  var lcm = ex('LCM', function () { var a = R(2, 12), b = R(2, 15); while (a === b) b = R(2, 15); var l = a * b / gcd(a, b); return ['LCM of ' + a + ' and ' + b + ' = ?', String(l)].concat(W(l, [a * b === l ? l * 2 : a * b, gcd(a, b), l + a]).map(String)); });
  var addf = ex('Add and subtract fractions', function () { var d = R(5, 12), a = R(1, d - 2), b = R(1, d - a - 1), k = R(0, 1), n = k ? a + b : Math.max(a, b) - Math.min(a, b); if (!n) n = a + b, k = 1; var A = k ? a : Math.max(a, b), B = k ? b : Math.min(a, b); return [A + '/' + d + (k ? ' + ' : ' − ') + B + '/' + d + ' = ?', n + '/' + d, n + '/' + (2 * d), (n + 1) + '/' + d, (k ? A + B : A - B) + '/' + (d + d) === n + '/' + (2 * d) ? (n + 2) + '/' + d : (A + B) + '/' + (d + d)]; });
  var simp = ex('Simplest form', function () { var a = R(1, 6), b = a + R(1, 6), g0 = gcd(a, b); a /= g0; b /= g0; var m = R(2, 6), ans = a + '/' + b, seen = {}, w = []; seen[ans] = 1;
    [a * m + '/' + b, a + '/' + b * m, (a + 1) + '/' + b, a + '/' + (b + 1), (a * m - 1) + '/' + b * m].forEach(function (x) { if (!seen[x] && w.length < 3) { seen[x] = 1; w.push(x); } });
    return ['Simplest form of ' + a * m + '/' + b * m + '?', ans].concat(w); });
  var dadd = ex('Decimals', function () { var a = R(105, 999) / 10, b = R(15, 499) / 100, k = R(0, 1), v = k ? a + b : a - b; return [a.toFixed(1) + (k ? ' + ' : ' − ') + b.toFixed(2) + ' = ?', v.toFixed(2)].concat([v + 0.1, v - 1, v + 0.01].map(function (x) { return x.toFixed(2); })); });
  var pct = ex('Percentage', function () { var p = [10, 20, 25, 50, 75][R(0, 4)], n = R(2, 20) * 20, v = n * p / 100; return [p + '% of ' + n + ' = ?', String(v)].concat(W(v, [v * 2, n - v, v + 10]).map(String)); });
  var area = ex('Area and perimeter', function () { var k = R(0, 2), a = R(4, 20), b = R(3, 15); if (k === 0) return ['Area of a square of side ' + a + ' cm?', a * a + ' sq cm'].concat(W(a * a, [4 * a, 2 * a, a * a + a]).map(function (x) { return x + ' sq cm'; })); if (k === 1) return ['Perimeter of a square of side ' + a + ' cm?', 4 * a + ' cm'].concat(W(4 * a, [a * a, 2 * a, 4 * a + 4]).map(function (x) { return x + ' cm'; })); return ['Area of a rectangle ' + a + ' m × ' + b + ' m?', a * b + ' sq m'].concat(W(a * b, [2 * (a + b), a + b, a * b + b]).map(function (x) { return x + ' sq m'; })); });
  var vol = ex('Volume', function () { var l = R(2, 10), b = R(2, 8), h = R(2, 6), v = l * b * h; return ['Volume of a box ' + l + ' cm × ' + b + ' cm × ' + h + ' cm?', v + ' cu cm'].concat(W(v, [l + b + h, 2 * (l * b + b * h + l * h), v + l]).map(function (x) { return x + ' cu cm'; })); });
  var conv = ex('Converting units', function () { var k = R(0, 2), n = R(2, 9), m = R(105, 950); if (k === 0) return [n + ' km ' + m + ' m = ? m', c(n * 1000 + m) + ' m'].concat(cc(W(n * 1000 + m, [n * 100 + m, n * 1000 + m * 10, n + m])).map(function (x) { return x + ' m'; })); if (k === 1) return [n + ' kg ' + m + ' g = ? g', c(n * 1000 + m) + ' g'].concat(cc(W(n * 1000 + m, [n * 100 + m, n * 1000 - m, n + m])).map(function (x) { return x + ' g'; })); return [n + ' L ' + m + ' mL = ? mL', c(n * 1000 + m) + ' mL'].concat(cc(W(n * 1000 + m, [n * 100 + m, n * 10000 + m, n + m])).map(function (x) { return x + ' mL'; })); });
  var profit = ex('Profit and loss', function () { var cp = R(10, 90) * 10, g = R(1, 20) * 5, k = R(0, 1), sp = k ? cp + g : cp - g; return ['Bought for ₹' + cp + ', sold for ₹' + sp + '. ' + (k ? 'Profit' : 'Loss') + '?', '₹' + g].concat(W(g, [g + 10, cp + sp, g * 2]).map(function (x) { return '₹' + x; })); });
  var avg = ex('Average', function () { var n = R(3, 5), a = R(10, 40), l = []; for (var i = 0; i < n - 1; i++) l.push(a + R(-8, 8)); var s = l.reduce(function (x, y) { return x + y; }, 0), last = a * n - s; if (last < 1) { last = a; a = (s + last) / n; } l.push(last); var av = l.reduce(function (x, y) { return x + y; }, 0) / n; if (av % 1) return ['Average of 10, 20, 30?', '20', '60', '30', '10']; return ['Average of ' + l.join(', ') + '?', String(av)].concat(W(av, [av + 1, av * n, av - 2]).map(String)); });
  SYL.course({ cls: 5, id: 'maths', ch: [
    { n: 1, title: 'Large numbers (lakhs and crores)', unit: 'Term 1',
      c: [['Lakhs and crores', '**1,00,000** = one lakh. **10,00,000** = ten lakh. **1,00,00,000** = one crore.', '💰', '1,00,000'], ['Indian and international', 'Indian: **12,34,567** (twelve lakh …). International: **1,234,567** (one million …). **10 lakh = 1 million.**', '🌏'], ['Rounding', 'To the nearest **1000**: look at the hundreds digit — 5 or more, round up. **46,712 → 47,000**.', '🎯']],
      f: [['1 lakh = ____', '1,00,000', '10,000', '10,00,000', '1,000'], ['10 lakh = 1 ____', 'million', 'crore', 'billion', 'thousand'], ['46,712 rounded to the nearest thousand = ____', '47,000', '46,000', '46,700', '50,000'], ['The smallest 7-digit number is ____', '10,00,000', '9,99,999', '1,00,000', '99,99,999']],
      t: [['1 crore = 100 lakh.', 1], ['1 million = 1 lakh.', 0, '1 million = 10 lakh.'], ['In Indian commas, 1234567 is 12,34,567.', 1]],
      m: [['1,00,000', 'one lakh'], ['10,00,000', 'ten lakh'], ['1,00,00,000', 'one crore'], ['1,000,000', 'one million']],
      x: [pv, round],
      q: [['How is 1,00,000 read in the Indian system?', 'One lakh', 'Ten thousand', 'One million', 'One crore'],
        ['1 crore = how many lakhs?', '100', '10', '1000', '50'],
        ['Write 45,67,890 in words (Indian system).', 'Forty-five lakh sixty-seven thousand eight hundred ninety', 'Four crore fifty-six lakh', 'Forty-five thousand six hundred', 'Four lakh fifty-six thousand'],
        ['In the international system, 10,00,000 is?', '1 million', '10 million', '100 thousand', '1 billion'],
        ['Round 7,48,500 to the nearest lakh.', '7,00,000', '8,00,000', '7,50,000', '7,40,000']],
      h: [['Big numbers', '📰', 'Find large numbers.', ['Find populations of 3 cities.', 'Write them in Indian and international form.', 'Round to the nearest lakh.']]] },
    { n: 2, title: 'Operations on large numbers', unit: 'Term 1',
      c: [['Multiplying', '**346 × 27** = 346 × 7 + 346 × 20 = 2,422 + 6,920 = **9,342**.', '✖️'], ['Long division', '**Divide → Multiply → Subtract → Bring down.** Check: Q × D + R = Dividend.', '🪜'], ['Order of operations', 'Do **brackets** first, then **÷ ×**, then **+ −** (left to right): **8 + 4 × 3 = 20**.', '🧮', '8 + 4 × 3 = 20']],
      f: [['346 × 27 = ____', '9,342', '9,242', '3,460', '2,422'], ['8 + 4 × 3 = ____', '20', '36', '15', '24'], ['(8 + 4) × 3 = ____', '36', '20', '15', '24'], ['If Q = 12, D = 5, R = 3, Dividend = ____', '63', '60', '20', '57']],
      t: [['We solve brackets first.', 1], ['10 − 2 × 3 = 24', 0, 'It is 4.'], ['A number × 1000 adds three zeros.', 1]],
      x: [mul, div],
      q: [['345 × 26 = ?', '8,970', '8,790', '7,970', '9,870'],
        ['7,250 ÷ 25 = ?', '290', '280', '300', '209'],
        ['Value of 40 − 5 × 6?', '10', '210', '30', '0'],
        ['A school has 48 classes with 35 children each. Total children?', '1,680', '1,580', '1,860', '835'],
        ['When you divide 100 by 7, the remainder is?', '2', '3', '1', '4']],
      h: [['Order game', '🎲', 'Make number sentences.', ['Roll 3 dice.', 'Make the biggest answer using + × and brackets.', 'Compete with family.']]] },
    { n: 3, title: 'Factors, multiples, HCF and LCM', unit: 'Term 1',
      c: [['Prime and composite', '**Prime**: only 2 factors (2, 3, 5, 7, 11, 13 …). **Composite**: more than 2 factors (4, 6, 8, 9 …). **1** is neither.', '🔢'], ['Prime factorisation', '**36 = 2 × 2 × 3 × 3** — use a factor tree.', '🌳'], ['HCF and LCM', '**HCF** — highest common factor (biggest number dividing both). **LCM** — lowest common multiple (smallest number both divide).', '', 'HCF(12,18)=6 · LCM(4,6)=12'], ['Divisibility rules', 'By **3**: sum of digits divisible by 3. By **9**: sum divisible by 9. By **4**: last two digits divisible by 4.', '']],
      f: [['The smallest prime number is ____', '2', '1', '3', '0'], ['HCF of 12 and 18 = ____', '6', '3', '36', '2'], ['LCM of 4 and 6 = ____', '12', '24', '2', '10'], ['1 is ____ prime nor composite.', 'neither', 'both', 'always', 'only']],
      t: [['2 is the only even prime number.', 1], ['9 is a prime number.', 0, '9 = 3 × 3, so it is composite.'], ['126 is divisible by 9 (1+2+6 = 9).', 1]],
      s: { q: 'Prime or composite?', bins: ['Prime', 'Composite'], items: [['7', 0], ['13', 0], ['29', 0], ['31', 0], ['15', 1], ['21', 1], ['27', 1], ['49', 1]] },
      x: [hcf, lcm],
      q: [['Which is a prime number?', '29', '27', '33', '39'],
        ['HCF of 16 and 24?', '8', '4', '48', '2'],
        ['LCM of 6 and 8?', '24', '48', '14', '12'],
        ['Prime factorisation of 36?', '2 × 2 × 3 × 3', '4 × 9', '6 × 6', '2 × 18'],
        ['A number divisible by 5 ends in?', '0 or 5', '2 or 4', 'Any odd digit', '1 or 5']],
      h: [['Factor trees', '🌳', 'Draw factor trees.', ['Make factor trees for 48, 60 and 72.', 'Find HCF of 48 and 60.', 'Find LCM of 6 and 8 with a number line.']]] },
    { n: 4, title: 'Fractions', unit: 'Term 2',
      c: [['Types', '**Proper** (3/5), **improper** (7/4), **mixed** (1 3/4). **7/4 = 1 3/4**.', '🍕'], ['Simplest form', 'Divide top and bottom by their **HCF**: **12/18 = 2/3**.', ''], ['Unlike fractions', 'Make denominators the same using **LCM**: **1/2 + 1/3 = 3/6 + 2/6 = 5/6**.', '', '1/2 + 1/3 = 5/6'], ['Multiplying', 'Multiply tops and bottoms: **2/3 × 3/4 = 6/12 = 1/2**. **1/4 of 24 = 6**.', '✖️']],
      f: [['7/4 as a mixed fraction = ____', '1 3/4', '1 4/7', '7 1/4', '3/4'], ['12/18 in simplest form = ____', '2/3', '3/2', '6/9', '4/6'], ['1/2 + 1/3 = ____', '5/6', '2/5', '1/6', '2/6'], ['2/3 × 3/4 = ____', '1/2', '5/7', '6/7', '1/4']],
      t: [['3/5 is a proper fraction.', 1], ['9/4 is a proper fraction.', 0, 'Numerator > denominator, so improper.'], ['2/4 = 1/2', 1]],
      m: [['proper', '3/5'], ['improper', '7/4'], ['mixed', '1 3/4'], ['equivalent', '1/2 = 2/4']],
      x: [simp, addf],
      q: [['Simplest form of 12/18?', '2/3', '3/4', '6/9', '4/6'],
        ['2/5 + 1/5 = ?', '3/5', '3/10', '2/25', '1/5'],
        ['1/2 + 1/4 = ?', '3/4', '2/6', '1/6', '2/4'],
        ['3/4 of 20 = ?', '15', '12', '5', '16'],
        ['Which is larger: 5/8 or 3/8?', '5/8', '3/8', 'Equal', 'Cannot tell']],
      h: [['Recipe fractions', '🍪', 'Halve a recipe.', ['Find a recipe with cup measures.', 'Write the amounts for half the recipe.', 'Cook it with an adult.']]] },
    { n: 5, title: 'Decimals', unit: 'Term 2',
      c: [['Places', '**0.1** tenth, **0.01** hundredth, **0.001** thousandth. **3.45** = 3 + 4/10 + 5/100.', '', '3.45'], ['Adding and subtracting', '**Line up the decimal points**, add zeros if needed: 12.5 + 3.75 = 12.50 + 3.75 = **16.25**.', '📏'], ['Fractions to decimals', '**1/2 = 0.5**, **1/4 = 0.25**, **3/4 = 0.75**, **1/5 = 0.2**.', '🔄']],
      f: [['3/4 = ____', '0.75', '0.34', '3.4', '0.25'], ['12.5 + 3.75 = ____', '16.25', '15.8', '16.0', '4.00'], ['The 5 in 3.45 is in the ____ place.', 'hundredths', 'tenths', 'ones', 'tens'], ['1/5 = ____', '0.2', '0.5', '1.5', '0.15']],
      t: [['0.5 = 1/2', 1], ['0.09 > 0.1', 0, '0.1 = 0.10 > 0.09'], ['We line up decimal points to add.', 1]],
      m: [['1/2', '0.5'], ['1/4', '0.25'], ['3/4', '0.75'], ['1/10', '0.1'], ['1/100', '0.01']],
      x: [dadd],
      q: [['3/10 as a decimal?', '0.3', '3.0', '0.03', '0.13'],
        ['4.5 + 2.75 = ?', '7.25', '6.25', '7.5', '6.80'],
        ['10 − 3.6 = ?', '6.4', '7.4', '6.6', '13.6'],
        ['Which is greatest: 0.7, 0.07, 0.77?', '0.77', '0.7', '0.07', 'All equal'],
        ['₹12.50 + ₹7.75 = ?', '₹20.25', '₹19.25', '₹20.75', '₹19.75']],
      h: [['Price tags', '🏷️', 'Decimals while shopping.', ['Note 5 prices with paise.', 'Add them.', 'Round the total to the nearest rupee.']]] },
    { n: 6, title: 'Percentage, profit and loss', unit: 'Term 2',
      c: [['Percent', '**Per cent** means **out of 100**. **25% = 25/100 = 1/4**.', '💯', '25% = 1/4'], ['Finding percent', '**20% of 150** = 20/100 × 150 = **30**.', '🧮'], ['Profit and loss', '**Cost price (CP)** — price paid. **Selling price (SP)** — price sold. **SP > CP → profit = SP − CP.** **CP > SP → loss = CP − SP.**', '📈 📉']],
      f: [['50% = ____', '1/2', '1/4', '1/5', '1/50'], ['20% of 150 = ____', '30', '20', '15', '130'], ['If CP = ₹200 and SP = ₹250, profit = ₹____', '50', '450', '200', '25'], ['If CP = ₹300 and SP = ₹270, loss = ₹____', '30', '270', '570', '3']],
      t: [['100% means the whole.', 1], ['If SP is more than CP, there is a loss.', 0, 'It is a profit.'], ['25% = 1/4', 1]],
      m: [['10%', '1/10'], ['25%', '1/4'], ['50%', '1/2'], ['75%', '3/4'], ['100%', 'whole']],
      x: [pct, profit],
      q: [['50% of 80?', '40', '50', '30', '16'],
        ['25% means?', '25 out of 100', '25 out of 10', '1 out of 25', '100 out of 25'],
        ['Bought for ₹200, sold for ₹250. Profit?', '₹50', '₹450', '₹25', '₹200'],
        ['Bought for ₹300, sold for ₹270. This is a?', 'Loss of ₹30', 'Profit of ₹30', 'Loss of ₹70', 'No loss'],
        ['1/4 as a percentage?', '25%', '4%', '40%', '14%']],
      h: [['Sale maths', '🏷️', 'Check discount signs.', ['Find a "20% off" offer.', 'Work out the new price.', 'Was it a good deal?']]] },
    { n: 7, title: 'Geometry: angles, triangles, circles', unit: 'Term 3',
      c: [['Measuring angles', 'Use a **protractor**. **Acute** < 90°, **right** = 90°, **obtuse** between 90° and 180°, **straight** = 180°.', '📐'], ['Triangles', 'Sides: **equilateral** (all equal), **isosceles** (two equal), **scalene** (none equal). Angles of a triangle add up to **180°**.', '🔺'], ['Circles', '**Radius**, **diameter = 2 × radius**, **chord** (line joining two points on the circle), **circumference** (distance around).', '⭕']],
      f: [['Angles of a triangle add up to ____°', '180', '90', '360', '270'], ['A triangle with all sides equal is ____', 'equilateral', 'isosceles', 'scalene', 'right'], ['If radius = 7 cm, diameter = ____ cm', '14', '7', '3.5', '49'], ['A straight angle = ____°', '180', '90', '360', '0']],
      t: [['An obtuse angle is more than 90°.', 1], ['A scalene triangle has two equal sides.', 0, 'That is isosceles.'], ['The longest chord is the diameter.', 1]],
      m: [['equilateral', 'all sides equal'], ['isosceles', 'two sides equal'], ['scalene', 'no sides equal'], ['protractor', 'measures angles'], ['circumference', 'distance around a circle']],
      s: { q: 'Which angle?', bins: ['Acute', 'Right', 'Obtuse', 'Straight'], items: [['45°', 0], ['80°', 0], ['90°', 1], ['100°', 2], ['150°', 2], ['180°', 3]] },
      q: [['Angles of a triangle add up to?', '180°', '90°', '360°', '270°'],
        ['An angle of 120° is?', 'Obtuse', 'Acute', 'Right', 'Straight'],
        ['The diameter of a circle is 10 cm. Its radius?', '5 cm', '20 cm', '10 cm', '2 cm'],
        ['A triangle with two equal sides is?', 'Isosceles', 'Equilateral', 'Scalene', 'Right'],
        ['The longest chord of a circle is the?', 'Diameter', 'Radius', 'Arc', 'Centre']],
      h: [['Triangle check', '🔺', 'Prove the 180° rule.', ['Cut out a paper triangle.', 'Tear off the three corners.', 'Put them together — they make a straight line!']]] },
    { n: 8, title: 'Perimeter, area and volume', unit: 'Term 3',
      c: [['Square', '**Perimeter = 4 × side.** **Area = side × side.**', '🟥'], ['Rectangle', '**Perimeter = 2 × (l + b).** **Area = l × b.**', '▭'], ['Volume', 'Space inside a box = **length × breadth × height**, in **cubic units** (cu cm).', '📦', 'V = l × b × h']],
      f: [['Area of a square of side 6 cm = ____ sq cm', '36', '24', '12', '6'], ['Perimeter of a square of side 6 cm = ____ cm', '24', '36', '12', '6'], ['Volume of a 2 × 3 × 4 cm box = ____ cu cm', '24', '9', '26', '12'], ['Volume is measured in ____ units.', 'cubic', 'square', 'linear', 'round']],
      t: [['Area is measured in square units.', 1], ['Perimeter of a rectangle is l × b.', 0, 'It is 2 × (l + b).'], ['A cube of side 1 cm has volume 1 cu cm.', 1]],
      m: [['perimeter of square', '4 × side'], ['area of square', 'side × side'], ['area of rectangle', 'l × b'], ['volume of box', 'l × b × h']],
      x: [area, vol],
      q: [['Area of a rectangle 12 m × 5 m?', '60 m²', '34 m²', '17 m²', '120 m²'],
        ['Perimeter of a rectangle 12 m × 5 m?', '34 m', '60 m', '17 m', '24 m'],
        ['Volume of a cube of side 3 cm?', '27 cm³', '9 cm³', '18 cm³', '12 cm³'],
        ['Volume of a box 4 cm × 3 cm × 2 cm?', '24 cm³', '9 cm³', '12 cm³', '26 cm³'],
        ['Area of a square park of side 9 m?', '81 m²', '36 m²', '18 m²', '72 m²']],
      h: [['Box volume', '📦', 'Measure a box.', ['Measure a shoebox: l, b, h.', 'Find its volume.', 'How many 1 cm cubes could fit?']]] },
    { n: 9, title: 'Measurement and time', unit: 'Term 3',
      c: [['Metric units', '**km, m, cm, mm**; **kg, g, mg**; **L, mL**. Multiply by 1000 to go from big to small (km → m).', '📏 ⚖️'], ['Time', '**60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day.** 24-hour clock: **3:45 p.m. = 15:45**.', '⏱️'], ['Temperature', 'Measured in **degrees Celsius (°C)** with a **thermometer**. Water freezes at **0°C** and boils at **100°C**. Body temperature ≈ **37°C**.', '🌡️']],
      f: [['3 km = ____ m', '3,000', '300', '30', '30,000'], ['3:45 p.m. = ____ in 24-hour time', '15:45', '03:45', '13:45', '12:45'], ['Water boils at ____°C', '100', '0', '37', '50'], ['Normal body temperature is about ____°C', '37', '100', '0', '98']],
      t: [['1 kg = 1000 g', 1], ['Water freezes at 100°C.', 0, 'It freezes at 0°C.'], ['A thermometer measures temperature.', 1]],
      m: [['km', 'distance'], ['kg', 'weight'], ['L', 'capacity'], ['°C', 'temperature'], ['h', 'time']],
      x: [conv],
      q: [['1 kg = ?', '1000 g', '100 g', '10 g', '10000 g'],
        ['2.5 litres = ?', '2500 mL', '250 mL', '25 mL', '25000 mL'],
        ['3:45 p.m. in 24-hour time?', '15:45', '3:45', '13:45', '16:45'],
        ['How many minutes in 2½ hours?', '150', '120', '125', '250'],
        ['A train leaves at 09:20 and arrives at 11:05. Journey time?', '1 h 45 min', '2 h 15 min', '1 h 25 min', '2 h 45 min']],
      h: [['Weather log', '🌡️', 'Record temperatures.', ['Note the day\'s maximum temperature for a week (from news).', 'Find the hottest and coolest day.', 'Find the difference.']]] },
    { n: 10, title: 'Data handling and patterns', unit: 'Term 3',
      c: [['Average', '**Average = sum of values ÷ number of values.** Average of 10, 20, 30 = 60 ÷ 3 = **20**.', '📊'], ['Graphs', '**Bar graph** compares amounts. **Pie chart** shows parts of a whole. **Line graph** shows change over time.', '📊 🥧 📈'], ['Patterns', 'Square numbers: **1, 4, 9, 16, 25**. Triangular: **1, 3, 6, 10, 15**.', '🔢']],
      f: [['Average of 10, 20, 30 = ____', '20', '60', '30', '10'], ['1, 4, 9, 16, ____', '25', '20', '24', '32'], ['1, 3, 6, 10, ____', '15', '14', '13', '16'], ['A ____ chart shows parts of a whole.', 'pie', 'bar', 'line', 'tally']],
      t: [['A line graph shows change over time.', 1], ['Average = sum × number of values.', 0, 'Average = sum ÷ number of values.'], ['25 is a square number.', 1]],
      m: [['bar graph', 'compare amounts'], ['pie chart', 'parts of a whole'], ['line graph', 'change over time'], ['average', 'sum ÷ count']],
      x: [avg],
      q: [['Average of 10, 20 and 30?', '20', '60', '30', '15'],
        ['Next in 5, 10, 20, 40, ...?', '80', '60', '50', '45'],
        ['To show parts of a whole, which graph is best?', 'Pie chart', 'Line graph', 'Pictograph only', 'Tally only'],
        ['To show change in temperature over a week, use a?', 'Line graph', 'Pie chart', 'Map', 'Venn diagram'],
        ['Average of 4, 8, 6, 2?', '5', '20', '4', '6']],
      h: [['Marks average', '📊', 'Find an average.', ['Write your last 4 test scores (or cricket runs).', 'Find the average.', 'Draw a bar graph.']]] }
  ] });
})();

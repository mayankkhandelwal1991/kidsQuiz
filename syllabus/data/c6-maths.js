/* Class 6 Maths — topics of the current NCERT book (Ganita Prakash), in our own words. x: exercises made fresh every time. Format: SYL.course in syllabus/learn.js. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (!s[v] && o.length < 3) { s[v] = 1; o.push(v); } }); var k = 1; while (o.length < 3) { var v = n + k * (k % 2 ? 1 : -1) * 2 + 1; k++; if (!s[v]) { s[v] = 1; o.push(v); } } return o; }
  function ex(t, f) { return { t: t, n: 8, g: function () { for (var i = 0; i < 60; i++) { var q = f(), o = q.slice(1).map(String); if (o.every(function (v, j) { return v && o.indexOf(v) === j; })) return q; } return q; } }; }   // retry until the four choices are all different
  function S(l) { return l.map(String); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function isP(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function sh(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  var tri = ex('Triangular and square numbers', function () { var n = R(3, 12), k = R(0, 1), v = k ? n * (n + 1) / 2 : n * n; return [(k ? 'The ' + n + 'th triangular number (1 + 2 + … + ' + n + ') = ?' : 'The ' + n + 'th square number = ?'), String(v)].concat(S(W(v, [k ? n * n : n * (n + 1) / 2, v + n, v - 1]))); });
  var odds = ex('Sum of odd numbers', function () { var n = R(3, 15); return ['1 + 3 + 5 + … (the first ' + n + ' odd numbers) = ?', String(n * n)].concat(S(W(n * n, [n * (n + 1), 2 * n, n * n + 1]))); });
  var ang = ex('Angles on a straight line', function () { var a = R(15, 165); return ['Two angles on a straight line: one is ' + a + '°. The other?', (180 - a) + '°'].concat(W(180 - a, [90 - a > 0 ? 90 - a : 360 - a, a, 190 - a]).map(function (v) { return v + '°'; })); });
  var angT = ex('Types of angles', function () { var k = sh([['acute', R(10, 85)], ['right', 90], ['obtuse', R(95, 175)], ['straight', 180], ['reflex', R(190, 350)]])[0]; return ['An angle of ' + k[1] + '° is…', k[0]].concat(sh(['acute', 'right', 'obtuse', 'straight', 'reflex'].filter(function (x) { return x !== k[0]; })).slice(0, 3)); });
  var clockA = ex('Angle between clock hands', function () { var h = R(1, 11), a = h * 30, v = Math.min(a, 360 - a); return ['Angle between the hands at ' + h + ' o’clock (smaller angle)?', v + '°'].concat(W(v, [v + 30, Math.abs(v - 30), 360 - v]).map(function (x) { return x + '°'; })); });
  var supercell = ex('Digit puzzles', function () { var a = R(100, 999), b = R(100, 999); var big = Math.max(a, b), sm = Math.min(a, b); return ['Difference between ' + big + ' and ' + sm + ' = ?', String(big - sm)].concat(S(W(big - sm, [big + sm, big - sm + 10, big - sm - 100]))); });
  var palin = ex('Palindromes', function () { var a = R(1, 9), b = R(0, 9), c = R(0, 9), p = '' + a + b + c + b + a, d1 = (a % 9) + 1, d2 = ((a + 1) % 9) + 1; return ['Which number reads the same backwards (a palindrome)?', p, p.slice(0, 4) + d1, d2 + p.slice(1), '' + a + b + ((c + 1) % 10) + ((b + 1) % 10) + a]; });
  var mean = ex('Average (mean)', function () { var n = R(3, 5), l = [], m = R(5, 40); for (var i = 0; i < n - 1; i++) l.push(m + R(-5, 5)); l.push(m * n - l.reduce(function (s, x) { return s + x; }, 0)); if (l[n - 1] < 0) return mean.g(); return ['Average of ' + l.join(', ') + ' = ?', String(m)].concat(S(W(m, [m + 1, m - 1, m + 2]))); });
  var tally = ex('Reading data', function () { var t = R(3, 9), f = R(2, 4); return ['In a tally, ‘𝍸’ stands for 5. How much is ' + f + ' groups of 𝍸 and ' + (t % 5) + ' more marks?', String(f * 5 + t % 5)].concat(S(W(f * 5 + t % 5, [f * 4 + t % 5, f + t % 5, f * 5]))); });
  var prime = ex('Prime or composite', function () { var P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], p = P[R(4, P.length - 1)], c = []; while (c.length < 3) { var x = R(10, 99); if (!isP(x) && c.indexOf(x) < 0) c.push(x); } return ['Which is a prime number?', String(p)].concat(S(c)); });
  var hcf = ex('HCF', function () { var g = R(2, 12), a = g * R(2, 9), b = g * R(2, 9); while (a === b) b = g * R(2, 9); var h = gcd(a, b); return ['HCF of ' + a + ' and ' + b + ' = ?', String(h)].concat(S(W(h, [h * 2, 1, h + 2]))); });
  var lcm = ex('LCM', function () { var a = R(2, 12), b = R(2, 15); while (a === b) b = R(2, 15); var l = a * b / gcd(a, b); return ['LCM of ' + a + ' and ' + b + ' = ?', String(l)].concat(S(W(l, [a * b === l ? l * 2 : a * b, gcd(a, b), l + a]))); });
  var div = ex('Divisibility', function () { var d = [2, 3, 4, 5, 9, 10][R(0, 5)], n = d * R(12, 999), w = []; while (w.length < 3) { var x = n + R(1, d - 1 || 1) + (w.length) * d; if (x % d && w.indexOf(x) < 0) w.push(x); } return ['Which number is divisible by ' + d + '?', String(n)].concat(S(w)); });
  var rect = ex('Perimeter and area', function () { var l = R(4, 25), w = R(2, l - 1), k = R(0, 1), u = k ? ' sq cm' : ' cm', a = k ? l * w : 2 * (l + w), c = k ? [2 * (l + w), l + w, 2 * l * w, l * w + l, l * w - w] : [l * w, l + w, 4 * l, 2 * l + w, a + 2], o = []; c.forEach(function (v) { if (v > 0 && v !== a && o.indexOf(v) < 0) o.push(v); }); return [(k ? 'Area' : 'Perimeter') + ' of a rectangle ' + l + ' cm × ' + w + ' cm?', a + u].concat(o.slice(0, 3).map(function (v) { return v + u; })); });
  var sq = ex('Square: perimeter and area', function () { var s = R(3, 20), k = R(0, 1), u = k ? ' sq cm' : ' cm', a = k ? s * s : 4 * s, c = k ? [4 * s, 2 * s, s * s + s, s * s - 1, s * s + 1] : [s * s, 2 * s, 4 * s + 4, 4 * s - 4, 3 * s], o = []; c.forEach(function (v) { if (v > 0 && v !== a && o.indexOf(v) < 0) o.push(v); }); return [(k ? 'Area' : 'Perimeter') + ' of a square of side ' + s + ' cm?', a + u].concat(o.slice(0, 3).map(function (v) { return v + u; })); });
  var frac = ex('Equivalent fractions', function () { var d = R(2, 9), n = R(1, d - 1), k = R(2, 6); var a = (n * k) + '/' + (d * k), o = []; [(n * k + 1) + '/' + (d * k), n + '/' + (d * k), (n + k) + '/' + (d + k), (n * k - 1) + '/' + (d * k), (n * k + 2) + '/' + (d * k)].forEach(function (v) { if (v !== a && o.indexOf(v) < 0) o.push(v); }); return ['Which fraction is equal to ' + n + '/' + d + '?', a].concat(o.slice(0, 3)); });
  var fadd = ex('Add like fractions', function () { var d = R(5, 15), a = R(1, d - 2), b = R(1, d - a - 1); return [a + '/' + d + ' + ' + b + '/' + d + ' = ?', (a + b) + '/' + d, (a + b) + '/' + (2 * d), (a * b) + '/' + d, (a + b + 1) + '/' + d]; });
  var fof = ex('Fraction of a number', function () { var d = [2, 3, 4, 5, 6, 8, 10][R(0, 6)], n = R(1, d - 1), t = d * R(3, 15), v = t / d * n; return [n + '/' + d + ' of ' + t + ' = ?', String(v)].concat(S(W(v, [t / d, v + n, t - v === v ? v + 2 : t - v]))); });
  var intg = ex('Integers: add and subtract', function () { var a = R(-20, 20), b = R(-20, 20), k = R(0, 1), v = k ? a + b : a - b, f = function (x) { return x < 0 ? '(' + x + ')' : String(x); }; return [f(a) + (k ? ' + ' : ' − ') + f(b) + ' = ?', String(v)].concat(S(W(v, [-v, k ? a - b : a + b, v + 1]))); });
  var intc = ex('Compare integers', function () { var a = R(-30, 30), b = R(-30, 30); while (a === b) b = R(-30, 30); return ['Which is greater: ' + a + ' or ' + b + '?', String(Math.max(a, b)), String(Math.min(a, b)), 'Both are equal', 'Cannot say']; });
  var lift = ex('Number line stories', function () { var f = R(-3, 5), m = R(2, 8), up = R(0, 1), v = up ? f + m : f - m, nm = function (x) { return x === 0 ? 'ground floor (0)' : x > 0 ? 'floor +' + x : 'basement ' + x; }; return ['A lift is on ' + nm(f) + '. It goes ' + (up ? 'up ' : 'down ') + m + ' floors. Where is it now?', nm(v)].concat(W(v, [up ? f - m : f + m, -v, v + 1]).map(nm)); });
  var sym = ex('Lines of symmetry', function () { var l = [['square', '4'], ['rectangle', '2'], ['equilateral triangle', '3'], ['circle', 'Infinitely many'], ['regular hexagon', '6'], ['isosceles triangle', '1'], ['scalene triangle', '0']], x = l[R(0, l.length - 1)], o = ['0', '1', '2', '3', '4', '6', 'Infinitely many'].filter(function (v) { return v !== x[1]; }); return ['How many lines of symmetry does a ' + x[0] + ' have?', x[1]].concat(sh(o).slice(0, 3)); });
  SYL.course({ cls: 6, id: 'maths', ch: [
{
"n": 1,
"title": "Patterns in Mathematics",
"unit": "Numbers and patterns",
"x": [
tri,
odds
],
"c": [
[
"Maths is about patterns",
"Mathematics looks for **patterns** and explains **why** they happen.",
"🔁"
],
[
"Number sequences",
"**Counting numbers** 1, 2, 3…; **odd** 1, 3, 5…; **even** 2, 4, 6…; **square** 1, 4, 9, 16…; **triangular** 1, 3, 6, 10…; **cube** 1, 8, 27…",
"🔢"
],
[
"Adding odd numbers",
"1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9. Adding the first **n odd numbers** gives **n × n**, a square number!",
"🟦"
],
[
"Shape patterns",
"Triangles, squares and stacked dots make **shape sequences**; counting their dots gives number sequences.",
"🔺"
]
],
"f": [
[
"1, 4, 9, 16, 25 are ____ numbers.",
"square",
"triangular",
"odd",
"prime"
],
[
"1, 3, 6, 10, 15 are ____ numbers.",
"triangular",
"square",
"cube",
"even"
],
[
"1 + 3 + 5 + 7 = ____.",
"16",
"15",
"12",
"14"
],
[
"1, 8, 27, 64 are ____ numbers.",
"cube",
"square",
"odd",
"triangular"
],
[
"The next number in 2, 4, 8, 16 is ____.",
"32",
"24",
"18",
"20"
]
],
"t": [
[
"Adding the first 5 odd numbers gives 25.",
1
],
[
"Every square number is even.",
0,
"9 and 25 are odd squares."
],
[
"Two consecutive triangular numbers add up to a square number.",
1,
"For example 3 + 6 = 9."
],
[
"The sequence of even numbers starts 1, 2, 4.",
0,
"Even numbers are 2, 4, 6, 8…"
]
],
"m": [
[
"1, 3, 5, 7…",
"odd numbers"
],
[
"1, 4, 9, 16…",
"square numbers"
],
[
"1, 3, 6, 10…",
"triangular numbers"
],
[
"1, 8, 27, 64…",
"cube numbers"
],
[
"1, 2, 4, 8…",
"powers of 2"
]
],
"d": [
[
"sequence",
"a list of numbers following a rule"
],
[
"pattern",
"something that repeats or grows by a rule"
],
[
"square number",
"a number times itself"
],
[
"triangular number",
"dots that can form a triangle"
]
],
"q": [
[
"What is the 10th square number?",
"100",
"20",
"10",
"81"
],
[
"Next number in 1, 3, 5, 7, ...?",
"9",
"8",
"10",
"11"
],
[
"1, 4, 9, 16, 25 are called?",
"Square numbers",
"Odd numbers",
"Triangular numbers",
"Prime numbers"
],
[
"1, 3, 6, 10, 15 are called?",
"Triangular numbers",
"Square numbers",
"Even numbers",
"Cube numbers"
],
[
"Sum of the first 4 odd numbers (1+3+5+7)?",
"16",
"12",
"20",
"15"
],
[
"Next in 2, 4, 8, 16, ...?",
"32",
"24",
"18",
"20"
],
[
"Next in 1, 1, 2, 3, 5, 8, ...?",
"13",
"11",
"10",
"16"
]
],
"h": [
[
"Dot patterns",
"⚫",
"Build triangles and squares.",
[
"Use bottle caps or coins.",
"Make triangles of 1, 3, 6 and 10 caps.",
"Make squares of 1, 4, 9 and 16 caps.",
"What comes next in each?"
]
]
]
},
{
"n": 2,
"title": "Lines and Angles",
"unit": "Geometry",
"x": [
ang,
angT,
clockA
],
"c": [
[
"Point, line, ray",
"A **point** marks a place. A **line segment** has two end points. A **ray** starts at a point and goes on forever in one direction. A **line** goes on forever both ways.",
"📍"
],
[
"Angle",
"An **angle** is formed by two rays from a common point, the **vertex**. We measure it in **degrees (°)** with a **protractor**.",
"📏"
],
[
"Kinds of angles",
"**Acute** < 90°, **right** = 90°, **obtuse** between 90° and 180°, **straight** = 180°, **reflex** between 180° and 360°.",
"∠"
],
[
"Full turn",
"A full turn is **360°**, a half turn **180°**, a quarter turn **90°**.",
"🔄"
]
],
"f": [
[
"An angle of 90° is a ____ angle.",
"right",
"acute",
"obtuse",
"straight"
],
[
"An angle less than 90° is ____.",
"acute",
"obtuse",
"reflex",
"straight"
],
[
"A straight angle measures ____.",
"180°",
"90°",
"360°",
"45°"
],
[
"A full turn is ____.",
"360°",
"180°",
"90°",
"100°"
],
[
"Angles are measured with a ____.",
"protractor",
"ruler",
"compass",
"thermometer"
]
],
"t": [
[
"A ray has two end points.",
0,
"A ray has only one end point."
],
[
"An angle of 120° is obtuse.",
1
],
[
"A reflex angle is more than 180°.",
1
],
[
"The corner of a book is a right angle.",
1
]
],
"m": [
[
"45°",
"acute"
],
[
"90°",
"right"
],
[
"135°",
"obtuse"
],
[
"180°",
"straight"
],
[
"270°",
"reflex"
]
],
"d": [
[
"vertex",
"the common point of an angle"
],
[
"ray",
"part of a line with one end point"
],
[
"line segment",
"a part of a line with two end points"
],
[
"protractor",
"tool to measure angles"
]
],
"q": [
[
"What angle do the hands of a clock make at 3 o’clock?",
"90°",
"180°",
"30°",
"60°"
],
[
"An angle less than 90° is?",
"Acute",
"Obtuse",
"Right",
"Straight"
],
[
"An angle of exactly 90° is?",
"Right angle",
"Acute angle",
"Reflex angle",
"Straight angle"
],
[
"A straight angle measures?",
"180°",
"90°",
"360°",
"270°"
],
[
"A line segment has how many end points?",
"2",
"1",
"0",
"Many"
],
[
"A ray has how many end points?",
"1",
"2",
"0",
"3"
],
[
"The instrument for measuring angles is a?",
"Protractor",
"Compass",
"Ruler",
"Divider"
]
],
"s": {
"q": "What kind of angle?",
"bins": [
"Acute",
"Right",
"Obtuse"
],
"items": [
[
"30°",
0
],
[
"75°",
0
],
[
"90°",
1
],
[
"corner of a page",
1
],
[
"120°",
2
],
[
"150°",
2
]
]
},
"h": [
[
"Angle hunt",
"📏",
"Find angles around you.",
[
"Open a door slowly and watch the angle grow.",
"Find 3 right angles in your room.",
"Find one acute and one obtuse angle (scissors, a fan).",
"Draw them and label each."
]
]
]
},
{
"n": 3,
"title": "Number Play",
"unit": "Numbers and patterns",
"x": [
palin,
supercell
],
"c": [
[
"Numbers tell stories",
"We can arrange, compare and play with numbers to find interesting facts.",
"🎲"
],
[
"Palindromes",
"A **palindrome** reads the same forwards and backwards: 121, 3443, 56765.",
"🔁"
],
[
"The magic 6174",
"Take a 4-digit number (not all digits the same). Arrange digits largest-first and smallest-first and subtract. Repeat: you always reach **6174** (Kaprekar’s constant)!",
"✨"
],
[
"Estimation",
"We **estimate** to get a quick, nearly-right answer, like rounding 4,987 to about **5,000**.",
"≈"
]
],
"f": [
[
"A number that reads the same both ways is a ____.",
"palindrome",
"prime",
"square",
"fraction"
],
[
"The Kaprekar constant is ____.",
"6174",
"1234",
"9999",
"1000"
],
[
"4,987 rounded to the nearest thousand is ____.",
"5,000",
"4,000",
"4,900",
"4,990"
],
[
"The largest 4-digit number is ____.",
"9,999",
"9,000",
"1,000",
"10,000"
]
],
"t": [
[
"1221 is a palindrome.",
1
],
[
"1234 is a palindrome.",
0,
"Backwards it reads 4321."
],
[
"Estimating gives a quick, close answer.",
1
],
[
"The smallest 5-digit number is 10,000.",
1
]
],
"m": [
[
"121",
"palindrome"
],
[
"6174",
"Kaprekar constant"
],
[
"10,000",
"smallest 5-digit number"
],
[
"99,999",
"largest 5-digit number"
]
],
"d": [
[
"palindrome",
"a number or word that reads the same backwards"
],
[
"estimate",
"a close guess"
],
[
"digit",
"one of the symbols 0 to 9"
],
[
"place value",
"value of a digit by its position"
]
],
"q": [
[
"Using the digits 3, 0, 7 once each, which is the largest 3-digit number?",
"730",
"703",
"370",
"307"
],
[
"Largest 4-digit number?",
"9999",
"9000",
"1000",
"10000"
],
[
"Smallest 5-digit number?",
"10000",
"99999",
"11111",
"9999"
],
[
"A number that reads the same backwards (like 121) is a?",
"Palindrome",
"Prime",
"Square",
"Factor"
],
[
"Digit sum of 4,507?",
"16",
"15",
"17",
"45"
],
[
"Kaprekar’s constant for 4-digit numbers?",
"6174",
"1089",
"9999",
"1234"
],
[
"Round 3,672 to the nearest hundred.",
"3,700",
"3,600",
"4,000",
"3,670"
]
],
"h": [
[
"Reach 6174",
"✨",
"Try Kaprekar’s magic.",
[
"Pick any 4-digit number like 3524 (not all digits same).",
"Make the biggest and smallest numbers from its digits.",
"Subtract the smaller from the bigger.",
"Repeat with the answer. How many steps to 6174?"
]
]
]
},
{
"n": 4,
"title": "Data Handling and Presentation",
"unit": "Data",
"x": [
mean,
tally
],
"c": [
[
"Data",
"**Data** is information collected as numbers or facts, like marks or favourite fruits.",
"📋"
],
[
"Tally marks",
"We count quickly using **tally marks**: four lines and a fifth line across them make a group of **5**.",
"𝍸"
],
[
"Pictographs",
"A **pictograph** uses pictures; a **key** tells how much one picture stands for.",
"🍎"
],
[
"Bar graphs",
"A **bar graph** shows data with bars of equal width; the **height** shows the amount. Choose a sensible **scale**.",
"📊"
]
],
"f": [
[
"Information collected for a purpose is ____.",
"data",
"a map",
"a story",
"a poem"
],
[
"In a pictograph, the ____ tells what one picture means.",
"key",
"title",
"bar",
"scale only"
],
[
"In a bar graph, bars have equal ____.",
"width",
"height",
"colour",
"names"
],
[
"A group of tally marks stands for ____.",
"5",
"10",
"4",
"2"
]
],
"t": [
[
"A bar graph can show favourite sports of a class.",
1
],
[
"In a bar graph, bars must have different widths.",
0,
"Widths are equal; heights change."
],
[
"Pictographs need a key.",
1
],
[
"If 1 🍎 = 10 apples, then 3 🍎 = 30 apples.",
1
]
],
"m": [
[
"tally marks",
"quick counting"
],
[
"pictograph",
"data with pictures"
],
[
"bar graph",
"data with bars"
],
[
"key",
"value of one picture"
],
[
"scale",
"value of each step on the axis"
]
],
"d": [
[
"data",
"facts or numbers collected"
],
[
"frequency",
"how many times something occurs"
],
[
"pictograph",
"a chart using pictures"
],
[
"bar graph",
"a chart using bars"
]
],
"q": [
[
"In a pictograph 1 ⭐ = 5 students. How many students are shown by 4 ⭐?",
"20",
"4",
"9",
"5"
],
[
"Marks used to count data in groups of five are?",
"Tally marks",
"Bars",
"Pictures",
"Dots"
],
[
"In a pictograph, one 🍎 = 10 apples. Four 🍎 show?",
"40 apples",
"4 apples",
"14 apples",
"400 apples"
],
[
"A bar graph shows data using?",
"Bars of equal width",
"Circles",
"Lines only",
"Words only"
],
[
"Data collected and arranged in a table helps us?",
"Read and compare information easily",
"Hide facts",
"Make it longer",
"Forget it"
],
[
"In tally marks, four lines with one line across them stand for?",
"5",
"4",
"6",
"10"
],
[
"The scale on a bar graph tells?",
"How much each unit of length stands for",
"The colour",
"The title",
"The date"
]
],
"h": [
[
"Family survey",
"📊",
"Collect and show data.",
[
"Ask 10 people their favourite fruit.",
"Record the answers with tally marks.",
"Draw a bar graph on squared paper.",
"Which fruit won?"
]
]
]
},
{
"n": 5,
"title": "Prime Time",
"unit": "Numbers and patterns",
"x": [
prime,
hcf,
lcm,
div
],
"c": [
[
"Factors and multiples",
"3 and 4 are **factors** of 12, because 3 × 4 = 12. 12 is a **multiple** of 3 and of 4.",
"✖️"
],
[
"Primes",
"A **prime number** has exactly **two factors**: 1 and itself (2, 3, 5, 7, 11…). **2** is the only even prime. **1** is neither prime nor composite.",
"🔑"
],
[
"Composite numbers",
"Numbers with **more than two** factors, like 4, 6, 8, 9, are **composite**.",
"🧱"
],
[
"Common factors and multiples",
"**HCF** is the highest common factor; **LCM** is the lowest common multiple. **Co-primes** have HCF 1, like 8 and 15.",
"🤝"
],
[
"Divisibility tricks",
"By **2**: last digit even. By **3**: digit sum divisible by 3. By **5**: ends in 0 or 5. By **10**: ends in 0. By **9**: digit sum divisible by 9.",
"🧠"
]
],
"f": [
[
"A number with exactly two factors is ____.",
"prime",
"composite",
"even",
"odd"
],
[
"The only even prime number is ____.",
"2",
"4",
"0",
"6"
],
[
"1 is neither prime nor ____.",
"composite",
"odd",
"even",
"whole"
],
[
"A number ending in 0 or 5 is divisible by ____.",
"5",
"3",
"9",
"7"
],
[
"Numbers whose HCF is 1 are called ____.",
"co-primes",
"twins",
"squares",
"multiples"
]
],
"t": [
[
"9 is a prime number.",
0,
"9 has factors 1, 3 and 9."
],
[
"Every number is a factor of itself.",
1
],
[
"If the digit sum is divisible by 3, the number is divisible by 3.",
1
],
[
"The LCM of 4 and 6 is 24.",
0,
"The LCM of 4 and 6 is 12."
]
],
"m": [
[
"2, 3, 5, 7",
"prime numbers"
],
[
"4, 6, 8, 9",
"composite numbers"
],
[
"8 and 15",
"co-prime"
],
[
"HCF of 12 and 18",
"6"
],
[
"LCM of 4 and 6",
"12"
]
],
"d": [
[
"factor",
"a number that divides another exactly"
],
[
"multiple",
"the result of multiplying a number"
],
[
"prime",
"a number with exactly two factors"
],
[
"co-prime",
"numbers whose only common factor is 1"
]
],
"q": [
[
"How many prime numbers are there between 1 and 20?",
"8",
"10",
"6",
"9"
],
[
"Which is a prime number?",
"13",
"15",
"21",
"9"
],
[
"The only even prime number?",
"2",
"4",
"0",
"6"
],
[
"Factors of 12?",
"1, 2, 3, 4, 6, 12",
"1, 2, 4, 8, 12",
"2, 4, 6, 8",
"1, 12 only"
],
[
"Numbers with more than two factors are?",
"Composite",
"Prime",
"Odd",
"Co-prime"
],
[
"Which pair is co-prime?",
"8 and 15",
"6 and 9",
"4 and 10",
"12 and 18"
],
[
"Is 1 a prime number?",
"No, it has only one factor",
"Yes",
"Only sometimes",
"It is composite"
]
],
"s": {
"q": "Prime or composite?",
"bins": [
"Prime",
"Composite"
],
"items": [
[
"13",
0
],
[
"17",
0
],
[
"29",
0
],
[
"41",
0
],
[
"21",
1
],
[
"27",
1
],
[
"33",
1
],
[
"51",
1
]
]
},
"h": [
[
"Sieve of Eratosthenes",
"🔢",
"Find primes up to 100.",
[
"Write 1 to 100 in a 10 × 10 grid.",
"Cross out 1. Circle 2 and cross out its multiples.",
"Do the same for 3, 5 and 7.",
"All circled and unmarked numbers are prime. Count them!"
]
]
]
},
{
"n": 6,
"title": "Perimeter and Area",
"unit": "Geometry",
"x": [
rect,
sq
],
"c": [
[
"Perimeter",
"**Perimeter** is the total length of the **boundary** of a shape. Rectangle: **2 × (length + width)**. Square: **4 × side**.",
"📏"
],
[
"Area",
"**Area** is the amount of **surface** a shape covers, measured in **square units** (sq cm, sq m).",
"⬛"
],
[
"Area formulas",
"Rectangle: **length × width**. Square: **side × side**.",
"🟩"
],
[
"Same perimeter, different area",
"A 6 × 2 rectangle and a 4 × 4 square both have perimeter 16 cm, but areas 12 and 16 sq cm.",
"🤔"
]
],
"f": [
[
"Perimeter of a square of side 5 cm is ____.",
"20 cm",
"25 cm",
"10 cm",
"15 cm"
],
[
"Area of a rectangle 6 cm by 4 cm is ____.",
"24 sq cm",
"20 sq cm",
"10 sq cm",
"12 sq cm"
],
[
"Area is measured in ____ units.",
"square",
"straight",
"round",
"liquid"
],
[
"Perimeter of a rectangle 7 cm by 3 cm is ____.",
"20 cm",
"21 cm",
"10 cm",
"14 cm"
]
],
"t": [
[
"Two shapes with the same perimeter always have the same area.",
0,
"A 6 × 2 rectangle and a 4 × 4 square differ in area."
],
[
"A fence around a field shows its perimeter.",
1
],
[
"Area of a square = 4 × side.",
0,
"That is the perimeter; area = side × side."
],
[
"Tiles on a floor help us find its area.",
1
]
],
"m": [
[
"boundary length",
"perimeter"
],
[
"surface covered",
"area"
],
[
"2 × (l + w)",
"perimeter of a rectangle"
],
[
"l × w",
"area of a rectangle"
],
[
"side × side",
"area of a square"
]
],
"d": [
[
"perimeter",
"length around a shape"
],
[
"area",
"surface covered by a shape"
],
[
"square unit",
"a square with side 1 unit"
],
[
"boundary",
"the outline of a shape"
]
],
"q": [
[
"A square garden has a side of 10 m. How much fencing is needed?",
"40 m",
"100 m",
"20 m",
"10 m"
],
[
"Perimeter of a rectangle 8 cm × 5 cm?",
"26 cm",
"40 cm",
"13 cm",
"80 cm"
],
[
"Area of a rectangle 8 cm × 5 cm?",
"40 cm²",
"26 cm²",
"13 cm²",
"45 cm²"
],
[
"Perimeter of a square with side 6 cm?",
"24 cm",
"36 cm",
"12 cm",
"30 cm"
],
[
"Area of a square with side 6 cm?",
"36 cm²",
"24 cm²",
"12 cm²",
"18 cm²"
],
[
"Area of a triangle that is half of a 6 cm × 4 cm rectangle?",
"12 cm²",
"24 cm²",
"10 cm²",
"20 cm²"
],
[
"Perimeter of an equilateral triangle with side 5 cm?",
"15 cm",
"10 cm",
"25 cm",
"20 cm"
]
],
"h": [
[
"Measure your table",
"📏",
"Find perimeter and area.",
[
"Measure the length and width of a table in cm.",
"Find the perimeter: 2 × (l + w).",
"Find the area: l × w.",
"Cover it with notebooks: how many fit?"
]
]
]
},
{
"n": 7,
"title": "Fractions",
"unit": "Numbers and patterns",
"x": [
frac,
fadd,
fof
],
"c": [
[
"Fractions",
"A **fraction** is part of a whole: **numerator / denominator**. In 3/4, 3 parts of 4 equal parts are taken.",
"🍕"
],
[
"On the number line",
"Fractions are numbers too; 1/2 lies halfway between 0 and 1.",
"📏"
],
[
"Equivalent fractions",
"1/2 = 2/4 = 3/6: multiply or divide top and bottom by the **same number**.",
"⚖️"
],
[
"Comparing and adding",
"With the **same denominator**, compare or add the numerators: 2/7 + 3/7 = 5/7. Otherwise make denominators equal first.",
"➕"
],
[
"Mixed fractions",
"7/4 is an **improper fraction** = **1¾**, a **mixed fraction**.",
"🥧"
]
],
"f": [
[
"In 3/5, the denominator is ____.",
"5",
"3",
"8",
"2"
],
[
"2/4 is equivalent to ____.",
"1/2",
"2/8",
"4/2",
"1/4"
],
[
"2/9 + 5/9 = ____.",
"7/9",
"7/18",
"10/9",
"3/9"
],
[
"7/4 as a mixed fraction is ____.",
"1¾",
"1¼",
"7¼",
"2¾"
],
[
"A fraction with numerator less than denominator is a ____ fraction.",
"proper",
"improper",
"mixed",
"whole"
]
],
"t": [
[
"3/8 is greater than 5/8.",
0,
"Same denominator: 5/8 is greater."
],
[
"1/2 and 50/100 are equal.",
1
],
[
"A fraction can be shown on a number line.",
1
],
[
"In 4/9, 4 is the denominator.",
0,
"4 is the numerator."
]
],
"m": [
[
"1/2",
"2/4"
],
[
"1/3",
"3/9"
],
[
"3/4",
"6/8"
],
[
"5/4",
"1¼"
],
[
"0/5",
"0"
]
],
"d": [
[
"numerator",
"number of parts taken"
],
[
"denominator",
"number of equal parts in the whole"
],
[
"equivalent fractions",
"fractions that show the same amount"
],
[
"mixed fraction",
"a whole number with a fraction"
]
],
"q": [
[
"Which is the largest: 1/2, 1/3, 1/5 or 1/8?",
"1/2",
"1/3",
"1/5",
"1/8"
],
[
"Which fraction is equal to ½?",
"3/6",
"2/3",
"1/3",
"3/4"
],
[
"Which is larger: 3/5 or 3/7?",
"3/5",
"3/7",
"Equal",
"Cannot say"
],
[
"1/4 + 2/4 = ?",
"3/4",
"3/8",
"1/2",
"2/16"
],
[
"Lowest form of 8/12?",
"2/3",
"4/6",
"3/4",
"1/2"
],
[
"7/4 as a mixed fraction?",
"1¾",
"1¼",
"2¾",
"3¼"
],
[
"5/6 − 1/6 = ?",
"2/3",
"4/12",
"1",
"5/36"
]
],
"h": [
[
"Roti fractions",
"🫓",
"Fractions at the dinner table.",
[
"Fold a paper roti in halves, quarters and eighths.",
"Colour 3/8 of it.",
"Show that 2/4 covers the same as 1/2.",
"Share a fruit equally and name each part."
]
]
]
},
{
"n": 8,
"title": "Playing with Constructions",
"unit": "Geometry",
"c": [
[
"Tools",
"We construct shapes with a **ruler, compass, set squares** and a **protractor**.",
"📏"
],
[
"Circles",
"A **compass** draws circles. The fixed point is the **centre**; the distance to the edge is the **radius**. **Diameter = 2 × radius**.",
"⭕"
],
[
"Squares and rectangles",
"A **rectangle** has opposite sides equal and all angles **90°**. A **square** has all sides equal and all angles 90°.",
"⬜"
],
[
"Diagonals",
"A line joining opposite corners is a **diagonal**. In a rectangle the two diagonals are **equal**.",
"✖️"
]
],
"f": [
[
"A circle is drawn with a ____.",
"compass",
"protractor",
"scale only",
"thermometer"
],
[
"If the radius is 4 cm, the diameter is ____.",
"8 cm",
"4 cm",
"2 cm",
"16 cm"
],
[
"All angles of a rectangle are ____.",
"90°",
"60°",
"45°",
"120°"
],
[
"A line joining opposite corners is a ____.",
"diagonal",
"radius",
"side",
"ray"
]
],
"t": [
[
"A square is a special rectangle.",
1
],
[
"The diagonals of a rectangle are equal.",
1
],
[
"The radius is twice the diameter.",
0,
"The diameter is twice the radius."
],
[
"A protractor is used to draw circles.",
0,
"A compass draws circles; a protractor measures angles."
]
],
"m": [
[
"compass",
"draws circles"
],
[
"protractor",
"measures angles"
],
[
"radius",
"centre to edge"
],
[
"diameter",
"2 × radius"
],
[
"set square",
"draws right angles"
]
],
"d": [
[
"radius",
"distance from the centre to the circle"
],
[
"diameter",
"a chord through the centre"
],
[
"diagonal",
"line joining opposite corners"
],
[
"construction",
"an accurate drawing with tools"
]
],
"q": [
[
"How many lines of symmetry does a rectangle have (not a square)?",
"2",
"4",
"1",
"0"
],
[
"A circle is drawn with a?",
"Compass",
"Protractor",
"Set square",
"Scale only"
],
[
"The distance from the centre to the circle is the?",
"Radius",
"Diameter",
"Chord",
"Arc"
],
[
"The diameter is how many times the radius?",
"2",
"3",
"½",
"4"
],
[
"A square has all sides equal and all angles?",
"90°",
"60°",
"120°",
"45°"
],
[
"A rectangle’s opposite sides are?",
"Equal",
"Unequal",
"Curved",
"Always 5 cm"
],
[
"Radius 4 cm means the diameter is?",
"8 cm",
"2 cm",
"16 cm",
"4 cm"
]
],
"o": [
{
"q": "Steps to draw a circle of radius 3 cm",
"items": [
"Open the compass to 3 cm on a ruler",
"Fix the needle on the centre point",
"Turn the pencil around once",
"Mark the centre and label the radius"
]
}
],
"h": [
[
"Rangoli circles",
"⭕",
"Make a design with circles.",
[
"Use a compass or a bangle to draw a circle.",
"Draw 4 more circles of the same size touching the first.",
"Colour the pattern.",
"Find the radius of your circle."
]
]
]
},
{
"n": 9,
"title": "Symmetry",
"unit": "Geometry",
"x": [
sym
],
"c": [
[
"Line symmetry",
"A shape has **line symmetry** if a line divides it into **two matching halves** that fit exactly when folded.",
"🦋"
],
[
"Lines of symmetry",
"A square has **4**, a rectangle **2**, an equilateral triangle **3**, a circle **infinitely many**.",
"🔷"
],
[
"Rotational symmetry",
"A shape has **rotational symmetry** if it looks the same after turning **less than a full turn**, like a fan or a pinwheel.",
"🌀"
],
[
"Symmetry around us",
"Leaves, flowers, rangoli, monuments like the **Taj Mahal**, and letters like **A, H, M** show symmetry.",
"🕌"
]
],
"f": [
[
"A square has ____ lines of symmetry.",
"4",
"2",
"1",
"0"
],
[
"A circle has ____ lines of symmetry.",
"infinitely many",
"2",
"4",
"1"
],
[
"The letter ____ has a vertical line of symmetry.",
"A",
"F",
"G",
"R"
],
[
"A shape that looks the same after turning has ____ symmetry.",
"rotational",
"no",
"line only",
"broken"
]
],
"t": [
[
"A scalene triangle has no line of symmetry.",
1
],
[
"A rectangle has 4 lines of symmetry.",
0,
"A rectangle that is not a square has 2."
],
[
"A butterfly shows line symmetry.",
1
],
[
"The letter H has two lines of symmetry.",
1
]
],
"m": [
[
"square",
"4 lines"
],
[
"rectangle",
"2 lines"
],
[
"equilateral triangle",
"3 lines"
],
[
"isosceles triangle",
"1 line"
],
[
"circle",
"infinitely many"
]
],
"d": [
[
"symmetry",
"matching halves"
],
[
"line of symmetry",
"the fold line that makes halves match"
],
[
"rotational symmetry",
"looks the same after turning"
],
[
"mirror image",
"the reflection of a shape"
]
],
"q": [
[
"Which letter has no line of symmetry?",
"F",
"A",
"H",
"T"
],
[
"A line that divides a shape into two matching halves is a?",
"Line of symmetry",
"Diagonal",
"Radius",
"Ray"
],
[
"How many lines of symmetry does a square have?",
"4",
"2",
"1",
"0"
],
[
"How many lines of symmetry does a rectangle have?",
"2",
"4",
"1",
"0"
],
[
"Which letter has a vertical line of symmetry?",
"A",
"F",
"G",
"J"
],
[
"A circle has how many lines of symmetry?",
"Infinitely many",
"1",
"2",
"4"
],
[
"Turning a shape around a point and getting the same look is?",
"Rotational symmetry",
"Reflection",
"Translation",
"Tiling"
]
],
"s": {
"q": "Does the letter have a line of symmetry?",
"bins": [
"Yes",
"No"
],
"items": [
[
"A",
0
],
[
"M",
0
],
[
"T",
0
],
[
"O",
0
],
[
"F",
1
],
[
"G",
1
],
[
"J",
1
],
[
"R",
1
]
]
},
"h": [
[
"Ink blot art",
"🎨",
"Make a symmetric picture.",
[
"Fold a paper in half and open it.",
"Put drops of paint near the fold on one side.",
"Fold, press and open.",
"Mark the line of symmetry."
]
]
]
},
{
"n": 10,
"title": "The Other Side of Zero",
"unit": "Numbers and patterns",
"x": [
intg,
intc,
lift
],
"c": [
[
"Negative numbers",
"Numbers **less than zero** are **negative**: −1, −2, −3… They show things like **basement floors, debts and cold temperatures**.",
"🥶"
],
[
"Integers",
"**Integers** are …, −3, −2, −1, 0, 1, 2, 3, …  Zero is neither positive nor negative.",
"🔢"
],
[
"Number line",
"On a number line, numbers **increase to the right**. So −2 is **greater** than −5.",
"➡️"
],
[
"Adding and subtracting",
"Adding a positive moves **right**; adding a negative moves **left**. Subtracting a negative is like **adding**: 3 − (−2) = 5.",
"➕➖"
],
[
"Brahmagupta",
"The Indian mathematician **Brahmagupta** (about 628 CE) gave rules for zero and negative numbers.",
"📜"
]
],
"f": [
[
"Integers less than zero are ____.",
"negative",
"positive",
"fractions",
"zero"
],
[
"On a number line, −2 is ____ than −5.",
"greater",
"smaller",
"equal",
"farther left"
],
[
"5 + (−8) = ____.",
"−3",
"3",
"13",
"−13"
],
[
"3 − (−2) = ____.",
"5",
"1",
"−5",
"−1"
],
[
"____ is neither positive nor negative.",
"0",
"1",
"−1",
"10"
]
],
"t": [
[
"−10 is greater than −1.",
0,
"−1 is to the right of −10, so −1 is greater."
],
[
"Every positive integer is greater than every negative integer.",
1
],
[
"A temperature of −5 °C is colder than 0 °C.",
1
],
[
"(−4) + (−3) = −7.",
1
]
],
"m": [
[
"basement 2",
"−2"
],
[
"ground floor",
"0"
],
[
"3 floors up",
"+3"
],
[
"₹50 debt",
"−50"
],
[
"5 °C below zero",
"−5 °C"
]
],
"d": [
[
"integer",
"a whole number, its negative, or zero"
],
[
"negative number",
"a number less than zero"
],
[
"number line",
"a line showing numbers in order"
],
[
"opposite",
"same distance from zero on the other side"
]
],
"q": [
[
"What is the opposite of +7?",
"−7",
"7",
"0",
"1/7"
],
[
"Which is smaller: −5 or −2?",
"−5",
"−2",
"Equal",
"Cannot say"
],
[
"(−3) + 7 = ?",
"4",
"−4",
"10",
"−10"
],
[
"(−4) + (−6) = ?",
"−10",
"10",
"2",
"−2"
],
[
"5 − 8 = ?",
"−3",
"3",
"13",
"−13"
],
[
"The opposite (additive inverse) of 9 is?",
"−9",
"9",
"0",
"1/9"
],
[
"A lift goes from floor 2 down 5 floors. Which floor?",
"−3",
"3",
"7",
"−7"
]
],
"o": [
{
"q": "Arrange from smallest to largest",
"items": [
"−8",
"−3",
"0",
"2",
"6"
]
}
],
"h": [
[
"Lift game",
"🏢",
"Play with floors.",
[
"Draw a tall building with floors −3 to +5.",
"Use a coin as the lift on floor 0.",
"Roll a dice: odd = go down, even = go up by the number.",
"Write each move as an integer sum."
]
]
]
}
] });
})();

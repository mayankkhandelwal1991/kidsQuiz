/* Class 10 Maths — topics of the current NCERT book (Mathematics, rationalised), in our own words. x: exercises made fresh every time. Format: SYL.course in syllabus/learn.js. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (!s[v] && o.length < 3) { s[v] = 1; o.push(v); } }); var k = 1; while (o.length < 3) { var v = n + k * (k % 2 ? 1 : -1) * 2 + 1; k++; if (!s[v]) { s[v] = 1; o.push(v); } } return o; }
  function ex(t, f) { return { t: t, n: 10, g: function () { for (var i = 0; i < 60; i++) { var q = f(), o = q.slice(1).map(String); if (o.length === 4 && o.every(function (v, j) { return v && o.indexOf(v) === j; })) return q; } return q; } }; }   // retry until the four choices are all different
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
  /* ---- Class 7 ---- */
  function IN(n) { var s = String(n), l = s.slice(-3), r = s.slice(0, -3); return r ? r.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + l : l; }   // Indian commas
  function fmt(n, dp) { if (dp <= 0) return String(n * Math.pow(10, -dp)); var neg = n < 0, s = String(Math.abs(n)); while (s.length < dp + 1) s = '0' + s; var i = s.slice(0, -dp), f = s.slice(-dp).replace(/0+$/, ''); return (neg ? '-' : '') + i + (f ? '.' + f : ''); }
  function WS(a, list) { var o = []; list.forEach(function (v) { v = String(v); if (v !== a && o.indexOf(v) < 0 && o.length < 3) o.push(v); }); return o; }
  function fr(n, d) { var g = gcd(Math.abs(n), Math.abs(d)); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }
  function par(x) { return x < 0 ? '(' + x + ')' : String(x); }
  var bign = ex('Large numbers: lakhs, crores, millions', function () { var k = R(0, 3), n = R(2, 99); if (k === 0) { var f = sh([['1 million', '10 lakh'], ['1 crore', '10 million'], ['10 crore', '100 million'], ['1 billion', '100 crore'], ['1 lakh', '100 thousand']])[0], all = ['10 lakh', '10 million', '100 million', '100 crore', '100 thousand', '1 lakh', '1 crore', '10 thousand']; return [f[0] + ' = ?', f[1]].concat(WS(f[1], sh(all))); } if (k === 1) return [n + ' lakh = how many thousand?', String(n * 100)].concat(WS(String(n * 100), [n * 10, n * 1000, n * 100 + 10, n])); if (k === 2) return [n + ' crore = how many lakh?', String(n * 100)].concat(WS(String(n * 100), [n * 10, n * 1000, n * 100 + 1, n])); var v = R(1, 9) * 10000000 + R(0, 99) * 100000 + R(0, 999) * 100; return ['Which is ' + IN(v) + ' written correctly?', IN(v)].concat(WS(IN(v), [String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','), IN(v * 10), IN(v / 10)])); });
  var arith = ex('Arithmetic expressions', function () { var a = R(2, 20), b = R(2, 9), c = R(2, 9), k = R(0, 3); if (k === 0) return [a + ' + ' + b + ' × ' + c + ' = ?', String(a + b * c)].concat(S(W(a + b * c, [(a + b) * c, a + b + c, a * b + c]))); if (k === 1) return ['(' + a + ' + ' + b + ') × ' + c + ' = ?', String((a + b) * c)].concat(S(W((a + b) * c, [a + b * c, a + b + c, (a + b) * c + c]))); if (k === 2) { var x = a + 20; return [x + ' − ' + b + ' + ' + c + ' = ?', String(x - b + c)].concat(S(W(x - b + c, [x - (b + c), x + b + c, x - b - c]))); } var p = b * c + R(0, 1) * b * 2; return [a + ' × ' + b + ' − ' + c + ' = ?', String(a * b - c)].concat(S(W(a * b - c, [a * (b - c), a * b + c, a + b - c]))); });
  var dadd = ex('Adding and subtracting decimals', function () { var a = R(11, 999), b = R(11, 999), k = R(0, 1); if (!k && a < b) { var t = a; a = b; b = t; } var v = k ? a + b : a - b; return [fmt(a, 1) + (k ? ' + ' : ' − ') + fmt(b, 1) + ' = ?', fmt(v, 1)].concat(WS(fmt(v, 1), [fmt(v + 10, 1), fmt(v - 1, 1), fmt(v, 2), fmt(v + 1, 1)])); });
  var dcmp = ex('Comparing decimals', function () { var d = R(3, 9), b = R(10, d * 10 - 1); if (b % 10 === 0) b += 1; var A = fmt(d, 1), B = fmt(b, 2); return ['Which is greater: ' + A + ' or ' + B + '?', A, B, 'Both are equal', 'Cannot say']; });
  var d10 = ex('Multiply and divide by 10, 100, 1000', function () { var h = R(101, 9999), k = R(1, 3), m = Math.pow(10, k), up = R(0, 1), v = up ? fmt(h, 2 - k) : fmt(h, 2 + k); return [fmt(h, 2) + (up ? ' × ' : ' ÷ ') + m + ' = ?', v].concat(WS(v, [fmt(h, up ? 1 - k : 3 + k), fmt(h, up ? 3 - k : 1 + k), fmt(h, up ? 2 + k : 2 - k), fmt(h, 2)])); });
  var dmul = ex('Decimal times a whole number', function () { var a = R(11, 99), b = R(2, 9), v = a * b; return [fmt(a, 1) + ' × ' + b + ' = ?', fmt(v, 1)].concat(WS(fmt(v, 1), [fmt(v, 2), fmt(v, 0), fmt(v + b, 1), fmt(v - 10, 1)])); });
  var alg = ex('Letter-numbers (algebra)', function () { var a = R(2, 9), b = R(1, 15), x = R(2, 10), k = R(0, 2), L = sh(['x', 'y', 'n', 'p', 'm'])[0]; if (k === 0) return ['If ' + L + ' = ' + x + ', find ' + a + L + ' + ' + b + '.', String(a * x + b)].concat(S(W(a * x + b, [a + x + b, a * (x + b), a * x - b]))); if (k === 1) { var c = R(2, 9); return ['Simplify: ' + a + L + ' + ' + c + L, (a + c) + L].concat(WS((a + c) + L, [(a * c) + L, (a + c) + L + '²', (a + c + 1) + L, String(a + c)])); } var c2 = R(1, a - 1); return ['Simplify: ' + a + L + ' − ' + (c2 === 1 ? '' : c2) + L, ((a - c2) === 1 ? '' : a - c2) + L].concat(WS(((a - c2) === 1 ? '' : a - c2) + L, [(a + c2) + L, String(a - c2), (a - c2 + 1) + L, (a * c2) + L])); });
  var parl = ex('Parallel lines and a transversal', function () { var t = R(35, 145); if (t === 90) t = 70; var k = sh([['corresponding angle', t], ['alternate interior angle', t], ['co-interior angle (same side)', 180 - t], ['vertically opposite angle', t]])[0]; return ['Two parallel lines are cut by a transversal. One angle is ' + t + '°. Its ' + k[0] + ' is?', k[1] + '°'].concat(WS(k[1] + '°', [(180 - k[1]) + '°', (360 - t) + '°', (90 + (t % 40)) + '°', (k[1] + 10) + '°', (k[1] + 25) + '°', (k[1] - 15) + '°'])); });
  var tsum = ex('Angles of a triangle', function () { var a = R(20, 100), b = R(20, 150 - a), k = R(0, 1); if (k) return ['Two angles of a triangle are ' + a + '° and ' + b + '°. The third angle?', (180 - a - b) + '°'].concat(W(180 - a - b, [180 - a, 360 - a - b, 90 - b > 0 ? 90 - b : 200 - a - b]).map(function (v) { return v + '°'; })); return ['Two interior opposite angles of a triangle are ' + a + '° and ' + b + '°. The exterior angle?', (a + b) + '°'].concat(W(a + b, [180 - a - b, a + b + 90, Math.abs(a - b)]).map(function (v) { return v + '°'; })); });
  var npar = ex('Odd or even?', function () { var l = [R(10, 99), R(10, 99), R(10, 99)], s = l[0] + l[1] + l[2], k = R(0, 1), v = k ? l[0] * l[1] : s; return ['Without adding exactly: is ' + (k ? l[0] + ' × ' + l[1] : l.join(' + ')) + ' odd or even?', v % 2 ? 'Odd' : 'Even', v % 2 ? 'Even' : 'Odd', 'Neither', 'Cannot tell']; });
  var dsum = ex('Divisibility by 3 and 9', function () { var n = R(1000, 99999), s = String(n).split('').reduce(function (a, c) { return a + +c; }, 0), k = R(0, 1) ? 9 : 3, ok = s % k === 0; return ['Is ' + n + ' divisible by ' + k + '? (digit sum ' + s + ')', ok ? 'Yes' : 'No', ok ? 'No' : 'Yes', 'Only if it is even', 'Only if it ends in 0']; });
  var fmul = ex('Multiplying fractions', function () { var a = R(1, 8), b = R(a + 1, 9), c = R(1, 8), d = R(c + 1, 9); return [a + '/' + b + ' × ' + c + '/' + d + ' = ? (simplest form)', fr(a * c, b * d)].concat(WS(fr(a * c, b * d), [(a + c) + '/' + (b + d), fr(a * d, b * c), fr(a * c, b + d), fr(a * c + 1, b * d)])); });
  var fdiv = ex('Dividing fractions', function () { var a = R(1, 8), b = R(a + 1, 9), c = R(1, 8), d = R(c + 1, 9); return [a + '/' + b + ' ÷ ' + c + '/' + d + ' = ? (simplest form)', fr(a * d, b * c)].concat(WS(fr(a * d, b * c), [fr(a * c, b * d), fr(b * c, a * d), fr(a * d + 1, b * c), fr(a + d, b + c)])); });
  var intm = ex('Multiplying and dividing integers', function () { var a = R(2, 12) * (R(0, 1) ? 1 : -1), b = R(2, 12) * (R(0, 1) ? 1 : -1), k = R(0, 1); if (k) return [par(a) + ' × ' + par(b) + ' = ?', String(a * b)].concat(S(W(a * b, [-a * b, a + b, a * b + (a * b > 0 ? 1 : -1)]))); var p = a * b; return [par(p) + ' ÷ ' + par(b) + ' = ?', String(a)].concat(S(W(a, [-a, p - b, b]))); });
  var cong = ex('Congruent triangles', function () { var l = sh([['Which is NOT a rule for congruent triangles?', 'AAA', ['SSS', 'SAS', 'ASA', 'RHS']], ['Two triangles with all three sides equal are congruent by…', 'SSS', ['SAS', 'ASA', 'AAA', 'RHS']], ['Two sides and the angle between them equal: congruent by…', 'SAS', ['SSS', 'ASA', 'AAA', 'RHS']], ['Two angles and the side between them equal: congruent by…', 'ASA', ['SSS', 'SAS', 'AAA', 'RHS']], ['Right angle, hypotenuse and one side equal: congruent by…', 'RHS', ['SSS', 'SAS', 'ASA', 'AAA']]])[0]; return [l[0], l[1]].concat(sh(l[2]).slice(0, 3)); });
  var med = ex('Median and mode', function () { var n = R(0, 1) ? 5 : 7, l = []; for (var i = 0; i < n; i++) l.push(R(1, 40)); var k = R(0, 1); if (k) { var s = l.slice().sort(function (a, b) { return a - b; }), m = s[(n - 1) / 2], mean = Math.round(l.reduce(function (a, b) { return a + b; }, 0) / n); return ['Median of ' + l.join(', ') + ' = ?', String(m)].concat(S(W(m, [l[(n - 1) / 2], mean, s[(n - 1) / 2 + 1]]))); } var md = l[0]; l[2] = md; l[n - 1] = md; var cnt = {}; l.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; }); var best = Object.keys(cnt).filter(function (v) { return cnt[v] === 3; }); if (best.length !== 1) return ['Mode of 4, 7, 7, 9, 7 = ?', '7', '4', '9', '34']; l = sh(l); return ['Mode (most frequent) of ' + l.join(', ') + ' = ?', String(md)].concat(S(W(md, [Math.max.apply(null, l), Math.min.apply(null, l), l.length]))); });
  var eqn = ex('Finding the unknown', function () { var x = R(2, 15), a = R(2, 9), b = R(1, 20), k = R(0, 2); if (k === 0) return ['Solve: ' + a + 'x + ' + b + ' = ' + (a * x + b), 'x = ' + x].concat(W(x, [x + 1, a * x, (a * x + b) / a | 0]).map(function (v) { return 'x = ' + v; })); if (k === 1) return ['Solve: x − ' + b + ' = ' + x, 'x = ' + (x + b)].concat(W(x + b, [x - b, x, b]).map(function (v) { return 'x = ' + v; })); return ['Solve: x ÷ ' + a + ' = ' + x, 'x = ' + (a * x)].concat(W(a * x, [x + a, a, x]).map(function (v) { return 'x = ' + v; })); });
  var tile = ex('Polygons and tilings', function () { var l = sh([['Interior angle of a regular hexagon?', '120°', ['108°', '90°', '135°', '60°']], ['Interior angle of an equilateral triangle?', '60°', ['90°', '45°', '120°', '30°']], ['Interior angle of a regular pentagon?', '108°', ['120°', '90°', '100°', '135°']], ['Which regular shape cannot tile a floor without gaps?', 'Pentagon', ['Square', 'Equilateral triangle', 'Hexagon']], ['How many regular hexagons meet at each corner of a hexagon tiling?', '3', ['4', '6', '2']], ['How many squares meet at each corner of a square tiling?', '4', ['3', '6', '8']], ['Sum of interior angles of a quadrilateral?', '360°', ['180°', '540°', '270°']]])[0]; return [l[0], l[1]].concat(sh(l[2]).slice(0, 3)); });
  /* ---- Class 8 ---- */
  function SUP(n) { return String(n).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+c) || (c === '-' ? '⁻' : c); }).join(''); }
  function sgn(v) { return v < 0 ? ' − ' + (-v) : ' + ' + v; }
  var sqc = ex('Squares, cubes and roots', function () { var k = R(0, 3), n; if (k === 0) { n = R(11, 35); return [n + '² = ?', String(n * n)].concat(S(W(n * n, [n * 2, n * n + n, (n - 1) * (n - 1), n * n - 1]))); } if (k === 1) { n = R(11, 40); return ['√' + (n * n) + ' = ?', String(n)].concat(S(W(n, [n + 1, n - 1, n + 2, n * 2]))); } if (k === 2) { n = R(2, 12); return [n + '³ = ?', String(n * n * n)].concat(S(W(n * n * n, [n * n, 3 * n, n * n * n + n, (n + 1) * (n + 1) * (n + 1)]))); } n = R(2, 12); return ['∛' + (n * n * n) + ' = ?', String(n)].concat(S(W(n, [n + 1, n - 1, n * n, 3 * n]))); });
  var lastd = ex('Last digit of a square', function () { var n = R(12, 99), v = (n * n) % 10; return ['What is the last digit of ' + n + '²?', String(v)].concat(sh(['0', '1', '4', '5', '6', '9', '2', '3', '7', '8'].filter(function (x) { return x !== String(v); })).slice(0, 3)); });
  var pw = ex('Powers and exponents', function () { var k = R(0, 3), a = R(2, 5), m = R(2, 6), n = R(2, 6); if (k === 0) return [a + SUP(m) + ' × ' + a + SUP(n) + ' = ?', a + SUP((m + n)), a + SUP((m * n)), (a * 2) + SUP((m + n)), a + SUP(Math.abs(m - n))]; if (k === 1) { if (m <= n) m = n + R(1, 3); return [a + SUP(m) + ' ÷ ' + a + SUP(n) + ' = ?', a + SUP((m - n)), a + SUP((m + n)), a + SUP((m * n)), '1']; } if (k === 2) return ['(' + a + SUP(m) + ')' + SUP(n) + ' = ?', a + SUP((m * n)), a + SUP((m + n)), (a * n) + SUP(m), a + SUP((m * n + 1))]; return [a + '⁰ = ?', '1', '0', String(a), 'Not defined']; });
  var stdf = ex('Standard form (scientific notation)', function () { var d = R(11, 99), e = R(3, 9), s = String(d) + '0'.repeat(e - 1), v = (d / 10) + ' × 10' + SUP(e); return ['Write ' + IN(+s) + ' in standard form.', v, (d / 10) + ' × 10' + SUP(e - 1), d + ' × 10' + SUP(e), (d / 10) + ' × 10' + SUP(e + 1)]; });
  var pct = ex('Percentages', function () { var k = R(0, 3); if (k === 0) { var p = [5, 10, 12, 15, 20, 25, 30, 40, 50, 75][R(0, 9)], t = 20 * R(2, 30), v = p * t / 100; return [p + '% of ' + t + ' = ?', String(v)].concat(S(W(v, [v * 2, t - v, v + p, p]))); } if (k === 1) { var n = R(1, 19), d = 20, v2 = n * 5; return ['Write ' + n + '/' + d + ' as a percentage.', v2 + '%'].concat(WS(v2 + '%', [n + '%', (v2 + 5) + '%', (n * 2) + '%', (100 - v2) + '%'])); } if (k === 2) { var t2 = 100 * R(2, 20), q = 5 * R(1, 8), v3 = t2 * (100 + q) / 100; return ['A price of ₹' + t2 + ' goes up by ' + q + '%. New price?', '₹' + v3].concat(WS('₹' + v3, ['₹' + (t2 + q), '₹' + (t2 - t2 * q / 100), '₹' + (t2 * q / 100), '₹' + (v3 + 10)])); } var c = 50 * R(2, 30), g = 5 * R(1, 6), s2 = c * (100 + g) / 100; return ['Bought for ₹' + c + ', sold for ₹' + s2 + '. Profit percent?', g + '%'].concat(WS(g + '%', [(g + 5) + '%', (s2 - c) + '%', (g * 2) + '%', (100 - g) + '%'])); });
  var disc = ex('Discount', function () { var mp = 100 * R(2, 30), d = 5 * R(1, 10), sp = mp * (100 - d) / 100; return ['Marked price ₹' + mp + ', discount ' + d + '%. Selling price?', '₹' + sp].concat(WS('₹' + sp, ['₹' + (mp - d), '₹' + (mp * d / 100), '₹' + (mp + mp * d / 100), '₹' + (sp - 50)])); });
  var si = ex('Simple and compound interest', function () { var P = 1000 * R(1, 20), r = [5, 8, 10, 12, 15][R(0, 4)], k = R(0, 1); if (k) { var t = R(2, 5), I = P * r * t / 100; return ['Simple interest on ₹' + P + ' at ' + r + '% a year for ' + t + ' years?', '₹' + I].concat(WS('₹' + I, ['₹' + (P * r / 100), '₹' + (I + P), '₹' + (P * r * (t + 1) / 100), '₹' + (I * 2)])); } var A = P * (100 + r) * (100 + r) / 10000; return ['₹' + P + ' at ' + r + '% compound interest (yearly) for 2 years. Amount?', '₹' + A].concat(WS('₹' + A, ['₹' + (P + 2 * P * r / 100), '₹' + (A - P), '₹' + (P * (100 + r) / 100), '₹' + (A + P * r / 100)])); });
  var quad = ex('Angles of quadrilaterals', function () { var k = R(0, 2); if (k === 0) { var a = R(60, 120), b = R(60, 120), c = R(60, 120), d = 360 - a - b - c; if (d <= 20 || d >= 180) return quad.g(); return ['Three angles of a quadrilateral are ' + a + '°, ' + b + '° and ' + c + '°. The fourth?', d + '°'].concat(W(d, [180 - a, d + 10, 360 - a - b, d - 10]).map(function (v) { return v + '°'; })); } if (k === 1) { var x = R(40, 140); if (x === 90) x = 70; return ['In a parallelogram one angle is ' + x + '°. The angle next to it?', (180 - x) + '°'].concat(W(180 - x, [x, 360 - x, 90 - x > 0 ? 90 - x : x - 10]).map(function (v) { return v + '°'; })); } var n = R(5, 10); return ['Sum of the interior angles of a polygon with ' + n + ' sides?', ((n - 2) * 180) + '°'].concat(W((n - 2) * 180, [n * 180, (n - 1) * 180, (n - 3) * 180]).map(function (v) { return v + '°'; })); });
  var pyth = ex('Baudhayana-Pythagoras theorem', function () { var T = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29], [9, 40, 41]], t = T[R(0, T.length - 1)], k = R(0, 1); if (k) return ['A right triangle has legs ' + t[0] + ' and ' + t[1] + '. The hypotenuse?', String(t[2])].concat(S(W(t[2], [t[0] + t[1], t[2] + 1, t[1] + 2, t[2] - 2]))); return ['Hypotenuse ' + t[2] + ', one leg ' + t[0] + '. The other leg?', String(t[1])].concat(S(W(t[1], [t[2] - t[0], t[1] + 1, t[0], t[1] - 2]))); });
  var prop = ex('Direct and inverse proportion', function () { var k = R(0, 1); if (k) { var n = R(2, 9), c = R(3, 40), m = R(2, 12); return [n + ' pens cost ₹' + (n * c) + '. What do ' + m + ' pens cost?', '₹' + (m * c)].concat(WS('₹' + (m * c), ['₹' + (n * c + m), '₹' + (m * c + c), '₹' + (n * c), '₹' + (m * c - c)])); } var w = R(2, 8), d = R(2, 6) * R(2, 6), w2 = [2, 3, 4, 6, 8, 12].filter(function (x) { return x !== w && (w * d) % x === 0; })[0] || w * 2; return [w + ' workers finish a job in ' + d + ' days. How many days for ' + w2 + ' workers?', String(w * d / w2)].concat(S(W(w * d / w2, [d * w2 / w, d, w * d / w2 + 2, d + w2 - w]))); });
  var ratio = ex('Ratios', function () { var a = R(1, 9), b = R(1, 9); while (a === b) b = R(1, 9); var t = (a + b) * R(2, 20); return ['Share ₹' + t + ' in the ratio ' + a + ' : ' + b + '. The first share?', '₹' + (t / (a + b) * a)].concat(WS('₹' + (t / (a + b) * a), ['₹' + (t / (a + b) * b), '₹' + (t / 2), '₹' + (t / (a + b)), '₹' + (t / (a + b) * a + 10)])); });
  var ident = ex('Algebraic identities', function () { var a = R(2, 9), k = R(0, 2), L = sh(['x', 'y', 'a', 'm'])[0]; if (k === 0) return ['(' + L + ' + ' + a + ')² = ?', L + '² + ' + (2 * a) + L + ' + ' + (a * a), L + '² + ' + (a * a), L + '² + ' + a + L + ' + ' + (a * a), L + '² + ' + (2 * a) + L + ' + ' + (2 * a)]; if (k === 1) return ['(' + L + ' − ' + a + ')² = ?', L + '² − ' + (2 * a) + L + ' + ' + (a * a), L + '² − ' + (a * a), L + '² + ' + (2 * a) + L + ' − ' + (a * a), L + '² − ' + (2 * a) + L + ' − ' + (a * a)]; return ['(' + L + ' + ' + a + ')(' + L + ' − ' + a + ') = ?', L + '² − ' + (a * a), L + '² + ' + (a * a), L + '² − ' + (2 * a) + L + ' − ' + (a * a), L + '² − ' + (2 * a)]; });
  var mental = ex('Squares with identities', function () { var n = R(1, 9), b = [20, 30, 40, 50, 60, 70, 100][R(0, 6)], up = R(0, 1), x = up ? b + n : b - n; return ['Use (a ± b)²: ' + x + '² = ?', String(x * x)].concat(S(W(x * x, [b * b + n * n, x * x + 2 * n, b * b - n * n, x * x - 10]))); });
  var area8 = ex('Area of plane figures', function () { var k = R(0, 3); if (k === 0) { var a = R(4, 20), b = R(4, 20), h = R(2, 12) * 2; return ['Trapezium: parallel sides ' + a + ' cm and ' + b + ' cm, height ' + h + ' cm. Area?', ((a + b) * h / 2) + ' sq cm'].concat(W((a + b) * h / 2, [(a + b) * h, a * b, (a + b + h) * 2]).map(function (v) { return v + ' sq cm'; })); } if (k === 1) { var b2 = R(4, 25), h2 = R(3, 20); return ['Parallelogram: base ' + b2 + ' cm, height ' + h2 + ' cm. Area?', (b2 * h2) + ' sq cm'].concat(W(b2 * h2, [b2 * h2 / 2, 2 * (b2 + h2), b2 + h2]).map(function (v) { return v + ' sq cm'; })); } if (k === 2) { var b3 = R(2, 20) * 2, h3 = R(3, 20); return ['Triangle: base ' + b3 + ' cm, height ' + h3 + ' cm. Area?', (b3 * h3 / 2) + ' sq cm'].concat(W(b3 * h3 / 2, [b3 * h3, b3 + h3, b3 * h3 / 2 + h3]).map(function (v) { return v + ' sq cm'; })); } var d1 = R(2, 15) * 2, d2 = R(3, 20); return ['Rhombus with diagonals ' + d1 + ' cm and ' + d2 + ' cm. Area?', (d1 * d2 / 2) + ' sq cm'].concat(W(d1 * d2 / 2, [d1 * d2, d1 + d2, 2 * (d1 + d2)]).map(function (v) { return v + ' sq cm'; })); });
  var circ = ex('Circles (use π = 22/7)', function () { var r = 7 * R(1, 6), k = R(0, 1); if (k) return ['Area of a circle of radius ' + r + ' cm?', (22 * r * r / 7) + ' sq cm'].concat(W(22 * r * r / 7, [44 * r / 7, 22 * r / 7, 2 * r * r]).map(function (v) { return v + ' sq cm'; })); return ['Circumference of a circle of radius ' + r + ' cm?', (44 * r / 7) + ' cm'].concat(W(44 * r / 7, [22 * r / 7, 22 * r * r / 7, 2 * r]).map(function (v) { return v + ' cm'; })); });
  var fdis = ex('Fractions, decimals and percentages', function () { var l = [['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/5', '0.2', '20%'], ['2/5', '0.4', '40%'], ['3/5', '0.6', '60%'], ['1/8', '0.125', '12.5%'], ['1/10', '0.1', '10%'], ['3/10', '0.3', '30%'], ['1/20', '0.05', '5%']], i = R(0, l.length - 1), x = l[i], k = R(0, 2), o = sh(l.filter(function (y, j) { return j !== i; })).slice(0, 3); if (k === 0) return [x[0] + ' as a decimal?', x[1]].concat(o.map(function (y) { return y[1]; })); if (k === 1) return [x[1] + ' as a percentage?', x[2]].concat(o.map(function (y) { return y[2]; })); return [x[2] + ' as a fraction?', x[0]].concat(o.map(function (y) { return y[0]; })); });
  var coord = ex('Graphs and coordinates', function () { var x = R(-9, 9), y = R(-9, 9); if (!x || !y || x === y || x === -y) return coord.g(); var q = x > 0 ? (y > 0 ? 'Quadrant I' : 'Quadrant IV') : (y > 0 ? 'Quadrant II' : 'Quadrant III'); return ['In which quadrant is the point (' + x + ', ' + y + ')?', q].concat(['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'].filter(function (v) { return v !== q; })); });
  var lin = ex('Linear equations', function () { var x = R(-9, 15), a = R(2, 9), b = R(1, 20), c = R(1, a - 1), k = R(0, 1); if (!x) x = 4; if (k) return ['Solve: ' + a + 'x − ' + b + ' = ' + (c === 1 ? '' : c) + 'x' + sgn((a - c) * x - b), 'x = ' + x].concat(W(x, [x + 1, -x, x - 2, x * 2]).map(function (v) { return 'x = ' + v; })); return ['Solve: ' + a + '(x + ' + b + ') = ' + (a * (x + b)), 'x = ' + x].concat(W(x, [x + b, x + 1, a * x, x - 1]).map(function (v) { return 'x = ' + v; })); });
  var sol3 = ex('Solid shapes: faces, edges, vertices', function () { var l = [['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square pyramid', 5, 8, 5], ['triangular pyramid', 4, 6, 4], ['pentagonal prism', 7, 15, 10]], s = l[R(0, l.length - 1)], k = R(0, 2), nm = ['faces', 'edges', 'vertices'][k], v = s[k + 1]; return ['How many ' + nm + ' does a ' + s[0] + ' have?', String(v)].concat(S(W(v, [s[1], s[2], s[3], v + 1, v - 1, v + 2]))); });
  /* ---- Class 9 ---- */
  function pk(l) { return l[R(0, l.length - 1)]; }
  function LS(q, a, wrong) { return [q, a].concat(sh(wrong.filter(function (w) { return w !== a; })).slice(0, 3)); }   // question from a fixed list of choices
  var dist9 = ex('Distance between two points', function () { var T = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), x1 = R(-5, 5), y1 = R(-5, 5), sx = R(0, 1) ? 1 : -1, sy = R(0, 1) ? 1 : -1, x2 = x1 + sx * T[0], y2 = y1 + sy * T[1]; return ['Distance between (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ')?', String(T[2])].concat(S(W(T[2], [T[0] + T[1], T[2] + 1, T[2] * T[2], T[1]]))); });
  var mid9 = ex('Midpoint and axes', function () { var k = R(0, 1); if (k) { var x1 = 2 * R(-5, 5), y1 = 2 * R(-5, 5), x2 = 2 * R(-5, 5), y2 = 2 * R(-5, 5), a = '(' + (x1 + x2) / 2 + ', ' + (y1 + y2) / 2 + ')'; return ['Midpoint of (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ')?', a].concat(WS(a, ['(' + (x1 + x2) + ', ' + (y1 + y2) + ')', '(' + (x2 - x1) / 2 + ', ' + (y2 - y1) / 2 + ')', '(' + (y1 + y2) / 2 + ', ' + (x1 + x2) / 2 + ')', '(' + (x1 + x2) / 2 + ', ' + ((y1 + y2) / 2 + 1) + ')'])); } var v = R(1, 9) * (R(0, 1) ? 1 : -1), onx = R(0, 1), p = onx ? '(' + v + ', 0)' : '(0, ' + v + ')'; return ['Where does the point ' + p + ' lie?', onx ? 'On the x-axis' : 'On the y-axis', onx ? 'On the y-axis' : 'On the x-axis', 'In Quadrant I', 'In Quadrant III']; });
  var lpoly = ex('Linear polynomials', function () { var a = R(2, 9) * (R(0, 1) ? 1 : -1), b = R(-12, 12), k = R(0, 2), L = pk(['x', 'y', 't']), p = a + L + (b ? sgn(b) : ''); if (k === 0) { var x = R(-5, 6), v = a * x + b; return ['If p(' + L + ') = ' + p + ', find p(' + x + ').', String(v)].concat(S(W(v, [a + x + b, a * x - b, -v, v + a]))); } if (k === 1) { var z = R(-9, 9); b = -a * z; p = a + L + (b ? sgn(b) : ''); return ['Zero of p(' + L + ') = ' + p + '?', L + ' = ' + z].concat(W(z, [-z, b, z + 1, a]).map(function (v) { return L + ' = ' + v; })); } return LS('What is the degree of ' + p + '?', '1', ['0', '2', '3', String(Math.abs(a))]); });
  var irr = ex('Rational or irrational', function () { var r = pk(['√2', '√3', '√5', '√7', '√11', 'π', '2 + √3', '3√2', '0.1010010001…']), q = pk(['√16', '√49', '0.75', '22/7', '0.333…', '−5', '√(9/4)', '1.25']); return R(0, 1) ? ['Which number is irrational?', r].concat(sh(['√16', '0.75', '22/7', '0.333…', '−5', '√(9/4)', '1.25', '√49']).slice(0, 3)) : ['Which number is rational?', q].concat(sh(['√2', '√3', 'π', '√5', '3√2', '√7']).slice(0, 3)); });
  var expo9 = ex('Exponents and roots', function () { var k = R(0, 3); if (k === 0) { var b = pk([[8, 3, 2], [27, 3, 3], [64, 3, 4], [16, 2, 4], [25, 2, 5], [125, 3, 5], [32, 5, 2], [81, 4, 3]]); return [b[0] + '^(1/' + b[1] + ') = ?', String(b[2])].concat(S(W(b[2], [b[0] / b[1], b[2] * b[2], b[0] / 2, b[2] + 1]))); } if (k === 1) { var c = pk([[8, 3, 2, 2], [27, 3, 2, 3], [16, 4, 3, 2], [32, 5, 2, 2], [125, 3, 2, 5], [64, 2, 3, 8]]), v = Math.pow(c[3], c[2]); return [c[0] + '^(' + c[2] + '/' + c[1] + ') = ?', String(v)].concat(S(W(v, [c[3] * c[2], c[0] * c[2] / c[1], v * c[3], v + 1]))); } if (k === 2) { var a = R(2, 9), m = R(2, 7), n = R(1, m - 1); return [a + SUP(m) + ' ÷ ' + a + SUP(n) + ' = ?', a + SUP(m - n), a + SUP(m + n), a + SUP(m * n), (m - n === 1 ? a + SUP(2) : String(a))]; } var a2 = R(2, 10); return [a2 + SUP(0) + ' = ?', '1', '0', String(a2), String(10 * a2)]; });
  var rec9 = ex('Recurring decimals as fractions', function () { var l = [['0.333…', '1/3'], ['0.666…', '2/3'], ['0.111…', '1/9'], ['0.454545…', '5/11'], ['0.181818…', '2/11'], ['0.142857142857…', '1/7'], ['0.1666…', '1/6'], ['0.8333…', '5/6'], ['0.272727…', '3/11'], ['0.4444…', '4/9']], x = pk(l); return ['Write ' + x[0] + ' as a fraction p/q.', x[1]].concat(sh(l.filter(function (y) { return y[1] !== x[1]; }).map(function (y) { return y[1]; })).slice(0, 3)); });
  var idv9 = ex('Using identities', function () { var a = R(1, 9), b = R(1, 9), k = R(0, 3); if (a === b) b = a + 1; if (k === 0) { var s = a + b, p = a * b, v = s * s - 2 * p; return ['If a + b = ' + s + ' and ab = ' + p + ', find a² + b².', String(v)].concat(S(W(v, [s * s, s * s + 2 * p, s * s - p, v + 2]))); } if (k === 1) { var x = R(31, 99), y = R(1, x - 1), d = x * x - y * y; return ['Use a² − b² = (a + b)(a − b): ' + x + '² − ' + y + '² = ?', String(d)].concat(S(W(d, [(x - y) * (x - y), x * x + y * y, d + 2 * y, (x - y) * 2]))); } if (k === 2) { var L = pk(['x', 'y', 'a']); return ['(' + L + ' + ' + a + ')(' + L + ' + ' + b + ') = ?', L + '² + ' + (a + b) + L + ' + ' + (a * b), L + '² + ' + (a * b) + L + ' + ' + (a + b), L + '² + ' + (a + b) + L + ' + ' + (a + b), L + '² + ' + (a * b)]; } var m = R(2, 6), c = m * m * m; return ['(' + m + ' + 1)³ = ' + m + '³ + 3·' + m + '²·1 + 3·' + m + '·1 + 1 = ?', String(Math.pow(m + 1, 3))].concat(S(W(Math.pow(m + 1, 3), [c + 1, c + 3 * m + 1, Math.pow(m + 1, 2), c + 3 * m * m]))); });
  var circ9 = ex('Chords, angles and circles', function () { var k = R(0, 2); if (k === 0) { var T = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), dd = T[0], half = T[1], r = T[2]; return ['A circle has radius ' + r + ' cm. A chord is ' + dd + ' cm from the centre. Chord length?', (2 * half) + ' cm'].concat(W(2 * half, [half, 2 * dd, r + dd, 2 * r]).map(function (v) { return v + ' cm'; })); } if (k === 1) { var a = 2 * R(20, 80); return ['An arc makes ' + a + '° at the centre. The angle it makes on the remaining circle?', (a / 2) + '°'].concat(W(a / 2, [a, 180 - a, 2 * a, 90 - a / 2]).map(function (v) { return v + '°'; })); } var A = R(50, 130); return ['In a cyclic quadrilateral one angle is ' + A + '°. The opposite angle?', (180 - A) + '°'].concat(W(180 - A, [A, 360 - A, 90 - A > 0 ? 90 - A : A - 90, 180 - A + 10]).map(function (v) { return v + '°'; })); });
  var heron = ex('Heron’s formula', function () { var t = pk([[3, 4, 5, 6], [5, 5, 6, 12], [5, 5, 8, 12], [13, 14, 15, 84], [10, 13, 13, 60], [7, 15, 20, 42], [9, 10, 17, 36], [6, 8, 10, 24], [5, 12, 13, 30], [13, 13, 24, 60], [17, 17, 16, 120], [11, 13, 20, 66]]), s = (t[0] + t[1] + t[2]) / 2; return R(0, 1) ? ['Sides ' + t[0] + ', ' + t[1] + ', ' + t[2] + ' cm. Semi-perimeter s = ?', s + ' cm'].concat(W(s, [2 * s, s + 1, s - 1, t[2]]).map(function (v) { return v + ' cm'; })) : ['By Heron’s formula, area of a triangle with sides ' + t[0] + ', ' + t[1] + ', ' + t[2] + ' cm?', t[3] + ' sq cm'].concat(W(t[3], [t[0] * t[1] / 2 === t[3] ? t[0] * t[1] : t[0] * t[1] / 2, 2 * s, t[3] * 2, t[3] + 6]).map(function (v) { return v + ' sq cm'; })); });
  var prob9 = ex('Probability', function () { var k = R(0, 3); if (k === 0) { var e = pk([['an even number', 3], ['a number greater than 4', 2], ['a prime number', 3], ['a 6', 1], ['a number less than 3', 2], ['a multiple of 3', 2]]); return ['A die is rolled. P(' + e[0] + ') = ?', fr(e[1], 6)].concat(WS(fr(e[1], 6), [fr(e[1] + 1, 6), fr(6 - e[1], 6) === fr(e[1], 6) ? '1/3' : fr(6 - e[1], 6), e[1] + '/' + 12, '1', '0'])); } if (k === 1) { var r = R(1, 9), b = R(1, 9), g = R(1, 6), t = r + b + g; return ['A bag has ' + r + ' red, ' + b + ' blue and ' + g + ' green balls. P(red) = ?', fr(r, t)].concat(WS(fr(r, t), [fr(b, t), fr(r, t + 1), fr(r, b + g), fr(g, t), fr(t - r, t)])); } if (k === 2) { var p = R(1, 19) * 5; return ['If P(rain) = ' + (p / 100) + ', then P(no rain) = ?', String((100 - p) / 100)].concat(WS(String((100 - p) / 100), [String(p / 100), '1', '0', String((100 - p + 10) / 100)])); } return LS('Two coins are tossed. P(both heads) = ?', '1/4', ['1/2', '3/4', '1/3', '1']); });
  var ap9 = ex('Sequences and progressions', function () { var a = R(-10, 20), d = R(-6, 9), k = R(0, 2); if (!d) d = 3; if (k === 0) { var l = [a, a + d, a + 2 * d, a + 3 * d]; return ['Next term: ' + l.join(', ') + ', …?', String(a + 4 * d)].concat(S(W(a + 4 * d, [a + 5 * d, a + 3 * d + 1, a + 4 * d + 2, 2 * (a + 3 * d)]))); } if (k === 1) { var n = R(8, 30), v = a + (n - 1) * d; return ['AP: ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', … The ' + n + 'th term?', String(v)].concat(S(W(v, [a + n * d, v + d, n * d, v - 1]))); } var g = R(2, 4), s0 = R(1, 5), m = [s0, s0 * g, s0 * g * g, s0 * g * g * g]; return ['Next term: ' + m.join(', ') + ', …?', String(s0 * Math.pow(g, 4))].concat(S(W(s0 * Math.pow(g, 4), [m[3] + (m[3] - m[2]), m[3] * 2 === s0 * Math.pow(g, 4) ? m[3] + g : m[3] * 2, m[3] + g, m[3] * g + 1]))); });
  var conv9 = ex('Propositions, converses and counterexamples', function () { var l = [['A counterexample to “every prime number is odd” is…', '2', ['3', '9', '7', '15']], ['A counterexample to “the square of a number is always bigger than the number” is…', '1/2', ['3', '5', '10', '2']], ['A counterexample to “all numbers ending in 7 are prime” is…', '27', ['7', '17', '37', '47']], ['Converse of “If a number ends in 0, it is divisible by 5”?', 'If a number is divisible by 5, it ends in 0', 'If a number ends in 5, it is divisible by 0', 'If a number is not divisible by 5, it ends in 0', 'A number ending in 0 is odd'], ['Is the converse of “If a number ends in 0, it is divisible by 5” true?', 'No: 15 is divisible by 5 but ends in 5', 'Yes, always', 'No: 10 ends in 0', 'Yes, for odd numbers only'], ['Converse of Baudhayana–Pythagoras: if a² + b² = c² for a triangle’s sides, then…', 'the triangle is right-angled', 'the triangle is equilateral', 'the triangle is obtuse', 'no triangle exists'], ['Which of these is a proposition (true or false statement)?', '7 is a prime number', 'Close the door', 'Is it raining?', 'Wow!'], ['A counterexample to “the sum of two odd numbers is odd” is…', '3 + 5 = 8', '2 + 4 = 6', '3 + 4 = 7', '1 + 2 = 3'], ['A counterexample to “every rectangle is a square” is…', 'a 2 cm × 5 cm rectangle', 'a 3 cm × 3 cm square', 'a circle', 'a triangle']], x = pk(l); return Array.isArray(x[2]) ? LS(x[0], x[1], x[2]) : [x[0], x[1], x[2], x[3], x[4]]; });
  var stat9 = ex('Understanding data', function () { var n = R(5, 7), l = []; for (var i = 0; i < n; i++) l.push(R(2, 40)); var k = R(0, 1); if (k) { var rg = Math.max.apply(null, l) - Math.min.apply(null, l); return ['Range of ' + l.join(', ') + '?', String(rg)].concat(S(W(rg, [Math.max.apply(null, l), Math.min.apply(null, l), rg + 1, rg - 2]))); } var f = R(2, 6), w = R(3, 9), tot = f * w; return ['A class of ' + tot + ' students has the same number in each of ' + f + ' houses. How many in each?', String(w)].concat(S(W(w, [tot - f, f, w + 1, w * 2]))); });
  var bin9 = ex('Algorithms: binary and steps', function () { var k = R(0, 2); if (k === 0) { var n = R(5, 31), b = n.toString(2); return ['Write ' + n + ' in binary.', b].concat(WS(b, [(n + 1).toString(2), (n - 1).toString(2), b.split('').reverse().join(''), (n ^ 2).toString(2)])); } if (k === 1) { var m = R(5, 31), bb = m.toString(2); return ['Binary ' + bb + ' in decimal = ?', String(m)].concat(S(W(m, [m + 1, m - 1, m * 2, +bb]))); } var p = pk([[16, 4], [32, 5], [64, 6], [128, 7], [256, 8], [1024, 10]]); return ['Binary search in a sorted list of ' + p[0] + ' items: at most how many halvings to reach one item?', String(p[1])].concat(S(W(p[1], [p[0] / 2, p[1] * 2, p[1] + 2, p[0]]))); });
  var euc9 = ex('Euclid’s algorithm for HCF', function () { var g = R(2, 15), a = g * R(5, 15), b = g * R(2, 9); while (a === b || a % b === 0) b = g * R(2, 9); var h = gcd(a, b); return ['Euclid’s algorithm: HCF(' + a + ', ' + b + ') = ?', String(h)].concat(S(W(h, [a % b, h * 2, a - b, 1]))); });
  var quad9 = ex('Parallelograms and the mid-point theorem', function () { var k = R(0, 2); if (k === 0) { var a = R(40, 140); if (a === 90) a = 70; return ['One angle of a parallelogram is ' + a + '°. An adjacent angle?', (180 - a) + '°'].concat(W(180 - a, [a, 360 - a, 90 - a > 0 ? 90 - a : a - 90, 180 - a + 10]).map(function (v) { return v + '°'; })); } if (k === 1) { var s = 2 * R(3, 20); return ['In a triangle, the segment joining the midpoints of two sides is parallel to the third side of ' + s + ' cm. Its length?', (s / 2) + ' cm'].concat(W(s / 2, [s, 2 * s, s / 2 + 1, s - 2]).map(function (v) { return v + ' cm'; })); } var d1 = 2 * R(3, 12), d2 = 2 * R(3, 12); if (d1 === d2) d2 += 2; return ['A rhombus has diagonals ' + d1 + ' cm and ' + d2 + ' cm. Its area?', (d1 * d2 / 2) + ' sq cm'].concat(W(d1 * d2 / 2, [d1 * d2, d1 + d2, 2 * (d1 + d2), d1 * d2 / 4]).map(function (v) { return v + ' sq cm'; })); });
  var lin2 = ex('Linear equations in two variables', function () { var a = R(1, 6), b = R(1, 6), x = R(-4, 6), y = R(-4, 6), c = a * x + b * y, k = R(0, 2), E = a + 'x + ' + b + 'y = ' + c; if (k === 0) return ['Which point lies on the line ' + E + '?', '(' + x + ', ' + y + ')'].concat(WS('(' + x + ', ' + y + ')', ['(' + y + ', ' + x + ')', '(' + (x + 1) + ', ' + y + ')', '(' + x + ', ' + (y - 1) + ')', '(' + (x + 1) + ', ' + (y + 1) + ')']).filter(function (p) { var q = p.slice(1, -1).split(', ').map(Number); return a * q[0] + b * q[1] !== c; })); if (k === 1) { var m = R(-5, 5), cc = R(-9, 9), xx = R(-5, 5), v = m * xx + cc; return ['On the line y = ' + m + 'x' + (cc ? sgn(cc) : '') + ', find y when x = ' + xx + '.', String(v)].concat(S(W(v, [m + xx + cc, m * xx - cc, -v, v + m]))); } return LS('How many solutions does a linear equation in two variables (like ' + E + ') have?', 'Infinitely many', ['Exactly one', 'Exactly two', 'None', 'Exactly three']); });
  var sav9 = ex('Surface area and volume', function () { var k = R(0, 4); if (k === 0) { var a = R(2, 12); return ['Total surface area of a cube of edge ' + a + ' cm?', (6 * a * a) + ' sq cm'].concat(W(6 * a * a, [a * a * a, 4 * a * a, 12 * a, 6 * a]).map(function (v) { return v + ' sq cm'; })); } if (k === 1) { var l = R(3, 15), b = R(2, 10), h = R(2, 10), v = l * b * h; return ['Volume of a cuboid ' + l + ' × ' + b + ' × ' + h + ' cm?', v + ' cu cm'].concat(W(v, [2 * (l * b + b * h + h * l), l + b + h, v + l, l * b * 2]).map(function (x) { return x + ' cu cm'; })); } var r = 7 * R(1, 3), hh = R(1, 10) * 3; if (k === 2) { var cy = 22 * r * r * hh / 7; return ['Volume of a cylinder of radius ' + r + ' cm and height ' + hh + ' cm (π = 22/7)?', cy + ' cu cm'].concat(W(cy, [cy / 3, 44 * r * hh / 7, cy * 2, 22 * r * hh / 7]).map(function (x) { return x + ' cu cm'; })); } if (k === 3) { var co = 22 * r * r * hh / 21; return ['Volume of a cone of radius ' + r + ' cm and height ' + hh + ' cm (π = 22/7)?', co + ' cu cm'].concat(W(co, [co * 3, co * 2, 22 * r * hh / 21, co + 22]).map(function (x) { return x + ' cu cm'; })); } var sa = 4 * 22 * r * r / 7; return ['Surface area of a sphere of radius ' + r + ' cm (π = 22/7)?', sa + ' sq cm'].concat(W(sa, [sa / 4, sa * r / 3, sa / 2, 2 * sa]).map(function (x) { return x + ' sq cm'; })); });
  /* ---- Class 10 ---- */
  function pf(n) { var o = [], p = 2; while (n > 1) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(p + (e > 1 ? SUP(e) : '')); p++; } return o.join(' × '); }
  var hcf10 = ex('HCF × LCM = product', function () { var g = R(2, 12), a = g * R(2, 9), b = g * R(2, 9); while (a === b) b = g * R(2, 9); var h = gcd(a, b), l = a * b / h; return R(0, 1) ? ['HCF(' + a + ', ' + b + ') = ' + h + '. Their LCM = ?', String(l)].concat(S(W(l, [a * b, l * 2, h * 2, a + b]))) : ['Two numbers have HCF ' + h + ' and LCM ' + l + '. One number is ' + a + '. The other?', String(b)].concat(S(W(b, [l / h, a + h, b * 2, l - a]))); });
  var pfac = ex('Prime factorisation', function () { var n = [2, 3, 5, 7][R(0, 3)] * [2, 3, 4, 6, 8, 9, 12, 15, 18][R(0, 8)] * [2, 3, 5][R(0, 2)], a = pf(n); return ['Prime factorisation of ' + n + '?', a].concat(WS(a, [pf(n * 2), pf(n / 2 === Math.floor(n / 2) ? n / 2 : n * 3), pf(n * 3), pf(n + 1 > 1 ? n * 5 : 6)])); });
  var zsp = ex('Zeros of a quadratic polynomial', function () { var a = R(-6, 7), b = R(-6, 7), k = R(0, 2); if (!a || !b || a === b) return zsp.g(); var s = a + b, p = a * b, poly = 'x²' + (s ? sgn(-s) + 'x' : '') + sgn(p); if (k === 0) return ['Sum of the zeros of ' + poly + '?', String(s)].concat(S(W(s, [-s, p, s + 1]))); if (k === 1) return ['Product of the zeros of ' + poly + '?', String(p)].concat(S(W(p, [-p, s, p + 1]))); return ['A quadratic polynomial with zeros ' + a + ' and ' + b + ' is…', poly, 'x²' + (s ? sgn(s) + 'x' : '') + sgn(p), 'x²' + (s ? sgn(-s) + 'x' : '') + sgn(-p), 'x²' + (p ? sgn(-p) + 'x' : '') + sgn(s || 1)]; });
  var pair = ex('Pair of linear equations', function () { var x = R(-6, 12), y = R(-6, 12), k = R(0, 1); if (k) { var a = R(2, 5), b = R(1, 4); return ['Solve: x + y = ' + (x + y) + ' and x − y = ' + (x - y) + '. x = ?', String(x)].concat(S(W(x, [y, x + y, x - y, -x]))); } var a1 = R(1, 4), b1 = R(1, 4), a2 = R(1, 4), b2 = R(1, 4); if (a1 * b2 === a2 * b1) return pair.g(); var c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y; return ['Solve: ' + (a1 > 1 ? a1 : '') + 'x + ' + (b1 > 1 ? b1 : '') + 'y = ' + c1 + ', ' + (a2 > 1 ? a2 : '') + 'x + ' + (b2 > 1 ? b2 : '') + 'y = ' + c2 + '. (x, y) = ?', '(' + x + ', ' + y + ')'].concat(WS('(' + x + ', ' + y + ')', ['(' + y + ', ' + x + ')', '(' + (x + 1) + ', ' + y + ')', '(' + x + ', ' + (y - 1) + ')', '(' + (-x) + ', ' + y + ')'])); });
  var quad10 = ex('Quadratic equations', function () { var k = R(0, 1); if (k) { var p = R(-9, 9), q = R(-9, 9); if (!p || !q || p === q) return quad10.g(); var s = p + q, m = p * q, e = 'x²' + (s ? sgn(-s) + 'x' : '') + sgn(m) + ' = 0', r = 'x = ' + Math.min(p, q) + ', ' + Math.max(p, q); return ['Roots of ' + e + '?', r].concat(WS(r, ['x = ' + Math.min(-p, -q) + ', ' + Math.max(-p, -q), 'x = ' + s + ', ' + m, 'x = ' + Math.min(p, -q) + ', ' + Math.max(p, -q), 'x = ' + (Math.min(p, q) + 1) + ', ' + Math.max(p, q)])); } var b = R(1, 10), c = R(1, 25), D = b * b - 4 * c, nat = D > 0 ? 'Two distinct real roots' : D === 0 ? 'Two equal real roots' : 'No real roots'; return ['x² + ' + b + 'x + ' + c + ' = 0 has… (D = b² − 4ac)', nat].concat(['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Exactly three roots'].filter(function (v) { return v !== nat; })); });
  var apsum = ex('Sum of an AP', function () { var a = R(-5, 20), d = R(1, 9), n = R(5, 25), s = n * (2 * a + (n - 1) * d) / 2; return ['Sum of the first ' + n + ' terms of ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', …?', String(s)].concat(S(W(s, [n * (a + (n - 1) * d), s + d, n * (2 * a + n * d) / 2, s - a]))); });
  var sect = ex('Section formula', function () { var m = R(1, 4), n = R(1, 4); if (gcd(m, n) > 1) return sect.g(); var x1 = R(-6, 6), y1 = R(-6, 6), dx = (m + n) * R(-3, 3), dy = (m + n) * R(-3, 3); if (!dx && !dy) dx = m + n; var x2 = x1 + dx, y2 = y1 + dy, px = x1 + m * dx / (m + n), py = y1 + m * dy / (m + n), a = '(' + px + ', ' + py + ')'; return ['Point dividing (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ') in the ratio ' + m + ' : ' + n + '?', a].concat(WS(a, ['(' + (x1 + n * dx / (m + n)) + ', ' + (y1 + n * dy / (m + n)) + ')', '(' + (x1 + x2) / 2 + ', ' + (y1 + y2) / 2 + ')', '(' + py + ', ' + px + ')', '(' + (px + 1) + ', ' + py + ')'])); });
  var trig = ex('Trigonometric ratios', function () { var l = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 45°', '1'], ['sin 90°', '1'], ['cos 0°', '1'], ['tan 60°', '√3'], ['tan 30°', '1/√3'], ['sin 45°', '1/√2'], ['cos 90°', '0'], ['sin 0°', '0']], k = R(0, 2); if (k === 0) { var x = pk(l); return [x[0] + ' = ?', x[1]].concat(sh(['1/2', '√3/2', '1', '√3', '1/√3', '1/√2', '0', '2'].filter(function (v) { return v !== x[1]; })).slice(0, 3)); } if (k === 1) return LS(pk(['sin²θ + cos²θ = ?', 'sec²θ − tan²θ = ?', 'cosec²θ − cot²θ = ?']), '1', ['0', '2', 'tan θ', 'sin θ']); var T = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]); return ['If sin A = ' + T[0] + '/' + T[2] + ' (A acute), cos A = ?', T[1] + '/' + T[2], T[0] + '/' + T[1], T[2] + '/' + T[1], T[1] + '/' + T[0]]; });
  var hd = ex('Heights and distances', function () { var d = 5 * R(2, 20), k = R(0, 2); if (k === 0) return ['From ' + d + ' m away, the top of a tower is seen at 45°. Height of the tower?', d + ' m', d + '√3 m', (d / 2) + ' m', (2 * d) + ' m']; if (k === 1) return ['From ' + d + ' m away, the top of a tower is seen at 60°. Height of the tower?', d + '√3 m', d + ' m', (2 * d) + ' m', d + '/√3 m']; var h = 2 * R(5, 30); return ['A kite string is at 30° to the ground and the kite is ' + h + ' m high. Length of the string (straight)?', (2 * h) + ' m', h + ' m', h + '√3 m', (h / 2) + ' m']; });
  var tang = ex('Tangents to a circle', function () { var T = pk([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]]), k = R(0, 1); if (k) return ['A point is ' + T[2] + ' cm from the centre of a circle of radius ' + T[0] + ' cm. Length of the tangent from it?', T[1] + ' cm'].concat(W(T[1], [T[2] - T[0], T[2] + T[0], T[0] + T[1]]).map(function (v) { return v + ' cm'; })); var a = R(30, 150); return ['Two tangents from an external point meet at ' + a + '°. The angle between the radii at the points of contact?', (180 - a) + '°'].concat(W(180 - a, [a, 90 - a / 2 | 0, 360 - a]).map(function (v) { return v + '°'; })); });
  var sector = ex('Areas related to circles', function () { var x = pk([[14, 90, 154], [7, 180, 77], [21, 60, 231], [28, 45, 308], [14, 180, 308], [42, 30, 462], [7, 360, 154], [21, 120, 462], [35, 72, 770]]); return ['Area of a sector of radius ' + x[0] + ' cm and angle ' + x[1] + '° (π = 22/7)?', x[2] + ' sq cm'].concat(W(x[2], [x[2] * 2, 2 * x[2] / x[0] * 7 | 0 || x[2] + 7, x[2] / 2, x[2] + 22]).map(function (v) { return v + ' sq cm'; })); });
  var comb10 = ex('Surface areas and volumes', function () { var k = R(0, 3), r = pk([7, 14, 21]); if (k === 0) { var hv = 2 * 22 * r * r * r / 21; return ['Volume of a hemisphere of radius ' + r + ' cm (π = 22/7)?', fmt(Math.round(hv * 100), 2) + ' cu cm'].concat(WS(fmt(Math.round(hv * 100), 2) + ' cu cm', [fmt(Math.round(hv * 200), 2) + ' cu cm', fmt(Math.round(hv * 50), 2) + ' cu cm', (3 * 22 * r * r / 7) + ' cu cm'])); } if (k === 1) return ['Curved surface area of a hemisphere of radius ' + r + ' cm (π = 22/7)?', (2 * 22 * r * r / 7) + ' sq cm'].concat(W(2 * 22 * r * r / 7, [4 * 22 * r * r / 7, 3 * 22 * r * r / 7, 22 * r * r / 7]).map(function (v) { return v + ' sq cm'; })); if (k === 2) { var T = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [7, 24, 25]]); return ['A cone has radius ' + T[0] + ' cm and height ' + T[1] + ' cm. Slant height?', T[2] + ' cm'].concat(W(T[2], [T[0] + T[1], T[2] + 1, T[1]]).map(function (v) { return v + ' cm'; })); } var s = R(2, 9), n = s * s * s; return ['A metal cube of edge ' + s * 2 + ' cm is melted into cubes of edge ' + s + ' cm. How many small cubes?', '8'].concat(['2', '4', '6', '16'].filter(function (v, i) { return i < 3; })); });
  var stat10 = ex('Mean, median and mode', function () { var k = R(0, 1); if (k) { var mn = R(20, 60), md = mn + R(-5, 5), mo = 3 * md - 2 * mn; return ['Mean = ' + mn + ', median = ' + md + '. Using 3 Median = Mode + 2 Mean, mode = ?', String(mo)].concat(S(W(mo, [3 * mn - 2 * md, md, mn + md]))); } var xs = [R(1, 5) * 2, 0, 0], f = [R(1, 6), R(1, 6), R(1, 6)]; xs[1] = xs[0] + 2; xs[2] = xs[0] + 4; var tot = f[0] * xs[0] + f[1] * xs[1] + f[2] * xs[2], nf = f[0] + f[1] + f[2]; if (tot % nf) return stat10.g(); var m = tot / nf; return ['Values ' + xs.join(', ') + ' occur ' + f.join(', ') + ' times. Mean = ?', String(m)].concat(S(W(m, [xs[1], tot, nf, m + 1]))); });
  var prob10 = ex('Probability: dice and cards', function () { var k = R(0, 1); if (k) { var c = pk([['a king', '1/13'], ['a red card', '1/2'], ['a face card', '3/13'], ['a spade', '1/4'], ['the ace of hearts', '1/52'], ['a black queen', '1/26']]); return ['One card is drawn from a pack of 52. P(' + c[0] + ') = ?', c[1]].concat(sh(['1/13', '1/2', '3/13', '1/4', '1/52', '1/26', '4/13'].filter(function (v) { return v !== c[1]; })).slice(0, 3)); } var s = R(2, 12), w = 6 - Math.abs(7 - s), a = fr(w, 36); return ['Two dice are thrown. P(sum = ' + s + ') = ?', a].concat(WS(a, [fr(w + 1, 36), fr(w, 12), fr(s, 36), '1/6', '1/36'])); });
  var sim10 = ex('Similar triangles', function () { var k = R(0, 1), a = R(1, 6), b = R(1, 6), m = R(1, 4); if (a === b) return sim10.g(); if (k) { var ad = a * m, db = b * m, ae = a * (m + 1), ec = b * (m + 1); return ['In △ABC, DE ∥ BC. AD = ' + ad + ', DB = ' + db + ', AE = ' + ae + '. EC = ?', String(ec)].concat(S(W(ec, [ae * ad / db, ae + db - ad, db, ae]))); } var s = R(2, 4), sh1 = R(2, 6), T = s * R(5, 20); return ['A ' + s + ' m pole casts a ' + sh1 + ' m shadow. At the same time a tower casts a ' + (T / s * sh1) + ' m shadow. Height of the tower?', T + ' m'].concat(W(T, [T / s * sh1, T + s, T * 2]).map(function (v) { return v + ' m'; })); });
  SYL.course({ cls: 10, id: 'maths', ch: [
{
"n": 1,
"title": "Real Numbers",
"unit": "NCERT Mathematics",
"x": [
hcf10,
pfac,
euc9
],
"c": [
[
"Fundamental Theorem of Arithmetic",
"Every composite number can be written as a **product of primes** in exactly **one** way (apart from order). 360 = 2³ × 3² × 5.",
"🧱"
],
[
"HCF and LCM by primes",
"HCF = product of the **smallest** powers of common primes; LCM = product of the **greatest** powers of all primes. 12 = 2² × 3, 18 = 2 × 3²: HCF = 2 × 3 = **6**, LCM = 2² × 3² = **36**.",
"🔢"
],
[
"HCF × LCM",
"For **two** numbers, **HCF × LCM = product of the numbers**. 6 × 36 = 216 = 12 × 18. (This does not work for three numbers.)",
"✖️"
],
[
"Proving irrationality",
"To show √2 is irrational, assume √2 = a/b in lowest terms. Then a² = 2b², so a is even; then b is even too, which contradicts “lowest terms”. This is **proof by contradiction**.",
"🕵️"
],
[
"Rational + irrational",
"If a is rational (not 0) and b is irrational, then a + b, a − b, ab and a/b are **irrational**: 5 + √3 and 2√5 are irrational.",
"➕"
]
],
"f": [
[
"Every composite number is a product of ____ numbers.",
"prime",
"even",
"odd",
"square"
],
[
"HCF(12, 18) = ____.",
"6",
"36",
"3",
"216"
],
[
"For two numbers, HCF × LCM = their ____.",
"product",
"sum",
"difference",
"quotient"
],
[
"√2 is proved irrational by ____.",
"contradiction",
"drawing",
"measuring",
"guessing"
],
[
"6ⁿ can never end with the digit ____.",
"0",
"6",
"2",
"4"
]
],
"t": [
[
"The prime factorisation of a number is unique apart from order.",
1
],
[
"HCF × LCM = product works for any three numbers.",
0,
"It works only for two numbers."
],
[
"3 + 2√5 is irrational.",
1
],
[
"The LCM of two numbers is always a multiple of their HCF.",
1
]
],
"m": [
[
"36",
"2² × 3²"
],
[
"100",
"2² × 5²"
],
[
"84",
"2² × 3 × 7"
],
[
"250",
"2 × 5³"
],
[
"17",
"prime"
]
],
"d": [
[
"composite number",
"a number with more than two factors"
],
[
"HCF",
"highest common factor"
],
[
"LCM",
"lowest common multiple"
],
[
"irrational number",
"cannot be written as p/q"
]
],
"q": [
[
"Two numbers have HCF 9 and LCM 360. One is 45. The other?",
"72",
"40",
"81",
"405"
],
[
"Bells ring every 6, 8 and 12 minutes. Together again after?",
"24 min",
"48 min",
"12 min",
"96 min"
],
[
"Find the HCF of 96 and 404 using prime factors.",
"4",
"8",
"12",
"2"
],
[
"Find the LCM of 6, 72 and 120.",
"360",
"720",
"120",
"240"
],
[
"Two tankers hold 850 L and 680 L. Largest container that measures both exactly?",
"170 L",
"85 L",
"34 L",
"68 L"
],
[
"Sonia takes 18 min and Ravi 12 min to drive one round of a field. Starting together, they meet again at the start after?",
"36 minutes",
"30 minutes",
"6 minutes",
"216 minutes"
],
[
"Which of these is irrational?",
"5 − √3",
"√16",
"22/7",
"0.5"
],
[
"Why is 7 × 11 × 13 + 13 a composite number?",
"It equals 13 × 78, so it has factors other than 1 and itself",
"It is odd",
"It ends in 4",
"It is prime"
]
],
"s": {
"q": "Rational or irrational?",
"bins": [
"Rational",
"Irrational"
],
"items": [
[
"√49",
0
],
[
"0.125",
0
],
[
"22/7",
0
],
[
"√5",
1
],
[
"3√2",
1
],
[
"6 + √3",
1
]
]
},
"h": [
[
"Factor tree race",
"🌳",
"Break numbers into primes.",
[
"Pick three numbers between 100 and 500.",
"Make a factor tree for each.",
"Find the HCF and LCM of two of them.",
"Check that HCF × LCM = their product."
]
]
]
},
{
"n": 2,
"title": "Polynomials",
"unit": "NCERT Mathematics",
"x": [
zsp,
lpoly
],
"c": [
[
"Degree",
"The **degree** is the highest power of x. Linear: degree 1 (2x + 3); **quadratic**: degree 2 (x² − 5x + 6); cubic: degree 3.",
"🔤"
],
[
"Zeros on a graph",
"A **zero** of p(x) is where the graph of y = p(x) **cuts the x-axis**. A quadratic has at most **2** zeros; a cubic at most **3**.",
"📊"
],
[
"Parabola",
"The graph of a quadratic is a **parabola**, opening **up** if a > 0 and **down** if a < 0.",
"⛰️"
],
[
"Zeros and coefficients",
"For ax² + bx + c with zeros α and β: **α + β = −b/a** and **αβ = c/a**. For x² − 5x + 6: sum 5, product 6 (zeros 2 and 3).",
"🔗"
],
[
"Making a quadratic",
"A quadratic with zeros sum S and product P is **x² − Sx + P**. Zeros 4 and −1: x² − 3x − 4.",
"🔧"
]
],
"f": [
[
"A quadratic polynomial has at most ____ zeros.",
"2",
"1",
"3",
"4"
],
[
"The graph of a quadratic is a ____.",
"parabola",
"line",
"circle",
"zigzag"
],
[
"For ax² + bx + c, sum of zeros = ____.",
"−b/a",
"b/a",
"c/a",
"−c/a"
],
[
"For ax² + bx + c, product of zeros = ____.",
"c/a",
"−c/a",
"b/a",
"a/c"
],
[
"The zeros of x² − 9 are 3 and ____.",
"−3",
"9",
"0",
"−9"
]
],
"t": [
[
"A cubic polynomial can have 3 zeros.",
1
],
[
"The zeros of a polynomial are where its graph meets the y-axis.",
0,
"They are where it meets the x-axis."
],
[
"x² + 1 has no real zeros.",
1
],
[
"If a < 0, the parabola opens upwards.",
0,
"It opens downwards."
]
],
"m": [
[
"2x + 5",
"linear"
],
[
"x² − 4",
"quadratic"
],
[
"x³ + x",
"cubic"
],
[
"7",
"constant"
],
[
"parabola",
"graph of a quadratic"
]
],
"d": [
[
"zero of a polynomial",
"value of x that makes it 0"
],
[
"degree",
"highest power of the variable"
],
[
"parabola",
"U-shaped curve"
],
[
"coefficient",
"number in front of a power of x"
]
],
"q": [
[
"Zeros of x² − 7x + 10?",
"2 and 5",
"−2 and −5",
"1 and 10",
"7 and 10"
],
[
"A quadratic with sum of zeros −3 and product 2?",
"x² + 3x + 2",
"x² − 3x + 2",
"x² + 2x − 3",
"x² − 2x + 3"
],
[
"Find the zeros of x² − 2x − 8.",
"4 and −2",
"−4 and 2",
"2 and 8",
"−8 and 1"
],
[
"A quadratic polynomial whose zeros add to 1/4 and multiply to −1 is?",
"4x² − x − 4",
"4x² + x − 4",
"x² − 4x − 1",
"4x² − x + 4"
],
[
"The graph of y = p(x) cuts the x-axis at 3 points. How many zeros does p(x) have?",
"3",
"2",
"1",
"0"
],
[
"If one zero of x² − 5x + k is 2, then k = ?",
"6",
"3",
"10",
"−6"
],
[
"Zeros of 6x² − 3 − 7x are?",
"3/2 and −1/3",
"−3/2 and 1/3",
"3 and −1",
"1/2 and 3"
],
[
"The graph of y = x² − 4 is a?",
"Parabola opening upwards",
"Straight line",
"Parabola opening downwards",
"Circle"
]
],
"s": {
"q": "How many zeros can it have at most?",
"bins": [
"1",
"2",
"3"
],
"items": [
[
"3x − 6",
0
],
[
"x + 4",
0
],
[
"x² − 5x + 6",
1
],
[
"2x² + x",
1
],
[
"x³ − x",
2
],
[
"x³ + 1",
2
]
]
},
"h": [
[
"Ball throw curve",
"🏀",
"Spot a parabola.",
[
"Throw a ball gently to a friend.",
"Sketch its path.",
"Find parabolas around you: fountains, bridges, dishes.",
"Which open up and which open down?"
]
]
]
},
{
"n": 3,
"title": "Pair of Linear Equations in Two Variables",
"unit": "NCERT Mathematics",
"x": [
pair,
lin2
],
"c": [
[
"A pair of lines",
"Two equations like **x + y = 5** and **x − y = 1** are two straight lines. Their common solution is where they **meet**: (3, 2).",
"✖️"
],
[
"Three possibilities",
"Lines that **intersect**: one solution (consistent). **Parallel** lines: no solution (inconsistent). **Coincident** lines: infinitely many solutions.",
"🛤️"
],
[
"Ratio test",
"For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0: a₁/a₂ ≠ b₁/b₂ → one solution; a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → none; all three equal → infinitely many.",
"⚖️"
],
[
"Substitution",
"Make one variable the subject in one equation and **substitute** it into the other. From y = 5 − x, put it into x − y = 1: 2x − 5 = 1, x = 3.",
"🔁"
],
[
"Elimination",
"Multiply to make the coefficients of one variable equal, then **add or subtract** to remove it. (x + y = 5) + (x − y = 1) gives 2x = 6.",
"➖"
]
],
"f": [
[
"Parallel lines give ____ solution.",
"no",
"one",
"two",
"every"
],
[
"Intersecting lines give exactly ____ solution.",
"one",
"no",
"two",
"infinite"
],
[
"Coincident lines give ____ many solutions.",
"infinitely",
"two",
"no",
"three"
],
[
"Adding x + y = 7 and x − y = 3 gives 2x = ____.",
"10",
"4",
"21",
"7"
],
[
"A pair with at least one solution is called ____.",
"consistent",
"inconsistent",
"parallel",
"empty"
]
],
"t": [
[
"x + y = 2 and 2x + 2y = 4 have infinitely many solutions.",
1
],
[
"x + y = 2 and x + y = 5 meet at one point.",
0,
"They are parallel: no solution."
],
[
"Elimination removes one variable by adding or subtracting.",
1
],
[
"The graph of a linear equation in two variables is a straight line.",
1
]
],
"m": [
[
"intersecting lines",
"one solution"
],
[
"parallel lines",
"no solution"
],
[
"coincident lines",
"infinitely many solutions"
],
[
"substitution",
"put one variable in terms of the other"
],
[
"elimination",
"add or subtract to cancel"
]
],
"d": [
[
"consistent pair",
"has at least one solution"
],
[
"inconsistent pair",
"has no solution"
],
[
"linear equation",
"its graph is a straight line"
],
[
"solution of a pair",
"values that satisfy both equations"
]
],
"q": [
[
"5 pens and 3 books cost ₹110; 2 pens and 3 books cost ₹80. Cost of a pen?",
"₹10",
"₹20",
"₹15",
"₹30"
],
[
"The sum of two numbers is 20 and their difference is 4. The larger?",
"12",
"8",
"16",
"10"
],
[
"10 students took part in a quiz; there were 4 more girls than boys. How many girls?",
"7",
"6",
"3",
"4"
],
[
"5 pencils and 7 pens cost ₹50; 7 pencils and 5 pens cost ₹46. Cost of one pen?",
"₹5",
"₹3",
"₹4",
"₹6"
],
[
"The lines 2x + 3y = 9 and 4x + 6y = 18 are?",
"Coincident",
"Parallel",
"Intersecting",
"Perpendicular"
],
[
"For what k do kx + 3y = 3 and 12x + ky = 6 have no solution?",
"−6",
"6",
"0",
"3"
],
[
"A fraction becomes 9/11 if 2 is added to both numbers. It becomes 5/6 if 3 is added to both. The fraction?",
"7/9",
"5/7",
"3/4",
"9/11"
],
[
"Half the perimeter of a rectangular garden is 36 m and length is 4 m more than width. The width?",
"16 m",
"20 m",
"18 m",
"14 m"
]
],
"s": {
"q": "How many solutions?",
"bins": [
"One",
"None",
"Infinitely many"
],
"items": [
[
"x + y = 3, x − y = 1",
0
],
[
"2x + y = 5, x + 3y = 5",
0
],
[
"x + y = 3, x + y = 8",
1
],
[
"2x − y = 1, 4x − 2y = 7",
1
],
[
"x + y = 3, 2x + 2y = 6",
2
],
[
"x − 2y = 1, 3x − 6y = 3",
2
]
]
},
"h": [
[
"Shop puzzle",
"🛒",
"Make a real pair of equations.",
[
"Note the price of 2 items you buy often.",
"Write two bills, e.g. 3 apples + 2 bananas.",
"Give only the bill totals to a family member.",
"Ask them to find each price using elimination."
]
]
]
},
{
"n": 4,
"title": "Quadratic Equations",
"unit": "NCERT Mathematics",
"x": [
quad10
],
"c": [
[
"Standard form",
"A **quadratic equation** is **ax² + bx + c = 0** with a ≠ 0. Example: x² − 5x + 6 = 0.",
"⚖️"
],
[
"Factorisation",
"Split the middle term: x² − 5x + 6 = x² − 2x − 3x + 6 = (x − 2)(x − 3) = 0, so **x = 2 or 3**.",
"🧩"
],
[
"Quadratic formula",
"**x = [−b ± √(b² − 4ac)] / 2a**. It works for every quadratic. Sridharacharya gave a method like this long ago.",
"📜"
],
[
"Discriminant",
"**D = b² − 4ac**. D > 0: two **distinct** real roots; D = 0: two **equal** roots; D < 0: **no real** roots.",
"🔍"
],
[
"Word problems",
"Area, speed and age puzzles become quadratics. A rectangle 3 m longer than wide with area 40 m²: x(x + 3) = 40 → x = 5 m (we drop −8).",
"📏"
]
],
"f": [
[
"ax² + bx + c = 0 needs a ≠ ____.",
"0",
"1",
"b",
"c"
],
[
"The discriminant is ____.",
"b² − 4ac",
"b² + 4ac",
"4ac − b²",
"2a"
],
[
"If D = 0, the roots are ____.",
"equal",
"distinct",
"not real",
"zero"
],
[
"If D < 0, there are ____ real roots.",
"no",
"two",
"three",
"equal"
],
[
"The roots of x² − 9 = 0 are ±____.",
"3",
"9",
"81",
"1"
]
],
"t": [
[
"x² + 2x + 1 = 0 has two equal roots.",
1
],
[
"x² + 4 = 0 has real roots.",
0,
"D = −16 < 0, so no real roots."
],
[
"A quadratic equation can have at most two roots.",
1
],
[
"x(x + 1) = x² + 5 is a quadratic equation.",
0,
"The x² terms cancel, leaving x = 5: it is linear."
]
],
"m": [
[
"D > 0",
"two distinct real roots"
],
[
"D = 0",
"two equal real roots"
],
[
"D < 0",
"no real roots"
],
[
"x² − 5x + 6 = 0",
"roots 2 and 3"
],
[
"x² = 16",
"roots 4 and −4"
]
],
"d": [
[
"quadratic equation",
"an equation of degree 2"
],
[
"root",
"a value that satisfies the equation"
],
[
"discriminant",
"b² − 4ac"
],
[
"factorisation",
"writing as a product of factors"
]
],
"q": [
[
"The product of two consecutive positive integers is 132. The smaller is…",
"11",
"12",
"10",
"13"
],
[
"For what k does x² + kx + 9 = 0 have equal roots (k > 0)?",
"6",
"3",
"9",
"18"
],
[
"The product of two consecutive positive integers is 306. The integers are?",
"17 and 18",
"16 and 17",
"18 and 19",
"15 and 16"
],
[
"Rohan’s mother is 26 years older than him. The product of their ages 3 years from now is 360. Rohan’s age now?",
"7 years",
"10 years",
"12 years",
"9 years"
],
[
"The altitude of a right triangle is 7 cm less than its base. Hypotenuse 13 cm. The base?",
"12 cm",
"5 cm",
"13 cm",
"7 cm"
],
[
"Roots of 2x² − 7x + 3 = 0?",
"3 and 1/2",
"−3 and −1/2",
"7 and 3",
"1 and 3/2"
],
[
"For which value of k does 2x² + kx + 3 = 0 have equal roots?",
"±2√6",
"±6",
"±3",
"0"
],
[
"Is it possible to design a rectangular park of perimeter 80 m and area 400 m²?",
"Yes, a 20 m × 20 m square",
"No, never",
"Yes, 30 m × 10 m",
"Yes, 40 m × 10 m"
]
],
"s": {
"q": "Nature of the roots",
"bins": [
"Two distinct real",
"Two equal real",
"No real roots"
],
"items": [
[
"x² − 5x + 6 = 0",
0
],
[
"x² − 2 = 0",
0
],
[
"x² − 4x + 4 = 0",
1
],
[
"x² + 6x + 9 = 0",
1
],
[
"x² + 1 = 0",
2
],
[
"x² + x + 1 = 0",
2
]
]
},
"h": [
[
"Garden plan",
"🌱",
"Solve a real quadratic.",
[
"Imagine a rectangular garden 2 m longer than wide with area 48 m².",
"Write x(x + 2) = 48.",
"Solve it by factorisation.",
"Mark it out with string if you have space."
]
]
]
},
{
"n": 5,
"title": "Arithmetic Progressions",
"unit": "NCERT Mathematics",
"x": [
ap9,
apsum
],
"c": [
[
"What an AP is",
"A list where each term is the previous one **plus a fixed number d** (the **common difference**): 3, 7, 11, 15… (d = 4).",
"🪜"
],
[
"n-th term",
"**aₙ = a + (n − 1)d**. The 20th term of 3, 7, 11… is 3 + 19 × 4 = **79**.",
"🔢"
],
[
"Sum of n terms",
"**Sₙ = n/2 [2a + (n − 1)d]**, or **Sₙ = n/2 (a + l)** where l is the last term.",
"➕"
],
[
"Gauss’s trick",
"1 + 2 + … + 100: pair the first and last: 50 pairs of 101 = **5050**. The sum of the first n natural numbers is **n(n + 1)/2**.",
"🧠"
],
[
"In daily life",
"Saving ₹50 more each month, seats in rows of a theatre, and the rungs of a ladder all make APs.",
"🏦"
]
],
"f": [
[
"In 2, 5, 8, 11… the common difference is ____.",
"3",
"2",
"5",
"11"
],
[
"aₙ = a + (n − 1)____.",
"d",
"a",
"n",
"l"
],
[
"1 + 2 + … + 10 = ____.",
"55",
"50",
"100",
"45"
],
[
"Sₙ = n/2 (a + ____).",
"l",
"d",
"n",
"2"
],
[
"The 10th term of 1, 3, 5… is ____.",
"19",
"20",
"21",
"10"
]
],
"t": [
[
"1, 4, 9, 16… is an AP.",
0,
"The differences 3, 5, 7 are not equal."
],
[
"The common difference can be negative.",
1
],
[
"10, 10, 10… is an AP with d = 0.",
1
],
[
"The sum of the first n odd numbers is n².",
1
]
],
"m": [
[
"a",
"first term"
],
[
"d",
"common difference"
],
[
"aₙ",
"n-th term"
],
[
"Sₙ",
"sum of first n terms"
],
[
"l",
"last term"
]
],
"d": [
[
"arithmetic progression",
"list with a fixed difference between terms"
],
[
"common difference",
"amount added each time"
],
[
"term",
"one number in the list"
],
[
"finite AP",
"an AP with a last term"
]
],
"q": [
[
"How many two-digit numbers are divisible by 3?",
"30",
"33",
"31",
"27"
],
[
"Which term of 21, 18, 15… is −81?",
"35th",
"34th",
"30th",
"27th"
],
[
"Which term of the AP 3, 8, 13, 18, … is 78?",
"16th",
"15th",
"17th",
"14th"
],
[
"How many three-digit numbers are divisible by 7?",
"128",
"129",
"100",
"142"
],
[
"Find the sum of the first 22 terms of 8, 3, −2, …",
"−979",
"979",
"−97",
"−1000"
],
[
"A sum of ₹700 is to be given as 7 prizes, each ₹20 less than the one before. The first prize?",
"₹160",
"₹140",
"₹120",
"₹100"
],
[
"The 10th term of √2, √8, √18, … is?",
"√200",
"√100",
"10√3",
"√162"
],
[
"Subba Rao’s salary started at ₹5000 in 1995 and rose by ₹200 a year. In which year did it reach ₹7000?",
"2005",
"2000",
"2010",
"2004"
]
],
"s": {
"q": "AP or not?",
"bins": [
"AP",
"Not an AP"
],
"items": [
[
"5, 9, 13, 17",
0
],
[
"20, 15, 10, 5",
0
],
[
"−3, −1, 1, 3",
0
],
[
"1, 2, 4, 8",
1
],
[
"1, 4, 9, 16",
1
],
[
"2, 3, 5, 7",
1
]
]
},
"h": [
[
"Savings ladder",
"💰",
"Plan an AP savings.",
[
"Start by saving ₹10 this week.",
"Add ₹5 more each week.",
"Use Sₙ to find the total after 12 weeks.",
"Check by adding week by week."
]
]
]
},
{
"n": 6,
"title": "Triangles",
"unit": "NCERT Mathematics",
"x": [
sim10,
pyth
],
"c": [
[
"Similar figures",
"Figures with the **same shape** but not necessarily the same size are **similar**. All circles are similar; all squares are similar.",
"🔺"
],
[
"Similar triangles",
"Two triangles are similar if their **angles are equal** and their **sides are in the same ratio**.",
"📏"
],
[
"Basic Proportionality Theorem",
"(Thales) A line **parallel** to one side of a triangle divides the other two sides **in the same ratio**: AD/DB = AE/EC.",
"➗"
],
[
"Tests for similarity",
"**AAA** (or AA): equal angles. **SSS**: all sides in the same ratio. **SAS**: one equal angle with the sides around it in the same ratio.",
"✅"
],
[
"Using similarity",
"Shadows: a 1.5 m stick casting a 2 m shadow and a tower casting a 40 m shadow make similar triangles, so the tower is **30 m** high.",
"🌞"
]
],
"f": [
[
"Figures with the same shape are called ____.",
"similar",
"congruent",
"equal",
"parallel"
],
[
"The Basic Proportionality Theorem is also called ____ theorem.",
"Thales",
"Pythagoras",
"Euclid",
"Heron"
],
[
"If two angles of one triangle equal two of another, they are similar by ____.",
"AA",
"SSS",
"RHS",
"SAS"
],
[
"All ____ are similar.",
"circles",
"rectangles",
"triangles",
"rhombuses"
],
[
"Corresponding sides of similar triangles are in the same ____.",
"ratio",
"colour",
"sum",
"order"
]
],
"t": [
[
"All congruent triangles are similar.",
1
],
[
"All similar triangles are congruent.",
0,
"They may differ in size."
],
[
"All squares are similar.",
1
],
[
"Two rectangles are always similar.",
0,
"A 1 × 2 and a 1 × 3 rectangle are not."
]
],
"m": [
[
"AAA",
"equal angles"
],
[
"SSS",
"sides in the same ratio"
],
[
"SAS",
"one angle and two sides in ratio"
],
[
"BPT",
"parallel line divides sides in ratio"
],
[
"circles",
"always similar"
]
],
"d": [
[
"similar figures",
"same shape, maybe different size"
],
[
"congruent figures",
"same shape and same size"
],
[
"proportional",
"in the same ratio"
],
[
"corresponding sides",
"sides that match in position"
]
],
"q": [
[
"In △ABC, DE ∥ BC with AD = 2, DB = 3, AE = 4. EC = ?",
"6",
"5",
"8",
"3"
],
[
"A 2 m pole casts a 3 m shadow. A tree casts a 12 m shadow. Height of the tree?",
"8 m",
"18 m",
"6 m",
"10 m"
],
[
"In △ABC, DE ∥ BC with AD/DB = 3/5 and AC = 5.6 cm. AE = ?",
"2.1 cm",
"3.5 cm",
"1.4 cm",
"2.8 cm"
],
[
"A girl 90 cm tall walks away from a 3.6 m lamp post. Her shadow when she is 4.8 m from the post?",
"1.6 m",
"1.2 m",
"2 m",
"4.8 m"
],
[
"Two triangles with angles 50°, 60°, 70° each are similar by?",
"AAA",
"SSS",
"SAS",
"RHS"
],
[
"Sides of two similar triangles are in ratio 2 : 3. Ratio of their perimeters?",
"2 : 3",
"4 : 9",
"3 : 2",
"8 : 27"
],
[
"A vertical pole 6 m long casts a 4 m shadow; a tower casts 28 m at the same time. Height of the tower?",
"42 m",
"18.7 m",
"24 m",
"36 m"
],
[
"Which statement about similar triangles is always true?",
"Corresponding angles are equal",
"They are the same size",
"All sides are equal",
"Their areas are equal"
]
],
"s": {
"q": "Always similar or not always?",
"bins": [
"Always similar",
"Not always"
],
"items": [
[
"two circles",
0
],
[
"two squares",
0
],
[
"two equilateral triangles",
0
],
[
"two rectangles",
1
],
[
"two rhombuses",
1
],
[
"two isosceles triangles",
1
]
]
},
"h": [
[
"Shadow height",
"🌳",
"Measure a tall thing with a shadow.",
[
"On a sunny day, measure a stick and its shadow.",
"At the same time measure a tree’s shadow.",
"Use stick ÷ its shadow = tree ÷ its shadow.",
"Find the height of the tree."
]
]
]
},
{
"n": 7,
"title": "Coordinate Geometry",
"unit": "NCERT Mathematics",
"x": [
dist9,
sect,
mid9
],
"c": [
[
"Distance formula",
"Distance between P(x₁, y₁) and Q(x₂, y₂) = **√[(x₂ − x₁)² + (y₂ − y₁)²]**. From the origin: √(x² + y²).",
"📏"
],
[
"Section formula",
"The point dividing the join of (x₁, y₁) and (x₂, y₂) in ratio **m : n** is **((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n))**.",
"✂️"
],
[
"Midpoint",
"With m = n = 1 the section formula gives the **midpoint**: ((x₁ + x₂)/2, (y₁ + y₂)/2).",
"🎯"
],
[
"Using the formulas",
"Check three points are **collinear** (the distances add up), or that four points make a square, rectangle or parallelogram.",
"🧭"
],
[
"Trisection",
"Points of **trisection** divide a line segment into **three equal parts**: ratios 1 : 2 and 2 : 1.",
"3️⃣"
]
],
"f": [
[
"The distance of (6, 8) from the origin is ____.",
"10",
"14",
"48",
"2"
],
[
"The midpoint of (0, 0) and (8, 6) is ____.",
"(4, 3)",
"(8, 6)",
"(2, 3)",
"(16, 12)"
],
[
"Points on one straight line are ____.",
"collinear",
"parallel",
"similar",
"equal"
],
[
"Trisection divides a segment into ____ equal parts.",
"three",
"two",
"four",
"five"
],
[
"The midpoint divides a segment in ratio ____.",
"1 : 1",
"1 : 2",
"2 : 1",
"1 : 3"
]
],
"t": [
[
"The distance between (1, 1) and (4, 5) is 5.",
1
],
[
"(0, 5) lies on the x-axis.",
0,
"It lies on the y-axis."
],
[
"The section formula with m = n gives the midpoint.",
1
],
[
"Distance can be negative.",
0,
"Distance is never negative."
]
],
"m": [
[
"√[(x₂ − x₁)² + (y₂ − y₁)²]",
"distance"
],
[
"((x₁ + x₂)/2, (y₁ + y₂)/2)",
"midpoint"
],
[
"m : n",
"ratio in the section formula"
],
[
"(0, 0)",
"origin"
],
[
"three points on a line",
"collinear"
]
],
"d": [
[
"distance formula",
"gives the length between two points"
],
[
"section formula",
"gives the point dividing a segment in a ratio"
],
[
"collinear",
"lying on the same line"
],
[
"trisection",
"dividing into three equal parts"
]
],
"q": [
[
"The point dividing (2, 4) and (8, 10) in ratio 1 : 2?",
"(4, 6)",
"(6, 8)",
"(5, 7)",
"(3, 5)"
],
[
"Which point is on the x-axis?",
"(−4, 0)",
"(0, −4)",
"(4, 4)",
"(1, −1)"
],
[
"Distance between (2, 3) and (4, 1)?",
"2√2",
"4",
"2",
"√2"
],
[
"Find x if the distance between (x, 2) and (3, −6) is 10.",
"9 or −3",
"6 or −6",
"3",
"13"
],
[
"Coordinates of the point dividing (−1, 7) and (4, −3) in ratio 2 : 3?",
"(1, 3)",
"(2, 1)",
"(1, 2)",
"(3, 1)"
],
[
"Are (1, 5), (2, 3) and (−2, −11) collinear?",
"No",
"Yes",
"Only two of them",
"Cannot say"
],
[
"The midpoint of (−2, 8) and (−6, −4)?",
"(−4, 2)",
"(4, 2)",
"(−4, −2)",
"(−8, 4)"
],
[
"A point on the x-axis equidistant from (2, −5) and (−2, 9) is?",
"(−7, 0)",
"(7, 0)",
"(0, 7)",
"(2, 0)"
]
],
"s": {
"q": "Where is the point?",
"bins": [
"On the x-axis",
"On the y-axis",
"On neither"
],
"items": [
[
"(5, 0)",
0
],
[
"(−2, 0)",
0
],
[
"(0, 3)",
1
],
[
"(0, −7)",
1
],
[
"(2, 2)",
2
],
[
"(−1, 4)",
2
]
]
},
"h": [
[
"Map distances",
"🗺️",
"Use a grid map.",
[
"Draw your colony on squared paper, 1 square = 10 m.",
"Give your home and two friends’ homes coordinates.",
"Find the straight distances with the formula.",
"Find a meeting point halfway (the midpoint)."
]
]
]
},
{
"n": 8,
"title": "Introduction to Trigonometry",
"unit": "NCERT Mathematics",
"x": [
trig
],
"c": [
[
"Ratios in a right triangle",
"For angle A: **sin A = opposite/hypotenuse**, **cos A = adjacent/hypotenuse**, **tan A = opposite/adjacent**. Memory line: “**SOH-CAH-TOA**”.",
"📏"
],
[
"The other three",
"**cosec A = 1/sin A**, **sec A = 1/cos A**, **cot A = 1/tan A**. Also tan A = sin A / cos A.",
"🔄"
],
[
"Standard values",
"sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1; cos goes the other way: cos 0° = 1, cos 60° = 1/2. tan 45° = 1, tan 60° = √3.",
"📋"
],
[
"Identities",
"**sin²A + cos²A = 1**; **1 + tan²A = sec²A**; **1 + cot²A = cosec²A**. They come from Pythagoras.",
"⚖️"
],
[
"Complementary angles",
"sin(90° − A) = cos A; tan(90° − A) = cot A. So sin 60° = cos 30°.",
"↔️"
]
],
"f": [
[
"sin A = opposite ÷ ____.",
"hypotenuse",
"adjacent",
"opposite",
"tan A"
],
[
"tan 45° = ____.",
"1",
"0",
"√3",
"1/2"
],
[
"sin²A + cos²A = ____.",
"1",
"0",
"2",
"tan A"
],
[
"sin 30° = ____.",
"1/2",
"√3/2",
"1",
"0"
],
[
"1/cos A is called ____ A.",
"sec",
"cosec",
"cot",
"tan"
]
],
"t": [
[
"sin 60° = cos 30°.",
1
],
[
"The value of sin A can be 2.",
0,
"sin A is never more than 1."
],
[
"tan 90° is not defined.",
1
],
[
"cos increases as the angle increases from 0° to 90°.",
0,
"cos decreases from 1 to 0."
]
],
"m": [
[
"sin 30°",
"1/2"
],
[
"cos 30°",
"√3/2"
],
[
"tan 45°",
"1"
],
[
"tan 60°",
"√3"
],
[
"cos 90°",
"0"
]
],
"d": [
[
"hypotenuse",
"side opposite the right angle"
],
[
"sine",
"opposite side ÷ hypotenuse"
],
[
"cosine",
"adjacent side ÷ hypotenuse"
],
[
"tangent",
"opposite side ÷ adjacent side"
]
],
"q": [
[
"If tan A = 3/4 (A acute), sin A = ?",
"3/5",
"4/5",
"3/4",
"5/3"
],
[
"sin 30° + cos 60° = ?",
"1",
"1/2",
"√3",
"0"
],
[
"If sin A = 3/4, then cos A = ?",
"√7/4",
"1/4",
"4/3",
"3/√7"
],
[
"Evaluate 2 tan²45° + cos²30° − sin²60°.",
"2",
"1",
"0",
"3"
],
[
"If tan(A + B) = √3 and tan(A − B) = 1/√3, A and B are?",
"A = 45°, B = 15°",
"A = 60°, B = 30°",
"A = 30°, B = 15°",
"A = 45°, B = 45°"
],
[
"(1 + tan²A) equals?",
"sec²A",
"cosec²A",
"cos²A",
"1"
],
[
"In △ABC right-angled at B, AB = 24 cm, BC = 7 cm. sin A = ?",
"7/25",
"24/25",
"7/24",
"25/7"
],
[
"Value of sin 60° cos 30° + sin 30° cos 60°?",
"1",
"1/2",
"√3/2",
"0"
]
],
"s": {
"q": "Equal to 1/2 or to 1?",
"bins": [
"1/2",
"1"
],
"items": [
[
"sin 30°",
0
],
[
"cos 60°",
0
],
[
"sin 90°",
1
],
[
"tan 45°",
1
],
[
"cos 0°",
1
]
]
},
"h": [
[
"Ladder ratios",
"🪜",
"See trigonometry at home.",
[
"Lean a ladder or long stick against a wall (with a grown-up).",
"Measure its length, its height on the wall and its distance from the wall.",
"Find sin, cos and tan of the angle at the floor.",
"Check that sin² + cos² is close to 1."
]
]
]
},
{
"n": 9,
"title": "Some Applications of Trigonometry",
"unit": "NCERT Mathematics",
"x": [
hd
],
"c": [
[
"Line of sight",
"The line from your eye to the object you look at is the **line of sight**.",
"👁️"
],
[
"Angle of elevation",
"Looking **up** at an object, the angle between the line of sight and the horizontal is the **angle of elevation**.",
"⬆️"
],
[
"Angle of depression",
"Looking **down**, the angle between the horizontal and the line of sight is the **angle of depression**.",
"⬇️"
],
[
"Using tan",
"Height = distance × tan(angle). At 45°, **height = distance**. At 60° the height is √3 × distance; at 30° it is distance ÷ √3.",
"🏛️"
],
[
"Where it is used",
"Surveyors, sailors and pilots find heights and distances without climbing: building heights, river widths, lighthouse distances.",
"🚢"
]
],
"f": [
[
"Looking up gives an angle of ____.",
"elevation",
"depression",
"rotation",
"reflex"
],
[
"Looking down gives an angle of ____.",
"depression",
"elevation",
"incidence",
"sight"
],
[
"At 45° elevation, height = ____.",
"distance",
"2 × distance",
"half the distance",
"zero"
],
[
"The line from the eye to the object is the line of ____.",
"sight",
"symmetry",
"motion",
"action"
],
[
"Height = distance × ____ of the angle.",
"tan",
"sin",
"cos",
"sec"
]
],
"t": [
[
"The angle of elevation increases as you walk towards a tower.",
1
],
[
"The angle of depression is measured from the vertical.",
0,
"It is measured from the horizontal."
],
[
"tan 60° = √3.",
1
],
[
"Heights can be found without climbing.",
1
]
],
"m": [
[
"looking up",
"angle of elevation"
],
[
"looking down",
"angle of depression"
],
[
"tan 45°",
"1"
],
[
"tan 30°",
"1/√3"
],
[
"tan 60°",
"√3"
]
],
"d": [
[
"angle of elevation",
"angle above the horizontal"
],
[
"angle of depression",
"angle below the horizontal"
],
[
"line of sight",
"line from eye to object"
],
[
"horizontal",
"level line, parallel to the ground"
]
],
"q": [
[
"A tower is 50 m high; the angle of elevation of its top is 45°. Your distance from it?",
"50 m",
"25 m",
"100 m",
"50√3 m"
],
[
"From a 30 m cliff, a boat is seen at 30° depression. Distance of the boat from the cliff foot?",
"30√3 m",
"30 m",
"15 m",
"60 m"
],
[
"A tower stands vertically; from 15 m away its top is at 60°. Height of the tower?",
"15√3 m",
"15 m",
"30 m",
"5√3 m"
],
[
"A kite flies at 60 m with a string at 60° to the ground. Length of the string?",
"40√3 m",
"60 m",
"120 m",
"30√3 m"
],
[
"The shadow of a tower is 40 m longer when the Sun’s altitude is 30° than at 60°. Height of the tower?",
"20√3 m",
"40 m",
"40√3 m",
"20 m"
],
[
"A 1.5 m tall boy sees a 30 m building top at 30°. His distance from the building?",
"28.5√3 m",
"30√3 m",
"28.5 m",
"15 m"
],
[
"A tree breaks; the top touches the ground at 30°, 8 m from the foot. Original height?",
"8√3 m",
"16 m",
"8 m",
"24 m"
],
[
"The angle of elevation of the top of a tower increases as you?",
"Walk towards it",
"Walk away",
"Stand still",
"Climb down"
]
],
"s": {
"q": "Elevation or depression?",
"bins": [
"Elevation",
"Depression"
],
"items": [
[
"seeing a kite from the ground",
0
],
[
"seeing a plane overhead",
0
],
[
"seeing a treetop",
0
],
[
"seeing a boat from a lighthouse",
1
],
[
"seeing a car from a balcony",
1
],
[
"seeing a well bottom",
1
]
]
},
"h": [
[
"Home clinometer",
"📏",
"Measure an angle of elevation.",
[
"Tie a thread with a small weight to the centre of a protractor.",
"Look along the straight edge at a treetop.",
"Read the angle the thread makes (subtract from 90°).",
"Use height = distance × tan + your eye height."
]
]
]
},
{
"n": 10,
"title": "Circles",
"unit": "NCERT Mathematics",
"x": [
tang,
circ9
],
"c": [
[
"Tangent",
"A **tangent** touches a circle at exactly **one** point (point of contact). A **secant** cuts it at two points.",
"⭕"
],
[
"Tangent and radius",
"The tangent at any point is **perpendicular** to the radius at that point: the angle is **90°**.",
"📏"
],
[
"How many tangents",
"From a point **inside**: none. **On** the circle: one. **Outside**: exactly **two**.",
"2️⃣"
],
[
"Equal tangents",
"The two tangents from an outside point are **equal in length**. Length = √(d² − r²), where d is the distance from the centre.",
"⚖️"
],
[
"Angle fact",
"Two tangents from a point and the two radii make a quadrilateral whose angles at the point and centre add to **180°**.",
"🔄"
]
],
"f": [
[
"A tangent meets a circle at ____ point.",
"one",
"two",
"three",
"no"
],
[
"The tangent is ____ to the radius at the point of contact.",
"perpendicular",
"parallel",
"equal",
"opposite"
],
[
"From an outside point we can draw ____ tangents.",
"two",
"one",
"three",
"no"
],
[
"A line cutting a circle at two points is a ____.",
"secant",
"tangent",
"radius",
"chord"
],
[
"Tangents from an outside point are ____ in length.",
"equal",
"different",
"zero",
"double"
]
],
"t": [
[
"A tangent can be drawn from a point inside a circle.",
0,
"No tangent passes through an inside point."
],
[
"The radius and tangent meet at 90°.",
1
],
[
"A circle can have infinitely many tangents.",
1
],
[
"Tangent lengths from an outside point can differ.",
0,
"They are always equal."
]
],
"m": [
[
"tangent",
"touches at one point"
],
[
"secant",
"cuts at two points"
],
[
"point of contact",
"where the tangent touches"
],
[
"radius ⟂ tangent",
"90° angle"
],
[
"from outside",
"two tangents"
]
],
"d": [
[
"tangent",
"line touching a circle at one point"
],
[
"secant",
"line cutting a circle at two points"
],
[
"point of contact",
"the common point of tangent and circle"
],
[
"tangent length",
"distance from outside point to point of contact"
]
],
"q": [
[
"A point is 13 cm from the centre of a circle of radius 5 cm. Tangent length?",
"12 cm",
"8 cm",
"18 cm",
"√194 cm"
],
[
"Two tangents from a point make 70° with each other. Angle between the radii?",
"110°",
"70°",
"90°",
"140°"
],
[
"How many tangents can a circle have?",
"Infinitely many",
"One",
"Two",
"Four"
],
[
"The tangent from a point 25 cm from the centre is 24 cm long. The radius?",
"7 cm",
"1 cm",
"49 cm",
"12 cm"
],
[
"A quadrilateral ABCD is drawn so all its sides touch a circle. Then?",
"AB + CD = AD + BC",
"AB = CD",
"All sides are equal",
"AB + BC = CD"
],
[
"The angle between a tangent and the radius at the point of contact is?",
"90°",
"45°",
"60°",
"180°"
],
[
"Two concentric circles have radii 5 cm and 3 cm. Length of a chord of the larger touching the smaller?",
"8 cm",
"4 cm",
"6 cm",
"10 cm"
],
[
"Tangents at the ends of a diameter are?",
"Parallel",
"Perpendicular",
"Intersecting",
"Equal to the radius"
]
],
"s": {
"q": "How many tangents from this point?",
"bins": [
"None",
"One",
"Two"
],
"items": [
[
"centre of the circle",
0
],
[
"a point inside",
0
],
[
"a point on the circle",
1
],
[
"the point of contact",
1
],
[
"a point far outside",
2
],
[
"a point just outside",
2
]
]
},
"h": [
[
"Wheel and road",
"🚲",
"See a tangent.",
[
"Look at a bicycle wheel on the road.",
"Where does it touch the road? At how many points?",
"Hold a ruler against a round plate edge.",
"Draw the radius to the touching point and measure the angle."
]
]
]
},
{
"n": 11,
"title": "Areas Related to Circles",
"unit": "NCERT Mathematics",
"x": [
sector,
circ9
],
"c": [
[
"Circle basics",
"Circumference = **2πr**; area = **πr²**. With π = 22/7, a circle of radius 7 cm has area **154 cm²**.",
"⭕"
],
[
"Sector",
"A **sector** is a “pizza slice” between two radii. Area of a sector of angle θ = **(θ/360) × πr²**.",
"🍕"
],
[
"Arc length",
"The length of the arc of a sector = **(θ/360) × 2πr**.",
"✏️"
],
[
"Segment",
"A **segment** is the part between a chord and the arc. Area of segment = area of sector − area of the triangle.",
"🌙"
],
[
"Major and minor",
"The smaller sector is **minor**, the larger is **major**: major sector = πr² − minor sector.",
"🥧"
]
],
"f": [
[
"Area of a circle = ____.",
"πr²",
"2πr",
"πd",
"r²"
],
[
"A sector looks like a slice of ____.",
"pizza",
"bread",
"rope",
"line"
],
[
"Area of a sector = (θ/____) × πr².",
"360",
"180",
"90",
"100"
],
[
"A quadrant is a sector of angle ____.",
"90°",
"180°",
"45°",
"60°"
],
[
"Segment area = sector area − ____ area.",
"triangle",
"circle",
"square",
"arc"
]
],
"t": [
[
"A semicircle is a sector of angle 180°.",
1
],
[
"The arc length of a full circle is πr².",
0,
"The full arc is the circumference, 2πr."
],
[
"A major sector is bigger than a minor sector.",
1
],
[
"The minute hand sweeps a sector as it moves.",
1
]
],
"m": [
[
"πr²",
"area of a circle"
],
[
"2πr",
"circumference"
],
[
"(θ/360) × πr²",
"area of a sector"
],
[
"(θ/360) × 2πr",
"arc length"
],
[
"quadrant",
"sector of 90°"
]
],
"d": [
[
"sector",
"region between two radii and an arc"
],
[
"segment",
"region between a chord and an arc"
],
[
"arc",
"part of the circumference"
],
[
"quadrant",
"quarter of a circle"
]
],
"q": [
[
"Area swept by a 14 cm minute hand in 15 minutes (π = 22/7)?",
"154 cm²",
"616 cm²",
"77 cm²",
"44 cm²"
],
[
"Area of a semicircle of radius 7 cm (π = 22/7)?",
"77 cm²",
"154 cm²",
"22 cm²",
"38.5 cm²"
],
[
"Area of a quadrant of a circle with circumference 22 cm (π = 22/7)?",
"77/8 cm²",
"77/2 cm²",
"154 cm²",
"11 cm²"
],
[
"A minute hand is 14 cm long. Area swept in 5 minutes (π = 22/7)?",
"154/3 cm²",
"154 cm²",
"77 cm²",
"44 cm²"
],
[
"A horse is tied with a 5 m rope at the corner of a square field. Area it can graze (π = 3.14)?",
"19.625 m²",
"78.5 m²",
"25 m²",
"39.25 m²"
],
[
"The length of an arc of angle 60° in a circle of radius 21 cm (π = 22/7)?",
"22 cm",
"44 cm",
"11 cm",
"66 cm"
],
[
"Area of a sector of angle 90° in a circle of radius 7 cm (π = 22/7)?",
"38.5 cm²",
"154 cm²",
"77 cm²",
"11 cm²"
],
[
"A car wheel has diameter 80 cm. Turns made in 10 minutes at 66 km/h (π = 22/7)?",
"4375",
"2500",
"6600",
"3750"
]
],
"s": {
"q": "Length or area?",
"bins": [
"Length",
"Area"
],
"items": [
[
"2πr",
0
],
[
"arc length",
0
],
[
"fence around a round park",
0
],
[
"πr²",
1
],
[
"sector",
1
],
[
"grass in a round park",
1
]
]
},
"h": [
[
"Pizza maths",
"🍕",
"Find a slice’s area.",
[
"Draw a circle of radius 7 cm on card.",
"Cut it into 8 equal sectors.",
"Find the angle and area of one slice.",
"Check: 8 slices make 154 cm²."
]
]
]
},
{
"n": 12,
"title": "Surface Areas and Volumes",
"unit": "NCERT Mathematics",
"x": [
comb10
],
"c": [
[
"Combined solids",
"Many objects join simple solids: a **capsule** is a cylinder with two hemispheres; a **toy top** is a cone on a hemisphere; an ice-cream is a cone with a hemisphere.",
"💊"
],
[
"Surface area of a combination",
"Add only the **outer** surfaces you can see. A tent (cylinder + cone) uses the curved surface of each, not their bases.",
"⛺"
],
[
"Volume of a combination",
"Volumes simply **add** (or subtract for hollows). Capsule volume = cylinder + sphere.",
"📦"
],
[
"Key formulas",
"Cylinder: CSA 2πrh, V = πr²h. Cone: CSA πrl, V = ⅓πr²h, l = √(r² + h²). Sphere: 4πr², ⁴⁄₃πr³. Hemisphere: CSA 2πr², V = ⅔πr³.",
"📋"
],
[
"Melting and recasting",
"When a solid is melted and remade, the **volume stays the same**: number of small solids = big volume ÷ small volume.",
"🔥"
]
],
"f": [
[
"Volume of a cone = ⅓ × ____.",
"πr²h",
"2πrh",
"πrl",
"4πr²"
],
[
"The slant height l = √(r² + ____).",
"h²",
"r",
"h",
"2r"
],
[
"A capsule is a cylinder with two ____.",
"hemispheres",
"cones",
"cubes",
"cylinders"
],
[
"When melted and recast, the ____ stays the same.",
"volume",
"surface area",
"shape",
"height"
],
[
"Volume of a hemisphere = ____ πr³.",
"2/3",
"4/3",
"1/3",
"2"
]
],
"t": [
[
"A cone has one-third the volume of a cylinder with the same base and height.",
1
],
[
"When a solid is melted into smaller ones, the total surface area stays the same.",
0,
"The volume stays the same; the surface area usually grows."
],
[
"Curved surface area of a hemisphere is 2πr².",
1
],
[
"Total surface area of a sphere is 2πr².",
0,
"It is 4πr²."
]
],
"m": [
[
"πr²h",
"volume of a cylinder"
],
[
"⅓πr²h",
"volume of a cone"
],
[
"⁴⁄₃πr³",
"volume of a sphere"
],
[
"4πr²",
"surface area of a sphere"
],
[
"πrl",
"curved surface of a cone"
]
],
"d": [
[
"combined solid",
"a shape made by joining simple solids"
],
[
"slant height",
"length from cone tip to base edge"
],
[
"hemisphere",
"half of a sphere"
],
[
"frustum",
"cone with its top cut off"
]
],
"q": [
[
"How many 2 cm cubes can be made from a 6 cm cube?",
"27",
"9",
"3",
"216"
],
[
"A cone has radius 6 cm and height 8 cm. Slant height?",
"10 cm",
"14 cm",
"12 cm",
"7 cm"
],
[
"Two cubes of volume 64 cm³ each are joined end to end. Surface area of the cuboid?",
"160 cm²",
"192 cm²",
"128 cm²",
"96 cm²"
],
[
"A vessel is a hemisphere with a cylinder on top. To find its inner surface we add?",
"CSA of hemisphere + CSA of cylinder",
"Both total surface areas",
"Volumes",
"Only the base areas"
],
[
"A solid of a cone on a hemisphere of radius 1 cm, cone height 1 cm. Volume in terms of π?",
"π cm³",
"2π cm³",
"π/3 cm³",
"3π cm³"
],
[
"A metal sphere of radius 4.2 cm is melted into a cylinder of radius 6 cm. Height of the cylinder?",
"2.744 cm",
"4.2 cm",
"3 cm",
"1.4 cm"
],
[
"Volume of a cone of radius 3 cm and height 7 cm (π = 22/7)?",
"66 cm³",
"198 cm³",
"22 cm³",
"132 cm³"
],
[
"When a solid is melted and recast, what stays the same?",
"Volume",
"Surface area",
"Shape",
"Number of faces"
]
],
"s": {
"q": "Which solids make it?",
"bins": [
"Cylinder + cone",
"Cylinder + hemispheres",
"Cone + hemisphere"
],
"items": [
[
"circus tent",
0
],
[
"pencil with a sharpened tip",
0
],
[
"medicine capsule",
1
],
[
"gas cylinder with round ends",
1
],
[
"ice-cream cone with a scoop",
2
],
[
"spinning toy top",
2
]
]
},
"h": [
[
"Clay recasting",
"🧱",
"Check volume stays the same.",
[
"Make a clay cylinder; measure its radius and height.",
"Find its volume.",
"Remake the clay into small balls of equal size.",
"Count them and compare with your calculation."
]
]
]
},
{
"n": 13,
"title": "Statistics",
"unit": "NCERT Mathematics",
"x": [
stat10,
stat9
],
"c": [
[
"Grouped data",
"Large data is put into **classes** (0–10, 10–20…) with **frequencies**. The **class mark** is the middle: (lower + upper) ÷ 2.",
"📊"
],
[
"Mean",
"**Mean = Σfx ÷ Σf**, using class marks as x. Shortcuts: the **assumed mean** and **step deviation** methods make sums smaller.",
"➗"
],
[
"Mode",
"The **modal class** has the highest frequency. Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.",
"🏆"
],
[
"Median",
"Find n/2 in the **cumulative frequency**; that class is the **median class**. Median = l + [(n/2 − cf)/f] × h.",
"📍"
],
[
"Empirical relation",
"For many data sets: **3 Median = Mode + 2 Mean**.",
"🔗"
]
],
"f": [
[
"The middle of a class is its class ____.",
"mark",
"size",
"limit",
"width"
],
[
"The class with the highest frequency is the ____ class.",
"modal",
"median",
"mean",
"upper"
],
[
"Mean = Σfx ÷ ____.",
"Σf",
"Σx",
"n/2",
"h"
],
[
"3 Median = Mode + 2 ____.",
"Mean",
"Median",
"Range",
"Frequency"
],
[
"The class mark of 20–30 is ____.",
"25",
"20",
"30",
"10"
]
],
"t": [
[
"The median divides the data into two equal halves.",
1
],
[
"The modal class has the lowest frequency.",
0,
"It has the highest frequency."
],
[
"Cumulative frequency is used to find the median.",
1
],
[
"Mean, median and mode are always equal.",
0,
"They are often different."
]
],
"m": [
[
"mean",
"Σfx ÷ Σf"
],
[
"median",
"middle value"
],
[
"mode",
"most frequent value"
],
[
"class mark",
"(lower + upper) ÷ 2"
],
[
"cumulative frequency",
"running total"
]
],
"d": [
[
"frequency",
"how many times a value occurs"
],
[
"class interval",
"a range like 10–20"
],
[
"ogive",
"graph of cumulative frequency"
],
[
"class size",
"width of a class interval"
]
],
"q": [
[
"Mean = 30, median = 32. Mode (by 3 Median = Mode + 2 Mean)?",
"36",
"34",
"28",
"32"
],
[
"Classes 0–10, 10–20, 20–30 have frequencies 5, 12, 8. The modal class?",
"10–20",
"0–10",
"20–30",
"none"
],
[
"The class mark of 10–25 is?",
"17.5",
"15",
"25",
"35"
],
[
"The modal class is the class with?",
"The highest frequency",
"The lowest frequency",
"The middle position",
"The biggest width"
],
[
"To find the median of grouped data we first find?",
"n/2 and the cumulative frequency",
"The highest frequency",
"The range",
"The class size only"
],
[
"Which measure is best for the most popular shoe size?",
"Mode",
"Mean",
"Median",
"Range"
],
[
"Mean of 5 numbers is 18. If one number is removed the mean is 16. The removed number?",
"26",
"18",
"16",
"2"
],
[
"An ogive is a graph of?",
"Cumulative frequency",
"Class marks only",
"Mode",
"Probability"
]
],
"s": {
"q": "Which measure?",
"bins": [
"Mean",
"Median",
"Mode"
],
"items": [
[
"average marks of a class",
0
],
[
"total ÷ count",
0
],
[
"middle salary when sorted",
1
],
[
"value with half above it",
1
],
[
"most common shoe size",
2
],
[
"most popular ice-cream flavour",
2
]
]
},
"h": [
[
"Family height survey",
"📏",
"Group and analyse data.",
[
"Collect heights of 20 people (family, neighbours).",
"Group them in 10 cm classes.",
"Find the modal class and the mean using class marks.",
"Draw a cumulative frequency curve (ogive)."
]
]
]
},
{
"n": 14,
"title": "Probability",
"unit": "NCERT Mathematics",
"x": [
prob10,
prob9
],
"c": [
[
"Theoretical probability",
"**P(E) = favourable outcomes ÷ all equally likely outcomes**. P(head) for a fair coin = 1/2.",
"🎲"
],
[
"Range",
"0 ≤ P(E) ≤ 1. An **impossible** event has P = 0; a **sure** event has P = 1.",
"📏"
],
[
"Complement",
"**P(not E) = 1 − P(E)**. If P(rain) = 0.3, then P(no rain) = 0.7.",
"🔄"
],
[
"Two dice",
"Two dice give **36** outcomes. P(sum = 7) = 6/36 = **1/6**; P(doublet) = 6/36 = 1/6.",
"🎯"
],
[
"A deck of cards",
"52 cards: 4 suits (♠ ♣ black, ♥ ♦ red) of 13 each; 12 face cards (J, Q, K); 4 aces. P(king) = 4/52 = **1/13**.",
"🃏"
]
],
"f": [
[
"P of a sure event is ____.",
"1",
"0",
"1/2",
"100"
],
[
"P of an impossible event is ____.",
"0",
"1",
"−1",
"1/2"
],
[
"P(not E) = 1 − ____.",
"P(E)",
"0",
"1",
"E"
],
[
"Two dice have ____ outcomes.",
"36",
"12",
"6",
"24"
],
[
"A deck has ____ face cards.",
"12",
"16",
"4",
"13"
]
],
"t": [
[
"A probability can be 1.5.",
0,
"Probability is between 0 and 1."
],
[
"P(E) + P(not E) = 1.",
1
],
[
"P(getting 7 on one die) = 0.",
1
],
[
"A deck of cards has 26 red cards.",
1
]
],
"m": [
[
"P = 0",
"impossible event"
],
[
"P = 1",
"sure event"
],
[
"P(king)",
"1/13"
],
[
"P(red card)",
"1/2"
],
[
"P(sum 7 on two dice)",
"1/6"
]
],
"d": [
[
"outcome",
"a possible result"
],
[
"event",
"a set of outcomes"
],
[
"equally likely",
"having the same chance"
],
[
"complementary event",
"“not E”"
]
],
"q": [
[
"A bag has 3 red and 5 blue balls. P(red)?",
"3/8",
"5/8",
"3/5",
"1/3"
],
[
"P(a leap year has 53 Sundays)?",
"2/7",
"1/7",
"1/53",
"53/366"
],
[
"Probability of an event that is sure to happen is?",
"1",
"0",
"0.5",
"100"
],
[
"A die is thrown. P(a number less than 7)?",
"1",
"1/6",
"0",
"5/6"
],
[
"P(E) = 0.05. P(not E) = ?",
"0.95",
"0.05",
"0.5",
"1.05"
],
[
"A bag has 5 red and 8 white balls. P(not red)?",
"8/13",
"5/13",
"5/8",
"1/13"
],
[
"Two coins are tossed. P(at least one head)?",
"3/4",
"1/2",
"1/4",
"1"
],
[
"A box has 90 discs numbered 1 to 90. P(a two-digit number)?",
"9/10",
"1/10",
"1/9",
"89/90"
]
],
"s": {
"q": "How likely?",
"bins": [
"Impossible (0)",
"Possible",
"Sure (1)"
],
"items": [
[
"getting 7 on one die",
0
],
[
"a month with 35 days",
0
],
[
"getting a head",
1
],
[
"drawing a king",
1
],
[
"getting a number below 7 on a die",
2
],
[
"the sun rising tomorrow",
2
]
]
},
"h": [
[
"Two-dice test",
"🎲",
"Compare experiment and theory.",
[
"Throw two dice 72 times and write each sum.",
"Count how often each sum appears.",
"Theory says 7 should come about 12 times.",
"Which sums are rare? Why?"
]
]
]
}
] });
})();

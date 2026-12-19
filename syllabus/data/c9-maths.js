/* Class 9 Maths — topics of the current NCERT book (Ganita Manjari, Parts 1 and 2), in our own words. x: exercises made fresh every time. Format: SYL.course in syllabus/learn.js. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (!s[v] && o.length < 3) { s[v] = 1; o.push(v); } }); var k = 1; while (o.length < 3) { var v = n + k * (k % 2 ? 1 : -1) * 2 + 1; k++; if (!s[v]) { s[v] = 1; o.push(v); } } return o; }
  function ex(t, f) { return { t: t, n: 9, g: function () { for (var i = 0; i < 60; i++) { var q = f(), o = q.slice(1).map(String); if (o.length === 4 && o.every(function (v, j) { return v && o.indexOf(v) === j; })) return q; } return q; } }; }   // retry until the four choices are all different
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
  SYL.course({ cls: 9, id: 'maths', ch: [
{
"n": 1,
"title": "Orienting Yourself: The Use of Coordinates",
"unit": "Ganita Manjari Part 1",
"x": [
coord,
dist9,
mid9
],
"c": [
[
"Two number lines",
"The **x-axis** (horizontal) and **y-axis** (vertical) meet at the **origin** O(0, 0). A point is written **(x, y)**: x is the **abscissa**, y the **ordinate**.",
"📍"
],
[
"Four quadrants",
"I (+, +), II (−, +), III (−, −), IV (+, −). Points on an axis lie in no quadrant: (5, 0) is on the x-axis, (0, −3) on the y-axis.",
"➕"
],
[
"Distance",
"Distance between (x₁, y₁) and (x₂, y₂) = **√[(x₂ − x₁)² + (y₂ − y₁)²]**: it is Baudhayana–Pythagoras on the grid. From (1, 2) to (4, 6): √(9 + 16) = **5**.",
"📏"
],
[
"Midpoint",
"The midpoint of two points is **((x₁ + x₂)/2, (y₁ + y₂)/2)**. Midpoint of (2, 4) and (6, 8) is (4, 6).",
"🎯"
],
[
"Descartes",
"The idea of coordinates is credited to **René Descartes**; that is why they are called **Cartesian** coordinates. Maps, GPS and screens all use coordinates.",
"🗺️"
]
],
"f": [
[
"The point (0, 0) is called the ____.",
"origin",
"centre",
"axis",
"quadrant"
],
[
"The x-coordinate is also called the ____.",
"abscissa",
"ordinate",
"origin",
"radius"
],
[
"(−3, 5) lies in Quadrant ____.",
"II",
"I",
"III",
"IV"
],
[
"The distance between (0, 0) and (3, 4) is ____.",
"5",
"7",
"12",
"1"
],
[
"The midpoint of (2, 4) and (6, 8) is ____.",
"(4, 6)",
"(8, 12)",
"(2, 2)",
"(3, 4)"
]
],
"t": [
[
"(4, −2) lies in Quadrant IV.",
1
],
[
"(0, 7) lies in Quadrant I.",
0,
"It lies on the y-axis, in no quadrant."
],
[
"The y-coordinate of every point on the x-axis is 0.",
1
],
[
"(2, 3) and (3, 2) are the same point.",
0,
"Order matters: they are different points."
]
],
"m": [
[
"(+, +)",
"Quadrant I"
],
[
"(−, +)",
"Quadrant II"
],
[
"(−, −)",
"Quadrant III"
],
[
"(+, −)",
"Quadrant IV"
],
[
"(0, 0)",
"origin"
]
],
"d": [
[
"abscissa",
"x-coordinate of a point"
],
[
"ordinate",
"y-coordinate of a point"
],
[
"quadrant",
"one of four parts of the plane"
],
[
"origin",
"meeting point of the axes"
]
],
"q": [
[
"Which point is farthest from the origin?",
"(6, 8)",
"(3, 4)",
"(5, 0)",
"(0, 7)"
],
[
"A point is 3 units left of the y-axis and 2 units below the x-axis. Its coordinates?",
"(−3, −2)",
"(3, 2)",
"(−2, −3)",
"(3, −2)"
],
[
"Distance of the point (6, 8) from the origin?",
"10",
"14",
"7",
"12"
],
[
"Midpoint of (2, 4) and (6, 8)?",
"(4, 6)",
"(8, 12)",
"(2, 2)",
"(3, 4)"
],
[
"The point (−3, 5) lies in which quadrant?",
"Quadrant II",
"Quadrant I",
"Quadrant III",
"Quadrant IV"
],
[
"The point (0, −4) lies on the?",
"y-axis",
"x-axis",
"Quadrant IV",
"Origin"
],
[
"Distance between (1, 2) and (4, 6)?",
"5",
"7",
"25",
"3"
]
],
"s": {
"q": "Where does the point lie?",
"bins": [
"Quadrant I or II",
"Quadrant III or IV",
"On an axis"
],
"items": [
[
"(2, 5)",
0
],
[
"(−4, 1)",
0
],
[
"(−3, −3)",
1
],
[
"(6, −2)",
1
],
[
"(0, 4)",
2
],
[
"(−7, 0)",
2
]
]
},
"h": [
[
"Classroom grid",
"🪑",
"Find your coordinates.",
[
"Take the front-left corner of your room as the origin.",
"Rows are y, columns are x.",
"Write the coordinates of your seat and a friend’s.",
"Find the distance between them in seat units."
]
]
]
},
{
"n": 2,
"title": "Introduction to Linear Polynomials",
"unit": "Ganita Manjari Part 1",
"x": [
lpoly,
alg
],
"c": [
[
"Polynomials",
"A **polynomial** has terms with whole-number powers of a variable: 3x² + 2x − 5. The highest power is the **degree**.",
"🔤"
],
[
"Linear polynomials",
"A **linear polynomial** has degree 1: **ax + b** with a ≠ 0, like 2x + 3. Its graph is a **straight line**.",
"📊"
],
[
"Value of a polynomial",
"To find **p(a)**, put x = a. If p(x) = 3x − 2, then p(4) = 12 − 2 = **10**.",
"🧮"
],
[
"Zero of a polynomial",
"A **zero** is the value of x that makes p(x) = 0. The zero of ax + b is **x = −b/a**. For 2x − 6, the zero is 3.",
"🔢"
],
[
"In daily life",
"A taxi fare of ₹50 plus ₹12 per km is **12x + 50**: a linear polynomial in kilometres x.",
"🚕"
]
],
"f": [
[
"The degree of 5x + 7 is ____.",
"1",
"0",
"5",
"7"
],
[
"If p(x) = 2x + 1, p(3) = ____.",
"7",
"6",
"5",
"9"
],
[
"The zero of x − 4 is ____.",
"4",
"−4",
"0",
"1"
],
[
"The zero of ax + b is x = ____.",
"−b/a",
"b/a",
"a/b",
"−a/b"
],
[
"A linear polynomial’s graph is a straight ____.",
"line",
"circle",
"curve",
"dot"
]
],
"t": [
[
"3x² + 1 is a linear polynomial.",
0,
"Its degree is 2, so it is quadratic."
],
[
"Every linear polynomial has exactly one zero.",
1
],
[
"p(0) for 4x + 9 is 9.",
1
],
[
"7 is a polynomial of degree 0.",
1
]
],
"m": [
[
"5",
"degree 0"
],
[
"2x + 3",
"linear"
],
[
"x² + 1",
"quadratic"
],
[
"x³ − x",
"cubic"
],
[
"zero of 3x − 9",
"x = 3"
]
],
"d": [
[
"polynomial",
"an expression with whole-number powers of a variable"
],
[
"degree",
"the highest power of the variable"
],
[
"zero of a polynomial",
"a value of x that makes it 0"
],
[
"coefficient",
"the number multiplying a variable"
]
],
"q": [
[
"A plumber charges ₹200 plus ₹150 per hour. Which polynomial gives the charge for x hours?",
"150x + 200",
"200x + 150",
"350x",
"150 + 200"
],
[
"The zero of 2x − 6 is?",
"3",
"−3",
"6",
"2"
],
[
"Value of 3x + 4 at x = 2?",
"10",
"9",
"14",
"7"
],
[
"Which is a linear polynomial?",
"5x − 1",
"x² + 1",
"1/x",
"x³"
],
[
"A taxi charges ₹50 plus ₹12 per km. Cost for 10 km?",
"₹170",
"₹120",
"₹620",
"₹62"
],
[
"The degree of 7x + 3 is?",
"1",
"0",
"2",
"7"
]
],
"s": {
"q": "Linear or not linear?",
"bins": [
"Linear",
"Not linear"
],
"items": [
[
"3x + 1",
0
],
[
"7 − 2x",
0
],
[
"x/5 + 2",
0
],
[
"x² − 4",
1
],
[
"x³",
1
],
[
"5 (a constant)",
1
]
]
},
"h": [
[
"Mobile plan polynomial",
"📱",
"Model a real price.",
[
"Find a plan: fixed charge + charge per GB.",
"Write it as ax + b.",
"Find the bill for 2, 5 and 10 GB.",
"Plot the points; do they make a line?"
]
]
]
},
{
"n": 3,
"title": "The World of Numbers",
"unit": "Ganita Manjari Part 1",
"x": [
irr,
rec9,
expo9
],
"c": [
[
"Number families",
"**Natural** (1, 2, 3…) ⊂ **whole** (0, 1, 2…) ⊂ **integers** (… −1, 0, 1 …) ⊂ **rational** (p/q, q ≠ 0) ⊂ **real numbers**.",
"🔢"
],
[
"Irrational numbers",
"A number that cannot be written as p/q is **irrational**: √2, √3, π. Its decimal **never ends and never repeats**. The Pythagoreans first found √2 is irrational.",
"🔢"
],
[
"Decimals",
"A rational number’s decimal either **terminates** (3/8 = 0.375) or **repeats** (1/3 = 0.333…, 1/7 = 0.142857…). To change 0.777… into p/q: x = 0.777…, 10x − x = 7, so x = **7/9**.",
"🔁"
],
[
"Real number line",
"Every real number has a point on the number line, and every point is a real number. √2 can be marked using a right triangle with legs 1 and 1.",
"📏"
],
[
"Laws of exponents",
"aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1. Fractional powers: a^(1/n) is the n-th root: **8^(1/3) = 2**, **27^(2/3) = 9**.",
"⚡"
]
],
"f": [
[
"√2 is an ____ number.",
"irrational",
"integer",
"whole",
"natural"
],
[
"0.333… = ____.",
"1/3",
"3/10",
"3/100",
"1/30"
],
[
"A rational number’s decimal either terminates or ____.",
"repeats",
"never repeats",
"is zero",
"is negative"
],
[
"8^(1/3) = ____.",
"2",
"4",
"8/3",
"24"
],
[
"a⁰ = ____ (a ≠ 0).",
"1",
"0",
"a",
"undefined"
]
],
"t": [
[
"π is irrational.",
1
],
[
"Every integer is a rational number.",
1
],
[
"0.101001000100001… is rational.",
0,
"It never ends and has no repeating block, so it is irrational."
],
[
"The sum of two irrational numbers is always irrational.",
0,
"√2 + (−√2) = 0, which is rational."
],
[
"22/7 is exactly equal to π.",
0,
"22/7 is only an approximation of π."
]
],
"m": [
[
"0.375",
"terminating"
],
[
"0.1666…",
"repeating"
],
[
"√3",
"irrational"
],
[
"−7",
"integer"
],
[
"27^(1/3)",
"3"
]
],
"d": [
[
"rational number",
"a number that can be written as p/q with q ≠ 0"
],
[
"irrational number",
"a number that cannot be written as p/q"
],
[
"real numbers",
"all rational and irrational numbers"
],
[
"terminating decimal",
"a decimal that ends"
]
],
"q": [
[
"Which is irrational?",
"√5",
"√25",
"0.25",
"4/7"
],
[
"Simplify 2³ × 2⁴.",
"2⁷",
"2¹²",
"4⁷",
"2¹"
],
[
"√2 is a/an?",
"Irrational number",
"Rational number",
"Integer",
"Natural number"
],
[
"0.333… written as p/q is?",
"1/3",
"3/10",
"1/30",
"33/10"
],
[
"(5²)³ = ?",
"5⁶",
"5⁵",
"5⁹",
"10³"
],
[
"Which decimal is non-terminating and repeating?",
"0.1666…",
"0.25",
"0.5",
"0.125"
],
[
"A rational number between 1/2 and 1 is?",
"3/4",
"1/4",
"5/4",
"3/2"
],
[
"8^(1/3) = ?",
"2",
"4",
"8/3",
"24"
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
"3/4",
0
],
[
"−2",
0
],
[
"0.666…",
0
],
[
"√49",
0
],
[
"√2",
1
],
[
"π",
1
],
[
"√7",
1
],
[
"3 + √5",
1
]
]
},
"h": [
[
"Spiral of roots",
"🌀",
"Draw √2, √3, √4…",
[
"Draw a 1 cm right-angled triangle with legs 1 and 1.",
"On the hypotenuse (√2) draw another 1 cm leg at a right angle.",
"Keep going to get √3, √4, √5…",
"Measure each hypotenuse and compare with a calculator."
]
]
]
},
{
"n": 4,
"title": "Exploring Algebraic Identities",
"unit": "Ganita Manjari Part 1",
"x": [
ident,
idv9,
mental
],
"c": [
[
"What an identity is",
"An **identity** is true for **every** value of the variables, unlike an equation which is true only for some values.",
"⚖️"
],
[
"Square identities",
"**(a + b)² = a² + 2ab + b²**; **(a − b)² = a² − 2ab + b²**; **a² − b² = (a + b)(a − b)**. 99² = (100 − 1)² = 10000 − 200 + 1 = **9801**.",
"🟦"
],
[
"Product and three terms",
"**(x + a)(x + b) = x² + (a + b)x + ab**. **(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca**.",
"✖️"
],
[
"Cube identities",
"**(a + b)³ = a³ + b³ + 3ab(a + b)**; **(a − b)³ = a³ − b³ − 3ab(a − b)**; **a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)**. If a + b + c = 0, then a³ + b³ + c³ = 3abc.",
"🧊"
],
[
"Factorising",
"Identities help **factorise**: x² − 9 = (x + 3)(x − 3); x² + 6x + 9 = (x + 3)².",
"🔍"
]
],
"f": [
[
"(a + b)² = a² + ____ + b².",
"2ab",
"ab",
"a + b",
"4ab"
],
[
"a² − b² = (a + b)(____).",
"a − b",
"a + b",
"b − a",
"ab"
],
[
"99² = ____.",
"9801",
"9081",
"9999",
"9810"
],
[
"(x + 2)(x + 3) = x² + 5x + ____.",
"6",
"5",
"1",
"9"
],
[
"x² − 25 = (x + 5)(x ____ 5).",
"−",
"+",
"×",
"÷"
]
],
"t": [
[
"An identity is true for all values of its variables.",
1
],
[
"(a + b)² = a² + b².",
0,
"The 2ab term is missing."
],
[
"If a + b + c = 0, then a³ + b³ + c³ = 3abc.",
1
],
[
"104 × 96 = 100² − 4².",
1
]
],
"m": [
[
"(a + b)²",
"a² + 2ab + b²"
],
[
"(a − b)²",
"a² − 2ab + b²"
],
[
"a² − b²",
"(a + b)(a − b)"
],
[
"(a + b)³",
"a³ + b³ + 3ab(a + b)"
],
[
"x² + 6x + 9",
"(x + 3)²"
]
],
"d": [
[
"identity",
"an equality true for all values"
],
[
"factorise",
"write as a product of factors"
],
[
"expand",
"multiply out brackets"
],
[
"term",
"a part of an expression joined by + or −"
]
],
"q": [
[
"Find 103 × 97 using an identity.",
"9991",
"10000",
"9900",
"10009"
],
[
"If x + y = 10 and xy = 21, find x² + y².",
"58",
"100",
"79",
"121"
],
[
"(a + b)² = ?",
"a² + 2ab + b²",
"a² + b²",
"a² − 2ab + b²",
"2a + 2b"
],
[
"Using an identity, 99² = ?",
"9801",
"9811",
"9999",
"9081"
],
[
"Factorise x² − 9.",
"(x − 3)(x + 3)",
"(x − 9)(x + 1)",
"(x − 3)²",
"x(x − 9)"
],
[
"(x + 2)(x + 3) = ?",
"x² + 5x + 6",
"x² + 6x + 5",
"x² + 6",
"x² + 5x + 5"
],
[
"If a + b + c = 0, then a³ + b³ + c³ = ?",
"3abc",
"0",
"abc",
"a + b + c"
]
],
"s": {
"q": "Identity or equation?",
"bins": [
"Identity (always true)",
"Equation (true for some x)"
],
"items": [
[
"(x + 1)² = x² + 2x + 1",
0
],
[
"x² − 1 = (x + 1)(x − 1)",
0
],
[
"2(x + 3) = 2x + 6",
0
],
[
"2x + 3 = 11",
1
],
[
"x² = 16",
1
],
[
"3x = x + 8",
1
]
]
},
"h": [
[
"Paper proof",
"✂️",
"See (a + b)².",
[
"Cut a square of side a + b (say 7 cm = 4 + 3).",
"Draw lines to split it into a², b² and two a × b rectangles.",
"Cut and label the pieces.",
"Check that the areas add up to (a + b)²."
]
]
]
},
{
"n": 5,
"title": "I’m Up and Down, and Round and Round",
"unit": "Ganita Manjari Part 1",
"x": [
circ9,
circ
],
"c": [
[
"Circle words",
"**Centre**, **radius**, **diameter** (= 2r), **chord** (joins two points on the circle; the diameter is the longest chord), **arc**, **segment** and **sector**.",
"⭕"
],
[
"Chord facts",
"The perpendicular from the centre to a chord **bisects** the chord. **Equal chords** are equally far from the centre. A chord 8 cm long in a circle of radius 5 cm is 3 cm from the centre (3-4-5).",
"📏"
],
[
"Circles through points",
"Exactly **one** circle passes through three points that are not on a line. Its centre is where the **perpendicular bisectors** of the chords meet: the **circumcentre**.",
"🎯"
],
[
"Angles in circles",
"The angle an arc makes at the centre is **double** the angle at any point on the rest of the circle. The angle in a **semicircle** is **90°**. Angles in the same segment are equal.",
"📏"
],
[
"Cyclic quadrilaterals",
"A quadrilateral with all four corners on a circle is **cyclic**; its **opposite angles add up to 180°**. Wheels, Ferris wheels and the swing of a pendulum show circular motion.",
"🎡"
]
],
"f": [
[
"The longest chord of a circle is the ____.",
"diameter",
"radius",
"arc",
"tangent"
],
[
"The angle in a semicircle is ____.",
"90°",
"180°",
"60°",
"45°"
],
[
"Opposite angles of a cyclic quadrilateral add up to ____.",
"180°",
"90°",
"360°",
"270°"
],
[
"The perpendicular from the centre to a chord ____ it.",
"bisects",
"doubles",
"touches",
"hides"
],
[
"Through 3 non-collinear points we can draw ____ circle(s).",
"exactly one",
"no",
"two",
"infinitely many"
]
],
"t": [
[
"Equal chords are equidistant from the centre.",
1
],
[
"The angle at the centre is half the angle on the circle.",
0,
"The angle at the centre is double."
],
[
"Every chord passes through the centre.",
0,
"Only diameters do."
],
[
"Angles in the same segment are equal.",
1
]
],
"m": [
[
"diameter",
"longest chord"
],
[
"arc",
"part of the circle"
],
[
"sector",
"region between two radii and an arc"
],
[
"circumcentre",
"meeting point of perpendicular bisectors"
],
[
"cyclic quadrilateral",
"corners on a circle"
]
],
"d": [
[
"chord",
"a segment joining two points on a circle"
],
[
"radius",
"distance from centre to circle"
],
[
"segment",
"region between a chord and an arc"
],
[
"concentric circles",
"circles with the same centre"
]
],
"q": [
[
"A chord of 24 cm is 5 cm from the centre. The radius?",
"13 cm",
"12 cm",
"17 cm",
"29 cm"
],
[
"In a cyclic quadrilateral, ∠A = 70°. ∠C = ?",
"110°",
"70°",
"90°",
"20°"
],
[
"The angle in a semicircle is?",
"90°",
"180°",
"60°",
"45°"
],
[
"The angle an arc makes at the centre is ____ the angle at the circle.",
"Twice",
"Half",
"Equal to",
"Three times"
],
[
"Equal chords of a circle are ____ from the centre.",
"Equidistant",
"At different distances",
"Always touching it",
"Never measurable"
],
[
"The perpendicular from the centre to a chord?",
"Bisects the chord",
"Doubles the chord",
"Is always the radius",
"Touches the circle"
],
[
"Radius 13 cm, chord 24 cm. Distance of chord from centre?",
"5 cm",
"12 cm",
"11 cm",
"7 cm"
]
],
"o": [
{
"q": "Order to find the centre of a circle from three points",
"items": [
"📍 Mark three points A, B, C",
"📏 Join AB and BC",
"✏️ Draw perpendicular bisectors of AB and BC",
"🎯 Their meeting point is the centre",
"⭕ Draw the circle through A, B, C"
]
}
],
"h": [
[
"Find the centre",
"🍽️",
"Use a plate.",
[
"Trace a plate on paper.",
"Draw two chords.",
"Draw the perpendicular bisector of each chord.",
"Where they meet is the centre — check with a ruler."
]
]
]
},
{
"n": 6,
"title": "Measuring Space: Perimeter and Area",
"unit": "Ganita Manjari Part 1",
"x": [
heron,
area8
],
"c": [
[
"Perimeter and area",
"**Perimeter** is the length around a figure (cm). **Area** is the surface inside it (sq cm). Rectangle: P = 2(l + b), A = l × b.",
"📏"
],
[
"Triangle area",
"A = **½ × base × height**. For a right triangle, the two legs are base and height.",
"🔺"
],
[
"Heron’s formula",
"When only the three sides a, b, c are known: **s = (a + b + c)/2**, **Area = √[s(s − a)(s − b)(s − c)]**. Sides 13, 14, 15: s = 21, area = √(21 × 8 × 7 × 6) = **84**.",
"🧮"
],
[
"Quadrilaterals",
"Split a quadrilateral into two triangles along a **diagonal** and add their areas. Parallelogram: base × height. Trapezium: ½ × (sum of parallel sides) × height.",
"🔺"
],
[
"Units",
"1 m² = **10,000 cm²**. 1 hectare = 10,000 m². In India land is also measured in local units like bigha and acre (1 acre ≈ 4047 m²).",
"🌾"
]
],
"f": [
[
"Semi-perimeter s of a triangle with sides 3, 4, 5 is ____.",
"6",
"12",
"5",
"7"
],
[
"Area of a 3-4-5 right triangle is ____ sq units.",
"6",
"12",
"10",
"7.5"
],
[
"Heron’s formula needs the three ____.",
"sides",
"angles",
"heights",
"medians"
],
[
"1 m² = ____ cm².",
"10,000",
"100",
"1,000",
"1,000,000"
],
[
"Area of a parallelogram = base × ____.",
"height",
"side",
"diagonal",
"perimeter"
]
],
"t": [
[
"Heron’s formula works for every triangle.",
1
],
[
"Two figures with the same perimeter always have the same area.",
0,
"A 1 × 9 rectangle and a 5 × 5 square both have perimeter 20 but different areas."
],
[
"A diagonal divides a quadrilateral into two triangles.",
1
],
[
"Area of an equilateral triangle of side a is (√3/4)a².",
1
]
],
"m": [
[
"rectangle",
"l × b"
],
[
"triangle",
"½ × b × h"
],
[
"trapezium",
"½ × (a + b) × h"
],
[
"Heron",
"√[s(s − a)(s − b)(s − c)]"
],
[
"parallelogram",
"b × h"
]
],
"d": [
[
"perimeter",
"length of the boundary"
],
[
"area",
"amount of surface enclosed"
],
[
"semi-perimeter",
"half the perimeter"
],
[
"hectare",
"10,000 square metres"
]
],
"q": [
[
"Area of a triangle with sides 5, 5 and 6 cm?",
"12 sq cm",
"15 sq cm",
"16 sq cm",
"30 sq cm"
],
[
"A square and a rectangle 8 × 2 have the same perimeter. Area of the square?",
"25 sq units",
"16 sq units",
"20 sq units",
"64 sq units"
],
[
"Area of a triangle with sides 3, 4 and 5 cm?",
"6 cm²",
"12 cm²",
"7.5 cm²",
"10 cm²"
],
[
"Semi-perimeter of a triangle with sides 7, 8 and 9 cm?",
"12 cm",
"24 cm",
"8 cm",
"16 cm"
],
[
"Area of an equilateral triangle of side 4 cm?",
"4√3 cm²",
"16 cm²",
"8√3 cm²",
"2√3 cm²"
],
[
"1 hectare = ?",
"10,000 m²",
"1,000 m²",
"100 m²",
"1,00,000 m²"
],
[
"Diagonal of a 12 cm × 5 cm rectangle?",
"13 cm",
"17 cm",
"7 cm",
"60 cm"
]
],
"o": [
{
"q": "Order the steps of Heron’s formula",
"items": [
"📏 Write the sides a, b, c",
"➕ Find s = (a + b + c)/2",
"➖ Find s − a, s − b, s − c",
"✖️ Multiply s(s − a)(s − b)(s − c)",
"√ Take the square root"
]
}
],
"h": [
[
"Room floor plan",
"🏠",
"Measure real space.",
[
"Measure your room’s length and breadth.",
"Find its perimeter and area.",
"How many 30 cm × 30 cm tiles cover it?",
"Find the cost at ₹60 per tile."
]
]
]
},
{
"n": 7,
"title": "The Mathematics of Maybe: Introduction to Probability",
"unit": "Ganita Manjari Part 1",
"x": [
prob9
],
"c": [
[
"Chance",
"Probability measures how likely an event is, from **0** (impossible) to **1** (certain). An event as likely as not has probability **½**.",
"🎲"
],
[
"Experimental probability",
"P(E) = number of times E happened ÷ total trials. Toss a coin 100 times and get 53 heads: P(head) ≈ 0.53.",
"📊"
],
[
"Theoretical probability",
"With equally likely outcomes, **P(E) = favourable outcomes ÷ total outcomes**. A die: P(even) = 3/6 = **½**.",
"🧮"
],
[
"Complement",
"**P(not E) = 1 − P(E)**. If P(rain) = 0.3, P(no rain) = 0.7.",
"🔁"
],
[
"Long run",
"As trials increase, experimental probability gets closer to theoretical probability. Weather forecasts, insurance and games use probability.",
"📊"
]
],
"f": [
[
"Probability of an impossible event is ____.",
"0",
"1",
"½",
"−1"
],
[
"Probability of a sure event is ____.",
"1",
"0",
"½",
"100"
],
[
"P(even number on a die) = ____.",
"1/2",
"1/3",
"1/6",
"2/3"
],
[
"P(not E) = 1 − ____.",
"P(E)",
"E",
"0",
"1"
],
[
"A card from a 52-card pack: P(an ace) = ____.",
"1/13",
"1/4",
"1/52",
"4/13"
]
],
"t": [
[
"Probability can be more than 1.",
0,
"It is always between 0 and 1."
],
[
"P(E) + P(not E) = 1.",
1
],
[
"Tossing a coin 10 times always gives exactly 5 heads.",
0,
"Results vary; only in the long run do they approach ½."
],
[
"P(head) for a fair coin is ½.",
1
]
],
"m": [
[
"0",
"impossible"
],
[
"1",
"certain"
],
[
"½",
"equally likely"
],
[
"1/6",
"a 4 on a die"
],
[
"1 − P(E)",
"P(not E)"
]
],
"d": [
[
"outcome",
"a possible result of an experiment"
],
[
"event",
"one or more outcomes"
],
[
"trial",
"one run of an experiment"
],
[
"probability",
"a number from 0 to 1 that measures chance"
]
],
"q": [
[
"A bag has 3 red and 5 blue balls. P(red)?",
"3/8",
"3/5",
"5/8",
"1/3"
],
[
"Which is more likely when a die is rolled?",
"A number less than 5",
"A 6",
"A 7",
"A 0"
],
[
"Probability of a head when a fair coin is tossed?",
"1/2",
"1",
"0",
"1/4"
],
[
"A die is rolled. P(even number)?",
"1/2",
"1/3",
"1/6",
"2/3"
],
[
"P(E) + P(not E) = ?",
"1",
"0",
"1/2",
"2"
],
[
"A coin shows heads 56 times in 100 tosses. Experimental P(head)?",
"0.56",
"0.44",
"0.5",
"56"
],
[
"The probability of an impossible event is?",
"0",
"1",
"1/2",
"−1"
]
],
"s": {
"q": "Impossible, uncertain or certain?",
"bins": [
"Impossible (0)",
"Between 0 and 1",
"Certain (1)"
],
"items": [
[
"rolling a 7 on a die",
0
],
[
"a month with 35 days",
0
],
[
"getting heads",
1
],
[
"rain tomorrow",
1
],
[
"the sun rising tomorrow",
2
],
[
"a die showing a number below 7",
2
]
]
},
"h": [
[
"Coin experiment",
"🪙",
"Test chance.",
[
"Toss a coin 20 times; record heads.",
"Do it again for a total of 100.",
"Find experimental P(head) after 20 and after 100.",
"Which is closer to ½?"
]
]
]
},
{
"n": 8,
"title": "Predicting What Comes Next: Exploring Sequences and Progressions",
"unit": "Ganita Manjari Part 1",
"x": [
ap9,
tri
],
"c": [
[
"Sequences",
"A **sequence** is an ordered list of numbers following a rule: 2, 4, 6, 8… Each number is a **term**.",
"🔢"
],
[
"Arithmetic progression",
"An **AP** adds the same **common difference d** each time: 3, 7, 11, 15 (d = 4). **n-th term = a + (n − 1)d**.",
"➕"
],
[
"Geometric progression",
"A **GP** multiplies by the same **ratio r**: 2, 6, 18, 54 (r = 3). Bacteria doubling and compound interest grow like a GP.",
"✖️"
],
[
"Famous patterns",
"**Fibonacci**-like numbers (1, 1, 2, 3, 5, 8…) were described earlier by Indian scholars **Pingala**, **Virahanka** and **Hemachandra** in poetry rhythms. Square numbers 1, 4, 9… and triangular numbers 1, 3, 6, 10…",
"🌻"
],
[
"Sum of an AP",
"Gauss’s trick: 1 + 2 + … + 100 = 50 × 101 = **5050**. Sum of first n terms = **n/2 × (first + last)**.",
"➕"
]
],
"f": [
[
"In 5, 9, 13, 17 the common difference is ____.",
"4",
"5",
"9",
"13"
],
[
"The next term of 2, 6, 18, 54 is ____.",
"162",
"72",
"108",
"58"
],
[
"The n-th term of an AP is a + (n − 1)____.",
"d",
"n",
"a",
"r"
],
[
"1 + 2 + 3 + … + 100 = ____.",
"5050",
"5000",
"10100",
"100"
],
[
"The next term of 1, 1, 2, 3, 5, 8 is ____.",
"13",
"11",
"10",
"16"
]
],
"t": [
[
"3, 6, 12, 24 is an AP.",
0,
"It multiplies by 2, so it is a GP."
],
[
"10, 7, 4, 1 is an AP with d = −3.",
1
],
[
"Virahanka described the 1, 2, 3, 5, 8 pattern.",
1
],
[
"Every sequence has a rule that can be found.",
0,
"Some lists, like random numbers, have no simple rule."
]
],
"m": [
[
"2, 5, 8, 11",
"AP, d = 3"
],
[
"3, 9, 27",
"GP, r = 3"
],
[
"1, 4, 9, 16",
"square numbers"
],
[
"1, 3, 6, 10",
"triangular numbers"
],
[
"1, 1, 2, 3, 5",
"Virahanka–Fibonacci"
]
],
"d": [
[
"sequence",
"an ordered list of numbers"
],
[
"common difference",
"fixed amount added in an AP"
],
[
"common ratio",
"fixed number multiplied in a GP"
],
[
"term",
"one number in a sequence"
]
],
"q": [
[
"The 10th term of 4, 7, 10, … is",
"31",
"34",
"30",
"40"
],
[
"Sum of 2 + 4 + 6 + … + 20?",
"110",
"100",
"120",
"220"
],
[
"Common difference of 5, 9, 13, …?",
"4",
"5",
"9",
"3"
],
[
"Next term of 3, 6, 12, 24, …?",
"48",
"36",
"30",
"27"
],
[
"Common ratio of 2, 6, 18, …?",
"3",
"4",
"2",
"6"
],
[
"Next term of 1, 1, 2, 3, 5, 8, …?",
"13",
"11",
"12",
"16"
],
[
"The nth term of an AP is?",
"a + (n − 1)d",
"a + nd",
"an + d",
"a(n − 1)"
],
[
"Sum of the first 10 natural numbers?",
"55",
"50",
"45",
"100"
]
],
"s": {
"q": "AP, GP or neither?",
"bins": [
"AP",
"GP",
"Neither"
],
"items": [
[
"1, 4, 7, 10",
0
],
[
"20, 15, 10, 5",
0
],
[
"2, 4, 8, 16",
1
],
[
"81, 27, 9, 3",
1
],
[
"1, 4, 9, 16",
2
],
[
"1, 1, 2, 3, 5",
2
]
]
},
"h": [
[
"Savings ladder",
"🪜",
"Make an AP.",
[
"Save ₹5 in week 1, ₹10 in week 2, ₹15 in week 3…",
"Write the terms for 10 weeks.",
"Find the total using n/2 × (first + last).",
"Check by adding them all."
]
]
]
},
{
"n": 9,
"title": "Propositions and their Converses",
"unit": "Ganita Manjari Part 2",
"x": [
conv9,
dsum
],
"c": [
[
"Propositions",
"A **proposition** is a statement that is either **true or false**, not both. “7 is prime” is a proposition; “Shut the door” is not.",
"💬"
],
[
"If–then statements",
"Many results read “**If P, then Q**”. P is the **hypothesis**, Q the **conclusion**. “If a number is divisible by 4, then it is even.”",
"➡️"
],
[
"Converse",
"Swap the parts: “**If Q, then P**”. The converse of a true statement may be **false**: “If a number is even, it is divisible by 4” fails for 6.",
"🔄"
],
[
"Counterexamples",
"One **counterexample** is enough to show a general statement is false. “All primes are odd” — **2** is a counterexample.",
"❌"
],
[
"Justification",
"To prove a statement true, we need reasoning that works for **all** cases, not just examples. The converse of Baudhayana–Pythagoras is true: if a² + b² = c², the triangle is right-angled.",
"✅"
]
],
"f": [
[
"A statement that is either true or false is a ____.",
"proposition",
"question",
"command",
"wish"
],
[
"Swapping the if-part and then-part gives the ____.",
"converse",
"counterexample",
"hypothesis",
"axiom"
],
[
"A counterexample to “all primes are odd” is ____.",
"2",
"3",
"9",
"1"
],
[
"In “If P, then Q”, P is the ____.",
"hypothesis",
"conclusion",
"converse",
"proof"
],
[
"One counterexample ____ a general statement.",
"disproves",
"proves",
"repeats",
"hides"
]
],
"t": [
[
"“Is it raining?” is a proposition.",
0,
"A question is neither true nor false."
],
[
"The converse of a true statement is always true.",
0,
"Example: even → divisible by 4 is false."
],
[
"Many examples that work do not prove a statement for all cases.",
1
],
[
"The converse of the Baudhayana–Pythagoras theorem is true.",
1
]
],
"m": [
[
"hypothesis",
"the if-part"
],
[
"conclusion",
"the then-part"
],
[
"converse",
"if Q then P"
],
[
"counterexample",
"a case that breaks a claim"
],
[
"proof",
"reasoning for all cases"
]
],
"d": [
[
"proposition",
"a statement that is true or false"
],
[
"converse",
"the statement with if and then parts swapped"
],
[
"counterexample",
"an example that shows a claim is false"
],
[
"theorem",
"a statement proved to be true"
]
],
"q": [
[
"Statement: “If a shape is a square, it has four sides.” Its converse?",
"If a shape has four sides, it is a square",
"If a shape is not a square, it has no sides",
"Squares have four sides",
"A square is a rectangle"
],
[
"Is the converse in the last question true?",
"No: a rectangle has four sides but may not be a square",
"Yes, always",
"Yes, for triangles",
"No: squares have five sides"
],
[
"Which is a proposition?",
"“7 is a prime number.”",
"“Close the door.”",
"“What time is it?”",
"“Wow!”"
],
[
"The converse of “If p, then q” is?",
"If q, then p",
"If not p, then not q",
"p and q",
"Only q"
],
[
"One counterexample is enough to show a statement is?",
"False",
"True",
"A theorem",
"A definition"
],
[
"“All prime numbers are odd.” A counterexample?",
"2",
"3",
"9",
"15"
],
[
"Converse of “If it rains, the ground gets wet.”",
"If the ground gets wet, it has rained.",
"If it does not rain, the ground is dry.",
"It rains and the ground is wet.",
"The ground is never wet."
]
],
"s": {
"q": "Proposition or not?",
"bins": [
"Proposition",
"Not a proposition"
],
"items": [
[
"12 is divisible by 5",
0
],
[
"Delhi is in India",
0
],
[
"2 + 2 = 5",
0
],
[
"Please sit down",
1
],
[
"What time is it?",
1
],
[
"How beautiful!",
1
]
]
},
"h": [
[
"Claim hunter",
"🕵️",
"Test claims.",
[
"Write 5 “all” claims (e.g. all birds can fly).",
"Try to find a counterexample for each.",
"Mark them true or false.",
"Write the converse of two of them and test those too."
]
]
]
},
{
"n": 10,
"title": "How Quantities Combine: Understanding Data",
"unit": "Ganita Manjari Part 2",
"x": [
med,
mean,
stat9
],
"c": [
[
"Collecting data",
"**Primary data** is collected by you (a survey); **secondary data** comes from others (census, websites). Raw data is organised into a **frequency table**.",
"📋"
],
[
"Graphs",
"**Bar graphs** compare categories; **histograms** show grouped continuous data with touching bars; **frequency polygons** join midpoints of bar tops.",
"📊"
],
[
"Averages",
"**Mean** = sum ÷ number of values. **Median** = middle value of sorted data. **Mode** = most frequent value. **Range** = largest − smallest.",
"⚖️"
],
[
"Combining groups",
"Mean of two groups together = (total of group 1 + total of group 2) ÷ (n₁ + n₂), not the average of the two means unless the groups are the same size.",
"🔗"
],
[
"Reading data wisely",
"Check the source, the scale on the axes and the sample size. An outlier can pull the mean, but the median stays steady.",
"🔍"
]
],
"f": [
[
"The most frequent value is the ____.",
"mode",
"mean",
"median",
"range"
],
[
"The middle value of sorted data is the ____.",
"median",
"mode",
"mean",
"total"
],
[
"Mean of 2, 4, 6, 8 is ____.",
"5",
"4",
"6",
"20"
],
[
"Range of 3, 9, 15, 4 is ____.",
"12",
"15",
"3",
"31"
],
[
"A histogram has bars that ____.",
"touch",
"have gaps",
"are round",
"are dotted"
]
],
"t": [
[
"Census data is secondary data for a student.",
1
],
[
"One very large value can change the mean a lot.",
1
],
[
"The median can be found without sorting.",
0,
"Data must be put in order first."
],
[
"A bar graph can show favourite fruits of a class.",
1
]
],
"m": [
[
"mean",
"sum ÷ count"
],
[
"median",
"middle value"
],
[
"mode",
"most frequent"
],
[
"range",
"largest − smallest"
],
[
"histogram",
"grouped continuous data"
]
],
"d": [
[
"data",
"facts or numbers collected for study"
],
[
"frequency",
"how many times a value occurs"
],
[
"class interval",
"a group like 10–20 in a table"
],
[
"outlier",
"a value far from the rest"
]
],
"q": [
[
"Group A: 10 students, mean 60. Group B: 30 students, mean 80. Mean of all 40?",
"75",
"70",
"80",
"140"
],
[
"Which average is best for “most common shoe size”?",
"Mode",
"Mean",
"Range",
"Total"
],
[
"Mean of 2, 4, 6, 8, 10?",
"6",
"5",
"30",
"8"
],
[
"Median of 3, 7, 9, 11, 15?",
"9",
"7",
"11",
"8"
],
[
"Mode of 2, 3, 3, 5, 3, 6?",
"3",
"2",
"5",
"6"
],
[
"Which graph best shows how temperature changes over a week?",
"Line graph",
"Pie chart",
"Pictograph",
"Venn diagram"
],
[
"The mean of 5 numbers is 20. Their total?",
"100",
"25",
"4",
"15"
]
],
"o": [
{
"q": "Order the steps of a data project",
"items": [
"❓ Ask a question",
"📝 Collect data",
"📋 Make a frequency table",
"📊 Draw a graph",
"⚖️ Find mean, median, mode",
"💬 Draw conclusions"
]
}
],
"h": [
[
"Family survey",
"👪",
"Use real data.",
[
"Ask 20 people how many hours they sleep.",
"Make a frequency table.",
"Draw a bar graph.",
"Find the mean, median and mode."
]
]
]
},
{
"n": 11,
"title": "The World of Algorithms",
"unit": "Ganita Manjari Part 2",
"x": [
euc9,
bin9,
hcf
],
"c": [
[
"What an algorithm is",
"An **algorithm** is a finite list of clear steps that solves a problem: a recipe, long division or directions to a place.",
"📜"
],
[
"Euclid’s algorithm",
"To find HCF(a, b): divide a by b, replace (a, b) by (b, remainder), repeat until the remainder is **0**; the last divisor is the HCF. HCF(84, 36): 84 = 2×36 + 12, 36 = 3×12 + 0 → **12**.",
"➗"
],
[
"Searching and sorting",
"**Linear search** checks items one by one. **Binary search** halves a sorted list each step: 1024 items need at most **10** steps. Sorting puts items in order (e.g. bubble sort).",
"🔍"
],
[
"Binary numbers",
"Computers use base 2. 13 = 8 + 4 + 1 = **1101₂**. Pingala used a binary-like system for poetic metres over 2000 years ago.",
"💻"
],
[
"Good algorithms",
"A good algorithm is **correct**, **finite**, **clear** and **efficient** (uses few steps). Flowcharts help show the steps.",
"✅"
]
],
"f": [
[
"A finite list of clear steps is an ____.",
"algorithm",
"axiom",
"equation",
"estimate"
],
[
"Euclid’s algorithm finds the ____.",
"HCF",
"LCM",
"square root",
"mean"
],
[
"13 in binary is ____.",
"1101",
"1011",
"1110",
"111"
],
[
"Binary search needs a ____ list.",
"sorted",
"long",
"random",
"short"
],
[
"In Euclid’s algorithm we stop when the remainder is ____.",
"0",
"1",
"the divisor",
"even"
]
],
"t": [
[
"An algorithm must end after a finite number of steps.",
1
],
[
"Binary search works on an unsorted list.",
0,
"The list must be sorted."
],
[
"Pingala used binary-like patterns for poetry.",
1
],
[
"Linear search is always faster than binary search.",
0,
"On long sorted lists binary search is much faster."
]
],
"m": [
[
"Euclid",
"HCF by repeated division"
],
[
"binary search",
"halve each step"
],
[
"linear search",
"check one by one"
],
[
"flowchart",
"diagram of steps"
],
[
"base 2",
"binary"
]
],
"d": [
[
"algorithm",
"a finite set of clear steps to solve a problem"
],
[
"flowchart",
"a diagram showing steps of an algorithm"
],
[
"iteration",
"repeating a step"
],
[
"efficiency",
"how few steps an algorithm needs"
]
],
"q": [
[
"HCF(48, 18) by Euclid’s algorithm?",
"6",
"12",
"3",
"18"
],
[
"A sorted list has 64 names. At most how many binary-search steps?",
"6",
"32",
"64",
"8"
],
[
"5 in binary is?",
"101",
"110",
"111",
"100"
],
[
"Binary 1101 in decimal is?",
"13",
"11",
"12",
"14"
],
[
"HCF(36, 24)?",
"12",
"6",
"72",
"24"
],
[
"Linear search in 50 names: most comparisons needed?",
"50",
"25",
"6",
"1"
],
[
"A good algorithm must?",
"Finish in a finite number of clear steps",
"Run forever",
"Be written in English",
"Need a computer"
]
],
"o": [
{
"q": "Order the steps of Euclid’s algorithm for HCF(60, 24)",
"items": [
"➗ 60 = 2 × 24 + 12",
"🔁 Now use 24 and 12",
"➗ 24 = 2 × 12 + 0",
"🛑 Remainder 0: stop",
"✅ HCF = 12"
]
}
],
"h": [
[
"Guess my number",
"🤔",
"Play binary search.",
[
"Ask a friend to think of a number from 1 to 100.",
"Always guess the middle of what is left; they say higher or lower.",
"Count your guesses.",
"Can you always do it in 7 or fewer? Why?"
]
]
]
},
{
"n": 12,
"title": "Quadrilaterals",
"unit": "Ganita Manjari Part 2",
"x": [
quad9,
quad
],
"c": [
[
"Angle sum",
"The angles of any quadrilateral add up to **360°** (two triangles).",
"🔺"
],
[
"Parallelogram facts",
"Opposite sides are equal and parallel, opposite angles are equal, **adjacent angles add to 180°**, and the **diagonals bisect each other**.",
"📏"
],
[
"Special parallelograms",
"**Rectangle**: all angles 90°, equal diagonals. **Rhombus**: all sides equal, diagonals meet at **90°**. **Square**: both. Area of a rhombus = **½ × d₁ × d₂**.",
"🟦"
],
[
"Mid-point theorem",
"The segment joining the **midpoints of two sides** of a triangle is **parallel** to the third side and **half** of it. Its converse is also true.",
"📏"
],
[
"Tests",
"A quadrilateral is a parallelogram if: both pairs of opposite sides are equal, or one pair is equal and parallel, or its diagonals bisect each other.",
"✅"
]
],
"f": [
[
"The angles of a quadrilateral add up to ____.",
"360°",
"180°",
"270°",
"90°"
],
[
"Adjacent angles of a parallelogram add up to ____.",
"180°",
"90°",
"360°",
"120°"
],
[
"The diagonals of a rhombus meet at ____.",
"90°",
"60°",
"45°",
"180°"
],
[
"The mid-point segment is ____ the third side.",
"half",
"twice",
"equal to",
"a third of"
],
[
"Area of a rhombus = ½ × d₁ × ____.",
"d₂",
"side",
"height",
"d₁"
]
],
"t": [
[
"Every square is a rhombus.",
1
],
[
"Every rhombus is a square.",
0,
"A rhombus need not have right angles."
],
[
"The diagonals of a rectangle are equal.",
1
],
[
"A trapezium has two pairs of parallel sides.",
0,
"It has (at least) one pair of parallel sides."
],
[
"Diagonals of a parallelogram bisect each other.",
1
]
],
"m": [
[
"rectangle",
"equal diagonals"
],
[
"rhombus",
"all sides equal"
],
[
"square",
"equal sides and right angles"
],
[
"trapezium",
"one pair of parallel sides"
],
[
"kite",
"two pairs of equal adjacent sides"
]
],
"d": [
[
"parallelogram",
"quadrilateral with both pairs of opposite sides parallel"
],
[
"rhombus",
"parallelogram with all sides equal"
],
[
"diagonal",
"segment joining opposite corners"
],
[
"bisect",
"cut into two equal parts"
]
],
"q": [
[
"In a parallelogram, one angle is 65°. The others?",
"115°, 65°, 115°",
"65°, 65°, 65°",
"25°, 65°, 25°",
"90°, 90°, 115°"
],
[
"Three angles of a quadrilateral are 80°, 95°, 105°. The fourth?",
"80°",
"90°",
"100°",
"70°"
],
[
"Sum of the angles of a quadrilateral?",
"360°",
"180°",
"540°",
"90°"
],
[
"The diagonals of a rhombus?",
"Bisect each other at right angles",
"Are always equal",
"Never meet",
"Are parallel"
],
[
"Mid-point theorem: the segment joining mid-points of two sides is ____ the third side.",
"Parallel to and half of",
"Equal to",
"Double",
"Perpendicular to"
],
[
"Opposite angles of a parallelogram are?",
"Equal",
"Always 90°",
"Always unequal",
"Always 180°"
],
[
"The diagonals of a rectangle are?",
"Equal and bisect each other",
"Unequal",
"Perpendicular always",
"Parallel"
]
],
"s": {
"q": "Always a parallelogram?",
"bins": [
"Always",
"Not always"
],
"items": [
[
"rectangle",
0
],
[
"rhombus",
0
],
[
"square",
0
],
[
"trapezium",
1
],
[
"kite",
1
],
[
"any quadrilateral",
1
]
]
},
"h": [
[
"Straw shapes",
"🥤",
"Test properties.",
[
"Make a quadrilateral from 4 straws joined with thread.",
"Push it to change its angles.",
"Which shapes can you make with 4 equal straws?",
"Measure the diagonals each time."
]
]
]
},
{
"n": 13,
"title": "Two Variables, One Line",
"unit": "Ganita Manjari Part 2",
"x": [
lin2,
lin
],
"c": [
[
"Equations in two variables",
"**ax + by + c = 0** (a, b not both 0) is a linear equation in two variables: 2x + 3y = 12.",
"✏️"
],
[
"Solutions",
"A **solution** is a pair (x, y) that makes it true. 2x + 3y = 12 has (0, 4), (6, 0), (3, 2)… — **infinitely many** solutions.",
"🔢"
],
[
"Graph is a line",
"Plot two or three solutions and join them: every point on that **straight line** is a solution, and every solution lies on it.",
"📊"
],
[
"Special lines",
"**x = a** is a line parallel to the y-axis; **y = b** is parallel to the x-axis. **y = mx** passes through the origin.",
"➖"
],
[
"Real life",
"Cost of x pens at ₹5 and y pencils at ₹2 totalling ₹30: **5x + 2y = 30**. Temperature: **F = 9C/5 + 32**.",
"🌡️"
]
],
"f": [
[
"A linear equation in two variables has ____ solutions.",
"infinitely many",
"exactly one",
"no",
"two"
],
[
"The graph of a linear equation is a ____.",
"straight line",
"circle",
"parabola",
"point"
],
[
"(0, 4) is a solution of 2x + 3y = ____.",
"12",
"8",
"4",
"6"
],
[
"y = 3 is parallel to the ____-axis.",
"x",
"y",
"z",
"no"
],
[
"If x = 2 in y = 3x + 1, y = ____.",
"7",
"6",
"5",
"9"
]
],
"t": [
[
"(3, 2) is a solution of 2x + 3y = 12.",
1
],
[
"x = 5 is a line parallel to the x-axis.",
0,
"It is parallel to the y-axis."
],
[
"y = 2x passes through the origin.",
1
],
[
"A linear equation in two variables has exactly one solution.",
0,
"It has infinitely many."
]
],
"m": [
[
"x = 4",
"parallel to y-axis"
],
[
"y = −2",
"parallel to x-axis"
],
[
"y = 5x",
"through the origin"
],
[
"2x + y = 6",
"cuts y-axis at (0, 6)"
],
[
"F = 9C/5 + 32",
"temperature line"
]
],
"d": [
[
"solution",
"pair of values that satisfies an equation"
],
[
"linear equation",
"equation whose graph is a straight line"
],
[
"intercept",
"where a line cuts an axis"
],
[
"variable",
"a symbol for a quantity that can change"
]
],
"q": [
[
"Where does x + 2y = 8 cut the x-axis?",
"(8, 0)",
"(0, 4)",
"(4, 0)",
"(0, 8)"
],
[
"Water boils at 100 °C. In °F, using F = 9C/5 + 32?",
"212",
"180",
"132",
"100"
],
[
"Which point lies on x + y = 5?",
"(2, 3)",
"(1, 3)",
"(5, 1)",
"(0, 4)"
],
[
"How many solutions does 2x + y = 7 have?",
"Infinitely many",
"Exactly one",
"Two",
"None"
],
[
"The graph of y = 3 is a line?",
"Parallel to the x-axis",
"Parallel to the y-axis",
"Through the origin",
"That is curved"
],
[
"Where does x + 2y = 8 cut the y-axis?",
"(0, 4)",
"(4, 0)",
"(8, 0)",
"(0, 8)"
],
[
"The line y = 2x always passes through?",
"The origin",
"(0, 2)",
"(2, 0)",
"(1, 1)"
]
],
"o": [
{
"q": "Order the steps to draw 2x + y = 6",
"items": [
"✏️ Write y = 6 − 2x",
"🔢 Find points: (0, 6), (1, 4), (3, 0)",
"📍 Plot them",
"📏 Join with a ruler",
"✅ Check another point lies on it"
]
}
],
"h": [
[
"Taxi line",
"🚕",
"Graph a real rule.",
[
"A taxi charges ₹30 plus ₹15 per km: y = 15x + 30.",
"Find y for x = 0, 2, 4, 6.",
"Plot the points on graph paper.",
"Do they lie on one line? Read the fare for 5 km."
]
]
]
},
{
"n": 14,
"title": "Math of Space: Surface Area and Volume",
"unit": "Ganita Manjari Part 2",
"x": [
sav9,
sol3
],
"c": [
[
"Cube and cuboid",
"Cuboid: **TSA = 2(lb + bh + hl)**, **V = lbh**. Cube: **TSA = 6a²**, **V = a³**.",
"📦"
],
[
"Cylinder",
"Curved surface area = **2πrh**; total = **2πr(r + h)**; volume = **πr²h**. A water tank or a pipe is a cylinder.",
"🥫"
],
[
"Cone",
"Slant height **l = √(r² + h²)**. Curved surface area = **πrl**; volume = **⅓πr²h** — one-third of a cylinder with the same base and height.",
"🍦"
],
[
"Sphere and hemisphere",
"Sphere: **SA = 4πr²**, **V = (4/3)πr³**. Hemisphere: curved SA = 2πr², total SA = 3πr², V = (2/3)πr³.",
"⚽"
],
[
"Units",
"Area in **sq cm / m²**, volume in **cu cm / m³**. **1 litre = 1000 cm³**; 1 m³ = 1000 litres.",
"🧪"
]
],
"f": [
[
"Volume of a cube of edge a is ____.",
"a³",
"6a²",
"4a",
"a²"
],
[
"Volume of a cylinder = π r² ____.",
"h",
"r",
"l",
"2h"
],
[
"A cone’s volume is ____ that of a cylinder with the same base and height.",
"one-third",
"half",
"double",
"equal to"
],
[
"Surface area of a sphere = 4π____.",
"r²",
"r³",
"r",
"2r"
],
[
"1 litre = ____ cm³.",
"1000",
"100",
"10",
"10,000"
]
],
"t": [
[
"Total surface area of a cube of side 2 cm is 24 sq cm.",
1
],
[
"1 m³ = 1000 litres.",
1
],
[
"Volume is measured in square units.",
0,
"Volume is in cubic units."
],
[
"The slant height of a cone with r = 3 and h = 4 is 5.",
1
]
],
"m": [
[
"cube",
"6a²"
],
[
"cylinder volume",
"πr²h"
],
[
"cone volume",
"⅓πr²h"
],
[
"sphere volume",
"(4/3)πr³"
],
[
"hemisphere total SA",
"3πr²"
]
],
"d": [
[
"surface area",
"total area of all faces of a solid"
],
[
"volume",
"space a solid takes up"
],
[
"slant height",
"length from cone tip to base edge"
],
[
"hemisphere",
"half of a sphere"
]
],
"q": [
[
"A tank is 2 m × 1.5 m × 1 m. How many litres does it hold?",
"3000",
"300",
"30,000",
"3.5"
],
[
"Volume of a sphere of radius 3 cm (π = 3.14)?",
"113.04 cu cm",
"28.26 cu cm",
"37.68 cu cm",
"339.12 cu cm"
],
[
"Volume of a cube of side 4 cm?",
"64 cm³",
"16 cm³",
"96 cm³",
"48 cm³"
],
[
"Total surface area of a cube of side 3 cm?",
"54 cm²",
"27 cm²",
"36 cm²",
"18 cm²"
],
[
"Volume of a cylinder with r = 7 cm, h = 10 cm (π = 22/7)?",
"1540 cm³",
"440 cm³",
"154 cm³",
"770 cm³"
],
[
"Volume of a cone = ?",
"⅓πr²h",
"πr²h",
"⁴⁄₃πr³",
"2πrh"
],
[
"Volume of a hemisphere = ?",
"⅔πr³",
"⁴⁄₃πr³",
"⅓πr³",
"πr³"
],
[
"1 m³ holds how many litres?",
"1000",
"100",
"10",
"10,000"
]
],
"s": {
"q": "Area or volume?",
"bins": [
"Surface area",
"Volume"
],
"items": [
[
"paint needed for a wall",
0
],
[
"paper to wrap a gift",
0
],
[
"tin sheet to make a can",
0
],
[
"water in a tank",
1
],
[
"sand in a truck",
1
],
[
"milk in a bottle",
1
]
]
},
"h": [
[
"Cone and cylinder",
"🍦",
"Check the one-third rule.",
[
"Make a paper cylinder and a cone with the same base and height.",
"Fill the cone with rice and pour it into the cylinder.",
"Count how many cones fill the cylinder.",
"Is it about 3?"
]
]
]
}
] });
})();

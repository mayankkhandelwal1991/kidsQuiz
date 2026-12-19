/* Class 7 Maths — topics of the current NCERT book (Ganita Prakash, Parts 1 and 2), in our own words. x: exercises made fresh every time. Format: SYL.course in syllabus/learn.js. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function W(n, list) { var s = {}, o = []; s[n] = 1; list.forEach(function (v) { if (!s[v] && o.length < 3) { s[v] = 1; o.push(v); } }); var k = 1; while (o.length < 3) { var v = n + k * (k % 2 ? 1 : -1) * 2 + 1; k++; if (!s[v]) { s[v] = 1; o.push(v); } } return o; }
  function ex(t, f) { return { t: t, n: 8, g: function () { for (var i = 0; i < 60; i++) { var q = f(), o = q.slice(1).map(String); if (o.length === 4 && o.every(function (v, j) { return v && o.indexOf(v) === j; })) return q; } return q; } }; }   // retry until the four choices are all different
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
  SYL.course({ cls: 7, id: 'maths', ch: [
{
"n": 1,
"title": "Large Numbers Around Us",
"unit": "Ganita Prakash Part 1",
"x": [
bign
],
"c": [
[
"Big numbers",
"Populations, distances and money use **large numbers**: lakhs and crores in the **Indian system**, millions and billions in the **international system**.",
"🔢"
],
[
"Indian system",
"1 lakh = 1,00,000; 10 lakh = 10,00,000; 1 crore = 1,00,00,000. Commas come after the first **3** digits from the right, then after every **2**.",
"🇮🇳"
],
[
"International system",
"1 million = 1,000,000 = **10 lakh**; 1 billion = 1,000,000,000 = **100 crore**. Commas come after every **3** digits.",
"🌍"
],
[
"Estimating",
"We **round** big numbers to get a quick idea: 4,87,312 is about **5 lakh**.",
"🔢"
]
],
"f": [
[
"1 million = ____ lakh.",
"10",
"100",
"1",
"1000"
],
[
"1 crore = ____ lakh.",
"100",
"10",
"1000",
"1"
],
[
"1 billion = ____ crore.",
"100",
"10",
"1000",
"1"
],
[
"In the Indian system, 5,00,000 is five ____.",
"lakh",
"crore",
"million",
"thousand"
]
],
"t": [
[
"1 crore is equal to 10 million.",
1
],
[
"In the Indian system commas are placed after every 3 digits.",
0,
"After the first 3 digits, commas come after every 2."
],
[
"1 lakh = 100 thousand.",
1
],
[
"A billion is smaller than a crore.",
0,
"1 billion = 100 crore."
]
],
"m": [
[
"1 lakh",
"1,00,000"
],
[
"10 lakh",
"1 million"
],
[
"1 crore",
"10 million"
],
[
"100 crore",
"1 billion"
],
[
"1 thousand",
"1,000"
]
],
"d": [
[
"lakh",
"one hundred thousand"
],
[
"crore",
"one hundred lakh"
],
[
"million",
"one thousand thousand"
],
[
"estimate",
"a close, rounded guess"
]
],
"q": [
[
"Which is 2,50,00,000 in words?",
"Two crore fifty lakh",
"Twenty-five lakh",
"Two lakh fifty thousand",
"Twenty-five crore"
],
[
"In the Indian system, 1,00,00,000 is read as?",
"One crore",
"Ten lakh",
"One million",
"Ten crore"
],
[
"10 lakh equals how many millions?",
"1",
"10",
"100",
"0.1"
],
[
"Write 5,06,30,000 in the international system.",
"50,630,000",
"506,300,00",
"5,063,000",
"50,63,000"
],
[
"Round 4,78,615 to the nearest thousand.",
"4,79,000",
"4,78,000",
"4,80,000",
"4,78,600"
],
[
"The largest 6-digit number is?",
"9,99,999",
"10,00,000",
"99,999",
"9,99,990"
],
[
"How many thousands make one lakh?",
"100",
"10",
"1000",
"50"
]
],
"h": [
[
"Big numbers in the news",
"📰",
"Find big numbers.",
[
"Look in a newspaper for 5 large numbers.",
"Write each in Indian and international systems.",
"Read them aloud.",
"Which was the biggest?"
]
]
]
},
{
"n": 2,
"title": "Arithmetic Expressions",
"unit": "Ganita Prakash Part 1",
"x": [
arith
],
"c": [
[
"Expressions",
"An **arithmetic expression** uses numbers and operations: 12 + 3 × 4.",
"➕"
],
[
"Order",
"**Brackets first**, then **× and ÷**, then **+ and −** from left to right. So 12 + 3 × 4 = 12 + 12 = **24**.",
"📏"
],
[
"Terms",
"In 5 + 4 × 3 − 2, the **terms** are 5, 4 × 3 and −2. We can add terms in any order.",
"🧩"
],
[
"Swapping and grouping",
"a + b = b + a and a × b = b × a. **Distributive**: 6 × (10 + 3) = 6 × 10 + 6 × 3 = 78.",
"🔄"
]
],
"f": [
[
"12 + 3 × 4 = ____.",
"24",
"60",
"19",
"15"
],
[
"(12 + 3) × 4 = ____.",
"60",
"24",
"19",
"48"
],
[
"20 − 4 × 2 = ____.",
"12",
"32",
"8",
"36"
],
[
"6 × (10 + 3) = ____.",
"78",
"63",
"60",
"69"
]
],
"t": [
[
"Multiplication is done before addition when there are no brackets.",
1
],
[
"5 − 3 = 3 − 5.",
0,
"Subtraction does not allow swapping."
],
[
"7 × 8 = 8 × 7.",
1
],
[
"Brackets are solved last.",
0,
"Brackets are solved first."
]
],
"m": [
[
"2 + 3 × 4",
"14"
],
[
"(2 + 3) × 4",
"20"
],
[
"10 − 2 × 3",
"4"
],
[
"(10 − 2) × 3",
"24"
],
[
"8 ÷ 2 + 2",
"6"
]
],
"d": [
[
"expression",
"numbers joined by operations"
],
[
"term",
"a part of an expression joined by + or −"
],
[
"brackets",
"show which part to work out first"
],
[
"distributive property",
"a × (b + c) = a × b + a × c"
]
],
"q": [
[
"A pen costs ₹12 and a notebook ₹25. Cost of 3 pens and 2 notebooks?",
"₹86",
"₹74",
"₹111",
"₹37"
],
[
"Value of 30 − 4 × 5?",
"10",
"130",
"26",
"50"
],
[
"Value of 18 ÷ 3 + 2 × 4?",
"14",
"32",
"24",
"10"
],
[
"Value of (7 + 3) × 2?",
"20",
"13",
"17",
"23"
],
[
"How many terms are in 12 − 5 + 3 × 2?",
"3",
"2",
"4",
"5"
],
[
"Which shows that a + b = b + a?",
"Swapping (commutative)",
"Grouping",
"Distributing",
"Brackets"
],
[
"25 × 37 × 4 is easiest computed as?",
"(25 × 4) × 37 = 3700",
"25 × 37 first",
"37 × 4 first",
"Cannot simplify"
]
],
"h": [
[
"Shop bill",
"🧾",
"Write a bill as an expression.",
[
"Choose 3 items and their prices from a shop.",
"Pick how many of each.",
"Write one expression for the total.",
"Work it out with the right order."
]
]
]
},
{
"n": 3,
"title": "A Peek Beyond the Point",
"unit": "Ganita Prakash Part 1",
"x": [
dadd,
dcmp
],
"c": [
[
"Decimals",
"Numbers like 2.5 and 0.75 have a **decimal point**. Places after it are **tenths, hundredths, thousandths**.",
"🔟"
],
[
"Place value",
"In 3.47: 3 ones, **4 tenths**, **7 hundredths**. 0.1 = 1/10; 0.01 = 1/100.",
"📏"
],
[
"Comparing",
"Compare digit by digit from the left: 0.5 > 0.45 because 5 tenths > 4 tenths.",
"⚖️"
],
[
"Adding and subtracting",
"Line up the **decimal points** and add zeros if needed: 4.5 + 2.35 = 4.50 + 2.35 = 6.85.",
"➕"
]
],
"f": [
[
"0.1 = 1/____.",
"10",
"100",
"1000",
"1"
],
[
"In 6.38 the digit 8 is in the ____ place.",
"hundredths",
"tenths",
"ones",
"thousandths"
],
[
"4.5 + 2.35 = ____.",
"6.85",
"6.8",
"2.80",
"68.5"
],
[
"0.5 is ____ than 0.45.",
"greater",
"smaller",
"equal",
"not comparable"
]
],
"t": [
[
"0.5 is greater than 0.45.",
1
],
[
"0.07 is greater than 0.1.",
0,
"0.1 = 0.10, which is more than 0.07."
],
[
"2.50 and 2.5 are equal.",
1
],
[
"When adding decimals we line up the decimal points.",
1
]
],
"m": [
[
"0.5",
"one half"
],
[
"0.25",
"one quarter"
],
[
"0.1",
"one tenth"
],
[
"0.01",
"one hundredth"
],
[
"0.75",
"three quarters"
]
],
"d": [
[
"decimal",
"a number with a decimal point"
],
[
"tenth",
"one part out of 10 equal parts"
],
[
"hundredth",
"one part out of 100 equal parts"
],
[
"decimal point",
"dot that separates whole and parts"
]
],
"q": [
[
"₹12.50 + ₹7.75 = ?",
"₹20.25",
"₹19.25",
"₹20.75",
"₹19.75"
],
[
"Which is the largest: 0.5, 0.45, 0.405?",
"0.5",
"0.45",
"0.405",
"All equal"
],
[
"3 tenths and 7 thousandths is written as?",
"0.307",
"0.37",
"3.7",
"0.037"
],
[
"2.75 + 1.4 = ?",
"4.15",
"2.89",
"4.79",
"3.15"
],
[
"5 − 2.36 = ?",
"2.64",
"3.36",
"2.74",
"3.64"
],
[
"250 g in kilograms is?",
"0.25 kg",
"2.5 kg",
"0.025 kg",
"25 kg"
],
[
"Place value of 6 in 3.468?",
"6 hundredths",
"6 tenths",
"6 thousandths",
"6 ones"
]
],
"h": [
[
"Decimal shopping",
"🛒",
"Use decimals in prices.",
[
"Collect 4 bills or price tags with paise.",
"Add two of them.",
"Find the difference between the biggest and smallest.",
"Check with a calculator."
]
]
]
},
{
"n": 4,
"title": "Expressions Using Letter-Numbers",
"unit": "Ganita Prakash Part 1",
"x": [
alg
],
"c": [
[
"Letter-numbers",
"A letter like **x** or **n** can stand for any number. These are **variables**.",
"🔤"
],
[
"Writing rules",
"The perimeter of a square of side s is **4s**. If a pen costs ₹p, 5 pens cost **5p**.",
"✍️"
],
[
"Like terms",
"**Like terms** have the same letter: 3a and 5a. We can add them: 3a + 5a = **8a**. 3a and 5b are unlike.",
"🧮"
],
[
"Finding the value",
"If x = 4, then 3x + 2 = 3 × 4 + 2 = **14**.",
"🎯"
]
],
"f": [
[
"3a + 5a = ____.",
"8a",
"15a",
"8",
"35a"
],
[
"If x = 4, 3x + 2 = ____.",
"14",
"12",
"36",
"9"
],
[
"The perimeter of a square of side s is ____.",
"4s",
"s + 4",
"s²",
"2s"
],
[
"7y − 2y = ____.",
"5y",
"9y",
"5",
"14y"
]
],
"t": [
[
"3a and 5a are like terms.",
1
],
[
"2x + 3y can be added to give 5xy.",
0,
"Unlike terms cannot be combined."
],
[
"If n = 0 then 5n = 0.",
1
],
[
"A variable always stands for 1.",
0,
"It can stand for any number."
]
],
"m": [
[
"5 more than x",
"x + 5"
],
[
"3 times y",
"3y"
],
[
"half of n",
"n/2"
],
[
"4 less than m",
"m − 4"
],
[
"p times q",
"pq"
]
],
"d": [
[
"variable",
"a letter that stands for a number"
],
[
"like terms",
"terms with the same letters"
],
[
"coefficient",
"the number multiplied by a letter"
],
[
"constant",
"a fixed number"
]
],
"q": [
[
"Rahul is x years old. His father is 4 times as old. Father’s age?",
"4x",
"x + 4",
"x − 4",
"4"
],
[
"If a pen costs p rupees, cost of 5 pens is?",
"5p",
"p + 5",
"p − 5",
"p ÷ 5"
],
[
"Simplify 3x + 5x − 2x.",
"6x",
"10x",
"8x",
"6"
],
[
"Value of 2a + 3 when a = 4?",
"11",
"9",
"14",
"24"
],
[
"Which are like terms?",
"4y and −7y",
"4y and 4y²",
"4x and 4y",
"x and 4"
],
[
"“5 less than twice n” is?",
"2n − 5",
"5 − 2n",
"2(n − 5)",
"n − 10"
],
[
"Perimeter of a square of side s is?",
"4s",
"s²",
"2s",
"s + 4"
]
],
"h": [
[
"Matchstick patterns",
"🔥",
"Find the rule (use broken sticks or straws).",
[
"Make 1 square with 4 sticks, 2 squares in a row with 7.",
"Make 3 squares in a row.",
"How many sticks for n squares?",
"Check your rule: 3n + 1."
]
]
]
},
{
"n": 5,
"title": "Parallel and Intersecting Lines",
"unit": "Ganita Prakash Part 1",
"x": [
parl
],
"c": [
[
"Intersecting lines",
"Two lines that meet at a point **intersect**. **Vertically opposite angles** are equal. Angles on a straight line add to **180°**.",
"✖️"
],
[
"Parallel lines",
"Lines on a plane that never meet are **parallel**: rail tracks, ruled lines.",
"🛤️"
],
[
"Transversal",
"A line crossing two lines is a **transversal**. With parallel lines: **corresponding** and **alternate** angles are equal; **co-interior** angles add to 180°.",
"📏"
],
[
"Perpendicular",
"Lines meeting at **90°** are **perpendicular**.",
"📏"
]
],
"f": [
[
"Vertically opposite angles are ____.",
"equal",
"supplementary",
"always 90°",
"always acute"
],
[
"Angles on a straight line add up to ____.",
"180°",
"90°",
"360°",
"270°"
],
[
"Lines meeting at 90° are ____.",
"perpendicular",
"parallel",
"curved",
"skew"
],
[
"A line crossing two other lines is a ____.",
"transversal",
"diameter",
"radius",
"ray"
]
],
"t": [
[
"Parallel lines meet if extended far enough.",
0,
"Parallel lines never meet."
],
[
"With parallel lines, alternate interior angles are equal.",
1
],
[
"Co-interior angles with parallel lines add up to 180°.",
1
],
[
"Railway tracks are an example of parallel lines.",
1
]
],
"m": [
[
"corresponding angles",
"equal (parallel lines)"
],
[
"alternate interior angles",
"also equal (parallel lines)"
],
[
"co-interior angles",
"add to 180°"
],
[
"vertically opposite angles",
"equal at an intersection"
],
[
"linear pair",
"add to 180° on a line"
]
],
"d": [
[
"parallel lines",
"lines that never meet"
],
[
"transversal",
"a line crossing two or more lines"
],
[
"perpendicular",
"meeting at a right angle"
],
[
"linear pair",
"two angles on a straight line"
]
],
"q": [
[
"One angle of a linear pair is 65°. The other?",
"115°",
"65°",
"25°",
"295°"
],
[
"Two lines that never meet are called?",
"Parallel lines",
"Intersecting lines",
"Perpendicular lines",
"Rays"
],
[
"Lines meeting at 90° are?",
"Perpendicular",
"Parallel",
"Curved",
"Skew"
],
[
"Vertically opposite angles are always?",
"Equal",
"Supplementary",
"90°",
"Unequal"
],
[
"If one angle at an intersection is 70°, its adjacent angle is?",
"110°",
"70°",
"20°",
"90°"
],
[
"A line cutting two parallel lines is called a?",
"Transversal",
"Diameter",
"Diagonal",
"Radius"
],
[
"With parallel lines, corresponding angles are?",
"Equal",
"Supplementary",
"Always 90°",
"Unequal"
]
],
"h": [
[
"Find the lines",
"🛤️",
"Spot lines around you.",
[
"Find 3 pairs of parallel lines at home.",
"Find 3 pairs of perpendicular lines.",
"Find two lines that cross but are not perpendicular.",
"Draw and label them."
]
]
]
},
{
"n": 6,
"title": "Number Play",
"unit": "Ganita Prakash Part 1",
"x": [
npar,
dsum
],
"c": [
[
"Odd and even",
"even + even = even; odd + odd = **even**; odd + even = **odd**; odd × odd = **odd**; anything × even = **even**.",
"🎲"
],
[
"Divisibility tricks",
"A number is divisible by **3** if its digit sum is divisible by 3, and by **9** if its digit sum is divisible by 9.",
"🔍"
],
[
"Number puzzles",
"Magic squares, Kaprekar’s 6174 and patterns help us **reason** about numbers without long calculations.",
"✨"
]
],
"f": [
[
"odd + odd = ____.",
"even",
"odd",
"zero",
"prime"
],
[
"odd × odd = ____.",
"odd",
"even",
"zero",
"negative"
],
[
"A number is divisible by 9 if its ____ is divisible by 9.",
"digit sum",
"last digit",
"first digit",
"number of digits"
],
[
"The digit sum of 4,725 is ____.",
"18",
"17",
"16",
"20"
]
],
"t": [
[
"The sum of three odd numbers is odd.",
1
],
[
"Any number multiplied by an even number is even.",
1
],
[
"If a number ends in 3 it is divisible by 3.",
0,
"Check the digit sum, e.g. 13 is not divisible by 3."
],
[
"Every number divisible by 9 is divisible by 3.",
1
]
],
"m": [
[
"even + even",
"even"
],
[
"odd + even",
"odd"
],
[
"digit sum 12",
"divisible by 3"
],
[
"digit sum 27",
"divisible by 9"
],
[
"last digit 0",
"divisible by 10"
]
],
"d": [
[
"parity",
"whether a number is odd or even"
],
[
"digit sum",
"the total of all digits"
],
[
"divisible",
"can be divided with no remainder"
],
[
"magic square",
"grid where each row, column and diagonal has the same sum"
]
],
"q": [
[
"Is 1 + 3 + 5 + 7 + 9 odd or even?",
"Odd",
"Even",
"Neither",
"Cannot tell"
],
[
"Sum of two odd numbers is always?",
"Even",
"Odd",
"Prime",
"Zero"
],
[
"A number is divisible by 3 if?",
"Sum of its digits is divisible by 3",
"It ends in 3",
"It is odd",
"Last two digits make 3"
],
[
"Is 7,416 divisible by 4?",
"Yes, 16 is divisible by 4",
"No",
"Only by 2",
"Only by 8"
],
[
"Which number is divisible by 9?",
"5,463",
"5,462",
"5,461",
"5,465"
],
[
"Odd × odd gives?",
"Odd",
"Even",
"Zero",
"Prime"
],
[
"A number divisible by both 2 and 5 ends in?",
"0",
"5",
"2",
"1"
]
],
"h": [
[
"Parity game",
"🎲",
"Play with dice.",
[
"Roll two dice and add.",
"Before adding, guess odd or even.",
"Play 10 rounds.",
"What rule helps you guess right every time?"
]
]
]
},
{
"n": 7,
"title": "A Tale of Three Intersecting Lines",
"unit": "Ganita Prakash Part 1",
"x": [
tsum
],
"c": [
[
"Triangles",
"Three lines meeting in pairs form a **triangle** with 3 sides, 3 angles and 3 vertices.",
"🔺"
],
[
"Angle sum",
"The angles of any triangle add up to **180°**.",
"📏"
],
[
"Exterior angle",
"An **exterior angle** equals the **sum of the two interior opposite angles**.",
"↗️"
],
[
"Types",
"By sides: **equilateral, isosceles, scalene**. By angles: **acute, right, obtuse**. In any triangle, the sum of two sides is **more than** the third side.",
"📏"
]
],
"f": [
[
"The angles of a triangle add up to ____.",
"180°",
"360°",
"90°",
"270°"
],
[
"A triangle with all sides equal is ____.",
"equilateral",
"isosceles",
"scalene",
"right"
],
[
"A triangle with no equal sides is ____.",
"scalene",
"isosceles",
"equilateral",
"regular"
],
[
"Each angle of an equilateral triangle is ____.",
"60°",
"90°",
"45°",
"120°"
]
],
"t": [
[
"A triangle can have two right angles.",
0,
"Two right angles already add to 180°."
],
[
"Sides 3 cm, 4 cm and 5 cm can make a triangle.",
1
],
[
"Sides 2 cm, 3 cm and 7 cm can make a triangle.",
0,
"2 + 3 is less than 7."
],
[
"An exterior angle equals the sum of the two interior opposite angles.",
1
]
],
"m": [
[
"equilateral",
"3 equal sides"
],
[
"isosceles",
"2 equal sides"
],
[
"scalene",
"no equal sides"
],
[
"right triangle",
"one 90° angle"
],
[
"obtuse triangle",
"one angle more than 90°"
]
],
"d": [
[
"vertex",
"a corner where two sides meet"
],
[
"exterior angle",
"angle between one side and the extension of another"
],
[
"hypotenuse",
"longest side of a right triangle"
],
[
"triangle inequality",
"two sides together are longer than the third"
]
],
"q": [
[
"Two angles of a triangle are 50° and 60°. The third?",
"70°",
"80°",
"110°",
"90°"
],
[
"Sum of angles of a triangle?",
"180°",
"360°",
"90°",
"270°"
],
[
"Two angles of a triangle are 50° and 60°. The third is?",
"70°",
"80°",
"110°",
"90°"
],
[
"A triangle with all sides equal is?",
"Equilateral",
"Isosceles",
"Scalene",
"Right"
],
[
"An exterior angle equals?",
"Sum of the two opposite interior angles",
"The adjacent angle",
"180°",
"Half the third angle"
],
[
"Can sides 3 cm, 4 cm, 9 cm form a triangle?",
"No, 3 + 4 < 9",
"Yes",
"Only a right triangle",
"Only isosceles"
],
[
"A triangle with one 90° angle is?",
"Right-angled",
"Acute",
"Obtuse",
"Equilateral"
]
],
"h": [
[
"Straw triangles",
"🔺",
"Test which lengths work.",
[
"Cut straws of 3, 4, 5, 7 and 10 cm.",
"Try making triangles with any three.",
"Which sets work and which do not?",
"Write the rule you found."
]
]
]
},
{
"n": 8,
"title": "Working with Fractions",
"unit": "Ganita Prakash Part 1",
"x": [
fmul,
fdiv
],
"c": [
[
"Fraction of a fraction",
"1/2 of 1/3 = 1/2 × 1/3 = **1/6**. Multiply numerators and denominators.",
"🍕"
],
[
"Multiplying",
"a/b × c/d = **(a × c)/(b × d)**, then simplify.",
"✖️"
],
[
"Reciprocal",
"The **reciprocal** of 3/4 is 4/3. A number times its reciprocal is **1**.",
"🔄"
],
[
"Dividing",
"To divide by a fraction, **multiply by its reciprocal**: 2/3 ÷ 4/5 = 2/3 × 5/4 = **5/6**.",
"➗"
]
],
"f": [
[
"1/2 × 1/3 = ____.",
"1/6",
"2/5",
"1/5",
"2/6"
],
[
"The reciprocal of 3/4 is ____.",
"4/3",
"3/4",
"1/4",
"7/4"
],
[
"2/3 ÷ 4/5 = ____.",
"5/6",
"8/15",
"6/5",
"10/12"
],
[
"3/4 of 20 = ____.",
"15",
"12",
"16",
"5"
]
],
"t": [
[
"Multiplying two proper fractions gives a smaller fraction.",
1
],
[
"To divide fractions we multiply by the reciprocal.",
1
],
[
"The reciprocal of 5 is 5.",
0,
"The reciprocal of 5 is 1/5."
],
[
"2/3 × 3/2 = 1.",
1
]
],
"m": [
[
"1/2 × 1/2",
"1/4"
],
[
"2/3 × 3/4",
"1/2"
],
[
"reciprocal of 2/5",
"5/2"
],
[
"1/2 ÷ 1/4",
"2"
],
[
"3/5 × 5",
"3"
]
],
"d": [
[
"numerator",
"top number of a fraction"
],
[
"denominator",
"bottom number of a fraction"
],
[
"reciprocal",
"a fraction turned upside down"
],
[
"simplest form",
"numerator and denominator have no common factor"
]
],
"q": [
[
"A recipe needs 3/4 cup of sugar. How much for half the recipe?",
"3/8 cup",
"3/2 cup",
"1/4 cup",
"6/4 cup"
],
[
"½ of ⅔ = ?",
"⅓",
"⅙",
"¾",
"1"
],
[
"Reciprocal of 5/8?",
"8/5",
"5/8",
"−5/8",
"13/8"
],
[
"¾ ÷ ½ = ?",
"1½",
"⅜",
"⅔",
"2"
],
[
"⅖ × 15 = ?",
"6",
"5",
"3",
"30"
],
[
"Product of a fraction and its reciprocal?",
"1",
"0",
"The fraction",
"2"
],
[
"2 ÷ ¼ = ?",
"8",
"½",
"6",
"4"
]
],
"h": [
[
"Paper folding",
"📄",
"Fold to multiply.",
[
"Fold a paper in half, then fold it in thirds.",
"Open it: how many parts?",
"Shade one part: it is 1/2 of 1/3.",
"Try 1/2 of 1/4."
]
]
]
},
{
"n": 9,
"title": "Geometric Twins",
"unit": "Ganita Prakash Part 2",
"x": [
cong
],
"c": [
[
"Congruent figures",
"Figures with the **same shape and size** are **congruent**; one fits exactly on the other.",
"👫"
],
[
"Congruent triangles",
"Two triangles are congruent if their matching sides and angles are equal. We need only some of them.",
"🔺"
],
[
"Rules",
"**SSS** (3 sides), **SAS** (2 sides and the angle between), **ASA** (2 angles and the side between), **RHS** (right angle, hypotenuse, side).",
"📏"
],
[
"Not enough",
"**AAA** is not a rule: triangles with the same angles can have different sizes.",
"🚫"
]
],
"f": [
[
"Figures with the same shape and size are ____.",
"congruent",
"similar only",
"parallel",
"perpendicular"
],
[
"Three equal sides make triangles congruent by ____.",
"SSS",
"SAS",
"ASA",
"AAA"
],
[
"____ is not a congruence rule.",
"AAA",
"SSS",
"SAS",
"RHS"
],
[
"RHS is used only for ____ triangles.",
"right",
"equilateral",
"obtuse",
"scalene"
]
],
"t": [
[
"Two coins of the same kind are congruent circles.",
1
],
[
"Two triangles with equal angles are always congruent.",
0,
"They may be different sizes."
],
[
"In SAS, the angle must be between the two sides.",
1
],
[
"Photocopies of the same size are congruent.",
1
]
],
"m": [
[
"SSS",
"three sides"
],
[
"SAS",
"two sides and the included angle"
],
[
"ASA",
"two angles and the included side"
],
[
"RHS",
"right angle, hypotenuse, side"
],
[
"AAA",
"not a rule"
]
],
"d": [
[
"congruent",
"exactly the same shape and size"
],
[
"included angle",
"angle between two sides"
],
[
"hypotenuse",
"side opposite the right angle"
],
[
"corresponding parts",
"matching sides and angles"
]
],
"q": [
[
"Which pair is always congruent?",
"Two squares with side 4 cm",
"Two rectangles",
"Two triangles with angles 60°, 60°, 60°",
"Two circles"
],
[
"Figures with the same shape and size are?",
"Congruent",
"Similar only",
"Parallel",
"Symmetric"
],
[
"SSS rule needs which equal parts?",
"All three sides",
"Two sides, one angle",
"Three angles",
"One side"
],
[
"Which is NOT a congruence rule?",
"AAA",
"SAS",
"ASA",
"RHS"
],
[
"In SAS, the angle must be?",
"Between the two sides",
"Opposite a side",
"Any angle",
"A right angle"
],
[
"If △ABC ≅ △PQR, then AB = ?",
"PQ",
"QR",
"PR",
"AC"
],
[
"RHS rule applies to which triangles?",
"Right-angled",
"Equilateral",
"Obtuse",
"Scalene"
]
],
"h": [
[
"Twin hunt",
"👫",
"Find congruent things.",
[
"Find 5 pairs of congruent objects at home.",
"Check by placing one on the other.",
"Find one pair that looks alike but is not congruent.",
"Write why."
]
]
]
},
{
"n": 10,
"title": "Operations with Integers",
"unit": "Ganita Prakash Part 2",
"x": [
intm,
intg
],
"c": [
[
"Integers",
"Integers are ..., −3, −2, −1, 0, 1, 2, 3, ...",
"🌡️"
],
[
"Multiplying",
"(+) × (+) = **+**; (−) × (−) = **+**; (+) × (−) = **−**.",
"✖️"
],
[
"Dividing",
"The same sign rules work for division: (−12) ÷ (−3) = **4**; 12 ÷ (−3) = **−4**.",
"➗"
],
[
"Using integers",
"Temperatures, lifts, bank balances and sea levels use integers.",
"🏔️"
]
],
"f": [
[
"(−4) × (−5) = ____.",
"20",
"−20",
"−9",
"9"
],
[
"(−6) × 3 = ____.",
"−18",
"18",
"−3",
"−9"
],
[
"(−12) ÷ 3 = ____.",
"−4",
"4",
"−9",
"−36"
],
[
"(−20) ÷ (−4) = ____.",
"5",
"−5",
"−24",
"80"
]
],
"t": [
[
"The product of two negative integers is positive.",
1
],
[
"(−1) × (−1) × (−1) = 1.",
0,
"Three negatives give −1."
],
[
"Zero times any integer is zero.",
1
],
[
"(−8) ÷ 2 = 4.",
0,
"It is −4."
]
],
"m": [
[
"(−2) × (−3)",
"6"
],
[
"(−2) × 3",
"−6"
],
[
"(−10) ÷ (−2)",
"5"
],
[
"10 ÷ (−2)",
"−5"
],
[
"0 × (−7)",
"0"
]
],
"d": [
[
"integer",
"a whole number, its negative or zero"
],
[
"negative number",
"a number less than zero"
],
[
"product",
"result of multiplying"
],
[
"quotient",
"result of dividing"
]
],
"q": [
[
"The temperature drops 3 °C every hour for 4 hours. Total change?",
"−12 °C",
"12 °C",
"−7 °C",
"7 °C"
],
[
"(−6) × 4 = ?",
"−24",
"24",
"−10",
"10"
],
[
"(−8) × (−3) = ?",
"24",
"−24",
"−11",
"11"
],
[
"(−36) ÷ 9 = ?",
"−4",
"4",
"−27",
"27"
],
[
"Temperature 5°C falls by 8°C. New temperature?",
"−3°C",
"3°C",
"13°C",
"−13°C"
],
[
"(−1) × (−1) × (−1) = ?",
"−1",
"1",
"0",
"3"
],
[
"0 ÷ (−7) = ?",
"0",
"−7",
"Not defined",
"7"
]
],
"h": [
[
"Integer walk",
"🚶",
"Walk a number line.",
[
"Draw a line on the floor with chalk from −10 to 10.",
"Start at 0. Walk 3 steps left, 2 times.",
"Where are you? That is 2 × (−3).",
"Try other moves."
]
]
]
},
{
"n": 11,
"title": "Finding Common Ground",
"unit": "Ganita Prakash Part 2",
"x": [
hcf,
lcm,
prime
],
"c": [
[
"Factors and multiples",
"Factors of 12: 1, 2, 3, 4, 6, 12. Multiples of 4: 4, 8, 12, 16…",
"🔢"
],
[
"Prime factorisation",
"Write a number as a product of primes: 60 = **2 × 2 × 3 × 5**.",
"🌳"
],
[
"HCF",
"The **highest common factor** is the biggest number dividing both. HCF(12, 18) = **6**. Used to cut things into the largest equal pieces.",
"✂️"
],
[
"LCM",
"The **lowest common multiple** is the smallest number both divide. LCM(4, 6) = **12**. Used when events repeat together.",
"⏰"
]
],
"f": [
[
"HCF of 12 and 18 is ____.",
"6",
"3",
"36",
"2"
],
[
"LCM of 4 and 6 is ____.",
"12",
"24",
"2",
"10"
],
[
"60 = 2 × 2 × 3 × ____.",
"5",
"6",
"10",
"4"
],
[
"The HCF of two different prime numbers is ____.",
"1",
"0",
"their product",
"their sum"
]
],
"t": [
[
"HCF × LCM = product of the two numbers (for two numbers).",
1
],
[
"1 is a prime number.",
0,
"1 has only one factor; primes have exactly two."
],
[
"The LCM of two numbers is never smaller than either number.",
1
],
[
"2 is the only even prime.",
1
]
],
"m": [
[
"HCF(8, 12)",
"4"
],
[
"LCM(8, 12)",
"24"
],
[
"HCF(7, 11)",
"1"
],
[
"LCM(3, 5)",
"15"
],
[
"36",
"2 × 2 × 3 × 3"
]
],
"d": [
[
"factor",
"a number that divides another exactly"
],
[
"multiple",
"result of multiplying by a whole number"
],
[
"prime number",
"has exactly two factors"
],
[
"co-prime",
"numbers with HCF 1"
]
],
"q": [
[
"Two bells ring every 6 and 8 minutes. They ring together now. Next together after?",
"24 minutes",
"14 minutes",
"48 minutes",
"2 minutes"
],
[
"HCF of 12 and 18?",
"6",
"36",
"3",
"2"
],
[
"LCM of 4 and 6?",
"12",
"24",
"2",
"10"
],
[
"Prime factorisation of 60?",
"2 × 2 × 3 × 5",
"2 × 30",
"6 × 10",
"2 × 3 × 10"
],
[
"Two buses leave every 15 and 20 minutes together. When together again?",
"After 60 minutes",
"After 35 minutes",
"After 5 minutes",
"After 300 minutes"
],
[
"HCF of two co-prime numbers?",
"1",
"0",
"Their product",
"The larger one"
],
[
"For 8 and 12, HCF × LCM = ?",
"96",
"24",
"20",
"48"
]
],
"h": [
[
"Tile planner",
"🧱",
"Use HCF.",
[
"A floor is 120 cm by 90 cm.",
"What is the largest square tile that fits exactly?",
"Find HCF(120, 90) = 30.",
"How many tiles are needed?"
]
]
]
},
{
"n": 12,
"title": "Another Peek Beyond the Point",
"unit": "Ganita Prakash Part 2",
"x": [
d10,
dmul
],
"c": [
[
"Shifting the point",
"× 10 moves the point **1 place right**; × 100 moves it **2 places**. ÷ 10 moves it **1 place left**.",
"↔️"
],
[
"Decimal × whole",
"2.4 × 3 = 7.2: multiply 24 × 3 = 72, then put **1 decimal place** back.",
"✖️"
],
[
"Decimal × decimal",
"0.3 × 0.2 = **0.06**: count decimal places in both (1 + 1 = 2).",
"🔢"
],
[
"Dividing",
"6.4 ÷ 2 = 3.2. 0.36 ÷ 0.6 = 3.6 ÷ 6 = **0.6**.",
"➗"
]
],
"f": [
[
"3.45 × 10 = ____.",
"34.5",
"345",
"0.345",
"3.450"
],
[
"56.2 ÷ 100 = ____.",
"0.562",
"5.62",
"5620",
"562"
],
[
"0.3 × 0.2 = ____.",
"0.06",
"0.6",
"6",
"0.006"
],
[
"2.4 × 3 = ____.",
"7.2",
"72",
"0.72",
"6.12"
]
],
"t": [
[
"Multiplying by 100 moves the decimal point two places to the right.",
1
],
[
"0.5 × 0.5 = 2.5.",
0,
"0.5 × 0.5 = 0.25."
],
[
"Dividing by 10 makes a number smaller.",
1
],
[
"4.2 ÷ 2 = 2.1.",
1
]
],
"m": [
[
"1.5 × 10",
"15"
],
[
"1.5 ÷ 10",
"0.15"
],
[
"0.2 × 0.4",
"0.08"
],
[
"1.2 × 5",
"6"
],
[
"9.9 ÷ 3",
"3.3"
]
],
"d": [
[
"decimal place",
"position of a digit after the point"
],
[
"product",
"result of multiplication"
],
[
"rounding",
"writing a nearby simpler number"
],
[
"quotient",
"result of division"
]
],
"q": [
[
"1 kg of rice costs ₹48.50. Cost of 4 kg?",
"₹194",
"₹192.50",
"₹194.50",
"₹184"
],
[
"3.6 × 10 = ?",
"36",
"0.36",
"360",
"3.06"
],
[
"0.4 × 0.2 = ?",
"0.08",
"0.8",
"8",
"0.008"
],
[
"2.5 × 4 = ?",
"10",
"1",
"100",
"8.5"
],
[
"7.2 ÷ 8 = ?",
"0.9",
"9",
"0.09",
"1.1"
],
[
"45 ÷ 100 = ?",
"0.45",
"4.5",
"0.045",
"450"
],
[
"1.5 ÷ 0.5 = ?",
"3",
"0.3",
"30",
"1"
]
],
"h": [
[
"Fuel bill",
"⛽",
"Use decimal multiplication.",
[
"Ask an adult the price of 1 litre of petrol.",
"Find the cost of 5 litres.",
"Find the cost of 0.5 litre.",
"Check with a calculator."
]
]
]
},
{
"n": 13,
"title": "Connecting the Dots: Data and Averages",
"unit": "Ganita Prakash Part 2",
"x": [
mean,
med
],
"c": [
[
"Data",
"We collect **data** (marks, temperatures, scores) and organise it in tables and graphs.",
"📊"
],
[
"Mean",
"**Mean (average)** = sum of values ÷ number of values. Mean of 4, 6, 8 = 18 ÷ 3 = **6**.",
"➗"
],
[
"Median",
"Arrange values in order; the **middle** one is the **median**. Median of 3, 9, 5 is **5**.",
"📏"
],
[
"Mode",
"The value that appears **most often** is the **mode**.",
"🔁"
],
[
"Graphs",
"**Bar graphs** compare amounts. A **double bar graph** compares two sets side by side.",
"📊"
]
],
"f": [
[
"The mean of 4, 6 and 8 is ____.",
"6",
"18",
"8",
"4"
],
[
"The middle value of ordered data is the ____.",
"median",
"mode",
"mean",
"range"
],
[
"The most frequent value is the ____.",
"mode",
"median",
"mean",
"total"
],
[
"The median of 3, 9, 5 is ____.",
"5",
"9",
"3",
"17"
]
],
"t": [
[
"To find the median, data must be arranged in order.",
1
],
[
"Mean is the largest value in the data.",
0,
"Mean is the total divided by how many values."
],
[
"Data can have more than one mode.",
1
],
[
"Bar graphs help compare amounts.",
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
"most frequent value"
],
[
"range",
"highest − lowest"
],
[
"bar graph",
"compare amounts"
]
],
"d": [
[
"data",
"facts or numbers collected"
],
[
"average",
"a typical middle value"
],
[
"frequency",
"how often a value occurs"
],
[
"range",
"difference between highest and lowest"
]
],
"q": [
[
"Marks: 6, 8, 8, 9, 4. Mode?",
"8",
"7",
"9",
"4"
],
[
"Mean of 4, 6, 8?",
"6",
"18",
"8",
"4"
],
[
"Median of 3, 9, 5, 7, 1?",
"5",
"9",
"7",
"3"
],
[
"Mode of 2, 3, 3, 5, 3, 7?",
"3",
"2",
"5",
"7"
],
[
"Range of 12, 5, 20, 9?",
"15",
"20",
"5",
"11"
],
[
"Median of 2, 4, 6, 8?",
"5",
"4",
"6",
"20"
],
[
"A graph using bars of equal width is a?",
"Bar graph",
"Pie chart",
"Line graph",
"Pictograph"
]
],
"h": [
[
"Family data",
"📊",
"Collect and analyse.",
[
"Ask 7 people their shoe size.",
"Write them in order.",
"Find mean, median and mode.",
"Draw a bar graph."
]
]
]
},
{
"n": 14,
"title": "Constructions and Tilings",
"unit": "Ganita Prakash Part 2",
"x": [
tile
],
"c": [
[
"Constructions",
"With a **ruler and compass** we can draw a perpendicular bisector, bisect angles and make triangles from given sides.",
"📏"
],
[
"Triangle from sides",
"To draw a triangle with sides 5, 6, 7 cm: draw 5 cm, then use the compass with radii 6 and 7 from the ends; join to where the arcs cross.",
"🔺"
],
[
"Tilings",
"A **tiling (tessellation)** covers a floor without gaps or overlaps. Equilateral triangles, squares and regular hexagons tile on their own.",
"🧱"
],
[
"Why they work",
"The angles at each meeting point must add up to **360°**: 6 × 60°, 4 × 90°, 3 × 120°.",
"🔄"
]
],
"f": [
[
"Angles meeting at a point in a tiling add to ____.",
"360°",
"180°",
"90°",
"270°"
],
[
"Each angle of a regular hexagon is ____.",
"120°",
"108°",
"90°",
"60°"
],
[
"____ regular hexagons meet at each corner of a hexagon tiling.",
"3",
"4",
"6",
"5"
],
[
"A compass is used to draw ____.",
"arcs and circles",
"straight lines only",
"angles only",
"graphs"
]
],
"t": [
[
"Regular pentagons alone can tile a floor without gaps.",
0,
"108° does not divide 360° exactly."
],
[
"Squares tile a floor.",
1
],
[
"Honeycombs use a hexagon tiling.",
1
],
[
"A triangle can be drawn with sides 2 cm, 3 cm and 8 cm.",
0,
"2 + 3 is less than 8."
]
],
"m": [
[
"equilateral triangle",
"60° angle"
],
[
"square",
"90° angle"
],
[
"regular pentagon",
"108° angle"
],
[
"regular hexagon",
"120° angle"
],
[
"tiling",
"no gaps or overlaps"
]
],
"d": [
[
"construction",
"an accurate drawing with ruler and compass"
],
[
"bisect",
"divide into two equal parts"
],
[
"tessellation",
"a tiling pattern"
],
[
"regular polygon",
"all sides and angles equal"
]
],
"q": [
[
"Why do bees use hexagons?",
"They fit with no gaps and use little wax for the space",
"They are round",
"They are the hardest shape",
"They have 8 sides"
],
[
"Instrument to draw a circle?",
"Compass",
"Protractor",
"Set square",
"Ruler only"
],
[
"To draw a triangle with sides 5, 6, 7 cm, we need?",
"Ruler and compass",
"Protractor only",
"Set square only",
"Nothing"
],
[
"Which regular shapes alone tile a floor with no gaps?",
"Squares, triangles, hexagons",
"Pentagons",
"Circles",
"Octagons only"
],
[
"Angles meeting at a point in a tiling add to?",
"360°",
"180°",
"90°",
"270°"
],
[
"Each angle of a regular hexagon?",
"120°",
"108°",
"90°",
"60°"
],
[
"A perpendicular bisector cuts a segment?",
"Into two equal parts at 90°",
"At any angle",
"Into three parts",
"Only at an end"
]
],
"h": [
[
"Tile a page",
"🧱",
"Make a tiling.",
[
"Cut 12 equal squares or triangles from paper.",
"Arrange them with no gaps.",
"Glue them and colour a pattern.",
"Try mixing squares and triangles."
]
]
]
},
{
"n": 15,
"title": "Finding the Unknown",
"unit": "Ganita Prakash Part 2",
"x": [
eqn
],
"c": [
[
"Equations",
"An **equation** says two sides are equal: x + 5 = 12.",
"⚖️"
],
[
"Balance",
"Do the **same thing to both sides** to keep the balance: x + 5 = 12 → x = 12 − 5 = **7**.",
"🧮"
],
[
"Steps",
"For 3x + 2 = 17: subtract 2 → 3x = 15; divide by 3 → **x = 5**.",
"🪜"
],
[
"Check",
"Put the answer back: 3 × 5 + 2 = 17 ✓.",
"✅"
]
],
"f": [
[
"If x + 5 = 12, x = ____.",
"7",
"17",
"60",
"5"
],
[
"If 3x = 15, x = ____.",
"5",
"45",
"12",
"18"
],
[
"If x − 4 = 10, x = ____.",
"14",
"6",
"40",
"4"
],
[
"If x ÷ 2 = 9, x = ____.",
"18",
"4.5",
"11",
"7"
]
],
"t": [
[
"We must do the same operation on both sides of an equation.",
1
],
[
"In 2x + 1 = 9, x = 5.",
0,
"2x = 8, so x = 4."
],
[
"We can check a solution by putting it back.",
1
],
[
"An equation always has an equals sign.",
1
]
],
"m": [
[
"x + 3 = 10",
"x = 7"
],
[
"2x = 18",
"x = 9"
],
[
"x − 5 = 5",
"x = 10"
],
[
"x ÷ 4 = 3",
"x = 12"
],
[
"3x + 1 = 13",
"x = 4"
]
],
"d": [
[
"equation",
"a statement that two sides are equal"
],
[
"solution",
"the value that makes an equation true"
],
[
"unknown",
"the number we have to find"
],
[
"balance",
"keeping both sides equal"
]
],
"q": [
[
"I think of a number, double it and add 3 to get 21. The number?",
"9",
"12",
"18",
"7"
],
[
"Solve x + 7 = 15.",
"x = 8",
"x = 22",
"x = 7",
"x = 15"
],
[
"Solve 3y = 21.",
"y = 7",
"y = 18",
"y = 63",
"y = 24"
],
[
"Solve 2m − 5 = 9.",
"m = 7",
"m = 2",
"m = 14",
"m = 4"
],
[
"Solve n/4 = 6.",
"n = 24",
"n = 10",
"n = 1.5",
"n = 2"
],
[
"A number plus 12 is 30. The number?",
"18",
"42",
"12",
"20"
],
[
"Doing the same to both sides keeps the equation?",
"Balanced",
"Wrong",
"Larger",
"Unsolved"
]
],
"h": [
[
"Number riddles",
"❓",
"Make equation riddles.",
[
"Think of a number.",
"Write a riddle: “I double it and add 4 to get 20.”",
"Ask a family member to solve it.",
"Write the equation: 2x + 4 = 20."
]
]
]
}
] });
})();

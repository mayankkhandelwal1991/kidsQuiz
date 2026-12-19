/* Class 8 Maths — topics of the current NCERT book (Ganita Prakash, Parts 1 and 2), in our own words. x: exercises made fresh every time. Format: SYL.course in syllabus/learn.js. */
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
  SYL.course({ cls: 8, id: 'maths', ch: [
{
"n": 1,
"title": "A Square and a Cube",
"unit": "Ganita Prakash Part 1",
"x": [
sqc,
lastd
],
"c": [
[
"Square numbers",
"A **square number** is a number times itself: 1, 4, 9, 16, 25… We write 7 × 7 = **7²** = 49.",
"🟦"
],
[
"Patterns",
"The sum of the first n odd numbers is **n²**: 1 + 3 + 5 + 7 = 16 = 4². A square number never ends in **2, 3, 7 or 8**.",
"🔢"
],
[
"Square roots",
"The **square root** undoes squaring: √144 = **12** because 12² = 144. We can find it by **prime factorisation**: pair up equal prime factors.",
"🔢"
],
[
"Cubes",
"A **cube number** is a number used three times: 4 × 4 × 4 = **4³** = 64. A cube of side 4 is made of 64 unit cubes.",
"🧊"
],
[
"Cube roots",
"The **cube root** undoes cubing: ∛125 = **5**. Hardy–Ramanujan number **1729** = 1³ + 12³ = 9³ + 10³.",
"🎲"
]
],
"f": [
[
"15² = ____.",
"225",
"150",
"30",
"255"
],
[
"√196 = ____.",
"14",
"16",
"13",
"98"
],
[
"6³ = ____.",
"216",
"36",
"18",
"126"
],
[
"∛1000 = ____.",
"10",
"100",
"30",
"333"
],
[
"The sum of the first 6 odd numbers is ____.",
"36",
"30",
"42",
"21"
]
],
"t": [
[
"A square number can end in the digit 7.",
0,
"Squares end only in 0, 1, 4, 5, 6 or 9."
],
[
"1729 can be written as the sum of two cubes in two ways.",
1
],
[
"The square of an even number is even.",
1
],
[
"∛27 = 9.",
0,
"3 × 3 × 3 = 27, so ∛27 = 3."
],
[
"64 is both a square and a cube.",
1
]
],
"m": [
[
"8²",
"64"
],
[
"5³",
"125"
],
[
"√81",
"9"
],
[
"∛8",
"2"
],
[
"1729",
"Hardy–Ramanujan number"
]
],
"d": [
[
"square number",
"a number multiplied by itself"
],
[
"square root",
"the number whose square is given"
],
[
"cube number",
"a number used as a factor three times"
],
[
"perfect square",
"a whole number that is the square of a whole number"
]
],
"q": [
[
"Which of these is a perfect square?",
"169",
"160",
"150",
"140"
],
[
"What is the smallest number that 72 must be multiplied by to make a perfect square?",
"2",
"3",
"6",
"4"
],
[
"√196 = ?",
"14",
"16",
"13",
"98"
],
[
"Which is a perfect square?",
"144",
"150",
"160",
"200"
],
[
"∛216 = ?",
"6",
"8",
"36",
"72"
],
[
"The square of an odd number is always?",
"Odd",
"Even",
"Zero",
"Prime"
],
[
"How many perfect squares are there from 1 to 100?",
"10",
"9",
"11",
"50"
]
],
"s": {
"q": "Perfect square or not?",
"bins": [
"Perfect square",
"Not a square"
],
"items": [
[
"49",
0
],
[
"121",
0
],
[
"256",
0
],
[
"400",
0
],
[
"50",
1
],
[
"72",
1
],
[
"200",
1
],
[
"98",
1
]
]
},
"h": [
[
"Squares from tiles",
"🟦",
"Build squares.",
[
"Use buttons or paper squares.",
"Make squares of side 1, 2, 3, 4 and 5.",
"Count the pieces each time.",
"How many more pieces does each new square need? (They are odd numbers!)"
]
]
]
},
{
"n": 2,
"title": "Power Play",
"unit": "Ganita Prakash Part 1",
"x": [
pw,
stdf
],
"c": [
[
"Exponents",
"In **2⁵**, 2 is the **base** and 5 is the **exponent**: 2 × 2 × 2 × 2 × 2 = 32.",
"⚡"
],
[
"Laws",
"aᵐ × aⁿ = **aᵐ⁺ⁿ**; aᵐ ÷ aⁿ = **aᵐ⁻ⁿ**; (aᵐ)ⁿ = **aᵐⁿ**; a⁰ = **1** (a not 0).",
"📏"
],
[
"Doubling",
"Fold a paper in half again and again: the layers go 1, 2, 4, 8… = **2ⁿ**. Powers grow **very fast**.",
"📄"
],
[
"Standard form",
"Very big numbers are written as a number from 1 to less than 10 times a power of 10: 3,84,000 km = **3.84 × 10⁵** km.",
"⭐"
],
[
"Negative exponents",
"**2⁻³ = 1/2³ = 1/8**. Very small numbers use them: 0.0005 = 5 × 10⁻⁴.",
"🔬"
]
],
"f": [
[
"In 7⁴, the exponent is ____.",
"4",
"7",
"28",
"11"
],
[
"2³ × 2⁴ = 2^____.",
"7",
"12",
"1",
"34"
],
[
"Any non-zero number to the power 0 is ____.",
"1",
"0",
"the number itself",
"not defined"
],
[
"10⁶ = one ____.",
"million",
"lakh",
"crore",
"billion"
],
[
"5⁻¹ = ____.",
"1/5",
"−5",
"5",
"0"
]
],
"t": [
[
"(3²)³ = 3⁶.",
1
],
[
"2⁵ = 10.",
0,
"2⁵ = 32; 2 × 5 = 10 is a different thing."
],
[
"Standard form is useful for very large and very small numbers.",
1
],
[
"10⁰ = 0.",
0,
"10⁰ = 1."
],
[
"Folding a paper doubles the layers each time.",
1
]
],
"m": [
[
"2¹⁰",
"1024"
],
[
"10³",
"1000"
],
[
"3⁴",
"81"
],
[
"5⁰",
"1"
],
[
"4⁻¹",
"1/4"
]
],
"d": [
[
"base",
"the number that is multiplied repeatedly"
],
[
"exponent",
"tells how many times the base is used"
],
[
"standard form",
"a number between 1 and 10 times a power of 10"
],
[
"power",
"a number written with a base and an exponent"
]
],
"q": [
[
"Which is bigger: 2¹⁰ or 10²?",
"2¹⁰",
"10²",
"They are equal",
"Cannot say"
],
[
"Write 5,00,00,000 in standard form.",
"5 × 10⁷",
"5 × 10⁸",
"50 × 10⁶",
"5 × 10⁶"
],
[
"2⁵ = ?",
"32",
"10",
"25",
"16"
],
[
"3² × 3³ = ?",
"3⁵",
"3⁶",
"9⁵",
"6⁵"
],
[
"10⁻² = ?",
"0.01",
"0.1",
"−100",
"−20"
],
[
"Standard form of 45,000,000?",
"4.5 × 10⁷",
"45 × 10⁶",
"4.5 × 10⁶",
"0.45 × 10⁸"
],
[
"Any non-zero number raised to the power 0 is?",
"1",
"0",
"The number itself",
"Not defined"
]
],
"o": [
{
"q": "Order from smallest to largest",
"items": [
"2³",
"3²",
"2⁴",
"5²",
"3³"
]
}
],
"h": [
[
"Paper folding power",
"📄",
"How many layers?",
[
"Take a sheet of newspaper.",
"Fold it in half and count the layers.",
"Keep folding: write 1, 2, 4, 8…",
"How many folds could you make? Write the layers as a power of 2."
]
]
]
},
{
"n": 3,
"title": "A Story of Numbers",
"unit": "Ganita Prakash Part 1",
"x": [
bign
],
"c": [
[
"Counting long ago",
"People first counted with **tally marks**, pebbles and knots. Later, number **names and symbols** were made.",
"🪨"
],
[
"Different systems",
"The **Egyptians** used pictures for 1, 10, 100…; the **Romans** used letters (I, V, X, L, C, D, M); the **Mesopotamians** counted in **60s** (that is why an hour has 60 minutes).",
"🏺"
],
[
"Place value and zero",
"India gave the world the **place-value system** with **ten digits** and **zero**. Brahmagupta wrote rules for zero in the 7th century.",
"🔢"
],
[
"Travel to the world",
"Indian numerals reached the Arab world and then Europe, where they came to be called **Hindu–Arabic numerals**. They are used everywhere today.",
"🌍"
]
],
"f": [
[
"In Roman numerals, X stands for ____.",
"10",
"5",
"50",
"100"
],
[
"The Mesopotamians counted in groups of ____.",
"60",
"10",
"12",
"20"
],
[
"Rules for working with zero were written by ____.",
"Brahmagupta",
"Aryabhata",
"Newton",
"Euclid"
],
[
"Our digits 0–9 are called Hindu–____ numerals.",
"Arabic",
"Roman",
"Greek",
"Egyptian"
],
[
"In Roman numerals, C stands for ____.",
"100",
"1000",
"50",
"500"
]
],
"t": [
[
"The Roman system had a symbol for zero.",
0,
"Roman numerals have no zero."
],
[
"Place value means a digit’s value depends on its position.",
1
],
[
"Our 60-minute hour comes from base-60 counting.",
1
],
[
"Tally marks are a very old way of counting.",
1
]
],
"m": [
[
"I",
"1"
],
[
"V",
"5"
],
[
"L",
"50"
],
[
"D",
"500"
],
[
"M",
"1000"
]
],
"d": [
[
"place value",
"value of a digit due to its position"
],
[
"numeral",
"a symbol for a number"
],
[
"base",
"how many in one group of the counting system"
],
[
"tally",
"a mark made for each thing counted"
]
],
"q": [
[
"What is XLIV in our numerals?",
"44",
"64",
"46",
"54"
],
[
"Why is a place-value system easier than Roman numerals?",
"Ten digits can write any number and make sums easy",
"It uses more symbols",
"It has no zero",
"It is only for small numbers"
],
[
"Which number system gave the world the zero as a number with place value?",
"The Indian system",
"The Roman system",
"The Egyptian system",
"The Babylonian tally"
],
[
"The Roman numeral XL stands for?",
"40",
"60",
"90",
"400"
],
[
"In 5,382, the place value of 3 is?",
"300",
"3",
"30",
"3000"
],
[
"The Babylonians counted mainly in groups of?",
"60",
"10",
"2",
"12"
],
[
"Which Indian mathematician wrote rules for working with zero?",
"Brahmagupta",
"Ramanujan",
"Baudhayana",
"Kalidasa"
]
],
"h": [
[
"Your own number system",
"✏️",
"Invent symbols.",
[
"Make your own symbols for 1, 5 and 10.",
"Write today’s date with them.",
"Ask a family member to read it.",
"Was it easier or harder than our digits?"
]
]
]
},
{
"n": 4,
"title": "Quadrilaterals",
"unit": "Ganita Prakash Part 1",
"x": [
quad
],
"c": [
[
"Quadrilaterals",
"A **quadrilateral** has 4 sides, 4 angles and 2 diagonals. Its angles add up to **360°**.",
"🔺"
],
[
"Parallelogram",
"Opposite sides are **parallel and equal**, opposite angles are equal, neighbouring angles add to **180°**, and diagonals **bisect** each other.",
"📏"
],
[
"Rectangle, rhombus, square",
"A **rectangle** is a parallelogram with right angles (equal diagonals). A **rhombus** has all sides equal (diagonals meet at right angles). A **square** is both.",
"⬛"
],
[
"Trapezium and kite",
"A **trapezium** has one pair of parallel sides. A **kite** has two pairs of equal neighbouring sides.",
"🪁"
],
[
"Polygons",
"A polygon with n sides has interior angles adding to **(n − 2) × 180°**. Exterior angles of any polygon add to **360°**.",
"🔺"
]
],
"f": [
[
"Angles of a quadrilateral add up to ____.",
"360°",
"180°",
"540°",
"90°"
],
[
"A quadrilateral with only one pair of parallel sides is a ____.",
"trapezium",
"rhombus",
"rectangle",
"square"
],
[
"Diagonals of a rhombus meet at ____ angles.",
"right",
"acute",
"obtuse",
"straight"
],
[
"Neighbouring angles of a parallelogram add up to ____.",
"180°",
"90°",
"360°",
"270°"
],
[
"Exterior angles of a polygon add up to ____.",
"360°",
"180°",
"540°",
"720°"
]
],
"t": [
[
"Every square is a rectangle.",
1
],
[
"Every rectangle is a square.",
0,
"A rectangle need not have all sides equal."
],
[
"Diagonals of a parallelogram bisect each other.",
1
],
[
"A kite always has four equal sides.",
0,
"Only two pairs of neighbouring sides are equal."
],
[
"The diagonals of a rectangle are equal.",
1
]
],
"m": [
[
"square",
"all sides equal, all right angles"
],
[
"rhombus",
"all sides equal"
],
[
"rectangle",
"all right angles"
],
[
"trapezium",
"one pair of parallel sides"
],
[
"kite",
"two pairs of equal neighbouring sides"
]
],
"d": [
[
"diagonal",
"a line joining opposite corners"
],
[
"parallelogram",
"both pairs of opposite sides parallel"
],
[
"bisect",
"to cut into two equal parts"
],
[
"polygon",
"a closed figure made of straight lines"
]
],
"q": [
[
"Each interior angle of a regular octagon is…",
"135°",
"120°",
"150°",
"108°"
],
[
"A parallelogram has one angle of 70°. The other three angles are…",
"110°, 70°, 110°",
"70°, 70°, 70°",
"110°, 110°, 110°",
"20°, 70°, 20°"
],
[
"The sum of the angles of a quadrilateral is?",
"360°",
"180°",
"540°",
"270°"
],
[
"A quadrilateral with all sides equal and all angles 90° is a?",
"Square",
"Rhombus",
"Kite",
"Trapezium"
],
[
"A quadrilateral with exactly one pair of parallel sides is a?",
"Trapezium",
"Parallelogram",
"Rectangle",
"Kite"
],
[
"The sum of interior angles of a hexagon is?",
"720°",
"540°",
"360°",
"900°"
],
[
"Diagonals of a rhombus meet at?",
"Right angles",
"60°",
"45°",
"They never meet"
]
],
"s": {
"q": "Are the diagonals always equal?",
"bins": [
"Always equal",
"Not always equal"
],
"items": [
[
"square",
0
],
[
"rectangle",
0
],
[
"rhombus",
1
],
[
"kite",
1
],
[
"parallelogram",
1
],
[
"isosceles trapezium",
0
]
]
},
"h": [
[
"Shape hunt",
"🔺",
"Find quadrilaterals at home.",
[
"Look at windows, tiles, books and kites.",
"List 8 objects and name the quadrilateral.",
"Measure one with a ruler: are opposite sides equal?",
"Draw its diagonals on paper."
]
]
]
},
{
"n": 5,
"title": "Number Play",
"unit": "Ganita Prakash Part 1",
"x": [
dsum,
npar
],
"c": [
[
"Divisibility tricks",
"By **2**: last digit even. By **3**: digit sum divisible by 3. By **4**: last two digits make a multiple of 4. By **5**: ends in 0 or 5. By **9**: digit sum divisible by 9. By **10**: ends in 0.",
"🔢"
],
[
"By 11",
"Find the difference between the sums of alternate digits: if it is **0 or a multiple of 11**, the number is divisible by 11. 1331 → (1+3) − (3+1) = 0 ✔.",
"🧮"
],
[
"Even and odd",
"even + even = even; odd + odd = **even**; odd × odd = **odd**. These rules help check answers quickly.",
"⚖️"
],
[
"Number puzzles",
"Digit puzzles like **AB + BA** always give a multiple of 11. Puzzles train **reasoning**: explain why, not just what.",
"🧩"
]
],
"f": [
[
"A number is divisible by 9 if its digit sum is divisible by ____.",
"9",
"3",
"10",
"2"
],
[
"A number ending in 0 or 5 is divisible by ____.",
"5",
"2",
"3",
"4"
],
[
"odd + odd = ____.",
"even",
"odd",
"zero",
"prime"
],
[
"3,124 is divisible by 4 because ____ is a multiple of 4.",
"24",
"31",
"12",
"3"
]
],
"t": [
[
"A number divisible by 9 is always divisible by 3.",
1
],
[
"A number divisible by 3 is always divisible by 9.",
0,
"12 is divisible by 3 but not 9."
],
[
"121 is divisible by 11.",
1
],
[
"The product of two odd numbers is even.",
0,
"odd × odd = odd."
]
],
"m": [
[
"by 2",
"last digit even"
],
[
"by 5",
"ends in 0 or 5"
],
[
"by 3",
"digit sum divisible by 3"
],
[
"by 4",
"last two digits divisible by 4"
],
[
"by 10",
"ends in 0"
]
],
"d": [
[
"divisible",
"can be divided with no remainder"
],
[
"digit sum",
"the total of all the digits"
],
[
"multiple",
"a number made by multiplying"
],
[
"factor",
"a number that divides exactly"
]
],
"q": [
[
"Which number is divisible by both 3 and 4?",
"312",
"314",
"322",
"306"
],
[
"Why is 47 + 74 a multiple of 11?",
"AB + BA = 11 × (A + B)",
"All sums are multiples of 11",
"47 is a multiple of 11",
"74 is a multiple of 11"
],
[
"A number is divisible by 9 if?",
"The sum of its digits is divisible by 9",
"It ends in 9",
"It is odd",
"Its last two digits are 99"
],
[
"Is 2,728 divisible by 11?",
"Yes",
"No",
"Only by 2",
"Only by 7"
],
[
"The sum of two odd numbers is always?",
"Even",
"Odd",
"Prime",
"Zero"
],
[
"Which number is divisible by both 3 and 5?",
"45",
"25",
"33",
"52"
],
[
"A number divisible by 4 must have its last two digits?",
"Divisible by 4",
"Equal to 44",
"Odd",
"Zero only"
]
],
"s": {
"q": "Divisible by 3?",
"bins": [
"Yes",
"No"
],
"items": [
[
"111",
0
],
[
"252",
0
],
[
"1,002",
0
],
[
"999",
0
],
[
"100",
1
],
[
"245",
1
],
[
"1,001",
1
],
[
"58",
1
]
]
},
"h": [
[
"Number plate check",
"🚗",
"Test divisibility.",
[
"Note down 5 car or bike numbers you see.",
"Check each for 2, 3, 5, 9 and 11.",
"Use the digit sum trick.",
"Which number was divisible by the most?"
]
]
]
},
{
"n": 6,
"title": "We Distribute, Yet Things Multiply",
"unit": "Ganita Prakash Part 1",
"x": [
ident,
mental
],
"c": [
[
"Distributive property",
"a × (b + c) = **a × b + a × c**. 7 × 104 = 7 × 100 + 7 × 4 = **728**.",
"➕"
],
[
"Multiplying expressions",
"(a + b)(c + d) = **ac + ad + bc + bd**: every term meets every term.",
"🔗"
],
[
"Identities",
"(a + b)² = **a² + 2ab + b²**; (a − b)² = **a² − 2ab + b²**; (a + b)(a − b) = **a² − b²**.",
"🧮"
],
[
"Mental maths",
"102² = (100 + 2)² = 10000 + 400 + 4 = **10404**. 49 × 51 = 50² − 1² = **2499**.",
"🧠"
]
],
"f": [
[
"(a + b)² = a² + ____ + b².",
"2ab",
"ab",
"2a",
"b"
],
[
"(x + 3)(x − 3) = x² − ____.",
"9",
"6",
"3",
"x"
],
[
"6 × (10 + 4) = 60 + ____.",
"24",
"4",
"10",
"64"
],
[
"(a − b)² = a² − 2ab + ____.",
"b²",
"2b",
"ab",
"a"
]
],
"t": [
[
"(a + b)² = a² + b².",
0,
"The middle term 2ab is missing."
],
[
"99 × 101 = 100² − 1² = 9999.",
1
],
[
"The distributive property helps in mental maths.",
1
],
[
"(x + 2)(x + 3) = x² + 5x + 6.",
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
"(a + b)(a − b)",
"a² − b²"
],
[
"a(b + c)",
"ab + ac"
]
],
"d": [
[
"identity",
"an equation true for all values"
],
[
"expand",
"multiply out the brackets"
],
[
"term",
"a part of an expression joined by + or −"
],
[
"coefficient",
"the number multiplying a letter"
]
],
"q": [
[
"Use an identity: 98² = ?",
"9604",
"9804",
"9600",
"9406"
],
[
"Expand 3(2x + 5).",
"6x + 15",
"6x + 5",
"5x + 15",
"6x + 8"
],
[
"(a + b)(a − b) = ?",
"a² − b²",
"a² + b²",
"(a − b)²",
"2ab"
],
[
"Expand 3(x + 4).",
"3x + 12",
"3x + 4",
"x + 12",
"7x"
],
[
"Using an identity, 51 × 49 = ?",
"2499",
"2500",
"2501",
"2449"
],
[
"(x + 5)² = ?",
"x² + 10x + 25",
"x² + 25",
"x² + 5x + 25",
"x² + 10x + 5"
],
[
"(2a)(3b) = ?",
"6ab",
"5ab",
"6a + b",
"23ab"
]
],
"h": [
[
"Area model",
"🟩",
"See (a + b)² on paper.",
[
"Draw a big square of side a + b (say 5 + 3 cm).",
"Split it into a² , b² and two rectangles ab.",
"Find each area.",
"Check: 25 + 9 + 15 + 15 = 64 = 8²."
]
]
]
},
{
"n": 7,
"title": "Proportional Reasoning – 1",
"unit": "Ganita Prakash Part 1",
"x": [
ratio,
prop
],
"c": [
[
"Ratio",
"A **ratio** compares two quantities of the same kind: 12 boys and 18 girls → 12 : 18 = **2 : 3**.",
"⚖️"
],
[
"Proportion",
"Two ratios are **in proportion** if they are equal: 2 : 3 = 8 : 12.",
"⚖️"
],
[
"Unitary method",
"Find the value of **one**, then of many: 5 pens cost ₹60 → 1 pen ₹12 → 8 pens **₹96**.",
"🖊️"
],
[
"Scaling",
"Recipes, maps and models use proportions. A map scale 1 cm : 5 km means 3 cm on the map is **15 km**.",
"🗺️"
]
],
"f": [
[
"18 : 24 in simplest form is ____.",
"3 : 4",
"4 : 3",
"9 : 12",
"6 : 8"
],
[
"If 4 pens cost ₹48, 1 pen costs ₹____.",
"12",
"16",
"8",
"44"
],
[
"2 : 5 = 6 : ____.",
"15",
"10",
"12",
"30"
],
[
"On a map 1 cm = 10 km. 4 cm = ____ km.",
"40",
"14",
"4",
"400"
]
],
"t": [
[
"A ratio compares quantities of the same kind.",
1
],
[
"3 : 4 and 4 : 3 are the same ratio.",
0,
"Order matters in a ratio."
],
[
"6 : 9 and 2 : 3 are in proportion.",
1
],
[
"To use the unitary method, first find the value of one.",
1
]
],
"m": [
[
"ratio",
"comparison by division"
],
[
"proportion",
"two equal ratios"
],
[
"unitary method",
"value of one first"
],
[
"map scale",
"map length to real length"
]
],
"d": [
[
"ratio",
"a comparison of two quantities"
],
[
"proportion",
"equality of two ratios"
],
[
"scale",
"ratio of drawing size to real size"
],
[
"rate",
"a ratio of two different units, like km per hour"
]
],
"q": [
[
"Share 40 sweets between two children in the ratio 3 : 5. The bigger share?",
"25",
"15",
"24",
"20"
],
[
"A car goes 150 km in 3 hours. At the same speed, how far in 5 hours?",
"250 km",
"200 km",
"300 km",
"180 km"
],
[
"The ratio 12 : 18 in simplest form?",
"2 : 3",
"3 : 2",
"4 : 6",
"6 : 9"
],
[
"If 5 pens cost ₹40, what do 8 pens cost?",
"₹64",
"₹48",
"₹80",
"₹56"
],
[
"Are 2 : 3 and 8 : 12 in proportion?",
"Yes",
"No",
"Only sometimes",
"Cannot say"
],
[
"A map scale is 1 cm : 5 km. 4 cm on the map is?",
"20 km",
"9 km",
"4 km",
"1.25 km"
],
[
"Divide ₹500 between A and B in the ratio 2 : 3. A gets?",
"₹200",
"₹300",
"₹250",
"₹100"
]
],
"h": [
[
"Recipe scaling",
"🍲",
"Cook in proportion.",
[
"Find a recipe for 4 people.",
"Rewrite every amount for 6 people.",
"Check with an adult.",
"Which amounts were hardest to change?"
]
]
]
},
{
"n": 8,
"title": "Fractions in Disguise",
"unit": "Ganita Prakash Part 2",
"x": [
fdis,
pct
],
"c": [
[
"Percent",
"**Percent** means “out of 100”: 35% = 35/100 = 0.35.",
"💯"
],
[
"Changing forms",
"Fraction → percent: multiply by 100. 3/4 = **75%**. Percent → decimal: divide by 100. 8% = **0.08**.",
"🔁"
],
[
"Percent of a number",
"20% of 450 = 20/100 × 450 = **90**.",
"🧮"
],
[
"Increase and decrease",
"A ₹500 bag goes up by 10% → ₹500 + ₹50 = **₹550**. A 10% fall → **₹450**.",
"📊"
],
[
"Profit and loss",
"Profit % = profit ÷ cost price × 100. Bought ₹200, sold ₹250 → profit ₹50 = **25%**.",
"💰"
]
],
"f": [
[
"1/4 = ____%.",
"25",
"40",
"14",
"75"
],
[
"0.6 = ____%.",
"60",
"6",
"0.6",
"600"
],
[
"10% of 300 = ____.",
"30",
"3",
"10",
"300"
],
[
"A 50% increase on ₹80 gives ₹____.",
"120",
"130",
"40",
"85"
],
[
"Profit = selling price − ____.",
"cost price",
"marked price",
"discount",
"tax"
]
],
"t": [
[
"100% of a number is the number itself.",
1
],
[
"25% is the same as 1/4.",
1
],
[
"A 10% increase then a 10% decrease brings you back to the start.",
0,
"₹100 → ₹110 → ₹99."
],
[
"Profit % is found on the cost price.",
1
]
],
"m": [
[
"1/2",
"50%"
],
[
"1/5",
"20%"
],
[
"3/4",
"75%"
],
[
"1/10",
"10%"
],
[
"2/5",
"40%"
]
],
"d": [
[
"percent",
"per hundred"
],
[
"cost price",
"price at which something is bought"
],
[
"selling price",
"price at which something is sold"
],
[
"loss",
"when selling price is less than cost price"
]
],
"q": [
[
"In a test you got 36 out of 40. Your percentage?",
"90%",
"36%",
"80%",
"85%"
],
[
"A shirt is bought for ₹400 and sold for ₹360. Loss percent?",
"10%",
"40%",
"4%",
"9%"
],
[
"25% of 80 = ?",
"20",
"25",
"40",
"8"
],
[
"3/4 as a percentage?",
"75%",
"34%",
"43%",
"7.5%"
],
[
"A price rises from ₹200 to ₹250. Percentage increase?",
"25%",
"50%",
"20%",
"5%"
],
[
"Cost price ₹500, selling price ₹600. Profit percent?",
"20%",
"10%",
"100%",
"16.7%"
],
[
"0.4 as a percentage?",
"40%",
"4%",
"0.4%",
"400%"
]
],
"s": {
"q": "Profit or loss?",
"bins": [
"Profit",
"Loss"
],
"items": [
[
"bought ₹50, sold ₹60",
0
],
[
"bought ₹200, sold ₹180",
1
],
[
"bought ₹90, sold ₹100",
0
],
[
"bought ₹75, sold ₹70",
1
],
[
"bought ₹1,000, sold ₹1,250",
0
],
[
"bought ₹30, sold ₹25",
1
]
]
},
"h": [
[
"Shop percent",
"🛒",
"Read real discounts.",
[
"Look at price tags or ads with “% off”.",
"Work out the new price for three items.",
"Check with a calculator.",
"Which deal saved the most rupees?"
]
]
]
},
{
"n": 9,
"title": "The Baudhayana–Pythagoras Theorem",
"unit": "Ganita Prakash Part 2",
"x": [
pyth,
sqc
],
"c": [
[
"Right triangles",
"In a right triangle the side opposite the right angle is the **hypotenuse**, the longest side.",
"📏"
],
[
"The theorem",
"**hypotenuse² = leg₁² + leg₂²**. For legs 3 and 4: 9 + 16 = 25 = **5²**.",
"🔺"
],
[
"Baudhayana",
"The Indian mathematician **Baudhayana** stated this rule in his **Śulba-sūtra** (about 800 BCE) while making fire altars, long before Pythagoras.",
"📜"
],
[
"Triples",
"Whole numbers that fit are **Pythagorean triples**: (3, 4, 5), (5, 12, 13), (8, 15, 17), (6, 8, 10).",
"🔢"
],
[
"Checking right angles",
"Builders use a 3-4-5 rope to make a perfect **right-angled corner**.",
"🏗️"
]
],
"f": [
[
"The longest side of a right triangle is the ____.",
"hypotenuse",
"base",
"height",
"median"
],
[
"Legs 6 and 8 → hypotenuse ____.",
"10",
"14",
"12",
"48"
],
[
"(5, 12, ____) is a Pythagorean triple.",
"13",
"15",
"17",
"14"
],
[
"The rule was stated in India by ____.",
"Baudhayana",
"Aryabhata",
"Bhaskara",
"Ramanujan"
]
],
"t": [
[
"(7, 24, 25) is a Pythagorean triple.",
1
],
[
"The theorem works for every triangle.",
0,
"Only for right triangles."
],
[
"If a² + b² = c², the triangle with sides a, b, c is right-angled.",
1
],
[
"(2, 3, 4) is a Pythagorean triple.",
0,
"4 + 9 = 13, not 16."
]
],
"m": [
[
"3, 4",
"5"
],
[
"5, 12",
"13"
],
[
"8, 15",
"17"
],
[
"6, 8",
"10"
],
[
"9, 12",
"15"
]
],
"d": [
[
"hypotenuse",
"side opposite the right angle"
],
[
"Pythagorean triple",
"three whole numbers with a² + b² = c²"
],
[
"leg",
"one of the two sides that make the right angle"
],
[
"Śulba-sūtra",
"old Indian text on altar geometry"
]
],
"q": [
[
"A ladder 13 m long reaches 12 m up a wall. How far is its foot from the wall?",
"5 m",
"1 m",
"25 m",
"7 m"
],
[
"A rectangle is 8 cm by 6 cm. Its diagonal?",
"10 cm",
"14 cm",
"12 cm",
"48 cm"
],
[
"In a right triangle with legs 6 and 8, the hypotenuse is?",
"10",
"14",
"12",
"48"
],
[
"Which is a Pythagorean triple?",
"5, 12, 13",
"4, 5, 6",
"2, 3, 4",
"6, 7, 8"
],
[
"The longest side of a right triangle is the?",
"Hypotenuse",
"Base",
"Height",
"Median"
],
[
"The ancient Indian text that stated this theorem is the?",
"Baudhayana Sulba Sutra",
"Arthashastra",
"Rigveda",
"Panchatantra"
],
[
"A ladder 13 m long reaches a wall 12 m high. Its foot is how far from the wall?",
"5 m",
"1 m",
"25 m",
"7 m"
]
],
"h": [
[
"Rope right angle",
"🧵",
"Make a 3-4-5 triangle.",
[
"Tie 12 equal knots-spaces in a string (13 knots).",
"Peg it into a triangle with sides 3, 4 and 5 spaces.",
"Check the corner with a set square.",
"Is it a perfect right angle?"
]
]
]
},
{
"n": 10,
"title": "Proportional Reasoning – 2",
"unit": "Ganita Prakash Part 2",
"x": [
prop,
si,
disc
],
"c": [
[
"Direct proportion",
"When one quantity grows, the other grows **at the same rate**: more kg → more cost. x/y stays **constant**.",
"📊"
],
[
"Inverse proportion",
"When one grows, the other **shrinks**: more workers → **fewer days**. x × y stays **constant**.",
"📊"
],
[
"Simple interest",
"SI = **P × R × T ÷ 100**. ₹2000 at 5% for 3 years → ₹300.",
"🏦"
],
[
"Compound interest",
"Interest is added to the money each year, so next year interest is on a **bigger amount**. It grows faster than simple interest.",
"💰"
],
[
"Discount",
"Selling price = marked price − **discount**. 20% off ₹500 = **₹400**.",
"🏷️"
]
],
"f": [
[
"Speed and time for a fixed distance are in ____ proportion.",
"inverse",
"direct",
"no",
"equal"
],
[
"Cost and number of kilograms are in ____ proportion.",
"direct",
"inverse",
"no",
"reverse"
],
[
"SI on ₹1000 at 10% for 2 years = ₹____.",
"200",
"100",
"1200",
"20"
],
[
"20% discount on ₹300 = ₹____ off.",
"60",
"20",
"240",
"30"
]
],
"t": [
[
"If 4 workers take 6 days, 8 workers take 3 days (same work rate).",
1
],
[
"Compound interest is always less than simple interest after 2 years.",
0,
"Compound interest is more (for positive rates)."
],
[
"In direct proportion x/y is constant.",
1
],
[
"Discount is given on the marked price.",
1
]
],
"m": [
[
"direct proportion",
"x/y constant"
],
[
"inverse proportion",
"x × y constant"
],
[
"simple interest",
"P × R × T / 100"
],
[
"amount",
"principal + interest"
],
[
"discount",
"marked price − selling price"
]
],
"d": [
[
"principal",
"money borrowed or saved"
],
[
"rate of interest",
"interest per ₹100 per year"
],
[
"marked price",
"price written on the tag"
],
[
"inverse proportion",
"one goes up when the other goes down"
]
],
"q": [
[
"12 taps fill a tank in 5 hours. How long would 6 taps take?",
"10 hours",
"2.5 hours",
"5 hours",
"12 hours"
],
[
"₹5,000 at 10% compound interest for 2 years becomes…",
"₹6,050",
"₹6,000",
"₹5,500",
"₹6,100"
],
[
"If 6 workers build a wall in 10 days, how long do 12 workers take?",
"5 days",
"20 days",
"12 days",
"6 days"
],
[
"Simple interest on ₹1,000 at 10% for 3 years?",
"₹300",
"₹100",
"₹330",
"₹1,300"
],
[
"₹1,000 at 10% compound interest for 2 years becomes?",
"₹1,210",
"₹1,200",
"₹1,100",
"₹1,021"
],
[
"A shirt marked ₹800 is sold at 10% discount. Selling price?",
"₹720",
"₹80",
"₹790",
"₹880"
],
[
"Speed and time for a fixed distance are in?",
"Inverse proportion",
"Direct proportion",
"No relation",
"Equal ratio"
]
],
"s": {
"q": "Direct or inverse?",
"bins": [
"Direct",
"Inverse"
],
"items": [
[
"petrol used and distance driven",
0
],
[
"number of pens and their cost",
0
],
[
"workers and days to finish",
1
],
[
"speed and time for a trip",
1
],
[
"hours worked and wages",
0
],
[
"people sharing a pizza and slice size",
1
]
]
},
"h": [
[
"Bank detective",
"🏦",
"Learn about interest.",
[
"Ask a grown-up about a savings account or FD.",
"Note the rate of interest.",
"Find the simple interest on ₹10,000 for 1 year.",
"Why does money grow faster with compound interest?"
]
]
]
},
{
"n": 11,
"title": "Exploring Some Geometric Themes",
"unit": "Ganita Prakash Part 2",
"x": [
sol3
],
"c": [
[
"Solids",
"**3D shapes** have faces, edges and vertices: a cube has **6 faces, 12 edges, 8 vertices**.",
"🧊"
],
[
"Euler’s formula",
"For polyhedra like cubes, prisms and pyramids: **F + V − E = 2**. Cube: 6 + 8 − 12 = 2.",
"🔺"
],
[
"Nets",
"A **net** is a flat pattern that folds into a solid. A cube has **11** different nets.",
"📦"
],
[
"Views",
"A solid looks different from the **top, front and side**. Architects draw all three views.",
"👀"
],
[
"Fractals",
"Shapes like the **Sierpinski triangle** repeat a pattern inside itself again and again.",
"🔺"
]
],
"f": [
[
"A cube has ____ edges.",
"12",
"6",
"8",
"10"
],
[
"For polyhedra F + V − E = ____.",
"2",
"0",
"1",
"4"
],
[
"A flat pattern that folds into a solid is a ____.",
"net",
"face",
"map",
"view"
],
[
"A square pyramid has ____ faces.",
"5",
"4",
"6",
"8"
]
],
"t": [
[
"A cylinder is a polyhedron.",
0,
"A cylinder has curved surfaces, so it is not a polyhedron."
],
[
"A cube has 11 different nets.",
1
],
[
"A triangular prism has 6 vertices.",
1
],
[
"The top view of a cone is a circle.",
1
]
],
"m": [
[
"cube",
"6 faces"
],
[
"triangular prism",
"5 faces"
],
[
"square pyramid",
"5 vertices"
],
[
"tetrahedron",
"4 faces"
],
[
"cuboid",
"8 vertices"
]
],
"d": [
[
"polyhedron",
"a solid with flat polygon faces"
],
[
"edge",
"line where two faces meet"
],
[
"vertex",
"a corner of a solid"
],
[
"net",
"flat shape that folds into a solid"
]
],
"q": [
[
"A solid has 7 faces and 10 vertices. How many edges?",
"15",
"17",
"12",
"20"
],
[
"Which shape has only curved surface and one vertex?",
"Cone",
"Cube",
"Cylinder",
"Prism"
],
[
"Euler’s formula for solids is?",
"F + V − E = 2",
"F + E − V = 2",
"F + V + E = 2",
"F − V − E = 0"
],
[
"How many faces does a cube have?",
"6",
"8",
"12",
"4"
],
[
"How many edges does a cube have?",
"12",
"6",
"8",
"10"
],
[
"A shape that repeats itself at smaller and smaller scales is a?",
"Fractal",
"Net",
"Prism",
"Cylinder"
],
[
"A flat pattern that folds into a solid is called its?",
"Net",
"Edge",
"Vertex",
"View"
]
],
"h": [
[
"Net folding",
"📦",
"Make solids from nets.",
[
"Draw a cross-shaped cube net on stiff paper.",
"Add flaps, cut and fold it.",
"Also try a triangular pyramid net.",
"Count faces, edges and vertices and test F + V − E = 2."
]
]
]
},
{
"n": 12,
"title": "Tales by Dots and Lines",
"unit": "Ganita Prakash Part 2",
"x": [
coord,
med
],
"c": [
[
"Graphs",
"A **graph** shows data as dots and lines. A **line graph** shows change over time, like temperature in a day.",
"📊"
],
[
"Coordinates",
"A point is written (x, y): go **x across**, then **y up**. The origin is **(0, 0)**.",
"📍"
],
[
"Quadrants",
"The axes divide the plane into **4 quadrants**: (+,+) I, (−,+) II, (−,−) III, (+,−) IV.",
"➕"
],
[
"Reading graphs",
"From a graph we can read values, find the **highest and lowest**, and see **trends** (going up or down).",
"🔍"
],
[
"Averages",
"**Mean** = sum ÷ count; **median** = middle value; **mode** = most frequent value.",
"🧮"
]
],
"f": [
[
"The point (0, 0) is called the ____.",
"origin",
"axis",
"quadrant",
"graph"
],
[
"In (4, 7), the x-coordinate is ____.",
"4",
"7",
"11",
"3"
],
[
"The point (−3, 5) lies in quadrant ____.",
"II",
"I",
"III",
"IV"
],
[
"The most frequent value is the ____.",
"mode",
"mean",
"median",
"range"
]
],
"t": [
[
"A line graph is good for showing change over time.",
1
],
[
"(2, 5) and (5, 2) are the same point.",
0,
"Order matters: (x, y)."
],
[
"The median of 3, 8, 5 is 5.",
1
],
[
"Points on the x-axis have y = 0.",
1
]
],
"m": [
[
"origin",
"(0, 0)"
],
[
"x-axis",
"horizontal line"
],
[
"y-axis",
"vertical line"
],
[
"line graph",
"change over time"
],
[
"bar graph",
"comparing groups"
]
],
"d": [
[
"coordinate",
"a number that gives position"
],
[
"axis",
"reference line on a graph"
],
[
"quadrant",
"one of four parts of the plane"
],
[
"trend",
"general direction of change"
]
],
"q": [
[
"Which point lies on the y-axis?",
"(0, 6)",
"(6, 0)",
"(6, 6)",
"(1, 6)"
],
[
"Mean of 4, 8, 6, 10?",
"7",
"6",
"8",
"28"
],
[
"The point (0, 0) is called the?",
"Origin",
"Axis",
"Quadrant",
"Vertex"
],
[
"In (4, 7), the x-coordinate is?",
"4",
"7",
"11",
"3"
],
[
"Which graph is best to show parts of a whole?",
"Pie chart",
"Line graph",
"Histogram",
"Scatter plot"
],
[
"Average of 10, 20, 30 and 40?",
"25",
"20",
"30",
"100"
],
[
"The point (−2, −3) lies in which quadrant?",
"III",
"I",
"II",
"IV"
]
],
"h": [
[
"Temperature graph",
"🌡️",
"Plot a week.",
[
"Note the maximum temperature for 7 days (news or app).",
"Draw axes: days across, °C up.",
"Mark the dots and join them.",
"Which day was hottest? Is there a trend?"
]
]
]
},
{
"n": 13,
"title": "Algebra Play",
"unit": "Ganita Prakash Part 2",
"x": [
lin,
alg
],
"c": [
[
"Expressions",
"**3x + 5** is an expression with terms 3x and 5. **Like terms** have the same letter: 4a + 3a = **7a**.",
"🔤"
],
[
"Equations",
"An **equation** says two expressions are equal: 2x + 3 = 11. Solve by doing the **same thing to both sides**: x = **4**.",
"⚖️"
],
[
"Brackets and both sides",
"5(x − 2) = 3x + 4 → 5x − 10 = 3x + 4 → 2x = 14 → **x = 7**.",
"🧮"
],
[
"Number tricks",
"“Think of a number, double it, add 6, halve it, take away the number: you get **3**.” Algebra explains why: (2n + 6)/2 − n = 3.",
"🎩"
]
],
"f": [
[
"5y + 2y = ____.",
"7y",
"7",
"10y",
"3y"
],
[
"If x + 9 = 15, x = ____.",
"6",
"24",
"9",
"15"
],
[
"If 3x = 21, x = ____.",
"7",
"18",
"63",
"24"
],
[
"Terms with the same letter powers are ____ terms.",
"like",
"unlike",
"equal",
"constant"
]
],
"t": [
[
"3x and 3x² are like terms.",
0,
"The powers differ, so they are unlike."
],
[
"We can add the same number to both sides of an equation.",
1
],
[
"If 2(x + 1) = 10 then x = 4.",
1
],
[
"An expression always has an equal sign.",
0,
"An equation has an equal sign; an expression does not."
]
],
"m": [
[
"x + 4 = 9",
"x = 5"
],
[
"2x = 18",
"x = 9"
],
[
"x/3 = 4",
"x = 12"
],
[
"x − 7 = 4",
"x = 11"
],
[
"4x + 1 = 13",
"x = 3"
]
],
"d": [
[
"variable",
"a letter that stands for a number"
],
[
"equation",
"two expressions joined by ="
],
[
"solution",
"value that makes the equation true"
],
[
"constant",
"a term with no letter"
]
],
"q": [
[
"The sum of three consecutive numbers is 48. The smallest is…",
"15",
"16",
"14",
"17"
],
[
"Solve 7x − 4 = 3x + 12.",
"x = 4",
"x = 2",
"x = 8",
"x = 16"
],
[
"Solve: 3x + 5 = 20.",
"x = 5",
"x = 15",
"x = 25/3",
"x = 3"
],
[
"Solve: 2(x − 3) = 10.",
"x = 8",
"x = 2",
"x = 13/2",
"x = 5"
],
[
"If x = 4, the value of 5x − 7 is?",
"13",
"27",
"20",
"3"
],
[
"Think of a number, double it, add 6, halve it, subtract the number. The result is always?",
"3",
"6",
"0",
"The number"
],
[
"Solve: x/3 = 7.",
"x = 21",
"x = 7/3",
"x = 10",
"x = 4"
]
],
"h": [
[
"Magic trick",
"🎩",
"Try a number trick.",
[
"Ask someone to think of a number.",
"Double it, add 10, halve it, subtract the number.",
"Tell them the answer is 5!",
"Write the algebra to show why it always works."
]
]
]
},
{
"n": 14,
"title": "Area",
"unit": "Ganita Prakash Part 2",
"x": [
area8,
circ
],
"c": [
[
"Basic areas",
"Rectangle = **l × b**. Parallelogram = **base × height**. Triangle = **½ × base × height**.",
"📏"
],
[
"Trapezium",
"Area = **½ × (sum of parallel sides) × height**.",
"📏"
],
[
"Rhombus",
"Area = **½ × d₁ × d₂** (product of diagonals, halved).",
"🔺"
],
[
"Circle",
"Circumference = **2πr**; area = **πr²**, with π ≈ 22/7 ≈ 3.14.",
"⭕"
],
[
"Breaking shapes",
"A strange shape can be split into rectangles, triangles and trapeziums; then **add** the areas.",
"🧩"
]
],
"f": [
[
"Area of a parallelogram = base × ____.",
"height",
"side",
"diagonal",
"perimeter"
],
[
"Area of a triangle = ½ × base × ____.",
"height",
"side",
"base",
"area"
],
[
"Area of a circle = π × ____.",
"r²",
"2r",
"d",
"r"
],
[
"A rhombus with diagonals 6 and 8 has area ____.",
"24",
"48",
"14",
"28"
]
],
"t": [
[
"A parallelogram and a rectangle with the same base and height have the same area.",
1
],
[
"Area is measured in cm.",
0,
"Area is in square units like sq cm."
],
[
"Circumference = 2πr.",
1
],
[
"A trapezium has two pairs of parallel sides.",
0,
"It has only one pair."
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
"rhombus",
"½ × d₁ × d₂"
],
[
"circle",
"πr²"
]
],
"d": [
[
"area",
"the surface a shape covers"
],
[
"height",
"perpendicular distance between base and opposite side"
],
[
"circumference",
"distance around a circle"
],
[
"π (pi)",
"circumference ÷ diameter, about 3.14"
]
],
"q": [
[
"A circle has radius 7 cm. Its area (π = 22/7)?",
"154 sq cm",
"44 sq cm",
"49 sq cm",
"22 sq cm"
],
[
"A trapezium has parallel sides 10 cm and 6 cm, height 4 cm. Area?",
"32 sq cm",
"64 sq cm",
"40 sq cm",
"20 sq cm"
],
[
"Area of a trapezium with parallel sides 6 and 10 cm and height 4 cm?",
"32 cm²",
"64 cm²",
"40 cm²",
"20 cm²"
],
[
"Area of a rhombus with diagonals 8 cm and 6 cm?",
"24 cm²",
"48 cm²",
"14 cm²",
"28 cm²"
],
[
"Area of a circle of radius 7 cm (π = 22/7)?",
"154 cm²",
"44 cm²",
"49 cm²",
"308 cm²"
],
[
"Circumference of a circle of radius 7 cm (π = 22/7)?",
"44 cm",
"22 cm",
"154 cm",
"49 cm"
],
[
"Area of a parallelogram with base 9 cm and height 5 cm?",
"45 cm²",
"14 cm²",
"22.5 cm²",
"28 cm²"
]
],
"h": [
[
"Room floor area",
"🏠",
"Measure a room.",
[
"Measure the length and breadth of a room.",
"Find its area in square metres.",
"If one tile is 0.5 m × 0.5 m, how many tiles cover it?",
"Check by counting real tiles if there are any."
]
]
]
}
] });
})();

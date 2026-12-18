/* ============================================================
   MATH GENERATORS — shared by quiz/index.html (Speed Challenge)
   and quiz/play.html (papers). Needs quiz-shared.js first
   (rand, pickRandom, shuffle, buildNumericOptions, UKG_LEVEL).
   Uses Math.random — play.html swaps in a seeded random while it
   builds a paper so every paper is the same each time.
   ============================================================ */
/* ============================================
   MATH GENERATORS - PROCEDURAL (infinite questions)
   ============================================ */
const LKG_COUNT_ICONS = ['🍎','⭐','🎈','🐶','🐱','🧸','🚗','🌸','🍭','⚽','🦋','🐣'];

// LKG / UKG number order: what comes after, before, or between (max = biggest number used)
function genNumberOrder(max) {
  const kind = pickRandom(['after', 'before', 'between']);
  let n, qText, answer;
  let say;
  if (kind === 'after') { n = rand(1, max - 1); answer = n + 1; qText = 'What comes after ' + n + '?  ' + n + ', __'; say = 'What number comes after ' + n + '?'; }
  else if (kind === 'before') { n = rand(2, max); answer = n - 1; qText = 'What comes before ' + n + '?  __, ' + n; say = 'What number comes before ' + n + '?'; }
  else { n = rand(2, max - 1); answer = n; qText = (n - 1) + ', __, ' + (n + 1) + '  —  What comes in between?'; say = 'What number comes between ' + (n - 1) + ' and ' + (n + 1) + '?'; }
  return { question: qText, speak: say, answer: answer, options: buildNumericOptions(answer, 2), size: 'large' };
}

function genAddSub(level) {
  let a, b, op, answer, qText, size = 'large';
  if (level === 0) {
    // LKG — pure picture counting or tiny picture addition (numbers 1-5),
    // no operators to read, just pictures a pre-reader can count;
    // and numbers in order up to 10 (after / before / between).
    if (Math.random() < 0.3) return genNumberOrder(10);
    const icon = pickRandom(LKG_COUNT_ICONS);
    if (Math.random() < 0.5) {
      a = rand(1, 5);
      qText = icon.repeat(a) + '  —  Count them!';
      answer = a;
    } else {
      a = rand(1, 3); b = rand(1, 3);
      qText = icon.repeat(a) + ' + ' + icon.repeat(b) + ' = ?';
      answer = a + b;
    }
    return { question: qText, answer: answer, options: buildNumericOptions(answer, 3), size: 'pico' };
  }
  if (level === UKG_LEVEL) {
    // UKG — counting up to 10, picture addition and "take away" up to 10,
    // and numbers in order up to 20 (after / before / between).
    if (Math.random() < 0.3) return genNumberOrder(20);
    const icon = pickRandom(LKG_COUNT_ICONS);
    const r = Math.random();
    if (r < 0.3) {
      a = rand(4, 10);
      qText = icon.repeat(a) + '  —  How many?';
      answer = a;
    } else if (r < 0.7) {
      a = rand(1, 5); b = rand(1, 5);
      qText = icon.repeat(a) + ' + ' + icon.repeat(b) + ' = ?';
      answer = a + b;
    } else {
      a = rand(3, 6); b = rand(1, a - 1);
      qText = icon.repeat(a) + '  — take away ' + b + ' — how many are left?';
      answer = a - b;
    }
    return { question: qText, answer: answer, options: buildNumericOptions(answer, 3), size: 'pico' };
  }
  // NCERT Math-Magic: Cl.1 within 20 · Cl.2 two-digit (to 99) · Cl.3 three-digit · Cl.4 four-digit · Cl.5 large numbers
  if (level === 1) { a = rand(0, 10); b = rand(0, 9); }
  else if (level === 2) { a = rand(10, 60); b = rand(5, 39); }
  else if (level === 3) { a = rand(100, 600); b = rand(20, 399); size = 'medium'; }
  else if (level === 4) { a = rand(1000, 5999); b = rand(100, 3999); size = 'medium'; }
  else if (level === 5) { a = rand(10000, 89999); b = rand(1000, 49999); size = 'small'; }
  else if (level <= 7) { a = rand(500, 5000); b = rand(200, 2500); size = 'medium'; }
  else if (level <= 9) { a = rand(1000, 25000); b = rand(500, 12000); size = 'small'; }
  else { a = rand(5000, 99999); b = rand(1000, 50000); size = 'small'; }
  op = Math.random() < 0.5 ? '+' : '−';
  if (op === '+') { answer = a + b; qText = a + ' + ' + b; }
  else {
    if (b > a) { const t = a; a = b; b = t; }
    answer = a - b; qText = a + ' − ' + b;
  }
  // Integers for class 8+
  if (level >= 8 && Math.random() < 0.35) {
    a = rand(-50, 80); b = rand(-40, 60);
    if (Math.random() < 0.5) { answer = a + b; qText = '(' + a + ') + (' + b + ')'; }
    else { answer = a - b; qText = '(' + a + ') − (' + b + ')'; }
    size = 'small';
  }
  const range = Math.max(3, Math.floor(Math.abs(answer) * 0.15) + 2);
  return { question: qText, answer: answer, options: buildNumericOptions(answer, range), size: size };
}

function genMultiply(level) {
  let a, b;
  // NCERT Math-Magic: Cl.2 tables 2–5 · Cl.3 tables to 10 (+ 2-digit × 1-digit) · Cl.4 2-digit × 2-digit · Cl.5 3-digit × 2-digit
  if (level === 1) { a = rand(1, 5); b = rand(1, 5); }
  else if (level === 2) { a = rand(2, 5); b = rand(1, 10); }
  else if (level === 3) { if (Math.random() < 0.3) { a = rand(11, 30); b = rand(2, 5); } else { a = rand(2, 10); b = rand(1, 10); } }
  else if (level === 4) { a = rand(11, 40); b = rand(11, 20); }
  else if (level === 5) { a = rand(101, 499); b = rand(11, 30); }
  else if (level <= 7) { a = rand(12, 99); b = rand(3, 25); }
  else if (level <= 9) { a = rand(-20, 40); b = rand(-12, 18); if (a === 0) a = 7; if (b === 0) b = 5; }
  else { a = rand(15, 120); b = rand(11, 35); }
  // Fractions of a number (class 6–8)
  if (level >= 6 && level <= 8 && Math.random() < 0.3) {
    const whole = rand(12, 120);
    const num = pickRandom([1, 1, 2, 3]);
    const den = pickRandom([2, 3, 4, 5]);
    if (whole % den !== 0) {
      const w2 = Math.floor(whole / den) * den || den * rand(3, 20);
      const answer = (w2 / den) * num;
      return {
        question: 'Find ' + num + '/' + den + ' of ' + w2,
        answer: answer,
        options: buildNumericOptions(answer, Math.max(3, Math.floor(answer * 0.25) + 2)),
        size: 'small'
      };
    }
    const answer = (whole / den) * num;
    return {
      question: 'Find ' + num + '/' + den + ' of ' + whole,
      answer: answer,
      options: buildNumericOptions(answer, Math.max(3, Math.floor(answer * 0.25) + 2)),
      size: 'small'
    };
  }
  // Percent (class 7+)
  if (level >= 7 && Math.random() < 0.25) {
    const base = rand(2, 20) * 10;
    const pct = pickRandom([5, 10, 15, 20, 25, 50]);
    const answer = (base * pct) / 100;
    return {
      question: pct + '% of ' + base + ' = ?',
      answer: answer,
      options: buildNumericOptions(answer, Math.max(3, Math.floor(answer * 0.3) + 2)),
      size: 'small'
    };
  }
  const answer = a * b;
  const qText = a + ' × ' + b;
  const range = Math.max(5, Math.floor(Math.abs(answer) * 0.2) + 3);
  return { question: qText, answer: answer, options: buildNumericOptions(answer, range), size: level >= 6 ? 'medium' : 'large' };
}

function genDivide(level) {
  let divisor, quotient;
  if (level === 1) { divisor = rand(1, 5); quotient = rand(1, 5); }
  else if (level === 2) { divisor = rand(2, 5); quotient = rand(2, 10); }
  else if (level === 3) { divisor = rand(2, 9); quotient = rand(2, 10); }
  // NCERT: Cl.3 sharing using tables · Cl.4 by 1-digit numbers · Cl.5 by 2-digit numbers
  else if (level === 4) { divisor = rand(2, 9); quotient = rand(11, 99); }
  else if (level === 5) { divisor = rand(11, 25); quotient = rand(5, 40); }
  else if (level <= 7) { divisor = rand(4, 25); quotient = rand(6, 40); }
  else if (level <= 9) { divisor = rand(5, 30); quotient = rand(8, 50); }
  else { divisor = rand(6, 40); quotient = rand(10, 60); }
  // Simple linear: ax = b (class 8+)
  if (level >= 8 && Math.random() < 0.35) {
    const x = rand(2, 25);
    const coef = rand(2, 12);
    return {
      question: 'Solve: ' + coef + 'x = ' + (coef * x),
      answer: x,
      options: buildNumericOptions(x, Math.max(3, Math.floor(x * 0.3) + 2)),
      size: 'small'
    };
  }
  const dividend = divisor * quotient;
  const qText = dividend + ' ÷ ' + divisor;
  const range = Math.max(3, Math.floor(quotient * 0.3) + 2);
  return { question: qText, answer: quotient, options: buildNumericOptions(quotient, range), size: level >= 6 ? 'medium' : 'large' };
}

function genMixedMath(level) {
  const ops = level <= 2 ? ['+', '−']
    : level <= 3 ? ['+', '−', '×']
    : level <= 5 ? ['+', '−', '×', '÷']
    : ['+', '−', '×', '÷', '×', '÷'];
  if (level === 6 && Math.random() < 0.5) { const q = genClass6(); q.options = shuffle(q.options); return q; }
  if (level === 7 && Math.random() < 0.5) { const q = genClass7(); q.options = shuffle(q.options); return q; }
  if (level === 8 && Math.random() < 0.5) { const q = Math.random() < 0.7 ? genClass8() : genClass7(); q.options = shuffle(q.options); return q; }
  if (level === 9 && Math.random() < 0.5) { const q = Math.random() < 0.7 ? genClass9() : genClass8(); q.options = shuffle(q.options); return q; }
  if (level >= 10 && Math.random() < 0.5) { const q = Math.random() < 0.7 ? genClass10() : genClass9(); q.options = shuffle(q.options); return q; }
  const op = pickRandom(ops);
  if (op === '+' || op === '−') return genAddSub(level);
  if (op === '×') return genMultiply(Math.max(1, level - 1));
  return genDivide(Math.max(1, level - 1));
}

function genPatterns(level) {
  let types = ['arith'];
  if (level >= 3) types.push('arith2');
  if (level >= 4) types.push('mult');
  if (level >= 6) types.push('square');
  if (level >= 8) types.push('fib');
  const type = pickRandom(types);
  let seq, next, qText;
  if (type === 'arith') {
    const start = rand(1, level <= 2 ? 10 : level <= 5 ? 30 : 80);
    const step = rand(1, level <= 2 ? 3 : level <= 5 ? 6 : 12);
    seq = [start, start + step, start + 2 * step, start + 3 * step];
    next = start + 4 * step;
  } else if (type === 'arith2') {
    const start = rand(2, 40);
    const step = rand(2, level >= 6 ? 15 : 8);
    seq = [start, start + step, start + 2 * step, start + 3 * step];
    next = start + 4 * step;
  } else if (type === 'mult') {
    const start = rand(2, 5);
    const factor = rand(2, level >= 7 ? 4 : 3);
    seq = [start, start * factor, start * factor * factor];
    next = start * factor * factor * factor;
  } else if (type === 'square') {
    const n = rand(2, level >= 8 ? 12 : 8);
    seq = [n * n, (n + 1) * (n + 1), (n + 2) * (n + 2)];
    next = (n + 3) * (n + 3);
  } else {
    let a = 1, b = 1;
    seq = [a, b];
    for (let i = 0; i < 3; i++) { const c = a + b; a = b; b = c; seq.push(c); }
    next = a + b;
    seq = seq.slice(0, 5);
  }
  qText = 'Next number? ' + seq.join(', ') + ', __';
  const range = Math.max(3, Math.floor(Math.abs(next) * 0.2) + 2);
  return { question: qText, answer: next, options: buildNumericOptions(next, range), size: 'small' };
}

/* Class 6 topics (NCERT Ganita Prakash): integers, primes and factors, HCF/LCM, fractions, perimeter and area, angles. */
function genClass6() {
  const t = rand(0, 9), n = (v) => buildNumericOptions(v, 4);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  if (t === 0) { const a = rand(-15, 15), b = rand(-15, 15), add = rand(0, 1), v = add ? a + b : a - b, f = (x) => x < 0 ? '(' + x + ')' : String(x);
    return { question: f(a) + (add ? ' + ' : ' − ') + f(b) + ' = ?', answer: v, options: buildNumericOptions(v, 5), size: 'medium' }; }
  if (t === 1) { const fl = rand(1, 6), down = rand(1, 3) + fl; return { question: 'A lift is at floor ' + fl + '. It goes down ' + down + ' floors. Which floor is it on now? (ground = 0)', answer: fl - down, options: shuffle([fl - down, fl + down, down - fl, fl - down - 1].filter((v, i, a) => a.indexOf(v) === i)).concat([fl - down + 2]).slice(0, 4), size: 'small' }; }
  if (t === 2) { const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], p = pickRandom(P.slice(4));
    const C = [p - 1, p + 1, p + 3, p - 3, p + 5].filter((x) => x > 3 && P.indexOf(x) === -1); return { question: 'Which of these is a prime number?', answer: p, options: shuffle([p].concat(shuffle(C).slice(0, 3))), size: 'small' }; }
  if (t === 3) { const g = rand(2, 12), a = g * rand(2, 9); let b = g * rand(2, 9); if (a === b) b += g; const h = gcd(a, b); return { question: 'HCF of ' + a + ' and ' + b + ' = ?', answer: h, options: shuffle([h, h * 2, 1, h + 1].filter((v, i, x) => x.indexOf(v) === i)).concat([h + 3]).slice(0, 4), size: 'small' }; }
  if (t === 4) { const a = rand(2, 12); let b = rand(2, 15); if (a === b) b++; const l = a * b / gcd(a, b); return { question: 'LCM of ' + a + ' and ' + b + ' = ?', answer: l, options: shuffle([l, l + a, gcd(a, b), a * b === l ? l * 2 : a * b].filter((v, i, x) => x.indexOf(v) === i)).concat([l + b + 1]).slice(0, 4), size: 'small' }; }
  if (t === 5) { const d = pickRandom([4, 5, 6, 8, 10, 12]), a = rand(1, d - 1), b = rand(1, d - 1), k = rand(2, 4); if (a === b) return genClass6();
    return { question: 'Which is bigger: ' + a + '/' + d + ' or ' + (b * k) + '/' + (d * k) + '?', answer: a > b ? a + '/' + d : (b * k) + '/' + (d * k), options: [a + '/' + d, (b * k) + '/' + (d * k), 'Both are equal', 'Cannot say'], size: 'small' }; }
  if (t === 6) { const l = rand(4, 20), w = rand(2, l - 1), area = rand(0, 1), v = area ? l * w : 2 * (l + w);
    return { question: (area ? 'Area' : 'Perimeter') + ' of a rectangle ' + l + ' cm long and ' + w + ' cm wide = ?', answer: v + (area ? ' sq cm' : ' cm'), options: shuffle([l * w + ' sq cm', 2 * (l + w) + ' cm', (l + w) + ' cm', (area ? 2 * l * w + ' sq cm' : 4 * l + ' cm')].filter((x, i, a) => a.indexOf(x) === i)), size: 'small' }; }
  if (t === 7) { const a = rand(15, 165); return { question: 'Two angles on a straight line add up to 180°. One is ' + a + '°. The other is?', answer: 180 - a, options: shuffle([180 - a, 90 - a > 0 ? 90 - a : 360 - a, a, 190 - a].filter((v, i, x) => x.indexOf(v) === i)).concat([170 - a]).slice(0, 4), size: 'small' }; }
  if (t === 8) { const k = pickRandom([['acute', rand(10, 85)], ['obtuse', rand(95, 175)], ['right', 90], ['reflex', rand(190, 350)], ['straight', 180]]);
    return { question: 'An angle of ' + k[1] + '° is called…', answer: k[0] + ' angle', options: shuffle(['acute angle', 'obtuse angle', 'right angle', 'reflex angle', 'straight angle'].filter((x) => x !== k[0] + ' angle')).slice(0, 3).concat([k[0] + ' angle']), size: 'small' }; }
  const a = rand(2, 9), b = rand(2, 9), k = rand(2, 8); if (a === b) return genClass6();
  return { question: 'Share ' + ((a + b) * k) + ' sweets in the ratio ' + a + ' : ' + b + '. How many in the first share?', answer: a * k, options: buildNumericOptions(a * k, Math.max(3, a + 2)), size: 'small' };
}

/* Class 7 topics (NCERT Ganita Prakash, Parts 1 and 2): integers × ÷, expressions, equations, triangles, parallel lines, decimals, fractions, data, large numbers. */
function genClass7() {   // retry until there are four different choices with the answer among them
  for (let i = 0; i < 50; i++) { const q = genClass7Raw(), o = q.options.map(String); if (o.length === 4 && new Set(o).size === 4 && o.indexOf(String(q.answer)) >= 0) return q; }
  return genClass6();
}
function genClass7Raw() {
  const t = rand(0, 9), f = (x) => x < 0 ? '(' + x + ')' : String(x), uniq = (l) => l.filter((v, i, a) => a.indexOf(v) === i);
  const gcd = (a, b) => b ? gcd(b, a % b) : a, fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : (n / g) + '/' + (d / g); };
  if (t === 0) { const a = rand(2, 12) * (rand(0, 1) ? 1 : -1), b = rand(2, 12) * (rand(0, 1) ? 1 : -1);
    if (rand(0, 1)) return { question: f(a) + ' × ' + f(b) + ' = ?', answer: a * b, options: shuffle(uniq([a * b, -a * b, a + b, a * b + 1])).slice(0, 4), size: 'medium' };
    return { question: f(a * b) + ' ÷ ' + f(b) + ' = ?', answer: a, options: shuffle(uniq([a, -a, a * b - b, b === a || b === -a ? a + 1 : b])).slice(0, 4), size: 'medium' }; }
  if (t === 1) { const a = rand(2, 20), b = rand(2, 9), c = rand(2, 9), br = rand(0, 1), v = br ? (a + b) * c : a + b * c;
    return { question: (br ? '(' + a + ' + ' + b + ') × ' + c : a + ' + ' + b + ' × ' + c) + ' = ?', answer: v, options: shuffle(uniq([v, br ? a + b * c : (a + b) * c, a + b + c, v + c])).slice(0, 4), size: 'medium' }; }
  if (t === 2) { const x = rand(2, 15), a = rand(2, 9), b = rand(1, 20); return { question: 'Solve: ' + a + 'x + ' + b + ' = ' + (a * x + b) + '. x = ?', answer: x, options: buildNumericOptions(x, 4), size: 'small' }; }
  if (t === 3) { const a = rand(25, 100), b = rand(20, 150 - a), v = 180 - a - b; return { question: 'Two angles of a triangle are ' + a + '° and ' + b + '°. The third angle = ?', answer: v + '°', options: shuffle(uniq([v, 180 - a, 360 - a - b, v + 10]).map((x) => x + '°')).slice(0, 4), size: 'small' }; }
  if (t === 4) { const a = rand(30, 70), b = rand(30, 70); return { question: 'Exterior angle of a triangle when the two interior opposite angles are ' + a + '° and ' + b + '° = ?', answer: (a + b) + '°', options: shuffle(uniq([a + b, 180 - a - b, Math.abs(a - b) || 5, a + b + 10]).map((x) => x + '°')).slice(0, 4), size: 'small' }; }
  if (t === 5) { const th = rand(40, 140); if (th === 90) return genClass7Raw(); return { question: 'Two parallel lines are cut by a transversal. One angle is ' + th + '°. The co-interior angle (same side, between the lines) = ?', answer: (180 - th) + '°', options: shuffle(uniq([180 - th, th, 360 - th, 190 - th]).map((x) => x + '°')).slice(0, 4), size: 'small' }; }
  if (t === 6) { const h = rand(101, 9999), k = rand(1, 2), m = k === 1 ? 10 : 100, up = rand(0, 1), d = (n, dp) => (n / Math.pow(10, dp)).toFixed(Math.max(0, dp)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    const v = up ? d(h, 2 - k) : d(h, 2 + k); return { question: d(h, 2) + (up ? ' × ' : ' ÷ ') + m + ' = ?', answer: v, options: shuffle(uniq([v, d(h, up ? 3 - k : 1 + k), d(h, up ? 1 - k < 0 ? 0 : 1 - k : 3 + k), d(h, 2)])).slice(0, 4), size: 'small' }; }
  if (t === 7) { const a = rand(1, 7), b = rand(a + 1, 9), c = rand(1, 7), dd = rand(c + 1, 9), v = fr(a * c, b * dd);
    return { question: a + '/' + b + ' × ' + c + '/' + dd + ' = ? (simplest form)', answer: v, options: shuffle(uniq([v, (a + c) + '/' + (b + dd), fr(a * dd, b * c), fr(a * c + 1, b * dd)])).slice(0, 4), size: 'small' }; }
  if (t === 8) { const n = rand(3, 5), m = rand(5, 30), l = []; for (let i = 0; i < n - 1; i++) l.push(m + rand(-6, 6)); l.push(m * n - l.reduce((x, y) => x + y, 0)); if (l[n - 1] < 1) return genClass7Raw();
    return { question: 'Mean (average) of ' + shuffle(l).join(', ') + ' = ?', answer: m, options: buildNumericOptions(m, 3), size: 'small' }; }
  const n = rand(2, 99), cr = rand(0, 1); return { question: n + (cr ? ' crore = how many lakh?' : ' lakh = how many thousand?'), answer: n * 100, options: shuffle(uniq([n * 100, n * 10, n * 1000, n * 100 + 10])).slice(0, 4), size: 'small' };
}

function genClass8() {   // retry until there are four different choices with the answer among them
  for (let i = 0; i < 50; i++) { const q = genClass8Raw(), o = q.options.map(String); if (o.length === 4 && new Set(o).size === 4 && o.indexOf(String(q.answer)) >= 0) return q; }
  return genClass7();
}
function genClass8Raw() {
  const t = rand(0, 11), uniq = (l) => l.filter((v, i, a) => a.indexOf(v) === i), sup = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+c)).join('');
  const four = (ans, wrong) => shuffle(uniq([ans].concat(wrong.filter((w) => w !== ans)))).slice(0, 4);
  if (t === 0) { const n = rand(11, 35); if (rand(0, 1)) return { question: n + '² = ?', answer: n * n, options: four(n * n, [n * 2, n * n + n, (n - 1) * (n - 1), n * n - 1]), size: 'small' };
    return { question: '√' + (n * n) + ' = ?', answer: n, options: four(n, [n + 1, n - 1, n * 2, n + 2]), size: 'small' }; }
  if (t === 1) { const n = rand(2, 12); if (rand(0, 1)) return { question: n + '³ = ?', answer: n * n * n, options: four(n * n * n, [n * n, 3 * n, n * n * n + n, (n + 1) * (n + 1) * (n + 1)]), size: 'small' };
    return { question: '∛' + (n * n * n) + ' = ?', answer: n, options: four(n, [n + 1, n - 1, n * n, 3 * n]), size: 'small' }; }
  if (t === 2) { const a = rand(2, 5), m = rand(2, 6), n = rand(2, 6); if (m === n) return genClass8Raw(); const ans = a + sup(m + n);
    return { question: a + sup(m) + ' × ' + a + sup(n) + ' = ?', answer: ans, options: four(ans, [a + sup(m * n), (2 * a) + sup(m + n), a + sup(Math.abs(m - n))]), size: 'small' }; }
  if (t === 3) { const p = pickRandom([5, 10, 12, 15, 20, 25, 30, 40, 75]), tt = 20 * rand(2, 30), v = p * tt / 100;
    return { question: p + '% of ' + tt + ' = ?', answer: v, options: four(v, [v * 2, tt - v, v + p, v + 10]), size: 'small' }; }
  if (t === 4) { const c = 50 * rand(2, 30), g = 5 * rand(1, 6), sp = c * (100 + g) / 100;
    return { question: 'Bought for ₹' + c + ', sold for ₹' + sp + '. Profit % = ?', answer: g + '%', options: four(g + '%', [(g + 5) + '%', (sp - c) + '%', (g * 2) + '%']), size: 'small' }; }
  if (t === 5) { const P = 1000 * rand(1, 20), r = pickRandom([5, 8, 10, 12, 15]), y = rand(2, 5), I = P * r * y / 100;
    return { question: 'Simple interest on ₹' + P + ' at ' + r + '% a year for ' + y + ' years = ?', answer: '₹' + I, options: four('₹' + I, ['₹' + (P * r / 100), '₹' + (I + P), '₹' + (I * 2)]), size: 'small' }; }
  if (t === 6) { const T = pickRandom([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]]);
    return { question: 'A right triangle has legs ' + T[0] + ' and ' + T[1] + '. Hypotenuse = ?', answer: T[2], options: four(T[2], [T[0] + T[1], T[2] + 1, T[2] - 2, T[1] + 2]), size: 'small' }; }
  if (t === 7) { const a = rand(60, 120), b = rand(60, 120), c = rand(60, 120), d = 360 - a - b - c; if (d < 30 || d > 170) return genClass8Raw();
    return { question: 'Three angles of a quadrilateral are ' + a + '°, ' + b + '° and ' + c + '°. The fourth = ?', answer: d + '°', options: four(d + '°', [(180 - a) + '°', (d + 10) + '°', (d - 10) + '°']), size: 'small' }; }
  if (t === 8) { const n = rand(1, 9), b = pickRandom([20, 30, 40, 50, 100]), x = rand(0, 1) ? b + n : b - n;
    return { question: 'Use (a ± b)²: ' + x + '² = ?', answer: x * x, options: four(x * x, [b * b + n * n, x * x + 2 * n, b * b - n * n, x * x - 10]), size: 'small' }; }
  if (t === 9) { const x = rand(2, 15), a = rand(4, 9), c = rand(1, a - 2), b = rand(1, 20), rhs = (a - c) * x - b;
    return { question: 'Solve: ' + a + 'x − ' + b + ' = ' + c + 'x' + (rhs < 0 ? ' − ' + (-rhs) : ' + ' + rhs) + '. x = ?', answer: x, options: buildNumericOptions(x, 4), size: 'small' }; }
  if (t === 10) { const a = rand(4, 20), b = rand(4, 20), h = 2 * rand(2, 10), v = (a + b) * h / 2;
    return { question: 'Area of a trapezium with parallel sides ' + a + ' cm and ' + b + ' cm and height ' + h + ' cm = ? (sq cm)', answer: v, options: four(v, [(a + b) * h, a * b, (a + b + h) * 2]), size: 'small' }; }
  const r = 7 * rand(1, 5), v = 22 * r * r / 7;
  return { question: 'Area of a circle of radius ' + r + ' cm (π = 22/7) = ? (sq cm)', answer: v, options: four(v, [44 * r / 7, 22 * r / 7, 2 * r * r]), size: 'small' };
}

function genClass10() {   // retry until there are four different choices with the answer among them
  for (let i = 0; i < 50; i++) { const q = genClass10Raw(), o = q.options.map(String); if (o.length === 4 && new Set(o).size === 4 && o.indexOf(String(q.answer)) >= 0) return q; }
  return genClass9();
}
function genClass10Raw() {
  const t = rand(0, 11), uniq = (l) => l.filter((v, i, a) => a.indexOf(v) === i), sgn = (v) => (v < 0 ? ' − ' + (-v) : ' + ' + v);
  const four = (ans, wrong) => shuffle(uniq([ans].concat(wrong.filter((w) => w !== ans)))).slice(0, 4);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : (n / g) + '/' + (d / g); };
  if (t === 0) { const g = rand(2, 12), a = g * rand(2, 9); let b = g * rand(2, 9); if (b === a) b += g; const h = gcd(a, b), l = a * b / h;
    return { question: 'HCF(' + a + ', ' + b + ') = ' + h + '. LCM = ?', answer: l, options: four(l, [a * b, l * 2, h * 2, a + b, l + h]), size: 'small' }; }
  if (t === 1) { const p = rand(-7, 7), q = rand(-7, 7) || 3, S = p + q, P = p * q;
    return { question: 'Sum of the zeros of x²' + (S ? sgn(-S) + 'x' : '') + (P ? sgn(P) : '') + ' = ?', answer: S, options: four(S, [-S, P, S + 1, -P]), size: 'small' }; }
  if (t === 2) { const x = rand(-6, 9), y = rand(-6, 9);
    return { question: 'x + y = ' + (x + y) + ' and x − y = ' + (x - y) + '. x = ?', answer: x, options: four(x, [y, x + y, x - y, -x, x + 1]), size: 'small' }; }
  if (t === 3) { const b = rand(1, 10), c = rand(1, 25), D = b * b - 4 * c, a = D > 0 ? 'Two distinct real roots' : D === 0 ? 'Two equal real roots' : 'No real roots';
    return { question: 'x² + ' + b + 'x + ' + c + ' = 0 has…', answer: a, options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Three real roots'], size: 'small' }; }
  if (t === 4) { const p = rand(-9, 9) || 2, q = rand(-9, 9) || -3; if (p === q) return genClass10Raw(); const S = p + q, P = p * q, a = 'x = ' + Math.min(p, q) + ', ' + Math.max(p, q);
    return { question: 'Solve: x²' + (S ? sgn(-S) + 'x' : '') + (P ? sgn(P) : '') + ' = 0', answer: a, options: four(a, ['x = ' + Math.min(-p, -q) + ', ' + Math.max(-p, -q), 'x = ' + Math.min(p, -q) + ', ' + Math.max(p, -q), 'x = ' + (Math.min(p, q) + 1) + ', ' + Math.max(p, q), 'x = ' + S + ', ' + P]), size: 'small' }; }
  if (t === 5) { const a = rand(1, 15), d = rand(1, 8), n = rand(5, 20), v = n * (2 * a + (n - 1) * d) / 2;
    return { question: 'Sum of the first ' + n + ' terms of ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', … = ?', answer: v, options: four(v, [n * (a + (n - 1) * d), v + d, n * (2 * a + n * d) / 2, v - a]), size: 'small' }; }
  if (t === 6) { const m = rand(1, 3), n = rand(1, 3); if (gcd(m, n) > 1) return genClass10Raw(); const x1 = rand(-5, 5), y1 = rand(-5, 5), dx = (m + n) * rand(-3, 3) || (m + n), dy = (m + n) * rand(-3, 3), px = x1 + m * dx / (m + n), py = y1 + m * dy / (m + n), a = '(' + px + ', ' + py + ')';
    return { question: 'Point dividing (' + x1 + ', ' + y1 + ') and (' + (x1 + dx) + ', ' + (y1 + dy) + ') in ratio ' + m + ' : ' + n + ' = ?', answer: a, options: four(a, ['(' + (x1 + n * dx / (m + n)) + ', ' + (y1 + n * dy / (m + n)) + ')', '(' + (x1 + dx / 2) + ', ' + (y1 + dy / 2) + ')', '(' + py + ', ' + px + ')', '(' + (px + 1) + ', ' + py + ')']), size: 'small' }; }
  if (t === 7) { const v = pickRandom([['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 45°', '1'], ['tan 60°', '√3'], ['tan 30°', '1/√3'], ['sin 45°', '1/√2'], ['cos 90°', '0'], ['sin 90°', '1']]);
    return { question: v[0] + ' = ?', answer: v[1], options: four(v[1], shuffle(['1/2', '√3/2', '1', '√3', '1/√3', '1/√2', '0', '2'])), size: 'small' }; }
  if (t === 8) { const d = 5 * rand(2, 20), k = rand(0, 1);
    if (k) return { question: 'From ' + d + ' m away, a tower top is seen at 45°. Height = ?', answer: d + ' m', options: four(d + ' m', [d + '√3 m', (d / 2) + ' m', (2 * d) + ' m']), size: 'small' };
    return { question: 'From ' + d + ' m away, a tower top is seen at 60°. Height = ?', answer: d + '√3 m', options: four(d + '√3 m', [d + ' m', (2 * d) + ' m', d + '/√3 m']), size: 'small' }; }
  if (t === 9) { const T = pickRandom([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]);
    return { question: 'A point is ' + T[2] + ' cm from the centre of a circle of radius ' + T[0] + ' cm. Tangent length = ? (cm)', answer: T[1], options: four(T[1], [T[2] - T[0], T[2] + T[0], T[0] + T[1], T[1] + 1]), size: 'small' }; }
  if (t === 10) { const x = pickRandom([[14, 90, 154], [7, 180, 77], [21, 60, 231], [28, 45, 308], [42, 30, 462], [21, 120, 462], [35, 72, 770]]);
    return { question: 'Area of a sector, radius ' + x[0] + ' cm, angle ' + x[1] + '° (π = 22/7) = ? (sq cm)', answer: x[2], options: four(x[2], [x[2] * 2, x[2] / 2, x[2] + 22, x[2] + 7]), size: 'small' }; }
  const s = rand(2, 12), w = 6 - Math.abs(7 - s), a = fr(w, 36);
  return { question: 'Two dice are thrown. P(sum = ' + s + ') = ?', answer: a, options: four(a, [fr(w + 1, 36), fr(w, 12), fr(s, 36), '1/6', '1/36']), size: 'small' };
}
function genClass9() {   // retry until there are four different choices with the answer among them
  for (let i = 0; i < 50; i++) { const q = genClass9Raw(), o = q.options.map(String); if (o.length === 4 && new Set(o).size === 4 && o.indexOf(String(q.answer)) >= 0) return q; }
  return genClass8();
}
function genClass9Raw() {
  const t = rand(0, 11), uniq = (l) => l.filter((v, i, a) => a.indexOf(v) === i), sgn = (v) => (v < 0 ? ' − ' + (-v) : ' + ' + v);
  const four = (ans, wrong) => shuffle(uniq([ans].concat(wrong.filter((w) => w !== ans)))).slice(0, 4);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : (n / g) + '/' + (d / g); };
  if (t === 0) { const a = rand(2, 9) * (rand(0, 1) ? 1 : -1), b = rand(-12, 12), x = rand(-5, 6), v = a * x + b;
    return { question: 'If p(x) = ' + a + 'x' + (b ? sgn(b) : '') + ', then p(' + x + ') = ?', answer: v, options: four(v, [a + x + b, a * x - b, -v, v + a]), size: 'small' }; }
  if (t === 1) { const z = rand(-9, 9), a = rand(2, 9), b = -a * z;
    return { question: 'Zero of the polynomial ' + a + 'x' + (b ? sgn(b) : '') + ' is x = ?', answer: z, options: four(z, [-z, b, z + 1, a]), size: 'small' }; }
  if (t === 2) { const r = pickRandom(['√2', '√3', '√5', 'π', '√7', '2 + √3']);
    return { question: 'Which number is irrational?', answer: r, options: four(r, shuffle(['√16', '0.75', '22/7', '−5', '√49', '0.333…']).slice(0, 3)), size: 'small' }; }
  if (t === 3) { const b = pickRandom([[8, 3, 2], [27, 3, 3], [64, 3, 4], [16, 2, 4], [25, 2, 5], [125, 3, 5], [32, 5, 2], [81, 4, 3]]);
    return { question: b[0] + '^(1/' + b[1] + ') = ?', answer: b[2], options: four(b[2], [b[1] * b[2], b[2] * b[2], b[2] + 1, b[2] - 1]), size: 'small' }; }
  if (t === 4) { const a = rand(1, 9), b = rand(1, 9), s = a + b, p = a * b, v = s * s - 2 * p;
    return { question: 'If a + b = ' + s + ' and ab = ' + p + ', then a² + b² = ?', answer: v, options: four(v, [s * s, s * s + 2 * p, s * s - p, v + 2]), size: 'small' }; }
  if (t === 5) { const x = rand(31, 99), y = rand(1, x - 1), d = x * x - y * y;
    return { question: x + '² − ' + y + '² = ?', answer: d, options: four(d, [(x - y) * (x - y), x * x + y * y, d + 2 * y, (x - y) * 2]), size: 'small' }; }
  if (t === 6) { const T = pickRandom([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), x1 = rand(-5, 5), y1 = rand(-5, 5);
    return { question: 'Distance between (' + x1 + ', ' + y1 + ') and (' + (x1 + T[0]) + ', ' + (y1 + T[1]) + ') = ?', answer: T[2], options: four(T[2], [T[0] + T[1], T[2] + 1, T[2] * T[2], T[1]]), size: 'small' }; }
  if (t === 7) { const h = pickRandom([[13, 14, 15, 84], [5, 5, 6, 12], [5, 5, 8, 12], [10, 13, 13, 60], [7, 15, 20, 42], [9, 10, 17, 36], [13, 13, 24, 60], [17, 17, 16, 120]]);
    return { question: 'Area of a triangle with sides ' + h[0] + ', ' + h[1] + ', ' + h[2] + ' cm (Heron’s formula) = ? (sq cm)', answer: h[3], options: four(h[3], [h[0] * h[1] / 2, h[3] * 2, (h[0] + h[1] + h[2]) / 2, h[3] + 6]), size: 'small' }; }
  if (t === 8) { const r = rand(1, 9), b = rand(1, 9), g = rand(1, 6), tot = r + b + g, a = fr(r, tot);
    return { question: 'A bag has ' + r + ' red, ' + b + ' blue and ' + g + ' green balls. P(red) = ?', answer: a, options: four(a, [fr(b, tot), fr(r, tot + 1), fr(g, tot), fr(tot - r, tot), r + '/' + (b + g)]), size: 'small' }; }
  if (t === 9) { const a = rand(-10, 20), d = rand(2, 9) * (rand(0, 3) ? 1 : -1), n = rand(8, 30), v = a + (n - 1) * d;
    return { question: 'AP: ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', … The ' + n + 'th term = ?', answer: v, options: four(v, [a + n * d, v + d, n * d, v - 1]), size: 'small' }; }
  if (t === 10) { const A = rand(50, 130);
    return { question: 'In a cyclic quadrilateral one angle is ' + A + '°. The opposite angle = ?', answer: (180 - A) + '°', options: four((180 - A) + '°', [A + '°', (360 - A) + '°', (180 - A + 10) + '°', Math.abs(90 - A) + '°']), size: 'small' }; }
  const r = 7 * rand(1, 3), h = 3 * rand(1, 10), k = rand(0, 1), cy = 22 * r * r * h / 7;
  if (k) return { question: 'Volume of a cylinder, radius ' + r + ' cm, height ' + h + ' cm (π = 22/7) = ? (cu cm)', answer: cy, options: four(cy, [cy / 3, 44 * r * h / 7, cy * 2, 22 * r * h / 7]), size: 'small' };
  return { question: 'Volume of a cone, radius ' + r + ' cm, height ' + h + ' cm (π = 22/7) = ? (cu cm)', answer: cy / 3, options: four(cy / 3, [cy, cy * 2 / 3, 22 * r * h / 21, cy / 3 + 22]), size: 'small' };
}

function genReasoning(level) {
  if (level === 6 && Math.random() < 0.7) { const q = genClass6(); q.options = shuffle(q.options); return q; }
  if (level === 7 && Math.random() < 0.7) { const q = genClass7(); q.options = shuffle(q.options); return q; }
  if (level === 8 && Math.random() < 0.7) { const q = Math.random() < 0.7 ? genClass8() : genClass7(); q.options = shuffle(q.options); return q; }
  if (level === 9 && Math.random() < 0.7) { const q = Math.random() < 0.7 ? genClass9() : genClass8(); q.options = shuffle(q.options); return q; }
  if (level >= 10 && Math.random() < 0.7) { const q = Math.random() < 0.7 ? genClass10() : genClass9(); q.options = shuffle(q.options); return q; }
  const types = level >= 6 ? ['compare', 'missing', 'word', 'ratio'] : ['compare', 'missing', 'word'];
  const type = pickRandom(types);
  if (type === 'compare') {
    const a = rand(1, level * 25);
    const b = rand(1, level * 25);
    if (a === b) return genReasoning(level);
    const correct = a > b ? 'Greater' : 'Smaller';
    return {
      question: 'Is ' + a + ' greater or smaller than ' + b + '?',
      answer: correct,
      options: shuffle(['Greater', 'Smaller', 'Equal', 'Cannot say']),
      size: 'small'
    };
  } else if (type === 'missing') {
    const a = rand(2, level * 12);
    const b = rand(2, level * 12);
    const sum = a + b;
    return {
      question: a + ' + __ = ' + sum,
      answer: b,
      options: buildNumericOptions(b, Math.max(3, Math.floor(b * 0.3) + 2)),
      size: 'large'
    };
  } else if (type === 'ratio') {
    const a = rand(2, 9);
    const b = rand(2, 9);
    const k = rand(2, 8);
    return {
      question: 'Share ' + ((a + b) * k) + ' in the ratio ' + a + ' : ' + b + '. How big is the first share?',
      answer: a * k,
      options: buildNumericOptions(a * k, Math.max(3, a + 2)),
      size: 'small'
    };
  } else {
    const items = level <= 2 ? rand(2, 8) : level <= 5 ? rand(5, 30) : rand(20, 120);
    const more = level <= 2 ? rand(1, 5) : level <= 5 ? rand(2, 20) : rand(10, 80);
    const total = items + more;
    return {
      question: 'Ravi has ' + items + ' apples. He gets ' + more + ' more. How many now?',
      answer: total,
      options: buildNumericOptions(total, 4),
      size: 'small'
    };
  }
}


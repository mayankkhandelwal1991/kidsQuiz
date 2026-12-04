/* Class 3 Maths — "learn the chapter" pages for 'I Did It' Mathematics 3 (format: syllabus/learn.js).
   Every chapter: picture cards (learn), solved examples (worked), several ways to solve (ways),
   games and things to try at home. Explanations are our own words, following the book's chapters. */
(function () {
  'use strict';
  var V = SYLL.V, S = SYLL.steps, F = SYLL.F, ico = SYLL.ico, K = V.k;
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function P(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mix(a) { return KQA.shuffle(a); }
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function words(n) {
    if (!n) return 'Zero';
    var s = [];
    if (n >= 1000) { s.push(ONES[Math.floor(n / 1000)] + ' thousand'); n %= 1000; }
    if (n >= 100) { s.push(ONES[Math.floor(n / 100)] + ' hundred'); n %= 100; }
    if (n >= 20) s.push(TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '')); else if (n) s.push(ONES[n]);
    var t = s.join(' ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function d4() { return R(1, 9) * 1000 + R(0, 9) * 100 + R(0, 9) * 10 + R(0, 9); }
  function last(w) { return w.st[w.st.length - 1].v; }       // the finished column sum, as a picture
  function expd(n) { var d = String(n).split(''), L = d.length, o = []; d.forEach(function (c, i) { if (+c) o.push(K(F(+c * Math.pow(10, L - 1 - i)), L - 1 - i)); }); return o.join(' + ') || '0'; }
  function pc(kind) { return V.piece(kind, 1).replace('class="lpcs"', 'style="display:inline-flex"'); }
  var BLOCKS = [{ v: 1000, l: '<b class="lk3">1000</b>', pc: pc('th') }, { v: 100, l: '<b class="lk2">100</b>', pc: pc('h') }, { v: 10, l: '<b class="lk1">10</b>', pc: pc('t') }, { v: 1, l: '<b class="lk0">1</b>', pc: pc('o') }];
  var CH = {};

  /* ===================== 1. Numbers up to 10000 ===================== */
  CH[1] = {
    learn: [
      { t: 'Ones, tens and hundreds', x: 'Remember: **10 ones make 1 ten**, and **10 tens make 1 hundred**. We bundle small things into bigger groups, so counting becomes easy.',
        v: V.row(V.piece('o', 10), V.txt('=', 30, 1.3), V.piece('t', 1, 1.5)) + V.row(V.piece('t', 10, 2), V.txt('=', 30, 3.3), V.piece('h', 1, 3.5)) },
      { t: 'Meet one thousand!', x: 'What comes after 999? Add one more and we get **1000, one thousand**. **10 hundreds make 1 thousand.** A thousand is like a big cube made of 10 flats.',
        v: V.row(V.piece('h', 10), V.txt('=', 30, 1.4), V.piece('th', 1, 1.6)) + V.big('999 + 1 = <b class="lk3">1,000</b>') },
      { t: 'A 4-digit number', x: '**3426** has 4 digits. It has **3 thousands, 4 hundreds, 2 tens and 6 ones**. Each colour shows a place.',
        v: V.col(V.num(3426), V.blocks(3426)) },
      { t: 'The place value chart', x: 'Each digit lives in its own house: **Th** (thousands), **H** (hundreds), **T** (tens) and **O** (ones). The bottom row shows what each digit is **worth**.',
        v: V.chart(3426, { val: 1 }) },
      { t: 'Face value and place value', x: 'In **3426**, the digit 4 sits in the hundreds place. Its **face value** is just **4**. Its **place value** is **400**, because it means 4 hundreds.',
        v: V.big(K('3', 3) + V.hl(K('4', 2)) + K('2', 1) + K('6', 0) + '<br><span style="font-size:20px">face value = 4 · place value = <b class="lk2">400</b></span>') },
      { t: 'On the abacus', x: 'An abacus shows a number with beads. Count the beads on each spike: **2** thousands, **0** hundreds, **5** tens and **7** ones make **2057**. An empty spike means **zero**.',
        v: V.row(V.abacus(2057), V.num(2057)) },
      { t: 'Zero keeps the place', x: '**3006** and **306** are very different! In 3006 the zeros say "no hundreds and no tens", but they keep the 3 in the **thousands** place.',
        v: V.row(V.col(V.num(3006, 32), V.blocks(3006)), V.col(V.num(306, 32), V.blocks(306))) },
      { t: 'Number names', x: 'Read a 4-digit number from the left. **3426 = Three thousand four hundred twenty-six.** We put a comma after the thousands, **3,426**, so big numbers are easy to read.',
        v: V.big('3,426<br><span style="font-size:20px">Three thousand four hundred twenty-six</span>') },
      { t: 'Expanded form', x: 'The **expanded form** opens a number up to show every place: **3426 = 3000 + 400 + 20 + 6**.',
        v: V.big(V.num(3426, 34) + '<br>= ' + expd(3426), 1) },
      { t: 'Which is bigger?', x: 'A number with **more digits** is bigger: 1000 is more than 999. If both have 4 digits, compare from the **left**. In **4521** and **4389** the thousands are the same, so look at the hundreds: **5 is more than 3**, so 4521 is bigger.',
        v: V.big('4<span class="lhl">5</span>21 &nbsp;<b style="color:#16a34a">&gt;</b>&nbsp; 4<span class="lhl">3</span>89') },
      { t: 'The signs > and <', x: 'The sign **>** means "is greater than" and **<** means "is less than". The open mouth always eats the **bigger** number! 🐊',
        v: V.big('7,250 <b class="lk3">&gt;</b> 7,205<br>2,980 <b class="lk3">&lt;</b> 3,001<br>4,000 <b>=</b> 4,000', 1) },
      { t: 'Before, after and between', x: 'The number **after** is 1 more; the number **before** is 1 less. After 4999 comes **5000**. Before 4999 is **4998**. **Between** 4998 and 5000 is **4999**.',
        v: V.line(4996, 5002, 1, [[4999, 5000]], { mark: [4999] }) },
      { t: 'Putting numbers in order', x: '**Ascending order** goes up like stairs: smallest first. **Descending order** comes down: biggest first.',
        v: V.bars(['1,205', '2,340', '3,018', '4,500'], [1205, 2340, 3018, 4500], { step: 1000 }) + V.big('1,205 → 2,340 → 3,018 → 4,500', 1) },
      { t: 'Biggest and smallest numbers', x: 'With the digits **5, 2, 8, 0**: for the **biggest** number, put the biggest digit first: **8520**. For the **smallest**, put the smallest first, but **0 cannot come first**, so it is **2058**.',
        v: V.big('5 · 2 · 8 · 0<br>biggest: <b class="lk1">8,520</b><br>smallest: <b class="lk0">2,058</b>', 1) },
      { t: 'From 1,000 to 10,000', x: 'The **smallest** 4-digit number is **1000** and the **biggest** is **9999**. Add 1 to 9999 and you get **10,000 (ten thousand)**, the smallest 5-digit number!',
        v: V.big('1,000 … 9,999 → <b class="lk4">10,000</b>') },
      { t: 'Odd and even', x: 'Look at the **ones digit**. If it is 0, 2, 4, 6 or 8 the number is **even**: things can be put in pairs. If it is 1, 3, 5, 7 or 9 it is **odd**: one is left without a partner. 7 socks: one sock is alone, so 7 is odd.',
        v: V.pics('🧦', 7, { per: 2, px: 32 }) },
      { t: 'Rounding to the nearest ten', x: '**47** is between 40 and 50, and it is **nearer to 50**. So 47 rounds to **50**. Rule: if the ones digit is **5 or more**, round **up**; if it is **less than 5**, round **down**.',
        v: V.line(40, 50, 1, [[47, 50, 'nearer']], { mark: [47], every: 5 }) },
      { t: 'Roman numerals', x: 'The Romans wrote numbers with letters: **I = 1, V = 5, X = 10**. A smaller letter **after** a bigger one adds (VI = 6). A smaller letter **before** takes away (IV = 4). XII = 10 + 2 = 12. We see them on some clocks!',
        v: V.table([['I', 'II', 'III', 'IV', 'V'], ['1', '2', '3', '4', '5'], ['VI', 'VII', 'VIII', 'IX', 'X'], ['6', '7', '8', '9', '10']]) }
    ],
    worked: [
      { t: 'Write a number in the chart, expanded form and words', g: function () {
        var n = d4();
        return { head: 'Write ' + F(n) + ' in 3 ways', st: [
          { t: 'Step 1: the place value chart', x: 'Put each digit in its house, starting from the **ones** on the right.', v: V.chart(n, { val: 1 }) },
          { t: 'Step 2: expanded form', x: 'Write what each digit is worth and add them: **' + F(n) + ' = ' + String(expd(n)).replace(/<[^>]*>/g, '') + '**. (A 0 adds nothing, so we can leave it out.)', v: V.big(expd(n), 1) },
          { t: 'Step 3: number name', x: 'Read from the left: thousands, then hundreds, then tens and ones: **' + words(n) + '**.', v: V.big(V.num(n, 36) + '<br><span style="font-size:20px">' + words(n) + '</span>') }
        ] };
      } },
      { t: 'Compare two numbers', g: function () {
        var a = d4(), b = Math.floor(a / 100) * 100 + R(0, 99); if (b === a) b = a + 1;
        var A1 = String(a), B1 = String(b), i = 0; while (A1[i] === B1[i]) i++;
        var big = a > b ? a : b, pl = ['thousands', 'hundreds', 'tens', 'ones'][i];
        function hl(s) { return s.split('').map(function (c, k) { return k === i ? V.hl(c) : c; }).join(''); }
        return { head: 'Which is bigger: ' + F(a) + ' or ' + F(b) + '?', st: [
          { t: 'Step 1: count the digits', x: 'Both have **4 digits**, so we must compare place by place, from the left.', v: V.big(F(a) + ' &nbsp; ' + F(b)) },
          { t: 'Step 2: find the first different place', x: (i ? 'The digits are the same until the **' + pl + '** place. ' : '') + 'In the ' + pl + ': **' + A1[i] + '** and **' + B1[i] + '**.', v: V.big(hl(A1) + ' &nbsp; ' + hl(B1)) },
          { t: 'Step 3: the answer', x: (A1[i] > B1[i] ? A1[i] + ' is more than ' + B1[i] : B1[i] + ' is more than ' + A1[i]) + ', so **' + F(big) + '** is bigger. ' + F(a) + (a > b ? ' > ' : ' < ') + F(b) + '.', v: V.big(F(a) + ' <b class="lk3">' + (a > b ? '&gt;' : '&lt;') + '</b> ' + F(b)) }
        ] };
      } },
      { t: 'Make the biggest and smallest number', g: function () {
        var d = []; while (d.length < 4) { var x = R(0, 9); if (d.indexOf(x) < 0) d.push(x); }
        if (d.indexOf(0) < 0 && Math.random() < 0.6) d[R(0, 3)] = 0;
        var up = d.slice().sort(), dn = up.slice().reverse(), sm = up.slice();
        if (sm[0] === 0) { var k = 1; while (sm[k] === 0) k++; sm[0] = sm[k]; sm[k] = 0; }
        return { head: 'Digits: ' + d.join(', '), st: [
          { t: 'Biggest number', x: 'Put the digits from **biggest to smallest**: the biggest digit goes in the thousands place. Biggest = **' + F(+dn.join('')) + '**.', v: V.num(+dn.join(''), 44) },
          { t: 'Smallest number', x: 'Put the digits from **smallest to biggest**' + (d.indexOf(0) >= 0 ? '. But a number cannot start with **0**, so swap the 0 with the next smallest digit' : '') + '. Smallest = **' + F(+sm.join('')) + '**.', v: V.num(+sm.join(''), 44) },
          { t: 'Check', x: 'Every digit is used **once**, and the smallest has 4 digits. ✓', v: V.big(F(+dn.join('')) + ' &gt; ' + F(+sm.join(''))) }
        ] };
      } },
      { t: 'Round a number to the nearest 10 and 100', g: function () {
        var n = R(102, 998); if (n % 10 === 0) n += 3;
        var t = Math.round(n / 10) * 10, lo10 = Math.floor(n / 10) * 10, h = Math.round(n / 100) * 100, lo100 = Math.floor(n / 100) * 100;
        return { head: 'Round ' + n, st: [
          { t: 'Nearest 10', x: n + ' is between ' + lo10 + ' and ' + (lo10 + 10) + '. The ones digit is **' + n % 10 + '**, which is ' + (n % 10 >= 5 ? '5 or more, so round **up**' : 'less than 5, so round **down**') + ': **' + t + '**.', v: V.line(lo10, lo10 + 10, 1, [[n, t]], { mark: [n], every: 5 }) },
          { t: 'Nearest 100', x: n + ' is between ' + lo100 + ' and ' + (lo100 + 100) + '. Look at the **tens digit**: ' + Math.floor(n / 10) % 10 + ', ' + (Math.floor(n / 10) % 10 >= 5 ? 'so round **up**' : 'so round **down**') + ': **' + h + '**.', v: V.line(lo100, lo100 + 100, 10, [[n, h]], { mark: [n], every: 50 }) }
        ] };
      } }
    ],
    ways: [
      { t: 'Show 2,345 in 5 ways', head: 'Show <b>2,345</b>', m: [
        { t: 'Blocks', ic: '🧱', st: [{ x: '**2** big cubes (thousands), **3** flats (hundreds), **4** rods (tens) and **5** small cubes (ones).', v: V.blocks(2345) }] },
        { t: 'Abacus', ic: '🧮', st: [{ x: 'Put **2** beads on Th, **3** on H, **4** on T and **5** on O.', v: V.abacus(2345) }] },
        { t: 'Place value chart', ic: '📋', st: [{ x: 'Each digit in its own column, with its value below.', v: V.chart(2345, { val: 1 }) }] },
        { t: 'Expanded form', ic: '➕', st: [{ x: '**2000 + 300 + 40 + 5** = 2345.', v: V.big(expd(2345), 1) }] },
        { t: 'Number name', ic: '🔤', st: [{ x: '**Two thousand three hundred forty-five.**', v: V.big('Two thousand three hundred forty-five', 1) }] }
      ] },
      { t: 'Which is bigger: 3,746 or 3,764?', head: '3,746 &nbsp;or&nbsp; 3,764 ?', m: [
        { t: 'Place by place', ic: '🔍', st: [
          { x: 'Thousands: 3 and 3, the **same**. Hundreds: 7 and 7, the **same**.', v: V.big('<span class="lhl">37</span>46 &nbsp; <span class="lhl">37</span>64') },
          { x: 'Tens: **4** and **6**. 6 is more, so **3,764 is bigger**.', v: V.big('37<span class="lhl">4</span>6 &lt; 37<span class="lhl">6</span>4') }] },
        { t: 'Number line', ic: '📏', st: [{ x: 'On a number line, the number further to the **right** is bigger. 3,764 is to the right.', v: V.line(3740, 3770, 2, [], { mark: [3746, 3764], every: 10 }) }] },
        { t: 'Abacus', ic: '🧮', st: [{ x: 'Look at the tens spikes: **4 beads** and **6 beads**. More beads in the same place → bigger number.', v: V.row(V.abacus(3746), V.abacus(3764)) }] },
        { t: 'Blocks', ic: '🧱', st: [{ x: 'Both have 3 cubes and 7 flats. 3,764 has **2 more rods** (tens), so it is bigger even though it has fewer ones.', v: V.col(V.blocks(3746), V.blocks(3764)) }] }
      ] }
    ],
    games: [
      { t: 'Build the number', s: 'Use blocks to make the number', ty: 'build', g: function () { var n = R(1, 5) * 1000 + R(0, 9) * 100 + R(0, 9) * 10 + R(0, 9); return { q: 'Make <b>' + F(n) + '</b> with blocks', target: n, parts: BLOCKS }; } },
      { t: 'Number staircase', s: 'Put numbers in order', ty: 'order', g: function () {
        var s = {}, a = []; while (a.length < 4) { var x = d4(); if (!s[x]) { s[x] = 1; a.push(x); } }
        var up = Math.random() < 0.5; a.sort(function (p, q) { return up ? p - q : q - p; });
        return { q: up ? 'Tap from <b>smallest</b> to biggest' : 'Tap from <b>biggest</b> to smallest', items: a.map(F) };
      } },
      { t: 'Number name match', s: 'Match numbers and their names', ty: 'match', g: function () {
        var a = d4(), b = Math.floor(a / 1000) * 1000 + R(0, 9) * 100 + (a % 100), c = R(1, 9) * 1000 + R(0, 9) * 10;
        if (b === a) b = a + 100 > 9999 ? a - 100 : a + 100; if (c === a || c === b) c += 1;
        return { q: 'Match each number to its name', pairs: [[F(a), words(a)], [F(b), words(b)], [F(c), words(c)]] };
      } },
      { t: 'Place value detective', s: 'What is the digit worth?', ty: 'keypad', g: function () {
        var n = d4(), s = String(n), i = R(0, 3); if (s[i] === '0') i = 0;
        var v = +s[i] * Math.pow(10, 3 - i);
        return { q: 'What is the <b>place value</b> of the coloured digit?<br><span style="font-size:40px">' + s.split('').map(function (c, k) { return k === i ? V.hl(c) : c; }).join('') + '</span>', a: v };
      } },
      { t: 'Odd or even?', ty: 'sort', g: function () { var n = d4(); return { q: 'Is this number odd or even?', item: F(n), bins: ['Even', 'Odd'], bin: n % 2, tip: 'Look at the ones digit: ' + n % 10 + '.' }; } },
      { t: 'Before or after?', s: 'Type the number', ty: 'keypad', g: function () {
        var n = R(1001, 9998), k = R(0, 2);
        if (k === 0) return { q: 'What comes just <b>after</b> ' + F(n) + '?', a: n + 1 };
        if (k === 1) return { q: 'What comes just <b>before</b> ' + F(n) + '?', a: n - 1 };
        return { q: 'What comes <b>between</b> ' + F(n - 1) + ' and ' + F(n + 1) + '?', a: n };
      } }
    ],
    home: [
      { t: 'Number hunt', ic: '🔎', x: 'Find **big numbers** around your home.', list: ['Look for 4-digit numbers: the year on a calendar, prices on boxes, car number plates, page numbers of a thick book.', 'Write down 5 of them.', 'Read each one aloud, like "two thousand twenty-six".', 'Put them in order from smallest to biggest.'] },
      { t: 'Digit cards game', ic: '🃏', x: 'Play with a family member.', list: ['Write the digits 0 to 9 on 10 small pieces of paper.', 'Mix them and pick 4 cards each.', 'Each of you makes the **biggest** number you can. Bigger number wins a point!', 'Next round, make the **smallest** number (remember: 0 cannot be first).'] },
      { t: 'Coin bundles', ic: '🪙', x: 'Understand tens and hundreds with things at home.', list: ['Take 100 small things (rajma, buttons or beads).', 'Make bundles of 10. How many bundles? (10!)', 'So 10 tens = 1 hundred. Imagine 10 such heaps: that is **one thousand**.'] }
    ]
  };

  /* ===================== 2. Addition ===================== */
  CH[2] = {
    learn: [
      { t: 'What is adding?', x: 'Adding means **putting together**. 3 apples and 4 apples make **7 apples**. We write **3 + 4 = 7**. The answer of an addition is called the **sum**.',
        v: V.row(V.pics('🍎', 3), V.txt('+', 30, 0.4), V.pics('🍏', 4, { dt: 0.15 }), V.txt('= 7', 30, 1.2)) },
      { t: 'Two magic rules', x: 'Adding **0** changes nothing: 25 + 0 = 25. And the **order does not matter**: 4 + 9 = 9 + 4 = 13. Tip: start from the **bigger** number and count on!',
        v: V.big('25 + 0 = 25<br>4 + 9 = 9 + 4 = 13', 1) },
      { t: 'Add tens and hundreds in your head', x: '**30 + 40**: 3 tens and 4 tens make 7 tens = **70**. **300 + 500**: 3 hundreds and 5 hundreds = **800**. In the same way, 2000 + 3000 = **5000**.',
        v: V.row(V.piece('t', 3), V.txt('+', 30, 0.5), V.piece('t', 4, 0.6), V.txt('= 70', 30, 1.3)) + V.big('300 + 500 = 800<br>2,000 + 3,000 = 5,000', 1) },
      { t: 'Adding in columns', x: 'Write the numbers one under the other: **ones under ones, tens under tens**. Add the ones first, then the tens, hundreds and thousands. 1342 + 2415 = **3757**.',
        v: last(S.add(1342, 2415)) },
      { t: 'What is carrying?', x: '8 ones + 5 ones = **13 ones**. But each place can only hold up to 9! So we swap **10 ones for 1 ten**: 13 ones = 1 ten and 3 ones. The 1 ten goes to the tens place. This is called **carrying**.',
        v: V.row(V.piece('o', 13), V.txt('→', 30, 1.8), V.piece('t', 1, 2), V.piece('o', 3, 2.2)) },
      { t: 'Carrying in columns', x: 'Write the carried 1 small, **above the next place**, and add it in. In 2568 + 1475 we carry three times: ones, tens and hundreds.',
        v: last(S.add(2568, 1475)) },
      { t: 'Adding three numbers', x: 'Add **two numbers first**, then add the third. 125 + 230 + 314: 125 + 230 = 355, then 355 + 314 = **669**. Or write all three in columns and add each place.',
        v: V.big('125 + 230 = 355<br>355 + 314 = <b class="lk1">669</b>', 1) },
      { t: 'Clue words', x: 'Some words in a story tell us to **add**: **in all, altogether, total, sum, both together, how many now**.',
        v: V.big('➕ in all · altogether · total<br>sum · both together', 1) },
      { t: 'Guess first: estimate', x: 'Before adding, make a quick guess. **398 + 207** is about **400 + 200 = 600**. The real answer, **605**, is close to 600, so it looks right!',
        v: V.line(380, 620, 20, [[400, 600, '+200']], { mark: [398, 605], every: 40 }) },
      { t: 'Check your sum', x: 'To check, **take away** one number from the sum. You should get the other number. 605 − 207 = 398 ✓',
        v: V.big('398 + 207 = 605<br>605 − 207 = 398 ✓', 1) }
    ],
    worked: [
      { t: 'Add 3-digit numbers with carrying', g: function () { return S.add(R(150, 699), R(150, 299)); } },
      { t: 'Add 4-digit numbers with carrying', g: function () { return S.add(R(1100, 4999), R(1100, 4999)); } },
      { t: 'A story sum', head: 'A school has 1,245 boys and 1,368 girls. How many children are there in all?', st: [
        { t: 'Read and find the clue', x: 'The words **"in all"** tell us to **add** the boys and the girls.', v: V.big('1,245 boys + 1,368 girls') },
        { t: 'Write the sum', x: 'Write the numbers in columns: ones under ones.', v: S.add(1245, 1368).st[0].v }
      ].concat(S.add(1245, 1368).st.slice(1, -1)).concat([{ t: 'Write the answer', x: 'There are **2,613 children** in all. Always write the answer with its word: children.', v: last(S.add(1245, 1368)) }]) }
    ],
    ways: [
      { t: '46 + 38', head: '46 + 38 = ?', m: [
        { t: 'Number line', ic: '📏', st: [{ x: 'Start at **46**. Jump **+30** to 76, then **+8** to **84**.', v: V.line(40, 90, 2, [[46, 76], [76, 84]], { every: 10 }) }] },
        { t: 'Break apart', ic: '✂️', st: [{ x: 'Add tens: 40 + 30 = **70**. Add ones: 6 + 8 = **14**. Then 70 + 14 = **84**.', v: V.big(K('40', 1) + ' + ' + K('30', 1) + ' = 70<br>' + K('6', 0) + ' + ' + K('8', 0) + ' = 14<br>70 + 14 = <b>84</b>', 1) }] },
        { t: 'Make a ten', ic: '🔟', st: [{ x: '46 needs **4** to make 50. Take 4 from 38 (leaves 34). Now 50 + 34 = **84**. Friendly numbers are easier!', v: V.big('46 + <span class="lhl">4</span> = 50<br>38 − <span class="lhl">4</span> = 34<br>50 + 34 = <b>84</b>', 1) }] },
        { t: 'Blocks', ic: '🧱', st: [
          { x: 'Put 46 and 38 together: 7 rods and **14** small cubes.', v: V.row(V.blocks(46), V.txt('+'), V.blocks(38)) },
          { x: 'Swap 10 cubes for 1 rod: **8 rods and 4 cubes = 84**.', v: V.blocks(84) }] },
        { t: 'Columns', ic: '📝', st: S.add(46, 38).st }
      ] },
      { t: '298 + 145', head: '298 + 145 = ?', m: [
        { t: 'Make a hundred', ic: '💯', st: [{ x: '298 is just **2 less than 300**. Take 2 from 145: 298 + 2 = 300, and 145 − 2 = 143. So 300 + 143 = **443**.', v: V.big('298 + 2 = 300<br>300 + 143 = <b>443</b>', 1) }] },
        { t: 'Add 300, take 2', ic: '🔙', st: [{ x: 'Adding 298 is almost adding 300. 145 + 300 = 445. We added **2 too many**, so 445 − 2 = **443**.', v: V.line(140, 460, 20, [[145, 445], [445, 443]], { every: 80 }) }] },
        { t: 'Columns', ic: '📝', st: S.add(298, 145).st }
      ] }
    ],
    games: [
      { t: 'Quick sums', s: 'Add tens and hundreds in your head', ty: 'keypad', g: function () {
        var k = R(0, 2), a, b;
        if (k === 0) { a = R(1, 8) * 10; b = R(1, 9 - a / 10) * 10; } else if (k === 1) { a = R(1, 8) * 100; b = R(1, 9 - a / 100) * 100; } else { a = R(1, 8) * 1000; b = R(1, 9 - a / 1000) * 1000; }
        return { q: F(a) + ' + ' + F(b) + ' = ?', a: a + b };
      } },
      { t: 'Column sums', s: 'Add with carrying', ty: 'keypad', g: function () { var a = R(105, 699), b = R(105, 299), w = S.add(a, b); return { q: 'Add:', v: '<div class="lv">' + w.st[0].v + '</div>', a: a + b }; } },
      { t: 'Make 100', s: 'Match pairs that add up to 100', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 4) { var a = R(1, 19) * 5; if (!s[a] && !s[100 - a] && a !== 50) { s[a] = 1; p.push([String(a), String(100 - a)]); } }
        return { q: 'Match the numbers that make <b>100</b>', pairs: p };
      } },
      { t: 'Missing number', s: 'Find what is hiding', ty: 'keypad', g: function () { var a = R(12, 89), c = R(a + 5, 99); return { q: a + ' + <b>?</b> = ' + c, a: c - a, tip: 'Think: ' + c + ' − ' + a + ' = ' + (c - a) + '.' }; } },
      { t: 'Story sums', s: 'Read and add', ty: 'keypad', g: function () {
        var a = R(120, 480), b = R(110, 450), t = P([
          ['A shop sold ' + a + ' pencils on Monday and ' + b + ' on Tuesday. How many pencils in all?', 'pencils'],
          ['A train has ' + a + ' people. At a station ' + b + ' more get on. How many people now?', 'people'],
          ['A farmer has ' + a + ' hens and ' + b + ' ducks. How many birds altogether?', 'birds']]);
        return { q: t[0], a: a + b, post: ' ' + t[1] };
      } }
    ],
    home: [
      { t: 'Shopping bill', ic: '🧾', x: 'Next time someone goes shopping, look at the bill together.', list: ['Pick two things from the bill.', 'Add their prices in your notebook.', 'Check your answer with the bill or a calculator.'] },
      { t: 'Book pages', ic: '📚', x: 'Take two story books.', list: ['Look at the last page number of each book.', 'Add them: how many pages altogether?', 'Guess first, then add and check!'] },
      { t: 'Walking steps', ic: '👣', x: 'Count steps around the house.', list: ['Count steps from your room to the kitchen.', 'Then from the kitchen to the door.', 'Add them to find the total steps.'] }
    ]
  };

  /* ===================== 3. Subtraction ===================== */
  CH[3] = {
    learn: [
      { t: 'Taking away', x: '**Subtraction** means taking away. There were 7 balloons and 3 flew away. 7 − 3 = **4** balloons are left. The answer of a subtraction is called the **difference**.',
        v: V.pics('🎈', 7, { cross: 3, px: 40 }) },
      { t: 'How many more?', x: 'Subtraction also **compares** two groups. Red has 9 marbles and blue has 5. Red has 9 − 5 = **4 more**.',
        v: V.col(V.pics('🔴', 9), V.pics('🔵', 5)) },
      { t: 'Special rules', x: 'Take away **0** and nothing changes: 58 − 0 = 58. Take away **the same number** and nothing is left: 58 − 58 = 0. And remember: we always take the **smaller number from the bigger** one.',
        v: V.big('58 − 0 = 58<br>58 − 58 = 0', 1) },
      { t: 'Take away tens and hundreds', x: '70 − 30: 7 tens − 3 tens = 4 tens = **40**. 800 − 300 = **500**. 6000 − 2000 = **4000**.',
        v: V.row(V.pics('🟩', 7, { cross: 3, px: 26 })) + V.big('70 − 30 = 40<br>800 − 300 = 500', 1) },
      { t: 'Subtracting in columns', x: 'Write the **bigger number on top**, places lined up. Start from the **ones**. 4875 − 2341 = **2534**.',
        v: last(S.sub(4875, 2341)) },
      { t: 'What is borrowing?', x: 'In **52 − 27**, the ones are 2 − 7: we cannot take 7 from 2! So we **open one ten**: 1 ten = 10 ones. Now 5 tens and 2 ones become **4 tens and 12 ones**.',
        v: V.row(V.blocks(52), V.txt('→', 30, 0.8), '<span class="lgrp">' + V.piece('t', 4, 1) + '<small class="lk1">4 tens</small></span><span class="lgrp">' + V.piece('o', 12, 1.5) + '<small class="lk0">12 ones</small></span>') },
      { t: 'Borrowing in columns', x: 'Cross out the digit you borrow from and write the new numbers on top. 12 − 7 = 5 and 4 − 2 = 2, so 52 − 27 = **25**.',
        v: last(S.sub(52, 27)) },
      { t: 'Bigger borrowing', x: 'We may borrow in more than one place. Here is **5342 − 2768**: we borrow for the ones, the tens and the hundreds.',
        v: last(S.sub(5342, 2768)) },
      { t: 'Borrowing across zeros', x: 'In **500 − 236**, the ones and the tens are both 0. Go to the **hundreds**: 5 becomes 4, the tens become 10. Borrow one ten: the tens become **9** and the ones become **10**. Now subtract!',
        v: last(S.sub(500, 236)) },
      { t: 'Clue words', x: 'These words tell us to **subtract**: **left, remain, how many more, how many fewer, difference, take away, spent, gave away, lost**.',
        v: V.big('➖ left · how many more<br>difference · gave away · spent', 1) },
      { t: 'Check with adding', x: 'Add the **answer** and the **number you took away**. You must get the top number. 25 + 27 = 52 ✓',
        v: V.big('52 − 27 = 25<br>25 + 27 = 52 ✓', 1) }
    ],
    worked: [
      { t: 'Subtract 3-digit numbers with borrowing', g: function () { var a = R(40, 89) * 10 + R(0, 7), b; do { b = R(120, a - 50); } while (a % 10 >= b % 10); return S.sub(a, b); } },
      { t: 'Borrow across zeros', g: function () { var a = R(2, 9) * 1000 + P([0, 0, 3]), b = R(1100, a - 300); return S.sub(a, b); } },
      { t: 'A story sum', head: 'Meena had ₹ 750. She spent ₹ 485 on a bag. How much money is left?', st: [
        { t: 'Read and find the clue', x: '**"Spent"** and **"left"** tell us to **subtract**: 750 − 485.', v: V.big('₹ 750 − ₹ 485') }
      ].concat(S.sub(750, 485).st.slice(0, -1)).concat([{ t: 'Write the answer', x: 'Meena has **₹ 265** left. Check: 265 + 485 = 750 ✓', v: last(S.sub(750, 485)) }]) }
    ],
    ways: [
      { t: '52 − 27', head: '52 − 27 = ?', m: [
        { t: 'Jump back', ic: '⬅️', st: [{ x: 'Start at **52**. Jump back **20** to 32, then back **7** to **25**.', v: V.line(20, 55, 1, [[52, 32], [32, 25]], { every: 5 }) }] },
        { t: 'Count up', ic: '⬆️', st: [{ x: 'Start at **27** and count up to 52: 27 → 30 is **3**, 30 → 50 is **20**, 50 → 52 is **2**. 3 + 20 + 2 = **25**.', v: V.line(25, 55, 1, [[27, 30], [30, 50], [50, 52]], { every: 5 }) }] },
        { t: 'Same difference', ic: '⚖️', st: [{ x: 'Add **3 to both** numbers: the difference stays the same! 55 − 30 = **25**. Much easier!', v: V.big('52 − 27<br>↓ +3 &nbsp; ↓ +3<br>55 − 30 = <b>25</b>', 1) }] },
        { t: 'Blocks', ic: '🧱', st: [
          { x: '52 is 5 rods and 2 cubes. We need to take away 7 cubes, so open one rod: **4 rods, 12 cubes**.', v: V.row('<span class="lgrp">' + V.piece('t', 4) + '<small>4 tens</small></span><span class="lgrp">' + V.piece('o', 12, 0.5) + '<small>12 ones</small></span>') },
          { x: 'Take away 2 rods and 7 cubes. Left: **2 rods and 5 cubes = 25**.', v: V.blocks(25) }] },
        { t: 'Columns', ic: '📝', st: S.sub(52, 27).st }
      ] },
      { t: '1000 − 368', head: '1,000 − 368 = ?', m: [
        { t: 'Use 999', ic: '9️⃣', st: [{ x: 'Subtracting from 1000 needs a lot of borrowing. Trick: take from **999** instead (no borrowing!): 999 − 368 = 631. Then add the 1 back: **632**.', v: V.big('999 − 368 = 631<br>631 + 1 = <b>632</b>', 1) }] },
        { t: 'Count up', ic: '⬆️', st: [{ x: '368 → 370 is **2**, 370 → 400 is **30**, 400 → 1000 is **600**. 2 + 30 + 600 = **632**.', v: V.line(300, 1000, 50, [[368, 400, '+32'], [400, 1000]], { every: 100 }) }] },
        { t: 'Columns', ic: '📝', st: S.sub(1000, 368).st }
      ] }
    ],
    games: [
      { t: 'Quick take-away', s: 'Subtract tens and hundreds in your head', ty: 'keypad', g: function () { var k = R(0, 2), m = [10, 100, 1000][k], a = R(3, 9) * m, b = R(1, a / m - 1) * m; return { q: F(a) + ' − ' + F(b) + ' = ?', a: a - b }; } },
      { t: 'Borrow or not?', s: 'Do we need to borrow?', ty: 'sort', g: function () { var a = R(30, 99), b = R(11, a - 5), need = a % 10 < b % 10 ? 0 : 1; return { q: 'Do we need to <b>borrow</b> in the ones?', item: a + ' − ' + b, bins: ['Yes, borrow', 'No borrowing'], bin: need, tip: 'Ones: ' + a % 10 + ' and ' + b % 10 + '.' }; } },
      { t: 'Column take-away', s: 'Subtract with borrowing', ty: 'keypad', g: function () { var a = R(300, 999), b = R(101, a - 20); return { q: 'Subtract:', v: '<div class="lv">' + S.sub(a, b).st[0].v + '</div>', a: a - b }; } },
      { t: 'Match the difference', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 4) { var a = R(20, 99), b = R(5, a - 3); if (!s[a - b]) { s[a - b] = 1; p.push([a + ' − ' + b, String(a - b)]); } }
        return { q: 'Match each subtraction to its answer', pairs: p };
      } },
      { t: 'Story take-away', s: 'Read and subtract', ty: 'keypad', g: function () {
        var a = R(300, 900), b = R(110, a - 60), t = P([
          ['A library had ' + a + ' books. ' + b + ' books were given to children. How many books are left?', 'books'],
          ['A baker made ' + a + ' cakes and sold ' + b + '. How many cakes remain?', 'cakes'],
          ['A tank has ' + a + ' litres of water. ' + b + ' litres are used. How much is left?', 'litres']]);
        return { q: t[0], a: a - b, post: ' ' + t[1] };
      } }
    ],
    home: [
      { t: 'Money left', ic: '💰', x: 'Play shop with real coins or paper money.', list: ['Start with ₹ 100.', 'Buy something for ₹ 37 (or any price).', 'How much is left? Subtract, then count the real money to check.'] },
      { t: 'Age difference', ic: '🎂', x: 'Ask the ages of family members.', list: ['How much older is Papa than you?', 'How much older is Dadi than Mummy?', 'Write each as a subtraction sum.'] },
      { t: 'Count down', ic: '🚀', x: 'Count backwards like a rocket launch!', list: ['Count down from 100 in 10s: 100, 90, 80 …', 'Then from 1000 in 100s.', 'Then from 50 in 5s.'] }
    ]
  };

  /* ===================== 4. Multiplication ===================== */
  CH[4] = {
    learn: [
      { t: 'Equal groups', x: 'There are **3 plates** with **4 laddoos** on each. 4 + 4 + 4 = **12 laddoos**. When groups are **equal**, we can multiply instead of adding again and again.',
        v: V.groups(12, 4, '🍪') },
      { t: 'The × sign', x: 'Instead of 4 + 4 + 4, we write **3 × 4 = 12**, and say "3 times 4 is 12". The answer of a multiplication is called the **product**.',
        v: V.big('4 + 4 + 4 = 12<br>3 × 4 = <b class="lk1">12</b>', 1) },
      { t: 'Arrays', x: 'Things in **rows and columns** make an array. 3 rows of 5 flowers = 15. Turn it around: 5 rows of 3 is also 15. So **3 × 5 = 5 × 3**. The order does not change the product!',
        v: V.row(V.array(3, 5, '🌼'), V.txt('=', 30, 1.2), V.array(5, 3, '🌼')) },
      { t: 'Skip counting', x: '**4 × 3**: jump 3 at a time, four times: 3, 6, 9, **12**. Skip counting is how times tables are made.',
        v: V.line(0, 15, 1, [[0, 3], [3, 6], [6, 9], [9, 12]], { every: 3 }) },
      { t: 'The magic of 1 and 0', x: '**Any number × 1 = the same number**: 9 × 1 = 9. **Any number × 0 = 0**: 9 plates with nothing on them have **0** laddoos!',
        v: V.big('9 × 1 = 9<br>9 × 0 = 0', 1) + V.row('<span class="lplate"></span><span class="lplate"></span><span class="lplate"></span>') },
      { t: 'Times table tricks', x: '**× 2**: double the number. **× 5**: the answer ends in 0 or 5. **× 10**: put a 0 at the end. **× 9**: the digits add up to 9 (9 × 4 = 36, and 3 + 6 = 9).',
        v: V.table([['× 2', 'double', '7 × 2 = 14'], ['× 5', 'ends in 0 or 5', '7 × 5 = 35'], ['× 10', 'add a 0', '7 × 10 = 70'], ['× 9', 'digits add to 9', '7 × 9 = 63']]) },
      { t: 'Multiply by 10 and 100', x: '× 10: put **one zero** at the end: 23 × 10 = **230**. × 100: put **two zeros**: 23 × 100 = **2300**.',
        v: V.big('23 × 10 = 23<b class="lk4">0</b><br>23 × 100 = 23<b class="lk4">00</b>', 1) },
      { t: 'Multiply in columns', x: 'For **23 × 3**: multiply the ones (3 × 3 = 9), then the tens (2 × 3 = 6). 23 × 3 = **69**.',
        v: last(S.mul(23, 3)) },
      { t: 'Multiply with carrying', x: 'If a place gets 10 or more, **carry** to the next place, just like adding. 347 × 6: 7 × 6 = 42, write 2, carry 4… Answer **2082**.',
        v: last(S.mul(347, 6)) },
      { t: 'Bigger numbers: break apart', x: 'To find **23 × 12**, break 12 into 10 and 2: 23 × 10 = 230 and 23 × 2 = 46. Add: 230 + 46 = **276**.',
        v: V.big('23 × 10 = 230<br>23 × 2 = 46<br>230 + 46 = <b>276</b>', 1) },
      { t: 'Clue words', x: 'These words often mean **multiply**: **each, every, times, rows of, packets of … in all**. "5 boxes with 6 crayons each" → 5 × 6 = 30.',
        v: V.row(V.groups(30, 6, '🖍️')) }
    ],
    worked: [
      { t: 'Multiply a 2-digit number', g: function () { return S.mul(R(13, 49), R(3, 9)); } },
      { t: 'Multiply a 3-digit number', g: function () { return S.mul(R(112, 389), R(2, 8)); } },
      { t: 'Multiply by a 2-digit number', g: function () {
        var a = R(12, 45), b = R(11, 19), t = b % 10;
        return { head: a + ' × ' + b + ' = ?', st: [
          { t: 'Break the 2-digit number', x: b + ' = 10 + ' + t + '. We multiply ' + a + ' by each part.', v: V.big(b + ' = <b class="lk1">10</b> + <b class="lk0">' + t + '</b>') },
          { t: 'Multiply by 10', x: a + ' × 10 = **' + a * 10 + '** (put a zero at the end).', v: V.big(a + ' × 10 = ' + a * 10) },
          { t: 'Multiply by ' + t, x: a + ' × ' + t + ' = **' + a * t + '**.', v: V.big(a + ' × ' + t + ' = ' + a * t) },
          { t: 'Add the parts', x: a * 10 + ' + ' + a * t + ' = **' + a * b + '**. So ' + a + ' × ' + b + ' = ' + a * b + '.', v: V.big(a * 10 + ' + ' + a * t + ' = <b>' + a * b + '</b>') }
        ] };
      } },
      { t: 'A story sum', head: 'There are 8 boxes. Each box has 24 mangoes. How many mangoes in all?', st: [
        { t: 'Read and find the clue', x: '**8 boxes**, **24 in each**. Equal groups, so we **multiply**: 24 × 8.', v: V.groups(24, 6, '🥭') }
      ].concat(S.mul(24, 8).st.slice(0, -1)).concat([{ t: 'Write the answer', x: 'There are **192 mangoes** in all.', v: last(S.mul(24, 8)) }]) }
    ],
    ways: [
      { t: '6 × 7', head: '6 × 7 = ?', m: [
        { t: 'Add again and again', ic: '➕', st: [{ x: '6 groups of 7: 7 + 7 + 7 + 7 + 7 + 7 = **42**.', v: V.big('7 + 7 + 7 + 7 + 7 + 7 = 42', 1) }] },
        { t: 'Array', ic: '🔲', st: [{ x: '6 rows of 7 dots. Count them: **42**.', v: V.array(6, 7, '🟣', 22) }] },
        { t: 'Skip count', ic: '🦘', st: [{ x: 'Jump 7 six times: 7, 14, 21, 28, 35, **42**.', v: V.line(0, 49, 7, [[0, 7], [7, 14], [14, 21], [21, 28], [28, 35], [35, 42]]) }] },
        { t: 'Break apart', ic: '✂️', st: [{ x: 'Break 7 into 5 + 2. 6 × 5 = 30 and 6 × 2 = 12. 30 + 12 = **42**.', v: V.big('6 × 5 = 30<br>6 × 2 = 12<br>30 + 12 = <b>42</b>', 1) }] },
        { t: 'Double it', ic: '✌️', st: [{ x: '6 is double 3. Find 3 × 7 = 21, then double it: 21 + 21 = **42**.', v: V.big('3 × 7 = 21<br>21 × 2 = <b>42</b>', 1) }] }
      ] },
      { t: '24 × 3', head: '24 × 3 = ?', m: [
        { t: 'Break apart', ic: '✂️', st: [{ x: '24 = 20 + 4. 20 × 3 = 60 and 4 × 3 = 12. 60 + 12 = **72**.', v: V.big('20 × 3 = 60<br>4 × 3 = 12<br>60 + 12 = <b>72</b>', 1) }] },
        { t: 'Add 3 times', ic: '➕', st: [{ x: '24 + 24 + 24 = 48 + 24 = **72**.', v: V.big('24 + 24 + 24 = 72', 1) }] },
        { t: 'Blocks', ic: '🧱', st: [{ x: '3 groups of 2 rods and 4 cubes: 6 rods and 12 cubes. 12 cubes = 1 rod and 2 cubes. So **7 rods, 2 cubes = 72**.', v: V.row(V.blocks(24), V.blocks(24), V.blocks(24)) + V.blocks(72) }] },
        { t: 'Columns', ic: '📝', st: S.mul(24, 3).st }
      ] }
    ],
    games: [
      { t: 'Times table race', s: 'Tables 2 to 10', ty: 'keypad', n: 8, g: function () { var a = R(2, 10), b = R(2, 10); return { q: a + ' × ' + b + ' = ?', a: a * b }; } },
      { t: 'Count the array', s: 'Rows × columns', ty: 'keypad', g: function () { var r = R(2, 6), c = R(2, 8), e = P(['🍓', '⭐', '🌼', '🟢', '🍩']); return { q: r + ' rows of ' + c + '. How many in all?', v: '<div class="lv">' + V.array(r, c, e, 24) + '</div>', a: r * c }; } },
      { t: 'Match the facts', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 4) { var a = R(2, 9), b = R(2, 9); if (!s[a * b]) { s[a * b] = 1; p.push([a + ' × ' + b, String(a * b)]); } }
        return { q: 'Match each fact to its product', pairs: p };
      } },
      { t: 'Times 10 and 100', ty: 'keypad', g: function () { var a = R(2, 99), m = P([10, 100]); return { q: a + ' × ' + m + ' = ?', a: a * m }; } },
      { t: 'Story times', s: 'Read and multiply', ty: 'keypad', g: function () {
        var a = R(3, 9), b = R(11, 35), t = P([
          [a + ' boxes have ' + b + ' crayons each. How many crayons in all?', 'crayons'],
          ['A bus has ' + b + ' seats. How many seats are there in ' + a + ' buses?', 'seats'],
          ['One packet has ' + b + ' biscuits. How many biscuits in ' + a + ' packets?', 'biscuits']]);
        return { q: t[0], a: a * b, post: ' ' + t[1] };
      } }
    ],
    home: [
      { t: 'Egg tray arrays', ic: '🥚', x: 'Look at an egg tray or a muffin tray.', list: ['Count the rows and the columns.', 'Write a multiplication: rows × columns.', 'Count all the holes to check!'] },
      { t: 'Wheel count', ic: '🚲', x: 'Count wheels on the road or in your building parking.', list: ['How many bicycles? Each has 2 wheels.', 'How many cars? Each has 4 wheels.', 'Multiply to find the total wheels.'] },
      { t: 'Button arrays', ic: '🔘', x: 'Use 12 buttons, coins or beans.', list: ['Arrange them in equal rows.', 'How many different arrays can you make? (1 × 12, 2 × 6, 3 × 4 …)', 'Draw them in your notebook.'] }
    ]
  };

  /* ===================== 5. Division ===================== */
  CH[5] = {
    learn: [
      { t: 'Sharing equally', x: '12 sweets are shared **equally** among 3 friends. Give one to each friend, again and again, until none are left. Each friend gets **4**. We write **12 ÷ 3 = 4**.',
        v: V.share(12, 3, '🍬') },
      { t: 'Making equal groups', x: 'Division also means **making groups**. 12 sweets are packed in bags of 4. How many bags? **3 bags**. 12 ÷ 4 = 3.',
        v: V.groups(12, 4, '🍬') },
      { t: 'Names in division', x: 'In **12 ÷ 3 = 4**: 12 is the **dividend** (what we share), 3 is the **divisor** (how many we share among), and 4 is the **quotient** (what each gets).',
        v: V.big(K('12', 3) + ' ÷ ' + K('3', 0) + ' = ' + K('4', 1) + '<br><span style="font-size:17px"><span class="lk3">dividend</span> · <span class="lk0">divisor</span> · <span class="lk1">quotient</span></span>') },
      { t: 'Division undoes multiplication', x: 'An array of 3 rows of 4 gives a **fact family**: 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4 and 12 ÷ 4 = 3. To divide, think of the **times table**!',
        v: V.row(V.array(3, 4, '🍓', 26), V.big('3 × 4 = 12<br>4 × 3 = 12<br>12 ÷ 3 = 4<br>12 ÷ 4 = 3', 1)) },
      { t: 'Take away again and again', x: '12 ÷ 4: take away 4 again and again until you reach 0: 12 → 8 → 4 → 0. We took away **3 times**, so 12 ÷ 4 = **3**.',
        v: V.line(0, 12, 1, [[12, 8], [8, 4], [4, 0]], { every: 2 }) },
      { t: 'Division rules', x: 'A number ÷ **1** = the same number: 8 ÷ 1 = 8. A number ÷ **itself** = 1: 8 ÷ 8 = 1. **0 ÷** a number = 0: 0 ÷ 8 = 0. We can **never divide by 0**.',
        v: V.big('8 ÷ 1 = 8<br>8 ÷ 8 = 1<br>0 ÷ 8 = 0', 1) },
      { t: 'The remainder', x: 'Share 14 cookies among 3 children: each gets **4**, and **2** are left over. The leftover is the **remainder**. 14 ÷ 3 = 4, remainder 2. The remainder is always **smaller than the divisor**.',
        v: V.share(14, 3, '🍪') },
      { t: 'Long division', x: 'For bigger numbers we use **long division**. Divide from the **left** (the biggest place). Repeat 4 steps: **Divide, Multiply, Subtract, Bring down**. 84 ÷ 4 = **21**.',
        v: S.div(84, 4).st[S.div(84, 4).st.length - 1].v },
      { t: 'Long division with a remainder', x: '157 ÷ 5: 15 ÷ 5 = 3, then bring down 7: 7 ÷ 5 = 1, remainder 2. So 157 ÷ 5 = **31, remainder 2**.',
        v: S.div(157, 5).st[S.div(157, 5).st.length - 1].v },
      { t: 'Check your answer', x: 'Multiply the **quotient by the divisor** and add the **remainder**. You should get the dividend. 31 × 5 + 2 = 155 + 2 = **157** ✓',
        v: V.big('quotient × divisor + remainder<br>= dividend', 1) },
      { t: 'Divide by 10', x: 'A number ending in 0 divided by **10**: just remove the last zero! 70 ÷ 10 = **7**, 350 ÷ 10 = **35**.',
        v: V.big('70 ÷ 10 = 7<br>350 ÷ 10 = 35', 1) }
    ],
    worked: [
      { t: 'Divide a 2-digit number', g: function () { var b = R(2, 9), q = R(11, Math.floor(99 / b)); return S.div(b * q, b); } },
      { t: 'Divide with a remainder', g: function () { var b = R(3, 9), q = R(5, Math.floor(98 / b)), r = R(1, b - 1); return S.div(b * q + r, b); } },
      { t: 'Divide a 3-digit number', g: function () { var b = R(2, 9), q = R(Math.ceil(100 / b) + 1, Math.floor(999 / b)); return S.div(b * q + (Math.random() < 0.4 ? R(1, b - 1) : 0) - 0, b); } },
      { t: 'A story sum', head: '96 pencils are packed equally in 8 boxes. How many pencils are in each box?', st: [
        { t: 'Read and find the clue', x: '**"Equally"** and **"in each"** tell us to **divide**: 96 ÷ 8.', v: V.big('96 ÷ 8 = ?') }
      ].concat(S.div(96, 8).st.slice(0, -1)).concat([{ t: 'Write the answer', x: 'Each box has **12 pencils**. Check: 12 × 8 = 96 ✓', v: S.div(96, 8).st[S.div(96, 8).st.length - 1].v }]) }
    ],
    ways: [
      { t: '24 ÷ 4', head: '24 ÷ 4 = ?', m: [
        { t: 'Share', ic: '🤲', st: [{ x: 'Deal 24 things onto 4 plates, one at a time. Each plate gets **6**.', v: V.share(24, 4, '🍇') }] },
        { t: 'Make groups', ic: '⭕', st: [{ x: 'Ring groups of 4. How many groups? **6**.', v: V.groups(24, 4, '🍇') }] },
        { t: 'Jump back', ic: '⬅️', st: [{ x: 'From 24, jump back 4 each time until 0: 6 jumps. So **6**.', v: V.line(0, 24, 2, [[24, 20], [20, 16], [16, 12], [12, 8], [8, 4], [4, 0]], { every: 4 }) }] },
        { t: 'Times table', ic: '✖️', st: [{ x: 'Ask: **4 × what = 24**? 4 × 6 = 24, so 24 ÷ 4 = **6**.', v: V.big('4 × <span class="lhl">6</span> = 24<br>24 ÷ 4 = <b>6</b>', 1) }] },
        { t: 'Array', ic: '🔲', st: [{ x: 'Put 24 dots in **4 rows**. Each row has **6**.', v: V.array(4, 6, '🔵', 24) }] }
      ] },
      { t: '96 ÷ 3', head: '96 ÷ 3 = ?', m: [
        { t: 'Break apart', ic: '✂️', st: [{ x: '96 = 90 + 6. 90 ÷ 3 = 30 and 6 ÷ 3 = 2. 30 + 2 = **32**.', v: V.big('90 ÷ 3 = 30<br>6 ÷ 3 = 2<br>30 + 2 = <b>32</b>', 1) }] },
        { t: 'Blocks', ic: '🧱', st: [{ x: 'Share 9 rods and 6 cubes into 3 groups: each group gets **3 rods and 2 cubes = 32**.', v: V.row(V.blocks(32), V.blocks(32), V.blocks(32)) }] },
        { t: 'Long division', ic: '📝', st: S.div(96, 3).st }
      ] }
    ],
    games: [
      { t: 'Division facts', s: 'Use your tables', ty: 'keypad', n: 8, g: function () { var b = R(2, 10), q = R(2, 10); return { q: b * q + ' ÷ ' + b + ' = ?', a: q, tip: b + ' × ' + q + ' = ' + b * q + '.' }; } },
      { t: 'Share the treats', s: 'How many does each get?', ty: 'keypad', g: function () { var g = R(2, 5), e = R(2, 5), t = P(['🍬', '🍪', '🍓', '🎈']); return { q: 'Share ' + g * e + ' ' + t + ' equally among ' + g + ' friends. How many does each friend get?', v: '<div class="lv">' + V.pics(t, g * e, { px: 24 }) + '</div>', a: e }; } },
      { t: 'Find the remainder', ty: 'keypad', g: function () { var b = R(3, 9), q = R(2, 9), r = R(1, b - 1); return { q: 'What is the <b>remainder</b>?<br>' + (b * q + r) + ' ÷ ' + b, a: r, tip: b + ' × ' + q + ' = ' + b * q + ', and ' + (b * q + r) + ' − ' + b * q + ' = ' + r + '.' }; } },
      { t: 'Remainder or not?', ty: 'sort', g: function () { var b = R(2, 9), n = R(10, 60); return { q: 'Will there be a <b>remainder</b>?', item: n + ' ÷ ' + b, bins: ['No remainder', 'Yes, a remainder'], bin: n % b ? 1 : 0, tip: n + ' ÷ ' + b + ' = ' + Math.floor(n / b) + (n % b ? ' remainder ' + n % b : '') + '.' }; } },
      { t: 'Fact family match', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 4) { var a = R(2, 9), b = R(2, 9); if (!s[a * b] && !s['q' + b]) { s[a * b] = 1; s['q' + b] = 1; p.push([a * b + ' ÷ ' + a, String(b)]); } }
        return { q: 'Match each division to its quotient', pairs: p };
      } }
    ],
    home: [
      { t: 'Fair sharing', ic: '🍪', x: 'At snack time, be the sharer!', list: ['Count the biscuits (or grapes, or peanuts).', 'Share them equally among the family, one by one.', 'How many does each person get? Is anything left over? That is the remainder!'] },
      { t: 'Card dealer', ic: '🃏', x: 'Use a pack of cards or 20 paper slips.', list: ['Deal them equally to 2 players, then to 3, then to 4.', 'Write a division sum each time, like 20 ÷ 4 = 5.', 'When do you get a remainder?'] },
      { t: 'Shoe pairs', ic: '👟', x: 'Count all the shoes and slippers at your door.', list: ['Count all of them.', 'Divide by 2 to find the number of pairs.', 'Check by counting the pairs!'] }
    ]
  };

  /* ===================== 6. Fractions ===================== */
  var UNEQ = '<svg viewBox="0 0 230 60" width="200" height="52"><rect x="5" y="5" width="70" height="50" fill="#f59e0b" stroke="#1e1b4b" stroke-width="2.5"/><rect x="75" y="5" width="150" height="50" fill="#fff" stroke="#1e1b4b" stroke-width="2.5"/></svg>';
  CH[6] = {
    learn: [
      { t: 'Parts of a whole', x: 'A **fraction** is a **part of a whole**. When we cut a pizza for 4 people, each person gets one part. But the parts must be **equal**, or it is not fair!',
        v: V.row(V.col(V.frac('circle', 4, 1, { px: 110 }), '<b style="color:#16a34a">equal ✓</b>'), V.col(UNEQ, '<b style="color:#dc2626">not equal ✗</b>')) },
      { t: 'One half', x: 'Cut a whole into **2 equal parts**. Each part is **one half**, written **1/2**. Two halves make one whole.',
        v: V.row(V.frac('circle', 2, 1), V.fr(1, 2, 44)) },
      { t: 'One third and one quarter', x: '**3 equal parts**: each part is **one third (1/3)**. **4 equal parts**: each part is **one quarter (1/4)**, also called one-fourth.',
        v: V.row(V.col(V.frac('circle', 3, 1, { px: 110 }), V.fr(1, 3)), V.col(V.frac('square', 4, 1, { px: 110 }), V.fr(1, 4))) },
      { t: 'Numerator and denominator', x: 'In **3/4**, the bottom number **4** is the **denominator**: the whole is cut into 4 equal parts. The top number **3** is the **numerator**: 3 parts are coloured.',
        v: V.row(V.frac('bar', 4, 3, { px: 90 }), V.fr(3, 4, 48)) + V.big('<span class="lk3">numerator</span> = parts taken<br><span class="lk0">denominator</span> = equal parts in all', 1) },
      { t: 'Reading fractions', x: 'Count the equal parts for the bottom number, and the coloured parts for the top. Here 3 out of 8 parts are coloured: **3/8**, three-eighths.',
        v: V.row(V.frac('circle', 8, 3), V.fr(3, 8, 44)) },
      { t: 'One whole', x: 'When **all** the parts are coloured, we have the whole thing: **4/4 = 1 whole**, **2/2 = 1 whole**.',
        v: V.row(V.frac('circle', 4, 4, { px: 110 }), V.big('4/4 = 1')) },
      { t: 'A fraction of a group', x: 'To find **1/4 of 12**, share 12 into **4 equal groups**. One group has **3**. So 1/4 of 12 = **3**.',
        v: V.share(12, 4, '🍊') },
      { t: 'More than one part', x: '**3/4 of 12**: one group (1/4) is 3, so three groups are 3 + 3 + 3 = **9**. First divide by the bottom number, then multiply by the top!',
        v: V.big('12 ÷ 4 = 3<br>3 × 3 = <b>9</b>', 1) },
      { t: 'More parts, smaller pieces', x: 'Share one chocolate bar among 2, 3 or 4 children. The **more** parts we cut, the **smaller** each part is! So **1/2 > 1/3 > 1/4**.',
        v: V.col(V.frac('bar', 2, 1, { px: 80 }), V.frac('bar', 3, 1, { px: 80 }), V.frac('bar', 4, 1, { px: 80 })) },
      { t: 'Same denominator', x: 'When the bottom numbers are the **same**, the pieces are the same size. Just compare the tops: **3/5 > 2/5**, because 3 pieces are more than 2 pieces.',
        v: V.col(V.row(V.frac('bar', 5, 3, { px: 80 }), V.fr(3, 5)), V.row(V.frac('bar', 5, 2, { px: 80 }), V.fr(2, 5))) }
    ],
    worked: [
      { t: 'Find a fraction of a number', g: function () {
        var d = P([2, 3, 4, 5]), n = d * R(2, 6), u = R(1, d - 1), one = n / d;
        return { head: 'Find ' + u + '/' + d + ' of ' + n, st: [
          { t: 'Make ' + d + ' equal groups', x: 'The bottom number is **' + d + '**, so share ' + n + ' into ' + d + ' equal groups: ' + n + ' ÷ ' + d + ' = **' + one + '**.', v: V.share(n, d, '🟠') },
          { t: 'Take ' + u + ' group' + (u > 1 ? 's' : ''), x: 'The top number is **' + u + '**, so take ' + u + ' group' + (u > 1 ? 's' : '') + ': ' + u + ' × ' + one + ' = **' + u * one + '**.', v: V.big(u + ' × ' + one + ' = <b>' + u * one + '</b>') },
          { t: 'Answer', x: u + '/' + d + ' of ' + n + ' = **' + u * one + '**.', v: V.big(V.fr(u, d) + ' of ' + n + ' = ' + u * one) }
        ] };
      } },
      { t: 'Name the coloured part', g: function () {
        var sh = P(['circle', 'bar']), n = R(3, 8), k = R(1, n - 1);
        return { head: 'What fraction is coloured?', st: [
          { t: 'Count all the equal parts', x: 'There are **' + n + '** equal parts. That is the **denominator** (bottom).', v: V.frac(sh, n, k) },
          { t: 'Count the coloured parts', x: '**' + k + '** parts are coloured. That is the **numerator** (top).', v: V.frac(sh, n, k) },
          { t: 'Answer', x: 'The coloured part is **' + k + '/' + n + '**.', v: V.fr(k, n, 50) }
        ] };
      } },
      { t: 'Which fraction is bigger?', head: 'Which is bigger: 1/3 or 1/5?', st: [
        { t: 'Look at the bottoms', x: 'Both have **1 part** on top. The bottom numbers are 3 and 5.', v: V.row(V.fr(1, 3, 44), V.fr(1, 5, 44)) },
        { t: 'Draw them', x: 'Cut the same bar into 3 parts and into 5 parts. The thirds are **bigger** pieces!', v: V.col(V.frac('bar', 3, 1, { px: 80 }), V.frac('bar', 5, 1, { px: 80 })) },
        { t: 'Answer', x: '**1/3 > 1/5**. Fewer parts means bigger pieces.', v: V.big(V.fr(1, 3) + ' &gt; ' + V.fr(1, 5)) }
      ] }
    ],
    ways: [
      { t: 'Half of 16', head: 'Find 1/2 of 16', m: [
        { t: 'Share in 2', ic: '🤲', st: [{ x: 'Share 16 between 2 plates: each gets **8**.', v: V.share(16, 2, '🍒') }] },
        { t: 'Halve tens and ones', ic: '✂️', st: [{ x: '16 = 10 + 6. Half of 10 is 5, half of 6 is 3. 5 + 3 = **8**.', v: V.big('½ of 10 = 5<br>½ of 6 = 3<br>5 + 3 = <b>8</b>', 1) }] },
        { t: 'Divide', ic: '➗', st: [{ x: 'Half means divide by 2: 16 ÷ 2 = **8**.', v: V.big('16 ÷ 2 = 8') }] },
        { t: 'Double back', ic: '🔁', st: [{ x: 'Which number doubled makes 16? 8 + 8 = 16, so half of 16 is **8**.', v: V.big('8 + 8 = 16') }] }
      ] },
      { t: 'One quarter of 20', head: 'Find 1/4 of 20', m: [
        { t: 'Share in 4', ic: '🤲', st: [{ x: 'Share 20 into 4 equal groups: **5** each.', v: V.share(20, 4, '⭐') }] },
        { t: 'Half of a half', ic: '✌️', st: [{ x: 'A quarter is **half of a half**. Half of 20 is 10. Half of 10 is **5**.', v: V.big('20 → 10 → <b>5</b>', 1) }] },
        { t: 'Divide', ic: '➗', st: [{ x: '1/4 of 20 = 20 ÷ 4 = **5**.', v: V.big('20 ÷ 4 = 5') }] }
      ] }
    ],
    games: [
      { t: 'Colour the fraction', s: 'Tap the parts to colour', ty: 'shade', g: function () { var s = P(['circle', 'bar', 'square']), n = s === 'square' ? P([4, 9]) : R(2, 8), k = R(1, n - 1); return { q: 'Colour <b>' + k + '/' + n + '</b> of the shape', shape: s, n: n, k: k }; } },
      { t: 'Fraction of a number', ty: 'keypad', g: function () { var d = P([2, 3, 4, 5, 10]), m = R(2, 9), u = d > 2 && Math.random() < 0.4 ? R(2, d - 1) : 1; return { q: 'What is <b>' + u + '/' + d + '</b> of ' + d * m + '?', a: u * m, tip: d * m + ' ÷ ' + d + ' = ' + m + (u > 1 ? ', and ' + u + ' × ' + m + ' = ' + u * m : '') + '.' }; } },
      { t: 'Picture match', s: 'Match the picture and the fraction', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 3) { var n = R(2, 6), k = R(1, n - 1); if (!s[k + '/' + n]) { s[k + '/' + n] = 1; p.push([V.frac('circle', n, k, { px: 60 }).replace(/class="lfill"/g, ''), V.fr(k, n, 26)]); } }
        return { q: 'Match each picture to its fraction', pairs: p, h: 1 };
      } },
      { t: 'Smallest to biggest', s: 'Order the pieces', ty: 'order', g: function () {
        var d = mix([2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort(function (a, b) { return b - a; });
        return { q: 'Tap from the <b>smallest</b> piece to the biggest', items: d.map(function (x) { return V.fr(1, x, 24); }), h: 1, tip: 'More parts means smaller pieces.' };
      } }
    ],
    home: [
      { t: 'Paper folding', ic: '📄', x: 'Take a square sheet of paper.', list: ['Fold it once: you get 2 halves. Colour 1/2.', 'Take a new sheet and fold it twice: 4 quarters. Colour 3/4.', 'Can you fold a sheet into 8 equal parts?'] },
      { t: 'Roti fractions', ic: '🫓', x: 'At meal time, look at a roti or a paratha.', list: ['Ask someone to cut it into 4 equal parts.', 'Eat one part: you ate 1/4!', 'How many quarters are left? (3/4)'] },
      { t: 'Fruit sharing', ic: '🍊', x: 'Peel an orange and count its pieces.', list: ['Count all the pieces (the whole).', 'Share them with family: what fraction did you get?', 'Was it a fair share? Were the parts equal?'] }
    ]
  };

  /* ===================== 7. Shapes ===================== */
  var LINES = '<svg viewBox="0 0 330 120" width="320"><path class="ldraw" pathLength="1" d="M10 30 H90" stroke="#2563eb" stroke-width="5" fill="none"/><text x="50" y="58" text-anchor="middle" font-size="12" font-weight="800">horizontal</text>' +
    '<path class="ldraw" style="--d:.5s" pathLength="1" d="M130 8 V60" stroke="#16a34a" stroke-width="5" fill="none"/><text x="130" y="80" text-anchor="middle" font-size="12" font-weight="800">vertical</text>' +
    '<path class="ldraw" style="--d:1s" pathLength="1" d="M180 60 L230 10" stroke="#ea580c" stroke-width="5" fill="none"/><text x="205" y="80" text-anchor="middle" font-size="12" font-weight="800">slanting</text>' +
    '<path class="ldraw" style="--d:1.5s" pathLength="1" d="M250 40 Q270 0 290 40 T325 40" stroke="#db2777" stroke-width="5" fill="none"/><text x="288" y="80" text-anchor="middle" font-size="12" font-weight="800">curved</text>' +
    '<path class="ldraw" style="--d:2s" pathLength="1" d="M40 105 H290" stroke="#7c3aed" stroke-width="3" fill="none"/><text x="165" y="100" text-anchor="middle" font-size="12" font-weight="800">straight lines are the shortest path</text></svg>';
  var SEG = '<svg viewBox="0 0 300 70" width="300"><line class="ldraw" pathLength="1" style="--d:.6s" x1="40" y1="35" x2="260" y2="35" stroke="#1e1b4b" stroke-width="4"/><circle class="lp" cx="40" cy="35" r="7" fill="#dc2626"/><circle class="lp" style="--d:.3s" cx="260" cy="35" r="7" fill="#dc2626"/><text x="40" y="64" text-anchor="middle" font-size="18" font-weight="800">A</text><text x="260" y="64" text-anchor="middle" font-size="18" font-weight="800">B</text></svg>';
  function tri3() { return '<svg viewBox="0 0 160 110" width="200"><path class="ldraw" pathLength="1" d="M80 8 L150 100 L10 100 Z" fill="none" stroke="#1e1b4b" stroke-width="4"/><path class="ldraw" style="--d:.8s" pathLength="1" d="M80 8 L80 100" stroke="#dc2626" stroke-width="4"/></svg>'; }
  CH[7] = {
    learn: [
      { t: 'Flat shapes', x: 'Flat shapes (2D shapes) can be drawn on paper. Meet the **square, rectangle, triangle and circle**!',
        v: V.row(V.shape('square', 70), V.shape('rectangle', 70, 0.3), V.shape('triangle', 70, 0.6), V.shape('circle', 70, 0.9)) },
      { t: 'Sides and corners', x: 'A **side** is a straight edge of a shape. A **corner** (also called a **vertex**) is where two sides meet. A triangle has **3 sides and 3 corners**. A circle has **no sides and no corners**: it is one curved line.',
        v: V.table([['Triangle', '3', '3'], ['Square', '4', '4'], ['Rectangle', '4', '4'], ['Circle', '0', '0']], ['Shape', 'Sides', 'Corners']) },
      { t: 'Square or rectangle?', x: 'Both have 4 sides and 4 corners. In a **square**, all 4 sides are **equal**. In a **rectangle**, only the **opposite** sides are equal: two long sides and two short sides.',
        v: V.row(V.shape('square', 90, 0, 'Square: all sides equal'), V.shape('rectangle', 90, 0.4, 'Rectangle: opposite sides equal')) },
      { t: 'More flat shapes', x: 'A **pentagon** has 5 sides. A **hexagon** has 6 sides, like a honeycomb cell. An **oval** is a stretched circle, like an egg. A **rhombus** looks like a kite with 4 equal sides.',
        v: V.row(V.shape('pentagon', 64), V.shape('hexagon', 64, 0.3), V.shape('oval', 64, 0.6), V.shape('rhombus', 64, 0.9)) },
      { t: 'Solid shapes', x: 'Solid shapes (3D shapes) take up space and can be held: **cube, cuboid, sphere, cylinder, cone**.',
        v: V.row(V.shape('cube', 64), V.shape('cuboid', 64, 0.3), V.shape('sphere', 64, 0.6), V.shape('cylinder', 64, 0.9), V.shape('cone', 64, 1.2)) },
      { t: 'Faces, edges and corners', x: 'A **face** is a flat surface. An **edge** is where two faces meet. A **corner** (vertex) is where edges meet. A **cube** has **6 faces, 12 edges and 8 corners**. A cuboid has the same!',
        v: V.row(V.shape('cube', 100), V.table([['Faces', '6'], ['Edges', '12'], ['Corners', '8']])) },
      { t: 'Roll or slide?', x: 'Shapes with a **curved** surface can **roll**: a sphere rolls ⚽. Shapes with **flat** faces **slide**: a cube slides 🎲. A **cylinder** and a **cone** have both, so they can roll **and** slide!',
        v: V.table([['Sphere', 'rolls'], ['Cube, cuboid', 'slide'], ['Cylinder, cone', 'roll and slide']]) },
      { t: 'Shapes around us', x: 'A **dice** is a cube, a **brick** is a cuboid, a **ball** is a sphere, a **can** is a cylinder and an **ice-cream cone** is a cone!',
        v: V.row(V.txt('🎲 cube', 22), V.txt('🧱 cuboid', 22, 0.3), V.txt('⚽ sphere', 22, 0.6), V.txt('🥫 cylinder', 22, 0.9), V.txt('🍦 cone', 22, 1.2)) },
      { t: 'Faces make flat shapes', x: 'Trace around the face of a solid on paper: a **cube** gives a **square**, a **cuboid** gives a **rectangle**, a **cylinder** gives a **circle**.',
        v: V.row(V.shape('cube', 60), V.txt('→', 26, 0.3), V.shape('square', 50, 0.5)) + V.row(V.shape('cylinder', 60, 0.8), V.txt('→', 26, 1), V.shape('circle', 50, 1.2)) },
      { t: 'Kinds of lines', x: 'Lines can be **straight** or **curved**. Straight lines can be **horizontal** (lying down, like the horizon), **vertical** (standing up, like a pole) or **slanting**.',
        v: LINES },
      { t: 'Point and line segment', x: 'A **point** is a tiny dot that shows a place. A straight line between two points is a **line segment**. We name it by its end points: **AB**.',
        v: SEG }
    ],
    worked: [
      { t: 'How many triangles are hidden?', head: 'How many triangles can you see?', st: [
        { t: 'Look at the picture', x: 'A big triangle with one line drawn from the top to the bottom.', v: tri3() },
        { t: 'Small triangles', x: 'The line makes **2 small triangles**: one on the left and one on the right.', v: tri3() },
        { t: 'The big one', x: 'Do not forget the **big triangle** around both! So there are **3 triangles** in all.', v: V.big('2 small + 1 big = <b>3</b>') }
      ] },
      { t: 'Count the faces of a cuboid', head: 'How many faces does a cuboid (a box) have?', st: [
        { t: 'Top and bottom', x: 'A box has a **top** face and a **bottom** face: 2 faces.', v: V.shape('cuboid', 110) },
        { t: 'Front and back', x: 'It has a **front** and a **back**: 2 more faces.', v: V.shape('cuboid', 110) },
        { t: 'Two sides', x: 'And a **left** side and a **right** side: 2 more. 2 + 2 + 2 = **6 faces**. All of them are rectangles!', v: V.big('2 + 2 + 2 = <b>6 faces</b>') }
      ] }
    ],
    ways: [
      { t: 'Is it a square?', head: 'How can we check that a shape is a square?', m: [
        { t: 'Measure the sides', ic: '📏', st: [{ x: 'Measure all 4 sides with a ruler. If **all 4 are the same length** and the corners are square, it is a square.', v: V.ruler(6, '', 4) }] },
        { t: 'Fold it', ic: '📄', st: [{ x: 'Fold it corner to corner. If the two halves **match exactly** both ways, all sides are equal: it is a square!', v: V.sym(V.shape('square', 110, 0, false), 120) }] },
        { t: 'Count on a grid', ic: '🔲', st: [{ x: 'Draw it on squared paper. Count the boxes along each side. Same count on every side → square.', v: V.frac('square', 16, 0, { px: 120 }) }] }
      ] }
    ],
    games: [
      { t: 'Shape names', s: 'Match the shape to its name', ty: 'match', g: function () {
        var l = mix(['square', 'rectangle', 'triangle', 'circle', 'pentagon', 'hexagon', 'oval', 'cube', 'cuboid', 'sphere', 'cylinder', 'cone']).slice(0, 4);
        return { q: 'Match each shape to its name', h: 1, pairs: l.map(function (s) { return [V.shape(s, 48, 0, false), s.charAt(0).toUpperCase() + s.slice(1)]; }) };
      } },
      { t: 'Flat or solid?', ty: 'sort', g: function () { var s = P(['square', 'rectangle', 'triangle', 'circle', 'pentagon', 'hexagon', 'cube', 'cuboid', 'sphere', 'cylinder', 'cone', 'pyramid']), solid = ['cube', 'cuboid', 'sphere', 'cylinder', 'cone', 'pyramid'].indexOf(s) >= 0; return { q: 'Is this a flat (2D) or a solid (3D) shape?', item: V.shape(s, 90), bins: ['Flat (2D)', 'Solid (3D)'], bin: solid ? 1 : 0 }; } },
      { t: 'Roll or slide?', ty: 'sort', g: function () { var s = P([['sphere', 0], ['cube', 1], ['cuboid', 1], ['cylinder', 2], ['cone', 2]]); return { q: 'Can it roll, slide, or do both?', item: V.shape(s[0], 90), bins: ['Rolls', 'Slides', 'Both'], bin: s[1] }; } },
      { t: 'Count sides and corners', ty: 'keypad', g: function () { var s = P([['triangle', 3], ['square', 4], ['rectangle', 4], ['pentagon', 5], ['hexagon', 6], ['rhombus', 4], ['circle', 0]]), w = P(['sides', 'corners']); return { q: 'How many <b>' + w + '</b> does it have?', v: '<div class="lv">' + V.shape(s[0], 100) + '</div>', a: s[1] }; } }
    ],
    home: [
      { t: 'Shape hunt', ic: '🔍', x: 'Walk around your home with a notebook.', list: ['Find 3 things shaped like a cuboid (a box, a book, a brick).', 'Find 2 spheres, 2 cylinders and 1 cone.', 'Draw them and write their shape names.'] },
      { t: 'Matchstick shapes', ic: '🪵', x: 'Use matchsticks, ice-cream sticks or straws.', list: ['Make a triangle. How many sticks did you use?', 'Make a square, then a rectangle.', 'Can you make a hexagon? (6 sticks)'] },
      { t: 'Trace the faces', ic: '✏️', x: 'Take a box, a glass and a dice.', list: ['Place each on paper and trace around it.', 'Which shapes did you get? (rectangle, circle, square)', 'Colour them in.'] }
    ]
  };

  /* ===================== 8. Patterns and Symmetry ===================== */
  var TILES = (function () {
    var h = '<svg viewBox="0 0 320 130" width="320">', d = 0, r = 16, w = Math.sqrt(3) * r, cols = ['#fbbf24', '#f59e0b', '#fcd34d'];
    for (var row = 0; row < 4; row++) for (var c = 0; c < 5; c++) {
      var cx = 14 + c * w + (row % 2 ? w / 2 : 0), cy = 18 + row * r * 1.5, p = [];
      for (var k = 0; k < 6; k++) { var a = Math.PI / 3 * k + Math.PI / 6; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
      h += '<polygon class="lp" style="--d:' + (d += 0.06).toFixed(2) + 's;transform-box:fill-box;transform-origin:center" points="' + p.join(' ') + '" fill="' + cols[(row + c) % 3] + '" stroke="#92400e" stroke-width="1.5"/>';
    }
    for (row = 0; row < 4; row++) for (c = 0; c < 4; c++) {
      h += '<rect class="lp" style="--d:' + (d += 0.05).toFixed(2) + 's;transform-box:fill-box;transform-origin:center" x="' + (190 + c * 30 - (row % 2 ? 15 : 0)) + '" y="' + (6 + row * 30) + '" width="30" height="30" fill="' + ((row + c) % 2 ? '#60a5fa' : '#bfdbfe') + '" stroke="#1e3a8a" stroke-width="1.5"/>';
    }
    return h + '<rect x="170" y="0" width="5" height="130" fill="#fff"/><rect x="172" y="0" width="20" height="130" fill="#fff"/></svg>';
  })();
  CH[8] = {
    learn: [
      { t: 'What is a pattern?', x: 'A **pattern** is something that **repeats** or **grows** by a rule. Look: red, blue, red, blue… What comes next? **Red!**',
        v: V.row(V.txt('🔴', 34), V.txt('🔵', 34, 0.2), V.txt('🔴', 34, 0.4), V.txt('🔵', 34, 0.6), V.txt('🔴', 34, 0.8), V.txt('🔵', 34, 1), V.txt('❓', 34, 1.3)) },
      { t: 'Repeating patterns', x: 'Find the part that **repeats** (the core). In 🌸🌸🍃 🌸🌸🍃 the core is **🌸🌸🍃**. Keep repeating it to continue the pattern.',
        v: V.row(V.txt('🌸🌸🍃', 30), V.txt('🌸🌸🍃', 30, 0.4), V.txt('🌸🌸🍃', 30, 0.8), V.txt('…', 30, 1.2)) },
      { t: 'Growing patterns', x: 'Some patterns **grow**. Each step here has **one more** block: 1, 2, 3, 4… The next step will have **5**.',
        v: V.row(V.pics('🟧', 1, { px: 22 }), V.col(V.pics('🟧', 2, { px: 22, per: 1 })), V.col(V.pics('🟧', 3, { px: 22, per: 1 })), V.col(V.pics('🟧', 4, { px: 22, per: 1 }))) },
      { t: 'Number patterns', x: '5, 10, 15, 20, … The rule is **add 5** each time. So the next number is **25**. Always find the rule first: how much does it change each time?',
        v: V.line(0, 30, 5, [[5, 10], [10, 15], [15, 20], [20, 25, '+5 ?']], { every: 5 }) },
      { t: 'Patterns going down', x: '100, 90, 80, 70, … The rule is **take away 10**. The next numbers are **60, 50**.',
        v: V.line(40, 100, 10, [[100, 90], [90, 80], [80, 70], [70, 60]], { every: 10 }) },
      { t: 'Patterns in tables', x: 'Look at the table of 9: 9, 18, 27, 36, 45… The tens go **up** by 1 and the ones go **down** by 1. And the digits always add up to **9**!',
        v: V.table([['9', '18', '27', '36', '45'], ['54', '63', '72', '81', '90']]) },
      { t: 'What is symmetry?', x: 'If you fold a picture along a line and **both halves match exactly**, the picture is **symmetrical**. The fold line is the **line of symmetry**. A butterfly is symmetrical!',
        v: V.sym(ico('🦋', 110), 130) },
      { t: 'Symmetrical letters', x: 'These capital letters are symmetrical: **A, H, M, O, T, U, V, W, X, Y**. Letters like **F, G, J, L, N, P, R, S, Z** are not.',
        v: V.row(V.sym('A', 70), V.sym('H', 70), V.sym('T', 70), V.sym('M', 70)) },
      { t: 'Lines going across', x: 'Some shapes are symmetrical **across** too, with a line that goes sideways. **B, C, D, E, K** fold top-to-bottom. **H, O, X** work both ways!',
        v: V.row(V.sym('B', 70, 1), V.sym('E', 70, 1), V.sym('H', 70, 1), V.sym('O', 70, 1)) },
      { t: 'Many lines', x: 'A **square** has **4** lines of symmetry. A **circle** has so many we cannot count them!',
        v: V.row(V.sym(V.shape('square', 90, 0, false), 100), V.sym(V.shape('circle', 90, 0, false), 100, 1)) },
      { t: 'Tiling patterns', x: 'Shapes that fit together with **no gaps** make tiling patterns, like floor tiles. Bees use **hexagons** for their honeycomb!',
        v: TILES }
    ],
    worked: [
      { t: 'Find the rule and continue', g: function () {
        var a = R(2, 30), d = P([2, 3, 4, 5, 10, 11]), down = Math.random() < 0.35 && a > 5 * d;
        if (down) a = R(5 * d + 5, 5 * d + 60);
        var s = [0, 1, 2, 3].map(function (i) { return down ? a - i * d : a + i * d; }), nx = down ? a - 4 * d : a + 4 * d;
        return { head: s.join(', ') + ', ?', st: [
          { t: 'Find the change', x: (down ? s[0] + ' − ' + s[1] : s[1] + ' − ' + s[0]) + ' = ' + d + '. The numbers go ' + (down ? '**down**' : '**up**') + ' by **' + d + '** each time.', v: V.big(s.join(' → '), 1) },
          { t: 'The rule', x: 'Rule: **' + (down ? 'take away ' : 'add ') + d + '**. Check it on every pair!', v: V.big(s[0] + (down ? ' − ' : ' + ') + d + ' = ' + s[1] + '<br>' + s[1] + (down ? ' − ' : ' + ') + d + ' = ' + s[2], 1) },
          { t: 'Next number', x: s[3] + (down ? ' − ' : ' + ') + d + ' = **' + nx + '**.', v: V.big(s.join(', ') + ', <b class="lk1">' + nx + '</b>') }
        ] };
      } },
      { t: 'Is the letter symmetrical?', head: 'Is the letter <b>A</b> symmetrical? Is <b>R</b>?', st: [
        { t: 'Draw a line down the middle', x: 'Draw a line down the middle of **A**. The left half and the right half are **mirror images**. So A is symmetrical.', v: V.sym('A', 120) },
        { t: 'Try R', x: 'Now try **R**. The left side is straight but the right side has a loop and a leg. The halves **do not match**, so R is **not** symmetrical.', v: V.sym('R', 120) }
      ] }
    ],
    ways: [
      { t: '3, 7, 11, 15, ?', head: 'What comes next: 3, 7, 11, 15, ?', m: [
        { t: 'Find the difference', ic: '➖', st: [{ x: '7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Rule: **add 4**. 15 + 4 = **19**.', v: V.big('+4 &nbsp;+4 &nbsp;+4 &nbsp;<b>+4</b><br>3, 7, 11, 15, <b>19</b>', 1) }] },
        { t: 'Hop on a line', ic: '🦘', st: [{ x: 'Each hop is the same size: 4. One more hop from 15 lands on **19**.', v: V.line(0, 20, 1, [[3, 7], [7, 11], [11, 15], [15, 19]], { every: 2 }) }] },
        { t: 'Count on', ic: '✋', st: [{ x: 'From 3 to 7 we count on **4**: 4, 5, 6, 7. So from 15, count on 4 fingers: 16, 17, 18, **19**.', v: V.row(V.txt('15 →', 30), V.pics('☝️', 4, { dt: 0.4 }), V.txt('19', 34, 1.8)) }] }
      ] }
    ],
    games: [
      { t: 'What comes next?', s: 'Number patterns', ty: 'keypad', g: function () { var a = R(1, 40), d = P([2, 3, 4, 5, 10, 20, 25, 100]); return { q: [a, a + d, a + 2 * d, a + 3 * d].join(', ') + ', <b>?</b>', a: a + 4 * d, tip: 'The rule is add ' + d + '.' }; } },
      { t: 'Next picture', s: 'Shape and colour patterns', ty: 'sort', g: function () {
        var sets = [['🔴', '🔵'], ['🌸', '🌸', '🍃'], ['⭐', '🌙', '☀️'], ['🔺', '🟦', '🟦'], ['🍎', '🍌', '🍌', '🍎']], s = P(sets), n = R(s.length + 2, s.length * 2 + 1), seq = [];
        for (var i = 0; i < n; i++) seq.push(s[i % s.length]);
        var right = s[n % s.length], opts = mix(['🔴', '🔵', '🌸', '🍃', '⭐', '🌙', '☀️', '🔺', '🟦', '🍎', '🍌'].filter(function (x) { return x !== right; })).slice(0, 2).concat([right]);
        opts = mix(opts);
        return { q: 'What comes next?', item: '<span style="font-size:28px">' + seq.join(' ') + ' ❓</span>', bins: opts.map(function (o) { return '<span style="font-size:30px">' + o + '</span>'; }), bin: opts.indexOf(right) };
      } },
      { t: 'Symmetrical or not?', ty: 'sort', g: function () { var L = P('AHMOTUVWXYFGJLNPRSZ'.split('')); return { q: 'Does this letter have a line of symmetry (top to bottom)?', item: '<span style="font-size:70px">' + L + '</span>', bins: ['Yes, symmetrical', 'No'], bin: 'AHMOTUVWXY'.indexOf(L) >= 0 ? 0 : 1 }; } },
      { t: 'Missing number', s: 'Find the hole in the pattern', ty: 'keypad', g: function () { var a = R(10, 60), d = P([3, 4, 5, 6, 10]), k = R(1, 3), s = [0, 1, 2, 3, 4].map(function (i) { return a + i * d; }), ans = s[k]; s[k] = '<b>?</b>'; return { q: s.join(', '), a: ans, tip: 'The rule is add ' + d + '.' }; } }
    ],
    home: [
      { t: 'Make a rangoli', ic: '🌺', x: 'Make a pattern with flowers, rice, coloured powder or chalk.', list: ['Draw a line down the middle.', 'Make the same design on both sides: a mirror pattern!', 'Add a repeating border around it.'] },
      { t: 'Leaf hunt', ic: '🍃', x: 'Collect 5 leaves from a garden.', list: ['Fold each leaf down the middle.', 'Do both halves match? Which leaf is the most symmetrical?', 'Paste them in your notebook.'] },
      { t: 'Ink butterfly', ic: '🦋', x: 'Make a magic butterfly.', list: ['Fold a paper in half and open it.', 'Put drops of paint on ONE side only.', 'Fold and press, then open: a symmetrical butterfly!'] }
    ]
  };

  /* ===================== 9. Measurement ===================== */
  CH[9] = {
    learn: [
      { t: 'Why measure?', x: 'Is the table longer than the door? Is the bag heavier than the box? To answer, we **measure**. We measure **length** (how long), **weight** (how heavy) and **capacity** (how much a container holds).',
        v: V.row(V.txt('📏 length', 24), V.txt('⚖️ weight', 24, 0.3), V.txt('🫙 capacity', 24, 0.6)) },
      { t: 'Hand spans are not fair', x: 'If you and Papa measure a table with hand spans, you get different answers, because hands are different sizes! So we use **standard units** like the **centimetre** and the **metre**.',
        v: V.row(V.txt('✋ 8 spans', 24), V.txt('vs', 22, 0.4), V.txt('🖐️ 5 spans', 24, 0.8)) },
      { t: 'Using a ruler', x: 'Small lengths are measured in **centimetres (cm)**. Put one end at **0**, not at the edge of the ruler! This pencil starts at 0 and ends at 7, so it is **7 cm** long.',
        v: V.ruler(10, '✏️', 7) },
      { t: 'Metre and centimetre', x: 'Long lengths, like a room or a saree, are measured in **metres (m)**. **1 metre = 100 centimetres.** A door is about 2 m tall.',
        v: V.big('1 m = <b class="lk2">100 cm</b>') + V.line(0, 100, 10, [[0, 100, '1 metre']], { every: 20, fmt: function (v) { return v + ' cm'; }, fs: 11 }) },
      { t: 'Kilometre', x: 'Very long distances, like from home to another city, are measured in **kilometres (km)**. **1 kilometre = 1000 metres.**',
        v: V.big('🏠 ⟶ 🏫<br>1 km = <b class="lk3">1000 m</b>', 1) },
      { t: 'Changing m into cm', x: '**3 m 45 cm** in cm: 3 m = 3 × 100 = 300 cm. Then 300 + 45 = **345 cm**.',
        v: V.big('3 m 45 cm<br>= 300 cm + 45 cm<br>= <b>345 cm</b>', 1) },
      { t: 'Heavy and light', x: 'A **balance** compares weights. The **heavier** side goes **down**. Here the watermelon is heavier than the apple.',
        v: V.balance(ico('🍉', 50), ico('🍎', 34), -1) },
      { t: 'Kilogram and gram', x: 'Weight is measured in **kilograms (kg)** and **grams (g)**. **1 kg = 1000 g.** A bag of rice may be 5 kg; a pencil weighs only a few grams.',
        v: V.balance('<b style="font-size:20px">1 kg</b>', '<b style="font-size:15px">500 g + 500 g</b>', 0) + V.big('1 kg = <b class="lk3">1000 g</b>', 1) },
      { t: 'Litre and millilitre', x: 'How much a bucket or a bottle **holds** is its **capacity**. We measure it in **litres (L)** and **millilitres (mL)**. **1 L = 1000 mL.** A big water bottle holds 1 L; a spoon holds about 5 mL.',
        v: V.row(V.jug(750, 1000, '750 mL'), V.jug(1000, 1000, '1 L = 1000 mL')) },
      { t: 'Adding and subtracting measures', x: 'Add or subtract measures like numbers, but **keep the same units together**: 2 m 30 cm + 1 m 50 cm = **3 m 80 cm**. 5 kg − 2 kg = **3 kg**.',
        v: V.big('2 m 30 cm<br>+ 1 m 50 cm<br>= <b>3 m 80 cm</b>', 1) },
      { t: 'Choose the right unit', x: 'Pencil → **cm**. Room → **m**. Road to the next town → **km**. Sugar bag → **kg**. Eraser → **g**. Bucket → **L**. Medicine spoon → **mL**.',
        v: V.table([['✏️ pencil', 'cm'], ['🚪 room', 'm'], ['🛣️ road', 'km'], ['🍚 rice bag', 'kg'], ['🪣 bucket', 'L'], ['🥄 spoon', 'mL']]) }
    ],
    worked: [
      { t: 'Change metres and centimetres into centimetres', g: function () {
        var m = R(1, 9), c = R(5, 95);
        return { head: m + ' m ' + c + ' cm = ? cm', st: [
          { t: 'Metres into cm', x: '1 m = 100 cm, so ' + m + ' m = ' + m + ' × 100 = **' + m * 100 + ' cm**.', v: V.big(m + ' × 100 = ' + m * 100) },
          { t: 'Add the centimetres', x: m * 100 + ' + ' + c + ' = **' + (m * 100 + c) + ' cm**.', v: V.big(m * 100 + ' + ' + c + ' = <b>' + (m * 100 + c) + ' cm</b>') }
        ] };
      } },
      { t: 'Add two lengths', g: function () {
        var a = R(1, 5), b = R(10, 70), c = R(1, 4), d = R(10, 80), cm = b + d, carry = cm >= 100;
        return { head: a + ' m ' + b + ' cm + ' + c + ' m ' + d + ' cm', st: [
          { t: 'Add the centimetres', x: b + ' cm + ' + d + ' cm = **' + cm + ' cm**.' + (carry ? ' That is more than 100 cm, so it is **1 m ' + (cm - 100) + ' cm**.' : ''), v: V.big(b + ' + ' + d + ' = ' + cm + ' cm') },
          { t: 'Add the metres', x: a + ' m + ' + c + ' m' + (carry ? ' + 1 m (from the cm)' : '') + ' = **' + (a + c + (carry ? 1 : 0)) + ' m**.', v: V.big(a + ' + ' + c + (carry ? ' + 1' : '') + ' = ' + (a + c + (carry ? 1 : 0)) + ' m') },
          { t: 'Answer', x: '**' + (a + c + (carry ? 1 : 0)) + ' m ' + (carry ? cm - 100 : cm) + ' cm**.', v: V.big('<b>' + (a + c + (carry ? 1 : 0)) + ' m ' + (carry ? cm - 100 : cm) + ' cm</b>') }
        ] };
      } },
      { t: 'A story sum', head: 'A jug holds 2 L of juice. 750 mL is poured out. How much juice is left?', st: [
        { t: 'Same units', x: 'We cannot take mL from L directly. Change 2 L into mL: 2 × 1000 = **2000 mL**.', v: V.jug(1000, 1000, '2 L = 2000 mL') },
        { t: 'Subtract', x: '2000 − 750 = **1250 mL**.', v: V.big('2000 − 750 = 1250 mL') },
        { t: 'Answer', x: '**1250 mL** is left. That is the same as **1 L 250 mL**.', v: V.jug(625, 1000, '1 L 250 mL left') }
      ] }
    ],
    ways: [
      { t: '3 m 45 cm in cm', head: '3 m 45 cm = ? cm', m: [
        { t: 'Multiply and add', ic: '✖️', st: [{ x: '3 × 100 = 300, then 300 + 45 = **345 cm**.', v: V.big('3 × 100 + 45 = 345') }] },
        { t: 'Count metres', ic: '📏', st: [{ x: 'Count 100 for each metre: 100, 200, 300. Then add 45: **345 cm**.', v: V.line(0, 400, 50, [[0, 100], [100, 200], [200, 300], [300, 345, '+45']], { every: 100 }) }] },
        { t: 'Place value', ic: '📋', st: [{ x: 'Metres sit in the **hundreds** place of the centimetres. 3 m 45 cm → **3** | **4** | **5** = 345.', v: V.chart(345, { places: 3 }) }] }
      ] }
    ],
    games: [
      { t: 'Read the ruler', ty: 'keypad', g: function () { var n = R(2, 12), e = P(['✏️', '🖍️', '🔑', '🥕', '🐛']); return { q: 'How long is it?', v: '<div class="lv">' + V.ruler(14, e, n) + '</div>', a: n, post: ' cm' }; } },
      { t: 'Change the units', ty: 'keypad', g: function () {
        var k = R(0, 3), a = R(1, 9), b = R(10, 95);
        if (k === 0) return { q: a + ' m = ? cm', a: a * 100, post: ' cm' };
        if (k === 1) return { q: a + ' kg = ? g', a: a * 1000, post: ' g' };
        if (k === 2) return { q: a + ' L = ? mL', a: a * 1000, post: ' mL' };
        return { q: a + ' m ' + b + ' cm = ? cm', a: a * 100 + b, post: ' cm' };
      } },
      { t: 'Which unit?', ty: 'sort', g: function () {
        var l = P([['✏️ length of a pencil', 0, 'L'], ['🛣️ distance to another city', 2, 'L'], ['🚪 height of a door', 1, 'L'], ['🍉 weight of a watermelon', 1, 'W'], ['🧽 weight of an eraser', 0, 'W'], ['🪣 water in a bucket', 1, 'C'], ['🥄 medicine in a spoon', 0, 'C'], ['🏏 length of a cricket pitch', 1, 'L']]);
        var bins = l[2] === 'L' ? ['cm', 'm', 'km'] : l[2] === 'W' ? ['g', 'kg'] : ['mL', 'L'];
        return { q: 'Which unit is best?', item: '<span style="font-size:24px">' + l[0] + '</span>', bins: bins, bin: l[1] };
      } },
      { t: 'Heavier or lighter?', ty: 'sort', g: function () {
        function w() { var k = R(0, 2), a = R(1, 5); return k === 0 ? [a + ' kg', a * 1000] : k === 1 ? [a * 500 + ' g', a * 500] : [a * 1000 + ' g', a * 1000]; }
        var x = w(), y = w(); while (y[0] === x[0]) y = w();
        return { q: 'Which is heavier?', item: x[0] + ' or ' + y[0], bins: [x[0], y[0], 'Both the same'], bin: x[1] === y[1] ? 2 : x[1] > y[1] ? 0 : 1, tip: '1 kg = 1000 g.' };
      } }
    ],
    home: [
      { t: 'Measure your room', ic: '📏', x: 'Use a measuring tape (ask an adult).', list: ['Measure the length of your bed and your table.', 'Write them in m and cm.', 'Which is longer? By how much?'] },
      { t: 'Kitchen weights', ic: '⚖️', x: 'Look at packets in the kitchen.', list: ['Find the weight printed on 5 packets (like 1 kg, 500 g, 200 g).', 'Which is the heaviest? Which is the lightest?', 'Put them in order.'] },
      { t: 'Bottle capacity', ic: '🍼', x: 'Collect bottles and glasses.', list: ['Read the capacity printed on bottles (1 L, 500 mL …).', 'How many glasses of water fill a 1 L bottle?', 'Guess first, then pour and count!'] }
    ]
  };

  /* ===================== 10. Time ===================== */
  function tw(h, m) { return h + ':' + (m < 10 ? '0' : '') + m; }
  CH[10] = {
    learn: [
      { t: 'The clock face', x: 'A clock has **12 numbers** and **two hands**. The **short hand** (red here) shows the **hour**. The **long hand** shows the **minutes**.',
        v: V.clock(3, 0) },
      { t: "O'clock", x: "When the long hand points at **12**, it is an exact hour: **o'clock**. The short hand is on 3, so it is **3 o'clock (3:00)**. Watch the hour hand move from 3 to 4!",
        v: V.clock(3, 0, 4, 0) },
      { t: 'Counting minutes', x: 'There are **60 minutes in 1 hour**. When the long hand moves from one number to the next, **5 minutes** pass. Count in 5s: 5, 10, 15, 20…',
        v: V.clock(12, 0, 12, 25) + V.big('1 → 5 min · 2 → 10 min · 3 → 15 min', 1) },
      { t: 'Half past', x: 'When the long hand points at **6**, it has gone **half way** round: 30 minutes. **Half past 4 = 4:30.** The short hand is half way between 4 and 5.',
        v: V.clock(4, 0, 4, 30) },
      { t: 'Quarter past and quarter to', x: 'Long hand on **3**: **quarter past** (15 minutes past). Long hand on **9**: **quarter to** the next hour (45 minutes). 7:45 is quarter to 8.',
        v: V.row(V.clock(7, 15, null, null, 130), V.clock(7, 45, null, null, 130)) + V.big('7:15 quarter past 7 &nbsp; 7:45 quarter to 8', 1) },
      { t: 'Reading any time', x: 'First read the **hour** (the number the short hand has just passed). Then count the **minutes** in 5s along the long hand. Here: hour 9, minutes 20 → **9:20**.',
        v: V.clock(9, 20) },
      { t: 'a.m. and p.m.', x: 'A day has **24 hours**, so the clock goes round **twice**. From midnight to noon is **a.m.** (morning). From noon to midnight is **p.m.** (afternoon and night). School starts at 8 a.m.; dinner is at 8 p.m.',
        v: V.row(V.txt('🌅 a.m.', 26), V.txt('🌇 p.m.', 26, 0.4)) },
      { t: 'How long did it take?', x: 'From **10:00 to 12:30**: count the hours first, 10 → 11 → 12 is **2 hours**, then the minutes, **30 minutes**. So it took **2 hours 30 minutes**.',
        v: V.clock(10, 0, 12, 30) },
      { t: 'The calendar', x: '**7 days** make a week. **12 months** make a year. A year has **365 days** (a **leap year** has 366, with 29 days in February).',
        v: V.month('March', 31, 0, [8, 21]) },
      { t: 'Days in each month', x: 'Use your knuckles! Make a fist: each **knuckle** month has **31** days, each **dip** has 30 (February has 28 or 29). Jan (knuckle) 31, Feb (dip) 28, Mar (knuckle) 31, Apr (dip) 30…',
        v: V.table([['Jan 31', 'Feb 28/29', 'Mar 31', 'Apr 30'], ['May 31', 'Jun 30', 'Jul 31', 'Aug 31'], ['Sep 30', 'Oct 31', 'Nov 30', 'Dec 31']]) }
    ],
    worked: [
      { t: 'Read the clock', g: function () {
        var h = R(1, 12), m = R(0, 11) * 5;
        return { head: 'What time is it?', st: [
          { t: 'The hour', x: 'The short hand has just passed **' + h + '**' + (m ? ' (it is between ' + h + ' and ' + (h % 12 + 1) + ')' : '') + '. So the hour is **' + h + '**.', v: V.clock(h, m) },
          { t: 'The minutes', x: 'The long hand points at **' + (m / 5 || 12) + '**. Count in 5s: ' + (m ? Array.from({ length: m / 5 }, function (_, i) { return (i + 1) * 5; }).join(', ') : '0') + '. So **' + m + ' minutes**.', v: V.clock(h, m) },
          { t: 'Answer', x: 'The time is **' + tw(h, m) + '**' + (m === 30 ? ', half past ' + h : m === 15 ? ', quarter past ' + h : m === 45 ? ', quarter to ' + (h % 12 + 1) : m === 0 ? ", " + h + " o'clock" : '') + '.', v: V.big(tw(h, m)) }
        ] };
      } },
      { t: 'How long?', g: function () {
        var h = R(7, 10), m = P([0, 15, 30]), dh = R(1, 3), dm = P([0, 15, 30]), eh = h + dh + Math.floor((m + dm) / 60), em = (m + dm) % 60;
        return { head: 'A class trip starts at ' + tw(h, m) + ' and ends at ' + tw(eh > 12 ? eh - 12 : eh, em) + '. How long is it?', st: [
          { t: 'Count the hours', x: 'From ' + tw(h, m) + ', count whole hours: ' + Array.from({ length: dh }, function (_, i) { return tw(h + i + 1 > 12 ? h + i - 11 : h + i + 1, m); }).join(', ') + ' → **' + dh + ' hour' + (dh > 1 ? 's' : '') + '**.', v: V.clock(h, m, h + dh, m) },
          { t: 'Count the minutes', x: dm ? 'Then ' + dm + ' more minutes to reach ' + tw(eh > 12 ? eh - 12 : eh, em) + '.' : 'No minutes are left over.', v: V.clock(h + dh, m, eh, em) },
          { t: 'Answer', x: 'The trip is **' + dh + ' hour' + (dh > 1 ? 's' : '') + (dm ? ' ' + dm + ' minutes' : '') + '** long.', v: V.big(dh + ' h ' + dm + ' min') }
        ] };
      } }
    ],
    ways: [
      { t: 'From 9:15 to 11:45', head: 'How long is it from 9:15 to 11:45?', m: [
        { t: 'Hours, then minutes', ic: '⏰', st: [{ x: '9:15 → 10:15 → 11:15 is **2 hours**. 11:15 → 11:45 is **30 minutes**. Total **2 h 30 min**.', v: V.clock(9, 15, 11, 45) }] },
        { t: 'Time line', ic: '📏', st: [{ x: 'Jump on a time line: +45 min to 10:00, +1 h to 11:00, +45 min to 11:45. 45 + 45 = 90 min = 1 h 30 min, plus 1 h = **2 h 30 min**.', v: V.line(9, 12, 0.25, [[9.25, 10, '45m'], [10, 11, '1h'], [11, 11.75, '45m']], { every: 1, fmt: function (v) { return v + ':00'; } }) }] },
        { t: 'Subtract', ic: '➖', st: [{ x: 'Hours: 11 − 9 = **2**. Minutes: 45 − 15 = **30**. Answer **2 h 30 min**.', v: V.big('11 h 45 min<br>− 9 h 15 min<br>= <b>2 h 30 min</b>', 1) }] }
      ] }
    ],
    games: [
      { t: 'Set the clock', s: 'Move the hands', ty: 'clock', g: function () { var h = R(1, 12), m = P([0, 0, 15, 30, 45, R(1, 11) * 5]); return { q: 'Show <b>' + tw(h, m) + '</b> on the clock', h: h, m: m }; } },
      { t: 'What time is it?', ty: 'match', g: function () {
        var s = {}, p = []; while (p.length < 3) { var h = R(1, 12), m = P([0, 15, 30, 45]); if (!s[h + ':' + m]) { s[h + ':' + m] = 1; p.push([V.clock(h, m, null, null, 70).replace(/class="lhand"/g, 'class="lhand" style="animation:none"').replace(/style="animation:none" style="([^"]*)"/g, 'style="animation:none;$1"'), tw(h, m)]); } }
        return { q: 'Match each clock to its time', pairs: p, h: 1 };
      } },
      { t: 'Time facts', ty: 'keypad', g: function () { return P([{ q: 'How many minutes in 1 hour?', a: 60 }, { q: 'How many hours in 1 day?', a: 24 }, { q: 'How many days in 1 week?', a: 7 }, { q: 'How many months in 1 year?', a: 12 }, { q: 'How many days in a year (not a leap year)?', a: 365 }, { q: 'How many days in January?', a: 31 }, { q: 'How many days in April?', a: 30 }, { q: 'How many days in February in a leap year?', a: 29 }, { q: 'How many minutes in half an hour?', a: 30 }, { q: 'How many minutes in a quarter of an hour?', a: 15 }]); } },
      { t: 'My day in order', ty: 'order', g: function () { return P([{ q: 'Put the day in order', items: ['🌅 Wake up', '🪥 Brush teeth', '🏫 Go to school', '🍽️ Lunch', '🌙 Sleep'] }, { q: 'Put these in order', items: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] }, { q: 'Put these months in order', items: ['January', 'March', 'June', 'August', 'November'] }, { q: 'From shortest to longest', items: ['1 minute', '1 hour', '1 day', '1 week', '1 month'] }]); } }
    ],
    home: [
      { t: 'My timetable', ic: '🗓️', x: 'Make your own day plan.', list: ['Write the time you wake up, eat, study, play and sleep.', 'Mark a.m. or p.m. for each.', 'How many hours do you sleep?'] },
      { t: 'Clock watcher', ic: '⏰', x: 'Watch a clock with hands.', list: ['Read the time when you start your homework.', 'Read it again when you finish.', 'How long did it take?'] },
      { t: 'Birthday calendar', ic: '🎂', x: 'Use a calendar.', list: ['Mark the birthdays of your family.', 'Which month has the most birthdays?', 'How many days until your next birthday?'] }
    ]
  };

  /* ===================== 11. Money ===================== */
  function rs(v) { return '₹ ' + (Math.round(v * 100) / 100).toFixed(v % 1 ? 2 : 0); }
  CH[11] = {
    learn: [
      { t: 'Our money', x: 'Indian money is the **rupee (₹)**. We have **coins** (₹1, ₹2, ₹5, ₹10, ₹20) and **notes** (₹10, ₹20, ₹50, ₹100, ₹200, ₹500).',
        v: V.money([1, 2, 5, 10]) + V.money([10, 20, 50, 100, 200, 500], 0.6) },
      { t: 'Rupees and paise', x: 'A rupee is made of **100 paise**. **₹1 = 100 paise.** So 50 paise is half a rupee.',
        v: V.big('₹ 1 = <b class="lk2">100 paise</b>') + V.money([0.5, 0.5], 0.4) },
      { t: 'Writing money', x: 'We write rupees and paise with a **dot**: 25 rupees 50 paise = **₹ 25.50**. Always write **2 digits** after the dot: 5 paise is ₹ 0.05.',
        v: V.big('₹ <span class="lk3">25</span>.<span class="lk0">50</span><br><span style="font-size:18px"><span class="lk3">rupees</span> · <span class="lk0">paise</span></span>', 1) },
      { t: 'Rupees into paise', x: 'Multiply by 100: **₹ 7 = 700 paise**. With paise: **₹ 7.25 = 700 + 25 = 725 paise**.',
        v: V.big('₹ 7 = 700 p<br>₹ 7.25 = 725 p', 1) },
      { t: 'Counting money', x: 'Start with the **biggest** note and count on. ₹100 + ₹50 + ₹20 + ₹10 + ₹5 = **₹ 185**.',
        v: V.money([100, 50, 20, 10, 5]) + V.big('100 → 150 → 170 → 180 → <b>185</b>', 1) },
      { t: 'Adding money', x: 'Write the amounts in columns with the **dots in a line**, then add like normal numbers. Put the dot in the answer too. ₹ 35.50 + ₹ 22.25 = **₹ 57.75**.',
        v: V.big('&nbsp;&nbsp;₹ 35.50<br>+ ₹ 22.25<br>= ₹ <b>57.75</b>', 1) },
      { t: 'Subtracting money', x: 'Same rule: dots in a line. ₹ 80.00 − ₹ 45.50 = **₹ 34.50**. Borrow just like normal subtraction.',
        v: V.big('&nbsp;&nbsp;₹ 80.00<br>− ₹ 45.50<br>= ₹ <b>34.50</b>', 1) },
      { t: 'Making a bill', x: 'A **bill** shows what we bought: each item, how many, the price, and the **total**. 2 pens at ₹ 10 = ₹ 20, 1 notebook ₹ 35. Total = **₹ 55**.',
        v: V.table([['🖊️ Pen', '2 × ₹10', '₹ 20'], ['📒 Notebook', '1 × ₹35', '₹ 35'], ['<b>Total</b>', '', '<b>₹ 55</b>']], ['Item', 'Qty × Rate', 'Amount']) },
      { t: 'Getting change', x: 'A toy costs **₹ 64** and you pay ₹ 100. The shopkeeper gives back **₹ 100 − ₹ 64 = ₹ 36**. This is called the **change**.',
        v: V.row(V.money([100]), V.txt('−', 28, 0.3), V.txt('₹ 64', 28, 0.5), V.txt('=', 28, 0.7)) + V.money([20, 10, 5, 1], 1) }
    ],
    worked: [
      { t: 'Add money', g: function () {
        var a = R(1050, 6000) / 100, b = R(1050, 3000) / 100; a = Math.round(a * 4) / 4; b = Math.round(b * 4) / 4;
        var A1 = Math.round(a * 100), B1 = Math.round(b * 100), w = S.add(A1, B1);
        return { head: rs(a) + ' + ' + rs(b), st: [
          { t: 'Turn into paise', x: 'Easy trick: write both in **paise** (no dot): ' + rs(a) + ' = ' + A1 + ' p and ' + rs(b) + ' = ' + B1 + ' p.', v: V.big(A1 + ' p + ' + B1 + ' p') },
          { t: 'Add the paise', x: 'Add them in columns.', v: last(w) },
          { t: 'Put the dot back', x: (A1 + B1) + ' paise = **' + rs((A1 + B1) / 100) + '**. The dot goes **2 places from the right**.', v: V.big(rs((A1 + B1) / 100)) }
        ] };
      } },
      { t: 'How much change?', g: function () {
        var pay = P([50, 100, 200, 500]), c = R(Math.ceil(pay * 0.3), pay - 3);
        return { head: 'You buy a thing for ₹ ' + c + ' and pay ₹ ' + pay + '. How much change?', st: [
          { t: 'Subtract', x: 'Change = money given − price = ' + pay + ' − ' + c + '.', v: V.big('₹ ' + pay + ' − ₹ ' + c) }
        ].concat(S.sub(pay, c).st.slice(1, -1)).concat([{ t: 'Answer', x: 'The change is **₹ ' + (pay - c) + '**. Check: ' + c + ' + ' + (pay - c) + ' = ' + pay + ' ✓', v: last(S.sub(pay, c)) }]) };
      } }
    ],
    ways: [
      { t: 'Pay ₹ 87', head: 'Pay exactly ₹ 87', m: [
        { t: 'Fewest notes and coins', ic: '🏆', st: [{ x: 'Use the biggest first: ₹50 + ₹20 + ₹10 + ₹5 + ₹2 = **₹ 87**. Only 5 pieces!', v: V.money([50, 20, 10, 5, 2]) }] },
        { t: 'Only small notes', ic: '💵', st: [{ x: '₹20 + ₹20 + ₹20 + ₹20 + ₹5 + ₹2 = **₹ 87**.', v: V.money([20, 20, 20, 20, 5, 2]) }] },
        { t: 'Pay more, get change', ic: '🔄', st: [{ x: 'Give **₹ 100** and get **₹ 13** back (₹10 + ₹2 + ₹1). 100 − 13 = 87.', v: V.money([100]) + V.money([10, 2, 1], 0.5) }] }
      ] },
      { t: 'Change from ₹ 100 for ₹ 64', head: '₹ 100 − ₹ 64 = ?', m: [
        { t: 'Count up', ic: '⬆️', st: [{ x: 'Shopkeepers count up: 64 + **1** = 65, + **5** = 70, + **10** = 80, + **20** = 100. Change: 1 + 5 + 10 + 20 = **₹ 36**.', v: V.line(60, 100, 5, [[64, 65], [65, 70], [70, 80], [80, 100]], { every: 10 }) }] },
        { t: 'Subtract', ic: '➖', st: S.sub(100, 64).st }
      ] }
    ],
    games: [
      { t: 'Pay the shopkeeper', s: 'Make the exact amount', ty: 'build', g: function () { var t = R(15, 395); return { q: 'Pay exactly <b>₹ ' + t + '</b>', target: t, tot: 1, fmt: function (v) { return '₹ ' + v; }, parts: [100, 50, 10, 5, 1].map(function (v) { return { v: v, l: '₹' + v, pc: V.cash(v) }; }) }; } },
      { t: 'Count the change', ty: 'keypad', g: function () { var pay = P([20, 50, 100, 200, 500]), c = R(Math.ceil(pay * 0.2), pay - 1); return { q: 'Price ₹ ' + c + '. You pay ₹ ' + pay + '. Change?', a: pay - c, pre: '₹ ' }; } },
      { t: 'Rupees to paise', ty: 'keypad', g: function () { var r = R(1, 20), p = P([0, 25, 50, 75, 5, 10]); return { q: rs(r + p / 100) + ' = ? paise', a: r * 100 + p, post: ' p' }; } },
      { t: 'Cheapest first', ty: 'order', g: function () { var s = {}, a = []; while (a.length < 4) { var x = R(5, 500); if (!s[x]) { s[x] = 1; a.push(x); } } a.sort(function (p, q) { return p - q; }); var it = mix(['📒', '🧸', '⚽', '🖍️', '🎒', '🍫', '🪁', '📚']); return { q: 'Tap from the <b>cheapest</b> to the costliest', items: a.map(function (x, i) { return it[i] + ' ₹' + x; }) }; } },
      { t: 'Shop bill', s: 'Add the prices', ty: 'keypad', g: function () { var a = R(10, 60), b = R(10, 60), n = R(2, 4); return { q: n + ' pencils at ₹ ' + Math.round(a / 5) + ' each and a notebook for ₹ ' + b + '. Total?', a: n * Math.round(a / 5) + b, pre: '₹ ' }; } }
    ],
    home: [
      { t: 'Play shop', ic: '🏪', x: 'Set up a pretend shop with toys or fruits.', list: ['Put a price tag on each thing (₹ 5 to ₹ 99).', 'One person buys, one sells. Use real or paper money.', 'Make a bill and give the right change!'] },
      { t: 'Check a real bill', ic: '🧾', x: 'Ask for a bill from the grocery shop.', list: ['Read each item and its price.', 'Add 3 of the prices yourself.', 'Find the most and the least costly item.'] },
      { t: 'Piggy bank count', ic: '🐷', x: 'Count the money in your piggy bank.', list: ['Sort the coins and notes by value.', 'Count each pile, starting with the biggest.', 'Write the total like ₹ 152.'] }
    ]
  };

  /* ===================== 12. Data Handling ===================== */
  var FRUIT = ['🍎 Apple', '🍌 Banana', '🥭 Mango', '🍇 Grapes'], FV = [6, 4, 9, 5];
  function picto(vals, e, key) {
    return V.table(FRUIT.map(function (f, i) { var n = vals[i] / key, s = ''; for (var k = 0; k < Math.floor(n); k++) s += e; if (n % 1) s += '½'; return [f, s]; }), ['Fruit', 'Children (' + e + ' = ' + key + ')']);
  }
  CH[12] = {
    learn: [
      { t: 'What is data?', x: 'When we collect facts and numbers, like "which fruit do my friends like?", that information is called **data**. We can arrange data so it is easy to read.',
        v: V.row(V.txt('🍎', 34), V.txt('🍌', 34, 0.2), V.txt('🥭', 34, 0.4), V.txt('🍇', 34, 0.6), V.txt('📋', 40, 1)) },
      { t: 'Collecting data', x: 'Ask each friend "What is your favourite fruit?" and write each answer. The list is long and messy… let us make it neat!',
        v: V.big('🥭 🍎 🥭 🍌 🍇 🥭 🍎 🍌 🥭 🍇 …', 1) },
      { t: 'Tally marks', x: 'Draw **one line for each answer**. The **5th line goes across** the other four to make a bundle of 5. Then counting is quick: count the bundles in 5s, then the single lines.',
        v: V.row(V.tally(5), V.txt('= 5', 26, 2)) + V.row(V.tally(12, 2.4), V.txt('= 12', 26, 5.5)) },
      { t: 'A data table', x: 'Write the tallies and the numbers in a **table**. Now we can see that **mango** is the favourite (9) and **banana** is the least liked (4).',
        v: V.table(FRUIT.map(function (f, i) { return [f, V.tally(FV[i], 0.3 + i * 0.4), String(FV[i])]; }), ['Fruit', 'Tally', 'Number']) },
      { t: 'Pictographs', x: 'A **pictograph** shows data with **pictures**. Each 🙂 here means **1 child**. The longest row is the favourite.',
        v: picto(FV, '🙂', 1) },
      { t: 'Using a key', x: 'When numbers are big, one picture can stand for **more than one**. **Key: 🙂 = 2 children.** So 🙂🙂🙂 = 6, and half a picture (½) = 1.',
        v: picto(FV, '🙂', 2) },
      { t: 'Bar graphs', x: 'A **bar graph** shows data with **bars**. The taller the bar, the bigger the number. Read the number at the top of each bar from the side scale.',
        v: V.bars(['Apple', 'Banana', 'Mango', 'Grapes'], FV, { show: 1 }) },
      { t: 'Asking questions', x: 'From the data we can answer: **most** liked (mango, 9), **least** liked (banana, 4), **how many more** like mango than banana (9 − 4 = **5**), and the **total** (6 + 4 + 9 + 5 = **24** children).',
        v: V.big('most: 🥭 9 · least: 🍌 4<br>9 − 4 = 5 · total 24', 1) }
    ],
    worked: [
      { t: 'Make a tally from a list', g: function () {
        var c = [R(3, 9), R(2, 8), R(1, 7)], E = ['🚗', '🚲', '🛺'], list = [];
        c.forEach(function (n, i) { for (var k = 0; k < n; k++) list.push(E[i]); });
        list = mix(list);
        return { head: 'Vehicles seen: ' + list.join(' '), st: [
          { t: 'One line for each', x: 'Go through the list one by one. For each vehicle, draw **one line** next to its name. Tick it off so you do not count it twice.', v: V.big(list.join(' '), 1) },
          { t: 'Bundle in 5s', x: 'Every 5th line crosses the other four.', v: V.table(E.map(function (e, i) { return [e, V.tally(c[i], 0.3 + i * 0.5), '']; }), ['Vehicle', 'Tally', 'Number']) },
          { t: 'Count each tally', x: E.map(function (e, i) { return e + ' ' + c[i]; }).join(', ') + '. Total = **' + (c[0] + c[1] + c[2]) + '** vehicles.', v: V.table(E.map(function (e, i) { return [e, V.tally(c[i], 0), String(c[i])]; }), ['Vehicle', 'Tally', 'Number']) }
        ] };
      } },
      { t: 'Read a pictograph with a key', head: 'Key: 🙂 = 2 children. How many children like mango?', st: [
        { t: 'Find the row', x: 'Look at the **Mango** row.', v: picto(FV, '🙂', 2) },
        { t: 'Count the pictures', x: 'There are **4 whole** 🙂 and **half** a 🙂.', v: V.big('🙂🙂🙂🙂½') },
        { t: 'Use the key', x: '4 × 2 = 8, and half of 2 = 1. 8 + 1 = **9 children** like mango.', v: V.big('4 × 2 + 1 = <b>9</b>') }
      ] }
    ],
    ways: [
      { t: 'Show the same data in 4 ways', head: 'Favourite fruits: 🍎 6, 🍌 4, 🥭 9, 🍇 5', m: [
        { t: 'Tally', ic: '✏️', st: [{ x: 'Lines in bundles of 5.', v: V.table(FRUIT.map(function (f, i) { return [f, V.tally(FV[i], 0.2 + i * 0.4)]; })) }] },
        { t: 'Table', ic: '📋', st: [{ x: 'Just the numbers. Quick to read.', v: V.table(FRUIT.map(function (f, i) { return [f, String(FV[i])]; }), ['Fruit', 'Children']) }] },
        { t: 'Pictograph', ic: '🙂', st: [{ x: 'Pictures make it fun. 🙂 = 1 child.', v: picto(FV, '🙂', 1) }] },
        { t: 'Bar graph', ic: '📊', st: [{ x: 'Bars let us compare at one look.', v: V.bars(['Apple', 'Banana', 'Mango', 'Grapes'], FV, { show: 1 }) }] }
      ] }
    ],
    games: [
      { t: 'Count the tally', ty: 'keypad', g: function () { var n = R(3, 23); return { q: 'What number does this tally show?', v: '<div class="lv">' + V.tally(n, 0) + '</div>', a: n, tip: 'Count the bundles in 5s, then add the single lines.' }; } },
      { t: 'Tally match', ty: 'match', g: function () { var s = {}, p = []; while (p.length < 3) { var n = R(2, 16); if (!s[n]) { s[n] = 1; p.push([V.tally(n, 0).replace(/class="ldraw"/g, ''), String(n)]); } } return { q: 'Match each tally to its number', pairs: p, h: 1 }; } },
      { t: 'Read the pictograph', s: 'Use the key', ty: 'keypad', g: function () {
        var key = P([1, 2, 5]), vals = FRUIT.map(function () { return key * R(1, 6); }), i = R(0, 3), j = (i + R(1, 3)) % 4, k = R(0, 2);
        var v = '<div class="lv">' + picto(vals, '🙂', key) + '</div>';
        if (k === 0) return { q: 'How many children like ' + FRUIT[i].split(' ')[1] + '?', v: v, a: vals[i] };
        if (k === 1) return { q: 'How many children in all?', v: v, a: vals.reduce(function (s, x) { return s + x; }, 0) };
        if (vals[i] === vals[j]) return { q: 'How many children like ' + FRUIT[j].split(' ')[1] + '?', v: v, a: vals[j] };
        if (vals[i] < vals[j]) { var t = i; i = j; j = t; }
        return { q: 'How many more children like ' + FRUIT[i].split(' ')[1] + ' than ' + FRUIT[j].split(' ')[1] + '?', v: v, a: vals[i] - vals[j] };
      } },
      { t: 'Read the bar graph', ty: 'keypad', g: function () { var L = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], vals = L.map(function () { return R(1, 9); }), i = R(0, 4); return { q: 'Books read in a week. How many on <b>' + L[i] + '</b>?', v: '<div class="lv">' + V.bars(L, vals) + '</div>', a: vals[i] }; } }
    ],
    home: [
      { t: 'Family survey', ic: '📋', x: 'Be a data detective!', list: ['Ask everyone at home: "What is your favourite colour?" (or food, or game).', 'Make tally marks for the answers.', 'Draw a pictograph with a key.'] },
      { t: 'Vehicle count', ic: '🚗', x: 'Sit at a window for 10 minutes (with an adult).', list: ['Make a tally of cars, bikes, buses and others.', 'Which was seen the most? The least?', 'Draw a bar graph on squared paper.'] },
      { t: 'Weather chart', ic: '🌤️', x: 'Watch the weather for 2 weeks.', list: ['Each day, draw ☀️, ☁️ or 🌧️.', 'At the end, count each kind with tally marks.', 'How many more sunny days than rainy days?'] }
    ]
  };

  SYL.lessons({ cls: 3, id: 'maths', ch: CH });
})();

MK.css(`
.pv-pic { display: flex; flex-wrap: wrap; justify-content: center; gap: 3px; max-width: 300px; margin: 0 auto 4px; }
.pv-pic img { width: 26px; height: 26px; }
.pv-blocks { display: flex; gap: 10px; justify-content: center; align-items: flex-end; margin-bottom: 4px; }
.pv-ten { width: 12px; height: 70px; border-radius: 3px; background: repeating-linear-gradient(180deg, #60a5fa 0 6px, #1d4ed8 6px 7px); box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.pv-ones { display: grid; grid-template-columns: repeat(3, 12px); gap: 2px; }
.pv-one { width: 12px; height: 12px; border-radius: 3px; background: #60a5fa; box-shadow: 0 2px 0 rgba(0,0,0,.2); }
.pv-num { letter-spacing: 2px; }
.pv-num u { text-decoration: none; background: #fde047; color: #1e293b; border-radius: 8px; padding: 0 4px; }
.pv-sub { display: block; font-size: 17px; opacity: .9; margin-top: 2px; }
`);
/* Place Value — what is each digit worth? LKG counts pictures, UKG counts tens sticks
   and ones cubes, Class 1-2 tens and hundreds, Class 3-5 the value of a digit, the
   number from its parts (expanded form) and rounding. */
(function () {
  const R = MK.R, pick = MK.pick, fmt = MK.fmt;
  const PICS = ['🍎', '⭐', '🐟', '🌸', '🎈', '🍪', '🚗', '🐥'];
  const img = (e) => '<img src="' + KQ3D.emojiFile(e) + '" alt="">';
  const WORD = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'lakhs', 'ten lakhs'];
  const sticks = (n) => '<div class="pv-blocks">' + '<div class="pv-ten"></div>'.repeat(Math.floor(n / 10)) + '<div class="pv-ones">' + '<div class="pv-one"></div>'.repeat(n % 10) + '</div></div>';
  // the value of one digit of a number, with that digit marked
  function digitValue(n) {
    const s = String(n), i = R(0, s.length - 1), d = +s[i];
    if (!d) return digitValue(n + Math.pow(10, s.length - 1 - i));   // a 0 digit: try again with it filled in
    const place = s.length - 1 - i, shown = fmt(n).replace(/\d/g, (c, k) => c);
    let seen = -1, html = '';
    for (const ch of fmt(n)) { if (/\d/.test(ch)) { seen++; html += seen === i ? '<u>' + ch + '</u>' : ch; } else html += ch; }
    return { ask: '<span class="pv-num">' + html + '</span><span class="pv-sub">What is the yellow digit worth?</span>', a: d * Math.pow(10, place), shown };
  }
  function parts(n) {   // 3 hundreds + 4 tens + 7 ones = ?
    const s = String(n), bits = [];
    for (let i = 0; i < s.length; i++) if (+s[i]) bits.push(s[i] + ' ' + WORD[s.length - 1 - i].replace(/s$/, +s[i] === 1 ? '' : 's'));
    return { ask: '<span style="font-size:22px">' + bits.join(' + ') + '</span><span class="pv-sub">What number is it?</span>', a: n };
  }
  function expanded(n) {   // 4000 + 300 + 5 = ?
    const s = String(n), bits = [];
    for (let i = 0; i < s.length; i++) if (+s[i]) bits.push(fmt(+s[i] * Math.pow(10, s.length - 1 - i)));
    return { ask: '<span style="font-size:' + (bits.join(' + ').length > 22 ? 20 : 26) + 'px">' + bits.join(' + ') + '</span><span class="pv-sub">What number is it?</span>', a: n };
  }
  function round(n, to) { return { ask: fmt(n) + '<span class="pv-sub">Round to the nearest ' + fmt(to) + '</span>', a: Math.round(n / to) * to }; }
  function howMany(n) {   // how many tens in 47?
    const which = pick(n >= 100 ? [0, 1, 2] : [0, 1]), d = Math.floor(n / Math.pow(10, which)) % 10;
    return { ask: fmt(n) + '<span class="pv-sub">How many ' + WORD[which] + '?</span>', a: d };
  }
  const LV = {
    0: [() => { const n = R(1, 5), e = pick(PICS); return { ask: '<div class="pv-pic">' + img(e).repeat(n) + '</div><span class="pv-sub">How many?</span>', a: n }; },
        () => { const n = R(3, 10), e = pick(PICS); return { ask: '<div class="pv-pic">' + img(e).repeat(n) + '</div><span class="pv-sub">How many?</span>', a: n }; },
        () => { const n = R(10, 15); return { ask: sticks(n) + '<span class="pv-sub">1 stick = 10. How many?</span>', a: n }; }],
    '-1': [() => { const n = R(6, 12), e = pick(PICS); return { ask: '<div class="pv-pic">' + img(e).repeat(n) + '</div><span class="pv-sub">How many?</span>', a: n }; },
        () => { const n = R(11, 29); return { ask: sticks(n) + '<span class="pv-sub">1 stick = 10. How many?</span>', a: n }; },
        () => { const n = R(20, 49); return { ask: sticks(n) + '<span class="pv-sub">1 stick = 10. How many?</span>', a: n }; }],
    1: [() => { const n = R(21, 99); return { ask: sticks(n) + '<span class="pv-sub">1 stick = 10. How many?</span>', a: n }; },
        () => howMany(R(11, 99)), () => parts(R(11, 99))],
    2: [() => howMany(R(100, 999)), () => parts(R(101, 999)), () => digitValue(R(100, 999))],
    3: [() => digitValue(R(1000, 9999)), () => expanded(R(1001, 9999)), () => pick([() => round(R(11, 999), 10), () => round(R(101, 9999), 100)])()],
    4: [() => digitValue(R(10000, 99999)), () => expanded(R(10001, 99999)), () => round(R(1001, 99999), pick([100, 1000]))],
    5: [() => digitValue(R(100000, 9999999)), () => expanded(R(100001, 999999)), () => round(R(10001, 9999999), pick([1000, 10000, 100000]))]
  };
  // wrong answers that are a place out (47 vs 74, 300 vs 30) or one off
  function wrongs(a) {
    const out = [a], c = [a * 10, Math.round(a / 10), a + 1, a - 1, a + 10, a - 10, +String(a).split('').reverse().join(''), a + 100];
    for (const v of MK.shuffle(c)) if (out.length < 4 && v > 0 && !out.includes(v)) out.push(v);
    while (out.length < 4) out.push(a + out.length * 7);
    return MK.shuffle(out).map((v) => ({ v, label: fmt(v) }));
  }
  MK.game({
    id: 'place_value', title: 'Place Value', bestKey: 'placeValueBest', scoreIcon: '🧱',
    hero: ['🧱', '🔢', '⭐'], colors: ['#d97706', '#2563eb'],
    bg: 'radial-gradient(circle at 50% 30%, #fde68a, #f59e0b 45%, #b45309)',
    how: [['🧱', 'Tens, hundreds, thousands …'], ['🔢', 'What is each digit worth?'], ['👆', 'Tap the answer']],
    gen: (ctx) => { const q = LV[ctx.cls][ctx.diff](); delete q.shown; q.opts = wrongs(q.a); return q; }
  });
})();

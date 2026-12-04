/* LKG Maths — general pre-primary topics, in our own words. Format: SYL.course in syllabus/learn.js.
   x: number exercises made fresh every time. */
(function () {
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function near(n, lo, hi) { var s = {}, o = []; s[n] = 1; [1, -1, 2, -2, 3].forEach(function (d) { var v = n + d; if (v >= lo && v <= hi && !s[v] && o.length < 3) { s[v] = 1; o.push(String(v)); } }); return o; }
  var OBJ = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐤', '🍌', '🚗'];
  function rep(e, n) { return new Array(n + 1).join(e + ' '); }
  function count(lo, hi) { return { t: 'Count and choose', n: 8, g: function () { var n = R(lo, hi), e = OBJ[R(0, OBJ.length - 1)]; return [rep(e, n) + '— how many?', String(n)].concat(near(n, 1, hi + 2)); } }; }
  function after(lo, hi) { return { t: 'What comes next?', n: 8, g: function () { var n = R(lo, hi - 1); return [n + ' , ____', String(n + 1)].concat(near(n + 1, 1, hi + 1).filter(function (v) { return v !== String(n); }).concat([String(n)]).slice(0, 3)); } }; }
  function more(hi) { return { t: 'Which is more?', n: 8, g: function () { var a = R(1, hi), b = R(1, hi); while (b === a) b = R(1, hi); return ['Which is more: ' + a + ' or ' + b + '?', String(Math.max(a, b)), String(Math.min(a, b))]; } }; }
  function add(hi) { return { t: 'Add the pictures', n: 8, g: function () { var a = R(1, hi - 1), b = R(1, hi - a), e = OBJ[R(0, OBJ.length - 1)]; return [rep(e, a) + ' + ' + rep(e, b) + '= ?', String(a + b)].concat(near(a + b, 1, hi + 2)); } }; }
  SYL.course({ cls: 0, id: 'maths', ch: [
    { n: 1, title: 'Colours', unit: 'Getting ready',
      c: [['Red', 'An **apple** is red. A **tomato** is red.', '🍎 🍅'], ['Yellow', 'A **banana** is yellow. The **sun** is yellow.', '🍌 ☀️'], ['Green', 'A **leaf** is green. A **parrot** is green.', '🍃 🦜'], ['Blue', 'The **sky** is blue. The **sea** is blue.', '🌌 🌊'], ['Orange and more', 'An **orange** is orange. **Milk** is white. A **crow** is black.', '🍊 🥛 🐦‍⬛']],
      f: [['An apple is ____.', 'red', 'blue', 'black', 'white'], ['A banana is ____.', 'yellow', 'green', 'blue', 'black'], ['A leaf is ____.', 'green', 'red', 'white', 'orange'], ['The sky is ____.', 'blue', 'red', 'yellow', 'black'], ['Milk is ____.', 'white', 'black', 'green', 'red']],
      t: [['A crow is black.', 1], ['Grass is red.', 0, 'Grass is green.'], ['The sun is yellow.', 1], ['An orange is orange.', 1]],
      m: [['🍎', 'Red'], ['🍌', 'Yellow'], ['🍃', 'Green'], ['🌊', 'Blue'], ['🥛', 'White']],
      s: { q: 'What colour is it?', bins: ['Red', 'Yellow', 'Green'], items: [['🍎 apple', 0], ['🍅 tomato', 0], ['🍓 strawberry', 0], ['🍌 banana', 1], ['☀️ sun', 1], ['🍋 lemon', 1], ['🍃 leaf', 2], ['🦜 parrot', 2], ['🥒 cucumber', 2]] },
      h: [['Colour walk', '🎨', 'Find colours at home.', ['Find 2 red, 2 yellow and 2 green things.', 'Put them in groups.', 'Say each colour aloud.']]] },
    { n: 2, title: 'Shapes', unit: 'Getting ready',
      c: [['Circle', 'A **circle** is round. It has **no corners**. A **coin** and a **wheel** are circles.', '⚪ 🪙 🛞'], ['Square', 'A **square** has **4 equal sides** and **4 corners**.', '🟥'], ['Triangle', 'A **triangle** has **3 sides** and **3 corners**. A slice of pizza looks like it.', '🔺 🍕'], ['Rectangle', 'A **rectangle** has 4 sides: two long and two short. A **door** is a rectangle.', '🚪 📱']],
      f: [['A coin looks like a ____.', 'circle', 'square', 'triangle', 'rectangle'], ['A triangle has ____ sides.', '3', '4', '5', '2'], ['A square has ____ corners.', '4', '3', '5', '0'], ['A door looks like a ____.', 'rectangle', 'circle', 'triangle', 'star'], ['A circle has ____ corners.', 'no', '4', '3', '2']],
      t: [['A wheel is round.', 1], ['A triangle has 4 sides.', 0, 'It has 3 sides.'], ['A square has 4 corners.', 1], ['A circle has no corners.', 1]],
      m: [['🪙 coin', 'Circle'], ['🍕 pizza slice', 'Triangle'], ['🚪 door', 'Rectangle'], ['🟥 tile', 'Square']],
      s: { q: 'Which shape?', bins: ['Circle', 'Triangle', 'Square'], items: [['🪙', 0], ['⚽', 0], ['🍪', 0], ['🔺', 1], ['🍕', 1], ['⛺', 1], ['🟥', 2], ['🟦', 2], ['🎲', 2]] },
      h: [['Shape hunt', '🔍', 'Find shapes at home.', ['Find a circle, a square and a rectangle.', 'Trace one shape on paper.', 'Colour it.']]] },
    { n: 3, title: 'Big and small, more and less', unit: 'Getting ready',
      c: [['Big and small', 'An **elephant** is **big**. An **ant** is **small**.', '🐘 🐜'], ['Tall and short', 'A **giraffe** is **tall**. A **rabbit** is **short**.', '🦒 🐇'], ['More and less', '🍎🍎🍎🍎 has **more** apples than 🍎🍎.', '🍎'], ['Long and short', 'A **train** is **long**. A **car** is **short**.', '🚆 🚗']],
      f: [['An elephant is ____.', 'big', 'small', 'short', 'thin'], ['An ant is ____.', 'small', 'big', 'tall', 'long'], ['A giraffe is ____.', 'tall', 'short', 'small', 'tiny'], ['A train is ____.', 'long', 'short', 'small', 'round']],
      t: [['A mouse is bigger than an elephant.', 0], ['A giraffe is tall.', 1], ['5 apples are more than 2 apples.', 1], ['A pencil is longer than a train.', 0]],
      m: [['🐘', 'big'], ['🐜', 'small'], ['🦒', 'tall'], ['🚆', 'long']],
      s: { q: 'Big or small?', bins: ['Big', 'Small'], items: [['🐘 elephant', 0], ['🚌 bus', 0], ['🌳 tree', 0], ['🐜 ant', 1], ['🐞 ladybird', 1], ['🔑 key', 1]] },
      o: [{ q: 'Smallest to biggest', items: ['🐜 ant', '🐇 rabbit', '🐕 dog', '🐘 elephant'] }],
      h: [['Size line', '📏', 'Line up toys.', ['Put 4 toys from smallest to biggest.', 'Say "small, bigger, biggest".', 'Ask someone to check.']]] },
    { n: 4, title: 'Numbers 1 to 5', unit: 'Numbers',
      c: [['One', '**1** — one nose 👃', '👃', '1'], ['Two', '**2** — two eyes 👀', '👀', '2'], ['Three', '**3** — three wheels on an auto 🛺', '🛺', '3'], ['Four', '**4** — four legs on a dog 🐕', '🐕', '4'], ['Five', '**5** — five fingers on a hand ✋', '✋', '5']],
      f: [['We have ____ nose.', '1', '2', '3', '5'], ['We have ____ eyes.', '2', '1', '4', '5'], ['A dog has ____ legs.', '4', '2', '3', '5'], ['One hand has ____ fingers.', '5', '4', '3', '10']],
      t: [['We have two ears.', 1], ['A dog has 3 legs.', 0, 'A dog has 4 legs.'], ['5 comes after 4.', 1], ['1 comes after 2.', 0, '2 comes after 1.']],
      m: [['👃', '1'], ['👀', '2'], ['🛺 wheels', '3'], ['🐕 legs', '4'], ['✋ fingers', '5']],
      o: [{ q: 'Put the numbers in order', items: ['1', '2', '3', '4', '5'] }],
      x: [count(1, 5), after(1, 5)],
      h: [['Count with me', '✋', 'Count things at home.', ['Count spoons, shoes and windows.', 'Show the number on your fingers.', 'Write the number.']]] },
    { n: 5, title: 'Numbers 6 to 10', unit: 'Numbers',
      c: [['Six', '**6** — six legs on an ant 🐜', '🐜', '6'], ['Seven', '**7** — seven colours in a rainbow 🌈', '🌈', '7'], ['Eight', '**8** — eight legs on a spider 🕷️', '🕷️', '8'], ['Nine', '**9** — nine balls 🎱', '⚽', '9'], ['Ten', '**10** — ten fingers on two hands 🙌', '🙌', '10']],
      f: [['A spider has ____ legs.', '8', '6', '4', '10'], ['A rainbow has ____ colours.', '7', '5', '8', '9'], ['Two hands have ____ fingers.', '10', '5', '8', '6'], ['An ant has ____ legs.', '6', '8', '4', '10']],
      t: [['7 comes after 6.', 1], ['10 comes before 9.', 0, '10 comes after 9.'], ['A spider has 8 legs.', 1], ['8 is more than 6.', 1]],
      m: [['🐜 legs', '6'], ['🌈 colours', '7'], ['🕷️ legs', '8'], ['🙌 fingers', '10']],
      o: [{ q: 'Put the numbers in order', items: ['6', '7', '8', '9', '10'] }],
      x: [count(5, 10), after(5, 10), more(10)],
      h: [['Ten steps', '👣', 'Count your steps.', ['Walk 10 steps and count aloud.', 'Jump 6 times.', 'Clap 8 times.']]] },
    { n: 6, title: 'Numbers 11 to 20', unit: 'Numbers',
      c: [['Ten and more', '**11** = 10 and 1 more. **12** = 10 and 2 more.', '🔟 ➕', '11 = 10 + 1'], ['Counting on', '**11, 12, 13, 14, 15, 16, 17, 18, 19, 20**.', '🔢'], ['Twenty', '**20** = two tens. Two hands and two feet: 20 fingers and toes!', '🙌 🦶🦶']],
      f: [['10 and 1 more is ____.', '11', '12', '10', '20'], ['After 14 comes ____.', '15', '13', '16', '41'], ['Before 20 comes ____.', '19', '18', '21', '10'], ['Two tens make ____.', '20', '12', '2', '10']],
      t: [['13 comes after 12.', 1], ['20 is less than 15.', 0, '20 is more than 15.'], ['11 is 10 and 1 more.', 1]],
      o: [{ q: 'Put the numbers in order', items: ['11', '12', '13', '14', '15'] }, { q: 'Put the numbers in order', items: ['16', '17', '18', '19', '20'] }],
      x: [count(10, 15), after(10, 20), more(20)],
      h: [['Number steps', '🪜', 'Count steps or tiles.', ['Count the stairs at home.', 'Write numbers 11 to 20 on paper.', 'Jump on each one.']]] },
    { n: 7, title: 'Adding fun', unit: 'Numbers',
      c: [['Put together', '**Adding** means **putting together**. 🍎🍎 and 🍎 make 🍎🍎🍎. 2 + 1 = **3**.', '🍎', '2 + 1 = 3'], ['Plus and equals', '**+** means **plus** (add). **=** means **equals** (is the same as).', '', '+  ='], ['Count all', 'To add, **count all** the things together: 3 + 2 → 1, 2, 3, 4, **5**.', '✋']],
      f: [['1 + 1 = ____', '2', '1', '3', '11'], ['2 + 2 = ____', '4', '3', '5', '22'], ['3 + 1 = ____', '4', '2', '5', '31'], ['+ means ____', 'add', 'take away', 'stop', 'big']],
      t: [['2 + 1 = 3', 1], ['1 + 1 = 3', 0, '1 + 1 = 2'], ['Adding means putting together.', 1]],
      x: [add(5), add(9)],
      h: [['Toy sums', '🧸', 'Add with toys.', ['Take 2 toys and 3 toys.', 'Put them together and count.', 'Make 3 more sums.']]] },
    { n: 8, title: 'Position and patterns', unit: 'Numbers',
      c: [['In and out', 'The cat is **in** the box. The ball is **out** of the box.', '🐱 📦 ⚽'], ['Up and down', 'The kite is **up**. The shoes are **down**.', '🪁 👟'], ['Near and far', 'The ball is **near** me. The moon is **far** away.', '⚽ 🌙'], ['Patterns', 'A **pattern** repeats: 🔴🔵🔴🔵🔴🔵 … what comes next? **🔴**!', '🔴 🔵']],
      f: [['The moon is ____ away.', 'far', 'near', 'in', 'down'], ['The kite flies ____.', 'up', 'down', 'in', 'under'], ['🔴🔵🔴🔵🔴 ____', '🔵', '🔴', '🟢', '🟡'], ['⭐🌙⭐🌙⭐ ____', '🌙', '⭐', '☀️', '🌸']],
      t: [['The sky is up.', 1], ['The floor is up.', 0, 'The floor is down.'], ['A pattern repeats.', 1]],
      m: [['🪁 kite', 'up'], ['👟 shoes', 'down'], ['🌙 moon', 'far'], ['📦 cat in box', 'in']],
      h: [['Bead pattern', '📿', 'Make a pattern.', ['Use two colours of beads or blocks.', 'Make red-blue-red-blue.', 'Ask someone what comes next.']]] }
  ] });
})();

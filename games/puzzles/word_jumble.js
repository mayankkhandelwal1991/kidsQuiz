/* Word Jumble: put the mixed-up letters in order. A picture helps the little ones;
   older children get longer words and a word clue instead of a picture. */
(function () {
  // [word, picture, clue]
  var W3 = [['CAT', '🐱'], ['DOG', '🐶'], ['SUN', '☀️'], ['BUS', '🚌'], ['HAT', '🎩'], ['COW', '🐄'], ['PIG', '🐷'], ['BEE', '🐝'], ['CAR', '🚗'], ['BED', '🛏️'],
    ['EGG', '🥚'], ['BAT', '🦇'], ['ANT', '🐜'], ['CUP', '☕'], ['OWL', '🦉'], ['FOX', '🦊'], ['KEY', '🔑'], ['PEN', '🖊️'], ['BOX', '📦'], ['EYE', '👁️'], ['RAT', '🐀'], ['HEN', '🐔'], ['MAP', '🗺️'], ['VAN', '🚐']];
  var W4 = [['FISH', '🐟'], ['FROG', '🐸'], ['BALL', '⚽'], ['CAKE', '🎂'], ['MOON', '🌙'], ['STAR', '⭐'], ['TREE', '🌳'], ['BOOK', '📖'], ['DUCK', '🦆'], ['LION', '🦁'],
    ['BEAR', '🐻'], ['KITE', '🪁'], ['SHIP', '🚢'], ['MILK', '🥛'], ['BIRD', '🐦'], ['DRUM', '🥁'], ['RAIN', '🌧️'], ['SHOE', '👟'], ['GIFT', '🎁'], ['CORN', '🌽'], ['BELL', '🔔'], ['LEAF', '🍃'], ['SOCK', '🧦'], ['CRAB', '🦀']];
  var W5 = [['APPLE', '🍎'], ['HORSE', '🐴'], ['TRAIN', '🚂'], ['HOUSE', '🏠'], ['CLOCK', '🕰️'], ['TIGER', '🐯'], ['ZEBRA', '🦓'], ['MOUSE', '🐭'], ['SNAKE', '🐍'], ['PIZZA', '🍕'],
    ['GRAPE', '🍇'], ['MANGO', '🥭'], ['ROBOT', '🤖'], ['SHEEP', '🐑'], ['WHALE', '🐳'], ['CHAIR', '🪑'], ['TRUCK', '🚚'], ['PIANO', '🎹'], ['LEMON', '🍋'], ['CAMEL', '🐫'], ['BREAD', '🍞'], ['SHARK', '🦈'], ['EARTH', '🌍'], ['PLANT', '🪴']];
  var W6 = [['RABBIT', '🐰', 'A pet with long ears'], ['MONKEY', '🐒', 'It swings from trees'], ['ORANGE', '🍊', 'A juicy round fruit'], ['ROCKET', '🚀', 'It flies to space'],
    ['TURTLE', '🐢', 'It carries its home on its back'], ['FLOWER', '🌸', 'It grows in a garden and smells nice'], ['PENCIL', '✏️', 'You write with it'], ['BANANA', '🍌', 'A long yellow fruit'],
    ['PARROT', '🦜', 'A bird that can talk'], ['CARROT', '🥕', 'An orange vegetable'], ['GUITAR', '🎸', 'A music instrument with strings'], ['DONKEY', '🫏', 'An animal that carries loads'],
    ['SCHOOL', '🏫', 'Where you learn'], ['TOMATO', '🍅', 'Red, and used in ketchup'], ['SPIDER', '🕷️', 'It has eight legs'], ['CASTLE', '🏰', 'A king lives here'],
    ['WINDOW', '🪟', 'You look out through it'], ['BUTTER', '🧈', 'Spread it on bread'], ['PLANET', '🪐', 'Earth is one'], ['GARDEN', '🌷', 'Plants grow here']];
  var W7 = [['ELEPHANT', '🐘', 'The biggest land animal'], ['DINOSAUR', '🦕', 'It lived long, long ago'], ['UMBRELLA', '☂️', 'Keeps you dry in the rain'], ['TEACHER', '👩‍🏫', 'Helps you learn at school'],
    ['KITCHEN', '🍳', 'Food is cooked here'], ['RAINBOW', '🌈', 'Seven colours in the sky'], ['PENGUIN', '🐧', 'A bird that cannot fly but swims'], ['BALLOON', '🎈', 'Fill it with air'],
    ['CHICKEN', '🐔', 'It lays eggs'], ['DOLPHIN', '🐬', 'A clever sea animal'], ['HOSPITAL', '🏥', 'Doctors work here'], ['MOUNTAIN', '⛰️', 'Very, very high land'],
    ['LIBRARY', '📚', 'A place full of books'], ['VOLCANO', '🌋', 'A mountain that spits fire'], ['COMPUTER', '💻', 'A machine for typing and games'], ['SANDWICH', '🥪', 'Bread with filling inside'],
    ['GIRAFFE', '🦒', 'The tallest animal'], ['OCTOPUS', '🐙', 'It has eight arms'], ['PUMPKIN', '🎃', 'A big orange vegetable'], ['TRACTOR', '🚜', 'A farmer drives it']];
  var W8 = [['BUTTERFLY', 'An insect with colourful wings'], ['SCIENTIST', 'A person who does experiments'], ['TELESCOPE', 'Used to look at stars'], ['NEWSPAPER', 'You read the news in it'],
    ['VEGETABLE', 'Carrot or potato, for example'], ['CROCODILE', 'A reptile with big jaws'], ['BREAKFAST', 'The first meal of the day'], ['CHOCOLATE', 'A sweet brown treat'],
    ['ADVENTURE', 'An exciting journey'], ['BEAUTIFUL', 'Very pretty'], ['TRIANGLE', 'A shape with three sides'], ['MAGNET', 'It pulls iron things'],
    ['OXYGEN', 'The gas we need to breathe'], ['FOREST', 'Lots of trees together'], ['ISLAND', 'Land with water all around'], ['DESERT', 'A hot, dry, sandy place'],
    ['KANGAROO', 'It jumps and has a pouch'], ['NOTEBOOK', 'You write your homework in it'], ['FRIENDSHIP', 'Being friends'], ['HONESTY', 'Always telling the truth']];

  // step through the list by 7 (no list length is a multiple of 7), so every word comes up
  function item(list, c) { return list[(c.k * 7 + c.cls * 3) % list.length]; }

  PZ.start({
    id: 'word_jumble', title: 'Word Jumble', icon: '🔤', levels: 15, perLevel: 5,
    how: 'Tap the letters in the right order to make the word. Little ones get 3-letter words and a picture; older children get long words and a clue.',
    make: function (c) {
      var k = c.cls, d = c.d, list, usePic = true;
      if (k === 0) list = W3;
      else if (k === 1) list = d < 0.5 ? W3 : W4;
      else if (k === 2) list = d < 0.5 ? W4 : W5;
      else if (k === 3) list = d < 0.4 ? W5 : W6;
      else if (k === 4) { list = d < 0.5 ? W6 : W7; usePic = c.n % 2 === 0; }
      else if (k === 5) { list = d < 0.4 ? W7 : W8; usePic = false; }
      else { list = W8; usePic = false; }
      var w = item(list, c), word = w[0], pic = w[1], clue = w[2];
      if (list === W8) { clue = w[1]; pic = ''; }
      var show = usePic && pic ? '<span class="rb-big">' + pic + '</span>' : '<span class="xs" style="text-align:center">💡 ' + PZ.esc(clue || '') + '</span>';
      if (usePic && pic && clue && k >= 3) show += '<span class="xs" style="flex-basis:100%;text-align:center">' + PZ.esc(clue) + '</span>';
      return { show: show, ask: 'Make the word with the letters.', say: usePic ? 'Spell the word.' : clue, tiles: word,
        why: word.charAt(0) + word.slice(1).toLowerCase() + (pic ? ' ' + pic : '') + '!' };
    }
  });
})();

/* Riddles: "What am I?" Tier 1–2 have picture answers (LKG–Class 1),
   tier 3 everyday riddles, tier 4–5 trick and thinking riddles (Class 3–5). */
(function () {
  // [tier, riddle, answer, wrongs[], why]
  var R = [
    [1, 'I am yellow and long. Monkeys love to eat me.', '🍌', ['🍎', '🍇', '🥕'], 'A banana is long and yellow.'],
    [1, 'I say "moo" and give you milk.', '🐄', ['🐶', '🐔', '🐑'], 'A cow says moo and gives milk.'],
    [1, 'I shine in the sky in the day. I am hot and bright.', '☀️', ['🌙', '⭐', '☁️'], 'The sun shines in the day.'],
    [1, 'I have four wheels and I take you to school.', '🚌', ['🚲', '✈️', '⛵'], 'A school bus has wheels and takes children to school.'],
    [1, 'I am red and round. I grow on a tree.', '🍎', ['🍌', '🥕', '🍆'], 'An apple is red and grows on a tree.'],
    [1, 'I have a long trunk and big ears.', '🐘', ['🦒', '🐒', '🐯'], 'An elephant has a trunk.'],
    [1, 'You wear me on your feet.', '👟', ['🧢', '🧤', '👓'], 'Shoes go on your feet.'],
    [1, 'I come out at night and I am shaped like a smile.', '🌙', ['☀️', '🌈', '⚡'], 'The moon comes out at night.'],
    [1, 'I say "quack" and swim in the pond.', '🦆', ['🐸', '🐟', '🐔'], 'A duck says quack.'],
    [1, 'I keep you dry when it rains.', '☂️', ['👓', '🎒', '🧸'], 'An umbrella keeps you dry.'],
    [1, 'I am orange. Rabbits love to munch me.', '🥕', ['🍅', '🍊', '🌽'], 'Rabbits love carrots.'],
    [1, 'I can fly and I sing "tweet tweet".', '🐦', ['🐱', '🐢', '🐝'], 'A bird sings tweet tweet.'],
    [1, 'I am cold and sweet. I melt in the sun.', '🍦', ['🍕', '🍪', '🥛'], 'Ice cream melts in the sun.'],
    [1, 'You use me with paste to clean your teeth.', '🪥', ['🥄', '🖍️', '✂️'], 'A toothbrush cleans your teeth.'],
    [2, 'I have hands but I cannot clap.', '🕰️', ['👐', '🧤', '🐒'], 'A clock has hands that show the time.'],
    [2, 'I have keys but I open no locks. You type on me.', '⌨️', ['🔑', '🚪', '🎹'], 'A keyboard has keys for typing.'],
    [2, 'I have a face and two hands, and I tell you the time.', '⌚', ['🪞', '📱', '🧸'], 'A watch tells the time.'],
    [2, 'The more you take from me, the bigger I get.', '🕳️', ['🎈', '🍰', '🧺'], 'Dig a hole: the more you take out, the bigger it gets.'],
    [2, 'I have lots of teeth but I never bite. I fix your hair.', '🪮', ['🦈', '🐊', '✂️'], 'A comb has teeth for your hair.'],
    [2, 'I go up when the rain comes down.', '☂️', ['🎈', '🪁', '🧥'], 'You open (put up) an umbrella when it rains.'],
    [2, 'I am full of holes but I can still hold water.', '🧽', ['🪣', '🥛', '🫖'], 'A sponge has holes and soaks up water.'],
    [2, 'I have a neck but no head. I wear a cap.', '🍾', ['🦒', '👕', '🧣'], 'A bottle has a neck and a cap.'],
    [2, 'I have pages but I am not a tree. You read me.', '📖', ['🌳', '📺', '🗞️'], 'A book has pages.'],
    [2, 'I wear a coat of stripes and I roar.', '🐯', ['🦓', '🦁', '🐝'], 'A tiger has stripes and roars. (A zebra has stripes but does not roar.)'],
    [2, 'I have one eye but I cannot see. You put thread through me.', '🪡', ['🌀', '👁️', '🔍'], 'A needle has an eye for the thread.'],
    [2, 'I am white, I fall in winter and you can make a man from me.', '❄️', ['🌧️', '☁️', '🥛'], 'Snow falls in winter.'],
    [2, 'I have legs but I cannot walk. You sit on me.', '🪑', ['🐕', '🚪', '🕷️'], 'A chair has legs.'],
    [2, 'I have a bark but no bite. Birds sit on me.', '🌳', ['🐶', '🐺', '🪵'], 'A tree has bark.'],
    [3, 'What has a head and a tail but no body?', 'A coin', ['A snake', 'A comb', 'A kite'], 'A coin has a head side and a tail side.'],
    [3, 'What goes up but never comes down?', 'Your age', ['A ball', 'A kite', 'Rain'], 'You keep getting older!'],
    [3, 'What has to be broken before you can use it?', 'An egg', ['A pencil', 'A door', 'A toy'], 'Break an egg to cook it.'],
    [3, 'What has many words but never speaks?', 'A book', ['A parrot', 'A radio', 'A phone'], 'A book is full of words.'],
    [3, 'What runs but never walks, and has a bed but never sleeps?', 'A river', ['A dog', 'A clock', 'A train'], 'A river runs and has a river bed.'],
    [3, 'What has a thumb and four fingers but is not alive?', 'A glove', ['A hand', 'A monkey', 'A fork'], 'A glove has a place for the thumb and fingers.'],
    [3, 'What can you catch but not throw?', 'A cold', ['A ball', 'A fish', 'A bus'], 'You catch a cold, but you cannot throw it.'],
    [3, 'What is always in front of you but you can never see it?', 'The future', ['Your nose', 'The sky', 'A mirror'], 'The future is ahead, but you cannot see it yet.'],
    [3, 'What gets wetter the more it dries?', 'A towel', ['Rain', 'A fish', 'Paint'], 'A towel gets wet as it dries you.'],
    [3, 'I am tall when I am young and short when I am old.', 'A candle', ['A tree', 'A river', 'A man'], 'A candle gets shorter as it burns.'],
    [3, 'What month has 28 days?', 'All of them', ['February', 'March', 'None'], 'Every month has at least 28 days!'],
    [3, 'What has an eye but cannot see?', 'A needle', ['A rabbit', 'A spoon', 'A shoe'], 'A needle has an eye.'],
    [3, 'What can fill a room but takes no space?', 'Light', ['Air', 'Water', 'A sofa'], 'Light fills the room and takes no space.'],
    [3, 'What belongs to you, but others use it more than you?', 'Your name', ['Your toys', 'Your bag', 'Your shoes'], 'People call you by your name.'],
    [3, 'What has legs but does not walk?', 'A table', ['A boy', 'A spider', 'A dog'], 'A table has legs.'],
    [3, 'What kind of band never plays music?', 'A rubber band', ['A rock band', 'A school band', 'A brass band'], 'A rubber band makes no music.'],
    [4, 'The more of me there is, the less you see. What am I?', 'Darkness', ['Sugar', 'Light', 'Water'], 'More darkness means you see less.'],
    [4, 'What has cities but no houses, forests but no trees, and water but no fish?', 'A map', ['A fish tank', 'A dream', 'A painting'], 'A map shows cities, forests and water.'],
    [4, 'What can travel around the world while staying in a corner?', 'A stamp', ['A plane', 'A spider', 'A ball'], 'A stamp stays in the corner of a letter.'],
    [4, 'If you have me, you want to share me. If you share me, you do not have me.', 'A secret', ['Money', 'A cake', 'A toy'], 'Once you tell a secret, it is not a secret.'],
    [4, 'What word is spelled wrong in every dictionary?', 'Wrong', ['Dictionary', 'Spelled', 'Every'], 'The word "wrong" is spelled W-R-O-N-G.'],
    [4, 'What has 13 hearts but no other organs?', 'A deck of cards', ['A hospital', 'An octopus', 'A garden'], 'A deck has 13 heart cards.'],
    [4, 'What comes once in a minute, twice in a moment, but never in a thousand years?', 'The letter M', ['A second', 'A day', 'Time'], 'Look at the letters: M is once in "minute", twice in "moment".'],
    [4, 'What can you keep after giving it to someone?', 'Your word', ['A gift', 'Money', 'A ball'], 'You give your word (a promise) and keep it.'],
    [4, 'I am an odd number. Take away a letter and I become even.', 'Seven', ['Five', 'Three', 'Nine'], 'SEVEN without the S is EVEN.'],
    [4, 'What goes through cities and fields but never moves?', 'A road', ['A river', 'A train', 'The wind'], 'A road goes everywhere but stays still.'],
    [4, 'Forward I am heavy, backward I am not. What am I?', 'Ton', ['Rock', 'Elephant', 'Iron'], 'TON backwards is NOT.'],
    [4, 'What has many keys but cannot open a single lock?', 'A piano', ['A guard', 'A car', 'A door'], 'A piano has many keys.'],
    [4, 'What is so fragile that saying its name breaks it?', 'Silence', ['Glass', 'An egg', 'Ice'], 'Say "silence" and the silence is gone.'],
    [5, 'A father and son are in an accident. The surgeon says "That is my son!" but is not his father. Who is the surgeon?', 'His mother', ['His uncle', 'A robot', 'His brother'], 'The surgeon is his mother.'],
    [5, 'What 5-letter word becomes shorter when you add two letters to it?', 'Short', ['Small', 'Little', 'Brief'], 'SHORT + ER = SHORTER!'],
    [5, 'I have no life, but I can die. What am I?', 'A battery', ['A ghost', 'A rock', 'A shadow'], 'A battery "dies" when it runs out.'],
    [5, 'What can run but never walks, has a mouth but never talks?', 'A river', ['A dog', 'A clock', 'A car'], 'A river runs and has a mouth where it meets the sea.'],
    [5, 'A rooster lays an egg on top of a roof. Which side does it roll down?', 'Roosters do not lay eggs', ['Left', 'Right', 'It stays'], 'Only hens lay eggs!'],
    [5, 'How many months have 30 days?', '11', ['4', '6', '12'], 'Every month except February has 30 days (some also have 31).'],
    [5, 'What is it that you can hold without ever touching it?', 'Your breath', ['Air', 'A cup', 'A ball'], 'You can hold your breath.'],
    [5, 'Mary\'s mother has four children: April, May, June and …?', 'Mary', ['July', 'August', 'March'], 'The question says Mary\'s mother — the fourth child is Mary!'],
    [5, 'What gets bigger the more you take away from it?', 'A hole', ['A cake', 'A pile', 'A tree'], 'Take earth away and the hole grows.'],
    [5, 'If two is company and three is a crowd, what are four and five?', 'Nine', ['A party', 'A team', 'A crowd'], '4 + 5 = 9!'],
    [5, 'What occurs once in every year, twice in every week, but never in a day?', 'The letter E', ['Sunday', 'A holiday', 'Rain'], 'yEar has one E, wEEk has two, day has none.'],
    [5, 'I speak without a mouth and hear without ears. I come alive with the wind.', 'An echo', ['A ghost', 'A radio', 'A tree'], 'An echo repeats sounds.']
  ];
  // other answers that count when Class 3 up type the answer
  var ACCEPT = {
    'Your age': ['age', 'my age'], 'The letter M': ['M'], 'The letter E': ['E'], 'A deck of cards': ['cards', 'deck', 'pack of cards'],
    'His mother': ['mother', 'mom', 'mum', 'mummy', 'his mom'], 'Seven': ['7'], '11': ['eleven'], 'Nine': ['9'], 'All of them': ['all', 'every month', 'all months'],
    'Roosters do not lay eggs': ['roosters dont lay eggs', 'rooster dont lay eggs', 'none', 'no side', 'no egg', 'roosters cant lay eggs', 'neither'],
    'Your word': ['word', 'promise', 'a promise'], 'Your breath': ['breath'], 'Your name': ['name', 'my name'], 'Darkness': ['dark', 'fog', 'mist', 'smoke'], 'A needle': ['needle', 'potato', 'storm', 'hurricane', 'cyclone'],
    'The future': ['future', 'tomorrow'], 'An egg': ['egg'], 'Light': ['sunlight'], 'A coin': ['coin', 'rupee coin'],
    'A towel': ['towel'], 'A candle': ['candle', 'pencil', 'crayon', 'chalk'], 'A glove': ['gloves'], 'A cold': ['cold', 'fever'], 'Ton': ['TON'], 'Short': ['short'],
    'A battery': ['battery', 'cell'], 'A hole': ['hole', 'pit'], 'A table': ['table', 'desk', 'chair', 'bed', 'stool'], 'A road': ['road', 'path'], 'A piano': ['piano', 'keyboard']
  };
  var items = R.map(function (r) { return { t: r[0], q: r[1], a: r[2], w: r[3], why: r[4] }; });

  PZ.start({
    id: 'riddles', title: 'Riddles', icon: '🤔', levels: 15, perLevel: 5,
    how: 'Read the riddle and think: what am I? Little ones pick a picture; older children get trick riddles that need careful reading.',
    make: function (c) {
      var it = c.bank(items, [[1], [1, 2], [1, 2, 3], [2, 3], [3, 4], [3, 4, 5], [4, 5]]);
      return { show: '<span class="xs">' + PZ.esc(it.q) + '</span>', ask: it.t <= 2 ? 'What am I?' : c.typed ? 'Type the answer.' : 'Choose the answer.', say: it.q,
        options: PZ.choices(c, it.a, it.w, 4), answer: it.a, accept: ACCEPT[it.a], why: it.why };
    }
  });
})();

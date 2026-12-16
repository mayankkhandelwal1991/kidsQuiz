/* Analogies: A is to B as C is to ? — pictures for little ones, words and numbers later. */
(function () {
  // [tier, a, b, c, answer, wrongs[], why]
  var A = [
    [1, '🐄', '🥛', '🐔', '🥚', ['🌽', '🧶', '🍞'], 'A cow gives milk, a hen gives eggs.'],
    [1, '🐑', '🧶', '🐝', '🍯', ['🥛', '🐞', '🥕'], 'A sheep gives wool, a bee gives honey.'],
    [1, '☀️', '🌞', '🌙', '🌛', ['⭐', '☁️', '🌈'], 'Sun and its face, moon and its face.'],
    [1, '🐶', '🦴', '🐰', '🥕', ['🍕', '🐟', '🍳'], 'A dog likes a bone, a rabbit likes a carrot.'],
    [1, '🐱', '🐟', '🐒', '🍌', ['🦴', '🧀', '🍦'], 'A cat eats fish, a monkey eats bananas.'],
    [1, '✋', '🧤', '🦶', '🧦', ['🧢', '👓', '🧣'], 'Gloves go on hands, socks go on feet.'],
    [1, '👁️', '👓', '👂', '🎧', ['👃', '👄', '🧢'], 'Glasses help eyes, headphones go on ears.'],
    [1, '🌧️', '☂️', '☀️', '🕶️', ['🧥', '🧤', '❄️'], 'Umbrella for rain, sunglasses for sun.'],
    [1, '🐟', '🌊', '🐦', '☁️', ['🚗', '🛏️', '🧦'], 'A fish swims in water, a bird flies in the sky.'],
    [1, '🦷', '🪥', '💇', '🪮', ['🥄', '🧽', '🧦'], 'A toothbrush is for teeth, a comb is for hair.'],
    [1, '🚗', '🛣️', '🚂', '🛤️', ['✈️', '🌊', '🚦'], 'A car runs on a road, a train runs on rails.'],
    [1, '🐛', '🦋', '🥚', '🐣', ['🍎', '🚗', '🌸'], 'A caterpillar becomes a butterfly, an egg becomes a chick.'],
    [2, '🐄', 'Calf', '🐶', 'Puppy', ['Kitten', 'Cub', 'Lamb'], 'A baby cow is a calf, a baby dog is a puppy.'],
    [2, '🐱', 'Kitten', '🦁', 'Cub', ['Puppy', 'Foal', 'Chick'], 'A baby lion is a cub.'],
    [2, 'Hot', 'Cold', 'Up', 'Down', ['Top', 'High', 'Over'], 'Opposites!'],
    [2, 'Big', 'Small', 'Fast', 'Slow', ['Quick', 'Run', 'Car'], 'Opposites!'],
    [2, '🐦', 'Fly', '🐟', 'Swim', ['Walk', 'Hop', 'Crawl'], 'Birds fly, fish swim.'],
    [2, '🐶', 'Bark', '🐱', 'Meow', ['Moo', 'Quack', 'Roar'], 'A dog barks, a cat meows.'],
    [2, 'Day', 'Night', 'Morning', 'Evening', ['Noon', 'Sun', 'Breakfast'], 'Opposite parts of the day.'],
    [2, 'Pen', 'Write', 'Scissors', 'Cut', ['Draw', 'Paste', 'Read'], 'A pen is for writing, scissors are for cutting.'],
    [2, 'One', '1', 'Five', '5', ['4', '6', '15'], 'Number words and numerals.'],
    [2, 'Bee', 'Hive', 'Horse', 'Stable', ['Nest', 'Kennel', 'Den'], 'Where they live.'],
    [3, 'Doctor', 'Hospital', 'Teacher', 'School', ['Shop', 'Farm', 'Office'], 'Where each person works.'],
    [3, 'Hand', 'Finger', 'Foot', 'Toe', ['Knee', 'Shoe', 'Leg'], 'Parts of the hand and the foot.'],
    [3, 'Bird', 'Feathers', 'Fish', 'Scales', ['Fur', 'Fins', 'Gills'], 'What covers their body.'],
    [3, 'Book', 'Read', 'Song', 'Sing', ['Write', 'Paint', 'Cook'], 'What you do with them.'],
    [3, 'Ice', 'Water', 'Water', 'Steam', ['Rain', 'Ice', 'Snow'], 'Heat changes ice to water, and water to steam.'],
    [3, 'Monday', 'Tuesday', 'January', 'February', ['March', 'December', 'Sunday'], 'What comes next.'],
    [3, 'Carpenter', 'Wood', 'Tailor', 'Cloth', ['Metal', 'Clay', 'Shop'], 'What they work with.'],
    [3, 'Eye', 'See', 'Nose', 'Smell', ['Hear', 'Taste', 'Walk'], 'Our senses.'],
    [3, '3', '6', '5', '10', ['7', '15', '12'], 'Double it: 3 → 6, 5 → 10.'],
    [3, 'Car', 'Garage', 'Plane', 'Hangar', ['Kitchen', 'School', 'Sky'], 'Where they are kept.'],
    [3, 'Cub', 'Lion', 'Kid', 'Goat', ['Child', 'Sheep', 'Cow'], 'A baby goat is called a kid.'],
    [4, 'Author', 'Book', 'Composer', 'Music', ['Piano', 'Singer', 'Painting'], 'Who makes what.'],
    [4, 'Cold', 'Shiver', 'Hot', 'Sweat', ['Sun', 'Fever', 'Fire'], 'What our body does.'],
    [4, 'Seed', 'Plant', 'Egg', 'Bird', ['Nest', 'Shell', 'Yolk'], 'What it grows into.'],
    [4, 'Kilogram', 'Weight', 'Metre', 'Length', ['Time', 'Volume', 'Speed'], 'The unit and what it measures.'],
    [4, 'Thermometer', 'Temperature', 'Clock', 'Time', ['Hands', 'Alarm', 'Weight'], 'What each tool measures.'],
    [4, '3', '9', '4', '16', ['15', '8', '20'], 'Multiply the number by itself: 3×3, 4×4.'],
    [4, 'Pilot', 'Aeroplane', 'Captain', 'Ship', ['Sea', 'Sailor', 'Port'], 'Who is in charge of what.'],
    [4, 'India', 'New Delhi', 'Japan', 'Tokyo', ['Osaka', 'Beijing', 'Kyoto'], 'Country and capital.'],
    [4, 'Brave', 'Cowardly', 'Generous', 'Selfish', ['Kind', 'Rich', 'Giving'], 'Opposites.'],
    [4, 'Square', '4', 'Triangle', '3', ['5', '6', '2'], 'Number of sides.'],
    [5, 'Lungs', 'Breathing', 'Heart', 'Pumping blood', ['Thinking', 'Digesting', 'Seeing'], 'What each organ does.'],
    [5, 'Mercury', 'Closest to the Sun', 'Neptune', 'Farthest from the Sun', ['Biggest planet', 'Red planet', 'Has rings'], 'The order of the planets.'],
    [5, '8', '64', '6', '36', ['12', '30', '42'], 'Square the number.'],
    [5, 'Bark', 'Tree', 'Skin', 'Body', ['Hair', 'Bone', 'Clothes'], 'The outer cover.'],
    [5, 'Herbivore', 'Plants', 'Carnivore', 'Meat', ['Both', 'Grass', 'Fruit'], 'What each eats.'],
    [5, 'Pen', 'Pencil', 'Ink', 'Graphite', ['Eraser', 'Paper', 'Wood'], 'What each writes with.'],
    [5, 'Rupee', 'India', 'Yen', 'Japan', ['China', 'Korea', 'USA'], 'Currency and country.'],
    [5, 'ABC', 'DEF', 'PQR', 'STU', ['RST', 'QRS', 'TUV'], 'The next three letters.'],
    [5, 'Cat', 'Act', 'Tea', 'Eat', ['Tie', 'Toe', 'Ten'], 'The same letters in a new order.'],
    [5, '12', '3', '20', '5', ['4', '10', '15'], 'Divide by 4.']
  ];
  var ACCEPT = {
    'Pumping blood': ['pumps blood', 'pumping', 'pump blood', 'blood'], 'Farthest from the Sun': ['farthest', 'furthest from the sun', 'last planet', 'far from the sun'],
    'Graphite': ['lead'], 'Music': ['song', 'songs'], 'Ship': ['boat'], 'Steam': ['vapour', 'water vapour', 'vapor', 'gas'], 'Toe': ['toes'],
    'Sweat': ['sweating'], 'Bird': ['chick', 'hen'], 'Hangar': ['hanger'], 'Meat': ['animals', 'flesh'], 'Body': ['human body', 'us'],
    'Swim': ['swims'], 'Fly': ['flies'], 'Cut': ['cutting'], 'Smell': ['smelling'], 'Stable': ['shed'], 'Eat': ['ate'],
    // number pairs: another rule that also fits (3 → 6 is + 3 too) is a right answer when typed
    '10': ['8'], '16': ['12', '10'], '36': ['48'], '5': ['11']
  };
  var items = A.map(function (a) { return { t: a[0], a: a[1], b: a[2], c: a[3], ans: a[4], w: a[5], why: a[6] }; });
  function cell(x) { return /^[A-Za-z0-9]/.test(x) ? '<span class="sm">' + PZ.esc(x) + '</span>' : x; }

  PZ.start({
    id: 'analogies', title: 'Picture Pairs', icon: '🔗', levels: 15, perLevel: 5,
    how: 'Find how the first two go together, then find the one that goes with the third in the same way. Pictures for little ones, words and numbers later.',
    make: function (c) {
      var it = c.bank(items, [[1], [1, 2], [1, 2], [2, 3], [3, 4], [3, 4, 5], [4, 5]]);
      return {
        show: cell(it.a) + ' <span class="op">→</span> ' + cell(it.b) + '<i style="flex-basis:100%;height:0"></i>' + cell(it.c) + ' <span class="op">→</span> <span class="q">?</span>',
        ask: 'The first two go together. What goes with the third in the same way?',
        options: PZ.choices(c, it.ans, it.w, 4), answer: it.ans, accept: ACCEPT[it.ans], why: it.why
      };
    }
  });
})();

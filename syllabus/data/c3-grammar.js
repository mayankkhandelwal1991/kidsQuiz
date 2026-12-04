/* Class 3 English Grammar — chapters of Grammar Gear 3. Format: syllabus/syl.js.
   Item: [question, right answer, wrong, wrong, …] — the choices are shuffled on screen. */
(function () {
  'use strict';
  var A = 'Section A (Chapters 1–10)', B = 'Section B (Chapters 11–17)', V = 'Vocabulary and Reading';
  SYL.book({ cls: 3, id: 'grammar', ch: [
    { n: 1, unit: A, t: 'Nouns — Collective and Abstract', ex: [
      { t: 'Collective nouns', q: [
        ['A ___ of cows', 'herd', 'flock', 'swarm', 'bunch'],
        ['A ___ of sheep', 'flock', 'herd', 'pride', 'team'],
        ['A ___ of bees', 'swarm', 'herd', 'bunch', 'class'],
        ['A ___ of lions', 'pride', 'flock', 'bunch', 'swarm'],
        ['A ___ of grapes', 'bunch', 'herd', 'pride', 'crew'],
        ['A ___ of players', 'team', 'flock', 'bunch', 'herd'],
        ['A ___ of fish', 'school', 'herd', 'pride', 'bunch'],
        ['A ___ of stars', 'galaxy', 'pack', 'herd', 'litter'],
        ['A ___ of wolves', 'pack', 'flock', 'bunch', 'school'],
        ['A ___ of keys', 'bunch', 'pride', 'swarm', 'flock']
      ] },
      { t: 'Abstract nouns', q: [
        ['Which is an abstract noun (something you cannot touch)?', 'kindness', 'table', 'apple', 'river'],
        ['Which is an abstract noun?', 'happiness', 'pencil', 'dog', 'school'],
        ['Which is an abstract noun?', 'honesty', 'chair', 'teacher', 'mango'],
        ['Which is NOT an abstract noun?', 'banana', 'love', 'fear', 'courage'],
        ['The abstract noun from "brave" is', 'bravery', 'bravely', 'braver', 'braves'],
        ['The abstract noun from "kind" is', 'kindness', 'kindly', 'kinder', 'kinds'],
        ['The abstract noun from "friend" is', 'friendship', 'friendly', 'friends', 'friended'],
        ['The abstract noun from "child" is', 'childhood', 'childish', 'children', 'childly']
      ] },
      { t: 'Find the noun', q: [
        ['Which word is a noun in: "The army marched bravely."?', 'army', 'marched', 'bravely', 'the'],
        ['Which word is a collective noun in: "A crowd gathered at the gate."?', 'crowd', 'gathered', 'gate', 'at'],
        ['Which word is an abstract noun in: "Her joy was clear to see."?', 'joy', 'her', 'clear', 'see'],
        ['"Delhi" is a', 'proper noun', 'collective noun', 'abstract noun', 'verb'],
        ['"Family" is a', 'collective noun', 'abstract noun', 'verb', 'adjective'],
        ['"Wisdom" is an', 'abstract noun', 'collective noun', 'adjective', 'adverb'],
        ['Which word is a noun?', 'garden', 'quickly', 'beautiful', 'run']
      ] }
    ] },
    { n: 2, unit: A, t: 'Nouns — Singular and Plural', ex: [
      { t: 'Add -s or -es', q: [
        ['The plural of "box" is', 'boxes', 'boxs', 'boxies', 'box'],
        ['The plural of "bus" is', 'buses', 'buss', 'busies', 'busen'],
        ['The plural of "dish" is', 'dishes', 'dishs', 'dishies', 'dishen'],
        ['The plural of "tree" is', 'trees', 'treees', 'treeses', 'tree'],
        ['The plural of "church" is', 'churches', 'churchs', 'churchies', 'churchen'],
        ['The plural of "tomato" is', 'tomatoes', 'tomatos', 'tomatoies', 'tomato'],
        ['The plural of "pencil" is', 'pencils', 'pencilles', 'penciles', 'pencil']
      ] },
      { t: '-y, -f and special plurals', q: [
        ['The plural of "baby" is', 'babies', 'babys', 'babyes', 'babis'],
        ['The plural of "toy" is', 'toys', 'toies', 'toyes', 'tois'],
        ['The plural of "leaf" is', 'leaves', 'leafs', 'leafes', 'leavs'],
        ['The plural of "knife" is', 'knives', 'knifes', 'knifs', 'knivs'],
        ['The plural of "child" is', 'children', 'childs', 'childes', 'childrens'],
        ['The plural of "mouse" is', 'mice', 'mouses', 'mices', 'mousen'],
        ['The plural of "tooth" is', 'teeth', 'tooths', 'toothes', 'teeths'],
        ['The plural of "man" is', 'men', 'mans', 'mens', 'manes'],
        ['The plural of "sheep" is', 'sheep', 'sheeps', 'sheepes', 'shoop'],
        ['The plural of "foot" is', 'feet', 'foots', 'footes', 'feets']
      ] },
      { t: 'Singular or plural?', q: [
        ['The singular of "geese" is', 'goose', 'geese', 'gooses', 'geeses'],
        ['The singular of "women" is', 'woman', 'womens', 'womans', 'wimen'],
        ['The singular of "cities" is', 'city', 'citie', 'cityes', 'cits'],
        ['Which word is plural?', 'oxen', 'ox', 'cat', 'bird'],
        ['Fill in: There are three ___ in the farm.', 'horses', 'horse', 'horsees', 'horsies'],
        ['Fill in: I have two ___.', 'brothers', 'brother', 'brotheres', 'brotheries'],
        ['Which word is always used in the plural?', 'scissors', 'pen', 'book', 'chair']
      ] }
    ] },
    { n: 3, unit: A, t: 'Adjectives — Quality, Number and Quantity', ex: [
      { t: 'Adjectives of quality', q: [
        ['Which word is an adjective in: "She has a red dress."?', 'red', 'she', 'has', 'dress'],
        ['Which word is an adjective in: "The tall boy won."?', 'tall', 'boy', 'won', 'the'],
        ['Which word describes the noun in: "It is a sweet mango."?', 'sweet', 'mango', 'is', 'it'],
        ['Fill in a describing word: The ___ elephant lifted the log.', 'strong', 'quickly', 'runs', 'under'],
        ['Fill in: Ice is ___.', 'cold', 'coldly', 'colds', 'colder than'],
        ['An adjective tells us more about a', 'noun', 'verb', 'preposition', 'full stop']
      ] },
      { t: 'Adjectives of number', q: [
        ['Which is an adjective of number in: "I saw five birds."?', 'five', 'saw', 'birds', 'I'],
        ['Which is an adjective of number in: "Many children came."?', 'many', 'children', 'came', 'the'],
        ['Fill in: There are ___ days in a week.', 'seven', 'much', 'little', 'some milk'],
        ['Which is an adjective of number?', 'first', 'blue', 'happy', 'soft'],
        ['Which goes with countable nouns? "___ apples"', 'few', 'little', 'much', 'less'],
        ['Fill in: She was ___ in the race.', 'first', 'much', 'little', 'any']
      ] },
      { t: 'Adjectives of quantity', q: [
        ['Which is an adjective of quantity in: "There is little milk."?', 'little', 'milk', 'is', 'there'],
        ['Fill in: There is ___ water in the jug.', 'some', 'many', 'few', 'three'],
        ['Fill in: Do not eat too ___ sugar.', 'much', 'many', 'few', 'several'],
        ['Fill in: I have ___ money to buy a book.', 'enough', 'many', 'few', 'two'],
        ['"Much" is used with nouns we', 'cannot count', 'can count', 'never use', 'say twice'],
        ['Which phrase is correct?', 'much rice', 'many rice', 'few rice', 'three rice'],
        ['Which phrase is correct?', 'many books', 'much books', 'little books', 'a little books']
      ] }
    ] },
    { n: 4, unit: A, t: 'Adjectives — Demonstrative and Possessive', ex: [
      { t: 'This, that, these, those', q: [
        ['Fill in: ___ book in my hand is new.', 'This', 'These', 'Those', 'Them'],
        ['Fill in: ___ stars in the sky are bright.', 'Those', 'That', 'This', 'It'],
        ['Fill in: ___ apples in my basket are red.', 'These', 'This', 'That', 'Them'],
        ['Fill in: Look at ___ kite far away!', 'that', 'these', 'those', 'this here'],
        ['"These" is used for things that are', 'near and many', 'far and one', 'near and one', 'far and many'],
        ['"That" is used for a thing that is', 'far and one', 'near and many', 'near and one', 'far and many']
      ] },
      { t: 'My, your, his, her, our, their', q: [
        ['Fill in: I love ___ mother.', 'my', 'me', 'I', 'mine'],
        ['Fill in: Raju lost ___ pen.', 'his', 'her', 'their', 'its'],
        ['Fill in: Sita and Gita forgot ___ bags.', 'their', 'his', 'her', 'its'],
        ['Fill in: We clean ___ classroom.', 'our', 'us', 'we', 'ours'],
        ['Fill in: The dog wagged ___ tail.', 'its', 'it\'s', 'his own', 'their'],
        ['Fill in: Meena, is this ___ bottle?', 'your', 'you', 'yours', 'you\'re'],
        ['Fill in: The girl combed ___ hair.', 'her', 'his', 'their', 'its']
      ] },
      { t: 'Find the adjective', q: [
        ['Which word is a possessive adjective in: "This is my house."?', 'my', 'this', 'is', 'house'],
        ['Which word is a demonstrative adjective in: "Those shoes are dirty."?', 'those', 'shoes', 'are', 'dirty'],
        ['Which word is a possessive adjective in: "Their garden is big."?', 'their', 'garden', 'is', 'big'],
        ['Which sentence is correct?', 'These flowers are pretty.', 'This flowers are pretty.', 'That flowers are pretty.', 'Them flowers are pretty.'],
        ['Which sentence is correct?', 'That car is fast.', 'Those car is fast.', 'These car is fast.', 'Them car is fast.'],
        ['Which sentence is correct?', 'Our school is near.', 'Us school is near.', 'We school is near.', 'Ours school is near.']
      ] }
    ] },
    { n: 5, unit: A, t: 'Forming Adjectives', ex: [
      { t: 'Adjectives from nouns', q: [
        ['Adjective from "beauty":', 'beautiful', 'beautify', 'beauties', 'beautily'],
        ['Adjective from "danger":', 'dangerous', 'dangerful', 'dangery', 'dangerly'],
        ['Adjective from "sun":', 'sunny', 'sunful', 'sunous', 'sunly'],
        ['Adjective from "care":', 'careful', 'careous', 'cary', 'carely'],
        ['Adjective from "fame":', 'famous', 'fameful', 'famy', 'famely'],
        ['Adjective from "child":', 'childish', 'childful', 'childous', 'childy'],
        ['Adjective from "wind":', 'windy', 'windful', 'windous', 'windish'],
        ['Adjective from "gold":', 'golden', 'goldful', 'goldous', 'goldish']
      ] },
      { t: 'Adjectives from verbs', q: [
        ['Adjective from "talk":', 'talkative', 'talkful', 'talkous', 'talky'],
        ['Adjective from "help":', 'helpful', 'helpous', 'helpive', 'helpy'],
        ['Adjective from "attract":', 'attractive', 'attractful', 'attracty', 'attractous'],
        ['Adjective from "play":', 'playful', 'playous', 'playive', 'playish'],
        ['Adjective from "create":', 'creative', 'createful', 'creatous', 'creaty'],
        ['Adjective from "enjoy":', 'enjoyable', 'enjoyful', 'enjoyous', 'enjoyive'],
        ['Adjective from "wash":', 'washable', 'washful', 'washous', 'washive']
      ] },
      { t: 'Use them in sentences', q: [
        ['Fill in: It is a ___ day. (sun)', 'sunny', 'sun', 'suns', 'sunly'],
        ['Fill in: Be ___ while crossing the road. (care)', 'careful', 'care', 'cares', 'caring'],
        ['Fill in: A tiger is a ___ animal. (danger)', 'dangerous', 'danger', 'dangers', 'dangerly'],
        ['Fill in: My friend is very ___. (help)', 'helpful', 'help', 'helps', 'helped'],
        ['Fill in: Shah Jahan was a ___ king. (fame)', 'famous', 'fame', 'fames', 'famed by'],
        ['Fill in: The kitten is very ___. (play)', 'playful', 'play', 'plays', 'played']
      ] }
    ] },
    { n: 6, unit: A, t: 'Articles — a, an, the', ex: [
      { t: 'a or an?', q: [
        ['___ apple', 'an', 'a', 'the two', 'no article'],
        ['___ book', 'a', 'an', 'some an', 'two'],
        ['___ umbrella', 'an', 'a', 'many', 'two'],
        ['___ hour', 'an', 'a', 'some', 'two'],
        ['___ university', 'a', 'an', 'some', 'many'],
        ['___ honest man', 'an', 'a', 'many', 'two'],
        ['___ elephant', 'an', 'a', 'many', 'two'],
        ['___ one-rupee coin', 'a', 'an', 'many', 'two']
      ] },
      { t: 'Using "the"', q: [
        ['___ sun rises in the east.', 'The', 'A', 'An', 'Some'],
        ['___ Ganga is a holy river.', 'The', 'A', 'An', 'Many'],
        ['I saw a cat. ___ cat was black.', 'The', 'A', 'An', 'Many'],
        ['Mount Everest is ___ highest peak in the world.', 'the', 'a', 'an', 'some'],
        ['___ Taj Mahal is in Agra.', 'The', 'A', 'An', 'Some'],
        ['We use "the" for a thing that is', 'one of a kind or already known', 'any one thing', 'always plural', 'a verb']
      ] },
      { t: 'Choose the right article', q: [
        ['She is ___ doctor.', 'a', 'an', 'the', 'some'],
        ['He ate ___ orange.', 'an', 'a', 'the', 'some'],
        ['___ moon looks bright tonight.', 'The', 'A', 'An', 'Some'],
        ['There is ___ owl on the tree.', 'an', 'a', 'the', 'some'],
        ['Which is correct?', 'an ant', 'a ant', 'a owl', 'an cat'],
        ['Which is correct?', 'a cup', 'an cup', 'an ball', 'a egg'],
        ['"a" and "an" are used before', 'singular nouns', 'plural nouns', 'verbs', 'adverbs']
      ] }
    ] },
    { n: 7, unit: A, t: 'Verbs', ex: [
      { t: 'is, am, are, was, were', q: [
        ['I ___ a student.', 'am', 'is', 'are', 'were'],
        ['She ___ my friend.', 'is', 'am', 'are', 'were'],
        ['They ___ in the park now.', 'are', 'is', 'am', 'was'],
        ['Yesterday, it ___ very hot.', 'was', 'is', 'are', 'am'],
        ['We ___ at the zoo last Sunday.', 'were', 'was', 'is', 'am'],
        ['The books ___ on the table.', 'are', 'is', 'am', 'was'],
        ['You ___ late yesterday.', 'were', 'was', 'am', 'is']
      ] },
      { t: 'has, have, had', q: [
        ['She ___ a pet cat.', 'has', 'have', 'are', 'am'],
        ['I ___ two pencils.', 'have', 'has', 'is', 'was'],
        ['They ___ a big house.', 'have', 'has', 'is', 'am'],
        ['Rohan ___ a fever yesterday.', 'had', 'has', 'have', 'is'],
        ['An elephant ___ a long trunk.', 'has', 'have', 'are', 'were'],
        ['We ___ lunch an hour ago.', 'had', 'has', 'have', 'are'],
        ['Helping verbs help the', 'main verb', 'noun', 'article', 'full stop']
      ] },
      { t: 'Regular and irregular verbs', q: [
        ['The past form of "play" is', 'played', 'plaid', 'plays', 'playing'],
        ['The past form of "go" is', 'went', 'goed', 'gone to', 'goes'],
        ['The past form of "eat" is', 'ate', 'eated', 'eats', 'eaten by'],
        ['The past form of "write" is', 'wrote', 'writed', 'writes', 'writing'],
        ['The past form of "jump" is', 'jumped', 'jumpt', 'jumps', 'jamp'],
        ['The past form of "run" is', 'ran', 'runned', 'runs', 'running'],
        ['The past form of "see" is', 'saw', 'seed', 'sees', 'seeing'],
        ['Which verb is regular (adds -ed)?', 'walk', 'go', 'eat', 'sing']
      ] }
    ] },
    { n: 8, unit: A, t: 'Verbs — The Simple Tenses', ex: [
      { t: 'Simple present', q: [
        ['She ___ to school every day.', 'goes', 'go', 'went', 'will goes'],
        ['The sun ___ in the east.', 'rises', 'rise', 'rose', 'rising'],
        ['They ___ football on Sundays.', 'play', 'plays', 'played', 'playing'],
        ['My father ___ the newspaper every morning.', 'reads', 'read', 'reading', 'will reads'],
        ['I ___ milk every night.', 'drink', 'drinks', 'drank', 'drinking'],
        ['Birds ___ in the sky.', 'fly', 'flies', 'flew', 'flying']
      ] },
      { t: 'Simple past', q: [
        ['Yesterday, I ___ a cake.', 'baked', 'bake', 'bakes', 'will bake'],
        ['Last week, we ___ to the zoo.', 'went', 'go', 'goes', 'will go'],
        ['She ___ a song at the party yesterday.', 'sang', 'sing', 'sings', 'will sing'],
        ['Last night, the baby ___ a lot.', 'cried', 'cry', 'cries', 'cryed'],
        ['Ravi ___ his homework an hour ago.', 'finished', 'finish', 'finishes', 'will finish'],
        ['They ___ a big fish last Sunday.', 'caught', 'catch', 'catched', 'catches']
      ] },
      { t: 'Simple future and which tense?', q: [
        ['Tomorrow, we ___ a picnic.', 'will have', 'had', 'have', 'has'],
        ['Next year, she ___ in Class 4.', 'will be', 'was', 'is', 'were'],
        ['I ___ you tomorrow.', 'will call', 'called', 'call', 'calls'],
        ['"I played cricket." is in the', 'simple past tense', 'simple present tense', 'simple future tense', 'no tense'],
        ['"She will dance." is in the', 'simple future tense', 'simple past tense', 'simple present tense', 'no tense'],
        ['"He eats an apple." is in the', 'simple present tense', 'simple past tense', 'simple future tense', 'no tense'],
        ['Words like "yesterday" and "last week" go with the', 'past tense', 'future tense', 'present tense', 'no tense']
      ] }
    ] },
    { n: 9, unit: A, t: 'Adverbs — Manner, Time and Place', ex: [
      { t: 'Adverbs of manner (how?)', q: [
        ['Which word is an adverb in: "The tortoise walked slowly."?', 'slowly', 'tortoise', 'walked', 'the'],
        ['Which word is an adverb in: "She sings sweetly."?', 'sweetly', 'she', 'sings', 'sweet'],
        ['Fill in: The children played ___.', 'happily', 'happy', 'happiness', 'happier'],
        ['Fill in: Write ___ in your notebook.', 'neatly', 'neat', 'neatness', 'neater'],
        ['The adverb from "quick" is', 'quickly', 'quickness', 'quicker', 'quicken'],
        ['An adverb of manner tells us', 'how something is done', 'where it is done', 'who did it', 'what colour it is']
      ] },
      { t: 'Adverbs of time (when?)', q: [
        ['Which word is an adverb of time in: "We will go tomorrow."?', 'tomorrow', 'we', 'will', 'go'],
        ['Which word is an adverb of time in: "Come here now."?', 'now', 'come', 'here', 'there'],
        ['Fill in: I met him ___. (when?)', 'yesterday', 'there', 'slowly', 'inside'],
        ['Which is an adverb of time?', 'soon', 'loudly', 'outside', 'carefully'],
        ['Which is an adverb of time?', 'today', 'everywhere', 'gently', 'below'],
        ['An adverb of time tells us', 'when something happens', 'how it happens', 'where it happens', 'why it happens']
      ] },
      { t: 'Adverbs of place (where?)', q: [
        ['Which word is an adverb of place in: "The cat is sleeping outside."?', 'outside', 'cat', 'sleeping', 'is'],
        ['Which word is an adverb of place in: "Please sit here."?', 'here', 'please', 'sit', 'now'],
        ['Fill in: The children are playing ___. (where?)', 'outside', 'yesterday', 'happily', 'soon'],
        ['Which is an adverb of place?', 'upstairs', 'quickly', 'today', 'softly'],
        ['Which is an adverb of manner?', 'bravely', 'there', 'tomorrow', 'inside'],
        ['"The bird flew away." — "away" tells us', 'where', 'when', 'how', 'who']
      ] }
    ] },
    { n: 10, unit: A, t: 'Pronouns — Personal and Demonstrative', ex: [
      { t: 'Personal pronouns', q: [
        ['Rani is my sister. ___ is ten years old.', 'She', 'He', 'It', 'They'],
        ['Amit and I are friends. ___ play together.', 'We', 'They', 'He', 'She'],
        ['The dog is hungry. Give ___ some food.', 'it', 'he', 'they', 'we'],
        ['My parents love ___ very much. (me)', 'me', 'I', 'my', 'mine'],
        ['Sameer is tall. ___ plays basketball.', 'He', 'She', 'It', 'We'],
        ['The boys are playing. ___ are happy.', 'They', 'He', 'It', 'She'],
        ['Call Neha and tell ___ to come.', 'her', 'she', 'hers', 'he']
      ] },
      { t: 'Demonstrative pronouns', q: [
        ['___ is my bag. (near, one)', 'This', 'These', 'Those', 'They'],
        ['___ are my shoes. (near, many)', 'These', 'This', 'That', 'It'],
        ['___ is a big ship. (far, one)', 'That', 'These', 'Those', 'They'],
        ['___ are mountains. (far, many)', 'Those', 'This', 'That', 'It'],
        ['In "This is my pen.", "This" is a', 'demonstrative pronoun', 'personal pronoun', 'noun', 'verb'],
        ['In "She is kind.", "She" is a', 'personal pronoun', 'demonstrative pronoun', 'verb', 'adjective']
      ] },
      { t: 'Replace the noun', q: [
        ['Replace the noun: "Sita likes ice cream."', 'She likes ice cream.', 'He likes ice cream.', 'It likes ice cream.', 'They likes ice cream.'],
        ['Replace the noun: "The children are singing."', 'They are singing.', 'He is singing.', 'It is singing.', 'We is singing.'],
        ['Replace the noun: "The kite is flying high."', 'It is flying high.', 'She is flying high.', 'They is flying high.', 'He are flying high.'],
        ['A pronoun is used in place of a', 'noun', 'verb', 'adjective', 'adverb'],
        ['Which is a pronoun?', 'they', 'tree', 'run', 'happy'],
        ['Which sentence is correct?', 'He and I are friends.', 'Him and me are friends.', 'Him and I are friends.', 'He and me is friends.']
      ] }
    ] },
    { n: 11, unit: B, t: 'Conjunctions', ex: [
      { t: 'and, or, but', q: [
        ['I like tea ___ biscuits.', 'and', 'but', 'or', 'because'],
        ['Do you want milk ___ juice?', 'or', 'and', 'but', 'so'],
        ['He is poor ___ honest.', 'but', 'or', 'so', 'because'],
        ['Ravi ___ Anil are brothers.', 'and', 'or', 'but', 'so'],
        ['Hurry up, ___ you will miss the bus.', 'or', 'and', 'because', 'so'],
        ['The dress is pretty ___ costly.', 'but', 'or', 'because', 'so']
      ] },
      { t: 'because, so, though, as', q: [
        ['I stayed home ___ I was ill.', 'because', 'but', 'or', 'though'],
        ['It was raining, ___ we took an umbrella.', 'so', 'because', 'or', 'though'],
        ['___ he was tired, he finished his work.', 'Though', 'So', 'Or', 'And'],
        ['She was late ___ she missed the bus.', 'as', 'or', 'but', 'though'],
        ['He worked hard, ___ he passed.', 'so', 'because', 'or', 'though'],
        ['We could not play ___ it was dark.', 'because', 'so', 'or', 'and']
      ] },
      { t: 'Joining sentences', q: [
        ['Join: "I was hungry. I ate an apple."', 'I was hungry, so I ate an apple.', 'I was hungry or I ate an apple.', 'I was hungry but I ate an apple.', 'I was hungry though ate an apple.'],
        ['Join: "She is small. She is strong."', 'She is small but strong.', 'She is small or strong.', 'She is small so strong.', 'She is small because strong.'],
        ['Join: "Raj sings. Raj dances."', 'Raj sings and dances.', 'Raj sings but dances.', 'Raj sings or dances so.', 'Raj sings because dances.'],
        ['A conjunction is a word that', 'joins words or sentences', 'names a thing', 'shows an action', 'describes a noun'],
        ['Which word is a conjunction?', 'because', 'beautiful', 'quickly', 'table'],
        ['Find the conjunction: "I wanted to play, but it rained."', 'but', 'wanted', 'play', 'rained']
      ] }
    ] },
    { n: 12, unit: B, t: 'Interjection', ex: [
      { t: 'Feelings words', q: [
        ['Which word shows joy?', 'Hurray!', 'Alas!', 'Ouch!', 'Oops!'],
        ['Which word shows sadness?', 'Alas!', 'Hurray!', 'Wow!', 'Bravo!'],
        ['Which word shows pain?', 'Ouch!', 'Hurray!', 'Bravo!', 'Wow!'],
        ['Which word shows surprise?', 'Wow!', 'Ouch!', 'Alas!', 'Hush!'],
        ['Which word praises someone?', 'Bravo!', 'Ouch!', 'Alas!', 'Oops!'],
        ['Which word is used after a small mistake?', 'Oops!', 'Hurray!', 'Bravo!', 'Alas!'],
        ['Which word is used to ask for silence?', 'Hush!', 'Hurray!', 'Wow!', 'Ouch!']
      ] },
      { t: 'Fill in the interjection', q: [
        ['___! We won the match!', 'Hurray', 'Alas', 'Ouch', 'Oops'],
        ['___! I hurt my finger.', 'Ouch', 'Hurray', 'Bravo', 'Wow'],
        ['___! What a beautiful rainbow!', 'Wow', 'Ouch', 'Alas', 'Hush'],
        ['___! His dog died.', 'Alas', 'Hurray', 'Wow', 'Bravo'],
        ['___! You sang very well.', 'Bravo', 'Ouch', 'Alas', 'Oops'],
        ['___! I dropped the glass.', 'Oops', 'Bravo', 'Hurray', 'Wow']
      ] },
      { t: 'Using interjections', q: [
        ['An interjection shows a sudden', 'feeling', 'number', 'place', 'time'],
        ['An interjection is usually followed by an', 'exclamation mark (!)', 'question mark (?)', 'apostrophe', 'comma only'],
        ['An interjection usually comes at the', 'beginning of a sentence', 'end of a word', 'middle of a noun', 'end of the page'],
        ['Find the interjection: "Hello! How are you?"', 'Hello', 'How', 'are', 'you'],
        ['Find the interjection: "Oh! I forgot my book."', 'Oh', 'I', 'forgot', 'book'],
        ['Which sentence has an interjection?', 'Hurray! It is a holiday.', 'It is a holiday.', 'Is it a holiday?', 'Tomorrow is a holiday.']
      ] }
    ] },
    { n: 13, unit: B, t: 'Prepositions — Place and Time', ex: [
      { t: 'in, on, at (place)', q: [
        ['The book is ___ the table.', 'on', 'in', 'at', 'under it'],
        ['The fish are ___ the pond.', 'in', 'on', 'at', 'over'],
        ['Wait for me ___ the bus stop.', 'at', 'in', 'on', 'into'],
        ['The picture is ___ the wall.', 'on', 'in', 'at', 'into'],
        ['My father works ___ Mumbai.', 'in', 'on', 'at', 'over'],
        ['She is standing ___ the door.', 'at', 'in', 'on', 'into']
      ] },
      { t: 'in, on, at (time)', q: [
        ['School starts ___ 8 o\'clock.', 'at', 'in', 'on', 'by the'],
        ['My birthday is ___ Monday.', 'on', 'in', 'at', 'by'],
        ['We go to the hills ___ May.', 'in', 'on', 'at', 'by'],
        ['I was born ___ 2017.', 'in', 'on', 'at', 'by'],
        ['We sleep ___ night.', 'at', 'in', 'on', 'by'],
        ['Christmas is ___ 25 December.', 'on', 'in', 'at', 'by'],
        ['I play ___ the evening.', 'in', 'on', 'at', 'by']
      ] },
      { t: 'More prepositions', q: [
        ['The cat is hiding ___ the bed.', 'under', 'on', 'at', 'in at'],
        ['The aeroplane flew ___ the clouds.', 'above', 'under', 'at', 'in at'],
        ['Sit ___ Ravi and Meena.', 'between', 'on', 'at', 'in'],
        ['The ball rolled ___ the road.', 'across', 'at', 'on top', 'between'],
        ['He jumped ___ the pool.', 'into', 'at', 'on', 'between'],
        ['A preposition shows how a noun is related to', 'another word in the sentence', 'nothing', 'a number', 'the full stop'],
        ['Find the preposition: "The keys are in the drawer."', 'in', 'keys', 'are', 'drawer']
      ] }
    ] },
    { n: 14, unit: B, t: 'Punctuation', ex: [
      { t: 'Capital letters and full stops', q: [
        ['Which sentence is written correctly?', 'My name is Riya.', 'my name is riya.', 'My name is riya', 'my Name is Riya.'],
        ['Which sentence is written correctly?', 'We live in Delhi.', 'we live in delhi.', 'We live in delhi', 'we Live in Delhi.'],
        ['A sentence always begins with a', 'capital letter', 'small letter', 'comma', 'number'],
        ['A telling sentence ends with a', 'full stop (.)', 'question mark (?)', 'comma (,)', 'apostrophe (\')'],
        ['Names of people and places begin with a', 'capital letter', 'small letter', 'comma', 'full stop'],
        ['The word "I" is always written as', 'a capital letter', 'a small letter', 'a number', 'a comma']
      ] },
      { t: 'The comma', q: [
        ['Which sentence uses commas correctly?', 'I bought apples, bananas and grapes.', 'I bought, apples bananas and grapes.', 'I bought apples bananas, and, grapes.', 'I, bought apples bananas and grapes.'],
        ['Which sentence uses commas correctly?', 'Yes, I will come.', 'Yes I, will come.', 'Yes I will, come.', 'Yes I will come,'],
        ['Which sentence uses commas correctly?', 'Ravi, please open the door.', 'Ravi please, open the door.', 'Ravi please open, the door.', 'Ravi please open the, door.'],
        ['We use a comma to separate', 'words in a list', 'two letters in a word', 'the end of a sentence', 'a question'],
        ['Which sentence needs a comma? ', 'Red blue and green are colours.', 'Red is a colour.', 'I like blue.', 'The sky is blue.'],
        ['A comma tells the reader to', 'pause a little', 'stop completely', 'ask a question', 'shout']
      ] },
      { t: 'The apostrophe', q: [
        ['The short form of "do not" is', 'don\'t', 'dont', 'do\'nt', 'd\'ont'],
        ['The short form of "I am" is', 'I\'m', 'Im', 'I\'am', 'Ia\'m'],
        ['The short form of "it is" is', 'it\'s', 'its', 'it\'is', 'i\'ts'],
        ['The short form of "cannot" is', 'can\'t', 'cant', 'ca\'nt', 'can\'not'],
        ['Which shows that the bag belongs to Ria?', 'Ria\'s bag', 'Rias bag', 'Rias\' bag', 'Ria bag\'s'],
        ['Which shows the tail of the dog?', 'the dog\'s tail', 'the dogs tail', 'the dog tail\'s', 'the do\'gs tail']
      ] }
    ] },
    { n: 15, unit: B, t: 'Kinds of Sentences', ex: [
      { t: 'Name the kind', q: [
        ['"The sky is blue." is a', 'declarative sentence', 'interrogative sentence', 'imperative sentence', 'exclamatory sentence'],
        ['"Where do you live?" is an', 'interrogative sentence', 'declarative sentence', 'imperative sentence', 'exclamatory sentence'],
        ['"Close the door." is an', 'imperative sentence', 'interrogative sentence', 'declarative sentence', 'exclamatory sentence'],
        ['"What a lovely garden!" is an', 'exclamatory sentence', 'imperative sentence', 'declarative sentence', 'interrogative sentence'],
        ['"Please sit down." is an', 'imperative sentence', 'exclamatory sentence', 'interrogative sentence', 'declarative sentence'],
        ['"Is it raining?" is an', 'interrogative sentence', 'imperative sentence', 'declarative sentence', 'exclamatory sentence']
      ] },
      { t: 'What does it do?', q: [
        ['A declarative sentence', 'tells something', 'asks something', 'gives an order', 'shows strong feeling'],
        ['An interrogative sentence', 'asks a question', 'gives an order', 'tells something', 'shows strong feeling'],
        ['An imperative sentence', 'gives an order or a request', 'asks a question', 'shows strong feeling', 'tells a fact only'],
        ['An exclamatory sentence', 'shows strong feeling', 'asks a question', 'gives an order', 'tells the time'],
        ['An interrogative sentence ends with a', 'question mark (?)', 'full stop (.)', 'comma (,)', 'apostrophe'],
        ['An exclamatory sentence ends with an', 'exclamation mark (!)', 'full stop (.)', 'question mark (?)', 'comma (,)']
      ] },
      { t: 'Choose the right mark', q: [
        ['How old are you___', '?', '.', '!', ','],
        ['What a big elephant___', '!', '?', ',', '\''],
        ['I like to read books___', '.', '?', '!', ','],
        ['Who is your best friend___', '?', '.', '!', ','],
        ['Hurray, we won___', '!', '?', ',', '\''],
        ['Which is an imperative sentence?', 'Bring me a glass of water.', 'She brought water.', 'Did you bring water?', 'How cold the water is!']
      ] }
    ] },
    { n: 16, unit: B, t: 'Sentences — Affirmative and Negative', ex: [
      { t: 'Make it negative', q: [
        ['Negative of "She is happy."', 'She is not happy.', 'She not is happy.', 'Not she is happy.', 'She is happy not.'],
        ['Negative of "I like mangoes."', 'I do not like mangoes.', 'I not like mangoes.', 'I like not mangoes.', 'I does not like mangoes.'],
        ['Negative of "He plays football."', 'He does not play football.', 'He do not play football.', 'He not plays football.', 'He does not plays football.'],
        ['Negative of "They went to school."', 'They did not go to school.', 'They did not went to school.', 'They not went to school.', 'They does not go to school.'],
        ['Negative of "We can swim."', 'We cannot swim.', 'We can swim not.', 'We not can swim.', 'We do not can swim.'],
        ['Negative of "The baby was crying."', 'The baby was not crying.', 'The baby not was crying.', 'The baby did not was crying.', 'Not the baby was crying.']
      ] },
      { t: 'Make it affirmative', q: [
        ['Affirmative of "Rita is not tall."', 'Rita is tall.', 'Rita not tall.', 'Rita is not.', 'Rita tall is.'],
        ['Affirmative of "I do not eat fish."', 'I eat fish.', 'I eats fish.', 'I do eat not fish.', 'I not eat fish.'],
        ['Affirmative of "He did not come."', 'He came.', 'He come.', 'He did came.', 'He comes not.'],
        ['Affirmative of "They are not playing."', 'They are playing.', 'They playing.', 'They is playing.', 'They are not.'],
        ['Affirmative of "She does not sing."', 'She sings.', 'She sing.', 'She does sings.', 'She singed.'],
        ['Affirmative of "We will not go."', 'We will go.', 'We go will.', 'We will goes.', 'We went.']
      ] },
      { t: 'Which kind is it?', q: [
        ['"The cat is sleeping." is', 'affirmative', 'negative', 'a question', 'an order'],
        ['"I am not hungry." is', 'negative', 'affirmative', 'a question', 'an exclamation'],
        ['"He never tells lies." is', 'negative', 'affirmative', 'a question', 'an order'],
        ['"We love our school." is', 'affirmative', 'negative', 'a question', 'an order'],
        ['Which word makes a sentence negative?', 'not', 'very', 'and', 'the'],
        ['Which sentence is negative?', 'She does not know the answer.', 'She knows the answer.', 'She knew the answer.', 'She will know the answer.']
      ] }
    ] },
    { n: 17, unit: B, t: 'Sentences — Subject and Predicate', ex: [
      { t: 'Find the subject', q: [
        ['The subject of "The dog barked loudly." is', 'The dog', 'barked loudly', 'loudly', 'barked'],
        ['The subject of "My mother cooks tasty food." is', 'My mother', 'cooks tasty food', 'tasty food', 'cooks'],
        ['The subject of "Birds fly in the sky." is', 'Birds', 'fly in the sky', 'in the sky', 'the sky'],
        ['The subject of "The little girl sang a song." is', 'The little girl', 'sang a song', 'a song', 'sang'],
        ['The subject of "Ravi and Asha are friends." is', 'Ravi and Asha', 'are friends', 'friends', 'are'],
        ['The subject is the part that tells us', 'who or what the sentence is about', 'what the subject does', 'where it happened', 'the time']
      ] },
      { t: 'Find the predicate', q: [
        ['The predicate of "The sun shines brightly." is', 'shines brightly', 'The sun', 'The', 'sun shines'],
        ['The predicate of "Our teacher is very kind." is', 'is very kind', 'Our teacher', 'teacher', 'Our'],
        ['The predicate of "The farmer grows rice." is', 'grows rice', 'The farmer', 'farmer grows', 'rice'],
        ['The predicate of "We play in the park." is', 'play in the park', 'We', 'the park', 'We play'],
        ['The predicate of "The baby is sleeping." is', 'is sleeping', 'The baby', 'baby is', 'The'],
        ['The predicate tells us', 'what the subject does or is', 'who the sentence is about', 'only the name', 'the full stop']
      ] },
      { t: 'Complete the sentence', q: [
        ['Choose a predicate: "The cow ___"', 'gives us milk.', 'my friend.', 'the farmer.', 'a big tree.'],
        ['Choose a subject: "___ twinkle at night."', 'The stars', 'Twinkle', 'At night', 'Brightly'],
        ['Choose a predicate: "My brother ___"', 'rides a bicycle.', 'the bicycle.', 'a red one.', 'my sister.'],
        ['Choose a subject: "___ lays eggs."', 'The hen', 'Eggs', 'Lays', 'In the nest'],
        ['Choose a subject: "___ is the capital of India."', 'New Delhi', 'Capital', 'Is', 'Of India'],
        ['Every sentence has two parts: the subject and the', 'predicate', 'adjective', 'article', 'comma']
      ] }
    ] },
    { n: 18, unit: V, t: 'Vocabulary', ex: [
      { t: 'Synonyms (same meaning)', q: [
        ['A word that means the same as "big":', 'large', 'small', 'tiny', 'thin'],
        ['A word that means the same as "happy":', 'glad', 'sad', 'angry', 'tired'],
        ['A word that means the same as "begin":', 'start', 'end', 'stop', 'finish'],
        ['A word that means the same as "quick":', 'fast', 'slow', 'late', 'lazy'],
        ['A word that means the same as "shut":', 'close', 'open', 'push', 'break'],
        ['A word that means the same as "pretty":', 'beautiful', 'ugly', 'dull', 'rough'],
        ['A word that means the same as "gift":', 'present', 'past', 'letter', 'box']
      ] },
      { t: 'Antonyms (opposites)', q: [
        ['The opposite of "hot":', 'cold', 'warm', 'sunny', 'dry'],
        ['The opposite of "early":', 'late', 'soon', 'fast', 'now'],
        ['The opposite of "strong":', 'weak', 'tall', 'brave', 'big'],
        ['The opposite of "full":', 'empty', 'heavy', 'big', 'whole'],
        ['The opposite of "friend":', 'enemy', 'buddy', 'pal', 'mate'],
        ['The opposite of "remember":', 'forget', 'recall', 'think', 'know'],
        ['The opposite of "kind":', 'unkind', 'nice', 'gentle', 'good']
      ] },
      { t: 'Homophones and compound words', q: [
        ['Fill in: I can ___ the birds singing. (hear / here)', 'hear', 'here', 'heer', 'hare'],
        ['Fill in: She has ___ cats. (to / two / too)', 'two', 'to', 'too', 'tow'],
        ['Fill in: The ___ is shining. (son / sun)', 'sun', 'son', 'sone', 'soon'],
        ['Fill in: I ___ a red car. (sea / see)', 'see', 'sea', 'sae', 'cee'],
        ['Fill in: ___ house is that? (Whose / Who\'s)', 'Whose', 'Who\'s', 'Whos', 'Hose'],
        ['Which is a compound word?', 'sunflower', 'flower', 'sunny', 'flowery'],
        ['rain + bow =', 'rainbow', 'rainy', 'rainbows on', 'bowrain'],
        ['foot + ball =', 'football', 'footstep', 'ballfoot', 'footing']
      ] }
    ] },
    { n: 19, unit: V, t: 'Reading Comprehension', note: 'Read the short story in each question, then answer.', ex: [
      { t: 'The thirsty crow', keep: 1, q: [
        ['Read: "It was a hot day. A crow was very thirsty. He found a pot with a little water at the bottom." — Why was the crow looking for water?', 'He was thirsty.', 'He was hungry.', 'He was cold.', 'He was sleepy.'],
        ['Read: "The water was too low. The crow could not reach it." — What was the crow\'s problem?', 'He could not reach the water.', 'He was too full to drink.', 'The pot was broken.', 'It was raining.'],
        ['Read: "The crow dropped pebbles into the pot one by one." — What did the crow drop into the pot?', 'pebbles', 'leaves', 'sticks', 'seeds'],
        ['Read: "Slowly the water came up. The crow drank it and flew away happily." — How did the crow feel at the end?', 'happy', 'angry', 'sad', 'scared'],
        ['What does the crow story teach us?', 'Think and do not give up.', 'Always sleep in the day.', 'Never drink water.', 'Crows cannot fly.'],
        ['In the story, a word that means "small stones" is', 'pebbles', 'pot', 'bottom', 'thirsty']
      ] },
      { t: 'Tara\'s garden', keep: 1, q: [
        ['Read: "Tara planted seeds in a small pot. Every morning she watered them." — When did Tara water the seeds?', 'every morning', 'every night', 'once a year', 'never'],
        ['Read: "After a week, tiny green shoots came out of the soil." — What came out after a week?', 'tiny green shoots', 'big flowers', 'red apples', 'worms'],
        ['Read: "Tara kept the pot near the window, in the sunlight." — Why did Tara keep the pot near the window?', 'for sunlight', 'to hide it', 'to keep it cold', 'to make it dry'],
        ['Read: "Soon the plant had yellow flowers. Tara clapped with joy." — What colour were the flowers?', 'yellow', 'red', 'blue', 'white'],
        ['In "Tara clapped with joy", the word "joy" means', 'happiness', 'sadness', 'anger', 'sleep'],
        ['Which is the best title for this story?', 'Tara\'s Little Garden', 'The Big Ship', 'A Rainy Night', 'The Lost Dog']
      ] },
      { t: 'A poem: The Moon', keep: 1, q: [
        ['Read: "The moon is round, the moon is bright, / It shines on us all through the night." — When does the moon shine?', 'at night', 'in the morning', 'at noon', 'never'],
        ['In the lines, which word rhymes with "bright"?', 'night', 'moon', 'round', 'shines'],
        ['Read: "It smiles at the stars, it smiles at me, / It smiles at the fish in the deep blue sea." — Who does the moon smile at?', 'the stars, the child and the fish', 'only the sun', 'only the birds', 'nobody'],
        ['Which word rhymes with "me"?', 'sea', 'fish', 'stars', 'smile'],
        ['The poem says the moon is', 'round and bright', 'square and dark', 'small and red', 'hot and green'],
        ['"Smiles" in the poem makes the moon seem', 'friendly', 'angry', 'scary', 'sleepy']
      ] }
    ] }
  ], units: [
    { t: 'Assessment 1', s: 'Chapters 1–10 · 15 questions', from: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n: 15 },
    { t: 'Assessment 2', s: 'Chapters 11–17 · 12 questions', from: [11, 12, 13, 14, 15, 16, 17], n: 12 },
    { t: 'Accuracy Skills', s: 'Chapters 1–17 · 20 questions', from: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], n: 20 },
    { t: 'Vocabulary and reading mix', s: 'Synonyms, opposites, homophones, reading · 10 questions', from: [18, 19], n: 10 }
  ] });
})();

/* Class 3 EVS — chapters of I Care 3 (A Course on Environmental Studies). Format: syllabus/syl.js.
   Item: [question, right answer, wrong, wrong, …] — the choices are shuffled on screen. */
(function () {
  'use strict';
  var U1 = 'Unit 1: Family and Friends', U2 = 'Unit 2: Life Around Us', U3 = 'Unit 3: Food', U4 = 'Unit 4: Shelter',
    U5 = 'Unit 5: Water', U6 = 'Unit 6: Travel', U7 = 'Unit 7: Things We Make and Do';
  SYL.book({ cls: 3, id: 'evs', ch: [
    { n: 1, unit: U1, t: 'My Family', ex: [
      { t: 'Family members', q: [
        ['My father\'s mother is my', 'grandmother', 'aunt', 'sister', 'cousin'],
        ['My mother\'s brother is my', 'uncle (mama)', 'grandfather', 'cousin', 'brother'],
        ['My father\'s sister is my', 'aunt (bua)', 'grandmother', 'mother', 'niece'],
        ['My uncle\'s children are my', 'cousins', 'brothers', 'grandparents', 'friends'],
        ['My father\'s father is my', 'grandfather', 'uncle', 'brother', 'cousin'],
        ['My mother\'s sister is my', 'aunt (mausi)', 'grandmother', 'cousin', 'sister'],
        ['The son of my parents is my', 'brother', 'cousin', 'uncle', 'nephew']
      ] },
      { t: 'Kinds of families', q: [
        ['A family with parents and their children only is a', 'nuclear family', 'joint family', 'big crowd', 'class'],
        ['A family where grandparents, uncles, aunts and cousins live together is a', 'joint family', 'nuclear family', 'small family', 'team'],
        ['A family tree shows', 'how family members are related', 'how tall a tree is', 'how much a family earns', 'the way to school'],
        ['We look like our parents because', 'we get features from them', 'we eat the same food', 'we wear the same clothes', 'we live in one house'],
        ['Which is a good habit in a family?', 'helping one another', 'fighting over toys', 'not sharing', 'shouting at elders'],
        ['A new baby in the family can come by birth or by', 'adoption', 'buying', 'post', 'school']
      ] },
      { t: 'Our family, our home', q: [
        ['Who usually look after us when we are ill?', 'family members', 'shopkeepers', 'strangers', 'drivers'],
        ['Family members celebrate festivals', 'together', 'never', 'alone always', 'only at school'],
        ['We should treat elders with', 'respect', 'anger', 'no care', 'jokes about them'],
        ['Which word means people who live with us and are related to us?', 'family', 'neighbours', 'classmates', 'visitors'],
        ['Children get their surname mostly from', 'their family', 'their school', 'their friends', 'their city'],
        ['Sharing housework at home makes the work', 'easier for everyone', 'harder', 'stop', 'dirty']
      ] }
    ] },
    { n: 2, unit: U1, t: 'Sharing and Caring', ex: [
      { t: 'Caring for others', q: [
        ['If a friend falls down in the playground, you should', 'help them up and tell a teacher', 'laugh', 'walk away', 'take their bag'],
        ['Elderly people need our', 'care and help', 'teasing', 'noise', 'anger'],
        ['A person who cannot see may read using', 'Braille', 'a telescope', 'a mirror', 'a torch'],
        ['A wheelchair helps people who', 'cannot walk easily', 'cannot see', 'cannot hear', 'are hungry'],
        ['People who cannot hear well may talk using', 'sign language', 'a telescope', 'Braille only', 'a whistle'],
        ['We should share our things with', 'friends and family', 'nobody', 'only toys with ourselves', 'only grown-ups']
      ] },
      { t: 'Good manners', q: [
        ['When someone helps you, you say', 'Thank you', 'Go away', 'Sorry', 'Hurry up'],
        ['When you make a mistake, you say', 'Sorry', 'Thank you', 'Good night', 'Well done'],
        ['When you want something, you say', 'Please', 'Shut up', 'Bye', 'No'],
        ['Giving your seat to an old person on a bus is', 'kind', 'rude', 'silly', 'wrong'],
        ['Sharing your lunch with a friend who forgot theirs shows', 'caring', 'greed', 'anger', 'fear'],
        ['Making fun of someone who is different is', 'unkind', 'kind', 'brave', 'helpful']
      ] },
      { t: 'Helping at home and school', q: [
        ['Which is a way to help at home?', 'laying the table', 'leaving toys on the floor', 'wasting water', 'breaking plates'],
        ['Keeping our classroom clean is the job of', 'all of us', 'only the teacher', 'nobody', 'only the principal'],
        ['A new child joins your class. You should', 'make friends and help them', 'ignore them', 'tease them', 'hide their books'],
        ['Donating old clothes and books to those who need them is', 'sharing', 'stealing', 'wasting', 'hiding'],
        ['Watering plants and feeding pets is a way of', 'caring for living things', 'playing games', 'wasting time', 'cooking'],
        ['Which helps a blind person cross the road safely?', 'holding their hand and guiding them', 'pushing them', 'shouting', 'running away']
      ] }
    ] },
    { n: 3, unit: U1, t: 'Games Are Fun!', ex: [
      { t: 'Indoor and outdoor games', q: [
        ['Which is an indoor game?', 'carrom', 'football', 'cricket', 'kabaddi'],
        ['Which is an outdoor game?', 'hockey', 'chess', 'ludo', 'carrom'],
        ['Chess is played on a board with', '64 squares', '10 squares', '100 squares', '32 squares'],
        ['Which game is played with a shuttlecock?', 'badminton', 'tennis', 'football', 'hockey'],
        ['Kho-kho and kabaddi are traditional games of', 'India', 'Japan', 'Brazil', 'England'],
        ['Which game uses a bat and a ball?', 'cricket', 'chess', 'kho-kho', 'swimming']
      ] },
      { t: 'Team games and players', q: [
        ['How many players does a cricket team have on the field?', '11', '6', '5', '15'],
        ['How many players does a football team have on the field?', '11', '9', '7', '4'],
        ['The person who makes sure players follow the rules is the', 'referee or umpire', 'coach', 'captain', 'audience'],
        ['The leader of a team is the', 'captain', 'umpire', 'driver', 'cheerleader'],
        ['Which game is played with racquets and a ball over a net?', 'tennis', 'kabaddi', 'kho-kho', 'chess'],
        ['Games played by two teams teach us', 'teamwork', 'cheating', 'fighting', 'laziness']
      ] },
      { t: 'Playing well', q: [
        ['When we lose a game we should', 'congratulate the winners', 'cry and fight', 'break the bat', 'blame others'],
        ['Playing games keeps our body', 'fit and healthy', 'weak', 'sleepy', 'ill'],
        ['Following the rules of a game is called', 'fair play', 'cheating', 'resting', 'cooking'],
        ['Chess helps us to', 'think and plan', 'run fast', 'swim', 'jump high'],
        ['Which game needs no equipment at all?', 'kho-kho', 'cricket', 'badminton', 'carrom'],
        ['Games like hide and seek and hopscotch are', 'played by children everywhere', 'only for grown-ups', 'played in water', 'board games']
      ] }
    ] },
    { n: 4, unit: U1, t: 'Work People Do', ex: [
      { t: 'Who does this work?', q: [
        ['Who treats sick people?', 'doctor', 'tailor', 'farmer', 'cobbler'],
        ['Who stitches clothes?', 'tailor', 'carpenter', 'potter', 'baker'],
        ['Who makes things out of wood?', 'carpenter', 'barber', 'mason', 'postman'],
        ['Who mends shoes?', 'cobbler', 'tailor', 'cook', 'pilot'],
        ['Who grows crops in the fields?', 'farmer', 'pilot', 'nurse', 'plumber'],
        ['Who fixes leaking taps and pipes?', 'plumber', 'electrician', 'barber', 'florist'],
        ['Who brings letters to our homes?', 'postman', 'milkman', 'driver', 'gardener'],
        ['Who builds houses with bricks?', 'mason', 'tailor', 'cobbler', 'dentist']
      ] },
      { t: 'Tools of the trade', q: [
        ['A doctor uses a', 'stethoscope', 'saw', 'scissors and comb', 'spade'],
        ['A carpenter uses a', 'saw', 'stethoscope', 'needle', 'ladle'],
        ['A tailor uses a', 'sewing machine', 'hammer and nails', 'trowel', 'stethoscope'],
        ['A farmer uses a', 'plough', 'syringe', 'brush and paint', 'whistle'],
        ['A barber uses', 'scissors and a comb', 'a plough', 'a spanner', 'a saw'],
        ['A mason uses a', 'trowel', 'needle', 'stethoscope', 'net'],
        ['An electrician uses a', 'screwdriver and tester', 'plough', 'rolling pin', 'stethoscope']
      ] },
      { t: 'Work and workplaces', q: [
        ['A doctor works in a', 'hospital', 'bakery', 'farm', 'post office'],
        ['A teacher works in a', 'school', 'factory', 'field', 'garage'],
        ['A pilot flies an', 'aeroplane', 'auto', 'tractor', 'ship'],
        ['A mechanic works in a', 'garage', 'library', 'court', 'temple'],
        ['A police officer helps to', 'keep us safe', 'cut hair', 'sew clothes', 'bake bread'],
        ['A firefighter', 'puts out fires', 'delivers milk', 'teaches maths', 'grows rice'],
        ['All work is important and we should', 'respect every worker', 'laugh at some jobs', 'not thank anyone', 'only respect rich people']
      ] }
    ] },
    { n: 5, unit: U2, t: 'World of Plants', ex: [
      { t: 'Kinds of plants', q: [
        ['A big, strong plant with a hard, woody stem is a', 'tree', 'herb', 'creeper', 'shrub'],
        ['A small, bushy plant with many hard stems, like a rose, is a', 'shrub', 'tree', 'creeper', 'herb'],
        ['A small plant with a soft, green stem, like mint, is a', 'herb', 'tree', 'shrub', 'climber'],
        ['A plant with a weak stem that spreads on the ground, like pumpkin, is a', 'creeper', 'tree', 'shrub', 'herb'],
        ['A plant with a weak stem that goes up with the help of a support, like a money plant, is a', 'climber', 'tree', 'shrub', 'creeper'],
        ['Which is a tree?', 'mango', 'tulsi', 'pumpkin', 'grass'],
        ['Which plant grows in water?', 'lotus', 'cactus', 'neem', 'mango']
      ] },
      { t: 'Parts of a plant', q: [
        ['Which part of a plant grows under the soil?', 'root', 'leaf', 'flower', 'fruit'],
        ['The root takes in water and', 'minerals from the soil', 'sunlight', 'air only', 'seeds'],
        ['The stem carries water from the roots to the', 'leaves', 'soil', 'roots', 'ground'],
        ['Which part of a plant makes food?', 'leaf', 'root', 'stem', 'seed'],
        ['Which part becomes a fruit?', 'flower', 'root', 'leaf', 'stem'],
        ['A new plant grows from a', 'seed', 'leaf only', 'stone', 'flower pot'],
        ['Which part holds the plant firmly in the soil?', 'root', 'flower', 'fruit', 'leaf']
      ] },
      { t: 'Plants are useful', q: [
        ['Plants give out which gas that we breathe?', 'oxygen', 'smoke', 'carbon dioxide', 'steam'],
        ['Cotton for our clothes comes from', 'plants', 'animals', 'rocks', 'the sea'],
        ['Wood for furniture comes from', 'trees', 'cows', 'clouds', 'shells'],
        ['Neem and tulsi are used as', 'medicine', 'fuel only', 'toys', 'glass'],
        ['Cutting down too many trees causes', 'harm to the environment', 'more rain always', 'more birds', 'cleaner air'],
        ['What does a seed need to grow?', 'water, air and warmth', 'darkness and salt', 'only stones', 'oil'],
        ['Cactus grows in the', 'desert', 'sea', 'snow only', 'pond']
      ] }
    ] },
    { n: 6, unit: U2, t: 'Leaves of Plants', ex: [
      { t: 'Parts of a leaf', q: [
        ['The flat, green part of a leaf is the', 'leaf blade', 'stalk', 'root', 'bud'],
        ['The stalk joins the leaf to the', 'stem', 'flower', 'root', 'fruit'],
        ['The thin lines on a leaf are called', 'veins', 'roots', 'petals', 'thorns'],
        ['The main vein in the middle of a leaf is the', 'midrib', 'stalk', 'tip', 'edge'],
        ['The edge of a leaf is called the', 'margin', 'midrib', 'vein', 'stem'],
        ['Leaves are green because of', 'chlorophyll', 'water', 'soil', 'paint']
      ] },
      { t: 'Leaves make food', q: [
        ['Leaves make food using sunlight, water and', 'carbon dioxide', 'oxygen only', 'soil', 'sugar'],
        ['Making food in leaves with sunlight is called', 'photosynthesis', 'digestion', 'breathing', 'germination'],
        ['The food made by leaves is stored in different parts as', 'starch', 'salt', 'oil only', 'stones'],
        ['Leaves are called the', 'kitchen of the plant', 'bedroom of the plant', 'roof of the house', 'feet of the plant'],
        ['Tiny holes on leaves through which they breathe are', 'stomata', 'veins', 'roots', 'buds'],
        ['Plants lose extra water through their', 'leaves', 'roots', 'seeds', 'flowers only']
      ] },
      { t: 'Shapes and uses of leaves', q: [
        ['Which leaves do we eat as a vegetable?', 'spinach', 'neem', 'rose', 'mango'],
        ['Banana leaves are used to', 'serve food', 'make glass', 'build roads', 'make shoes'],
        ['Mint and coriander leaves add', 'taste and smell to food', 'colour to clothes', 'light to rooms', 'heat'],
        ['Leaves of tulsi help to', 'cure cough and cold', 'make furniture', 'build houses', 'make paper only'],
        ['The leaves of a cactus are changed into', 'spines', 'flowers', 'roots', 'fruits'],
        ['Leaf mehendi (henna) is used to', 'colour hands and hair', 'cook rice', 'build boats', 'feed cows only'],
        ['Tea is made from', 'leaves of the tea plant', 'roots of grass', 'cow milk only', 'sea water']
      ] }
    ] },
    { n: 7, unit: U2, t: 'World of Animals', ex: [
      { t: 'Where animals live', q: [
        ['A fish lives in', 'water', 'a tree', 'a burrow', 'the desert sand'],
        ['A frog can live on land and in water. It is an', 'amphibian', 'insect', 'bird', 'fish'],
        ['A camel lives in the', 'desert', 'sea', 'snow', 'pond'],
        ['A polar bear lives in', 'very cold places', 'deserts', 'rivers', 'houses'],
        ['A rabbit lives in a', 'burrow', 'nest', 'stable', 'kennel'],
        ['A monkey lives mostly on', 'trees', 'water', 'sand', 'ice'],
        ['The home of a lion is a', 'den', 'nest', 'hive', 'stable']
      ] },
      { t: 'What animals eat', q: [
        ['Animals that eat only plants are called', 'herbivores', 'carnivores', 'omnivores', 'insects'],
        ['Animals that eat only other animals are called', 'carnivores', 'herbivores', 'omnivores', 'birds'],
        ['Animals that eat both plants and animals are called', 'omnivores', 'herbivores', 'carnivores', 'fish'],
        ['A cow is a', 'herbivore', 'carnivore', 'omnivore', 'insect'],
        ['A tiger is a', 'carnivore', 'herbivore', 'omnivore', 'amphibian'],
        ['A bear eats fruits and fish. It is an', 'omnivore', 'herbivore', 'carnivore', 'insect'],
        ['Cows chew their food again and again. This is called', 'chewing the cud', 'sleeping', 'grazing only', 'drinking']
      ] },
      { t: 'Animals and us', q: [
        ['Which animal gives us wool?', 'sheep', 'hen', 'horse', 'dog'],
        ['Which animal gives us milk?', 'cow', 'cat', 'snake', 'parrot'],
        ['Which animal guards our house?', 'dog', 'goat', 'fish', 'rabbit'],
        ['Animals that live with us at home are called', 'pets', 'wild animals', 'insects', 'birds only'],
        ['Animals that live in forests on their own are', 'wild animals', 'pets', 'farm animals', 'toys'],
        ['Which animal carries loads in the desert?', 'camel', 'cat', 'parrot', 'cow'],
        ['Silk comes from the', 'silkworm', 'spider', 'sheep', 'ant']
      ] }
    ] },
    { n: 8, unit: U2, t: 'Birds', ex: [
      { t: 'Beaks and food', q: [
        ['A parrot has a strong, curved beak to', 'crack nuts and fruits', 'catch fish', 'suck nectar', 'dig soil'],
        ['A hummingbird has a long, thin beak to', 'suck nectar from flowers', 'tear meat', 'crack nuts', 'filter mud'],
        ['An eagle has a sharp, hooked beak to', 'tear flesh', 'suck nectar', 'crack seeds', 'drink milk'],
        ['A woodpecker uses its strong beak to', 'make holes in tree bark', 'catch fish in water', 'suck nectar', 'tear meat'],
        ['A duck has a flat, broad beak to', 'strain food from water', 'crack nuts', 'tear flesh', 'make holes'],
        ['A sparrow has a short, strong beak to', 'eat grains and seeds', 'tear flesh', 'catch fish', 'suck nectar'],
        ['A kingfisher has a long, pointed beak to', 'catch fish', 'crack nuts', 'suck nectar', 'dig holes']
      ] },
      { t: 'Feet and claws', q: [
        ['A duck has webbed feet to', 'swim', 'climb trees', 'catch prey', 'perch'],
        ['An eagle has strong, curved claws to', 'catch and hold prey', 'swim', 'walk in mud', 'perch only'],
        ['A woodpecker has feet with two toes in front and two behind to', 'climb trees', 'swim', 'run fast', 'wade'],
        ['A hen has feet good for', 'scratching the ground', 'swimming', 'climbing trees', 'catching fish'],
        ['A heron has long legs to', 'wade in shallow water', 'climb trees', 'scratch soil', 'catch mice'],
        ['A sparrow has feet to', 'perch on branches', 'swim', 'catch fish', 'wade'],
        ['Which bird cannot fly but can run very fast?', 'ostrich', 'sparrow', 'eagle', 'parrot']
      ] },
      { t: 'Nests and features', q: [
        ['Birds have a body covered with', 'feathers', 'scales', 'fur', 'hair'],
        ['Birds build nests to', 'lay eggs and keep their babies safe', 'store water', 'sleep in winter only', 'hide food'],
        ['Which bird stitches leaves together with its beak to make a nest?', 'tailorbird', 'crow', 'eagle', 'pigeon'],
        ['The weaver bird is known for its', 'hanging nest woven from grass', 'nest in water', 'nest made of mud only', 'nest underground'],
        ['Which bird does NOT build its own nest and lays eggs in a crow\'s nest?', 'koel', 'sparrow', 'pigeon', 'weaver bird'],
        ['The national bird of India is the', 'peacock', 'parrot', 'sparrow', 'eagle'],
        ['Birds have hollow, light bones which help them to', 'fly', 'swim deep', 'dig', 'sleep']
      ] }
    ] },
    { n: 9, unit: U2, t: 'Worms and Insects', ex: [
      { t: 'Insects', q: [
        ['How many legs does an insect have?', '6', '8', '4', '10'],
        ['The body of an insect has how many parts?', '3', '2', '5', '1'],
        ['Which of these is an insect?', 'butterfly', 'spider', 'earthworm', 'snail'],
        ['Insects use their feelers (antennae) to', 'feel and smell', 'walk', 'eat', 'sleep'],
        ['A spider has 8 legs, so it is', 'not an insect', 'an insect', 'a bird', 'a worm'],
        ['Which insect makes honey?', 'honeybee', 'housefly', 'mosquito', 'cockroach'],
        ['Ants live together in groups called', 'colonies', 'herds', 'flocks', 'schools']
      ] },
      { t: 'Worms', q: [
        ['The earthworm is called the', 'friend of the farmer', 'enemy of the farmer', 'king of the forest', 'queen of insects'],
        ['Earthworms help plants by', 'making the soil loose and rich', 'eating all leaves', 'biting roots', 'drinking all water'],
        ['An earthworm has', 'no legs', '6 legs', '8 legs', '4 legs'],
        ['Earthworms live in', 'damp soil', 'dry sand', 'trees', 'the sky'],
        ['Worms that live inside our body and make us ill can enter through', 'dirty food and water', 'clean food', 'fresh air', 'sunlight'],
        ['A silkworm feeds on', 'mulberry leaves', 'meat', 'grains', 'milk']
      ] },
      { t: 'Helpful and harmful', q: [
        ['Which insect spreads malaria?', 'mosquito', 'butterfly', 'honeybee', 'ladybird'],
        ['Houseflies spread diseases by sitting on', 'uncovered food', 'flowers', 'clouds', 'stones'],
        ['Bees and butterflies help flowers by', 'carrying pollen', 'eating the roots', 'cutting stems', 'drinking all water'],
        ['To keep mosquitoes away we should', 'not let water collect around us', 'keep open water in pots', 'leave food open', 'throw garbage everywhere'],
        ['Termites can damage', 'wooden furniture', 'iron rods', 'glass', 'plastic bottles only'],
        ['A ladybird is useful because it eats', 'tiny insects that harm plants', 'our food', 'books', 'clothes'],
        ['The life of a butterfly starts from an', 'egg', 'seed', 'nest', 'cocoon of a bird']
      ] }
    ] },
    { n: 10, unit: U3, t: 'Sources of Food', ex: [
      { t: 'Food from plants', q: [
        ['Which part of the carrot plant do we eat?', 'root', 'leaf', 'flower', 'stem'],
        ['Which part of the potato plant do we eat?', 'stem (underground)', 'root', 'leaf', 'flower'],
        ['Which part of spinach do we eat?', 'leaf', 'root', 'seed', 'flower'],
        ['We eat the flowers of which plant?', 'cauliflower', 'carrot', 'spinach', 'potato'],
        ['Wheat, rice and pulses are', 'seeds', 'roots', 'leaves', 'flowers'],
        ['Sugarcane gives sugar from its', 'stem', 'root', 'flower', 'leaf'],
        ['Mango, apple and banana are', 'fruits', 'roots', 'stems', 'leaves']
      ] },
      { t: 'Food from animals', q: [
        ['Which food comes from animals?', 'milk', 'rice', 'potato', 'apple'],
        ['Honey is made by', 'bees', 'cows', 'hens', 'goats'],
        ['Eggs come from', 'hens and ducks', 'cows', 'bees', 'goats only'],
        ['Butter, curd and cheese are made from', 'milk', 'eggs', 'honey', 'wheat'],
        ['Fish is food we get from', 'water bodies like rivers and seas', 'trees', 'fields of wheat', 'factories only'],
        ['People who do not eat meat, fish or eggs are called', 'vegetarians', 'farmers', 'carnivores', 'cooks']
      ] },
      { t: 'Healthy food', q: [
        ['Food that helps us grow and builds our body, like pulses and milk, is rich in', 'proteins', 'fats only', 'sugar', 'salt'],
        ['Rice, wheat and potatoes give us', 'energy', 'nothing', 'only water', 'bones'],
        ['Fruits and vegetables keep us', 'healthy and protect us from disease', 'ill', 'sleepy', 'weak'],
        ['Food that has all the things our body needs in the right amounts is a', 'balanced diet', 'junk food', 'fast food', 'snack'],
        ['Too much junk food like chips and cola is', 'bad for health', 'very healthy', 'a balanced diet', 'medicine'],
        ['We should wash fruits and vegetables', 'before eating', 'never', 'after eating', 'with oil'],
        ['Which drink is healthiest?', 'water', 'cola', 'very sweet juice', 'tea for children']
      ] }
    ] },
    { n: 11, unit: U3, t: 'Cooking', ex: [
      { t: 'Ways of cooking', q: [
        ['Cooking food in hot water is called', 'boiling', 'frying', 'baking', 'roasting'],
        ['Cooking food in hot oil is called', 'frying', 'boiling', 'steaming', 'baking'],
        ['Idli is cooked by', 'steaming', 'frying', 'roasting', 'baking'],
        ['Cakes and bread are cooked by', 'baking', 'boiling', 'steaming', 'frying'],
        ['Cooking corn directly over a fire is', 'roasting', 'steaming', 'boiling', 'baking'],
        ['Which food is eaten raw?', 'cucumber salad', 'rice', 'dal', 'chapati'],
        ['A pressure cooker cooks food', 'quickly using steam', 'with no heat', 'by freezing', 'with ice']
      ] },
      { t: 'Kitchen and utensils', q: [
        ['We roll chapatis with a', 'rolling pin (belan)', 'ladle', 'sieve', 'knife'],
        ['A tawa is used to make', 'chapatis', 'tea', 'soup', 'juice'],
        ['A sieve (chhalni) is used to', 'separate flour from husk', 'cut vegetables', 'boil milk', 'fry puris'],
        ['A ladle (karchhi) is used to', 'stir and serve food', 'cut fruit', 'roll dough', 'boil water'],
        ['Which fuel is used in most kitchens in cities?', 'LPG gas', 'coal', 'wood', 'cow dung cakes'],
        ['Utensils that are good for cooking are made of', 'steel, iron or aluminium', 'paper', 'plastic', 'cloth']
      ] },
      { t: 'Safe and clean kitchen', q: [
        ['Before cooking or eating we should', 'wash our hands', 'play outside', 'touch the dustbin', 'skip washing'],
        ['Cooked food should be kept', 'covered', 'open to flies', 'on the floor', 'in the sun'],
        ['Children should use the gas stove only', 'with an adult to help', 'alone at night', 'when nobody is home', 'to play games'],
        ['If you smell gas leaking in the kitchen, you should', 'tell an adult and open the windows', 'light a match', 'switch on a heater', 'hide'],
        ['Wasting food is', 'not good', 'good', 'healthy', 'fun'],
        ['Why do we cook food?', 'to make it soft, tasty and safe to eat', 'to make it cold', 'to make it raw', 'to make it hard']
      ] }
    ] },
    { n: 12, unit: U4, t: 'Types of Houses', ex: [
      { t: 'Kinds of houses', q: [
        ['A house made of mud, straw and bamboo is a', 'kutcha house', 'pucca house', 'flat', 'tent'],
        ['A house made of bricks, cement and steel is a', 'pucca house', 'kutcha house', 'igloo', 'houseboat'],
        ['A house built on a boat on water is a', 'houseboat', 'igloo', 'tent', 'stilt house'],
        ['Houseboats are famous in', 'Srinagar (Kashmir)', 'Rajasthan', 'Delhi', 'Punjab'],
        ['A house made of blocks of ice is an', 'igloo', 'tent', 'hut', 'flat'],
        ['A house that can be carried from place to place is a', 'tent', 'flat', 'pucca house', 'bungalow'],
        ['Houses built on bamboo poles in rainy areas like Assam are', 'stilt houses', 'ice houses (igloos)', 'tent houses', 'houseboats']
      ] },
      { t: 'Houses and weather', q: [
        ['In places with heavy rain, roofs are', 'sloping', 'flat', 'made of paper', 'open'],
        ['In hot deserts, houses have thick walls to', 'keep them cool inside', 'keep snow out', 'float', 'let rain in'],
        ['In cold places, houses are often made of', 'wood and stone to keep warm', 'grass only', 'ice cream', 'cloth only'],
        ['Many families living in one tall building have', 'flats (apartments)', 'huts', 'tents', 'igloos'],
        ['A house gives us', 'shelter from sun, rain and cold', 'only food', 'only toys', 'nothing'],
        ['Shepherds who move with their animals often live in', 'tents', 'flats', 'houseboats', 'igloos']
      ] },
      { t: 'Keeping our home clean and safe', q: [
        ['A good house should have', 'windows for light and fresh air', 'no windows', 'no doors', 'garbage inside'],
        ['We should throw garbage', 'in the dustbin', 'on the road', 'in the drain', 'out of the window'],
        ['Stagnant water near the house breeds', 'mosquitoes', 'birds', 'cows', 'fish only'],
        ['Animal homes: a bee lives in a', 'hive', 'den', 'stable', 'kennel'],
        ['A horse lives in a', 'stable', 'hive', 'nest', 'burrow'],
        ['A spider lives in a', 'web', 'hive', 'den', 'shed'],
        ['Wet and dry waste should be put in', 'separate dustbins', 'the same bag always', 'the river', 'the garden']
      ] }
    ] },
    { n: 13, unit: U4, t: 'Mapping', ex: [
      { t: 'Directions', q: [
        ['The sun rises in the', 'east', 'west', 'north', 'south'],
        ['The sun sets in the', 'west', 'east', 'north', 'south'],
        ['If you face the rising sun, your back is towards the', 'west', 'east', 'north', 'south'],
        ['If you face east, the north is on your', 'left', 'right', 'front', 'back'],
        ['If you face east, the south is on your', 'right', 'left', 'front', 'back'],
        ['How many main directions are there?', '4', '2', '6', '8'],
        ['A tool that shows directions is a', 'compass', 'clock', 'ruler', 'thermometer']
      ] },
      { t: 'Maps', q: [
        ['A drawing of a place on a flat paper, seen from above, is a', 'map', 'photo', 'story', 'chart of marks'],
        ['On most maps, north is at the', 'top', 'bottom', 'left', 'right'],
        ['Small pictures used on a map for things like a school or a road are', 'symbols', 'letters', 'numbers', 'stamps'],
        ['A list that explains the symbols on a map is the', 'key', 'title', 'page', 'line'],
        ['A round model of the Earth is a', 'globe', 'map', 'ball', 'compass'],
        ['A map of your classroom shows', 'where things are placed in it', 'what you ate', 'the weather', 'your marks'],
        ['A book of many maps is called an', 'atlas', 'album', 'diary', 'dictionary']
      ] },
      { t: 'Finding the way', q: [
        ['To tell someone the way to your house, you can use', 'landmarks like a temple or a shop', 'only colours', 'only numbers', 'songs'],
        ['Mountains on a map are usually shown in', 'brown', 'blue', 'green', 'pink'],
        ['Water like rivers and seas on a map is shown in', 'blue', 'brown', 'red', 'black'],
        ['Plains and forests on a map are often shown in', 'green', 'blue', 'white', 'purple'],
        ['The direction between north and east is', 'north-east', 'south-west', 'north-west', 'south-east'],
        ['A map that shows the states of a country and their borders is a', 'political map', 'weather chart', 'house plan', 'calendar']
      ] }
    ] },
    { n: 14, unit: U5, t: 'Importance of Water', ex: [
      { t: 'Uses of water', q: [
        ['Which living things need water?', 'all living things', 'only plants', 'only people', 'only fish'],
        ['We use water for drinking, cooking, bathing and', 'washing', 'reading', 'sleeping', 'singing'],
        ['Farmers use water to', 'water their crops', 'build roads', 'make clouds', 'paint walls'],
        ['Water is used to make electricity at a', 'dam', 'school', 'market', 'library'],
        ['Fish, frogs and lotus plants need water to', 'live', 'fly', 'sleep only', 'play'],
        ['About how much of the Earth is covered by water?', 'about three-fourths', 'one-tenth', 'none', 'all of it']
      ] },
      { t: 'Sources of water', q: [
        ['The main source of all water on land is', 'rain', 'taps', 'tanks', 'bottles'],
        ['Rivers, lakes and ponds are sources of', 'fresh water', 'sea water', 'salty water only', 'oil'],
        ['Sea water cannot be drunk because it is', 'salty', 'sweet', 'hot', 'red'],
        ['Water found under the ground is taken out using a', 'well or hand pump', 'umbrella', 'kite', 'net'],
        ['Rivers begin from', 'mountains and melting snow (glaciers)', 'taps', 'deserts', 'factories'],
        ['Water stored behind a dam is called a', 'reservoir', 'pond', 'puddle', 'well']
      ] },
      { t: 'Clean water', q: [
        ['Dirty water can cause diseases like', 'cholera and typhoid', 'sunburn', 'broken bones', 'cold feet'],
        ['To make water safe to drink, we can', 'boil it', 'add salt', 'add mud', 'keep it open'],
        ['A water filter or RO helps to', 'clean water', 'heat food', 'cool rooms', 'wash clothes'],
        ['Water that is clean and safe to drink is called', 'potable water', 'salty water', 'waste water', 'muddy water'],
        ['Throwing garbage in rivers makes the water', 'polluted', 'clean', 'sweet', 'cold'],
        ['Drinking water should be stored in', 'clean, covered containers', 'open buckets', 'dirty pots', 'the sun']
      ] }
    ] },
    { n: 15, unit: U5, t: 'Using Water Wisely', ex: [
      { t: 'Saving water', q: [
        ['While brushing your teeth you should', 'turn off the tap', 'keep the tap running', 'fill a bathtub', 'use a hose'],
        ['A leaking tap should be', 'repaired quickly', 'left alone', 'opened fully', 'painted'],
        ['To save water while bathing, use a', 'bucket and mug', 'shower for an hour', 'running hose', 'swimming pool'],
        ['Water left in your glass can be used to', 'water plants', 'throw on the road', 'pour in the drain', 'nothing'],
        ['Washing a car with a bucket instead of a pipe', 'saves water', 'wastes water', 'is not allowed', 'needs more water'],
        ['Why should we save water?', 'fresh water is limited', 'water is never needed', 'water is free and endless', 'it is fun to waste']
      ] },
      { t: 'Rainwater harvesting', q: [
        ['Collecting and storing rainwater for later use is called', 'rainwater harvesting', 'water pollution', 'boiling', 'evaporation'],
        ['Rainwater from rooftops can be collected in', 'tanks', 'bags', 'baskets', 'boxes of paper'],
        ['Rainwater harvesting helps to fill up', 'ground water', 'the sky', 'the sea only', 'deserts'],
        ['In which season can we collect the most rainwater?', 'rainy season', 'summer', 'winter', 'spring'],
        ['Stored rainwater can be used for', 'watering plants and washing', 'nothing', 'making fire', 'eating'],
        ['In places with little rain, like Rajasthan, people store water in', 'tankas (underground tanks)', 'balloons', 'cupboards', 'shoes']
      ] },
      { t: 'The water cycle', q: [
        ['When the sun heats water, it turns into', 'water vapour', 'ice', 'stone', 'sand'],
        ['Water changing into vapour is called', 'evaporation', 'condensation', 'freezing', 'melting'],
        ['Water vapour cools high up and forms', 'clouds', 'rocks', 'trees', 'rivers'],
        ['Water falls from clouds as', 'rain', 'smoke', 'sand', 'light'],
        ['Water freezes to become', 'ice', 'steam', 'clouds', 'oil'],
        ['Ice melts to become', 'water', 'steam', 'stone', 'air'],
        ['Water going round from the Earth to the clouds and back is the', 'water cycle', 'food chain', 'life cycle', 'bicycle']
      ] }
    ] },
    { n: 16, unit: U6, t: 'Travel', ex: [
      { t: 'Means of transport', q: [
        ['Which is a land transport?', 'bus', 'ship', 'aeroplane', 'helicopter'],
        ['Which is a water transport?', 'ship', 'train', 'car', 'bus'],
        ['Which is an air transport?', 'aeroplane', 'boat', 'cycle', 'tractor'],
        ['Which is the fastest way to travel long distances?', 'aeroplane', 'bullock cart', 'cycle', 'rickshaw'],
        ['Which transport does not need fuel like petrol?', 'bicycle', 'car', 'bus', 'aeroplane'],
        ['A train runs on', 'rails (tracks)', 'water', 'air', 'sand only'],
        ['In old times people travelled on', 'animals and carts', 'aeroplanes', 'metro trains', 'cars']
      ] },
      { t: 'Road safety', q: [
        ['A red traffic light means', 'stop', 'go', 'get ready', 'run'],
        ['A green traffic light means', 'go', 'stop', 'sleep', 'turn back'],
        ['A yellow traffic light means', 'get ready / slow down', 'run fast', 'stop forever', 'honk'],
        ['We should cross the road at the', 'zebra crossing', 'middle of a turn', 'red light running', 'any place'],
        ['While riding a two-wheeler, people must wear a', 'helmet', 'cap', 'scarf', 'raincoat'],
        ['In a car, everyone should wear a', 'seat belt', 'tie', 'helmet', 'watch'],
        ['We should walk on the', 'footpath', 'middle of the road', 'railway track', 'divider']
      ] },
      { t: 'Places and journeys', q: [
        ['Trains stop at a', 'railway station', 'bus stop', 'airport', 'harbour'],
        ['Aeroplanes land at an', 'airport', 'railway station', 'bus depot', 'port'],
        ['Ships stop at a', 'port (harbour)', 'airport', 'bus stop', 'petrol pump'],
        ['The metro is a', 'fast train in cities', 'boat', 'plane', 'cart'],
        ['A person who flies an aeroplane is a', 'pilot', 'driver', 'sailor', 'conductor'],
        ['A person who sails a ship is a', 'sailor', 'pilot', 'guard', 'mechanic'],
        ['Vehicles running on petrol and diesel make the air', 'polluted', 'cleaner', 'cooler', 'sweeter']
      ] }
    ] },
    { n: 17, unit: U6, t: 'Communication', ex: [
      { t: 'Ways to communicate', q: [
        ['Sharing ideas, news and messages with others is called', 'communication', 'transport', 'construction', 'cooking'],
        ['Which is a means of communication?', 'telephone', 'bus', 'spoon', 'bed'],
        ['We send a written message by post in a', 'letter', 'parcel of food', 'tiffin', 'pot'],
        ['Sending a message on a mobile phone as text is an', 'SMS', 'parcel', 'post card in a box', 'umbrella'],
        ['Long ago, messages were sent by', 'pigeons and messengers on horses', 'email', 'mobile phones', 'television'],
        ['Talking face to face is a way of', 'communication', 'transport', 'travel', 'cooking'],
        ['People who cannot hear well communicate with', 'sign language', 'a horn', 'smoke', 'drums only']
      ] },
      { t: 'Mass media', q: [
        ['Ways to send news to many people at once are called', 'mass media', 'private letters', 'secrets', 'phone calls'],
        ['Which is mass media?', 'newspaper', 'letter to a friend', 'whisper', 'postcard'],
        ['We can listen to news and songs on the', 'radio', 'oven', 'cycle', 'fan'],
        ['We can watch news and cartoons on the', 'television', 'radio', 'telephone', 'letter'],
        ['The Internet can be used to', 'send emails and find information', 'cook food', 'water plants', 'drive a car'],
        ['A newspaper is usually printed', 'every day', 'once a year', 'never', 'every ten years']
      ] },
      { t: 'Post office and phones', q: [
        ['We buy stamps and send letters from the', 'post office', 'bank', 'bakery', 'hospital'],
        ['The six-digit number written on a letter for the area is the', 'PIN code', 'phone number', 'bus number', 'roll number'],
        ['A stamp is stuck on a letter to', 'pay for sending it', 'decorate it', 'close it', 'make it heavy'],
        ['A mobile phone can be used to', 'call, message and take photos', 'cook rice', 'sweep floors', 'fly'],
        ['An email is sent using', 'the Internet', 'a postman', 'a pigeon', 'a bullock cart'],
        ['The emergency number to call for help in India is', '112', '420', '786', '999999']
      ] }
    ] },
    { n: 18, unit: U7, t: 'Pottery', ex: [
      { t: 'The potter', q: [
        ['A person who makes pots from clay is a', 'potter', 'weaver', 'carpenter', 'tailor'],
        ['Pots are made from', 'clay', 'sand only', 'cloth', 'plastic'],
        ['Clay is shaped into pots on a', 'potter\'s wheel', 'sewing machine', 'loom', 'plough'],
        ['Clay pots are made hard by baking them in a', 'kiln (very hot oven)', 'fridge', 'bucket of water', 'box'],
        ['Clay is mixed with water to make it', 'soft and easy to shape', 'hard', 'hot', 'colourful'],
        ['Which is made by a potter?', 'matka (water pot)', 'shirt', 'chair', 'shoe']
      ] },
      { t: 'Clay things', q: [
        ['Water in a clay matka stays', 'cool', 'hot', 'salty', 'dirty'],
        ['Small clay lamps lit on Diwali are', 'diyas', 'kites', 'bangles', 'drums'],
        ['Clay cups for tea are called', 'kulhads', 'tawas', 'ladles', 'glasses'],
        ['Clay things are good for the environment because they', 'are natural and break down', 'are made of plastic', 'never break', 'pollute water'],
        ['A flower pot for plants is often made of', 'clay', 'paper', 'cloth', 'glass only'],
        ['Making things from clay is a very', 'old craft', 'new machine', 'kind of game only', 'sport']
      ] },
      { t: 'Craft and care', q: [
        ['Clay toys are often painted to make them', 'colourful', 'heavy', 'soft', 'wet'],
        ['Clay pots should be handled with care because they', 'can break easily', 'are made of iron', 'are soft like cloth', 'bounce'],
        ['Before using new clay pots, people often', 'soak them in water', 'heat them in oil', 'paint them black', 'freeze them'],
        ['Tiles and bricks are also made from', 'baked clay', 'wood', 'cotton', 'paper'],
        ['Terracotta means', 'baked earth (clay)', 'a kind of fruit', 'a fabric', 'a game'],
        ['Buying things made by potters helps', 'local craftspeople', 'factories abroad', 'nobody', 'only shops']
      ] }
    ] },
    { n: 19, unit: U7, t: 'Textiles', ex: [
      { t: 'Natural fibres', q: [
        ['Cotton comes from', 'a plant', 'sheep', 'silkworms', 'oil'],
        ['Wool comes from', 'sheep, goats and yaks', 'cotton plants', 'silkworms', 'jute'],
        ['Silk is made by', 'silkworms', 'sheep', 'cotton plants', 'spiders'],
        ['Jute is used to make', 'sacks and bags', 'silk sarees', 'woollen sweaters', 'glass'],
        ['Which clothes keep us warm in winter?', 'woollen clothes', 'cotton clothes', 'silk scarves only', 'raincoats'],
        ['Which clothes are best for hot summer days?', 'cotton clothes', 'woollen clothes', 'leather jackets', 'raincoats']
      ] },
      { t: 'From fibre to cloth', q: [
        ['Making yarn (thread) from fibres is called', 'spinning', 'weaving', 'knitting', 'sewing'],
        ['Making cloth by crossing threads on a loom is called', 'weaving', 'spinning', 'cooking', 'painting'],
        ['A person who makes cloth on a loom is a', 'weaver', 'potter', 'cobbler', 'barber'],
        ['A machine for weaving cloth is a', 'loom', 'kiln', 'plough', 'tawa'],
        ['Sweaters are made by', 'knitting', 'weaving on a loom', 'baking', 'spinning only'],
        ['Mahatma Gandhi encouraged people to spin cotton on a', 'charkha', 'computer', 'potter\'s wheel', 'loom of iron'],
        ['Cloth made by hand-spinning and hand-weaving is called', 'khadi', 'nylon', 'plastic', 'rubber']
      ] },
      { t: 'Clothes for different needs', q: [
        ['On a rainy day we use a raincoat and an', 'umbrella', 'woollen cap', 'silk scarf', 'sun hat only'],
        ['Nylon and polyester are made in', 'factories (man-made)', 'fields', 'sheep farms', 'trees'],
        ['Firefighters wear special clothes to', 'protect them from fire', 'look funny', 'stay cool only', 'swim'],
        ['Doctors and nurses often wear', 'white coats or uniforms', 'raincoats', 'woollen caps', 'swimsuits'],
        ['Clothes we wear to school are called', 'uniforms', 'costumes', 'pyjamas', 'raincoats'],
        ['Old clothes can be', 'reused or given to those who need them', 'burnt in the street', 'thrown in rivers', 'buried in the garden']
      ] }
    ] },
    { n: 20, unit: U7, t: 'Conserving Our Natural Resources', ex: [
      { t: 'Natural resources', q: [
        ['Air, water, soil, forests and minerals are', 'natural resources', 'man-made things', 'toys', 'machines'],
        ['Which is a natural resource?', 'forest', 'plastic bag', 'car', 'television'],
        ['Coal and petroleum are found', 'deep under the ground', 'on trees', 'in clouds', 'in rivers only'],
        ['Resources that will not run out, like sunlight and wind, are', 'renewable', 'non-renewable', 'man-made', 'wasteful'],
        ['Coal and petrol can get used up. They are', 'non-renewable', 'renewable', 'unlimited', 'man-made'],
        ['Solar energy comes from the', 'sun', 'moon', 'sea', 'soil']
      ] },
      { t: 'The 3 Rs', q: [
        ['The 3 Rs that save resources are Reduce, Reuse and', 'Recycle', 'Repaint', 'Return', 'Run'],
        ['Using a cloth bag instead of plastic bags is', 'reducing waste', 'wasting', 'polluting', 'burning'],
        ['Using an old jar as a pencil holder is', 'reusing', 'recycling', 'wasting', 'polluting'],
        ['Making new paper from old newspapers is', 'recycling', 'reusing', 'reducing', 'burning'],
        ['Switching off lights and fans when not in use saves', 'electricity', 'water', 'soil', 'oil paint'],
        ['Walking or cycling for short distances saves', 'fuel', 'water', 'paper', 'clothes']
      ] },
      { t: 'Caring for the Earth', q: [
        ['Planting more trees helps to', 'keep the air clean', 'pollute air', 'dry up rivers', 'make noise'],
        ['Burning garbage causes', 'air pollution', 'clean air', 'more trees', 'rain'],
        ['Throwing plastic in the soil', 'harms the soil', 'makes the soil rich', 'grows trees', 'helps worms'],
        ['Wet kitchen waste can be turned into manure by', 'composting', 'burning', 'throwing in a river', 'freezing'],
        ['World Environment Day is celebrated on', '5 June', '15 August', '25 December', '2 October'],
        ['Earth Day is celebrated on', '22 April', '26 January', '14 November', '1 May']
      ] }
    ] },
    { n: 21, unit: 'Also in the book', t: 'Characteristics of Living Things', ex: [
      { t: 'Living or non-living?', q: [
        ['Which is a living thing?', 'a growing plant', 'a stone', 'a chair', 'a pencil'],
        ['Which is a non-living thing?', 'a book', 'a cat', 'a tree', 'a butterfly'],
        ['Which is NOT a sign of life?', 'being made of plastic', 'breathing', 'growing', 'eating'],
        ['A car moves but it is non-living because it', 'does not grow, breathe or eat', 'has wheels', 'is red', 'is big'],
        ['A seed is living because it can', 'grow into a plant', 'roll', 'shine', 'make noise'],
        ['Which of these grows?', 'a baby', 'a table', 'a ball', 'a spoon']
      ] },
      { t: 'Signs of life', q: [
        ['All living things need food, water and', 'air', 'toys', 'money', 'clothes'],
        ['Living things make more of their own kind. This is called', 'reproduction', 'moving', 'sleeping', 'breaking'],
        ['Plants take in air through tiny holes in their', 'leaves', 'flowers only', 'fruits', 'seeds'],
        ['A touch-me-not plant closes its leaves when touched. It shows plants can', 'feel and respond', 'run', 'talk', 'eat meat'],
        ['Living things grow and finally they', 'die', 'turn into stones', 'become machines', 'stay young forever'],
        ['Animals move from place to place to find', 'food and shelter', 'toys', 'money', 'books']
      ] },
      { t: 'Plants and animals', q: [
        ['Plants make their own food. Animals', 'depend on plants or other animals for food', 'also make food from sunlight', 'do not need food', 'eat stones'],
        ['Which living thing cannot move from place to place?', 'a mango tree', 'a dog', 'a fish', 'a bird'],
        ['Fish breathe in water using', 'gills', 'lungs', 'leaves', 'feathers'],
        ['Human beings breathe using', 'lungs', 'gills', 'leaves', 'skin only'],
        ['Hens lay eggs. Cats and cows give birth to', 'babies', 'eggs', 'seeds', 'stones'],
        ['A tadpole grows up to become a', 'frog', 'fish', 'snake', 'butterfly']
      ] }
    ] }
  ], units: [
    { t: 'Unit 1 mix: Family and Friends', s: 'Chapters 1–4 · 10 questions', from: [1, 2, 3, 4], n: 10 },
    { t: 'Unit 2 mix: Life Around Us', s: 'Chapters 5–9 · 12 questions', from: [5, 6, 7, 8, 9], n: 12 },
    { t: 'Units 3 and 4 mix: Food and Shelter', s: 'Chapters 10–13 · 10 questions', from: [10, 11, 12, 13], n: 10 },
    { t: 'Units 5 and 6 mix: Water and Travel', s: 'Chapters 14–17 · 10 questions', from: [14, 15, 16, 17], n: 10 },
    { t: 'Unit 7 mix: Things We Make and Do', s: 'Chapters 18–21 · 10 questions', from: [18, 19, 20, 21], n: 10 },
    { t: 'Test Paper 1', s: 'Chapters 1–13 · 15 questions', from: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], n: 15 },
    { t: 'Test Paper 2', s: 'Chapters 14–21 · 15 questions', from: [14, 15, 16, 17, 18, 19, 20, 21], n: 15 }
  ] });
})();

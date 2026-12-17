/* ============================================================
   FUN CORNER — rewards for learning (home section + fun.html)
   · 🎁 Sticker album: 6 pages × 12 stickers (common, ⭐ rare, 👑 golden).
     Every finished quiz / game / story / activity gives 1 sticker pack
     (games/kq-leaderboard.js funEarn, at most 8 a day); open them in the album.
   · 🐾 Learning pet: pick a pet, it hatches from an egg after 3 meals and grows
     with every meal (1 food per finished activity). Hats unlock with levels.
   · 🎡 Daily wheel: one spin a day after the first finished activity.
   · 💡 Fact & 📖 word of the day on home, by class (read aloud).
   Saved per child (profiles.js / sync.js copy them):
     kq_fun      { day, today, packs, food, got, spun, gold }
     kq_stickers { <sticker id>: count }
     kq_pet      { kind, name, xp, hat, hats: [..], fed }
   ============================================================ */
(function () {
  'use strict';
  if (window.KQFun) return;
  var DAILY_MAX = 8;

  /* ---------- helpers ---------- */
  function J(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function day() { var d = new Date(); return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); }
  function dayNo() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  var ROOT = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/fun\.js.*$/, '') : ''; })();
  function img(code, px, cls) { return '<img src="' + ROOT + 'images/emoji/' + code + '.svg" alt="" width="' + px + '" height="' + px + '"' + (cls ? ' class="' + cls + '"' : '') + ' draggable="false">'; }
  function say(t) { try { if (typeof speak === 'function') speak(t, { raw: true, rate: 0.92, pitch: 1.15 }); } catch (e) {} }
  function tone(f, d, delay) {
    try {
      if (typeof isSoundMuted === 'function' && isSoundMuted()) return;
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      var c = tone.c || (tone.c = new C()), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (delay || 0);
      o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.05);
    } catch (e) {}
  }
  function ding() { tone(660, 0.15); tone(990, 0.25, 0.12); }
  function fanfare() { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.25, i * 0.12); }); }
  // class rank: LKG 0, UKG 1, Class n = n + 1
  function rank() { var l = parseInt(localStorage.getItem('kq_last_class'), 10); return l === 0 ? 0 : l === -1 ? 1 : l >= 1 ? Math.min(6, l + 1) : 2; }

  /* ---------- stickers ---------- */
  // [code, name]; per page: the last 3 before the end are rare, the last is golden
  var PAGES = [
    { id: 'animals', t: 'Wild animals', c: '#f59e0b', s: [['1f981', 'Lion'], ['1f418', 'Elephant'], ['1f992', 'Giraffe'], ['1f993', 'Zebra'], ['1f42f', 'Tiger'], ['1f43c', 'Panda'], ['1f428', 'Koala'], ['1f98a', 'Fox'], ['1f412', 'Monkey'], ['1f998', 'Kangaroo'], ['1f99a', 'Peacock'], ['1f984', 'Unicorn']] },
    { id: 'sea', t: 'Under the sea', c: '#0ea5e9', s: [['1f420', 'Tropical fish'], ['1f980', 'Crab'], ['1f422', 'Turtle'], ['1f427', 'Penguin'], ['1f986', 'Duck'], ['1f9a2', 'Swan'], ['1f99e', 'Lobster'], ['1f41f', 'Fish'], ['1f42c', 'Dolphin'], ['1f419', 'Octopus'], ['1f433', 'Whale'], ['1f41a', 'Magic shell']] },
    { id: 'space', t: 'Space trip', c: '#6366f1', s: [['2b50', 'Star'], ['1f319', 'Moon'], ['1f31e', 'Sun'], ['1f680', 'Rocket'], ['1f52d', 'Telescope'], ['1f6f0', 'Satellite'], ['2604', 'Comet'], ['1f320', 'Shooting star'], ['1fa90', 'Saturn'], ['1f47d', 'Alien'], ['1f6f8', 'Flying saucer'], ['1f30d', 'Planet Earth']] },
    { id: 'dino', t: 'Dinos & bugs', c: '#16a34a', s: [['1f41e', 'Ladybird'], ['1f41d', 'Bee'], ['1f41c', 'Ant'], ['1f40c', 'Snail'], ['1f997', 'Cricket'], ['1f98b', 'Butterfly'], ['1f98e', 'Lizard'], ['1f40a', 'Crocodile'], ['1f577', 'Spider'], ['1f995', 'Long-neck dino'], ['1f996', 'T-rex'], ['1f409', 'Dragon']] },
    { id: 'food', t: 'Yummy food', c: '#ef4444', s: [['1f34e', 'Apple'], ['1f34c', 'Banana'], ['1f96d', 'Mango'], ['1f349', 'Watermelon'], ['1f353', 'Strawberry'], ['1f347', 'Grapes'], ['1f955', 'Carrot'], ['1f355', 'Pizza'], ['1f366', 'Ice cream'], ['1f9c1', 'Cupcake'], ['1f36d', 'Lollipop'], ['1f382', 'Birthday cake']] },
    { id: 'go', t: 'Things that go', c: '#db2777', s: [['1f697', 'Car'], ['1f68c', 'Bus'], ['1f6b2', 'Bicycle'], ['1f69c', 'Tractor'], ['1f682', 'Steam train'], ['1f6a2', 'Ship'], ['1f692', 'Fire engine'], ['1f691', 'Ambulance'], ['1f681', 'Helicopter'], ['2708', 'Aeroplane'], ['1fa82', 'Parachute'], ['1f3ce', 'Racing car']] }
  ];
  var ALL = [];
  PAGES.forEach(function (p) { p.s.forEach(function (x, i) { ALL.push({ id: p.id + '_' + x[0], code: x[0], name: x[1], page: p, r: i === 11 ? 3 : i >= 8 ? 2 : 1 }); }); });
  function stickers() { return J('kq_stickers', {}); }
  function owned() { var h = stickers(), n = 0; ALL.forEach(function (s) { if (h[s.id]) n++; }); return n; }
  // a new sticker 3 times out of 4 while the album is not full; rare ones 1 in 5, golden 1 in 25 (or forced)
  function drawSticker(forceGold) {
    var h = stickers(), want = forceGold ? 3 : Math.random() < 0.04 ? 3 : Math.random() < 0.2 ? 2 : 1;
    var pool = ALL.filter(function (s) { return s.r === want; }), fresh = pool.filter(function (s) { return !h[s.id]; });
    if (fresh.length && (forceGold || Math.random() < 0.75)) pool = fresh;
    else if (!fresh.length && want === 1) { var anyNew = ALL.filter(function (s) { return !h[s.id] && s.r < 3; }); if (anyNew.length && Math.random() < 0.6) pool = anyNew; }
    var s = pool[Math.floor(Math.random() * pool.length)];
    h[s.id] = (h[s.id] || 0) + 1; S('kq_stickers', h);
    return { s: s, dup: h[s.id] > 1 };
  }

  /* ---------- pet ---------- */
  var PETS = [['1f436', 'Puppy'], ['1f431', 'Kitten'], ['1f43c', 'Panda'], ['1f984', 'Unicorn'], ['1f409', 'Dragon'], ['1f427', 'Penguin']];
  var HATS = [[3, '1f380', 'Bow'], [5, '1f9e2', 'Cap'], [7, '1f576', 'Sunglasses'], [9, '1f3a9', 'Top hat'], [12, '1f393', 'Graduation cap'], [15, '1f451', 'Crown']];
  var LINES = ['I love learning with you!', 'You are so clever!', 'Let\'s play a quiz!', 'Hee hee, that tickles!', 'One more game? Please!', 'You make me happy!', 'Did you know? I can count to 100!', 'High five!'];
  function pet() { return J('kq_pet', null); }
  function level(xp) { var L = 1; while (15 * (L + 1) * L <= xp) L++; return L; }        // L2 at 30 xp (3 meals), L3 at 90, L4 at 180 …
  function nextAt(L) { return 15 * (L + 1) * L; }
  function hatsFor(p) { var L = level(p.xp || 0), got = (p.hats || []).slice(); HATS.forEach(function (h) { if (L >= h[0] && got.indexOf(h[1]) < 0) got.push(h[1]); }); return got; }
  function petCode(p) { if (!p) return '1f95a'; return level(p.xp || 0) < 2 ? '1f95a' : p.kind; }
  function hungry(p) { return !p || p.fed !== day(); }

  /* ---------- fun state ---------- */
  function fun() { var f = J('kq_fun', {}); if (f.day !== day()) { f.day = day(); f.today = 0; } return f; }
  function wheelState(f) { f = f || fun(); return f.spun === day() ? 'done' : (f.today || 0) >= 1 ? 'ready' : 'locked'; }

  /* ---------- fact & word of the day (by class) ---------- */
  var FACTS_S = [
    ['1f418', 'An elephant uses its long trunk like a hand and a straw.'], ['1f42c', 'Dolphins sleep with one eye open!'], ['1f41d', 'Bees make honey from the sweet juice of flowers.'],
    ['1f319', 'The Moon has no light of its own. It shines with light from the Sun.'], ['1f992', 'A giraffe\'s tongue is purple and very long.'], ['1f40c', 'A snail carries its house on its back.'],
    ['1f427', 'Penguins are birds, but they cannot fly. They swim!'], ['1f34c', 'Bananas grow in big bunches pointing up to the sky.'], ['1f98b', 'A butterfly tastes food with its feet.'],
    ['1f422', 'Turtles can live for more than 100 years.'], ['1f41f', 'Fish breathe under water with gills.'], ['1f308', 'A rainbow has 7 colours.'],
    ['1f42f', 'No two tigers have the same stripes.'], ['1f414', 'A hen lays about one egg a day.'], ['1f331', 'Plants drink water with their roots.'],
    ['1f989', 'An owl can turn its head almost all the way round.'], ['1f9b7', 'Babies have 20 milk teeth.'], ['1f43c', 'A panda eats bamboo for most of the day.'],
    ['1f438', 'A frog starts life as a tiny tadpole with a tail.'], ['1f42b', 'A camel stores fat, not water, in its hump.'], ['1f41c', 'An ant can lift things much heavier than itself.'],
    ['2600', 'The Sun is a star, the closest star to us.'], ['1f40b', 'The blue whale is the biggest animal ever.'], ['1f99a', 'The peacock is India\'s national bird.'],
    ['1f96d', 'The mango is India\'s national fruit.'], ['1f404', 'Cows have four parts in their tummy.'], ['1f577', 'A spider has 8 legs, an insect has 6.'],
    ['1f9e0', 'Your brain is busy even when you sleep.'], ['1f3d4', 'The Himalayas are the highest mountains in the world.'], ['2744', 'No two snowflakes are the same.'],
    ['1f407', 'A rabbit\'s teeth never stop growing.']
  ];
  var FACTS_B = [
    ['1f9e0', 'Your brain uses about one fifth of the energy your body makes.'], ['1fa90', 'Saturn is so light that it would float in a giant bathtub of water.'], ['1f419', 'An octopus has three hearts and blue blood.'],
    ['26a1', 'A flash of lightning is hotter than the surface of the Sun.'], ['1f30d', 'About 70 out of every 100 parts of the Earth\'s surface are water.'], ['1f9b4', 'A grown-up has 206 bones; a baby has about 300, some join as they grow.'],
    ['1f41d', 'To make one spoon of honey, bees visit thousands of flowers.'], ['1f680', 'Rakesh Sharma was the first Indian in space, in 1984.'], ['1f319', 'Chandrayaan-3 made India the first country to land near the Moon\'s south pole.'],
    ['2764', 'Your heart beats about one lakh times every day.'], ['1f3d4', 'Mount Everest grows a few millimetres taller every year.'], ['1f40a', 'Crocodiles cannot stick out their tongues.'],
    ['1f4a7', 'Most of your body is water.'], ['1f31e', 'Light from the Sun takes about 8 minutes to reach the Earth.'], ['1f98e', 'Some lizards can drop their tail to escape and grow a new one.'],
    ['1f333', 'One big tree can give out enough oxygen for a family to breathe.'], ['1f9ee', 'The number zero as we use it was first written down in India.'], ['1f42b', 'Camels have three eyelids to keep out sand.'],
    ['1f3cf', 'India won the first T20 Cricket World Cup in 2007.'], ['1f985', 'An eagle can see a rabbit from more than a kilometre away.'], ['1f40c', 'A snail can sleep for up to three years.'],
    ['1f6f0', 'India sent a spacecraft to Mars on its very first try (Mangalyaan, 2014).'], ['1f9ca', 'Water is the only thing on Earth found naturally as ice, liquid and gas.'], ['1f418', 'Elephants can hear sounds through their feet.'],
    ['1f42c', 'Dolphins call each other by special whistles, like names.'], ['1f4a1', 'Thomas Edison tested thousands of ideas before his light bulb worked.'], ['1f30b', 'There are volcanoes under the sea too.'],
    ['1f986', 'A duck\'s quack makes an echo, just like any other sound.'], ['1f3db', 'The Taj Mahal changes colour: pinkish at dawn, white by day, golden at night.'], ['1f52c', 'There are more tiny living things in a spoon of soil than people on Earth.'],
    ['1f9b7', 'Tooth enamel is the hardest thing in your body.'], ['1f426', 'The Arctic tern flies from the top of the Earth to the bottom every year.'], ['1f9f2', 'The Earth is a giant magnet; that is why a compass works.'],
    ['1f99c', 'Parrots can live for more than 50 years.'], ['1f6a2', 'The Ganga is the longest river in India.'], ['1f9e9', 'The word "puzzle" first meant "to be confused".']
  ];
  // little ones: [code, word, Hindi]
  var WORDS_S = [
    ['1f34e', 'Apple', 'सेब'], ['1f415', 'Dog', 'कुत्ता'], ['1f408', 'Cat', 'बिल्ली'], ['1f31e', 'Sun', 'सूरज'], ['1f319', 'Moon', 'चाँद'], ['2b50', 'Star', 'तारा'],
    ['1f333', 'Tree', 'पेड़'], ['1f338', 'Flower', 'फूल'], ['1f426', 'Bird', 'चिड़िया'], ['1f41f', 'Fish', 'मछली'], ['1f418', 'Elephant', 'हाथी'], ['1f981', 'Lion', 'शेर'],
    ['1f3e0', 'House', 'घर'], ['1f4d6', 'Book', 'किताब'], ['1f697', 'Car', 'गाड़ी'], ['1f6b2', 'Cycle', 'साइकिल'], ['1f95b', 'Milk', 'दूध'], ['1f4a7', 'Water', 'पानी'],
    ['1f34c', 'Banana', 'केला'], ['1f96d', 'Mango', 'आम'], ['1f404', 'Cow', 'गाय'], ['1f412', 'Monkey', 'बंदर'], ['1f414', 'Hen', 'मुर्गी'], ['1f388', 'Balloon', 'गुब्बारा'],
    ['1f442', 'Ear', 'कान'], ['1f441', 'Eye', 'आँख'], ['1f443', 'Nose', 'नाक'], ['270b', 'Hand', 'हाथ'], ['1f327', 'Rain', 'बारिश'], ['1f33b', 'Sunflower', 'सूरजमुखी'], ['1f986', 'Duck', 'बत्तख']
  ];
  // bigger ones: [code, word, meaning, sentence, Hindi]
  var WORDS_B = [
    ['1f981', 'Brave', 'not afraid to do something hard', 'The brave girl climbed the tall tree.', 'बहादुर'], ['1f91d', 'Kind', 'caring and helpful to others', 'Riya was kind to the lost puppy.', 'दयालु'],
    ['1f4ab', 'Curious', 'wanting to know or learn more', 'The curious boy asked many questions.', 'जिज्ञासु'], ['1f3c6', 'Victory', 'winning a game or a fight', 'Our team cheered after the victory.', 'जीत'],
    ['1f30b', 'Enormous', 'very, very big', 'An elephant is an enormous animal.', 'विशाल'], ['1f41c', 'Tiny', 'very small', 'The tiny ant carried a crumb.', 'छोटा सा'],
    ['1f60a', 'Cheerful', 'happy and smiling', 'Grandma is always cheerful.', 'खुशमिज़ाज'], ['1f4aa', 'Strong', 'having a lot of power', 'You need strong arms to row a boat.', 'ताकतवर'],
    ['1f50d', 'Discover', 'to find something for the first time', 'We discovered a nest in the garden.', 'खोजना'], ['1f914', 'Wonder', 'to think about and want to know', 'I wonder how birds fly.', 'सोचना'],
    ['1f9f9', 'Tidy', 'neat and clean', 'Keep your room tidy.', 'साफ़-सुथरा'], ['23f0', 'Punctual', 'always on time', 'A punctual student is never late for school.', 'समय का पाबंद'],
    ['1f4a1', 'Idea', 'a new thought or plan', 'Amit had a great idea for the project.', 'विचार'], ['1f30d', 'Explore', 'to travel and look around a new place', 'Let\'s explore the forest!', 'अन्वेषण करना'],
    ['1f64f', 'Grateful', 'thankful', 'I am grateful for my friends.', 'आभारी'], ['1f422', 'Patient', 'able to wait without getting upset', 'Be patient while the cake bakes.', 'धैर्यवान'],
    ['1f3a8', 'Create', 'to make something new', 'Let\'s create a card for Mother.', 'बनाना'], ['1f6e1', 'Protect', 'to keep safe', 'Helmets protect our heads.', 'रक्षा करना'],
    ['1f4da', 'Knowledge', 'what you know and have learnt', 'Books give us knowledge.', 'ज्ञान'], ['1f3c3', 'Swift', 'very fast', 'The swift deer ran away.', 'तेज़'],
    ['1f31f', 'Shine', 'to give out bright light', 'Stars shine at night.', 'चमकना'], ['1f9e9', 'Solve', 'to find the answer', 'Can you solve this riddle?', 'हल करना'],
    ['1f932', 'Share', 'to give some of what you have to others', 'Sara shared her lunch.', 'बाँटना'], ['1f3d4', 'Steep', 'going up or down very sharply', 'The hill was too steep to cycle up.', 'खड़ी ढलान'],
    ['1f4ac', 'Polite', 'speaking and acting nicely', 'Say "please" and "thank you" to be polite.', 'विनम्र'], ['1f327', 'Drizzle', 'light rain', 'It drizzled all morning.', 'फुहार'],
    ['1f9ed', 'Journey', 'a trip from one place to another', 'The train journey took a whole day.', 'यात्रा'], ['1f525', 'Blaze', 'a big, bright fire', 'Firefighters put out the blaze.', 'तेज़ आग'],
    ['1f389', 'Celebrate', 'to do something fun for a special day', 'We celebrate Diwali with diyas.', 'जश्न मनाना'], ['1f4af', 'Perfect', 'with nothing wrong', 'She got a perfect score!', 'उत्तम'],
    ['1f33f', 'Fragrant', 'having a sweet smell', 'The jasmine flowers are fragrant.', 'सुगंधित'], ['1f6b6', 'Wander', 'to walk around slowly, without a plan', 'The goats wander on the hill.', 'घूमना'],
    ['1f9ea', 'Experiment', 'a test to find something out', 'We did an experiment with ice and salt.', 'प्रयोग'], ['1f91e', 'Hope', 'to wish that something will happen', 'I hope it does not rain on sports day.', 'आशा'],
    ['1f9d7', 'Determined', 'not giving up', 'The determined climber reached the top.', 'दृढ़ निश्चयी']
  ];
  function today(list, salt) { return list[(dayNo() + salt) % list.length]; }
  function fact() { return today(rank() <= 2 ? FACTS_S : FACTS_B, 0); }
  function word() { return rank() <= 2 ? today(WORDS_S, 3) : today(WORDS_B, 5); }

  /* ---------- styles ---------- */
  var CSS =
    '.kf-h{display:flex;align-items:center;gap:8px;margin:18px 4px 10px;font-size:20px;font-weight:800;color:#4c1d95}.kf-h img{width:26px;height:26px}' +
    '.kf-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}' +
    '.kf-t{position:relative;border:none;border-radius:22px;padding:10px 6px 9px;color:#fff;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 5px 0 rgba(0,0,0,.14);min-height:118px;overflow:visible}' +
    '.kf-t b{font-size:16px;line-height:1.1}.kf-t small{font-size:12.5px;font-weight:700;opacity:.95;line-height:1.15;text-align:center}' +
    '.kf-t:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.14)}' +
    '.kf-t img{width:48px;height:48px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.18))}' +
    '.kf-dot{position:absolute;top:-6px;right:-4px;background:#ef4444;color:#fff;border-radius:999px;font-size:13px;font-weight:800;min-width:24px;height:24px;line-height:24px;padding:0 6px;box-shadow:0 2px 0 #991b1b;animation:kfPulse 1.4s infinite}' +
    '@keyframes kfPulse{50%{transform:scale(1.15)}}' +
    '.kf-pet{background:linear-gradient(135deg,#fb923c,#f43f5e)}.kf-alb{background:linear-gradient(135deg,#8b5cf6,#6366f1)}.kf-whl{background:linear-gradient(135deg,#06b6d4,#22c55e)}' +
    '.kf-whl.off{background:linear-gradient(135deg,#94a3b8,#64748b)}' +
    '.kf-card{margin-top:12px;background:#fff;border-radius:24px;padding:12px 14px;box-shadow:0 6px 0 #ede9fe,0 10px 22px rgba(30,27,75,.08);display:flex;gap:12px;align-items:flex-start;text-align:left}' +
    '.kf-card>img{width:46px;height:46px;flex:0 0 auto}.kf-card .kf-l{font-size:13px;font-weight:800;color:#7c3aed;text-transform:uppercase;letter-spacing:.04em}' +
    '.kf-card p{margin:2px 0;font-weight:700;color:#1e1b4b;font-size:16px;line-height:1.35}.kf-card .kf-w{font-size:22px;font-weight:800;color:#be185d}.kf-card .kf-hi{color:#0f766e;font-weight:800}' +
    '.kf-card .kf-s{font-size:14.5px;color:#475569;font-style:italic}' +
    '.kf-say{margin-left:auto;flex:0 0 auto;border:none;background:#ede9fe;border-radius:14px;width:42px;height:42px;font-size:20px;cursor:pointer}' +
    '.kf-toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%) translateY(30px);opacity:0;z-index:2147483000;background:#1e1b4b;color:#fff;border-radius:999px;padding:9px 16px;font:800 16px "Baloo 2",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center;transition:all .35s;white-space:nowrap;pointer-events:none}' +
    '.kf-toast.on{opacity:1;transform:translateX(-50%) translateY(0)}.kf-toast img{width:24px;height:24px}';
  function css() { if (document.getElementById('kfCss')) return; var s = document.createElement('style'); s.id = 'kfCss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- home section ---------- */
  function mountHome(el) {
    if (!el) return; css();
    var f = fun(), p = pet(), ws = wheelState(f), have = owned(), packs = f.packs || 0, food = f.food || 0, fc = fact(), w = word(), big = rank() > 2;
    var petT = !p ? 'Get a pet!' : level(p.xp || 0) < 2 ? 'Egg · hatch me!' : esc(p.name || 'My pet'), petS = !p ? 'It hatches when you learn' : hungry(p) ? (food ? 'Hungry! Feed me 🍎' : 'Finish a quiz for food') : 'Happy · level ' + level(p.xp || 0);
    el.innerHTML = '<div class="kf-h">' + img('1f381', 26) + ' My fun corner</div><div class="kf-row">' +
      '<button type="button" class="kf-t kf-pet" data-go="pet">' + (p && food && hungry(p) ? '<span class="kf-dot">' + food + '</span>' : '') + img(petCode(p), 48) + '<b>' + petT + '</b><small>' + petS + '</small></button>' +
      '<button type="button" class="kf-t kf-alb" data-go="album">' + (packs ? '<span class="kf-dot">' + packs + '</span>' : '') + img('1f5bc', 48) + '<b>Stickers</b><small>' + have + ' / ' + ALL.length + (packs ? ' · ' + packs + ' new pack' + (packs > 1 ? 's' : '') + '!' : ' collected') + '</small></button>' +
      '<button type="button" class="kf-t kf-whl' + (ws === 'ready' ? '' : ' off') + '" data-go="wheel">' + (ws === 'ready' ? '<span class="kf-dot">1</span>' : '') + img('1f3a1', 48) + '<b>Lucky wheel</b><small>' + (ws === 'ready' ? 'Spin now!' : ws === 'done' ? 'Back tomorrow' : 'Finish 1 activity to spin') + '</small></button></div>' +
      '<div class="kf-card">' + img(fc[0], 46) + '<div><div class="kf-l">💡 Fact of the day</div><p>' + esc(fc[1]) + '</p></div><button type="button" class="kf-say" data-say="f" aria-label="Hear the fact">🔊</button></div>' +
      '<div class="kf-card">' + img(w[0], 46) + '<div><div class="kf-l">📖 Word of the day</div><div class="kf-w">' + esc(w[1]) + ' <span class="kf-hi">· ' + esc(big ? w[4] : w[2]) + '</span></div>' +
      (big ? '<p>' + esc(w[2]) + '</p><p class="kf-s">“' + esc(w[3]) + '”</p>' : '') + '</div><button type="button" class="kf-say" data-say="w" aria-label="Hear the word">🔊</button></div>';
    el.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { location.href = ROOT + 'fun.html#' + b.getAttribute('data-go'); }; });
    el.querySelector('[data-say="f"]').onclick = function () { say('Fact of the day. ' + fc[1]); try { if (window.KQEvents) KQEvents.log('fun_fact'); } catch (e) {} };
    el.querySelector('[data-say="w"]').onclick = function () { say(big ? 'Word of the day: ' + w[1] + '. It means ' + w[2] + '. ' + w[3] : 'Word of the day: ' + w[1] + '. ' + w[1]); try { if (window.KQEvents) KQEvents.log('fun_word'); } catch (e) {} };
  }

  /* ---------- toast after a finished activity (called by kq-leaderboard.js) ---------- */
  function earned(r) {
    if (!r) return; css();
    var t = document.createElement('div'); t.className = 'kf-toast';
    t.innerHTML = img('1f381', 24) + '+1 sticker pack ' + img('1f34e', 24) + '+1 pet food' + (r.wheel ? ' ' + img('1f3a1', 24) + 'wheel ready!' : '');
    var show = function () { document.body.appendChild(t); requestAnimationFrame(function () { t.classList.add('on'); }); setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 400); }, 3400); };
    setTimeout(show, 900);
  }

  window.KQFun = {
    DAILY_MAX: DAILY_MAX, PAGES: PAGES, ALL: ALL, PETS: PETS, HATS: HATS, LINES: LINES, FACTS_S: FACTS_S, FACTS_B: FACTS_B, WORDS_S: WORDS_S, WORDS_B: WORDS_B,
    J: J, S: S, esc: esc, day: day, img: img, say: say, ding: ding, fanfare: fanfare, tone: tone, css: css,
    stickers: stickers, owned: owned, drawSticker: drawSticker, pet: pet, level: level, nextAt: nextAt, hatsFor: hatsFor, petCode: petCode, hungry: hungry,
    fun: fun, wheelState: wheelState, fact: fact, word: word, mountHome: mountHome, earned: earned
  };
})();

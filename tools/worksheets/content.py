"""The questions of the printable worksheets. Maths answers are worked out here, never typed.

A sheet = dict(id, sub, t, lang?, blocks=[...]); a block = (kind, title, data, options)
  fill   [(question with ___ , answer)]            written answers, opts cols / space (working room)
  pick   [(question, [choices], answer)]           circle the right one
  match  [(left, right)]                           right side is mixed up
  count  [(picture, how many)]                     count and write;  opts choose=1: circle the number
  trace  [(text, picture, word)]                   grey letters to trace
  shapes / bigger                                  LKG only
"""
import random
R = random.Random(2026)

def add(lo, hi, n, mx=None):
    out, seen = [], set()
    while len(out) < n:
        a, b = R.randint(lo, hi), R.randint(lo, hi)
        if (a, b) in seen or (b, a) in seen or (mx and a + b > mx): continue
        seen.add((a, b)); out.append((f'{a} + {b} = ___', a + b))
    return out
def sub(lo, hi, n, small=1):
    out, seen = [], set()
    while len(out) < n:
        a, b = R.randint(lo, hi), R.randint(small, hi)
        if b >= a or (a, b) in seen: continue
        seen.add((a, b)); out.append((f'{a} − {b} = ___', a - b))
    return out
def mul(A, B, n):
    out, seen = [], set()
    while len(out) < n:
        a, b = R.choice(A), R.choice(B)
        if (a, b) in seen: continue
        seen.add((a, b)); out.append((f'{a} × {b} = ___', a * b))
    return out
def div(D, Q, n, rem=False):
    out, seen = [], set()
    while len(out) < n:
        d, q = R.choice(D), R.choice(Q); r = R.randint(1, d - 1) if rem else 0
        if (d, q) in seen: continue
        seen.add((d, q)); out.append((f'{d * q + r} ÷ {d} = ___', f'{q} remainder {r}' if rem else q))
    return out
def seq(rows): return [('  ,  '.join('___' if i in gaps else str(v) for i, v in enumerate(vals)), ', '.join(str(vals[i]) for i in gaps)) for vals, gaps in rows]
def cmp_(pairs): return [(f'{a} ___ {b}', '>' if a > b else '<' if a < b else '=') for a, b in pairs]
rng = lambda a, b, s=1: list(range(a, b, s))

C = {}
C['lkg'] = [
 dict(id='maths1', sub='Maths', t='Trace the numbers 1 to 5', blocks=[
  ('trace', 'Trace each number. Then write it yourself.', [('1', '🍎', 1), ('2', '🍌', 2), ('3', '⭐', 3), ('4', '🐟', 4), ('5', '🌸', 5)], {})]),
 dict(id='maths2', sub='Maths', t='Count and circle', blocks=[
  ('count', 'Count the pictures. Circle the right number.', [('🐱', 3), ('🎈', 5), ('🍎', 2), ('🚗', 4), ('☀️', 1), ('🦋', 6)], {'choose': 1, 'noans': 1})]),
 dict(id='english1', sub='English', t='Trace A to E', blocks=[
  ('trace', 'Say the letter and the word. Trace, then write.', [('A', '🍎', 'Apple'), ('B', '⚽', 'Ball'), ('C', '🐱', 'Cat'), ('D', '🐶', 'Dog'), ('E', '🥚', 'Egg')], {})]),
 dict(id='english2', sub='English', t='Match the letter to the picture', blocks=[
  ('match', 'Draw a line from each letter to the picture that starts with it.', [('A', '🍎'), ('B', '⚽'), ('C', '🐱'), ('D', '🐶'), ('F', '🐟'), ('G', '🍇')], {'big': 1})]),
 dict(id='shapes', sub='Shapes', t='Shapes and big or small', blocks=[
  ('shapes', 'Colour the circles red, the squares blue and the triangles yellow.', [], {}),
  ('bigger', 'Circle the BIG one in each box.', ['🐘', '🌳', '🏠'], {})]),
]
C['ukg'] = [
 dict(id='maths1', sub='Maths', t='Count and write', blocks=[
  ('count', 'Count the pictures. Write the number in the box.', [('🍓', 7), ('🐝', 9), ('🌸', 6), ('🥕', 10), ('🐢', 8)], {}),
  ('fill', 'Write the missing numbers.', seq([(rng(1, 8), [2, 5]), (rng(8, 15), [1, 4]), (rng(14, 21), [3, 6])]), {'cols': 1})]),
 dict(id='maths2', sub='Maths', t='After, before and between', blocks=[
  ('fill', 'What comes AFTER?', [(f'{n} ,  ___', n + 1) for n in (4, 9, 12, 16, 19, 7)], {'cols': 3}),
  ('fill', 'What comes BEFORE?', [(f'___ ,  {n}', n - 1) for n in (5, 10, 13, 18, 20, 8)], {'cols': 3}),
  ('fill', 'What comes BETWEEN?', [(f'{n} ,  ___ ,  {n + 2}', n + 1) for n in (3, 8, 11, 15, 17, 6)], {'cols': 3})]),
 dict(id='english1', sub='English', t='Write the first letter', blocks=[
  ('picword', 'Say the name of the picture. Write its first letter.', [('🐟', '_ish', 'f'), ('🐶', '_og', 'd'), ('🌳', '_ree', 't'), ('🐰', '_abbit', 'r'), ('☂️', '_mbrella', 'u'), ('🌙', '_oon', 'm'), ('🔑', '_ey', 'k'), ('🦁', '_ion', 'l')], {})]),
 dict(id='english2', sub='English', t='Find the middle letter', blocks=[
  ('picword', 'Write a, e, i, o or u to finish the word.', [('🐱', 'c_t', 'a'), ('🐶', 'd_g', 'o'), ('☀️', 's_n', 'u'), ('🐷', 'p_g', 'i'), ('🛏️', 'b_d', 'e'), ('📦', 'b_x', 'o'), ('🎩', 'h_t', 'a'), ('🚌', 'b_s', 'u')], {})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='अक्षर लिखो और मिलाओ', blocks=[
  ('trace', 'अक्षर पर पेंसिल फेरो। फिर खुद लिखो।', [('अ', '', ''), ('आ', '', ''), ('इ', '', ''), ('ई', '', '')], {'small': 1}),
  ('match', 'अक्षर को उसके चित्र से मिलाओ।', [('क', '🍌'), ('ब', '🚌'), ('म', '🐟'), ('ग', '🐄')], {'ans': {'🍌': 'केला', '🚌': 'बस', '🐟': 'मछली', '🐄': 'गाय'}})]),
]
C['class-1'] = [
 dict(id='maths1', sub='Maths', t='Add up to 20', blocks=[
  ('fill', 'Add.', add(1, 12, 12, 20), {'cols': 3}),
  ('fill', 'Solve the problems.', [('Riya has 6 pencils. She gets 5 more. How many pencils now? ___', 6 + 5), ('8 birds are on a tree. 7 more come. How many birds in all? ___', 8 + 7), ('There are 9 red balls and 4 blue balls. How many balls in all? ___', 9 + 4)], {'cols': 1, 'space': 34})]),
 dict(id='maths2', sub='Maths', t='Take away and compare', blocks=[
  ('fill', 'Subtract.', sub(6, 20, 12), {'cols': 3}),
  ('fill', 'Write >, < or =.', cmp_([(12, 9), (7, 17), (15, 15), (20, 11), (8, 10), (14, 13), (6, 16), (19, 19), (18, 12)]), {'cols': 3}),
  ('fill', 'Solve the problem.', [('Aman has 14 toffees. He gives 6 to his friends. How many are left? ___', 14 - 6)], {'cols': 1, 'space': 30})]),
 dict(id='english', sub='English', t='Words and opposites', blocks=[
  ('pick', 'Circle a or an.', [('___ apple', ['a', 'an'], 'an'), ('___ dog', ['a', 'an'], 'a'), ('___ egg', ['a', 'an'], 'an'), ('___ umbrella', ['a', 'an'], 'an'), ('___ book', ['a', 'an'], 'a'), ('___ orange', ['a', 'an'], 'an')], {'cols': 2}),
  ('fill', 'One and many. Write the word for many.', [('one cat, two ___', 'cats'), ('one ball, five ___', 'balls'), ('one bus, two ___', 'buses'), ('one box, three ___', 'boxes')], {'cols': 2}),
  ('match', 'Match the opposites.', [('big', 'small'), ('hot', 'cold'), ('up', 'down'), ('day', 'night'), ('happy', 'sad')], {})]),
 dict(id='evs', sub='EVS', t='Me and the world around me', blocks=[
  ('pick', 'Circle the LIVING thing in each row.', [('', ['chair', 'dog', 'ball'], 'dog'), ('', ['tree', 'stone', 'cup'], 'tree'), ('', ['car', 'book', 'fish'], 'fish'), ('', ['bird', 'bag', 'pen'], 'bird')], {'cols': 2}),
  ('fill', 'Write eyes, ears, nose, tongue or skin.', [('I see with my ___', 'eyes'), ('I hear with my ___', 'ears'), ('I smell with my ___', 'nose'), ('I taste with my ___', 'tongue'), ('I feel things with my ___', 'skin')], {'cols': 1}),
  ('match', 'Who helps us? Match.', [('Doctor', 'treats sick people'), ('Teacher', 'teaches in a school'), ('Farmer', 'grows our food'), ('Postman', 'brings letters')], {})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='शब्द पहचानो', blocks=[
  ('pick', 'चित्र देखो और सही शब्द पर गोला लगाओ।', [('🥭', ['आम', 'नल', 'घर'], 'आम'), ('🏠', ['फल', 'घर', 'जल'], 'घर'), ('🚌', ['बस', 'रस', 'दस'], 'बस'), ('🍌', ['केला', 'मेला', 'ठेला'], 'केला'), ('🐟', ['तितली', 'मछली', 'बिल्ली'], 'मछली'), ('🐄', ['गाय', 'चाय', 'राय'], 'गाय')], {'cols': 2, 'pic': 1}),
  ('match', 'उल्टे अर्थ वाले शब्द मिलाओ।', [('दिन', 'रात'), ('ऊपर', 'नीचे'), ('बड़ा', 'छोटा'), ('गरम', 'ठंडा'), ('अंदर', 'बाहर')], {})]),
]
C['class-2'] = [
 dict(id='maths1', sub='Maths', t='2-digit add and subtract', blocks=[
  ('fill', 'Add.', add(14, 58, 6, 99), {'cols': 3, 'space': 26}),
  ('fill', 'Subtract.', sub(40, 98, 6, 12), {'cols': 3, 'space': 26}),
  ('fill', 'Write the tens and ones.', [(f'{n} = ___ tens ___ ones', f'{n // 10} tens {n % 10} ones') for n in (47, 82, 60, 35, 91, 28)], {'cols': 2})]),
 dict(id='maths2', sub='Maths', t='Tables of 2, 3, 4, 5 and 10', blocks=[
  ('fill', 'Multiply.', mul([2, 3, 4, 5, 10], rng(2, 11), 15), {'cols': 3}),
  ('fill', 'Solve the problems.', [('A hand has 5 fingers. How many fingers on 4 hands? ___', 20), ('3 plates have 4 laddoos each. How many laddoos in all? ___', 12), ('A pen costs ₹10. What is the cost of 6 pens? ___', '₹60')], {'cols': 1, 'space': 34})]),
 dict(id='english', sub='English', t='Grammar practice', blocks=[
  ('pick', 'Circle the naming word (noun).', [('', ['run', 'table', 'jump'], 'table'), ('', ['boy', 'eat', 'sing'], 'boy'), ('', ['read', 'sleep', 'park'], 'park'), ('', ['write', 'Delhi', 'dance'], 'Delhi')], {'cols': 2}),
  ('fill', 'Write is, am or are.', [('I ___ in Class 2.', 'am'), ('She ___ my sister.', 'is'), ('They ___ playing.', 'are'), ('The sky ___ blue.', 'is'), ('We ___ friends.', 'are'), ('You ___ kind.', 'are')], {'cols': 2}),
  ('fill', 'Write the word for many.', [('one child, two ___', 'children'), ('one man, two ___', 'men'), ('one foot, two ___', 'feet'), ('one baby, two ___', 'babies')], {'cols': 2})]),
 dict(id='evs', sub='EVS', t='Food, water and travel', blocks=[
  ('fill', 'Fill in the blanks. Word box:  milk · boat · winter · boiled · traffic', [('We wear woollen clothes in ___', 'winter'), ('The cow gives us ___', 'milk'), ('A ___ moves on water.', 'boat'), ('We should drink clean or ___ water.', 'boiled'), ('Red, yellow and green are the ___ lights.', 'traffic')], {'cols': 1}),
  ('match', 'Match the animal to its home.', [('Bird', 'nest'), ('Bee', 'hive'), ('Dog', 'kennel'), ('Lion', 'den'), ('Horse', 'stable')], {}),
  ('pick', 'Where does it travel? Circle.', [('Aeroplane', ['land', 'water', 'air'], 'air'), ('Train', ['land', 'water', 'air'], 'land'), ('Ship', ['land', 'water', 'air'], 'water'), ('Bus', ['land', 'water', 'air'], 'land')], {'cols': 1})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='विलोम और वचन', blocks=[
  ('match', 'विलोम (उल्टे अर्थ वाले) शब्द मिलाओ।', [('सुबह', 'शाम'), ('सच', 'झूठ'), ('नया', 'पुराना'), ('आना', 'जाना'), ('हँसना', 'रोना')], {}),
  ('fill', 'एक से अनेक लिखो।', [('एक लड़का, दो ___', 'लड़के'), ('एक किताब, दो ___', 'किताबें'), ('एक घोड़ा, दो ___', 'घोड़े'), ('एक तितली, दो ___', 'तितलियाँ')], {'cols': 2}),
  ('pick', 'सही शब्द पर गोला लगाओ।', [('हम ___ से देखते हैं।', ['आँखों', 'कानों'], 'आँखों'), ('सूरज ___ में निकलता है।', ['रात', 'दिन'], 'दिन'), ('मछली ___ में रहती है।', ['पानी', 'पेड़'], 'पानी'), ('तोता ___ रंग का होता है।', ['हरे', 'नीले'], 'हरे')], {'cols': 1})]),
]
C['class-3'] = [
 dict(id='maths1', sub='Maths', t='3-digit sums and multiplication', blocks=[
  ('fill', 'Add.', add(125, 480, 6, 999), {'cols': 3, 'space': 36}),
  ('fill', 'Subtract.', sub(400, 950, 6, 115), {'cols': 3, 'space': 36}),
  ('fill', 'Multiply.', mul(rng(12, 49), rng(3, 10), 6), {'cols': 3, 'space': 36})]),
 dict(id='maths2', sub='Maths', t='Division, time and money', blocks=[
  ('fill', 'Divide.', div(rng(2, 10), rng(3, 11), 9), {'cols': 3}),
  ('fill', 'Fill in the blanks.', [('1 hour = ___ minutes', 60), ('1 day = ___ hours', 24), ('1 week = ___ days', 7), ('1 metre = ___ centimetres', 100), ('1 kilogram = ___ grams', 1000), ('1 rupee = ___ paise', 100)], {'cols': 2}),
  ('fill', 'Solve the problems.', [('48 mangoes are packed equally in 6 boxes. How many in each box? ___', 48 // 6), ('A book costs ₹85. Meena pays ₹100. How much money does she get back? ___', '₹%d' % (100 - 85)), ('A film starts at 4:00 and lasts 2 hours. When does it end? ___', '6:00')], {'cols': 1, 'space': 34})]),
 dict(id='english', sub='English', t='Grammar practice', blocks=[
  ('fill', 'Write the past tense.', [('go → ___', 'went'), ('eat → ___', 'ate'), ('play → ___', 'played'), ('see → ___', 'saw'), ('write → ___', 'wrote'), ('run → ___', 'ran')], {'cols': 3}),
  ('pick', 'Circle the describing word (adjective).', [('The tall man sat down.', ['tall', 'man', 'sat'], 'tall'), ('She has a red bag.', ['has', 'red', 'bag'], 'red'), ('The soup is hot.', ['soup', 'is', 'hot'], 'hot'), ('I saw a tiny ant.', ['saw', 'tiny', 'ant'], 'tiny')], {'cols': 1}),
  ('fill', 'Write he, she, it or they in place of the underlined word.', [('<u>Ravi</u> is reading. ___ is reading.', 'He'), ('<u>My mother</u> is kind. ___ is kind.', 'She'), ('<u>The boys</u> are running. ___ are running.', 'They'), ('<u>The table</u> is old. ___ is old.', 'It')], {'cols': 1})]),
 dict(id='evs', sub='EVS', t='Plants, animals and Earth', blocks=[
  ('match', 'Match the part of the plant to its work.', [('Root', 'takes in water from the soil'), ('Leaf', 'makes food'), ('Stem', 'holds the plant up'), ('Seed', 'grows into a new plant')], {}),
  ('pick', 'What does it eat? Circle.', [('Cow', ['plants', 'animals', 'both'], 'plants'), ('Lion', ['plants', 'animals', 'both'], 'animals'), ('Bear', ['plants', 'animals', 'both'], 'both'), ('Crow', ['plants', 'animals', 'both'], 'both')], {'cols': 1}),
  ('fill', 'Fill in the blanks. Word box:  Moon · gills · star · east · three', [('The Sun is a ___', 'star'), ('Fish breathe through ___', 'gills'), ('The Sun rises in the ___', 'east'), ('The ___ moves around the Earth.', 'Moon'), ('Water has ___ forms: ice, water and water vapour.', 'three')], {'cols': 1})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='व्याकरण अभ्यास', blocks=[
  ('pick', 'संज्ञा शब्द पर गोला लगाओ।', [('', ['दौड़ो', 'किताब', 'सुंदर'], 'किताब'), ('', ['दिल्ली', 'बोलो', 'मीठा'], 'दिल्ली'), ('', ['हँसो', 'लंबा', 'मोहन'], 'मोहन'), ('', ['नदी', 'तेज़', 'बैठो'], 'नदी')], {'cols': 1}),
  ('match', 'समान अर्थ वाले शब्द मिलाओ।', [('जल', 'पानी'), ('सूर्य', 'सूरज'), ('पुष्प', 'फूल'), ('मित्र', 'दोस्त'), ('वृक्ष', 'पेड़')], {}),
  ('fill', 'विलोम शब्द लिखो।', [('मित्र × ___', 'शत्रु'), ('लंबा × ___', 'छोटा'), ('अमीर × ___', 'गरीब'), ('उजाला × ___', 'अँधेरा'), ('जीत × ___', 'हार'), ('आसान × ___', 'कठिन')], {'cols': 2})]),
]
from fractions import Fraction as F
from math import gcd
from decimal import Decimal as D
C['class-4'] = [
 dict(id='maths1', sub='Maths', t='Multiply and divide', blocks=[
  ('fill', 'Multiply.', mul(rng(23, 89), rng(12, 39), 6), {'cols': 3, 'space': 66}),
  ('fill', 'Divide. Write the quotient and the remainder.', div(rng(3, 10), rng(23, 88), 6, True), {'cols': 3, 'space': 60}),
  ('fill', 'Write the place value of the underlined digit.', [('4<u>7</u>,385 → ___', '7000'), ('<u>6</u>2,140 → ___', '60000'), ('18,<u>9</u>04 → ___', '900')], {'cols': 3})]),
 dict(id='maths2', sub='Maths', t='Fractions, factors and perimeter', blocks=[
  ('fill', 'Add or subtract the fractions.', [(f'{a}/{d} {s} {b}/{d} = ___', f'{a + b if s == "+" else a - b}/{d}') for a, b, d, s in ((2, 3, 7, '+'), (7, 2, 9, '−'), (4, 3, 11, '+'), (7, 4, 8, '−'), (1, 3, 5, '+'), (9, 2, 10, '−'))], {'cols': 3}),
  ('fill', 'Write all the factors.', [(f'{n} : ____', ', '.join(str(i) for i in range(1, n + 1) if n % i == 0)) for n in (12, 18, 20, 24)], {'cols': 1}),
  ('fill', 'Solve the problems.', [('A garden is 15 m long and 8 m wide. What is its perimeter? ___', f'{2 * (15 + 8)} m'), ('A square has a side of 9 cm. What is its perimeter? ___', f'{4 * 9} cm'), ('A shop sells 125 pens a day. How many pens in 14 days? ___', 125 * 14)], {'cols': 1, 'space': 46})]),
 dict(id='english', sub='English', t='Grammar practice', blocks=[
  ('pick', 'Circle the right word.', [('The ___ is very hot today.', ['sun', 'son'], 'sun'), ('I can ___ the bell.', ['here', 'hear'], 'hear'), ('They lost ___ ball.', ['their', 'there'], 'their'), ('We ___ with a pen.', ['right', 'write'], 'write')], {'cols': 1}),
  ('fill', 'Change the word in brackets to make an adverb.', [('The tortoise walks ___ (slow).', 'slowly'), ('She sang ___ (sweet).', 'sweetly'), ('He spoke ___ (loud).', 'loudly'), ('They waited ___ (quiet).', 'quietly')], {'cols': 1}),
  ('fill', 'Fill in the missing word, like good, better, best.', [('tall, taller, ___', 'tallest'), ('big, ___ , biggest', 'bigger'), ('bad, worse, ___', 'worst'), ('happy, ___ , happiest', 'happier')], {'cols': 2})]),
 dict(id='evs', sub='EVS and GK', t='India and our world', blocks=[
  ('match', 'Match the state to its capital.', [('Rajasthan', 'Jaipur'), ('Karnataka', 'Bengaluru'), ('West Bengal', 'Kolkata'), ('Bihar', 'Patna'), ('Gujarat', 'Gandhinagar')], {}),
  ('fill', 'Write the national symbol of India.', [('National animal: ___', 'Tiger'), ('National bird: ___', 'Peacock'), ('National flower: ___', 'Lotus'), ('National tree: ___', 'Banyan')], {'cols': 2}),
  ('pick', 'Circle the right answer.', [('Plants make food with the help of', ['sunlight', 'moonlight', 'wind'], 'sunlight'), ('We breathe in', ['oxygen', 'smoke', 'steam'], 'oxygen'), ('The number of permanent teeth in an adult is', ['20', '28', '32'], '32'), ('Water changes to ice when it is', ['heated', 'frozen', 'stirred'], 'frozen')], {'cols': 1})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='व्याकरण अभ्यास', blocks=[
  ('pick', 'सर्वनाम शब्द पर गोला लगाओ।', [('वह बाज़ार गया।', ['वह', 'बाज़ार', 'गया'], 'वह'), ('मैं रोज़ पढ़ता हूँ।', ['मैं', 'रोज़', 'पढ़ता'], 'मैं'), ('आज हम खेलेंगे।', ['आज', 'हम', 'खेलेंगे'], 'हम')], {'cols': 1}),
  ('fill', 'लिंग बदलो।', [('राजा → ___', 'रानी'), ('शेर → ___', 'शेरनी'), ('दादा → ___', 'दादी'), ('लेखक → ___', 'लेखिका'), ('मोर → ___', 'मोरनी'), ('छात्र → ___', 'छात्रा')], {'cols': 2}),
  ('match', 'मुहावरे को उसके अर्थ से मिलाओ।', [('आँखों का तारा', 'बहुत प्यारा'), ('नौ दो ग्यारह होना', 'भाग जाना'), ('कान भरना', 'चुगली करना'), ('अंगूठा दिखाना', 'साफ़ मना करना')], {})]),
]
lcm = lambda a, b: a * b // gcd(a, b)
C['class-5'] = [
 dict(id='maths1', sub='Maths', t='Decimals, HCF and LCM', blocks=[
  ('fill', 'Add or subtract.', [(f'{a} {s} {b} = ___', str(D(a) + D(b) if s == '+' else D(a) - D(b))) for a, b, s in (('4.35', '2.48', '+'), ('12.6', '7.85', '+'), ('9.04', '3.27', '−'), ('15.5', '6.75', '−'), ('0.88', '1.36', '+'), ('20.1', '8.64', '−'))], {'cols': 2, 'space': 34}),
  ('fill', 'Find the HCF.', [(f'{a} and {b} : ___', gcd(a, b)) for a, b in ((12, 18), (24, 36), (15, 40), (28, 42))], {'cols': 2, 'space': 34}),
  ('fill', 'Find the LCM.', [(f'{a} and {b} : ___', lcm(a, b)) for a, b in ((4, 6), (8, 12), (9, 15), (10, 25))], {'cols': 2, 'space': 34})]),
 dict(id='maths2', sub='Maths', t='Fractions, percent and area', blocks=[
  ('fill', 'Add or subtract. Write in the simplest form.', [(f'{a[0]}/{a[1]} {s} {b[0]}/{b[1]} = ___', str(F(*a) + F(*b) if s == '+' else F(*a) - F(*b))) for a, b, s in (((1, 2), (1, 4), '+'), ((2, 3), (1, 6), '−'), ((3, 10), (1, 5), '+'), ((3, 4), (1, 3), '−'), ((1, 6), (1, 2), '+'), ((4, 5), (1, 2), '−'))], {'cols': 3, 'space': 30}),
  ('fill', 'Find the value.', [(f'{p}% of {n} = ___', p * n // 100) for p, n in ((10, 250), (50, 86), (25, 200), (20, 45))], {'cols': 2}),
  ('fill', 'Solve the problems.', [('A room is 12 m long and 7 m wide. What is its area? ___', f'{12 * 7} square m'), ('Marks in 4 tests are 18, 15, 20 and 19. What is the average? ___', (18 + 15 + 20 + 19) // 4), ('A shirt costs ₹400 and there is 10% off. What is the new price? ___', '₹%d' % (400 - 40))], {'cols': 1, 'space': 44})]),
 dict(id='english', sub='English', t='Grammar practice', blocks=[
  ('fill', 'Join with and, but, because or or.', [('I was late ___ I missed the bus.', 'because'), ('She is small ___ very strong.', 'but'), ('Do you want tea ___ milk?', 'or'), ('He bought a pen ___ a book.', 'and')], {'cols': 1}),
  ('pick', 'Circle the right preposition.', [('The cat is hiding ___ the bed.', ['under', 'at', 'of'], 'under'), ('School starts ___ 8 o’clock.', ['on', 'at', 'in'], 'at'), ('My birthday is ___ March.', ['at', 'on', 'in'], 'in'), ('We play cricket ___ Sunday.', ['on', 'at', 'into'], 'on')], {'cols': 1}),
  ('fill', 'Make the opposite with un, dis or im.', [('happy → ___', 'unhappy'), ('possible → ___', 'impossible'), ('agree → ___', 'disagree'), ('polite → ___', 'impolite'), ('honest → ___', 'dishonest'), ('kind → ___', 'unkind')], {'cols': 3})]),
 dict(id='science', sub='Science', t='Space, body and matter', blocks=[
  ('match', 'Match.', [('Heart', 'pumps blood'), ('Lungs', 'help us breathe'), ('Brain', 'controls the body'), ('Stomach', 'digests food'), ('Bones', 'give the body its shape')], {}),
  ('fill', 'Write solid, liquid or gas.', [('Ice ___', 'solid'), ('Milk ___', 'liquid'), ('Oxygen ___', 'gas'), ('Stone ___', 'solid'), ('Oil ___', 'liquid'), ('Steam ___', 'gas')], {'cols': 3}),
  ('pick', 'Circle the right answer.', [('The largest planet is', ['Earth', 'Jupiter', 'Mars'], 'Jupiter'), ('The planet nearest to the Sun is', ['Mercury', 'Venus', 'Saturn'], 'Mercury'), ('The Earth goes around the Sun in', ['24 hours', '30 days', '365 days'], '365 days'), ('Liquid changing into gas is called', ['melting', 'evaporation', 'freezing'], 'evaporation')], {'cols': 1})]),
 dict(id='hindi', sub='हिंदी', lang='hi', t='व्याकरण अभ्यास', blocks=[
  ('pick', 'विशेषण शब्द पर गोला लगाओ।', [('आम बहुत मीठा है।', ['आम', 'मीठा', 'है'], 'मीठा'), ('मेरे पास पाँच कलम हैं।', ['पास', 'पाँच', 'कलम'], 'पाँच'), ('वह एक ऊँचा पहाड़ है।', ['ऊँचा', 'पहाड़', 'है'], 'ऊँचा')], {'cols': 1}),
  ('pick', 'वाक्य का काल पहचानो।', [('मैं कल दिल्ली गया था।', ['भूतकाल', 'वर्तमान काल', 'भविष्य काल'], 'भूतकाल'), ('वह खाना खा रही है।', ['भूतकाल', 'वर्तमान काल', 'भविष्य काल'], 'वर्तमान काल'), ('हम कल मेला देखेंगे।', ['भूतकाल', 'वर्तमान काल', 'भविष्य काल'], 'भविष्य काल')], {'cols': 1}),
  ('fill', 'अनेक शब्दों के लिए एक शब्द लिखो।', [('जो पढ़ाता है: ___', 'शिक्षक'), ('जो खेती करता है: ___', 'किसान'), ('जो कपड़े सिलता है: ___', 'दर्ज़ी'), ('जो चित्र बनाता है: ___', 'चित्रकार')], {'cols': 2})]),
]
NAMES = {'lkg': ('LKG', '3–4'), 'ukg': ('UKG', '4–5'), 'class-1': ('Class 1', '5–6'), 'class-2': ('Class 2', '6–7'), 'class-3': ('Class 3', '7–8'), 'class-4': ('Class 4', '8–9'), 'class-5': ('Class 5', '9–10')}

# the other subjects of each class (same subjects as the app's Syllabus)
C['lkg'] += [
 dict(id='hindi', sub='हिंदी', lang='hi', t='स्वर लिखो', blocks=[
  ('trace', 'चित्र का नाम बोलो। अक्षर पर पेंसिल फेरो, फिर खुद लिखो।', [('आ', '🥭', 'आम'), ('उ', '🦉', 'उल्लू'), ('ऊ', '🧶', 'ऊन'), ('ऐ', '👓', 'ऐनक'), ('अं', '🍇', 'अंगूर')], {})]),
 dict(id='world', sub='My World', t='What goes together?', blocks=[
  ('match', 'Draw a line between the two pictures that go together.', [('🐰', '🥕'), ('🐒', '🍌'), ('🐝', '🌸'), ('🌧️', '☂️'), ('✏️', '📓'), ('🔑', '🔒')], {'big': 1})]),
]
C['ukg'] += [
 dict(id='world', sub='My World', t='My body and good habits', blocks=[
  ('match', 'What does it help us do? Match.', [('👁️', 'see'), ('👂', 'hear'), ('👃', 'smell'), ('👅', 'taste'), ('✋', 'touch')], {'ans': {}}),
  ('pick', 'Is it a good habit? Circle Yes or No.', [('I wash my hands before I eat.', ['Yes', 'No'], 'Yes'), ('I throw paper on the road.', ['Yes', 'No'], 'No'), ('I brush my teeth.', ['Yes', 'No'], 'Yes'), ('I play with fire.', ['Yes', 'No'], 'No')], {'cols': 1})]),
]
C['class-1'] += [
 dict(id='computer', sub='Computer', t='Meet the computer', blocks=[
  ('match', 'Match the part to its work.', [('Monitor', 'shows pictures'), ('Keyboard', 'we type with it'), ('Mouse', 'we point and click'), ('Speakers', 'we hear sound'), ('CPU', 'brain of the computer')], {}),
  ('fill', 'Fill in the blanks. Word box:  space bar · fan · fridge · draw', [('A ___ keeps food cold.', 'fridge'), ('A ___ gives us air.', 'fan'), ('The longest key is the ___', 'space bar'), ('We can ___ pictures on a computer.', 'draw')], {'cols': 1}),
  ('pick', 'Good for the computer? Circle Yes or No.', [('Keep it clean.', ['Yes', 'No'], 'Yes'), ('Spill water on it.', ['Yes', 'No'], 'No'), ('Press keys gently.', ['Yes', 'No'], 'Yes'), ('Pull the wires.', ['Yes', 'No'], 'No')], {'cols': 2})]),
]
C['class-2'] += [
 dict(id='science', sub='Science', t='Living things, light and force', blocks=[
  ('pick', 'Circle the LIVING thing in each row.', [('', ['stone', 'ant', 'chair'], 'ant'), ('', ['tree', 'bus', 'book'], 'tree'), ('', ['ball', 'cup', 'fish'], 'fish'), ('', ['hen', 'clock', 'shoe'], 'hen')], {'cols': 2}),
  ('match', 'Match the animal to its baby.', [('Dog', 'puppy'), ('Cat', 'kitten'), ('Cow', 'calf'), ('Hen', 'chick'), ('Lion', 'cub')], {}),
  ('fill', 'Fill in the blanks. Word box:  shadow · roots · force · melts · Sun', [('___ take in water from the soil.', 'Roots'), ('Ice ___ when it gets warm.', 'melts'), ('A push or a pull is a ___', 'force'), ('When light is blocked we see a ___', 'shadow'), ('The ___ gives us heat and light.', 'Sun')], {'cols': 1})]),
 dict(id='computer', sub='Computer', t='Using a computer', blocks=[
  ('pick', 'Input or output? Circle.', [('Keyboard', ['input', 'output'], 'input'), ('Printer', ['input', 'output'], 'output'), ('Mouse', ['input', 'output'], 'input'), ('Speakers', ['input', 'output'], 'output')], {'cols': 2}),
  ('match', 'Match the key to its work.', [('Enter', 'starts a new line'), ('Space bar', 'leaves a space'), ('Backspace', 'rubs out a letter'), ('Caps Lock', 'types CAPITAL letters')], {}),
  ('fill', 'Fill in the blanks. Word box:  Paint · desktop · icons · fast', [('A computer works very ___', 'fast'), ('The first screen we see is the ___', 'desktop'), ('Small pictures on it are called ___', 'icons'), ('We draw on a computer with ___', 'Paint')], {'cols': 1})]),
]
C['class-3'] += [
 dict(id='computer', sub='Computer', t='Hardware and software', blocks=[
  ('pick', 'Hardware or software? Circle.', [('Mouse', ['hardware', 'software'], 'hardware'), ('Paint', ['hardware', 'software'], 'software'), ('Monitor', ['hardware', 'software'], 'hardware'), ('Windows', ['hardware', 'software'], 'software')], {'cols': 1}),
  ('match', 'Match the program to its use.', [('Paint', 'drawing'), ('Word', 'typing a letter'), ('Web browser', 'opening websites'), ('Scratch', 'coding with blocks')], {}),
  ('fill', 'Write 1 to 4 to put the steps of making lemonade in order.', [('___ Stir it well.', '3'), ('___ Take a glass of water.', '1'), ('___ Drink it.', '4'), ('___ Add lemon juice, sugar and salt.', '2')], {'cols': 1}),
  ('pick', 'Is it safe online? Circle Yes or No.', [('Tell a stranger your address.', ['Yes', 'No'], 'No'), ('Keep your password secret.', ['Yes', 'No'], 'Yes')], {'cols': 1})]),
]
C['class-4'] += [
 dict(id='science', sub='Science', t='Plants, animals, force and matter', blocks=[
  ('match', 'Match the word to its meaning.', [('Photosynthesis', 'plants making food'), ('Friction', 'slows things that rub'), ('Gravity', 'pulls things down'), ('Herbivore', 'eats only plants'), ('Evaporation', 'water turns to vapour')], {}),
  ('fill', 'Fill in the blanks.  Word box:  heart · gills · 100 · tadpole · lungs', [('Fish breathe through ___', 'gills'), ('A young frog is called a ___', 'tadpole'), ('The ___ pumps blood to the whole body.', 'heart'), ('We breathe with two ___', 'lungs'), ('Water boils at ___ °C.', '100')], {'cols': 1}),
  ('pick', 'Does it dissolve in water? Circle.', [('Salt', ['Yes', 'No'], 'Yes'), ('Sand', ['Yes', 'No'], 'No'), ('Sugar', ['Yes', 'No'], 'Yes'), ('Oil', ['Yes', 'No'], 'No')], {'cols': 2})]),
 dict(id='computer', sub='Computer', t='Files, shortcuts and safety', blocks=[
  ('match', 'Match the shortcut to its work.', [('Ctrl + C', 'copy'), ('Ctrl + V', 'paste'), ('Ctrl + Z', 'undo'), ('Ctrl + B', 'bold'), ('Ctrl + S', 'save')], {}),
  ('fill', 'Fill in the blanks. Word box:  Recycle Bin · folder · hardware · 8', [('Parts of a computer we can touch are ___', 'hardware'), ('A ___ keeps our files together.', 'folder'), ('Deleted files go to the ___', 'Recycle Bin'), ('1 byte = ___ bits', '8')], {'cols': 1}),
  ('pick', 'Circle the safe choice.', [('A stranger asks for your photo online.', ['send it', 'tell a parent'], 'tell a parent'), ('Your password', ['keep it secret', 'share it'], 'keep it secret'), ('A pop-up says you won a prize.', ['close it', 'click it'], 'close it')], {'cols': 1})]),
]
C['class-5'] += [
 dict(id='evs', sub='EVS and GK', t='Our country and our world', blocks=[
  ('match', 'Who or what is it? Match.', [('Prime Minister', 'heads the country’s government'), ('Chief Minister', 'heads a state’s government'), ('Panchayat', 'looks after a village'), ('Constitution', 'rules and rights of India')], {}),
  ('pick', 'Circle the right answer.', [('The largest continent is', ['Africa', 'Asia', 'Europe'], 'Asia'), ('The largest ocean is the', ['Pacific', 'Indian', 'Arctic'], 'Pacific'), ('0° latitude is the', ['Equator', 'North Pole'], 'Equator'), ('People in India can vote at', ['16', '18', '21'], '18')], {'cols': 1}),
  ('fill', 'Fill in the blanks. Word box:  drought · Agra · recycle · higher', [('The Taj Mahal is in ___', 'Agra'), ('In a flood, move to ___ ground.', 'higher'), ('A long time without rain is a ___', 'drought'), ('Reduce, reuse and ___', 'recycle')], {'cols': 1})]),
 dict(id='computer', sub='Computer', t='Spreadsheets, coding and safety', blocks=[
  ('fill', 'This is a spreadsheet:  A1 = 5,  A2 = 7,  A3 = 8.  What will each formula show?', [('=A1+A2  →  ___', 5 + 7), ('=A3−A1  →  ___', 8 - 5), ('=A1*A2  →  ___', 5 * 7), ('=SUM(A1:A3)  →  ___', 5 + 7 + 8)], {'cols': 2}),
  ('match', 'Match the word to its meaning.', [('Loop', 'repeats steps'), ('Algorithm', 'steps in order'), ('Browser', 'opens websites'), ('Abacus', 'old counting tool'), ('Email', 'a message sent online')], {}),
  ('pick', 'True or false? Circle.', [('A strong password has letters, numbers and signs.', ['True', 'False'], 'True'), ('Everything on the internet is true.', ['True', 'False'], 'False'), ('A formula in a spreadsheet starts with =', ['True', 'False'], 'True'), ('AI can make mistakes.', ['True', 'False'], 'True')], {'cols': 1})]),
]
C['class-4'] += [
 dict(id='social', sub='Social Studies', t='The land and people of India', blocks=[
  ('match', 'Match the place to what it is known for.', [('Himalayas', 'snow and glaciers'), ('Northern plains', 'flat, fertile land'), ('Thar', 'sand dunes'), ('Deccan plateau', 'black soil and cotton'), ('Lakshadweep', 'coral islands')], {}),
  ('fill', 'Fill in the blanks. Word box:  Asia · dam · June · mayor · wheat', [('India is in the continent of ___', 'Asia'), ('The south-west monsoon starts in ___', 'June'), ('A ___ stores river water.', 'dam'), ('A rabi crop grown in winter is ___', 'wheat'), ('The ___ leads a big city’s local government.', 'mayor')], {'cols': 1}),
  ('pick', 'Right or duty? Circle.', [('Going to school', ['right', 'duty'], 'right'), ('Not littering', ['right', 'duty'], 'duty'), ('Being treated equally', ['right', 'duty'], 'right'), ('Respecting the flag', ['right', 'duty'], 'duty')], {'cols': 1})]),
]
C['class-5'] += [
 dict(id='social', sub='Social Studies', t='Our world and our freedom', blocks=[
  ('match', 'Match the place to what it is known for.', [('Greenland', 'ice sheet'), ('Saudi Arabia', 'desert and oil'), ('DR Congo', 'rainforest'), ('Prairies', 'wheat farms')], {}),
  ('fill', 'Write 1 to 5 to put the events in order.', [('___ Dandi March', '4'), ('___ Battle of Plassey', '1'), ('___ India becomes free', '5'), ('___ The great revolt begins at Meerut', '2'), ('___ Indian National Congress is formed', '3')], {'cols': 1}),
  ('pick', 'Circle the right answer.', [('The hottest zone is the', ['torrid', 'temperate', 'frigid'], 'torrid'), ('Laws are made by the', ['courts', 'Parliament'], 'Parliament'), ('It works for children:', ['UNICEF', 'WHO', 'FAO'], 'UNICEF'), ('Republic Day is on', ['15 August', '26 January'], '26 January')], {'cols': 1})]),
]
# Science and Social Studies for the younger classes
C['lkg'] += [
 dict(id='science', sub='Science', t='Alive or not alive', blocks=[
  ('pick', 'Circle the one that is ALIVE in each row.', [('', ['⚽', '🐕', '🪑'], '🐕'), ('', ['🌳', '🚗', '🥄'], '🌳'), ('', ['📕', '🔑', '🐟'], '🐟'), ('', ['🐦', '🎩', '📦'], '🐦'), ('', ['🪨', '🐄', '🚌'], '🐄'), ('', ['✏️', '🧸', '🦋'], '🦋')], {'cols': 1, 'noans': 1})]),
 dict(id='social', sub='Social Studies', t='People who help us', blocks=[
  ('match', 'Draw a line from each helper to what they use.', [('👩‍⚕️', '🩺'), ('👩‍🚒', '🚒'), ('👨‍🌾', '🚜'), ('👩‍🏫', '📕'), ('🧑‍🍳', '🍳'), ('🧑‍✈️', '✈️')], {'big': 1})]),
]
C['ukg'] += [
 dict(id='science', sub='Science', t='Animal homes, light and materials', blocks=[
  ('match', 'Where does it live? Match.', [('🐦', 'nest'), ('🐝', 'hive'), ('🐟', 'water'), ('🦁', 'den')], {'ans': {}}),
  ('pick', 'Does it give light? Circle Yes or No.', [('☀️', ['Yes', 'No'], 'Yes'), ('🪑', ['Yes', 'No'], 'No'), ('🕯️', ['Yes', 'No'], 'Yes'), ('🍎', ['Yes', 'No'], 'No')], {'cols': 2}),
  ('pick', 'What is it made of? Circle.', [('📕', ['paper', 'glass'], 'paper'), ('🔑', ['cloth', 'metal'], 'metal'), ('👕', ['cloth', 'wood'], 'cloth'), ('🪟', ['wool', 'glass'], 'glass')], {'cols': 2})]),
 dict(id='social', sub='Social Studies', t='Places, travel and needs', blocks=[
  ('match', 'Where do we find it? Match.', [('👩‍⚕️', 'hospital'), ('✉️', 'post office'), ('👩‍🏫', 'school'), ('🥕', 'market')], {'ans': {}}),
  ('pick', 'Does it go on the road, on water or in the air? Circle.', [('🚌', ['road', 'water', 'air'], 'road'), ('⛵', ['road', 'water', 'air'], 'water'), ('✈️', ['road', 'water', 'air'], 'air'), ('🚲', ['road', 'water', 'air'], 'road')], {'cols': 1}),
  ('pick', 'Is it a need or a want? Circle.', [('💧', ['need', 'want'], 'need'), ('🎈', ['need', 'want'], 'want'), ('🍚', ['need', 'want'], 'need'), ('🍭', ['need', 'want'], 'want')], {'cols': 2})]),
]
C['class-1'] += [
 dict(id='science', sub='Science', t='Plants, solids, liquids and magnets', blocks=[
  ('match', 'Which part of the plant do we eat? Match.', [('Carrot', 'root'), ('Spinach', 'leaf'), ('Apple', 'fruit'), ('Rice', 'seed')], {}),
  ('pick', 'Solid or liquid? Circle.', [('Milk', ['solid', 'liquid'], 'liquid'), ('Stone', ['solid', 'liquid'], 'solid'), ('Ice', ['solid', 'liquid'], 'solid'), ('Juice', ['solid', 'liquid'], 'liquid')], {'cols': 2}),
  ('fill', 'Fill in the blanks. Word box:  iron · east · shadow · sinks · sour', [('A lemon tastes ___', 'sour'), ('A stone ___ in water.', 'sinks'), ('A magnet pulls things made of ___', 'iron'), ('The Sun rises in the ___', 'east'), ('When light is blocked we see a ___', 'shadow')], {'cols': 1})]),
 dict(id='social', sub='Social Studies', t='Family, work and our country', blocks=[
  ('match', 'Who does this work? Match.', [('Tailor', 'stitches clothes'), ('Plumber', 'mends taps'), ('Carpenter', 'makes furniture'), ('Mason', 'builds walls')], {}),
  ('fill', 'Fill in the blanks. Word box:  grandmother · zebra · New Delhi · tiger · August', [('My father’s mother is my ___', 'grandmother'), ('We cross the road at the ___ crossing.', 'zebra'), ('The capital of India is ___', 'New Delhi'), ('Our national animal is the ___', 'tiger'), ('Independence Day is on 15 ___', 'August')], {'cols': 1}),
  ('pick', 'Is it safe? Circle Yes or No.', [('Wear a helmet on a scooter.', ['Yes', 'No'], 'Yes'), ('Play on the road.', ['Yes', 'No'], 'No'), ('Stop at the red light.', ['Yes', 'No'], 'Yes')], {'cols': 1})]),
]
C['class-2'] += [
 dict(id='social', sub='Social Studies', t='Maps, land and our India', blocks=[
  ('match', 'Match the word to its meaning.', [('Island', 'water all around it'), ('Desert', 'very dry land'), ('Plain', 'flat land'), ('Mountain', 'very high land'), ('Globe', 'model of the Earth')], {}),
  ('fill', 'Fill in the blanks. Word box:  north · 28 · 112 · fire · 1947', [('On most maps, the top is ___', 'north'), ('The emergency number in India is ___', '112'), ('India has ___ states.', '28'), ('India became free in the year ___', '1947'), ('Early people used ___ to keep warm and cook food.', 'fire')], {'cols': 1}),
  ('pick', 'Village or city? Where do we see more of it? Circle.', [('Fields', ['village', 'city'], 'village'), ('Tall towers', ['village', 'city'], 'city'), ('Metro trains', ['village', 'city'], 'city'), ('Ponds', ['village', 'city'], 'village')], {'cols': 2})]),
]
C['class-3'] += [
 dict(id='science', sub='Science', t='Body, food and matter', blocks=[
  ('match', 'Match the part of the body to its work.', [('Brain', 'thinks'), ('Heart', 'pumps blood'), ('Lungs', 'take in air'), ('Stomach', 'breaks down food'), ('Skeleton', 'gives shape')], {}),
  ('pick', 'Solid, liquid or gas? Circle.', [('Brick', ['solid', 'liquid', 'gas'], 'solid'), ('Milk', ['solid', 'liquid', 'gas'], 'liquid'), ('Air', ['solid', 'liquid', 'gas'], 'gas'), ('Oil', ['solid', 'liquid', 'gas'], 'liquid')], {'cols': 1}),
  ('fill', 'Fill in the blanks. Word box:  vibrate · lever · eight · herbivore · protein', [('An animal that eats only plants is a ___', 'herbivore'), ('Dal, milk and eggs have ___', 'protein'), ('A seesaw is a ___', 'lever'), ('Sound is made when things ___', 'vibrate'), ('There are ___ planets.', 'eight')], {'cols': 1})]),
 dict(id='social', sub='Social Studies', t='Our Earth and our India', blocks=[
  ('match', 'Match the city to its famous place.', [('Delhi', 'India Gate'), ('Mumbai', 'Gateway of India'), ('Kolkata', 'Howrah Bridge'), ('Chennai', 'Marina Beach'), ('Agra', 'Taj Mahal')], {}),
  ('fill', 'Fill in the blanks. Word box:  Asia · atlas · Pacific · Rajasthan · sarpanch', [('The largest continent is ___', 'Asia'), ('The largest ocean is the ___ Ocean.', 'Pacific'), ('A book of maps is an ___', 'atlas'), ('The largest state of India by area is ___', 'Rajasthan'), ('The head of a Gram Panchayat is the ___', 'sarpanch')], {'cols': 1}),
  ('pick', 'Does it reach one person or many people at once? Circle.', [('Phone call', ['one', 'many'], 'one'), ('Newspaper', ['one', 'many'], 'many'), ('Letter', ['one', 'many'], 'one'), ('Radio', ['one', 'many'], 'many')], {'cols': 2})]),
]

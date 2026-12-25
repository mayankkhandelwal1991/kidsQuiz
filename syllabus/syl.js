/* ============================================================
   SYLLABUS — the child's school books, chapter by chapter.
   Class → subjects (SUBJECTS below) → chapters → at least 3 exercises each,
   plus "unit mix" tests that take questions from several chapters.
   A subject's chapters live in syllabus/data/c<class>-<subject>.js, loaded only
   when it is opened; that file calls SYL.book({...}):
     { cls: 3, id: 'maths', ch: [ { n: 1, t: 'Numbers up to 10000', ex: [ EX, EX, EX ] } ],
       units: [ { t: 'Unit Test 1', s: 'Chapters 1–6', from: [1,2,3,4,5,6], n: 12 } ] }
   lf: the subject's lessons file (learn.js has its format: cards, solved examples, ways, games, home activities).
   A chapter can have kind: 'Poem' (shown instead of "Chapter n") and lbl: the badge (default n).
   EX = { t: 'Place value', q: [ ITEM… ], keep: 1 (questions in this order, e.g. a story) }   or   { t: …, g: function () { return ITEM; }, n: 8 }
   ITEM = [question, right answer, wrong, wrong, …]   (the choices are shuffled)
        or { q, a, w: [wrong…], tip, h: 1 (q is HTML), hc: 1 (choices are HTML) }
   Progress: kq_syl = { "3/maths/4/1": stars } (per child: profiles.js swaps kq_ keys).
   Wrong answers go to kq_mistakes, so "Fix my mistakes" brings them back.
   ============================================================ */
(function () {
  'use strict';
  if (window.SYL) return;
  // f: the data file (a literal path, so tools/bump-assets.py keeps its ?v= fresh); none = coming soon. lang: speech + font. Order = order on the page.
  var SUBJECTS = {
    0: [
      { id: 'english', t: 'English', ic: '🔤', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · letters and sounds', f: 'data/lkg-english.js?v=add9be80' },
      { id: 'maths', t: 'Maths', ic: '🔢', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · numbers, shapes, colours', f: 'data/lkg-maths.js?v=64a494d8' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · स्वर, व्यंजन, गिनती', lang: 'hi-IN', f: 'data/lkg-hindi.js?v=3caef1a5' },
      { id: 'evs', t: 'My World', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · me, family, animals', f: 'data/lkg-evs.js?v=7c677e1f' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · living things, colours, hot and cold, sky', f: 'data/lkg-science.js?v=8361d650' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · home, school, helpers, India', f: 'data/lkg-social.js?v=5d16fe2f' }
    ],
    '-1': [
      { id: 'english', t: 'English', ic: '🔤', a: '#ec4899', b: '#8b5cf6', book: 'General syllabus · phonics, words, sentences', f: 'data/ukg-english.js?v=9e979708' },
      { id: 'maths', t: 'Maths', ic: '🔢', a: '#f59e0b', b: '#ef4444', book: 'General syllabus · numbers to 100, add, subtract', f: 'data/ukg-maths.js?v=5c3a6686' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'सामान्य पाठ्यक्रम · शब्द और मात्राएँ', lang: 'hi-IN', f: 'data/ukg-hindi.js?v=ad44cbae' },
      { id: 'evs', t: 'My World', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · senses, plants, helpers, safety', f: 'data/ukg-evs.js?v=51fc6723' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · animals, materials, light, movement', f: 'data/ukg-science.js?v=854a45c6' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · family, places, travel, India', f: 'data/ukg-social.js?v=30501562' }
    ],
    1: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Joyful Mathematics · 13 chapters', f: 'data/c1-maths.js?v=69e2910a' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Mridang · 9 lessons in 4 units', f: 'data/c1-english.js?v=4a6e2e87' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Naming, action and describing words · sentences', f: 'data/c1-grammar.js?v=604d9eac' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · CBSE Class 1 topics', f: 'data/c1-evs.js?v=0773386c' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 1 science topics', f: 'data/c1-science.js?v=e664c746' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · family, places, work, our country', f: 'data/c1-social.js?v=7a598ce8' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT सारंगी · 19 पाठ', lang: 'hi-IN', f: 'data/c1-hindi.js?v=9c672005' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'वर्णमाला, मात्राएँ, शब्द और गिनती', lang: 'hi-IN', f: 'data/c1-vyakaran.js?v=3b89f42c' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer basics', f: 'data/c1-computer.js?v=c58def84' }
    ],
    2: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Joyful Mathematics · 11 chapters', f: 'data/c2-maths.js?v=9f27be5c' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Mridang · 13 lessons in 5 units', f: 'data/c2-english.js?v=b81ad6e7' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Nouns to tenses · punctuation · writing', f: 'data/c2-grammar.js?v=a9d45876' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'General syllabus · CBSE Class 2 topics', f: 'data/c2-evs.js?v=c0a9471b' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 2 science topics', f: 'data/c2-science.js?v=515a26a2' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · places, maps, India and long ago', f: 'data/c2-social.js?v=8c2009db' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT सारंगी · 26 पाठ', lang: 'hi-IN', f: 'data/c2-hindi.js?v=d73977c3' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'संज्ञा, लिंग, वचन, शब्द और वाक्य', lang: 'hi-IN', f: 'data/c2-vyakaran.js?v=b7b3ee4c' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer basics', f: 'data/c2-computer.js?v=201045a0' }
    ],
    3: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: "'I Did It' Mathematics 3", f: 'data/c3-maths.js?v=dbd2f327', lf: 'data/c3-maths-learn.js?v=9baeb5f8' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'I Care 3 · Environmental Studies', f: 'data/c3-evs.js?v=5aa34624', lf: 'data/c3-evs-learn.js?v=9a406c00' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 3 science topics', f: 'data/c3-science.js?v=ce730d79' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · Earth, India, work and long ago', f: 'data/c3-social.js?v=1234298b' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'Communicate with Cambridge 3', f: 'data/c3-english.js?v=998c1646', lf: 'data/c3-english-learn.js?v=1572f5ec' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Grammar Gear 3', f: 'data/c3-grammar.js?v=f3918cab', lf: 'data/c3-grammar-learn.js?v=91c41a91' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'वितान हिंदी पाठमाला', lang: 'hi-IN', f: 'data/c3-hindi.js?v=45d2dd1b', lf: 'data/c3-hindi-learn.js?v=432badaa' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'व्याकरण संबोध 3', lang: 'hi-IN', f: 'data/c3-vyakaran.js?v=7a412974', lf: 'data/c3-vyakaran-learn.js?v=6202f188' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: "Let's Decode 3", f: 'data/c3-computer.js?v=f6c1543d', lf: 'data/c3-computer-learn.js?v=7b7577f1' }
    ],
    4: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Maths Mela · 14 chapters', f: 'data/c4-maths.js?v=4e9163b5' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Santoor · 12 lessons in 4 units', f: 'data/c4-english.js?v=e3799a1a' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Parts of speech · sentences · writing', f: 'data/c4-grammar.js?v=1b921fb0' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'NCERT Our Wondrous World · 10 chapters', f: 'data/c4-evs.js?v=d8652ec1' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 4 science topics', f: 'data/c4-science.js?v=4ce9a3fc' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · India, its people and government', f: 'data/c4-social.js?v=da2b86e3' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT वीणा · 13 पाठ', lang: 'hi-IN', f: 'data/c4-hindi.js?v=6f42cfe9' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'संज्ञा से काल तक · शब्द-भंडार · लेखन', lang: 'hi-IN', f: 'data/c4-vyakaran.js?v=05bf7bb4' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c4-computer.js?v=17ca3f13' }
    ],
    5: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Maths Mela · 15 chapters', f: 'data/c5-maths.js?v=890246c2' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Santoor · 10 lessons in 5 units', f: 'data/c5-english.js?v=8d2cafe7' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Parts of speech · voice and speech · writing', f: 'data/c5-grammar.js?v=29b110ad' },
      { id: 'evs', t: 'EVS', ic: '🌍', a: '#22c55e', b: '#0d9488', book: 'NCERT Our Wondrous World · 10 chapters', f: 'data/c5-evs.js?v=af30c018' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'General syllabus · Class 5 science topics', f: 'data/c5-science.js?v=6502d381' },
      { id: 'social', t: 'Social Studies', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'General syllabus · the world, history and government', f: 'data/c5-social.js?v=485733f4' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT वीणा · 12 पाठ', lang: 'hi-IN', f: 'data/c5-hindi.js?v=0dfb8d5d' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'संज्ञा से समास तक · शब्द-भंडार · लेखन', lang: 'hi-IN', f: 'data/c5-vyakaran.js?v=0aeff3cd' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c5-computer.js?v=a1d3952d' }
    ],
    6: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics', f: 'data/c6-maths.js?v=3eb0097f' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c6-science.js?v=04162edc' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics', f: 'data/c6-social.js?v=35491ca7' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Poorvi · 16 lessons in 5 units', f: 'data/c6-english.js?v=5f8c10ce' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Nouns to reported speech · word power · writing', f: 'data/c6-grammar.js?v=507f7f28' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT मल्हार · 13 पाठ', lang: 'hi-IN', f: 'data/c6-hindi.js?v=25eb7be0' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'वर्ण से कारक तक · संधि, समास · लेखन', lang: 'hi-IN', f: 'data/c6-vyakaran.js?v=8f037cbe' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c6-computer.js?v=c3fd3a24' }
    ]
,
    7: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics (Parts 1 and 2)', f: 'data/c7-maths.js?v=967ea603' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c7-science.js?v=310e2ac8' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c7-social.js?v=942a3a06' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Poorvi · 15 lessons in 5 units', f: 'data/c7-english.js?v=f4112a45' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Sentences to punctuation · word power · writing', f: 'data/c7-grammar.js?v=b85a0503' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT मल्हार · 10 पाठ', lang: 'hi-IN', f: 'data/c7-hindi.js?v=21f5cb50' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'संज्ञा से अव्यय तक · संधि, समास · लेखन', lang: 'hi-IN', f: 'data/c7-vyakaran.js?v=da2daff2' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c7-computer.js?v=602444a0' }
    ]
,
    8: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Prakash topics (Parts 1 and 2)', f: 'data/c8-maths.js?v=229cd62a' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Curiosity topics', f: 'data/c8-science.js?v=3cbee892' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Exploring Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c8-social.js?v=79645afc' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Poorvi · 15 lessons in 5 units', f: 'data/c8-english.js?v=cce48329' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Clauses to figures of speech · word power · writing', f: 'data/c8-grammar.js?v=e3664894' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT मल्हार · 10 पाठ', lang: 'hi-IN', f: 'data/c8-hindi.js?v=7ffc296d' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'संधि, समास, वाच्य, अलंकार · लेखन', lang: 'hi-IN', f: 'data/c8-vyakaran.js?v=7d77a62f' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · computer skills', f: 'data/c8-computer.js?v=39d674ba' }
    ],
    9: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Ganita Manjari topics (Parts 1 and 2)', f: 'data/c9-maths.js?v=d277e16d' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Exploration topics', f: 'data/c9-science.js?v=46f37549' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT Understanding Society: India and Beyond topics (Parts 1 and 2)', f: 'data/c9-social.js?v=0fb1b0b0' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT Kaveri · 8 units, 16 lessons', f: 'data/c9-english.js?v=c486c19c' },
      { id: 'grammar', t: 'English Grammar', ic: '✍️', a: '#0ea5e9', b: '#6366f1', book: 'Tenses to clauses · editing · vocabulary · writing', f: 'data/c9-grammar.js?v=ff32d484' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT गंगा · 12 पाठ + साथ-साथ पढ़ें', lang: 'hi-IN', f: 'data/c9-hindi.js?v=48846593' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'मानक हिंदी व्याकरण एवं रचना (IX) · अपठित, व्याकरण, लेखन', lang: 'hi-IN', f: 'data/c9-vyakaran.js?v=13496173' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · IT, Python and AI', f: 'data/c9-computer.js?v=4373793b' }
    ],
    10: [
      { id: 'maths', t: 'Maths', ic: '🧮', a: '#f59e0b', b: '#ef4444', book: 'NCERT Mathematics topics', f: 'data/c10-maths.js?v=242aeab5' },
      { id: 'science', t: 'Science', ic: '🔬', a: '#06b6d4', b: '#2563eb', book: 'NCERT Science topics', f: 'data/c10-science.js?v=4761cf7a' },
      { id: 'social', t: 'Social Science', ic: '🏛️', a: '#d97706', b: '#b45309', book: 'NCERT History, Geography, Political Science and Economics topics', f: 'data/c10-social.js?v=e74d5a2e' },
      { id: 'english', t: 'English', ic: '📖', a: '#ec4899', b: '#8b5cf6', book: 'NCERT First Flight (9 lessons, 10 poems) · Footprints without Feet (9) · grammar', f: 'data/c10-english.js?v=ebbf0577' },
      { id: 'hindi', t: 'हिंदी', ic: '🌸', a: '#f97316', b: '#db2777', book: 'NCERT क्षितिज भाग 2 · कृतिका भाग 2 · 15 पाठ', lang: 'hi-IN', f: 'data/c10-hindi.js?v=ffbe6fec' },
      { id: 'vyakaran', t: 'हिंदी व्याकरण', ic: '📝', a: '#a855f7', b: '#e11d48', book: 'मानक हिंदी व्याकरण एवं रचना (X) · अपठित, व्याकरण, लेखन', lang: 'hi-IN', f: 'data/c10-vyakaran.js?v=79cd2b87' },
      { id: 'computer', t: 'Computer', ic: '💻', a: '#64748b', b: '#4f46e5', book: 'General syllabus · IT, Python and AI', f: 'data/c10-computer.js?v=7324ad01' }
    ]
  };
  /* 24 Dec 2026: Hindi grammar (हिंदी व्याकरण) and English Grammar became their own subjects, so some chapters moved.
     Stars already earned there are moved to the new place once (per child: kq_ keys are swapped by profiles.js). */
  var MOVED = {"1/hindi/6":"1/vyakaran/1","1/hindi/7":"1/vyakaran/2","1/hindi/8":"1/vyakaran/3","1/hindi/9":"1/vyakaran/4","1/hindi/10":"1/vyakaran/5","1/hindi/11":"1/vyakaran/6","1/hindi/12":"1/vyakaran/7","1/hindi/13":"1/vyakaran/8","1/english/5":"1/grammar/1","1/english/6":"1/grammar/2","1/english/7":"1/grammar/3","1/english/8":"1/grammar/4","1/english/9":"1/grammar/5","1/english/10":"1/grammar/6","2/hindi/6":"2/vyakaran/1","2/hindi/7":"2/vyakaran/2","2/hindi/8":"2/vyakaran/3","2/hindi/9":"2/vyakaran/4","2/hindi/10":"2/vyakaran/5","2/hindi/11":"2/vyakaran/6","2/hindi/12":"2/vyakaran/7","2/english/6":"2/grammar/1","2/english/7":"2/grammar/2","2/english/8":"2/grammar/3","2/english/9":"2/grammar/4","2/english/10":"2/grammar/5","2/english/11":"2/grammar/6","4/hindi/7":"4/vyakaran/1","4/hindi/8":"4/vyakaran/2","4/hindi/9":"4/vyakaran/3","4/hindi/10":"4/vyakaran/4","4/hindi/11":"4/vyakaran/5","4/hindi/12":"4/vyakaran/6","4/hindi/13":"4/vyakaran/7","4/hindi/14":"4/vyakaran/8","4/english/5":"4/grammar/1","4/english/6":"4/grammar/2","4/english/7":"4/grammar/3","4/english/8":"4/grammar/4","4/english/9":"4/grammar/5","4/english/10":"4/grammar/6","4/english/11":"4/grammar/7","5/hindi/7":"5/vyakaran/1","5/hindi/8":"5/vyakaran/2","5/hindi/9":"5/vyakaran/3","5/hindi/10":"5/vyakaran/4","5/hindi/11":"5/vyakaran/5","5/hindi/12":"5/vyakaran/6","5/hindi/13":"5/vyakaran/7","5/english/6":"5/grammar/1","5/english/7":"5/grammar/2","5/english/8":"5/grammar/3","5/english/9":"5/grammar/4","5/english/10":"5/grammar/5","5/english/11":"5/grammar/6","5/english/12":"5/grammar/7","6/hindi/6":"6/vyakaran/1","6/hindi/7":"6/vyakaran/2","6/hindi/8":"6/vyakaran/3","6/hindi/9":"6/vyakaran/4","6/hindi/10":"6/vyakaran/5","6/hindi/11":"6/vyakaran/6","6/hindi/12":"6/vyakaran/7","6/hindi/13":"6/vyakaran/8","6/hindi/14":"6/vyakaran/9","6/hindi/15":"6/vyakaran/10","6/hindi/16":"6/vyakaran/11","6/hindi/17":"6/vyakaran/12","6/hindi/18":"6/vyakaran/13","6/english/6":"6/grammar/1","6/english/7":"6/grammar/2","6/english/8":"6/grammar/3","6/english/9":"6/grammar/4","6/english/10":"6/grammar/5","6/english/11":"6/grammar/6","6/english/12":"6/grammar/7","6/english/13":"6/grammar/8","6/english/14":"6/grammar/9","6/english/15":"6/grammar/10","6/english/16":"6/grammar/11","6/english/17":"6/grammar/12","7/hindi/5":"7/vyakaran/1","7/hindi/6":"7/vyakaran/2","7/hindi/7":"7/vyakaran/3","7/hindi/8":"7/vyakaran/4","7/hindi/9":"7/vyakaran/5","7/hindi/10":"7/vyakaran/6","7/hindi/11":"7/vyakaran/7","7/hindi/12":"7/vyakaran/8","7/hindi/13":"7/vyakaran/9","7/hindi/14":"7/vyakaran/10","7/hindi/15":"7/vyakaran/11","7/english/6":"7/grammar/1","7/english/7":"7/grammar/2","7/english/8":"7/grammar/3","7/english/9":"7/grammar/4","7/english/10":"7/grammar/5","7/english/11":"7/grammar/6","7/english/12":"7/grammar/7","7/english/13":"7/grammar/8","7/english/14":"7/grammar/9","7/english/15":"7/grammar/10","7/english/16":"7/grammar/11","8/hindi/5":"8/vyakaran/1","8/hindi/6":"8/vyakaran/2","8/hindi/7":"8/vyakaran/3","8/hindi/8":"8/vyakaran/4","8/hindi/9":"8/vyakaran/5","8/hindi/10":"8/vyakaran/6","8/hindi/11":"8/vyakaran/7","8/hindi/12":"8/vyakaran/8","8/hindi/13":"8/vyakaran/9","8/hindi/14":"8/vyakaran/10","8/hindi/15":"8/vyakaran/11","8/english/6":"8/grammar/1","8/english/7":"8/grammar/2","8/english/8":"8/grammar/3","8/english/9":"8/grammar/4","8/english/10":"8/grammar/5","8/english/11":"8/grammar/6","8/english/12":"8/grammar/7","8/english/13":"8/grammar/8","8/english/14":"8/grammar/9","8/english/15":"8/grammar/10","8/english/16":"8/grammar/11","9/english/5":"9/grammar/1","9/english/6":"9/grammar/2","9/english/7":"9/grammar/3","9/english/8":"9/grammar/4","9/english/9":"9/grammar/5","9/english/10":"9/grammar/6","9/english/11":"9/grammar/7","9/english/12":"9/grammar/8","9/english/14":"9/grammar/9","9/english/15":"9/grammar/10","9/hindi/5":"9/vyakaran/14","9/hindi/7":"9/vyakaran/15","9/hindi/10":"9/vyakaran/16","9/hindi/11":"9/vyakaran/17","9/hindi/12":"9/vyakaran/18","10/hindi/11":"10/vyakaran/15","10/hindi/12":"10/vyakaran/16"};
  (function () {
    try {
      var v = +(localStorage.getItem('kq_sylmv') || 0);
      // REBUILT: [step, class, subject, last old chapter] — a grouped book rebuilt lesson by lesson; its old chapter numbers now
      // hold different lessons, so stars on chapters 1..last are dropped once (step 5 on, 25 Dec 2026)
      var REBUILT = [[5, '8', 'english', 5], [5, '8', 'hindi', 4], [6, '7', 'english', 5], [6, '7', 'hindi', 4], [7, '6', 'english', 5], [7, '6', 'hindi', 5], [8, '5', 'english', 5], [8, '5', 'hindi', 6], [9, '4', 'english', 4], [9, '4', 'hindi', 6], [10, '2', 'english', 5], [10, '2', 'hindi', 5], [11, '1', 'english', 4], [11, '1', 'hindi', 5]], MV = 11;
      if (v >= MV) return;
      var all = JSON.parse(localStorage.getItem('kq_syl') || '{}'), ch = 0;
      // step 1 (24 Dec 2026): grammar split out of Hindi / English; Class 9 Hindi rebuilt lesson by lesson
      if (v < 1) Object.keys(all).forEach(function (k) {
        var p = k.split('/'), to = MOVED[p.slice(0, 3).join('/')];
        if (to) { var nk = to + (p.length > 3 ? '/' + p.slice(3).join('/') : ''); if (!(all[nk] >= all[k])) all[nk] = all[k]; }
        // the old key now points at a different chapter (Class 9 Hindi was rebuilt lesson by lesson): drop it
        if (to || k.indexOf('9/hindi/') === 0) { delete all[k]; ch = 1; }
      });
      // step 2 (25 Dec 2026): Class 9 English rebuilt lesson by lesson (Kaveri, 16 lessons);
      // Poetic Devices 13 -> 17, the old grouped chapters 1-4 are dropped
      if (v < 2) Object.keys(all).forEach(function (k) {
        var p = k.split('/');
        if (p[0] !== '9' || p[1] !== 'english') return;
        if (p[2] === '13') { var nk = '9/english/17' + (p.length > 3 ? '/' + p.slice(3).join('/') : ''); if (!(all[nk] >= all[k])) all[nk] = all[k]; }
        if (['1', '2', '3', '4', '13'].indexOf(p[2]) >= 0) { delete all[k]; ch = 1; }
      });
      // step 3 (25 Dec 2026): Class 10 Hindi rebuilt lesson by lesson (क्षितिज 12 + कृतिका 3);
      // स्पर्श-संचयन 10 -> 16, the old grouped chapters 1-9 are dropped
      if (v < 3) Object.keys(all).forEach(function (k) {
        var p = k.split('/');
        if (p[0] !== '10' || p[1] !== 'hindi') return;
        if (p[2] === '10') { var nk = '10/hindi/16' + (p.length > 3 ? '/' + p.slice(3).join('/') : ''); if (!(all[nk] >= all[k])) all[nk] = all[k]; }
        if (+p[2] >= 1 && +p[2] <= 10) { delete all[k]; ch = 1; }
      });
      // step 4 (25 Dec 2026): Class 10 English rebuilt lesson by lesson (First Flight 19 + Footprints 9);
      // Grammar and Writing 16 -> 29, the old grouped chapters 1-15 are dropped
      if (v < 4) Object.keys(all).forEach(function (k) {
        var p = k.split('/');
        if (p[0] !== '10' || p[1] !== 'english') return;
        if (p[2] === '16') { var nk = '10/english/29' + (p.length > 3 ? '/' + p.slice(3).join('/') : ''); if (!(all[nk] >= all[k])) all[nk] = all[k]; }
        if (+p[2] >= 1 && +p[2] <= 16) { delete all[k]; ch = 1; }
      });
      // step 5 on: the REBUILT table
      REBUILT.forEach(function (r) {
        if (v >= r[0]) return;
        Object.keys(all).forEach(function (k) {
          var p = k.split('/');
          if (p[0] === r[1] && p[1] === r[2] && +p[2] >= 1 && +p[2] <= r[3]) { delete all[k]; ch = 1; }
        });
      });
      if (ch) localStorage.setItem('kq_syl', JSON.stringify(all));
      localStorage.setItem('kq_sylmv', String(MV));
    } catch (e) {}
  })();
  var books = {};
  function key(c, s) { return c + '/' + s; }
  function subjects(c) { return SUBJECTS[c] || []; }
  function subject(c, s) { return subjects(c).filter(function (x) { return x.id === s; })[0] || null; }
  function classes() { return Object.keys(SUBJECTS).map(Number); }
  function book(b) { books[key(b.cls, b.id)] = b; }
  var ROOT = (function () { var sc = document.currentScript && document.currentScript.src; return sc ? sc.replace(/[^/]*$/, '') : ''; })();
  /** Load a subject's chapters (once). Resolves with the book, or null. */
  function load(c, s) {
    var k = key(c, s);
    if (books[k]) return Promise.resolve(books[k]);
    var sub = subject(c, s); if (!sub || !sub.f) return Promise.resolve(null);
    function js(f) {
      return new Promise(function (res) {
        var el = document.createElement('script');
        el.src = ROOT + f;
        el.onload = function () { res(true); };
        el.onerror = function () { res(false); };
        document.head.appendChild(el);
      });
    }
    // the chapters, then the lessons (lf: "learn the chapter" pages, if the subject has them)
    return js(sub.f).then(function () { return sub.lf && books[k] ? js(sub.lf) : null; }).then(function () { return books[k] || null; });
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /** One question in the common form { q, a, w, tip, h, hc }. */
  function norm(it) {
    if (Array.isArray(it)) return { q: String(it[0]), a: String(it[1]), w: it.slice(2).map(String) };
    return { q: String(it.q), a: String(it.a), w: (it.w || []).map(String), tip: it.tip || '', h: it.h, hc: it.hc };
  }
  /** n questions from an exercise (all of them, shuffled, when it has fewer). */
  function draw(ex, n) {
    var out = [], seen = {};
    if (ex.g) {
      for (var t = 0; out.length < (n || ex.n || 8) && t < 200; t++) {
        var x = norm(ex.g()); if (seen[x.q]) continue; seen[x.q] = 1; out.push(x);
      }
      return out;
    }
    if (ex.keep) return ex.q.map(norm).slice(0, n || ex.n || 8);   // a story read in order
    return shuffle(ex.q.map(norm)).slice(0, n || ex.n || 8);
  }
  /** The answer and the wrong ones, shuffled; repeats removed. */
  function choices(x) {
    var seen = {}, l = [x.a].concat(x.w).filter(function (v) { if (seen[v]) return false; seen[v] = 1; return true; });
    return shuffle(l);
  }
  /** Questions for a unit mix: about the same number from every chapter it covers. */
  function mix(bk, from, n) {
    n = n || 12;
    var chs = bk.ch.filter(function (c) { return from.indexOf(c.n) >= 0; }), pool = [];
    chs.forEach(function (c) {
      var each = Math.max(1, Math.ceil(n / chs.length / c.ex.length));
      c.ex.forEach(function (ex) { draw(ex, each).forEach(function (x) { x.from = c.kind ? c.t : c.n; pool.push(x); }); });
    });
    var seen = {};
    return shuffle(pool).filter(function (x) { if (seen[x.q]) return false; seen[x.q] = 1; return true; }).slice(0, n);
  }

  function lsJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function stars(id) { return lsJ('kq_syl', {})[id] || 0; }
  /** Keep the best stars; returns how many more than before (0 = not better). */
  function setStars(id, n) {
    var all = lsJ('kq_syl', {}), old = all[id] || 0;
    if (n > old) { all[id] = n; setJ('kq_syl', all); return n - old; }
    return 0;
  }

  function got(c, s) { return books[key(c, s)] || null; }
  window.SYL = { SUBJECTS: SUBJECTS, got: got, subjects: subjects, subject: subject, classes: classes, book: book, load: load,
    norm: norm, draw: draw, choices: choices, mix: mix, shuffle: shuffle, stars: stars, setStars: setStars };
})();

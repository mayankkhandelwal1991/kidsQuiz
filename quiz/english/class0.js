/* ============================================================
   🔤  ENGLISH — LKG (Pictorial)
   ------------------------------------------------------------
   Pre-readers can't read long sentences yet, so every question
   here leans on a big picture/emoji and asks something short:
   "what letter does this start with?", "what color is this?".
   Same shape as every other file:
     { question: "...", answer: "...", options: [...] }
   Exactly 4 options; answer must match one option exactly.
   ============================================================ */
registerQuiz("english", 0, [
  { question: "🍎 starts with which letter?", answer: "A", options: ["A", "B", "C", "D"] },
  { question: "🐝 starts with which letter?", answer: "B", options: ["B", "A", "C", "D"] },
  { question: "🐱 starts with which letter?", answer: "C", options: ["C", "A", "B", "D"] },
  { question: "🐶 starts with which letter?", answer: "D", options: ["D", "A", "B", "C"] },
  { question: "🥚 starts with which letter?", answer: "E", options: ["E", "A", "B", "C"] },
  { question: "🐟 starts with which letter?", answer: "F", options: ["F", "B", "C", "D"] },
  { question: "🐐 starts with which letter?", answer: "G", options: ["G", "H", "A", "B"] },
  { question: "🎩 starts with which letter?", answer: "H", options: ["H", "G", "A", "B"] },
  { question: "🍦 starts with which letter?", answer: "I", options: ["I", "J", "A", "B"] },
  { question: "🧃 Juice starts with which letter?", answer: "J", options: ["J", "I", "A", "B"] },
  { question: "🔑 starts with which letter?", answer: "K", options: ["K", "J", "A", "B"] },
  { question: "🦁 starts with which letter?", answer: "L", options: ["L", "K", "A", "B"] },
  { question: "🌙 starts with which letter?", answer: "M", options: ["M", "N", "A", "B"] },
  { question: "🟥 What color is this?", answer: "Red", options: ["Red", "Blue", "Green", "Yellow"] },
  { question: "🟦 What color is this?", answer: "Blue", options: ["Blue", "Red", "Green", "Yellow"] },
  { question: "🟩 What color is this?", answer: "Green", options: ["Green", "Red", "Blue", "Yellow"] },
  { question: "🟨 What color is this?", answer: "Yellow", options: ["Yellow", "Red", "Blue", "Green"] },
  { question: "🔺 What shape is this?", answer: "Triangle", options: ["Triangle", "Circle", "Square", "Star"] },
  { question: "⭕ What shape is this?", answer: "Circle", options: ["Circle", "Triangle", "Square", "Star"] },
  { question: "🟧 What shape is this?", answer: "Square", options: ["Square", "Circle", "Triangle", "Star"] },
  { question: "⭐ What shape is this?", answer: "Star", options: ["Star", "Circle", "Triangle", "Square"] },

  /* LISTEN & TAP — shape name is spoken aloud, child taps the matching shape. */
  { mode: "listen", speak: "Circle", question: "Listen — tap this shape!", answer: "⭕", options: ["⭕", "🔺", "🟧", "⭐"] },
  { mode: "listen", speak: "Triangle", question: "Listen — tap this shape!", answer: "🔺", options: ["🔺", "⭕", "🟧", "⭐"] },
  { mode: "listen", speak: "Square", question: "Listen — tap this shape!", answer: "🟧", options: ["🟧", "⭕", "🔺", "⭐"] },
  { mode: "listen", speak: "Star", question: "Listen — tap this shape!", answer: "⭐", options: ["⭐", "⭕", "🔺", "🟧"] },

  /* BEFORE · AFTER · BETWEEN (LKG) — the order of the letters */
  { question: "Which letter comes after B?", answer: "C", options: ["C", "D", "E", "B"] },
  { question: "Which letter comes after E?", answer: "F", options: ["F", "E", "I", "G"] },
  { question: "Which letter comes after K?", answer: "L", options: ["L", "K", "O", "N"] },
  { question: "Which letter comes after M?", answer: "N", options: ["N", "L", "M", "O"] },
  { question: "Which letter comes after U?", answer: "V", options: ["V", "T", "U", "S"] },
  { question: "Which letter comes before C?", answer: "B", options: ["B", "E", "A", "D"] },
  { question: "Which letter comes before F?", answer: "E", options: ["E", "F", "H", "B"] },
  { question: "Which letter comes before K?", answer: "J", options: ["J", "H", "K", "M"] },
  { question: "Which letter comes before O?", answer: "N", options: ["N", "K", "Q", "M"] },
  { question: "Which letter comes before S?", answer: "R", options: ["R", "O", "U", "P"] },
  { question: "C __ E — which letter comes in between?", speak: "Which letter comes between C and E?", answer: "D", options: ["D", "A", "G", "B"] },
  { question: "F __ H — which letter comes in between?", speak: "Which letter comes between F and H?", answer: "G", options: ["G", "J", "E", "H"] },
  { question: "H __ J — which letter comes in between?", speak: "Which letter comes between H and J?", answer: "I", options: ["I", "F", "K", "J"] },
  { question: "S __ U — which letter comes in between?", speak: "Which letter comes between S and U?", answer: "T", options: ["T", "V", "U", "R"] },
  { question: "W __ Y — which letter comes in between?", speak: "Which letter comes between W and Y?", answer: "X", options: ["X", "U", "V", "W"] },
  { question: "🥜 Nut starts with which letter?", answer: "N", options: ["N", "M", "O", "P"] },
  { question: "🐙 Octopus starts with which letter?", answer: "O", options: ["O", "Q", "P", "N"] },
  { question: "🐷 starts with which letter?", answer: "P", options: ["P", "B", "Q", "R"] },
  { question: "👑 Queen starts with which letter?", answer: "Q", options: ["Q", "O", "P", "R"] },
  { question: "🐀 Rat starts with which letter?", answer: "R", options: ["R", "P", "S", "T"] },
  { question: "☀️ Sun starts with which letter?", answer: "S", options: ["S", "Z", "T", "R"] },
  { question: "🐯 Tiger starts with which letter?", answer: "T", options: ["T", "F", "S", "U"] },
  { question: "☂️ Umbrella starts with which letter?", answer: "U", options: ["U", "V", "W", "A"] },
  { question: "🎻 Violin starts with which letter?", answer: "V", options: ["V", "W", "U", "Y"] },
  { question: "⌚ Watch starts with which letter?", answer: "W", options: ["W", "V", "M", "Y"] },
  { question: "🪀 Yo-yo starts with which letter?", answer: "Y", options: ["Y", "V", "X", "W"] },
  { question: "🦓 Zebra starts with which letter?", answer: "Z", options: ["Z", "S", "X", "Y"] },
  { question: "🟣 What color is this?", answer: "Purple", options: ["Purple", "Red", "Blue", "Green"] },
  { question: "🟤 What color is this?", answer: "Brown", options: ["Brown", "Yellow", "Green", "Blue"] },
  { question: "⬛ What color is this?", answer: "Black", options: ["Black", "Red", "Yellow", "Green"] },
  { mode: "listen", speak: "Red", question: "Listen — tap this colour!", answer: "🟥", options: ["🟥", "🟦", "🟩", "🟨"] },
  { mode: "listen", speak: "Green", question: "Listen — tap this colour!", answer: "🟩", options: ["🟩", "🟥", "🟦", "🟨"] },
  { mode: "listen", speak: "B", question: "Listen — tap this letter!", answer: "B", options: ["B", "D", "P", "E"] },
  { mode: "listen", speak: "M", question: "Listen — tap this letter!", answer: "M", options: ["M", "N", "W", "H"] },
]);

/* Class 3 Computer — chapters of Let's Decode 3. Format: syllabus/syl.js.
   Item: [question, right answer, wrong, wrong, …] — the choices are shuffled on screen. */
(function () {
  'use strict';
  var A = 'Chapters 1–6', B = 'Chapters 7–12';
  SYL.book({ cls: 3, id: 'computer', ch: [
    { n: 1, unit: A, t: 'Know Your Computer', ex: [
      { t: 'What is a computer?', q: [
        ['A computer is an', 'electronic machine', 'animal', 'toy car', 'plant'],
        ['A computer needs ___ to work.', 'electricity', 'water', 'petrol', 'food'],
        ['A computer works on the instructions given by', 'people (users)', 'animals', 'the weather', 'nobody'],
        ['A computer can do work', 'very fast and without getting tired', 'only slowly', 'only on Sundays', 'only when it is sunny'],
        ['A computer cannot', 'think or feel on its own', 'store information', 'do sums fast', 'play music'],
        ['The ability of a computer to store a lot of information is its', 'storage (memory)', 'speed', 'colour', 'size']
      ] },
      { t: 'Uses of computers', q: [
        ['At a railway station, computers are used to', 'book tickets', 'drive the trains', 'cook food', 'sweep floors'],
        ['In banks, computers are used to', 'keep records of money', 'grow plants', 'build roads', 'feed animals'],
        ['In hospitals, computers help to', 'keep patients\' records and run tests', 'make beds', 'cook meals', 'paint walls'],
        ['At home, we can use a computer to', 'learn, play games and watch videos', 'wash clothes', 'grow vegetables', 'cut hair'],
        ['In schools, computers help us to', 'learn and make projects', 'play football', 'eat lunch', 'sleep'],
        ['In shops, computers are used to', 'make bills', 'stitch clothes', 'bake bread', 'carry bags']
      ] },
      { t: 'Good habits', q: [
        ['We should sit ___ in front of a computer.', 'straight', 'bent', 'lying down', 'upside down'],
        ['We should keep our eyes at a safe distance from the', 'monitor', 'chair', 'door', 'floor'],
        ['We should not eat or drink near a computer because', 'food and water can damage it', 'it gets hungry', 'it is rude to the computer', 'it gets fat'],
        ['We should handle the keyboard and mouse', 'gently', 'roughly', 'with wet hands', 'with our feet'],
        ['After working on a computer for a long time we should', 'take a break', 'work even longer', 'touch the wires', 'open the computer'],
        ['To clean a computer screen we use a', 'soft dry cloth', 'wet sponge', 'brush with soap', 'sandpaper']
      ] }
    ] },
    { n: 2, unit: A, t: 'Computer Hardware and Software', ex: [
      { t: 'Parts of a computer', q: [
        ['The part that looks like a TV and shows the output is the', 'monitor', 'keyboard', 'mouse', 'CPU'],
        ['The part with keys for typing is the', 'keyboard', 'mouse', 'monitor', 'speaker'],
        ['The brain of the computer is the', 'CPU', 'mouse', 'speaker', 'printer'],
        ['A small device used to point and click is the', 'mouse', 'keyboard', 'printer', 'monitor'],
        ['Speakers are used to', 'hear sound', 'type letters', 'print pages', 'take photos'],
        ['A printer is used to', 'put our work on paper', 'hear music', 'type', 'click'],
        ['CPU stands for', 'Central Processing Unit', 'Computer Power Unit', 'Central Printing Unit', 'Control Play Unit']
      ] },
      { t: 'Hardware or software?', q: [
        ['The parts of a computer that we can see and touch are called', 'hardware', 'software', 'internet', 'files'],
        ['The programs that tell the computer what to do are called', 'software', 'hardware', 'wires', 'keys'],
        ['Which is hardware?', 'keyboard', 'Paint', 'a game app', 'WordPad'],
        ['Which is software?', 'WordPad', 'mouse', 'monitor', 'printer'],
        ['Which is software?', 'Paint 3D', 'speaker', 'CPU', 'scanner'],
        ['Hardware cannot work without', 'software', 'water', 'paper', 'pencils']
      ] },
      { t: 'Input and output', q: [
        ['Devices used to give information to the computer are', 'input devices', 'output devices', 'storage devices', 'toys'],
        ['Devices that show us the result are', 'output devices', 'input devices', 'wires', 'chairs'],
        ['Which is an input device?', 'keyboard', 'monitor', 'printer', 'speaker'],
        ['Which is an output device?', 'printer', 'mouse', 'keyboard', 'microphone'],
        ['A microphone is used to', 'give sound to the computer', 'show pictures', 'print pages', 'store files'],
        ['A scanner is used to', 'copy a paper picture into the computer', 'play music', 'type letters', 'move the pointer'],
        ['A webcam is used to', 'take pictures and video calls', 'print', 'type', 'hear sound']
      ] }
    ] },
    { n: 3, unit: A, t: 'Windows Operating System', ex: [
      { t: 'The desktop', q: [
        ['The first screen we see after the computer starts is the', 'desktop', 'keyboard', 'printer', 'CPU'],
        ['Small pictures on the desktop are called', 'icons', 'windows', 'keys', 'buttons on the mouse'],
        ['The long bar at the bottom of the screen is the', 'taskbar', 'scroll bar', 'title bar', 'menu bar'],
        ['The button at the left end of the taskbar is the', 'Start button', 'Delete key', 'Enter key', 'Shift key'],
        ['The picture in the background of the desktop is the', 'wallpaper', 'icon', 'cursor', 'taskbar'],
        ['Windows is an', 'operating system', 'input device', 'output device', 'game only']
      ] },
      { t: 'Using Windows', q: [
        ['To open a program, we', 'double-click its icon', 'shake the mouse', 'switch off the monitor', 'press Caps Lock'],
        ['Deleted files go to the', 'Recycle Bin', 'Start menu', 'taskbar', 'printer'],
        ['To restore a deleted file, we open the', 'Recycle Bin', 'Paint', 'clock', 'keyboard'],
        ['The button with a cross (X) at the top of a window', 'closes it', 'opens it', 'prints it', 'saves it'],
        ['The button with a dash (–) at the top of a window', 'minimises it', 'closes it', 'deletes it', 'prints it'],
        ['To shut down a computer properly, we use the', 'Start button → Power → Shut down', 'main switch first', 'Delete key', 'Escape key only']
      ] },
      { t: 'Operating system facts', q: [
        ['An operating system', 'manages the computer and lets us use it', 'is a printer', 'is a game', 'is a part of the mouse'],
        ['Which of these is an operating system?', 'Windows', 'Paint', 'Google', 'WordPad'],
        ['The time and date are shown at the right end of the', 'taskbar', 'desktop wallpaper', 'keyboard', 'Recycle Bin'],
        ['A rectangle on the screen in which a program opens is a', 'window', 'door', 'icon', 'cursor'],
        ['The bar at the top of a window that shows its name is the', 'title bar', 'taskbar', 'scroll bar', 'status bar'],
        ['Turning on a computer and getting it ready is called', 'booting', 'printing', 'typing', 'saving']
      ] }
    ] },
    { n: 4, unit: A, t: 'WordPad', ex: [
      { t: 'About WordPad', q: [
        ['WordPad is used to', 'type and edit text', 'draw pictures only', 'play songs', 'browse the internet'],
        ['The blinking line that shows where you will type is the', 'cursor', 'icon', 'pointer', 'scroll bar'],
        ['WordPad files are saved in a', 'folder on the computer', 'printer', 'mouse', 'speaker'],
        ['To save a document, we press', 'Ctrl + S', 'Ctrl + P', 'Ctrl + Z', 'Alt + F4'],
        ['To print a document, we press', 'Ctrl + P', 'Ctrl + S', 'Ctrl + C', 'Ctrl + V'],
        ['To undo the last change, we press', 'Ctrl + Z', 'Ctrl + Y', 'Ctrl + P', 'Ctrl + S']
      ] },
      { t: 'Keys for typing', q: [
        ['The key that makes a space between words is the', 'Spacebar', 'Enter key', 'Shift key', 'Tab key'],
        ['To start a new line, press the', 'Enter key', 'Spacebar', 'Backspace key', 'Shift key'],
        ['To erase the letter to the left of the cursor, press', 'Backspace', 'Delete', 'Enter', 'Caps Lock'],
        ['To erase the letter to the right of the cursor, press', 'Delete', 'Backspace', 'Enter', 'Tab'],
        ['To type all letters in capitals, switch on', 'Caps Lock', 'Num Lock', 'Tab', 'Esc'],
        ['To type one capital letter, hold down', 'Shift', 'Ctrl', 'Alt', 'Esc'],
        ['Keys with arrows move the', 'cursor', 'mouse wire', 'monitor', 'printer']
      ] },
      { t: 'Changing the text', q: [
        ['To make text dark and thick, use', 'Bold (B)', 'Italic (I)', 'Underline (U)', 'Delete'],
        ['To make text slanting, use', 'Italic (I)', 'Bold (B)', 'Underline (U)', 'Paste'],
        ['To draw a line under text, use', 'Underline (U)', 'Bold (B)', 'Italic (I)', 'Cut'],
        ['Before changing text, we first', 'select it', 'delete it', 'print it', 'close it'],
        ['To copy selected text, press', 'Ctrl + C', 'Ctrl + V', 'Ctrl + X', 'Ctrl + P'],
        ['To paste copied text, press', 'Ctrl + V', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + S'],
        ['To cut selected text, press', 'Ctrl + X', 'Ctrl + C', 'Ctrl + V', 'Ctrl + A']
      ] }
    ] },
    { n: 5, unit: A, t: 'Word 2016', ex: [
      { t: 'MS Word basics', q: [
        ['MS Word is a', 'word processor', 'drawing program', 'game', 'web browser'],
        ['A file made in MS Word is called a', 'document', 'painting', 'song', 'slide show'],
        ['The tabs like Home, Insert and Layout are on the', 'Ribbon', 'taskbar', 'desktop', 'Recycle Bin'],
        ['To start a new blank document, we press', 'Ctrl + N', 'Ctrl + P', 'Ctrl + B', 'Ctrl + U'],
        ['To open a saved document, we press', 'Ctrl + O', 'Ctrl + N', 'Ctrl + X', 'Ctrl + I'],
        ['MS Word is made by', 'Microsoft', 'Google', 'Apple', 'ISRO']
      ] },
      { t: 'Formatting in Word', q: [
        ['To change the style of letters, we change the', 'font', 'page', 'icon', 'printer'],
        ['To make letters bigger, we change the', 'font size', 'font colour', 'page colour', 'margin'],
        ['To put text in the middle of the line, we use', 'Center alignment', 'Left alignment', 'Bold', 'Underline'],
        ['To change the colour of the letters, we use', 'Font Color', 'Page Color', 'Highlight', 'Delete'],
        ['To make text look as if coloured over with a marker pen, use', 'Text Highlight Color', 'Bold', 'Italic', 'Font size'],
        ['Bold, italic and underline are on the', 'Home tab', 'Insert tab only', 'View tab', 'File tab']
      ] },
      { t: 'Insert and check', q: [
        ['To add a picture to a document, use the', 'Insert tab', 'Home tab', 'View tab', 'Review tab'],
        ['A red wavy line under a word shows a', 'spelling mistake', 'correct word', 'heading', 'picture'],
        ['To select all the text in a document, press', 'Ctrl + A', 'Ctrl + S', 'Ctrl + Z', 'Ctrl + N'],
        ['To make rows and columns in Word, use', 'Insert → Table', 'Home → Bold', 'File → Print', 'View → Zoom'],
        ['Stars, arrows and circles are added from', 'Insert → Shapes', 'Home → Font', 'File → Save', 'Layout → Margins'],
        ['To see how the page will look on paper before it comes out, we use', 'Print Preview', 'Delete', 'Copy', 'Save As']
      ] }
    ] },
    { n: 6, unit: A, t: 'Paint 3D', ex: [
      { t: 'About Paint 3D', q: [
        ['Paint 3D is used to', 'draw and make 2D and 3D pictures', 'type letters', 'send emails', 'calculate sums'],
        ['3D shapes have length, breadth and', 'depth (height)', 'colour only', 'sound', 'smell'],
        ['The area where we draw in Paint 3D is the', 'canvas', 'taskbar', 'desktop', 'keyboard'],
        ['Markers, crayons and pencils in Paint 3D are in the', 'Brushes menu', 'Recycle Bin', 'Start menu', 'clock'],
        ['To make a picture appear 3D, we use', '3D shapes', 'only text', 'only lines', 'the Delete key'],
        ['A picture made in Paint 3D can be saved as an', 'image file', 'email', 'song', 'game']
      ] },
      { t: 'Tools', q: [
        ['To fill colour in a closed shape, use the', 'Fill tool', 'Eraser', 'Text tool', 'Select tool'],
        ['To rub out part of a drawing, use the', 'Eraser', 'Fill tool', 'Marker', 'Crayon'],
        ['To add words to a picture, use the', 'Text tool', 'Eraser', 'Fill tool', 'Crayon'],
        ['To draw smooth lines like a pen, use a', 'marker or pen brush', 'eraser', 'fill bucket', 'text box'],
        ['To pick up a colour from your drawing, use the', 'Eyedropper', 'Eraser', 'Text tool', 'Crop tool'],
        ['To cut away the outer part of a picture, use', 'Crop', 'Fill', 'Text', 'Undo']
      ] },
      { t: '2D and 3D', q: [
        ['Which is a 3D shape?', 'sphere', 'circle', 'square', 'triangle'],
        ['Which is a 2D shape?', 'rectangle', 'cube', 'cone', 'cylinder'],
        ['A ball is shaped like a', 'sphere', 'circle', 'square', 'line'],
        ['Stickers in Paint 3D let us add', 'ready pictures and patterns', 'sound', 'files', 'emails'],
        ['To undo a mistake in Paint 3D, press', 'Ctrl + Z', 'Ctrl + P', 'Ctrl + B', 'Alt + Tab'],
        ['We can turn a 3D object to see its sides because 3D objects have', 'depth', 'no sides', 'only one side', 'no colour']
      ] }
    ] },
    { n: 7, unit: B, t: 'Surfing the Internet', ex: [
      { t: 'What is the Internet?', q: [
        ['The Internet is a', 'huge network of computers around the world', 'single computer', 'type of printer', 'game'],
        ['Moving from one web page to another on the Internet is called', 'surfing', 'typing', 'printing', 'scanning'],
        ['A program used to open websites is a', 'web browser', 'printer', 'keyboard', 'Paint'],
        ['Which is a web browser?', 'Google Chrome', 'WordPad', 'Paint 3D', 'Recycle Bin'],
        ['A website name like www.example.com is typed in the', 'address bar', 'taskbar', 'title bar', 'Recycle Bin'],
        ['www stands for', 'World Wide Web', 'World Wise Web', 'Wide World Wire', 'Web World Wide']
      ] },
      { t: 'Searching and emails', q: [
        ['To find information on the Internet, we use a', 'search engine', 'printer', 'mouse pad', 'speaker'],
        ['Which is a search engine?', 'Google', 'MS Word', 'Paint', 'Windows'],
        ['Words we type in a search engine are called', 'keywords', 'passwords', 'icons', 'files'],
        ['A message sent over the Internet is an', 'email', 'post card', 'telegram', 'parcel'],
        ['Every email address has the sign', '@', '#', '%', '&'],
        ['A link that takes you to another page is a', 'hyperlink', 'cursor', 'scroll bar', 'icon only']
      ] },
      { t: 'Staying safe online', q: [
        ['Which should you NEVER share online?', 'your password', 'a drawing of a flower', 'your favourite colour', 'a fun fact about elephants'],
        ['If something online makes you feel scared or uncomfortable, you should', 'tell a parent or teacher', 'keep it secret', 'reply to it', 'share it with friends'],
        ['We should not share our home address and phone number', 'with people we do not know online', 'with our parents', 'with our teacher', 'with the police in an emergency'],
        ['Before downloading anything, we should', 'ask an adult', 'click quickly', 'tell no one', 'switch off the light'],
        ['A good password is', 'hard to guess', 'your name', '12345', 'the word "password"'],
        ['Spending too much time online is', 'not good for us', 'very healthy', 'needed all day', 'good for our eyes']
      ] }
    ] },
    { n: 8, unit: B, t: 'Introduction to Scratch 3.0', ex: [
      { t: 'Scratch screen', q: [
        ['Scratch is used to', 'make animations, games and stories with code blocks', 'type letters only', 'send emails', 'print photos'],
        ['The characters in Scratch are called', 'sprites', 'icons', 'cursors', 'files'],
        ['The default sprite in Scratch is a', 'cat', 'dog', 'robot', 'ball'],
        ['The background in Scratch is called the', 'backdrop', 'wallpaper', 'canvas', 'taskbar'],
        ['The area where sprites move and act is the', 'Stage', 'Recycle Bin', 'Ribbon', 'address bar'],
        ['Scratch was made by', 'MIT Media Lab', 'Microsoft Paint', 'ISRO', 'Google Chrome']
      ] },
      { t: 'Blocks', q: [
        ['Instructions in Scratch are given using', 'blocks', 'pencils', 'keys only', 'stamps'],
        ['Joining blocks together makes a', 'script', 'sprite', 'stage', 'costume'],
        ['Blocks that make a sprite move are in the', 'Motion category', 'Sound category', 'Looks category', 'Pen category'],
        ['Blocks that make a sprite say "Hello!" are in', 'Looks', 'Motion', 'Sound', 'Variables'],
        ['Blocks that play a meow or a drum beat are in', 'Sound', 'Motion', 'Looks', 'Operators'],
        ['The "when green flag clicked" block is in', 'Events', 'Motion', 'Looks', 'Sound']
      ] },
      { t: 'Running a project', q: [
        ['To start a Scratch project, click the', 'green flag', 'red stop sign', 'cat', 'backdrop'],
        ['To stop a Scratch project, click the', 'red stop sign', 'green flag', 'sprite', 'stage'],
        ['The block "move 10 steps" makes the sprite', 'move forward', 'change colour', 'play a sound', 'disappear'],
        ['A different look of the same sprite is called a', 'costume', 'backdrop', 'script', 'block'],
        ['The "repeat 10" block', 'does the blocks inside it 10 times', 'stops the project', 'deletes the sprite', 'changes the backdrop'],
        ['The "forever" block repeats', 'again and again without stopping', 'only once', 'twice', 'never']
      ] }
    ] },
    { n: 9, unit: B, t: 'Algorithm and Sequence', ex: [
      { t: 'What is an algorithm?', q: [
        ['A step-by-step way to do a task is an', 'algorithm', 'icon', 'output', 'keyboard'],
        ['The order in which steps are done is called a', 'sequence', 'sprite', 'browser', 'monitor'],
        ['If steps are done in the wrong order, the task', 'may not work', 'always works', 'becomes faster', 'becomes colourful'],
        ['A recipe for making tea is an example of an', 'algorithm', 'input device', 'output device', 'email'],
        ['The steps of an algorithm should be', 'clear and in order', 'mixed up', 'secret', 'very long always'],
        ['An algorithm must have a clear', 'start and end', 'colour', 'sound', 'picture']
      ] },
      { t: 'Put the steps in order', q: [
        ['Brushing teeth: which comes first?', 'Put toothpaste on the brush', 'Rinse your mouth', 'Brush your teeth', 'Put the brush away'],
        ['Making a sandwich: which comes last?', 'Eat the sandwich', 'Take two slices of bread', 'Spread butter', 'Put vegetables on the bread'],
        ['Planting a seed: which comes first?', 'Dig a small hole', 'Water the plant', 'Watch it grow', 'Pick the flowers'],
        ['Going to school: which comes before "Leave the house"?', 'Wear your uniform', 'Reach school', 'Enter the classroom', 'Meet your teacher'],
        ['Switching on a computer: what comes first?', 'Switch on the main power', 'Open Paint', 'Shut down', 'Click the icon'],
        ['Washing hands: which comes after "Rub with soap"?', 'Rinse with water', 'Wet your hands', 'Open the tap', 'Pick up the soap']
      ] },
      { t: 'Algorithms around us', q: [
        ['Which is an algorithm?', 'steps to make a paper boat', 'a red ball', 'a happy song', 'a tall tree'],
        ['A computer follows', 'instructions given step by step', 'its own feelings', 'the weather', 'colours'],
        ['A "bug" in a program means a', 'mistake', 'insect only', 'game', 'reward'],
        ['Finding and fixing mistakes in a program is', 'debugging', 'printing', 'typing', 'surfing'],
        ['Directions to reach a friend\'s house is a kind of', 'algorithm', 'icon', 'monitor', 'font'],
        ['A drawing that shows the steps with boxes and arrows is a', 'flowchart', 'wallpaper', 'sticker', 'cursor']
      ] }
    ] },
    { n: 10, unit: B, t: 'Stepwise Thinking', ex: [
      { t: 'Break it into steps', q: [
        ['Breaking a big task into small steps makes it', 'easier', 'harder', 'impossible', 'longer always'],
        ['To clean your room, the first small step could be', 'pick up toys from the floor', 'sleep', 'switch on the TV', 'go out to play'],
        ['Thinking step by step helps us to', 'solve problems', 'forget things', 'waste time', 'make more mistakes'],
        ['When a robot follows steps exactly, it is following a', 'program', 'dream', 'song', 'game of chance'],
        ['If one step is missing, the result may be', 'wrong', 'always right', 'faster', 'prettier'],
        ['Making a plan before starting is', 'a good habit', 'a waste of time', 'a mistake', 'not allowed']
      ] },
      { t: 'Patterns and logic', q: [
        ['What comes next? 2, 4, 6, 8, ___', '10', '9', '12', '7'],
        ['What comes next? A, C, E, G, ___', 'I', 'H', 'J', 'K'],
        ['What comes next? Mon, Tue, Wed, ___', 'Thu', 'Fri', 'Sun', 'Sat'],
        ['What comes next? 5, 10, 15, 20, ___', '25', '30', '21', '22'],
        ['Red, Blue, Red, Blue, Red, ___', 'Blue', 'Red', 'Green', 'Yellow'],
        ['If all cats have tails, and Tom is a cat, then Tom', 'has a tail', 'has no tail', 'is a dog', 'can fly']
      ] },
      { t: 'Conditions: if … then', q: [
        ['IF it is raining, THEN I will take an', 'umbrella', 'ice cream', 'kite', 'sunglasses'],
        ['IF the traffic light is red, THEN cars', 'stop', 'go fast', 'fly', 'honk all day'],
        ['IF I am hungry, THEN I', 'eat food', 'sleep forever', 'run a race', 'read a map'],
        ['IF it is dark, THEN we', 'switch on the light', 'switch off the fan', 'open the umbrella', 'water plants'],
        ['IF the answer is right, THEN the game shows', '"Well done!"', '"Try again"', 'nothing ever', 'a red cross'],
        ['A computer choosing what to do based on a condition is called', 'decision making', 'printing', 'surfing', 'typing']
      ] }
    ] },
    { n: 11, unit: B, t: 'Social Media Platforms', ex: [
      { t: 'What is social media?', q: [
        ['Websites and apps where people share photos, videos and messages are called', 'social media', 'search engines', 'operating systems', 'word processors'],
        ['Which is a video-sharing platform?', 'YouTube', 'WordPad', 'Paint 3D', 'Windows'],
        ['Which is used to send messages and make calls?', 'WhatsApp', 'Paint', 'Scratch', 'Excel'],
        ['Most social media apps allow users only from the age of', '13 years', '5 years', '3 years', '8 years'],
        ['Sharing a post with many people quickly is called making it', 'go viral', 'go offline', 'shut down', 'print'],
        ['A short name you use on social media is a', 'username', 'password', 'icon', 'font']
      ] },
      { t: 'Being safe and kind', q: [
        ['Being mean or bullying someone online is called', 'cyberbullying', 'surfing', 'typing', 'gaming'],
        ['If someone is unkind to you online, you should', 'tell a trusted adult', 'be unkind back', 'keep quiet forever', 'share their photo'],
        ['Before posting a photo of a friend, we should', 'ask their permission', 'post it quickly', 'edit their face', 'share it with strangers'],
        ['A friend request from a stranger online should be', 'ignored and told to a parent', 'accepted at once', 'answered with your address', 'shared with friends'],
        ['Everything we post online can', 'stay there for a long time', 'disappear forever at once', 'never be seen', 'become a game'],
        ['We should be ___ to others online, just like in real life.', 'polite and kind', 'rude', 'angry', 'mean']
      ] },
      { t: 'Good and bad uses', q: [
        ['A good use of social media is to', 'share good news with family', 'tease classmates', 'tell lies', 'share passwords'],
        ['A fake news message should be', 'checked before believing or sharing', 'shared at once', 'forwarded to everyone', 'printed'],
        ['Spending all day on phones can harm our', 'eyes and sleep', 'shoes', 'books', 'bicycle'],
        ['Personal information includes your', 'address, phone number and school name', 'favourite colour in a drawing', 'cartoon character', 'pet\'s toy'],
        ['If you see a "You won a prize! Click here" message, you should', 'not click and tell an adult', 'click quickly', 'send your password', 'share it'],
        ['Screen time should be', 'limited', 'all day', 'all night', 'more than sleep time']
      ] }
    ] },
    { n: 12, unit: B, t: 'AI Revolution', ex: [
      { t: 'What is AI?', q: [
        ['AI stands for', 'Artificial Intelligence', 'Automatic Internet', 'Animal Information', 'Art and Ideas'],
        ['AI helps machines to', 'learn and make decisions like humans', 'grow like plants', 'eat food', 'sleep'],
        ['Machines learn from lots of examples called', 'data', 'paint', 'water', 'paper'],
        ['A machine that can do tasks on its own is a', 'robot', 'pencil', 'chair', 'book'],
        ['AI is made by', 'people', 'animals', 'trees', 'the weather'],
        ['AI can make mistakes, so we should', 'check its answers', 'trust it always', 'never use our brain', 'stop learning']
      ] },
      { t: 'AI around us', q: [
        ['A voice assistant that answers when you speak is an example of', 'AI', 'a printer', 'a mouse', 'a monitor'],
        ['A phone unlocking when it sees your face uses', 'face recognition (AI)', 'a keyboard', 'a speaker', 'a scanner'],
        ['A car that can drive itself is a', 'self-driving car', 'bullock cart', 'bicycle', 'rickshaw'],
        ['Video apps suggesting what to watch next use', 'AI', 'paper', 'paint', 'electricity bills'],
        ['A translation app changing English to Hindi uses', 'AI', 'a scanner only', 'a printer', 'a mouse'],
        ['A robot vacuum cleaner that cleans by itself uses', 'AI and sensors', 'a broom only', 'water only', 'nothing']
      ] },
      { t: 'Using AI wisely', q: [
        ['AI should be used to', 'help people', 'harm people', 'cheat in tests', 'tell lies'],
        ['If you use AI for homework, you should', 'still learn and do your own thinking', 'copy everything', 'never read it', 'hide it from teachers'],
        ['Can AI feel happy or sad like us?', 'No, it does not have feelings', 'Yes, always', 'Only on Sundays', 'Only robots that are blue'],
        ['Before sharing a picture made by AI, we should say that', 'it was made with AI', 'we drew it ourselves', 'it is a real photo', 'nothing'],
        ['Computers that get better by learning from examples use', 'machine learning', 'paper learning', 'water learning', 'sleep learning'],
        ['Which is NOT an example of AI?', 'a pencil', 'a chatbot', 'a voice assistant', 'face unlock']
      ] }
    ] }
  ], units: [
    { t: 'Term 1 mix', s: 'Chapters 1–6 · 12 questions', from: [1, 2, 3, 4, 5, 6], n: 12 },
    { t: 'Term 2 mix', s: 'Chapters 7–12 · 12 questions', from: [7, 8, 9, 10, 11, 12], n: 12 },
    { t: 'Shortcut keys and tools', s: 'WordPad, Word and Paint 3D · 10 questions', from: [4, 5, 6], n: 10 },
    { t: 'Cyber Olympiad practice', s: 'All 12 chapters · 20 questions', from: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], n: 20 }
  ] });
})();

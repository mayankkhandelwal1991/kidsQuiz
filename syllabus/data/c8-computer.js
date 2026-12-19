/* Class 8 Computer — general computer skills for Class 8, in our own words. Format: SYL.course in syllabus/learn.js. */
SYL.course({ cls: 8, id: 'computer', ch: [
{
"n": 1,
"title": "Computer Networks and the Internet",
"unit": "Internet",
"c": [
[
"Networks",
"A **network** links computers to share data and devices. **LAN**: a school or office. **MAN**: a city. **WAN**: across countries; the **Internet** is the biggest WAN.",
"🌐"
],
[
"Devices",
"A **router** sends data between networks; a **switch** connects devices in a LAN; a **modem** links to the internet service provider; **Wi-Fi** is wireless networking.",
"📡"
],
[
"Addresses",
"Every device online has an **IP address**. **DNS** turns names like example.com into IP addresses, like a phone book.",
"📍"
],
[
"How data travels",
"Data is split into **packets**, sent by many routes and joined again. Rules for this are **protocols**: **HTTP/HTTPS** for web pages, **SMTP** for sending email.",
"📦"
]
],
"f": [
[
"A network inside one school is a ____.",
"LAN",
"WAN",
"MAN",
"PAN only"
],
[
"The Internet is the largest ____.",
"WAN",
"LAN",
"MAN",
"PAN"
],
[
"____ turns website names into IP addresses.",
"DNS",
"HTML",
"CPU",
"USB"
],
[
"Data travels on the internet in small ____.",
"packets",
"boxes",
"files only",
"letters"
],
[
"The secure web protocol is ____.",
"HTTPS",
"HTTP",
"FTP",
"SMTP"
]
],
"t": [
[
"A router connects different networks.",
1
],
[
"Every device on the internet has an IP address.",
1
],
[
"Wi-Fi needs network cables to every device.",
0,
"Wi-Fi is wireless."
],
[
"SMTP is used to send email.",
1
]
],
"m": [
[
"LAN",
"local area network"
],
[
"WAN",
"wide area network"
],
[
"router",
"directs data between networks"
],
[
"DNS",
"names to IP addresses"
],
[
"HTTPS",
"secure web pages"
]
],
"d": [
[
"network",
"connected computers sharing data"
],
[
"protocol",
"set of rules for communication"
],
[
"IP address",
"a number that identifies a device online"
],
[
"bandwidth",
"how much data can flow per second"
]
],
"q": [
[
"Why is HTTPS safer than HTTP?",
"It encrypts the data",
"It is faster",
"It uses no internet",
"It has no address"
],
[
"A network covering a school building is a?",
"LAN",
"WAN",
"MAN",
"PAN"
],
[
"Which device directs data between networks?",
"Router",
"Monitor",
"Printer",
"Scanner"
],
[
"Every device on the internet has a unique?",
"IP address",
"Password",
"Keyboard",
"Screen size"
],
[
"Data travels across the internet in small pieces called?",
"Packets",
"Bytes only",
"Files",
"Folders"
],
[
"The largest WAN in the world is the?",
"Internet",
"Intranet",
"LAN",
"Bluetooth"
]
],
"s": {
"q": "LAN or WAN?",
"bins": [
"LAN",
"WAN"
],
"items": [
[
"computer lab in a school",
0
],
[
"home Wi-Fi",
0
],
[
"office floor network",
0
],
[
"the Internet",
1
],
[
"a bank’s network across India",
1
],
[
"airline booking network worldwide",
1
]
]
},
"h": [
[
"Network map",
"🗺️",
"Map your home network.",
[
"List every device using your home Wi-Fi.",
"Find the router.",
"Draw a diagram with lines to the router.",
"Which device uses the most data?"
]
]
]
},
{
"n": 2,
"title": "Number Systems and Data",
"unit": "Basics",
"c": [
[
"Binary",
"Computers use **binary**: only **0 and 1** (off and on). Each digit is a **bit**; **8 bits = 1 byte**.",
"🔢"
],
[
"Converting",
"Binary place values: 1, 2, 4, 8, 16, 32… **1011₂** = 8 + 0 + 2 + 1 = **11**. Decimal 13 → **1101₂**.",
"🔁"
],
[
"Data units",
"1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.",
"📦"
],
[
"Codes",
"Letters are stored as numbers: **ASCII** (A = 65) and **Unicode**, which covers Hindi, Tamil and emoji.",
"🔤"
]
],
"f": [
[
"8 bits make 1 ____.",
"byte",
"kilobyte",
"nibble",
"megabit"
],
[
"Binary 101 = decimal ____.",
"5",
"3",
"6",
"101"
],
[
"1 GB = ____ MB.",
"1024",
"1000",
"100",
"512"
],
[
"Decimal 6 in binary is ____.",
"110",
"101",
"111",
"011"
],
[
"____ can store Hindi letters and emoji.",
"Unicode",
"Binary only",
"ASCII only",
"Morse"
]
],
"t": [
[
"Binary uses only the digits 0 and 1.",
1
],
[
"1 KB = 1024 bytes.",
1
],
[
"Binary 1000 = decimal 8.",
1
],
[
"ASCII covers every script of the world.",
0,
"Unicode covers many more scripts than ASCII."
]
],
"m": [
[
"1",
"binary 1"
],
[
"2",
"binary 10"
],
[
"4",
"binary 100"
],
[
"7",
"binary 111"
],
[
"8",
"binary 1000"
]
],
"d": [
[
"bit",
"a single binary digit"
],
[
"byte",
"a group of 8 bits"
],
[
"binary",
"base-2 number system"
],
[
"Unicode",
"a code for letters of all languages"
]
],
"q": [
[
"What is binary 1111 in decimal?",
"15",
"16",
"11",
"4"
],
[
"Which is the largest?",
"1 TB",
"1 GB",
"1 MB",
"1 KB"
],
[
"Binary uses which digits?",
"0 and 1",
"0 to 9",
"1 and 2",
"A to F"
],
[
"Decimal 10 in binary is?",
"1010",
"1100",
"1001",
"1110"
],
[
"Binary 111 in decimal is?",
"7",
"3",
"111",
"6"
],
[
"1 byte = ?",
"8 bits",
"4 bits",
"16 bits",
"1024 bits"
],
[
"ASCII is a code used to represent?",
"Characters as numbers",
"Pictures",
"Sound",
"Videos"
]
],
"o": [
{
"q": "Smallest to largest",
"items": [
"bit",
"byte",
"kilobyte",
"megabyte",
"gigabyte",
"terabyte"
]
}
],
"h": [
[
"Binary bracelet",
"🧩",
"Write your name in binary.",
[
"Find the ASCII number of each letter of your first name (A = 65).",
"Change each number to 8-bit binary.",
"Use two colours of beads for 0 and 1.",
"Make a bracelet or draw it."
]
]
]
},
{
"n": 3,
"title": "Spreadsheets: Functions and Data",
"unit": "Office tools",
"c": [
[
"Formulas",
"A formula starts with **=**: **=A1+B1**. A **cell reference** like B3 means column B, row 3.",
"📊"
],
[
"Functions",
"**=SUM(A1:A10)**, **=AVERAGE()**, **=MAX()**, **=MIN()**, **=COUNT()**. **=IF(B2>=40,\"Pass\",\"Fail\")** chooses between two results.",
"🧮"
],
[
"Sorting and filtering",
"**Sort** puts data in order (A–Z, high to low). **Filter** shows only the rows you want.",
"🔍"
],
[
"Charts",
"Pie charts show **parts of a whole**; bar/column charts **compare**; line charts show **change over time**.",
"📊"
],
[
"Absolute reference",
"**$A$1** stays fixed when a formula is copied; **A1** changes (relative).",
"📌"
]
],
"f": [
[
"Every formula begins with ____.",
"=",
"+",
"#",
"@"
],
[
"To add A1 to A10 use =____(A1:A10).",
"SUM",
"ADD",
"TOTAL",
"PLUS"
],
[
"A chart showing parts of a whole is a ____ chart.",
"pie",
"line",
"bar",
"scatter"
],
[
"$A$1 is an ____ reference.",
"absolute",
"relative",
"mixed",
"random"
],
[
"=____(B2>=40,\"Pass\",\"Fail\") picks a result.",
"IF",
"SUM",
"MAX",
"COUNT"
]
],
"t": [
[
"=AVERAGE(A1:A5) finds the mean.",
1
],
[
"Filtering deletes the hidden rows forever.",
0,
"Filtering only hides rows; they stay in the sheet."
],
[
"A line chart is good for change over time.",
1
],
[
"C4 means column C, row 4.",
1
]
],
"m": [
[
"SUM",
"adds numbers"
],
[
"AVERAGE",
"mean"
],
[
"MAX",
"largest value"
],
[
"COUNT",
"how many numbers"
],
[
"IF",
"choose by condition"
]
],
"d": [
[
"cell",
"box where a row and column meet"
],
[
"function",
"ready-made formula"
],
[
"range",
"a group of cells like A1:A10"
],
[
"filter",
"show only matching rows"
]
],
"q": [
[
"Marks are in B2:B31. Which finds the top mark?",
"=MAX(B2:B31)",
"=MIN(B2:B31)",
"=SUM(B2:B31)",
"=COUNT(B2:B31)"
],
[
"=AVERAGE(4, 6, 8) gives?",
"6",
"18",
"8",
"4"
],
[
"Which function counts cells with numbers?",
"COUNT",
"SUM",
"MAX",
"MIN"
],
[
"$B$2 is an example of?",
"Absolute reference",
"Relative reference",
"Chart",
"Function name"
],
[
"Arranging data in order is called?",
"Sorting",
"Filtering",
"Merging",
"Formatting"
],
[
"Which chart is best to show change over months?",
"Line chart",
"Pie chart",
"Doughnut chart",
"Map"
]
],
"h": [
[
"Pocket money sheet",
"💰",
"Track spending.",
[
"Make a sheet: Date, Item, Amount.",
"Enter a week of spending (real or pretend).",
"Use =SUM for the total and =MAX for the biggest spend.",
"Draw a pie chart of categories."
]
]
]
},
{
"n": 4,
"title": "Databases",
"unit": "Office tools",
"c": [
[
"What is a database",
"A **database** stores organised data so it can be searched quickly: library books, train bookings, school records.",
"🗂️"
],
[
"Tables",
"Data is stored in **tables**: each **row (record)** is one item; each **column (field)** is one detail like Name or Class.",
"📋"
],
[
"Primary key",
"A **primary key** uniquely identifies each record: roll number, Aadhaar number, book ID.",
"🔑"
],
[
"Queries",
"A **query** asks the database a question, often in **SQL**: SELECT name FROM students WHERE class = 8.",
"🔍"
]
],
"f": [
[
"One row in a table is a ____.",
"record",
"field",
"key",
"query"
],
[
"One column in a table is a ____.",
"field",
"record",
"file",
"form"
],
[
"A field that is unique for each record is the primary ____.",
"key",
"record",
"row",
"name"
],
[
"A question asked to a database is a ____.",
"query",
"form",
"report",
"chart"
]
],
"t": [
[
"A roll number can be a primary key.",
1
],
[
"Two students can share the same primary key.",
0,
"A primary key must be unique."
],
[
"SQL is used to query databases.",
1
],
[
"Train ticket booking uses databases.",
1
]
],
"m": [
[
"record",
"one row"
],
[
"field",
"one column"
],
[
"primary key",
"unique ID"
],
[
"query",
"question to the database"
],
[
"SQL",
"query language"
]
],
"d": [
[
"database",
"organised collection of data"
],
[
"table",
"data in rows and columns"
],
[
"record",
"all details of one item"
],
[
"DBMS",
"software to manage a database"
]
],
"q": [
[
"Which is the best primary key for a library?",
"Book ID",
"Book colour",
"Author name",
"Price"
],
[
"A row in a database table is a?",
"Record",
"Field",
"Key",
"Query"
],
[
"A column in a database table is a?",
"Field",
"Record",
"Form",
"Report"
],
[
"A primary key must be?",
"Unique for each record",
"Blank",
"Repeated",
"Always text"
],
[
"A query is used to?",
"Find specific data",
"Draw pictures",
"Delete the computer",
"Print only"
],
[
"Which is a database program?",
"LibreOffice Base",
"Paint",
"Notepad",
"Calculator"
]
],
"h": [
[
"Book database",
"📚",
"Organise your books.",
[
"Make a table: Book ID, Title, Author, Pages.",
"Enter 10 of your books.",
"Sort by pages.",
"Which author appears most often?"
]
]
]
},
{
"n": 5,
"title": "Web Design with HTML and CSS",
"unit": "Coding",
"c": [
[
"HTML",
"**HTML** builds the structure of a web page with **tags**: <h1> heading, <p> paragraph, <img> picture, <a> link, <ul>/<li> lists, <table> tables.",
"🏗️"
],
[
"Page skeleton",
"<html> wraps the page, <head> holds the <title>, <body> holds what you see.",
"📄"
],
[
"Attributes",
"Tags take **attributes**: <a href=\"page.html\">, <img src=\"cat.jpg\" alt=\"a cat\">. **alt** text helps blind users.",
"🏷️"
],
[
"CSS",
"**CSS** styles the page: colour, font, size, spacing. h1 { color: blue; } A **class** styles many items.",
"🎨"
]
],
"f": [
[
"HTML stands for HyperText ____ Language.",
"Markup",
"Making",
"Machine",
"Main"
],
[
"The tag for a link is <____>.",
"a",
"link",
"href",
"l"
],
[
"The image file is given in the ____ attribute.",
"src",
"alt",
"href",
"link"
],
[
"____ is used to style web pages.",
"CSS",
"SQL",
"DNS",
"RAM"
],
[
"Visible content goes inside the <____> tag.",
"body",
"head",
"title",
"meta"
]
],
"t": [
[
"<h1> is the biggest heading.",
1
],
[
"CSS builds the structure of a page.",
0,
"HTML builds structure; CSS styles it."
],
[
"alt text describes an image.",
1
],
[
"Most tags have an opening and a closing tag.",
1
]
],
"m": [
[
"<p>",
"paragraph"
],
[
"<img>",
"picture"
],
[
"<a>",
"link"
],
[
"<li>",
"list item"
],
[
"<table>",
"table"
]
],
"d": [
[
"tag",
"HTML command in angle brackets"
],
[
"attribute",
"extra information in a tag"
],
[
"CSS",
"language that styles web pages"
],
[
"browser",
"program that shows web pages"
]
],
"q": [
[
"Which line makes a link to about.html?",
"<a href=\"about.html\">About</a>",
"<link about.html>",
"<a src=\"about.html\">",
"<href>about.html</href>"
],
[
"HTML stands for?",
"HyperText Markup Language",
"High Tech Modern Language",
"Home Tool Markup Language",
"Hyperlink Text Making Language"
],
[
"Which tag makes the biggest heading?",
"<h1>",
"<h6>",
"<p>",
"<head>"
],
[
"Which tag adds a picture?",
"<img>",
"<pic>",
"<src>",
"<image1>"
],
[
"CSS is used to?",
"Style web pages",
"Store data",
"Send email",
"Count numbers"
],
[
"Which tag makes a link?",
"<a>",
"<link1>",
"<l>",
"<go>"
]
],
"h": [
[
"My first web page",
"💻",
"Make a page (on a computer).",
[
"Open a text editor and type an HTML skeleton.",
"Add a heading, a paragraph about you and a list of hobbies.",
"Save as me.html and open it in a browser.",
"Add one CSS colour."
]
]
]
},
{
"n": 6,
"title": "Programming with Python",
"unit": "Coding",
"c": [
[
"Python",
"**Python** is an easy, popular programming language. print(\"Hello\") shows text on the screen.",
"🐍"
],
[
"Variables and input",
"age = 13 stores a value. name = input(\"Name? \") reads from the keyboard. int() changes text to a number.",
"📦"
],
[
"Conditions",
"if marks >= 40: print(\"Pass\") else: print(\"Try again\"). **Indentation** (spaces) shows which lines belong together.",
"🔀"
],
[
"Loops",
"for i in range(1, 6): print(i) prints 1 to 5. **while** repeats as long as a condition is true.",
"🔁"
],
[
"Lists",
"fruits = [\"apple\", \"mango\"]. fruits[0] is \"apple\". len(fruits) gives 2.",
"📋"
]
],
"f": [
[
"Python shows output with ____().",
"print",
"show",
"echo",
"write"
],
[
"To read keyboard text use ____().",
"input",
"read",
"get",
"scan"
],
[
"range(1, 6) gives numbers 1 to ____.",
"5",
"6",
"4",
"7"
],
[
"In Python, blocks are shown by ____.",
"indentation",
"brackets only",
"semicolons",
"colours"
],
[
"The first item of a list has index ____.",
"0",
"1",
"-1",
"10"
]
],
"t": [
[
"Python is case-sensitive: Print and print are different.",
1
],
[
"A for loop repeats code.",
1
],
[
"input() always gives a number.",
0,
"It gives text; use int() to make a number."
],
[
"= is used to store a value in a variable.",
1
]
],
"m": [
[
"print()",
"show output"
],
[
"input()",
"take input"
],
[
"if",
"choose"
],
[
"for",
"repeat a fixed number of times"
],
[
"len()",
"length"
]
],
"d": [
[
"variable",
"named box that stores a value"
],
[
"loop",
"code that repeats"
],
[
"bug",
"an error in a program"
],
[
"indentation",
"spaces at the start of a line"
]
],
"q": [
[
"What does print(3 * 4) show?",
"12",
"34",
"3 * 4",
"7"
],
[
"print(3 + 4 * 2) gives?",
"11",
"14",
"10",
"24"
],
[
"Which function takes input from the user?",
"input()",
"print()",
"len()",
"int()"
],
[
"x = 10; if x > 5: print(\"Big\"). Output?",
"Big",
"Nothing",
"Error",
"10"
],
[
"for i in range(1, 4): print(i) prints?",
"1 2 3",
"1 2 3 4",
"0 1 2 3",
"4"
],
[
"nums = [5, 8, 2]; nums[0] is?",
"5",
"8",
"2",
"0"
]
],
"o": [
{
"q": "Order the lines of a program that greets a user",
"items": [
"name = input(\"Name? \")",
"print(\"Hello\", name)",
"print(\"Welcome to Python!\")"
]
}
],
"h": [
[
"Times-table program",
"🐍",
"Code it (on a computer or phone app).",
[
"Write: n = int(input(\"Number? \"))",
"Add: for i in range(1, 11): print(n, \"x\", i, \"=\", n*i)",
"Run it for 7.",
"Change it to print only even multiples."
]
]
]
},
{
"n": 7,
"title": "Algorithms and Flowcharts",
"unit": "Coding",
"c": [
[
"Algorithm",
"An **algorithm** is a clear set of steps to solve a problem, like a recipe.",
"📝"
],
[
"Flowchart symbols",
"**Oval**: start/end. **Parallelogram**: input/output. **Rectangle**: process. **Diamond**: decision (yes/no). **Arrows** show flow.",
"🔺"
],
[
"Decisions and loops",
"A diamond can send the flow back up to make a **loop**: “Is the number < 10? Yes → add 1 and repeat.”",
"🔁"
],
[
"Good algorithms",
"They are **correct**, **finite** (they end), clear, and efficient. **Debugging** means finding and fixing errors.",
"✅"
]
],
"f": [
[
"Start and end are shown by an ____.",
"oval",
"rectangle",
"diamond",
"arrow"
],
[
"A decision is shown by a ____.",
"diamond",
"oval",
"circle",
"parallelogram"
],
[
"Input and output use a ____.",
"parallelogram",
"rectangle",
"oval",
"triangle"
],
[
"Finding and fixing errors is ____.",
"debugging",
"coding",
"typing",
"saving"
]
],
"t": [
[
"An algorithm must end after a finite number of steps.",
1
],
[
"A rectangle in a flowchart is used for processing.",
1
],
[
"Flowcharts cannot show loops.",
0,
"Arrows back from a decision make loops."
],
[
"A recipe is like an algorithm.",
1
]
],
"m": [
[
"oval",
"start / end"
],
[
"rectangle",
"process"
],
[
"diamond",
"decision"
],
[
"parallelogram",
"input / output"
],
[
"arrow",
"direction of flow"
]
],
"d": [
[
"algorithm",
"step-by-step method to solve a problem"
],
[
"flowchart",
"diagram of an algorithm"
],
[
"decision",
"a yes/no choice"
],
[
"debugging",
"finding and fixing errors"
]
],
"q": [
[
"In a flowchart to check if a number is even, which symbol asks “Is n % 2 = 0?”",
"Diamond",
"Oval",
"Parallelogram",
"Rectangle"
],
[
"A step-by-step method to solve a problem is an?",
"Algorithm",
"Antivirus",
"Application",
"Archive"
],
[
"In a flowchart, a diamond shape shows a?",
"Decision",
"Start",
"Process",
"Output only"
],
[
"In a flowchart, the start and end use an?",
"Oval",
"Diamond",
"Rectangle",
"Arrow"
],
[
"A rectangle in a flowchart shows a?",
"Process",
"Decision",
"Start",
"Loop end"
],
[
"A good algorithm must?",
"End after a finite number of steps",
"Run forever",
"Have no steps",
"Skip inputs"
]
],
"o": [
{
"q": "Algorithm to make tea",
"items": [
"Boil water",
"Add tea leaves",
"Add milk and sugar",
"Boil again",
"Strain into a cup"
]
}
],
"h": [
[
"Morning flowchart",
"🔺",
"Draw your routine.",
[
"Draw a flowchart of getting ready for school.",
"Include one decision (Is it raining? → take umbrella).",
"Use the correct shapes.",
"Ask someone to follow it."
]
]
]
},
{
"n": 8,
"title": "Cyber Security and Digital Citizenship",
"unit": "Internet",
"c": [
[
"Threats",
"**Malware** (viruses, worms, ransomware), **phishing** (fake messages that steal passwords) and **hacking** put data at risk.",
"🦠"
],
[
"Protection",
"Strong passwords, **two-factor authentication**, updates, **antivirus**, and never sharing **OTPs**. Check links before clicking.",
"🔐"
],
[
"Digital footprint",
"Everything you post leaves a **digital footprint** that can last for years. Think before you post.",
"👣"
],
[
"Good citizen online",
"Be kind, avoid **cyberbullying**, respect **copyright**, give credit, and tell a trusted adult if something feels wrong. India’s helpline: **1930** and cybercrime.gov.in.",
"🤝"
]
],
"f": [
[
"Fake messages that try to steal passwords are ____.",
"phishing",
"fishing",
"posting",
"surfing"
],
[
"Malware that locks files for money is ____.",
"ransomware",
"firewall",
"antivirus",
"freeware"
],
[
"Never share your ____ with anyone, even if they say they are from a bank.",
"OTP",
"name of school",
"favourite colour",
"city"
],
[
"India’s cybercrime helpline number is ____.",
"1930",
"100",
"108",
"1098"
],
[
"The trail you leave online is your digital ____.",
"footprint",
"handprint",
"password",
"profile only"
]
],
"t": [
[
"A strong password mixes letters, numbers and symbols.",
1
],
[
"It is safe to click every link in a message.",
0,
"Unknown links can be phishing."
],
[
"Two-factor authentication adds extra safety.",
1
],
[
"Copying someone’s work without credit is fine online.",
0,
"Respect copyright and give credit."
]
],
"m": [
[
"phishing",
"fake messages"
],
[
"firewall",
"blocks unsafe traffic"
],
[
"antivirus",
"finds malware"
],
[
"2FA",
"second check"
],
[
"cyberbullying",
"hurting others online"
]
],
"d": [
[
"malware",
"harmful software"
],
[
"phishing",
"tricking people to give secrets"
],
[
"copyright",
"legal right of a creator"
],
[
"privacy",
"keeping personal details safe"
]
],
"q": [
[
"You get a message: “You won a prize! Click and share your bank OTP.” What should you do?",
"Ignore it and tell an adult",
"Click quickly",
"Share the OTP",
"Forward it to friends"
],
[
"Software made to harm a computer is?",
"Malware",
"Firmware",
"Freeware",
"Hardware"
],
[
"A firewall helps to?",
"Block unwanted network traffic",
"Cool the computer",
"Print faster",
"Type faster"
],
[
"Posting kind comments online is part of?",
"Good digital citizenship",
"Phishing",
"Hacking",
"Spamming"
],
[
"Your digital footprint includes?",
"Your posts, likes and searches",
"Your shoe size",
"Your desk",
"Your pencil"
],
[
"Which is safe online behaviour?",
"Not sharing personal details with strangers",
"Sharing your OTP",
"Clicking every link",
"Using one easy password"
]
],
"s": {
"q": "Safe or unsafe online?",
"bins": [
"Safe",
"Unsafe"
],
"items": [
[
"using 2FA",
0
],
[
"updating apps",
0
],
[
"asking an adult about a strange message",
0
],
[
"sharing your password with a friend",
1
],
[
"posting your home address",
1
],
[
"clicking unknown links",
1
]
]
},
"h": [
[
"Password check",
"🔐",
"Make strong passwords (do not share them).",
[
"Write 3 rules for a strong password.",
"Think of a passphrase made of 4 random words.",
"Check your family’s accounts use 2FA (with an adult).",
"Make a safety poster."
]
]
]
},
{
"n": 9,
"title": "Emerging Technologies",
"unit": "Future tech",
"c": [
[
"Artificial intelligence",
"**AI** lets computers learn from **data** to recognise faces, translate languages or suggest videos. AI can make mistakes and can be **biased** if its data is unfair.",
"🤖"
],
[
"Internet of Things",
"**IoT** devices connect everyday things to the internet: smart lights, fitness bands, smart meters.",
"💡"
],
[
"Cloud computing",
"**Cloud** stores files and runs programs on internet servers: Google Drive, online classrooms.",
"☁️"
],
[
"Robotics and more",
"**Robots** work in factories and hospitals. **Drones** deliver medicines. **3D printers** build objects layer by layer. **Virtual reality (VR)** creates simulated worlds.",
"🚁"
]
],
"f": [
[
"AI learns from ____.",
"data",
"paint",
"water",
"noise"
],
[
"A smart bulb controlled by phone is an example of ____.",
"IoT",
"DNS",
"SQL",
"HTML"
],
[
"Storing files on internet servers is ____ computing.",
"cloud",
"paper",
"offline",
"manual"
],
[
"A machine that builds objects layer by layer is a 3D ____.",
"printer",
"scanner",
"mouse",
"monitor"
]
],
"t": [
[
"AI can sometimes make mistakes.",
1
],
[
"Cloud files can be opened from many devices.",
1
],
[
"IoT devices never need the internet.",
0,
"They connect through the internet."
],
[
"Drones can be used to deliver medicines.",
1
]
],
"m": [
[
"AI",
"learns from data"
],
[
"IoT",
"connected everyday things"
],
[
"cloud",
"online storage"
],
[
"3D printing",
"layer-by-layer objects"
],
[
"VR",
"simulated world"
]
],
"d": [
[
"artificial intelligence",
"computers doing tasks that need human-like thinking"
],
[
"bias",
"unfair leaning in decisions"
],
[
"sensor",
"device that detects light, heat or motion"
],
[
"drone",
"aircraft without a pilot on board"
]
],
"q": [
[
"Why should we check AI answers?",
"AI can be wrong or biased",
"AI is always perfect",
"AI has feelings",
"AI never uses data"
],
[
"A smart speaker that answers questions uses?",
"Artificial intelligence",
"A floppy disk",
"A printer",
"A calculator only"
],
[
"Smart bulbs and fans controlled by phone are part of the?",
"Internet of Things (IoT)",
"Intranet",
"LAN only",
"Dark web"
],
[
"Storing files on online servers to access anywhere is?",
"Cloud computing",
"Local storage",
"Formatting",
"Defragmenting"
],
[
"A machine programmed to do tasks, often physical, is a?",
"Robot",
"Router",
"Modem",
"Monitor"
],
[
"A 3D printer makes?",
"Solid objects layer by layer",
"Only paper prints",
"Sounds",
"Websites"
]
],
"h": [
[
"Smart home idea",
"🏠",
"Invent an IoT device.",
[
"Think of a problem at home (plants not watered, lights left on).",
"Design an IoT device to solve it.",
"Draw it and label its sensor.",
"Explain how it uses the internet."
]
]
]
}
] });

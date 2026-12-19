/* Class 10 Computer — general syllabus topics: IT (documents, spreadsheets, databases, online safety), Python and AI, in our own words. Format: SYL.course in syllabus/learn.js. */
SYL.course({ cls: 10, id: 'computer', ch: [
{
"n": 1,
"title": "Advanced Digital Documentation",
"unit": "Information Technology",
"c": [
[
"Styles",
"A **style** is a saved set of formatting (font, size, spacing). Using **Heading 1, Heading 2** styles keeps a long document neat and lets you change all headings at once.",
"🎨"
],
[
"Table of contents",
"If headings use styles, the word processor can build a **table of contents** automatically, with page numbers, and update it later.",
"📓"
],
[
"Images and objects",
"Insert pictures, shapes and charts; set **text wrapping** (square, tight, behind text) and group objects to move them together.",
"🖼️"
],
[
"Templates",
"A **template** is a ready-made document design (letter, résumé, report) you reuse. Your own document can be saved as a template too.",
"📄"
],
[
"Track changes",
"**Track changes** records every edit with the reviewer’s name; the author can **accept or reject** each change. Comments add notes without changing text.",
"✏️"
]
],
"f": [
[
"A saved set of formatting is a ____.",
"style",
"template",
"table",
"macro"
],
[
"A table of contents is made from ____ styles.",
"heading",
"body",
"footer",
"image"
],
[
"A reusable document design is a ____.",
"template",
"style",
"draft",
"theme"
],
[
"____ changes records edits by reviewers.",
"Track",
"Find",
"Undo",
"Save"
],
[
"Text ____ decides how text flows around an image.",
"wrapping",
"spacing",
"case",
"font"
]
],
"t": [
[
"A table of contents can be updated automatically.",
1
],
[
"Track changes deletes the old text without a trace.",
0,
"It keeps a record until you accept or reject."
],
[
"Styles save time in long documents.",
1
],
[
"Templates can only be made by software companies.",
0,
"You can save your own."
]
],
"m": [
[
"style",
"saved formatting"
],
[
"template",
"reusable design"
],
[
"track changes",
"records edits"
],
[
"comment",
"note in the margin"
],
[
"table of contents",
"list of headings with pages"
]
],
"d": [
[
"style",
"named set of formatting options"
],
[
"template",
"ready-made document pattern"
],
[
"text wrapping",
"how text flows around objects"
],
[
"mail merge",
"one letter to many addresses"
]
],
"q": [
[
"Which feature sends one letter to many people with their own names?",
"Mail merge",
"Track changes",
"Templates",
"Styles"
],
[
"Why should you use Heading styles in a long report?",
"They make the table of contents automatic and keep format consistent",
"They add colour only",
"They make the file smaller",
"They print faster"
],
[
"Which feature shows every change a reviewer made?",
"Track changes",
"Mail merge",
"Find",
"Zoom"
],
[
"A ready-made letterhead you can reuse is a?",
"Template",
"Table",
"Style",
"Macro"
],
[
"What are the two files needed for mail merge?",
"Main document and data source",
"Image and video",
"Two templates",
"PDF and Word"
],
[
"Text wrapping decides how text?",
"Flows around a picture",
"Is spell-checked",
"Is saved",
"Is printed"
]
],
"s": {
"q": "Which feature?",
"bins": [
"Styles",
"Track changes",
"Templates"
],
"items": [
[
"make all headings blue at once",
0
],
[
"Heading 1",
0
],
[
"teacher’s edits shown in red",
1
],
[
"accept or reject",
1
],
[
"ready-made résumé",
2
],
[
"school letterhead reused",
2
]
]
},
"h": [
[
"Project report",
"📘",
"Make a neat report.",
[
"Write a 3-page report on any topic.",
"Use Heading 1 and Heading 2 styles.",
"Insert an automatic table of contents.",
"Ask a family member to review with track changes on."
]
]
]
},
{
"n": 2,
"title": "Advanced Spreadsheets",
"unit": "Information Technology",
"c": [
[
"Formulas",
"A formula starts with **=**. Functions: **=SUM(A1:A10)**, **=AVERAGE()**, **=MAX()**, **=MIN()**, **=COUNT()**, **=IF(B2>=33,\"Pass\",\"Fail\")**.",
"🧮"
],
[
"References",
"**Relative** (A1) changes when copied; **absolute** (**$A$1**) stays fixed; mixed ($A1) fixes only one part.",
"📌"
],
[
"Sort and filter",
"**Sort** arranges rows by a column; **filter** shows only rows that match a rule, hiding the rest.",
"🔍"
],
[
"Charts",
"Turn data into a **column, bar, line or pie** chart. Line charts show change over time; pie charts show parts of a whole.",
"📊"
],
[
"What-if tools",
"**Goal seek** finds the input needed for a result; **scenarios** compare different sets of values; **subtotals** and **pivot tables** summarise data.",
"🎯"
]
],
"f": [
[
"Every formula starts with ____.",
"=",
"#",
"@",
"$"
],
[
"$A$1 is an ____ reference.",
"absolute",
"relative",
"mixed",
"empty"
],
[
"=IF(B2>=33,\"Pass\",\"Fail\") shows ____ for 40.",
"Pass",
"Fail",
"40",
"error"
],
[
"A ____ chart shows parts of a whole.",
"pie",
"line",
"bar",
"scatter"
],
[
"____ shows only rows matching a rule.",
"Filter",
"Sort",
"Merge",
"Wrap"
]
],
"t": [
[
"A relative reference changes when copied.",
1
],
[
"A line chart is best for showing parts of a whole.",
0,
"A pie chart is; line charts show change over time."
],
[
"Goal seek works backwards from a target result.",
1
],
[
"Sorting deletes the rows it does not need.",
0,
"Sorting only reorders; it deletes nothing."
]
],
"m": [
[
"=SUM()",
"total"
],
[
"=AVERAGE()",
"mean"
],
[
"=MAX()",
"largest"
],
[
"$A$1",
"absolute reference"
],
[
"pivot table",
"summary of data"
]
],
"d": [
[
"cell",
"box where a row and column meet"
],
[
"range",
"group of cells like A1:A10"
],
[
"function",
"built-in formula like SUM"
],
[
"goal seek",
"finds input for a target result"
]
],
"q": [
[
"=AVERAGE(10, 20, 30) gives…",
"20",
"60",
"30",
"10"
],
[
"In =B2*$C$1, what does $C$1 mean?",
"An absolute reference that does not change when copied",
"A currency value",
"An error",
"A relative reference"
],
[
"Which function counts cells that meet a condition?",
"COUNTIF",
"SUM",
"MAX",
"ROUND"
],
[
"Goal Seek is used to?",
"Find the input value needed for a target result",
"Draw charts",
"Sort data",
"Print sheets"
],
[
"Which chart is best to show parts of a whole?",
"Pie chart",
"Line chart",
"Scatter chart",
"Bar chart only"
],
[
"=IF(A1>=33,\"Pass\",\"Fail\") with A1 = 40 gives?",
"Pass",
"Fail",
"40",
"Error"
]
],
"s": {
"q": "Which chart fits?",
"bins": [
"Line chart",
"Pie chart"
],
"items": [
[
"temperature over a week",
0
],
[
"height growth by year",
0
],
[
"share price by month",
0
],
[
"how a budget is split",
1
],
[
"votes for each party",
1
],
[
"favourite fruit shares in class",
1
]
]
},
"h": [
[
"Marks tracker",
"📊",
"Track your marks.",
[
"Make a sheet with subjects and marks.",
"Use SUM, AVERAGE and MAX.",
"Add IF to show Pass/Fail.",
"Draw a column chart."
]
]
]
},
{
"n": 3,
"title": "Databases and SQL",
"unit": "Information Technology",
"c": [
[
"Database",
"A **database** stores organised data in **tables**. A **DBMS** (like LibreOffice Base, MySQL) manages it.",
"🗂️"
],
[
"Rows and columns",
"A **record** (row) is one item; a **field** (column) is one property. A **primary key** uniquely identifies each record, e.g. roll number.",
"🔑"
],
[
"SQL",
"**SQL** (Structured Query Language) talks to a database: **SELECT** reads, **INSERT** adds, **UPDATE** changes, **DELETE** removes.",
"💬"
],
[
"Queries",
"SELECT name FROM students **WHERE** marks > 80 **ORDER BY** marks DESC; picks matching rows and sorts them.",
"🔍"
],
[
"Forms and reports",
"**Forms** make it easy to enter data; **reports** present data neatly for printing.",
"📋"
]
],
"f": [
[
"A row in a table is a ____.",
"record",
"field",
"key",
"query"
],
[
"A column in a table is a ____.",
"field",
"record",
"form",
"report"
],
[
"A unique identifier is the ____ key.",
"primary",
"secret",
"foreign",
"main"
],
[
"SQL command to read data: ____.",
"SELECT",
"INSERT",
"DELETE",
"UPDATE"
],
[
"The ____ clause filters rows in SQL.",
"WHERE",
"FROM",
"ORDER",
"INTO"
]
],
"t": [
[
"Two students can share the same primary key.",
0,
"A primary key must be unique."
],
[
"UPDATE changes existing data.",
1
],
[
"ORDER BY sorts the result.",
1
],
[
"A report is used to type in new data.",
0,
"Forms are for entry; reports are for presenting."
]
],
"m": [
[
"SELECT",
"read data"
],
[
"INSERT",
"add rows"
],
[
"UPDATE",
"change data"
],
[
"DELETE",
"remove rows"
],
[
"WHERE",
"filter condition"
]
],
"d": [
[
"database",
"organised collection of data"
],
[
"primary key",
"field that uniquely identifies a record"
],
[
"query",
"question asked to a database"
],
[
"DBMS",
"software that manages databases"
]
],
"q": [
[
"Which query lists students with marks above 90?",
"SELECT * FROM students WHERE marks > 90;",
"SELECT marks > 90;",
"DELETE FROM students WHERE marks > 90;",
"INSERT students 90;"
],
[
"A field that uniquely identifies each record is the?",
"Primary key",
"Foreign key",
"Form",
"Report"
],
[
"Which SQL word adds a new row?",
"INSERT",
"SELECT",
"DROP",
"ORDER"
],
[
"“SELECT name FROM students ORDER BY marks DESC;” lists names?",
"From highest marks to lowest",
"From lowest to highest",
"Alphabetically",
"Randomly"
],
[
"In a database table, a row is also called a?",
"Record",
"Field",
"Query",
"Key"
],
[
"Why use a database instead of many spreadsheets?",
"It avoids repeated data and finds information quickly",
"It looks nicer",
"It needs no computer",
"It cannot be shared"
]
],
"s": {
"q": "Record or field?",
"bins": [
"Record (row)",
"Field (column)"
],
"items": [
[
"all details of Asha",
0
],
[
"one book’s full entry",
0
],
[
"Name",
1
],
[
"Marks",
1
],
[
"Date of birth",
1
],
[
"one customer’s order",
0
]
]
},
"h": [
[
"Family library",
"📚",
"Make a small database.",
[
"List 10 books at home.",
"Make a table: ID, Title, Author, Year.",
"Pick a primary key.",
"Sort by year and find books after 2015."
]
]
]
},
{
"n": 4,
"title": "Web Applications and Online Safety",
"unit": "Information Technology",
"c": [
[
"Web applications",
"Apps that run in a browser: **e-mail, online banking, e-reservation, e-learning, e-governance (DigiLocker), online shopping**.",
"🌐"
],
[
"Netiquette",
"Good online manners: be polite, do not type in ALL CAPS (it means shouting), respect privacy, give credit for others’ work.",
"🙂"
],
[
"Safe passwords",
"Use **long** passwords mixing letters, numbers and symbols; never share **OTPs**; turn on **two-factor authentication**.",
"🔐"
],
[
"Threats",
"**Phishing** (fake messages that steal details), **malware** (viruses, ransomware), **identity theft**, **cyberbullying**. Report cybercrime at **1930** or cybercrime.gov.in.",
"⚠️"
],
[
"Health and ergonomics",
"Sit straight, keep the screen at eye level, take breaks (20-20-20 rule: every 20 min look 20 ft away for 20 s).",
"🪑"
]
],
"f": [
[
"Fake messages that steal details are ____.",
"phishing",
"netiquette",
"backup",
"firewall"
],
[
"Typing in ALL CAPS means ____.",
"shouting",
"whispering",
"joking",
"thanking"
],
[
"Never share your ____ with anyone.",
"OTP",
"name",
"school",
"city"
],
[
"India’s cybercrime helpline is ____.",
"1930",
"100",
"108",
"1098"
],
[
"Every 20 minutes, look ____ feet away for 20 seconds.",
"20",
"2",
"200",
"10"
]
],
"t": [
[
"A strong password is short and easy to guess.",
0,
"It should be long and mixed."
],
[
"Two-factor authentication adds extra security.",
1
],
[
"Copying someone’s work without credit is fine online.",
0,
"Always give credit."
],
[
"Ransomware locks files and demands money.",
1
]
],
"m": [
[
"phishing",
"fake messages for details"
],
[
"malware",
"harmful software"
],
[
"firewall",
"blocks unsafe traffic"
],
[
"netiquette",
"online manners"
],
[
"DigiLocker",
"e-governance documents"
]
],
"d": [
[
"cyberbullying",
"hurting someone online"
],
[
"two-factor authentication",
"login needing a second proof"
],
[
"malware",
"software made to harm"
],
[
"e-governance",
"government services online"
]
],
"q": [
[
"You get an SMS: “Your bank account is blocked, click here.” You should…",
"Not click; check with the bank directly",
"Click quickly",
"Share the OTP",
"Forward to friends"
],
[
"Which is a strong password?",
"T!ger#2026rIver",
"password",
"123456",
"myname"
],
[
"Phishing is?",
"Fake messages that trick you into sharing details",
"A fishing game",
"A safe login",
"An antivirus"
],
[
"Good posture at the computer includes?",
"Screen at eye level and feet flat on the floor",
"Lying in bed",
"Screen very close",
"Bending the neck down"
],
[
"Netiquette means?",
"Polite and responsible behaviour online",
"Fast internet",
"A browser",
"A type of virus"
],
[
"Two-factor authentication adds?",
"A second check, such as an OTP, after the password",
"A second password only",
"A faster login",
"No security"
]
],
"s": {
"q": "Safe or unsafe?",
"bins": [
"Safe",
"Unsafe"
],
"items": [
[
"using a long passphrase",
0
],
[
"logging out on shared computers",
0
],
[
"checking website addresses",
0
],
[
"sharing OTP on call",
1
],
[
"clicking prize links",
1
],
[
"one password everywhere",
1
]
]
},
"h": [
[
"Family safety check",
"🛡️",
"Help your family stay safe.",
[
"Check if family phones have screen locks.",
"Turn on two-factor login where possible.",
"Teach one elder how to spot phishing.",
"Save 1930 in their contacts."
]
]
]
},
{
"n": 5,
"title": "Python: Strings, Lists and Dictionaries",
"unit": "Python",
"c": [
[
"Strings",
"Text in quotes: s = \"India\". **s[0]** is \"I\", **len(s)** is 5, **s.upper()** is \"INDIA\", **s[1:3]** is \"nd\" (slicing).",
"🔤"
],
[
"Lists",
"A list holds many items: marks = [70, 85, 90]. **append()** adds, **remove()** deletes, **sort()** arranges. Lists can change (**mutable**).",
"📋"
],
[
"Loops over lists",
"for m in marks: print(m). Use **sum(marks)/len(marks)** for the average.",
"🔁"
],
[
"Dictionaries",
"Key–value pairs: d = {\"Asha\": 90, \"Ravi\": 82}. **d[\"Asha\"]** gives 90; **d[\"Neha\"] = 77** adds a pair.",
"📖"
],
[
"Tuples",
"Like lists but **cannot be changed** (immutable): point = (3, 4). Good for fixed data.",
"🔒"
]
],
"f": [
[
"len(\"India\") = ____.",
"5",
"4",
"6",
"1"
],
[
"\"India\"[0] = ____.",
"I",
"n",
"a",
"0"
],
[
"marks.____(95) adds 95 to the end.",
"append",
"remove",
"sort",
"add"
],
[
"A dictionary stores ____–value pairs.",
"key",
"index",
"list",
"loop"
],
[
"A tuple is ____.",
"immutable",
"mutable",
"a loop",
"a key"
]
],
"t": [
[
"Python indexes start at 0.",
1
],
[
"A tuple can be changed after creation.",
0,
"Tuples are immutable."
],
[
"d[\"Asha\"] reads the value for key \"Asha\".",
1
],
[
"\"abc\".upper() gives \"Abc\".",
0,
"It gives \"ABC\"."
]
],
"m": [
[
"\"hi\"",
"string"
],
[
"[1, 2, 3]",
"list"
],
[
"(1, 2)",
"tuple"
],
[
"{\"a\": 1}",
"dictionary"
],
[
"len()",
"number of items"
]
],
"d": [
[
"string",
"sequence of characters"
],
[
"list",
"ordered, changeable collection"
],
[
"dictionary",
"collection of key–value pairs"
],
[
"slicing",
"taking a part of a sequence"
]
],
"q": [
[
"What does [3, 1, 2].sort() make the list?",
"[1, 2, 3]",
"[3, 2, 1]",
"[3, 1, 2]",
"6"
],
[
"\"python\"[2:4] = ?",
"\"th\"",
"\"yt\"",
"\"pyt\"",
"\"ho\""
],
[
"len(\"India\") gives?",
"5",
"4",
"6",
"\"India\""
],
[
"What does nums.append(7) do?",
"Adds 7 to the end of the list",
"Removes 7",
"Sorts the list",
"Makes a new list"
],
[
"marks = {\"Asha\": 90}. What is marks[\"Asha\"]?",
"90",
"\"Asha\"",
"Error",
"None"
],
[
"Which of these cannot be changed after it is made?",
"Tuple",
"List",
"Dictionary",
"Set"
],
[
"\"Hello\".upper() gives?",
"\"HELLO\"",
"\"hello\"",
"\"Hello\"",
"Error"
]
],
"s": {
"q": "Which type?",
"bins": [
"List",
"Tuple",
"Dictionary"
],
"items": [
[
"[5, 6, 7]",
0
],
[
"[\"red\", \"blue\"]",
0
],
[
"(10, 20)",
1
],
[
"(\"a\", \"b\")",
1
],
[
"{\"x\": 1}",
2
],
[
"{\"Asha\": 90}",
2
]
]
},
"h": [
[
"Phone book",
"📱",
"Write a tiny program.",
[
"Make a dictionary of 5 names and phone numbers.",
"Ask the user for a name with input().",
"Print the number if found, else “Not found”.",
"Add a new contact from input."
]
]
]
},
{
"n": 6,
"title": "AI: Data Science and Statistics",
"unit": "Artificial Intelligence",
"c": [
[
"AI project cycle",
"**Problem scoping → data acquisition → data exploration → modelling → evaluation → deployment**.",
"🔄"
],
[
"Data science",
"**Data science** finds patterns in data to make predictions: e.g. a shop predicting how many samosas to make.",
"📊"
],
[
"Data sources",
"Surveys, sensors, websites, open government data (data.gov.in), cameras. Data must be **reliable** and **collected ethically**.",
"📦"
],
[
"Statistics in AI",
"**Mean, median, mode**, range and **standard deviation** summarise data; graphs show trends and outliers.",
"📊"
],
[
"Python tools",
"**NumPy** (numbers and arrays), **Pandas** (tables), **Matplotlib** (graphs) are popular Python libraries for data science.",
"🐍"
]
],
"f": [
[
"The first stage of the AI project cycle is problem ____.",
"scoping",
"testing",
"coding",
"selling"
],
[
"____ is a Python library for tables.",
"Pandas",
"Paint",
"Excel",
"Google"
],
[
"____ draws graphs in Python.",
"Matplotlib",
"NumPy",
"Pandas",
"SQL"
],
[
"An unusual value far from others is an ____.",
"outlier",
"average",
"index",
"label"
],
[
"India’s open data portal is data.gov.____.",
"in",
"com",
"org",
"net"
]
],
"t": [
[
"Data science uses past data to make predictions.",
1
],
[
"Data can be taken from people without asking.",
0,
"Data must be collected ethically, with consent."
],
[
"Standard deviation shows how spread out data is.",
1
],
[
"Deployment comes before modelling.",
0,
"Modelling and evaluation come first."
]
],
"m": [
[
"NumPy",
"arrays of numbers"
],
[
"Pandas",
"data tables"
],
[
"Matplotlib",
"graphs"
],
[
"mean",
"average"
],
[
"outlier",
"unusual value"
]
],
"d": [
[
"data science",
"finding patterns in data"
],
[
"dataset",
"collection of data"
],
[
"outlier",
"value far from the rest"
],
[
"deployment",
"putting the model into real use"
]
],
"q": [
[
"A school wants to predict canteen demand. Which data helps most?",
"Past daily sales and attendance",
"Students’ favourite colours",
"Teachers’ names",
"Bus numbers"
],
[
"What is the first stage of the AI project cycle?",
"Problem scoping",
"Evaluation",
"Modelling",
"Deployment"
],
[
"Mean of 4, 6, 8 is?",
"6",
"18",
"8",
"4"
],
[
"Which Python library is used for tables of data?",
"Pandas",
"Turtle",
"Tkinter",
"Pygame"
],
[
"Data collected by surveys you run yourself is?",
"Primary data",
"Secondary data",
"Fake data",
"Big data only"
],
[
"Why is clean, correct data important for AI?",
"Wrong data gives wrong predictions",
"It is not important",
"It makes code longer",
"AI fixes it alone"
]
],
"s": {
"q": "Which stage of the AI cycle?",
"bins": [
"Problem scoping",
"Data acquisition",
"Evaluation"
],
"items": [
[
"decide what problem to solve",
0
],
[
"4Ws canvas",
0
],
[
"run a survey",
1
],
[
"collect sensor readings",
1
],
[
"check accuracy on test data",
2
],
[
"compare model results",
2
]
]
},
"h": [
[
"Data detective",
"🔎",
"Analyse real data.",
[
"Record family screen time for 7 days.",
"Find mean, median and mode.",
"Draw a bar graph.",
"Write one finding and one suggestion."
]
]
]
},
{
"n": 7,
"title": "AI: Computer Vision",
"unit": "Artificial Intelligence",
"c": [
[
"What CV is",
"**Computer vision** lets computers understand **images and videos**: face unlock, number-plate reading, self-driving cars, medical scans.",
"👁️"
],
[
"Pixels",
"A digital image is a grid of **pixels**. In greyscale each pixel is 0 (black) to **255** (white); colour images use **RGB**: three values per pixel.",
"🟦"
],
[
"CV tasks",
"**Classification** (what is it?), **localisation** (where?), **object detection** (many objects), **instance segmentation** (exact outline of each object).",
"🎯"
],
[
"How it learns",
"Images pass through **filters** (convolution) to find edges and shapes; a **CNN** (convolutional neural network) learns features layer by layer.",
"🧠"
],
[
"Tools",
"**OpenCV** is a popular library for image work: resize, crop, change colour, detect faces.",
"🔧"
]
],
"f": [
[
"The smallest dot of a digital image is a ____.",
"pixel",
"byte",
"bit",
"line"
],
[
"Greyscale values range from 0 to ____.",
"255",
"100",
"1",
"1000"
],
[
"Colour images use ____ values.",
"RGB",
"CMYK",
"HTML",
"SQL"
],
[
"A ____ is a network used for images.",
"CNN",
"LAN",
"VPN",
"URL"
],
[
"OpenCV is a library for ____.",
"images",
"sounds",
"tables",
"text"
]
],
"t": [
[
"0 in greyscale is white.",
0,
"0 is black; 255 is white."
],
[
"Face unlock uses computer vision.",
1
],
[
"Object detection can find many objects in one picture.",
1
],
[
"Pixels are only in black-and-white images.",
0,
"All digital images are made of pixels."
]
],
"m": [
[
"classification",
"what is in the image"
],
[
"localisation",
"where one object is"
],
[
"object detection",
"many objects with boxes"
],
[
"segmentation",
"exact outlines"
],
[
"RGB",
"red, green, blue"
]
],
"d": [
[
"pixel",
"smallest unit of a digital image"
],
[
"resolution",
"number of pixels in an image"
],
[
"convolution",
"sliding a filter over an image"
],
[
"computer vision",
"AI that understands images"
]
],
"q": [
[
"Which uses computer vision?",
"Reading number plates at a toll",
"Spell check",
"A calculator",
"Sending e-mail"
],
[
"A colour pixel is usually stored as values of?",
"Red, Green and Blue",
"Black and White only",
"Cyan only",
"Sound"
],
[
"Finding where objects are in a picture is called?",
"Object detection",
"Spell check",
"Translation",
"Sorting"
],
[
"Pixel values in a grayscale image range from?",
"0 to 255",
"0 to 10",
"1 to 100",
"−1 to 1"
],
[
"Which is a use of computer vision in phones?",
"Face unlock",
"Calculator",
"Alarm",
"Torch"
],
[
"Why does a CV model need many labelled images?",
"To learn patterns that tell objects apart",
"To fill memory",
"To look good",
"It does not need any"
]
],
"s": {
"q": "Computer vision or not?",
"bins": [
"Uses CV",
"Does not"
],
"items": [
[
"face unlock",
0
],
[
"self-driving car camera",
0
],
[
"crop disease from leaf photos",
0
],
[
"voice assistant",
1
],
[
"spreadsheet formulas",
1
],
[
"music playlist",
1
]
]
},
"h": [
[
"Pixel art",
"🎨",
"See how pixels work.",
[
"Draw a 10 × 10 grid.",
"Make a simple picture by filling squares.",
"Write each square as 0 (black) or 255 (white).",
"Ask a friend to redraw it from your numbers."
]
]
]
},
{
"n": 8,
"title": "AI: Natural Language Processing",
"unit": "Artificial Intelligence",
"c": [
[
"What NLP is",
"**Natural Language Processing** helps computers understand human language: chatbots, translation, voice assistants, spam filters, auto-correct.",
"💬"
],
[
"Chatbots",
"**Script bots** follow fixed rules and give limited answers; **smart bots** (AI) learn and handle open questions.",
"🤖"
],
[
"Text processing",
"**Sentence segmentation** → **tokenisation** (split into words) → remove **stopwords** (a, the, is) → **stemming/lemmatisation** (playing → play).",
"✂️"
],
[
"Bag of words",
"Count how often each word appears; the counts become numbers the computer can use.",
"👜"
],
[
"TF-IDF",
"**Term frequency × inverse document frequency** gives high value to words that are common in one document but rare in others — the important words.",
"⚖️"
]
],
"f": [
[
"NLP stands for Natural Language ____.",
"Processing",
"Programming",
"Protocol",
"Picture"
],
[
"Splitting text into words is ____.",
"tokenisation",
"sorting",
"printing",
"merging"
],
[
"Words like “the” and “is” are ____.",
"stopwords",
"keywords",
"tokens only",
"verbs"
],
[
"“playing” → “play” is ____.",
"stemming",
"tokenising",
"translating",
"counting"
],
[
"Bots that follow fixed rules are ____ bots.",
"script",
"smart",
"vision",
"data"
]
],
"t": [
[
"Google Translate uses NLP.",
1
],
[
"Script bots learn from every chat.",
0,
"Smart bots learn; script bots follow rules."
],
[
"Stopwords carry the most meaning.",
0,
"They carry little meaning and are often removed."
],
[
"TF-IDF finds important words in a document.",
1
]
],
"m": [
[
"tokenisation",
"split into words"
],
[
"stopwords",
"common filler words"
],
[
"lemmatisation",
"word to its base form"
],
[
"bag of words",
"word counts"
],
[
"chatbot",
"program that chats"
]
],
"d": [
[
"NLP",
"AI that understands human language"
],
[
"token",
"one piece of text, often a word"
],
[
"corpus",
"a large collection of text"
],
[
"sentiment analysis",
"finding emotion in text"
]
],
"q": [
[
"Which is an NLP task?",
"Finding if a review is positive or negative",
"Detecting faces",
"Predicting rainfall from numbers",
"Sorting marks"
],
[
"Breaking text into words is called?",
"Tokenisation",
"Stemming",
"Compiling",
"Pixelation"
],
[
"Removing common words like “is”, “the” is called removing?",
"Stopwords",
"Tokens",
"Pixels",
"Labels"
],
[
"Bag of Words counts?",
"How often each word appears",
"Word meanings",
"Letters only",
"Grammar mistakes"
],
[
"Which is a chatbot example?",
"A help assistant on a website that answers questions",
"A printer",
"A spreadsheet",
"A camera"
],
[
"Stemming changes “playing” to?",
"play",
"player",
"played",
"plays"
]
],
"s": {
"q": "Script bot or smart bot?",
"bins": [
"Script bot",
"Smart bot"
],
"items": [
[
"fixed menu of options",
0
],
[
"“Press 1 for balance”",
0
],
[
"learns from new chats",
1
],
[
"answers open questions",
1
],
[
"understands varied wording",
1
],
[
"same reply every time",
0
]
]
},
"h": [
[
"Word counter",
"🔢",
"Make a bag of words.",
[
"Take three sentences from a newspaper.",
"Remove stopwords.",
"Count each remaining word.",
"Which word matters most?"
]
]
]
},
{
"n": 9,
"title": "Evaluating AI Models",
"unit": "Artificial Intelligence",
"c": [
[
"Why evaluate",
"A model must be tested on **new (test) data** it has not seen, to check if it really works.",
"🧪"
],
[
"Confusion matrix",
"Compares predictions with reality: **TP** (true positive), **TN** (true negative), **FP** (false positive), **FN** (false negative).",
"🔲"
],
[
"Accuracy",
"**Accuracy = (TP + TN) ÷ total**. Good when classes are balanced.",
"✅"
],
[
"Precision and recall",
"**Precision = TP ÷ (TP + FP)**: of the “yes” predictions, how many were right. **Recall = TP ÷ (TP + FN)**: of the real “yes” cases, how many were found.",
"🎯"
],
[
"F1 score",
"**F1 = 2 × Precision × Recall ÷ (Precision + Recall)**: one number that balances both. Close to 1 is good.",
"⚖️"
]
],
"f": [
[
"Accuracy = (TP + TN) ÷ ____.",
"total",
"TP",
"FP",
"FN"
],
[
"Precision = TP ÷ (TP + ____).",
"FP",
"FN",
"TN",
"total"
],
[
"Recall = TP ÷ (TP + ____).",
"FN",
"FP",
"TN",
"total"
],
[
"A good F1 score is close to ____.",
"1",
"0",
"100",
"−1"
],
[
"Models should be tested on ____ data.",
"unseen",
"training",
"the same",
"random"
]
],
"t": [
[
"A false positive means predicting “yes” when it was really “no”.",
1
],
[
"Testing on training data proves a model works well.",
0,
"It must be tested on unseen data."
],
[
"F1 balances precision and recall.",
1
],
[
"High recall means few real cases are missed.",
1
]
],
"m": [
[
"TP",
"predicted yes, really yes"
],
[
"TN",
"predicted no, really no"
],
[
"FP",
"predicted yes, really no"
],
[
"FN",
"predicted no, really yes"
],
[
"F1",
"balance of precision and recall"
]
],
"d": [
[
"accuracy",
"share of all predictions that are right"
],
[
"precision",
"share of yes-predictions that are right"
],
[
"recall",
"share of real yes-cases found"
],
[
"overfitting",
"doing well on training data but badly on new data"
]
],
"q": [
[
"TP = 40, TN = 50, FP = 5, FN = 5. Accuracy?",
"90%",
"80%",
"95%",
"40%"
],
[
"TP = 30, FP = 10. Precision?",
"0.75",
"0.25",
"0.30",
"1.0"
],
[
"Recall = TP ÷ (TP + FN). If TP = 45 and FN = 5, recall is?",
"0.9",
"0.45",
"0.5",
"0.1"
],
[
"A model says a healthy person is ill. This is a?",
"False positive",
"True positive",
"False negative",
"True negative"
],
[
"Why can accuracy be misleading?",
"When one class is much bigger than the other",
"It is always wrong",
"It ignores TP",
"It is a percentage"
],
[
"F1 score combines?",
"Precision and recall",
"Accuracy and speed",
"TP and TN only",
"Data and code"
],
[
"For detecting a serious disease, which matters most?",
"High recall — missing a sick person is costly",
"Low accuracy",
"Only speed",
"Low precision only"
]
],
"s": {
"q": "Which mistake?",
"bins": [
"False positive",
"False negative"
],
"items": [
[
"spam filter blocks a real mail",
0
],
[
"alarm rings with no fire",
0
],
[
"test says sick, person is healthy",
0
],
[
"spam reaches the inbox",
1
],
[
"fire but no alarm",
1
],
[
"sick person told healthy",
1
]
]
},
"h": [
[
"Weather guesser",
"🌦️",
"Evaluate your own predictions.",
[
"Each morning for 10 days, predict rain: yes or no.",
"Record what really happened.",
"Make a confusion matrix.",
"Find your accuracy and precision."
]
]
]
}
] });

# Change 1 — "Teachers" custom store listing · December 2026

A **custom store listing** is a second version of the store page with its own text and pictures. This one speaks to teachers and tuition centres, and only people who open its own link see it. Everyone else still sees Default (or Hindi).

## How to set it up

1. Play Console → **Grow users → Store presence → Custom store listings → Create custom store listing**.
2. Name: `Teachers`. Targeting: **Custom store listing URL**. Play makes a link like
   `https://play.google.com/store/apps/details?id=com.mk.kidsquiz&listing=teachers`
3. Paste the text below and upload the graphics from this folder.
4. Send me the link Play gives you. I'll change the QR code on the teacher poster (`promo/teacher-poster`) to open this listing.

| Field | File |
|---|---|
| Feature graphic | `feature-graphic.png` (1024 × 500) |
| Phone screenshots | `screenshots/01 … 06` (1080 × 1920), in this order |

**Add 2–3 real teacher-mode screenshots from your phone.** Teacher mode needs a Google sign-in, so it couldn't be captured automatically. On your phone, switch to Teacher mode and take screenshots of:
- (a) a class with its code and the WhatsApp button,
- (b) the "Give a test" sheet showing the timer and due date,
- (c) the results of a finished test.

Put them in as screenshots 2–4. Play allows up to 8.

Remake the images: `python3 PlayStoreThings/store-listing/make-listing.py teach`

---

## App name (max 30)

```
Kids Quiz for Teachers
```
(22 characters.)

## Short description (max 80)

```
Free class code: give quizzes & stories as homework, see every child's score
```
(76 characters.)

## Full description (max 4000)

```
Kids Quiz is a free homework and practice app for teachers and tuition centres with children in LKG, UKG and Class 1 to 5. Give your class a quiz in 2 minutes, and see who finished and what they found hard.

🏫 YOUR CLASS IN 4 STEPS
1. Sign in with Google and choose "A teacher"
2. Make a free class code (e.g. "Class 3 B")
3. Share the code in your parents' WhatsApp group. Children join with the code, or find you by name and send a request you accept
4. Give a test — children get a notification on the phone

📝 WHAT YOU CAN GIVE
• Quizzes from 20 subjects at NCERT level: Maths, English, Hindi, GK, Science, EVS, Computers, Reasoning and more
• Your own questions — type them in, with 4 options
• Read-aloud stories with a short quiz after, including lesson stories from the syllabus
• A time limit and a due date for every test

📊 SEE EVERY ANSWER
• Who finished and who didn't — remind late children on WhatsApp
• Scores, time taken and the hardest questions
• An optional class ranking to motivate the class
• Preview any quiz first; nothing is scored in preview

👶 MADE FOR SMALL CHILDREN
Every LKG and UKG question is read aloud, with big pictures and big buttons, so children who can't read yet can play alone. Children can also practise on their own with Olympiad papers for Class 1–5, Fast Maths, Speak English, Brain Gym and 54 learning games.

👨‍👩‍👧 PARENTS STAY IN THE LOOP
Parents get a weekly progress report and certificates, and can share them on WhatsApp.

🔒 SAFE FOR SCHOOLS
• Teachers see a child's first name only
• No chat, no real money, nothing to buy
• Child-safe ads only, never personalised, never during a test
• Up to 10 classes per child, so tuition and school can both use it

Free for teachers, free for children. Make a class code today! 🦉
```

## Screenshots (in this order)

| # | File | Caption on the image |
|---|---|---|
| 1 | `01-class-code.png` | Give your class a quiz in 2 minutes |
| 2 | `02-subjects.png` | Quizzes for every subject |
| 3 | `03-story-homework.png` | Stories as homework |
| 4 | `04-fast-maths.png` | Fast maths & skills practice |
| 5 | `05-olympiad.png` | Olympiad practice (children practise on their own) |
| 6 | `06-parents-report.png` | Parents see every week |

## Where to use the link

- The QR code on the teacher poster (once you send me the link)
- Messages to teachers, tuition centres and school WhatsApp groups
- A "For teachers" link on the website

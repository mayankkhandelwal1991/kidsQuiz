# Kids Quiz admin — Players portal

**Page:** `admin/users.html` (live: `https://mayankkhandelwal1991.github.io/kidsQuiz/admin/users.html`)

- Sign in with Google. Only the admin account set in the Firebase rules gets in;
  everyone else sees "Not an admin".
- Lists every player (Google and guest) from Firebase: name, ID, type, points,
  plays, time played, first seen / last active. Search, filter, sort, CSV export.
- Click a player: best scores, recent plays and visits.
- Delete one player, or tick several and "Delete selected": removes their
  leaderboard entries, play history (`attempts`) and visits (`sessions`).
  Type DELETE to confirm. Their Google sign-in account itself stays — remove it
  in Firebase console → Authentication if needed.

## Firebase rules (required)

The page has no secret in it; the Realtime Database rules are what protect the data.
Firebase console → Realtime Database → Rules: add these to the existing rules
(replace `ADMIN_EMAIL` with the admin Google address), then **Publish**.

```
"admin":        { ".read":  "<ADMIN>", ".write": "<ADMIN>" },
"config":       { ".read":  true,      ".write": "<ADMIN>" },
"attempts":     { ".write": "<ADMIN>", ...existing children... },
"sessions":     { ".write": "<ADMIN>", ...existing children... },
"leaderboards": { ".write": "<ADMIN>", ...existing children... }
```

where `<ADMIN>` is:

```
auth != null && auth.token.email == 'ADMIN_EMAIL' && auth.token.email_verified == true
```

Reading `/admin` is how the page checks access, so without the `"admin"` rule
nobody (not even the admin) gets in.

## App settings (📱 tab) → `config/app`

Read by the Android app on every launch (saved on the phone for offline) and by
the web pages: reminder (off / daily / weekly, time, day, text), offline play,
"Share my score" button, floating 🏆 in the app, banner ad, full-screen ad
frequency and quit ads. Needs the `"config"` rule above (public read so the app
can fetch it without signing in; only the admin can change it).

## Coins (🪙 tab) → `config/app/coins`, wallets → `wallets/<player>`

Rule (add next to "config"):

```
"wallets": {
  ".read": true,
  ".write": "<ADMIN>",
  "$player": {
    ".write": "(auth != null && auth.uid === $player) || $player.beginsWith('g_')",
    ".validate": "!newData.exists() || (newData.child('coins').isNumber() && newData.child('coins').val() >= 0)"
  }
}
```
Signed-in players can only change their own wallet; guest wallets (`g_…`) have
no sign-in, so they are open like guest scores. The admin can set or delete any.

## Weekly leagues → `leagues/<week>/<group>/<player>`

Used by the Fun zone (games/kq-play.js). `<week>` is the Monday (e.g. `2026-11-23`),
`<group>` is `c3` (Class 3), `c0` (LKG), `cu` (UKG) or `k_<CODE>` (class code).
Each row: `{ n: first name, cc: country, p: points, t: time }`. Add next to "wallets":

```
"leagues": {
  ".read": true,
  ".write": "<ADMIN>",
  "$week": {
    "$group": {
      ".indexOn": ["p"],
      "$player": {
        ".write": "(auth != null && auth.uid === $player) || $player.beginsWith('g_')",
        ".validate": "!newData.exists() || (newData.child('p').isNumber() && newData.child('p').val() >= 0 && newData.child('p').val() <= 100000 && newData.child('n').isString() && newData.child('n').val().length <= 20)"
      }
    }
  }
}
```
Without this rule the league screen says "Leagues are not switched on yet".

The complete rules (with the real admin e-mail) are in `admin/firebase-rules.json` on the
server only — it is in `.gitignore`, so it never goes to the public GitHub repo.
Old weeks can be deleted from the Firebase console any time.

## Instagram from GitHub Pages (no PHP server) — Instagram Studio "browser mode"

`admin/index.html` opened on **github.io** switches to browser mode automatically
(or add `?mode=browser`). It talks to Instagram directly from the browser; photos and
videos are put on a small **public media repo** that GitHub Pages serves, so Instagram
can download them. After posting, the file is deleted again (checkbox).

One-time setup:
1. **Media repo:** GitHub → New repository → name `kq-social` → **Public** → tick
   "Add a README file" → Create. Then repo **Settings → Pages** → Source: *Deploy from a
   branch* → Branch `main` / `(root)` → Save. (Wait ~1 minute: Pages is on at
   `https://<you>.github.io/kq-social/`.)
2. **GitHub token:** GitHub → Settings → Developer settings → Personal access tokens →
   **Fine-grained tokens** → Generate new token → Repository access: **Only select
   repositories → kq-social** → Permissions → Repository permissions → **Contents: Read and
   write** → Generate → copy (`github_pat_…`). It cannot touch the app's code repo.
3. Open `https://<you>.github.io/kidsQuiz/admin/index.html`, sign in as admin. In
   **3 · Publish to Instagram**: type a passphrase, open **🔐 Connection settings**, fill in
   Instagram user ID, Instagram access token, GitHub token and `<you>/kq-social`, press
   **Save (encrypted)**, then **Check connection**.
4. Next time: type the passphrase → **Publish now**.

Tokens are stored only in that browser, AES-GCM encrypted with the passphrase (never
on GitHub). Use **Forget** to remove them. Instagram tokens expire (Facebook-login
tokens: extend to 60 days in Meta's Access Token Debugger → "Extend Access Token").
Videos up to 45 MB (GitHub API limit); photos are converted to JPEG and padded to an
Instagram shape (4:5 … 1.91:1) automatically.

## Post links & clicks → `promo/`

Instagram Studio captions contain a tracking link
`https://<you>.github.io/kidsQuiz/app/?s=ig&m=<post|reel>&p=<post code>`.
`app/index.html` adds one row to `promo/clicks/<code>` and opens Google Play with
`referrer=utm_source=instagram&utm_medium=…&utm_campaign=<code>` (Play Console →
Statistics shows installs per UTM campaign). Published posts are saved in
`promo/posts/<code>` (title, kind, permalink) so the Studio's **📈 Links & clicks**
card can list clicks per post. `android-app.html` forwards to `app/` too.
Other networks: change `s=` (fb, yt, wa, web, school…).

Rule (next to "leagues"):
```
"promo": {
  ".read": "<ADMIN>", ".write": "<ADMIN>",
  "clicks": { "$code": { "$id": {
    ".write": "!data.exists()",
    ".validate": "newData.hasChildren(['t']) && newData.child('t').isNumber() && newData.child('t').val() <= now && (!newData.child('s').exists() || (newData.child('s').isString() && newData.child('s').val().length <= 24)) && (!newData.child('m').exists() || (newData.child('m').isString() && newData.child('m').val().length <= 24))"
  } } }
}
```
Anyone can add a click (the landing page has no login) but not change or read them;
only the admin reads the counts.

## Instagram Studio — steps, Reels and History

**Create** tab, five steps: ① what to post → ② design → ③ Reel video → ④ caption → ⑤ publish.
The right side shows the post exactly as big as on a phone, inside the Instagram feed or Reels
screen (untick "Instagram buttons" to hide the overlay). Text in Reels stays out of the areas
Instagram covers with its buttons.

**Reels** are drawn and recorded in the browser (no AI service, no cost): app splash → Ollie the
owl asks the question → countdown → answer with confetti → real gameplay → "Play FREE".
Picking a game in step ① puts that game's own gameplay first (games marked 🎬 in the list).
Gameplay clips live in `images/reel/` (WebP sprite sheets + `clips.json`); re-record them after
changing games: `python3 PlayStoreThings/store-listing/record-gameplay.py [game ids]`.

**History** tab: the latest 25 posts with likes and comments from Instagram, plus link clicks from
`promo/`. Views, reach, saves and shares also need the **instagram_manage_insights** permission:
Graph API Explorer → add it → Generate Access Token → paste the new token in ⑤ → Connection settings → Save.

**Reel sound** (step ③ → 🎵 Music): 🎉 Happy pop, 🎮 Arcade or 🌈 Calm music is written by the
Studio for each scene (no copyright issues), or use your own file (YouTube Audio Library /
Pixabay Music), or 🔇 effects only. Instagram's trending sounds can't be added by any app —
download the Reel and add the sound in the Instagram app. Chrome on Linux can't record AAC
sound, so the Studio converts it with ffmpeg.wasm (`admin/vendor/ffmpeg/`, engine loaded from
jsDelivr the first time, ~31 MB).

## Growth tracker (admin → 📈 Growth, `admin/growth.html`)

Tracks progress towards 10,000 downloads in one place:

| Metric | Where it comes from |
|---|---|
| New devices per day, daily active devices | The app (automatic) |
| Day 1 / Day 7 retention, "back within 7 days" | The app (automatic), by first-day group |
| Store listing visitors, first-time installers, uninstalls | Play Console → Statistics — type them in on the page |
| Ad spend, paid installs → cost per install | Google Ads — type them in on the page |
| Install conversion rate | installs ÷ listing visitors (from the typed-in numbers) |

**Child-safe:** the app records only a random device id made on the device (no name,
email or advertising id), the first day it was seen, `app`/`web`, and which days it was
used — at most one small write a day (`games/kq-leaderboard.js` → `growthTick`).

**Switch it on:** Firebase console → Realtime Database → Rules → add the `growth` block
from `admin/firebase-rules.json` (only the admin can read; devices can only add their own
first day and used days; typed-in numbers are admin-only) → **Publish**. Until then the
page shows "Growth data is not switched on yet" and the app's writes are refused.

### Automatic Play Console numbers (daily import)

`.github/workflows/play-stats.yml` runs every day at 11:00 IST (and on demand: GitHub →
Actions → "Play Console stats -> Firebase" → Run workflow). It runs
`tools/play-stats/import_play_stats.py`, which reads Play Console's daily bulk-report files
and writes **first-time installers, uninstalls and store listing visitors** into Firebase
`growth/manual/<date>` (marked 🤖 Play on the Growth page). Ad spend, paid installs and notes
you type on the page are kept — the import only updates its own three numbers.

One-time setup (about 10 minutes) — one key does both jobs:

1. **Firebase key** — Firebase console → project `kidsgames-3987c` → ⚙️ Project settings →
   **Service accounts** → note the email (`firebase-adminsdk-…@kidsgames-3987c.iam.gserviceaccount.com`)
   → **Generate new private key** → a JSON file downloads. Keep it private (never in the repo:
   `.gitignore` blocks `*firebase-adminsdk*.json`).
2. **Play Console access** — Play Console → Manage account → **Users and permissions** →
   Invite new users → that `firebase-adminsdk-…` email → **Account permissions** → tick
   **"View app information and download bulk reports (read-only)"** → Invite.
   Google can take **24–48 hours** before the account can read the reports (until then the
   job says "NO PERMISSION YET").
3. **Bucket** — Play Console → Manage account → **Download reports** → Statistics →
   **Copy Cloud Storage URI** (`gs://pubsite_prod_rev_…`). Ours: `pubsite_prod_rev_10169471778906171674`.
4. **GitHub secrets** — repo → Settings → Secrets and variables → Actions → New secret:
   - `PLAY_SA_JSON` = the whole JSON from step 1
   - `PLAY_BUCKET` = the URI from step 3
   (`FIREBASE_SA_JSON` is not needed: the script writes to Firebase with `PLAY_SA_JSON`.)
5. GitHub → Actions → "Play Console stats -> Firebase" → **Run workflow** with
   "dry run" ticked: the log lists the files and numbers it found. Then run it without
   dry run (or wait for the next day's automatic run at 11:00 IST).

Notes: Play updates the reports about once a day and can be 1–2 days behind. Store listing
visitors come from the store-performance report if Play puts it in the bucket for your
app; if not, type them in. GitHub pauses scheduled jobs after 60 days with no commits in
the repo — any push (or Run workflow) starts it again.

### All Apps Stats (every app on the Play account)

`admin/appstats.html` (menu → Growth → 📲 All Apps Stats) shows installs, uninstalls, net
new and active devices of **every** app and game on the Play account: totals, a daily chart
(all apps, one group, or one app — click its row) and a sortable table, for 7 / 30 / 90 days
or everything. Groups: kids games, utility apps, older apps.

The same daily job fills it: after the Kids Quiz numbers it reads every
`stats/installs/installs_<package>_<YYYYMM>_overview.csv` in the bucket for the last
`APPS_DAYS` days (default 100) and writes `growth/apps/<package with . as _>` =
`{ p: package, d: { <date>: [device installs, device uninstalls, active devices, user installs,
user uninstalls] } }` plus `growth/meta/appsImport`. No new setup and no new rule: the key
already has account-wide report access, and `growth` is admin-only. Installs and uninstalls
on the page are the *user* columns (Google stopped filling device uninstalls), like the
Growth page. A new app appears on the page a few days after it goes live. Names and groups
of the apps are in `NAMES` / `UTIL` at the top of the page's script; an unknown app shows
with its package name.


## Privacy: sessions are admin-only, play time is public as daily totals

`sessions/<player>/<id>` (start/end times, country, name) is readable **only by the admin**.
The public leaderboard's "time played" uses `playtime/<player>/<YYYYMMDD>` = seconds that day
(no times of day, names or country), written by `games/kq-leaderboard.js`. Both rules are in
`admin/firebase-rules.json` (`sessions` `.read` = admin, new `playtime` block) — **publish them
in Firebase** together.

## 🔔 Notifications (users.html#push)

Send a push notification to phones with the Android app **1.0.15 or newer**.

1. Open the admin console **from your computer** (`http://localhost/mayank/MK/kidsQuiz/admin/users.html#push`)
   or from the `start-public.sh` link — sending runs in `admin/api.php`, which uses the Firebase
   service-account key on this computer (`PlayStoreThings/*firebase-adminsdk*.json`, never in git;
   or set `fcm_service_account` in `config.php`).
2. Type the admin password (`admin_password` in `config.php`) and press **Check** → "✅ Ready".
3. Pick a **type** (News · Reminder · Homework & teachers · Parent report — each is its own
   Android channel, so parents can mute one kind), what it **opens** on tap, a title and a message.
4. Pick **who**: everyone, classes (LKG–Class 5), teachers (phones with a teacher-mode class),
   an interest from the 3 starting questions, children who like friends, Google families, guests,
   or **selected players** (👥 Players → ☑ Select, tick them → "🔔 Notify selected").
5. **Send.** Everything sent is listed under 📜 History (`pushlog/`).

How phones are grouped: `push.js` subscribes each phone to topics (`all`, `class_lkg`…`class_5`,
`teachers`, `google`/`guest`, `like_<interest>`, `friends`) and saves its token in
`push/tokens/<player>` for "selected players". Parents can switch notifications off in For parents.
Needs the `push` and `pushlog` rules from `admin/firebase-rules.proposed.json`.
Children's app (Play Families): keep messages friendly and useful — no ads or offers for other apps.

## Teacher mode and classes (2026-11-28)

- **Mode switch** (`role.js`, phone-wide `kq_role`): after Google sign-in the app asks once "A child / A teacher". Home has a Student mode / Teacher mode toggle; Teacher mode is behind the grown-up question. In Teacher mode home is `teacher.html` (Classes · Quizzes · Stories · Results) and quizzes/stories are previews: no leaderboard, coins or homework result.
- **Teacher's classes** are now kept with the Google account (`teachers/<uid>/classes`), so they show on any phone and after switching child profiles. Old codes found on the phone are moved there automatically.
- **Students** (`class.js`): join with the class code, or find the teacher by name (only classes with "Students can find this class" on, `tdir/<code>`) and send a request the teacher accepts. A child can be in up to 10 classes; all tests show on home under "My class(es)", with "See all".
- **Ranking**: per test, the teacher switches "🏆 Ranking: shown/hidden" (`tasks/<code>/<id>/pub`). Students then see who came first (best score, then who finished first).
- **New test notification**: the app (1.0.15+) checks the child's classes every ~3 hours (`ClassWatch.kt`, public `tasks/<code>` read) and shows "📝 New test from Mrs Sharma". No server needed. On home a "🔔 New test" banner shows too.
- **Rules**: publish `admin/firebase-rules.proposed.json` (adds `teachers`, `tdir`, `classes/<code>/tn`, `classes/<code>/requests`, `tasks/.../pub`).

## 📅 Daily auto-post — Instagram Reel + YouTube Short (`admin/social.html`)

Two posts a day, India time — **morning** (Mon–Fri 7:30 AM, Sat–Sun 10:30 AM) and **evening** (every day 5:30 PM).
The server's crontab starts them (`tools/social/cron-dispatch.sh`, because GitHub's own schedule runs late);
the GitHub Actions job `.github/workflows/social-daily.yml` runs `tools/social/daily_post.py`, which posts the
morning video before 5 PM (log `social/log/<day>`) and the evening one after (`social/log/<day>-pm`).
The workflow's own `schedule` is a late backup; a run does nothing if that half of the day is already posted.

1. serves this repo on localhost and opens Instagram Studio (`admin/index.html`) in headless
   Chrome, then calls `KQAuto()` → the same quiz Reel as the Studio's **Make video** button
   (hook → question + countdown → answer → gameplay → "Download free");
2. ffmpeg turns it into H.264 + AAC MP4;
3. posts it to **Instagram** as a Reel (resumable upload, no media repo needed) and to
   **YouTube** as a Short (Education, *made for kids*, public, optional playlist);
4. writes `social/log/<day>` (shown on the page) and `promo/posts/<code>` (Studio → History clicks).

Subjects and classes take turns day by day; a question is never posted twice (`social/used`).
Running it again the same day only redoes the platform that failed. The video of each run is kept
for 7 days under the run's **Artifacts** (Actions tab).

Firebase:

| Path | Who writes | Who reads |
|---|---|---|
| `social/settings` | admin page | admin page, job |
| `social/meta` (connected accounts, token dates) | admin page, job | admin page |
| `social/log/<day>`, `social/used` | job | admin page |
| `socialSecret` (Instagram + YouTube tokens) | admin page (write-only) | **only the job** (service account) |

Rules (next to "promo"):
```
"social": { ".read": "<ADMIN>", ".write": "<ADMIN>" },
"socialSecret": { ".read": false, ".write": "<ADMIN>" },
```

One-time setup (also on the page under **One-time setup**):
1. GitHub secret `FIREBASE_SA_JSON` (the same one the Play stats import uses).
2. Publish the two rules above.
3. **Instagram:** Meta app → Instagram → API setup with Instagram login → Generate token for
   @kidsgames_quiz → paste on the page → **Check & save**. The job refreshes it weekly (60-day tokens).
4. **YouTube:** Google Cloud → enable *YouTube Data API v3* → Google Auth Platform: External,
   test user = your account, **Publish app** (In production; in *Testing* the refresh token dies
   after 7 days) → Clients → **Web application** with JavaScript origin
   `https://mayankkhandelwal1991.github.io` → client ID + secret on the page → **Connect YouTube**
   (pick the Kids Game Quiz channel; "app isn't verified" → Advanced → Continue).
5. **YouTube audit:** uploads from an unaudited API project are forced **private**. Fill in the
   free *YouTube API Services audit* form once; until it is approved, make each Short public in
   YouTube Studio (the page marks them "(private)").
6. Switch **On**. Test now: Actions → *Daily Reel* → Run workflow (tick *dry run* to only make the video).

## 📺 Ads & coins and 📅 Retention (Admin console)

**Ads & coins** (`users.html#ads`): per player and per day, from `wallets/<player>/ads/<YYYYMMDD>`
(written by `games/kq-leaderboard.js` → `adLog`, counted from 7 Dec 2026; no new Firebase rule needed,
it sits inside the wallet):

| Field | Meaning |
|---|---|
| `req` | an ad was asked from the app (after games, on quit, or for coins) |
| `shown` | the app had an ad ready and showed it (fill rate = shown ÷ req) |
| `ask` | "You need coins" popup seen |
| `click` | "📺 Watch an ad & play" tapped |
| `got` / `none` | after the tap: an ad came / no ad was ready (the child played free) |
| `no` | "Not now" tapped |

Filters: date range, Google / guests, coin balance (0, under 10, 100+), App / Website, search, sort,
"only players with ad activity". Click a player for their day-by-day numbers. CSV export.

**Retention** (`users.html#ret`): of the players (or devices, from `growth/d`) who started on a day,
the share who came back on day 1 (the next day) … day 30. By day or by week, % or count, start-date
range, App / Website, Google / guests. A day counts only once it is over. CSV export.

## Push queue (notifications sent from the admin away from this computer)

**Easiest: GitHub Actions** (works when the computer is off). Copy `tools/push-queue/push-queue.yml`
to `.github/workflows/push-queue.yml` on github.com (Add file → Create new file, paste, Commit).
It uses the `FIREBASE_SA_JSON` secret that the daily Reel already uses, and sends the queue every
5 minutes (GitHub often starts it later: expect 5–15 minutes). Actions → "Send queued
notifications" → Run workflow sends it at once.

**Or cron on this computer** (within a minute):

The admin sends notifications straight away through `admin/api.php` when it is opened on this
computer. Opened anywhere else (GitHub Pages, a phone) it puts them in Firebase `push/queue`, and
`admin/push-worker.php` on this computer sends them within a minute. It must run every minute:

```
crontab -e
* * * * * /usr/bin/php /var/www/html/mayank/MK/kidsQuiz/admin/push-worker.php >> $HOME/logs/kq-push.log 2>&1
```

(`mkdir -p ~/logs` once.) Admin → Notifications shows "⏳ Not sent yet" when something waits,
and refuses to queue only if no sender has ever run (once GitHub or the computer has run it, it
always queues, because GitHub's schedule can be an hour late). Queued notifications older than
2 hours are never sent.

**Send at once (recommended):** GitHub often starts the every-5-minutes schedule late or skips it.
Admin → Notifications → "GitHub token": paste a fine-grained token (github.com → Settings →
Developer settings → Fine-grained tokens; repository kidsQuiz only, permission Actions: Read and
write, nothing else) and press Save & test. Then every Send starts the "Send queued notifications"
workflow straight away (about 1–2 minutes). The token stays in that browser only (localStorage
kq_gh_token); do it once in each browser you send from.

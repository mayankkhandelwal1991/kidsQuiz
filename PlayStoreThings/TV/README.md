# Android TV — release with app 1.0.16 (versionCode 18)

The **same app** (same package, same listing) now also runs on Android TV / Google TV. There is no separate TV build.

## What is in the app

| Part | Where |
|---|---|
| TV support declared, touchscreen optional, TV home-screen entry, 320×180 banner | `android/app/src/main/AndroidManifest.xml`, `res/mipmap-*/tv_banner.png` (made by `tools/make-android-icon.py`) |
| Remote: D-pad = arrow keys, OK = Enter. Controller: A/Start = OK, X = Space, B = Back, D-pad / hat / left stick = arrows | `MainActivity.kt` (`dispatchKeyEvent`, `dispatchGenericMotionEvent`) |
| Video ads after finished games (Google IMA; AdMob doesn't serve TV apps). **Off** until switched on in Admin → App settings → Ads on Android TV | `TvAds.kt`, `MainActivity.kt` (`isTv`) |
| Back = the screen this one belongs to (game → games list → Home → exit) | `games/kq-leaderboard.js` (`kqBack`) |
| Yellow highlight moved by the arrows on every menu, quiz, story and activity; OK presses it | `games/kq-leaderboard.js` (Android TV block) |
| Keyboard games: arrows go to the game while playing, OK = Space (jump/shoot) | same |
| Touch games (Balloon Pop, Piano Tiles, Whack-a-Mole, Hidden Objects, Slide Puzzle, Ant Attack; drag: Slingshot, Feed the Monster, Category Sort, Word Search, Tracing, Colouring): a **hand pointer**. Tap the arrows to nudge it 20 px, hold them to glide; OK taps. In drag games OK grabs, the arrows move, OK lets go | same (`remotePointer`) |

Try TV mode in any browser: open a page with `?kqtv=1`. Arrows and Enter work like the remote. `?kqtv=0` turns it off.

## Play Console steps

1. Build and upload **1.0.16 (18)** as usual (Production or a test track first).
2. **Test and release → Advanced settings → Form factors → + Add form factor → Android TV.** Opt in.
3. **Grow users → Store presence → Main store listing → Android TV** section:
   - TV banner: `tv-banner-1280x720.png`
   - TV screenshots (1920 × 1080): `screenshots/01 … 08`
4. Submit. Google reviews the TV version separately and checks that everything works with the D-pad and that no touch is needed. This usually takes a few days. If they reject it, send me the email.

## Test before submitting (no TV needed)

Android Studio → **Device Manager → Create device → TV → "Television (1080p)"**, then run the app on it. The emulator's arrow keys and Enter are the remote; Esc is Back. Check:
- the app opens from the TV home screen (banner)
- Home → Games → a game → Back → Back returns to Home, and Back on Home asks to exit
- a quiz and a story can be played with only the arrows and OK
- Egg Jump: OK jumps while playing
- Balloon Pop: the hand pops balloons
- no banner appears. A debug build shows Google's sample video ad after the 2nd finished game (a new install has none for its first 24 hours, set in Admin → App settings → Ads): the arrows and OK don't reach the game below, and after 5 seconds OK or Back closes it

Remake the TV images: `python3 PlayStoreThings/store-listing/make-listing.py tv`

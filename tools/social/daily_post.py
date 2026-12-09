#!/usr/bin/env python3
"""Daily auto-post: two quiz Reels / Shorts a day on Instagram and YouTube, India time:
morning (Mon–Fri 7:30 AM, Sat–Sun 10:30 AM) and evening (every day 5:30 PM).

Runs in GitHub Actions (.github/workflows/social-daily.yml). Settings and tokens
come from Firebase `social/` (admin -> 📅 Auto-post, admin/social.html):
  social/settings   {enabled, instagram, youtube, cats[], levels[], music, playlist}
  socialSecret      {igUser, igToken, igTokenAt, ytClientId, ytClientSecret, ytRefresh}
                    (Firebase rules: nobody can read it; the admin page can only write it)
  social/meta       connected accounts + token dates (shown on the admin page)
  social/log/<day>  the morning post, <day>-pm the evening post (the admin page shows them)
  social/used/<k>   questions already posted (not posted again)

How the video is made: the repo is served on localhost, headless Chrome opens
Instagram Studio (admin/index.html) and calls KQAuto() — the same Reel as the
Studio's "Make video" button — then ffmpeg turns it into H.264 + AAC MP4.

    python3 tools/social/daily_post.py              # normal run (skips what is already posted today)
    python3 tools/social/daily_post.py --dry-run    # only make the video (social/out.mp4), post nothing
    python3 tools/social/daily_post.py --force      # manual run: post even if switched off; if today's is done, post an EXTRA video
                                                    # (logged as social/log/<day>-2, -3 …; YouTube allows about 6 uploads a day)

Environment: FIREBASE_SA_JSON (service-account JSON, already used by play-stats).
"""
import base64, datetime as dt, functools, hashlib, http.server, json, os, random, re, shutil, socketserver
import subprocess, sys, tempfile, threading, time, urllib.request

import requests
import websocket

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT_DIR = os.path.join(tempfile.gettempdir(), 'kq-social')
DB_URL = os.environ.get('FIREBASE_DB_URL', 'https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app').rstrip('/')
APP_LINK = 'https://mayankkhandelwal1991.github.io/kidsQuiz/app/'
PLAY = 'https://play.google.com/store/apps/details?id=com.mk.kidsquiz'
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
PORT = 8765
GV = 'v21.0'
DEFAULTS = {'enabled': False, 'instagram': True, 'youtube': True, 'music': 'pop', 'playlist': '',
            'cats': ['gk', 'animals', 'science', 'space', 'english', 'riddles', 'geography', 'humanbody'],
            'levels': [1, 2, 3, 4, 5, 0]}
CAT_NAME = {'animals': 'Animals', 'brainteasers': 'Brain teaser', 'capitals': 'Capitals', 'computers': 'Computer', 'english': 'English',
            'geography': 'Geography', 'gk': 'GK', 'hindi': 'Hindi', 'history': 'History', 'humanbody': 'Human body', 'inventions': 'Inventions',
            'plants': 'Plants', 'riddles': 'Riddle', 'science': 'Science', 'space': 'Space', 'sports': 'Sports'}
THEMES = ['sky', 'sunset', 'jungle', 'grape', 'sun']


def log(*a):
    print(*a, flush=True)


# ------------------------------------------------------------------ Firebase (REST, service account)
class DB:
    def __init__(self):
        raw = os.environ.get('FIREBASE_SA_JSON', '')
        if not raw:
            raise SystemExit('FIREBASE_SA_JSON is not set.')
        from google.oauth2 import service_account
        import google.auth.transport.requests
        self.cred = service_account.Credentials.from_service_account_info(json.loads(raw), scopes=[
            'https://www.googleapis.com/auth/firebase.database', 'https://www.googleapis.com/auth/userinfo.email'])
        self._req = google.auth.transport.requests.Request()

    def _tok(self):
        if not self.cred.valid:
            self.cred.refresh(self._req)
        return self.cred.token

    def get(self, path):
        r = requests.get(f'{DB_URL}/{path}.json', params={'access_token': self._tok()}, timeout=30); r.raise_for_status()
        return r.json()

    def patch(self, path, body):
        r = requests.patch(f'{DB_URL}/{path}.json', params={'access_token': self._tok()}, data=json.dumps(body), timeout=30); r.raise_for_status()

    def put(self, path, body):
        r = requests.put(f'{DB_URL}/{path}.json', params={'access_token': self._tok()}, data=json.dumps(body), timeout=30); r.raise_for_status()


# ------------------------------------------------------------------ make the video
class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', PORT), functools.partial(QuietHandler, directory=ROOT))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def chrome_bin():
    for b in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'):
        if shutil.which(b):
            return b
    raise SystemExit('Google Chrome is not installed.')


class Chrome:
    """Headless Chrome over the DevTools protocol (own profile, closed with Browser.close)."""
    BLOCK = 'MAP *.firebasedatabase.app 127.0.0.1, MAP *.firebaseio.com 127.0.0.1, MAP pagead2.googlesyndication.com 127.0.0.1, MAP *.doubleclick.net 127.0.0.1'

    def __init__(self, port=9351):
        self.prof = tempfile.mkdtemp(prefix='kq-social-chrome-')
        self.p = subprocess.Popen([chrome_bin(), '--headless=new', '--no-sandbox', '--hide-scrollbars', '--user-data-dir=' + self.prof,
                                   '--remote-debugging-port=%d' % port, '--autoplay-policy=no-user-gesture-required',
                                   '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
                                   '--disable-backgrounding-occluded-windows', '--window-size=1280,900',
                                   '--host-resolver-rules=' + self.BLOCK, 'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        tabs = None
        for _ in range(160):   # up to 40 s: a busy GitHub runner can be slow to start Chrome
            try:
                tabs = json.load(urllib.request.urlopen('http://127.0.0.1:%d/json' % port)); break
            except Exception:
                time.sleep(0.25)
        if not tabs:
            self.close(); raise RuntimeError('Chrome did not start')
        self.i = 0
        try:
            self.ws = websocket.create_connection([t for t in tabs if t['type'] == 'page'][0]['webSocketDebuggerUrl'], suppress_origin=True, timeout=600)
        except Exception:
            self.close(); raise

    @classmethod
    def start(cls, tries=3):
        """Chrome now and then fails to start on a GitHub runner ("Chrome did not start" cost
        the 2 Dec 2026 post): try again on a fresh port and profile before giving up."""
        for n in range(1, tries + 1):
            try:
                return cls(port=9350 + n)
            except Exception as e:
                if n == tries:
                    raise
                log('   ⚠️ Chrome did not start (%s): trying again (%d of %d)…' % (e, n + 1, tries)); time.sleep(5)

    def cmd(self, method, **params):
        self.i += 1; mid = self.i
        self.ws.send(json.dumps({'id': mid, 'method': method, 'params': params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get('id') == mid:
                if 'error' in m:
                    raise RuntimeError('%s: %s' % (method, m['error']))
                return m.get('result', {})

    def js(self, expr, wait=False):
        r = self.cmd('Runtime.evaluate', expression=expr, awaitPromise=wait, returnByValue=True)
        if r.get('exceptionDetails'):
            d = r['exceptionDetails']
            raise RuntimeError((d.get('exception') or {}).get('description') or d.get('text') or 'page error')
        return r.get('result', {}).get('value')

    def close(self):
        try:
            self.cmd('Browser.close')
        except Exception:
            pass
        try:
            self.p.wait(15)
        except Exception:
            self.p.kill()
        shutil.rmtree(self.prof, ignore_errors=True)


def pick_track(settings, n):
    """Real music for the Reel: settings.music 'library' (the default) walks through
    tools/social/music/tracks.json (CC BY tracks, credit added to the caption); 'pop',
    'arcade', 'calm' or 'none' keep the music the Studio makes itself."""
    if (settings.get('music') or 'library') not in ('library', 'pop'):
        return None
    try:
        with open(os.path.join(ROOT, 'tools', 'social', 'music', 'tracks.json'), encoding='utf-8') as f:
            tracks = json.load(f)['tracks']
    except Exception as e:
        log('⚠️ No music library:', e); return None
    return tracks[n % len(tracks)] if tracks else None


def make_video(opts):
    os.makedirs(OUT_DIR, exist_ok=True)
    raw, out, cover = os.path.join(OUT_DIR, 'raw.mp4'), os.path.join(OUT_DIR, 'out.mp4'), os.path.join(OUT_DIR, 'cover.jpg')
    httpd = serve(); c = None
    try:
        c = Chrome.start()
        c.cmd('Page.enable'); c.cmd('Runtime.enable')
        c.cmd('Page.bringToFront'); c.cmd('Emulation.setFocusEmulationEnabled', enabled=True)
        c.cmd('Page.navigate', url='http://127.0.0.1:%d/admin/index.html' % PORT)
        for _ in range(120):
            time.sleep(0.5)
            if c.js('typeof window.KQAuto === "function"'):
                break
        else:
            raise RuntimeError('Instagram Studio did not load')
        log('🎬 Making the Reel:', opts['cat'], 'level', opts['level'], '(about 40 s)…')
        info = c.js('KQAuto(%s)' % json.dumps(opts), wait=True)
        size = int(info['size'])
        with open(raw, 'wb') as f:   # copy out in 2 MB pieces (one big message stalls)
            for a in range(0, size, 2 * 1024 * 1024):
                js = ('window.__reelBlob.slice(%d,%d).arrayBuffer().then(b=>{let s="";const u=new Uint8Array(b);'
                      'for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)})') % (a, a + 2 * 1024 * 1024)
                f.write(base64.b64decode(c.js(js, wait=True)))
        # 🔊 the sound, rendered offline in the page (clean: no crackles from live recording)
        wav = os.path.join(OUT_DIR, 'sound.wav')
        wn = c.js('window.__reelWav ? window.__reelWav.size : 0') or 0
        if os.path.exists(wav):
            os.remove(wav)
        if wn:
            with open(wav, 'wb') as f:
                for a in range(0, wn, 2 * 1024 * 1024):
                    js = ('window.__reelWav.slice(%d,%d).arrayBuffer().then(b=>{let s="";const u=new Uint8Array(b);'
                          'for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)})') % (a, a + 2 * 1024 * 1024)
                    f.write(base64.b64decode(c.js(js, wait=True)))
            info['sound'] = 'offline'
        # 🖼 cover image (branded first scene) for the YouTube thumbnail
        n = c.js('(window.__coverJpeg || "").length') or 0
        if n:
            data = ''.join(c.js('window.__coverJpeg.slice(%d,%d)' % (a, a + 500000)) for a in range(0, n, 500000))
            with open(cover, 'wb') as f:
                f.write(base64.b64decode(data.split(',', 1)[1]))
            info['cover'] = cover
    finally:
        if c:
            c.close()
        httpd.shutdown()
    log('   recorded %.1f MB (%s)' % (size / 1e6, info.get('mime')))
    if shutil.which('ffmpeg'):
        # H.264 + AAC, 30 fps, faststart: what Instagram Reels and YouTube Shorts both want
        # Sound: the offline WAV when the page made one (else the recorded track), set to the loudness
        # Instagram and YouTube use (-14 LUFS, peaks under -1.5 dB) so it is clear and never distorts.
        wav = os.path.join(OUT_DIR, 'sound.wav')
        src = ['-i', raw, '-i', wav, '-map', '0:v:0', '-map', '1:a:0'] if info.get('sound') == 'offline' and os.path.exists(wav) else ['-i', raw]
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + src + ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p',
                        '-r', '30', '-af', 'aformat=channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out], check=True)
    else:
        log('   ⚠️ ffmpeg not installed: keeping the raw recording'); shutil.copy(raw, out)
    log('   video ready: %s (%.1f MB)' % (out, os.path.getsize(out) / 1e6))
    return out, info


# ------------------------------------------------------------------ Instagram (Instagram API with Instagram Login)
def ig_base(tok):
    return 'https://graph.instagram.com' if tok.startswith('IG') else 'https://graph.facebook.com'


def ig(tok, method, path, **params):
    url = '%s/%s/%s' % (ig_base(tok), GV, path)
    h = {'Authorization': 'Bearer ' + tok}
    r = requests.get(url, params=params, headers=h, timeout=60) if method == 'GET' else requests.post(url, data=params, headers=h, timeout=60)
    j = r.json() if r.content else {}
    if r.status_code >= 300 or 'error' in j:
        raise RuntimeError('Instagram: ' + ((j.get('error') or {}).get('message') or 'HTTP %d' % r.status_code))
    return j


def ig_refresh(db, sec):
    """Long-lived Instagram tokens last 60 days; refresh every 7 days so they never run out."""
    tok = sec.get('igToken', '')
    if not tok.startswith('IG') or time.time() * 1000 - (sec.get('igTokenAt') or 0) < 7 * 86400000:
        return tok
    try:
        r = requests.get('https://graph.instagram.com/refresh_access_token', params={'grant_type': 'ig_refresh_token', 'access_token': tok}, timeout=30).json()
        if r.get('access_token'):
            now = int(time.time() * 1000)
            db.patch('socialSecret', {'igToken': r['access_token'], 'igTokenAt': now})
            db.patch('social/meta', {'igTokenExp': now + int(r.get('expires_in', 5184000)) * 1000})
            log('   Instagram token refreshed (valid 60 more days)')
            return r['access_token']
        log('   ⚠️ Instagram token refresh failed:', r.get('error', {}).get('message', r))
    except Exception as e:
        log('   ⚠️ Instagram token refresh failed:', e)
    return tok


def post_instagram(db, sec, video, caption):
    tok, user = ig_refresh(db, sec), str(sec.get('igUser') or '')
    if not tok or not user:
        raise RuntimeError('Instagram is not connected: add the Instagram user ID and token in admin → Auto-post.')
    size, err = os.path.getsize(video), ''
    for attempt in range(3):   # Instagram's upload server sometimes fails for a moment ("ProcessingFailedError"): new container, try again
        if attempt:
            log('   Instagram upload failed, trying again in 20 s…'); time.sleep(20)
        c = ig(tok, 'POST', user + '/media', media_type='REELS', upload_type='resumable', caption=caption[:2200], share_to_feed='true', thumb_offset='1500')   # cover = branded first scene
        url = c.get('uri') or 'https://rupload.facebook.com/ig-api-upload/%s/%s' % (GV, c['id'])   # Instagram says where to upload
        with open(video, 'rb') as f:
            r = requests.post(url, data=f, timeout=600,
                              headers={'Authorization': 'OAuth ' + tok, 'offset': '0', 'file_size': str(size), 'Content-Type': 'application/octet-stream'})
        if r.status_code < 300 and (r.json() if r.content else {}).get('success'):
            break
        err = 'Instagram video upload failed (HTTP %d): %s' % (r.status_code, r.text[:200])
    else:
        raise RuntimeError(err)
    for _ in range(60):   # Instagram processes the video (usually 30–90 s)
        time.sleep(10)
        st = ig(tok, 'GET', c['id'], fields='status_code,status')
        code = st.get('status_code', 'IN_PROGRESS')
        if code == 'FINISHED':
            pub = ig(tok, 'POST', user + '/media_publish', creation_id=c['id'])
            link = ''
            try:
                link = ig(tok, 'GET', pub['id'], fields='permalink').get('permalink', '')
            except Exception:
                pass
            return {'ok': True, 'id': pub['id'], 'link': link}
        if code in ('ERROR', 'EXPIRED'):
            raise RuntimeError('Instagram could not process the video: ' + str(st.get('status') or code))
    raise RuntimeError('Instagram was still processing the video after 10 minutes.')


# ------------------------------------------------------------------ YouTube (Data API v3)
def yt_token(sec):
    cid, cs, rt = sec.get('ytClientId'), sec.get('ytClientSecret'), sec.get('ytRefresh')
    if not (cid and cs and rt):
        raise RuntimeError('YouTube is not connected: admin → Auto-post → Connect YouTube.')
    r = requests.post('https://oauth2.googleapis.com/token', data={'client_id': cid, 'client_secret': cs, 'refresh_token': rt, 'grant_type': 'refresh_token'}, timeout=30).json()
    if not r.get('access_token'):
        raise RuntimeError('YouTube sign-in failed: %s %s (connect YouTube again in admin → Auto-post)' % (r.get('error', ''), r.get('error_description', '')))
    return r['access_token']


def post_youtube(sec, settings, video, meta):
    tok = yt_token(sec)
    body = {'snippet': {'title': meta['title'], 'description': meta['description'], 'tags': meta['tags'], 'categoryId': '27',
                        'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'},
            'status': {'privacyStatus': 'public', 'selfDeclaredMadeForKids': True, 'embeddable': True}}
    size = os.path.getsize(video)
    r = requests.post('https://www.googleapis.com/upload/youtube/v3/videos', params={'uploadType': 'resumable', 'part': 'snippet,status'},
                      headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json; charset=UTF-8',
                               'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(size)}, data=json.dumps(body), timeout=60)
    if r.status_code >= 300 or 'Location' not in r.headers:
        raise RuntimeError('YouTube: ' + yt_err(r))
    with open(video, 'rb') as f:
        u = requests.put(r.headers['Location'], data=f, headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'video/mp4'}, timeout=900)
    if u.status_code >= 300:
        raise RuntimeError('YouTube upload: ' + yt_err(u))
    v = u.json(); vid = v['id']; out = {'ok': True, 'id': vid, 'link': 'https://youtube.com/shorts/' + vid,
                                       'privacy': (v.get('status') or {}).get('privacyStatus', '')}
    if meta.get('cover') and os.path.exists(meta['cover']):   # branded thumbnail (channel/search pages); needs a phone-verified channel
        with open(meta['cover'], 'rb') as f:
            th = requests.post('https://www.googleapis.com/upload/youtube/v3/thumbnails/set', params={'videoId': vid},
                               headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'image/jpeg'}, data=f, timeout=60)
        if th.status_code >= 300:
            out['thumbErr'] = yt_err(th)
    pl = (settings.get('playlist') or '').strip()
    if pl:
        p = requests.post('https://www.googleapis.com/youtube/v3/playlistItems', params={'part': 'snippet'}, headers={'Authorization': 'Bearer ' + tok},
                          json={'snippet': {'playlistId': pl, 'resourceId': {'kind': 'youtube#video', 'videoId': vid}}}, timeout=30)
        if p.status_code >= 300:
            out['playlistErr'] = yt_err(p)
    return out


def yt_err(r):
    try:
        e = r.json().get('error', {})
        return '%s (%s)' % (e.get('message', ''), ','.join(x.get('reason', '') for x in e.get('errors', [])))
    except Exception:
        return 'HTTP %d' % r.status_code


def yt_meta(info):
    """Title, description and tags for the Short. The title changes from post to post
    (same-looking titles every day get fewer views) and, when it is short enough, it is the
    question itself: people search for questions. The answer is never in the title."""
    cat, lvl, code = CAT_NAME.get(info['cat'], info['cat'].title()), info['levelName'], info['code']
    q = re.sub(r'\s+', ' ', info.get('question') or '').strip()
    k = sum(map(ord, code))   # stable per post, different every day
    hooks = ['Can your kid answer this? 🤔', 'Only smart kids get this! 🤓', 'Beat the 5-second timer! ⏰', 'Quiz time! Are you ready? 🧠', 'Wait for the answer… 👀']
    if q and len(q) <= 64 and k % 2 == 0:
        title = '%s 🤔 %s %s Quiz #shorts' % (q, lvl, cat)
    else:
        title = '%s %s Quiz for %s #shorts' % (hooks[k % len(hooks)], cat, lvl)
    if len(title) > 100:
        title = '%s %s Quiz for %s #shorts' % (hooks[k % len(hooks)], cat, lvl)
    ol = list(info.get('options') or []); random.Random(code).shuffle(ol)   # the right answer is not always A
    opts = '\n'.join('%s) %s' % ('ABCD'[i], o) for i, o in enumerate(ol))
    link = APP_LINK + '?s=yt&m=short&p=' + code
    tagcat = re.sub(r'\W', '', cat)
    desc = ('❓ %s\n\n%s\n\n⏰ Think fast! The answer is at the end of the video.\n'
            '🧠 %s quiz for %s kids. New quiz every day: follow for tomorrow’s question!\n\n'
            '📲 Kids Game Quiz – free learning app for LKG to Class 5: 1000s of quizzes, stories, rhymes, Olympiad papers and 50+ games.\n'
            'Search "Kids Quiz" on Google Play or open: %s\n\n'
            '🔒 No chat, no real money, child-safe ads.\n\n'
            '#shorts #kidsquiz #%sQuiz #GKQuiz #QuizForKids #KidsLearning #%s') % (
        q, opts, cat, lvl, link, tagcat, re.sub(r'\W', '', lvl))
    tags = ['kids quiz', 'quiz for kids', 'gk quiz for kids', 'general knowledge for kids', cat.lower() + ' quiz', cat.lower() + ' quiz for kids',
            lvl.lower() + ' quiz', lvl.lower() + ' gk', 'cbse ' + lvl.lower(), 'quiz with answers', 'kids game quiz', 'kids learning',
            'educational videos for kids', 'learning app for kids', 'brain teasers for kids', 'lkg ukg', 'class 1 to 5', 'quiz shorts', 'shorts']
    while len(','.join(tags)) > 480: tags.pop()   # YouTube allows 500 characters of tags
    if info.get('credit'):
        desc = desc[:4700] + '\n\n🎵 ' + info['credit']
    return {'title': title[:100], 'description': desc[:4900], 'tags': tags, 'cover': info.get('cover')}


# ------------------------------------------------------------------ main
def main():
    dry, force = '--dry-run' in sys.argv, '--force' in sys.argv
    now = dt.datetime.now(IST); day = now.strftime('%Y-%m-%d')
    db = None if dry and not os.environ.get('FIREBASE_SA_JSON') else DB()
    settings = dict(DEFAULTS, **((db.get('social/settings') if db else None) or {}))
    pm = now.hour >= 17
    try:   # 🔔 the class notifications go out with the same two runs a day (tools/social/daily_push.py)
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import daily_push
        log('🔔 Daily notifications:', daily_push.run(db, pm, log=log, dry=dry or not db))
    except Exception as e:
        log('⚠️ Daily notifications failed:', e)
    if not settings.get('enabled') and not force and not dry:
        log('Auto-post is switched off (admin → Auto-post). Nothing to do.'); return
    # two posts a day: a run before 5 PM India time is the morning post (log slot <day>; a late
    # or catch-up morning run still counts), from 5 PM the evening post (<day>-pm, run at 5:30 PM).
    # A backup run retries only its own half of the day.
    # A manual --force run when that post is done -> an extra post (<day>-2, -3 …)
    pm = now.hour >= 17
    half = 'evening' if pm else 'morning'
    slots = [day + '-pm' if pm else day] + ['%s-%d' % (day, i) for i in range(2, 13)]
    for i, slot in enumerate(slots):
        done = (db.get('social/log/' + slot) if db else None) or {}
        want_ig = settings.get('instagram') and not (done.get('ig') or {}).get('ok')
        want_yt = settings.get('youtube') and not (done.get('yt') or {}).get('ok')
        if want_ig or want_yt or dry or not force:
            extra = i; break
    else:
        log('Already 12 posts today. Nothing to do.'); return
    if not (want_ig or want_yt) and not dry:
        log('Already posted this %s (%s). Run it by hand with "force" ticked to post an extra video.' % (half, slot)); return
    log('Posting the %s video (%s)' % (half, slot) if not extra else '➕ Extra post #%d for today (%s)' % (extra + 1, slot))

    # today's subject and class: walk through the chosen lists so every day is different
    cats = [c for c in settings.get('cats') or DEFAULTS['cats'] if c in CAT_NAME] or DEFAULTS['cats']
    levels = [int(l) for l in (settings.get('levels') or DEFAULTS['levels'])] or DEFAULTS['levels']
    n = (now.date() - dt.date(2026, 1, 1)).days * 2 + (1 if pm else 0) + extra * 3   # morning and evening: another subject/class; extra posts too
    used = list(((db.get('social/used') if db else None) or {}).values())
    opts = {'cat': cats[n % len(cats)], 'level': levels[(n // len(cats) + n) % len(levels)], 'theme': THEMES[n % len(THEMES)],
            'music': settings.get('music') or 'pop', 'cast': 'squad', 'games': True, 'voice': settings.get('voice', True) is not False,
            'used': [u.get('k', '') for u in used if isinstance(u, dict)][-400:]}
    # some subjects have no questions for some classes (brain teasers only from level 6): then take the
    # next subject in the list that has questions for this class, else the nearest class it has.
    # Before, such a day stopped with "No question for brainteasers / …" and nothing was posted.
    try:
        quiz = json.load(open(os.path.join(ROOT, 'data', 'quizzes.json'), encoding='utf-8'))
        has = lambda c, l: bool((quiz.get(c) or {}).get(str(l)))
        if not has(opts['cat'], opts['level']):
            alt = [cats[(n + i) % len(cats)] for i in range(1, len(cats))]
            nxt = next((c for c in alt if has(c, opts['level'])), None)
            if nxt:
                log('   (%s has no class-%s questions: %s instead)' % (opts['cat'], opts['level'], nxt)); opts['cat'] = nxt
            else:
                lv = sorted((int(k) for k in (quiz.get(opts['cat']) or {}) if str(k).lstrip('-').isdigit()), key=lambda x: abs(x - opts['level']))
                if lv: opts['level'] = lv[0]
    except (OSError, ValueError) as e:
        log('   ⚠️ could not check data/quizzes.json:', e)
    track = pick_track(settings, n)
    if track:
        opts['musicUrl'] = 'http://127.0.0.1:%d/tools/social/music/%s' % (PORT, track['file'])
    if done.get('video'):   # a run earlier today made a video but a platform failed: use a fresh one, same topic
        opts.update({k: done['video'][k] for k in ('cat', 'level') if k in done['video']})

    video, info = make_video(opts)
    log('   question:', info['question'], '→', info['answer'], '| music:', info.get('music'), '| voice:', info.get('voiced'))
    if track and info.get('music') == track['file']:   # CC BY: the credit line must go with the video
        info['caption'] = info['caption'].rstrip() + '\n\n🎵 ' + track['credit']
        info['credit'] = track['credit']
    if dry:
        log('Dry run: nothing posted. Cover:', info.get('cover')); log('Caption:\n' + info['caption']); log('YouTube:', json.dumps(yt_meta(info), ensure_ascii=False, indent=1)); return

    sec = db.get('socialSecret') or {}
    entry = {'at': int(time.time() * 1000), 'video': {'cat': info['cat'], 'level': info['level'], 'q': info['question'][:140], 'a': info['answer'][:60], 'code': info['code']}}
    if want_ig:
        try:
            entry['ig'] = post_instagram(db, sec, video, info['caption']); log('✅ Instagram:', entry['ig'].get('link'))
            db.put('promo/posts/' + info['code'], {'t': {'.sv': 'timestamp'}, 'title': info['title'], 'kind': 'reel', 'permalink': entry['ig'].get('link', ''),
                                                    'link': APP_LINK + '?s=ig&m=reel&p=' + info['code'], 'auto': True})
        except Exception as e:
            entry['ig'] = {'ok': False, 'err': str(e)[:300]}; log('❌ Instagram:', e)
    if want_yt:
        try:
            entry['yt'] = post_youtube(sec, settings, video, yt_meta(info)); log('✅ YouTube:', entry['yt'].get('link'), entry['yt'].get('privacy'))
            if entry['yt'].get('thumbErr'):
                log('   ⚠️ YouTube thumbnail not set:', entry['yt']['thumbErr'])
        except Exception as e:
            entry['yt'] = {'ok': False, 'err': str(e)[:300]}; log('❌ YouTube:', e)
    db.patch('social/log/' + slot, entry)
    if (entry.get('ig') or {}).get('ok') or (entry.get('yt') or {}).get('ok'):
        db.put('social/used/' + hashlib.sha1(info['key'].encode()).hexdigest()[:12], {'k': info['key'], 'd': day})
    failed = [p for p in ('ig', 'yt') if p in entry and not entry[p].get('ok')]
    if failed:
        sys.exit('Failed: ' + ', '.join(failed))


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Daily notifications that bring children back: 2 a day, written for each class.

  morning  (with the morning Reel run: Mon–Fri 7:30 AM, Sat–Sun 10:30 AM IST)
           -> school practice: one subject of the child's class, a different one each day
  evening  (5:30 PM IST) -> something fun: a story, a rhyme, the quiz of the day,
           an Olympiad paper (Class 1–5), games or "keep your streak"

Each goes to the FCM topic of one class (class_lkg, class_ukg, class_1 … class_5: push.js
subscribes every phone to the class of the child playing now), with a picture
(images/push/<card>.jpg; tools/push/make-images.py) and a link that opens the right page.
App 1.0.17+ shows the picture (big-picture notification); older apps show the text only.

Called from daily_post.py (same GitHub Actions runs, same FIREBASE_SA_JSON key), and on
its own for a test:
    python3 tools/social/daily_push.py --dry-run [am|pm]     # print what would be sent
    python3 tools/social/daily_push.py --to-token <token> am # send one class's message to one phone

Firebase:  push/auto/cfg = {off: true}  -> switched off (admin -> Notifications -> Daily)
           push/auto/log/<day>-<am|pm> = {at, sent, failed}  (never sent twice)
           pushlog/<id>                 -> the admin's Sent list shows them too
"""
import datetime as dt, json, os, random, re, sys

import requests

DB_URL = os.environ.get('FIREBASE_DB_URL', 'https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app').rstrip('/')
IMG = 'https://mayankkhandelwal1991.github.io/kidsQuiz/images/push/%s.jpg'
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))

# class code (as the app keeps it), topic, label
CLASSES = [(0, 'class_lkg', 'LKG'), (-1, 'class_ukg', 'UKG'), (1, 'class_1', 'Class 1'), (2, 'class_2', 'Class 2'),
           (3, 'class_3', 'Class 3'), (4, 'class_4', 'Class 4'), (5, 'class_5', 'Class 5')]
# the syllabus subjects of each class (syllabus/syl.js), in the order they take turns
SUBJECTS = {
    'pre': [('maths', 'Maths', '🔢', 'maths'), ('english', 'English', '🔤', 'abc'), ('evs', 'My World', '🌍', 'evs'), ('hindi', 'हिंदी', '🌸', 'hindi')],
    1: [('maths', 'Maths', '🧮', 'maths'), ('english', 'English', '📖', 'english'), ('evs', 'EVS', '🌍', 'evs'), ('hindi', 'हिंदी', '🌸', 'hindi'), ('computer', 'Computer', '💻', 'computer')],
    3: [('maths', 'Maths', '🧮', 'maths'), ('english', 'English', '📖', 'english'), ('evs', 'EVS', '🌍', 'evs'), ('grammar', 'English Grammar', '✍️', 'english'),
        ('hindi', 'हिंदी', '🌸', 'hindi'), ('vyakaran', 'हिंदी व्याकरण', '📝', 'hindi'), ('computer', 'Computer', '💻', 'computer')],
}

AM_TEXT = [
    ('{e} {sub} time, {cls}!', 'One chapter, a fun game and a few questions: 10 minutes is enough. Tap to start!'),
    ('Ready for {sub}? {e}', 'Today’s {cls} practice is waiting: learn, play and win stars ⭐'),
    ('{e} 10 minutes of {sub}', 'Small practice every day makes school easy. Your {cls} chapter is ready!'),
    ('Can you win 3 stars today? ⭐', 'Try a {sub} chapter game for {cls}. Tap to play!'),
]
AM_TEXT_HI = [
    ('{e} आज का {sub} अभ्यास', '{cls} का पाठ तैयार है। सीखो, खेलो और सितारे जीतो ⭐'),
    ('{e} चलो {sub} पढ़ें!', 'बस 10 मिनट: एक पाठ, एक खेल और कुछ सवाल। अभी शुरू करो!'),
]
PM_KINDS = ['story', 'quiz', 'rhyme', 'olympiad', 'games', 'story', 'streak']
PM_TEXT = {
    'story':    [('📖 Story time!', 'A new picture story is ready, read aloud just for you. Tap to listen 🌙'),
                 ('🦁 Who will win today?', 'Listen to a fun story with pictures, then answer 3 easy questions!')],
    'rhyme':    [('🎵 Sing along!', 'Hindi and English rhymes with music. Can you sing with Ollie the owl? 🦉'),
                 ('🎤 Rhyme time!', 'Clap, sing and dance with a new rhyme today 🎶')],
    'quiz':     [('🧠 Quiz of the day', 'Only smart kids get all 10 right! Can you? 🤔'),
                 ('🎯 5 quick questions', 'Are you a quiz champion? Play the {cls} quiz now!')],
    'olympiad': [('🏅 Olympiad practice', 'Try a timed {cls} paper and see your marks. Can you beat your best?'),
                 ('🏆 Be an Olympiad star', 'A new practice paper is waiting. Ready, steady, go! ⏱️')],
    'games':    [('🎮 Play & learn!', '50+ fun games: maths races, word games and puzzles. Pick one now!'),
                 ('🚀 Game time!', 'Your favourite learning games are waiting. 10 minutes of fun? 🧩')],
    'streak':   [('🔥 Keep your streak!', 'Play for 5 minutes today and keep your fire going ⭐'),
                 ('👑 Climb the leaderboard', 'Win coins today and go up the leaderboard!')],
}
PM_LINK = {'story': 'stories/index.html#/c/{lv}', 'rhyme': 'stories/index.html#/r/{lv}', 'quiz': 'quiz-home.html',
           'olympiad': 'Olympiad/index.html', 'games': 'games/index.html', 'streak': 'quiz-home.html'}
PM_CARD = {'story': 'story', 'rhyme': 'rhyme', 'quiz': 'quiz', 'olympiad': 'olympiad', 'games': 'games', 'streak': 'streak'}


def subjects(lv):
    return SUBJECTS['pre'] if lv <= 0 else SUBJECTS.get(lv, SUBJECTS[1])


def messages(day, slot):
    """[(topic, {type, title, body, link, image, id})] for this day and slot ('am' | 'pm')."""
    n = (day - dt.date(2026, 1, 1)).days
    out = []
    for lv, topic, label in CLASSES:
        rnd = random.Random('%s-%s-%s' % (day, slot, topic))
        if slot == 'am':
            subs = subjects(lv); sid, sub, e, card = subs[(n + lv) % len(subs)]
            title, body = (AM_TEXT_HI if sid in ('hindi', 'vyakaran') else AM_TEXT)[n % (2 if sid in ('hindi', 'vyakaran') else len(AM_TEXT))]
            link = 'syllabus/index.html#%d/%s' % (lv, sid)
        else:
            kind = PM_KINDS[n % len(PM_KINDS)]
            if kind == 'olympiad' and lv <= 0:
                kind = 'story'
            title, body = rnd.choice(PM_TEXT[kind]); card = PM_CARD[kind]; sub = e = ''
            link = PM_LINK[kind].format(lv=lv)
        f = dict(sub=sub, e=e, cls=label)
        out.append((topic, {'type': 'reminder', 'title': title.format(**f)[:65], 'body': body.format(**f)[:240], 'link': link,
                            'image': IMG % card, 'id': 'auto-%s-%s-%s' % (day.strftime('%Y%m%d'), slot, topic)}))
    return out


def _cred(raw, scopes):
    from google.oauth2 import service_account
    import google.auth.transport.requests
    c = service_account.Credentials.from_service_account_info(json.loads(raw), scopes=scopes)
    c.refresh(google.auth.transport.requests.Request())
    return c


CHANNEL = {'news': 'kq_news', 'reminder': 'kq_remind', 'homework': 'kq_homework', 'report': 'kq_report'}


def send(sa_raw, target, data):
    """FCM HTTP v1 with a notification block: Android shows it itself (with the picture) when the app
    is in the background or closed. Data-only messages never appeared on phones that stop background
    apps (OnePlus, tested 2026-12-08). The data still goes along for when the app is open, and
    kq_action is what the app opens on tap (same rules as admin/push-lib.php fcm_action)."""
    sa = json.loads(sa_raw)
    tok = _cred(sa_raw, ['https://www.googleapis.com/auth/firebase.messaging']).token
    data = dict(data)
    # opens: same as admin/push-lib.php fcm_send (quiz-home.html#kqn.<nid>/<page> + kq_nid)
    nid = re.sub(r'[^a-z0-9_-]', '', str(data.get('id') or '').lower())[:35]
    if nid:
        data['kq_nid'] = nid
        l = str(data.get('link') or '')
        if l in ('', 'quiz-home.html'):
            data['link'] = 'quiz-home.html#kqn.' + nid
        elif l != 'report' and '#' not in l:
            data['link'] = 'quiz-home.html#kqn.' + nid + '/' + l
    link = str(data.get('link') or '')
    if link == 'report' or re.match(r'^[A-Za-z0-9_\-/.]+(\.html)?(#[A-Za-z0-9_\-/.]*)?$', link):
        data['kq_action'] = link if link == 'report' else 'open:' + link
    note = {'channel_id': CHANNEL.get(data.get('type'), 'kq_news'), 'default_sound': True}
    if data.get('image'):
        note['image'] = str(data['image'])
    msg = dict(target, notification={'title': str(data.get('title') or 'Kids Quiz'), 'body': str(data.get('body') or '')},
               data={k: str(v) for k, v in data.items()}, android={'priority': 'high', 'ttl': '21600s', 'notification': note})
    r = requests.post('https://fcm.googleapis.com/v1/projects/%s/messages:send' % sa['project_id'],
                      headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'}, data=json.dumps({'message': msg}), timeout=30)
    return r.status_code == 200, r.text[:200]


def run(db, pm, log=print, dry=False):
    """Send this slot's messages once (db: daily_post.DB). Returns a short summary."""
    now = dt.datetime.now(IST); slot = 'pm' if pm else 'am'; key = '%s-%s' % (now.strftime('%Y-%m-%d'), slot)
    msgs = messages(now.date(), slot)
    if dry:
        for t, m in msgs:
            log('   🔔 %-10s %s | %s → %s' % (t, m['title'], m['body'], m['link']))
        return 'dry run'
    if ((db.get('push/auto/cfg') or {}).get('off')):
        return 'switched off'
    if db.get('push/auto/log/' + key):
        return 'already sent (%s)' % key
    db.put('push/auto/log/' + key, {'at': {'.sv': 'timestamp'}, 'busy': True})   # claim first: a backup run never sends twice
    sa_raw = os.environ['FIREBASE_SA_JSON']; sent = failed = 0; errs = []
    for topic, m in msgs:
        ok, why = send(sa_raw, {'topic': topic}, m)
        if ok:
            sent += 1
            db.put('pushlog/' + m['id'], {'at': {'.sv': 'timestamp'}, 'type': m['type'], 'title': m['title'], 'body': m['body'], 'link': m['link'],
                                          'image': m['image'], 'aud': 'topic: ' + topic, 'sent': 'topic', 'failed': 0, 'auto': 1})
        else:
            failed += 1; errs.append(why)
    db.put('push/auto/log/' + key, {'at': {'.sv': 'timestamp'}, 'sent': sent, 'failed': failed, 'err': errs[:2]})
    return 'sent %d, failed %d %s' % (sent, failed, errs[:1] or '')


if __name__ == '__main__':
    a = sys.argv[1:]; slot = 'pm' if 'pm' in a else 'am'
    if '--to-token' in a:
        tok = a[a.index('--to-token') + 1]
        topic, m = messages(dt.datetime.now(IST).date(), slot)[3]
        print(send(os.environ['FIREBASE_SA_JSON'], {'token': tok}, m), m)
    else:
        run(None, slot == 'pm', dry=True)

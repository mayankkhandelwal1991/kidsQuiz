#!/usr/bin/env python3
"""Record Story Time stories with ElevenLabs voices, one short mp3 per sentence.

    python3 tools/voice-stories.py lion_mouse            # record one story
    python3 tools/voice-stories.py lion_mouse --dry-run  # show lines, voices, characters; costs nothing
    python3 tools/voice-stories.py --voices              # list the voices your account can use

The API key is read from $ELEVENLABS_API_KEY or ~/.config/kidsquiz/elevenlabs.key.
It never goes into the repo or the web page: the page only plays the mp3 files.

For every sentence ElevenLabs also returns the time each letter is spoken, so the
page lights up each word and moves the speaker's mouth exactly with the voice.

Writes, per story:
    audio/stories/<id>/<n>.mp3        one sentence each (64 kbps)
    audio/stories/<id>/voice.json     which file is which sentence, word start times
    audio/stories/voiced.json         list of recorded stories (the page reads this)
A sentence already recorded with the same text and voice is not paid for again.

Who speaks which line, and with which voice: tools/story-voices.json.
Lines with the child's name ({name}) are left to the phone's voice, which can say the name.
"""
import base64, hashlib, json, os, re, subprocess, sys, tempfile, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = 'https://api.elevenlabs.io/v1'
FMT = 'mp3_44100_64'


def key():
    k = os.environ.get('ELEVENLABS_API_KEY', '').strip()
    p = os.path.expanduser('~/.config/kidsquiz/elevenlabs.key')
    if not k and os.path.exists(p):
        k = open(p).read().strip()
    if not k:
        sys.exit('No ElevenLabs key: put it in ~/.config/kidsquiz/elevenlabs.key (or $ELEVENLABS_API_KEY).')
    return k


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'xi-api-key': key(), 'Content-Type': 'application/json', 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit('ElevenLabs said %s: %s' % (e.code, e.read().decode(errors='replace')[:400]))


def voices():
    return {v['name'].split(' - ')[0].strip().lower(): v for v in call('/voices').get('voices', [])}


def sentences(t):
    """Same split as sentences() in stories/index.html, so line n here is line n on the page."""
    if '\n' in t:
        return [x.strip() for x in t.split('\n') if x.strip()]
    return [x.strip() for x in (re.findall(r'[^.!?…]+[.!?…]+["”]?|[^.!?…]+$', t) or [t]) if x.strip()]


def spoken(t):
    return re.sub(r'[“”"]', '', t)          # what the page says aloud (quotes removed, as sayOne does)


def record(text, voice, role, out):
    body = {'text': text, 'model_id': role.get('model', 'eleven_multilingual_v2'),
            'voice_settings': {'stability': role.get('stability', 0.45), 'similarity_boost': 0.8,
                               'style': role.get('style', 0.35), 'use_speaker_boost': True, 'speed': role.get('speed', 0.92)}}
    r = call('/text-to-speech/%s/with-timestamps?output_format=%s' % (voice, FMT), body)
    audio = base64.b64decode(r['audio_base64'])
    al = r.get('alignment') or r.get('normalized_alignment') or {}
    starts, ends = al.get('character_start_times_seconds', []), al.get('character_end_times_seconds', [])
    pitch = role.get('pitch', 1.0)
    if abs(pitch - 1) > 0.01:                  # higher (mouse) or lower voice; the length stays the same, so the times still fit
        with tempfile.NamedTemporaryFile(suffix='.mp3', delete=False) as f:
            f.write(audio)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f.name, '-af',
                        'asetrate=44100*%.3f,aresample=44100,atempo=%.4f' % (pitch, 1 / pitch), '-b:a', '64k', out], check=True)
        os.unlink(f.name)
    else:
        open(out, 'wb').write(audio)
    # word i starts when its first letter is spoken
    w = [round(starts[m.start()], 3) if m.start() < len(starts) else None for m in re.finditer(r'\S+', text)]
    for i in range(len(w)):
        if w[i] is None:
            w[i] = w[i - 1] if i else 0
    d = round(ends[-1], 3) if ends else 0
    return w, d


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry-run' in sys.argv
    if '--voices' in sys.argv:
        for n, v in sorted(voices().items()):
            print('%-12s %s  %s' % (n, v['voice_id'], (v.get('labels') or {}).get('description', '') or v.get('description', '') or ''))
        return
    cast = json.load(open(os.path.join(ROOT, 'tools', 'story-voices.json')))
    data = json.load(open(os.path.join(ROOT, 'data', 'stories.json')))
    stories = {s['id']: s for s in data['stories']}
    ids = args or list(cast['stories'])
    vmap = None if dry else voices()
    total = 0
    for sid in ids:
        s, conf = stories.get(sid), cast['stories'].get(sid)
        if not s or s.get('lang', 'en').startswith('hi'):
            print('skip', sid, '(not found / not English)'); continue
        conf = conf or {}
        lines = [('intro', cast['intro'].replace('{title}', s['title']), 'narrator')]
        for pi, p in enumerate(s['pages']):
            for k, t in enumerate(sentences(p['text'])):
                if '{name}' in t:
                    continue                           # the phone's voice says the child's name
                role = conf.get('lines', {}).get('%d.%d' % (pi, k)) or 'narrator'
                lines.append(((pi, k), t, role))
        if len(s['pages']) >= 4:
            lines.append(('think', cast['think'], 'narrator'))
        lines.append(('end', cast['end'], 'narrator'))
        chars = sum(len(spoken(t)) for _, t, _ in lines)
        total += chars
        print('\n%s — %d lines, %d characters' % (s['title'], len(lines), chars))
        for key_, t, role in lines:
            print('  %-6s %-9s %s' % (key_ if isinstance(key_, str) else '%d.%d' % key_, role, t))
        if dry:
            continue
        folder = os.path.join(ROOT, 'audio', 'stories', sid)
        os.makedirs(folder, exist_ok=True)
        mpath = os.path.join(folder, 'voice.json')
        old = json.load(open(mpath)) if os.path.exists(mpath) else {}
        oldby = {x.get('h'): x for x in old.get('all', [])}
        man = {'v': 1, 'pages': [[] for _ in s['pages']], 'all': []}
        for n, (key_, t, role_name) in enumerate(lines):
            role = dict(cast['roles'][role_name]); role.update(conf.get('roles', {}).get(role_name, {}))
            v = next((vmap[x.lower()] for x in role['voice'] if x.lower() in vmap), None)
            if not v:
                sys.exit('None of the voices %s is in your account (see --voices)' % role['voice'])
            text = spoken(t)
            h = hashlib.sha1(json.dumps([text, v['voice_id'], role], sort_keys=True).encode()).hexdigest()[:12]
            fn = '%s.mp3' % h
            if h in oldby and os.path.exists(os.path.join(folder, fn)):
                rec = oldby[h]
            else:
                print('  recording', key_, '…', flush=True)
                w, d = record(text, v['voice_id'], role, os.path.join(folder, fn))
                rec = {'a': fn, 'w': w, 'd': d, 'h': h}
            rec = dict(rec, who=role.get('who', ''), t=text)
            man['all'].append(rec)
            if isinstance(key_, str):
                man[key_] = rec
            else:
                man['pages'][key_[0]].append(dict(rec, k=key_[1]))
        man['v'] = int(hashlib.sha1(json.dumps(man['all']).encode()).hexdigest()[:6], 16)
        json.dump(man, open(mpath, 'w'), ensure_ascii=False, indent=0)
        keep = {x['a'] for x in man['all']}
        for f in os.listdir(folder):
            if f.endswith('.mp3') and f not in keep:
                os.remove(os.path.join(folder, f))
        ipath = os.path.join(ROOT, 'audio', 'stories', 'voiced.json')
        idx = json.load(open(ipath)) if os.path.exists(ipath) else {}
        idx[sid] = man['v']
        json.dump(idx, open(ipath, 'w'), indent=1, sort_keys=True)
        print('  saved', os.path.relpath(mpath, ROOT))
    print('\nCharacters: %d%s' % (total, ' (dry run: nothing recorded, nothing charged)' if dry else ''))


if __name__ == '__main__':
    main()

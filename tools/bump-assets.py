#!/usr/bin/env python3
"""Set every  file.js?v=…  /  file.css?v=…  in the site to a short hash of that file.

Phones and the Android WebView keep old scripts in their cache until the ?v= changes.
Instead of editing version strings by hand in dozens of pages, run this once before
committing:

    python3 tools/bump-assets.py          # rewrite the pages
    python3 tools/bump-assets.py --check  # only list what would change (exit 1 if any)

A file that did not change keeps its version, so only changed scripts are downloaded
again. References are found in .html and .js files; the path is resolved from the
page's own folder first, then from the site root. Anything it cannot find is left alone.
"""
import hashlib, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {'.git', 'node_modules', 'PlayStoreThings', 'android', 'tools', 'admin/vendor'}
REF = re.compile(r'''(["'(/\s=]|^)([A-Za-z0-9_./-]+\.(?:js|css))\?v=([0-9A-Za-z]+)''')
_hash = {}


def digest(path):
    if path not in _hash:
        with open(path, 'rb') as f:
            _hash[path] = hashlib.md5(f.read()).hexdigest()[:8]
    return _hash[path]


def resolve(page_dir, ref):
    if ref.startswith(('http:', 'https:', '//')):
        return None
    for base in (page_dir, ROOT):
        p = os.path.normpath(os.path.join(base, ref.lstrip('/') if base == ROOT else ref))
        if p.startswith(ROOT) and os.path.isfile(p):
            return p
    # a bare name inside a script (e.g. "kq-play.js" joined to the script's folder at run time)
    return None


def pages():
    for d, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(d, ROOT)
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS and os.path.join(rel, x).lstrip('./') not in SKIP_DIRS]
        for f in files:
            if f.endswith(('.html', '.js')) and not f.endswith('.min.js'):
                yield os.path.join(d, f)


def main():
    check = '--check' in sys.argv
    total = set()
    for _ in range(1 if check else 10):   # a script that changed changes the pages that load it: repeat until still
        _hash.clear()
        changed = one_pass(check)
        total.update(changed)
        if not changed:
            break
    print(('would update ' if check else 'updated ') + str(len(total)) + ' file(s)')
    for c in sorted(total)[:40]:
        print('  ' + c)
    if check and total:
        sys.exit(1)


def one_pass(check):
    changed = []
    for page in pages():
        try:
            text = open(page, encoding='utf8').read()
        except (UnicodeDecodeError, OSError):
            continue
        pdir = os.path.dirname(page)

        def sub(m):
            target = resolve(pdir, m.group(2))
            if not target:
                return m.group(0)
            return m.group(1) + m.group(2) + '?v=' + digest(target)

        new = REF.sub(sub, text)
        if new != text:
            changed.append(os.path.relpath(page, ROOT))
            if not check:
                with open(page, 'w', encoding='utf8') as f:
                    f.write(new)
    return changed


if __name__ == '__main__':
    main()

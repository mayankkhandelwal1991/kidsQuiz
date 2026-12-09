#!/usr/bin/env python3
"""Write games/puzzles/<id>.html for every Brain Puzzles game (one page per game, same shell).
Run after adding a game to GAMES; then python3 tools/bump-assets.py."""
import os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
GAMES = [
    ('rebus', 'Rebus Puzzles'), ('riddles', 'Riddles'), ('number_patterns', 'Number Patterns'),
    ('fruit_maths', 'Fruit Maths'), ('magic_squares', 'Number Bonds & Magic Squares'), ('odd_one', 'Which One Doesn\'t Belong?'),
    ('analogies', 'Picture Pairs'), ('word_jumble', 'Word Jumble'), ('secret_code', 'Secret Code'), ('logic', 'Brain Logic'),
]
ADS = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
i = ADS.index('<script>(function(){var a=false;'); j = ADS.index('crossorigin="anonymous"></script>', i) + len('crossorigin="anonymous"></script>')
ADS = ADS[i:j]
for gid, title in GAMES:
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<link rel="icon" href="../../images/favicon/favicon.ico" sizes="any"><link rel="icon" href="../../images/favicon/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../../images/favicon/apple-touch-icon.png">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>{title} - Brain Puzzles - Kids Quiz</title>
<meta name="description" content="{title}: free brain puzzles for kids from LKG to Class 5, with levels for every class.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="pz.css?v=0">
{ADS}
<script src="../ads.js?v=0"></script>
</head>
<body>
<!-- made by tools/puzzles/make-pages.py: edit the game in {gid}.js, the engine in pz.js -->
<div id="pz"></div>
<script src="pz.js?v=0"></script>
<script src="{gid}.js?v=0"></script>
</body>
</html>
'''
    open(os.path.join(ROOT, 'games', 'puzzles', gid + '.html'), 'w', encoding='utf-8').write(html)
print('ok', len(GAMES))

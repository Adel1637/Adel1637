#!/usr/bin/env python3
"""Create <key>-short and <key>-long film folders for a topic built with shared/kit-dark.js.
usage: shared/new-film.py <key> "<title>" <topic module> <make fn> <topic fn> <beats short> <beats long>"""
import json, os, shutil, sys
key, title, mod, mk, tp, bs, bl = sys.argv[1:8]
B = 60 / 128
for kind, beats, fmt in (('short', int(bs), '9x16'), ('long', int(bl), '16x9')):
    d = f'{key}-{kind}'; os.makedirs(d + '/lib', exist_ok=True)
    shutil.copy('appfirst-short/lib/motion.js', d + '/lib/motion.js')
    html = open('appfirst-short/index.html').read().replace('How to make your first app', title); open(d + '/index.html', 'w').write(html)
    open(d + '/film.js', 'w').write(f"// {title} — kinetic dark-software style ({kind}). Content and vignettes: shared/{mod}\nimport * as M from './lib/motion.js';\nimport {{ makeKinetic }} from '../shared/kinetic.js';\nimport {{ kineticFilm }} from '../shared/kinetic-film.js';\nimport {{ {mk}, {tp} }} from '../shared/{mod}';\nconst K = makeKinetic(M), D = {mk}(M, K);\nwindow.FILM = kineticFilm(M, K, {tp}(D, {'true' if kind == 'long' else 'false'}));\n")
    dur = round(beats * B, 3)
    json.dump({'title': title, 'duration': dur, 'formats': [fmt], 'poster': 3.0}, open(d + '/film.json', 'w'), indent=1)
    g = json.load(open('appfirst-short/beats.json')); n = beats + 1
    g['beats'] = [round(i * B, 5) for i in range(n)]
    for k in list(g):
        if k == 'downbeats': g[k] = [round(i * B, 5) for i in range(0, n, 4)]
        if k == 'bar_energy': g[k] = [0.6] * (n // 4 + 1)
    json.dump(g, open(d + '/beats.json', 'w'), indent=1)
    print(d, beats, 'beats', dur, 's')

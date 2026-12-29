#!/usr/bin/env python3
"""Create <key>-short and <key>-long for a detailed lesson (shared/lesson.js).
usage: shared/new-lesson.py <key> "<title>" <make fn> <beats short> <beats long>      (content: shared/<key>-topic.js)"""
import os, subprocess, sys
key, title, mk, bs, bl = sys.argv[1:6]
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, here + '/new-film.py', key, title, f'{key}-topic.js', mk, 'x', bs, bl], check=True)
for kind in ('short', 'long'):
    open(f'{key}-{kind}/film.js', 'w').write(f"// {title} — detailed lesson ({kind}). Content: shared/{key}-topic.js, engine: shared/lesson.js\nimport * as M from './lib/motion.js';\nimport {{ makeKinetic }} from '../shared/kinetic.js';\nimport {{ kineticFilm }} from '../shared/kinetic-film.js';\nimport {{ {mk} }} from '../shared/{key}-topic.js';\nconst K = makeKinetic(M);\nwindow.FILM = kineticFilm(M, K, {mk}(M, K).cfg);\n")

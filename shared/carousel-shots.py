#!/usr/bin/env python3
"""Screens and slides of a kit-dark carousel.
usage: shared/carousel-shots.py <key> <number of steps> <outdir> [top of the cover art in the Short, default 815] [beats, one per step, e.g. 19,33,47]
Renders <key>-short stills (one per step, 16 beats in), crops them to carousels/<key>/vis-N.png + art.png,
builds carousels/<key>/carousel.mjs, then saves the slides to <outdir>/Slide-01.png..."""
import glob, os, shutil, subprocess, sys
from PIL import Image
key, n, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
TOP = int(sys.argv[4]) if len(sys.argv) > 4 else 815
SK = glob.glob('/root/.claude/plugins/synced/*/*/skills/motion-reel')[0]
B = 60 / 128; film = f'{key}-short'; car = f'carousels/{key}'
BEATS = [float(x) for x in sys.argv[5].split(',')] if len(sys.argv) > 5 else [6 + 20 * i + 16 for i in range(n)]
assert len(BEATS) == n
times = [0] + [round(b * B, 3) for b in BEATS]
shutil.rmtree(f'out/{film}/stills', ignore_errors=True)
subprocess.run(['node', SK + '/scripts/render.mjs', '--film', film, '--format', '9x16', '--at', ','.join(map(str, times)), '--noblur'], check=True, stdout=subprocess.DEVNULL)
shots = sorted(glob.glob(f'out/{film}/stills/*.png'), key=lambda f: float(os.path.basename(f)[1:-4].split('_')[0]))
assert len(shots) == n + 1, shots
Image.open(shots[0]).convert('RGB').crop((50, TOP, 1030, 1578)).save(f'{car}/art.png')
for i, f in enumerate(shots[1:]): Image.open(f).convert('RGB').crop((70, 286, 1010, 1150)).save(f'{car}/vis-{i + 1}.png')
subprocess.run(['node', f'{car}/carousel.mjs'], check=True)
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);let i=1;
for(const e of await p.$$('div.s'))await e.screenshot({path:process.argv[3]+'/Slide-'+String(i++).padStart(2,'0')+'.png'});await b.close();console.log('saved',i-1)})()"""
subprocess.run(['node', '-e', js.replace('process.argv[2]', repr(os.path.abspath(f'{car}/carousel.html'))).replace('process.argv[3]', repr(out))], check=True)

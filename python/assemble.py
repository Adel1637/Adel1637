#!/usr/bin/env python3
"""Complete delivery folder of the Python series: 12 lessons in order, programme, code files, index.
usage: python3 python/assemble.py <folder that holds car-pyNN/Slide-0N.png for lessons 4 to 12>
Writes livraisons/<title>/ + zip for lessons 4 to 12 (shared/package.sh), then livraisons/Python-for-beginners/ + one zip.
Lessons 1 to 3 are copied from their delivered folders, unchanged."""
import json, os, re, shutil, subprocess, sys, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from publish import D
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
L = [('py01', 'How to write your first Python program'), ('py02', 'How to use variables in Python'), ('py03', 'How to ask the user a question in Python')] + [(k, D[k]['title']) for k in sorted(D)]
AR = dict(py01='كيف تكتب أول برنامج بلغة بايثون؟', py02='كيف تستخدم المتغيرات في بايثون؟', py03='كيف تجعل برنامجك يسأل المستخدم؟', **{k: D[k]['ar'] for k in D})
SHOWN = {'01': 'first_program.py', '02': 'order.py', '03': 'order.py', '04': 'discount.py', '05': 'loyalty.py', '06': 'order.py', '07': 'menu.py', '08': 'cafe.py', '09': 'order.py', '10': 'receipt.py', '11': 'receipt.py', '12': 'cafe.py'}
OUT = 'livraisons/Python-for-beginners'
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout)
mm = lambda t: f'{int(t) // 60}:{int(t) % 60:02d}'
def codes(k, dst):
    n = k[2:]; os.makedirs(dst); topic = open(f'shared/{k}-topic.js').read()
    for f in sorted(os.listdir('python/code')):
        if not f.startswith(n + '_') or not (f in topic or 'challenge' in f): continue
        c = open(f'python/code/{f}').read()      # the same program run with another answer is given once
        if not any(open(f'{dst}/{g}').read() == c for g in os.listdir(dst)): shutil.copy(f'python/code/{f}', dst)
    if n == '11': shutil.copy('python/code/cafe_tools.py', dst); shutil.copy('python/pip/receipt.py', f'{dst}/11_cowsay.py')
    fs = os.listdir(dst); kind = lambda f: 'erreur étudiée, elle plante exprès' if f == '01_capital.py' or '_error' in f and f not in ('05_error.py', '08_error.py') else 'piège étudié : pas de message, mais un mauvais résultat' if '_error' in f else 'solution du défi' if 'challenge' in f else 'outils importés par 11_own.py et 11_libraries.py' if f == 'cafe_tools.py' else 'à lancer après : python -m pip install cowsay' if f == '11_cowsay.py' else 'code montré'
    note = f"Fichiers Python de la leçon ({len(fs)}). Dans la vidéo, le fichier s'appelle {SHOWN[n]} : renommer si besoin.\nLancer : python nom_du_fichier.py (sur Mac et Linux : python3 si python n'est pas trouvé)\n\n" + '\n'.join(f'- {f} : {kind(f)}' for f in sorted(fs))
    if n == '10': note += '\n\n10_fixed.py, 10_lines.py, 10_add.py et 10_erase.py lisent ou modifient receipt.txt : lancer d\'abord 10_first.py.'
    if n == '11': note += '\n\n11_shadow_error.py ne plante que si le fichier s\'appelle random.py : c\'est le piège montré dans la vidéo.'
    open(f'{dst}/Liste-des-fichiers.txt', 'w').write(note + '\n'); return len(fs)
def package(k, title):
    name = title.replace(' ', '-').replace(',', ''); subprocess.run(['shared/package.sh', k, name, f'{sys.argv[1]}/car-{k}'], check=True); d = f'livraisons/{name}'
    codes(k, f'{d}/4-Codes-Python'); os.remove(d + '.zip'); subprocess.run(['zip', '-qr', f'{name}.zip', name], cwd='livraisons', check=True); return name
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT); rows = []
for i, (k, title) in enumerate(L, 1):
    name = package(k, title) if i > 3 else title.replace(' ', '-'); d = f'{OUT}/{i:02d}-{name}'; shutil.copytree(f'livraisons/{name}', d)
    if i <= 3: codes(k, f'{d}/4-Codes-Python')
    s, l = dur(f'{d}/2-Short-YouTube/{name}_Short.mp4'), dur(f'{d}/3-Video-longue-YouTube/{name}_Video-longue.mp4')
    e = re.search(r'De (\d+:\d+) à (\d+:\d+)', open(f'{d}/Textes-publication.txt').read()); rows.append((i, title, AR[k], mm(s), e[2] if abs(l - sum(int(x) * y for x, y in zip(e[2].split(':'), (60, 1)))) < 1 else 'DURÉE À VÉRIFIER', f'{e[1]} à {e[2]}'))
shutil.copy('livraisons/Programme-Python/Programme-serie-Python.pdf', OUT)
idx = '\n'.join(f'{i:02d}. {t}\n    {a}\n    Short {s} · Vidéo longue {l} · Écran de fin {e}' for i, t, a, s, l, e in rows)
open(f'{OUT}/LISEZ-MOI.txt', 'w').write(f"""Python for beginners | بايثون للمبتدئين
12 leçons, de la première ligne jusqu'à la caisse complète d'un petit café.

==================================================
ORDRE DE PUBLICATION (le numéro du dossier = l'ordre)
==================================================
{idx}

==================================================
CE QU'IL Y A DANS CHAQUE DOSSIER
==================================================
1-Carrousel-TikTok      8 images 1080×1920, à publier dans l'ordre Slide-01 à Slide-08
2-Short-YouTube         la vidéo verticale + sa couverture
3-Video-longue-YouTube  la vidéo 16:9 + sa miniature 1280×720
4-Codes-Python          les fichiers montrés, les erreurs étudiées et la solution du défi
Textes-publication.txt  titres, descriptions EN + AR, chapitres, hashtags, commentaire à épingler, écran de fin

==================================================
CONSEILS
==================================================
- Publier dans l'ordre : chaque leçon réutilise la précédente.
- YouTube : créer une playlist « Python for beginners | بايثون للمبتدئين » et y ajouter chaque vidéo longue dans l'ordre des dossiers.
- Les vidéos ne portent pas de numéro : l'ordre se lit seulement dans la playlist.
- Écran de fin : poser la leçon suivante ou la playlist sur le cadre « More lessons ».
- TikTok : 5 hashtags maximum, déjà choisis dans les textes.

Programme-serie-Python.pdf : le plan complet de la série (notions, codes, erreurs, défis).
Tous les codes ont été exécutés avec Python 3.15.3 sur Linux. L'installation sur Windows et Mac suit les pages officielles, elle n'a pas été testée sur une vraie machine.
""")
z = OUT + '.zip'
if os.path.exists(z): os.remove(z)
subprocess.run(['zip', '-qr', 'Python-for-beginners.zip', 'Python-for-beginners'], cwd='livraisons', check=True)
with zipfile.ZipFile(z) as q: print('zip test', q.testzip(), len(q.namelist()), 'entries', os.path.getsize(z) // 10**6, 'MB')
print(idx)

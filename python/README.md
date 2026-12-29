# Série Python (AG Studio, Learn Design & Code)

Programme : 12 leçons, de zéro à la caisse d'un petit café. Document pour Adel : `node python/programme.mjs` → `livraisons/Programme-Python/Programme-serie-Python.pdf`.

- `code/NN_nom.py` : code de la leçon ; `NN_error.py` : erreur étudiée ; `NN_challenge.py` : solution du défi.
- `run_all.py <chemin de python>` : exécute tous les fichiers et écrit `outputs.json` / `outputs.js`. Les vidéos lisent ces sorties, donc **ne jamais taper un résultat à la main** : modifier le code, puis relancer `run_all.py`.
- Format « leçon détaillée » : `shared/lesson.js` (éditeur, terminal, légendes EN + AR, étapes Start, Predict, Run, Understand, Change, Fix, Your turn).
- `run_all.py <python> 04,05` : relance seulement ces leçons. `pip_session.py` rejoue la vraie installation avec pip (leçon 11) dans un environnement neuf.
- Kit des leçons : `shared/py-topic.js` (éditeur, terminal, extraits, étiquettes, texte arabe avec du code). Les étiquettes qui cacheraient la ligne suivante passent toutes seules au bout de la ligne (`side`).
- Contrôle avant rendu : `BEATS=<dossier> node shared/check-lesson.mjs pyNN …` (temps de lecture, longueur des légendes, repères absents, début des phrases arabes, temps des chapitres).
- Textes et carrousels des leçons 4 à 12 : `python3 python/publish.py <dossier BEATS>` (chapitres calculés sur les vrais temps, règles vérifiées).
- Dossier complet : `python3 python/assemble.py <dossier des images>` → `livraisons/Python-for-beginners/` + zip.
- Teaser publicitaire de la série (vertical, 0:39, objets en 3D ; annonce une leçon par jour) : film `pyad-short` (décor dans `pyad-short/lib/ad-set.js`), textes dans `carousels/pyad/`. Il remplace le premier teaser en style sombre (`pyteaser-short`, `shared/pyteaser-topic.js`), gardé pour mémoire.
- Nouvelle leçon : `python3 shared/new-lesson.py <clé> "<titre>" <fonction> <temps short> <temps long>`, contenu dans `shared/pyNN-topic.js` (modèle : `shared/py08-topic.js`).
- Rendu : `shared/produce.sh pyNN-short` et `shared/produce.sh pyNN-long`.
- Carrousel : `python3 shared/carousel-shots.py pyNN <étapes> <dossier> 815 <temps de chaque capture>` (`flat: true` dans `carousel.mjs`).
- Pas de numéro de leçon dans les vidéos : l'ordre est celui de la playlist.

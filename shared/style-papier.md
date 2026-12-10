# Style AG Studio « papier + avant / après » (validé par Adel le 7 déc. 2026)

Référence : `proposals/style-bc/test.mjs` (test de 22,5 s sur les formulaires). Il produit `test.html`, avec `window.setT(t)` (chaque image ne dépend que de t), et `hits.json` (les sons).

## Structure d'une vidéo
| Partie | Contenu |
|---|---|
| Accroche (0–3 s) | **Couverture complète dès l'image 0**, en papier découpé : bandes de titre en papier blanc, mot clé sur papier **bleu #0D99FF**, arabe sur sa propre bande, éléments d'interface du sujet en morceaux de papier. Les papiers oscillent légèrement, une flèche ou un soulignement à la craie se dessine, le doigt tape. Vers 2,5 s, un coup de vent emporte les papiers. |
| Chaque leçon | Étiquette « FIX n / N » (papier bleu), titre qui tombe en bandes de papier (ressort), arabe sur papier. Le téléphone monte. **BEFORE / قبل** (étiquette rouge) : l'erreur se joue (frappe, tapotement), puis un cercle rouge à l'encre et une note manuscrite rouge. Ensuite, un volet ou une transformation sur place mène à **AFTER / بعد** (étiquette bleue) : la correction, l'encre bleue et une note manuscrite en anglais et en arabe. Les papiers sortent avant la leçon suivante. |
| Fin | La page bleue monte comme une feuille : « Keep it simple. / اجعلها بسيطة. » + « Follow for more UI/UX tutorials / تابعني لمزيد من دروس UI/UX », sans logo. |

## Visuel
- Fond **gris ardoise #252E38** + grain papier (bruit SVG, overlay 10 %). Papier **#FBFBFA**, ombres douces superposées.
- Typo : **IBM Plex Sans** 700 (titres), Plex Mono (étiquettes), Plex Sans Arabic. Annotations : **Caveat** (anglais) et **Aref Ruqaa** (arabe), couleur craie #EAF4FF, rouge #FF9EA1 sur le fond.
- **Sur l'écran blanc du téléphone, l'encre est bleue #0D99FF ou rouge #E5484D**, jamais blanche (sinon elle est invisible).
- Téléphone en vraies proportions (390 × 819 logiques, environ 1:2,1), cadre #2A2B2F. Interfaces fictives et neutres.
- Mouvements : ressorts (chute du papier avec un léger dépassement), oscillation permanente du papier (±0,7°), encre qui se dessine trait par trait, écriture révélée de gauche à droite (de droite à gauche pour l'arabe), doigt avec onde au tapotement.
- Toujours interdits : orange, beige, violet décoratif, grille à points, noir pur pour une interface sombre.

## Son (`shared/sfx-paper.mjs`, version douce)
- **Peu de sons** : environ 1 par moment important (26 pour 22 s dans le test), jamais un par bande de papier.
- Le **marimba** porte la bande son : `note` (AFTER, compteur, fin), `nope` (erreur), `success` (validation), `motif` (signature : ré, fa♯, la, au début et à la fin).
- `touch` et `softkeys` pour le doigt et la saisie, `stamp` pour l'étiquette BEFORE, `slap` (1 par titre), `rustle` et `flip` pour les transitions, `pencil` pour les ratures. Les sons de papier et de marqueur restent très bas.
- Mixage à -14 LUFS (gain calculé avec ebur128, puis `alimiter`). Vérifier que l'aigu au-dessus de 3 kHz reste discret.

## Fabrication
1. `node <dossier>/X.mjs` → `X.html` + `hits.json`, puis vérifier des images fixes (Playwright, `setT(t)`).
2. Capturer toutes les images à 30 i/s en **4 processus en parallèle** (un seul processus est trop lent), puis encoder avec ffmpeg en h264 yuv420p.
3. `node shared/sfx-paper.mjs --hits hits.json <durée> sfx.wav` → gain pour -14 LUFS → mux en AAC.
4. Short et vidéo longue : même structure, plus de leçons pour la vidéo longue (16:9 : titre à gauche, téléphone à droite). Le carrousel TikTok suit le même style (modèle : `proposals/style-bc/carousel.mjs`, style demandé par Adel le 7 déc. 2026) :
   - image 1 = couverture en papier découpé (flèche et soulignement à la craie déjà dessinés) ;
   - une image par leçon : étiquette FIX, titre en bandes de papier, arabe, deux téléphones penchés BEFORE / AFTER côte à côte, notes manuscrites rouges ou bleues écrites sur les écrans (en anglais et en arabe), étiquettes papier si besoin (« 6 fields / 3 fields ») ;
   - « SWIPE → » sur une étiquette papier + « اسحب للمزيد » en bas de chaque image ;
   - fin bleue : « Keep it simple. / اجعلها بسيطة. », récapitulatif sur une feuille avec coches bleues, carte papier « Visit my profile / زُر حسابي لمزيد من دروس UI/UX ».

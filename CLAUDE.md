# AG Studio — règles de production (chaîne d'Adel, série Learn UI/UX)

Dialogue en **français**. **Thèmes de la chaîne : UI/UX, design et développement** (carrière dev comprise), pas seulement UI/UX. Vidéos : titre en anglais + sous-titre arabe (traduction professionnelle, jamais mot à mot).

## Avant de proposer un sujet
- **Toujours faire une recherche en ligne** (WebSearch, mode extended) avant de proposer ou de produire un sujet de tendances, d'actualité ou d'outils, et citer les sources. Ne jamais se fier seulement à ses connaissances.
- Ne rien lancer sans l'accord explicite d'Adel quand il discute un sujet.

## Contenu
- **Titres et accroches en « How to… » / « كيف… »** dès que le sujet s'y prête (28 jours au 2 déc. 2026 : « How to write an error message people understand » 1,1 k et « How to ask for app permissions the right way » 1,0 k, loin devant les autres ; formule gagnante = How to + un moment UX précis + « the right way / that people understand »). Garder l'accroche style couverture avec le mot clé en bleu. Vérifier l'effet dans YouTube Studio (vues, « Regardées / Balayées », part de « Recherche YouTube »).
- Contenu neutre : jamais ses projets (Safaa, kit RH, Tawzen, modèles Excel). Interfaces fictives et génériques.
- Aucun chiffre inventé (revenus, vues, abonnés, statistiques). Pas de numéro d'épisode ni d'annonce de l'épisode suivant.
- Chiffres arabes standard **1, 2, 3** (pas ١، ٢، ٣). Une phrase arabe ne commence pas par un mot latin ou un chiffre.
- **ي / ى** : le ي final garde ses points (الكحلي، الزمرّدي، الرمادي) ; ى seulement pour les mots qui s'écrivent avec alif maqsoura (على، إلى، حتى، مستوى). Vérifier sur les images rendues que les points ne sont pas coupés (`maskUp` de `shared/kinetic.js` laisse de la place sous l'arabe depuis le 4 déc. 2026).
- Logos : seulement les fichiers fournis, jamais redessinés (sinon le nom en texte).

## Forme
- Sans musique, effets sonores seulement, -14 LUFS. **Palette sonore « papier et encre »** (`shared/sfx-paper.mjs`, validée par Adel le 7 déc. 2026, version douce) : marimba en bois accordé en ré pentatonique qui porte la bande son, tapotements doux sur l'écran, sons de papier et de marqueur **très discrets** ; signature = 3 notes de marimba (ré, fa♯, la) au début et à la fin. **Peu de sons** : un par moment important, jamais un par élément (Adel : « trop de bruit c'est gênant »). L'ancienne palette `shared/sfx-ag.mjs` n'est plus utilisée pour les nouvelles vidéos (après `shared/finish.sh`, refaire le son avec `sfx-paper.mjs` puis `mix.mjs`). Accroche obligatoire (`shared/accroche.md`, vérifiée par `shared/finish.sh`). **Depuis le 26 nov. 2026 : la première image de chaque vidéo reprend le visuel de la couverture** (grande question, mot clé en bleu, visuel du sujet).
- **Style actuel (depuis le 24 déc. 2026, demande d'Adel) : retour au « logiciel sombre »** (`shared/kinetic.js`, `shared/kinetic-film.js`, avec `quiet: true` pour garder peu de sons), comme « Where should a beginner dev start? » (`shared/devstart-topic.js`) et « 6 sites » (`shared/devsites-topic.js`, modèle actuel). Fond gris foncé (#161616 à #222), IBM Plex + IBM Plex Sans Arabic, titres en capitales qui montent, interfaces génériques dans des fenêtres de navigateur ou des éditeurs, étiquettes et coches qui rebondissent ; accroche = couverture (grande question, mot clé en bleu). Toujours sans orange, pas de beige, pas de violet décoratif. Le style « papier + avant / après » (`shared/style-papier.md`, `proposals/style-bc/`) n'est plus utilisé pour les nouvelles vidéos.
- Téléphones avec de vraies proportions (environ 1:2,1).
- Cohérence avec nos propres leçons : une interface sombre montrée en exemple est en **gris foncé, jamais noir pur** ; éviter le look « généré par IA » (barre latérale + 4 cartes arrondies à ombre + accent violet/bleu).
- Fin : une seule page bleue « Keep it simple. / اجعلها بسيطة. » + « Follow for more UI/UX tutorials / تابعني لمزيد من دروس UI/UX », sans logo.
- **Répartition des plateformes (déc. 2026)** : TikTok = **carrousel**, lui aussi dans le style logiciel sombre (images 1080×1920, « SWIPE → / اسحب للمزيد » sur chaque image, 1re image = couverture, puis une image par site / leçon avec l'écran tiré du Short et l'erreur à éviter, fin bleue = récapitulatif + « Visit my profile » ; modèle : `carousels/devsites/carousel.mjs`). **Tout le contenu dans la zone visible du mode Photo TikTok : x 70 à 760, y 350 à 1580** (mesurée le 24 déc. 2026), YouTube = **Short + vidéo longue**. **TikTok : 5 hashtags maximum** par publication.
- Livrables : dossier par publication dans `livraisons/` + zip (vidéo, couvertures TikTok/Shorts ou miniature YouTube 1280×720, `Textes-publication.txt` EN + AR, chapitres ≥ 10 s pour les vidéos longues).

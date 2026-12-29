// Programme of the Python series, as a PDF for Adel (French, titles in English + Arabic).
//   node python/programme.mjs  ->  livraisons/Programme-Python/Programme-serie-Python.pdf
// Code, results and errors come from python/outputs.js (real runs), so the document cannot drift from the videos.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { PY } from './outputs.js';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = new URL('..', import.meta.url).pathname, NM = `file://${ROOT}node_modules/@fontsource`, OUT = `${ROOT}livraisons/Programme-Python`;
const TMP = require('node:os').tmpdir() + '/programme-python.html';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const KW = /\b(if|elif|else|for|while|in|def|return|import|from|as|try|except|break|not|and|or|with|True)\b/, FN = /\b(print|input|int|float|len|range|max|sum|open)\b(?=\()/;
const color = (l) => { let o = ''; const re = /(#.*$)|(f?"[^"]*"?|f?'[^']*'?)|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)|([^A-Za-z_\d"'#]+)/g; let m; while ((m = re.exec(l))) o += m[1] ? `<i class="c">${esc(m[1])}</i>` : m[2] ? `<i class="s">${esc(m[2])}</i>` : m[3] ? (KW.test(m[3]) ? `<i class="k">${m[3]}</i>` : FN.test(m[3] + '(') ? `<i class="f">${m[3]}</i>` : m[3]) : m[4] ? `<i class="n">${m[4]}</i>` : esc(m[5]); return o; };
const code = (f) => `<pre class="code">${PY.code[f].split('\n').map(color).join('\n')}</pre>`;
const out = (f, max) => { let l = PY.files[f].out.split('\n'); if (max && l.length > max) l = [...l.slice(0, max - 1), '…']; return `<pre class="out">${esc(l.join('\n'))}</pre>`; };
const last = (f) => esc(PY.files[f].out.split('\n').pop());

const LEVELS = [['Premiers pas', 'خطوات أولى', 'Écrire, lancer, afficher, demander.'], ['Décider et répéter', 'القرار والتكرار', 'Le programme réagit et travaille à ta place.'], ['Organiser', 'التنظيم', 'Ranger les données et le code.'], ['De vrais programmes', 'برامج حقيقية', 'Des erreurs gérées, des fichiers, un projet complet.']];
// file, level, title EN, title AR, notions, what the café gains, error file or text, challenge
const L = [
  ['01_first_program.py', 0, 'How to write your first Python program', 'كيف تكتب أول برنامج بلغة بايثون؟', ['Installer Python et un éditeur', 'Lancer un fichier .py', 'print, guillemets, commentaires'], 'L’enseigne du café s’affiche.', '01_error.py', 'Afficher une enseigne encadrée.'],
  ['02_variables.py', 0, 'How to use variables in Python', 'كيف تستخدم المتغيرات في بايثون؟', ['Nommer une information', 'Texte, nombre entier, nombre à virgule', 'Insérer une valeur avec f"…"'], 'Une ligne de commande avec son prix.', '02_error.py', 'Ajouter un gâteau au total.'],
  ['03_input.py', 0, 'How to ask the user a question in Python', 'كيف تجعل برنامجك يسأل المستخدم؟', ['input et la réponse en texte', 'Convertir avec int et float', 'Afficher deux décimales'], 'Le client donne son nom et sa quantité.', '03_error.py', 'Partager l’addition entre amis.'],
  ['04_if.py', 1, 'How to make your program decide', 'كيف تجعل برنامجك يتخذ القرار؟', ['if, elif, else', 'Comparer : ==, >=, <', 'L’indentation (4 espaces)'], 'Une remise selon le montant.', '04_error.py', 'Dire si le café est ouvert.'],
  ['05_loops.py', 1, 'How to repeat code without copying it', 'كيف تكرّر الأوامر دون نسخها؟', ['for et range', 'while et la condition d’arrêt', 'Compter juste : range s’arrête avant la fin'], 'La carte de fidélité se tamponne seule.', null, 'Un compte à rebours avant le café.', 'Bug silencieux : range(1, 5) donne 4 cafés, pas 5.'],
  ['06_lists.py', 2, 'How to use lists in Python', 'كيف تستخدم القوائم في بايثون؟', ['Créer, ajouter, retirer', 'Parcourir avec for', 'Les positions commencent à 0'], 'La commande contient plusieurs articles.', '06_error.py', 'Trouver l’article le plus cher.'],
  ['07_dictionaries.py', 2, 'How to use dictionaries in Python', 'كيف تستخدم القواميس في بايثون؟', ['Associer un nom et une valeur', 'Lire, ajouter, modifier', 'Liste ou dictionnaire ?'], 'Le menu avec ses prix.', '07_error.py', 'Ajouter un jus et afficher tout le menu.'],
  ['08_functions.py', 2, 'How to write your own functions', 'كيف تكتب دوالك الخاصة؟', ['def, paramètres, return', 'Écrire une fois, utiliser partout', 'Valeur par défaut'], 'Le total se calcule en une ligne.', null, 'Une fonction pour le pourboire.', 'Bug silencieux : sans return, la fonction donne None.'],
  ['09_errors.py', 3, 'How to handle errors without crashing', 'كيف تتعامل مع الأخطاء دون أن يتوقف برنامجك؟', ['try et except', 'Attraper la bonne erreur', 'Redemander jusqu’à une réponse valable'], 'Le client peut se tromper sans tout casser.', '09_error.py', 'Répondre poliment si l’article n’existe pas.'],
  ['10_files.py', 3, 'How to save data to a file', 'كيف تحفظ البيانات في ملف؟', ['with open', 'Écrire "w", ajouter "a", lire', 'Pourquoi "w" efface l’ancien contenu'], 'Le ticket est enregistré.', '10_error.py', 'Garder l’historique des ventes.'],
  ['11_libraries.py', 3, 'How to use Python libraries', 'كيف تستخدم مكتبات بايثون؟', ['import et la bibliothèque standard', 'Son propre fichier d’outils', 'pip et l’environnement virtuel'], 'La date et un numéro porte-bonheur.', '11_error.py', 'Tirer au sort la boisson du jour.'],
  ['12_cafe.py', 3, 'How to build a complete Python program', 'كيف تبني برنامجًا كاملًا بلغة بايثون؟', ['Découper le projet en fonctions', 'Assembler toutes les leçons', 'Tester les cas imprévus'], 'La caisse complète : menu, commande, ticket.', null, 'Ajouter une remise, ou un nouvel article.', 'Le programme refuse les articles inconnus au lieu de s’arrêter.'],
];
const STEPS = [['Start', 'Le résultat final, tout de suite.'], ['Predict', 'On lit le code et on devine.'], ['Run', 'On lance et on compare.'], ['Understand', 'Ligne par ligne, mot par mot.'], ['Change', 'On modifie et on relance.'], ['Fix', 'Une vraie erreur, lue et corrigée.'], ['Your turn', 'Un défi, puis une solution.']];

const lesson = (l, i) => `<section class="les"><header><b>${i + 1}</b><div><h3>${l[2]}</h3><p class="ar">${l[3]}</p></div></header>
 <div class="g"><div><h4>On apprend</h4><ul>${l[4].map((q) => `<li>${q}</li>`).join('')}</ul><h4>Le café gagne</h4><p>${l[5]}</p><h4>Défi</h4><p>${l[7]}</p></div>
 <div>${i === 11 ? '' : code(l[0])}${i === 11 ? out(l[0]) : out(l[0], 6)}<p class="err">${l[6] ? `<b>Erreur étudiée</b><code>${last(l[6])}</code>` : `<b>Piège étudié</b><span>${l[8]}</span>`}</p></div></div></section>`;

const css = `@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2);font-weight:500}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-600-normal.woff2);font-weight:600}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{font:400 10.4pt/1.45 Plex;color:#1A1C20;-webkit-print-color-adjust:exact}
.p{width:210mm;height:297mm;padding:16mm 16mm 14mm;position:relative;page-break-after:always;overflow:hidden}.p:last-child{page-break-after:auto}
.ar{font-family:Ar,Plex;font-weight:600;direction:rtl}h2{font-size:19pt;line-height:1.15;margin-bottom:2mm}h4{font:600 8.4pt Plex;color:#0B6FC2;margin:2.6mm 0 .6mm}
.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;font-size:8pt;color:#6A6F78;display:flex;justify-content:space-between}
.cov{background:#161616;color:#EDEDED}.cov h1{font-size:47pt;line-height:1;letter-spacing:-.01em;margin-top:18mm}.cov h1 em{font-style:normal;color:#0D99FF}.cov .ar{font-size:23pt;margin-top:6mm;text-align:right}
.cov .lead{font-size:13pt;color:#C9CAD1;max-width:150mm;margin-top:9mm}.k2{display:grid;grid-template-columns:1fr 1fr;gap:7mm;margin-top:11mm}
.facts{margin-top:10mm;border-top:1px solid #3A3B42}.facts div{display:grid;grid-template-columns:42mm 1fr;padding:2.6mm 0;border-bottom:1px solid #3A3B42;font-size:10.6pt}.facts b{color:#A8A8A8;font-weight:600}.cov .foot{color:#8B8B95}
pre{font:500 8.3pt/1.5 Mono;border-radius:2mm;padding:3mm 3.6mm;white-space:pre-wrap}.code{background:#26272C;color:#EDEDF0}.code i{font-style:normal}.c{color:#9A9BA5}.s{color:#86EFAC}.k{color:#FCA5A5}.f{color:#FDE68A}.n{color:#93C5FD}
.out{background:#EEF1F5;color:#1A1C20;margin-top:1.6mm}.cov .out{background:#202125;color:#EDEDF0;border:1px solid #3A3B42;margin:0;font-size:9pt}.cov .code{border:1px solid #3A3B42;font-size:9pt}
.les{border-top:1.5px solid #1A1C20;padding-top:3.4mm;margin-bottom:5.4mm;break-inside:avoid}.les header{display:flex;gap:4mm;align-items:baseline}.les header>b{font-size:17pt;color:#0D7FDD;min-width:9mm}.les header>div{flex:1;display:flex;justify-content:space-between;gap:6mm;align-items:baseline}
h3{font-size:12.6pt;line-height:1.2}.les .ar{font-size:12pt;text-align:right}.g{display:grid;grid-template-columns:62mm 1fr;gap:6mm;margin-top:1mm}.g ul{list-style:none}.g li{padding-left:3.6mm;position:relative}.g li:before{content:"";position:absolute;left:0;top:2.1mm;width:1.5mm;height:1.5mm;background:#0D99FF;border-radius:50%}.g>div:last-child{padding-top:2.4mm}
.err{margin-top:1.8mm;font-size:8.8pt;border-left:2.5px solid #E5484D;padding-left:2.6mm}.err b{display:block;color:#B4232A}.err code{font:500 8.2pt Mono}
table{width:100%;border-collapse:collapse;margin-top:3mm}td,th{text-align:left;padding:2.1mm 2mm 2.1mm 0;border-bottom:1px solid #D9DDE3;vertical-align:top}th{font-size:8.6pt;color:#6A6F78;font-weight:600}td.n{color:#0D7FDD;font-weight:700;width:9mm}td.ar{text-align:right;font-size:11pt}
.lv td{background:#EEF1F5;font-weight:700;padding-left:2mm}.lv td.ar{padding-right:2mm}.st{display:grid;grid-template-columns:repeat(7,1fr);gap:2.4mm;margin:4mm 0 8mm}.st div{border-top:3px solid #0D99FF;padding-top:2mm;font-size:8.8pt;line-height:1.35}.st b{display:block;font-size:10.4pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:9mm;margin-top:7mm}.two p,.two li{font-size:9.8pt}.two ul{padding-left:4mm}.src{font-size:8.6pt;line-height:1.5;color:#3E434B}.src a{color:#0B6FC2}`;
const foot = (n) => `<div class="foot"><span>AG Studio · Learn Design & Code · Série Python</span><span>${n}</span></div>`;
let rows = ''; L.forEach((l, i) => { if (!i || L[i - 1][1] !== l[1]) rows += `<tr class="lv"><td colspan="2">Niveau ${l[1] + 1} : ${LEVELS[l[1]][0]}</td><td class="ar">${LEVELS[l[1]][1]}</td></tr>`; rows += `<tr><td class="n">${i + 1}</td><td><b>${l[2]}</b><br>${l[5]}</td><td class="ar">${l[3]}</td></tr>`; });
const pages = [`<div class="p cov"><div style="font:600 9pt Mono;color:#A8A8A8;display:flex;justify-content:space-between"><span>LEARN DESIGN & CODE</span><span>AG STUDIO</span></div>
 <h1>PYTHON<br>FOR <em>BEGINNERS</em></h1><p class="ar">بايثون للمبتدئين: من أول سطر إلى برنامج كامل</p>
 <p class="lead">12 leçons qui partent de zéro. Un seul fil rouge : la caisse d’un petit café, construite morceau par morceau, jusqu’au programme complet.</p>
 <div class="k2"><div>${code('06_lists.py')}</div><div>${out('12_cafe.py')}</div></div>
 <div class="facts"><div><b>Public</b><span>Débutant complet, aucune connaissance demandée</span></div><div><b>Par leçon</b><span>1 vidéo longue YouTube, 1 Short, 1 carrousel TikTok</span></div><div><b>Langues</b><span>Anglais simple et arabe, code en anglais</span></div><div><b>Version</b><span>${PY.python}, sortie en décembre 2026</span></div><div><b>Vérification</b><span>Tous les codes de ce document ont été exécutés. Les erreurs montrées sont celles de Python.</span></div></div>${foot(1)}</div>`,
`<div class="p"><h2>Le parcours</h2><p>Chaque leçon réutilise la précédente. L’ordre se lit dans la playlist YouTube : les vidéos ne portent pas de numéro.</p><table><tr><th></th><th>Leçon et résultat visible</th><th style="text-align:right">Titre arabe</th></tr>${rows}</table>${foot(2)}</div>`,
`<div class="p"><h2>La méthode, la même à chaque leçon</h2><p>Elle suit PRIMM, une méthode d’enseignement de la programmation : lire et deviner avant d’écrire, puis modifier, puis créer.</p><div class="st">${STEPS.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div>${[0, 1].map((i) => lesson(L[i], i)).join('')}${foot(3)}</div>`];
[[2, 3, 4], [5, 6, 7], [8, 9]].forEach((g, k) => pages.push(`<div class="p">${g.map((i) => lesson(L[i], i)).join('')}${foot(4 + k)}</div>`));
pages.push(`<div class="p">${lesson(L[10], 10)}${lesson(L[11], 11)}<div class="two"><div><h2 style="font-size:14pt">Après ces 12 leçons</h2><ul><li>Classes et objets</li><li>Tester son code</li><li>Lire un fichier CSV et faire un graphique</li><li>Appeler une API</li><li>Une petite page web avec Python</li></ul><p style="margin-top:2mm">À décider selon les vues et les commentaires des premières leçons.</p></div>
 <div class="src"><h2 style="font-size:14pt;color:#1A1C20">Sources</h2><p>Ordre des notions : <a href="https://docs.python.org/3/tutorial/index.html">tutoriel officiel Python</a>, <a href="https://cs50.harvard.edu/python/weeks/">CS50 Python (Harvard)</a>, <a href="https://pythonresources.com/guides/python-learning-roadmap-2026/">Python Resources</a>, <a href="https://rabietech.com/learn-python-from-scratch-30-day-plan/">ربيع التقنية</a>.</p><p>Version et installation : <a href="https://www.python.org/downloads/">python.org/downloads</a>.</p><p>Méthode PRIMM : <a href="https://teachcomputing.org/blog/using-primm-to-structure-programming-lessons/">Teach Computing</a>.</p><p>Erreurs fréquentes (blogs, sans mesure) : <a href="https://hackr.io/blog/common-python-mistakes">Hackr</a>, <a href="https://tutorials.technology/blog/most-common-python-errors-fixes.html">Tutorials Technology</a>.</p><p>29 décembre 2026. Pages lues : ordre des notions, version. Vues en résumé de recherche seulement : PRIMM, erreurs fréquentes.</p></div></div>${foot(7)}</div>`);
fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(TMP, `<!doctype html><meta charset="utf-8"><style>${css}</style>${pages.join('')}`);
const b = await chromium.launch(), p = await b.newPage(); await p.goto('file://' + TMP); await p.evaluate(() => document.fonts.ready);
const over = await p.evaluate(() => [...document.querySelectorAll('.p')].map((e, i) => { const f = e.querySelector('.foot').getBoundingClientRect().top, m = Math.max(...[...e.children].filter((c) => !c.classList.contains('foot')).map((c) => c.getBoundingClientRect().bottom)); return [i + 1, Math.round(f - m)]; }));
console.log('room above the footer (px):', JSON.stringify(over)); await p.pdf({ path: `${OUT}/Programme-serie-Python.pdf`, preferCSSPageSize: true, printBackground: true }); await b.close();

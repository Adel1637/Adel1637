// TikTok profile background ("Ajouter un arrière-plan"): a calm decor behind the name, photo and bio.
// No big text: chalk UI doodles + a few paper scraps on the edges, slate + grain. Centre kept quiet for the profile text.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource', BLUE = '#0D99FF', CH = '#EAF4FF';
const W = 1800, H = 1200;
const chalk = (d, w = 5, o = .38) => `<path d="${d}" fill="none" stroke="${CH}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const svg = `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">
  <!-- button + cursor, top left -->
  ${chalk('M 120 150 h 260 a 36 36 0 0 1 36 36 v 0 a 36 36 0 0 1 -36 36 h -260 a 36 36 0 0 1 -36 -36 v 0 a 36 36 0 0 1 36 -36 z')}
  ${chalk('M 150 188 h 150', 6, .28)}
  ${chalk('M 380 205 l 0 70 l 18 -16 l 14 30 l 12 -6 l -14 -28 l 24 -2 z', 5, .45)}
  <!-- spacing marks -->
  ${chalk('M 84 290 v 40 M 84 310 h 120 M 204 290 v 40', 4, .3)}
  <!-- phone outline, right edge, tilted -->
  <g transform="rotate(8 1600 640)">${chalk('M 1480 330 h 260 a 40 40 0 0 1 40 40 v 540 a 40 40 0 0 1 -40 40 h -260 a 40 40 0 0 1 -40 -40 v -540 a 40 40 0 0 1 40 -40 z', 5, .3)}
  ${chalk('M 1560 360 h 100', 8, .3)}${chalk('M 1480 460 h 200 M 1480 500 h 140 M 1480 560 h 220 v 120 h -220 z M 1480 720 h 220 v 120 h -220 z', 4, .22)}</g>
  <!-- card wireframe, bottom left -->
  ${chalk('M 90 880 h 330 v 220 h -330 z', 4, .25)}${chalk('M 120 1050 l 80 -80 l 60 50 l 50 -40 l 80 70', 4, .22)}${chalk('M 460 900 h 160 M 460 940 h 110 M 460 990 h 90', 5, .22)}
  <!-- curly arrow + star, bottom right -->
  ${chalk('M 1180 1080 c 60 -70 160 -60 170 -10 c 8 45 -60 60 -70 20 c -10 -40 60 -90 150 -70', 5, .3)}${chalk('M 1398 994 L 1432 1018 L 1402 1046', 5, .3)}
  ${chalk('M 980 120 l 10 30 l 32 2 l -26 20 l 10 30 l -26 -18 l -26 18 l 10 -30 l -26 -20 l 32 -2 z', 4, .3)}
</svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
#poster{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#252E38;font-family:Plex}
.grain{position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.p{position:absolute;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.25)}
</style></head><body><div id="poster">
${svg}
<div class="p" style="right:-60px;top:-40px;width:420px;height:120px;background:${BLUE};transform:rotate(-7deg)"></div>
<div class="p" style="left:-50px;bottom:120px;width:300px;height:70px;background:#FBFBFA;transform:rotate(5deg)"></div>
<div class="p" style="right:300px;bottom:-30px;width:240px;height:80px;background:${BLUE};transform:rotate(4deg)"></div>
<div class="grain"></div></div><script>window.setT=()=>{};document.fonts.ready.then(()=>{window.ready=true});</script></body></html>`;
fs.writeFileSync(path.join(here, 'fond-profil.html'), html);
console.log('ok');

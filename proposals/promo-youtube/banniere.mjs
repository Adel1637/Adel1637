// TikTok profile background ("Ajouter un arrière-plan"), paper style. No official size from TikTok: content kept in the centre band.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource', BLUE = '#0D99FF';
const [W, H] = (process.argv[2] || '1800x1200').split('x').map(Number);
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F}
@font-face{font-family:Hand;src:url(${NM}/caveat/files/caveat-latin-700-normal.woff2);font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
#poster{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#252E38;font-family:Plex;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px}
.grain{position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.paper{background:#FBFBFA;color:#111;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.25)}
.strip{padding:8px 36px 16px;font-size:124px;font-weight:700;letter-spacing:-3px;line-height:1;white-space:nowrap}
.blue{background:${BLUE};color:#fff}
.ar{font-family:Ar;font-weight:700;direction:rtl;font-size:50px;padding:12px 32px 20px}
.chip{display:flex;align-items:center;gap:22px;font-family:Mono;font-weight:600;font-size:42px;letter-spacing:1px;padding:18px 30px;border-radius:10px}
.hand{font-family:Hand;font-weight:700;color:#EAF4FF;font-size:58px}
</style></head><body><div id="poster">
<div class="paper strip" style="transform:rotate(-2deg) translateX(-40px)">LEARN UI/UX</div>
<div class="paper strip blue" style="transform:rotate(1.2deg) translateX(50px);margin-top:-14px">DESIGN · DEV</div>
<div class="paper ar" style="transform:rotate(-1deg) translateX(20px)">تعلّم تصميم الواجهات والبرمجة</div>
<div style="display:flex;align-items:center;gap:30px;margin-top:8px">
  <div class="paper chip" style="transform:rotate(1.5deg)"><img src="youtube.svg" style="height:58px;display:block">@AGStudioDev</div>
  <div class="hand" style="transform:rotate(-3deg)">full tutorials</div>
</div>
<div class="grain"></div></div><script>window.setT=()=>{};document.fonts.ready.then(()=>{window.ready=true});</script></body></html>`;
fs.writeFileSync(path.join(here, W > H ? 'banniere.html' : 'banniere-verticale.html'), html);
console.log('ok');

// TikTok profile photo: the provided AG logo file (shared/brand/ag-studio-logo.png), unchanged, on paper-style backgrounds.
// Shown as a circle by TikTok: everything stays inside the inscribed circle.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const BLUE = '#0D99FF', S = 1080;
const grain = `<div style="position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay;background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>&quot;)"></div>`;
const V = {
  ardoise: { bg: '#252E38', ring: '#FBFBFA' },
  bleu: { bg: BLUE, ring: '#FBFBFA' },
  papier: { bg: '#FBFBFA', ring: '#FBFBFA' },
};
for (const [k, v] of Object.entries(V)) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}
#poster{width:${S}px;height:${S}px;position:relative;overflow:hidden;background:${v.bg}}
.ring{position:absolute;left:50%;top:50%;width:780px;height:780px;margin:-390px 0 0 -390px;border-radius:50%;background:${v.ring};
box-shadow:0 2px 0 rgba(0,0,0,.08),0 26px 44px rgba(0,0,0,${k === 'papier' ? .18 : .38}),0 6px 12px rgba(0,0,0,.22);transform:rotate(-4deg)}
.logo{position:absolute;left:50%;top:50%;width:700px;height:700px;margin:-350px 0 0 -350px}
</style></head><body><div id="poster">${k === 'papier' ? '' : grain}<div class="ring"></div><img class="logo" src="../../shared/brand/ag-studio-logo.png"></div>
<script>window.setT=()=>{};document.images[0].decode().then(()=>{window.ready=true});</script></body></html>`;
  fs.writeFileSync(path.join(here, `photo-${k}.html`), html);
}
console.log('ok');

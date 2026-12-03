// TikTok carousel "How to design a button the right way" (11 images 1080x1920). Visuals cropped from the Short's own frames.
import fs from 'fs';
import path from 'path';
import { buttonTopic } from '../../shared/button-topic.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const stub = new Proxy({}, { get: () => ({}) });
const cfg = buttonTopic({}, { V: stub, recapVig: {}, hookArt() {}, button() {}, icoSave() {} }, true);
const steps = [], mistakes = [];
cfg.items.forEach((it, i) => (i % 2 ? mistakes : steps).push(it));
const NM = '../../node_modules/@fontsource';
const css = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F}
*{box-sizing:border-box;margin:0;padding:0} body{background:#000}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;background:#1B1B1B;color:#EDEDED;font-family:Plex}
.top{position:absolute;top:270px;left:80px;right:80px;display:flex;justify-content:space-between;font:600 26px Mono;color:#A8A8A8}
.h{font-weight:700;color:#fff;line-height:.98}
.ar{font-family:Ar;font-weight:700;direction:rtl;text-align:right}
.swipe{position:absolute;top:1490px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center}
.sp{background:#0D99FF;color:#fff;font:600 30px Mono;padding:16px 30px;border-radius:40px}
.rail{position:absolute;top:340px;left:80px;right:80px;display:flex;gap:8px}
.rail i{flex:1;height:8px;border-radius:4px;background:#3A3B42}.rail i.on{background:#5B8DEF}.rail i.cur{background:#0D99FF}
.bad{position:absolute;left:80px;right:80px;border-left:5px solid #E5484D;padding:6px 0 6px 22px}
.tip{position:absolute;left:80px;right:80px;border-left:5px solid #0D99FF;padding:6px 0 6px 22px}
.btn{display:inline-flex;align-items:center;gap:18px;background:#2563EB;color:#fff;font:600 54px Plex;padding:40px 80px;border-radius:28px}
.chip{position:absolute;background:#2E2F35;color:#fff;font:600 34px Plex;padding:14px 28px;border-radius:40px}
`;
const swipe = '<div class="swipe"><span class="sp">SWIPE →</span><span class="ar" style="font-size:40px">اسحب للمزيد</span></div>';
let html = `<div class="s" id="s1"><div class="top"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
<div class="h" style="position:absolute;top:400px;left:76px;font-size:112px">HOW TO DESIGN<br>A <span style="color:#0D99FF">BUTTON?</span></div>
<div class="ar" style="position:absolute;top:660px;right:80px;font-size:56px">كيف تصمّم زرًّا بالطريقة الصحيحة؟</div>
<div style="position:absolute;top:1000px;left:0;right:0;text-align:center"><span class="btn" style="outline:3px dashed #93C5FD;outline-offset:10px">▣ Save changes</span></div>
<span class="chip" style="top:900px;left:110px">4.5:1</span><span class="chip" style="top:900px;right:110px">Hover</span><span class="chip" style="top:1250px;left:110px">Loading…</span><span class="chip" style="top:1250px;right:110px">Verb + object</span>
<div style="position:absolute;top:1490px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center"><span class="sp">8 STEPS →</span><span class="ar" style="font-size:40px">اسحب للمزيد</span></div></div>`;
steps.forEach((it, i) => {
  const m = mistakes[i];
  html += `<div class="s" id="s${i + 2}"><div class="top"><span>STEP 0${i + 1} / 08</span><span>AG STUDIO</span></div>
<div class="rail">${steps.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
<div class="h" style="position:absolute;top:400px;left:76px;font-size:86px">${it.title.join('<br>')}</div>
<div style="position:absolute;top:600px;left:80px;right:80px;font:600 25px Mono;color:#A8A8A8">${it.en}</div>
<div class="ar" style="position:absolute;top:650px;left:80px;right:80px;font-size:42px">${it.ar}</div>
<img src="vis-${i + 1}.png" style="position:absolute;top:735px;left:260px;width:560px;border-radius:20px">
<div class="bad" style="top:1240px"><div style="font:600 22px Mono;color:#FCA5A5">${m.title.join(' ')}</div><div style="font:600 22px Mono;color:#EDEDED;margin-top:6px">${m.en}</div></div>
<div class="tip" style="top:1350px"><div style="font:600 21px Mono;color:#0D99FF">TIP · ${it.tip}</div><div class="ar" style="font-size:28px;margin-top:6px">${it.tipAr}</div></div>${swipe}</div>`;
});
html += `<div class="s" id="s10" style="background:#0C8CE9"><div class="top" style="color:#D6ECFF"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
<div class="h" style="position:absolute;top:470px;left:76px;font-size:116px">SAVE THIS<br>CHECKLIST.</div>
<div class="ar" style="position:absolute;top:740px;right:80px;font-size:56px;color:#fff">احفظ قائمة التحقق هذه.</div>
<div style="position:absolute;top:860px;left:80px;right:80px;font:600 26px Mono;color:#D6ECFF;line-height:1.6">LABEL · SIZE · PADDING · CONTRAST · STATES · LOADING · ICON · ONE PRIMARY</div>
<div style="position:absolute;top:1040px;left:80px;right:80px;border:3px solid #fff;border-radius:30px;padding:40px">
 <div style="font:700 50px Plex;color:#fff">Visit my profile</div><div style="font:600 30px Plex;color:#D6ECFF;margin-top:8px">for more UI/UX tutorials</div>
 <div class="ar" style="font-size:44px;color:#fff;margin-top:26px">زُر حسابي لمزيد من دروس UI/UX</div></div></div>`;
fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('slides', 2 + steps.length);

// TikTok carousel "The 5 best buttons" — 5 button styles (7 images 1080x1920). Visuals cropped from the videos' own frames.
import fs from 'fs';
import path from 'path';
import { buttons5Topic } from '../../shared/buttons5-topic.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const stub = new Proxy({}, { get: () => ({}) });
const cfg = buttons5Topic({}, { V: stub, recapVig: {}, hookArt() {}, ladder() {} }, false);
const steps = cfg.items, mistakes = steps.map((it) => ({ title: it.mistake, en: it.mistakeEn }));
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
let html = `<div class="s" id="s1">
<div style="position:absolute;top:270px;left:80px;font:600 26px Mono;color:#A8A8A8">LEARN UI/UX</div><div style="position:absolute;top:270px;right:80px;font:600 26px Mono;color:#A8A8A8">AG STUDIO</div>
<div class="h" style="position:absolute;top:380px;left:76px;font-size:150px;line-height:.96">THE <span style="color:#0D99FF">5</span><br>BEST<br>BUTTONS.</div>
<div class="ar" style="position:absolute;top:880px;right:80px;font-size:58px">أفضل 5 أنماط للأزرار.</div>
<div style="position:absolute;top:960px;left:0;width:1080px;height:500px;overflow:hidden"><div style="position:absolute;left:30px;top:110px;width:400px;transform:rotate(-8deg);z-index:1;background:#EDEDED;border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.55)"><div style="height:44px;display:flex;align-items:center;gap:9px;padding:0 16px"><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="margin-left:14px;width:200px;height:22px;border-radius:11px;background:#fff"></span></div><img src="peek-1.png" style="display:block;width:100%"></div><div style="position:absolute;left:650px;top:110px;width:400px;transform:rotate(8deg);z-index:2;background:#EDEDED;border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.55)"><div style="height:44px;display:flex;align-items:center;gap:9px;padding:0 16px"><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="margin-left:14px;width:200px;height:22px;border-radius:11px;background:#fff"></span></div><img src="peek-2.png" style="display:block;width:100%"></div><div style="position:absolute;left:340px;top:70px;width:400px;transform:rotate(0deg);z-index:3;background:#EDEDED;border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.55)"><div style="height:44px;display:flex;align-items:center;gap:9px;padding:0 16px"><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="width:11px;height:11px;border-radius:6px;background:#C9C9C9"></span><span style="margin-left:14px;width:200px;height:22px;border-radius:11px;background:#fff"></span></div><div style="height:287px;background:#F7F8FA;position:relative"><div style="position:absolute;left:28px;right:28px;top:68px;height:84px;border-radius:42px;overflow:hidden;background:linear-gradient(180deg,#3DA9FF 0%,#0D7FE8 100%);box-shadow:0 18px 40px rgba(13,127,232,.45),inset 0 2px 0 rgba(255,255,255,.55),inset 0 -6px 14px rgba(0,40,120,.35)"><div style="position:absolute;right:-10px;top:-24px;width:150px;height:130px;border-radius:50%;background:radial-gradient(circle,rgba(190,235,255,.85),rgba(120,200,255,0) 70%);filter:blur(6px)"></div><div style="position:absolute;right:50px;top:30px;width:110px;height:90px;border-radius:50%;background:radial-gradient(circle,rgba(255,170,220,.7),rgba(255,170,220,0) 70%);filter:blur(8px)"></div><div style="position:absolute;left:0;right:0;top:0;height:42px;background:linear-gradient(rgba(255,255,255,.35),rgba(255,255,255,0))"></div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:600 30px Plex,'IBM Plex Sans',sans-serif;color:#fff">Download app</div></div></div></div><div style="position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(rgba(27,27,27,0),#1B1B1B);z-index:4"></div></div>
<div style="position:absolute;top:1500px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:5"><span class="sp" style="font-size:28px;padding:14px 28px">SWIPE TO REVEAL →</span><span class="ar" style="font-size:40px">اسحب لتكتشفها</span></div></div>`;
steps.forEach((it, i) => {
  const m = mistakes[i];
  html += `<div class="s" id="s${i + 2}"><div class="top"><span>STYLE 0${i + 1} / 05</span><span>AG STUDIO</span></div>
<div class="rail">${steps.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
<div class="h" style="position:absolute;top:385px;left:76px;font-size:86px">${it.title.join('<br>')}</div>
<div style="position:absolute;top:582px;left:80px;right:80px;font:600 25px Mono;color:#A8A8A8">${it.en}</div>
<div class="ar" style="position:absolute;top:626px;left:80px;right:80px;font-size:${it.ar.length > 50 ? 35 : 42}px;white-space:nowrap">${it.ar}</div>
<img src="vis-${i + 1}.png" style="position:absolute;top:722px;left:220px;width:640px;border-radius:20px">
<div class="bad" style="top:1280px"><div style="font:600 22px Mono;color:#FCA5A5">${m.title.join(' ')}</div><div style="font:600 22px Mono;color:#EDEDED;margin-top:6px">${m.en}</div></div>
<div class="tip" style="top:1372px"><div style="font:600 21px Mono;color:#0D99FF">TIP · ${it.tip}</div><div class="ar" style="font-size:28px;margin-top:6px">${it.tipAr}</div></div>${swipe}</div>`;
});
html += `<div class="s" id="s${2 + steps.length}" style="background:#0C8CE9"><div class="top" style="color:#D6ECFF"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
<div class="h" style="position:absolute;top:470px;left:76px;font-size:116px">PICK ONE STYLE.<br>KEEP IT.</div>
<div class="ar" style="position:absolute;top:740px;right:80px;font-size:56px;color:#fff">اختر أسلوبًا واحدًا وحافظ عليه.</div>
<div style="position:absolute;top:860px;left:80px;right:80px;font:600 26px Mono;color:#D6ECFF;line-height:1.6">FLAT · GLASS · SOFT UI · NEO-BRUTALISM · GRADIENT 3D</div>
<div style="position:absolute;top:1040px;left:80px;right:80px;border:3px solid #fff;border-radius:30px;padding:40px">
 <div style="font:700 50px Plex;color:#fff">Visit my profile</div><div style="font:600 30px Plex;color:#D6ECFF;margin-top:8px">for more UI/UX tutorials</div>
 <div class="ar" style="font-size:44px;color:#fff;margin-top:26px">زُر حسابي لمزيد من دروس UI/UX</div></div></div>`;
fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('slides', 2 + steps.length);

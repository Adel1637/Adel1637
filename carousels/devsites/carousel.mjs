// TikTok carousel "How to learn to code for free: 6 sites, in order" — kinetic dark-software style (8 images 1080x1920).
// Content from shared/devsites-topic.js; the screens (vis-*.png, art.png) are frames of devsites-short.
// Everything sits in the TikTok Photo-mode safe zone measured on 24 Dec 2026: x 70..760, y 350..1580.
import fs from 'fs';
import path from 'path';
import { SITES } from '../../shared/devsites-topic.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const MIS = [
  ['Jumping between random tutorials, with no plan.', 'التنقل بين دروس عشوائية بلا خطة.'],
  ['Copying code you don’t understand.', 'نسخ كود لا تفهمه.'],
  ['Watching hours of videos without writing code.', 'مشاهدة ساعات من الفيديو دون كتابة كود.'],
  ['Trusting old forum answers with outdated code.', 'الثقة بإجابات قديمة وكود قديم.'],
  ['Never getting feedback on your code.', 'عدم الحصول على ملاحظات على الكود.'],
  ['A portfolio full of tutorial copies.', 'ملف أعمال مليء بنسخ من الدروس.'],
];
const css = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F}
*{box-sizing:border-box;margin:0;padding:0} body{background:#000}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;background:#1B1B1B;color:#EDEDED;font-family:Plex}
.z{position:absolute;left:70px;top:350px;width:690px;height:1230px}
.top{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;font:600 22px Mono;color:#A8A8A8}
.rail{position:absolute;top:44px;left:0;right:0;display:flex;gap:8px}
.rail i{flex:1;height:7px;border-radius:4px;background:#3A3B42}.rail i.on{background:#5B8DEF}.rail i.cur{background:#0D99FF}
.h{font-weight:700;color:#fff;line-height:1}
.ar{font-family:Ar;font-weight:700;direction:rtl;text-align:right}
.en{font:600 20px Mono;color:#A8A8A8;line-height:1.35}
.vis{position:absolute;left:0;width:690px}
.bad{position:absolute;left:0;right:0;border-left:5px solid #E5484D;padding:4px 0 4px 20px}
.swipe{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center}
.sp{background:#0D99FF;color:#fff;font:600 26px Mono;padding:14px 26px;border-radius:40px}
`;
const swipe = (lbl = 'SWIPE →') => `<div class="swipe"><span class="sp">${lbl}</span><span class="ar" style="font-size:36px">اسحب للمزيد</span></div>`;
let html = `<div class="s" id="s1" style="background:#161616"><div class="z">
 <div class="top"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
 <div class="h" style="position:absolute;top:90px;left:-3px;font-size:86px;line-height:.98">HOW TO LEARN<br>TO CODE<br>FOR <span style="color:#0D99FF">FREE</span></div>
 <div class="ar" style="position:absolute;top:370px;left:0;right:0;font-size:50px">كيف تتعلم البرمجة مجانًا؟</div>
 <img src="art.png" style="position:absolute;top:480px;left:-10px;width:700px">
 <div class="en" style="position:absolute;top:1030px;left:0;font-size:22px">6 FREE SITES, IN THE RIGHT ORDER.</div>
 ${swipe('6 SITES →')}</div></div>`;
SITES.forEach((s, i) => {
  const [name, t] = s.title;
  html += `<div class="s" id="s${i + 2}" style="background:${i % 2 ? '#222222' : '#1B1B1B'}"><div class="z">
 <div class="top"><span>SITE 0${i + 1} / 06</span><span>AG STUDIO</span></div>
 <div class="rail">${SITES.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
 <div class="h" style="position:absolute;top:92px;left:-2px;font-size:${name.length > 12 ? 58 : 66}px;color:#0D99FF">${name}</div>
 <div class="h" style="position:absolute;top:166px;left:-2px;font-size:${t.length > 16 ? 58 : 66}px">${t}</div>
 <div class="en" style="position:absolute;top:252px;left:0;right:0">${s.en}</div>
 <div class="ar" style="position:absolute;top:290px;left:0;right:0;font-size:38px">${s.ar}</div>
 <img class="vis" src="vis-${i + 1}.png" style="top:370px">
 <div class="bad" style="top:1032px"><div style="font:600 20px Mono;color:#FCA5A5">✕ MISTAKE · ${MIS[i][0]}</div><div class="ar" style="font-size:28px;margin-top:8px;color:#fff">خطأ شائع: ${MIS[i][1]}</div></div>
 ${swipe()}</div></div>`;
});
html += `<div class="s" id="s8" style="background:#0C8CE9"><div class="z">
 <div class="top" style="color:#D6ECFF"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
 <div class="h" style="position:absolute;top:90px;left:-3px;font-size:96px">SAVE<br>THIS LIST.</div>
 <div class="ar" style="position:absolute;top:310px;left:0;right:0;font-size:50px;color:#fff">احفظ هذه القائمة.</div>
 <div style="position:absolute;top:400px;left:0;right:0">${SITES.map((s, i) => `<div style="display:flex;align-items:center;gap:18px;height:70px;border-bottom:2px solid rgba(255,255,255,.25)"><span style="width:44px;height:44px;border-radius:22px;background:#fff;color:#0C8CE9;font:700 24px Plex;display:flex;align-items:center;justify-content:center">${i + 1}</span><span style="font:700 32px Plex;color:#fff">${s.name}</span><span style="margin-left:auto;font:600 18px Mono;color:#D6ECFF">${s.title[1].replace('.', '').toLowerCase()}</span></div>`).join('')}</div>
 <div style="position:absolute;top:850px;left:0;right:0;font:600 22px Mono;color:#D6ECFF">ALL FREE TO START. ONE SITE AT A TIME.</div>
 <div class="ar" style="position:absolute;top:890px;left:0;right:0;font-size:30px;color:#fff">كلها مجانية للبدء. موقع واحد في كل مرة.</div>
 <div style="position:absolute;top:970px;left:0;right:0;border:3px solid #fff;border-radius:28px;padding:30px 34px">
  <div style="font:700 44px Plex;color:#fff">Visit my profile</div><div style="font:600 26px Plex;color:#D6ECFF;margin-top:6px">for more UI/UX tutorials</div>
  <div class="ar" style="font-size:36px;color:#fff;margin-top:18px">زُر حسابي لمزيد من دروس UI/UX</div></div></div></div>`;
fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('slides', 8);

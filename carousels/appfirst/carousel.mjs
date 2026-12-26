// TikTok carousel "How to make your first app the right way" — kinetic dark-software style (7 images 1080x1920).
// Content from shared/appfirst-topic.js; the screens (vis-*.png, art.png) are frames of appfirst-short.
// Everything sits in the TikTok Photo-mode safe zone measured on 24 Dec 2026: x 70..760, y 350..1580.
import fs from 'fs';
import path from 'path';
import { STEPS_T } from '../../shared/appfirst-topic.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const CHECK = [
  ['One task works from start to finish', 'مهمة واحدة تعمل من البداية إلى النهاية'],
  ['A friend did it without your help', 'صديق أنجزها دون مساعدتك'],
  ['Loading, empty and error screens', 'شاشات التحميل والفراغ والخطأ جاهزة'],
  ['Tested on a real phone', 'تمت تجربته على هاتف حقيقي'],
  ['A store account (+ a Mac for iPhone)', 'حساب في المتجر، وجهاز Mac للآيفون'],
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
 <div class="h" style="position:absolute;top:90px;left:-3px;font-size:86px;line-height:.98">HOW TO MAKE<br>YOUR FIRST<br><span style="color:#0D99FF">APP?</span></div>
 <div class="ar" style="position:absolute;top:370px;left:0;right:0;font-size:50px">كيف تصنع تطبيقك الأول؟</div>
 <img src="art.png" style="position:absolute;top:470px;left:-5px;width:690px">
 <div class="en" style="position:absolute;top:1030px;left:0;font-size:22px">5 STEPS, BEFORE ANY CODE.</div>
 ${swipe('5 STEPS →')}</div></div>`;
STEPS_T.forEach((s, i) => {
  const [a, b] = s.title;
  html += `<div class="s" id="s${i + 2}" style="background:${i % 2 ? '#222222' : '#1B1B1B'}"><div class="z">
 <div class="top"><span>STEP 0${i + 1} / 05</span><span>AG STUDIO</span></div>
 <div class="rail">${STEPS_T.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
 <div class="h" style="position:absolute;top:92px;left:-2px;font-size:66px">${a}</div>
 <div class="h" style="position:absolute;top:166px;left:-2px;font-size:${b.length > 12 ? 58 : 66}px;color:#0D99FF">${b}</div>
 <div class="en" style="position:absolute;top:252px;left:0;right:0">${s.en}</div>
 <div class="ar" style="position:absolute;top:290px;left:0;right:0;font-size:38px">${s.ar}</div>
 <img class="vis" src="vis-${i + 1}.png" style="top:370px">
 <div class="bad" style="top:1032px"><div style="font:600 20px Mono;color:#FCA5A5">✕ MISTAKE · ${s.mistake[0]}</div><div class="ar" style="font-size:28px;margin-top:8px;color:#fff">خطأ شائع: ${s.mistake[1]}</div></div>
 ${swipe()}</div></div>`;
});
html += `<div class="s" id="s7" style="background:#0C8CE9"><div class="z">
 <div class="top" style="color:#D6ECFF"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
 <div class="h" style="position:absolute;top:90px;left:-3px;font-size:90px">BEFORE<br>YOU LAUNCH.</div>
 <div class="ar" style="position:absolute;top:300px;left:0;right:0;font-size:48px;color:#fff">قبل إطلاق تطبيقك.</div>
 <div style="position:absolute;top:390px;left:0;right:0">${CHECK.map(([e, ar]) => `<div style="display:flex;align-items:center;gap:18px;height:100px;border-bottom:2px solid rgba(255,255,255,.25)"><span style="flex:none;width:42px;height:42px;border-radius:10px;background:#fff;color:#0C8CE9;font:700 26px Plex;display:flex;align-items:center;justify-content:center">✓</span><div style="flex:1"><div style="font:700 27px Plex;color:#fff">${e}</div><div class="ar" style="font-size:24px;color:#D6ECFF;margin-top:4px">${ar}</div></div></div>`).join('')}</div>
 <div style="position:absolute;top:960px;left:0;right:0;border:3px solid #fff;border-radius:28px;padding:30px 34px">
  <div style="font:700 44px Plex;color:#fff">Visit my profile</div><div style="font:600 26px Plex;color:#D6ECFF;margin-top:6px">for more UI/UX tutorials</div>
  <div class="ar" style="font-size:36px;color:#fff;margin-top:18px">زُر حسابي لمزيد من دروس UI/UX</div></div></div></div>`;
fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('slides', 7);

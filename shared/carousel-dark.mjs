// TikTok carousel builder, kinetic dark-software style (1080x1920), for topics built with shared/kit-dark.js.
// buildCarousel({ dir, cover, steps, label, end, flat }) writes <dir>/carousel.html. The screens (vis-N.png, art.png) are
// crops of the Short, made by shared/carousel-shots.py.
// Everything sits in the TikTok Photo-mode safe zone measured on 24 Dec 2026: x 70..760, y 350..1580.
import fs from 'fs';
import path from 'path';
import { BRAND } from './brand.js';
const NM = '../../node_modules/@fontsource';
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
.h{font-weight:700;color:#fff;line-height:1;white-space:nowrap;position:absolute;left:-2px}
.ar{font-family:Ar;font-weight:700;direction:rtl;text-align:right}
.en{font:600 20px Mono;color:#A8A8A8;line-height:1.35;white-space:nowrap}
.bad{position:absolute;left:0;right:0;border-left:5px solid #E5484D;padding:2px 0 2px 20px}
.swipe{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center}
.sp{background:#0D99FF;color:#fff;font:600 26px Mono;padding:14px 26px;border-radius:40px}
`;
const FIT = `<script>document.fonts.ready.then(()=>{document.querySelectorAll('[data-fit]').forEach(e=>{const m=+e.dataset.fit;let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>m&&f>12){f-=1;e.style.fontSize=f+'px'}})})</script>`;
const swipe = (lbl = 'SWIPE →') => `<div class="swipe"><span class="sp">${lbl}</span><span class="ar" style="font-size:36px">اسحب للمزيد</span></div>`;
const blue = (l, acc) => { const a = [].concat(acc).find((q) => l.includes(q)); return a ? l.replace(a, `<span style="color:#0D99FF">${a}</span>`) : l; };

export function buildCarousel({ dir, cover, steps, label, end, flat }) {
  const n = steps.length, L = cover.lines, cs = cover.size || 84, ht = L.length * cs * 0.98;
  const png = fs.readFileSync(path.join(dir, 'art.png')), ah = 690 * png.readUInt32BE(20) / png.readUInt32BE(16), y0 = 88 + ht + 84, at = Math.round(y0 + Math.max(0, (1096 - y0 - ah) / 2));   // art centred between the Arabic line and the footer
  let html = `<div class="s" style="background:#161616"><div class="z">
 <div class="top"><span>${BRAND.series}</span><span>AG STUDIO</span></div>
 ${L.map((l, i) => `<div class="h" data-fit="690" style="top:${88 + i * cs * 0.98}px;font-size:${cs}px;max-width:690px">${blue(l, cover.accent)}</div>`).join('')}
 <div class="ar" data-fit="690" style="position:absolute;top:${88 + ht + 18}px;left:0;width:690px;font-size:44px;white-space:nowrap">${cover.ar}</div>
 <img src="art.png" style="position:absolute;top:${at}px;left:0;width:690px">
 <div class="en" style="position:absolute;bottom:88px;left:0;font-size:22px">${cover.en}</div>
 ${swipe(cover.swipe)}</div></div>`;
  steps.forEach((s, i) => {
    const [a, b] = s.title;
    html += `<div class="s" style="background:${flat ? '#1A1A1B' : i % 2 ? '#222222' : '#1B1B1B'}"><div class="z">
 <div class="top"><span>${label(s, i, n)}</span><span>AG STUDIO</span></div>
 <div class="rail">${steps.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
 <div class="h" data-fit="690" style="top:82px;font-size:64px;max-width:690px">${a}</div>
 <div class="h" data-fit="690" style="top:152px;font-size:64px;max-width:690px;color:#0D99FF">${b}</div>
 <div class="en" data-fit="690" style="position:absolute;top:234px;left:0;max-width:690px">${s.en}</div>
 <div class="ar" data-fit="690" style="position:absolute;top:268px;left:0;width:690px;font-size:36px;white-space:nowrap">${s.ar}</div>
 <img src="vis-${i + 1}.png" style="position:absolute;left:0;width:690px;top:348px">
 <div class="bad" style="top:1012px"><div data-fit="664" style="font:600 20px Mono;color:#FCA5A5;white-space:nowrap;max-width:664px">✕ ${s.mistake[0]}</div><div class="ar" data-fit="664" style="font-size:28px;margin-top:6px;color:#fff;white-space:nowrap;width:664px">خطأ شائع: ${s.mistake[1]}</div></div>
 ${swipe()}</div></div>`;
  });
  const rh = Math.floor(540 / end.rows.length), small = end.rows.length > 5;
  // last slide: the same idea as the last page of the videos (shared/end-page.js), a real button and the cursor of the viewer
  html += end.style === 'button' ? `<div class="s" style="background:#1A1A1B"><div class="z">
 <div class="top"><span>${BRAND.series}</span><span>AG STUDIO</span></div>
 ${end.title.map((l, i) => `<div class="h" data-fit="690" style="top:${84 + i * 84}px;font-size:84px;max-width:690px;color:${i === end.title.length - 1 ? '#0D99FF' : '#fff'}">${l}</div>`).join('')}
 <div class="ar" data-fit="690" style="position:absolute;top:268px;left:0;width:690px;font-size:44px;color:#fff;white-space:nowrap">${end.ar}</div>
 <div style="position:absolute;top:362px;left:0;right:0">${end.rows.map(([e, ar]) => `<div style="display:flex;align-items:center;gap:18px;height:${rh}px;border-bottom:2px solid #34353B"><svg width="42" height="42" viewBox="0 0 42 42" style="flex:none"><rect width="42" height="42" rx="10" fill="#30A46C"/><path d="M12 22l6 6 12-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="flex:1"><div style="font:700 ${small ? 25 : 28}px Plex;color:#fff">${e}</div><div class="ar" style="font-size:${small ? 21 : 25}px;color:#C9CAD1;margin-top:${small ? 0 : 4}px">${ar}</div></div></div>`).join('')}</div>
 <div style="position:absolute;top:944px;left:0;width:690px;height:124px;border-radius:26px;background:#0D99FF;color:#fff;font:700 54px/124px Plex;text-align:center">Visit my profile</div>
 <div style="position:absolute;top:1112px;left:0;font:700 35px Plex;color:#fff;white-space:nowrap" data-fit="560">for more ${BRAND.topic}</div>
 <div class="ar" data-fit="690" style="position:absolute;top:1160px;left:0;width:690px;font-size:39px;line-height:1.5;color:#7CC4FF;white-space:nowrap">زُر حسابي لمزيد من ${BRAND.topicAr}</div>
 <svg style="position:absolute;left:584px;top:1010px" width="108" height="128" viewBox="-3 -3 76 90"><path d="M0 0V46L12 35L22 56L30 52L20 31H36Z" fill="#fff" stroke="#111" stroke-width="2.5"/><rect x="26" y="50" width="46" height="28" rx="7" fill="#fff"/><text x="49" y="70" font-family="Plex" font-weight="700" font-size="17" text-anchor="middle" fill="#1A1A1B">You</text></svg></div></div>` : `<div class="s" style="background:#0C8CE9"><div class="z">
 <div class="top" style="color:#D6ECFF"><span>${BRAND.series}</span><span>AG STUDIO</span></div>
 ${end.title.map((l, i) => `<div class="h" data-fit="690" style="top:${84 + i * 84}px;font-size:84px;max-width:690px">${l}</div>`).join('')}
 <div class="ar" data-fit="690" style="position:absolute;top:268px;left:0;width:690px;font-size:44px;color:#fff;white-space:nowrap">${end.ar}</div>
 <div style="position:absolute;top:362px;left:0;right:0">${end.rows.map(([e, ar, badge]) => `<div style="display:flex;align-items:center;gap:18px;height:${rh}px;border-bottom:2px solid rgba(255,255,255,.25)">${badge ? `<span style="flex:none;width:74px;height:40px;border-radius:20px;background:${badge === 'IN' ? '#fff' : '#0B2F4E'};color:${badge === 'IN' ? '#0C6FBA' : '#fff'};font:700 22px Plex;display:flex;align-items:center;justify-content:center">${badge}</span>` : `<span style="flex:none;width:42px;height:42px;border-radius:10px;background:#fff;color:#0C8CE9;font:700 26px Plex;display:flex;align-items:center;justify-content:center">✓</span>`}<div style="flex:1"><div style="font:700 ${small ? 25 : 28}px Plex;color:#fff">${e}</div><div class="ar" style="font-size:${small ? 21 : 25}px;color:#E3F2FF;margin-top:${small ? 0 : 4}px">${ar}</div></div></div>`).join('')}</div>
 <div style="position:absolute;bottom:0;left:0;right:0;border:3px solid #fff;border-radius:28px;padding:28px 34px">
  <div style="font:700 44px Plex;color:#fff">Visit my profile</div><div style="font:600 26px Plex;color:#E3F2FF;margin-top:6px">for more ${BRAND.topic}</div>
  <div class="ar" data-fit="616" style="font-size:36px;color:#fff;margin-top:16px;white-space:nowrap;width:616px">زُر حسابي لمزيد من ${BRAND.topicAr}</div></div></div></div>`;
  fs.writeFileSync(path.join(dir, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}${FIT}</body></html>`);
  console.log('slides', n + 2);
}

// TikTok carousel (paper + before / after): cover, one slide per site, blue recap. 1080x1920, SWIPE on each.
// node devsites/carousel.mjs -> carousel.html. Also exports the hook pieces used by the films.
import fs from 'fs';
import path from 'path';
import { BLUE, RED, screenCss, LESSONS, RECAP, RULE, TAGS } from './content.mjs';
import { baseCss as fbase } from '../firstlang/slides.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);

// firstlang's base css carries firstlang's screen css: append ours (same class names extended)
export const baseCss = fbase + screenCss + `
.brw{background:#FBFBFA}
.brw .ubar{height:54px;border-radius:12px;background:#EEF0F2;display:flex;align-items:center;padding:0 20px;font-family:Mono;font-weight:600;font-size:26px;color:#6B7280}
.brw .ln{height:18px;border-radius:9px;background:#E5E7EB;margin-top:18px}
.go{display:inline-flex;align-items:center;height:64px;padding:0 30px;border-radius:32px;background:${BLUE};color:#fff;font-family:Plex;font-weight:700;font-size:30px}
.sitetag{font-family:Mono;font-weight:600;font-size:36px;padding:12px 24px}
`;

// hook / cover pieces, 9:16, kept inside the TikTok safe zone
const TAG9 = [[70, 1060, -5], [430, 1072, 4], [110, 1190, 3], [500, 1200, -4], [80, 1320, -3], [410, 1334, 5]];
export const hookPieces9 = (ids = false, ran = false) => {
  const id = (k) => (ids ? `id="${k}"` : '');
  return `
  <div class="a paper strip" ${id('h0')} style="left:70px;top:170px;font-size:96px;transform:rotate(-2.5deg)">HOW TO LEARN</div>
  <div class="a paper strip" ${id('h1')} style="left:200px;top:300px;font-size:96px;transform:rotate(1.2deg)">TO CODE</div>
  <div class="a paper strip blue" ${id('h2')} style="left:80px;top:420px;font-size:150px;padding:4px 44px 24px;transform:rotate(-1.5deg)">FOR FREE</div>
  <div class="a paper ar" ${id('h3')} style="right:190px;top:668px;font-size:46px;padding:14px 32px 22px;transform:rotate(1.2deg)">كيف تتعلم البرمجة مجانًا؟</div>
  <div class="a piece brw" ${id('h4')} style="left:110px;top:810px;width:660px;transform:rotate(1.5deg);padding:24px 28px">
    <div class="ubar">https://</div>
    <div style="display:flex;align-items:center;margin-top:20px"><div style="flex:1"><div class="ln" style="width:80%;margin:0"></div><div class="ln" style="width:55%"></div></div><div class="go" ${id('hW')} style="margin-left:20px">Start ▶</div></div>
    <div ${id('hO')} style="margin-top:16px;font-family:Mono;font-weight:600;font-size:26px;color:${BLUE};${ran ? '' : 'opacity:0'}">→ site 1: pick a path</div></div>
  ${TAGS.map((t, k) => `<div class="a tagp sitetag" ${id('ht' + k)} style="left:${TAG9[k][0]}px;top:${TAG9[k][1]}px;transform:rotate(${TAG9[k][2]}deg)">${t}</div>`).join('')}`;
};
export const hookInk9 = `<path id="hU" d="M 110 634 C 380 618 640 640 880 622" stroke="#EAF4FF" stroke-width="7"/><path id="hA" d="M 610 1500 C 660 1480 700 1450 712 1420 M 688 1434 L 714 1414 L 728 1444" stroke="#EAF4FF" stroke-width="5"/>`;
export const hookNotes9 = (ids = false) => `<div class="a hand" ${ids ? 'id="hN"' : ''} style="left:140px;top:1450px;transform:rotate(-3deg)">6 sites, in order</div><div class="a handar" ${ids ? 'id="hNa"' : ''} style="right:200px;top:1530px">إليك 6 مواقع بالترتيب</div>`;

const phone = (x, y, r, screen, w = 420) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 2.1)}px;background:#2A2B2F;border-radius:${w * 0.138}px;padding:13px;box-shadow:0 34px 70px rgba(0,0,0,.45);transform:rotate(${r}deg)"><div style="position:absolute;left:13px;top:13px;width:390px;height:819px;transform:scale(${(w - 26) / 390});transform-origin:0 0;border-radius:44px;overflow:hidden">${screen}</div></div>`;
const swipe = `<div class="a" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center"><div class="tagp mono" style="transform:rotate(-2deg);font-size:30px">SWIPE →</div><div class="ar" style="font-size:40px;color:#EAF4FF">اسحب للمزيد</div></div>`;
const inked = (html) => html.replace(/stroke-dashoffset="1"/g, 'stroke-dashoffset="0"');
const onScreen = (html, n, color) => html.replace(/<\/div>$/, `<div style="position:absolute;left:24px;right:24px;top:${n.top}px;font-family:Hand;font-weight:700;font-size:40px;line-height:1.05;color:${color};z-index:5">${n.en}</div><div style="position:absolute;right:24px;top:${n.artop}px;font-family:HandAr;font-weight:700;font-size:34px;direction:rtl;color:${color};white-space:nowrap;z-index:5">${n.ar}</div></div>`);
export const fsFor = (t, max, room) => Math.min(max, Math.floor(room / (t.length * 0.62 + 0.9)));

const s1 = `<section class="s" id="s1">${hookPieces9(false, true)}
  <svg class="ink" width="1080" height="1920">${hookInk9}</svg>${hookNotes9()}
  ${swipe}<div class="grain"></div></section>`;

const lessonSlide = (L, i) => `<section class="s" id="s${i + 2}">
  <div class="a tagp mono" style="left:80px;top:120px;background:${BLUE};color:#fff;font-size:28px;transform:rotate(-3deg)">${L.fix}</div>
  <div class="a paper strip" style="left:80px;top:230px;font-size:${fsFor(L.t1, 92, 900)}px;transform:rotate(-1.5deg)">${L.t1}</div>
  <div class="a paper strip blue" style="left:${L.s2x}px;top:365px;font-size:92px;letter-spacing:-2px;transform:rotate(1.5deg)">${L.t2}</div>
  <div class="a paper ar" style="right:80px;top:525px;font-size:44px;padding:14px 30px 22px;transform:rotate(-1deg)">${L.ar}</div>
  <div class="a chip bad" style="left:90px;top:690px;transform:rotate(-3deg)">BEFORE <span class="ar" style="font-size:28px">قبل</span></div>
  <div class="a chip good" style="left:600px;top:690px;transform:rotate(2deg)">AFTER <span class="ar" style="font-size:28px">بعد</span></div>
  ${phone(70, 790, -3, onScreen(inked(L.before(L.P + 'x')), L.cB, RED))}${phone(590, 790, 2, onScreen(inked(L.after(L.P + 'y')), L.cA, BLUE))}
  <div class="a tagp" style="left:50%;top:1694px;transform:translateX(-50%) rotate(-2deg);font-family:Mono;font-weight:600;font-size:28px;padding:12px 22px">${L.url} <span style="color:#6B7280">· free</span></div>
  ${swipe}<div class="grain"></div></section>`;

const sEnd = `<section class="s" id="s${LESSONS.length + 2}" style="background:${BLUE}">
  <div class="a" style="left:80px;top:130px;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1;color:#fff">Keep it<br>simple.</div>
  <div class="a ar" style="right:80px;top:450px;font-size:80px;color:#fff">اجعلها بسيطة.</div>
  <div class="a piece" style="left:70px;top:610px;width:940px;transform:rotate(-1.2deg);padding:34px 44px">
    <div class="mono" style="font-size:24px;color:#6B7280;margin-bottom:6px">LEARN TO CODE FOR FREE · IN ORDER</div>
    ${RECAP.map((r, i) => `<div style="display:flex;align-items:baseline;gap:16px;font-size:34px;font-weight:700;margin-top:12px"><span style="font-family:Mono;color:${BLUE};font-size:30px">${i + 1}</span>${r[0]} <span style="color:${BLUE};font-weight:600">→ ${r[1]}</span></div><div class="ar" style="font-size:27px;color:#374151;text-align:right">${r[2]}</div>`).join('')}
    <div style="margin-top:18px;padding-top:16px;border-top:2px solid #E5E7EB;font-size:32px;font-weight:700">${RULE[0]}</div><div class="ar" style="font-size:29px;text-align:right;color:#374151">${RULE[1]}</div>
  </div>
  <div class="a paper" style="left:120px;top:1620px;width:840px;padding:28px 44px;border-radius:24px;transform:rotate(1.5deg)">
    <div style="font-size:48px;font-weight:700">Visit my profile</div>
    <div style="font-size:30px;font-weight:600;color:#6B7280;margin-top:4px">for more UI/UX tutorials</div>
    <div class="ar" style="font-size:40px;margin-top:14px;text-align:right">زُر حسابي لمزيد من دروس UI/UX</div>
  </div><div class="grain"></div></section>`;

if (process.argv[1] && process.argv[1].endsWith('carousel.mjs')) {
  const css = baseCss + `body{background:#111}.s{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Plex;background:#252E38;color:#fff;margin-bottom:40px}`
    // zone sûre TikTok (mode Photo, mesurée sur capture le 24 déc. 2026) : barre de recherche / onglets en haut
    // (~350 px), boutons à droite, légende en bas (~1590 px) -> contenu dans x 70..760, y 350..1580
    + `.safe{position:absolute;left:0;top:0;width:1080px;height:1920px;transform:translate(70px,350px) scale(.64);transform-origin:0 0}`
    // la couverture est déjà mise en page pour la zone sûre vidéo : elle peut être un peu plus grande
    + `#s1 .safe{transform:translate(14px,245px) scale(.72)}`;
  const safe = (h) => h.replace(/(<section class="s"[^>]*>)([\s\S]*?)(<div class="grain"><\/div><\/section>)/g, '$1<div class="safe">$2</div>$3');
  fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${safe(s1 + LESSONS.map(lessonSlide).join('') + sEnd)}<script>document.fonts.ready.then(()=>{window.ready=true})</script></body></html>`);
  console.log('slides', 2 + LESSONS.length);
}

// TikTok carousel (paper + before / after): cover, one slide per step, blue recap. 1080x1920, SWIPE on each.
import fs from 'fs';
import path from 'path';
import { BLUE, RED, screenCss, LESSONS, CHECK, leaf } from './content.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../node_modules/@fontsource';

export const baseCss = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F,U+2190-21FF}
@font-face{font-family:Hand;src:url(${NM}/caveat/files/caveat-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:HandAr;src:url(${NM}/aref-ruqaa/files/aref-ruqaa-arabic-700-normal.woff2);font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;z-index:50;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.a{position:absolute}
.ar{font-family:Ar;font-weight:700;direction:rtl}
.mono{font-family:Mono;font-weight:600;letter-spacing:2px}
.paper{background:#FBFBFA;color:#111;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.25)}
.strip{padding:10px 34px 16px;font-size:110px;font-weight:700;letter-spacing:-3px;line-height:1;white-space:nowrap}
.strip.blue{background:${BLUE};color:#fff}
.piece{background:#FBFBFA;border-radius:22px;box-shadow:0 2px 0 rgba(0,0,0,.08),0 22px 34px rgba(0,0,0,.38),0 4px 8px rgba(0,0,0,.25);padding:30px 36px;color:#111}
.tagp{background:#FBFBFA;color:#111;font-size:34px;font-weight:700;padding:14px 26px;border-radius:8px;box-shadow:0 14px 24px rgba(0,0,0,.35);white-space:nowrap}
.hand{font-family:Hand;font-weight:700;color:#EAF4FF;font-size:60px;line-height:1.02}
.hand.red{color:#FF9EA1}
.handar{font-family:HandAr;font-weight:700;color:#EAF4FF;font-size:56px;direction:rtl;white-space:nowrap;line-height:1.5;padding-bottom:10px}
.handar.red{color:#FF9EA1}
svg.ink{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
svg.ink path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.chip{font-size:30px;font-weight:700;padding:14px 26px;border-radius:999px;display:flex;gap:16px;align-items:center;white-space:nowrap}
.chip.bad{background:#3A2426;color:#FF8A8E}
.chip.good{background:#12324A;color:#7CC8FF}
.icon{width:230px;height:230px;border-radius:56px;background:${BLUE};display:flex;align-items:center;justify-content:center}
.prow{display:flex;align-items:center;gap:26px;font-size:40px;font-weight:700}
.prow .pic{width:96px;height:96px;border-radius:24px;background:#E6F4EA;flex:none}
.prow .wbp{margin-left:auto;height:84px;padding:0 36px;border-radius:42px;border:3px solid ${BLUE};color:${BLUE};display:flex;align-items:center;font-size:36px;white-space:nowrap}
.ptabs{display:flex;justify-content:space-around;font-size:30px;font-weight:700;color:#6B7280}
.ptabs div{display:flex;flex-direction:column;align-items:center;gap:12px}.ptabs i{width:52px;height:52px;border:4.5px solid currentColor;border-radius:15px}
.ptabs .on{color:${BLUE}}
.card{background:#FBFBFA;color:#111;border-radius:18px;padding:30px 36px;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35)}
.card .k{font-family:Mono;font-weight:600;font-size:22px;letter-spacing:2px;margin-bottom:12px}
.card .e{font-size:34px;font-weight:700;line-height:1.25}
.card .r{font-family:Ar;font-weight:700;font-size:28px;direction:rtl;color:#374151;margin-top:14px;line-height:1.6}
${screenCss}
`;

// hook pieces placed for a 9:16 page (also used by the short film)
export const hookPieces9 = (ids = false) => {
  const id = (k) => (ids ? `id="${k}"` : '');
  return `
  <div class="a paper strip" ${id('h0')} style="left:70px;top:190px;transform:rotate(-2.5deg)">HOW TO MAKE</div>
  <div class="a paper strip" ${id('h1')} style="left:150px;top:340px;transform:rotate(1.2deg)">YOUR FIRST</div>
  <div class="a paper strip blue" ${id('h2')} style="left:90px;top:478px;font-size:240px;padding:4px 44px 26px;transform:rotate(-1.5deg)">APP?</div>
  <div class="a paper ar" ${id('h3')} style="right:80px;top:800px;font-size:48px;padding:14px 32px 22px;transform:rotate(1.2deg)">كيف تصنع تطبيقك الأول؟</div>
  <div class="a icon" ${id('h4')} style="left:110px;top:1010px;transform:rotate(-6deg);box-shadow:0 22px 34px rgba(0,0,0,.38)">${leaf}</div>
  <div class="a piece" ${id('h5')} style="left:390px;top:1050px;width:600px;transform:rotate(2deg);padding:26px 30px"><div class="prow"><div class="pic"></div>Fern<div class="wbp" ${id('hW')}>Water</div></div></div>
  <div class="a piece" ${id('h6')} style="left:110px;top:1330px;width:860px;transform:rotate(-1.5deg);padding:28px 30px 24px"><div class="ptabs"><div class="on"><i></i>Today</div><div><i></i>Plants</div><div><i></i>Settings</div></div></div>`;
};

const sb = '';
const phone = (x, y, r, screen, w = 420) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w * 2.1)}px;background:#2A2B2F;border-radius:${w * 0.138}px;padding:13px;box-shadow:0 34px 70px rgba(0,0,0,.45);transform:rotate(${r}deg)"><div style="position:absolute;left:13px;top:13px;width:390px;height:819px;transform:scale(${(w - 26) / 390});transform-origin:0 0;border-radius:44px;overflow:hidden">${screen}</div></div>`;
const swipe = `<div class="a" style="left:80px;right:80px;bottom:64px;display:flex;justify-content:space-between;align-items:center"><div class="tagp mono" style="transform:rotate(-2deg);font-size:30px">SWIPE →</div><div class="ar" style="font-size:40px;color:#EAF4FF">اسحب للمزيد</div></div>`;
// draw every ink path fully, and write a note on a screen (static slides)
const inked = (html) => html.replace(/stroke-dashoffset="1"/g, 'stroke-dashoffset="0"');
const onScreen = (html, n, color) => html.replace(/<\/div>$/, `<div style="position:absolute;left:24px;right:24px;top:${n.top}px;font-family:Hand;font-weight:700;font-size:40px;line-height:1.05;color:${color}">${n.en}</div><div style="position:absolute;right:24px;top:${n.artop}px;font-family:HandAr;font-weight:700;font-size:34px;direction:rtl;color:${color};white-space:nowrap">${n.ar}</div></div>`);

const s1 = `<section class="s" id="s1">${hookPieces9()}
  <svg class="ink" width="1080" height="1920"><path d="M 150 760 C 380 742 640 768 890 748" stroke="#EAF4FF" stroke-width="7"/><path d="M 560 1600 C 640 1560 700 1470 720 1290 M 696 1316 L 720 1286 L 742 1318" stroke="#EAF4FF" stroke-width="5"/></svg>
  <div class="a hand" style="left:330px;top:1580px;transform:rotate(-4deg)">the right way</div>
  <div class="a handar" style="right:110px;top:1660px">بالطريقة الصحيحة</div>
  ${swipe}<div class="grain"></div></section>`;

const lessonSlide = (L, i) => {
  let extra = '';
  if (L.P === 'B') extra = `<div class="a tagp" style="left:330px;top:686px;transform:rotate(4deg);font-size:28px;padding:10px 18px;color:${RED}">5 taps</div><div class="a tagp" style="left:850px;top:686px;transform:rotate(-3deg);font-size:28px;padding:10px 18px;color:${BLUE}">1 tap</div>`;
  if (L.tags) extra = L.tags.map((t, k) => `<div class="a tagp" style="left:${600 + 150 * k}px;top:1700px;transform:rotate(${[-4, 3, -2][k]}deg);font-size:26px;padding:10px 16px;color:${BLUE}">${t}</div>`).join('');
  if (L.build) extra = `<div class="a tagp" style="left:330px;top:1696px;transform:rotate(-2deg);font-size:26px;padding:10px 18px">No-code · Flutter · React Native · Swift</div>`;
  return `<section class="s" id="s${i + 2}">
  <div class="a tagp mono" style="left:80px;top:120px;background:${BLUE};color:#fff;font-size:28px;transform:rotate(-3deg)">${L.fix}</div>
  <div class="a paper strip" style="left:80px;top:230px;font-size:92px;transform:rotate(-1.5deg)">${L.t1}</div>
  <div class="a paper strip" style="left:${L.s2x}px;top:365px;font-size:${L.t2.length > 13 ? 84 : 92}px;transform:rotate(1.5deg)">${L.t2}</div>
  <div class="a paper ar" style="right:80px;top:525px;font-size:44px;padding:14px 30px 22px;transform:rotate(-1deg)">${L.ar}</div>
  <div class="a chip bad" style="left:90px;top:690px;transform:rotate(-3deg)">BEFORE <span class="ar" style="font-size:28px">قبل</span></div>
  <div class="a chip good" style="left:600px;top:690px;transform:rotate(2deg)">AFTER <span class="ar" style="font-size:28px">بعد</span></div>
  ${phone(70, 790, -3, onScreen(inked(L.before(L.P + 'x')), L.cB, RED))}${phone(590, 790, 2, onScreen(inked(L.after(L.P + 'y')), L.cA, BLUE))}
  ${extra}${swipe}<div class="grain"></div></section>`;
};

const sEnd = `<section class="s" id="s7" style="background:${BLUE}">
  <div class="a" style="left:80px;top:170px;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1;color:#fff">Keep it<br>simple.</div>
  <div class="a ar" style="right:80px;top:500px;font-size:80px;color:#fff">اجعلها بسيطة.</div>
  <div class="a piece" style="left:80px;top:690px;width:920px;transform:rotate(-1.2deg);padding:40px 46px">
    <div class="mono" style="font-size:24px;color:#6B7280;margin-bottom:18px">YOUR FIRST APP · 5 STEPS</div>
    ${LESSONS.map((L) => `<div style="display:flex;align-items:center;gap:22px;font-size:40px;font-weight:700;margin-top:10px"><span style="font-family:Hand;color:${BLUE};font-size:60px">✓</span>${(L.t1 + ' ' + L.t2).toLowerCase().replace(/^./, (c) => c.toUpperCase()).replace(/\.$/, '')}</div><div class="ar" style="font-size:30px;color:#374151;text-align:right;margin-bottom:4px">${L.ar}</div>`).join('')}
  </div>
  <div class="a paper" style="left:120px;top:1560px;width:840px;padding:34px 44px;border-radius:24px;transform:rotate(1.5deg)">
    <div style="font-size:50px;font-weight:700">Visit my profile</div>
    <div style="font-size:30px;font-weight:600;color:#6B7280;margin-top:6px">for more UI/UX tutorials</div>
    <div class="ar" style="font-size:42px;margin-top:18px;text-align:right">زُر حسابي لمزيد من دروس UI/UX</div>
  </div><div class="grain"></div></section>`;

if (process.argv[1] && process.argv[1].endsWith('carousel.mjs')) {
  const css = baseCss + `body{background:#111}.s{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Plex;background:#252E38;color:#fff;margin-bottom:40px}`
    // zone sûre TikTok : le contenu est réduit et placé hors des zones couvertes par l'interface
    // (onglets en haut, boutons à droite, légende en bas) ; le fond et le grain restent plein écran
    + `.safe{position:absolute;left:0;top:0;width:1080px;height:1920px;transform:translate(70px,350px) scale(.64);transform-origin:0 0}`;
  const safe = (h) => h.replace(/(<section class="s"[^>]*>)([\s\S]*?)(<div class="grain"><\/div><\/section>)/g, '$1<div class="safe">$2</div>$3');
  fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${safe(s1 + LESSONS.map(lessonSlide).join('') + sEnd)}<script>document.fonts.ready.then(()=>{window.ready=true})</script></body></html>`);
  console.log('slides', 2 + LESSONS.length);
}

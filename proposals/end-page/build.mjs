// Three proposals for the last page (it replaces the blue page), Short 1080x1920 + long 1920x1080. Final state of the animation.
//   node proposals/end-page/build.mjs -> livraisons/Derniere-page/*.png
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { BRAND } from '../../shared/brand.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = new URL('../..', import.meta.url).pathname, NM = `file://${ROOT}node_modules/@fontsource`, OUT = `${ROOT}livraisons/Derniere-page`;
const face = (f, p, w, s = 'latin') => `@font-face{font-family:${f};font-weight:${w};src:url(${NM}/${p}/files/${p}-${s}-${w}-normal.woff2)}`;
const css = [400, 500, 600, 700].map((w) => face('Plex', 'ibm-plex-sans', w)).join('') + face('Mono', 'ibm-plex-mono', 600) + face('Ar', 'ibm-plex-sans-arabic', 700, 'arabic') + face('Ar', 'ibm-plex-sans-arabic', 600, 'arabic') + `
*{box-sizing:border-box;margin:0;padding:0}body{background:#000}.p{position:absolute;left:0;top:0;background:#1A1A1B;color:#EDEDED;font-family:Plex;overflow:hidden}.s{width:1080px;height:1920px}.l{width:1920px;height:1080px}
.a{position:absolute}.ar{font-family:Ar,Plex;font-weight:700;direction:rtl;text-align:right}.top{font:600 26px Mono;color:#A8A8A8;display:flex;justify-content:space-between}.s .top{left:80px;right:80px;top:96px}.l .top{left:110px;right:110px;top:62px;font-size:23px}
.fo b{color:#0D99FF;font-weight:700}.fo{font-weight:700;color:#fff;line-height:1.16}.fa{color:#7CC4FF;line-height:1.4}
.win{background:#26272C;border:2px solid #3A3B42;border-radius:20px;overflow:hidden}.bar{height:62px;background:#202125;border-bottom:2px solid #3A3B42;display:flex;align-items:center;gap:12px;padding:0 26px;font:600 24px Mono;color:#D5D6DB}.bar i{width:14px;height:14px;border-radius:50%;background:#55565F}.bar span{margin-left:14px}
.d{display:grid;grid-template-columns:58px 1fr;align-items:center;padding:0 26px 0 20px}.d>em{font:600 38px Mono;text-align:center}.m{background:rgba(229,72,77,.13);color:#E9A5A7}.m>em{color:#E5484D}.q{background:rgba(48,164,108,.2);color:#fff}.q>em{color:#4CC38A}
.next{border:3px solid #3A3B42;border-radius:20px;background:#222327;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center}.next u{width:84px;height:84px;border-radius:50%;background:#0D99FF;display:flex;align-items:center;justify-content:center;text-decoration:none}.next u:after{content:"";border-left:28px solid #fff;border-top:18px solid transparent;border-bottom:18px solid transparent;margin-left:8px}.next p{font-weight:600;font-size:34px;color:#fff}.next .ar{font-size:32px;color:#C9CAD1;font-weight:600}
.box{border:3px solid #0D99FF}.box i{position:absolute;width:18px;height:18px;background:#fff;border:3px solid #0D99FF}.btn{background:#0D99FF;color:#fff;font-weight:700;border-radius:22px;display:flex;align-items:center;justify-content:center;gap:18px}.big{font-weight:700;color:#fff;line-height:.95;letter-spacing:-.01em}.big b{color:#0D99FF}`;
const top = `<div class="a top"><span>${BRAND.series}</span><span>AG STUDIO</span></div>`;
const next = (st) => `<div class="a next" style="${st}"><u></u><p>More lessons</p><p class="ar">المزيد من الدروس</p></div>`;
const arF = `تابعني لمزيد من ${BRAND.topicAr}`;
const handles = ['left:-10px;top:-10px', 'right:-10px;top:-10px', 'left:-10px;bottom:-10px', 'right:-10px;bottom:-10px'].map((s) => `<i style="${s}"></i>`).join('');
const cur = (st) => `<svg class="a" style="${st}" width="78" height="112" viewBox="-3 -3 42 62"><path d="M0 0V46L12 35L22 56L30 52L20 31H36Z" fill="#fff" stroke="#111" stroke-width="2.5"/></svg>`;
const diff = (z, m, q) => `<div class="bar"><i></i><i></i><i></i><span>changes</span></div>
 <div class="d m" style="font-size:${m}px;line-height:1.32;padding-top:${z}px;padding-bottom:${z}px"><em>−</em><div style="font-weight:500">Try to make everything as simple as you possibly can.</div></div>
 <div class="d q" style="font-size:${q}px;font-weight:700;padding-top:${z * 0.8}px;padding-bottom:${z}px;line-height:1.15"><em>+</em><div>Keep it simple.</div></div>
 <div class="d m ar" style="font-size:${m}px;line-height:1.5;padding-top:${z * 0.8}px;padding-bottom:${z}px;border-top:2px solid #3A3B42;padding-left:26px;padding-right:20px;font-weight:600"><em>−</em><div>حاول أن تجعل كل شيء بسيطًا قدر الإمكان.</div></div>
 <div class="d q ar" style="font-size:${q * 0.9}px;padding-top:${z * 0.3}px;padding-bottom:${z * 0.8}px;line-height:1.5;padding-left:26px;padding-right:20px"><em>+</em><div>اجعلها بسيطة.</div></div>`;
const P = {
  'A-short': `<div class="p s">${top}<div class="a win" style="left:80px;top:330px;width:920px">${diff(34, 46, 104)}</div>
    <div class="a fo" style="left:80px;top:1210px;font-size:74px"><b>Follow</b> for more<br>${BRAND.topic}</div><div class="a ar fa" style="right:80px;top:1396px;font-size:54px;white-space:nowrap">${arF}</div></div>`,
  'A-long': `<div class="p l">${top}<div class="a win" style="left:110px;top:150px;width:850px">${diff(24, 38, 80)}</div>${next('left:1040px;top:150px;width:770px;height:433px')}
    <div class="a fo" style="left:110px;top:800px;font-size:60px"><b>Follow</b> for more ${BRAND.topic}</div><div class="a ar fa" style="right:110px;top:890px;font-size:50px">${arF}</div></div>`,
  'B-short': `<div class="p s">${top}<div class="a box" style="left:80px;top:420px;width:920px;height:208px;display:flex;align-items:center;justify-content:center"><span class="big" style="font-size:128px;white-space:nowrap">Keep it simple.</span>${handles}</div>
    <div class="a ar" style="right:80px;top:668px;font-size:92px;color:#fff;line-height:1.4">اجعلها بسيطة.</div>
    <div class="a btn" style="left:80px;top:930px;width:920px;height:168px;font-size:74px">Follow</div>${cur('left:690px;top:1016px')}
    <div class="a fo" style="left:80px;top:1190px;font-size:58px">for more ${BRAND.topic}</div><div class="a ar fa" style="right:80px;top:1282px;font-size:54px;white-space:nowrap">${arF}</div></div>`,
  'B-long': `<div class="p l">${top}<div class="a box" style="left:110px;top:170px;width:850px;height:190px;display:flex;align-items:center;justify-content:center"><span class="big" style="font-size:116px;white-space:nowrap">Keep it simple.</span>${handles}</div>
    <div class="a ar" style="left:110px;width:850px;top:400px;font-size:88px;color:#fff;line-height:1.4">اجعلها بسيطة.</div>${next('left:1040px;top:170px;width:770px;height:433px')}
    <div class="a btn" style="left:110px;top:760px;width:400px;height:140px;font-size:62px">Follow</div>${cur('left:428px;top:842px')}
    <div class="a fo" style="left:560px;top:752px;font-size:54px">for more ${BRAND.topic}</div><div class="a ar fa" style="right:110px;top:834px;font-size:50px">${arF}</div></div>`,
  'C-short': `<div class="p s" style="background:#161616">${top}<div class="a big" style="left:66px;top:340px;font-size:240px">KEEP<br>IT<br><b>SIMPLE.</b></div>
    <div class="a ar" style="right:80px;top:1050px;font-size:112px;color:#fff;line-height:1.4">اجعلها بسيطة.</div><div class="a" style="left:80px;right:80px;top:1262px;height:3px;background:#3A3B42"></div>
    <div class="a fo" style="left:80px;top:1300px;font-size:56px;font-weight:600">Follow for more<br>${BRAND.topic}</div><div class="a ar" style="right:80px;top:1440px;font-size:50px;color:#A8A8A8;white-space:nowrap">${arF}</div></div>`,
  'C-long': `<div class="p l" style="background:#161616">${top}<div class="a big" style="left:110px;top:150px;font-size:196px">KEEP IT<br><b>SIMPLE.</b></div><div class="a ar" style="left:110px;width:850px;top:548px;font-size:96px;color:#fff;line-height:1.4">اجعلها بسيطة.</div>${next('left:1040px;top:170px;width:770px;height:433px')}
    <div class="a" style="left:110px;right:110px;top:752px;height:3px;background:#3A3B42"></div><div class="a fo" style="left:110px;top:800px;font-size:54px;font-weight:600">Follow for more ${BRAND.topic}</div><div class="a ar" style="right:110px;top:884px;font-size:48px;color:#A8A8A8">${arF}</div></div>`,
};
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(), pg = await b.newPage(), tmp = `${ROOT}proposals/end-page/page.html`;
for (const [k, h] of Object.entries(P)) { const s = k.endsWith('short'); await pg.setViewportSize(s ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 });
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><style>${css}</style>${h}`); await pg.goto('file://' + tmp); await pg.evaluate(() => document.fonts.ready);
  const bad = await pg.evaluate(() => { const W = innerWidth; return [...document.querySelectorAll('.a')].filter((e) => { const r = e.getBoundingClientRect(); return r.left < 60 || r.right > W - 60 || e.scrollWidth > e.clientWidth + 24; }).map((e) => e.textContent.slice(0, 30)); });
  console.log(k, bad.length ? 'OVERFLOW ' + JSON.stringify(bad) : 'ok'); await pg.screenshot({ path: `${OUT}/${k}.png` }); }
fs.unlinkSync(tmp); await b.close();

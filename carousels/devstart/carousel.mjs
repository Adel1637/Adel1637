// TikTok carousel "Where should a beginner developer start?" (11 images 1080x1920). Content from shared/devstart-topic.js.
import fs from 'fs';
import path from 'path';
import { devTopic } from '../../shared/devstart-topic.js';
const here = path.dirname(new URL(import.meta.url).pathname);
const stub = new Proxy({}, { get: () => ({}) });
const cfg = devTopic({}, { V: stub, setSteps() {}, recapVig: {}, hookArt() {}, rail() {}, browser() {}, page() {} }, true);
const steps = [], mistakes = [];
cfg.items.forEach((it, i) => (i % 2 ? mistakes : steps).push(it));
// steps 7 and 8: their long-video companion scenes are not mistakes, so give the carousel a real one
mistakes[6] = { title: ['MISTAKE:', 'IGNORING THE ERROR.'], en: 'THE MESSAGE TELLS YOU WHAT BROKE AND WHERE.' };
mistakes[7] = { title: ['MISTAKE:', 'PASTING CODE YOU CAN’T EXPLAIN.'], en: 'YOU LEARN NOTHING, AND BUGS HIDE IN IT.' };
const NM = '../../node_modules/@fontsource';
const css = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2);font-weight:500}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F}
*{box-sizing:border-box;margin:0;padding:0} body{background:#000}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;background:#1B1B1B;color:#EDEDED;font-family:Plex}
.top{position:absolute;top:270px;left:80px;right:80px;display:flex;justify-content:space-between;font:600 26px Mono;color:#A8A8A8}
.h{font-weight:700;color:#fff;line-height:.98}
.ar{font-family:Ar;font-weight:700;direction:rtl;text-align:right}
.mono{font:600 24px Mono;color:#A8A8A8}
.swipe{position:absolute;top:1490px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center}
.sp{background:#0D99FF;color:#fff;font:600 30px Mono;padding:16px 30px;border-radius:40px}
.rail{position:absolute;top:340px;left:80px;right:80px;display:flex;gap:8px}
.rail i{flex:1;height:8px;border-radius:4px;background:#3A3B42}.rail i.on{background:#5B8DEF}.rail i.cur{background:#0D99FF}
.box{position:absolute;left:80px;right:80px;background:#26272C;border:1.5px solid #3A3B42;border-radius:22px;padding:28px 32px}
pre{font:600 24px/1.6 Mono;color:#EDEDF0;white-space:pre}
.t{color:#7AA7FF}.a{color:#93C5FD}.str{color:#86EFAC}.k{color:#FCA5A5}.f{color:#FDE68A}.c{color:#6B6B73}
.row{display:flex;align-items:center;gap:16px;font:600 28px Plex;color:#fff;padding:12px 0}
.dot{width:34px;height:34px;border-radius:17px;display:inline-flex;align-items:center;justify-content:center;font:700 20px Plex;color:#fff}
.bad{position:absolute;left:80px;right:80px;border-left:5px solid #E5484D;padding:6px 0 6px 22px}
.tip{position:absolute;left:80px;right:80px;border-left:5px solid #0D99FF;padding:6px 0 6px 22px}
`;
const VIS = [
  `<div class="row"><span class="dot" style="background:#0D99FF">✓</span>Web interfaces <span class="mono" style="margin-left:auto">HTML · CSS · JS</span></div><div class="row" style="opacity:.35">Mobile apps <span class="mono" style="margin-left:auto">Swift · Kotlin</span></div><div class="row" style="opacity:.35">Data &amp; AI <span class="mono" style="margin-left:auto">Python · SQL</span></div>`,
  `<pre><span class="t">&lt;h1&gt;</span>Fresh Coffee<span class="t">&lt;/h1&gt;</span>\n<span class="t">&lt;p&gt;</span>Roasted every morning.<span class="t">&lt;/p&gt;</span>\n<span class="t">&lt;a</span> <span class="a">href</span>=<span class="str">"/menu"</span><span class="t">&gt;</span>See the menu<span class="t">&lt;/a&gt;</span>\n<span class="t">&lt;button&gt;</span>Add to cart<span class="t">&lt;/button&gt;</span></pre>`,
  `<pre><span class="f">.menu</span> {\n  <span class="a">display</span>: <span class="str">grid</span>;\n  <span class="a">grid-template-columns</span>: <span class="str">repeat(3, 1fr)</span>;\n  <span class="a">gap</span>: <span class="str">16px</span>;\n}</pre>`,
  `<pre><span class="k">let</span> count = <span class="str">0</span>;\nbutton.<span class="f">addEventListener</span>(<span class="str">'click'</span>, () =&gt; {\n  count<span class="k">++</span>;\n  cart.<span class="f">textContent</span> = <span class="str">\`Cart · \${count}\`</span>;\n});</pre>`,
  `<pre style="color:#EDEDF0">$ git init\n$ git add .\n$ git commit -m <span class="str">"First page"</span>\n<span class="str">$ git push origin main</span></pre>`,
  ['Landing page', 'Form with validation', 'To-do app', 'Your portfolio'].map((p, i) => `<div class="row"><span class="dot" style="background:${i === 3 ? '#0D99FF' : '#30A46C'}">${i + 1}</span>${p}</div>`).join(''),
  `<div style="font:600 20px Mono;color:#A3A3AC">CONSOLE</div><div style="margin-top:14px;background:rgba(229,72,77,.14);border-radius:10px;padding:16px 18px;font:600 22px Mono;color:#FCA5A5">✕ TypeError: Cannot read properties of null</div><div style="margin-top:14px;font:600 22px Mono;color:#FDE68A">app.js : line 4 ← read it: it tells you WHERE</div>`,
  `<div style="display:flex;justify-content:flex-end"><div style="background:#0D99FF;border-radius:20px;padding:16px 22px;font:500 26px Plex;color:#fff">Explain line 3, step by step. ✓</div></div><div style="margin-top:18px;display:flex;justify-content:flex-end"><div style="background:#3A3B42;border-radius:20px;padding:16px 22px;font:500 26px Plex;color:#fff;opacity:.6">Write my whole app. ✕</div></div>`,
  `<pre><span class="t">&lt;Page&gt;</span>\n  <span class="t">&lt;Header /&gt;</span>\n  <span class="t">&lt;MenuGrid&gt;</span>\n    <span class="t">&lt;Card /&gt;</span> <span class="t">&lt;Card /&gt;</span>\n  <span class="t">&lt;/MenuGrid&gt;</span>\n  <span class="t">&lt;Cart /&gt;</span>\n<span class="t">&lt;/Page&gt;</span></pre>`,
];
const swipe = '<div class="swipe"><span class="sp">SWIPE →</span><span class="ar" style="font-size:40px">اسحب للمزيد</span></div>';
const cover = fs.readFileSync(path.join(here, 'cover-short.html'), 'utf8');
const coverBody = cover.slice(cover.indexOf('<body>') + 6, cover.indexOf('</body>')).replace('id="c"', 'id="s1"').replace('90, 930, 740', '90, 900, 740').replace("top:930px", "top:890px").replace("top:1090px", "top:1040px").replace("top:1280px", "top:1210px").replace(/<\/div>\s*$/, `<div style="position:absolute;top:1545px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:9"><span class="sp">THE 9 STEPS →</span><span class="ar" style="font-size:40px">اسحب للمزيد</span></div></div>`);
const coverCss = cover.slice(cover.indexOf('<style>') + 7, cover.indexOf('</style>'));
let html = coverBody;
steps.forEach((it, i) => {
  const m = mistakes[i], title = it.title.join('<br>');
  html += `<div class="s" id="s${i + 2}"><div class="top"><span>STEP 0${i + 1} / 09</span><span>AG STUDIO</span></div>
<div class="rail">${steps.map((_, k) => `<i class="${k < i ? 'on' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
<div class="h" style="position:absolute;top:400px;left:76px;font-size:86px">${title}</div>
<div style="position:absolute;top:600px;left:80px;right:80px;font:600 25px Mono;color:#A8A8A8;line-height:1.35">${it.en}</div>
<div class="ar" style="position:absolute;top:670px;left:80px;right:80px;font-size:44px">${it.ar}</div>
<div class="box" style="top:770px">${VIS[i]}</div>
<div class="bad" style="top:1130px"><div style="font:600 22px Mono;color:#FCA5A5">${m.title.join(' ')}</div><div style="font:600 22px Mono;color:#EDEDED;margin-top:8px;line-height:1.35">${m.en}</div></div>
<div class="tip" style="top:1280px"><div style="font:600 22px Mono;color:#0D99FF">TIP · ${it.tip}</div><div class="ar" style="font-size:30px;margin-top:8px">${it.tipAr}</div></div>${swipe}</div>`;
});
html += `<div class="s" id="s11" style="background:#0C8CE9"><div class="top" style="color:#D6ECFF"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
<div class="h" style="position:absolute;top:470px;left:76px;font-size:116px">SAVE THIS<br>ROADMAP.</div>
<div class="ar" style="position:absolute;top:740px;right:80px;font-size:56px;color:#fff">احفظ خريطة الطريق هذه.</div>
<div style="position:absolute;top:870px;left:80px;right:80px;font:600 26px Mono;color:#D6ECFF;line-height:1.6">GOAL · HTML · CSS · JS · GIT · PROJECTS · DOCS · AI · FRAMEWORK</div>
<div style="position:absolute;top:1040px;left:80px;right:80px;border:3px solid #fff;border-radius:30px;padding:40px">
 <div style="font:700 50px Plex;color:#fff">Visit my profile</div><div style="font:600 30px Plex;color:#D6ECFF;margin-top:8px">for more UI/UX tutorials</div>
 <div class="ar" style="font-size:44px;color:#fff;margin-top:26px">زُر حسابي لمزيد من دروس UI/UX</div></div></div>`;
fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${coverCss}${css}</style></head><body>${html}</body></html>`);
console.log('steps', steps.length, 'mistakes', mistakes.length);

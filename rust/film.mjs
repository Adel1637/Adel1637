// "Should you learn Rust first?" — video reply to a TikTok comment ("Rust ?"). Paper + before / after, 9:16.
// Every frame is a pure function of t: window.setT(t). node rust/film.mjs -> short.html + hits-short.json
// Content stays inside the TikTok safe zone (top bar, right buttons, caption at the bottom).
import fs from 'fs';
import path from 'path';
import { BLUE, RED, screenCss } from '../appfirst/content.mjs';
import { baseCss } from '../firstlang/slides.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const W = 1080, H = 1920, PX = 80, PY = 650, S = 1.15, LD = 14, H0 = 2.6, VD = 9.5;
const ph = { ti: .1, pin: .6, chip: 1.2, b0: 1.4, ring: 3.9, rnote: 4.1, wipe: 7.6, a0: 8.4, gink: 9.5, gnote: 9.8, out: 13.2 };
const OX = PX + 14, OY = PY + 14;
const T0 = [H0, H0 + LD], V0 = H0 + 2 * LD, END0 = V0 + VD, DUR = END0 + 4.6;
const LY = { cx: 600, cTop: 690, nW: 300, red: 800, blue: 800, arRed: 1060, arBlue: 1060, hand: 58, handAr: 50, extra: 1300 };
const GREEN = '#2E7D4F';

// ---------------- code playground screen (fictional, logical 390 x 819) ----------------
const KW = /\b(fn|let|int|char|return)\b/g;
const hl = (line) => esc(line)
  .replace(/(&quot;|")([^"]*)(")/g, '<i class="st">"$2"</i>')
  .replace(KW, '<i class="kw">$1</i>')
  .replace(/^(#include)/, '<i class="kw">$1</i>');
const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
const ink = (id, d, color, w = 4) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
const svg = (inner) => `<svg class="sink" width="390" height="819">${inner}</svg>`;
const LH = 34, CT = 112;                       // line height, editor top
const lineY = (i) => CT + 14 + LH * i;         // top of code line i (0-based)
const playground = (id, file, lines, out, inkPath, extraLine = {}) => `<div class="scr">${sb}
  <div style="position:absolute;left:22px;top:64px;font-size:23px;font-weight:700;letter-spacing:-.3px">Playground</div>
  <div style="position:absolute;right:16px;top:62px;height:34px;padding:0 14px;border-radius:17px;background:#EAF4FF;color:#0A6CC2;font-family:Mono;font-weight:600;font-size:14px;display:flex;align-items:center">${file}</div>
  <div style="position:absolute;left:14px;right:14px;top:${CT}px;height:${28 + LH * Math.max(5, lines.length)}px;border-radius:16px;background:#F4F5F7"></div>
  ${lines.map((l, i) => `<div class="cl" id="${id}l${i}" style="top:${lineY(i)}px${extraLine[i] ? ';' + extraLine[i] : ''}"><b>${i + 1}</b>${typeof l === 'string' ? hl(l) : l.html}</div>`).join('')}
  <div class="runb" id="${id}run" style="top:${CT + 46 + LH * Math.max(5, lines.length)}px">▶&nbsp; Run</div>
  <div class="outp" style="top:${CT + 116 + LH * Math.max(5, lines.length)}px"><div class="ol">OUTPUT</div><div class="ot" id="${id}o">${out}</div></div>
  ${svg(inkPath)}</div>`;
const runY = (n) => CT + 46 + LH * Math.max(5, n) + 26;   // centre of the Run button
const outY = (n) => CT + 116 + LH * Math.max(5, n);       // top of the output panel

const C_LINES = ['#include <stdio.h>', '#include <stdlib.h>', '#include <string.h>', '', 'int main() {', '  char *s = strdup("hi");', '  free(s);', '  printf("%s", s);', '}'];
const R1_LINES = ['fn main() {', '    let s = String::from("hi");', '    drop(s);', '    println!("{s}");', '}'];
const R2_BEFORE = ['fn main() {', '    let a = String::from("hi");', '    let b = a;', '    println!("{a} {b}");', '}'];
const R2_AFTER = ['fn main() {', '    let a = String::from("hi");', { html: `    <i class="kw">let</i> b = <u id="Bamp">&amp;</u>a;` }, '    println!("{a} {b}");', '}'];
const errOut = (v) => `<span style="color:${RED}">error[E0382]: borrow of moved value: \`${v}\`</span>`;
const ring = (y0, y1, x0 = 10, x1 = 380) => { const w = x1 - x0, h = y1 - y0; return `M ${x0 + w * .02} ${y0 + h * .1} C ${x0 + w * .3} ${y0 - h * .12} ${x0 + w * .8} ${y0 - h * .1} ${x1} ${y0 + h * .12} C ${x1 + w * .03} ${y0 + h * .45} ${x1 + w * .01} ${y1 - h * .1} ${x1 - w * .05} ${y1} C ${x0 + w * .6} ${y1 + h * .14} ${x0 + w * .2} ${y1 + h * .12} ${x0 + w * .01} ${y1 - h * .06} C ${x0 - w * .02} ${y1 - h * .4} ${x0 - w * .02} ${y0 + h * .4} ${x0 + w * .05} ${y0 + h * .06}`; };

const LESSONS = [
  { // 1 · why people love it
    P: 'A', fix: 'WHY DEVS LOVE IT', t1: 'IT STOPS BUGS', t2: 'BEFORE THEY RUN.', s2x: 120, fs: 74, ar: 'تكشف الأخطاء قبل تشغيل البرنامج.',
    before: (P) => playground(P + 'b', 'main.c', C_LINES, `<span style="color:${GREEN}">✓ Compiled</span>`, ink(P + 'bi', ring(lineY(6) + 3, lineY(8) + 1), RED)),
    after: (P) => playground(P + 'a', 'main.rs', R1_LINES, errOut('s'), ink(P + 'gi', ring(outY(5) + 30, outY(5) + 104), BLUE)),
    nb: R1_LINES.length, nbB: C_LINES.length,
    bad: ['freed memory...<br>it still<br>compiles', 'ذاكرة محرّرة... ويُترجَم رغم ذلك'],
    good: ['stopped before<br>it runs', 'يتوقف الخطأ قبل التشغيل'],
    extra: `<div class="mono" style="font-size:19px;color:#6B7280;letter-spacing:1px">STACK OVERFLOW 2025</div><div style="font-size:34px;font-weight:700;line-height:1.1;margin-top:8px">Most admired<br>language</div><div class="ar" style="font-size:28px;margin-top:10px;color:#374151;text-align:right">اللغة الأكثر إعجابًا</div>`,
  },
  { // 2 · the catch
    P: 'B', fix: 'THE CATCH', t1: 'STRICT RULES', t2: 'FROM DAY ONE.', s2x: 200, fs: 80, ar: 'قواعد صارمة من اليوم الأول.',
    before: (P) => playground(P + 'b', 'main.rs', R2_BEFORE, errOut('a'), ink(P + 'bi', ring(lineY(2) + 3, lineY(4) + 1), RED)),
    after: (P) => playground(P + 'a', 'main.rs', R2_AFTER, `<span style="color:#111">hi hi</span>`, ink(P + 'gi', ring(lineY(2) + 1, lineY(3) - 1, 144, 200), BLUE)),
    nb: R2_AFTER.length, nbB: R2_BEFORE.length,
    bad: ['a simple copy...<br>error', 'نسخة بسيطة... وخطأ'],
    good: ['one &amp; fixes it:<br>ownership', 'علامة &amp; واحدة تحلّها'],
    extra: `<div class="mono" style="font-size:22px;color:#6B7280;letter-spacing:2px">NEW ON DAY ONE</div><div class="codep" style="font-size:34px;margin-top:10px">ownership<br>borrowing<br>lifetimes</div>`,
  },
];

const css = baseCss + `
body{background:#111}
.s{width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:Plex;background:#252E38;color:#fff}
.scene{position:absolute;inset:0}
.a{will-change:transform;transform-origin:50% 50%}
.touch{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(255,255,255,.35);border:4px solid rgba(255,255,255,.9);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.ripple{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:5px solid #fff}
.ph-wrap{position:absolute;left:${PX}px;top:${PY}px;width:${390 * S + 28}px;height:${819 * S + 28}px;background:#2A2B2F;border-radius:${72 * S / 1.518}px;box-shadow:0 40px 90px rgba(0,0,0,.45)}
.ph-in{position:absolute;left:14px;top:14px;width:390px;height:819px;transform:scale(${S});transform-origin:0 0;border-radius:44px;overflow:hidden;background:#fff}
.nhand{font-family:Hand;font-weight:700;font-size:${LY.hand}px;line-height:1.02;color:#EAF4FF;width:${LY.nW}px}
.nhand.red{color:#FF9EA1}
.nar{font-family:HandAr;font-weight:700;font-size:${LY.handAr}px;direction:rtl;color:#EAF4FF;width:${LY.nW + 20}px;text-align:right;line-height:1.5;padding-bottom:10px}
.nar.red{color:#FF9EA1}
.end{position:absolute;inset:0;background:${BLUE}}
.cl{position:absolute;left:14px;right:14px;height:${LH}px;padding-left:14px;font-family:Mono;font-weight:600;font-size:17.5px;line-height:${LH}px;white-space:pre;color:#111827}
.cl b{display:none}
.cl i{font-style:normal}.cl .kw{color:#0A6CC2}.cl .st{color:${GREEN}}
.cl u{text-decoration:none;display:inline-block;border-radius:4px;background:#CFE8FF;color:#0A6CC2;padding:0 1px}
.runb{position:absolute;left:14px;right:14px;height:52px;border-radius:14px;background:${BLUE};color:#fff;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center}
.outp{position:absolute;left:14px;right:14px;height:190px;border-radius:16px;background:#F4F5F7;padding:14px 16px}
.outp .ol{font-family:Mono;font-weight:600;font-size:12px;letter-spacing:2px;color:#9CA3AF}
.outp .ot{font-family:Mono;font-weight:600;font-size:20px;line-height:1.45;margin-top:8px;white-space:normal}
.bub{display:flex;gap:22px;align-items:flex-start}
.bub .av{width:70px;height:70px;border-radius:50%;background:#C9CED6;flex:none}
`;
const sx = (x) => OX + x * S, sy = (y) => OY + y * S;

// ---------------- hook (frame 0 = cover) ----------------
export const hookPieces = (ids = true) => {
  const id = (k) => (ids ? `id="${k}"` : '');
  return `
  <div class="a paper strip" ${id('h0')} style="left:70px;top:170px;font-size:80px;transform:rotate(-2.5deg)">SHOULD YOU LEARN</div>
  <div class="a paper strip blue" ${id('h1')} style="left:80px;top:300px;font-size:250px;padding:4px 44px 26px;transform:rotate(-1.5deg)">RUST</div>
  <div class="a paper strip" ${id('h2')} style="left:500px;top:500px;font-size:110px;transform:rotate(2deg)">FIRST?</div>
  <div class="a paper ar" ${id('h3')} style="right:190px;top:700px;font-size:46px;padding:14px 32px 22px;transform:rotate(-1.2deg)">هل تتعلم Rust كلغة أولى؟</div>
  <div class="a piece" ${id('h4')} style="left:80px;top:900px;width:470px;padding:26px 30px;transform:rotate(-2deg)">
    <div class="bub"><div class="av"></div><div><div style="font-size:48px;font-weight:700;line-height:1">Rust ?</div>
    <div style="display:flex;gap:26px;margin-top:16px;font-size:24px;font-weight:600;color:#6B7280"><span>1m</span><span ${id('hR')} style="display:inline-block">Reply</span></div></div></div></div>
  <div class="a piece" ${id('h5')} style="left:250px;top:1230px;width:610px;padding:24px 30px;transform:rotate(2deg)">
    <div class="codep" style="font-size:30px"><div class="hd">MAIN.RS</div><span style="color:${RED}">error[E0382]:</span>
<span style="font-size:26px;color:#374151">borrow of moved value</span></div></div>`;
};
export const hookInk = `<path id="hU" d="M 520 668 C 640 656 780 664 900 652" stroke="#EAF4FF" stroke-width="7"/><path id="hA" d="M 650 1020 C 620 1004 596 990 572 966 M 576 996 L 570 964 L 602 966" stroke="#EAF4FF" stroke-width="5"/>`;
export const hookNotes = (ids = true) => `<div class="a hand" ${ids ? 'id="hN"' : ''} style="left:610px;top:1010px;transform:rotate(-4deg)">you asked</div><div class="a handar" ${ids ? 'id="hNa"' : ''} style="left:620px;top:1090px">سؤالك</div>`;
const hook = `<div class="scene" id="hook">${hookPieces()}
  <svg class="ink" width="${W}" height="${H}">${hookInk}</svg>${hookNotes()}
  <div class="a touch" id="htouch" style="left:0;top:0"></div><div class="a ripple" id="hrip" style="left:0;top:0"></div></div>`;

// ---------------- lessons ----------------
const lessonHtml = (L) => {
  const P = L.P;
  return `<div class="scene" id="${P}">
  <div class="a tagp mono" id="${P}chip" style="left:80px;top:160px;background:${BLUE};color:#fff;font-size:28px">${L.fix}</div>
  <div class="a paper strip" id="${P}s1" style="left:80px;top:260px;font-size:${L.fs}px">${L.t1}</div>
  <div class="a paper strip" id="${P}s2" style="left:${L.s2x}px;top:${260 + L.fs + 46}px;font-size:${L.fs}px">${L.t2}</div>
  <div class="a paper ar" id="${P}s3" style="right:190px;top:${260 + 2 * (L.fs + 46) + 14}px;font-size:40px;padding:12px 28px 20px">${L.ar}</div>
  <div class="a" id="${P}ph" style="left:0;top:0;width:${W}px;height:${H}px">
    <div class="ph-wrap"><div class="ph-in">
      <div id="${P}B" style="position:absolute;inset:0;z-index:0">${L.before(P)}</div>
      <div id="${P}A" style="position:absolute;inset:0;z-index:1">${L.after(P)}</div>
      <div id="${P}bar" style="position:absolute;z-index:2;top:0;bottom:0;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.35)"></div>
    </div></div></div>
  <div class="a chip bad" id="${P}bad" style="left:${LY.cx}px;top:${LY.cTop}px">BEFORE <span class="ar" style="font-size:30px">قبل</span></div>
  <div class="a chip good" id="${P}good" style="left:${LY.cx}px;top:${LY.cTop}px">AFTER <span class="ar" style="font-size:30px">بعد</span></div>
  <div class="a nhand red" id="${P}nb" style="left:${LY.cx - 4}px;top:${LY.red}px">${L.bad[0]}</div>
  <div class="a nar red" id="${P}nba" style="left:${LY.cx - 24}px;top:${LY.arRed}px">${L.bad[1]}</div>
  <div class="a nhand" id="${P}ng" style="left:${LY.cx - 4}px;top:${LY.blue}px">${L.good[0]}</div>
  <div class="a nar" id="${P}nga" style="left:${LY.cx - 24}px;top:${LY.arBlue}px">${L.good[1]}</div>
  <div class="a piece" id="${P}cd" style="left:${LY.cx - 10}px;top:${LY.extra}px;width:310px;padding:22px 26px;border-radius:16px">${L.extra}</div>
  <div class="a touch" id="${P}touch" style="left:0;top:0"></div><div class="a ripple" id="${P}rip" style="left:0;top:0"></div>
</div>`;
};

// ---------------- verdict ----------------
const verdict = `<div class="scene" id="V">
  <div class="a tagp mono" id="Vchip" style="left:80px;top:160px;background:${BLUE};color:#fff;font-size:28px">MY ADVICE</div>
  <div class="a paper strip" id="Vs1" style="left:80px;top:260px;font-size:96px">BASICS FIRST,</div>
  <div class="a paper strip blue" id="Vs2" style="left:250px;top:400px;font-size:96px">THEN RUST.</div>
  <div class="a paper ar" id="Vs3" style="right:190px;top:560px;font-size:44px;padding:12px 30px 20px">الأساسيات أولًا، ثم Rust.</div>
  <div class="a piece" id="Vc1" style="left:80px;top:740px;width:760px;padding:30px 36px">
    <div style="display:flex;align-items:center;gap:24px"><div class="mono" style="font-size:34px;color:#fff;background:#374151;border-radius:12px;padding:6px 18px">1</div><div style="font-size:50px;font-weight:700">Python or JavaScript</div></div>
    <div style="font-size:30px;color:#4B5563;margin-top:14px">variables, loops, functions, a small project</div>
    <div class="ar" style="font-size:32px;color:#374151;margin-top:8px;text-align:right">تعلّم أساسيات البرمجة بمشروع صغير</div></div>
  <svg class="ink" width="${W}" height="${H}"><path id="Varr" d="M 470 1060 C 486 1100 488 1140 470 1180 M 446 1156 L 470 1184 L 494 1152" stroke="#EAF4FF" stroke-width="6" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>
  <div class="a piece" id="Vc2" style="left:80px;top:1210px;width:760px;padding:30px 36px;background:${BLUE};color:#fff">
    <div style="display:flex;align-items:center;gap:24px"><div class="mono" style="font-size:34px;color:${BLUE};background:#fff;border-radius:12px;padding:6px 18px">2</div><div style="font-size:56px;font-weight:700">Rust</div></div>
    <div style="font-size:30px;margin-top:14px;opacity:.92">fast and safe programs: tools, servers, WebAssembly</div>
    <div class="ar" style="font-size:32px;margin-top:8px;text-align:right">برامج سريعة وآمنة</div></div>
  <div class="a nhand" id="Vn" style="left:90px;top:1500px;width:auto;white-space:nowrap;font-size:56px;transform:rotate(-2deg)">Rust first? Possible, just slower.</div>
  <div class="a nar" id="Vna" style="right:190px;top:1570px;width:auto;white-space:nowrap;font-size:48px">البدء بها ممكن، لكنه أبطأ.</div>
</div>`;

const end = `<div class="a end" id="end" style="left:0;top:0;width:${W}px;height:${H}px"><div style="position:absolute;left:0;right:0;top:150px;bottom:310px;display:flex;flex-direction:column;justify-content:center;padding:0 190px 0 90px">
  <div class="a" id="e1" style="position:relative;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1">Keep it<br>simple.</div>
  <div class="a ar" id="e2" style="position:relative;font-size:84px;margin-top:40px;text-align:right">اجعلها بسيطة.</div>
  <div class="a" id="e3" style="position:relative;margin-top:160px;font-size:52px;font-weight:600">Follow for more UI/UX tutorials</div>
  <div class="a ar" id="e4" style="position:relative;margin-top:18px;font-size:48px;text-align:right">تابعني لمزيد من دروس UI/UX</div></div></div>`;

// ---------------- page script ----------------
const js = `
const W=${W},H=${H},OX=${OX},OY=${OY},S=${S},LD=${LD},PH=${JSON.stringify(ph)},T0=${JSON.stringify(T0)};
const V0=${V0},VD=${VD},END0=${END0},HF=${H0 - .55},HT=1.3;
const sx=x=>OX+x*S, sy=y=>OY+y*S, EX=[OX+390*S*.75,H+80];
const RUN=${JSON.stringify(LESSONS.map((L) => [runY(L.nbB), runY(L.nb)]))};
const $=id=>document.getElementById(id);
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const P=(t,a,b)=>C((t-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), ei=p=>p*p*p, eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const spr=(t,k=8,w=13)=>t<=0?0:1-Math.exp(-k*t)*Math.cos(w*t);
function T(id,o){const e=typeof id==='string'?$(id):id;if(!e)return;const{x=0,y=0,r=0,s=1,op=1}=o;e.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';e.style.opacity=op;}
function draw(id,p){const e=$(id);if(!e)return;e.style.strokeDashoffset=1-C(p);e.style.visibility=p>0?'visible':'hidden';}
function reveal(id,p,rtl){const v=(1-C(p))*100;$(id).style.clipPath=rtl?'inset(0 0 0 '+v+'%)':'inset(0 '+v+'% 0 0)';}
function show(id,on){const e=$(id);if(e)e.style.display=on?'':'none';}
const sway=(t,i,amp=0.7)=>({r:Math.sin(t*1.4+i*1.7)*amp,y:Math.sin(t*1.1+i*2.3)*4});
function drop(id,t,a,base,i,dy=-560){const p=spr(t-a);const w=sway(t,i);T(id,{y:dy*(1-p)+w.y*p,r:base+14*(1-p)*(i%2?1:-1)+w.r*p,op:t<a?0:1});}
function fly(id,t,a,base,i,dx,dy){const p=ei(P(t,a,a+.6));const w=sway(t,i);T(id,{x:dx*p,y:w.y+dy*p,r:base+w.r+(dx>0?50:-50)*p,op:1});}
function lift(id,t,a,base,i){const p=ei(P(t,a,a+.5));const w=sway(t,i);T(id,{y:w.y-1100*p,r:base+w.r+(i%2?20:-20)*p});}
function touch(P0,t,path){
  const th=$(P0+'touch'),rp=$(P0+'rip');if(t<path[0][0]-.25||t>path[path.length-1][0]+.4){th.style.opacity=0;rp.style.opacity=0;return;}
  let x=path[0][1],y=path[0][2];for(let i=0;i<path.length-1;i++){const[a,x0,y0]=path[i],[b,x1,y1]=path[i+1];if(t>=a&&t<=b){const p=eio(P(t,a,b));x=x0+(x1-x0)*p;y=y0+(y1-y0)*p;}if(t>b){x=x1;y=y1;}}
  const fin=P(t,path[0][0]-.25,path[0][0]),fout=1-P(t,path[path.length-1][0]+.1,path[path.length-1][0]+.4);
  let s=1;path.forEach(q=>{if(q[3]){const d=t-q[0];if(d>-.12&&d<.18)s=Math.min(s,.78+.22*Math.abs(d<0?d/.12:d/.18));}});
  T(th,{x,y,s,op:Math.min(fin,fout)});
  let rs=0,ro=0;path.forEach(q=>{if(q[3]){const d=t-q[0];if(d>=0&&d<.5){rs=1+2.2*eo(d/.5);ro=1-d/.5;}}});T(rp,{x,y,s:rs,op:ro});
}
const press=(t,taps)=>{let s=1;taps.forEach(x=>{const d=t-x;if(d>-.08&&d<.25)s=Math.min(s,.9+.1*Math.abs(d<0?d/.08:d/.25));});return s;};
const tapPath=(q,x,y)=>[[q-.45,EX[0],EX[1],0],[q,x,y,1],[q+.45,EX[0],EX[1],0]];

// ---------- hook ----------
const HOOKP=[['h0',-2.5],['h1',-1.5],['h2',2],['h3',-1.2],['h4',-2],['h5',2],['hN',-4],['hNa',0]];
function hookAt(t){
  show('hook',t<HF+.8);if(t>=HF+.8)return;
  const cam=1+0.03*eo(P(t,0,HF));$('hook').style.transform='scale('+cam+')';
  HOOKP.forEach(([id,b],i)=>{const dir=i%2?1:-1;if(t<HF){const w=sway(t,i);let s=1;if(id==='h4'){const d=t-HT;if(d>-.1&&d<.25)s=.97+.03*Math.abs(d<0?d/.1:d/.25);}T(id,{y:w.y,r:b+w.r,s});}else fly(id,t,HF+.035*i,b,i,dir*(W*.65+90*i),-200-60*i);});
  draw('hU',1);draw('hA',1);const out=1-P(t,HF,HF+.35);$('hU').style.opacity=out;$('hA').style.opacity=out;
  $('hR').style.color=t>HT&&t<HF?'${BLUE}':'#6B7280';
  const r=$('hR').getBoundingClientRect();touch('h',t,[[HT-.4,W*.7,H+60,0],[HT,r.left+r.width/2,r.top+r.height/2,1],[HT+.5,W*.75,H+80,0]]);
}

// ---------- lessons ----------
function phoneIO(P0,u){const pi=spr(u-PH.pin,7,11);const po=ei(P(u,PH.out+.05,PH.out+.6));T(P0+'ph',{y:H*.85*(1-pi)+H*1.25*po,r:4*(1-pi),op:u<PH.pin?0:1});}
function titles(P0,u){const L=[[P0+'chip',-3],[P0+'s1',-1.5],[P0+'s2',1.5],[P0+'s3',-1]];
  L.forEach(([id,base],i)=>{if(u<PH.out)drop(id,u,PH.ti+.14*i,base,i);else lift(id,u,PH.out+.04*i,base,i);});}
function chips(P0,u){const sw=PH.wipe+.4,pb=spr(u-PH.chip,9,14),pg=spr(u-sw,9,14),out=1-P(u,PH.out,PH.out+.3);
  T(P0+'bad',{s:u<sw?pb:Math.max(0,1-P(u,sw-.15,sw)),op:u<PH.chip?0:out});T(P0+'good',{s:pg,op:u<sw?0:out});}
function wipe(P0,u){const wp=eio(P(u,PH.wipe,PH.wipe+.8)),bx=wp*390;$(P0+'A').style.clipPath='inset(0 '+(390-bx)+'px 0 0)';$(P0+'bar').style.left=bx+'px';$(P0+'bar').style.opacity=u>PH.wipe-.05&&u<PH.wipe+.85?1:0;}
function notes(P0,u){
  draw(P0+'bi',P(u,PH.ring,PH.ring+.5));reveal(P0+'nb',P(u,PH.rnote,PH.rnote+.7));reveal(P0+'nba',P(u,PH.rnote+.4,PH.rnote+1.1),true);
  const oq=1-P(u,PH.wipe-.1,PH.wipe+.2);[P0+'nb',P0+'nba'].forEach(id=>{$(id).style.opacity=oq;});
  draw(P0+'gi',P(u,PH.gink,PH.gink+.5));reveal(P0+'ng',P(u,PH.gnote,PH.gnote+.7));reveal(P0+'nga',P(u,PH.gnote+.4,PH.gnote+1.1),true);
  const og=1-P(u,PH.out,PH.out+.3);[P0+'ng',P0+'nga'].forEach(id=>{$(id).style.opacity=og;});
}
function extra(P0,u){const a=PH.gnote+1.3,p=spr(u-a,8,12),w=sway(u,2);T(P0+'cd',{y:300*(1-p)+w.y,r:-1.5+w.r,op:u<a?0:(u<PH.out?1:1-P(u,PH.out,PH.out+.3))});}
function runs(P0,i,u){
  const tb=PH.b0+1.0,ta=PH.a0+.4,[yb,ya]=RUN[i];
  T(P0+'brun',{s:press(u,[tb])});T(P0+'arun',{s:press(u,[ta])});
  reveal(P0+'bo',P(u,tb+.15,tb+.65));reveal(P0+'ao',P(u,ta+.15,ta+.65));
  if(u<PH.wipe)touch(P0,u,tapPath(tb,sx(195),sy(yb)));else touch(P0,u,tapPath(ta,sx(195),sy(ya)));
}
function life(P0,u){if(P0==='B'){const a=PH.wipe+.6,p=spr(u-a,9,14);T('Bamp',{s:u<a?1:1+.5*(1-p)*(p>0?1:0)+0*p});}}
const IDS=${JSON.stringify(LESSONS.map((L) => L.P))};
function lessonAt(t){IDS.forEach((P0,i)=>{const u=t-T0[i];const on=u>-.1&&u<LD+.05;show(P0,on);if(!on)return;
  titles(P0,u);phoneIO(P0,u);chips(P0,u);wipe(P0,u);notes(P0,u);extra(P0,u);runs(P0,i,u);life(P0,u);});}

// ---------- verdict ----------
function verdictAt(t){const u=t-V0;const on=u>-.1&&u<VD+.05;show('V',on);if(!on)return;const O=VD-.9;
  [['Vchip',-3],['Vs1',-1.5],['Vs2',1.5],['Vs3',-1]].forEach(([id,b],i)=>{if(u<O)drop(id,u,.1+.14*i,b,i);else lift(id,u,O+.04*i,b,i);});
  [['Vc1',-1,1.0],['Vc2',1,2.9]].forEach(([id,b,a],i)=>{const p=spr(u-a,8,12),w=sway(u,i+3,.5);if(u<O)T(id,{y:600*(1-p)+w.y,r:b+w.r+4*(1-p),op:u<a?0:1});else lift(id,u,O+.08+.05*i,b,i);});
  draw('Varr',P(u,2.2,2.8));$('Varr').style.opacity=1-P(u,O,O+.3);
  reveal('Vn',P(u,4.6,5.5));reveal('Vna',P(u,5.2,6.0),true);const on2=1-P(u,O,O+.3);$('Vn').style.opacity=on2;$('Vna').style.opacity=on2;}
function endAt(t){show('end',t>END0-.05);if(t<=END0-.05)return;
  const p=spr(t-END0,7,10);T('end',{y:H*1.02*(1-p),r:6*(1-p)});
  [['e1',.65],['e2',.95],['e3',1.45],['e4',1.65]].forEach(([id,a])=>{const q=spr(t-END0-a,9,14);T(id,{y:60*(1-q),op:C((t-END0-a)/.25)});});}
window.setT=function(t){hookAt(t);lessonAt(t);verdictAt(t);endAt(t);};
document.fonts.ready.then(()=>{window.setT(0);window.ready=true;});
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s" id="poster">${hook}${LESSONS.map(lessonHtml).join('')}${verdict}${end}<div class="grain"></div></div><script>${js}</script></body></html>`;
fs.writeFileSync(path.join(here, 'short.html'), html);

// ---------------- sounds (few: one per important moment) ----------------
const hits = [
  { t: 0.05, sfx: 'motif', label: 'signature' },
  { t: 1.3, sfx: 'touch', label: 'reply' },
  { t: +(H0 - .4).toFixed(2), sfx: 'rustle', label: 'paper blown', opts: { len: 0.7 } },
];
LESSONS.forEach((L, i) => {
  const at = (x) => +(T0[i] + x).toFixed(3);
  hits.push({ t: at(ph.ti + .35), sfx: 'slap', label: L.P + ' title' },
    { t: at(ph.b0 + 1.0), sfx: 'touch', label: 'run before' },
    { t: at(ph.rnote), sfx: 'nope', label: 'mistake' },
    { t: at(ph.wipe + .45), sfx: 'note', label: 'after', opts: { pitch: 'A5', len: 0.7 } },
    { t: at(ph.a0 + .4), sfx: 'touch', label: 'run after' });
  if (L.P === 'B') hits.push({ t: at(ph.a0 + .6), sfx: 'success', label: 'it works' });
});
hits.push({ t: +(V0 + .45).toFixed(2), sfx: 'slap', label: 'verdict title' },
  { t: +(V0 + 1.2).toFixed(2), sfx: 'note', label: 'step 1', opts: { pitch: 'D5', len: 0.6 } },
  { t: +(V0 + 3.1).toFixed(2), sfx: 'note', label: 'step 2', opts: { pitch: 'A5', len: 0.7 } },
  { t: END0 + .2, sfx: 'flip', label: 'end sheet' }, { t: END0 + .75, sfx: 'note', label: 'keep it simple', opts: { pitch: 'F#5', len: 0.7 } },
  { t: +(DUR - 1.9).toFixed(2), sfx: 'motif', label: 'signature end' });
hits.sort((a, b) => a.t - b.t);
fs.writeFileSync(path.join(here, 'hits-short.json'), JSON.stringify(hits, null, 1));
console.log('short dur', DUR.toFixed(2), 'hits', hits.length);

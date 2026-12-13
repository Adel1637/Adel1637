// "How to make your first app the right way" — paper + before / after film. node film.mjs short|long
// Every frame is a pure function of t: window.setT(t). Writes <fmt>.html + hits-<fmt>.json + chapters-<fmt>.json.
import fs from 'fs';
import path from 'path';
import { BLUE, RED, LESSONS, CHECK, leaf } from './content.mjs';
import { baseCss, hookPieces9 } from './carousel.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const FMT = process.argv[2] === 'long' ? 'long' : 'short';
const L9 = FMT === 'short';

const F = L9
  ? { W: 1080, H: 1920, PX: 80, PY: 700, S: 1.4, LD: 14, H0: 2.6,
      ph: { ti: .1, pin: .6, chip: 1.2, b0: 1.4, ring: 3.9, rnote: 4.1, wipe: 7.6, a0: 8.4, gink: 8.9, gnote: 9.2, out: 13.2 } }
  : { W: 1920, H: 1080, PX: 1330, PY: 110, S: 1.06, LD: 31, H0: 2.8,
      ph: { ti: .1, pin: .5, chip: 1.1, b0: 1.4, ring: 5.2, rnote: 5.6, card1: 6.6, wipe: 14.0, a0: 14.8, gink: 16.2, gnote: 16.6, card2: 15.6, out: 30.0 } };
const { W, H, PX, PY, S } = F;
const OX = PX + 14, OY = PY + 14;
const LEND = F.H0 + LESSONS.length * F.LD;          // lessons end
const CHK0 = LEND, CHK1 = L9 ? LEND : LEND + 20;     // launch checklist (long only)
const END0 = CHK1, DUR = END0 + (L9 ? 4.6 : 6.5);

// layout of the text column and the notes column
const LY = L9
  ? { chip: [80, 140], s1: [80, 250], s2y: 385, s2x: (x) => x, fs: 92, fsLong: 84, ar: [80, 545, 44],
      cx: 730, cTop: 760, nW: 335, red: 960, blue: 880, arRed: 1250, arBlue: 1170, hand: 72, handAr: 58, extra: 1420 }
  : { chip: [110, 70], s1: [110, 150], s2y: 262, s2x: (x) => 110 + (x - 80) * 0.85, fs: 84, fsLong: 76, ar: [910, 384, 40],
      cx: 1040, cTop: 120, nW: 270, red: 230, blue: 230, arRed: 440, arBlue: 440, hand: 54, handAr: 44, extra: 600 };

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
`;
const sx = (x) => OX + x * S, sy = (y) => OY + y * S;

// ---------------- hook ----------------
const hook16 = `
  <div class="a paper strip" id="h0" style="left:90px;top:110px;transform:rotate(-2.5deg)">HOW TO MAKE</div>
  <div class="a paper strip" id="h1" style="left:170px;top:252px;transform:rotate(1.2deg)">YOUR FIRST</div>
  <div class="a paper strip blue" id="h2" style="left:90px;top:384px;font-size:230px;padding:4px 44px 24px;transform:rotate(-1.5deg)">APP?</div>
  <div class="a paper ar" id="h3" style="left:200px;top:720px;font-size:46px;padding:14px 32px 22px;transform:rotate(1.2deg)">كيف تصنع تطبيقك الأول؟</div>
  <div class="a icon" id="h4" style="left:1120px;top:120px;transform:rotate(-6deg);box-shadow:0 22px 34px rgba(0,0,0,.38)">${leaf}</div>
  <div class="a piece" id="h5" style="left:1180px;top:400px;width:620px;transform:rotate(2deg);padding:26px 30px"><div class="prow"><div class="pic"></div>Fern<div class="wbp" id="hW">Water</div></div></div>
  <div class="a piece" id="h6" style="left:1110px;top:640px;width:720px;transform:rotate(-1.5deg);padding:28px 30px 24px"><div class="ptabs"><div class="on"><i></i>Today</div><div><i></i>Plants</div><div><i></i>Settings</div></div></div>`;
const hookInk = L9
  ? `<path id="hU" d="M 150 760 C 380 742 640 768 890 748" stroke="#EAF4FF" stroke-width="7"/><path id="hA" d="M 560 1600 C 640 1560 700 1470 720 1290 M 696 1316 L 720 1286 L 742 1318" stroke="#EAF4FF" stroke-width="5"/>`
  : `<path id="hU" d="M 120 690 C 300 676 520 698 700 680" stroke="#EAF4FF" stroke-width="7"/><path id="hA" d="M 1080 930 C 1180 930 1300 900 1380 840 M 1350 838 L 1382 838 L 1372 868" stroke="#EAF4FF" stroke-width="5"/>`;
const hookNotes = L9
  ? `<div class="a hand" id="hN" style="left:330px;top:1580px;transform:rotate(-4deg)">the right way</div><div class="a handar" id="hNa" style="right:110px;top:1660px">بالطريقة الصحيحة</div>`
  : `<div class="a hand" id="hN" style="left:740px;top:880px;transform:rotate(-4deg)">the right way</div><div class="a handar" id="hNa" style="left:250px;top:880px">بالطريقة الصحيحة</div>`;
const hook = `<div class="scene" id="hook">${L9 ? hookPieces9(true) : hook16}
  <svg class="ink" width="${W}" height="${H}">${hookInk}</svg>${hookNotes}
  <div class="a touch" id="htouch" style="left:0;top:0"></div><div class="a ripple" id="hrip" style="left:0;top:0"></div></div>`;

// ---------------- lessons ----------------
const lessonHtml = (L) => {
  const P = L.P;
  const fs2 = L.t2.length > 13 ? LY.fsLong : LY.fs;
  let extra = '';
  if (P === 'B') extra = `<div class="a tagp" id="Bcnt" style="left:${LY.cx + 10}px;top:${LY.extra}px;font-size:40px;overflow:hidden;height:74px;padding:0 26px">
      <div id="Broll" style="display:flex;flex-direction:column">${['1 tap', '2 taps', '3 taps', '4 taps', '5 taps', '1 tap'].map((x, i) => `<span style="height:74px;line-height:74px;color:${i === 5 ? BLUE : RED}">${x}</span>`).join('')}</div></div>`;
  if (L.tags) extra = L.tags.map((x, k) => `<div class="a tagp" id="Dtag${k}" style="left:${LY.cx + 10 + (k % 2) * 30}px;top:${LY.extra + 96 * k}px;font-size:34px;color:${BLUE}">${x}</div>`).join('');
  if (L.build) extra = `<div class="a card" id="Ebuild" style="left:${LY.cx}px;top:${LY.extra}px;width:${L9 ? 320 : 280}px;padding:22px 26px">
      <div class="k" style="color:#6B7280;font-size:18px">BUILD IT WITH</div>${L.build.map((b) => `<div style="font-size:${L9 ? 27 : 23}px;font-weight:700;margin-top:10px">${b[0]}</div><div style="font-size:${L9 ? 21 : 18}px;color:#6B7280">${b[1]}</div>`).join('')}</div>`;
  const cards = L9 ? '' : `
    <div class="a card" id="${P}k1" style="left:110px;top:560px;width:860px"><div class="k" style="color:${RED}">BEGINNER MISTAKE · الخطأ الشائع</div><div class="e">${L.mistake[0]}</div><div class="r">${L.mistake[1]}</div></div>
    <div class="a card" id="${P}k2" style="left:110px;top:560px;width:860px"><div class="k" style="color:${BLUE}">DO THIS · افعل هذا</div><div class="e">${L.doit[0]}</div><div class="r">${L.doit[1]}</div></div>`;
  return `<div class="scene" id="${P}">
  <div class="a tagp mono" id="${P}chip" style="left:${LY.chip[0]}px;top:${LY.chip[1]}px;background:${BLUE};color:#fff;font-size:28px">${L.fix}</div>
  <div class="a paper strip" id="${P}s1" style="left:${LY.s1[0]}px;top:${LY.s1[1]}px;font-size:${LY.fs}px">${L.t1}</div>
  <div class="a paper strip" id="${P}s2" style="left:${LY.s2x(L.s2x)}px;top:${LY.s2y}px;font-size:${fs2}px">${L.t2}</div>
  <div class="a paper ar" id="${P}s3" style="right:${L9 ? 80 : LY.ar[0]}px;top:${LY.ar[1]}px;font-size:${LY.ar[2]}px;padding:14px 30px 22px">${L.ar}</div>
  ${cards}
  <div class="a" id="${P}ph" style="left:0;top:0;width:${W}px;height:${H}px">
    <div class="ph-wrap"><div class="ph-in">
      <div id="${P}B" style="position:absolute;inset:0;z-index:0">${L.before(P)}</div>
      <div id="${P}A" style="position:absolute;inset:0;z-index:1">${L.after(P)}</div>
      <div id="${P}bar" style="position:absolute;z-index:2;top:0;bottom:0;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.35)"></div>
    </div></div></div>
  <div class="a chip bad" id="${P}bad" style="left:${LY.cx}px;top:${LY.cTop}px">BEFORE <span class="ar" style="font-size:30px">قبل</span></div>
  <div class="a chip good" id="${P}good" style="left:${LY.cx}px;top:${LY.cTop}px">AFTER <span class="ar" style="font-size:30px">بعد</span></div>
  <div class="a nhand red" id="${P}nb" style="left:${LY.cx - 6}px;top:${LY.red}px">${L.bad[0]}</div>
  <div class="a nar red" id="${P}nba" style="left:${LY.cx - 26}px;top:${LY.arRed}px">${L.bad[1]}</div>
  <div class="a nhand" id="${P}ng" style="left:${LY.cx - 6}px;top:${LY.blue}px">${L.good[0]}</div>
  <div class="a nar" id="${P}nga" style="left:${LY.cx - 26}px;top:${LY.arBlue}px">${L.good[1]}</div>
  ${extra}
  <div class="a touch" id="${P}touch" style="left:0;top:0"></div><div class="a ripple" id="${P}rip" style="left:0;top:0"></div>
</div>`;
};

// ---------------- checklist (long) + end ----------------
const chk = L9 ? '' : `<div class="scene" id="chk"><div class="a piece" id="chkP" style="left:230px;top:90px;width:1460px;height:900px;padding:56px 70px">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="mono" style="font-size:30px;color:#6B7280">LAUNCH CHECKLIST</div><div class="ar" style="font-size:38px;color:#374151">قائمة التحقق قبل الإطلاق</div></div>
  ${CHECK.map((c, i) => `<div style="position:relative;display:flex;align-items:center;gap:34px;margin-top:${i ? 34 : 50}px;height:110px;border-bottom:2px solid #EEF0F2">
    <div style="width:64px;height:64px;border:4px solid #C9CED6;border-radius:14px;flex:none;position:relative"><svg class="ink" width="90" height="90" style="left:-10px;top:-18px"><path id="ck${i}" d="M 16 50 L 38 72 L 86 14" stroke="${BLUE}" stroke-width="9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>
    <div style="font-size:42px;font-weight:700">${c[0]}</div><div class="ar" style="margin-left:auto;font-size:32px;color:#374151">${c[1]}</div></div>`).join('')}
</div></div>`;
const end = L9
  ? `<div class="a end" id="end" style="left:0;top:0;width:${W}px;height:${H}px"><div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px">
  <div class="a" id="e1" style="position:relative;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1">Keep it<br>simple.</div>
  <div class="a ar" id="e2" style="position:relative;font-size:84px;margin-top:40px;text-align:right">اجعلها بسيطة.</div>
  <div class="a" id="e3" style="position:relative;margin-top:180px;font-size:54px;font-weight:600">Follow for more UI/UX tutorials</div>
  <div class="a ar" id="e4" style="position:relative;margin-top:18px;font-size:50px;text-align:right">تابعني لمزيد من دروس UI/UX</div></div></div>`
  : `<div class="a end" id="end" style="left:0;top:0;width:${W}px;height:${H}px">
  <div class="a" id="e1" style="left:150px;top:250px;font-size:170px;font-weight:700;letter-spacing:-5px;line-height:1">Keep it<br>simple.</div>
  <div class="a ar" id="e2" style="left:150px;top:640px;font-size:84px">اجعلها بسيطة.</div>
  <div class="a" id="e3" style="left:1120px;top:420px;font-size:52px;font-weight:600;width:680px">Follow for more UI/UX tutorials</div>
  <div class="a ar" id="e4" style="left:1120px;top:590px;width:680px;font-size:48px;text-align:right">تابعني لمزيد من دروس UI/UX</div></div>`;

// ---------------- page script ----------------
const T0 = LESSONS.map((_, i) => F.H0 + i * F.LD);
const js = `
const W=${W},H=${H},OX=${OX},OY=${OY},S=${S},LD=${F.LD},PH=${JSON.stringify(F.ph)},T0=${JSON.stringify(T0)},L9=${L9};
const CHK0=${CHK0},CHK1=${CHK1},END0=${END0},HF=${F.H0 - .55},HT=1.3;
const sx=x=>OX+x*S, sy=y=>OY+y*S, EX=[OX+390*S*.75,H+80];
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
const tapsIn=(u,a,b,n,lead=.2)=>Array.from({length:n},(_,j)=>a+lead+j*((b-a-lead*2)/Math.max(1,n-1)));
function watered(id,on,big){const e=$(id);if(!e)return;e.textContent=on?'✓ Watered':'Water';e.className='wb'+(on?' fill':'');}

// ---------- hook ----------
const HOOKP=[['h0',-2.5],['h1',1.2],['h2',-1.5],['h3',1.2],['h4',-6],['h5',2],['h6',-1.5],['hN',-4],['hNa',0]];
function hookAt(t){
  show('hook',t<HF+.8);if(t>=HF+.8)return;
  const cam=1+0.035*eo(P(t,0,HF));$('hook').style.transform='scale('+cam+')';
  HOOKP.forEach(([id,b],i)=>{const dir=i%2?1:-1;if(t<HF){const w=sway(t,i);let s=1;if(id==='h5'){const d=t-HT;if(d>-.1&&d<.25)s=.96+.04*Math.abs(d<0?d/.1:d/.25);}T(id,{y:w.y,r:b+w.r,s});}else fly(id,t,HF+.035*i,b,i,dir*(W*.65+90*i),-200-60*i);});
  draw('hU',1);draw('hA',1);const out=1-P(t,HF,HF+.35);$('hU').style.opacity=out;$('hA').style.opacity=out;
  const on=t>HT+.02,w=$('hW');w.textContent=on?'✓ Watered':'Water';w.style.background=on?'${BLUE}':'transparent';w.style.color=on?'#fff':'${BLUE}';
  touch('h',t,[[HT-.4,W*.8,H+60,0],[HT,${L9 ? 830 : 1640},${L9 ? 1140 : 480},1],[HT+.5,W*.85,H+80,0]]);
}

// ---------- lesson engine ----------
function phoneIO(P0,u){const pi=spr(u-PH.pin,7,11);const po=ei(P(u,PH.out+.05,PH.out+.6));T(P0+'ph',{y:H*.85*(1-pi)+H*1.25*po,r:4*(1-pi),op:u<PH.pin?0:1});}
function titles(P0,u){const L=[[P0+'chip',-3],[P0+'s1',-1.5],[P0+'s2',1.5],[P0+'s3',-1]];
  L.forEach(([id,base],i)=>{if(u<PH.out)drop(id,u,PH.ti+.14*i,base,i);else lift(id,u,PH.out+.04*i,base,i);});}
function chips(P0,u){const sw=PH.wipe+.4,pb=spr(u-PH.chip,9,14),pg=spr(u-sw,9,14),out=1-P(u,PH.out,PH.out+.3);
  T(P0+'bad',{s:u<sw?pb:Math.max(0,1-P(u,sw-.15,sw)),op:u<PH.chip?0:out});T(P0+'good',{s:pg,op:u<sw?0:out});}
function wipe(P0,u){const wp=eio(P(u,PH.wipe,PH.wipe+.8)),bx=wp*390;$(P0+'A').style.clipPath='inset(0 '+(390-bx)+'px 0 0)';$(P0+'bar').style.left=bx+'px';$(P0+'bar').style.opacity=u>PH.wipe-.05&&u<PH.wipe+.85?1:0;}
function notes(P0,u){
  draw(P0+'bi',P(u,PH.ring,PH.ring+.5));reveal(P0+'nb',P(u,PH.rnote,PH.rnote+.6));reveal(P0+'nba',P(u,PH.rnote+.35,PH.rnote+.95),true);
  const oq=1-P(u,PH.wipe-.1,PH.wipe+.2);[P0+'nb',P0+'nba'].forEach(id=>{$(id).style.opacity=oq;});
  draw(P0+'gi',P(u,PH.gink,PH.gink+.5));reveal(P0+'ng',P(u,PH.gnote,PH.gnote+.6));reveal(P0+'nga',P(u,PH.gnote+.4,PH.gnote+1.0),true);
  const og=1-P(u,PH.out,PH.out+.3);[P0+'ng',P0+'nga'].forEach(id=>{$(id).style.opacity=og;});
  if(!L9){const c1=spr(u-PH.card1,8,12),c1o=ei(P(u,PH.card2-.3,PH.card2+.2)),w=sway(u,5,.5);
    T(P0+'k1',{x:-1200*c1o,y:500*(1-c1)+w.y,r:-1+w.r+3*(1-c1),op:u<PH.card1?0:1});
    const c2=spr(u-PH.card2,8,12),c2o=ei(P(u,PH.out,PH.out+.5));T(P0+'k2',{y:500*(1-c2)-1100*c2o+w.y,r:1+w.r-3*(1-c2),op:u<PH.card2?0:1});}
}
// per-lesson life: B window [b0,ring], A window [a0,out]
const LIFE={
 A(u){for(let i=0;i<9;i++){const a=PH.b0+.1*i;const p=spr(u-a,9,14);T('At'+i,{s:u<a?0:p,op:u<a?0:1});}
   for(let k=0;k<3;k++){const a=PH.wipe+.1+.15*k;const p=spr(u-a,8,12);T('Ar'+k,{x:60*(1-p),op:C((u-a)/.25)});}
   const ta=PH.a0+1.2;watered('Aw0',u>ta+.02);
   touch('A',u,[[ta-.45,EX[0],EX[1],0],[ta,sx(334),sy(214),1],[ta+.45,EX[0],EX[1],0]]);},
 B(u){const tp=tapsIn(u,PH.b0,PH.ring+.05,5,.25);const XY=[[37,77],[120,237],[100,179],[105,371],[195,549]];
   for(let m=1;m<5;m++){const a=tp[m-1]+.03;show('Bs'+m,u>=a);T('Bs'+m,{x:390*(1-eo(P(u,a,a+.28)))});}
   $('Bwn').textContent=u>tp[4]+.02?'✓ Watered':'Water now';
   const ta=PH.a0+.9;watered('Bw0',u>ta+.02);
   const path=[[tp[0]-.4,EX[0],EX[1],0]].concat(tp.map((x,j)=>[x,sx(XY[j][0]),sy(XY[j][1]),1])).concat([[tp[4]+.4,EX[0],EX[1],0]]);
   if(u<PH.wipe)touch('B',u,path);else touch('B',u,[[ta-.45,EX[0],EX[1],0],[ta,sx(334),sy(214),1],[ta+.45,EX[0],EX[1],0]]);
   let n=0;tp.forEach(x=>{if(u>=x)n++;});let k=n-1;if(u>ta)k=5;
   const cin=spr(u-tp[0],9,14),w=sway(u,3);T('Bcnt',{s:u<tp[0]?0:cin,r:-3+w.r,op:u<PH.out?1:1-P(u,PH.out,PH.out+.3)});
   $('Broll').style.transform='translateY('+(-74*Math.max(0,k))+'px)';},
 C(u){T('Cc1',{y:Math.sin(u*1.3)*14});T('Cc2',{y:Math.cos(u*1.1)*12});
   const tb=PH.b0+(PH.ring-PH.b0)*.55;touch('C',u,[[tb-.6,EX[0],EX[1],0],[tb,sx(340),sy(79),1],[tb+.5,EX[0],EX[1],0]]);
   if(u>PH.wipe){for(let i=0;i<6;i++){const a=PH.wipe+.1+.14*i;const p=spr(u-a,9,14);T('Cg'+i,{s:u<a?.6:.6+.4*p,op:C((u-a)/.2)});}
     const ta=PH.a0+1.35;touch('C',u,[[ta-.45,EX[0],EX[1],0],[ta,sx(195),sy(669),1],[ta+.45,EX[0],EX[1],0]]);
     $('Cg4').style.background=u>ta?'${BLUE}':'#9CA3AF';}},
 D(u){const sp=PH.b0+(PH.ring-PH.b0)*.6;$('Dspin').style.transform='rotate('+(u*540)+'deg)';$('Dspin').style.opacity=u<sp?1:0;$('Dnod').style.opacity=P(u,sp,sp+.3);
   ['Dpot','Det','Des','Deb'].forEach((id,i)=>{const a=PH.wipe+.15+.15*i;const p=spr(u-a,9,14);T(id,{s:u<a?.7:.7+.3*p,op:C((u-a)/.2)});});
   const ta=PH.a0+1.4;touch('D',u,[[ta-.45,EX[0],EX[1],0],[ta,sx(195),sy(499),1],[ta+.45,EX[0],EX[1],0]]);
   for(let k=0;k<3;k++){const a=PH.gnote+.5+.25*k;const p=spr(u-a,9,14),w=sway(u,k);T('Dtag'+k,{s:u<a?0:p,r:[-4,3,-2][k]+w.r,op:u<PH.out?1:1-P(u,PH.out,PH.out+.3)});}},
 E(u){const tb=PH.b0+(PH.ring-PH.b0)*.45;touch('E',u,[[tb-.5,EX[0],EX[1],0],[tb,sx(326),sy(150),1],[tb+.5,EX[0],EX[1],0]]);
   const ta=PH.a0+1.1;watered('Ew0',u>ta+.02);if(u>PH.wipe)touch('E',u,[[ta-.45,EX[0],EX[1],0],[ta,sx(322),sy(236),1],[ta+.45,EX[0],EX[1],0]]);
   const a=PH.gnote+.6,p=spr(u-a,8,12),w=sway(u,2);T('Ebuild',{y:300*(1-p)+w.y,r:-2+w.r,op:u<a?0:(u<PH.out?1:1-P(u,PH.out,PH.out+.3))});},
};
const IDS=${JSON.stringify(LESSONS.map((L) => L.P))};
function lessonAt(t){IDS.forEach((P0,i)=>{const u=t-T0[i];const on=u>-.1&&u<LD+.05;show(P0,on);if(!on)return;
  titles(P0,u);phoneIO(P0,u);chips(P0,u);wipe(P0,u);notes(P0,u);LIFE[P0](u);});}
function chkAt(t){if(L9)return;const on=t>CHK0-.1&&t<END0+.8;show('chk',on);if(!on)return;
  const p=spr(t-CHK0-.1,7,10),w=sway(t,1,.4);T('chkP',{y:1200*(1-p)+w.y,r:-1+w.r+5*(1-p)});
  for(let i=0;i<5;i++)draw('ck'+i,P(t,CHK0+2.2+i*3.0,CHK0+2.6+i*3.0));}
function endAt(t){show('end',t>END0-.05);if(t<=END0-.05)return;
  const p=spr(t-END0,7,10);T('end',{y:H*1.02*(1-p),r:6*(1-p)});
  [['e1',.65],['e2',.95],['e3',1.45],['e4',1.65]].forEach(([id,a])=>{const q=spr(t-END0-a,9,14);T(id,{y:60*(1-q),op:C((t-END0-a)/.25)});});}
window.setT=function(t){hookAt(t);lessonAt(t);chkAt(t);endAt(t);};
document.fonts.ready.then(()=>{window.setT(0);window.ready=true;});
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s" id="poster">${hook}${LESSONS.map(lessonHtml).join('')}${chk}${end}<div class="grain"></div></div><script>${js}</script></body></html>`;
fs.writeFileSync(path.join(here, `${FMT}.html`), html);

// ---------------- sounds ----------------
const ph = F.ph, hits = [
  { t: 0.05, sfx: 'motif', label: 'signature' },
  { t: 1.3, sfx: 'touch', label: 'hook tap' }, { t: 1.33, sfx: 'success', label: 'watered' },
  { t: +(F.H0 - .4).toFixed(2), sfx: 'rustle', label: 'paper blown', opts: { len: 0.7 } },
];
LESSONS.forEach((L, i) => {
  const t0 = T0[i], at = (x) => +(t0 + x).toFixed(3);
  hits.push({ t: at(ph.ti + .35), sfx: 'slap', label: L.P + ' title' },
    { t: at(ph.rnote), sfx: 'nope', label: 'mistake' }, { t: at(ph.wipe + .45), sfx: 'note', label: 'after', opts: { pitch: 'A5', len: 0.7 } });
  if (!L9) hits.push({ t: at(ph.card1 + .2), sfx: 'flip', label: 'card mistake' }, { t: at(ph.card2 + .2), sfx: 'flip', label: 'card do' });
  const B0 = ph.b0, R0 = ph.ring, A0 = ph.a0;
  if (L.P === 'A') hits.push({ t: at(A0 + 1.2), sfx: 'touch', label: 'tap water' }, { t: at(A0 + 1.23), sfx: 'success', label: 'watered' });
  if (L.P === 'B') { const tp = Array.from({ length: 5 }, (_, j) => B0 + .25 + j * ((R0 + .05 - B0 - .5) / 4)); tp.forEach((x, j) => hits.push({ t: at(x), sfx: 'touch', label: 'tap ' + (j + 1) }));
    hits.push({ t: at(A0 + .9), sfx: 'touch', label: 'one tap' }, { t: at(A0 + .93), sfx: 'success', label: 'watered' }); }
  if (L.P === 'C') hits.push({ t: at(B0 + (R0 - B0) * .55), sfx: 'touch', label: 'reach' }, { t: at(A0 + 1.35), sfx: 'touch', label: 'tap bottom' });
  if (L.P === 'D') hits.push({ t: at(A0 + 1.4), sfx: 'touch', label: 'add plant' });
  if (L.P === 'E') hits.push({ t: at(B0 + (R0 - B0) * .45), sfx: 'touch', label: 'miss' }, { t: at(A0 + 1.1), sfx: 'touch', label: 'big tap' }, { t: at(A0 + 1.13), sfx: 'success', label: 'watered' });
});
if (!L9) { hits.push({ t: CHK0 + .3, sfx: 'flip', label: 'checklist' }); for (let i = 0; i < 5; i++) hits.push({ t: +(CHK0 + 2.3 + i * 3).toFixed(2), sfx: 'note', label: 'check ' + (i + 1), opts: { pitch: ['D5', 'E5', 'F#5', 'A5', 'B5'][i], len: 0.6 } }); }
hits.push({ t: END0 + .2, sfx: 'flip', label: 'end sheet' }, { t: END0 + .75, sfx: 'note', label: 'keep it simple', opts: { pitch: 'F#5', len: 0.7 } }, { t: +(DUR - 1.9).toFixed(2), sfx: 'motif', label: 'signature end' });
hits.sort((a, b) => a.t - b.t);
fs.writeFileSync(path.join(here, `hits-${FMT}.json`), JSON.stringify(hits, null, 1));
const chapters = LESSONS.map((L, i) => [i === 0 ? 0 : T0[i], L.chapter]);
if (!L9) chapters.push([CHK0, 'Launch checklist · قائمة الإطلاق']);
fs.writeFileSync(path.join(here, `chapters-${FMT}.json`), JSON.stringify(chapters));
console.log(FMT, 'dur', DUR.toFixed(2), 'hits', hits.length);

// "Which language should you learn first?" — paper + before / after film. node film.mjs short|long
// Every frame is a pure function of t: window.setT(t). Writes <fmt>.html + hits-<fmt>.json + chapters-<fmt>.json.
import fs from 'fs';
import path from 'path';
import { BLUE, RED, LESSONS, RECAP, RULE, TAGS } from './content.mjs';
import { baseCss, hookPieces9, hookInk9, hookNotes9, codeHtml } from './slides.mjs';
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
const CHK0 = LEND, CHK1 = L9 ? LEND : LEND + 20;     // recap sheet (long only)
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
const TAG16 = [[1130, 110, -6], [1420, 90, 4], [1720, 250, 5], [1130, 720, -3], [1390, 740, 4], [1690, 720, -5]];
const hook16 = `
  <div class="a paper strip" id="h0" style="left:80px;top:100px;font-size:100px;transform:rotate(-2.5deg)">WHICH LANGUAGE</div>
  <div class="a paper strip" id="h1" style="left:150px;top:236px;font-size:84px;transform:rotate(1.2deg)">SHOULD YOU LEARN</div>
  <div class="a paper strip blue" id="h2" style="left:80px;top:352px;font-size:220px;padding:4px 44px 24px;transform:rotate(-1.5deg)">FIRST?</div>
  <div class="a paper ar" id="h3" style="left:170px;top:690px;font-size:44px;padding:14px 32px 22px;transform:rotate(1.2deg)">أي لغة برمجة تتعلمها أولًا؟</div>
  <div class="a piece" id="h4" style="left:1110px;top:330px;width:680px;transform:rotate(1.5deg);padding:26px 30px">
    <div style="display:flex;align-items:center"><div class="codep" style="font-size:40px"><div class="hd">MAIN.PY</div>print("Hello")</div><div class="run" id="hW" style="margin-left:auto">▶ Run</div></div>
    <div class="out" id="hO" style="opacity:0">Hello</div></div>
  ${TAGS.map((t, k) => `<div class="a tagp ltag" id="ht${k}" style="left:${TAG16[k][0]}px;top:${TAG16[k][1]}px;transform:rotate(${TAG16[k][2]}deg)">${t}</div>`).join('')}`;
const hookInk = L9 ? hookInk9
  : `<path id="hU" d="M 100 640 C 300 626 520 648 720 630" stroke="#EAF4FF" stroke-width="7"/><path id="hA" d="M 1290 930 C 1360 930 1420 900 1450 850 M 1424 858 L 1452 846 L 1462 878" stroke="#EAF4FF" stroke-width="5"/>`;
const hookNotes = L9 ? hookNotes9(true)
  : `<div class="a hand" id="hN" style="left:780px;top:880px;transform:rotate(-4deg)">it depends on your goal</div><div class="a handar" id="hNa" style="left:200px;top:870px">الجواب: حسب هدفك</div>`;
const hook = `<div class="scene" id="hook">${L9 ? hookPieces9(true) : hook16}
  <svg class="ink" width="${W}" height="${H}">${hookInk}</svg>${hookNotes}
  <div class="a touch" id="htouch" style="left:0;top:0"></div><div class="a ripple" id="hrip" style="left:0;top:0"></div></div>`;

// ---------------- lessons ----------------
const lessonHtml = (L) => {
  const P = L.P;
  const fs2 = L.t2.length > 13 ? LY.fsLong : LY.fs;
  const extra = `<div class="a piece" id="${P}cd" style="left:${LY.cx - 10}px;top:${LY.extra}px;padding:18px 22px;border-radius:16px">${codeHtml(L, L9 ? 26 : 20)}</div>`;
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
const chk = L9 ? '' : `<div class="scene" id="chk"><div class="a piece" id="chkP" style="left:200px;top:70px;width:1520px;height:940px;padding:50px 70px">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="mono" style="font-size:30px;color:#6B7280">YOUR FIRST LANGUAGE · BY GOAL</div><div class="ar" style="font-size:38px;color:#374151">لغتك الأولى حسب هدفك</div></div>
  ${RECAP.map((r, i) => `<div style="display:flex;align-items:center;gap:30px;margin-top:${i ? 12 : 30}px;height:112px;border-bottom:2px solid #EEF0F2">
    <div style="width:60px;height:60px;border:4px solid #C9CED6;border-radius:14px;flex:none;position:relative"><svg class="ink" width="90" height="90" style="left:-10px;top:-18px"><path id="ck${i}" d="M 16 50 L 38 72 L 86 14" stroke="${BLUE}" stroke-width="9" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>
    <div style="flex:1"><div style="font-size:38px;font-weight:700;white-space:nowrap">${r[0]} <span style="color:${BLUE}">→ ${r[1]}</span></div><div class="ar" style="font-size:27px;color:#374151;white-space:nowrap;text-align:right;margin-top:-4px">${r[2]} ← ${r[3]}</div></div></div>`).join('')}
  <div id="rule" style="margin-top:34px;display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:44px;font-weight:700">${RULE[0]}</div><div class="ar" style="font-size:36px">${RULE[1]}</div></div>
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
const press=(t,taps)=>{let s=1;taps.forEach(x=>{const d=t-x;if(d>-.08&&d<.25)s=Math.min(s,.9+.1*Math.abs(d<0?d/.08:d/.25));});return s;};
const tapPath=(taps,x,y)=>taps.flatMap((q,j)=>[[q-.45,EX[0],EX[1],0],[q,x,y,1],[q+.45,EX[0],EX[1],0]]).filter((q,j,a)=>true);

// ---------- hook ----------
const TG=${JSON.stringify(L9 ? [-6, 4, 5, -3, 4, -5] : [-6, 4, 5, -3, 4, -5])};
const HOOKP=[['h0',-2.5],['h1',1.2],['h2',-1.5],['h3',1.2],['h4',1.5]].concat(TG.map((r,k)=>['ht'+k,r])).concat([['hN',-4],['hNa',0]]);
function hookAt(t){
  show('hook',t<HF+.8);if(t>=HF+.8)return;
  const cam=1+0.035*eo(P(t,0,HF));$('hook').style.transform='scale('+cam+')';
  HOOKP.forEach(([id,b],i)=>{const dir=i%2?1:-1;if(t<HF){const w=sway(t,i);let s=1;if(id==='h4'){const d=t-HT;if(d>-.1&&d<.25)s=.96+.04*Math.abs(d<0?d/.1:d/.25);}T(id,{y:w.y,r:b+w.r,s});}else fly(id,t,HF+.035*i,b,i,dir*(W*.65+90*i),-200-60*i);});
  draw('hU',1);draw('hA',1);const out=1-P(t,HF,HF+.35);$('hU').style.opacity=out;$('hA').style.opacity=out;
  const po=spr(t-HT-.05,9,14);T('hO',{y:-16*(1-po),op:t<HT+.05?0:C((t-HT-.05)/.15)});T('hW',{s:press(t,[HT])});
  const r=$('hW').getBoundingClientRect();touch('h',t,[[HT-.4,W*.8,H+60,0],[HT,r.left+r.width/2,r.top+r.height/2,1],[HT+.5,W*.85,H+80,0]]);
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
const pop=(id,u,a,from=.7)=>{const p=spr(u-a,9,14);T(id,{s:u<a?from:from+(1-from)*p,op:C((u-a)/.2)});};
const outOp=u=>u<PH.out?1:1-P(u,PH.out,PH.out+.3);
function code(P0,u){const a=PH.wipe+.7,p=spr(u-a,8,12),w=sway(u,2);T(P0+'cd',{y:300*(1-p)+w.y,r:-1.5+w.r,op:u<a?0:outOp(u)});}
const LIFE={
 A(u){for(let i=0;i<5;i++){const a=PH.b0+.35*i;T('Ar'+i,{y:10*(1-eo(P(u,a,a+.25))),op:C((u-a)/.15)});}
   const ta=PH.a0+1.3;for(let i=0;i<5;i++)pop('Ae'+i,u,PH.wipe+.1+.14*i);
   if(u>PH.wipe+.7)T('Ae4',{s:press(u,[ta])});
   touch('A',u,tapPath([ta],sx(195),sy(549)));code('A',u);},
 B(u){const tb=[PH.b0+.7,PH.b0+1.6],ta=PH.a0+.3;T('Bbb',{s:press(u,tb)});T('Bab',{s:press(u,[ta])});
   const pn=spr(u-ta-.05,9,14);T('Bnw',{y:-24*(1-pn),op:u<ta+.05?0:C((u-ta-.05)/.2)});
   const e=$('Bin');e.textContent=u>ta+.05?'New task':'Water the plants';e.style.color=u>ta+.05?'#9CA3AF':'#111';
   if(u<PH.wipe)touch('B',u,[[tb[0]-.45,EX[0],EX[1],0],[tb[0],sx(328),sy(376),1],[tb[1],sx(328),sy(376),1],[tb[1]+.45,EX[0],EX[1],0]]);
   else touch('B',u,tapPath([ta],sx(328),sy(376)));code('B',u);},
 C(u){const tb=[PH.b0+.8,PH.b0+1.7],ta=PH.a0+1.2;
   ['Ce0','Ce1','Cl0','Cl1','Cl2','Ce2','Ce3'].forEach((id,i)=>pop(id,u,PH.wipe+.1+.12*i,.8));
   $('Cl1').style.background=u>ta+.03&&u<ta+1.4?'#EAF4FF':'transparent';
   if(u<PH.wipe)touch('C',u,[[tb[0]-.45,EX[0],EX[1],0],[tb[0],sx(206),sy(114),1],[tb[1],sx(236),sy(120),1],[tb[1]+.45,EX[0],EX[1],0]]);
   else touch('C',u,tapPath([ta],sx(195),sy(282)));code('C',u);},
 D(u){for(let i=0;i<7;i++){const a=PH.b0+.18*i;T('Dr'+i,{x:30*(1-eo(P(u,a,a+.3))),op:C((u-a)/.2)});}
   for(let i=0;i<7;i++){const a=PH.wipe+.2+.1*i,p=spr(u-a,7,10);$('Db'+i).style.transform='scaleY('+(u<a?0:Math.max(0,p))+')';}
   T('Dhl',{op:C((u-PH.wipe-1.1)/.3)});code('D',u);},
 E(u){const tb=[PH.b0+.8,PH.b0+1.7];T('Ebjb',{s:press(u,tb)});
   const tt=Math.max(0,u-PH.a0),per=2.556,box=400-((tt*180+70)%460)-250;T('Eabox',{x:box});
   const js=[];for(let k=0;k<8;k++){const q=PH.a0+.78+k*per;if(q<PH.out-.6)js.push(q);}
   let y=0;js.forEach(q=>{const p=(u-q)/1.0;if(p>0&&p<1)y=-170*Math.sin(Math.PI*p);});T('Each',{y});T('Eajb',{s:press(u,js)});
   let sc=0;for(let k=0;k<8;k++)if(tt>1.62+k*per)sc++;$('Easc').textContent=sc;
   if(u<PH.wipe)touch('E',u,[[tb[0]-.45,EX[0],EX[1],0],[tb[0],sx(322),sy(702),1],[tb[1],sx(322),sy(702),1],[tb[1]+.45,EX[0],EX[1],0]]);
   else touch('E',u,tapPath(js,sx(322),sy(702)));code('E',u);},
};
const IDS=${JSON.stringify(LESSONS.map((L) => L.P))};
function lessonAt(t){IDS.forEach((P0,i)=>{const u=t-T0[i];const on=u>-.1&&u<LD+.05;show(P0,on);if(!on)return;
  titles(P0,u);phoneIO(P0,u);chips(P0,u);wipe(P0,u);notes(P0,u);LIFE[P0](u);});}
function chkAt(t){if(L9)return;const on=t>CHK0-.1&&t<END0+.8;show('chk',on);if(!on)return;
  const p=spr(t-CHK0-.1,7,10),w=sway(t,1,.4);T('chkP',{y:1200*(1-p)+w.y,r:-1+w.r+5*(1-p)});
  for(let i=0;i<5;i++)draw('ck'+i,P(t,CHK0+2.2+i*2.6,CHK0+2.6+i*2.6));T('rule',{op:C((t-CHK0-15.5)/.4)});}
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
  { t: 1.3, sfx: 'touch', label: 'hook run' }, { t: 1.36, sfx: 'note', label: 'hello', opts: { pitch: 'A5', len: 0.6 } },
  { t: +(F.H0 - .4).toFixed(2), sfx: 'rustle', label: 'paper blown', opts: { len: 0.7 } },
];
LESSONS.forEach((L, i) => {
  const t0 = T0[i], at = (x) => +(t0 + x).toFixed(3);
  hits.push({ t: at(ph.ti + .35), sfx: 'slap', label: L.P + ' title' },
    { t: at(ph.rnote), sfx: 'nope', label: 'mistake' }, { t: at(ph.wipe + .45), sfx: 'note', label: 'after', opts: { pitch: 'A5', len: 0.7 } });
  if (!L9) hits.push({ t: at(ph.card1 + .2), sfx: 'flip', label: 'card mistake' }, { t: at(ph.card2 + .2), sfx: 'flip', label: 'card do' });
  const B0 = ph.b0, A0 = ph.a0;
  if (L.P === 'A') hits.push({ t: at(A0 + 1.3), sfx: 'touch', label: 'order' });
  if (L.P === 'B') hits.push({ t: at(B0 + .7), sfx: 'touch', label: 'add 1' }, { t: at(B0 + 1.6), sfx: 'touch', label: 'add 2' }, { t: at(A0 + .3), sfx: 'touch', label: 'add works' }, { t: at(A0 + .36), sfx: 'success', label: 'added' });
  if (L.P === 'C') hits.push({ t: at(B0 + .8), sfx: 'touch', label: 'tiny 1' }, { t: at(B0 + 1.7), sfx: 'touch', label: 'tiny 2' }, { t: at(A0 + 1.2), sfx: 'touch', label: 'row' });
  if (L.P === 'D') hits.push({ t: at(ph.wipe + 1.2), sfx: 'success', label: 'chart' });
  if (L.P === 'E') hits.push({ t: at(B0 + .8), sfx: 'touch', label: 'jump 1' }, { t: at(B0 + 1.7), sfx: 'touch', label: 'jump 2' }, { t: at(A0 + .78), sfx: 'touch', label: 'jump works' }, { t: at(A0 + 1.62), sfx: 'success', label: 'score' });
});
if (!L9) { hits.push({ t: CHK0 + .3, sfx: 'flip', label: 'recap' }); for (let i = 0; i < 5; i++) hits.push({ t: +(CHK0 + 2.3 + i * 2.6).toFixed(2), sfx: 'note', label: 'goal ' + (i + 1), opts: { pitch: ['D5', 'E5', 'F#5', 'A5', 'B5'][i], len: 0.6 } }); }
hits.push({ t: END0 + .2, sfx: 'flip', label: 'end sheet' }, { t: END0 + .75, sfx: 'note', label: 'keep it simple', opts: { pitch: 'F#5', len: 0.7 } }, { t: +(DUR - 1.9).toFixed(2), sfx: 'motif', label: 'signature end' });
hits.sort((a, b) => a.t - b.t);
fs.writeFileSync(path.join(here, `hits-${FMT}.json`), JSON.stringify(hits, null, 1));
const chapters = LESSONS.map((L, i) => [i === 0 ? 0 : T0[i], L.chapter]);
if (!L9) chapters.push([CHK0, 'Recap by goal · الخلاصة حسب الهدف']);
fs.writeFileSync(path.join(here, `chapters-${FMT}.json`), JSON.stringify(chapters));
console.log(FMT, 'dur', DUR.toFixed(2), 'hits', hits.length);

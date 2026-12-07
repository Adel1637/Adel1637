// Style test B + C: paper-cut hook, then each lesson as BEFORE / AFTER. 9:16, ~22.5 s, heavy animation.
// Every frame is a pure function of t: window.setT(t). Hits for shared/sfx-ag.mjs -> hits.json.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const BLUE = '#0D99FF';
export const DUR = 22.5;
const S = 1.518, OX = 94, OY = 734; // phone screen origin + scale on the page (phone w 620 at left 80, top 720)

const css = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-700-normal.woff2);font-weight:700;unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:Ar;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700;unicode-range:U+0000-024F}
@font-face{font-family:Hand;src:url(${NM}/caveat/files/caveat-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:HandAr;src:url(${NM}/aref-ruqaa/files/aref-ruqaa-arabic-700-normal.woff2);font-weight:700}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#111}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Plex;background:#252E38;color:#fff}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;z-index:50;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.scene{position:absolute;inset:0}
.a{position:absolute;transform-origin:50% 50%;will-change:transform}
.ar{font-family:Ar;font-weight:700;direction:rtl}
.mono{font-family:Mono;font-weight:600;letter-spacing:2px}
.paper{background:#FBFBFA;color:#111;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.25)}
.strip{padding:10px 34px 16px;font-size:110px;font-weight:700;letter-spacing:-3px;line-height:1;white-space:nowrap}
.strip.blue{background:${BLUE};color:#fff}
.piece{background:#FBFBFA;border-radius:22px;box-shadow:0 2px 0 rgba(0,0,0,.08),0 22px 34px rgba(0,0,0,.38),0 4px 8px rgba(0,0,0,.25);padding:30px 36px;color:#111}
.piece .pl{font-size:30px;font-weight:600;color:#374151;margin-bottom:14px}
.piece .pi{height:96px;border:2.5px solid #C9CED6;border-radius:16px;display:flex;align-items:center;padding:0 28px;font-size:36px}
.tagp{background:#FBFBFA;color:#111;font-size:34px;font-weight:700;padding:14px 26px;border-radius:8px;box-shadow:0 14px 24px rgba(0,0,0,.35);white-space:nowrap}
.hand{font-family:Hand;font-weight:700;color:#EAF4FF;font-size:60px;line-height:1.02}
.hand.red{color:#FF9EA1}
.handar{font-family:HandAr;font-weight:700;color:#EAF4FF;font-size:60px;direction:rtl;white-space:nowrap}
svg.ink{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
svg.ink path,svg.ink ellipse,svg.ink line{fill:none;stroke-linecap:round;stroke-linejoin:round}
.chip{font-size:30px;font-weight:700;padding:14px 26px;border-radius:999px;display:flex;gap:16px;align-items:center;white-space:nowrap}
.chip.bad{background:#3A2426;color:#FF8A8E}
.chip.good{background:#12324A;color:#7CC8FF}
.touch{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(255,255,255,.35);border:4px solid rgba(255,255,255,.9);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.ripple{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:5px solid #fff}
/* phone */
.ph-wrap{position:absolute;left:80px;top:720px;width:620px;height:1302px;background:#2A2B2F;border-radius:72px;padding:14px;box-shadow:0 40px 90px rgba(0,0,0,.45)}
.ph-in{position:absolute;left:14px;top:14px;width:390px;height:819px;transform:scale(${S});transform-origin:0 0;border-radius:44px;overflow:hidden}
.scr{position:absolute;inset:0;background:#fff;color:#111827}
.sb{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;height:54px;font-size:15px;font-weight:600;padding:0 30px}
.isl{width:110px;height:30px;background:#111;border-radius:20px}
.h1{position:absolute;left:26px;top:100px;font-size:30px;font-weight:700;letter-spacing:-.5px}
.sub{position:absolute;left:26px;top:146px;font-size:16px;color:#6B7280}
.lab{position:absolute;left:26px;font-size:15px;font-weight:600;color:#374151}
.in{position:absolute;left:26px;width:338px;height:54px;border-radius:12px;display:flex;align-items:center;padding:0 16px;font-size:17px;color:#111827}
.in.grey{background:#F1F2F4}
.in.line{border:1.5px solid #C9CED6}
.phc{color:#AEB2BA}
.caret{display:inline-block;width:2px;height:22px;background:${BLUE};margin-left:1px}
.btn{position:absolute;left:26px;width:338px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;color:#fff;background:${BLUE}}
.f2{position:absolute;left:0;width:390px;height:70px}
.f2 .lab{top:0}.f2 .in{top:22px;height:46px}
.end{position:absolute;inset:0;background:${BLUE};display:flex;flex-direction:column;justify-content:center;padding:0 90px}
`;

const swipeless = ''; // a video, not a carousel: no SWIPE line
const ink = (id, d, color, w = 6) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;

// ---------- HOOK (paper cut, full at frame 0) ----------
const hook = `<div class="scene" id="hook">
  <div class="a paper strip" id="h0" style="left:70px;top:200px">HOW TO DESIGN</div>
  <div class="a paper strip blue" id="h1" style="left:150px;top:360px;font-size:200px;padding:6px 40px 22px">FORM</div>
  <div class="a paper strip" id="h2" style="left:90px;top:610px">PEOPLE FINISH?</div>
  <div class="a paper ar" id="h3" style="right:80px;top:790px;font-size:46px;padding:16px 30px 22px">كيف تصمم نموذجًا يكمله الناس؟</div>
  <div class="a tagp" id="h4" style="left:120px;top:1050px">Email</div>
  <div class="a piece" id="h5" style="left:150px;top:1140px;width:780px"><div class="pi">sam@mail.co</div></div>
  <div class="a piece" id="h6" style="left:110px;top:1360px;width:780px"><div class="pl">Password</div><div class="pi">••••••••••</div></div>
  <div class="a paper" id="h7" style="left:270px;top:1640px;width:560px;height:110px;border-radius:20px;background:${BLUE};color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:700">Create account</div>
  <svg class="ink" width="1080" height="1920">${ink('hArrow', 'M 300 1010 C 360 950 470 960 520 1010 M 505 990 L 522 1012 L 496 1018', '#EAF4FF', 5)}${ink('hUnder', 'M 190 590 C 380 575 600 600 820 580', '#EAF4FF', 7)}</svg>
  <div class="a hand" id="hKeep" style="left:540px;top:955px">keep me!</div>
  <div class="a touch" id="htouch" style="left:0;top:0"></div><div class="a ripple" id="hrip" style="left:0;top:0"></div>
</div>`;

// ---------- lesson frame ----------
function lesson(P, o) {
  return `<div class="scene" id="${P}">
  <div class="a tagp mono" id="${P}chip" style="left:80px;top:140px;background:${BLUE};color:#fff;font-size:28px">${o.fix}</div>
  <div class="a paper strip" id="${P}s1" style="left:80px;top:250px;font-size:92px">${o.t1}</div>
  <div class="a paper strip" id="${P}s2" style="left:${o.s2x}px;top:385px;font-size:92px">${o.t2}</div>
  <div class="a paper ar" id="${P}s3" style="right:80px;top:545px;font-size:44px;padding:16px 30px 22px">${o.ar}</div>
  <div class="a" id="${P}ph" style="left:0;top:0;width:1080px;height:1920px">
    <div class="ph-wrap"><div class="ph-in">${o.screen}</div></div>
  </div>
  <div class="a chip bad" id="${P}bad" style="left:735px;top:760px">BEFORE <span class="ar" style="font-size:30px">قبل</span></div>
  <div class="a chip good" id="${P}good" style="left:735px;top:760px">AFTER <span class="ar" style="font-size:30px">بعد</span></div>
  ${o.extra || ''}
  <div class="a touch" id="${P}touch" style="left:0;top:0"></div><div class="a ripple" id="${P}rip" style="left:0;top:0"></div>
</div>`;
}
const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
// Lesson 1 : keep the label visible (wipe from BEFORE to AFTER)
const l1screen = `
  <div class="scr" id="L1before">${sb}<div class="h1">Create account</div><div class="sub">Two fields and you are in.</div>
    <div class="in grey" style="top:232px"><span class="phc" id="L1hint">Email</span><span id="L1val"></span><i class="caret" id="L1car"></i></div>
    <div class="in grey" style="top:331px"><span class="phc">Password</span></div>
    <div class="btn" style="top:420px">Create account</div></div>
  <div class="scr" id="L1after">${sb}<div class="h1">Create account</div><div class="sub">Two fields and you are in.</div>
    <div class="lab" id="L1lab" style="top:205px">Email</div>
    <div class="in line" id="L1f" style="top:232px;border:2px solid ${BLUE}">sam@mail.co<i class="caret" id="L1car2"></i></div>
    <div class="lab" style="top:304px">Password</div>
    <div class="in line" style="top:331px"></div>
    <div class="btn" style="top:420px">Create account</div></div>
  <div id="L1bar" style="position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.35)"></div>`;
const L1 = lesson('L1', {
  fix: 'FIX 1 / 2', t1: 'KEEP THE LABEL', t2: 'VISIBLE.', s2x: 200, ar: 'اجعل اسم الحقل ظاهرًا دائمًا.', screen: l1screen,
  extra: `<svg class="ink" width="1080" height="1920">
    ${ink('L1ring', 'M 120 1080 C 300 1050 560 1050 662 1090 C 700 1130 640 1180 400 1182 C 210 1184 110 1170 112 1124 C 113 1100 140 1085 170 1078', '#E5484D', 7)}
    ${ink('L1ell', 'M 118 1056 C 150 1022 250 1022 268 1052 C 280 1080 200 1090 150 1086 C 110 1082 100 1066 125 1048', BLUE, 6)}
    ${ink('L1arr', 'M 720 1000 C 640 990 560 1000 300 1040 M 322 1022 L 296 1042 L 322 1058', BLUE, 6)}</svg>
    <div class="a hand red" id="L1q" style="left:728px;top:1060px;width:330px">...wait,<br>what was<br>this?</div>
    <div class="a hand" id="L1ok" style="left:728px;top:900px;width:330px">always<br>there</div>
    <div class="a handar" id="L1okar" style="right:60px;top:1260px">ظاهر دائمًا</div>`,
});
// Lesson 2 : ask only what you need (fields struck out and dropped)
const F = ['Name', 'Email', 'Phone', 'Company', 'Birthday', 'Password'];
const FV = ['Sam Lee', 'sam@mail.co', '', '', '', ''];
const l2screen = `<div class="scr">${sb}<div class="h1">Sign up</div>
  ${F.map((f, i) => `<div class="f2" id="L2f${i}" style="top:${160 + 76 * i}px"><div class="lab">${f}</div><div class="in line">${FV[i] || ''}</div>
    <svg class="ink" width="390" height="70"><path id="L2x${i}" d="M 18 46 C 120 38 260 50 372 40" stroke="#E5484D" stroke-width="4" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>`).join('')}
  <div class="btn" id="L2btn" style="top:620px;background:#D9DBDF;color:#8A8F98"><span id="L2bt1">Continue</span></div>
  <div class="btn" id="L2btnB" style="top:620px;opacity:0"><span id="L2bt2">Create account</span></div></div>`;
const L2 = lesson('L2', {
  fix: 'FIX 2 / 2', t1: 'ASK ONLY', t2: 'WHAT YOU NEED.', s2x: 120, ar: 'اطلب فقط ما تحتاج إليه.', screen: l2screen,
  extra: `<div class="a tagp" id="L2cnt" style="left:745px;top:880px;font-size:40px;overflow:hidden;height:74px;padding:0 26px">
      <div id="L2roll" style="display:flex;flex-direction:column"><span style="height:74px;line-height:74px">6 fields</span><span style="height:74px;line-height:74px;color:${BLUE}">3 fields</span></div></div>
    <div class="a hand red" id="L2q" style="left:735px;top:1010px;width:330px">6 fields?<br>I'm out.</div>
    <div class="a hand" id="L2ok" style="left:735px;top:1010px;width:330px">only what<br>you need</div>
    <div class="a handar" id="L2okar" style="right:60px;top:1200px">فقط ما تحتاجه</div>`,
});
const END = `<div class="a end" id="end" style="left:0;top:0;width:1080px;height:1920px">
  <div class="a" id="e1" style="position:relative;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1">Keep it<br>simple.</div>
  <div class="a ar" id="e2" style="position:relative;font-size:84px;margin-top:40px;text-align:right">اجعلها بسيطة.</div>
  <div class="a" id="e3" style="position:relative;margin-top:180px;font-size:44px;font-weight:600">Follow for more UI/UX tutorials</div>
  <div class="a ar" id="e4" style="position:relative;margin-top:18px;font-size:44px;text-align:right">تابعني لمزيد من دروس UI/UX</div>
</div>`;

const js = `
const $=id=>document.getElementById(id);
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const P=(t,a,b)=>C((t-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), ei=p=>p*p*p, eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const spr=(t,k=8,w=13)=>t<=0?0:1-Math.exp(-k*t)*Math.cos(w*t);
function T(id,o){const e=typeof id==='string'?$(id):id;const{x=0,y=0,r=0,s=1,op=1}=o;e.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';e.style.opacity=op;}
function draw(id,p){const e=$(id);e.style.strokeDashoffset=1-C(p);e.style.visibility=p>0?'visible':'hidden';}
function reveal(id,p,rtl){const v=(1-C(p))*100;$(id).style.clipPath=rtl?'inset(0 0 0 '+v+'%)':'inset(0 '+v+'% 0 0)';}
function show(id,on){$(id).style.display=on?'':'none';}
const sway=(t,i,amp=0.7)=>({r:Math.sin(t*1.4+i*1.7)*amp,y:Math.sin(t*1.1+i*2.3)*4});
// drop in from above with a spring (paper falling on the desk)
function drop(id,t,a,base,i,dy=-520){const p=spr(t-a);const w=sway(t,i);T(id,{y:dy*(1-p)+w.y*p,r:base+14*(1-p)*(i%2?1:-1)+w.r*p,op:t<a?0:1});}
// fly away (paper blown off)
function fly(id,t,a,base,i,dx,dy){const p=ei(P(t,a,a+.6));const w=sway(t,i);T(id,{x:dx*p,y:w.y+dy*p,r:base+w.r+(dx>0?50:-50)*p,op:1});}
function touch(P0,t,path){ // path: [[t,x,y,down]]
  const th=$(P0+'touch'),rp=$(P0+'rip');if(t<path[0][0]-.25||t>path[path.length-1][0]+.4){th.style.opacity=0;rp.style.opacity=0;return;}
  let x=path[0][1],y=path[0][2];for(let i=0;i<path.length-1;i++){const[a,x0,y0]=path[i],[b,x1,y1]=path[i+1];if(t>=a&&t<=b){const p=eio(P(t,a,b));x=x0+(x1-x0)*p;y=y0+(y1-y0)*p;}if(t>b){x=x1;y=y1;}}
  const fin=P(t,path[0][0]-.25,path[0][0]),fout=1-P(t,path[path.length-1][0]+.1,path[path.length-1][0]+.4);
  let s=1;path.forEach(q=>{if(q[3]){const d=t-q[0];if(d>-.12&&d<.18)s=Math.min(s,.78+.22*Math.abs(d<0?d/.12:d/.18));}});
  T(th,{x,y,s,op:Math.min(fin,fout)});
  let rs=0,ro=0;path.forEach(q=>{if(q[3]){const d=t-q[0];if(d>=0&&d<.5){rs=1+2.2*eo(d/.5);ro=1-d/.5;}}});T(rp,{x,y,s:rs,op:ro});
}
const HOOKP=[['h0',-2.5],['h1',1.8],['h2',-1],['h3',1.2],['h4',-6],['h5',2],['h6',-1.5],['h7',3],['hKeep',-4]];
function hookAt(t){
  show('hook',t<3.3);if(t>=3.3)return;
  const cam=1+0.035*eo(P(t,0,2.5));$('hook').style.transform='scale('+cam+')';
  HOOKP.forEach(([id,b],i)=>{const dir=i%2?1:-1;if(t<2.45){const w=sway(t,i);let s=1;if(id==='h7'){const d=t-1.55;if(d>-.1&&d<.25)s=.95+.05*Math.abs(d<0?d/.1:d/.25);}T(id,{y:w.y,r:b+w.r,s});}else fly(id,t,2.45+.035*i,b,i,dir*(700+90*i),-200-60*i);});
  draw('hArrow',P(t,.25,.75));reveal('hKeep',P(t,.6,1.05));draw('hUnder',P(t,1.0,1.45));
  const out=1-P(t,2.45,2.8);$('hArrow').style.opacity=out;$('hUnder').style.opacity=out;
  touch('h',t,[[1.15,860,1900,0],[1.55,560,1700,1],[2.1,700,1950,0]]);
}
function phoneIn(P0,t,a,b){const pi=spr(t-a,7,11);const po=ei(P(t,b,b+.55));T(P0+'ph',{y:900*(1-pi)+1300*po,r:4*(1-pi),op:t<a?0:1});}
function titles(P0,t,a,b){const L=[[P0+'chip',-3],[P0+'s1',-1.5],[P0+'s2',1.5],[P0+'s3',-1]];
  L.forEach(([id,base],i)=>{if(t<b)drop(id,t,a+.14*i,base,i);else{const p=ei(P(t,b+.04*i,b+.5+.04*i));const w=sway(t,i);T(id,{y:w.y-900*p,r:base+w.r+(i%2?20:-20)*p});}});}
function chips(P0,t,a,sw,b){const pb=spr(t-a,9,14),pg=spr(t-sw,9,14),out=1-P(t,b,b+.3);
  T(P0+'bad',{s:t<sw?pb:Math.max(0,1-P(t,sw-.15,sw)),op:t<a?0:out});T(P0+'good',{s:pg,op:t<sw?0:out});}
function l1At(t){
  show('L1',t>2.9&&t<11.4);if(!(t>2.9&&t<11.4))return;
  titles('L1',t,3.0,10.6);phoneIn('L1',t,3.5,10.65);chips('L1',t,4.0,7.75,10.6);
  // typing
  const n=Math.floor(11*P(t,4.85,5.85));$('L1val').textContent='sam@mail.co'.slice(0,n);$('L1hint').style.display=n>0?'none':'inline';
  $('L1car').style.opacity=t>4.6&&(Math.floor(t*2.2)%2===0||(t>4.85&&t<5.9))?1:0;
  touch('L1',t,[[4.25,800,1500,0],[4.6,390,1127,1],[4.9,470,1300,0]]);
  draw('L1ring',P(t,6.0,6.5));reveal('L1q',P(t,6.3,6.95));
  const outQ=1-P(t,7.2,7.5);$('L1ring').style.opacity=outQ;$('L1q').style.opacity=outQ;
  // wipe : bar crosses the screen, AFTER on its left
  const wp=eio(P(t,7.2,8.0)),bx=wp*390;$('L1after').style.clipPath='inset(0 '+(390-bx)+'px 0 0)';$('L1bar').style.left=bx+'px';$('L1bar').style.opacity=t>7.15&&t<8.05?1:0;
  // AFTER life : focus ring pulse, label highlight
  const pulse=t>8?(0.5+0.5*Math.sin((t-8)*6)):0;$('L1f').style.boxShadow='0 0 0 '+(3+3*pulse)+'px rgba(13,153,255,.2)';
  const lb=spr(t-8.1,9,16);$('L1lab').style.transform='scale('+(t>8.1?1+.25*Math.max(0,1-lb)*Math.sin((t-8.1)*16):1)+')';$('L1lab').style.transformOrigin='0 50%';
  $('L1car2').style.opacity=Math.floor(t*2.2)%2===0?1:0;
  draw('L1ell',P(t,8.2,8.65));draw('L1arr',P(t,8.5,8.9));reveal('L1ok',P(t,8.6,9.15));reveal('L1okar',P(t,9.0,9.55),true);
  const out=1-P(t,10.6,10.9);['L1ell','L1arr','L1ok','L1okar'].forEach(id=>{$(id).style.opacity=out;});
}
function l2At(t){
  show('L2',t>10.9&&t<19.0);if(!(t>10.9&&t<19.0))return;
  titles('L2',t,11.0,18.2);phoneIn('L2',t,11.5,18.25);chips('L2',t,11.9,13.8,18.2);
  const cin=spr(t-12.3,9,14);const w=sway(t,3);T('L2cnt',{s:t<12.3?0:cin,r:-3+w.r,op:t<18.2?1:1-P(t,18.2,18.5)});
  $('L2roll').style.transform='translateY('+(-74*eo(P(t,15.5,15.9)))+'px)';
  reveal('L2q',P(t,12.8,13.35));$('L2q').style.opacity=1-P(t,13.7,13.95);
  touch('L2',t,[[12.4,900,1850,0],[12.8,390,1560,0],[13.3,390,1250,0],[13.6,700,1950,0]]);
  // strikes then drops
  [2,3,4].forEach((i,k)=>{draw('L2x'+i,P(t,14.0+.22*k,14.3+.22*k));const p=P(t,14.85+.12*k,15.6+.12*k);const g=p*p;T('L2f'+i,{x:(k-1)*40*p,y:900*g,r:(k%2?-1:1)*(10+12*k)*p,op:1-P(t,15.3+.12*k,15.7+.12*k)});});
  const close=spr(t-15.35,8,12);T('L2f5',{y:-228*(t<15.35?0:close)});
  T('L2btn',{y:-220*(t<15.35?0:close)});T('L2btnB',{y:-220*(t<15.35?0:close),op:P(t,15.95,16.25),s:t>17.45&&t<17.7?.96:1});
  $('L2bt2').textContent=t>17.5?'✓ Account created':'Create account';
  reveal('L2ok',P(t,16.3,16.85));reveal('L2okar',P(t,16.7,17.25),true);
  const o2=1-P(t,18.1,18.35);$('L2ok').style.opacity=o2;$('L2okar').style.opacity=o2;
  touch('L2',t,[[16.95,850,1800,0],[17.45,390,1388,1],[17.8,600,1700,0]]);
}
function endAt(t){
  show('end',t>18.15);if(t<=18.15)return;
  const p=spr(t-18.2,7,10);T('end',{y:1950*(1-p),r:6*(1-p)});
  [['e1',18.85],['e2',19.15],['e3',19.65],['e4',19.85]].forEach(([id,a],i)=>{const q=spr(t-a,9,14);T(id,{y:60*(1-q),op:C((t-a)/.25)});});
}
window.setT=function(t){hookAt(t);l1At(t);l2At(t);endAt(t);};
window.setT(0);
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s">${hook}${L1}${L2}${END}<div class="grain"></div></div><script>${js}</script></body></html>`;
fs.writeFileSync(path.join(here, 'test.html'), html);

// ---------- sound hits (AG palette) ----------
const hits = [
  { t: 0.05, sfx: 'motif', label: 'signature' },
  { t: 0.25, sfx: 'scribble', label: 'ink arrow', opts: { len: 0.5 } },
  { t: 0.62, sfx: 'pencil', label: 'keep me' },
  { t: 1.0, sfx: 'scribble', label: 'underline', opts: { len: 0.45, rate: 5 } },
  { t: 1.55, sfx: 'touch', label: 'hook tap' },
  { t: 2.7, sfx: 'rustle', label: 'paper blown', opts: { len: 0.7 } },
  { t: 2.6, sfx: 'crumple', label: 'paper blown 2', opts: { len: 0.45, gain: 0.15 } },
  { t: 3.25, sfx: 'slap', label: 'L1 chip', opts: { tone: 1600 } }, { t: 3.4, sfx: 'slap', label: 'L1 s1', opts: { pan: -0.3 } }, { t: 3.55, sfx: 'slap', label: 'L1 s2', opts: { pan: 0.3, tone: 1100 } }, { t: 3.7, sfx: 'slap', label: 'L1 ar', opts: { tone: 1900, gain: 0.3 } },
  { t: 3.85, sfx: 'rustle', label: 'phone in', opts: { len: 0.5 } },
  { t: 4.05, sfx: 'stamp', label: 'before chip', opts: { gain: 0.4 } },
  { t: 4.6, sfx: 'touch', label: 'tap field' },
  { t: 4.85, sfx: 'softkeys', label: 'typing', opts: { n: 11, len: 1.0 } },
  { t: 6.0, sfx: 'scribble', label: 'red ring', opts: { len: 0.5 } },
  { t: 6.3, sfx: 'nope', label: 'what was this' },
  { t: 8.0, sfx: 'tear', label: 'wipe', opts: { len: 0.8 } },
  { t: 7.8, sfx: 'stamp', label: 'after chip', opts: { gain: 0.4 } },
  { t: 7.85, sfx: 'note', label: 'after note', opts: { pitch: 'A5', len: 0.6 } },
  { t: 8.15, sfx: 'note', label: 'label pulse', opts: { pitch: 'F#6', len: 0.5, gain: 0.16 } },
  { t: 8.2, sfx: 'scribble', label: 'ellipse', opts: { len: 0.45 } },
  { t: 8.6, sfx: 'scribble', label: 'always there', opts: { len: 0.5, rate: 9 } },
  { t: 9.0, sfx: 'scribble', label: 'ar note', opts: { len: 0.5, rate: 8, pan: 0.3 } },
  { t: 10.8, sfx: 'rustle', label: 'L1 out', opts: { len: 0.6 } },
  { t: 11.25, sfx: 'slap', label: 'L2 chip', opts: { tone: 1600 } }, { t: 11.4, sfx: 'slap', label: 'L2 s1', opts: { pan: -0.3 } }, { t: 11.55, sfx: 'slap', label: 'L2 s2', opts: { pan: 0.3, tone: 1100 } }, { t: 11.7, sfx: 'slap', label: 'L2 ar', opts: { tone: 1900, gain: 0.3 } },
  { t: 11.85, sfx: 'rustle', label: 'phone in', opts: { len: 0.5 } },
  { t: 11.95, sfx: 'stamp', label: 'before chip', opts: { gain: 0.4 } },
  { t: 12.35, sfx: 'slap', label: 'counter', opts: { tone: 2000, gain: 0.3 } },
  { t: 12.8, sfx: 'scribble', label: 'too long', opts: { len: 0.55, rate: 9 } },
  { t: 13.0, sfx: 'nope', label: 'too long note' },
  { t: 13.85, sfx: 'stamp', label: 'after chip', opts: { gain: 0.4 } },
  { t: 14.0, sfx: 'scribble', label: 'strike 1', opts: { len: 0.3, rate: 4, pan: -0.2 } }, { t: 14.22, sfx: 'scribble', label: 'strike 2', opts: { len: 0.3, rate: 4 } }, { t: 14.44, sfx: 'scribble', label: 'strike 3', opts: { len: 0.3, rate: 4, pan: 0.2 } },
  { t: 14.9, sfx: 'crumple', label: 'fields drop', opts: { len: 0.6 } },
  { t: 15.2, sfx: 'rustle', label: 'fields fall', opts: { len: 0.6 } },
  { t: 15.45, sfx: 'note', label: 'close gap', opts: { pitch: 'D5', len: 0.6 } },
  { t: 15.6, sfx: 'note', label: 'count 3', opts: { pitch: 'A5', len: 0.5 } },
  { t: 16.0, sfx: 'note', label: 'button blue', opts: { pitch: 'F#6', len: 0.5, gain: 0.16 } },
  { t: 16.3, sfx: 'scribble', label: 'only what', opts: { len: 0.55, rate: 9 } },
  { t: 16.7, sfx: 'scribble', label: 'ar note', opts: { len: 0.5, rate: 8, pan: 0.3 } },
  { t: 17.45, sfx: 'touch', label: 'tap create' },
  { t: 17.52, sfx: 'success', label: 'done' },
  { t: 18.25, sfx: 'flip', label: 'end sheet' },
  { t: 18.62, sfx: 'slap', label: 'end land', opts: { tone: 900 } },
  { t: 18.9, sfx: 'note', label: 'keep it simple', opts: { pitch: 'D5', len: 0.7 } },
  { t: 19.7, sfx: 'pencil', label: 'follow' },
  { t: 20.6, sfx: 'motif', label: 'signature end' },
];
fs.writeFileSync(path.join(here, 'hits.json'), JSON.stringify(hits, null, 1));
console.log('ok', DUR);

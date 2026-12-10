// TikTok pinned video: introduce the AG Studio YouTube channel (paper style). 9:16, loops seamlessly (last frame = first frame).
// Hook = search "@AGStudioDev" + link in bio + chalk arrow ; channel page with the real thumbnails ; Subscribe ; back to the search (loop).
// Every frame is a pure function of t: window.setT(t). Sounds (shared/sfx-paper.mjs) -> hits.json.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const BLUE = '#0D99FF';
export const DUR = 16.5;
const S = 1.518, PX = 80, PY = 800, OX = PX + 14, OY = PY + 14; // phone on the page, screen origin + scale

const VIDS = [
  ['button', 'How to design a button the right way'], ['login', 'How to design a login page the right way'],
  ['combo', 'How to pick a color combo that works'], ['card', 'How to design a card the right way'],
  ['font', 'How to choose a font'], ['portfolio', 'How to build your first portfolio website'],
  ['website', 'How to start a website the right way'], ['devstart', 'Where should a beginner developer start?'],
];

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
.tagp{background:#FBFBFA;color:#111;font-size:36px;font-weight:700;padding:14px 26px;border-radius:8px;box-shadow:0 14px 24px rgba(0,0,0,.35);white-space:nowrap}
.hand{font-family:Hand;font-weight:700;color:#EAF4FF;font-size:62px;line-height:1.02}
.handar{font-family:HandAr;font-weight:700;color:#EAF4FF;font-size:54px;direction:rtl;white-space:nowrap;line-height:1.5;padding-bottom:12px}
svg.ink{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
svg.ink path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.touch{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(255,255,255,.35);border:4px solid rgba(255,255,255,.9);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.ripple{width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:5px solid #fff}
/* phone */
.ph-wrap{position:absolute;left:${PX}px;top:${PY}px;width:620px;height:1302px;background:#2A2B2F;border-radius:72px;padding:14px;box-shadow:0 40px 90px rgba(0,0,0,.45)}
.ph-in{position:absolute;left:14px;top:14px;width:390px;height:819px;transform:scale(${S});transform-origin:0 0;border-radius:44px;overflow:hidden;background:#fff}
.scr{position:absolute;inset:0;background:#fff;color:#0F0F0F;font-family:Plex}
.sb{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;height:54px;font-size:15px;font-weight:600;padding:0 30px;color:#111}
.isl{width:110px;height:30px;background:#111;border-radius:20px}
.back{position:absolute;left:14px;top:60px;font-size:34px;line-height:1;color:#111;font-weight:400}
.field{position:absolute;left:46px;top:62px;width:290px;height:40px;border-radius:20px;background:#F1F2F4;display:flex;align-items:center;padding:0 16px;font-size:17px;font-weight:600}
.caret{display:inline-block;width:2px;height:22px;background:${BLUE};margin-left:2px}
.mic{position:absolute;left:346px;top:64px;width:36px;height:36px;border-radius:50%;background:#F1F2F4}
.av{border-radius:50%;overflow:hidden;position:absolute}
.av img{width:100%;height:100%;display:block}
.subbtn{position:absolute;border-radius:999px;background:#0F0F0F;color:#fff;font-weight:600;display:flex;align-items:center;justify-content:center}
.grey{color:#606060;font-weight:400}
.th{position:absolute;left:16px;width:358px;height:201px;border-radius:12px;overflow:hidden;background:#222}
.th img{width:100%;height:100%;display:block}
.vt{position:absolute;left:16px;width:358px;font-size:16px;font-weight:600;line-height:1.3;color:#0F0F0F}
`;

const ink = (id, d, color, w = 6) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;

// ---------- phone screens (logical 390 x 819) ----------
const searchScr = `<div class="scr" id="SR">${sb}
  <div class="back">‹</div><div class="field"><span id="SRq">@AGStudioDev</span><i class="caret" id="SRcar"></i></div><div class="mic"></div>
  <div id="SRsug" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;left:0;width:390px;top:122px;height:24px;font-size:17px;color:#0F0F0F"><svg width="20" height="20" viewBox="0 0 20 20" style="position:absolute;left:22px;top:2px"><circle cx="8" cy="8" r="6" fill="none" stroke="#606060" stroke-width="2"/><path d="M12.5 12.5L18 18" stroke="#606060" stroke-width="2" stroke-linecap="round"/></svg><span style="position:absolute;left:62px;top:0">@agstudiodev</span></div><div style="position:absolute;left:0;width:390px;top:174px;height:24px;font-size:17px;color:#0F0F0F"><svg width="20" height="20" viewBox="0 0 20 20" style="position:absolute;left:22px;top:2px"><circle cx="8" cy="8" r="6" fill="none" stroke="#606060" stroke-width="2"/><path d="M12.5 12.5L18 18" stroke="#606060" stroke-width="2" stroke-linecap="round"/></svg><span style="position:absolute;left:62px;top:0">@agstudiodev ui ux</span></div><div style="position:absolute;left:0;width:390px;top:226px;height:24px;font-size:17px;color:#0F0F0F"><svg width="20" height="20" viewBox="0 0 20 20" style="position:absolute;left:22px;top:2px"><circle cx="8" cy="8" r="6" fill="none" stroke="#606060" stroke-width="2"/><path d="M12.5 12.5L18 18" stroke="#606060" stroke-width="2" stroke-linecap="round"/></svg><span style="position:absolute;left:62px;top:0">ag studio dev</span></div><div style="position:absolute;left:0;width:390px;top:278px;height:24px;font-size:17px;color:#0F0F0F"><svg width="20" height="20" viewBox="0 0 20 20" style="position:absolute;left:22px;top:2px"><circle cx="8" cy="8" r="6" fill="none" stroke="#606060" stroke-width="2"/><path d="M12.5 12.5L18 18" stroke="#606060" stroke-width="2" stroke-linecap="round"/></svg><span style="position:absolute;left:62px;top:0">ag studio ui ux tutorials</span></div></div>
  <div id="SRres">
    <div id="SRcard" style="position:absolute;left:8px;top:118px;width:374px;height:200px;border-radius:16px"></div>
    <div class="av" style="left:153px;top:126px;width:84px;height:84px"><img src="avatar.png"></div>
    <div style="position:absolute;left:0;width:390px;top:218px;text-align:center;font-size:22px;font-weight:700">AG Studio</div>
    <div class="grey" style="position:absolute;left:0;width:390px;top:250px;text-align:center;font-size:14px">@AGStudioDev · English + <span class="ar" style="font-weight:400">العربية</span></div>
    <div class="subbtn" style="left:135px;top:278px;width:120px;height:34px;font-size:15px">Subscribe</div>
    <div style="position:absolute;left:16px;right:16px;top:332px;height:1px;background:#E5E5E5"></div>
    <div class="th" style="top:348px"><img src="thumbs/button.jpg"></div><div class="vt" style="top:558px">How to design a button the right way</div>
    <div class="th" style="top:612px"><img src="thumbs/login.jpg"></div>
  </div></div>`;

const listTop = 330, ITEM = 268;
const channelScr = `<div class="scr" id="CH">${sb}
  <div class="back">‹</div><div style="position:absolute;left:46px;top:64px;font-size:19px;font-weight:700">AG Studio</div>
  <div id="CHc" style="position:absolute;left:0;top:108px;width:390px;height:711px;overflow:hidden"><div id="CHi" style="position:absolute;left:0;top:0;width:390px">
    <div style="position:absolute;left:16px;top:0;width:358px;height:96px;border-radius:14px;background:#252E38;color:#fff;padding:18px 18px">
      <div style="font-size:18px;font-weight:700">Learn UI/UX, one fix at a time.</div>
      <div class="ar" style="font-size:15px;margin-top:10px;text-align:right">تعلّم UI/UX، تصحيحًا بعد تصحيح.</div></div>
    <div class="av" style="left:16px;top:112px;width:76px;height:76px"><img src="avatar.png"></div>
    <div style="position:absolute;left:106px;top:114px;font-size:24px;font-weight:700">AG Studio</div>
    <div class="grey" style="position:absolute;left:106px;top:148px;font-size:14px">@AGStudioDev · UI/UX · Design · Dev</div>
    <div class="grey" style="position:absolute;left:106px;top:168px;font-size:14px">English + <span class="ar" style="font-weight:400">العربية</span></div>
    <div class="subbtn" id="CHsub" style="left:16px;top:206px;width:358px;height:44px;font-size:16px"><span id="CHsubt">Subscribe</span></div>
    <div style="position:absolute;left:16px;top:270px;display:flex;gap:26px;font-size:15px;font-weight:600"><span class="grey">Home</span><span style="border-bottom:3px solid #0F0F0F;padding-bottom:8px">Videos</span><span class="grey">Shorts</span><span class="grey">Playlists</span></div>
    <div style="position:absolute;left:0;right:0;top:303px;height:1px;background:#E5E5E5"></div>
    ${VIDS.map(([k, tt], i) => `<div class="th" style="top:${listTop + i * ITEM}px"><img src="thumbs/${k}.jpg"></div><div class="vt" style="top:${listTop + i * ITEM + 210}px">${tt}</div>`).join('')}
  </div></div></div>`;

const phone = `<div class="a" id="ph" style="left:0;top:0;width:1080px;height:1920px"><div class="ph-wrap"><div class="ph-in">${searchScr}${channelScr}</div></div></div>`;

// page coordinates of things on the screen
const sx = (x) => OX + x * S, sy = (y) => OY + y * S;

// ---------- hook (= loop frame) ----------
const hook = `<div class="scene" id="hook">
  <div class="a paper strip" id="h0" style="left:70px;top:150px">HOW TO WATCH</div>
  <div class="a paper strip" id="h1" style="left:120px;top:292px;font-size:100px">FULL TUTORIALS</div>
  <div class="a paper strip blue" id="h2" style="left:70px;top:428px;font-size:136px;padding:6px 36px 20px">ON YOUTUBE?</div>
  <div class="a paper ar" id="h3" style="right:60px;top:622px;font-size:44px;padding:12px 30px 20px">كيف تشاهد دروسي كاملة على يوتيوب؟</div>
  <svg class="ink" width="1080" height="1920">${ink('hArrow', `M 820 1050 C 800 980 700 940 ${sx(262)} ${sy(84)} M ${sx(262) + 30} ${sy(84) - 26} L ${sx(262)} ${sy(84)} L ${sx(262) + 34} ${sy(84) + 20}`, '#EAF4FF', 6)}</svg>
  <div class="a paper" id="hYT" style="left:736px;top:812px;padding:26px 30px;border-radius:10px"><img src="youtube.svg" style="width:148px;display:block"></div>
  <div class="a hand" id="hNote" style="left:722px;top:1070px;font-size:88px">Link<br>in bio</div>
  <div class="a handar" id="hNoteAr" style="right:150px;top:1290px;font-size:68px">الرابط<br>في البايو</div>
</div>`;

// ---------- channel scene ----------
const chan = `<div class="scene" id="chan">
  <div class="a tagp mono" id="c0" style="left:80px;top:140px;font-size:30px;display:flex;align-items:center;gap:18px"><img src="youtube.svg" style="height:46px;display:block">AG STUDIO · YOUTUBE</div>
  <div class="a paper strip" id="c1" style="left:80px;top:260px;font-size:96px">FULL STEP-BY-STEP</div>
  <div class="a paper strip blue" id="c2" style="left:180px;top:400px;font-size:96px">TUTORIALS.</div>
  <div class="a paper ar" id="c3" style="right:80px;top:560px;font-size:46px;padding:12px 30px 20px">دروس كاملة خطوة بخطوة</div>
  <div class="a tagp" id="t0" style="left:730px;top:880px;font-size:30px">UI/UX</div>
  <div class="a tagp" id="t1" style="left:745px;top:990px;font-size:30px">Design</div>
  <div class="a tagp" id="t2" style="left:722px;top:1100px;font-size:30px">Dev career</div>
  <div class="a tagp" id="t3" style="left:728px;top:1210px;font-size:30px">English +<br><span class="ar">العربية</span></div>
</div>`;

// ---------- subscribe scene ----------
const subs = `<div class="scene" id="subs">
  <div class="a paper strip" id="u1" style="left:80px;top:260px;font-size:110px">SEE YOU</div>
  <div class="a paper strip blue" id="u2" style="left:150px;top:410px;font-size:110px">ON YOUTUBE.</div>
  <div class="a paper" id="uYT" style="left:690px;top:196px;padding:28px 32px;border-radius:10px"><img src="youtube.svg" style="width:170px;display:block"></div>
  <div class="a paper ar" id="u3" style="right:80px;top:580px;font-size:46px;padding:12px 30px 20px">نلتقي على يوتيوب</div>
  <svg class="ink" width="1080" height="1920">${ink('uRing', `M ${sx(30)} ${sy(108 + 196)} C ${sx(150)} ${sy(108 + 192)} ${sx(330)} ${sy(108 + 194)} ${sx(380)} ${sy(108 + 214)} C ${sx(396)} ${sy(108 + 236)} ${sx(340)} ${sy(108 + 262)} ${sx(195)} ${sy(108 + 262)} C ${sx(60)} ${sy(108 + 262)} ${sx(4)} ${sy(108 + 250)} ${sx(8)} ${sy(108 + 226)} C ${sx(10)} ${sy(108 + 212)} ${sx(24)} ${sy(108 + 202)} ${sx(48)} ${sy(108 + 198)}`, BLUE, 6)}</svg>
  <div class="a hand" id="uNote" style="left:728px;top:1440px">one tap</div>
  <div class="a handar" id="uNoteAr" style="right:160px;top:1520px">ضغطة واحدة</div>
</div>`;

const js = `
const DUR=${DUR}, W2=Math.PI*2/DUR;
const $=id=>document.getElementById(id);
const C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const P=(t,a,b)=>C((t-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), ei=p=>p*p*p, eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const spr=(t,k=8,w=13)=>t<=0?0:1-Math.exp(-k*t)*Math.cos(w*t);
function T(id,o){const e=typeof id==='string'?$(id):id;const{x=0,y=0,r=0,s=1,op=1}=o;e.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';e.style.opacity=op;}
function draw(id,p){const e=$(id);e.style.strokeDashoffset=1-C(p);e.style.visibility=p>0?'visible':'hidden';}
function reveal(id,p,rtl){const v=(1-C(p))*100;$(id).style.clipPath=rtl?'inset(0 0 0 '+v+'%)':'inset(0 '+v+'% 0 0)';}
function show(id,on){$(id).style.display=on?'':'none';}
// paper sway, periodic over the whole film so the loop is seamless
const sway=(t,i,amp=0.7)=>({r:Math.sin(t*W2*4+i*1.7)*amp,y:Math.sin(t*W2*3+i*2.3)*4});
function drop(id,t,a,base,i,dy=-560){const p=spr(t-a);const w=sway(t,i);T(id,{y:dy*(1-p)+w.y*p,r:base+14*(1-p)*(i%2?1:-1)+w.r*p,op:t<a?0:1});}
function fly(id,t,a,base,i,dx,dy){const p=ei(P(t,a,a+.6));const w=sway(t,i);T(id,{x:dx*p,y:w.y+dy*p,r:base+w.r+(dx>0?50:-50)*p,op:1});}
function lift(id,t,a,base,i){const p=ei(P(t,a,a+.5));const w=sway(t,i);T(id,{y:w.y-1000*p,r:base+w.r+(i%2?20:-20)*p});}
function settle(id,t,base,i){const w=sway(t,i);T(id,{y:w.y,r:base+w.r});}
let TP=[];
function touch(t){ // single finger for the whole film; TP = [[t,x,y,down]...] segments
  const th=$('touch'),rp=$('rip');let seg=null;for(const s of TP){if(t>=s[0][0]-.25&&t<=s[s.length-1][0]+.4){seg=s;break;}}
  if(!seg){th.style.opacity=0;rp.style.opacity=0;return;}
  let x=seg[0][1],y=seg[0][2];for(let i=0;i<seg.length-1;i++){const[a,x0,y0]=seg[i],[b,x1,y1]=seg[i+1];if(t>=a&&t<=b){const p=eio(P(t,a,b));x=x0+(x1-x0)*p;y=y0+(y1-y0)*p;}if(t>b){x=x1;y=y1;}}
  const fin=P(t,seg[0][0]-.25,seg[0][0]),fout=1-P(t,seg[seg.length-1][0]+.1,seg[seg.length-1][0]+.4);
  let s=1;seg.forEach(q=>{if(q[3]){const d=t-q[0];if(d>-.12&&d<.18)s=Math.min(s,.78+.22*Math.abs(d<0?d/.12:d/.18));}});
  T(th,{x,y,s,op:Math.min(fin,fout)});
  let rs=0,ro=0;seg.forEach(q=>{if(q[3]){const d=t-q[0];if(d>=0&&d<.5){rs=1+2.2*eo(d/.5);ro=1-d/.5;}}});T(rp,{x,y,s:rs,op:ro});
}
TP=[
  [[1.05,900,1900,0],[1.45,${sx(195)},${sy(200)},1],[1.9,880,1980,0]],
  [[9.5,960,1900,0],[9.95,${sx(195)},${sy(108 + 228)},1],[10.4,900,1980,0]],
  [[12.75,960,1900,0],[13.0,${sx(190)},${sy(82)},1],[13.3,900,1980,0]],
];
const HOOK=[['h0',-2.5],['h1',1.8],['h2',-1],['h3',1.2],['hYT',5],['hNote',-4],['hNoteAr',2]];
const CH=[['c0',-3],['c1',-1.5],['c2',1.5],['c3',-1]], TG=[['t0',-5],['t1',4],['t2',-3],['t3',3]];
const SU=[['u1',-2],['uYT',6],['u2',1.5],['u3',-1]];
function hookAt(t){
  const vis=t<3.2||t>14.0;show('hook',vis);if(!vis)return;
  HOOK.forEach(([id,b],i)=>{
    if(t<2.4) settle(id,t,b,i);
    else if(t<3.2) fly(id,t,2.4+.035*i,b,i,(i%2?1:-1)*(700+90*i),-200-60*i);
    else if(id==='hNote'||id==='hNoteAr') settle(id,t,b,i);
    else drop(id,t,14.2+.13*i,b,i);
  });
  // arrow + notes: drawn at frame 0, gone with the wind, redrawn at the end
  if(t<3.2){draw('hArrow',1);$('hArrow').style.opacity=1-P(t,2.4,2.7);reveal('hNote',1);reveal('hNoteAr',1,true);$('hNote').style.opacity=1-P(t,2.4,2.7);$('hNoteAr').style.opacity=1-P(t,2.4,2.7);}
  else{$('hArrow').style.opacity=1;$('hNote').style.opacity=1;$('hNoteAr').style.opacity=1;draw('hArrow',P(t,15.0,15.5));reveal('hNote',P(t,15.25,15.8));reveal('hNoteAr',P(t,15.6,16.1),true);}
}
function chanAt(t){
  const vis=t>2.6&&t<9.4;show('chan',vis);if(!vis)return;
  CH.forEach(([id,b],i)=>{if(t<8.7)drop(id,t,2.75+.14*i,b,i);else lift(id,t,8.7+.04*i,b,i);});
  TG.forEach(([id,b],i)=>{if(t<8.6){const a=3.7+.35*i;const p=spr(t-a,9,14);const w=sway(t,i+3);T(id,{s:t<a?0:p,r:b+w.r,y:w.y,op:t<a?0:1});}else{const p=ei(P(t,8.6+.05*i,9.0+.05*i));T(id,{x:500*p,r:b+30*p,op:1-p});}});
}
function subsAt(t){
  const vis=t>8.8&&t<12.9;show('subs',vis);if(!vis)return;
  SU.forEach(([id,b],i)=>{if(t<12.1)drop(id,t,8.95+.14*i,b,i);else lift(id,t,12.1+.04*i,b,i);});
  draw('uRing',P(t,9.3,9.75));reveal('uNote',P(t,10.3,10.75));reveal('uNoteAr',P(t,10.6,11.1),true);
  const o=1-P(t,12.0,12.3);['uRing','uNote','uNoteAr'].forEach(id=>{$(id).style.opacity=o;});
}
function phoneAt(t){
  // phone: settles, tiny breathing (periodic)
  T('ph',{y:Math.sin(t*W2*2)*5,r:Math.sin(t*W2*3+1)*0.4});
  // screens: search (0-2.5) -> channel push (2.5-12.5) -> search pop (12.5-)
  const push=eio(P(t,2.45,2.85)), pop=eio(P(t,12.45,12.85));
  const chX=t<12.45?390*(1-push):390*pop, srX=t<12.45?-110*push:-110*(1-pop);
  $('CH').style.transform='translateX('+chX+'px)';$('SR').style.transform='translateX('+srX+'px)';
  $('CH').style.boxShadow='-10px 0 30px rgba(0,0,0,'+(.18*(chX>0&&chX<390?1:0))+')';
  $('SR').style.filter='brightness('+(1-.25*Math.min(push,1-pop))+')';
  // search card highlight on the tap
  $('SRcard').style.background='rgba(0,0,0,'+(.07*(P(t,1.38,1.48)*(1-P(t,1.9,2.3))))+')';
  // search query: full at the hook, cleared after the pop, typed again
  let q='@AGStudioDev';if(t>12.45){const n=Math.floor(12*P(t,13.05,13.85));q='@AGStudioDev'.slice(0,n);}
  $('SRq').textContent=q;$('SRq').style.color=q?'#0F0F0F':'#AEB2BA';if(t>12.45&&!q){$('SRq').textContent='Search';}
  $('SRcar').style.opacity=t>12.9&&t<14.1&&(t<13.9||Math.floor(t*2.4)%2===0)?1:0;
  $('SRres').style.opacity=t<12.45?1:P(t,13.95,14.25);$('SRsug').style.opacity=t>12.45&&q?1-P(t,13.9,14.05):0;
  // channel: scroll the videos, then back to the top for Subscribe
  const down=eio(P(t,4.3,8.1)), up=eio(P(t,8.15,8.75));const sc=t<8.15?down:1-up;
  $('CHi').style.transform='translateY('+(-1650*sc)+'px)';
  const subd=t>9.97&&t<12.6;$('CHsubt').textContent=subd?'✓ Subscribed':'Subscribe';$('CHsub').style.background=subd?'#F1F2F4':'#0F0F0F';$('CHsub').style.color=subd?'#0F0F0F':'#fff';
  const pr=t>9.85&&t<10.05?.96:1;$('CHsub').style.transform='scale('+pr+')';
}
window.setT=function(t){phoneAt(t);hookAt(t);chanAt(t);subsAt(t);touch(t);};
window.setT(0);
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s" id="poster">${phone}${hook}${chan}${subs}<div class="a touch" id="touch" style="left:0;top:0"></div><div class="a ripple" id="rip" style="left:0;top:0"></div><div class="grain"></div></div><script>${js}window.ready=true;</script></body></html>`;
fs.writeFileSync(path.join(here, 'promo.html'), html);

// ---------- sounds (paper & ink palette, few sounds) ----------
const hits = [
  { t: 0.05, sfx: 'motif', label: 'signature' },
  { t: 1.45, sfx: 'touch', label: 'tap channel' },
  { t: 2.5, sfx: 'rustle', label: 'paper blown + push', opts: { len: 0.7 } },
  { t: 3.0, sfx: 'slap', label: 'title' },
  { t: 3.75, sfx: 'note', label: 'tags', opts: { pitch: 'D5', len: 0.6, gain: 0.16 } },
  { t: 4.8, sfx: 'note', label: 'tags end', opts: { pitch: 'A5', len: 0.6, gain: 0.16 } },
  { t: 8.75, sfx: 'flip', label: 'titles out' },
  { t: 9.2, sfx: 'slap', label: 'see you' },
  { t: 9.35, sfx: 'scribble', label: 'blue ring', opts: { len: 0.4 } },
  { t: 9.95, sfx: 'touch', label: 'tap subscribe' },
  { t: 10.0, sfx: 'success', label: 'subscribed' },
  { t: 12.2, sfx: 'rustle', label: 'papers out', opts: { len: 0.6 } },
  { t: 13.0, sfx: 'touch', label: 'tap search' },
  { t: 13.05, sfx: 'softkeys', label: 'typing', opts: { n: 12, len: 0.8 } },
  { t: 14.45, sfx: 'slap', label: 'titles back' },
  { t: 15.05, sfx: 'scribble', label: 'chalk arrow', opts: { len: 0.45 } },
  { t: 15.45, sfx: 'motif', label: 'signature end' },
];
fs.writeFileSync(path.join(here, 'hits.json'), JSON.stringify(hits, null, 1));
console.log('ok', DUR);

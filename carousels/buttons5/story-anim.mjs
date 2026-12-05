// Animated story (8 s, 1080x1920, 30 fps) built on story.html: the title is there from frame 0 (cover rule),
// the three windows spring in one by one, the question and the profile line follow, a cursor clicks the glass button.
// Each frame is a pure function of t: window.setT(t). Hits for shared/sfx-ag.mjs are written to story-hits.json.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
let src = fs.readFileSync(path.join(here, 'story.html'), 'utf8');
// tag the moving parts
[['left:30px;top:110px', 'w1'], ['left:650px;top:110px', 'w2'], ['left:340px;top:70px', 'w3']].forEach(([k, id]) => {
  const at = src.indexOf(`<div style="position:absolute;${k}`); if (at < 0) throw new Error(id);
  src = src.slice(0, at) + `<div id="${id}" ` + src.slice(at + 5);
});
src = src.replace('<div style="position:absolute;top:1470px', '<div id="q" style="position:absolute;top:1470px')
  .replace('<div class="ar" style="text-align:center;font-size:44px;margin-top:14px">', '<div id="qa" class="ar" style="text-align:center;font-size:44px;margin-top:14px">')
  .replace('<div style="margin-top:34px;', '<div id="pr" style="margin-top:34px;')
  .replace('<div class="h" style="position:absolute;top:400px', '<div id="ti" class="h" style="position:absolute;top:400px')
  .replace('<div class="ar" style="position:absolute;top:840px', '<div id="ta" class="ar" style="position:absolute;top:840px');
const extra = `<svg id="cur" width="64" height="64" viewBox="0 0 24 24" style="position:absolute;left:0;top:0;z-index:20;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))"><path d="M4 2l15 11-6.5 1.2L16 21l-3 1.4-3.4-6.8L5 20z" fill="#fff" stroke="#1B1B1B" stroke-width="1.3" stroke-linejoin="round"/></svg>
<div id="rip" style="position:absolute;width:40px;height:40px;border-radius:50%;border:4px solid #0D99FF;z-index:19;opacity:0"></div>`;
const script = `<script>
const $=id=>document.getElementById(id), cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const spr=(t,k=9,w=14)=>t<=0?0:1-Math.exp(-k*t)*Math.cos(w*t);           // spring 0 -> 1 with a small overshoot
const eo=t=>1-Math.pow(1-cl(t),3), lerp=(a,b,u)=>a+(b-a)*u;
const W={w1:{r:-8,t0:.35},w2:{r:8,t0:.6},w3:{r:0,t0:.85}};
window.setT=function(t){
  for(const id in W){const w=W[id],u=t-w.t0,s=spr(u),bob=t>2.6?Math.sin((t-2.6)*1.6+w.r)*4:0;
    const el=$(id); let press=1;
    if(id==='w3'&&t>3.55&&t<3.85) press=1-0.02*Math.sin((t-3.55)/.3*Math.PI);
    el.style.opacity=cl(u*6); el.style.transform='translateY('+(lerp(520,0,s)+bob)+'px) rotate('+lerp(w.r*2.2,w.r,s)+'deg) scale('+press+')';
    el.style.filter=u>0&&u<.22?'blur('+(1-u/.22)*6+'px)':'none';}
  const fq=(id,t0,d=40)=>{const u=eo((t-t0)/.45);$(id).style.opacity=u;$(id).style.transform='translateY('+(1-u)*d+'px)';};
  $('q').firstElementChild.style.opacity=eo((t-1.7)/.45); $('q').firstElementChild.style.transform='translateY('+(1-eo((t-1.7)/.45))*40+'px)';
  fq('qa',1.9); fq('pr',2.3,24);
  // cursor: comes in from the bottom right, clicks the glass button at 3.6 s, then rests beside it
  const cu=eo((t-2.9)/.65), cx=lerp(1120,600,cu), cy=lerp(1700,1185,cu)+(t>3.55&&t<3.75?6:0);
  $('cur').style.transform='translate('+cx+'px,'+cy+'px)'; $('cur').style.opacity=t<2.9?0:1;
  const ru=(t-3.6)/.6; $('rip').style.opacity=ru>0&&ru<1?(1-ru):0;
  $('rip').style.transform='translate('+(610-20)+'px,'+(1190-20)+'px) scale('+(1+cl(ru)*3)+')';
};
window.setT(0);
</script>`;
src = src.replace('</div></body>', extra + '</div>' + script + '</body>');
fs.writeFileSync(path.join(here, 'story-anim.html'), src);
const hits = [
  { t: 0.05, sfx: 'motif', label: 'signature' },
  { t: 0.55, sfx: 'whoosh', label: 'w1' }, { t: 0.5, sfx: 'thud', label: 'w1 land' },
  { t: 0.8, sfx: 'whoosh', label: 'w2', opts: { pan: 0.4 } }, { t: 0.75, sfx: 'thud', label: 'w2 land', opts: { pan: 0.4 } },
  { t: 1.05, sfx: 'whoosh', label: 'w3' }, { t: 1.0, sfx: 'thud', label: 'w3 land' },
  { t: 1.72, sfx: 'pop', label: 'question' }, { t: 2.3, sfx: 'tick', label: 'profile' },
  { t: 3.6, sfx: 'click', label: 'click button' },
  { t: 6.6, sfx: 'motif', label: 'signature end' },
];
fs.writeFileSync(path.join(here, 'story-hits.json'), JSON.stringify(hits, null, 1));
console.log('story-anim ok');

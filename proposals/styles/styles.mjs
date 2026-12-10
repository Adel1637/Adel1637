// Three new video style proposals (style frames 1080x1920), same topic: "How to design a form people finish".
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const BLUE = '#0D99FF';

// iPhone-like screen at 390 x 820 logical px (1:2.1), scaled by the caller.
function screen({ messy = false, focus = false } = {}) {
  const field = (label, value, o = {}) => messy
    ? `<div class="f m"><span class="${o.typed ? 'typed' : 'ph'}">${o.typed ? value : label}</span></div>`
    : `<div class="lab">${label}</div><div class="f ${o.focus ? 'fo' : ''}"><span class="typed">${value}</span>${o.focus ? '<i class="caret"></i>' : ''}</div>${o.help ? `<div class="help">${o.help}</div>` : ''}`;
  const body = messy ? `
    <div class="h1 m">Sign up</div>
    ${field('Email', 'sam@mail.co', { typed: true })}
    ${field('Password', '••••')}
    ${field('Phone')}
    ${field('Company')}
    ${field('Birthday')}
    <div class="err">Error!</div>
    <div class="btn m">Submit</div>` : `
    <div class="h1">Create account</div>
    <div class="sub">Two fields and you are in.</div>
    ${field('Email', 'sam@mail.co', { focus })}
    ${field('Password', '••••••••••', { help: 'At least 8 characters' })}
    <div class="btn">Create account</div>
    <div class="alt">Already have an account? <b>Log in</b></div>`;
  return `<div class="scr ${messy ? 'messy' : ''}"><div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>${body}</div>`;
}
const phone = (w, inner, extra = '') => `<div class="ph-wrap" style="width:${w}px;height:${Math.round(w * 2.1)}px;${extra}"><div class="ph-in" style="transform:scale(${(w - 28) / 390})">${inner}</div></div>`;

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
body{background:#111;display:flex;flex-direction:column;gap:40px;padding:40px}
.s{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Plex}
.ar{font-family:Ar;font-weight:700;direction:rtl}
.mono{font-family:Mono;font-weight:600;letter-spacing:2px}
/* phone + screen */
.ph-wrap{position:absolute;background:#2A2B2F;border-radius:64px;padding:14px;box-shadow:0 30px 80px rgba(0,0,0,.35)}
.ph-in{width:390px;height:${Math.round(390 * 2.1)}px;transform-origin:0 0;border-radius:50px;overflow:hidden}
.scr{width:390px;height:${Math.round(390 * 2.1)}px;background:#FFFFFF;color:#111827;padding:0 26px;position:relative}
.sb{display:flex;justify-content:space-between;align-items:center;height:54px;font-size:15px;font-weight:600;padding:0 8px}
.isl{width:110px;height:30px;background:#111;border-radius:20px}
.h1{font-size:30px;font-weight:700;margin-top:56px;letter-spacing:-.5px}
.sub{font-size:16px;color:#6B7280;margin-top:8px;margin-bottom:26px}
.lab{font-size:15px;font-weight:600;color:#374151;margin:18px 0 8px}
.f{height:54px;border:1.5px solid #C9CED6;border-radius:12px;display:flex;align-items:center;padding:0 16px;font-size:17px;position:relative}
.f.fo{border:2px solid ${BLUE};box-shadow:0 0 0 4px rgba(13,153,255,.18)}
.caret{width:2px;height:22px;background:${BLUE};margin-left:2px}
.help{font-size:13px;color:#6B7280;margin-top:7px}
.btn{height:56px;background:${BLUE};color:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;margin-top:30px}
.alt{text-align:center;font-size:14px;color:#6B7280;margin-top:20px}.alt b{color:${BLUE}}
.messy .h1{font-size:22px;margin-top:40px;margin-bottom:18px;font-weight:600}
.f.m{border:none;background:#F1F2F4;border-radius:6px;margin-bottom:12px;height:46px}
.ph{color:#C3C6CC}.typed{color:#111827}
.err{color:#E5484D;font-size:12px;margin-top:2px}
.btn.m{width:110px;height:40px;margin:16px 0 0 auto;background:#D9DBDF;color:#8A8F98;font-size:14px;border-radius:6px}

/* ===== STYLE A : studio clair (editorial) ===== */
.A{background:#F3F4F6;color:#111}
.A .top{position:absolute;left:80px;right:80px;top:80px;display:flex;justify-content:space-between;font-size:24px;color:#6B7280;padding-bottom:26px;border-bottom:2px solid #111}
.A .idx{position:absolute;left:80px;top:150px;font-size:24px;color:#111}
.A h1{position:absolute;left:74px;top:210px;font-size:150px;line-height:.98;letter-spacing:-5px;font-weight:700}
.A h1 .k{color:#0A84E0}
.A .arA{position:absolute;right:80px;left:80px;top:1000px;font-size:44px;text-align:right;color:#374151}
.A .rule{position:absolute;left:80px;right:80px;height:2px;background:#111}
.A .note{position:absolute;font-size:22px;color:#6B7280}
.A .big{position:absolute;left:62px;top:170px;font-size:300px;font-weight:700;letter-spacing:-14px;color:#0A84E0;line-height:1}
.A .lt{position:absolute;left:80px;top:500px;font-size:104px;font-weight:700;line-height:1;letter-spacing:-3px}
.A .box{position:absolute;left:80px;right:80px;background:#fff;border:2px solid #111;padding:46px 50px}
.A .box .tag{font-size:22px;margin-bottom:26px;display:flex;justify-content:space-between}
.A .fieldL{font-size:30px;font-weight:600;color:#374151;margin-bottom:14px}
.A .fieldI{height:100px;border:2.5px solid #C9CED6;border-radius:18px;display:flex;align-items:center;padding:0 30px;font-size:38px}
.A .fieldI.nol{background:#F1F2F4;border-color:transparent;color:#111}

/* ===== STYLE B : papier decoupe ===== */
.B{background:#25303C;color:#fff}
.B::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.B .paper{position:absolute;background:#FBFBFA;color:#111;box-shadow:0 2px 0 rgba(0,0,0,.08),0 18px 30px rgba(0,0,0,.35),0 4px 8px rgba(0,0,0,.25)}
.B .strip{padding:10px 34px 16px;font-size:118px;font-weight:700;letter-spacing:-3px;line-height:1}
.B .strip.blue{background:${BLUE};color:#fff}
.B .hand{position:absolute;font-family:Hand;font-weight:700;color:#EAF4FF;font-size:62px}
.B .handar{position:absolute;font-family:HandAr;font-weight:700;color:#EAF4FF;font-size:58px;direction:rtl}
.B svg.ink{position:absolute;overflow:visible}
.B .piece{position:absolute;background:#FBFBFA;border-radius:22px;box-shadow:0 2px 0 rgba(0,0,0,.08),0 22px 34px rgba(0,0,0,.38),0 4px 8px rgba(0,0,0,.25);padding:30px 36px;color:#111}
.B .piece .pl{font-size:30px;font-weight:600;color:#374151;margin-bottom:14px}
.B .piece .pi{height:96px;border:2.5px solid #C9CED6;border-radius:16px;display:flex;align-items:center;padding:0 28px;font-size:36px}
.B .tagp{position:absolute;background:#FBFBFA;color:#111;font-size:34px;font-weight:700;padding:14px 26px;border-radius:8px;box-shadow:0 14px 24px rgba(0,0,0,.35)}

/* ===== STYLE C : avant / apres ===== */
.C{background:#1E1F22;color:#EDEDED}
.C .top{position:absolute;left:80px;right:80px;top:80px;display:flex;justify-content:space-between;font-size:24px;color:#8B8E96}
.C h1{position:absolute;left:80px;right:80px;top:180px;font-size:112px;line-height:1;letter-spacing:-3px;font-weight:700}
.C h1 .k{color:${BLUE}}
.C .arC{position:absolute;left:80px;right:80px;top:560px;font-size:46px;text-align:right;color:#B9BCC3}
.C .half{position:absolute;inset:0}
.C .wipe{position:absolute;width:6px;background:#fff;border-radius:3px;box-shadow:0 0 30px rgba(255,255,255,.35)}
.C .knob{position:absolute;width:76px;height:76px;border-radius:50%;background:#fff;color:#1E1F22;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.5)}
.C .chip{position:absolute;font-size:28px;font-weight:700;padding:14px 24px;border-radius:999px;display:flex;gap:16px;align-items:center}
.C .chip.bad{background:#3A2426;color:#FF8A8E}
.C .chip.good{background:#12324A;color:#7CC8FF}
.C .flag{position:absolute;display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;color:#FF8A8E}
.C .flag i{width:44px;height:44px;border-radius:50%;background:#E5484D;color:#fff;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:24px}
.C .flag.ok{color:#7CC8FF}.C .flag.ok i{background:${BLUE}}
.C .ring{position:absolute;border-radius:50%;border:5px solid rgba(255,255,255,.9);box-shadow:0 0 0 14px rgba(255,255,255,.15)}
.label{position:absolute;left:40px;bottom:40px;font-family:Mono;font-size:20px;letter-spacing:2px;padding:10px 16px;border-radius:8px;background:rgba(0,0,0,.55);color:#fff}
`;

const swipe = (dark) => `<div class="mono" style="position:absolute;left:80px;right:80px;bottom:70px;display:flex;justify-content:space-between;font-size:26px;color:${dark ? '#8B8E96' : '#6B7280'}"><span>SWIPE →</span><span class="ar" style="font-size:30px;letter-spacing:0">اسحب للمزيد</span></div>`;

// ---------- A1 cover ----------
const A1 = `<section class="s A" id="s1">
  <div class="top mono"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
  <h1>HOW TO<br>DESIGN A<br><span class="k">FORM</span><br>PEOPLE<br>FINISH?</h1>
  <div class="arA ar">كيف تصمم نموذجًا يكمله الناس حتى النهاية؟</div>
  ${phone(560, screen({ focus: true }), 'left:440px;top:1130px;transform:rotate(0deg)')}
  <div class="note mono" style="left:80px;top:1180px;line-height:1.7">01 LABELS<br>02 FIELDS<br>03 ERRORS<br>04 BUTTON<br>05 LENGTH</div>
  <div class="label">A · STUDIO CLAIR</div>
</section>`;
// ---------- A2 lesson ----------
const A2 = `<section class="s A" id="s2">
  <div class="top mono"><span>STEP 01 / 05</span><span>FORMS</span></div>
  <div class="big">01</div>
  <div class="lt">KEEP THE<br>LABEL<br>VISIBLE.</div>
  <div class="arA ar" style="top:850px;font-size:46px">اجعل اسم الحقل ظاهرًا دائمًا.</div>
  <div class="box" style="top:1000px">
    <div class="tag mono"><span style="color:#E5484D">✕ PLACEHOLDER ONLY</span><span style="color:#9CA3AF">WHAT IS THIS?</span></div>
    <div class="fieldI nol">sam@mail.co</div>
  </div>
  <div class="box" style="top:1330px">
    <div class="tag mono"><span style="color:#0A84E0">✓ LABEL ABOVE</span><span style="color:#9CA3AF">ALWAYS THERE</span></div>
    <div class="fieldL">Email</div>
    <div class="fieldI" style="border-color:#0A84E0">sam@mail.co</div>
  </div>
  <div class="label">A · STUDIO CLAIR</div>
</section>`;

// ---------- B1 cover ----------
const B1 = `<section class="s B" id="s3">
  <div class="paper strip" style="left:70px;top:190px;transform:rotate(-2.5deg)">HOW TO DESIGN</div>
  <div class="paper strip blue" style="left:150px;top:350px;transform:rotate(1.8deg);font-size:200px;padding:6px 40px 22px">FORM</div>
  <div class="paper strip" style="left:90px;top:600px;transform:rotate(-1deg)">PEOPLE FINISH?</div>
  <div class="paper ar" style="right:80px;top:780px;transform:rotate(1.2deg);font-size:44px;padding:16px 30px 22px">كيف تصمم نموذجًا يكمله الناس؟</div>
  <div class="tagp" style="left:120px;top:1050px;transform:rotate(-6deg)">Email</div>
  <div class="piece" style="left:150px;top:1140px;width:780px;transform:rotate(2deg)"><div class="pi">sam@mail.co</div></div>
  <div class="piece" style="left:110px;top:1360px;width:780px;transform:rotate(-1.5deg)"><div class="pl">Password</div><div class="pi">••••••••••</div></div>
  <div class="paper" style="left:300px;top:1640px;width:560px;height:110px;border-radius:20px;background:${BLUE};color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:700;transform:rotate(3deg)">Create account</div>
  <svg class="ink" style="left:0;top:0" width="1080" height="1920"><path d="M 300 1010 C 360 950 470 960 520 1010" fill="none" stroke="#EAF4FF" stroke-width="5" stroke-linecap="round"/><path d="M 505 990 L 522 1012 L 496 1018" fill="none" stroke="#EAF4FF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="hand" style="left:540px;top:960px;transform:rotate(-4deg)">keep me!</div>
  <div class="label">B · PAPIER DÉCOUPÉ</div>
</section>`;
// ---------- B2 lesson ----------
const B2 = `<section class="s B" id="s4">
  <div class="tagp" style="left:80px;top:150px;transform:rotate(-3deg);background:${BLUE};color:#fff">STEP 1</div>
  <div class="paper strip" style="left:80px;top:280px;transform:rotate(-1.5deg);font-size:96px">KEEP THE LABEL</div>
  <div class="paper strip" style="left:200px;top:420px;transform:rotate(1.5deg);font-size:96px">VISIBLE.</div>
  <div class="paper ar" style="right:80px;top:600px;transform:rotate(-1deg);font-size:44px;padding:16px 30px 22px">اجعل اسم الحقل ظاهرًا دائمًا.</div>
  <div class="piece" style="left:110px;top:860px;width:800px;transform:rotate(-2deg);opacity:.92"><div class="pi" style="background:#F1F2F4;border-color:transparent;color:#111">sam@mail.co</div></div>
  <div class="hand" style="left:140px;top:1040px;color:#FF9EA1;transform:rotate(-3deg)">...email? name? who knows</div>
  <svg class="ink" style="left:0;top:0" width="1080" height="1920"><path d="M 120 880 L 930 1010 M 930 880 L 120 1010" stroke="#FF9EA1" stroke-width="7" stroke-linecap="round"/></svg>
  <div class="piece" style="left:150px;top:1260px;width:800px;transform:rotate(1.5deg)"><div class="pl">Email</div><div class="pi" style="border-color:${BLUE}">sam@mail.co</div></div>
  <svg class="ink" style="left:0;top:0" width="1080" height="1920"><ellipse cx="250" cy="1318" rx="120" ry="52" fill="none" stroke="#EAF4FF" stroke-width="5" transform="rotate(-4 250 1318)"/><path d="M 380 1250 C 470 1170 560 1170 620 1190" fill="none" stroke="#EAF4FF" stroke-width="5" stroke-linecap="round"/></svg>
  <div class="hand" style="left:630px;top:1130px;transform:rotate(-5deg)">always there</div>
  <div class="handar" style="left:520px;top:1560px;transform:rotate(-3deg)">ظاهر دائمًا</div>
  <div class="label">B · PAPIER DÉCOUPÉ</div>
</section>`;

// ---------- C1 cover (before / after, side by side) ----------
const C1 = `<section class="s C" id="s5">
  <div class="top mono"><span>LEARN UI/UX</span><span>AG STUDIO</span></div>
  <h1>HOW TO DESIGN A <span class="k">FORM</span> PEOPLE FINISH?</h1>
  <div class="arC ar">كيف تصمم نموذجًا يكمله الناس حتى النهاية؟</div>
  ${phone(440, screen({ messy: true }), 'left:70px;top:900px;transform:rotate(-4deg);filter:saturate(.6) brightness(.85)')}
  ${phone(440, screen({ focus: true }), 'left:570px;top:880px;transform:rotate(3deg)')}
  <div class="chip bad" style="left:110px;top:760px">BEFORE <span class="ar" style="font-size:28px">قبل</span></div>
  <div class="chip good" style="left:620px;top:760px">AFTER <span class="ar" style="font-size:28px">بعد</span></div>
  <div class="knob" style="left:502px;top:1300px;z-index:3">→</div>
  <div class="label">C · AVANT / APRÈS</div>
</section>`;
// ---------- C2 lesson (zoomed fix) ----------
const C2 = `<section class="s C" id="s6">
  <div class="top mono"><span>FIX 1 / 5</span><span>FORMS</span></div>
  <h1 style="font-size:96px">KEEP THE <span class="k">LABEL</span> VISIBLE.</h1>
  <div class="arC ar" style="top:420px">اجعل اسم الحقل ظاهرًا دائمًا.</div>
  <div class="chip bad" style="left:80px;top:600px">BEFORE <span class="ar" style="font-size:28px">قبل</span></div>
  <div style="position:absolute;left:80px;right:80px;top:700px;height:330px;border-radius:40px;overflow:hidden;background:#fff;padding:60px 56px">
    <div style="height:110px;background:#F1F2F4;border-radius:12px;display:flex;align-items:center;padding:0 34px;font-size:42px;color:#111">sam@mail.co</div>
    <div style="height:110px;background:#F1F2F4;border-radius:12px;display:flex;align-items:center;padding:0 34px;font-size:42px;color:#C3C6CC;margin-top:24px">Password</div>
  </div>
  <div class="flag" style="left:80px;top:1060px"><i>✕</i>Typed text hides the hint. What was this field?</div>
  <div class="chip good" style="left:80px;top:1200px">AFTER <span class="ar" style="font-size:28px">بعد</span></div>
  <div style="position:absolute;left:80px;right:80px;top:1300px;height:420px;border-radius:40px;overflow:hidden;background:#fff;padding:50px 56px">
    <div style="font-size:34px;font-weight:600;color:#374151;margin-bottom:16px">Email</div>
    <div style="height:110px;border:3px solid ${BLUE};box-shadow:0 0 0 8px rgba(13,153,255,.18);border-radius:16px;display:flex;align-items:center;padding:0 34px;font-size:42px;color:#111">sam@mail.co</div>
    <div style="font-size:34px;font-weight:600;color:#374151;margin:30px 0 0">Password</div>
  </div>
  <div class="flag ok" style="left:80px;top:1750px"><i>✓</i>The label stays above, even while typing.</div>
  <div class="ring" style="left:96px;top:1336px;width:150px;height:76px;border-radius:40px"></div>
  <div class="label" style="bottom:auto;top:150px;left:auto;right:80px">C · AVANT / APRÈS</div>
</section>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${A1}${A2}${B1}${B2}${C1}${C2}</body></html>`;
fs.writeFileSync(path.join(here, 'styles.html'), html);
console.log('ok');

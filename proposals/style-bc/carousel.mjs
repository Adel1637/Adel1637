// TikTok carousel in the new "paper + before / after" style (sample: forms). 1080x1920 images, SWIPE on each.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const BLUE = '#0D99FF', RED = '#E5484D';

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
.s{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Plex;background:#252E38;color:#fff}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:overlay;z-index:50;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}
.a{position:absolute}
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
.handar{font-family:HandAr;font-weight:700;direction:rtl;white-space:nowrap}
svg.ink{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
svg.ink *{fill:none;stroke-linecap:round;stroke-linejoin:round}
.chip{font-size:28px;font-weight:700;padding:12px 24px;border-radius:999px;display:flex;gap:14px;align-items:center;white-space:nowrap}
.chip.bad{background:#3A2426;color:#FF8A8E}
.chip.good{background:#12324A;color:#7CC8FF}
.ph-wrap{position:absolute;width:420px;height:882px;background:#2A2B2F;border-radius:58px;padding:13px;box-shadow:0 34px 70px rgba(0,0,0,.45)}
.ph-in{position:absolute;left:13px;top:13px;width:390px;height:819px;transform:scale(${(420 - 26) / 390});transform-origin:0 0;border-radius:44px;overflow:hidden}
.scr{position:absolute;inset:0;background:#fff;color:#111827}
.sb{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;height:54px;font-size:15px;font-weight:600;padding:0 30px}
.isl{width:110px;height:30px;background:#111;border-radius:20px}
.h1{position:absolute;left:26px;top:100px;font-size:30px;font-weight:700;letter-spacing:-.5px}
.sub{position:absolute;left:26px;top:146px;font-size:16px;color:#6B7280}
.lab{position:absolute;left:26px;font-size:15px;font-weight:600;color:#374151}
.in{position:absolute;left:26px;width:338px;height:54px;border-radius:12px;display:flex;align-items:center;padding:0 16px;font-size:17px;color:#111827}
.in.grey{background:#F1F2F4}.in.line{border:1.5px solid #C9CED6}
.phc{color:#AEB2BA}
.btn{position:absolute;left:26px;width:338px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;color:#fff;background:${BLUE}}
.f2{position:absolute;left:0;width:390px;height:70px}.f2 .lab{top:0}.f2 .in{top:22px;height:46px}
.note{position:absolute;left:26px;right:26px;font-family:Hand;font-weight:700;font-size:42px;line-height:1.05}
.notear{position:absolute;right:26px;font-family:HandAr;font-weight:700;font-size:36px;direction:rtl}
.swipe{position:absolute;left:80px;right:80px;bottom:70px;display:flex;justify-content:space-between;align-items:center}
`;
const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
const phone = (x, y, r, screen) => `<div class="ph-wrap" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><div class="ph-in">${screen}</div></div>`;
const swipe = `<div class="swipe"><div class="tagp mono" style="transform:rotate(-2deg);font-size:30px">SWIPE →</div><div class="ar" style="font-size:40px;color:#EAF4FF">اسحب للمزيد</div></div>`;
const lessonHead = (fix, t1, t2, s2x, ar) => `
  <div class="a tagp mono" style="left:80px;top:120px;background:${BLUE};color:#fff;font-size:28px;transform:rotate(-3deg)">${fix}</div>
  <div class="a paper strip" style="left:80px;top:230px;font-size:92px;transform:rotate(-1.5deg)">${t1}</div>
  <div class="a paper strip" style="left:${s2x}px;top:365px;font-size:92px;transform:rotate(1.5deg)">${t2}</div>
  <div class="a paper ar" style="right:80px;top:525px;font-size:44px;padding:16px 30px 22px;transform:rotate(-1deg)">${ar}</div>
  <div class="a chip bad" style="left:90px;top:690px;transform:rotate(-3deg)">BEFORE <span class="ar" style="font-size:28px">قبل</span></div>
  <div class="a chip good" style="left:600px;top:690px;transform:rotate(2deg)">AFTER <span class="ar" style="font-size:28px">بعد</span></div>`;

// ---------- 1 · cover (paper hook, arrow and underline already drawn) ----------
const s1 = `<section class="s" id="s1">
  <div class="a paper strip" style="left:70px;top:170px;transform:rotate(-2.5deg)">HOW TO DESIGN</div>
  <div class="a paper strip blue" style="left:150px;top:330px;font-size:200px;padding:6px 40px 22px;transform:rotate(1.8deg)">FORM</div>
  <div class="a paper strip" style="left:90px;top:580px;transform:rotate(-1deg)">PEOPLE FINISH?</div>
  <div class="a paper ar" style="right:80px;top:760px;font-size:46px;padding:16px 30px 22px;transform:rotate(1.2deg)">كيف تصمم نموذجًا يكمله الناس؟</div>
  <div class="a tagp" style="left:120px;top:1010px;transform:rotate(-6deg)">Email</div>
  <div class="a piece" style="left:150px;top:1100px;width:780px;transform:rotate(2deg)"><div class="pi">sam@mail.co</div></div>
  <div class="a piece" style="left:110px;top:1320px;width:780px;transform:rotate(-1.5deg)"><div class="pl">Password</div><div class="pi">••••••••••</div></div>
  <div class="a paper" style="left:270px;top:1590px;width:560px;height:110px;border-radius:20px;background:${BLUE};color:#fff;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:700;transform:rotate(3deg)">Create account</div>
  <svg class="ink" width="1080" height="1920"><path d="M 300 970 C 360 910 470 920 520 970 M 505 950 L 522 972 L 496 978" stroke="#EAF4FF" stroke-width="5"/><path d="M 190 560 C 380 545 600 570 820 550" stroke="#EAF4FF" stroke-width="7"/></svg>
  <div class="a hand" style="left:540px;top:915px;transform:rotate(-4deg)">keep me!</div>
  ${swipe}<div class="grain"></div></section>`;

// ---------- 2 · lesson 1 : keep the label visible ----------
const l1before = `<div class="scr">${sb}<div class="h1">Create account</div><div class="sub">Two fields and you are in.</div>
  <div class="in grey" style="top:232px">sam@mail.co</div>
  <div class="in grey" style="top:331px"><span class="phc">Password</span></div>
  <div class="btn" style="top:420px">Create account</div>
  <svg class="ink" width="390" height="819"><path d="M 14 236 C 120 214 300 214 374 240 C 398 268 360 296 200 298 C 80 300 10 292 12 262 C 13 248 30 238 52 232" stroke="${RED}" stroke-width="4"/></svg>
  <div class="note" style="top:540px;color:${RED}">...wait, what<br>was this field?</div>
  <div class="notear" style="top:660px;color:${RED}">ما هذا الحقل؟</div></div>`;
const l1after = `<div class="scr">${sb}<div class="h1">Create account</div><div class="sub">Two fields and you are in.</div>
  <div class="lab" style="top:205px">Email</div>
  <div class="in line" style="top:232px;border:2px solid ${BLUE};box-shadow:0 0 0 4px rgba(13,153,255,.18)">sam@mail.co</div>
  <div class="lab" style="top:304px">Password</div><div class="in line" style="top:331px"></div>
  <div class="btn" style="top:420px">Create account</div>
  <svg class="ink" width="390" height="819"><path d="M 16 212 C 30 190 90 190 100 210 C 108 228 60 234 34 230 C 14 226 10 214 22 204" stroke="${BLUE}" stroke-width="4"/><path d="M 200 196 C 170 190 140 196 112 208 M 126 196 L 110 209 L 128 216" stroke="${BLUE}" stroke-width="3.5"/></svg>
  <div class="note" style="top:172px;left:208px;color:${BLUE};font-size:36px">always there</div>
  <div class="notear" style="top:520px;color:${BLUE};font-size:40px">ظاهر دائمًا</div></div>`;
const s2 = `<section class="s" id="s2">${lessonHead('FIX 1 / 2', 'KEEP THE LABEL', 'VISIBLE.', 200, 'اجعل اسم الحقل ظاهرًا دائمًا.')}
  ${phone(70, 790, -3, l1before)}${phone(590, 790, 2, l1after)}
  ${swipe}<div class="grain"></div></section>`;

// ---------- 3 · lesson 2 : ask only what you need ----------
const F = ['Name', 'Email', 'Phone', 'Company', 'Birthday', 'Password'], FV = ['Sam Lee', 'sam@mail.co'];
const fields = (list) => list.map((f, i) => `<div class="f2" style="top:${150 + 72 * i}px"><div class="lab">${f}</div><div class="in line">${FV[F.indexOf(f)] || ''}</div></div>`).join('');
const l2before = `<div class="scr">${sb}<div class="h1">Sign up</div>${fields(F)}
  <div class="btn" style="top:590px;background:#D9DBDF;color:#8A8F98">Continue</div>
  <div class="note" style="top:664px;color:${RED}">6 fields? I'm out.</div>
  <div class="notear" style="top:725px;color:${RED}">طويل جدًا</div></div>`;
const l2after = `<div class="scr">${sb}<div class="h1">Sign up</div>${fields(['Name', 'Email', 'Password'])}
  <div class="btn" style="top:374px">Create account</div>
  <svg class="ink" width="390" height="819"><path d="M 170 520 C 140 500 115 475 100 448 M 94 472 L 98 446 L 120 456" stroke="${BLUE}" stroke-width="3.5"/></svg>
  <div class="note" style="top:510px;left:170px;color:${BLUE}">only what<br>you need</div>
  <div class="notear" style="top:630px;color:${BLUE}">فقط ما تحتاجه</div></div>`;
const s3 = `<section class="s" id="s3">${lessonHead('FIX 2 / 2', 'ASK ONLY', 'WHAT YOU NEED.', 120, 'اطلب فقط ما تحتاج إليه.')}
  <div class="a tagp" style="left:330px;top:686px;transform:rotate(4deg);font-size:28px;padding:10px 18px">6 fields</div>
  <div class="a tagp" style="left:850px;top:686px;transform:rotate(-3deg);font-size:28px;padding:10px 18px;color:${BLUE}">3 fields</div>
  ${phone(70, 790, -3, l2before)}${phone(590, 790, 2, l2after)}
  ${swipe}<div class="grain"></div></section>`;

// ---------- 4 · end : recap on paper + visit my profile ----------
const s4 = `<section class="s" id="s4" style="background:${BLUE}">
  <div class="a" style="left:80px;top:230px;font-size:150px;font-weight:700;letter-spacing:-4px;line-height:1">Keep it<br>simple.</div>
  <div class="a ar" style="right:80px;top:560px;font-size:80px">اجعلها بسيطة.</div>
  <div class="a piece" style="left:90px;top:760px;width:900px;transform:rotate(-1.5deg);padding:46px 50px">
    <div class="mono" style="font-size:24px;color:#6B7280;margin-bottom:26px">FORMS · CHECKLIST</div>
    <div style="display:flex;align-items:center;gap:26px;font-size:46px;font-weight:700"><span style="font-family:Hand;color:${BLUE};font-size:70px">✓</span>Keep the label visible</div>
    <div class="ar" style="font-size:36px;color:#374151;margin:6px 0 30px;text-align:right">اجعل اسم الحقل ظاهرًا دائمًا.</div>
    <div style="display:flex;align-items:center;gap:26px;font-size:46px;font-weight:700"><span style="font-family:Hand;color:${BLUE};font-size:70px">✓</span>Ask only what you need</div>
    <div class="ar" style="font-size:36px;color:#374151;margin-top:6px;text-align:right">اطلب فقط ما تحتاج إليه.</div>
  </div>
  <div class="a paper" style="left:120px;top:1370px;width:840px;padding:40px 46px;border-radius:24px;transform:rotate(1.5deg)">
    <div style="font-size:52px;font-weight:700">Visit my profile</div>
    <div style="font-size:30px;font-weight:600;color:#6B7280;margin-top:8px">for more UI/UX tutorials</div>
    <div class="ar" style="font-size:44px;margin-top:24px;text-align:right">زُر حسابي لمزيد من دروس UI/UX</div>
  </div>
  <div class="grain"></div></section>`;

fs.writeFileSync(path.join(here, 'carousel.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${s1}${s2}${s3}${s4}</body></html>`);
console.log('slides 4');

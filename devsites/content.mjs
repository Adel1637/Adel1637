// "How to learn to code for free: 6 sites, in order" — shared content: 6 free sites, each shown as a beginner
// mistake (BEFORE) and what the site gives you (AFTER) on a phone (logical 390 x 819). Generic, fictional
// interfaces: no site is redrawn, its name only appears as text (no logos were provided).
import { BLUE, RED, screenCss as baseScreen } from '../appfirst/content.mjs';
export { BLUE, RED };
export const GREEN = '#1A7F37';
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const screenCss = baseScreen + `
.url{position:absolute;left:16px;right:16px;top:54px;height:34px;border-radius:10px;background:#F1F2F4;font-family:Plex;font-size:13px;color:#6B7280;display:flex;align-items:center;justify-content:center}
.res{position:absolute;left:16px;right:16px;height:56px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #EEF0F2}
.res .th{width:72px;height:42px;border-radius:8px;background:#DDE2E8;flex:none;position:relative}
.res .th:after{content:'';position:absolute;left:30px;top:13px;border-left:14px solid #fff;border-top:8px solid transparent;border-bottom:8px solid transparent}
.res .tt{font-size:16px;font-weight:700;line-height:1.15}.res .ts{font-size:12px;color:#9CA3AF;margin-top:2px}
.node{position:absolute;left:96px;right:20px;height:60px;border-radius:14px;background:#F1F2F4;display:flex;align-items:center;padding:0 18px;font-size:18px;font-weight:700}
.dot{position:absolute;left:46px;width:28px;height:28px;border-radius:50%;border:3px solid #C9CED6;background:#fff}
.dot.done{background:${BLUE};border-color:${BLUE}}.dot.done:after{content:'✓';position:absolute;left:5px;top:-1px;color:#fff;font-size:16px;font-weight:700}
.dot.now{border-color:${BLUE};border-width:5px}
.codebox{position:absolute;left:16px;right:16px;border-radius:14px;background:#F4F5F7;padding:12px 16px;font-family:Mono;font-weight:600;font-size:15px;line-height:30px;white-space:pre;color:#111827}
.codebox .kw{color:#0A6CC2}.codebox .cm{color:#9CA3AF}.codebox .st{color:${GREEN}}
.wk{position:absolute;left:16px;right:16px;height:54px;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;gap:14px;font-size:17px;font-weight:700}
.wk .n{font-family:Mono;font-size:13px;color:#9CA3AF;width:62px}
.wk .c{margin-left:auto;width:26px;height:26px;border-radius:50%;border:2px solid #C9CED6}
.wk .c.on{background:${BLUE};border-color:${BLUE}}
.okbar{position:absolute;left:16px;right:16px;height:52px;border-radius:12px;background:#E6F4EA;color:${GREEN};font-weight:700;font-size:17px;display:flex;align-items:center;padding:0 16px}
.badbar{position:absolute;left:16px;right:16px;height:52px;border-radius:12px;background:#FDECEC;color:${RED};font-family:Mono;font-weight:600;font-size:14px;display:flex;align-items:center;padding:0 16px}
.pcard{position:absolute;border-radius:16px;background:#F1F2F4;padding:12px;font-size:15px;font-weight:700}
.pcard .im{height:70px;border-radius:10px;background:#DDE2E8;margin-bottom:10px}
.pcard .ps{font-size:12px;font-weight:600;color:#9CA3AF;margin-top:2px}
`;

const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
const ink = (id, d, color, w = 4) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
const svg = (inner) => `<svg class="sink" width="390" height="819">${inner}</svg>`;
// hand-drawn loop around a box
export const ring = (x0, y0, x1, y1) => { const w = x1 - x0, h = y1 - y0; return `M ${x0 + w * .02} ${y0 + h * .1} C ${x0 + w * .3} ${y0 - h * .12} ${x0 + w * .8} ${y0 - h * .1} ${x1} ${y0 + h * .12} C ${x1 + w * .03} ${y0 + h * .45} ${x1 + w * .01} ${y1 - h * .1} ${x1 - w * .05} ${y1} C ${x0 + w * .6} ${y1 + h * .14} ${x0 + w * .2} ${y1 + h * .12} ${x0 + w * .01} ${y1 - h * .06} C ${x0 - w * .02} ${y1 - h * .4} ${x0 - w * .02} ${y0 + h * .4} ${x0 + w * .05} ${y0 + h * .06}`; };

// --------------------------------------------------------------------------------------------------
export const LESSONS = [
  { // 1 · roadmap.sh
    P: 'A', fix: 'SITE 1 / 6', t1: 'PICK A PATH', t2: 'roadmap.sh', s2x: 260, ar: 'اختر مسارك أولًا.',
    chapter: 'roadmap.sh · اختر مسارك', url: 'roadmap.sh', what: 'Free roadmaps for every path', whatAr: 'خرائط تعلّم مجانية لكل مسار',
    before: (P) => `<div class="scr">${sb}<div class="url">search: learn to code</div>
      ${[['React in 1 hour', 'video'], ['Python full course', 'video'], ['Docker crash course', 'video'], ['Learn Rust fast', 'video'], ['AI for beginners', 'video'], ['Java in 10 minutes', 'video'], ['Become a dev fast', 'video']]
        .map((r, i) => `<div class="res" id="${P}r${i}" style="top:${104 + 62 * i}px"><div class="th"></div><div><div class="tt">${r[0]}</div><div class="ts">${r[1]}</div></div></div>`).join('')}
      ${svg(ink(P + 'bi', ring(8, 100, 382, 540), RED))}</div>`,
    nr: 7,
    after: (P) => `<div class="scr">${sb}<div class="h1" style="top:70px">Frontend path</div><div class="sub" style="top:114px">Step by step, in order</div>
      <div style="position:absolute;left:59px;top:186px;width:3px;height:380px;background:#E5E7EB"></div>
      ${['HTML', 'CSS', 'JavaScript', 'Git and GitHub', 'A framework'].map((n, i) => `<div id="${P}e${i}"><div class="dot ${i < 2 ? 'done' : i === 2 ? 'now' : ''}" style="top:${182 + 90 * i}px"></div>
        <div class="node" style="top:${166 + 90 * i}px${i === 2 ? `;background:#EAF4FF;color:${BLUE}` : i > 2 ? ';color:#9CA3AF' : ''}">${n}${i === 2 ? '<span style="margin-left:auto;font-size:12px;font-family:Mono">YOU ARE HERE</span>' : ''}</div></div>`).join('')}
      ${svg(ink(P + 'gi', ring(88, 336, 378, 410), BLUE))}</div>`,
    ne: 5, tapA: [230, 376],
    bad: ['20 tutorials,<br>no plan', 'دروس كثيرة بلا خطة'], good: ['one path,<br>step by step', 'مسار واحد خطوة بخطوة'],
    cB: { top: 590, en: '20 tutorials, no plan', ar: 'دروس كثيرة بلا خطة', artop: 650 },
    cA: { top: 640, en: 'one path, step by step', ar: 'مسار واحد خطوة بخطوة', artop: 700 },
    mistake: ['Jumping between random tutorials with no plan.', 'التنقل بين دروس عشوائية بلا خطة.'],
    doit: ['Pick one roadmap (frontend, backend…) and follow it in order.', 'اختر خريطة واحدة (واجهات أو خوادم…) واتبعها بالترتيب.'],
  },
  { // 2 · CS50
    P: 'B', fix: 'SITE 2 / 6', t1: 'LEARN THE BASICS', t2: 'CS50', s2x: 420, ar: 'افهم كيف يعمل الكود.',
    chapter: 'CS50 · افهم الأساسيات', url: 'cs50.harvard.edu/x', what: "Harvard's free intro course", whatAr: 'دورة هارفارد المجانية للمبتدئين',
    before: (P) => `<div class="scr">${sb}<div class="sub" style="top:70px" id="${P}r0">Pasted from a forum</div>
      <div class="codebox" id="${P}r1" style="top:100px;height:240px">#include &lt;cs50.h&gt;
#include &lt;stdio.h&gt;
<i class="kw">int</i> main(void)
{
    <i class="kw">int</i> x = get_int(<i class="st">"x: "</i>)
    printf(<i class="st">"%i\\n"</i>, x);
}</div>
      <div class="badbar" id="${P}r2" style="top:356px">error: expected ';'</div>
      <div id="${P}r3" style="position:absolute;left:22px;top:424px;font-family:Hand;font-weight:700;font-size:44px;color:${RED}">???</div>
      ${svg(ink(P + 'bi', ring(8, 346, 382, 420), RED))}</div>`,
    nr: 4,
    after: (P) => `<div class="scr">${sb}<div class="h1" style="top:70px">Intro to CS</div><div class="sub" style="top:114px">Free course · lectures + problem sets</div>
      ${[['WEEK 0', 'Scratch', 1], ['WEEK 1', 'C', 1], ['WEEK 2', 'Arrays', 0], ['WEEK 3', 'Algorithms', 0], ['WEEK 4', 'Memory', 0], ['THEN', 'Python, SQL, web', 0]]
        .map((r, i) => `<div class="wk" id="${P}e${i}" style="top:${150 + 56 * i}px${i === 2 ? ';background:#EAF4FF;border-radius:12px;padding:0 10px;left:8px;right:8px' : ''}"><span class="n">${r[0]}</span>${r[1]}<span class="c${r[2] ? ' on' : ''}"></span></div>`).join('')}
      ${svg(ink(P + 'gi', ring(4, 260, 386, 320), BLUE))}</div>`,
    ne: 6, tapA: [195, 289],
    bad: ['copy-paste,<br>no idea why', 'نسخ ولصق بلا فهم'], good: ['how code<br>really works', 'كيف يعمل الكود فعلًا'],
    cB: { top: 520, en: 'copy-paste, no idea why', ar: 'نسخ ولصق بلا فهم', artop: 580 },
    cA: { top: 520, en: 'how code really works', ar: 'كيف يعمل الكود فعلًا', artop: 580 },
    mistake: ['Copying code you don\'t understand.', 'نسخ كود لا تفهمه.'],
    doit: ['Take a free computer science course like CS50 to learn how code really works.', 'خذ دورة مجانية في علوم الحاسوب مثل CS50 لتفهم كيف يعمل الكود فعلًا.'],
  },
  { // 3 · freeCodeCamp (or The Odin Project)
    P: 'C', fix: 'SITE 3 / 6', t1: 'LEARN BY CODING', t2: 'freeCodeCamp', s2x: 200, ar: 'تعلّم بكتابة الكود.',
    chapter: 'freeCodeCamp · تعلّم بكتابة الكود', url: 'freecodecamp.org', what: 'or The Odin Project', whatAr: 'أو The Odin Project',
    before: (P) => `<div class="scr">${sb}
      <div id="${P}r0" style="position:absolute;left:16px;right:16px;top:70px;height:200px;border-radius:16px;background:#2F3237">
        <div style="position:absolute;left:164px;top:72px;border-left:46px solid #fff;border-top:28px solid transparent;border-bottom:28px solid transparent"></div>
        <div style="position:absolute;left:16px;right:16px;bottom:16px;height:5px;border-radius:3px;background:#555A61"><div style="width:52%;height:5px;border-radius:3px;background:${BLUE}"></div></div></div>
      <div id="${P}r1" style="position:absolute;left:18px;top:292px;font-size:19px;font-weight:700">Coding full course · part 1</div>
      <div class="sub" style="top:316px">Up next</div>
      ${['Part 2', 'Part 3', 'Part 4'].map((n, i) => `<div class="res" id="${P}r${i + 2}" style="top:${344 + 60 * i}px"><div class="th"></div><div><div class="tt">Coding full course · ${n}</div><div class="ts">video</div></div></div>`).join('')}
      ${svg(ink(P + 'bi', ring(8, 62, 382, 276), RED))}</div>`,
    nr: 5,
    after: (P) => `<div class="scr">${sb}
      <div id="${P}e0" style="position:absolute;left:18px;right:18px;top:70px"><div style="font-family:Mono;font-weight:600;font-size:13px;color:#9CA3AF;letter-spacing:1px">STEP 3</div><div style="font-size:20px;font-weight:700;margin-top:6px;line-height:1.25">Add an h1 that says Hello.</div></div>
      <div class="codebox" id="${P}e1" style="top:150px;height:124px">&lt;body&gt;
<span style="background:#CFE8FF;border-radius:4px">  &lt;h1&gt;Hello&lt;/h1&gt;</span>
&lt;/body&gt;</div>
      <div class="bigbtn" id="${P}e2" style="top:292px">Check your code</div>
      <div class="okbar" id="${P}ok" style="top:366px">✓ Tests passed</div>
      ${svg(ink(P + 'gi', ring(8, 358, 382, 424), BLUE))}</div>`,
    ne: 3, tapA: [195, 321], ok: true,
    bad: ['watching<br>≠ coding', 'المشاهدة ليست برمجة'], good: ['you code at<br>every step', 'تكتب الكود في كل خطوة'],
    cB: { top: 540, en: 'watching ≠ coding', ar: 'المشاهدة ليست برمجة', artop: 600 },
    cA: { top: 470, en: 'you code at every step', ar: 'تكتب الكود في كل خطوة', artop: 530 },
    mistake: ['Watching hours of videos without writing code.', 'مشاهدة ساعات من الفيديو دون كتابة كود.'],
    doit: ['Follow a free course where you code at every step: freeCodeCamp or The Odin Project.', 'اتبع دورة مجانية تكتب فيها الكود في كل خطوة: freeCodeCamp أو The Odin Project.'],
  },
  { // 4 · MDN Web Docs
    P: 'D', fix: 'SITE 4 / 6', t1: 'CHECK THE DOCS', t2: 'MDN Web Docs', s2x: 220, ar: 'ابحث في المرجع الموثوق.',
    chapter: 'MDN Web Docs · المرجع الموثوق', url: 'developer.mozilla.org', what: 'HTML, CSS and JavaScript docs', whatAr: 'مرجع موثوق لتقنيات الويب',
    before: (P) => `<div class="scr">${sb}<div class="url">forum: how to center text?</div>
      <div id="${P}r0" style="position:absolute;left:18px;top:104px;font-size:20px;font-weight:700">How to center text?</div>
      <div class="sub" id="${P}r1" style="top:136px">asked 13 years ago · ✓ accepted answer</div>
      <div class="codebox" id="${P}r2" style="top:172px;height:126px">&lt;center&gt;
  &lt;font color="red"&gt;Hi&lt;/font&gt;
&lt;/center&gt;</div>
      ${svg(ink(P + 'bi', ring(8, 164, 382, 306), RED))}</div>`,
    nr: 3,
    after: (P) => `<div class="scr">${sb}<div class="h1" style="top:70px" id="${P}e0">text-align</div><div class="sub" style="top:114px">CSS property</div>
      <div class="codebox" id="${P}e1" style="top:150px;height:64px">h1 { <i class="kw">text-align</i>: center; }</div>
      <div id="${P}e2" style="position:absolute;left:16px;right:16px;top:232px;height:110px;border-radius:14px;border:1.5px solid #E5E7EB;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-family:Mono;font-size:11px;color:#9CA3AF;letter-spacing:1px">RESULT</div><div style="font-size:30px;font-weight:700;margin-top:6px">Hi</div></div>
      <div id="${P}e3" style="position:absolute;left:16px;right:16px;top:360px"><div style="font-size:14px;font-weight:700;color:#374151">Works in all modern browsers</div>
        <div style="display:flex;gap:8px;margin-top:10px">${['Chrome', 'Firefox', 'Safari', 'Edge'].map((b) => `<span style="flex:1;height:36px;border-radius:10px;background:#E6F4EA;color:#1A7F37;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center">✓ ${b}</span>`).join('')}</div></div>
      ${svg(ink(P + 'gi', ring(8, 142, 382, 222), BLUE))}</div>`,
    ne: 4,
    bad: ['old answers,<br>old code', 'إجابات قديمة وكود قديم'], good: ['clear and<br>up to date', 'مرجع واضح ومحدَّث'],
    cB: { top: 380, en: 'old answers, old code', ar: 'إجابات قديمة وكود قديم', artop: 440 },
    cA: { top: 470, en: 'clear and up to date', ar: 'مرجع واضح ومحدَّث', artop: 530 },
    mistake: ['Trusting old answers with outdated code.', 'الثقة بإجابات قديمة وكود قديم.'],
    doit: ['Check MDN first: clear, up-to-date docs for HTML, CSS and JavaScript.', 'ابحث في MDN أولًا: مرجع واضح ومحدَّث لتقنيات الويب.'],
  },
  { // 5 · Exercism
    P: 'E', fix: 'SITE 5 / 6', t1: 'GET FEEDBACK', t2: 'Exercism', s2x: 300, ar: 'احصل على ملاحظات على الكود.',
    chapter: 'Exercism · تدرّب مع ملاحظات', url: 'exercism.org', what: 'Exercises + free mentors', whatAr: 'تمارين ومرشدون مجانًا',
    before: (P) => `<div class="scr">${sb}<div class="sub" style="top:70px">total.py</div>
      <div class="codebox" id="${P}r0" style="top:100px;height:180px"><i class="kw">def</i> total(nums):
    t = 0
    <i class="kw">for</i> n <i class="kw">in</i> nums:
        t = t + n
    <i class="kw">return</i> t</div>
      <div id="${P}r1" style="position:absolute;left:16px;right:16px;top:300px;height:110px;border-radius:14px;border:1.5px dashed #C9CED6;padding:14px 16px"><div style="font-family:Mono;font-size:11px;color:#9CA3AF;letter-spacing:1px">FEEDBACK</div><div style="font-size:17px;font-weight:700;color:#9CA3AF;margin-top:12px">No reviews yet</div></div>
      ${svg(ink(P + 'bi', ring(8, 292, 382, 418), RED))}</div>`,
    nr: 2,
    after: (P) => `<div class="scr">${sb}<div class="sub" style="top:70px">total.py</div>
      <div class="codebox" style="top:100px;height:180px"><i class="kw">def</i> total(nums):
    t = 0
    <i class="kw">for</i> n <i class="kw">in</i> nums:
        t = t + n
    <i class="kw">return</i> t</div>
      <div class="okbar" id="${P}e0" style="top:296px">✓ All tests passed</div>
      <div id="${P}e1" style="position:absolute;left:16px;right:16px;top:364px;border-radius:14px;background:#EAF4FF;padding:14px 16px;display:flex;gap:12px">
        <div style="width:40px;height:40px;border-radius:50%;background:#C9D3DE;flex:none"></div>
        <div><div style="font-size:14px;font-weight:700;color:${BLUE}">Mentor</div><div style="font-size:16px;font-weight:600;line-height:1.35;margin-top:4px">Nice! Python has sum() for this: <span style="font-family:Mono">return sum(nums)</span></div></div></div>
      ${svg(ink(P + 'gi', ring(8, 356, 382, 470), BLUE))}</div>`,
    ne: 2,
    bad: ['nobody checks<br>your code', 'لا أحد يراجع الكود'], good: ['tests + free<br>mentors', 'اختبارات ومرشدون مجانًا'],
    cB: { top: 470, en: 'nobody checks your code', ar: 'لا أحد يراجع الكود', artop: 530 },
    cA: { top: 520, en: 'tests + free mentors', ar: 'اختبارات ومرشدون مجانًا', artop: 580 },
    mistake: ['Never getting feedback on your code.', 'عدم الحصول على ملاحظات على الكود.'],
    doit: ['Solve exercises on Exercism: automatic tests and free volunteer mentors.', 'حلّ التمارين على Exercism: اختبارات تلقائية ومرشدون متطوعون مجانًا.'],
  },
  { // 6 · Frontend Mentor
    P: 'F', fix: 'SITE 6 / 6', t1: 'BUILD REAL DESIGNS', t2: 'Frontend Mentor', s2x: 140, ar: 'ابنِ تصاميم حقيقية.',
    chapter: 'Frontend Mentor · ابنِ تصاميم حقيقية', url: 'frontendmentor.io', what: 'Real designs to build (free tier)', whatAr: 'تصاميم حقيقية للتطبيق (خطة مجانية)',
    before: (P) => `<div class="scr">${sb}<div class="h1" style="top:70px">My portfolio</div>
      ${[['To-do app', 'from a tutorial'], ['To-do app v2', 'from a tutorial'], ['Weather app', 'from a tutorial'], ['Calculator', 'from a tutorial']]
        .map((c, i) => `<div class="pcard" id="${P}r${i}" style="left:${16 + 184 * (i % 2)}px;top:${126 + 150 * Math.floor(i / 2)}px;width:174px;height:136px"><div class="im"></div>${c[0]}<div class="ps">${c[1]}</div></div>`).join('')}
      ${svg(ink(P + 'bi', ring(8, 118, 382, 420), RED))}</div>`,
    nr: 4,
    after: (P) => `<div class="scr">${sb}<div class="h1" style="top:70px">My portfolio</div>
      <div id="${P}e0" style="position:absolute;left:16px;right:16px;top:126px;height:250px;border-radius:18px;background:#F1F2F4;padding:14px">
        <div style="display:flex;gap:12px;height:150px"><div style="flex:1;border-radius:12px;background:#DCE7F5"></div>
          <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px"><div style="font-size:11px;font-family:Mono;color:#6B7280">PERFUME</div><div style="font-size:18px;font-weight:700;line-height:1.1">Product card</div><div style="height:30px;border-radius:8px;background:${BLUE};color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">Add to cart</div></div></div>
        <div style="font-size:15px;font-weight:700;margin-top:12px">Built from a real design</div>
        <div style="display:flex;gap:8px;margin-top:8px"><span style="padding:5px 12px;border-radius:14px;border:1.5px solid ${BLUE};color:${BLUE};font-size:12px;font-weight:700">Live site</span><span style="padding:5px 12px;border-radius:14px;border:1.5px solid #C9CED6;color:#374151;font-size:12px;font-weight:700">Code</span></div></div>
      ${[['Pricing page', 'real design'], ['Dashboard', 'real design']].map((c, i) => `<div class="pcard" id="${P}e${i + 1}" style="left:${16 + 184 * i}px;top:392px;width:174px;height:128px"><div class="im" style="height:60px;background:${i ? '#DDEBE1' : '#EAF4FF'}"></div>${c[0]}<div class="ps">${c[1]}</div></div>`).join('')}
      ${svg(ink(P + 'gi', ring(8, 118, 382, 384), BLUE))}</div>`,
    ne: 3,
    bad: ['tutorial<br>copies only', 'نسخ من الدروس فقط'], good: ['real designs,<br>real portfolio', 'ملف أعمال حقيقي'],
    cB: { top: 470, en: 'tutorial copies only', ar: 'نسخ من الدروس فقط', artop: 530 },
    cA: { top: 540, en: 'real designs,<br>real portfolio', ar: 'تصاميم حقيقية وملف أعمال حقيقي', artop: 640 },
    mistake: ['A portfolio full of tutorial copies.', 'ملف أعمال مليء بنسخ من الدروس.'],
    doit: ['Build real designs from Frontend Mentor and put them in your portfolio.', 'ابنِ تصاميم حقيقية من Frontend Mentor وضعها في ملف أعمالك.'],
  },
];

export const RECAP = [
  ['roadmap.sh', 'pick your path', 'اختر مسارك'],
  ['CS50', 'understand the basics', 'افهم الأساسيات'],
  ['freeCodeCamp', 'learn by coding', 'تعلّم بكتابة الكود'],
  ['MDN Web Docs', 'look things up', 'ابحث في المرجع'],
  ['Exercism', 'practice with feedback', 'تدرّب مع ملاحظات'],
  ['Frontend Mentor', 'build real designs', 'ابنِ تصاميم حقيقية'],
];
export const RULE = ['All free to start. One site at a time.', 'كلها مجانية للبدء. موقع واحد في كل مرة.'];
export const TAGS = ['roadmap.sh', 'CS50', 'freeCodeCamp', 'MDN', 'Exercism', 'Frontend Mentor'];

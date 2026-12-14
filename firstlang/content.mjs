// "Which language should you learn first?" — shared content: 5 goals, each with a BEFORE and an AFTER screen
// (logical 390 x 819), ink in screen coords, notes EN + AR, a code snippet. Fictional interfaces only.
import { BLUE, RED, screenCss as baseScreen } from '../appfirst/content.mjs';
export { BLUE, RED };
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const screenCss = baseScreen + `
.url{position:absolute;left:16px;right:16px;top:54px;height:34px;border-radius:10px;background:#F1F2F4;font-family:Plex;font-size:13px;color:#6B7280;display:flex;align-items:center;justify-content:center}
.raw{font-family:'Times New Roman','Liberation Serif','DejaVu Serif',serif;color:#000}
.raw a{color:#0000EE;text-decoration:underline}
.task{position:absolute;left:22px;right:22px;height:56px;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;gap:14px;font-size:17px;font-weight:600}
.task i{width:24px;height:24px;border-radius:50%;border:2px solid #C9CED6;flex:none}
.inp{position:absolute;left:22px;top:350px;width:254px;height:52px;border:1.5px solid #D1D5DB;border-radius:12px;font-size:16px;display:flex;align-items:center;padding:0 14px}
.addb{position:absolute;left:288px;top:350px;width:80px;height:52px;border-radius:12px;background:${BLUE};color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center}
.drow{position:absolute;left:22px;right:22px;height:46px;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;font-size:17px;font-family:Mono;font-weight:600}
.drow b{margin-left:auto}
.bar{position:absolute;bottom:${819 - 560}px;width:36px;border-radius:8px 8px 0 0;background:#C9D3DE;transform-origin:50% 100%}
`;

const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
const ink = (id, d, color, w = 4) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
const svg = (inner) => `<svg class="sink" width="390" height="819">${inner}</svg>`;
const tabs = (list, on = 0) => `<div class="tb">${list.map((n, i) => `<div class="ti${i === on ? ' on' : ''}"><div class="ic"></div>${n}</div>`).join('')}</div>`;

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], VALS = [12, 18, 9, 22, 30, 41, 35];

// --------------------------------------------------------------------------------------------------
export const LESSONS = [
  { // 1 · a website
    P: 'A', fix: 'GOAL 1 / 5', t1: 'A WEBSITE?', t2: 'HTML + CSS.', s2x: 250, ar: 'تريد موقعًا؟ ابدأ بـHTML وCSS.',
    chapter: 'A website · موقع ويب', lang: 'HTML + CSS',
    before: (P) => `<div class="scr raw">${sb}<div class="url">index.html</div>
      <div id="${P}r0" style="position:absolute;left:18px;top:110px;font-size:34px;font-weight:700">Sunny Café</div>
      <div id="${P}r1" style="position:absolute;left:18px;top:164px;font-size:17px">Fresh coffee and cakes, every day.</div>
      <div id="${P}r2" style="position:absolute;left:18px;top:200px;font-size:17px;line-height:30px">• <a>Menu</a><br>• <a>Hours</a><br>• <a>Contact</a></div>
      <div id="${P}r3" style="position:absolute;left:18px;top:310px;font-family:Arial,sans-serif;font-size:14px;padding:2px 8px;border:1px solid #767676;background:#EFEFEF;border-radius:3px">Order now</div>
      <div id="${P}r4" style="position:absolute;left:18px;top:350px;font-size:13px">© Sunny Café</div>
      ${svg(ink(P + 'bi', 'M 10 104 C 160 92 300 96 372 110 C 384 200 380 330 366 386 C 260 396 100 398 12 384 C 2 300 2 180 12 112', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}<div class="url">index.html</div>
      <div id="${P}e0" style="position:absolute;left:22px;right:22px;top:104px;display:flex;align-items:center;font-size:20px;font-weight:700">Sunny Café<span style="margin-left:auto;font-size:15px;color:#6B7280;font-weight:600">Menu</span></div>
      <div id="${P}e1" style="position:absolute;left:16px;right:16px;top:146px;height:200px;border-radius:20px;background:#EAF4FF;padding:26px 22px">
        <div style="font-size:29px;font-weight:700;line-height:1.1;letter-spacing:-.5px">Fresh coffee,<br>every day.</div><div style="font-size:15px;color:#4B5563;margin-top:12px">Cakes baked each morning.</div></div>
      <div id="${P}e2" style="position:absolute;left:16px;top:362px;width:171px;height:130px;border-radius:18px;background:#DDEBE1;display:flex;align-items:flex-end;padding:14px;font-weight:700">Cakes</div>
      <div id="${P}e3" style="position:absolute;left:203px;top:362px;width:171px;height:130px;border-radius:18px;background:#DCE7F5;display:flex;align-items:flex-end;padding:14px;font-weight:700">Coffee</div>
      <div class="bigbtn" id="${P}e4" style="top:520px">Order now</div>
      ${svg(ink(P + 'gi', 'M 14 516 C 120 504 300 504 376 518 C 390 540 386 576 360 584 C 240 592 90 592 20 582 C 6 566 6 534 20 518', BLUE))}</div>`,
    tapA: [195, 549],
    bad: ['just HTML:<br>raw text', 'نص خام بلا تنسيق'], good: ['HTML builds,<br>CSS styles', 'البنية بـHTML والشكل بـCSS'],
    cB: { top: 470, en: 'just HTML:<br>raw text', ar: 'نص خام بلا تنسيق', artop: 570 },
    cA: { top: 640, en: 'HTML builds, CSS styles', ar: 'البنية بـHTML والشكل بـCSS', artop: 700 },
    code: ['<h1>Sunny Café</h1>', 'h1 { color: blue; }'], cl: 'h1 { color: blue; }',
    mistake: ['Jumping into a big framework before you know HTML and CSS.', 'القفز إلى إطار عمل كبير قبل فهم HTML وCSS.'],
    doit: ['Build one simple page with HTML and CSS. Then add JavaScript to make it move.', 'ابنِ صفحة بسيطة بـHTML وCSS، ثم أضف JavaScript لتصبح تفاعلية.'],
  },
  { // 2 · a web app
    P: 'B', fix: 'GOAL 2 / 5', t1: 'A WEB APP?', t2: 'JAVASCRIPT.', s2x: 240, ar: 'تطبيق ويب؟ ابدأ بـJavaScript.',
    chapter: 'A web app · تطبيق ويب', lang: 'JavaScript',
    before: (P) => `<div class="scr">${sb}<div class="url">index.html</div><div class="h1" style="top:108px">My tasks</div>
      <div class="task" style="top:164px"><i></i>Buy coffee beans</div><div class="task" style="top:220px"><i></i>Clean the counter</div>
      <div class="inp">Water the plants</div><div class="addb" id="${P}bb">Add</div>
      ${svg(ink(P + 'bi', 'M 276 344 C 320 330 382 334 384 376 C 386 412 330 414 296 410 C 270 406 266 370 280 348', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}<div class="url">index.html</div><div class="h1" style="top:108px">My tasks</div>
      <div class="task" style="top:164px"><i></i>Buy coffee beans</div><div class="task" style="top:220px"><i></i>Clean the counter</div>
      <div class="task" id="${P}nw" style="top:276px;background:#EAF4FF;border-radius:10px;padding-left:10px;left:12px;right:12px"><i style="border-color:${BLUE}"></i>Water the plants</div>
      <div class="inp"><span id="${P}in">Water the plants</span></div><div class="addb" id="${P}ab">Add</div>
      ${svg(ink(P + 'gi', 'M 8 274 C 120 262 300 262 382 274 C 392 292 390 330 372 336 C 240 344 90 344 12 334 C 2 318 2 290 14 276', BLUE))}</div>`,
    tapB: [328, 376], tapA: [328, 376],
    bad: ['the button<br>does nothing', 'الزر لا يفعل شيئًا'], good: ['JavaScript<br>makes it work', 'جافاسكريبت تجعله يعمل'],
    cB: { top: 450, en: 'the button<br>does nothing', ar: 'الزر لا يفعل شيئًا', artop: 550 },
    cA: { top: 450, en: 'JavaScript<br>makes it work', ar: 'جافاسكريبت تجعله يعمل', artop: 550 },
    code: ['btn.onclick = () =>', '  addTask(text);', '// then: TypeScript'], cl: 'btn.onclick = addTask;',
    mistake: ['Starting with TypeScript before plain JavaScript.', 'البدء بـTypeScript قبل JavaScript العادية.'],
    doit: ['Learn JavaScript first and build a small app. Then move to TypeScript.', 'تعلّم JavaScript أولًا وابنِ تطبيقًا صغيرًا، ثم انتقل إلى TypeScript.'],
  },
  { // 3 · a mobile app
    P: 'C', fix: 'GOAL 3 / 5', t1: 'A MOBILE APP?', t2: 'SWIFT OR KOTLIN.', s2x: 110, ar: 'تطبيق للهاتف؟ اختر Swift أو Kotlin.',
    chapter: 'A mobile app · تطبيق للهاتف', lang: 'Swift',
    before: (P) => `<div class="scr">${sb}<div class="url">sunny-cafe.html</div>
      <div id="${P}dk" style="position:absolute;left:14px;top:100px;width:1000px;height:1240px;transform:scale(.362);transform-origin:0 0;font-family:Plex">
        <div style="display:flex;align-items:center;height:90px;border-bottom:2px solid #E5E7EB;font-size:34px;font-weight:700">Sunny Café
          <span style="margin-left:auto;display:flex;gap:40px;font-size:24px;font-weight:600;color:#374151"><span>Menu</span><span>Hours</span><span>Gift cards</span><span>Contact</span><span>Log in</span></span></div>
        <div style="display:flex;gap:40px;margin-top:50px"><div style="flex:1"><div style="font-size:64px;font-weight:700;line-height:1.05">Fresh coffee,<br>every day.</div>
          <div style="font-size:24px;color:#6B7280;margin-top:20px">Cakes baked each morning. Order online and pick up in five minutes.</div>
          <div style="display:inline-block;margin-top:30px;padding:16px 30px;background:${BLUE};color:#fff;font-size:24px;font-weight:700;border-radius:10px">Order now</div></div>
          <div style="width:420px;height:320px;border-radius:24px;background:#DDEBE1"></div></div>
        <div style="display:flex;gap:30px;margin-top:60px">${['Coffee', 'Cakes', 'Tea'].map((n) => `<div style="flex:1;height:300px;border-radius:20px;background:#F1F2F4;padding:24px;font-size:28px;font-weight:700">${n}<div style="font-size:20px;font-weight:400;color:#6B7280;margin-top:10px">See all ${n.toLowerCase()} on our menu page.</div></div>`).join('')}</div>
        <div style="margin-top:60px;height:200px;border-radius:20px;background:#F1F2F4"></div></div>
      ${svg(ink(P + 'bi', 'M 200 104 C 280 94 380 96 386 116 C 390 140 320 146 260 144 C 210 142 190 130 196 112', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}
      <div id="${P}e0" class="h1" style="top:70px;font-size:34px">Café</div>
      <div id="${P}e1" style="position:absolute;left:16px;right:16px;top:124px;height:40px;border-radius:12px;background:#F1F2F4;font-size:16px;color:#9CA3AF;display:flex;align-items:center;padding:0 14px">Search</div>
      ${['Coffee', 'Cakes', 'Tea'].map((n, i) => `<div class="lrow" id="${P}l${i}" style="top:${186 + 64 * i}px;height:64px;left:16px;right:16px;padding:0 10px;border-radius:12px"><div style="width:40px;height:40px;border-radius:10px;background:${['#DCE7F5', '#DDEBE1', '#F1F2F4'][i]};margin-right:14px"></div>${n}</div>`).join('')}
      <div id="${P}e2" style="position:absolute;left:16px;right:16px;top:400px;height:150px;border-radius:18px;background:#EAF4FF;padding:20px;font-size:20px;font-weight:700">Today's cake<div style="font-size:15px;font-weight:400;color:#4B5563;margin-top:6px">Lemon sponge</div></div>
      <div id="${P}e3">${tabs(['Home', 'Menu', 'Orders'])}</div>
      ${svg(ink(P + 'gi', 'M 6 736 C 120 722 300 722 384 734 C 392 760 392 800 380 812 C 260 820 100 820 10 812 C 2 790 0 756 10 738', BLUE))}</div>`,
    tapB: [208, 114], tapA: [195, 282],
    bad: ['a website<br>squeezed in', 'موقع محشور في الشاشة'], good: ['a real app:<br>Swift or Kotlin', 'تطبيق حقيقي بلغة الهاتف'],
    cB: { top: 590, en: 'a website<br>squeezed in', ar: 'موقع محشور في الشاشة', artop: 690 },
    cA: { top: 580, en: 'a real app:<br>Swift or Kotlin', ar: 'تطبيق حقيقي بلغة الهاتف', artop: 680 },
    code: ['Text("Sunny Café")', '.font(.largeTitle)', '// both: Flutter'], cl: 'Text("Sunny Café")',
    mistake: ['Learning Swift and Kotlin at the same time.', 'تعلّم Swift وKotlin في الوقت نفسه.'],
    doit: ['Pick your phone: Swift for iPhone, Kotlin for Android. For both at once, Flutter or React Native.', 'اختر هاتفك: Swift للآيفون وKotlin لأندرويد. وللاثنين معًا: Flutter أو React Native.'],
  },
  { // 4 · data and AI
    P: 'D', fix: 'GOAL 4 / 5', t1: 'DATA OR AI?', t2: 'PYTHON.', s2x: 300, ar: 'بيانات أو ذكاء اصطناعي؟ ابدأ ببايثون.',
    chapter: 'Data and AI · البيانات والذكاء الاصطناعي', lang: 'Python',
    before: (P) => `<div class="scr">${sb}<div class="h1">Orders</div><div class="sub">This week</div>
      ${DAYS.map((d, i) => `<div class="drow" id="${P}r${i}" style="top:${170 + 46 * i}px">${d}<b>${VALS[i]}</b></div>`).join('')}
      ${svg(ink(P + 'bi', 'M 12 168 C 140 154 300 156 380 168 C 392 280 392 420 378 498 C 260 510 100 510 14 498 C 2 400 2 260 12 172', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}<div class="h1">Orders</div><div class="sub" id="${P}hl">Busiest day: <b style="color:${BLUE}">Saturday</b></div>
      <div style="position:absolute;left:22px;right:22px;top:560px;border-top:2px solid #E5E7EB"></div>
      ${DAYS.map((d, i) => `<div class="bar" id="${P}b${i}" style="left:${30 + 48 * i}px;height:${VALS[i] * 7}px${i === 5 ? ';background:' + BLUE : ''}"></div><div style="position:absolute;left:${24 + 48 * i}px;width:48px;top:572px;text-align:center;font-size:13px;font-weight:600;color:#6B7280">${d}</div>`).join('')}
      ${svg(ink(P + 'gi', 'M 262 250 C 280 238 318 240 324 262 C 330 380 328 520 318 600 C 300 612 270 612 260 598 C 252 480 252 360 260 256', BLUE))}</div>`,
    bad: ['numbers...<br>so what?', 'أرقام... وماذا بعد؟'], good: ['Python turns<br>data into<br>answers', 'بايثون تحوّل الأرقام إلى إجابات'],
    cB: { top: 540, en: 'numbers...<br>so what?', ar: 'أرقام... وماذا بعد؟', artop: 640 },
    cA: { top: 640, en: 'Python turns data into answers', ar: 'بايثون تحوّل الأرقام إلى إجابات', artop: 730 },
    code: ['import pandas as pd', 'orders.plot.bar()'], cl: 'orders.plot.bar()',
    mistake: ['Collecting courses without ever touching real data.', 'جمع الدورات دون لمس بيانات حقيقية.'],
    doit: ['Learn the Python basics, then answer one real question with a small table of data.', 'تعلّم أساسيات بايثون، ثم أجب عن سؤال حقيقي باستخدام جدول بيانات صغير.'],
  },
  { // 5 · a game
    P: 'E', fix: 'GOAL 5 / 5', t1: 'A GAME?', t2: 'C# + UNITY.', s2x: 250, ar: 'لعبة؟ ابدأ بـ\u2066C#\u2069 مع Unity.',
    chapter: 'A game · لعبة', lang: 'C#',
    before: (P) => game(P, 'b') + svg(ink(P + 'bi', 'M 78 486 C 110 472 168 474 172 500 C 176 540 160 572 122 574 C 88 576 72 552 74 520 C 74 504 76 494 86 488', RED)) + '</div>',
    after: (P) => game(P, 'a') + svg(ink(P + 'gi', 'M 262 650 C 300 636 378 640 382 690 C 386 744 340 762 310 760 C 270 758 256 720 258 690 C 258 670 262 658 270 652', BLUE)) + '</div>',
    tapB: [322, 702], tapA: [322, 702],
    bad: ['just a<br>picture', 'مجرد صورة ثابتة'], good: ['C# makes<br>it move', 'لغة \u2066C#\u2069 تجعلها تتحرك'],
    cB: { top: 150, en: 'just a picture', ar: 'مجرد صورة ثابتة', artop: 210 },
    cA: { top: 150, en: 'C# makes it move', ar: 'لغة \u2066C#\u2069 تجعلها تتحرك', artop: 210 },
    code: ['void Jump() {', '  body.AddForce(up);', '}'], cl: 'body.AddForce(up);',
    mistake: ['Dreaming of a huge game as your very first project.', 'الحلم بلعبة ضخمة كمشروعك الأول.'],
    doit: ['Make one tiny game with C# and Unity: one character, one jump, one goal.', 'اصنع لعبة صغيرة جدًا بـ\u2066C#\u2069 وUnity: شخصية واحدة، قفزة واحدة، هدف واحد.'],
  },
];

// a tiny side-scrolling game screen (left open: the caller closes the div)
function game(P, k) {
  return `<div class="scr" style="background:#EAF4FF">${sb}
    <div style="position:absolute;left:22px;top:70px;font-family:Mono;font-weight:600;font-size:18px;color:#374151">Score <span id="${P}${k}sc">0</span></div>
    <div style="position:absolute;left:250px;top:120px;width:90px;height:34px;border-radius:17px;background:#fff"></div>
    <div style="position:absolute;left:60px;top:200px;width:120px;height:40px;border-radius:20px;background:#fff"></div>
    <div style="position:absolute;left:0;right:0;top:560px;bottom:0;background:#C9D3DE"></div>
    <div style="position:absolute;left:0;right:0;top:560px;height:8px;background:#AEBBC9"></div>
    <div id="${P}${k}box" style="position:absolute;left:250px;top:500px;width:50px;height:60px;border-radius:6px;background:#6B7280"></div>
    ${P.endsWith('y') ? `<svg class="sink" width="390" height="819"><path d="M 122 520 C 150 380 240 360 300 400" stroke="#9CA3AF" stroke-width="3" stroke-dasharray="8 8"/></svg>` : ''}
    <div id="${P}${k}ch" style="position:absolute;left:${P.endsWith('y') ? 200 : 90}px;top:${P.endsWith('y') ? 330 : 496}px;width:64px;height:64px;border-radius:16px;background:${BLUE}">
      <i style="position:absolute;left:34px;top:18px;width:10px;height:10px;border-radius:50%;background:#fff"></i><i style="position:absolute;left:50px;top:18px;width:10px;height:10px;border-radius:50%;background:#fff"></i></div>
    <div id="${P}${k}jb" style="position:absolute;left:280px;top:660px;width:84px;height:84px;border-radius:50%;background:#374151;color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center">Jump</div>`;
}

export const RECAP = [
  ['A website', 'HTML + CSS, then JavaScript', 'موقع ويب', 'HTML وCSS، ثم JavaScript'],
  ['A web app', 'JavaScript, then TypeScript', 'تطبيق ويب', 'JavaScript، ثم TypeScript'],
  ['A mobile app', 'Swift or Kotlin (both: Flutter)', 'تطبيق للهاتف', 'Swift أو Kotlin، وللاثنين Flutter'],
  ['Data and AI', 'Python', 'البيانات والذكاء الاصطناعي', 'بايثون'],
  ['A game', 'C# with Unity', 'لعبة', '\u2066C#\u2069 مع Unity'],
];
export const RULE = ['One goal. One language. One project.', 'هدف واحد. لغة واحدة. مشروع واحد.'];

// language tags of the hook / cover
export const TAGS = ['Python', 'JavaScript', 'HTML', 'Swift', 'Kotlin', 'C#'];

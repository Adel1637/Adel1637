// "How to make your first app the right way" — shared content: a fictional plant-watering app (no brand),
// 5 lessons, each with a BEFORE and an AFTER screen (logical 390 x 819), ink in screen coords, notes EN + AR.
export const BLUE = '#0D99FF', RED = '#E5484D';

export const screenCss = `
.scr{position:absolute;inset:0;background:#fff;color:#111827;font-family:Plex;overflow:hidden}
.sb{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;height:54px;font-size:15px;font-weight:600;padding:0 30px;color:#111}
.isl{width:110px;height:30px;background:#111;border-radius:20px}
.h1{position:absolute;left:22px;top:92px;font-size:30px;font-weight:700;letter-spacing:-.5px}
.sub{position:absolute;left:22px;top:136px;font-size:15px;color:#6B7280}
.row{position:absolute;left:16px;right:16px;height:76px;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;gap:14px}
.row .pic{width:48px;height:48px;border-radius:12px;background:#E6F4EA;flex:none}
.row .nm{font-size:18px;font-weight:600}.row .sm{font-size:13px;color:#6B7280;margin-top:2px}
.wb{margin-left:auto;height:38px;padding:0 16px;border-radius:19px;border:1.5px solid ${BLUE};color:${BLUE};font-weight:600;font-size:15px;display:flex;align-items:center;white-space:nowrap;flex:none}
.wb.done{border-color:#D1D5DB;color:#9CA3AF}.wb.fill{background:${BLUE};color:#fff}
.row.big .nm{font-size:21px}.row.big .sm{font-size:15px}.row.big .wb{height:50px;padding:0 22px;font-size:18px;border-radius:25px;border-width:2px}.row.big .pic{width:56px;height:56px}
.tb{position:absolute;left:0;right:0;bottom:0;height:84px;border-top:1px solid #E5E7EB;display:flex;justify-content:space-around;padding-top:12px;background:#fff}
.tb .ti{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;color:#6B7280;font-weight:600}
.tb .ic{width:24px;height:24px;border:2.2px solid currentColor;border-radius:7px}
.tb .on{color:${BLUE}}
.tile{position:absolute;width:108px;height:96px;border-radius:16px;background:#F1F2F4;font-size:14px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#374151}
.tile i{width:26px;height:26px;border-radius:50%;background:#D5D9DF}
.wf{position:absolute;background:#E5E7EB;border-radius:10px}
.menu{position:absolute;left:22px;top:66px;width:30px;height:22px;border-top:3px solid #111;border-bottom:3px solid #111}
.menu:after{content:'';position:absolute;left:0;right:0;top:6.5px;border-top:3px solid #111}
.lrow{position:absolute;left:22px;right:22px;height:58px;border-bottom:1px solid #EEF0F2;display:flex;align-items:center;font-size:18px;font-weight:600}
.lrow:after{content:'›';margin-left:auto;color:#9CA3AF;font-size:26px;font-weight:400}
.bigbtn{position:absolute;left:22px;right:22px;height:58px;border-radius:14px;background:${BLUE};color:#fff;font-weight:600;font-size:18px;display:flex;align-items:center;justify-content:center}
svg.sink{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
svg.sink path{fill:none;stroke-linecap:round;stroke-linejoin:round}
`;

const sb = `<div class="sb"><span>9:41</span><span class="isl"></span><span>●●●</span></div>`;
const tabs = (list, on = 0, id = '') => `<div class="tb" ${id ? `id="${id}"` : ''}>${list.map((n, i) => `<div class="ti${i === on ? ' on' : ''}"><div class="ic"></div>${n}</div>`).join('')}</div>`;
const plantRow = (P, k, top, name, sub, btn = 'Water', cls = '', big = false) =>
  `<div class="row${big ? ' big' : ''}" id="${P}r${k}" style="top:${top}px${big ? ';height:92px' : ''}"><div class="pic"></div><div><div class="nm">${name}</div><div class="sm">${sub}</div></div><div class="wb ${cls}" id="${P}w${k}">${btn}</div></div>`;
const ink = (id, d, color, w = 4) => `<path id="${id}" d="${d}" stroke="${color}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
const svg = (inner) => `<svg class="sink" width="390" height="819">${inner}</svg>`;
const today = (P, big = false) => {
  const top0 = big ? 190 : 176, h = big ? 96 : 80;
  const rows = [['Fern', 'Every 3 days'], ['Basil', 'Every 2 days'], ['Cactus', 'Every 14 days', '✓ Done', 'done']]
    .map((r, k) => plantRow(P, k, top0 + h * k, r[0], r[1], r[2] || 'Water', r[3] || '', big)).join('');
  return `${sb}<div class="h1" id="${P}h1">Today</div><div class="sub">2 plants need water</div>${rows}${tabs(['Today', 'Plants', 'Settings'], 0, P + 'tb')}`;
};

// --------------------------------------------------------------------------------------------------
export const LESSONS = [
  { // 1 · one job
    P: 'A', fix: 'STEP 1 / 5', t1: 'GIVE IT', t2: 'ONE JOB.', s2x: 220, ar: 'امنح تطبيقك مهمة واحدة.',
    chapter: 'One job · مهمة واحدة',
    before: (P) => `<div class="scr">${sb}<div class="h1">Home</div>
      ${['Plants', 'Shop', 'Forum', 'Weather', 'Recipes', 'Music', 'Calendar', 'Chat', 'News'].map((n, i) => `<div class="tile" id="${P}t${i}" style="left:${21 + 120 * (i % 3)}px;top:${150 + 108 * Math.floor(i / 3)}px"><i></i>${n}</div>`).join('')}
      <div class="wf" style="left:21px;top:482px;width:348px;height:64px;background:#F1F2F4"></div>
      ${tabs(['Home', 'Shop', 'Forum', 'Chat', 'News', 'Me'])}
      ${svg(ink(P + 'bi', 'M 14 152 C 120 128 300 128 376 150 C 392 280 394 400 378 470 C 300 488 100 490 16 472 C 2 380 2 260 12 160', RED))}</div>`,
    after: (P) => `<div class="scr">${today(P)}
      ${svg(ink(P + 'gi', 'M 14 100 C 60 84 180 84 236 100 C 260 118 250 160 200 164 C 120 170 30 166 14 150 C 4 134 6 112 22 102', BLUE))}</div>`,
    bad: ['does<br>everything...', 'يفعل كل شيء'], good: ['one job', 'مهمة واحدة'],
    cB: { top: 556, en: 'does everything...<br>so, does nothing', ar: 'يفعل كل شيء... ولا شيء', artop: 646 },
    cA: { top: 470, en: 'one job:<br>water your plants', ar: 'مهمة واحدة: سقي النباتات', artop: 580 },
    mistake: ['An app that tries to do everything.', 'تطبيق يحاول أن يفعل كل شيء.'],
    doit: ['Write one sentence: "This app helps you water your plants on time." Your 3 to 5 main tasks become the tabs.', 'اكتب جملة واحدة: «هذا التطبيق يساعدك على سقي نباتاتك في وقتها». ومهامك الرئيسية تصبح أزرار التنقّل.'],
  },
  { // 2 · the path before the screens
    P: 'B', fix: 'STEP 2 / 5', t1: 'MAP THE PATH', t2: 'BEFORE SCREENS.', s2x: 120, ar: 'ارسم المسار قبل الشاشات.',
    chapter: 'The path first · المسار أولًا',
    before: (P) => `<div class="scr">
      <div class="scr" id="${P}s0">${sb}<div class="menu"></div><div class="h1">Home</div>
        ${[0, 1, 2, 3].map((i) => `<div class="wf" style="left:22px;top:${180 + 110 * i}px;width:346px;height:92px;background:#F1F2F4"></div>`).join('')}</div>
      <div class="scr" id="${P}s1">${sb}<div class="h1">Menu</div>${['Home', 'My plants', 'Shop', 'Forum', 'Settings'].map((n, i) => `<div class="lrow" style="top:${150 + 58 * i}px">${n}</div>`).join('')}</div>
      <div class="scr" id="${P}s2">${sb}<div class="h1">My plants</div>${['Fern', 'Basil', 'Cactus'].map((n, i) => `<div class="lrow" style="top:${150 + 58 * i}px">${n}</div>`).join('')}</div>
      <div class="scr" id="${P}s3">${sb}<div class="h1">Fern</div><div class="wf" style="left:22px;top:150px;width:346px;height:190px;background:#E6F4EA"></div>
        <div style="position:absolute;left:22px;right:22px;top:360px;display:flex;gap:26px;font-size:17px;font-weight:600;color:#6B7280"><span>Info</span><span id="${P}care" style="color:#111">Care</span><span>Photos</span></div>
        <div class="wf" style="left:22px;top:410px;width:346px;height:16px;background:#F1F2F4"></div><div class="wf" style="left:22px;top:440px;width:250px;height:16px;background:#F1F2F4"></div></div>
      <div class="scr" id="${P}s4">${sb}<div style="position:absolute;left:22px;top:66px;font-size:13px;color:#9CA3AF;font-weight:600">Home › Menu › My plants › Fern › Care</div>
        <div class="h1">Care</div><div class="sub">Fern · every 3 days</div>
        <div class="wf" style="left:22px;top:190px;width:346px;height:16px;background:#F1F2F4"></div><div class="wf" style="left:22px;top:220px;width:300px;height:16px;background:#F1F2F4"></div>
        <div class="wf" style="left:22px;top:250px;width:320px;height:16px;background:#F1F2F4"></div>
        <div class="bigbtn" id="${P}wn" style="top:520px">Water now</div></div>
      ${svg(ink(P + 'bi', 'M 14 70 C 120 52 320 52 382 66 C 394 82 380 96 300 98 C 160 102 30 100 14 88 C 4 80 8 72 24 66', RED))}</div>`,
    after: (P) => `<div class="scr">${today(P)}
      ${svg(ink(P + 'gi', 'M 262 196 C 300 180 370 184 378 206 C 384 230 330 238 296 234 C 262 230 250 216 258 202', BLUE))}</div>`,
    bad: ['5 taps to<br>water a plant?', 'خمس لمسات لسقي نبتة؟'], good: ['open, tap,<br>done', 'افتح، المس، انتهى'],
    cB: { top: 620, en: '5 taps to<br>water a plant?', ar: 'خمس لمسات لسقي نبتة؟', artop: 720 },
    cA: { top: 470, en: 'open → tap → done', ar: 'افتح ← المس ← انتهى', artop: 540 },
    mistake: ['Drawing screens one by one, with no path between them.', 'رسم الشاشات واحدة تلو الأخرى، بلا طريق بينها.'],
    doit: ['Write the path first, from opening the app to the goal: Open → Today → Water → Done.', 'اكتب المسار أولًا، من فتح التطبيق إلى الهدف: الفتح ← اليوم ← السقي ← تمّ.'],
  },
  { // 3 · gray boxes first
    P: 'C', fix: 'STEP 3 / 5', t1: 'SKETCH IN GRAY', t2: 'FIRST.', s2x: 260, ar: 'ارسم بالرمادي أولًا.',
    chapter: 'Gray boxes first · الرمادي أولًا',
    before: (P) => `<div class="scr" style="background:#F4FBF7">${sb.replace('class="sb"', 'class="sb" style="color:#fff;z-index:2"')}
      <div style="position:absolute;left:0;top:0;width:390px;height:330px;background:linear-gradient(135deg,#12B76A,#0B7A75)"></div>
      <div id="${P}c1" style="position:absolute;left:230px;top:150px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.16)"></div>
      <div id="${P}c2" style="position:absolute;left:-60px;top:220px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.12)"></div>
      <div style="position:absolute;left:24px;top:130px;font-size:48px;font-weight:700;color:#fff;letter-spacing:-1px;line-height:1">PLANT<br>CARE</div>
      <div id="${P}add" style="position:absolute;left:318px;top:66px;height:26px;padding:0 10px;border-radius:13px;background:#fff;color:#0B7A75;font-size:12px;font-weight:700;display:flex;align-items:center;z-index:2">+ Add</div>
      <div style="position:absolute;left:22px;top:352px;width:166px;height:120px;border-radius:18px;background:#FDE2E7"></div>
      <div style="position:absolute;left:202px;top:352px;width:166px;height:120px;border-radius:18px;background:#FFF1B8"></div>
      <div style="position:absolute;left:22px;top:486px;width:346px;height:90px;border-radius:18px;background:#D1FADF"></div>
      ${svg(ink(P + 'bi', 'M 304 60 C 330 48 384 50 386 74 C 388 98 350 104 326 100 C 300 96 296 80 304 66', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}
      <div class="wf" id="${P}g0" style="left:22px;top:92px;width:150px;height:28px"></div>
      <div class="wf" id="${P}g1" style="left:22px;top:150px;width:346px;height:76px"></div>
      <div class="wf" id="${P}g2" style="left:22px;top:240px;width:346px;height:76px"></div>
      <div class="wf" id="${P}g3" style="left:22px;top:330px;width:346px;height:76px"></div>
      <div class="wf" id="${P}g4" style="left:22px;top:640px;width:346px;height:58px;background:#9CA3AF;color:#fff;font-weight:600;font-size:17px;display:flex;align-items:center;justify-content:center">Water now</div>
      <div class="tb" style="height:84px;border-top:1px solid #E5E7EB" id="${P}g5"><div class="ti"><div class="ic" style="border-color:#9CA3AF"></div>Today</div><div class="ti"><div class="ic" style="border-color:#9CA3AF"></div>Plants</div><div class="ti"><div class="ic" style="border-color:#9CA3AF"></div>Settings</div></div>
      ${svg(ink(P + 'gi', 'M 4 470 C 170 470 330 560 386 735 M 20 720 C 120 700 280 700 370 724 C 386 740 370 752 200 754 C 60 756 10 748 12 734', BLUE))}</div>`,
    bad: ['colors first,<br>button out<br>of reach', 'الزر بعيد جدًا'], good: ['gray boxes,<br>action at<br>the bottom', 'الزر في الأسفل'],
    cB: { top: 600, en: 'colors first,<br>button out of reach', ar: 'الزر بعيد عن الإبهام', artop: 700 },
    cA: { top: 430, en: 'gray boxes,<br>action at the bottom', ar: 'مربعات رمادية، والزر في الأسفل', artop: 530 },
    mistake: ['Colors and a logo before the layout works.', 'الألوان والشعار قبل أن يعمل التخطيط.'],
    doit: ['Gray boxes first. Main actions low, where the thumb reaches. Tabs with words, not only icons.', 'مربعات رمادية أولًا. الأزرار الرئيسية في الأسفل حيث يصل الإبهام. وأزرار تنقّل بكلمات، لا بأيقونات فقط.'],
  },
  { // 4 · every state
    P: 'D', fix: 'STEP 4 / 5', t1: 'DESIGN EVERY', t2: 'STATE.', s2x: 300, ar: 'صمّم كل حالات الشاشة.',
    chapter: 'Every state · كل الحالات',
    before: (P) => `<div class="scr">${sb}<div class="h1">My plants</div>
      <div id="${P}spin" style="position:absolute;left:175px;top:380px;width:40px;height:40px;border-radius:50%;border:4px solid #E5E7EB;border-top-color:#9CA3AF"></div>
      <div id="${P}nod" style="position:absolute;left:0;right:0;top:390px;text-align:center;font-size:13px;color:#C0C4CC">No data</div>
      ${tabs(['Today', 'Plants', 'Settings'], 1)}
      ${svg(ink(P + 'bi', 'M 40 250 C 160 220 320 230 360 300 C 390 400 360 520 220 540 C 90 556 20 480 24 380 C 26 310 50 270 90 252', RED))}</div>`,
    after: (P) => `<div class="scr">${sb}<div class="h1">My plants</div>
      <svg id="${P}pot" width="150" height="150" viewBox="0 0 140 140" style="position:absolute;left:120px;top:190px"><path d="M40 80 h60 l-8 46 h-44 z" fill="#CFE6FF"/><path d="M70 80 C70 50 50 40 34 42 C38 62 52 74 70 80 M70 80 C72 46 92 30 110 34 C106 58 88 74 70 80" fill="${BLUE}" opacity=".85"/></svg>
      <div id="${P}et" style="position:absolute;left:0;right:0;top:352px;text-align:center;font-size:24px;font-weight:700">No plants yet</div>
      <div id="${P}es" style="position:absolute;left:50px;right:50px;top:392px;text-align:center;font-size:15px;color:#6B7280;line-height:1.4">Add your first plant to get a reminder when it needs water.</div>
      <div class="bigbtn" id="${P}eb" style="top:470px;left:80px;right:80px">Add a plant</div>
      ${tabs(['Today', 'Plants', 'Settings'], 1)}
      ${svg(ink(P + 'gi', 'M 70 468 C 160 452 300 454 322 474 C 336 500 310 534 200 536 C 100 538 64 526 62 500 C 61 484 72 474 92 468', BLUE))}</div>`,
    bad: ['blank...<br>and now<br>what?', 'وماذا الآن؟'], good: ['tell them<br>what to do', 'قل له ماذا يفعل'],
    cB: { top: 590, en: 'blank... and now what?', ar: 'شاشة فارغة... وماذا الآن؟', artop: 650 },
    cA: { top: 580, en: 'tell them what to do', ar: 'قل له ماذا يفعل', artop: 640 },
    tags: ['Loading ✓', 'Empty ✓', 'Error ✓'],
    mistake: ['Designing only the perfect screen.', 'تصميم الشاشة المثالية فقط.'],
    doit: ['For every screen, draw the loading, empty and error states too. Follow the iPhone and Android rules.', 'لكل شاشة، ارسم أيضًا حالة التحميل والفراغ والخطأ. واتّبع قواعد آيفون وأندرويد.'],
  },
  { // 5 · test on a real phone
    P: 'E', fix: 'STEP 5 / 5', t1: 'TEST ON A', t2: 'REAL PHONE.', s2x: 160, ar: 'جرّبه على هاتف حقيقي.',
    chapter: 'Build and test · البناء والاختبار',
    before: (P) => `<div class="scr">${sb}<div style="position:absolute;left:22px;top:84px;font-size:16px;font-weight:700">Today</div>
      ${['Fern', 'Basil', 'Cactus'].map((n, i) => `<div style="position:absolute;left:22px;right:22px;top:${118 + 34 * i}px;height:30px;border-bottom:1px solid #F1F2F4;display:flex;align-items:center;font-size:11px;font-weight:600">${n}<span style="color:#9CA3AF;font-weight:400;margin-left:6px">every ${[3, 2, 14][i]} days</span><span id="${P}tw${i}" style="margin-left:auto;font-size:9px;color:${BLUE};border:1px solid ${BLUE};border-radius:6px;padding:1px 5px">${i === 2 ? 'Done' : 'Water'}</span></div>`).join('')}
      ${svg(ink(P + 'bi', 'M 300 112 C 330 104 372 108 374 126 C 376 146 340 152 318 148 C 296 144 290 130 300 118', RED))}</div>`,
    after: (P) => `<div class="scr">${today(P, true)}
      ${svg(ink(P + 'gi', 'M 262 208 C 300 192 372 196 378 220 C 384 246 330 254 296 250 C 262 246 250 230 258 214', BLUE))}</div>`,
    bad: ['too small<br>to tap', 'صغير جدًا'], good: ['big enough<br>to tap', 'سهل اللمس'],
    cB: { top: 300, en: 'too small to tap', ar: 'صغير جدًا على الإصبع', artop: 360 },
    cA: { top: 500, en: 'big enough to tap', ar: 'كبير بما يكفي للمس', artop: 560 },
    build: [['No-code tool', 'to go fast'], ['Flutter · React Native', 'to learn'], ['Swift', 'iPhone only']],
    mistake: ['Testing only on a big computer screen.', 'الاختبار على شاشة الحاسوب فقط.'],
    doit: ['Build it with a no-code tool to go fast, Flutter or React Native to learn, or Swift for iPhone only. Then test on a real phone.', 'ابنِه بأداة بدون كود للسرعة، أو بـFlutter أو React Native للتعلّم، أو بـSwift للآيفون فقط. ثم جرّبه على هاتف حقيقي.'],
  },
];

export const CHECK = [
  ['One task works from start to finish', 'مهمة واحدة تعمل من البداية إلى النهاية'],
  ['A friend did it without your help', 'صديق أنجزها دون مساعدتك'],
  ['Loading, empty and error screens are ready', 'شاشات التحميل والفراغ والخطأ جاهزة'],
  ['Tested on a real phone', 'تمت تجربته على هاتف حقيقي'],
  ['A store account (and a Mac for the App Store)', 'حساب في المتجر، وجهاز Mac لمتجر App Store'],
];

// hook paper pieces (shared by the films, the carousel cover and the thumbnail)
export const leaf = `<svg width="120" height="120" viewBox="0 0 120 120"><path d="M60 100 C60 70 40 40 18 30 C16 62 34 88 60 100 M60 100 C62 62 82 30 104 22 C108 60 88 90 60 100" fill="#fff"/><path d="M60 100 V58" stroke="${BLUE}" stroke-width="4" fill="none"/></svg>`;

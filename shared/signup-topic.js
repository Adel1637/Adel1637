// "How to design a sign-up form the right way" — kinetic dark-software style (Short + long).
// Checked online on 26 Dec 2026 (Authgear, Kompassify, Eleken; NIST SP 800-63B-4 for passwords: 15+ characters when it is the only factor, no composition rules, blocklist): ask only for what you
// need, let people try first, password rules visible and live, check a field when people leave it, a button that says
// what happens. Different lessons from "How to design a login page" (labels, show, autofill, passkeys, login errors).
// Fictional recipe app; company names appear as plain text only.
import { makeKit, buildTopic } from './kit-dark.js';

export function makeSignup(M, K) {
  const D = makeKit(M, K);
  const { T, sp, fade, rise, check, ok, tag, typed, blink, finger, phone, tabs, box, btn, field, pair, rowsVig, chain, say, HITS, INK, SUB, DIM, ACC, GRN, RED, DGRN, DBG, LINE, PALE, F, TAU, ez, rr, E, lerp, width } = D;
  const V = {}, DOTS = '•••••••••••••••', MAIL = 'sara@mail.com';
  const head = (c, a, b) => { T(c, a, 20, 94, 25, 700, INK); if (b) T(c, b, 20, 120, 16, 500, SUB); };

  // 1 ask for less
  const EIGHT = ['First name', 'Last name', 'Phone', 'Birthday', 'Country', 'Company', 'Email', 'Password'];
  function lessBad(c, v) { T(c, 'Sign up', 20, 84, 22, 700, INK); EIGHT.forEach((s, i) => fade(c, ez(v, i * 0.2, 0.3 + i * 0.2), () => { const y = 114 + i * 54; T(c, s + ' *', 20, y - 5, 12, 600, SUB); rr(c, 20, y, 260, 30, 7, '#FFFFFF', '#C9CED6', 1.4); })); btn(c, 'Sign up', 20, 552, 260, 42, { size: 16 }); }
  function lessGood(c) { head(c, 'Create your account', 'to save your recipes'); field(c, 176, 'Email', MAIL, { h: 52, vs: 18, ls: 16 }); field(c, 272, 'Password', DOTS, { h: 52, vs: 18, ls: 16, right: 'Show' }); btn(c, 'Create account', 20, 352, 260, 56, { size: 19 }); rr(c, 20, 444, 260, 76, 14, '#EAF4FF'); T(c, 'Name, photo, birthday?', 150, 476, 16, 600, '#0A5FB0', 'center'); T(c, 'Later, if you want.', 150, 501, 16, 600, '#0A5FB0', 'center'); }
  V.less = { draw(ctx, v) { pair(ctx, v, lessBad, lessGood, '8 fields to start', '2 fields to start'); }, hits: HITS };
  V.lessHow = { draw(ctx, v) {
    [['NOW', GRN, 80], ['LATER', DIM, 560]].forEach(([s, col, x]) => { rr(ctx, x, 340, 440, 700, 22, DBG, LINE, 1.5); T(ctx, s, x + 34, 396, 26, 600, col, 'left', F.mono); });
    [['Email', 0, 0], ['Name', 1, 0], ['Password', 0, 1], ['Photo', 1, 1], ['Birthday', 1, 2], ['Country', 1, 3]].forEach(([s, col, row], i) => { const p = ez(v, 0.5 + i * 0.5, 1.2 + i * 0.5, E.inOutCubic); if (p <= 0) return; const x1 = (col ? 560 : 80) + 34, y1 = 430 + row * 144, x = lerp(354, x1, p), y = lerp(620, y1, p); ctx.save(); ctx.globalAlpha = Math.min(1, p * 2); rr(ctx, x, y, 372, 112, 18, col ? '#33343B' : ACC); T(ctx, s, x + 186, y + 70, 38, 700, '#FFFFFF', 'center'); ctx.restore(); });
    say(ctx, 'Ask when you need it.', 1108, ez(v, 4.4, 5));
  }, hits: [[3.7, 'sorted', 'pop', { pitch: 'A5' }]] };

  // 2 let them try first
  const REC = [['Lentil soup', '30 min', '#E9D9A8'], ['Green salad', '10 min', '#BFE3C4'], ['Baked fish', '40 min', '#C5DDF2'], ['Rice and peas', '25 min', '#D7ECC2']];
  const bowl = (c, x, y, k, col) => { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 24, 8, 0, 0, TAU); c.fill(); c.fillStyle = '#5B6B7F'; c.beginPath(); c.moveTo(-26, 2); c.quadraticCurveTo(0, 46, 26, 2); c.quadraticCurveTo(0, 14, -26, 2); c.fill(); c.restore(); };
  function recipes(c, heart) { T(c, 'Recipes', 20, 90, 25, 700, INK); REC.forEach(([n, t, col], i) => { const y = 112 + i * 92; rr(c, 20, y, 260, 80, 14, '#FFFFFF', '#E5E7EB', 1.5); rr(c, 30, y + 10, 60, 60, 12, PALE); bowl(c, 60, y + 36, 0.85, col); T(c, n, 104, y + 37, 18, 600, INK); T(c, t, 104, y + 60, 15, 500, SUB); const on = heart && i === 0; c.strokeStyle = on ? RED : '#9CA3AF'; c.fillStyle = RED; c.lineWidth = 2.2; c.beginPath(); c.moveTo(256, y + 50); c.bezierCurveTo(236, y + 36, 244, y + 22, 256, y + 33); c.bezierCurveTo(268, y + 22, 276, y + 36, 256, y + 50); if (on) c.fill(); c.stroke(); }); tabs(c, ['Recipes', 'Saved', 'Me'], 0); }
  function tryBad(c) { c.save(); c.globalAlpha = 0.18; recipes(c); c.restore(); rr(c, 16, 190, 268, 280, 20, '#FFFFFF', '#C9CED6', 1.6); T(c, 'Sign up to continue', 150, 236, 21, 700, INK, 'center'); rr(c, 34, 258, 232, 44, 10, '#FFFFFF', '#C9CED6', 1.5); T(c, 'Email', 48, 286, 16, 500, '#8B93A0'); rr(c, 34, 312, 232, 44, 10, '#FFFFFF', '#C9CED6', 1.5); T(c, 'Password', 48, 340, 16, 500, '#8B93A0'); btn(c, 'Sign up', 34, 372, 232, 48, { size: 18 }); T(c, 'What’s inside? No idea.', 150, 450, 14.5, 600, '#C62A2F', 'center'); }
  function tryGood(c, v) { recipes(c, v > 1.4); finger(c, 256, 152, 'rgba(13,153,255,0.35)', v > 0.8 && v < 1.8 ? sp(v, 0.8) : 0); const p = ez(v, 2.0, 2.8, E.outCubic); if (p > 0) { c.fillStyle = `rgba(17,24,39,${0.4 * p})`; c.fillRect(0, 0, 300, 630); c.save(); c.translate(0, (1 - p) * 300); rr(c, 0, 358, 300, 300, 26, '#FFFFFF'); T(c, 'Keep this recipe?', 150, 412, 23, 700, INK, 'center'); T(c, 'Create a free account', 150, 440, 16.5, 500, SUB, 'center'); btn(c, 'Create account', 24, 464, 252, 56, { size: 19 }); T(c, 'Not now', 150, 560, 19, 600, '#0A5FB0', 'center'); c.restore(); } }
  V.try = { draw(ctx, v) { pair(ctx, v, tryBad, tryGood, 'Account first', 'Account when it helps'); }, hits: HITS };
  V.tryHow = { draw(ctx, v) {
    chain(ctx, v, ['Open', 'Browse', 'Save', 'Account'], 480, { step: 0.7, size: 30 }); tag(ctx, 'Now it helps them', 836, 590, GRN, sp(v, 3.2), 26, 'center', 330);
    fade(ctx, ez(v, 3.8, 4.4), () => { T(ctx, 'NOT THIS', 80, 740, 22, 600, '#FCA5A5', 'left', F.mono); T(ctx, 'Open › Account › Verify › Browse', 80, 806, 36, 600, '#8B8B95', 'left', F.mono); ctx.fillStyle = RED; ctx.fillRect(80, 793, 700 * ez(v, 4.4, 5), 4); });
    say(ctx, 'Good moments: save, buy, share.', 1000, ez(v, 5.4, 6));
  }, hits: [[2.6, 'moment', 'pop', { pitch: 'A5' }], [4.4, 'strike', 'thud', { pitch: 'C3' }]] };

  // 3 password rules
  const rule = (c, s, x, y, on, k = 1) => { c.fillStyle = on ? GRN : '#FFFFFF'; c.strokeStyle = on ? GRN : '#B6BCC6'; c.lineWidth = 2 * k; c.beginPath(); c.arc(x, y, 11 * k, 0, TAU); c.fill(); c.stroke(); if (on) check(c, x, y, 11 * k); T(c, s, x + 21 * k, y + 6 * k, 16.5 * k, 600, on ? DGRN : SUB); };
  function rulesBad(c, v) { head(c, 'Create your account'); field(c, 150, 'Email', MAIL, { h: 50, vs: 18, ls: 16 }); field(c, 244, 'Password', '••••••', { h: 50, vs: 18, ls: 16, err: true }); T(c, 'Invalid password.', 20, 320, 17, 600, '#C62A2F'); btn(c, 'Create account', 20, 348, 260, 54, { size: 18 }); rise(c, ez(v, 0.8, 1.4), () => { rr(c, 20, 436, 260, 84, 14, '#FDECEC'); T(c, 'Error', 38, 470, 18, 700, '#C62A2F'); T(c, 'Please try again.', 38, 498, 16.5, 500, '#C62A2F'); }); }
  const PHR = 'green tea at 7 pm';
  function rulesGood(c, v) { const s = typed(PHR, v, 0.6, 3.2); head(c, 'Create your account'); field(c, 150, 'Email', MAIL, { h: 50, vs: 18, ls: 16 }); field(c, 244, 'Password', s, { h: 50, vs: 18, ls: 16, right: 'Hide', focus: s.length < 15, good: s.length >= 15, caret: v < 3.4 && blink(v) }); rule(c, '15 characters or more', 33, 324, s.length >= 15); rule(c, 'Not a common password', 33, 358, s.length >= 15); btn(c, 'Create account', 20, 396, 260, 56, { size: 19, fill: s.length >= 15 ? ACC : '#A9CDEB' }); }
  V.rules = { draw(ctx, v) { pair(ctx, v, rulesBad, rulesGood, 'Rules after the error', 'Rules from the start'); }, hits: HITS };
  V.rulesHow = { draw(ctx, v) {
    const show = v > 2.6, s = typed(PHR, v, 0.4, 1.8);
    rr(ctx, 80, 340, 920, 380, 24, '#FFFFFF'); T(ctx, 'Password', 124, 404, 32, 700, INK); rr(ctx, 124, 428, 832, 104, 18, '#FFFFFF', ACC, 4); T(ctx, show ? s : '•'.repeat(s.length), 156, 494, 42, 500, INK); T(ctx, show ? 'Hide' : 'Show', 926, 492, 34, 700, ACC, 'right'); finger(ctx, 884, 480, 'rgba(13,153,255,0.35)', v > 2.1 && v < 3.2 ? sp(v, 2.1) : 0, 56);
    rule(ctx, '15 characters or more', 146, 592, s.length >= 15, 2); rule(ctx, 'Not a common password', 146, 660, s.length >= 15, 2);
    rise(ctx, ez(v, 3.6, 4.2), () => { rr(ctx, 80, 768, 920, 180, 24, DBG, LINE, 1.5); T(ctx, 'Repeat your password', 124, 826, 30, 700, DIM); rr(ctx, 124, 848, 832, 70, 14, null, '#55565E', 2.5); const q = ez(v, 4.4, 5); ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, 930); ctx.lineTo(110 + 860 * q, 930 - 146 * q); ctx.stroke(); ok(ctx, 976, 772, false, sp(v, 5.0), 30); });
    say(ctx, 'One field is enough.', 1050, ez(v, 5.4, 6));
  }, hits: [[2.6, 'show', 'click'], [5.0, 'no repeat', 'thud', { pitch: 'C3' }]] };

  // 4 the right time
  function timeBad(c, v) { const s = typed('sara', v, 0.2, 2.6); head(c, 'Create your account'); field(c, 176, 'Email', s, { h: 54, vs: 19, ls: 16, err: s.length > 0, caret: blink(v) }); if (s.length) { T(c, 'Invalid email!', 20, 256, 18, 700, '#C62A2F'); } field(c, 312, 'Password', '', { h: 52, ls: 16 }); btn(c, 'Create account', 20, 392, 260, 54, { size: 18, fill: '#A9CDEB' }); fade(c, ez(v, 1.4, 2), () => { rr(c, 20, 476, 260, 62, 14, '#FDECEC'); T(c, 'Still typing…', 150, 514, 18, 700, '#C62A2F', 'center'); }); }
  function timeGood(c, v) { const s = typed('sara@mail', v, 0.4, 2.0), left = v > 2.4; head(c, 'Create your account'); field(c, 176, 'Email', s, { h: 54, vs: 19, ls: 16, focus: !left, err: left, caret: !left && blink(v) }); if (left) { T(c, 'The end is missing: .com?', 20, 256, 17, 600, '#C62A2F'); } field(c, 312, 'Password', '', { h: 52, ls: 16, focus: left, caret: left && blink(v) }); finger(c, 150, 338, 'rgba(13,153,255,0.3)', v > 2.0 && v < 3 ? sp(v, 2.0) : 0); btn(c, 'Create account', 20, 392, 260, 54, { size: 18, fill: '#A9CDEB' }); fade(c, ez(v, 3, 3.6), () => { rr(c, 20, 476, 260, 62, 14, '#EAF4FF'); T(c, 'Next field: we check', 150, 514, 18, 700, '#0A5FB0', 'center'); }); }
  V.time = { draw(ctx, v) { pair(ctx, v, timeBad, timeGood, 'Error while typing', 'Check after the field'); }, hits: HITS };
  V.timeHow = { draw(ctx, v) {
    [['1', 'Typing', 'stay quiet', 'sara@ma', 'focus', 0.5], ['2', 'Leaving the field', 'check and explain', 'sara@mail', 'err', 1.7], ['3', 'Fixing it', 'the error goes away', 'sara@mail.com', 'good', 2.9]].forEach(([n, a, b, val, st, at], i) => rise(ctx, ez(v, at, at + 0.7), () => { const y = 330 + i * 226, col = st === 'err' ? RED : st === 'good' ? GRN : ACC; rr(ctx, 80, y, 920, 204, 22, DBG, LINE, 1.5);
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(140, y + 62, 28, 0, TAU); ctx.fill(); T(ctx, n, 140, y + 73, 30, 700, '#FFFFFF', 'center'); T(ctx, a, 188, y + 74, 35, 700, '#FFFFFF'); T(ctx, b, 116, y + 142, 26, 600, DIM, 'left', F.mono);
      rr(ctx, 556, y + 34, 410, 80, 14, '#FFFFFF', col, 4); T(ctx, val, 582, y + 85, 32, 500, INK); if (st === 'good') ok(ctx, 932, y + 74, true, sp(v, at + 0.7), 20); T(ctx, st === 'err' ? 'The end is missing: .com?' : st === 'good' ? 'Looks good' : '', 556, y + 158, 27, 600, st === 'err' ? '#FCA5A5' : '#86EFAC'); }));
    say(ctx, 'Password rules: live, while typing.', 1066, ez(v, 4.6, 5.2), 34);
  }, hits: [[1.9, 'check', 'tok', { pitch: 'D5' }], [3.6, 'fixed', 'pop', { pitch: 'A5' }]] };

  // 5 name the button
  function btnBad(c) { head(c, 'Registration'); field(c, 150, 'Email', MAIL, { h: 50, vs: 18, ls: 16 }); field(c, 244, 'Password', DOTS, { h: 50, vs: 18, ls: 16 }); btn(c, 'Submit', 20, 330, 124, 50, { size: 18, fill: '#6B7280' }); btn(c, 'Reset', 156, 330, 124, 50, { size: 18, fill: '#6B7280' }); }
  function btnGood(c) { head(c, 'Create your account'); field(c, 150, 'Email', MAIL, { h: 50, vs: 18, ls: 16 }); field(c, 244, 'Password', DOTS, { h: 50, vs: 18, ls: 16, right: 'Show' }); btn(c, 'Create account', 20, 318, 260, 58, { size: 20 }); c.fillStyle = '#E5E7EB'; c.fillRect(20, 404, 108, 1.5); c.fillRect(172, 404, 108, 1.5); T(c, 'or', 150, 410, 16, 500, SUB, 'center'); btn(c, 'Continue with Google', 20, 428, 260, 50, { size: 17.5, fill: null, stroke: '#9CA3AF', color: INK }); btn(c, 'Continue with Apple', 20, 488, 260, 50, { size: 17.5, fill: null, stroke: '#9CA3AF', color: INK }); T(c, 'Have an account? Log in', 150, 578, 16, 600, '#0A5FB0', 'center'); }
  V.button = { draw(ctx, v) { pair(ctx, v, btnBad, btnGood, '“Submit” what?', 'Says what happens'); }, hits: HITS };
  V.buttonHow = { draw(ctx, v) {
    T(ctx, 'VAGUE', 110, 360, 24, 600, '#FCA5A5', 'left', F.mono); T(ctx, 'CLEAR', 560, 360, 24, 600, '#86EFAC', 'left', F.mono);
    [['Submit', 'Create account'], ['OK', 'Save recipe'], ['Continue', 'Go to payment'], ['Yes', 'Delete the list']].forEach(([a, b], i) => { const p = ez(v, 0.5 + i * 0.7, 1.1 + i * 0.7), y = 392 + i * 154; rise(ctx, p, () => { rr(ctx, 80, y, 330, 116, 18, '#33343B'); T(ctx, a, 245, y + 72, 38, 700, '#A3A3AC', 'center'); const q = ez(v, 1.2 + i * 0.7, 1.6 + i * 0.7); ctx.fillStyle = RED; const w = width(ctx, a, 38, 700) + 28; ctx.fillRect(245 - w / 2, y + 57, w * q, 5); T(ctx, '→', 470, y + 74, 44, 700, DIM, 'center'); });
      const g = sp(v, 1.4 + i * 0.7); if (g > 0) { ctx.save(); ctx.translate(765, y + 58); ctx.scale(g, g); rr(ctx, -235, -58, 470, 116, 18, i === 3 ? RED : ACC); T(ctx, b, 0, 14, 40, 700, '#FFFFFF', 'center'); ctx.restore(); } });
    say(ctx, '“I want to…” + the button.', 1078, ez(v, 4.8, 5.4));
  }, hits: [[1.4, 'clear', 'pop', { pitch: 'F#5' }], [3.5, 'clear', 'pop', { pitch: 'A5' }]] };

  const recapS = rowsVig([['Ask for less', 'email and password'], ['Let them try first', 'account when it helps'], ['Show the rules', 'before the error'], ['Check at the right time', 'after the field'], ['Name the button', 'say what happens']]);
  const recapL = rowsVig(['Only the fields you need today', 'People can look around first', 'Password rules are visible', 'Errors explain, nothing is erased', 'The button says what happens'], { mode: 'check' });
  const art = D.artFns((ctx, t) => { const bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6);
    [[70, 10, -6, lessBad, false], [498, 10, 6, (c) => lessGood(c), true]].forEach(([x, y, deg, fn, good], i) => { const w = 322, yy = y + bob(i); D.tilt(ctx, x + w / 2, yy + 327, deg, () => { phone(ctx, x, yy, w, (c) => fn(c, 9)); ok(ctx, x + w - 8, yy + 10, good, 1, 42); }); }); });
  return { ...D, V, recapS, recapL, ...art };
}

export const STEPS_SU = [
  { k: 'less', name: 'ASK LESS', title: ['ASK FOR', 'LESS.'], en: 'EMAIL AND PASSWORD. THE REST CAN WAIT.', ar: 'اطلب أقل قدر من المعلومات.', partAr: 'اطلب أقل',
    tip: 'NOT NEEDED TODAY? DON’T ASK TODAY.', tipAr: 'لا تحتاج إلى المعلومة اليوم؟ لا تطلبها اليوم.', how: [['HOW: SORT', 'THE FIELDS.'], 'NOW OR LATER?', 'كيف؟ قسّم الحقول: الآن أو لاحقًا.'], mistake: ['Eight fields before the first screen.', 'ثمانية حقول قبل أول شاشة.'] },
  { k: 'try', name: 'TRY FIRST', title: ['LET THEM', 'TRY FIRST.'], en: 'ASK FOR AN ACCOUNT WHEN IT HELPS THEM.', ar: 'دعهم يجرّبون التطبيق أولًا.', partAr: 'التجربة أولًا',
    tip: 'ALWAYS LEAVE A “NOT NOW”.', tipAr: 'اترك دائمًا خيار «ليس الآن».', how: [['HOW: FIND', 'THE MOMENT.'], 'SAVE, BUY, SHARE.', 'كيف؟ اختر اللحظة التي يفيد فيها الحساب.'], mistake: ['A sign-up wall on the first screen.', 'طلب التسجيل في أول شاشة.'] },
  { k: 'rules', name: 'CLEAR RULES', title: ['SHOW THE', 'PASSWORD RULES.'], en: 'BEFORE THEY TYPE, NOT AFTER THE ERROR.', ar: 'أظهر شروط كلمة المرور من البداية.', partAr: 'شروط واضحة',
    tip: 'A LONG PASSWORD BEATS A COMPLICATED ONE.', tipAr: 'كلمة المرور الطويلة أفضل من المعقّدة.', how: [['HOW: ONE FIELD,', 'ONE “SHOW”.'], 'NO “REPEAT YOUR PASSWORD”.', 'كيف؟ حقل واحد مع زر لإظهار كلمة المرور.'], mistake: ['“Invalid password”, with no reason.', 'رسالة «كلمة مرور غير صالحة» بلا توضيح.'] },
  { k: 'time', name: 'RIGHT TIME', title: ['CHECK AT THE', 'RIGHT TIME.'], en: 'WHEN THEY LEAVE THE FIELD.', ar: 'تحقّق في الوقت المناسب.', partAr: 'الوقت المناسب',
    tip: 'AFTER AN ERROR, KEEP WHAT THEY TYPED.', tipAr: 'بعد الخطأ، احتفظ بما كتبه المستخدم.', how: [['HOW: THREE', 'MOMENTS.'], 'TYPING. LEAVING. FIXING.', 'كيف؟ ثلاث لحظات: الكتابة والخروج والتصحيح.'], mistake: ['A red error after two letters.', 'رسالة خطأ حمراء بعد حرفين.'] },
  { k: 'button', name: 'CLEAR BUTTON', title: ['NAME THE', 'BUTTON.'], en: 'SAY WHAT HAPPENS NEXT.', ar: 'اكتب على الزر ما سيحدث.', partAr: 'زر واضح',
    tip: 'OFFER A ONE-TAP OPTION TOO.', tipAr: 'أضف أيضًا خيار التسجيل بلمسة واحدة.', how: [['HOW: VERB', '+ RESULT.'], 'THE BUTTON FINISHES “I WANT TO…”', 'كيف؟ فعل واضح ثم النتيجة.'], mistake: ['A button that only says “Submit”.', 'زر مكتوب عليه «إرسال» فقط.'] },
];

export function topicSignup(D, long) {
  const h = { lines: ['HOW TO DESIGN', 'A SIGN-UP', 'FORM?'], accent: ['SIGN-UP', 'FORM?'], ar: 'كيف تصمّم نموذج تسجيل بالطريقة الصحيحة؟' };
  return buildTopic(D, { steps: STEPS_SU, hook: { ...h, en: 'THE RIGHT WAY, IN 5 STEPS.' }, cover: h,
    recapShort: { title: ['FEWER FIELDS,', 'CLEAR WORDS.'], ar: 'حقول أقل وكلمات أوضح.', en: 'THEN LET THEM IN.', vig: D.recapS, len: 14 },
    recapLong: { title: ['BEFORE YOU', 'PUBLISH IT.'], ar: 'قبل نشر النموذج.', en: 'THE CHECKLIST.', vig: D.recapL, len: 20 } }, long);
}

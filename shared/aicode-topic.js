// "How to code with AI without getting lost" — kinetic dark-software style (Short + long).
// Checked online on 26 Dec 2026 (dev.to/remybuilds, abhs.in, Zoer; Git guides for the secrets rule): one small task,
// give context, read before you accept, test the edge cases, commit every working step. No AI product is shown or
// named: generic chat and editor windows, fictional code.
import { makeKit, buildTopic } from './kit-dark.js';

export function makeAicode(M, K) {
  const D = makeKit(M, K);
  const { T, sp, fade, rise, check, ok, tag, typed, finger, win, box, btn, code, bubble, pairWin, rowsVig, say, HITS, INK, SUB, DIM, ACC, GRN, RED, DGRN, DBG, LINE, PALE, F, TAU, ez, rr, cursor, E, lerp, lin, width } = D;
  const V = {};
  const mono = (c, s, x, y, size, col, al = 'left') => T(c, s, x, y, size, 600, col, al, F.mono);
  const ai = (c, x, y) => { c.fillStyle = '#4A4B52'; c.beginPath(); c.arc(x, y, 22, 0, TAU); c.fill(); T(c, 'AI', x, y + 7, 19, 700, '#FFFFFF', 'center'); };

  // 1 one small task
  V.small = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'chat', draw(c, v, x, y, w) { bubble(c, 'Make me a social app with everything.', x + w - 32, y + 22, 700, { right: true, size: 29 }); fade(c, ez(v, 0.8, 1.4), () => { ai(c, x + 54, y + 142); bubble(c, 'Done! I created 64 files.', x + 90, y + 108, 640, { size: 29 }); });
      ['app.js', 'feed.js', 'user.js', 'chat.js', 'db.js', 'auth.js', 'utils2.js', 'final.js', 'old.js', 'test.js', 'api.js', 'temp.js'].forEach((f, i) => fade(c, ez(v, 1.2 + i * 0.1, 1.5 + i * 0.1), () => { const fx = x + 90 + (i % 6) * 134, fy = y + 204 + Math.floor(i / 6) * 52; rr(c, fx, fy, 124, 42, 8, '#33343B'); mono(c, f, fx + 62, fy + 28, 18, '#C9CAD1', 'center'); })); } },
    { title: 'chat', draw(c, v, x, y, w) { bubble(c, ['Add a login form:', 'email, password, one button.'], x + w - 32, y + 22, 560, { right: true, size: 29 }); fade(c, ez(v, 0.8, 1.4), () => { ai(c, x + 54, y + 190); bubble(c, ['Done. I changed', '1 file: login.html'], x + 90, y + 156, 460, { size: 29 }); });
      rise(c, ez(v, 1.6, 2.3), () => { rr(c, x + 34, y + 24, 270, 112, 14, '#33343B'); mono(c, 'TASK 1 OF 4', x + 58, y + 64, 20, '#86EFAC'); T(c, 'Login form', x + 58, y + 106, 30, 700, '#FFFFFF');
        rr(c, x + 560, y + 156, 326, 144, 14, '#FFFFFF'); box(c, x + 582, y + 174, 282, 30, '#E9ECF0', 7); box(c, x + 582, y + 212, 282, 30, '#E9ECF0', 7); btn(c, 'Log in', x + 582, y + 250, 282, 38, { size: 21, r: 8 }); }); } },
    'Everything at once', 'One thing, easy to check'); }, hits: HITS };
  V.smallHow = { draw(ctx, v) {
    const k = ez(v, 1.0, 2.0, E.inOutCubic); fade(ctx, 1 - k, () => { rr(ctx, 80, 340, 920, 700, 24, '#33343B'); T(ctx, 'A social app', 540, 710, 70, 700, '#FFFFFF', 'center'); });
    [['Login form', 'now'], ['Profile page', 'next'], ['Post a photo', 'later'], ['Comments', 'later']].forEach(([a, b], i) => fade(ctx, k, () => { const y = 340 + i * 178, on = i === 0; rr(ctx, 80, lerp(620, y, k), 920, 154, 20, on ? '#0E3A5E' : DBG, on ? ACC : LINE, on ? 4 : 1.5); ctx.fillStyle = on ? ACC : '#4A4B52'; ctx.beginPath(); ctx.arc(154, lerp(620, y, k) + 77, 32, 0, TAU); ctx.fill(); T(ctx, String(i + 1), 154, lerp(620, y, k) + 89, 34, 700, '#FFFFFF', 'center'); T(ctx, a, 218, lerp(620, y, k) + 92, 44, 700, '#FFFFFF'); mono(ctx, b, 956, lerp(620, y, k) + 87, 28, on ? '#7CC4FF' : DIM, 'right'); }));
    say(ctx, 'Finish 1. Then ask for 2.', 1110, ez(v, 3.4, 4));
  }, hits: [[1.8, 'split', 'pop', { pitch: 'A5' }]] };

  // 2 context
  V.ctx = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'chat', draw(c, v, x, y, w) { bubble(c, 'It doesn’t work. Fix it.', x + w - 32, y + 34, 700, { right: true, size: 32 }); fade(c, ez(v, 0.9, 1.5), () => { ai(c, x + 54, y + 172); bubble(c, ['I rewrote 9 files.', 'Is it better now?'], x + 90, y + 136, 640, { size: 32 }); }); } },
    { title: 'chat', draw(c, v, x, y, w) { rr(c, x + 34, y + 20, w - 68, 280, 18, ACC); [['GOAL', 'The menu opens on tap.'], ['FILE', 'menu.js'], ['ERROR', '“button is null”, line 4'], ['EXPECTED', 'I tap, I see the links.']].forEach(([a, b], i) => fade(c, ez(v, 0.3 + i * 0.6, 0.8 + i * 0.6), () => { mono(c, a, x + 66, y + 72 + i * 66, 22, '#D6ECFF'); T(c, b, x + 226, y + 74 + i * 66, 32, 700, '#FFFFFF'); })); } },
    'The AI has to guess', 'The AI knows where to look'); }, hits: HITS };
  V.ctxHow = { draw(ctx, v) {
    win(ctx, 80, 340, 920, 600, 'rules.md', (x, y) => code(ctx, x + 48, y + 84, [[['# My project', 'fn']], [['- HTML, CSS, JavaScript only', 'txt']], [['- Small changes, one file', 'txt']], [['- Ask before adding a library', 'txt']], [['- Explain in simple words', 'txt']], [['- Never touch: payments', 'del']]], 38, ez(v, 0.4, 4.6, lin), 2.2));
    say(ctx, 'Write it once, reuse it every time.', 1040, ez(v, 5.0, 5.6));
  }, hits: [[0.4, 'typing', 'type', { n: 14, len: 1.8 }], [5.0, 'rules', 'pop', { pitch: 'A5' }]] };

  // 3 read before you accept
  V.read = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'changes', draw(c, v, x, y, w, h) { for (let i = 0; i < 12; i++) { const yy = y + 22 + i * 24 - (ez(v, 0.2, 2, lin) * 40); mono(c, i % 4 === 2 ? '-' : '+', x + 34, yy + 12, 20, i % 4 === 2 ? '#FCA5A5' : '#86EFAC'); box(c, x + 62, yy, [420, 520, 300, 460, 380, 540, 260, 480, 350, 500, 410, 300][i], 11, i % 4 === 2 ? 'rgba(229,72,77,0.4)' : 'rgba(48,164,108,0.4)', 5); }
      const pr = v > 1.6 && v < 2.0 ? 0.95 : 1; c.save(); c.translate(x + 760, y + 200); c.scale(pr, pr); rr(c, -128, -38, 256, 76, 14, GRN); T(c, 'Accept all', 0, 11, 32, 700, '#FFFFFF', 'center'); c.restore(); T(c, '+240 lines', x + 760, y + 128, 30, 600, DIM, 'center'); const k = ez(v, 0.6, 1.5, E.inOutCubic); cursor(c, lerp(x + 560, x + 790, k), lerp(y + 60, y + 208, k)); } },
    { title: 'changes', draw(c, v, x, y, w) { rr(c, x + 24, y + 16, w - 48, 104, 12, '#1F2024'); rr(c, x + 24, y + 66, w - 48, 50, 0, 'rgba(48,164,108,0.18)'); code(c, x + 48, y + 54, [[['1  form.onsubmit = (event) => {', 'txt']], [['2 +  event.preventDefault()', 'add']]], 27, 1, 1.75);
      rise(c, ez(v, 0.7, 1.3), () => bubble(c, 'Why line 2?', x + w - 32, y + 138, 400, { right: true, size: 29 })); fade(c, ez(v, 1.7, 2.3), () => { ai(c, x + 54, y + 250); bubble(c, 'It stops the page from reloading.', x + 90, y + 218, 700, { size: 29 }); }); } },
    'Accepted without reading', 'You know what it does'); }, hits: HITS };
  V.readHow = rowsVig([['What does it do?', 'one sentence, in your words'], ['What did it change?', 'which files, which lines'], ['What can go wrong?', 'empty, slow, offline…']], { step: 0.9, y1: 900, maxGap: 200, noCheck: true });

  // 4 test: try to break it
  const caseRow = (c, x, y, w, a, b, good, p) => { fade(c, p, () => { rr(c, x, y, w, 62, 12, '#33343B'); T(c, a, x + 22, y + 41, 28, 700, '#FFFFFF'); mono(c, b, x + w - 72, y + 39, 21, good ? '#86EFAC' : '#FCA5A5', 'right'); }); ok(c, x + w - 36, y + 31, good, p >= 1 ? 1 : p, 19); };
  V.test = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'tests', draw(c, v, x, y, w) { caseRow(c, x + 34, y + 30, w - 68, 'sara@mail.com', 'Welcome!', true, ez(v, 0.3, 0.8)); fade(c, ez(v, 1.0, 1.6), () => { ai(c, x + 56, y + 172); bubble(c, 'It works! Ship it.', x + 92, y + 136, 600, { size: 32 }); T(c, 'One test, the easy one.', x + 92, y + 266, 28, 600, DIM); }); } },
    { title: 'tests', draw(c, v, x, y, w) { [['Normal email', 'Welcome!', true], ['Empty field', 'Clear message', true], ['Very long name', 'Page is broken', false], ['No internet', 'Try again', true]].forEach(([a, b, g], i) => caseRow(c, x + 34, y + 16 + i * 74, w - 68, a, b, g, ez(v, 0.4 + i * 0.5, 0.9 + i * 0.5))); } },
    '“It works!”', 'Bug found before your users'); }, hits: HITS };
  V.testHow = rowsVig([['Leave it empty', 'and press the button'], ['Type something wrong', 'an email without @'], ['Type something very long', 'a name with 200 letters'], ['Cut the internet', 'what does the page say?'], ['Tap twice, fast', 'is it sent two times?']], { mode: 'check', step: 0.6 });

  // 5 save every step
  V.save = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'my-app', draw(c, v, x, y, w) { [['index.html', 0], ['menu.js', 1], ['login.js', 1]].forEach(([f, bad], i) => fade(c, ez(v, 0.2 + i * 0.25, 0.6 + i * 0.25), () => { rr(c, x + 34, y + 26 + i * 86, 380, 70, 12, bad ? 'rgba(229,72,77,0.18)' : '#33343B', bad ? RED : null, 2); mono(c, f, x + 60, y + 70 + i * 86, 27, '#FFFFFF'); if (bad) mono(c, 'broken', x + 392, y + 69 + i * 86, 20, '#FCA5A5', 'right'); }));
      fade(c, ez(v, 1.1, 1.7), () => { T(c, 'It worked', x + 470, y + 104, 42, 700, '#FFFFFF'); T(c, 'yesterday…', x + 470, y + 156, 42, 700, '#FFFFFF'); T(c, 'No copy to go back to.', x + 470, y + 214, 29, 600, '#FCA5A5'); }); } },
    { title: 'history', draw(c, v, x, y, w) { c.fillStyle = '#4A4B52'; c.fillRect(x + 58, y + 52, 4, 216); [['Dark colors', 'broke the menu', 0], ['Menu opens on tap', 'works', 1], ['Login form works', 'works', 1]].forEach(([a, b, g], i) => fade(c, ez(v, 0.3 + i * 0.4, 0.8 + i * 0.4), () => { const yy = y + 52 + i * 104; c.fillStyle = g ? GRN : RED; c.beginPath(); c.arc(x + 60, yy, 17, 0, TAU); c.fill(); T(c, a, x + 104, yy + 5, 33, 700, '#FFFFFF'); mono(c, b, x + 104, yy + 37, 21, g ? '#86EFAC' : '#FCA5A5'); }));
      const p = sp(v, 1.9); if (p > 0) { c.save(); c.translate(x + 740, y + 158); c.scale(p, p); rr(c, -130, -38, 260, 76, 14, ACC); T(c, '↩  Go back', 0, 11, 31, 700, '#FFFFFF', 'center'); c.restore(); } } },
    'No way back', 'One click to go back'); }, hits: HITS };
  V.saveHow = { draw(ctx, v) {
    const L = [['IT WORKS? SAVE IT.', '#86EFAC', [['$ git add .', 0.6], ['$ git commit -m "Login works"', 1.4]], 340, 290], ['IT BROKE? GO BACK.', '#FCA5A5', [['$ git restore .', 3.0]], 670, 210]];
    L.forEach(([h, col, cmds, y, hh], i) => rise(ctx, ez(v, i ? 2.4 : 0.1, i ? 3.0 : 0.6), () => { rr(ctx, 80, y, 920, hh, 20, DBG, LINE, 1.5); mono(ctx, h, 116, y + 56, 25, col); cmds.forEach(([s, at], k) => mono(ctx, typed(s, v, at, at + 0.8), 116, y + 134 + k * 84, 42, '#FFFFFF')); }));
    rise(ctx, ez(v, 4.4, 5.0), () => { rr(ctx, 80, 920, 920, 116, 20, 'rgba(229,72,77,0.14)', RED, 2.5); T(ctx, 'Never save a password or a key in the code.', 540, 990, 38, 700, '#FFFFFF', 'center'); });
    say(ctx, 'One commit per step that works.', 1108, ez(v, 5.4, 6));
  }, hits: [[0.6, 'typing', 'type', { n: 12, len: 1.2 }], [3.8, 'restore', 'pop', { pitch: 'A5' }]] };

  const recapS = rowsVig([['One small task', 'one request, one thing'], ['Give context', 'goal, file, error'], ['Read before you accept', 'ask about every strange line'], ['Try to break it', 'empty, long, offline'], ['Save every step', 'one commit when it works']]);
  const recapL = rowsVig(['I asked for one thing at a time', 'I can explain this code', 'I tested the strange cases', 'The last good version is saved', 'No password or key in the code'], { mode: 'check' });
  const art = D.artFns((ctx, t, v) => { const bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6);
    D.tilt(ctx, 420, 180, -4, () => win(ctx, 0, 20 + bob(0), 760, 330, 'chat', (x, y, w) => { bubble(ctx, 'Make me an app', x + w - 28, y + 26, 600, { right: true, size: 42 }); ai(ctx, x + 50, y + 192); bubble(ctx, 'Done! 64 files.', x + 90, y + 150, 600, { size: 42 }); }));
    D.tilt(ctx, 560, 500, 3, () => { win(ctx, 150, 330 + bob(1), 740, 340, 'app.js', (x, y) => { code(ctx, x + 40, y + 66, [[['1  ', 'com'], ['function ', 'kw'], ['save', 'fn'], ['() {', 'txt']], [['2  ', 'com'], ['  // what is this?', 'del']], [['3  ', 'com'], ['  x7(tmp2, !ok)', 'txt']], [['4  ', 'com'], ['}', 'txt']]], 38, 1, 1.7); }); ok(ctx, 884, 340 + bob(1), false, 1, 40); });
  });
  return { ...D, V, recapS, recapL, ...art };
}

export const STEPS_AI = [
  { k: 'small', name: 'SMALL TASKS', title: ['ONE SMALL', 'TASK.'], en: 'ASK FOR ONE THING AT A TIME.', ar: 'اطلب مهمة صغيرة واحدة في كل مرة.', partAr: 'مهام صغيرة',
    tip: 'YOU WROTE “AND THEN”? SPLIT IT IN TWO.', tipAr: 'كتبت «ثم»؟ قسّم الطلب إلى طلبين.', how: [['HOW: CUT', 'THE PROJECT.'], 'ONE PIECE, ONE REQUEST.', 'كيف؟ قسّم المشروع إلى أجزاء صغيرة.'], mistake: ['“Make me an app”, in one message.', 'طلب «اصنع لي تطبيقًا» في رسالة واحدة.'] },
  { k: 'ctx', name: 'CONTEXT', title: ['GIVE IT', 'CONTEXT.'], en: 'GOAL, FILE, ERROR, EXPECTED RESULT.', ar: 'أعطه السياق كاملًا.', partAr: 'السياق الكامل',
    tip: 'PASTE THE FULL ERROR MESSAGE.', tipAr: 'انسخ رسالة الخطأ كاملة.', how: [['HOW: WRITE', 'YOUR RULES.'], 'ONE FILE THE AI READS EVERY TIME.', 'كيف؟ اكتب قواعدك في ملف واحد.'], mistake: ['“It doesn’t work, fix it.”', 'رسالة «لا يعمل، أصلحه» بلا تفاصيل.'] },
  { k: 'read', name: 'READ IT', title: ['READ BEFORE', 'YOU ACCEPT.'], en: 'A LINE YOU DON’T UNDERSTAND? ASK.', ar: 'اقرأ الكود قبل أن تقبله.', partAr: 'القراءة أولًا',
    tip: 'ASK: “EXPLAIN IT TO A BEGINNER.”', tipAr: 'اطلب منه: «اشرحه لمبتدئ».', how: [['HOW: THREE', 'QUESTIONS.'], 'BEFORE EVERY “ACCEPT”.', 'كيف؟ ثلاثة أسئلة قبل كل قبول.'], mistake: ['Clicking “Accept all” without reading.', 'الضغط على «قبول الكل» دون قراءة.'] },
  { k: 'test', name: 'TEST IT', title: ['TRY TO', 'BREAK IT.'], en: '“IT WORKS” IS NOT A TEST.', ar: 'اختبره وحاول أن تجعله يفشل.', partAr: 'الاختبار',
    tip: 'TEST AFTER EVERY CHANGE, NOT AT THE END.', tipAr: 'اختبر بعد كل تغيير، لا في النهاية.', how: [['HOW: FIVE', 'STRANGE CASES.'], 'REAL PEOPLE DO ALL OF THEM.', 'كيف؟ جرّب خمس حالات غير متوقعة.'], mistake: ['Testing only the perfect case.', 'اختبار الحالة المثالية فقط.'] },
  { k: 'save', name: 'SAVE IT', title: ['SAVE EVERY STEP', 'THAT WORKS.'], en: 'WITH GIT, YOU CAN ALWAYS GO BACK.', ar: 'احفظ كل خطوة ناجحة.', partAr: 'الحفظ بعد كل خطوة',
    tip: 'KEEP PASSWORDS AND KEYS OUT OF THE CODE.', tipAr: 'لا تضع كلمات المرور والمفاتيح في الكود.', how: [['HOW: THREE', 'COMMANDS.'], 'SAVE IT, OR GO BACK.', 'كيف؟ ثلاثة أوامر للحفظ والرجوع.'], mistake: ['No way back when the AI breaks something.', 'عدم وجود نسخة تعود إليها عند العطل.'] },
];

export function topicAicode(D, long) {
  const h = { lines: ['HOW TO CODE', 'WITH AI?'], accent: 'WITH AI?', ar: 'كيف تبرمج بالذكاء الاصطناعي دون أن تضيع؟' };
  return buildTopic(D, { steps: STEPS_AI, label: (s, i) => `HABIT 0${i + 1} / 05`, count: (s, i) => `HABIT ${i + 1} / 5`, hook: { ...h, en: 'WITHOUT GETTING LOST. 5 HABITS.' }, cover: h,
    recapShort: { title: ['SMALL STEPS,', 'YOUR CODE.'], ar: 'خطوات صغيرة وكود تفهمه.', en: 'YOU STAY THE DEVELOPER.', vig: D.recapS, len: 14 },
    recapLong: { title: ['BEFORE YOU', 'MOVE ON.'], ar: 'قبل أن تنتقل إلى المهمة التالية.', en: 'THE CHECKLIST.', vig: D.recapL, len: 20 } }, long);
}

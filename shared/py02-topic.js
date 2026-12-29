// "How to use variables in Python" — lesson 2 of the Python series (Short + long), engine: shared/lesson.js.
// Outputs and errors: python/outputs.js (real runs on Python 3.15.3). A variable is shown as a name tag on a value, not as a box.
import { makeKit } from './kit-dark.js';
import { makeLesson } from './lesson.js';
import { lessonRuns } from './lesson-run.js';
import { PY } from '../python/outputs.js';
const FILE = 'order.py', { src, lines, run, done, TYPE, POP, BAD } = lessonRuns(PY, FILE);

export function makePy02(M, K) {
  const D = makeKit(M, K), { T, sp, ok, rr = K.rr, DBG, LINE, ACC, GRN, RED, DIM, COL } = D, { F, C, ez } = K, { W, H } = M, LONG = W > H;
  const mono = (ctx, s, x, y, size, col, al = 'left') => T(ctx, s, x, y, size, 600, col, al, F.mono);
  // a value with its name tag
  function tagged(ctx, cx, cy, w, h, name, val, col, sub, p = 1) {
    if (p <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 22, DBG, LINE, 2);
    const s = Math.min(h * 0.32, (w - 50) / val.length / 0.6), t = h * 0.17; mono(ctx, val, 0, sub ? s * 0.34 + h * 0.02 : s * 0.42 + h * 0.04, s, col, 'center'); if (sub) T(ctx, sub, 0, h / 2 - h * 0.12, h * 0.105, 600, DIM, 'center');
    ctx.font = `600 ${t}px ${F.mono}`; const tw = ctx.measureText(name).width + t * 1.3; rr(ctx, -tw / 2, -h / 2 - t * 0.85, tw, t * 1.7, t * 0.4, ACC); mono(ctx, name, 0, -h / 2 + t * 0.34, t, '#FFFFFF', 'center'); ctx.restore();
  }
  const box900 = (ctx, t, v) => { const L = makeLesson(M, K, D), bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6);
    D.tilt(ctx, 420, 190, -3, () => L.editor(ctx, 99, { file: FILE, src: 'drink = "Latte"\nprice = 3.5', cols: 22 }, [0, 20 + bob(0), 800, 300]));
    D.tilt(ctx, 270, 530, 2, () => tagged(ctx, 250, 540 + bob(1), 420, 270, 'drink', '"Latte"', COL.str)); D.tilt(ctx, 690, 530, -2.5, () => tagged(ctx, 690, 520 + bob(2), 340, 270, 'price', '3.5', COL.attr)); };
  const L = makeLesson(M, K, { ...D, ...D.artFns(box900) });

  const VARS = [['drink', '"Latte"', COL.str, 'text'], ['price', '3.5', COL.attr, 'decimal number'], ['quantity', '2', COL.attr, 'whole number']];
  const values = (ctx, v, r) => VARS.forEach(([a, b, c, d], i) => { const p = sp(v, 0.6 + i * 1.5); tagged(ctx, r[0] + r[2] * (i + 0.5) / 3, r[1] + 320, 500, 330, a, b, c, d, p); });
  const names = (ctx, v, r) => [['price', 'short and clear', 1], ['total_price', '_ replaces the space', 1], ['my price', 'no space', 0], ['2price', 'no digit at the start', 0]].forEach(([a, b, good], i) => { const p = sp(v, i < 2 ? 0.6 + i * 1.2 : 12.6 + (i - 2) * 1.2); if (p <= 0) return;
    const w = 830, h = 250, cx = r[0] + 415 + (i % 2) * 870, cy = r[1] + 155 + Math.floor(i / 2) * 290; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 22, DBG, good ? GRN : RED, 3); mono(ctx, a, -w / 2 + 56, 6, 72, good ? '#FFFFFF' : '#FCA5A5'); T(ctx, b, -w / 2 + 56, 74, 36, 600, '#C9CAD1'); ok(ctx, w / 2 - 84, 0, !!good, 1, 40); ctx.restore(); });

  const P = src('02_variables.py'), CH = src('02_challenge.py'), ED = (o = {}) => ({ file: FILE, src: P, ...o }), OUT = (o = {}) => ({ lines: done('02_variables.py'), ...o });
  const E1 = src('02_error.py'), err = (o) => ({ cols: 60, lines: done('02_error.py', { k: 'err' }), ...o });   // rows: 0 cmd, 1 Traceback, 2 File, 3 code, 4 ^^^^, 5 message

  const long = [
    { sec: 0, len: 13, layout: 'tm', tm: { cols: 34, lines: run('02_challenge.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ at: 0.4, en: 'By the end, your program will calculate a small bill.', ar: 'في نهاية هذا الدرس، سيحسب برنامجك فاتورة صغيرة.' }] },
    { sec: 0, len: 25, layout: 'stage', stage: values, hits: [POP(0.6, 'names')],
      caps: [{ en: 'A variable is a name you give to a value.', ar: 'المتغيّر اسم تعطيه لقيمة.' }, { at: 12.5, en: 'Python keeps the value. You only need the name.', ar: 'يحتفظ بايثون بالقيمة، ويكفيك أن تكتب الاسم.' }] },
    { sec: 1, len: 20, layout: 'ed', ed: ED({ type: [0.8, 11], cols: 46 }), hits: [TYPE(0.8, 4.7, 40)],
      caps: [{ en: 'Read this program. Do not run it yet.', ar: 'اقرأ هذا البرنامج، ولا تشغّله الآن.' }] },
    { sec: 1, len: 16, layout: 'splitw', ed: ED(), tm: { count: { at: 2, n: 6 } }, hits: [[2, 'think', 'tok', { pitch: 'D5' }]],
      caps: [{ en: 'What will it show? Take a guess.', ar: 'ماذا سيعرض؟ خمّن قبل أن تكمل.' }] },
    { sec: 2, len: 15, layout: 'splitw', ed: ED(), tm: { lines: run('02_variables.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ en: 'Five lines of code, one line on the screen.', ar: 'خمسة أسطر في الكود، وسطر واحد على الشاشة.' }] },
    { sec: 3, len: 26, layout: 'splitw', ed: ED({ focus: [1], marks: [{ line: 1, s: 'drink', at: 1, label: 'name' }, { line: 1, s: '"Latte"', at: 2.4, label: 'value', col: GRN }] }), tm: OUT(), hits: [POP(1, 'mark')],
      caps: [{ en: 'On the left, the name. On the right, the value.', ar: 'على اليسار الاسم، وعلى اليمين القيمة.' }, { at: 13, en: 'The = sign means: keep this value under this name.', ar: 'علامة = تعني: احفظ هذه القيمة بهذا الاسم.' }] },
    { sec: 3, len: 26, layout: 'splitw', ed: ED({ focus: [1, 2, 3], marks: [{ line: 1, s: '"Latte"', at: 1, col: GRN }, { line: 2, s: '3.5', at: 2.2 }, { line: 3, s: '2', at: 2.8 }] }), tm: OUT(), hits: [POP(1, 'mark')],
      caps: [{ en: 'Text needs quotes. Numbers do not.', ar: 'النص يحتاج إلى علامتي تنصيص، أما الأرقام فلا.' }, { at: 13, en: 'Write 3.5 with a point, not with a comma.', ar: 'اكتب 3.5 بنقطة وليس بفاصلة.' }] },
    { sec: 3, len: 26, layout: 'splitw', ed: { file: FILE, src: src('02_type.py') }, tm: { lines: run('02_type.py'), marks: [{ i: 1, at: 13.4, label: 'text', col: GRN }, { i: 2, at: 14.2, label: 'decimal' }, { i: 3, at: 15, label: 'whole number' }] }, hits: [TYPE(0.6, 0.9, 10), POP(3.4), POP(13.4, 'mark')],
      caps: [{ en: 'type( ) tells you what kind of value it is.', ar: 'الدالة type تخبرك بنوع القيمة.' }, { at: 13, en: 'Text, decimal number, whole number.', ar: 'نص، ثم عدد عشري، ثم عدد صحيح.' }] },
    { sec: 3, len: 26, layout: 'splitw', ed: ED({ focus: [4], marks: [{ line: 4, s: 'price * quantity', at: 1, label: '1. calculate' }, { line: 4, s: 'total', at: 13.4, label: '2. store', col: GRN }] }), tm: OUT(), hits: [POP(1, 'mark'), POP(13.4, 'mark')],
      caps: [{ en: 'Python calculates the right side first.', ar: 'يحسب بايثون ما على يمين العلامة أولًا.' }, { at: 13, en: 'Then it stores the result in total.', ar: 'ثم يحفظ النتيجة في المتغيّر total.' }] },
    { sec: 3, len: 16, layout: 'splitw', ed: { file: FILE, src: src('02_quotes.py'), focus: [2, 3], marks: [{ line: 2, s: 'price', at: 5 }, { line: 3, s: '"price"', at: 5.6, col: GRN }] }, tm: { lines: run('02_quotes.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ en: 'Without quotes: the value. With quotes: the word.', ar: 'دون تنصيص تظهر القيمة، ومع التنصيص تظهر الكلمة نفسها.' }] },
    { sec: 3, len: 26, layout: 'splitw', ed: ED({ focus: [5], marks: [{ line: 5, s: 'f', at: 1, label: 'f for format', col: GRN }, { line: 5, s: '{quantity}', at: 13.2 }, { line: 5, s: '{drink}', at: 13.8 }, { line: 5, s: '{total:.2f}', at: 14.4 }] }), tm: OUT({ marks: [{ i: 1, s: '2', at: 13.2 }, { i: 1, s: 'Latte', at: 13.8 }, { i: 1, s: '7.00', at: 14.4 }] }), hits: [POP(1, 'mark'), POP(13.2, 'mark')],
      caps: [{ en: 'The f before the quotes lets you insert variables.', ar: 'الحرف f قبل التنصيص يتيح إدراج المتغيّرات في النص.' }, { at: 13, en: 'Each { } is replaced by its value.', ar: 'كل ما بين { } تظهر قيمته مكانه.' }] },
    { sec: 3, len: 15, layout: 'splitw', ed: { file: FILE, src: src('02_decimals.py'), focus: [2, 3], marks: [{ line: 3, s: ':.2f', at: 1 }] }, tm: { lines: run('02_decimals.py', 1.4) }, hits: [TYPE(1.4, 0.9, 10), POP(4.2)],
      caps: [{ en: ':.2f shows two digits after the point.', ar: 'الصيغة ‎.2f تعرض رقمين بعد الفاصلة.' }] },
    { sec: 4, len: 17, layout: 'splitw', ed: { file: FILE, src: src('02_change.py'), focus: [3], dirty: 1, dirtyAt: 0.4, saveAt: 4, marks: [{ line: 3, s: '3', at: 1 }] }, tm: { lines: run('02_change.py', 5) }, hits: [POP(1, 'edit'), TYPE(5, 0.9, 10)],
      caps: [{ en: 'Change one value, save, run. The total follows.', ar: 'غيّر قيمة واحدة ثم احفظ وشغّل، فيتغيّر المجموع أيضًا.' }] },
    { sec: 4, len: 27, layout: 'splitw', ed: { file: FILE, src: src('02_late.py'), focus: [3, 4], marks: [{ line: 4, s: 'quantity = 5', at: 1 }, { line: 3, s: 'total', at: 14, col: RED }] }, tm: { lines: run('02_late.py', 1.4), marks: [{ i: 1, at: 6, label: 'not 17.5', col: RED }] }, hits: [TYPE(1.4, 0.9, 10), POP(4.2)],
      caps: [{ en: 'quantity is now 5. Why is the total still 7.0?', ar: 'أصبحت الكمية 5، فلماذا بقي المجموع 7.0؟' }, { at: 13.5, en: 'Line 3 ran before line 4. Python does not go back.', ar: 'نُفّذ السطر 3 قبل السطر 4، وبايثون لا يعود إلى الوراء.' }] },
    { sec: 5, len: 16, layout: 'stack', ed: { file: FILE, src: E1, focus: [2], cols: 60 }, tm: { cols: 60, lines: run('02_error.py', 2, { k: 'err', step: 0 }) }, hits: [TYPE(2, 0.9, 10), BAD(4.8)],
      caps: [{ en: 'Break it on purpose: misspell the name.', ar: 'أفسد البرنامج عمدًا: اكتب الاسم بخطأ إملائي.' }] },
    { sec: 5, len: 15, layout: 'stack', ed: { file: FILE, src: E1, focus: [2], focusAt: -9, cols: 60 }, tm: err({ focus: [5], marks: [{ i: 5, s: "name 'pric' is not defined", at: 1, col: RED }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'Read the last line: Python does not know this name.', ar: 'اقرأ السطر الأخير: بايثون لا يعرف هذا الاسم.' }] },
    { sec: 5, len: 15, layout: 'stack', ed: { file: FILE, src: E1, focus: [2], focusAt: -9, cols: 60 }, tm: err({ focus: [5], focusAt: -9, marks: [{ i: 5, s: "Did you mean: 'price'?", at: 1, col: GRN }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'It even suggests the right name.', ar: 'بل إنه يقترح عليك الاسم الصحيح.' }] },
    { sec: 5, len: 14, layout: 'stack', ed: { file: FILE, src: src('02_fixed.py'), focus: [2], focusAt: -9, cols: 60, marks: [{ line: 1, s: 'price', at: 0.8, col: GRN }, { line: 2, s: 'price', at: 1.2, col: GRN }] }, tm: { cols: 60, lines: run('02_fixed.py', 1.8) }, hits: [POP(0.8, 'fixed'), TYPE(1.8, 0.9, 10)],
      caps: [{ en: 'Same name everywhere, letter for letter. Fixed.', ar: 'اكتب الاسم نفسه في كل مكان حرفًا بحرف: تم الإصلاح.' }] },
    { sec: 5, len: 16, layout: 'splitw', ed: { file: FILE, src: src('02_nof.py'), focus: [3], marks: [{ line: 3, s: '("', at: 6, label: 'the f is missing', col: RED }] }, tm: { lines: run('02_nof.py') }, hits: [TYPE(0.6, 0.9, 10), BAD(3.4)],
      caps: [{ en: 'No error, but a strange result: the f is missing.', ar: 'لا رسالة خطأ، لكن النتيجة غريبة: الحرف f ناقص.' }] },
    { sec: 5, len: 25, layout: 'stage', stage: names, hits: [POP(0.6, 'names'), BAD(12.6)],
      caps: [{ en: 'Good names use letters, digits and _ only.', ar: 'الاسم الجيد يتكوّن من حروف وأرقام والرمز _ فقط.' }, { at: 12.5, en: 'No space, and no digit at the start.', ar: 'لا مسافات، ولا رقم في بداية الاسم.' }] },
    { sec: 6, len: 23, layout: 'splitw', ed: { file: FILE, src: '', cols: 42 }, tm: { cols: 26, lines: lines('02_challenge.py', 0.8) }, hits: [POP(0.8, 'target')],
      caps: [{ en: 'Your turn: a latte at 3.5 and a cake at 4.0.', ar: 'دورك الآن: لاتيه بسعر 3.5 وكعكة بسعر 4.0.' }, { at: 12, en: 'Show the total. Pause the video and try.', ar: 'اعرض المجموع. أوقف الفيديو وجرّب بنفسك.' }] },
    { sec: 6, len: 20, layout: 'splitw', ed: { file: FILE, src: CH, type: [0.6, 8.5], cols: 42 }, tm: { cols: 26, lines: run('02_challenge.py', 9.2) }, hits: [TYPE(0.6, 3.6, 30), POP(12)],
      caps: [{ en: 'One solution. Yours can be different and still work.', ar: 'هذا أحد الحلول، وقد يختلف حلك ويعمل جيدًا.' }] },
  ];

  const Q = src('02_short.py'), QO = (o = {}) => ({ cols: 28, lines: done('02_short.py'), ...o }), QE = (o = {}) => ({ file: FILE, src: Q, cols: 28, ...o });
  const short = [
    { sec: 0, len: 16, layout: 'ed', ed: QE({ type: [0.6, 8.5] }), hits: [TYPE(0.6, 3.6, 32)],
      caps: [{ en: 'A variable is a name you give to a value.', ar: 'المتغيّر اسم تعطيه لقيمة.' }] },
    { sec: 1, len: 14, layout: 'split', ed: QE(), tm: { cols: 28, lines: run('02_short.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ en: 'Run it: the names become values.', ar: 'شغّله: تظهر القيم مكان الأسماء.' }] },
    { sec: 2, len: 14, layout: 'split', ed: QE({ focus: [1], marks: [{ line: 1, s: 'drink', at: 1, label: 'name' }, { line: 1, s: '"Latte"', at: 2.2, label: 'value', col: GRN }] }), tm: QO(), hits: [POP(1, 'mark')],
      caps: [{ en: 'On the left, the name.\nOn the right, the value.', ar: 'على اليسار الاسم، وعلى اليمين القيمة.' }] },
    { sec: 2, len: 14, layout: 'split', ed: QE({ focus: [4], marks: [{ line: 4, s: 'price * quantity', at: 1, label: '1. calculate' }, { line: 4, s: 'total', at: 3, label: '2. store', col: GRN }] }), tm: QO(), hits: [POP(1, 'mark')],
      caps: [{ en: 'Python calculates first, then stores the result.', ar: 'يحسب بايثون أولًا، ثم يحفظ النتيجة.' }] },
    { sec: 2, len: 15, layout: 'split', ed: QE({ focus: [5], marks: [{ line: 5, s: 'f', at: 1, col: GRN }, { line: 5, s: '{drink}', at: 2.2 }, { line: 5, s: '{total}', at: 2.8 }] }), tm: QO({ marks: [{ i: 1, s: 'Latte', at: 2.2 }, { i: 1, s: '7.0', at: 2.8 }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'The f puts the values inside the text.', ar: 'الحرف f يضع القيم داخل النص.' }] },
    { sec: 3, len: 14, layout: 'stack', ed: { file: FILE, src: E1, focus: [2], cols: 24 }, tm: { lines: run('02_error.py', 1, { k: 'err', step: 0 }) }, hits: [TYPE(1, 0.9, 10), BAD(3.8)],
      caps: [{ en: 'One missing letter, and Python stops.', ar: 'ينقص حرف واحد، فيتوقف البرنامج.' }] },
    { sec: 3, len: 15, layout: 'stack', ed: { file: FILE, src: E1, focus: [2], focusAt: -9, cols: 24 }, tm: { lines: done('02_error.py', { k: 'err' }), focus: [5], marks: [{ i: 5, at: 1, col: GRN }] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'Read the last line: it suggests the right name.', ar: 'اقرأ السطر الأخير: يقترح عليك الاسم الصحيح.' }] },
    { sec: 4, len: 18, layout: 'split', ed: { file: FILE, src: CH, type: [2, 9], cols: 28 }, tm: { cols: 28, lines: run('02_challenge.py', 9.6) }, hits: [TYPE(2, 3.2, 28), POP(12.4)],
      caps: [{ en: 'Your turn: add a cake and show the total.', ar: 'دورك الآن: أضف كعكة واعرض المجموع.' }] },
  ];

  const recapS = D.rowsVig([['name = value', 'the name on the left'], ['"text"', 'text needs quotes'], ['3.5', 'numbers do not'], ['f"{total}"', 'shows the value in a text'], ['Same name', 'letter for letter']]);
  const recapL = D.rowsVig(['I can give a name to a value', 'I know text, decimal and whole numbers', 'I can calculate with variables', 'I can insert a value with f" { } "', 'I can fix a NameError'], { mode: 'check' });
  const hook = { lines: ['HOW TO USE', 'VARIABLES', 'IN PYTHON?'], accent: 'VARIABLES', ar: 'كيف تستخدم المتغيّرات في بايثون؟', en: 'ONE NAME. ONE VALUE. USE IT ANYWHERE.' };
  const les = { series: 'PYTHON', seriesLong: 'PYTHON FOR BEGINNERS', sections: ['START', 'PREDICT', 'RUN', 'UNDERSTAND', 'CHANGE', 'FIX', 'YOUR TURN'], sectionsShort: ['WRITE', 'RUN', 'UNDERSTAND', 'FIX', 'YOUR TURN'], long, short, hook,
    recapShort: { title: ['VARIABLES', 'IN PYTHON.'], ar: 'المتغيّرات في بايثون.', en: 'NAME IT ONCE. USE IT ANYWHERE.', vig: recapS, len: 14 },
    recapLong: { title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', en: 'CHECK EACH LINE BEFORE YOU GO ON.', vig: recapL, len: 20 } };
  return { cfg: L.build(les), beats: L.beats(les) };
}

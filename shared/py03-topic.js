// "How to ask the user a question in Python" — lesson 3 of the Python series (Short + long), engine: shared/lesson.js.
// Outputs, typed answers and errors: python/outputs.js (real runs on Python 3.15.3).
import { makeKit } from './kit-dark.js';
import { makeLesson } from './lesson.js';
import { lessonRuns } from './lesson-run.js';
import { PY } from '../python/outputs.js';
const FILE = 'order.py', { src, out, lines, run, done, TYPE, POP, BAD, RUN } = lessonRuns(PY, FILE);

export function makePy03(M, K) {
  const D = makeKit(M, K), { T, sp, ok, rr = K.rr, DBG, LINE, ACC, GRN, RED, DIM, COL } = D, { F, C, ez } = K, { W, H } = M, LONG = W > H;
  const box900 = (ctx, t, v) => { const L = makeLesson(M, K, D), bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6);
    D.tilt(ctx, 430, 170, -3, () => L.editor(ctx, 99, { file: FILE, src: src('03_first.py'), cols: 28 }, [0, 20 + bob(0), 800, 290]));
    D.tilt(ctx, 520, 490, 2.5, () => { L.terminal(ctx, 99, { cols: 22, lines: done('03_first.py') }, [130, 320 + bob(1), 760, 340]); }); ok(ctx, 884, 326 + bob(1), true, 1, 38); };
  const L = makeLesson(M, K, { ...D, ...D.artFns(box900) }), { mono } = L;

  // question -> answer -> variable
  const flow = (ctx, v, r) => [['The program', 'input("Your name? ")', 'asks and waits', '#8FD0FF'], ['The user', 'Sara', 'types and presses Enter', '#EDEDF0'], ['The variable', 'name = "Sara"', 'keeps the answer', COL.str]].forEach(([a, b, c, col], i) => {
    const at = i < 2 ? 0.6 + i * 1.8 : 12.7, p = sp(v, at); if (p <= 0) return; const w = 480, h = 300, x = r[0] + 240 + i * 610, y = r[1] + 300;
    if (i) { const q = ez(v, at - 0.4, at + 0.3), x0 = x - 610 + w / 2 + 16, x1 = x - w / 2 - 18, e = x0 + (x1 - x0) * q; ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(e, y); ctx.moveTo(e - 16, y - 16); ctx.lineTo(e, y); ctx.lineTo(e - 16, y + 16); ctx.stroke(); }
    ctx.save(); ctx.translate(x, y); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 24, i === 2 ? '#0E3A5E' : DBG, i === 2 ? ACC : LINE, i === 2 ? 4 : 1.5);
    T(ctx, a, 0, -52, 52, 700, '#FFFFFF', 'center'); mono(ctx, b, 0, 26, 34, col, 'center'); T(ctx, c, 0, 90, 31, 600, DIM, 'center'); ctx.restore(); });

  const P1 = src('03_first.py'), P = src('03_input.py'), CH = src('03_challenge.py'), ED1 = (o = {}) => ({ file: FILE, src: P1, cols: 36, ...o }), ED = (o = {}) => ({ file: FILE, src: P, ...o });
  const E = src('03_error.py'), err = (o) => ({ cols: 64, lines: done('03_error.py', { k: 'err' }), ...o });   // rows: 0 cmd, 1 question, 2 Traceback, 3 File, 4 code, 5 ~~^~~, 6 message
  const target = (at) => lines('03_challenge.py', 0, { done: 1 }).map((l, i) => ({ ...l, at: at + i * 0.4 }));

  const long = [
    { sec: 0, len: 18, layout: 'tm', tm: { cols: 34, lines: run('03_input.py') }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.4, 4), TYPE(8.5, 0.3, 2), POP(10.6)],
      caps: [{ at: 0.4, en: 'By the end, your program will talk with its user.', ar: 'في نهاية هذا الدرس، سيتحاور برنامجك مع المستخدم.' }] },
    { sec: 0, len: 25, layout: 'stage', stage: flow, hits: [POP(0.6, 'flow'), POP(12.7, 'variable')],
      caps: [{ en: 'input( ) asks a question, then waits for the answer.', ar: 'الدالة input تطرح سؤالًا ثم تنتظر الإجابة.' }, { at: 12.5, en: 'The answer goes into a variable.', ar: 'ثم تُحفظ الإجابة في متغيّر.' }] },
    { sec: 1, len: 17, layout: 'ed', ed: ED1({ type: [0.8, 8], cols: 42 }), hits: [TYPE(0.8, 3.2, 28)],
      caps: [{ en: 'Type these two lines. Do not run them yet.', ar: 'اكتب هذين السطرين، ولا تشغّلهما الآن.' }] },
    { sec: 1, len: 16, layout: 'splitw', ed: ED1(), tm: { count: { at: 2, n: 6 } }, hits: [[2, 'think', 'tok', { pitch: 'D5' }]],
      caps: [{ en: 'What happens if you answer Sara? Take a guess.', ar: 'ماذا يحدث إذا أجبت بـ Sara؟ خمّن قبل أن تكمل.' }] },
    { sec: 2, len: 17, layout: 'splitw', ed: ED1(), tm: { lines: run('03_first.py') }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.4, 4), POP(7)],
      caps: [{ en: 'Python waits. Type a name, then press Enter.', ar: 'ينتظر بايثون: اكتب اسمًا ثم اضغط Enter.' }] },
    { sec: 3, len: 15, layout: 'splitw', ed: ED1({ focus: [1], marks: [{ line: 1, s: '"Your name? "', at: 1, label: 'the question', col: GRN }] }), tm: { lines: done('03_first.py'), marks: [{ i: 1, s: 'Your name?', at: 1.6, col: GRN }] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'Between the parentheses, you write the question.', ar: 'بين القوسين تكتب السؤال.' }] },
    { sec: 3, len: 15, layout: 'splitw', ed: ED1({ focus: [1, 2], marks: [{ line: 1, s: 'name', at: 1 }, { line: 2, s: '{name}', at: 2.4 }] }), tm: { lines: done('03_first.py'), marks: [{ i: 1, s: 'Sara', at: 1, label: 'the answer' }, { i: 2, s: 'Sara', at: 2.4 }] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'The variable keeps the answer. You can use it later.', ar: 'يحتفظ المتغيّر بالإجابة لتستخدمها لاحقًا.' }] },
    { sec: 3, len: 17, layout: 'splitw', ed: { file: FILE, src: src('03_nospace.py'), cols: 36, focus: [1], marks: [{ line: 1, s: '?"', at: 1, label: 'no space', col: RED }] }, tm: { lines: run('03_nospace.py', 1.4), marks: [{ i: 1, s: '?Sara', at: 8.6, col: RED }] }, hits: [TYPE(1.4, 0.9, 10), TYPE(5.7, 0.4, 4), BAD(8.6)],
      caps: [{ en: 'End the question with a space, or the words stick.', ar: 'اختم السؤال بمسافة، وإلا التصقت الإجابة به.' }] },
    { sec: 3, len: 28, layout: 'splitw', ed: { file: FILE, src: src('03_text.py'), focus: [2] }, tm: { lines: run('03_text.py'), marks: [{ i: 2, at: 8, label: 'not 6', col: RED }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.3, 2), BAD(7)],
      caps: [{ en: 'You answer 2. Why does 2 * 3 give 222?', ar: 'تجيب بـ 2، فلماذا تكون النتيجة 222؟' }, { at: 14, en: 'input( ) always gives text, and text * 3 repeats it.', ar: 'الدالة input تعطي نصًا دائمًا، وضرب النص في 3 يكرّره.' }] },
    { sec: 3, len: 16, layout: 'splitw', ed: { file: FILE, src: src('03_int.py'), focus: [1], marks: [{ line: 1, s: 'int(', at: 1, col: GRN }] }, tm: { lines: run('03_int.py'), marks: [{ i: 2, at: 8, label: 'correct', col: GRN }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.3, 2), POP(7)],
      caps: [{ en: 'int( ) turns the text into a whole number.', ar: 'الدالة int تحوّل النص إلى عدد صحيح.' }] },
    { sec: 3, len: 16, layout: 'splitw', ed: { file: FILE, src: src('03_type.py'), focus: [2, 3] }, tm: { lines: run('03_type.py'), marks: [{ i: 2, at: 8.4, label: 'text', col: GRN }, { i: 3, at: 9.2, label: 'number' }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.3, 2), POP(7)],
      caps: [{ en: 'Check it with type( ): before, then after.', ar: 'تحقّق بالدالة type: قبل التحويل ثم بعده.' }] },
    { sec: 4, len: 20, layout: 'ed', ed: ED({ type: [0.8, 11.5], cols: 46 }), hits: [TYPE(0.8, 5, 44)],
      caps: [{ en: 'Now ask two questions in the same program.', ar: 'اطرح الآن سؤالين في البرنامج نفسه.' }] },
    { sec: 4, len: 19, layout: 'splitw', ed: ED(), tm: { lines: run('03_input.py') }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.4, 4), TYPE(8.5, 0.3, 2), POP(10.6)],
      caps: [{ en: 'Each answer has its own variable.', ar: 'لكل إجابة متغيّرها الخاص.' }] },
    { sec: 4, len: 26, layout: 'splitw', ed: ED({ focus: [2], marks: [{ line: 2, s: 'input("How many coffees? ")', at: 1, label: '1. ask', right: 1 }, { line: 2, s: 'int(', at: 13.4, label: '2. convert', col: GRN }] }), tm: { lines: done('03_input.py'), focus: [2] }, hits: [POP(1, 'mark'), POP(13.4, 'mark')],
      caps: [{ en: 'Read line 2 from the inside: input( ) asks first.', ar: 'اقرأ السطر 2 من الداخل: تسأل الدالة input أولًا.' }, { at: 13, en: 'Then int( ) converts the answer into a number.', ar: 'ثم تحوّل الدالة int الإجابة إلى عدد.' }] },
    { sec: 5, len: 18, layout: 'stack', ed: { file: FILE, src: E, cols: 64 }, tm: { cols: 64, lines: run('03_error.py', 1.4, { k: 'err', step: 0 }) }, hits: [TYPE(1.4, 0.9, 10), TYPE(5.7, 0.3, 2), BAD(7.8)],
      caps: [{ en: 'Break it on purpose: remove int( ).', ar: 'أفسد البرنامج عمدًا: احذف الدالة int.' }] },
    { sec: 5, len: 15, layout: 'stack', ed: { file: FILE, src: E, focus: [2], cols: 64 }, tm: err({ focus: [6], marks: [{ i: 6, s: 'TypeError', at: 1, col: RED }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'TypeError: this kind of value does not fit here.', ar: 'الخطأ TypeError يعني أن نوع القيمة غير مناسب هنا.' }] },
    { sec: 5, len: 15, layout: 'stack', ed: { file: FILE, src: E, focus: [2], focusAt: -9, cols: 64, marks: [{ line: 2, s: 'quantity', at: 1.6, label: 'still text', col: RED }] }, tm: err({ focus: [4, 5], marks: [{ i: 5, s: '~~~~~~~~~^~~~~', at: 1 }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'The signs show the place: quantity is still text.', ar: 'تشير العلامات إلى المكان: ما زالت quantity نصًا.' }] },
    { sec: 5, len: 17, layout: 'stack', ed: { file: FILE, src: src('03_fixed.py'), focus: [1], cols: 64, marks: [{ line: 1, s: 'int(', at: 0.8, col: GRN }, { line: 1, s: '))', at: 1.4, label: 'close both', col: GRN }] }, tm: { cols: 64, lines: run('03_fixed.py', 2) }, hits: [POP(0.8, 'fixed'), TYPE(2, 0.9, 10), TYPE(6.3, 0.3, 2)],
      caps: [{ en: 'Add int( ) and close both parentheses. Fixed.', ar: 'أضف int وأغلق القوسين معًا: تم الإصلاح.' }] },
    { sec: 5, len: 18, layout: 'stack', ed: { file: FILE, src: src('03_half_error.py'), focus: [1], cols: 64 }, tm: { cols: 64, lines: run('03_half_error.py', 1, { k: 'err', step: 0 }), marks: [{ i: 5, s: "'2.5'", at: 9, col: RED }] }, hits: [TYPE(1, 0.9, 10), TYPE(5.3, 0.4, 3), BAD(7.4)],
      caps: [{ en: 'Another trap: int( ) refuses 2.5.', ar: 'فخ آخر: الدالة int لا تقبل العدد 2.5.' }] },
    { sec: 5, len: 17, layout: 'stack', ed: { file: FILE, src: src('03_float.py'), focus: [1], cols: 64, marks: [{ line: 1, s: 'float(', at: 0.8, col: GRN }] }, tm: { cols: 64, lines: run('03_float.py', 1.6) }, hits: [POP(0.8, 'fixed'), TYPE(1.6, 0.9, 10), TYPE(5.9, 0.4, 3)],
      caps: [{ en: 'For decimal numbers, use float( ).', ar: 'للأعداد العشرية، استعمل الدالة float.' }] },
    { sec: 6, len: 23, layout: 'splitw', ed: { file: FILE, src: '', cols: 42 }, tm: { cols: 26, lines: target(0.8) }, hits: [POP(0.8, 'target')],
      caps: [{ en: 'Your turn: share a bill between friends.', ar: 'دورك الآن: قسّم الفاتورة بين الأصدقاء.' }, { at: 12, en: 'Two questions, one division. Hint: the sign is /', ar: 'سؤالان وعملية قسمة. تلميح: علامة القسمة هي /' }] },
    { sec: 6, len: 24, layout: 'splitw', ed: { file: FILE, src: CH, type: [0.6, 8.5], cols: 42 }, tm: { cols: 26, lines: run('03_challenge.py', 9) }, hits: [TYPE(0.6, 3.6, 30), TYPE(13.3, 0.4, 3), TYPE(16.9, 0.3, 2), POP(19)],
      caps: [{ en: 'One solution. Yours can be different and still work.', ar: 'هذا أحد الحلول، وقد يختلف حلك ويعمل جيدًا.' }] },
  ];

  const short = [
    { sec: 0, len: 14, layout: 'ed', ed: ED1({ type: [0.6, 6.5], cols: 28 }), hits: [TYPE(0.6, 2.7, 24)],
      caps: [{ en: 'input( ) asks a question\nand waits.', ar: 'الدالة input تطرح سؤالًا وتنتظر.' }] },
    { sec: 1, len: 16, layout: 'split', ed: ED1({ cols: 28 }), tm: { cols: 28, lines: run('03_first.py') }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.4, 4), POP(7)],
      caps: [{ en: 'Type the answer, then press Enter.', ar: 'اكتب الإجابة ثم اضغط Enter.' }] },
    { sec: 2, len: 16, layout: 'split', ed: { file: FILE, src: src('03_text.py'), focus: [2] }, tm: { cols: 28, lines: run('03_text.py'), marks: [{ i: 2, at: 8, label: 'not 6', col: RED }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.3, 2), BAD(7)],
      caps: [{ en: 'Careful: you answer 2,\nand 2 * 3 gives 222.', ar: 'انتبه: تجيب بـ 2، فتكون نتيجة الضرب في 3 هي 222.' }] },
    { sec: 2, len: 14, layout: 'split', ed: { file: FILE, src: src('03_text.py'), focus: [1], marks: [{ line: 1, s: 'input("How many coffees? ")', at: 1, label: 'gives text', col: RED }] }, tm: { cols: 28, lines: done('03_text.py'), marks: [{ i: 2, at: -9, label: 'not 6', col: RED }] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'input( ) always gives text, never a number.', ar: 'الدالة input تعطي نصًا دائمًا، لا عددًا.' }] },
    { sec: 2, len: 16, layout: 'split', ed: { file: FILE, src: src('03_int.py'), focus: [1], marks: [{ line: 1, s: 'int(', at: 1, col: GRN }] }, tm: { cols: 28, lines: run('03_int.py'), marks: [{ i: 2, at: 8, label: 'correct', col: GRN }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.3, 2), POP(7)],
      caps: [{ en: 'int( ) turns the answer into a number.', ar: 'الدالة int تحوّل الإجابة إلى عدد.' }] },
    { sec: 3, len: 17, layout: 'stack', ed: { file: FILE, src: src('03_half_error.py'), focus: [1] }, tm: { lines: run('03_half_error.py', 0.6, { k: 'err', step: 0 }), marks: [{ i: 5, at: 8.4, col: RED }] }, hits: [TYPE(0.6, 0.9, 10), TYPE(4.9, 0.4, 3), BAD(7)],
      caps: [{ en: 'int( ) refuses 2.5.\nFor decimals, use float( ).', ar: 'الدالة int لا تقبل 2.5،\nفاستعمل float للأعداد العشرية.' }] },
    { sec: 4, len: 22, layout: 'split', ed: { file: FILE, src: CH, type: [1.4, 7.4] }, tm: { cols: 28, lines: run('03_challenge.py', 7.8) }, hits: [TYPE(1.4, 2.8, 26), TYPE(12.1, 0.4, 3), TYPE(15.7, 0.3, 2), POP(17.8)],
      caps: [{ en: 'Your turn: share a bill\nbetween friends.', ar: 'دورك الآن: قسّم الفاتورة بين الأصدقاء.' }] },
  ];

  const recapS = D.rowsVig([['input( )', 'asks and waits'], ['name = input( )', 'keeps the answer'], ['Always text', 'even when you type 2'], ['int( )', 'whole numbers'], ['float( )', 'decimal numbers']]);
  const recapL = D.rowsVig(['I can ask a question with input( )', 'I can keep the answer in a variable', 'I know the answer is always text', 'I can convert it with int( ) or float( )', 'I can fix a TypeError'], { mode: 'check' });
  const hook = { lines: ['HOW TO ASK', 'THE USER', 'A QUESTION?'], accent: 'A QUESTION?', ar: 'كيف تجعل برنامجك يسأل المستخدم؟', en: 'IN PYTHON, WITH INPUT( ).' };
  const les = { series: 'PYTHON', seriesLong: 'PYTHON FOR BEGINNERS', sections: ['START', 'PREDICT', 'RUN', 'UNDERSTAND', 'CHANGE', 'FIX', 'YOUR TURN'], sectionsShort: ['ASK', 'RUN', 'CONVERT', 'FIX', 'YOUR TURN'], long, short, hook,
    recapShort: { title: ['ASK, THEN', 'CONVERT.'], ar: 'اسأل، ثم حوّل الإجابة.', en: 'INPUT( ) GIVES TEXT. INT( ) GIVES A NUMBER.', vig: recapS, len: 14 },
    recapLong: { title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', en: 'CHECK EACH LINE BEFORE YOU GO ON.', vig: recapL, len: 20 } };
  return { cfg: L.build(les), beats: L.beats(les) };
}

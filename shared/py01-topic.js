// "How to write your first Python program" — lesson 1 of the Python series (Short + long), engine: shared/lesson.js.
// Facts checked on 29 Dec 2026: python.org/downloads (3.15.3; Windows: Python install manager, macOS: installer).
// Every output and error message on screen comes from python/outputs.js (real runs on Python 3.15.3).
import { makeKit } from './kit-dark.js';
import { makeLesson } from './lesson.js';
import { PY } from '../python/outputs.js';

const src = (f) => PY.code[f], out = (f) => PY.files[f].out.split('\n');
const FILE = 'first_program.py', RUN = `python ${FILE}`;
const lines = (f, at, o = {}) => out(f).map((s, i) => ({ k: o.k || 'out', s, at: at + i * (o.step === undefined ? 0.5 : o.step) }));
const run = (f, at = 0.6, o = {}) => [{ k: 'cmd', s: RUN, at, dur: 2 }, ...lines(f, at + 2.8, o)];
const done = (f, o = {}) => [{ k: 'cmd', s: RUN, done: 1 }, ...lines(f, -9, o)];
const TYPE = (at, len, n = 16) => [at, 'typing', 'type', { n, len }], POP = (at, l = 'output') => [at, l, 'pop', { pitch: 'A5' }], BAD = (at) => [at, 'error', 'thud', { pitch: 'C3' }];

export function makePy01(M, K) {
  const D = makeKit(M, K), { T, fade, rise, sp, ok, rr = K.rr, DBG, LINE, ACC, GRN, RED, DIM, INK, SUB, PALE } = D, { F, C, ez } = K, { W, H } = M, LONG = W > H;
  // cover: the editor, then what it prints
  const box900 = (ctx, t, v) => { const L = makeLesson(M, K, D), bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6), all = 99;
    D.tilt(ctx, 430, 190, -3, () => L.editor(ctx, all, { file: FILE, src: 'print("Hello!")\nprint("I am Python.")', cols: 24 }, [0, 20 + bob(0), 800, 330]));
    D.tilt(ctx, 520, 510, 2.5, () => L.terminal(ctx, all, { cols: 24, lines: [{ k: 'cmd', s: RUN, done: 1 }, { k: 'out', s: 'Hello!' }, { k: 'out', s: 'I am Python.' }] }, [130, 350 + bob(1), 760, 320]));
    ok(ctx, 884, 356 + bob(1), true, 1, 38); };
  const D2 = { ...D, ...D.artFns(box900) }, L = makeLesson(M, K, D2), { mono } = L;

  // ---- diagrams (full frame area r)
  const flow = (ctx, v, r) => {   // file -> Python -> screen
    const n = 3, vert = !LONG, it = [['Your file', FILE, 'the instructions'], ['Python', 'reads line by line', 'from top to bottom'], ['The screen', 'shows the result', 'in the terminal']];
    it.forEach(([a, b, c], i) => { const p = sp(v, 0.6 + i * 1.6); if (p <= 0) return; const w = vert ? 760 : 480, h = vert ? 220 : 300, x = vert ? 540 : r[0] + 240 + i * 620, y = vert ? r[1] + 116 + i * 294 : r[1] + 300;
      if (i) { const q = ez(v, 0.2 + i * 1.6, 0.9 + i * 1.6); ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round'; const a0 = vert ? [x, y - 294 + h / 2 + 12] : [x - 620 + w / 2 + 16, y], a1 = vert ? [x, y - h / 2 - 14] : [x - w / 2 - 18, y], e = [a0[0] + (a1[0] - a0[0]) * q, a0[1] + (a1[1] - a0[1]) * q]; ctx.beginPath(); ctx.moveTo(...a0); ctx.lineTo(...e); ctx.stroke();
        if (q > 0.9) { ctx.beginPath(); if (vert) { ctx.moveTo(x - 16, a1[1] - 16); ctx.lineTo(...a1); ctx.lineTo(x + 16, a1[1] - 16); } else { ctx.moveTo(a1[0] - 16, y - 16); ctx.lineTo(...a1); ctx.lineTo(a1[0] - 16, y + 16); } ctx.stroke(); } }
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 24, i === 1 ? '#0E3A5E' : DBG, i === 1 ? ACC : LINE, i === 1 ? 4 : 1.5);
      T(ctx, a, 0, -34, vert ? 52 : 56, 700, '#FFFFFF', 'center'); mono(ctx, b, 0, 26, vert ? 32 : 32, i === 1 ? '#8FD0FF' : '#C9CAD1', 'center'); T(ctx, c, 0, 78, 30, 600, DIM, 'center'); ctx.restore(); });
  };
  const install = (ctx, v, r) => {   // a neutral download page
    D.win(ctx, r[0], r[1], r[2], r[3], 'python.org/downloads', (x, y, w, h) => { const pad = LONG ? 70 : 50;
      T(ctx, 'Download Python', x + pad, y + 104, LONG ? 64 : 60, 700, INK); T(ctx, 'Current version: 3.15.3', x + pad, y + 156, 32, 600, SUB);
      [['Windows', 'Python install manager'], ['macOS', 'Python 3.15.3 installer'], ['Linux', 'often already installed']].forEach(([a, b], i) => rise(ctx, ez(v, 0.8 + i * 0.7, 1.5 + i * 0.7), () => { const cw = LONG ? (w - 2 * pad - 60) / 3 : w - 2 * pad, cx = LONG ? x + pad + i * (cw + 30) : x + pad, cy = LONG ? y + 214 : y + 210 + i * 184, ch = LONG ? 270 : 164;
        rr(ctx, cx, cy, cw, ch, 18, PALE); T(ctx, a, cx + 34, cy + (LONG ? 72 : 62), 44, 700, INK); T(ctx, b, cx + 34, cy + (LONG ? 118 : 108), 28, 600, SUB); if (i < 2 && LONG) { rr(ctx, cx + 34, cy + 160, 220, 66, 12, ACC); T(ctx, 'Download', cx + 144, cy + 203, 29, 700, '#FFFFFF', 'center'); } if (i < 2 && !LONG) { rr(ctx, cx + cw - 224, cy + 48, 190, 66, 12, ACC); T(ctx, 'Download', cx + cw - 129, cy + 91, 28, 700, '#FFFFFF', 'center'); } })); }, { light: true });
  };

  const saveAs = (ctx, v, r) => { const p = sp(v, 13); if (p <= 0) return; const w = 900, h = 300, cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2 + 20; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p);
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 50; rr(ctx, -w / 2, -h / 2, w, h, 20, '#33343B'); ctx.shadowColor = 'transparent'; T(ctx, 'Save as', -w / 2 + 44, -h / 2 + 66, 38, 700, '#FFFFFF');
    rr(ctx, -w / 2 + 44, -h / 2 + 96, w - 88, 76, 12, '#202125', ACC, 3); const s = D.typed(FILE, v, 14, 17); mono(ctx, s, -w / 2 + 68, -h / 2 + 147, 38, '#FFFFFF');
    if (v > 18) { const W1 = L.cw(ctx, 38); rr(ctx, -w / 2 + 68 + W1 * 13 - 6, -h / 2 + 106, W1 * 3 + 12, 56, 8, null, GRN, 3.5); }
    rr(ctx, w / 2 - 44 - 190, h / 2 - 98, 190, 66, 12, ACC); T(ctx, 'Save', w / 2 - 139, h / 2 - 54, 30, 700, '#FFFFFF', 'center'); ctx.restore(); };

  // ---- pieces used by both versions
  const P = src('01_first_program.py'), PC = src('01_change.py'), PR = src('01_repeat.py'), PS = src('01_swap.py'), PE = src('01_error.py'), CAP = src('01_capital.py'), CH = src('01_challenge.py');
  const err = (extra) => ({ lines: done('01_error.py', { k: 'err' }), ...extra });   // rows: 0 cmd, 1 File, 2 code, 3 ^, 4 message
  const S = { START: 0, SETUP: 1, PREDICT: 2, RUN: 3, UNDERSTAND: 4, CHANGE: 5, FIX: 6, TURN: 7 };

  const long = [
    { sec: 0, len: 13, layout: 'tm', tm: { cols: 34, lines: [{ k: 'cmd', s: RUN, at: 0.6, dur: 2 }, ...lines('01_challenge.py', 3.6)] }, hits: [TYPE(0.6, 0.9, 10), POP(3.6)],
      caps: [{ at: 0.6, en: 'By the end, you will write this program yourself.', ar: 'في نهاية هذا الدرس، ستكتب هذا البرنامج بنفسك.' }] },
    { sec: 0, len: 25, layout: 'stage', stage: flow, hits: [POP(3.8, 'flow')],
      caps: [{ en: 'A program is a list of instructions in a file.', ar: 'البرنامج قائمة من التعليمات داخل ملف.' }, { at: 12.5, en: 'Python reads them one by one, from top to bottom.', ar: 'يقرؤها بايثون واحدة تلو الأخرى، من الأعلى إلى الأسفل.' }] },
    { sec: 1, len: 15, layout: 'stage', stage: install, hits: [POP(0.8, 'page')],
      caps: [{ en: '1. Install Python from python.org. It is free.', ar: 'أولًا: ثبّت بايثون من الموقع الرسمي، وهو مجاني.' }] },
    { sec: 1, len: 25, layout: 'tm', tm: { cols: 34, lines: [{ k: 'cmd', s: 'python --version', at: 0.8, dur: 2 }, { k: 'out', s: PY.python, at: 3.8 }], marks: [{ i: 1, at: 5, label: 'installed', col: GRN }] }, hits: [TYPE(0.8, 0.9, 9), POP(3.8)],
      caps: [{ en: '2. Open the terminal and check the version.', ar: 'ثانيًا: افتح الطرفية وتحقّق من الإصدار.' }, { at: 12.5, en: 'On a Mac, type python3 instead of python.', ar: 'على أجهزة ماك، اكتب python3 بدلًا من python.' }] },
    { sec: 1, len: 25, layout: 'ed', ed: { file: 'untitled', src: '', cols: 40 }, over: saveAs, hits: [[13, 'dialog', 'pop', { pitch: 'A5' }], TYPE(14, 1.4, 12)],
      caps: [{ en: '3. Open a code editor: IDLE, Thonny or VS Code.', ar: 'ثالثًا: افتح محرّر أكواد مثل IDLE أو Thonny أو VS Code.' }, { at: 12.5, en: 'Save a new file. Its name must end with .py', ar: 'احفظ ملفًا جديدًا ينتهي اسمه بـ ‎.py' }] },
    { sec: 2, len: 17, layout: 'ed', ed: { file: FILE, src: P, type: [0.8, 9], cols: 40 }, hits: [TYPE(0.8, 3.8, 34)],
      caps: [{ en: 'Type these three lines. Do not run them yet.', ar: 'اكتب هذه الأسطر الثلاثة، ولا تشغّلها الآن.' }] },
    { sec: 2, len: 16, layout: 'split', ed: { file: FILE, src: P }, tm: { count: { at: 2, n: 6 } }, hits: [[2, 'think', 'tok', { pitch: 'D5' }]],
      caps: [{ en: 'What will appear on the screen? Take a guess.', ar: 'ماذا سيظهر على الشاشة؟ خمّن قبل أن تكمل.' }] },
    { sec: 3, len: 15, layout: 'split', ed: { file: FILE, src: P }, tm: { lines: run('01_first_program.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ en: 'Run it: type python, a space, then the file name.', ar: 'شغّله: اكتب python ثم مسافة ثم اسم الملف.' }] },
    { sec: 3, len: 14, layout: 'split', ed: { file: FILE, src: P, focus: [1] }, tm: { lines: done('01_first_program.py') },
      caps: [{ en: 'Three lines of code, but only two on the screen. Why?', ar: 'ثلاثة أسطر في الكود، وسطران فقط على الشاشة. لماذا؟' }] },
    { sec: 4, len: 26, layout: 'split', ed: { file: FILE, src: P, focus: [1], focusAt: -9, marks: [{ line: 1, s: '#', at: 1, label: 'comment', col: '#6B6C75' }] }, tm: { lines: done('01_first_program.py') }, hits: [POP(1, 'mark')],
      caps: [{ en: 'A line that starts with # is a comment.', ar: 'السطر الذي يبدأ بالرمز # هو تعليق.' }, { at: 13, en: 'It is a note for people. Python skips it.', ar: 'التعليق ملاحظة للقارئ، ولا ينفّذه بايثون.' }] },
    { sec: 4, len: 14, layout: 'split', ed: { file: FILE, src: P, focus: [2], marks: [{ line: 2, s: 'print', at: 1, label: 'function' }] }, tm: { lines: done('01_first_program.py'), focus: [1] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'print is a function. It shows something on the screen.', ar: 'الدالة print تعرض ما تعطيها إياه على الشاشة.' }] },
    { sec: 4, len: 14, layout: 'split', ed: { file: FILE, src: P, focus: [2], focusAt: -9, marks: [{ line: 2, s: '("Welcome to the café!")', at: 1, label: 'what to show' }] }, tm: { lines: done('01_first_program.py'), focus: [1], focusAt: -9 }, hits: [POP(1, 'mark')],
      caps: [{ en: 'Between the parentheses, you put what to show.', ar: 'بين القوسين تضع ما تريد عرضه.' }] },
    { sec: 4, len: 26, layout: 'split', ed: { file: FILE, src: P, focus: [2], focusAt: -9, marks: [{ line: 2, s: '"', at: 1, col: GRN }, { line: 2, s: '"', nth: 1, at: 1.4, label: 'quotes', col: GRN }] }, tm: { lines: done('01_first_program.py'), focus: [1], focusAt: -9 }, hits: [POP(1, 'mark')],
      caps: [{ en: 'The quotes mean: this is text, not a command.', ar: 'علامتا التنصيص تعنيان: هذا نص وليس أمرًا.' }, { at: 13, en: 'Look: the quotes do not appear on the screen.', ar: 'لاحظ أن علامتي التنصيص لا تظهران على الشاشة.' }] },
    { sec: 4, len: 15, layout: 'split', ed: { file: FILE, src: PS, focus: [2, 3] }, tm: { lines: run('01_swap.py', 1) }, hits: [TYPE(1, 0.9, 10), POP(3.8)],
      caps: [{ en: 'Swap the two lines: the result changes order too.', ar: 'بدّل مكان السطرين، فيتغيّر ترتيب النتيجة أيضًا.' }] },
    { sec: 5, len: 17, layout: 'split', ed: { file: FILE, src: PC, focus: [2], dirty: 1, dirtyAt: 0.4, saveAt: 4, marks: [{ line: 2, s: 'Welcome, Sara!', at: 1 }] }, tm: { lines: run('01_change.py', 5) }, hits: [POP(1, 'edit'), TYPE(5, 0.9, 10)],
      caps: [{ en: 'Now change the text, save the file and run it again.', ar: 'غيّر النص الآن، ثم احفظ الملف وشغّله من جديد.' }] },
    { sec: 5, len: 15, layout: 'split', ed: { file: FILE, src: PC, dirty: 1, dirtyAt: -9 }, tm: { lines: done('01_first_program.py') }, hits: [],
      caps: [{ en: 'Nothing changed? The white dot means: not saved.', ar: 'لم يتغيّر شيء؟ النقطة البيضاء تعني أن الملف لم يُحفظ.' }] },
    { sec: 5, len: 16, layout: 'split', ed: { file: FILE, src: PR, focus: [3], marks: [{ line: 3, s: '"=" * 20', at: 1, label: '20 times' }] }, tm: { lines: run('01_repeat.py', 2) }, hits: [POP(1, 'mark'), TYPE(2, 0.9, 10)],
      caps: [{ en: 'A useful trick: text * 20 repeats it 20 times.', ar: 'حيلة مفيدة: اضرب النص في 20 ليتكرّر 20 مرة.' }] },
    { sec: 6, len: 16, layout: 'stack', ed: { file: FILE, src: PE, focus: [2], cols: 60 }, tm: { lines: run('01_error.py', 2, { k: 'err', step: 0 }) }, hits: [TYPE(2, 0.9, 10), BAD(4.8)],
      caps: [{ en: 'Break it on purpose: remove the last quote.', ar: 'أفسد البرنامج عمدًا: احذف علامة التنصيص الأخيرة.' }] },
    { sec: 6, len: 15, layout: 'stack', ed: { file: FILE, src: PE, focus: [2], focusAt: -9, cols: 60 }, tm: err({ focus: [4], marks: [{ i: 4, at: 1, col: RED }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'Read the last line first. It names the problem.', ar: 'ابدأ بالسطر الأخير، فهو يذكر المشكلة.' }] },
    { sec: 6, len: 15, layout: 'stack', ed: { file: FILE, src: PE, focus: [2], focusAt: -9, cols: 60 }, tm: err({ focus: [1], marks: [{ i: 1, s: 'line 2', at: 1, label: 'where to look' }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'Then find the line number. Here, it is line 2.', ar: 'ثم ابحث عن رقم السطر، وهو هنا السطر 2.' }] },
    { sec: 6, len: 15, layout: 'stack', ed: { file: FILE, src: PE, focus: [2], focusAt: -9, cols: 60, marks: [{ line: 2, s: '"', at: 2, label: 'opened here, never closed', col: RED }] }, tm: err({ focus: [2, 3], marks: [{ i: 3, s: '^', at: 1 }] }), hits: [POP(1, 'mark')],
      caps: [{ en: 'The ^ sign points to the text that was never closed.', ar: 'تشير العلامة ^ إلى النص الذي لم يُغلق.' }] },
    { sec: 6, len: 14, layout: 'stack', ed: { file: FILE, src: P, focus: [2], focusAt: -9, cols: 60, marks: [{ line: 2, s: '"', nth: 1, at: 0.8, col: GRN }] }, tm: { cols: 60, lines: run('01_first_program.py', 1.6) }, hits: [POP(0.8, 'fixed'), TYPE(1.6, 0.9, 10)],
      caps: [{ en: 'Put the quote back, save, run. Fixed.', ar: 'أعد علامة التنصيص واحفظ ثم شغّل: تم الإصلاح.' }] },
    { sec: 6, len: 27, layout: 'stack', ed: { file: FILE, src: CAP, cols: 60, focus: [1] }, tm: { cols: 60, lines: run('01_capital.py', 1.2, { k: 'err', step: 0 }), marks: [{ i: 5, s: "Did you mean: 'print'?", at: 14, col: GRN }] }, hits: [TYPE(1.2, 0.9, 10), BAD(4), POP(14, 'mark')],
      caps: [{ en: 'Capital letters matter: Print is not print.', ar: 'حالة الأحرف مهمة: لا تكتب Print بل print.' }, { at: 13.5, en: 'Python often suggests the answer. Read to the end.', ar: 'كثيرًا ما يقترح بايثون الحل، فاقرأ الرسالة إلى آخرها.' }] },
    { sec: 7, len: 23, layout: 'split', ed: { file: FILE, src: '', cols: 30 }, tm: { cols: 26, lines: lines('01_challenge.py', 0.8, { step: 0.2 }) }, hits: [POP(0.8, 'target')],
      caps: [{ en: 'Your turn: write a program that shows this sign.', ar: 'دورك الآن: اكتب برنامجًا يعرض هذه اللافتة.' }, { at: 12, en: 'Pause the video and try. Hint: use * for the lines.', ar: 'أوقف الفيديو وجرّب. تلميح: استعمل * لرسم الخطّين.' }] },
    { sec: 7, len: 19, layout: 'split', ed: { file: FILE, src: CH, type: [0.6, 6.5], cols: 30 }, tm: { cols: 26, lines: run('01_challenge.py', 7.2) }, hits: [TYPE(0.6, 2.7, 26), POP(10)],
      caps: [{ en: 'One solution. Yours can be different and still work.', ar: 'هذا أحد الحلول، وقد يختلف حلك ويعمل جيدًا.' }] },
  ];

  const short = [
    { sec: 0, len: 15, layout: 'ed', ed: { file: FILE, src: P, type: [0.6, 7], cols: 28 }, hits: [TYPE(0.6, 3, 28)],
      caps: [{ en: 'Type these three lines in a .py file.', ar: 'اكتب هذه الأسطر الثلاثة في ملف بايثون.' }] },
    { sec: 1, len: 14, layout: 'split', ed: { file: FILE, src: P }, tm: { cols: 28, lines: run('01_first_program.py') }, hits: [TYPE(0.6, 0.9, 10), POP(3.4)],
      caps: [{ en: 'Run it: python, then the file name.', ar: 'شغّله: اكتب python ثم اسم الملف.' }] },
    { sec: 2, len: 14, layout: 'split', ed: { file: FILE, src: P, focus: [2], marks: [{ line: 2, s: 'print', at: 1, label: 'function' }] }, tm: { cols: 28, lines: done('01_first_program.py'), focus: [1] }, hits: [POP(1, 'mark')],
      caps: [{ en: 'print shows something on the screen.', ar: 'الدالة print تعرض النص على الشاشة.' }] },
    { sec: 2, len: 14, layout: 'split', ed: { file: FILE, src: P, focus: [2], focusAt: -9, marks: [{ line: 2, s: '"', at: 1, col: GRN }, { line: 2, s: '"', nth: 1, at: 1.4, label: 'quotes', col: GRN }] }, tm: { cols: 28, lines: done('01_first_program.py'), focus: [1], focusAt: -9 }, hits: [POP(1, 'mark')],
      caps: [{ en: 'The quotes mean: this is text.', ar: 'علامتا التنصيص تعنيان أن هذا نص.' }] },
    { sec: 3, len: 14, layout: 'stack', ed: { file: FILE, src: PE, focus: [2] }, tm: { lines: run('01_error.py', 1, { k: 'err', step: 0 }) }, hits: [TYPE(1, 0.9, 10), BAD(3.8)],
      caps: [{ en: 'Forget one quote and Python stops.', ar: 'انسَ علامة تنصيص واحدة، فيتوقف البرنامج.' }] },
    { sec: 3, len: 15, layout: 'stack', ed: { file: FILE, src: PE, focus: [2], focusAt: -9 }, tm: err({ focus: [1, 4], marks: [{ i: 4, at: 0.8, col: RED }, { i: 1, s: 'line 2', at: 4, label: 'where' }] }), hits: [POP(0.8, 'mark')],
      caps: [{ en: 'The last line says what.\nThe line number says where.', ar: 'السطر الأخير يذكر المشكلة،\nورقم السطر يحدّد مكانها.' }] },
    { sec: 4, len: 16, layout: 'split', ed: { file: FILE, src: CH, type: [2, 7.5], cols: 28 }, tm: { cols: 28, lines: run('01_challenge.py', 8.2) }, hits: [TYPE(2, 2.5, 24), POP(11)],
      caps: [{ en: 'Your turn: make your own sign.', ar: 'دورك الآن: اصنع لافتتك الخاصة.' }] },
  ];

  const recapS = D.rowsVig([['Write', 'three lines in a .py file'], ['Run', 'python + the file name'], ['print( )', 'shows something on the screen'], ['" "', 'the quotes mark text'], ['Read the error', 'last line, then line number']]);
  const recapL = D.rowsVig(['I can check my Python version', 'I can write and run a .py file', 'I can show text with print', 'I can write a comment with #', 'I can find the line of an error'], { mode: 'check' });
  const hook = { lines: ['HOW TO WRITE', 'YOUR FIRST', 'PYTHON PROGRAM?'], accent: 'PYTHON PROGRAM?', ar: 'كيف تكتب أول برنامج بلغة بايثون؟', en: 'FROM THE INSTALL TO YOUR FIRST RESULT.' };
  const les = { series: 'PYTHON', seriesLong: 'PYTHON FOR BEGINNERS', sections: ['START', 'SETUP', 'PREDICT', 'RUN', 'UNDERSTAND', 'CHANGE', 'FIX', 'YOUR TURN'], sectionsShort: ['WRITE', 'RUN', 'UNDERSTAND', 'FIX', 'YOUR TURN'], long, short, hook,
    recapShort: { title: ['YOUR FIRST', 'PROGRAM.'], ar: 'أول برنامج لك بلغة بايثون.', en: 'WRITE. RUN. READ THE ERRORS.', vig: recapS, len: 14 },
    recapLong: { title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', en: 'CHECK EACH LINE BEFORE YOU GO ON.', vig: recapL, len: 20 } };
  return { cfg: L.build(les), beats: (LONG ? 8 : 6) + (LONG ? long : short).reduce((a, s) => a + s.len, 0) + (LONG ? 20 + 10 : 14 + 8) };
}

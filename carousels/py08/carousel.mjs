// TikTok carousel "How to write your own functions" (8 images). Screens: py08-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['NAME YOUR CODE', 'WITH DEF.'], en: 'WRITE IT ONCE, KEEP IT READY.', ar: 'الكلمة def تعطي اسمًا لعدة أسطر.', mistake: ['Copying the same lines everywhere.', 'نسخ الأسطر نفسها في كل مكان.'] },
  { title: ['CALL IT', 'BY ITS NAME.'], en: '"SARA" GOES INTO THE VARIABLE NAME.', ar: 'استدعها باسمها كلما احتجت إليها.', mistake: ['Writing def and never calling it.', 'كتابة الدالة دون استدعائها.'] },
  { title: ['RETURN GIVES', 'THE RESULT.'], en: 'THEN YOUR PROGRAM CAN USE IT.', ar: 'الكلمة return تعيد النتيجة إلى برنامجك.', mistake: ['Thinking print and return are the same.', 'الظن أن print وreturn متشابهتان.'] },
  { title: ['ADD A', 'DEFAULT VALUE.'], en: '1 IF YOU SAY NOTHING.', ar: 'القيمة الافتراضية تُستعمل إن لم تحدّد شيئًا.', mistake: ['Typing 1 again in every call.', 'كتابة العدد 1 في كل استدعاء.'] },
  { title: ['IT SHOWS None?', 'ADD RETURN.'], en: 'IT CALCULATES, BUT GIVES NOTHING BACK.', ar: 'ظهور None يعني أن return ناقصة.', mistake: ['Looking for the bug in the calculation.', 'البحث عن الخطأ في الحساب.'] },
  { title: ['YOUR TURN:', 'ADD A TIP.'], en: 'THE TIP IS 1 BY DEFAULT.', ar: 'دورك الآن: اكتب دالة تضيف الإكرامية.', mistake: ['Forgetting return, again.', 'نسيان return مرة أخرى.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO WRITE', 'YOUR OWN', 'FUNCTIONS?'], accent: 'FUNCTIONS?', ar: 'كيف تكتب دوالك الخاصة؟', en: 'WRITE IT ONCE. USE IT EVERYWHERE.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can write a function with def', 'أكتب دالة بالكلمة def'], ['I can give it values', 'أعطيها قيمًا'], ['I can get a result with return', 'أحصل على نتيجة بالكلمة return'], ['I can choose a default value', 'أختار قيمة افتراضية'], ['I know why a function gives None', 'أعرف لماذا تظهر None']] } });

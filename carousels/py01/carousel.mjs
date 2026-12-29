// TikTok carousel "How to write your first Python program" (8 images). Screens: py01-short.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['WRITE THREE', 'LINES.'], en: 'FIRST, INSTALL PYTHON FROM PYTHON.ORG. IT IS FREE.', ar: 'ثبّت بايثون، ثم اكتب ثلاثة أسطر.', mistake: ['A file name that does not end with .py', 'اسم ملف لا ينتهي بـ \u200e.py'] },
  { title: ['RUN', 'THE FILE.'], en: 'IN THE TERMINAL: PYTHON, THEN THE FILE NAME.', ar: 'شغّل الملف من الطرفية.', mistake: ['Running it before saving the file.', 'تشغيل الملف قبل حفظه.'] },
  { title: ['PRINT SHOWS', 'THE TEXT.'], en: 'IT IS A FUNCTION. IT WRITES ON THE SCREEN.', ar: 'الدالة print تعرض النص على الشاشة.', mistake: ['Print with a capital P.', 'كتابة Print بحرف كبير.'] },
  { title: ['QUOTES MEAN', '“THIS IS TEXT”.'], en: 'THEY DO NOT APPEAR ON THE SCREEN.', ar: 'علامتا التنصيص تعنيان أن هذا نص.', mistake: ['Opening a quote and never closing it.', 'فتح علامة تنصيص دون إغلاقها.'] },
  { title: ['READ', 'THE ERROR.'], en: 'LAST LINE: THE PROBLEM. LINE NUMBER: THE PLACE.', ar: 'اقرأ رسالة الخطأ من آخرها.', mistake: ['Closing the error without reading it.', 'إغلاق رسالة الخطأ دون قراءتها.'] },
  { title: ['YOUR TURN:', 'MAKE A SIGN.'], en: '"=" * 20 REPEATS THE SIGN 20 TIMES.', ar: 'دورك الآن: اصنع لافتتك.', mistake: ['Copying the code without changing anything.', 'نسخ الكود دون تغيير أي شيء.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO WRITE', 'YOUR FIRST', 'PYTHON PROGRAM?'], accent: 'PYTHON PROGRAM?', ar: 'كيف تكتب أول برنامج بلغة بايثون؟', en: 'NO EXPERIENCE NEEDED.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [
    ['I can write and run a .py file', 'أكتب ملف بايثون وأشغّله'], ['I can show text with print', 'أعرض نصًا على الشاشة'], ['I know what the quotes do', 'أعرف دور علامتي التنصيص'], ['I can write a comment with #', 'أكتب تعليقًا بالرمز #'], ['I can find the line of an error', 'أجد سطر الخطأ']] } });

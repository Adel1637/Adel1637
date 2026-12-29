// TikTok carousel "How to repeat code without copying it" (8 images). Screens: py05-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['REPEAT', 'WITH FOR.'], en: 'TWO LINES REPLACE FIVE COPIED LINES.', ar: 'الكلمة for تكرّر الأسطر التي تحتها.', mistake: ['Copying the same line again and again.', 'نسخ السطر نفسه مرات كثيرة.'] },
  { title: ['4 SPACES:', 'IN THE LOOP.'], en: 'NO SPACES: THE LINE RUNS ONCE.', ar: 'السطر المتكرر يبدأ بأربع مسافات.', mistake: ['Putting the thank you inside the loop.', 'وضع رسالة الشكر داخل الحلقة.'] },
  { title: ['RANGE STOPS', 'BEFORE THE END.'], en: 'RANGE(1, 4) GIVES 1, 2, 3.', ar: 'تتوقف الدالة range قبل العدد الأخير.', mistake: ['Writing range(1, 5) to get 5 stamps.', 'كتابة العدد 5 للحصول على خمسة أختام.'] },
  { title: ['UNKNOWN COUNT?', 'USE WHILE.'], en: 'IT REPEATS AS LONG AS IT IS TRUE.', ar: 'الكلمة while تكرّر ما دام الشرط صحيحًا.', mistake: ['Forgetting to change the variable.', 'نسيان تغيير قيمة المتغيّر.'] },
  { title: ['ENDLESS LOOP?', 'CTRL + C.'], en: 'THE CONDITION IS ALWAYS TRUE.', ar: 'أوقف الحلقة التي لا تنتهي بهذين الزرين.', mistake: ['Closing the computer to stop it.', 'إطفاء الحاسوب لإيقاف البرنامج.'] },
  { title: ['YOUR TURN:', 'COUNT DOWN.'], en: '3, 2, 1, YOUR COFFEE IS READY.', ar: 'دورك الآن: عدّ تنازليًا حتى تجهز القهوة.', mistake: ['Forgetting -1 to go backwards.', 'نسيان الخطوة السالبة للعد إلى الوراء.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO REPEAT', 'CODE WITHOUT', 'COPYING IT?'], accent: 'REPEAT', ar: 'كيف تكرّر الأوامر دون نسخها؟', en: 'WITH FOR, RANGE AND WHILE.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can repeat lines with for', 'أكرّر الأسطر بالكلمة for'], ['I know range stops before the end', 'أعرف أين تتوقف الدالة range'], ['I can use while with a condition', 'أستعمل while مع شرط'], ['I know what is inside the loop', 'أعرف ما بداخل الحلقة'], ['I can stop an endless loop', 'أوقف حلقة لا تنتهي']] } });

// TikTok carousel "How to build a complete Python program" (8 images). Screens: py12-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['CUT IT', 'INTO PARTS.'], en: 'ONE PART, ONE FUNCTION.', ar: 'قسّم البرنامج إلى أجزاء، ولكل جزء دالة.', mistake: ['Writing everything at once.', 'كتابة كل شيء دفعة واحدة.'] },
  { title: ['PART 1:', 'SHOW THE MENU.'], en: 'A DICTIONARY AND A LOOP.', ar: 'الجزء الأول: اعرض القائمة.', mistake: ['Typing the prices in two places.', 'كتابة الأسعار في مكانين.'] },
  { title: ['PART 2:', 'TAKE THE ORDER.'], en: 'CHECK THE MENU BEFORE YOU ADD.', ar: 'الجزء الثاني: خذ الطلبية وتحقّق من القائمة.', mistake: ['Trusting what the user types.', 'الثقة بكل ما يكتبه المستخدم.'] },
  { title: ['PART 3: MAKE', 'THE RECEIPT.'], en: 'ONE LINE FOR EACH ITEM, THEN THE TOTAL.', ar: 'الجزء الثالث: اكتب الإيصال سطرًا بعد سطر.', mistake: ['Testing only at the very end.', 'تأجيل الاختبار إلى النهاية.'] },
  { title: ['CALL THEM ALL,', 'THEN SAVE.'], en: 'THE RECEIPT STAYS IN A FILE.', ar: 'استدعِ الدوال كلها واحفظ الإيصال.', mistake: ['Forgetting to save the result.', 'نسيان حفظ النتيجة.'] },
  { title: ['YOUR TURN: A', 'JUICE, A DISCOUNT.'], en: 'MINUS 1 WHEN THE TOTAL IS 10 OR MORE.', ar: 'دورك الآن: أضف عصيرًا وخصمًا.', mistake: ['Changing everything. Two edits are enough.', 'تغيير كل شيء، ويكفي تعديلان صغيران.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO BUILD', 'A COMPLETE', 'PYTHON PROGRAM?'], accent: 'PYTHON PROGRAM?', ar: 'كيف تبني برنامجًا كاملًا بلغة بايثون؟', en: 'A SMALL CAFÉ CHECKOUT, STEP BY STEP.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can cut a program into functions', 'أقسّم برنامجًا إلى دوال'], ['I can test each part alone', 'أختبر كل جزء وحده'], ['I can check what the user types', 'أتحقّق مما يكتبه المستخدم'], ['I can put all the parts together', 'أجمع كل الأجزاء معًا'], ['I can change my program safely', 'أعدّل برنامجي بأمان']] } });

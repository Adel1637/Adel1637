// TikTok carousel "How to use variables in Python" (8 images). Screens: py02-short.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['GIVE A NAME', 'TO A VALUE.'], en: 'A VARIABLE KEEPS THE VALUE. YOU USE THE NAME.', ar: 'المتغيّر اسم تعطيه لقيمة.', mistake: ['Names that say nothing, like a or x1.', 'اختيار أسماء لا تعني شيئًا، مثل a أو x1.'] },
  { title: ['NAME ON THE LEFT,', 'VALUE ON THE RIGHT.'], en: 'THE = SIGN KEEPS THE VALUE UNDER THIS NAME.', ar: 'على اليسار الاسم، وعلى اليمين القيمة.', mistake: ['Text without quotes: drink = Latte', 'كتابة النص دون علامتي تنصيص.'] },
  { title: ['CALCULATE,', 'THEN STORE.'], en: 'PYTHON READS THE RIGHT SIDE FIRST.', ar: 'يحسب بايثون أولًا، ثم يحفظ النتيجة.', mistake: ['Writing 3,5 with a comma. Use a point.', 'كتابة 3,5 بفاصلة بدل النقطة.'] },
  { title: ['INSERT IT', 'WITH AN F.'], en: 'EACH { } IS REPLACED BY ITS VALUE.', ar: 'الحرف f يضع القيم داخل النص.', mistake: ['Forgetting the f before the quotes.', 'نسيان الحرف f قبل علامة التنصيص.'] },
  { title: ['SAME NAME,', 'EVERYWHERE.'], en: 'ONE MISSING LETTER STOPS THE PROGRAM.', ar: 'اكتب الاسم نفسه حرفًا بحرف.', mistake: ['Not reading the last line of the error.', 'إهمال السطر الأخير من رسالة الخطأ.'] },
  { title: ['YOUR TURN:', 'ADD A CAKE.'], en: 'ONE MORE VARIABLE, THEN A NEW TOTAL.', ar: 'دورك الآن: أضف كعكة إلى الفاتورة.', mistake: ['Copying the code without changing anything.', 'نسخ الكود دون تغيير أي شيء.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO USE', 'VARIABLES', 'IN PYTHON?'], accent: 'VARIABLES', ar: 'كيف تستخدم المتغيّرات في بايثون؟', en: 'ONE NAME. ONE VALUE.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [
    ['I can give a name to a value', 'أعطي اسمًا لقيمة'], ['I know when to use quotes', 'أعرف متى أستعمل علامتي التنصيص'], ['I can calculate with variables', 'أحسب باستعمال المتغيّرات'], ['I can insert a value with f" { } "', 'أدرج قيمة داخل نص'], ['I can fix a NameError', 'أصلح خطأ في اسم المتغيّر']] } });

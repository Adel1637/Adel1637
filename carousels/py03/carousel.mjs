// TikTok carousel "How to ask the user a question in Python" (8 images). Screens: py03-short.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['ASK WITH', 'INPUT( ).'], en: 'THE QUESTION GOES BETWEEN THE QUOTES.', ar: 'الدالة input تطرح سؤالًا وتنتظر.', mistake: ['No space at the end of the question.', 'نسيان المسافة في آخر السؤال.'] },
  { title: ['TYPE,', 'THEN ENTER.'], en: 'THE ANSWER GOES INTO THE VARIABLE.', ar: 'اكتب الإجابة ثم اضغط Enter.', mistake: ['Thinking it froze. It waits for you.', 'الظن أن البرنامج توقّف، وهو ينتظر إجابتك.'] },
  { title: ['INPUT( ) ALWAYS', 'GIVES TEXT.'], en: 'SO 2 * 3 GIVES 222, NOT 6.', ar: 'الدالة input تعطي نصًا دائمًا.', mistake: ['Calculating with the answer right away.', 'الحساب بالإجابة مباشرة دون تحويلها.'] },
  { title: ['CONVERT IT', 'WITH INT( ).'], en: 'NOW PYTHON CAN CALCULATE.', ar: 'الدالة int تحوّل الإجابة إلى عدد.', mistake: ['Closing only one parenthesis out of two.', 'إغلاق قوس واحد بدل قوسين.'] },
  { title: ['DECIMALS?', 'USE FLOAT( ).'], en: 'INT( ) REFUSES 2.5. FLOAT( ) ACCEPTS IT.', ar: 'للأعداد العشرية استعمل الدالة float.', mistake: ['Asking for a price with int( ).', 'طلب السعر باستعمال الدالة int.'] },
  { title: ['YOUR TURN:', 'SHARE A BILL.'], en: 'TWO QUESTIONS, ONE DIVISION. THE SIGN IS /', ar: 'دورك الآن: قسّم الفاتورة بين الأصدقاء.', mistake: ['Copying the code without changing anything.', 'نسخ الكود دون تغيير أي شيء.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO ASK', 'THE USER', 'A QUESTION?'], accent: 'A QUESTION?', ar: 'كيف تجعل برنامجك يسأل المستخدم؟', en: 'IN PYTHON, WITH INPUT( ).', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [
    ['I can ask a question with input( )', 'أطرح سؤالًا على المستخدم'], ['I can keep the answer in a variable', 'أحفظ الإجابة في متغيّر'], ['I know the answer is always text', 'أعرف أن الإجابة نص دائمًا'], ['I can convert it with int( ) or float( )', 'أحوّلها إلى عدد'], ['I can fix a TypeError', 'أصلح خطأ في نوع القيمة']] } });

// TikTok carousel "How to make your program decide" (8 images). Screens: py04-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['ASK A QUESTION', 'WITH IF.'], en: 'TRUE OR FALSE? NO OTHER ANSWER.', ar: 'الكلمة if تطرح سؤالًا: صحيح أم خطأ؟', mistake: ['Forgetting the colon at the end of the line.', 'نسيان النقطتين في آخر السطر.'] },
  { title: ['4 SPACES', 'MAKE A BLOCK.'], en: 'THIS LINE RUNS ONLY IF IT IS TRUE.', ar: 'المسافات الأربع تربط السطر بالشرط.', mistake: ['No spaces: Python stops with an error.', 'حذف المسافات يوقف البرنامج.'] },
  { title: ['ELSE: ALL THE', 'OTHER CASES.'], en: 'NO QUESTION AFTER ELSE. JUST A COLON.', ar: 'الكلمة else لكل الحالات الأخرى.', mistake: ['Writing a condition after else.', 'كتابة شرط بعد الكلمة else.'] },
  { title: ['ELIF ADDS', 'ANOTHER CASE.'], en: 'PYTHON STOPS AT THE FIRST TRUE ONE.', ar: 'يتوقف بايثون عند أول شرط صحيح.', mistake: ['Starting with the smallest number.', 'البدء بالعدد الأصغر.'] },
  { title: ['READ THE ERROR,', 'THEN FIX IT.'], en: 'PYTHON GIVES THE LINE AND THE REASON.', ar: 'الرسالة تذكر رقم السطر والسبب.', mistake: ['Changing lines at random.', 'تغيير الأسطر عشوائيًا دون قراءة الرسالة.'] },
  { title: ['YOUR TURN:', 'OPEN OR CLOSED?'], en: 'IT IS 19:00. THE CAFÉ IS OPEN FROM 8 TO 18.', ar: 'دورك الآن: هل المقهى مفتوح؟', mistake: ['Using one = sign to compare.', 'استعمال علامة = واحدة للمقارنة.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO MAKE', 'YOUR PROGRAM', 'DECIDE?'], accent: 'DECIDE?', ar: 'كيف تجعل برنامجك يتخذ القرار؟', en: 'WITH IF, ELIF AND ELSE.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can ask a question with if', 'أطرح سؤالًا بالكلمة if'], ['I can write a block with 4 spaces', 'أكتب كتلة بأربع مسافات'], ['I can add cases with elif and else', 'أضيف حالات أخرى'], ['I can compare two values', 'أقارن بين قيمتين'], ['I can fix an IndentationError', 'أصلح خطأ المسافات']] } });

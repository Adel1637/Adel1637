// TikTok carousel "How to handle errors without crashing" (8 images). Screens: py09-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['ONE ANSWER', 'CAN CRASH IT.'], en: 'THE USER TYPES "TWO", AND IT STOPS.', ar: 'إجابة خاطئة واحدة قد توقف البرنامج.', mistake: ['Thinking users always type well.', 'الظن أن المستخدم يكتب دائمًا كما نريد.'] },
  { title: ['TRY THE', 'RISKY LINE.'], en: 'PUT IT UNDER TRY, WITH 4 SPACES.', ar: 'ضع السطر الذي قد يفشل تحت try.', mistake: ['Putting the whole program under try.', 'وضع البرنامج كله تحت try.'] },
  { title: ['EXCEPT SAYS', 'WHAT TO DO.'], en: 'NO RED MESSAGE, A CLEAR SENTENCE.', ar: 'الكلمة except تحدّد ما يحدث عند الخطأ.', mistake: ['A message that explains nothing.', 'رسالة لا تشرح شيئًا.'] },
  { title: ['ASK AGAIN', 'UNTIL IT IS RIGHT.'], en: 'BREAK LEAVES THE LOOP.', ar: 'أعد السؤال، ثم تخرج break من الحلقة.', mistake: ['Forgetting break: it asks forever.', 'نسيان break فيتكرر السؤال بلا نهاية.'] },
  { title: ['NAME THE', 'ERROR.'], en: 'EXCEPT ALONE HIDES YOUR OWN MISTAKES.', ar: 'اذكر اسم الخطأ حتى لا تخفي أخطاءك.', mistake: ['Writing except without a name.', 'كتابة except دون اسم الخطأ.'] },
  { title: ['YOUR TURN:', 'SAY SORRY.'], en: 'THE DRINK IS NOT ON THE MENU.', ar: 'دورك الآن: اعتذر إذا كان المشروب غير متوفر.', mistake: ['Catching ValueError. Here it is KeyError.', 'التقاط ValueError والخطأ هنا KeyError.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO HANDLE', 'ERRORS WITHOUT', 'CRASHING?'], accent: 'ERRORS', ar: 'كيف تتعامل مع الأخطاء دون أن يتوقف برنامجك؟', en: 'WITH TRY AND EXCEPT.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can protect a line with try', 'أحمي سطرًا بالكلمة try'], ['I can answer an error with except', 'أتعامل مع الخطأ بالكلمة except'], ['I can ask again until it is right', 'أعيد السؤال حتى تصح الإجابة'], ['I can leave a loop with break', 'أخرج من الحلقة بالكلمة break'], ['I always name the error I expect', 'أذكر دائمًا اسم الخطأ المتوقع']] } });

// TikTok carousel "How to use Python libraries" (8 images). Screens: py11-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['IMPORT A', 'LIBRARY.'], en: 'CODE THAT IS ALREADY WRITTEN.', ar: 'المكتبة كود مكتوب مسبقًا وجاهز لك.', mistake: ['Writing everything yourself.', 'كتابة كل شيء بنفسك من الصفر.'] },
  { title: ['LIBRARY,', 'DOT, TOOL.'], en: 'RANDINT IS A TOOL OF RANDOM.', ar: 'اسم المكتبة، ثم نقطة، ثم الأداة.', mistake: ['Forgetting the name before the dot.', 'نسيان اسم المكتبة قبل النقطة.'] },
  { title: ['YOUR OWN FILE', 'WORKS TOO.'], en: 'SAME FOLDER, WITHOUT .py', ar: 'يمكن أن يكون ملفك أنت مكتبة أيضًا.', mistake: ['Copying your functions into every file.', 'نسخ دوالك في كل ملف.'] },
  { title: ['MORE TOOLS', 'WITH PIP.'], en: 'CREATE AN ENVIRONMENT FIRST.', ar: 'أنشئ بيئة افتراضية ثم ثبّت المكتبة.', mistake: ['Installing without an environment.', 'التثبيت دون بيئة افتراضية.'] },
  { title: ['NEVER NAME IT', 'random.py'], en: 'PYTHON FINDS YOUR FILE, NOT THE LIBRARY.', ar: 'لا تسمِّ ملفك أبدًا باسم مكتبة.', mistake: ['Naming your file like a library.', 'تسمية ملفك باسم مكتبة.'] },
  { title: ['YOUR TURN:', 'PICK A DRINK.'], en: 'LET PYTHON CHOOSE AT RANDOM.', ar: 'دورك الآن: اختر مشروب اليوم عشوائيًا.', mistake: ['Thinking it is broken when it changes.', 'الظن أن تغيّر النتيجة خطأ.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO USE', 'PYTHON', 'LIBRARIES?'], accent: 'LIBRARIES?', ar: 'كيف تستخدم مكتبات بايثون؟', en: 'CODE THAT IS ALREADY WRITTEN.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can import a library', 'أستورد مكتبة'], ['I can take only one tool', 'أستورد أداة واحدة فقط'], ['I can use my own file as a library', 'أستعمل ملفي كمكتبة'], ['I can create an environment and use pip', 'أنشئ بيئة وأستعمل pip'], ['I can fix a ModuleNotFoundError', 'أصلح خطأ المكتبة غير الموجودة']] } });

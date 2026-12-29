// TikTok carousel "How to save data to a file" (8 images). Screens: py10-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['VARIABLES GO.', 'FILES STAY.'], en: 'WHEN THE PROGRAM ENDS, ONLY THE FILE IS LEFT.', ar: 'المتغيّرات تختفي، أما الملف فيبقى.', mistake: ['Thinking a variable is saved.', 'الظن أن المتغيّر يبقى محفوظًا.'] },
  { title: ['"w" WRITES', 'IN THE FILE.'], en: 'IT CREATES THE FILE FOR YOU.', ar: 'الحرف "w" ينشئ الملف ويكتب فيه.', mistake: ['Forgetting \\n: the words stick together.', 'نسيان رمز السطر الجديد فتلتصق الكلمات.'] },
  { title: ['READ IT WITH', 'READ( ).'], en: 'OPEN IT WITHOUT "w".', ar: 'الدالة read تقرأ محتوى الملف كله.', mistake: ['A spelling mistake in the file name.', 'خطأ إملائي في اسم الملف.'] },
  { title: ['"a" ADDS', 'AT THE END.'], en: 'THE OLD LINES ARE STILL THERE.', ar: 'الحرف "a" يضيف سطرًا في آخر الملف.', mistake: ['Using "w" to add one more line.', 'استعمال الحرف "w" لإضافة سطر.'] },
  { title: ['CAREFUL:', '"w" ERASES.'], en: 'THE OLD CONTENT IS GONE.', ar: 'انتبه: الحرف "w" يمحو المحتوى القديم.', mistake: ['Opening your only copy with "w".', 'فتح نسختك الوحيدة بالحرف "w".'] },
  { title: ['YOUR TURN:', 'COUNT THE SALES.'], en: 'EACH RUN ADDS ONE.', ar: 'دورك الآن: أضف عملية بيع عند كل تشغيل.', mistake: ['Running it once. Run it twice.', 'تشغيله مرة واحدة بدل مرتين.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO SAVE', 'DATA', 'TO A FILE?'], accent: 'DATA', ar: 'كيف تحفظ البيانات في ملف؟', en: 'IN PYTHON, WITH OPEN( ).', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can create a file with "w"', 'أنشئ ملفًا وأكتب فيه'], ['I can read a file', 'أقرأ محتوى ملف'], ['I can add a line with "a"', 'أضيف سطرًا في آخر الملف'], ['I know that "w" erases first', 'أعرف متى يُمحى المحتوى القديم'], ['I can fix a FileNotFoundError', 'أصلح خطأ الملف غير الموجود']] } });

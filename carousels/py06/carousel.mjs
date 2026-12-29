// TikTok carousel "How to use lists in Python" (8 images). Screens: py06-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['MANY VALUES,', 'ONE NAME.'], en: 'SQUARE BRACKETS, THEN COMMAS.', ar: 'القائمة تحفظ عدة قيم باسم واحد.', mistake: ['Making one variable for each item.', 'إنشاء متغيّر لكل عنصر.'] },
  { title: ['THE FIRST ONE', 'IS NUMBER 0.'], en: 'ORDER[0] IS THE FIRST ITEM.', ar: 'تبدأ المواضع من 0 وليس من 1.', mistake: ['Asking for order[1] to get the first.', 'طلب الموضع 1 للحصول على الأول.'] },
  { title: ['ADD WITH', 'APPEND( ).'], en: 'AND TAKE ONE OUT WITH REMOVE( ).', ar: 'أضف بالدالة append واحذف بالدالة remove.', mistake: ['Removing an item that is not there.', 'حذف عنصر غير موجود.'] },
  { title: ['READ IT ALL', 'WITH FOR.'], en: 'ONE ITEM AT A TIME.', ar: 'الكلمة for تقرأ القائمة عنصرًا بعد عنصر.', mistake: ['Writing one print for each item.', 'كتابة أمر print لكل عنصر.'] },
  { title: ['IndexError?', 'COUNT FROM 0.'], en: 'TWO ITEMS: POSITIONS 0 AND 1.', ar: 'عنصران يعني الموضعين 0 و1 فقط.', mistake: ['Using the length as the last position.', 'استعمال الطول كآخر موضع.'] },
  { title: ['YOUR TURN:', 'MAX AND SUM.'], en: 'FIND THE HIGHEST PRICE AND THE TOTAL.', ar: 'دورك الآن: أوجد أعلى سعر والمجموع.', mistake: ['Doing the calculation by hand.', 'الحساب باليد بدل بايثون.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO USE', 'LISTS', 'IN PYTHON?'], accent: 'LISTS', ar: 'كيف تستخدم القوائم في بايثون؟', en: 'MANY VALUES. ONE NAME.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can keep many values in a list', 'أحفظ عدة قيم في قائمة'], ['I know positions start at 0', 'أعرف أن المواضع تبدأ من 0'], ['I can add, remove and replace', 'أضيف العناصر وأحذفها'], ['I can read a list with for', 'أقرأ القائمة بالكلمة for'], ['I can fix an IndexError', 'أصلح خطأ الموضع']] } });

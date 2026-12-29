// TikTok carousel "How to use dictionaries in Python" (8 images). Screens: py07-short. Written by python/publish.py.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
const steps = [
  { title: ['A NAME', 'AND ITS VALUE.'], en: 'CURLY BRACKETS, THEN KEY: VALUE.', ar: 'القاموس يربط كل اسم بقيمة.', mistake: ['Using a list and forgetting the order.', 'استعمال قائمة ثم نسيان ترتيبها.'] },
  { title: ['ASK A NAME,', 'GET A PRICE.'], en: 'THE NAME GOES BETWEEN THE BRACKETS.', ar: 'أعطه الاسم، فيعطيك السعر.', mistake: ['Asking for a position, like in a list.', 'طلب القيمة بالموضع كما في القائمة.'] },
  { title: ['NEW KEY: ADDED.', 'KNOWN: REPLACED.'], en: 'THE SAME LINE DOES BOTH.', ar: 'المفتاح الجديد يُضاف، والموجود تتغيّر قيمته.', mistake: ['Replacing a price without noticing.', 'استبدال سعر دون انتباه.'] },
  { title: ['READ IT ALL', 'WITH ITEMS( ).'], en: 'THE NAME AND THE PRICE TOGETHER.', ar: 'الدالة items تعطي الاسم مع السعر.', mistake: ['Forgetting the second variable.', 'نسيان المتغيّر الثاني في الحلقة.'] },
  { title: ['NOT SURE?', 'USE GET( ).'], en: 'NO CRASH: YOU CHOOSE THE ANSWER.', ar: 'الدالة get لا توقف البرنامج.', mistake: ['Typing "latte" when the key is "Latte".', 'كتابة الاسم بحرف صغير بدل الحرف الكبير.'] },
  { title: ['YOUR TURN:', 'ADD A JUICE.'], en: 'THEN SHOW THE WHOLE MENU.', ar: 'دورك الآن: أضف عصيرًا واعرض القائمة.', mistake: ['Writing the menu again from zero.', 'كتابة القائمة من جديد.'] },
];
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO USE', 'DICTIONARIES', 'IN PYTHON?'], accent: 'DICTIONARIES', ar: 'كيف تستخدم القواميس في بايثون؟', en: 'ONE NAME. ONE VALUE. ONE MENU.', swipe: '6 STEPS →' },
  end: { style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [['I can link a name to a value', 'أربط اسمًا بقيمة'], ['I can read, add and change', 'أقرأ القيم وأضيفها وأغيّرها'], ['I can choose: list or dictionary', 'أختار بين القائمة والقاموس'], ['I can read everything with items( )', 'أقرأ كل شيء بالدالة items'], ['I can fix a KeyError', 'أصلح خطأ المفتاح']] } });

#!/usr/bin/env python3
"""Carousels and publication texts of lessons 4 to 12.
usage: python3 python/publish.py <folder of the JSON times written by `BEATS=<folder> node shared/check-lesson.mjs pyNN …`> [py04,py05…]
Writes carousels/pyNN/carousel.mjs and carousels/pyNN/Textes-publication.txt. Chapters come from the real scene times.
Rules checked here: chapters of 10 s or more, 5 TikTok hashtags, YouTube titles of 100 characters or less, no < or > in descriptions, Arabic lines that start in Arabic."""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = {}
D['py04'] = dict(
  title='How to make your program decide', hook=['HOW TO MAKE', 'YOUR PROGRAM', 'DECIDE?'], accent='DECIDE?', ar='كيف تجعل برنامجك يتخذ القرار؟', en='WITH IF, ELIF AND ELSE.', prev='How to ask the user a question in Python',
  contenu="if et sa condition, les 4 espaces, else, comparer avec == et >=, trois cas avec elif, and, une vraie IndentationError et une SyntaxError corrigées, le piège de l'ordre des conditions, puis un défi avec sa solution.",
  steps=[(['ASK A QUESTION', 'WITH IF.'], 'TRUE OR FALSE? NO OTHER ANSWER.', 'الكلمة if تطرح سؤالًا: صحيح أم خطأ؟', 'Forgetting the colon at the end of the line.', 'نسيان النقطتين في آخر السطر.', 20.4),
         (['4 SPACES', 'MAKE A BLOCK.'], 'THIS LINE RUNS ONLY IF IT IS TRUE.', 'المسافات الأربع تربط السطر بالشرط.', 'No spaces: Python stops with an error.', 'حذف المسافات يوقف البرنامج.', 35.4),
         (['ELSE: ALL THE', 'OTHER CASES.'], 'NO QUESTION AFTER ELSE. JUST A COLON.', 'الكلمة else لكل الحالات الأخرى.', 'Writing a condition after else.', 'كتابة شرط بعد الكلمة else.', 50.4),
         (['ELIF ADDS', 'ANOTHER CASE.'], 'PYTHON STOPS AT THE FIRST TRUE ONE.', 'يتوقف بايثون عند أول شرط صحيح.', 'Starting with the smallest number.', 'البدء بالعدد الأصغر.', 72.4),
         (['READ THE ERROR,', 'THEN FIX IT.'], 'PYTHON GIVES THE LINE AND THE REASON.', 'الرسالة تذكر رقم السطر والسبب.', 'Changing lines at random.', 'تغيير الأسطر عشوائيًا دون قراءة الرسالة.', 87.4),
         (['YOUR TURN:', 'OPEN OR CLOSED?'], 'IT IS 19:00. THE CAFÉ IS OPEN FROM 8 TO 18.', 'دورك الآن: هل المقهى مفتوح؟', 'Using one = sign to compare.', 'استعمال علامة = واحدة للمقارنة.', 119)],
  rows=[('I can ask a question with if', 'أطرح سؤالًا بالكلمة if'), ('I can write a block with 4 spaces', 'أكتب كتلة بأربع مسافات'), ('I can add cases with elif and else', 'أضيف حالات أخرى'), ('I can compare two values', 'أقارن بين قيمتين'), ('I can fix an IndentationError', 'أصلح خطأ المسافات')],
  tt='How to make your program decide in Python 🐍', cap_en='Your program can choose by itself. Learn if, elif and else in 6 steps, then find out if the café is open. Save it and try it on your computer.', cap_ar='يمكن لبرنامجك أن يختار بنفسه. تعلّم الكلمات if وelif وelse في ست خطوات، ثم اعرف هل المقهى مفتوح. احفظها وجرّبها على حاسوبك.',
  q_en='What should your program decide? Write it in the comments 👇', q_ar='ما القرار الذي تريد أن يتخذه برنامجك؟ اكتبه في التعليقات 👇',
  sh_title='How to Make Your Program Decide in Python | كيف تجعل برنامجك يتخذ القرار؟', sh_en='Teach your Python program to choose:', sh_ar='علّم برنامجك أن يختار:',
  sh=[('if asks a question: true or false.', 'الكلمة if تطرح سؤالًا: صحيح أم خطأ.'), ('The 4 spaces say which lines depend on it.', 'المسافات الأربع تحدّد الأسطر المرتبطة بالشرط.'), ('else covers all the other cases.', 'الكلمة else تغطي كل الحالات الأخرى.'), ('elif adds another case. Python stops at the first true one.', 'الكلمة elif تضيف حالة أخرى، ويتوقف بايثون عند أول شرط صحيح.'), ('Two = signs compare. One = sign stores a value.', 'علامتا == للمقارنة، وعلامة = واحدة لحفظ القيمة.')],
  lg_title='How to Make Your Program Decide in Python: if, elif, else | كيف تجعل برنامجك يتخذ القرار؟',
  lg_en='Your program gives a discount only when the order is big enough. You write a condition with if, add the other cases with else and elif, and compare values the right way. Then you read two real error messages, fix a trap that shows no message at all, and solve a small challenge.',
  lg_ar='يمنح برنامجك خصمًا عندما تكون الطلبية كبيرة فقط. تكتب شرطًا بالكلمة if، وتضيف بقية الحالات بالكلمتين else وelif، وتقارن القيم بطريقة صحيحة. ثم تقرأ رسالتي خطأ حقيقيتين، وتصلح فخًا لا تظهر له أي رسالة، وتحلّ تحديًا صغيرًا.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'How Python chooses', 'كيف يختار بايثون'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'The question and the 4 spaces', 'السؤال والمسافات الأربع'), (8, 'else, and how to compare', 'الكلمة else وكيف نقارن'), (10, 'More cases: elif and and', 'حالات أكثر: elif وand'), (14, 'Fix an IndentationError', 'أصلح خطأ المسافات'), (17, 'Two traps: the = sign and the order', 'فخان: علامة = والترتيب'), (19, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your solution to the challenge 👇 What will your program decide next?', pin_ar='شاركنا حلك للتحدي 👇 وما القرار التالي لبرنامجك؟',
  src='Conditions et indentation : https://lectures.scientific-python.org/intro/language/control_flow.html · https://digitalskills.nottingham.ac.uk/applied_python/episodes/02-loops_and_control_flow.html')
D['py05'] = dict(
  title='How to repeat code without copying it', hook=['HOW TO REPEAT', 'CODE WITHOUT', 'COPYING IT?'], accent='REPEAT', ar='كيف تكرّر الأوامر دون نسخها؟', en='WITH FOR, RANGE AND WHILE.', prev='How to make your program decide',
  contenu="for et range, pourquoi range s'arrête avant la fin, ce qui est dans la boucle et ce qui n'y est pas, while avec une condition, trois pièges (un tampon manquant, une ligne répétée par erreur, une boucle sans fin et Ctrl + C), puis un défi avec sa solution.",
  steps=[(['REPEAT', 'WITH FOR.'], 'TWO LINES REPLACE FIVE COPIED LINES.', 'الكلمة for تكرّر الأسطر التي تحتها.', 'Copying the same line again and again.', 'نسخ السطر نفسه مرات كثيرة.', 20.4),
         (['4 SPACES:', 'IN THE LOOP.'], 'NO SPACES: THE LINE RUNS ONCE.', 'السطر المتكرر يبدأ بأربع مسافات.', 'Putting the thank you inside the loop.', 'وضع رسالة الشكر داخل الحلقة.', 35.4),
         (['RANGE STOPS', 'BEFORE THE END.'], 'RANGE(1, 4) GIVES 1, 2, 3.', 'تتوقف الدالة range قبل العدد الأخير.', 'Writing range(1, 5) to get 5 stamps.', 'كتابة العدد 5 للحصول على خمسة أختام.', 50.4),
         (['UNKNOWN COUNT?', 'USE WHILE.'], 'IT REPEATS AS LONG AS IT IS TRUE.', 'الكلمة while تكرّر ما دام الشرط صحيحًا.', 'Forgetting to change the variable.', 'نسيان تغيير قيمة المتغيّر.', 67.4),
         (['ENDLESS LOOP?', 'CTRL + C.'], 'THE CONDITION IS ALWAYS TRUE.', 'أوقف الحلقة التي لا تنتهي بهذين الزرين.', 'Closing the computer to stop it.', 'إطفاء الحاسوب لإيقاف البرنامج.', 100.4),
         (['YOUR TURN:', 'COUNT DOWN.'], '3, 2, 1, YOUR COFFEE IS READY.', 'دورك الآن: عدّ تنازليًا حتى تجهز القهوة.', 'Forgetting -1 to go backwards.', 'نسيان الخطوة السالبة للعد إلى الوراء.', 118)],
  rows=[('I can repeat lines with for', 'أكرّر الأسطر بالكلمة for'), ('I know range stops before the end', 'أعرف أين تتوقف الدالة range'), ('I can use while with a condition', 'أستعمل while مع شرط'), ('I know what is inside the loop', 'أعرف ما بداخل الحلقة'), ('I can stop an endless loop', 'أوقف حلقة لا تنتهي')],
  tt='How to repeat code without copying it in Python 🐍', cap_en='Stop copying the same line. Learn for, range and while in 6 steps, then make a countdown for your coffee. Save it and try it on your computer.', cap_ar='لا تنسخ السطر نفسه. تعلّم for وrange وwhile في ست خطوات، ثم اصنع عدًا تنازليًا لقهوتك. احفظها وجرّبها على حاسوبك.',
  q_en='for or while: which one is easier for you? 👇', q_ar='أيهما أسهل لك: for أم while؟ 👇',
  sh_title='How to Repeat Code Without Copying It in Python | كيف تكرّر الأوامر دون نسخها؟', sh_en='Let Python do the boring part:', sh_ar='دع بايثون يقوم بالعمل المتكرر:',
  sh=[('for repeats the lines under it.', 'الكلمة for تكرّر الأسطر التي تحتها.'), ('Only the lines with 4 spaces are repeated.', 'تتكرر الأسطر ذات المسافات الأربع فقط.'), ('range(1, 4) gives 1, 2, 3. It stops before 4.', 'الدالة range تتوقف قبل العدد الأخير.'), ('while repeats as long as the condition is true.', 'الكلمة while تكرّر ما دام الشرط صحيحًا.'), ('A loop that never ends? Press Ctrl + C.', 'حلقة لا تنتهي؟ اضغط Ctrl + C.')],
  lg_title='How to Repeat Code Without Copying It in Python: for, range, while | كيف تكرّر الأوامر دون نسخها؟',
  lg_en='You fill a loyalty card with two lines of code instead of five copied ones. You learn for, range and while, find out what is inside the loop and what is not, and fix three classic traps: one stamp missing, a line repeated by mistake, and a loop that never ends. Then you solve a small challenge.',
  lg_ar='تملأ بطاقة ولاء بسطرين من الكود بدل خمسة أسطر منسوخة. تتعلّم for وrange وwhile، وتعرف ما بداخل الحلقة وما بخارجها، وتصلح ثلاثة أخطاء شائعة: ختم ناقص، وسطر يتكرر دون قصد، وحلقة لا تنتهي. ثم تحلّ تحديًا صغيرًا.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'How for and range work', 'كيف تعمل for مع range'), (7, 'What is inside the loop', 'ما بداخل الحلقة'), (9, 'Repeat with while', 'التكرار بالكلمة while'), (10, 'When you do not know how many times', 'عندما لا تعرف عدد المرات'), (12, 'One stamp is missing', 'ختم واحد ناقص'), (14, 'A line repeated by mistake, an endless loop', 'سطر يتكرر دون قصد وحلقة لا تنتهي'), (16, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your countdown 👇 What boring task would you repeat with a loop?', pin_ar='شاركنا العد التنازلي الخاص بك 👇 وما العمل الممل الذي ستكرره بحلقة؟',
  src='Boucles for et while : https://lectures.scientific-python.org/intro/language/control_flow.html · https://digitalskills.nottingham.ac.uk/applied_python/episodes/02-loops_and_control_flow.html')
D['py06'] = dict(
  title='How to use lists in Python', hook=['HOW TO USE', 'LISTS', 'IN PYTHON?'], accent='LISTS', ar='كيف تستخدم القوائم في بايثون؟', en='MANY VALUES. ONE NAME.', prev='How to repeat code without copying it',
  contenu="créer une liste, les positions qui commencent à 0, len, -1, parcourir avec for, append, remove, remplacer, in, une vraie IndexError et une ValueError corrigées, puis un défi avec sa solution (max et sum).",
  steps=[(['MANY VALUES,', 'ONE NAME.'], 'SQUARE BRACKETS, THEN COMMAS.', 'القائمة تحفظ عدة قيم باسم واحد.', 'Making one variable for each item.', 'إنشاء متغيّر لكل عنصر.', 22.4),
         (['THE FIRST ONE', 'IS NUMBER 0.'], 'ORDER[0] IS THE FIRST ITEM.', 'تبدأ المواضع من 0 وليس من 1.', 'Asking for order[1] to get the first.', 'طلب الموضع 1 للحصول على الأول.', 37.4),
         (['ADD WITH', 'APPEND( ).'], 'AND TAKE ONE OUT WITH REMOVE( ).', 'أضف بالدالة append واحذف بالدالة remove.', 'Removing an item that is not there.', 'حذف عنصر غير موجود.', 53.4),
         (['READ IT ALL', 'WITH FOR.'], 'ONE ITEM AT A TIME.', 'الكلمة for تقرأ القائمة عنصرًا بعد عنصر.', 'Writing one print for each item.', 'كتابة أمر print لكل عنصر.', 68.4),
         (['IndexError?', 'COUNT FROM 0.'], 'TWO ITEMS: POSITIONS 0 AND 1.', 'عنصران يعني الموضعين 0 و1 فقط.', 'Using the length as the last position.', 'استعمال الطول كآخر موضع.', 84.4),
         (['YOUR TURN:', 'MAX AND SUM.'], 'FIND THE HIGHEST PRICE AND THE TOTAL.', 'دورك الآن: أوجد أعلى سعر والمجموع.', 'Doing the calculation by hand.', 'الحساب باليد بدل بايثون.', 117)],
  rows=[('I can keep many values in a list', 'أحفظ عدة قيم في قائمة'), ('I know positions start at 0', 'أعرف أن المواضع تبدأ من 0'), ('I can add, remove and replace', 'أضيف العناصر وأحذفها'), ('I can read a list with for', 'أقرأ القائمة بالكلمة for'), ('I can fix an IndexError', 'أصلح خطأ الموضع')],
  tt='How to use lists in Python 🐍', cap_en='Keep a whole order under one name. Learn lists in 6 steps, then find the highest price and the total. Save it and try it on your computer.', cap_ar='احفظ طلبية كاملة باسم واحد. تعلّم القوائم في ست خطوات، ثم أوجد أعلى سعر والمجموع. احفظها وجرّبها على حاسوبك.',
  q_en='What would you put in your first list? 👇', q_ar='ماذا ستضع في أول قائمة لك؟ 👇',
  sh_title='How to Use Lists in Python | كيف تستخدم القوائم في بايثون؟', sh_en='Many values, one name:', sh_ar='عدة قيم باسم واحد:',
  sh=[('Write a list with square brackets and commas.', 'اكتب القائمة بقوسين مربعين وفواصل.'), ('Positions start at 0: order[0] is the first item.', 'تبدأ المواضع من 0، فالعنصر الأول في الموضع 0.'), ('append( ) adds an item, remove( ) takes one out.', 'الدالة append تضيف عنصرًا، والدالة remove تحذفه.'), ('for reads the list, one item at a time.', 'الكلمة for تقرأ القائمة عنصرًا بعد عنصر.'), ('IndexError? This position does not exist.', 'الخطأ IndexError يعني أن الموضع غير موجود.')],
  lg_title='How to Use Lists in Python: append, remove, for, len | كيف تستخدم القوائم في بايثون؟',
  lg_en='You keep a whole café order in one list. You read an item by its position, add one, remove one, replace one, and show them all with for. Then you read two real error messages, fix them, and solve a small challenge with max( ) and sum( ).',
  lg_ar='تحفظ طلبية مقهى كاملة في قائمة واحدة. تقرأ العنصر بموضعه، وتضيف عنصرًا وتحذف آخر وتستبدل ثالثًا، ثم تعرضها كلها بالكلمة for. بعدها تقرأ رسالتي خطأ حقيقيتين وتصلحهما، وتحلّ تحديًا صغيرًا بالدالتين max وsum.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'What a list is', 'ما هي القائمة'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'Positions start at 0, then for', 'المواضع تبدأ من 0 ثم for'), (8, 'Add, replace, check, remove', 'أضف واستبدل وتحقّق واحذف'), (12, 'Fix an IndexError', 'أصلح خطأ الموضع'), (15, 'Remove an item safely', 'احذف عنصرًا بأمان'), (17, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your solution to the challenge 👇 What is in your list?', pin_ar='شاركنا حلك للتحدي 👇 وماذا في قائمتك؟',
  src='Listes et IndexError : https://pythonbeginnerhelp.pages.dev/errors/keyerror-vs-indexerror-in-python-explained/ · https://lectures.scientific-python.org/intro/language/control_flow.html')
D['py07'] = dict(
  title='How to use dictionaries in Python', hook=['HOW TO USE', 'DICTIONARIES', 'IN PYTHON?'], accent='DICTIONARIES', ar='كيف تستخدم القواميس في بايثون؟', en='ONE NAME. ONE VALUE. ONE MENU.', prev='How to use lists in Python',
  contenu="clé et valeur, liste ou dictionnaire, ajouter et remplacer, items, in, calculer un total avec une liste et un dictionnaire, deux vraies KeyError (absent, puis majuscule), get, puis un défi avec sa solution.",
  steps=[(['A NAME', 'AND ITS VALUE.'], 'CURLY BRACKETS, THEN KEY: VALUE.', 'القاموس يربط كل اسم بقيمة.', 'Using a list and forgetting the order.', 'استعمال قائمة ثم نسيان ترتيبها.', 22.4),
         (['ASK A NAME,', 'GET A PRICE.'], 'THE NAME GOES BETWEEN THE BRACKETS.', 'أعطه الاسم، فيعطيك السعر.', 'Asking for a position, like in a list.', 'طلب القيمة بالموضع كما في القائمة.', 37.4),
         (['NEW KEY: ADDED.', 'KNOWN: REPLACED.'], 'THE SAME LINE DOES BOTH.', 'المفتاح الجديد يُضاف، والموجود تتغيّر قيمته.', 'Replacing a price without noticing.', 'استبدال سعر دون انتباه.', 54.4),
         (['READ IT ALL', 'WITH ITEMS( ).'], 'THE NAME AND THE PRICE TOGETHER.', 'الدالة items تعطي الاسم مع السعر.', 'Forgetting the second variable.', 'نسيان المتغيّر الثاني في الحلقة.', 69.4),
         (['NOT SURE?', 'USE GET( ).'], 'NO CRASH: YOU CHOOSE THE ANSWER.', 'الدالة get لا توقف البرنامج.', 'Typing "latte" when the key is "Latte".', 'كتابة الاسم بحرف صغير بدل الحرف الكبير.', 99.4),
         (['YOUR TURN:', 'ADD A JUICE.'], 'THEN SHOW THE WHOLE MENU.', 'دورك الآن: أضف عصيرًا واعرض القائمة.', 'Writing the menu again from zero.', 'كتابة القائمة من جديد.', 118)],
  rows=[('I can link a name to a value', 'أربط اسمًا بقيمة'), ('I can read, add and change', 'أقرأ القيم وأضيفها وأغيّرها'), ('I can choose: list or dictionary', 'أختار بين القائمة والقاموس'), ('I can read everything with items( )', 'أقرأ كل شيء بالدالة items'), ('I can fix a KeyError', 'أصلح خطأ المفتاح')],
  tt='How to use dictionaries in Python 🐍', cap_en='Give a name, get a price. Learn dictionaries in 6 steps, then build a small menu. Save it and try it on your computer.', cap_ar='أعطه اسمًا، فيعطيك سعرًا. تعلّم القواميس في ست خطوات، ثم ابنِ قائمة أسعار صغيرة. احفظها وجرّبها على حاسوبك.',
  q_en='List or dictionary: which one do you use more? 👇', q_ar='أيهما تستعمل أكثر: القائمة أم القاموس؟ 👇',
  sh_title='How to Use Dictionaries in Python | كيف تستخدم القواميس في بايثون؟', sh_en='Give a name, get a value:', sh_ar='أعطه اسمًا تحصل على قيمة:',
  sh=[('A dictionary links a key to a value.', 'القاموس يربط كل مفتاح بقيمة.'), ('Ask with the name, not with a position.', 'اطلب القيمة بالاسم لا بالموضع.'), ('A new key is added. A known key is replaced.', 'المفتاح الجديد يُضاف، والموجود تتغيّر قيمته.'), ('items( ) reads the names and the values.', 'الدالة items تقرأ الأسماء والقيم معًا.'), ('get( ) answers instead of crashing.', 'الدالة get تعطي جوابًا بدل أن يتوقف البرنامج.')],
  lg_title='How to Use Dictionaries in Python: keys, items, get | كيف تستخدم القواميس في بايثون؟',
  lg_en='You build a café menu where each drink has its price. You read a price by its name, add a drink, change a price, and calculate an order with a list and a dictionary. Then you meet two real KeyErrors, fix them, and solve a small challenge.',
  lg_ar='تبني قائمة مقهى لكل مشروب فيها سعر. تقرأ السعر بالاسم، وتضيف مشروبًا، وتغيّر سعرًا، وتحسب طلبية باستعمال قائمة وقاموس. ثم يظهر لك خطآن حقيقيان في المفاتيح فتصلحهما، وتحلّ تحديًا صغيرًا.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'A key and its value', 'المفتاح وقيمته'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'How to write a dictionary', 'كيف تكتب قاموسًا'), (6, 'List or dictionary?', 'القائمة أم القاموس؟'), (7, 'Add and replace', 'أضف واستبدل'), (8, 'items( ) and in', 'الدالة items والكلمة in'), (10, 'Calculate an order', 'احسب طلبية'), (11, 'Fix a KeyError', 'أصلح خطأ المفتاح'), (14, 'The capital letter trap', 'فخ الحرف الكبير'), (15, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your menu 👇 What did you add to it?', pin_ar='شاركنا قائمتك 👇 وماذا أضفت إليها؟',
  src='KeyError et get : https://realpython.com/python-keyerror/ · https://pythonbeginnerhelp.pages.dev/errors/keyerror-vs-indexerror-in-python-explained/ · https://www.freecodecamp.org/news/python-dictionary-data-structure-explained/')
D['py08'] = dict(
  title='How to write your own functions', hook=['HOW TO WRITE', 'YOUR OWN', 'FUNCTIONS?'], accent='FUNCTIONS?', ar='كيف تكتب دوالك الخاصة؟', en='WRITE IT ONCE. USE IT EVERYWHERE.', prev='How to use dictionaries in Python',
  contenu="def, les valeurs données à la fonction, l'appel, return, la valeur par défaut, le total de n'importe quelle commande en une ligne, le piège None (return oublié), une vraie TypeError corrigée, puis un défi avec sa solution.",
  steps=[(['NAME YOUR CODE', 'WITH DEF.'], 'WRITE IT ONCE, KEEP IT READY.', 'الكلمة def تعطي اسمًا لعدة أسطر.', 'Copying the same lines everywhere.', 'نسخ الأسطر نفسها في كل مكان.', 20.4),
         (['CALL IT', 'BY ITS NAME.'], '"SARA" GOES INTO THE VARIABLE NAME.', 'استدعها باسمها كلما احتجت إليها.', 'Writing def and never calling it.', 'كتابة الدالة دون استدعائها.', 35.4),
         (['RETURN GIVES', 'THE RESULT.'], 'THEN YOUR PROGRAM CAN USE IT.', 'الكلمة return تعيد النتيجة إلى برنامجك.', 'Thinking print and return are the same.', 'الظن أن print وreturn متشابهتان.', 51.4),
         (['ADD A', 'DEFAULT VALUE.'], '1 IF YOU SAY NOTHING.', 'القيمة الافتراضية تُستعمل إن لم تحدّد شيئًا.', 'Typing 1 again in every call.', 'كتابة العدد 1 في كل استدعاء.', 67.4),
         (['IT SHOWS None?', 'ADD RETURN.'], 'IT CALCULATES, BUT GIVES NOTHING BACK.', 'ظهور None يعني أن return ناقصة.', 'Looking for the bug in the calculation.', 'البحث عن الخطأ في الحساب.', 82.4),
         (['YOUR TURN:', 'ADD A TIP.'], 'THE TIP IS 1 BY DEFAULT.', 'دورك الآن: اكتب دالة تضيف الإكرامية.', 'Forgetting return, again.', 'نسيان return مرة أخرى.', 115)],
  rows=[('I can write a function with def', 'أكتب دالة بالكلمة def'), ('I can give it values', 'أعطيها قيمًا'), ('I can get a result with return', 'أحصل على نتيجة بالكلمة return'), ('I can choose a default value', 'أختار قيمة افتراضية'), ('I know why a function gives None', 'أعرف لماذا تظهر None')],
  tt='How to write your own functions in Python 🐍', cap_en='Write it once, use it everywhere. Learn def and return in 6 steps, then write a function that adds a tip. Save it and try it on your computer.', cap_ar='اكتبها مرة واحدة واستعملها في كل مكان. تعلّم def وreturn في ست خطوات، ثم اكتب دالة تضيف الإكرامية. احفظها وجرّبها على حاسوبك.',
  q_en='What would your first function do? 👇', q_ar='ماذا ستفعل أول دالة تكتبها؟ 👇',
  sh_title='How to Write Your Own Functions in Python | كيف تكتب دوالك الخاصة؟', sh_en='Write it once, use it everywhere:', sh_ar='اكتبها مرة واحدة واستعملها في كل مكان:',
  sh=[('def gives a name to a few lines.', 'الكلمة def تعطي اسمًا لعدة أسطر.'), ('Call it by its name, as many times as you want.', 'استدعها باسمها كلما أردت.'), ('return gives the result back to your program.', 'الكلمة return تعيد النتيجة إلى برنامجك.'), ('A default value is used when you say nothing.', 'القيمة الافتراضية تُستعمل إن لم تحدّد شيئًا.'), ('It shows None? The return is missing.', 'تظهر None؟ الكلمة return ناقصة.')],
  lg_title='How to Write Your Own Functions in Python: def and return | كيف تكتب دوالك الخاصة؟',
  lg_en='You write a function that calculates the total of any order in one line. You learn def, how to give values to a function, how return sends the result back, and how a default value works. Then you find out why a function can give None, fix a real TypeError, and solve a small challenge.',
  lg_ar='تكتب دالة تحسب مجموع أي طلبية في سطر واحد. تتعلّم الكلمة def، وكيف تعطي الدالة قيمًا، وكيف تعيد return النتيجة، وكيف تعمل القيمة الافتراضية. ثم تعرف لماذا قد تظهر None، وتصلح خطأ حقيقيًا، وتحلّ تحديًا صغيرًا.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'A small machine with a name', 'آلة صغيرة لها اسم'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'def, values, call', 'التعريف والقيم والاستدعاء'), (7, 'return and a default value', 'الكلمة return والقيمة الافتراضية'), (9, 'The total of any order', 'مجموع أي طلبية'), (11, 'Why it shows None', 'لماذا تظهر None'), (14, 'Fix a TypeError', 'أصلح خطأ القيمة الناقصة'), (16, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your function 👇 What does it do?', pin_ar='شاركنا دالتك 👇 وماذا تفعل؟',
  src='return ou print, None : https://realpython.com/lessons/returning-vs-printing · https://runestone.academy/ns/books/published/fopp/Functions/Printvsreturn.html')
D['py09'] = dict(
  title='How to handle errors without crashing', hook=['HOW TO HANDLE', 'ERRORS WITHOUT', 'CRASHING?'], accent='ERRORS', ar='كيف تتعامل مع الأخطاء دون أن يتوقف برنامجك؟', en='WITH TRY AND EXCEPT.', prev='How to write your own functions',
  contenu="try et except, ce que Python saute quand une ligne échoue, redemander avec while True et break, le piège de except sans nom (il cache nos propres fautes), une vraie NameError révélée, puis un défi avec sa solution (KeyError).",
  steps=[(['ONE ANSWER', 'CAN CRASH IT.'], 'THE USER TYPES "TWO", AND IT STOPS.', 'إجابة خاطئة واحدة قد توقف البرنامج.', 'Thinking users always type well.', 'الظن أن المستخدم يكتب دائمًا كما نريد.', 20.4),
         (['TRY THE', 'RISKY LINE.'], 'PUT IT UNDER TRY, WITH 4 SPACES.', 'ضع السطر الذي قد يفشل تحت try.', 'Putting the whole program under try.', 'وضع البرنامج كله تحت try.', 36.4),
         (['EXCEPT SAYS', 'WHAT TO DO.'], 'NO RED MESSAGE, A CLEAR SENTENCE.', 'الكلمة except تحدّد ما يحدث عند الخطأ.', 'A message that explains nothing.', 'رسالة لا تشرح شيئًا.', 52.4),
         (['ASK AGAIN', 'UNTIL IT IS RIGHT.'], 'BREAK LEAVES THE LOOP.', 'أعد السؤال، ثم تخرج break من الحلقة.', 'Forgetting break: it asks forever.', 'نسيان break فيتكرر السؤال بلا نهاية.', 74.4),
         (['NAME THE', 'ERROR.'], 'EXCEPT ALONE HIDES YOUR OWN MISTAKES.', 'اذكر اسم الخطأ حتى لا تخفي أخطاءك.', 'Writing except without a name.', 'كتابة except دون اسم الخطأ.', 91.4),
         (['YOUR TURN:', 'SAY SORRY.'], 'THE DRINK IS NOT ON THE MENU.', 'دورك الآن: اعتذر إذا كان المشروب غير متوفر.', 'Catching ValueError. Here it is KeyError.', 'التقاط ValueError والخطأ هنا KeyError.', 111)],
  rows=[('I can protect a line with try', 'أحمي سطرًا بالكلمة try'), ('I can answer an error with except', 'أتعامل مع الخطأ بالكلمة except'), ('I can ask again until it is right', 'أعيد السؤال حتى تصح الإجابة'), ('I can leave a loop with break', 'أخرج من الحلقة بالكلمة break'), ('I always name the error I expect', 'أذكر دائمًا اسم الخطأ المتوقع')],
  tt='How to handle errors without crashing in Python 🐍', cap_en='One wrong answer should not stop your program. Learn try and except in 6 steps, then answer politely when a drink is missing. Save it and try it on your computer.', cap_ar='لا يجب أن توقف إجابة خاطئة برنامجك. تعلّم try وexcept في ست خطوات، ثم أجب بلطف عندما يكون المشروب غير متوفر. احفظها وجرّبها على حاسوبك.',
  q_en='Which error do you see most often? 👇', q_ar='ما الخطأ الذي يظهر لك أكثر من غيره؟ 👇',
  sh_title='How to Handle Errors Without Crashing in Python | كيف تتعامل مع الأخطاء في بايثون؟', sh_en='Errors happen. Be ready:', sh_ar='الأخطاء تحدث، فكن مستعدًا:',
  sh=[('Put the risky line under try.', 'ضع السطر الذي قد يفشل تحت الكلمة try.'), ('except says what to do if it goes wrong.', 'الكلمة except تحدّد ما يحدث عند الخطأ.'), ('while True asks again. break leaves the loop.', 'الجملة while True تعيد السؤال، وتخرج break من الحلقة.'), ('Always name the error, like ValueError.', 'اذكر دائمًا اسم الخطأ، مثل ValueError.'), ('except alone hides your own mistakes.', 'الكلمة except وحدها تخفي أخطاءك أنت.')],
  lg_title='How to Handle Errors Without Crashing in Python: try, except | كيف تتعامل مع الأخطاء في بايثون؟',
  lg_en='The user types "two" instead of 2, and your program stays polite. You protect the risky line with try, answer with except, and ask again until the answer is right. Then you meet a dangerous trap: an except without a name that hides your own mistakes. You fix it and solve a small challenge.',
  lg_ar='يكتب المستخدم كلمة بدل العدد 2، ويبقى برنامجك لطيفًا. تحمي السطر الذي قد يفشل بالكلمة try، وتجيب بالكلمة except، وتعيد السؤال حتى تصح الإجابة. ثم تكتشف فخًا خطيرًا: كتابة except دون اسم تخفي أخطاءك أنت. تصلحه وتحلّ تحديًا صغيرًا.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'Why the program stops', 'لماذا يتوقف البرنامج'), (3, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (6, 'What Python skips', 'ما الذي يتجاوزه بايثون'), (7, 'One error, by its name', 'خطأ واحد باسمه'), (9, 'Ask again until it is right', 'أعد السؤال حتى تصح الإجابة'), (11, 'The trap: except alone', 'الفخ: كتابة except وحدها'), (14, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='Share your solution to the challenge 👇 Which error did you catch?', pin_ar='شاركنا حلك للتحدي 👇 وما الخطأ الذي التقطته؟',
  src='except sans nom, attraper la bonne erreur : https://peps.python.org/pep-0760/ · https://realpython.com/python-exceptions/ · https://www.30secondsofcode.org/python/s/bare-except/')
D['py10'] = dict(
  title='How to save data to a file', hook=['HOW TO SAVE', 'DATA', 'TO A FILE?'], accent='DATA', ar='كيف تحفظ البيانات في ملف؟', en='IN PYTHON, WITH OPEN( ).', prev='How to handle errors without crashing',
  contenu="pourquoi une variable disparaît, with open, écrire avec \"w\", aller à la ligne avec \\n, lire, ajouter avec \"a\", le piège de \"w\" qui efface tout, une vraie FileNotFoundError corrigée, puis un défi avec sa solution.",
  steps=[(['VARIABLES GO.', 'FILES STAY.'], 'WHEN THE PROGRAM ENDS, ONLY THE FILE IS LEFT.', 'المتغيّرات تختفي، أما الملف فيبقى.', 'Thinking a variable is saved.', 'الظن أن المتغيّر يبقى محفوظًا.', 20.4),
         (['"w" WRITES', 'IN THE FILE.'], 'IT CREATES THE FILE FOR YOU.', 'الحرف "w" ينشئ الملف ويكتب فيه.', 'Forgetting \\\\n: the words stick together.', 'نسيان رمز السطر الجديد فتلتصق الكلمات.', 36.4),
         (['READ IT WITH', 'READ( ).'], 'OPEN IT WITHOUT "w".', 'الدالة read تقرأ محتوى الملف كله.', 'A spelling mistake in the file name.', 'خطأ إملائي في اسم الملف.', 51.4),
         (['"a" ADDS', 'AT THE END.'], 'THE OLD LINES ARE STILL THERE.', 'الحرف "a" يضيف سطرًا في آخر الملف.', 'Using "w" to add one more line.', 'استعمال الحرف "w" لإضافة سطر.', 67.4),
         (['CAREFUL:', '"w" ERASES.'], 'THE OLD CONTENT IS GONE.', 'انتبه: الحرف "w" يمحو المحتوى القديم.', 'Opening your only copy with "w".', 'فتح نسختك الوحيدة بالحرف "w".', 84.4),
         (['YOUR TURN:', 'COUNT THE SALES.'], 'EACH RUN ADDS ONE.', 'دورك الآن: أضف عملية بيع عند كل تشغيل.', 'Running it once. Run it twice.', 'تشغيله مرة واحدة بدل مرتين.', 105)],
  rows=[('I can create a file with "w"', 'أنشئ ملفًا وأكتب فيه'), ('I can read a file', 'أقرأ محتوى ملف'), ('I can add a line with "a"', 'أضيف سطرًا في آخر الملف'), ('I know that "w" erases first', 'أعرف متى يُمحى المحتوى القديم'), ('I can fix a FileNotFoundError', 'أصلح خطأ الملف غير الموجود')],
  tt='How to save data to a file in Python 🐍', cap_en='When a program ends, its variables disappear. Learn to save data to a file in 6 steps, then count your sales. Save it and try it on your computer.', cap_ar='عندما ينتهي البرنامج تختفي متغيّراته. تعلّم حفظ البيانات في ملف في ست خطوات، ثم احسب مبيعاتك. احفظها وجرّبها على حاسوبك.',
  q_en='What would you save in a file? 👇', q_ar='ماذا ستحفظ في ملف؟ 👇',
  sh_title='How to Save Data to a File in Python | كيف تحفظ البيانات في ملف؟', sh_en='Keep your data after the program ends:', sh_ar='احتفظ ببياناتك بعد انتهاء البرنامج:',
  sh=[('Variables disappear. A file stays.', 'المتغيّرات تختفي، أما الملف فيبقى.'), ('"w" creates the file and writes in it.', 'الحرف "w" ينشئ الملف ويكتب فيه.'), ('Without "w", you read the file.', 'دون "w" تقرأ محتوى الملف.'), ('"a" adds a line at the end.', 'الحرف "a" يضيف سطرًا في آخر الملف.'), ('Careful: "w" erases the old content.', 'انتبه: الحرف "w" يمحو المحتوى القديم.')],
  lg_title='How to Save Data to a File in Python: open, write, read | كيف تحفظ البيانات في ملف؟',
  lg_en='You save a café receipt in a text file, read it again, and add a line at the end. You see why "w" can erase everything, read a real FileNotFoundError, fix it, and solve a small challenge: a program that remembers each sale.',
  lg_ar='تحفظ إيصال مقهى في ملف نصي، ثم تقرؤه من جديد وتضيف سطرًا في آخره. ترى كيف قد يمحو الحرف "w" كل شيء، وتقرأ خطأ حقيقيًا وتصلحه، وتحلّ تحديًا صغيرًا: برنامج يتذكر كل عملية بيع.',
  extra_en='Note: this video uses Python 3.15, which opens text files in UTF-8 by default. With an older version on Windows, add encoding="utf-8" inside open( ) if you write Arabic text.', extra_ar='ملاحظة: يستعمل هذا الفيديو بايثون 3.15 الذي يفتح الملفات النصية بترميز UTF-8 تلقائيًا. مع إصدار أقدم على ويندوز، أضف encoding="utf-8" داخل الدالة open إذا كتبت نصًا عربيًا.',
  ch=[(0, 'Why use a file', 'لماذا نستعمل ملفًا'), (1, 'What you will build', 'ما ستبنيه'), (3, 'Guess, then run it', 'خمّن ثم شغّله'), (6, 'open( ), "w" and with', 'الدالة open والحرف "w"'), (8, 'Go to a new line', 'الانتقال إلى سطر جديد'), (9, 'Read a file', 'اقرأ ملفًا'), (11, 'Add with "a"', 'الإضافة بالحرف "a"'), (12, 'The trap: "w" erases', 'الفخ: الحرف "w" يمحو'), (13, 'Fix a FileNotFoundError', 'أصلح خطأ الملف غير الموجود'), (16, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='How many sales did you save? 👇 Share your result.', pin_ar='كم عملية بيع حفظت؟ 👇 شاركنا النتيجة.',
  src='UTF-8 par défaut depuis Python 3.15 : https://docs.python.org/3/whatsnew/3.15.html · https://realpython.com/python315-utf8-default/\nModes "w" et "a", with open : https://dev.to/menocode/how-to-work-with-files-in-python-read-write-append-2c9i · https://www.kdnuggets.com/?p=205312')
D['py11'] = dict(
  title='How to use Python libraries', hook=['HOW TO USE', 'PYTHON', 'LIBRARIES?'], accent='LIBRARIES?', ar='كيف تستخدم مكتبات بايثون؟', en='CODE THAT IS ALREADY WRITTEN.', prev='How to save data to a file',
  contenu="import, bibliothèque.outil, from … import, son propre fichier comme bibliothèque, environnement virtuel puis pip (vraie installation de cowsay 6.1), une vraie ModuleNotFoundError corrigée, le piège du fichier nommé random.py, puis un défi avec sa solution.",
  steps=[(['IMPORT A', 'LIBRARY.'], 'CODE THAT IS ALREADY WRITTEN.', 'المكتبة كود مكتوب مسبقًا وجاهز لك.', 'Writing everything yourself.', 'كتابة كل شيء بنفسك من الصفر.', 20.4),
         (['LIBRARY,', 'DOT, TOOL.'], 'RANDINT IS A TOOL OF RANDOM.', 'اسم المكتبة، ثم نقطة، ثم الأداة.', 'Forgetting the name before the dot.', 'نسيان اسم المكتبة قبل النقطة.', 35.4),
         (['YOUR OWN FILE', 'WORKS TOO.'], 'SAME FOLDER, WITHOUT .py', 'يمكن أن يكون ملفك أنت مكتبة أيضًا.', 'Copying your functions into every file.', 'نسخ دوالك في كل ملف.', 51.4),
         (['MORE TOOLS', 'WITH PIP.'], 'CREATE AN ENVIRONMENT FIRST.', 'أنشئ بيئة افتراضية ثم ثبّت المكتبة.', 'Installing without an environment.', 'التثبيت دون بيئة افتراضية.', 70.4),
         (['NEVER NAME IT', 'random.py'], 'PYTHON FINDS YOUR FILE, NOT THE LIBRARY.', 'لا تسمِّ ملفك أبدًا باسم مكتبة.', 'Naming your file like a library.', 'تسمية ملفك باسم مكتبة.', 88.4),
         (['YOUR TURN:', 'PICK A DRINK.'], 'LET PYTHON CHOOSE AT RANDOM.', 'دورك الآن: اختر مشروب اليوم عشوائيًا.', 'Thinking it is broken when it changes.', 'الظن أن تغيّر النتيجة خطأ.', 107)],
  rows=[('I can import a library', 'أستورد مكتبة'), ('I can take only one tool', 'أستورد أداة واحدة فقط'), ('I can use my own file as a library', 'أستعمل ملفي كمكتبة'), ('I can create an environment and use pip', 'أنشئ بيئة وأستعمل pip'), ('I can fix a ModuleNotFoundError', 'أصلح خطأ المكتبة غير الموجودة')],
  tt='How to use Python libraries 🐍', cap_en='Do not write it again: import it. Learn libraries in 6 steps, then let Python choose the drink of the day. Save it and try it on your computer.', cap_ar='لا تكتبه من جديد، بل استورده. تعلّم المكتبات في ست خطوات، ثم دع بايثون يختار مشروب اليوم. احفظها وجرّبها على حاسوبك.',
  q_en='Which Python library do you want to try first? 👇', q_ar='ما أول مكتبة بايثون تريد تجربتها؟ 👇',
  sh_title='How to Use Python Libraries: import and pip | كيف تستخدم مكتبات بايثون؟', sh_en='Do not write it again, import it:', sh_ar='لا تكتبه من جديد، بل استورده:',
  sh=[('import loads code that is already written.', 'الكلمة import تجلب كودًا مكتوبًا مسبقًا.'), ('Library, dot, tool: random.randint(1, 6).', 'اسم المكتبة، ثم نقطة، ثم الأداة.'), ('Your own file can be a library too.', 'يمكن أن يكون ملفك أنت مكتبة أيضًا.'), ('For the others: create an environment, then use pip.', 'لبقية المكتبات: أنشئ بيئة افتراضية ثم استعمل pip.'), ('Never name your file like a library.', 'لا تسمِّ ملفك أبدًا باسم مكتبة.')],
  sh_extra_en='On Windows, activate the environment with .venv\\Scripts\\activate', sh_extra_ar='على ويندوز، فعّل البيئة بالأمر .venv\\Scripts\\activate',
  lg_title='How to Use Python Libraries: import, pip, venv | كيف تستخدم مكتبات بايثون؟',
  lg_en='You use code that other people wrote, and your own code too. You import a library that comes with Python, turn your own file into a library, then create an environment and install a library with pip. You fix a real ModuleNotFoundError, avoid a famous trap (a file named random.py), and solve a small challenge.',
  lg_ar='تستعمل كودًا كتبه غيرك، وكودك أنت أيضًا. تستورد مكتبة تأتي مع بايثون، وتحوّل ملفك إلى مكتبة، ثم تنشئ بيئة افتراضية وتثبّت مكتبة بالأداة pip. تصلح خطأ حقيقيًا، وتتجنب فخًا مشهورًا (ملف باسم random.py)، وتحلّ تحديًا صغيرًا.',
  extra_en='The commands\nCreate the environment: python -m venv .venv\nActivate it (Mac, Linux): source .venv/bin/activate\nActivate it (Windows): .venv\\Scripts\\activate\nInstall a library: python -m pip install cowsay\nOn Mac and Linux, if python is not found, type python3.', extra_ar='الأوامر\nإنشاء البيئة: python -m venv .venv\nتفعيلها على ماك ولينكس: source .venv/bin/activate\nتفعيلها على ويندوز: .venv\\Scripts\\activate\nتثبيت مكتبة: python -m pip install cowsay\nعلى ماك ولينكس، إذا لم يعمل الأمر python فاكتب python3.',
  ch=[(0, 'What you will build', 'ما ستبنيه'), (1, 'Three kinds of libraries', 'ثلاثة أنواع من المكتبات'), (2, 'Read the code, guess, run it', 'اقرأ الكود وخمّن ثم شغّله'), (5, 'Library, dot, tool', 'المكتبة ثم النقطة ثم الأداة'), (7, 'Your own file as a library', 'ملفك أنت كمكتبة'), (9, 'Create an environment', 'أنشئ بيئة افتراضية'), (10, 'Install with pip', 'التثبيت بالأداة pip'), (12, 'Fix a ModuleNotFoundError', 'أصلح خطأ المكتبة غير الموجودة'), (14, 'The random.py trap', 'فخ الملف random.py'), (15, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='What is your drink of the day? 👇 Run the program and share the result.', pin_ar='ما مشروب اليوم عندك؟ 👇 شغّل البرنامج وشاركنا النتيجة.',
  src='venv et pip : https://docs.python.org/3/installing/index.html · https://packaging.python.org/en/latest/specifications/externally-managed-environments/ · https://python.land/virtual-environments/installing-packages-with-pip\nFichier nommé comme une bibliothèque : https://docs.astral.sh/ruff/rules/stdlib-module-shadowing/\nSession pip : python/pip_session.py, vraie installation de cowsay 6.1 dans un environnement neuf.')
D['py12'] = dict(
  title='How to build a complete Python program', hook=['HOW TO BUILD', 'A COMPLETE', 'PYTHON PROGRAM?'], accent='PYTHON PROGRAM?', ar='كيف تبني برنامجًا كاملًا بلغة بايثون؟', en='A SMALL CAFÉ CHECKOUT, STEP BY STEP.', prev='How to use Python libraries',
  contenu="la caisse d'un petit café construite morceau par morceau : découper, une fonction par partie, tester chaque fonction seule, assembler, enregistrer le ticket, refuser un article inconnu, puis un défi avec sa solution (un jus et une remise). Il réunit les notions des onze leçons précédentes.",
  steps=[(['CUT IT', 'INTO PARTS.'], 'ONE PART, ONE FUNCTION.', 'قسّم البرنامج إلى أجزاء، ولكل جزء دالة.', 'Writing everything at once.', 'كتابة كل شيء دفعة واحدة.', 23.4),
         (['PART 1:', 'SHOW THE MENU.'], 'A DICTIONARY AND A LOOP.', 'الجزء الأول: اعرض القائمة.', 'Typing the prices in two places.', 'كتابة الأسعار في مكانين.', 39.4),
         (['PART 2:', 'TAKE THE ORDER.'], 'CHECK THE MENU BEFORE YOU ADD.', 'الجزء الثاني: خذ الطلبية وتحقّق من القائمة.', 'Trusting what the user types.', 'الثقة بكل ما يكتبه المستخدم.', 63.4),
         (['PART 3: MAKE', 'THE RECEIPT.'], 'ONE LINE FOR EACH ITEM, THEN THE TOTAL.', 'الجزء الثالث: اكتب الإيصال سطرًا بعد سطر.', 'Testing only at the very end.', 'تأجيل الاختبار إلى النهاية.', 80.4),
         (['CALL THEM ALL,', 'THEN SAVE.'], 'THE RECEIPT STAYS IN A FILE.', 'استدعِ الدوال كلها واحفظ الإيصال.', 'Forgetting to save the result.', 'نسيان حفظ النتيجة.', 97.4),
         (['YOUR TURN: A', 'JUICE, A DISCOUNT.'], 'MINUS 1 WHEN THE TOTAL IS 10 OR MORE.', 'دورك الآن: أضف عصيرًا وخصمًا.', 'Changing everything. Two edits are enough.', 'تغيير كل شيء، ويكفي تعديلان صغيران.', 115)],
  rows=[('I can cut a program into functions', 'أقسّم برنامجًا إلى دوال'), ('I can test each part alone', 'أختبر كل جزء وحده'), ('I can check what the user types', 'أتحقّق مما يكتبه المستخدم'), ('I can put all the parts together', 'أجمع كل الأجزاء معًا'), ('I can change my program safely', 'أعدّل برنامجي بأمان')],
  tt='How to build a complete Python program 🐍', cap_en='A small café checkout, built part by part: menu, order, receipt, file. 6 steps, then a challenge. Save it and try it on your computer.', cap_ar='صندوق مقهى صغير نبنيه جزءًا بعد جزء: القائمة والطلبية والإيصال والملف. ست خطوات ثم تحدٍّ. احفظها وجرّبها على حاسوبك.',
  q_en='What program do you want to build next? 👇', q_ar='ما البرنامج الذي تريد بناءه بعد هذا؟ 👇',
  sh_title='How to Build a Complete Python Program | كيف تبني برنامجًا كاملًا بلغة بايثون؟', sh_en='A small café checkout, part by part:', sh_ar='صندوق مقهى صغير، جزءًا بعد جزء:',
  sh=[('Cut the program into parts: one part, one function.', 'قسّم البرنامج إلى أجزاء، ولكل جزء دالة.'), ('Part 1 shows the menu, from a dictionary.', 'الجزء الأول يعرض القائمة من قاموس.'), ('Part 2 takes the order and refuses unknown items.', 'الجزء الثاني يأخذ الطلبية ويرفض العناصر المجهولة.'), ('Part 3 builds the receipt, line by line.', 'الجزء الثالث يكتب الإيصال سطرًا بعد سطر.'), ('Then call them all and save the receipt in a file.', 'ثم استدعِ الدوال كلها واحفظ الإيصال في ملف.')],
  lg_title='How to Build a Complete Python Program, Step by Step | كيف تبني برنامجًا كاملًا بلغة بايثون؟',
  lg_en='You build a small café checkout from zero: it shows the menu, takes an order, prints a receipt and saves it in a file. You cut the program into functions, test each one alone, put them together, and refuse unknown items. At the end, you add a new drink and a discount by yourself.',
  lg_ar='تبني صندوق مقهى صغيرًا من الصفر: يعرض القائمة، ويأخذ الطلبية، ويطبع الإيصال ثم يحفظه في ملف. تقسّم البرنامج إلى دوال، وتختبر كل دالة وحدها، ثم تجمعها، وترفض العناصر المجهولة. وفي النهاية تضيف بنفسك مشروبًا جديدًا وخصمًا.',
  ch=[(0, 'The finished program', 'البرنامج النهائي'), (1, 'Cut it into parts', 'قسّمه إلى أجزاء'), (2, 'Part 1: the menu, in columns', 'الجزء الأول: القائمة في أعمدة'), (5, 'Part 2: the order', 'الجزء الثاني: الطلبية'), (7, 'Test the order alone', 'اختبر الطلبية وحدها'), (8, 'Part 3: the receipt', 'الجزء الثالث: الإيصال'), (10, 'Part 4: put it together', 'الجزء الرابع: اجمع الأجزاء'), (11, 'Run the complete program', 'شغّل البرنامج كاملًا'), (13, 'When the item is unknown', 'عندما يكون العنصر مجهولًا'), (15, 'Your turn: the challenge', 'دورك: التحدي'), ('rec', 'What you can do now', 'ما أصبحت تجيده')],
  pin_en='You built a complete program 👏 What will you add to it? 👇', pin_ar='لقد بنيت برنامجًا كاملًا 👏 وماذا ستضيف إليه؟ 👇',
  src='Leçon de synthèse : aucune source nouvelle, elle reprend les notions des leçons précédentes (voir leurs textes).')

js = lambda s: "'" + s.replace("'", "\\'") + "'"
mm = lambda t: f'{int(t) // 60}:{int(t) % 60:02d}'
H = '#python #learntocode #coding #programming #تعلم_البرمجة'; HY = '#python #learnpython #learntocode #coding #programming #pythonforbeginners #تعلم_البرمجة'
BAR = '=' * 50; err = []
def carousel(k, d):
    st = '\n'.join(f"  {{ title: [{js(t[0])}, {js(t[1])}], en: {js(en)}, ar: {js(ar)}, mistake: [{js(m)}, {js(ma)}] }}," for t, en, ar, m, ma, _ in d['steps'])
    rows = ', '.join(f'[{js(a)}, {js(b)}]' for a, b in d['rows'])
    return f"""// TikTok carousel "{d['title']}" (8 images). Screens: {k}-short. Written by python/publish.py.
import path from 'path';
import {{ buildCarousel }} from '../../shared/carousel-dark.mjs';
const steps = [
{st}
];
buildCarousel({{ dir: path.dirname(new URL(import.meta.url).pathname), steps, flat: true, label: (s, i, n) => `PYTHON · STEP 0${{i + 1}} / 0${{n}}`,
  cover: {{ lines: [{', '.join(js(x) for x in d['hook'])}], accent: {js(d['accent'])}, ar: {js(d['ar'])}, en: {js(d['en'])}, swipe: '6 STEPS →' }},
  end: {{ style: 'button', title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', rows: [{rows}] }} }});
"""
def texts(k, d, T):
    L, S = T['long'], T['short']; ch = []; last = None
    for i, (n, en, ar) in enumerate(d['ch']):
        t = 0 if i == 0 else L['rec'] if n == 'rec' else L['at'][n]
        if last is not None and int(t) - int(last) < 10: err.append(f'{k}: the chapter before « {en} » ({mm(last)} to {mm(t)}) is shorter than 10 s')
        last = t; ch.append((mm(t), en, ar))
    end = L['end']; tot = L['total']
    if len(d['sh_title']) > 100 or len(d['lg_title']) > 100: err.append(f"{k}: title too long {len(d['sh_title'])} {len(d['lg_title'])}")
    ex = lambda q: ('\n' + d[q] + '\n') if q in d else ''
    desc_s = f"""DESCRIPTION (EN)
{d['sh_en']}
{chr(10).join(f'{i + 1}. {a}' for i, (a, _) in enumerate(d['sh']))}
{ex('sh_extra_en').strip() + chr(10) if 'sh_extra_en' in d else ''}Follow for more design & code tutorials.

DESCRIPTION (AR)
{d['sh_ar']}
{chr(10).join(f'{i + 1}. {b}' for i, (_, b) in enumerate(d['sh']))}
{d['sh_extra_ar'] + chr(10) if 'sh_extra_ar' in d else ''}تابعني لمزيد من دروس التصميم والبرمجة."""
    desc_l = f"""DESCRIPTION (EN)
{d['lg_en']}

Chapters
{chr(10).join(f'{t} {en}' for t, en, _ in ch)}
{ex('extra_en')}
Type the code yourself: pause the video at each step. Python uses the spaces at the start of the lines, so keep them.
Python version in this video: 3.15.3
Follow for more design & code tutorials.

DESCRIPTION (AR)
{d['lg_ar']}

الفصول
{chr(10).join(f'{t} {ar}' for t, _, ar in ch)}
{ex('extra_ar')}
اكتب الكود بنفسك: أوقف الفيديو مؤقتًا عند كل خطوة. المسافات في بداية الأسطر مهمة في بايثون، فلا تحذفها.
إصدار بايثون في هذا الفيديو: 3.15.3
تابعني لمزيد من دروس التصميم والبرمجة."""
    for q in (desc_s, desc_l, d['sh_title'], d['lg_title']):
        if '<' in q or '>' in q: err.append(f'{k}: < or > in a YouTube text')
        if len(q) > 4900: err.append(f'{k}: description too long')
    if len(re.findall(r'#\S+', H)) != 5: err.append('hashtags')
    for v in [d['ar'], d['cap_ar'], d['q_ar'], d['pin_ar'], d['lg_ar'], *[b for _, b in d['sh']], *[c[2] for c in d['ch']], *[x for s in d['steps'] for x in (s[2], s[4])], *[r[1] for r in d['rows']]]:
        for sent in re.split(r'(?<=[.؟!])\s+', v):
            if re.match(r'[A-Za-z0-9"]', sent): err.append(f'{k}: Arabic starts with Latin « {sent} »')
        if re.search(r'[٠-٩]', v): err.append(f'{k}: Arabic digits {v}')
    return f"""{d['title']} (style logiciel sombre, format « leçon détaillée »)
Série : Python for beginners (Learn Design & Code) · Sans musique, effets sonores « papier et encre » (peu de sons, aucun bruit de clavier) · -14 LUFS
Accroche : « {' '.join(d['hook']).capitalize().replace('python', 'Python')} » / « {d['ar']} » (1re image = couverture)
Contenu : {d['contenu']}
Tous les résultats et messages d'erreur affichés viennent de Python 3.15.3 (codes exécutés). Seul le dossier du fichier est retiré des messages.
YouTube : mettre la vidéo longue dans la playlist « Python for beginners | بايثون للمبتدئين », après « {d['prev']} ».

{BAR}
1. CARROUSEL TIKTOK (mode Photo)
{BAR}
8 images 1080×1920, dans l'ordre Slide-01 à Slide-08. « SWIPE → / اسحب للمزيد » sur chaque image ; fin = récapitulatif + « Visit my profile ».
Tout le contenu tient dans la zone visible du mode Photo (x 70 à 760, y 350 à 1580).
Son : un son original sans musique (notre règle).
TikTok : 5 hashtags maximum (ci-dessous : 5).

TITRE
{d['tt']}

LÉGENDE (EN + AR)
{d['cap_en']}
{d['cap_ar']}

{H}

COMMENTAIRE À ÉPINGLER
{d['q_en']}
{d['q_ar']}

{BAR}
2. YOUTUBE SHORTS ({mm(S['total'])})
{BAR}

TITRE
{d['sh_title']}

{desc_s}

HASHTAGS
{HY}

{BAR}
3. VIDÉO LONGUE YOUTUBE ({mm(tot)})
{BAR}

TITRE
{d['lg_title']}

{desc_l}

TAGS / HASHTAGS
{HY}

ÉCRAN DE FIN (YouTube Studio > Contenu > la vidéo > Éditeur > Écran de fin)
De {mm(end)} à {mm(tot)} (8 s ; YouTube demande 5 à 20 s). Poser l'élément « Vidéo » ou « Playlist » sur le cadre « More lessons », en haut à droite.
Sans écran de fin, le cadre reste propre.

COMMENTAIRE À ÉPINGLER
{d['pin_en']}
{d['pin_ar']}

{BAR}
CODES DE LA LEÇON
{BAR}
Dossier « 4-Codes-Python » : les fichiers montrés dans la vidéo, l'erreur étudiée et la solution du défi.
Le code n'est pas collé dans la description : les espaces en début de ligne comptent en Python et peuvent se perdre, et YouTube refuse les signes < et >.

{BAR}
SOURCES (vérification, ne pas publier)
{BAR}
Recherche du 29 décembre 2026 (résumés de recherche, pages non lues en entier).
{d['src']}
Codes et sorties : python/code/{k[2:]}_*.py et python/outputs.json, exécutés sur Linux avec Python 3.15.3.
"""
if __name__ == '__main__':
    keys = sys.argv[2].split(',') if len(sys.argv) > 2 else list(D)
    for k in keys:
        T = json.load(open(f'{sys.argv[1]}/{k}.json'))['starts']; os.makedirs(f'{ROOT}/carousels/{k}', exist_ok=True)
        open(f'{ROOT}/carousels/{k}/carousel.mjs', 'w').write(carousel(k, D[k])); open(f'{ROOT}/carousels/{k}/Textes-publication.txt', 'w').write(texts(k, D[k], T))
    print('\n'.join(err) or 'all checks passed')

// TikTok carousel "How to design a sign-up form the right way" (7 images). Content: shared/signup-topic.js.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
import { STEPS_SU } from '../../shared/signup-topic.js';
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps: STEPS_SU, label: (s, i, n) => `STEP 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO DESIGN', 'A SIGN-UP', 'FORM?'], accent: ['SIGN-UP', 'FORM?'], ar: 'كيف تصمّم نموذج تسجيل بالطريقة الصحيحة؟', en: 'THE RIGHT WAY, IN 5 STEPS.', swipe: '5 STEPS →' },
  end: { title: ['BEFORE YOU', 'PUBLISH IT.'], ar: 'قبل نشر النموذج.', rows: [
    ['Only the fields you need today', 'الحقول التي تحتاجها اليوم فقط'], ['People can look around first', 'يمكن للزائر أن يتصفّح أولًا'], ['Password rules are visible', 'شروط كلمة المرور ظاهرة'], ['Errors explain, nothing is erased', 'الأخطاء واضحة ولا يُمحى أي شيء'], ['The button says what happens', 'الزر يقول ما سيحدث']] } });

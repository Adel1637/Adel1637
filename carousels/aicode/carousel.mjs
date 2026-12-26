// TikTok carousel "How to code with AI without getting lost" (7 images). Content: shared/aicode-topic.js.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
import { STEPS_AI } from '../../shared/aicode-topic.js';
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps: STEPS_AI, label: (s, i, n) => `HABIT 0${i + 1} / 0${n}`,
  cover: { lines: ['HOW TO CODE', 'WITH AI?'], accent: 'WITH AI?', size: 96, ar: 'كيف تبرمج بالذكاء الاصطناعي دون أن تضيع؟', en: 'WITHOUT GETTING LOST.', swipe: '5 HABITS →' },
  end: { title: ['BEFORE YOU', 'MOVE ON.'], ar: 'قبل أن تنتقل إلى المهمة التالية.', rows: [
    ['I asked for one thing at a time', 'طلبت مهمة واحدة في كل مرة'], ['I can explain this code', 'أستطيع شرح هذا الكود'], ['I tested the strange cases', 'اختبرت الحالات غير المتوقعة'], ['The last good version is saved', 'آخر نسخة سليمة محفوظة'], ['No password or key in the code', 'لا كلمة مرور ولا مفتاح في الكود']] } });

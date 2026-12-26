// TikTok carousel "UI in 2027: what's in, what's out" (9 images). Content: shared/ui2027-topic.js.
import path from 'path';
import { buildCarousel } from '../../shared/carousel-dark.mjs';
import { STEPS_27 } from '../../shared/ui2027-topic.js';
buildCarousel({ dir: path.dirname(new URL(import.meta.url).pathname), steps: STEPS_27, label: (s, i) => (s.io === 'IN' ? `IN ${i + 1} / 4` : `OUT ${i - 3} / 3`),
  cover: { lines: ['UI IN 2027:', 'WHAT’S IN,', 'WHAT’S OUT?'], accent: '2027', ar: 'الواجهات في 2027: ما الرائج وما المتراجع؟', en: '4 IDEAS IN, 3 OUT.', swipe: 'SWIPE →' },
  end: { title: ['UI IN 2027,', 'IN SHORT.'], ar: 'الواجهات في 2027 باختصار.', rows: [
    ['Agents that ask first', 'وكلاء ذكاء اصطناعي يستأذنون أولًا', 'IN'], ['Screens that adapt, stable menu', 'شاشات تتكيّف وقائمة ثابتة', 'IN'], ['Real components', 'مكوّنات حقيقية لا صور', 'IN'], ['Accessible from day one', 'تصميم يناسب الجميع منذ البداية', 'IN'],
    ['Glass everywhere', 'الزجاج في كل مكان', 'OUT'], ['AI on every button', 'ذكاء اصطناعي على كل زر', 'OUT'], ['The “made by AI” look', 'المواقع المتشابهة', 'OUT']] } });

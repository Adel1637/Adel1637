// Story 1080x1920 announcing the "The 5 best buttons" carousel. Reuses the carousel styles and slide-1 window fan.
// Content kept between y 280 and y 1600 (story safe zone: top bar and reply bar).
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const src = fs.readFileSync(path.join(here, 'carousel.html'), 'utf8');
const css = src.match(/<style>([\s\S]*?)<\/style>/)[1];
const s1 = src.match(/<div class="s" id="s1">[\s\S]*?(?=<div class="s" id="s2")/)[0];
const fan = s1.match(/<div style="position:absolute;top:960px;left:0;width:1080px;height:500px;overflow:hidden">[\s\S]*?z-index:4"><\/div><\/div>/)[0]
  .replace('top:960px', 'top:930px');
const html = `<div class="s" id="story">
<div style="position:absolute;top:290px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center">
 <span style="font:600 26px Mono;color:#0D99FF;border:2px solid #0D99FF;border-radius:30px;padding:10px 22px">NEW POST</span>
 <span class="ar" style="font-size:36px;color:#A8A8A8">منشور جديد</span></div>
<div class="h" style="position:absolute;top:400px;left:76px;font-size:140px;line-height:.96">THE 5<br>BEST<br><span style="color:#0D99FF">BUTTONS.</span></div>
<div class="ar" style="position:absolute;top:840px;right:80px;font-size:54px">أفضل 5 أنماط للأزرار.</div>
${fan}
<div style="position:absolute;top:1470px;left:80px;right:80px;text-align:center">
 <div style="font:700 46px Plex;color:#fff">Which one would you click?</div>
 <div class="ar" style="text-align:center;font-size:44px;margin-top:14px">أيّ زر ستضغط عليه؟</div>
 <div style="margin-top:34px;font:600 26px Mono;color:#A8A8A8">ALL 5 ON MY PROFILE ↗ &nbsp;·&nbsp; <span style="font-family:Ar;font-weight:700;font-size:30px">كلها في حسابي</span></div></div>
</div>`;
fs.writeFileSync(path.join(here, 'story.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('story ok');

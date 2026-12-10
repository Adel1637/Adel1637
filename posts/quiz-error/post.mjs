// YouTube Quiz post (Posts tab), English only: one 1:1 image (1080x1080), two fictional checkout screens A and B.
// A = vague error, B = clear error (cause + next step). Quiz text lives in Textes-publication.txt.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const NM = '../../node_modules/@fontsource';
const css = `
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2);font-weight:600}
@font-face{font-family:Plex;src:url(${NM}/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:Mono;src:url(${NM}/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2);font-weight:600}
*{box-sizing:border-box;margin:0;padding:0} body{background:#000}
.s{width:1080px;height:1080px;position:relative;overflow:hidden;background:#1B1B1B;color:#EDEDED;font-family:Plex}
.top{position:absolute;top:56px;left:64px;right:64px;display:flex;justify-content:space-between;font:600 24px Mono;color:#A8A8A8}
.h{position:absolute;top:118px;left:62px;font:700 74px/1 Plex;color:#fff;letter-spacing:-.5px}
.card{position:absolute;top:420px;width:452px;height:595px;background:#F4F5F7;border-radius:26px;box-shadow:0 30px 70px rgba(0,0,0,.5);padding:34px 32px;color:#1F2329}
.tag{position:absolute;top:-30px;left:32px;width:64px;height:64px;border-radius:32px;background:#2E2F35;border:3px solid #1B1B1B;color:#fff;font:700 34px Plex;display:flex;align-items:center;justify-content:center}
.ttl{font:700 30px Plex;margin-top:16px}
.lab{font:600 19px Plex;color:#6B7280;margin-top:22px}
.field{margin-top:10px;height:66px;border:2px solid #E5484D;border-radius:14px;background:#fff;display:flex;align-items:center;padding:0 18px;font:600 23px Mono;color:#1F2329;letter-spacing:1px}
.err{margin-top:14px;display:flex;gap:12px;align-items:flex-start;color:#C62F35;font:600 23px/1.3 Plex}
.err i{flex:none;width:28px;height:28px;border-radius:14px;background:#E5484D;color:#fff;font:700 19px Plex;font-style:normal;display:flex;align-items:center;justify-content:center;margin-top:1px}
.btn{position:absolute;left:32px;right:32px;bottom:34px;height:74px;border-radius:16px;background:#2563EB;color:#fff;font:600 26px Plex;display:flex;align-items:center;justify-content:center}
`;
const card = (x, tag, msg) => `<div class="card" style="left:${x}px"><div class="tag">${tag}</div>
<div class="ttl">Payment</div>
<div class="lab">Card number</div><div class="field" style="border-color:#D5D8DE">•••• •••• •••• 4821</div>
<div style="display:flex;gap:18px"><div style="flex:1"><div class="lab">Expiry</div><div class="field">08 / 24</div></div>
<div style="flex:1"><div class="lab">CVC</div><div class="field" style="border-color:#D5D8DE">•••</div></div></div>
<div class="err"><i>!</i><span>${msg}</span></div>
<div class="btn">Pay now</div></div>`;
const html = `<div class="s" id="post">
<div class="top"><span>LEARN UI/UX · QUIZ</span><span>AG STUDIO</span></div>
<div class="h">WHICH <span style="color:#0D99FF">ERROR MESSAGE</span><br>WOULD YOU<br>UNDERSTAND?</div>
${card(64, 'A', 'Something went wrong.<br>Please try again.')}
${card(564, 'B', 'This card has expired.<br>Update the date or use<br>another card.')}
</div>`;
// one 1:1 image per quiz answer (YouTube puts quiz images on the answers): the card alone, scaled up
const one = (id, tag, msg) => `<div class="s" id="${id}"><div style="position:absolute;left:0;top:0;width:452px;height:595px;transform:translate(${(1080 - 452 * 1.62) / 2}px,${(1080 - 595 * 1.62) / 2 + 14}px) scale(1.62);transform-origin:0 0">${card(0, tag, msg).replace('left:0px', 'left:0px;top:0')}</div></div>`;
const answers = one('ansA', 'A', 'Something went wrong.<br>Please try again.') + one('ansB', 'B', 'This card has expired.<br>Update the date or use<br>another card.');
fs.writeFileSync(path.join(here, 'answers.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${answers}</body></html>`);
fs.writeFileSync(path.join(here, 'post.html'), `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
console.log('post ok');

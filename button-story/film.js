// TikTok story (10 s, 9:16) pointing to the published carousel "How to design a button the right way".
// Frame 0 = the cover question; a stack of the carousel's own slides, a swipe gesture, "Full post on my profile".
// Safe zones: nothing important in the top 260 px (progress bar, avatar) or the bottom 300 px (reply bar).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
const K = makeKinetic(M);
const { W, H, E, TAU } = M;
const { F, C, ez, spr, txt, maskUp, fit, rr } = K;
const X0 = 80, XC = W - 80, CW = XC - X0;

const HITS = [[0, 'open', 'thud', { pitch: 'A1' }], [0, 'open', 'whoosh', { len: 0.35 }], [0.1, 'pill', 'pop', { pitch: 'D5' }],
  [0.2, 'card', 'pop', { pitch: 'E5' }], [0.5, 'card', 'pop', { pitch: 'A5' }], [0.8, 'card', 'pop', { pitch: 'B5' }],
  [3.8, 'swipe', 'whoosh', { len: 0.45 }], [6.0, 'steps', 'tick'], [9.2, 'swipe', 'whoosh', { len: 0.45 }], [15.2, 'cta', 'bell', { pitch: 'D6' }]];

function lineAccent(ctx, s, x, y, size, accent) {
  const i = s.indexOf(accent);
  if (i < 0) { txt(ctx, s, x, y, size, { color: '#FFFFFF' }); return; }
  ctx.font = `700 ${size}px ${F.title}`; const pre = s.slice(0, i), w0 = ctx.measureText(pre).width;
  txt(ctx, pre, x, y, size, { color: '#FFFFFF' }); txt(ctx, accent, x + w0, y, size, { color: C.sel });
}
function card(ctx, im, cx, cy, s, rot, a = 1) {
  if (!im || a <= 0) return;
  const w = 1080 * s, h = 1920 * s;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, -w / 2, -h / 2, w, h, 26, '#1B1B1B'); ctx.restore();
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.clip(); ctx.drawImage(im, -w / 2, -h / 2, w, h);
  ctx.restore();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); rr(ctx, -w / 2, -h / 2, w, h, 26, 'rgba(0,0,0,0)', '#3A3B42', 2); ctx.restore();
}

M.film({
  fonts: [`700 100px ${F.title}`, `600 40px ${F.mono}`, `700 60px ${F.ar}`],
  images: { s2: 'assets/Slide-02.png', s3: 'assets/Slide-03.png', s4: 'assets/Slide-04.png' },
  hits: HITS, shutter: 0.6, samples: 8,
  async init() { await document.fonts.load(`700 60px ${F.ar}`, 'كيف تصمّم زرًّا').catch(() => {}); },
  draw(ctx, v, t, IMG) {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    // glow behind the stack
    const g = ctx.createRadialGradient(540, 1225, 0, 540, 1225, 560); g.addColorStop(0, 'rgba(13,153,255,0.22)'); g.addColorStop(1, 'rgba(13,153,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 700, W, 1100);
    // header: NEW POST pill + Arabic
    txt(ctx, 'LEARN UI/UX', X0, 290, 26, { w: 600, color: C.sub, family: F.mono }); txt(ctx, 'AG STUDIO', XC, 290, 26, { w: 600, color: C.sub, family: F.mono, align: 'right' });
    const pk = 1 + 0.08 * (1 - Math.min(1, spr(v, 0.1))) * Math.sin(v * 6);
    ctx.save(); ctx.translate(X0, 330); ctx.scale(pk, pk); ctx.font = `600 30px ${F.mono}`; const pw = ctx.measureText('NEW POST').width + 56; rr(ctx, 0, 0, pw, 60, 30, C.sel); txt(ctx, 'NEW POST', pw / 2, 41, 30, { w: 600, color: '#FFFFFF', family: F.mono, align: 'center' }); ctx.restore();
    txt(ctx, 'منشور جديد', XC, 372, 40, { family: F.ar, align: 'right', rtl: true, color: '#FFFFFF' });
    // the question (already on frame 0)
    const L = ['HOW TO DESIGN', 'A BUTTON', 'THE RIGHT WAY?'], k = 1 + 0.02 * (1 - ez(v, 0, 1.2, E.outCubic));
    const size = Math.min(...L.map((l) => fit(ctx, l, 108, CW / 1.02)));
    ctx.save(); ctx.translate(X0, 470); ctx.scale(k, k); L.forEach((l, i) => lineAccent(ctx, l, -4, size * 0.86 + i * size * 0.96, size, 'BUTTON')); ctx.restore();
    const ya = 470 + size * 0.86 + 2 * size * 0.96 + 92;
    txt(ctx, 'كيف تصمّم زرًّا بالطريقة الصحيحة؟', XC, ya, fit(ctx, 'كيف تصمّم زرًّا بالطريقة الصحيحة؟', 58, CW, 700, F.ar), { family: F.ar, align: 'right', rtl: true });
    // stack of the carousel's slides, then two swipes (top card leaves to the left)
    const cy = 1252, s = 0.325 + 0.03 * ez(v, 1.0, 7.0, E.inOutCubic);
    const sw1 = ez(v, 3.6, 4.8, E.inOutCubic), sw2 = ez(v, 9.0, 10.2, E.inOutCubic);
    const order = [['s4', 2], ['s3', 1], ['s2', 0]];
    order.forEach(([key, d]) => {
      const inn = 0.8 + 0.2 * Math.min(1, spr(v, 0.2 + (2 - d) * 0.3, { stiffness: 170, damping: 16 }));
      const lvl = d - sw1 - sw2;              // 0 = on top
      const gone = key === 's2' ? sw1 : key === 's3' ? sw2 : 0;
      const pos = Math.max(0, lvl);
      const cx = 540 + pos * 70 - gone * 980, rot = (pos * 5 - gone * 18) * Math.PI / 180, yy = cy + (1 - inn) * 400 + pos * 10;
      card(ctx, IMG[key], cx, yy, s * (1 - pos * 0.06), rot, (1 - gone) * (pos > 0.5 ? 0.85 : 1));
    });
    // swipe gesture: a finger dot moving right -> left over the stack
    [[3.2, 4.8], [8.6, 10.2]].forEach(([a, b]) => { const p = ez(v, a, b, E.inOutCubic), on = v > a && v < b + 0.3; if (!on) return; const fx = 760 - p * 440, fy = 1330; ctx.save(); ctx.globalAlpha = Math.min(1, (v - a) * 3) * (1 - ez(v, b, b + 0.3)); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(fx, fy, 30, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(fx, fy, 46, 0, TAU); ctx.stroke(); ctx.restore(); });
    // "9 steps" line under the stack
    ctx.save(); ctx.globalAlpha = 1 - ez(v, 14.6, 15.2); maskUp(ctx, '8 STEPS, WITH THE MISTAKE TO AVOID.', 540, 1640, 30, ez(v, 6.0, 6.8), { w: 600, family: F.mono, color: C.ink, align: 'center' }); ctx.restore();
    // CTA (bottom stays above the reply bar)
    const ck = ez(v, 15.0, 15.8, E.outCubic);
    if (ck > 0) {
      ctx.save(); ctx.globalAlpha = ck; const pulse = 1 + 0.03 * Math.sin((v - 15) * 3);
      ctx.translate(540, 1606); ctx.scale(pulse, pulse);
      rr(ctx, -440, -6, 880, 118, 28, '#FFFFFF');
      txt(ctx, 'Full post on my profile →', 0, 44, 38, { color: '#111827', align: 'center' });
      txt(ctx, 'المنشور كاملًا على حسابي', 0, 92, 34, { family: F.ar, align: 'center', rtl: true, color: '#1D4ED8' });
      ctx.restore();
    }
  },
});

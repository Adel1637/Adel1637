// Last page of the videos, chosen by Adel on 29 Dec 2026 ("B", improved): the blue wipe shrinks into a Follow button that
// is shown as a design (canvas, selection, cursor) and as code, then the cursor clicks it.
// Used by shared/kinetic-film.js when cfg.end === 'button'. The older films keep the plain blue page (and its length).
// LONG: 17 beats = 8 s, because a YouTube end screen needs 5 to 20 s; the frame on the right is the place of its video element.
import { BRAND } from './brand.js';
export function makeEndPage(M, K, { LONG, topline }) {
  const { W, H, E, clamp } = M, { F, C, ez, spr, txt, maskUp, measure, fit, rr } = K;
  const mixN = (a, b, p) => a + (b - a) * p, mix4 = (a, b, p) => a.map((x, i) => mixN(x, b[i], p));
  const LEN = LONG ? 17 : 12, CLICK = LONG ? 6.6 : 5.6, LINE = '#3A3B42', TAG = '#93C5FD', STR = '#86EFAC';
  const X0 = LONG ? 110 : 80, XR = LONG ? 960 : 1000, WIN = LONG ? [110, 524, 850, 356] : [80, 926, 920, 404];
  const BAR = LONG ? 54 : 60, CODE = LONG ? 86 : 96, BW = LONG ? 400 : 470, BH = LONG ? 112 : 128;
  const canvasH = WIN[3] - BAR - CODE, BTN = [WIN[0] + (WIN[2] - BW) / 2, WIN[1] + BAR + (canvasH - BH) / 2, BW, BH];
  const FR = [1040, 176, 770, 433];
  const hits = [[CLICK, 'follow click', 'click']];

  function selection(ctx, v, x, y, w, h, at) {
    const p = ez(v, at, at + 0.7); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = C.sel; ctx.lineWidth = 3; const g = (1 - p) * 26; ctx.strokeRect(x - g, y - g, w + 2 * g, h + 2 * g); ctx.restore();
    [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(([cx, cy], i) => { const q = spr(v, at + 0.25 + i * 0.08); if (q <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(q, q); rr(ctx, -9, -9, 18, 18, 3, '#FFFFFF', C.sel, 3); ctx.restore(); });
    const s = spr(v, at + 0.6), label = `${Math.round(w)} × ${Math.round(h)}`; if (s <= 0) return;
    ctx.save(); ctx.translate(x + w / 2, y + h + 32); ctx.scale(s, s); const tw = measure(ctx, label, 22, 600) + 24; rr(ctx, -tw / 2, -17, tw, 34, 7, C.sel); txt(ctx, label, 0, 8, 22, { w: 600, color: '#FFFFFF', align: 'center' }); ctx.restore();
  }
  function title(ctx, v) {
    const o = { color: '#FFFFFF' }, b = { color: C.sel };
    if (!LONG) {
      const s = 196; maskUp(ctx, 'Keep it', X0 - 8, 412, s, ez(v, 0.9, 1.9), o);
      const w = measure(ctx, 'simple.', s); maskUp(ctx, 'simple.', X0 + 14, 640, s, ez(v, 1.1, 2.1), b); selection(ctx, v, X0, 640 - s * 0.80, w + 26, s * 1.08, 2);
      maskUp(ctx, 'اجعلها بسيطة.', XR, 846, 104, ez(v, 1.4, 2.4), { family: F.ar, align: 'right', rtl: true, color: '#FFFFFF' });
    } else {
      const s = fit(ctx, 'Keep it simple.', 140, 822), a = measure(ctx, 'Keep it ', s), w = measure(ctx, 'simple.', s);
      maskUp(ctx, 'Keep it', X0 - 5, 286, s, ez(v, 0.9, 1.9), o); maskUp(ctx, 'simple.', X0 + a, 286, s, ez(v, 1.1, 2.1), b); selection(ctx, v, X0 + a - 13, 286 - s * 0.82, w + 26, s * 1.12, 2);
      maskUp(ctx, 'اجعلها بسيطة.', XR, 464, 84, ez(v, 1.4, 2.4), { family: F.ar, align: 'right', rtl: true, color: '#FFFFFF' });
    }
  }
  function code(ctx, v, x, y, size) {   // <button>Follow</button>, then the class of the clicked state
    const on = v >= CLICK + 0.35, n = Math.floor(clamp((v - 1.7) / 1.8) * 40), W1 = size * 0.6;
    const parts = on ? [['<', C.sub], ['button', TAG], [' class', '#FDE68A'], ['=', C.sub], ['"on"', STR], ['>', C.sub], ['Following', '#FFFFFF'], ['</', C.sub], ['button', TAG], ['>', C.sub]]
      : [['<', C.sub], ['button', TAG], ['>', C.sub], ['Follow', '#FFFFFF'], ['</', C.sub], ['button', TAG], ['>', C.sub]];
    let k = 0; const max = on ? 99 : n;
    parts.forEach(([s, c]) => { const q = s.slice(0, Math.max(0, max - k)); if (q) txt(ctx, q, x + k * W1, y, size, { w: 600, family: F.mono, color: c }); k += s.length; });
  }
  function windowBox(ctx, v) {
    const [x, y, w, h] = WIN; ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.clip();
    ctx.fillStyle = '#202125'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#26272C'; ctx.fillRect(x, y + BAR, w, canvasH);
    ctx.fillStyle = '#3B3C44'; for (let i = 17; i < w; i += 34) for (let j = 17; j < canvasH; j += 34) { ctx.beginPath(); ctx.arc(x + i, y + BAR + j, 2, 0, 7); ctx.fill(); }
    ctx.restore(); ctx.fillStyle = LINE; ctx.fillRect(x, y + BAR - 1, w, 2); ctx.fillRect(x, y + h - CODE, w, 2); rr(ctx, x, y, w, h, 20, null, LINE, 2);
    [0, 1, 2].forEach((i) => { ctx.fillStyle = '#55565F'; ctx.beginPath(); ctx.arc(x + 30 + i * 24, y + BAR / 2, 7, 0, 7); ctx.fill(); });
    txt(ctx, 'follow-button', x + 112, y + BAR / 2 + 8, 24, { w: 600, family: F.mono, color: '#D5D6DB' });
    code(ctx, v, x + 34, y + h - CODE / 2 + 12, LONG ? 32 : 35);
  }
  function button(ctx, v) {
    const p = ez(v, 0, 1.5, E.inOutCubic), r = mix4([0, 0, W, H], BTN, p), dn = v < CLICK ? 0 : Math.max(0, 1 - (v - CLICK) / 0.35), on = v >= CLICK + 0.35;
    const hover = ez(v, CLICK - 0.7, CLICK - 0.3), rad = mixN(0, 26, p), k = 1 - 0.05 * Math.sin(Math.PI * clamp((v - CLICK) / 0.7));
    const q = clamp((v - CLICK - 0.1) / 1.4);
    if (q > 0 && q < 1) { const g = 54 * E.outCubic(q); ctx.save(); ctx.globalAlpha = (1 - q) * 0.9; rr(ctx, r[0] - g, r[1] - g, r[2] + 2 * g, r[3] + 2 * g, rad + g, null, C.sel, 5); ctx.restore(); }
    ctx.save(); ctx.translate(r[0] + r[2] / 2, r[1] + r[3] / 2); ctx.scale(k, k);
    rr(ctx, -r[2] / 2, -r[3] / 2, r[2], r[3], rad, p < 1 ? C.endBlue : on ? C.green : hover > 0 || dn ? '#2BA8FF' : C.sel);
    const size = LONG ? 58 : 66;
    if (!on) maskUp(ctx, 'Follow', 0, size * 0.35, size, ez(v, 1.2, 2.0), { align: 'center', color: '#FFFFFF' });
    else {
      const s = size * 0.88, a = spr(v, CLICK + 0.35), tw = measure(ctx, 'Following', s), x = -(tw + s * 1.25) / 2; txt(ctx, 'Following', x, s * 0.35, s, { color: '#FFFFFF' });
      ctx.save(); ctx.translate(x + tw + s * 0.8, 0); ctx.scale(a, a); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = s * 0.15; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.02); ctx.lineTo(-s * 0.07, s * 0.25); ctx.lineTo(s * 0.34, -s * 0.24); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  function pointer(ctx, v) {
    const p = ez(v, CLICK - 2.4, CLICK - 0.3, E.inOutCubic); if (p <= 0) return;
    const tx = BTN[0] + BW * 0.83, ty = BTN[1] + BH * 0.62, sx = W + 60, sy = WIN[1] + WIN[3] + (LONG ? 60 : 240), away = ez(v, CLICK + 1, CLICK + 2.2, E.inOutCubic);
    const px = BTN[0] + BW + 46, py = WIN[1] + BAR + (LONG ? 58 : 74);   // parked beside the button, clear of the code
    const x = mixN(mixN(sx, tx, p), px, away), y = mixN(mixN(sy, ty, p) - Math.sin(Math.PI * p) * 90, py, away), s = 1.45 * (1 - 0.12 * Math.sin(Math.PI * clamp((v - CLICK + 0.15) / 0.5)));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    const tw = measure(ctx, 'You', 22, 700) + 24; rr(ctx, 30, 48, tw, 36, 9, '#FFFFFF'); ctx.shadowColor = 'transparent'; txt(ctx, 'You', 42, 74, 22, { color: '#1A1A1B' }); ctx.restore();
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); K.cursor(ctx, 0, 0); ctx.restore();
  }
  function frame(ctx, v) {   // long only: covered by the YouTube end-screen element, still clean without it
    const p = ez(v, 1.2, 2.2), [x, y, w, h] = FR; if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 30); rr(ctx, x, y, w, h, 20, '#222327', LINE, 2);
    const cx = x + w / 2, cy = y + h / 2 - 56; ctx.fillStyle = C.sel; ctx.beginPath(); ctx.arc(cx, cy, 48, 0, 7); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(cx - 14, cy - 22); ctx.lineTo(cx + 24, cy); ctx.lineTo(cx - 14, cy + 22); ctx.closePath(); ctx.fill();
    txt(ctx, 'More lessons', cx, cy + 108, 40, { align: 'center', color: '#FFFFFF' }); txt(ctx, 'المزيد من الدروس', cx, cy + 168, 38, { align: 'center', rtl: true, family: F.ar, color: '#C9CAD1' }); ctx.restore();
  }
  function follow(ctx, v) {
    const ar = `تابعني لمزيد من ${BRAND.topicAr}`, oa = { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' };
    if (LONG) {
      maskUp(ctx, 'Follow for more', 1040, 706, 66, ez(v, 2.2, 3.1), { color: '#FFFFFF' }); maskUp(ctx, BRAND.topic, 1040, 782, 66, ez(v, 2.4, 3.3), { color: '#FFFFFF' });
      maskUp(ctx, ar, 1810, 866, fit(ctx, ar, 52, 770, 700, F.ar), ez(v, 2.8, 3.7), oa);
    } else {
      const en = `Follow for more ${BRAND.topic}`; maskUp(ctx, en, X0, 1430, fit(ctx, en, 60, 920), ez(v, 2.2, 3.1), { color: '#FFFFFF' });
      maskUp(ctx, ar, XR, 1514, fit(ctx, ar, 56, 920, 700, F.ar), ez(v, 2.6, 3.5), oa);
    }
  }
  function draw(ctx, v) {
    ctx.fillStyle = '#1A1A1B'; ctx.fillRect(0, 0, W, H); topline(ctx); title(ctx, v); if (LONG) frame(ctx, v); windowBox(ctx, v); follow(ctx, v); button(ctx, v); pointer(ctx, v);
  }
  return { LEN, hits, draw };
}

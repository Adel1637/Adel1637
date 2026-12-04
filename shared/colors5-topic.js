// "How to pick a color combo" — 5 combinations, each on a fictional app screen, with its 60-30-10 palette and a
// contrast check computed from the hex values (WCAG 2.x formula). Facts checked online on 4 Dec 2026:
// navy + emerald for finance (whixframe), charcoal + electric blue for dark mode (colorspalete; shown on dark gray,
// never pure black), deep teal (WGSN/Coloro 2026 "Transformative Teal") on a soft white (Pantone 2026 "Cloud Dancer"),
// sage on an off-white for wellness (sejda), one blue + a gray scale as the safe default (gendesigns);
// 60-30-10 split, text contrast >= 4.5:1. Hex values are starting points, not standards.
export function makeColors5(M, K) {
  const { E } = M;
  const { F, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  const stage = (ctx) => rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
  const circle = (c, x, y, r, fill, stroke, lw = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
  const pillT = (c, s, x, y, bg, fg, size = 15) => { c.font = `700 ${size}px ${F.title}`; const w = c.measureText(s).width + size * 1.4, h = size * 1.9; rr(c, x, y, w, h, h / 2, bg); T(c, s, x + size * 0.7, y + h / 2 + size * 0.36, size, 700, fg); return w; };

  // ---------- WCAG contrast, computed from the hex values ----------
  const lum = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => v / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0); };
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const crS = (a, b) => cr(a, b).toFixed(1);

  // ---------- the five combos (60 / 30 / 10) ----------
  const CB = {
    navy: { sw: [['#F5F7FA', 'BACKGROUND'], ['#0A2342', 'MAIN'], ['#10B981', 'ACCENT']], fg: '#0A2342', name: 'Navy + emerald', tag: 'Navy for trust, emerald for what grows' },
    dark: { sw: [['#1F2024', 'BACKGROUND'], ['#2A2B30', 'SURFACE'], ['#3B82F6', 'ACCENT']], fg: '#EDEDF0', name: 'Dark gray + blue', tag: 'Dark gray layers, one bright blue', darkUI: true },
    teal: { sw: [['#F0EEE9', 'BACKGROUND'], ['#115E59', 'MAIN'], ['#99F6E4', 'ACCENT']], fg: '#134E4A', name: 'Teal + soft white', tag: 'Deep teal on a soft white' },
    sage: { sw: [['#F7F8F5', 'BACKGROUND'], ['#87A87A', 'SHAPES'], ['#2F4A3A', 'TEXT + BUTTONS']], fg: '#2F4A3A', name: 'Sage + off-white', tag: 'Sage for shapes, dark green for text' },
    blue: { sw: [['#FFFFFF', 'BACKGROUND'], ['#F3F4F6', 'GRAYS'], ['#2563EB', 'ACCENT']], fg: '#111827', name: 'One blue + grays', tag: 'Blue only on what you can tap' },
  };
  const KEYS = ['navy', 'dark', 'teal', 'sage', 'blue'];

  // ---------- app screens, drawn 440 units wide ----------
  const SCR = {};
  // finance — navy card, emerald for what grows, navy text on emerald
  SCR.navy = (c, v, o, H) => {
    const N = '#0A2342', G = '#10B981', dim = '#5B6478';
    c.fillStyle = '#F5F7FA'; c.fillRect(0, 0, 440, H);
    T(c, 'Good morning,', 28, 104, 19, 500, dim); T(c, 'Sam', 28, 140, 30, 700, N);
    circle(c, 392, 116, 24, N); T(c, 'S', 392, 124, 22, 700, '#FFFFFF', 'center');
    rr(c, 24, 170, 392, 218, 22, N);
    T(c, 'Total balance', 48, 214, 17, 500, '#A9B8D0'); T(c, '$12,480.00', 48, 266, 40, 700, '#FFFFFF');
    pillT(c, '+ $320.00 this month', 48, 284, G, N, 15);
    const pts = [0.55, 0.62, 0.5, 0.66, 0.6, 0.74, 0.7, 0.86, 0.8, 0.95], p = o.still ? 1 : ez(v, 1.0, 2.6, E.inOutCubic);
    if (p > 0) {
      const x0 = 210, w = 182, y0 = 372, h = 70, n = pts.length - 1, upto = p * n;
      c.save(); c.beginPath(); c.rect(x0, y0 - h - 6, w * p + 4, h + 10); c.clip();
      c.beginPath(); pts.forEach((q, i) => { const x = x0 + (w * i) / n, y = y0 - q * h; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineTo(x0 + w, y0); c.lineTo(x0, y0); c.closePath(); c.fillStyle = 'rgba(16,185,129,0.16)'; c.fill();
      c.beginPath(); pts.forEach((q, i) => { const x = x0 + (w * i) / n, y = y0 - q * h; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.strokeStyle = G; c.lineWidth = 3.5; c.lineJoin = 'round'; c.stroke(); c.restore();
      const i0 = Math.min(n, Math.floor(upto)), f = upto - i0, q = i0 < n ? pts[i0] + (pts[i0 + 1] - pts[i0]) * f : pts[n];
      circle(c, x0 + (w * upto) / n, y0 - q * h, 6, G, '#0A2342', 3);
    }
    ['Send', 'Request', 'Top up'].forEach((s, i) => { const x = 24 + i * 136; rr(c, x, 410, 120, 92, 16, '#FFFFFF', '#E2E6EE', 1.5); circle(c, x + 60, 442, 16, '#E7ECF3'); c.save(); c.strokeStyle = N; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); if (i === 0) { c.moveTo(x + 53, 449); c.lineTo(x + 67, 435); c.moveTo(x + 58, 435); c.lineTo(x + 67, 435); c.lineTo(x + 67, 444); } else if (i === 1) { c.moveTo(x + 67, 435); c.lineTo(x + 53, 449); c.moveTo(x + 53, 440); c.lineTo(x + 53, 449); c.lineTo(x + 62, 449); } else { c.moveTo(x + 60, 434); c.lineTo(x + 60, 450); c.moveTo(x + 52, 442); c.lineTo(x + 68, 442); } c.stroke(); c.restore(); T(c, s, x + 60, 486, 16, 600, N, 'center'); });
    T(c, 'Recent', 28, 552, 22, 700, N);
    [['Groceries', 'Today', '-$42.10', false], ['Salary', 'Monday', '+$2,400.00', true], ['Coffee', 'Monday', '-$4.50', false]].forEach(([a, b, amt, pos], i) => {
      const y = 572 + i * 78; rr(c, 24, y, 392, 68, 14, '#FFFFFF'); circle(c, 60, y + 34, 18, pos ? 'rgba(16,185,129,0.18)' : '#E7ECF3');
      T(c, a, 90, y + 30, 18, 600, N); T(c, b, 90, y + 52, 14, 500, dim);
      if (pos) { c.font = `700 15px ${F.title}`; const w = c.measureText(amt).width + 21; pillT(c, amt, 400 - w, y + 20, G, N, 15); } else T(c, amt, 400, y + 40, 17, 600, N, 'right');
    });
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 822, 392, 64, 16, G); c.restore(); T(c, 'Send money', 220, 861, 20, 700, o.btnWhite ? '#FFFFFF' : N, 'center');
  };
  // project tool, dark mode — dark gray layers, blue only for fills (progress, the + button)
  SCR.dark = (c, v, o, H) => {
    const blk = o.black, bg = blk ? '#000000' : '#1F2024', sf = blk ? '#000000' : '#2A2B30', A = '#3B82F6', tx = blk ? '#FFFFFF' : '#EDEDF0', dim = '#A3A3AC';
    c.fillStyle = bg; c.fillRect(0, 0, 440, H);
    T(c, 'Projects', 28, 124, 30, 700, tx); T(c, '3 active', 28, 154, 17, 500, dim);
    circle(c, 392, 116, 22, blk ? '#111111' : '#34353B'); T(c, 'S', 392, 124, 20, 700, tx, 'center');
    rr(c, 24, 180, 392, 52, 12, sf, blk ? '#1A1A1A' : null, 1.5); circle(c, 52, 204, 8, null, '#8A8B93', 2.2); c.save(); c.strokeStyle = '#8A8B93'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(58, 210); c.lineTo(64, 216); c.stroke(); c.restore(); T(c, 'Search projects', 76, 213, 17, 500, '#8A8B93');
    ['All', 'Active', 'Done'].forEach((s, i) => T(c, s, 28 + [0, 62, 148][i], 278, 17, 600, i === 0 ? tx : dim)); rr(c, 28, 290, 26, 3, 1.5, A); rr(c, 24, 296, 392, 1, 0, blk ? '#161616' : '#34353B');
    const g = o.still ? 1 : ez(v, 1.0, 2.6, E.outCubic);
    [['Website refresh', '12 of 18 tasks', 0.66], ['Mobile app', '5 of 20 tasks', 0.25], ['Brand guide', '9 of 10 tasks', 0.9]].forEach(([a, b, f], i) => {
      const y = 316 + i * 140; rr(c, 24, y, 392, 124, 18, sf, blk ? '#1C1C1C' : null, 1.5);
      T(c, a, 48, y + 44, 20, 600, tx); T(c, b, 48, y + 70, 15, 500, dim);
      rr(c, 48, y + 92, 344, 8, 4, blk ? '#151515' : '#3A3B42'); rr(c, 48, y + 92, Math.max(8, 344 * f * g), 8, 4, A);
      circle(c, 372, y + 40, 13, '#4A4B52', sf, 3); circle(c, 352, y + 40, 13, '#5B5C63', sf, 3);
    });
    const pr = o.press || 0; circle(c, 370, 860 + pr * 2, 32 - pr * 2, A); c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(370, 848); c.lineTo(370, 872); c.moveTo(358, 860); c.lineTo(382, 860); c.stroke(); c.restore();
  };
  // trips — a deep teal card on a soft white, mint for the small highlight
  SCR.teal = (c, v, o, H) => {
    const all = o.tealAll, TL = '#115E59', MINT = '#99F6E4', ink = all ? '#FFFFFF' : '#134E4A', dim = all ? '#A7D3CE' : '#52605E';
    c.fillStyle = all ? TL : '#F0EEE9'; c.fillRect(0, 0, 440, H);
    T(c, 'Your trips', 28, 124, 30, 700, ink); T(c, '1 upcoming', 28, 154, 17, 500, dim);
    circle(c, 392, 116, 22, all ? '#0F4F4B' : '#DDEBE8'); T(c, 'S', 392, 124, 20, 700, all ? '#FFFFFF' : TL, 'center');
    c.save(); c.beginPath(); c.roundRect(24, 180, 392, 290, 22); c.clip(); c.fillStyle = all ? '#0F4F4B' : TL; c.fillRect(24, 180, 392, 290);
    const dr = Math.sin(v * 0.6) * 6;
    c.fillStyle = 'rgba(20,184,166,0.28)'; c.beginPath(); c.moveTo(24, 470); c.lineTo(24, 404); c.quadraticCurveTo(130 + dr, 350, 250, 396); c.quadraticCurveTo(340, 430, 416, 380); c.lineTo(416, 470); c.fill();
    c.fillStyle = 'rgba(8,47,44,0.55)'; c.beginPath(); c.moveTo(24, 470); c.lineTo(24, 440); c.quadraticCurveTo(170, 392 - dr, 300, 432); c.quadraticCurveTo(370, 452, 416, 428); c.lineTo(416, 470); c.fill();
    c.restore();
    const cp = o.still ? 1 : sp(v, 1.6); if (cp > 0) { c.save(); c.globalAlpha *= cp; pillT(c, 'Confirmed', 48, 204, MINT, TL, 15); c.restore(); }
    T(c, 'Cabin by the lake', 48, 292, 28, 700, '#FFFFFF'); T(c, 'Fri 12 – Sun 14 · 2 guests', 48, 324, 17, 500, '#CCE7E4');
    T(c, 'Plan', 28, 516, 22, 700, ink);
    [['12', 'Train to the coast', 'Fri · 08:20'], ['12', 'Check-in', 'Fri · 15:00'], ['13', 'Lake walk', 'Sat · 10:00']].forEach(([d, a, b], i) => {
      const y = 536 + i * 84; rr(c, 24, y, 392, 72, 16, all ? '#0F4F4B' : '#FFFFFF'); rr(c, 40, y + 12, 48, 48, 12, all ? '#134E4A' : '#DDEBE8'); T(c, d, 64, y + 43, 19, 700, all ? '#FFFFFF' : TL, 'center');
      T(c, a, 104, y + 32, 18, 600, ink); T(c, b, 104, y + 54, 14, 500, dim);
    });
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 822, 392, 64, 16, all ? '#0B3F3C' : TL); c.restore(); T(c, 'View booking', 220, 861, 20, 700, '#FFFFFF', 'center');
  };
  // sleep — sage for shapes (bars, icons), dark green for text and the button
  SCR.sage = (c, v, o, H) => {
    const S = '#87A87A', D = '#2F4A3A', st = o.sageText, tx = st ? S : D, dim = st ? '#A9BBA2' : '#5E6F63';
    c.fillStyle = '#F7F8F5'; c.fillRect(0, 0, 440, H);
    T(c, 'Sleep', 28, 124, 30, 700, tx); T(c, 'This week', 28, 154, 17, 500, dim);
    circle(c, 392, 116, 22, '#E6EEE2'); T(c, 'S', 392, 124, 20, 700, tx, 'center');
    rr(c, 24, 180, 392, 290, 22, '#FFFFFF', '#E4E8E1', 1.5);
    T(c, 'Last night', 48, 222, 17, 500, dim); T(c, '7 h 40 min', 48, 270, 38, 700, tx);
    const g = o.still ? 1 : ez(v, 1.0, 2.4, E.outCubic);
    [0.62, 0.75, 0.55, 0.8, 0.7, 0.85, 0.92].forEach((q, i) => { const x = 50 + i * 50, h = 120 * q * Math.min(1, Math.max(0, g * 1.6 - i * 0.09)); if (h > 1) rr(c, x, 430 - h, 32, h, 8, i === 6 ? D : S); T(c, 'MTWTFSS'[i], x + 16, 456, 14, 600, dim, 'center'); });
    [['Bedtime', '22:45', 24], ['Wake up', '06:30', 230]].forEach(([a, b, x]) => { rr(c, x, 490, 186, 112, 18, '#FFFFFF', '#E4E8E1', 1.5); circle(c, x + 30, 524, 14, S); circle(c, x + 36, 519, 11, '#FFFFFF'); T(c, a, x + 54, 530, 15, 600, dim); T(c, b, x + 22, 582, 28, 700, tx); });
    rr(c, 24, 622, 392, 100, 18, '#E6EEE2'); T(c, 'Wind down tonight', 48, 664, 19, 700, tx); T(c, 'A 10-minute breathing session.', 48, 694, 15, 500, st ? S : '#4A5E50');
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 822, 392, 64, 16, st ? S : D); c.restore(); T(c, 'Start wind-down', 220, 861, 20, 700, '#FFFFFF', 'center');
  };
  // tasks — white and grays; blue only on the button and the link (ai: blue + violet gradients everywhere)
  SCR.blue = (c, v, o, H) => {
    const B = '#2563EB', ink = '#111827', dim = '#6B7280', ai = o.ai;
    const grad = (x, y, w, h) => { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#7C3AED'); g.addColorStop(1, '#2563EB'); return g; };
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 440, H);
    if (ai) { const g = c.createRadialGradient(360, 90, 0, 360, 90, 260); g.addColorStop(0, 'rgba(124,58,237,0.28)'); g.addColorStop(1, 'rgba(124,58,237,0)'); c.fillStyle = g; c.fillRect(0, 0, 440, 400); }
    T(c, 'Today', 28, 124, 30, 700, ink); T(c, '6 tasks · 2 done', 28, 154, 17, 500, dim);
    circle(c, 392, 116, 22, ai ? grad(370, 94, 44, 44) : '#F3F4F6'); T(c, 'S', 392, 124, 20, 700, ai ? '#FFFFFF' : ink, 'center');
    let x = 24; [['All', true], ['Work'], ['Personal']].forEach(([s, on]) => { c.font = `600 16px ${F.title}`; const w = c.measureText(s).width + 32; rr(c, x, 180, w, 40, 20, on ? (ai ? grad(x, 180, w, 40) : ink) : (ai ? '#EDE9FE' : '#F3F4F6')); T(c, s, x + w / 2, 206, 16, 600, on ? '#FFFFFF' : (ai ? '#6D28D9' : '#374151'), 'center'); x += w + 10; });
    const chk = o.still ? 0 : ez(v, 4.0, 4.4);
    [['Review the new layout', false], ['Reply to the team', true], ['Send the invoice', o.still ? false : chk > 0.5], ['Book the meeting room', true], ['Update the roadmap', false], ['Plan next week', false]].forEach(([s, done], i) => {
      const y = 250 + i * 70; rr(c, 24, y + 66, 392, 1, 0, '#E5E7EB');
      if (done) { circle(c, 46, y + 33, 12, ai ? grad(34, y + 21, 24, 24) : '#9CA3AF'); c.save(); c.strokeStyle = '#FFFFFF'; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(40, y + 33); c.lineTo(44.5, y + 37.5); c.lineTo(52, y + 29); c.stroke(); c.restore(); }
      else circle(c, 46, y + 33, 12, null, ai ? '#A78BFA' : '#D1D5DB', 2);
      T(c, s, 72, y + 40, 18, 500, done ? '#9CA3AF' : ink); if (done) { c.font = `500 18px ${F.title}`; rr(c, 72, y + 33, c.measureText(s).width, 1.5, 0, '#9CA3AF'); }
    });
    T(c, '+ Add a subtask', 28, 702, 17, 600, ai ? '#7C3AED' : B);
    if (ai) { rr(c, 24, 730, 392, 64, 16, '#F5F3FF', '#DDD6FE', 1.5); circle(c, 56, 762, 14, grad(42, 748, 28, 28)); T(c, 'Smart suggestions', 82, 768, 17, 600, '#6D28D9'); }
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; if (ai) { c.shadowColor = 'rgba(124,58,237,0.5)'; c.shadowBlur = 24; } rr(c, 24, 822, 392, 64, 16, ai ? grad(24, 822, 392, 64) : B); c.restore(); T(c, 'Add task', 220, 861, 20, 700, '#FFFFFF', 'center');
  };

  // ---------- a phone with real proportions (≈1:2.1) ----------
  function phone(ctx, px, py, pw, draw, darkUI) {
    const ph = pw * 2.1, R = pw * 0.12, b = pw * 0.03;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b, u = sw / 440;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); ctx.translate(sx, sy); ctx.scale(u, u);
    draw(ctx, sh / u);
    rr(ctx, 160, 14, 120, 34, 17, '#121316'); T(ctx, '9:41', 34, 40, 20, 600, darkUI ? '#FFFFFF' : '#111827');
    ctx.restore();
  }
  const appPhone = (ctx, px, py, pw, key, v, o = {}) => phone(ctx, px, py, pw, (c, H) => SCR[key](c, v, o, H), CB[key].darkUI || o.tealAll);

  // ---------- the palette panel (right column, x 480..960) ----------
  function palette(ctx, v, key, o = {}) {
    const sw = o.sw || CB[key].sw, f = o.fast ? 0.45 : 1;
    T(ctx, 'PALETTE · 60-30-10', 480, 400, 18, 600, DIM, 'left', F.mono);
    sw.forEach(([col, role], i) => {
      const p = sp(v, (0.7 + i * 0.3) * f); if (p <= 0) return; const y = 420 + i * 122;
      ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(0, (1 - Math.min(1, p)) * 20);
      rr(ctx, 480, y, 480, 104, 18, '#26272C', LINE, 1.5); rr(ctx, 494, y + 14, 76, 76, 14, col, 'rgba(255,255,255,0.22)', 1.5);
      T(ctx, `${[60, 30, 10][i]}% · ${role}`, 592, y + 44, 17, 600, DIM, 'left', F.mono); T(ctx, col, 592, y + 82, 28, 700, '#FFFFFF', 'left', F.mono);
      ctx.restore();
    });
    const g = ez(v, 1.7 * f, 2.5 * f, E.outCubic);
    if (g > 0) {
      ctx.save(); ctx.beginPath(); ctx.roundRect(480, 792, 480 * g, 48, 12); ctx.clip();
      let x = 480; [0.6, 0.3, 0.1].forEach((q, i) => { ctx.fillStyle = sw[i][0]; ctx.fillRect(x, 792, 480 * q * g + 1, 48); x += 480 * q * g; });
      ctx.restore(); rr(ctx, 480, 792, 480 * g, 48, 12, 'rgba(0,0,0,0)', 'rgba(255,255,255,0.22)', 1.5);
      ctx.save(); ctx.globalAlpha = g; [['60%', 0.3], ['30%', 0.75], ['10%', 0.95]].forEach(([s, q]) => T(ctx, s, 480 + 480 * q * g, 868, 16, 600, DIM, 'center', F.mono)); ctx.restore();
    }
    const at = o.fast ? 1.2 : 2.6, q = sp(v, at); if (q <= 0) return;
    const P = o.pill || (() => { const pr = o.pair || [CB[key].fg, sw[0][0], 'TEXT ON BACKGROUND'], r = cr(pr[0], pr[1]); return { fg: pr[0], bg: pr[1], label: pr[2], value: `${r.toFixed(1)}:1 · ${r >= 4.5 ? 'PASSES AA' : 'FAILS AA'}`, good: r >= 4.5 }; })();
    ctx.save(); ctx.globalAlpha *= Math.min(1, q); ctx.translate(0, (1 - Math.min(1, q)) * 16);
    rr(ctx, 480, 896, 480, 92, 18, '#26272C', P.good ? 'rgba(48,164,108,0.6)' : 'rgba(229,72,77,0.7)', 2);
    rr(ctx, 494, 910, 64, 64, 12, P.bg, 'rgba(255,255,255,0.22)', 1.5); T(ctx, 'Aa', 526, 953, 26, 700, P.fg, 'center');
    T(ctx, P.label, 576, 932, 15, 600, DIM, 'left', F.mono); T(ctx, P.value, 576, 968, 23, 700, P.good ? '#86EFAC' : '#FCA5A5');
    ok(ctx, 924, 942, P.good, 1, 18);
    ctx.restore();
  }

  // ---------- 1 to 5: the combo on its screen ----------
  const V = {};
  const PH = [130, 372, 300];
  const SH = { navy: [[4.0, 'tap', 'click']], dark: [[4.0, 'tap', 'click']], teal: [[1.6, 'chip', 'pop', { pitch: 'B5' }], [4.0, 'tap', 'click']], sage: [[4.0, 'tap', 'click']], blue: [[4.0, 'check', 'tok', { pitch: 'A5' }]] };
  KEYS.forEach((key) => {
    V[key] = { draw(ctx, v) {
      stage(ctx);
      const pa = ez(v, 0.2, 0.9, E.outCubic), press = key === 'blue' ? 0 : ez(v, 4.0, 4.2) * (1 - ez(v, 4.2, 4.5));
      ctx.save(); ctx.globalAlpha = pa; ctx.translate(0, (1 - pa) * 40); appPhone(ctx, ...PH, key, v, { press }); ctx.restore();
      palette(ctx, v, key);
      tag(ctx, CB[key].tag, 540, 1062, 'rgba(15,23,42,0.92)', ez(v, 3.2, 3.8), 21);
    }, hits: [[0.2, 'phone', 'whoosh', { len: 0.4 }], [0.7, 'swatch', 'pop', { pitch: 'D5' }], [1.0, 'swatch', 'pop', { pitch: 'E5' }], [1.3, 'swatch', 'pop', { pitch: 'A5' }], [1.7, 'bar', 'tick'], [2.6, 'contrast', 'bell', { pitch: 'A5' }], [3.2, 'tag', 'tick'], ...SH[key]] };
  });

  // ---------- mistakes (long): bad state, then the fix ----------
  const FX = 8; // the bad state stays on screen ~3.7 s, then the fix
  const verdict = (ctx, bad, good, v, a = FX) => { const k = ez(v, a, a + 0.6); ctx.font = `600 23px ${F.title}`; const s = k < 0.5 ? bad : good, w = ctx.measureText(s).width + 48; rr(ctx, 540 - w / 2, 1030, w, 50, 25, 'rgba(15,17,21,0.94)'); T(ctx, s, 540, 1063, 23, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const mistake = (key, badO, badP, goodP, badT, goodT) => ({ draw(ctx, v) {
    stage(ctx); const k = ez(v, FX, FX + 0.6) > 0.5, pa = ez(v, 0.2, 0.9, E.outCubic);
    ctx.save(); ctx.globalAlpha = pa; ctx.translate(0, (1 - pa) * 40); appPhone(ctx, ...PH, key, v, k ? { still: true } : { ...badO, still: true }); ctx.restore();
    palette(ctx, v, key, { fast: true, ...(k ? goodP : badP) });
    ok(ctx, 418, 384, k, sp(v, k ? FX + 0.8 : 1.4), 22);
    verdict(ctx, badT, goodT, v);
  }, hits: [[0.2, 'phone', 'whoosh', { len: 0.4 }], [0.4, 'swatch', 'pop', { pitch: 'D5' }], [1.2, 'contrast', 'tick'], [1.4, 'bad', 'thud', { pitch: 'C3' }], [FX, 'fix', 'whoosh', { len: 0.5 }], [FX + 0.8, 'ok', 'pop', { pitch: 'A5' }]] });
  const G = '#10B981';
  V.navyMistake = mistake('navy', { btnWhite: true }, { pair: ['#FFFFFF', G, 'TEXT ON BUTTON'] }, { pair: ['#0A2342', G, 'TEXT ON BUTTON'] }, `White on emerald: ${crS('#FFFFFF', G)}:1, hard to read.`, `Navy on emerald: ${crS('#0A2342', G)}:1, easy to read.`);
  V.darkMistake = mistake('dark', { black: true }, { sw: [['#000000', 'BACKGROUND'], ['#000000', 'SURFACE'], ['#3B82F6', 'ACCENT']], pill: { fg: '#FFFFFF', bg: '#000000', label: 'BACKGROUND', value: 'PURE BLACK · TOO HARSH', good: false } }, { pill: { fg: '#EDEDF0', bg: '#1F2024', label: 'BACKGROUND', value: 'DARK GRAY · SOFTER', good: true } }, 'Pure black: harsh, and the cards disappear.', 'Dark gray: softer, and the cards stand out.');
  V.tealMistake = mistake('teal', { tealAll: true }, { sw: [['#115E59', 'BACKGROUND'], ['#0F4F4B', 'MAIN'], ['#99F6E4', 'ACCENT']], pill: { fg: '#99F6E4', bg: '#115E59', label: 'TEAL', value: '60% OF THE SCREEN', good: false } }, { pill: { fg: '#FFFFFF', bg: '#115E59', label: 'TEAL', value: '30%: CARD + BUTTON', good: true } }, 'Teal everywhere: nothing stands out.', 'Teal for the main card and the button.');
  V.sageMistake = mistake('sage', { sageText: true }, { sw: [['#F7F8F5', 'BACKGROUND'], ['#87A87A', 'SHAPES + TEXT'], ['#87A87A', 'BUTTONS']], pair: ['#87A87A', '#F7F8F5', 'TEXT ON BACKGROUND'] }, { pair: ['#2F4A3A', '#F7F8F5', 'TEXT ON BACKGROUND'] }, `Sage text: ${crS('#87A87A', '#F7F8F5')}:1, too light to read.`, `Dark green text: ${crS('#2F4A3A', '#F7F8F5')}:1. Sage for shapes.`);
  V.blueMistake = mistake('blue', { ai: true }, { sw: [['#FFFFFF', 'BACKGROUND'], ['#7C3AED', 'VIOLET'], ['#2563EB', 'BLUE']], pill: { fg: '#FFFFFF', bg: '#7C3AED', label: 'ACCENTS', value: 'BLUE + VIOLET', good: false } }, { pill: { fg: '#FFFFFF', bg: '#2563EB', label: 'ACCENT', value: 'ONE BLUE, FOR ACTIONS', good: true } }, 'Blue + violet everywhere: the “AI” look.', 'One blue, only on what you can tap.');

  // ---------- key CSS (long): the palette as variables ----------
  const CSS = {
    navy: [':root {', '  --bg:     #F5F7FA; /* 60% */', '  --main:   #0A2342; /* 30% */', '  --accent: #10B981; /* 10% */', '}', '.button {', '  background: var(--accent);', '  color: var(--main);', '}'],
    dark: [':root {', '  --bg:      #1F2024; /* not #000 */', '  --surface: #2A2B30;', '  --accent:  #3B82F6;', '}', '.card {', '  background: var(--surface);', '}'],
    teal: [':root {', '  --bg:     #F0EEE9;', '  --main:   #115E59;', '  --accent: #99F6E4;', '}', '.header, .button {', '  background: var(--main);', '  color: #FFFFFF;', '}'],
    sage: [':root {', '  --bg:    #F7F8F5;', '  --shape: #87A87A; /* no text */', '  --text:  #2F4A3A;', '}', 'body { color: var(--text); }', '.chart { fill: var(--shape); }'],
    blue: [':root {', '  --bg:       #FFFFFF;', '  --gray-100: #F3F4F6;', '  --gray-500: #6B7280;', '  --blue:     #2563EB; /* clickable */', '}', '.button { background: var(--blue); }'],
  };
  const tok = (l) => { const out = []; const re = /(\/\*.*?\*\/)|(#[0-9A-Fa-f]{6})|(--[a-z0-9-]+)|(^[.:][a-z, .:]+(?= \{)|^[a-z]+(?= \{)|^\}|[{}])/g; let i = 0, m; while ((m = re.exec(l))) { if (m.index > i) out.push([l.slice(i, m.index), '#EDEDF0']); out.push([m[0], m[1] ? '#7C7F88' : m[2] ? '#86EFAC' : m[3] ? '#F9C97A' : '#93C5FD']); i = m.index + m[0].length; } if (i < l.length) out.push([l.slice(i), '#EDEDF0']); return out; };
  KEYS.forEach((key) => {
    V[key + 'Code'] = { draw(ctx, v) {
      stage(ctx);
      const L = CSS[key], fs = Math.min(27, Math.floor(700 / (Math.max(...L.map((l) => l.length)) * 0.6)));
      rr(ctx, 120, 380, 840, 690, 18, '#161616', LINE, 1.5);
      ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(152 + i * 22, 414, 7, 0, TAU); ctx.fill(); });
      T(ctx, 'colors.css', 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
      const y0 = 380 + (690 - L.length * fs * 1.9) / 2 + fs;
      L.forEach((l, i) => {
        const p = ez(v, 0.3 + i * 0.22, 0.6 + i * 0.22); if (p <= 0 || !l) return;
        ctx.save(); ctx.globalAlpha = p; let x = 160; ctx.font = `600 ${fs}px ${F.mono}`;
        tok(l).forEach(([s2, col]) => { T(ctx, s2, x, y0 + i * fs * 1.9, fs, 600, col, 'left', F.mono); x += ctx.measureText(s2).width; });
        const hx = l.match(/#[0-9A-Fa-f]{6}/); if (hx && l.includes('--')) { const b = sp(v, 0.7 + i * 0.22); if (b > 0) { ctx.save(); ctx.translate(900, y0 + i * fs * 1.9 - fs * 0.35); ctx.scale(b, b); rr(ctx, -fs * 0.6, -fs * 0.6, fs * 1.2, fs * 1.2, 6, hx[0], 'rgba(255,255,255,0.3)', 1.5); ctx.restore(); } }
        ctx.restore();
      });
    }, hits: [[0.3, 'code', 'type'], [1.0, 'swatch', 'pop', { pitch: 'E5' }], [1.6, 'code', 'type'], [2.4, 'code', 'type']] };
  });

  // ---------- the five palettes as 60-30-10 bars (recap, cover) ----------
  function ladder(ctx, cx, cy, sc, v, anim = true) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -700);
    KEYS.forEach((key, i) => {
      const p = anim ? Math.min(1, spr(v, 0.2 + i * 0.25, { stiffness: 260, damping: 16 })) : 1; if (p <= 0) return;
      const y = 450 + i * 124, sw = CB[key].sw; ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * 40, 0);
      T(ctx, `0${i + 1}`, 140, y + 12, 24, 600, '#5B5B63', 'left', F.mono);
      ctx.save(); ctx.beginPath(); ctx.roundRect(200, y - 38, 440, 76, 14); ctx.clip(); let x = 200; [0.6, 0.3, 0.1].forEach((q, j) => { ctx.fillStyle = sw[j][0]; ctx.fillRect(x, y - 38, 440 * q + 1, 76); x += 440 * q; }); ctx.restore();
      rr(ctx, 200, y - 38, 440, 76, 14, 'rgba(0,0,0,0)', 'rgba(255,255,255,0.2)', 1.5);
      T(ctx, CB[key].name, 670, y + 9, 25, 600, '#EDEDF0');
      ctx.restore();
    });
    ctx.restore();
  }
  const recapVig = { draw(ctx, v) { stage(ctx); ladder(ctx, 540, 740, 1.08, v); }, hits: [[0, 'ladder', 'riser', { len: 0.9 }], [0.2, 'row', 'pop', { pitch: 'D5' }], [0.7, 'row', 'pop', { pitch: 'A5' }], [1.2, 'row', 'pop', { pitch: 'D6' }]] };

  // ---------- hook art: one phone, the same idea recolored (no list on frame 0) ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.5 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.2 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const CYC = ['navy', 'dark', 'teal', 'sage', 'blue'], SW0 = 1.4, SWD = 1.2;
  function heroArt(ctx, v, t, long) {
    const pw = long ? 380 : 620, ph = pw * 2.1, cx = long ? 1440 : 540, rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const top = (long ? (1080 - ph) / 2 : 900) + rise * 80;
    glow(ctx, cx, top + ph * 0.4, pw * 1.2, 0.85 + 0.1 * Math.sin(v * 1.1));
    const n = Math.max(0, Math.min(CYC.length - 1, Math.floor((v - SW0) / SWD) + 1)), prev = Math.max(0, n - 1), at = SW0 + (n - 1) * SWD;
    const w = n > 0 ? ez(v, at, at + 0.45, E.inOutCubic) : 1;
    const o = { still: true };
    phone(ctx, cx - pw / 2, top, pw, (c, H) => {
      if (w < 1) { SCR[CYC[prev]](c, v, o, H); c.save(); c.beginPath(); c.rect(0, H * (1 - w), 440, H * w + 1); c.clip(); SCR[CYC[n]](c, v, o, H); c.restore(); }
      else SCR[CYC[n]](c, v, o, H);
    }, CB[CYC[w < 0.5 ? prev : n]].darkUI);
  }
  const hookHits = [[0, 'phone', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], ...[0, 1, 2, 3].map((i) => [SW0 + i * SWD, 'recolor', 'whoosh', { len: 0.3 }]), ...[0, 1, 2, 3].map((i) => [SW0 + i * SWD + 0.3, 'recolor', 'pop', { pitch: ['D5', 'E5', 'A5', 'B5'][i] }])];
  return { V, recapVig, heroArt, ladder, hookHits, CB, cr };
}

export function colors5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['navy', ['NAVY +', 'EMERALD.'], 'TRUST AND GROWTH: FOR MONEY APPS.', 'الكحلي مع الزمرّدي: الثقة والنمو لتطبيقات المال.', 'NAVY TEXT ON EMERALD, NOT WHITE.', 'ضع نصًا كحليًا على الزمرّدي، لا نصًا أبيض.', ['MISTAKE:', 'WHITE ON EMERALD.'], 'WHITE TEXT ON BRIGHT GREEN IS HARD TO READ.', 'خطأ شائع: نص أبيض على أخضر فاتح يصعب قراءته.'],
    ['dark', ['DARK GRAY +', 'ELECTRIC BLUE.'], 'DARK MODE FOR TOOLS AND DASHBOARDS.', 'الرمادي الداكن مع الأزرق الكهربائي: للوضع الداكن.', 'DARK GRAY, NEVER PURE BLACK.', 'رمادي داكن، وليس أسود خالصًا.', ['MISTAKE:', 'PURE BLACK.'], 'HARSH CONTRAST, AND THE CARDS DISAPPEAR.', 'خطأ شائع: أسود خالص، فيقسو التباين وتختفي البطاقات.'],
    ['teal', ['DEEP TEAL +', 'SOFT WHITE.'], 'CALM AND CURRENT: A 2026 TREND.', 'الأزرق المخضرّ الداكن مع الأبيض الناعم: من ألوان 2026.', 'TEAL FOR THE MAIN CARD AND THE BUTTON. NOT EVERYWHERE.', 'استخدمه للبطاقة الرئيسية والزر، لا في كل مكان.', ['MISTAKE:', 'TEAL EVERYWHERE.'], 'WHEN EVERYTHING IS TEAL, NOTHING STANDS OUT.', 'خطأ شائع: اللون نفسه في كل مكان، فلا يبرز شيء.'],
    ['sage', ['SAGE +', 'OFF-WHITE.'], 'SOFT AND NATURAL: FOR HEALTH AND WELLNESS.', 'الأخضر المريمي مع الأبيض الهادئ: للصحة والعافية.', 'SAGE FOR SHAPES, DARK GREEN FOR TEXT.', 'المريمي للأشكال، والأخضر الداكن للنص.', ['MISTAKE:', 'SAGE TEXT.'], 'TOO LIGHT: PEOPLE CAN’T READ IT.', 'خطأ شائع: نص بلون فاتح لا يُقرأ.'],
    ['blue', ['ONE BLUE +', 'GRAYS.'], 'THE SAFE CHOICE FOR ALMOST ANY APP.', 'أزرق واحد مع الرماديات: الخيار الآمن لأيّ تطبيق تقريبًا.', 'BLUE ONLY FOR WHAT PEOPLE CAN TAP.', 'الأزرق فقط لما يمكن الضغط عليه.', ['MISTAKE:', 'BLUE + VIOLET EVERYWHERE.'], 'GRADIENTS ON EVERYTHING: THE “AI” LOOK.', 'خطأ شائع: تدرّجات الأزرق والبنفسجي في كل مكان.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'YOUR PALETTE AS CSS VARIABLES.', ar: 'لوحة ألوانك على شكل متغيّرات في CSS.', vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['NAVY + EMERALD', 'الكحلي والزمرّدي'], ['DARK GRAY + BLUE', 'الرمادي الداكن والأزرق'], ['TEAL + SOFT WHITE', 'الأزرق المخضرّ والأبيض'], ['SAGE + OFF-WHITE', 'المريمي والأبيض الهادئ'], ['ONE BLUE + GRAYS', 'أزرق واحد والرماديات']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO PICK', 'A COLOR COMBO?'], accent: 'COLOR COMBO?', ar: 'كيف تختار تركيبة ألوان تنجح في واجهتك؟', en: long ? 'FIVE COMBOS THAT WORK, AND WHY.' : undefined, art: Q.heroArt, hits: Q.hookHits || [], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `COMBO ${i + 1} / 5` })) : undefined,
    label: (i) => `COMBO 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['60-30-10,', 'THEN CHECK CONTRAST.'], ar: 'قاعدة \u206660-30-10\u2069، ثم تحقّق من التباين.', en: 'NAVY · DARK GRAY · TEAL · SAGE · ONE BLUE', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO PICK', 'A COLOR COMBO?'], ar: 'كيف تختار تركيبة ألوان؟', art: (ctx, x, y, w, h) => { Q.ladder(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 660), 9, false); } },
  };
}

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
  // Each fictional app has its own type and platform, like real products (not one template):
  // modern UI faces (2026 shortlists: Inter, Geist, DM Sans, Figtree):
  // finance = DM Sans (iOS) · project tool = Geist, Material 3 (Android) · trips = Figtree (iOS)
  // sleep = Inter (iOS) · tasks = Inter, iOS list (blue only on what you tap).
  const AF = { fin: 'DMSans', rob: 'Roboto', tool: 'Geist', trip: 'Figtree', sleep: 'Inter', task: 'Inter' };
  const ln = (c, col, w, pts, close = false, fill = null) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); if (close) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } else c.stroke(); c.restore(); };
  function statusIOS(c, col, fam) {
    T(c, '9:41', 44, 41, 17, 600, col, 'left', fam);
    rr(c, 160, 14, 120, 34, 17, '#0B0B0D');
    [5, 7.5, 10, 12.5].forEach((h, i) => rr(c, 328 + i * 5.5, 41 - h, 3.6, h, 1, col));
    c.save(); c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round'; [10, 6].forEach((r) => { c.beginPath(); c.arc(365, 42, r, -Math.PI * 0.78, -Math.PI * 0.22); c.stroke(); }); c.fillStyle = col; c.beginPath(); c.arc(365, 41, 2, 0, TAU); c.fill(); c.restore();
    c.save(); c.globalAlpha = 0.4; rr(c, 383, 29, 27, 13, 4, null, col, 1.4); rr(c, 411.5, 33, 2, 5, 1, col); c.restore(); rr(c, 385.5, 31.5, 19, 8, 2, col);
  }
  function statusAndroid(c, col) {
    T(c, '9:41', 30, 38, 16, 500, col, 'left', AF.rob);
    circle(c, 220, 30, 9, '#050505');
    c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(370, 38); c.arc(370, 38, 12, -Math.PI * 0.75, -Math.PI * 0.25); c.closePath(); c.fill(); c.restore();
    rr(c, 392, 25, 10, 15, 2, col); rr(c, 395, 23, 4, 2, 1, col);
  }
  const homeBar = (c, H, col) => rr(c, 150, H - 16, 140, 5, 2.5, col);
  const icon = {
    bell: (c, x, y, col) => { ln(c, col, 2.2, [[x - 8, y + 6], [x - 6, y + 3], [x - 6, y - 3]]); c.save(); c.strokeStyle = col; c.lineWidth = 2.2; c.beginPath(); c.arc(x, y - 3, 6, Math.PI, 0); c.stroke(); c.restore(); ln(c, col, 2.2, [[x + 6, y - 3], [x + 6, y + 3], [x + 8, y + 6], [x - 8, y + 6]]); ln(c, col, 2.2, [[x - 2, y + 10], [x + 2, y + 10]]); },
    home: (c, x, y, col, on) => ln(c, col, 2.2, [[x - 10, y - 1], [x, y - 10], [x + 10, y - 1], [x + 8, y - 1], [x + 8, y + 9], [x - 8, y + 9], [x - 8, y - 1]], true, on ? col : null),
    card: (c, x, y, col) => { rr(c, x - 11, y - 8, 22, 16, 3, null, col, 2.2); ln(c, col, 2.2, [[x - 11, y - 2], [x + 11, y - 2]]); },
    chart: (c, x, y, col) => { ln(c, col, 2.4, [[x - 8, y + 8], [x - 8, y + 1]]); ln(c, col, 2.4, [[x, y + 8], [x, y - 8]]); ln(c, col, 2.4, [[x + 8, y + 8], [x + 8, y - 3]]); },
    user: (c, x, y, col) => { circle(c, x, y - 4, 5, null, col, 2.2); c.save(); c.strokeStyle = col; c.lineWidth = 2.2; c.beginPath(); c.arc(x, y + 11, 10, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.restore(); },
    search: (c, x, y, col) => { circle(c, x - 2, y - 2, 7, null, col, 2.2); ln(c, col, 2.2, [[x + 3, y + 3], [x + 8, y + 8]]); },
    menu: (c, x, y, col) => [-6, 0, 6].forEach((d) => ln(c, col, 2.2, [[x - 9, y + d], [x + 9, y + d]])),
    dots: (c, x, y, col) => [-6, 0, 6].forEach((d) => circle(c, x, y + d, 2, col)),
    plus: (c, x, y, col, s = 9) => { ln(c, col, 2.6, [[x - s, y], [x + s, y]]); ln(c, col, 2.6, [[x, y - s], [x, y + s]]); },
    globe: (c, x, y, col) => { circle(c, x, y, 9, null, col, 2.2); ln(c, col, 2, [[x - 9, y], [x + 9, y]]); c.save(); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 4, 9, 0, 0, TAU); c.stroke(); c.restore(); },
    heart: (c, x, y, col) => { c.save(); c.strokeStyle = col; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y + 8); c.bezierCurveTo(x - 14, y - 2, x - 6, y - 12, x, y - 4); c.bezierCurveTo(x + 6, y - 12, x + 14, y - 2, x, y + 8); c.stroke(); c.restore(); },
    bag: (c, x, y, col) => { rr(c, x - 9, y - 5, 18, 14, 3, null, col, 2.2); c.save(); c.strokeStyle = col; c.lineWidth = 2.2; c.beginPath(); c.arc(x, y - 5, 4.5, Math.PI, 0); c.stroke(); c.restore(); },
    moon: (c, x, y, col, bg) => { circle(c, x, y, 9, col); circle(c, x + 5, y - 4, 8, bg); },
    sun: (c, x, y, col) => { circle(c, x, y, 5, null, col, 2.2); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; ln(c, col, 2, [[x + Math.cos(a) * 8, y + Math.sin(a) * 8], [x + Math.cos(a) * 11, y + Math.sin(a) * 11]]); } },
    list: (c, x, y, col) => [-6, 0, 6].forEach((d) => { circle(c, x - 8, y + d, 1.8, col); ln(c, col, 2.2, [[x - 3, y + d], [x + 9, y + d]]); }),
    cal: (c, x, y, col) => { rr(c, x - 9, y - 7, 18, 16, 3, null, col, 2.2); ln(c, col, 2.2, [[x - 9, y - 2], [x + 9, y - 2]]); },
    gear: (c, x, y, col) => { circle(c, x, y, 4, null, col, 2.2); for (let i = 0; i < 6; i++) { const a = (i * TAU) / 6; ln(c, col, 3, [[x + Math.cos(a) * 7.5, y + Math.sin(a) * 7.5], [x + Math.cos(a) * 10, y + Math.sin(a) * 10]]); } circle(c, x, y, 8, null, col, 2); },
    inbox: (c, x, y, col) => { ln(c, col, 2.2, [[x - 10, y + 1], [x - 10, y + 8], [x + 10, y + 8], [x + 10, y + 1], [x + 7, y - 8], [x - 7, y - 8], [x - 10, y + 1], [x - 4, y + 1], [x - 2, y + 4], [x + 2, y + 4], [x + 4, y + 1], [x + 10, y + 1]]); },
  };
  const tabBar = (c, H, items, active, onCol, offCol, fam, bg, line) => {
    rr(c, 0, H - 96, 440, 96, 0, bg); rr(c, 0, H - 96, 440, 1, 0, line);
    items.forEach(([k, s], i) => { const x = 440 * (i + 0.5) / items.length, col = i === active ? onCol : offCol; icon[k](c, x, H - 70, col, i === active); T(c, s, x, H - 42, 11.5, 500, col, 'center', fam); });
  };

  const SCR = {};
  // finance (Archivo, iOS) — navy card, emerald for what grows, navy text on emerald
  SCR.navy = (c, v, o, H) => {
    const N = '#0A2342', G = '#10B981', dim = '#667085', fa = AF.fin;
    c.fillStyle = '#F5F7FA'; c.fillRect(0, 0, 440, H); statusIOS(c, N, fa);
    T(c, 'Wallet', 24, 128, 32, 700, N, 'left', fa); icon.bell(c, 398, 114, N);
    rr(c, 24, 154, 392, 232, 16, N);
    T(c, 'Main account  •••• 4821', 44, 192, 15, 500, '#A9B8D0', 'left', fa);
    T(c, '$12,480.00', 44, 244, 42, 700, '#FFFFFF', 'left', fa);
    ln(c, G, 0, [[46, 272], [53, 262], [60, 272]], true, G); T(c, '$320.00 this month', 68, 274, 16, 600, G, 'left', fa);
    const pts = [0.35, 0.42, 0.3, 0.5, 0.44, 0.6, 0.55, 0.72, 0.66, 0.84, 0.8, 0.95], p = o.still ? 1 : ez(v, 1.0, 2.6, E.inOutCubic);
    if (p > 0) {
      const x0 = 44, w = 352, y0 = 370, h = 70, n = pts.length - 1, P = pts.map((q, i) => [x0 + (w * i) / n, y0 - q * h]);
      c.save(); c.beginPath(); c.rect(x0 - 4, y0 - h - 8, w * p + 8, h + 12); c.clip();
      ln(c, null, 0, [...P, [x0 + w, y0], [x0, y0]], true, 'rgba(16,185,129,0.14)'); ln(c, G, 3, P); c.restore();
      const k = p * n, i0 = Math.min(n - 1, Math.floor(k)), f = k - i0; circle(c, P[i0][0] + (P[i0 + 1][0] - P[i0][0]) * f, P[i0][1] + (P[i0 + 1][1] - P[i0][1]) * f, 5.5, G, N, 3);
    }
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 406, 188, 54, 27, G); c.restore();
    const bt = o.btnWhite ? '#FFFFFF' : N; ln(c, bt, 2.4, [[82, 440], [94, 428]]); ln(c, bt, 2.4, [[86, 428], [94, 428], [94, 436]]); T(c, 'Send', 104, 440, 19, 700, bt, 'left', fa);
    rr(c, 228, 406, 188, 54, 27, '#FFFFFF', '#CBD3E1', 1.5); ln(c, N, 2.4, [[288, 428], [276, 440]]); ln(c, N, 2.4, [[276, 432], [276, 440], [284, 440]]); T(c, 'Request', 296, 440, 19, 600, N, 'left', fa);
    T(c, 'Transactions', 24, 512, 20, 700, N, 'left', fa); T(c, 'See all', 416, 512, 15, 600, '#3B4A66', 'right', fa);
    rr(c, 24, 530, 392, 222, 16, '#FFFFFF');
    [['FM', 'Fresh Market', 'Groceries · Today', '−$42.10', false, '#E8EEF7'], ['PR', 'Payroll', 'Salary · Mon', '+$2,400.00', true, '#D7F5EA'], ['CC', 'Corner Café', 'Coffee · Mon', '−$4.50', false, '#EEF0F3']].forEach(([ini, a, b, amt, pos, tint], i) => {
      const y = 530 + i * 74; if (i) rr(c, 76, y, 324, 1, 0, '#EEF1F5');
      rr(c, 38, y + 16, 40, 40, 10, tint); T(c, ini, 58, y + 42, 14, 700, N, 'center', fa);
      T(c, a, 92, y + 33, 17, 600, N, 'left', fa); T(c, b, 92, y + 54, 13.5, 500, dim, 'left', fa);
      if (pos) { c.font = `700 14px ${fa}`; const w = c.measureText(amt).width + 20; rr(c, 402 - w, y + 22, w, 28, 14, G); T(c, amt, 402 - w / 2, y + 41, 14, 700, N, 'center', fa); } else T(c, amt, 402, y + 42, 16, 600, N, 'right', fa);
    });
    tabBar(c, H, [['home', 'Home'], ['card', 'Cards'], ['chart', 'Insights'], ['user', 'Profile']], 0, N, '#8A94A6', fa, '#FFFFFF', '#E6EAF0'); homeBar(c, H, N);
  };
  // project tool (Roboto, Material 3, Android) — dark gray layers, blue only for fills (progress, FAB, indicator)
  SCR.dark = (c, v, o, H) => {
    const blk = o.black, bg = blk ? '#000000' : '#1F2024', sf = blk ? '#000000' : '#2A2B30', A = '#3B82F6', tx = blk ? '#FFFFFF' : '#E6E6EA', dim = '#A3A3AC', fr = AF.tool;
    c.fillStyle = bg; c.fillRect(0, 0, 440, H); statusAndroid(c, tx);
    icon.menu(c, 36, 96, tx); T(c, 'Projects', 72, 105, 23, 600, tx, 'left', fr); icon.search(c, 360, 96, tx); icon.dots(c, 408, 96, tx);
    let x = 24; [['All', true], ['Active'], ['Done']].forEach(([s, on]) => { c.font = `500 15px ${fr}`; const w = c.measureText(s).width + (on ? 52 : 34); rr(c, x, 136, w, 36, 8, on ? (blk ? '#0D0D0D' : '#34363D') : null, on ? null : (blk ? '#262626' : '#4A4B52'), 1.2); if (on) ln(c, tx, 2, [[x + 14, 154], [x + 19, 159], [x + 28, 149]]); T(c, s, x + (on ? 36 : 17), 159, 15, 500, tx, 'left', fr); x += w + 10; });
    const g = o.still ? 1 : ez(v, 1.0, 2.6, E.outCubic);
    [['Website refresh', '12 of 18 tasks', 0.66, 'Dec 12'], ['Mobile app v2', '5 of 20 tasks', 0.25, 'Jan 8'], ['Brand guidelines', '9 of 10 tasks', 0.9, 'Dec 6'], ['Onboarding emails', '3 of 7 tasks', 0.43, 'Jan 15']].forEach(([a, b, f, d], i) => {
      const y = 192 + i * 136; rr(c, 16, y, 408, 120, 12, sf, blk ? '#1A1A1A' : null, 1);
      T(c, a, 36, y + 40, 18, 500, tx, 'left', fr); T(c, b, 36, y + 64, 14, 400, dim, 'left', fr);
      T(c, d, 404, y + 40, 13, 500, dim, 'right', fr);
      rr(c, 36, y + 88, 368, 4, 2, blk ? '#161616' : '#3A3B42'); rr(c, 36, y + 88, Math.max(4, 368 * f * g), 4, 2, A);
    });
    const pr = o.press || 0; rr(c, 348 + pr, H - 196 + pr, 56 - 2 * pr, 56 - 2 * pr, 16, A); icon.plus(c, 376, H - 168, '#FFFFFF', 10);
    rr(c, 0, H - 104, 440, 104, 0, blk ? '#000000' : '#26272C');
    [['list', 'Projects'], ['inbox', 'Inbox'], ['gear', 'Settings']].forEach(([k, s], i) => { const cx = 440 * (i + 0.5) / 3, on = i === 0; if (on) rr(c, cx - 32, H - 92, 64, 32, 16, 'rgba(59,130,246,0.28)'); icon[k](c, cx, H - 76, on ? tx : dim); T(c, s, cx, H - 40, 12.5, on ? 700 : 500, on ? tx : dim, 'center', fr); });
    homeBar(c, H, '#8A8B93');
  };
  // trips (Fraunces + Work Sans, iOS) — a real photo, a deep teal itinerary, mint for small highlights
  SCR.teal = (c, v, o, H) => {
    const all = o.tealAll, TL = '#115E59', MINT = '#99F6E4', ink = all ? '#FFFFFF' : '#0F3D3A', dim = all ? '#A7D3CE' : '#5B6664', fs = AF.trip, fw = AF.trip;
    c.fillStyle = all ? TL : '#F0EEE9'; c.fillRect(0, 0, 440, H); statusIOS(c, ink, fw);
    T(c, 'Trips', 24, 130, 33, 700, ink, 'left', fs); circle(c, 396, 116, 18, null, all ? '#A7D3CE' : '#B8C4C1', 1.6); icon.plus(c, 396, 116, ink, 7);
    rr(c, 24, 150, 392, 38, 10, all ? '#0F4F4B' : '#E3E7E4'); rr(c, 27, 153, 193, 32, 8, all ? '#167069' : '#FFFFFF'); T(c, 'Upcoming', 123, 175, 14.5, 600, ink, 'center', fw); T(c, 'Past', 318, 175, 14.5, 500, dim, 'center', fw);
    c.save(); c.beginPath(); c.roundRect(24, 202, 392, 236, 18); c.clip();
    const im = K.IMGS && K.IMGS.coast; if (im) { const s = Math.max(392 / im.width, 236 / im.height) * (1.04 + 0.02 * Math.sin(v * 0.3)), dw = im.width * s, dh = im.height * s; c.drawImage(im, 24 - (dw - 392) / 2, 202 - (dh - 236) * 0.45, dw, dh); } else { c.fillStyle = '#5B6B78'; c.fillRect(24, 202, 392, 236); }
    const g = c.createLinearGradient(0, 290, 0, 438); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.68)'); c.fillStyle = g; c.fillRect(24, 202, 392, 236); c.restore();
    const cp = o.still ? 1 : sp(v, 1.6); if (cp > 0) { c.save(); c.globalAlpha *= cp; c.font = `600 13px ${fw}`; const w = c.measureText('Confirmed').width + 24; rr(c, 40, 218, w, 26, 13, MINT); T(c, 'Confirmed', 52, 236, 13, 600, TL, 'left', fw); c.restore(); }
    T(c, 'Coastal cabin', 42, 396, 24, 700, '#FFFFFF', 'left', fs); T(c, 'Fri 12 – Sun 14 · 2 guests', 42, 422, 14.5, 500, '#E6ECEB', 'left', fw);
    rr(c, 24, 454, 392, 250, 18, all ? '#0F4F4B' : TL);
    T(c, 'Itinerary', 44, 492, 19, 700, '#FFFFFF', 'left', fs);
    [['08:20', 'Train to the coast', 'Platform 4'], ['15:00', 'Check-in', 'Keys in the lockbox'], ['Sat 10:00', 'Cliff walk', '6 km loop']].forEach(([tm, a, b], i) => { const y = 516 + i * 60; if (i) rr(c, 44, y - 6, 352, 1, 0, 'rgba(255,255,255,0.16)'); T(c, tm, 44, y + 24, 14, 600, MINT, 'left', fw); T(c, a, 136, y + 24, 16.5, 600, '#FFFFFF', 'left', fw); T(c, b, 136, y + 44, 13, 400, '#BFDCD8', 'left', fw); });
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 722, 392, 54, 27, all ? '#0B3F3C' : TL); c.restore(); T(c, 'View booking', 220, 755, 17, 600, '#FFFFFF', 'center', fw);
    tabBar(c, H, [['globe', 'Explore'], ['bag', 'Trips'], ['heart', 'Saved'], ['user', 'Profile']], 1, all ? '#FFFFFF' : TL, all ? '#7FB3AD' : '#8C9593', fw, all ? '#0F4F4B' : '#F7F6F3', all ? '#0B3F3C' : '#E2E0DA'); homeBar(c, H, ink);
  };
  // sleep (Instrument Serif + Work Sans, iOS) — sage for shapes (ring, bars), dark green for text and the button
  SCR.sage = (c, v, o, H) => {
    const S = '#87A87A', D = '#2F4A3A', st = o.sageText, tx = st ? S : D, dim = st ? '#A9BBA2' : '#5E6F63', fw = AF.sleep, fs = AF.sleep;
    c.fillStyle = '#F7F8F5'; c.fillRect(0, 0, 440, H); statusIOS(c, D, fw);
    T(c, 'Sleep', 24, 132, 34, 700, tx, 'left', fs); T(c, 'Thu, Dec 4', 416, 130, 15, 500, dim, 'right', fw);
    const g = o.still ? 1 : ez(v, 1.0, 2.4, E.outCubic), cx = 220, cy = 290;
    c.save(); c.lineCap = 'round'; c.lineWidth = 16; c.strokeStyle = '#E3E9DF'; c.beginPath(); c.arc(cx, cy, 98, 0, TAU); c.stroke(); c.strokeStyle = S; c.beginPath(); c.arc(cx, cy, 98, -Math.PI / 2, -Math.PI / 2 + TAU * 0.96 * g); c.stroke(); c.restore();
    T(c, '7h 40m', cx, cy + 12, 40, 700, tx, 'center', fs); T(c, 'of 8h goal', cx, cy + 42, 14, 500, dim, 'center', fw);
    T(c, 'This week', 24, 440, 16, 600, tx, 'left', fw);
    [0.62, 0.75, 0.55, 0.8, 0.7, 0.85, 0.92].forEach((q, i) => { const x = 34 + i * 56, h = 96 * q * Math.min(1, Math.max(0, g * 1.6 - i * 0.09)); if (h > 1) rr(c, x, 560 - h, 30, h, 15, i === 6 ? D : S); T(c, 'MTWTFSS'[i], x + 15, 584, 13, 600, dim, 'center', fw); });
    [['moon', 'Bedtime', '22:45', 24], ['sun', 'Wake up', '06:30', 228]].forEach(([k, a, b, x]) => { rr(c, x, 606, 188, 96, 16, '#FFFFFF', '#E4E8E1', 1.2); icon[k](c, x + 26, 636, S, '#FFFFFF'); T(c, a, x + 46, 641, 14, 500, dim, 'left', fw); T(c, b, x + 20, 684, 26, 700, tx, 'left', fs); });
    const pr = o.press || 0; c.save(); c.globalAlpha = 1 - 0.2 * pr; rr(c, 24, 722, 392, 56, 28, st ? S : D); c.restore(); T(c, 'Start wind-down', 220, 756, 17, 600, '#FFFFFF', 'center', fw);
    tabBar(c, H, [['moon', 'Sleep'], ['chart', 'Trends'], ['user', 'Profile']], 0, tx, '#9AA79C', fw, '#FFFFFF', '#E4E8E1'); homeBar(c, H, D);
  };
  // tasks (Hanken Grotesk, iOS list) — white and grays; blue only on what you tap (ai: blue + violet gradients everywhere)
  SCR.blue = (c, v, o, H) => {
    const B = '#2563EB', ink = '#111827', dim = '#6B7280', ai = o.ai, fh = AF.task;
    const grad = (x, y, w, h) => { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#7C3AED'); g.addColorStop(1, '#2563EB'); return g; };
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 440, H);
    if (ai) { const g = c.createRadialGradient(360, 90, 0, 360, 90, 280); g.addColorStop(0, 'rgba(124,58,237,0.26)'); g.addColorStop(1, 'rgba(124,58,237,0)'); c.fillStyle = g; c.fillRect(0, 0, 440, 420); }
    statusIOS(c, ink, fh);
    ln(c, ai ? '#7C3AED' : B, 2.6, [[30, 84], [22, 92], [30, 100]]); T(c, 'Lists', 38, 98, 17, 500, ai ? '#7C3AED' : B, 'left', fh); T(c, 'Edit', 416, 98, 17, 500, ai ? '#7C3AED' : B, 'right', fh);
    T(c, 'Today', 24, 150, 34, 700, ink, 'left', fh); T(c, '6 tasks', 416, 148, 15, 500, dim, 'right', fh);
    if (ai) { let x = 24; ['All', 'Work', 'Personal'].forEach((s, i) => { c.font = `600 14px ${fh}`; const w = c.measureText(s).width + 28; rr(c, x, 168, w, 32, 16, i ? '#EDE9FE' : grad(x, 168, w, 32)); T(c, s, x + w / 2, 189, 14, 600, i ? '#6D28D9' : '#FFFFFF', 'center', fh); x += w + 8; }); }
    const chk = o.still ? 0 : ez(v, 4.0, 4.4), y0 = ai ? 214 : 176;
    const rows = [['MORNING'], ['Review the new layout', false, 'Work'], ['Reply to the team', true], ['Send the invoice', !o.still && chk > 0.5, 'Work'], ['AFTERNOON'], ['Book the meeting room', true], ['Update the roadmap', false, 'Work'], ['Plan next week', false]];
    let y = y0; rows.forEach(([s, done, tg]) => {
      if (done === undefined) { T(c, s, 24, y + 30, 12.5, 600, '#8B919B', 'left', fh); y += 42; return; }
      if (done) { circle(c, 40, y + 28, 11, ai ? grad(29, y + 17, 22, 22) : '#9CA3AF'); ln(c, '#FFFFFF', 2.4, [[35, y + 28], [39, y + 32], [46, y + 24]]); }
      else circle(c, 40, y + 28, 11, null, ai ? '#A78BFA' : '#C7CBD1', 1.8);
      T(c, s, 64, y + 34, 17, 500, done ? '#9CA3AF' : ink, 'left', fh);
      if (tg && !done) { c.font = `500 17px ${fh}`; const tx0 = 64 + c.measureText(s).width + 10; c.font = `600 12px ${fh}`; const w = c.measureText(tg).width + 16; rr(c, tx0, y + 17, w, 22, 6, ai ? '#EDE9FE' : '#F3F4F6'); T(c, tg, tx0 + w / 2, y + 32, 12, 600, ai ? '#6D28D9' : '#4B5563', 'center', fh); }
      rr(c, 64, y + 55, 352, 1, 0, '#ECEEF1'); y += 56;
    });
    if (ai) { rr(c, 24, y + 14, 392, 60, 14, '#F5F3FF', '#DDD6FE', 1.4); circle(c, 54, y + 44, 13, grad(41, y + 31, 26, 26)); T(c, 'Smart suggestions', 78, y + 50, 16, 600, '#6D28D9', 'left', fh); }
    const pr = o.press || 0, by = H - 92;
    rr(c, 0, by - 14, 440, 1, 0, '#ECEEF1');
    c.save(); if (ai) { c.shadowColor = 'rgba(124,58,237,0.5)'; c.shadowBlur = 18; } circle(c, 40, by + 14, 14 - pr, ai ? grad(26, by, 28, 28) : B); c.restore(); icon.plus(c, 40, by + 14, '#FFFFFF', 7);
    T(c, 'New task', 64, by + 20, 17, 700, ai ? '#7C3AED' : B, 'left', fh);
    homeBar(c, H, ink);
  };

  // ---------- a phone with real proportions (≈1:2.1); each screen draws its own status bar ----------
  function phone(ctx, px, py, pw, draw) {
    const ph = pw * 2.1, R = pw * 0.12, b = pw * 0.03;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b, u = sw / 440;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); ctx.translate(sx, sy); ctx.scale(u, u);
    draw(ctx, sh / u);
    ctx.restore();
  }
  const appPhone = (ctx, px, py, pw, key, v, o = {}) => phone(ctx, px, py, pw, (c, H) => SCR[key](c, v, o, H));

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
    });
  }
  const hookHits = [[0, 'phone', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], ...[0, 1, 2, 3].map((i) => [SW0 + i * SWD, 'recolor', 'whoosh', { len: 0.3 }]), ...[0, 1, 2, 3].map((i) => [SW0 + i * SWD + 0.3, 'recolor', 'pop', { pitch: ['D5', 'E5', 'A5', 'B5'][i] }])];
  return { V, recapVig, heroArt, ladder, hookHits, CB, cr };
}

export function colors5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['navy', ['NAVY +', 'EMERALD.'], 'TRUST AND GROWTH: FOR MONEY APPS.', 'الأزرق الكحلي مع الأخضر الزمرّدي: للثقة والنمو في تطبيقات المال.', 'NAVY TEXT ON EMERALD, NOT WHITE.', 'ضع نصًا كحليًا على الزمرّدي، لا نصًا أبيض.', ['MISTAKE:', 'WHITE ON EMERALD.'], 'WHITE TEXT ON BRIGHT GREEN IS HARD TO READ.', 'خطأ شائع: نص أبيض على أخضر فاتح يصعب قراءته.'],
    ['dark', ['DARK GRAY +', 'ELECTRIC BLUE.'], 'DARK MODE FOR TOOLS AND DASHBOARDS.', 'الرمادي الداكن مع الأزرق الكهربائي: للوضع الداكن.', 'DARK GRAY, NEVER PURE BLACK.', 'رمادي داكن، وليس أسود خالصًا.', ['MISTAKE:', 'PURE BLACK.'], 'HARSH CONTRAST, AND THE CARDS DISAPPEAR.', 'خطأ شائع: أسود خالص، فيقسو التباين وتختفي البطاقات.'],
    ['teal', ['DEEP TEAL +', 'SOFT WHITE.'], 'CALM AND CURRENT: A 2026 TREND.', 'الأزرق المخضرّ الداكن مع الأبيض الناعم: من ألوان 2026.', 'TEAL FOR THE MAIN CARD AND THE BUTTON. NOT EVERYWHERE.', 'استخدمه للبطاقة الرئيسية والزر، لا في كل مكان.', ['MISTAKE:', 'TEAL EVERYWHERE.'], 'WHEN EVERYTHING IS TEAL, NOTHING STANDS OUT.', 'خطأ شائع: اللون نفسه في كل مكان، فلا يبرز شيء.'],
    ['sage', ['SAGE +', 'OFF-WHITE.'], 'SOFT AND NATURAL: FOR HEALTH AND WELLNESS.', 'الأخضر المريمي مع الأبيض الهادئ: للصحة والعافية.', 'SAGE FOR SHAPES, DARK GREEN FOR TEXT.', 'المريمي للأشكال، والأخضر الداكن للنص.', ['MISTAKE:', 'SAGE TEXT.'], 'TOO LIGHT: PEOPLE CAN’T READ IT.', 'خطأ شائع: نص بلون فاتح لا يُقرأ.'],
    ['blue', ['ONE BLUE +', 'GRAYS.'], 'THE SAFE CHOICE FOR ALMOST ANY APP.', 'أزرق واحد مع الرماديات: الخيار الآمن لأيّ تطبيق تقريبًا.', 'BLUE ONLY FOR WHAT PEOPLE CAN TAP.', 'الأزرق فقط لما يمكن الضغط عليه.', ['MISTAKE:', 'BLUE + VIOLET EVERYWHERE.'], 'GRADIENTS ON EVERYTHING: THE “AI” LOOK.', 'خطأ شائع: تدرّجات الأزرق والبنفسجي في كل مكان.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'YOUR PALETTE AS CSS VARIABLES.', ar: 'لوحة ألوانك على شكل متغيّرات في CSS.', vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['NAVY + EMERALD', 'الأزرق الكحلي والزمرّدي'], ['DARK GRAY + BLUE', 'الرمادي الداكن والأزرق'], ['TEAL + SOFT WHITE', 'الأزرق المخضرّ والأبيض'], ['SAGE + OFF-WHITE', 'المريمي والأبيض الهادئ'], ['ONE BLUE + GRAYS', 'أزرق واحد والرماديات']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex', '500 20px DMSans', '600 20px DMSans', '700 20px DMSans', '500 20px Roboto', '400 20px Geist', '500 20px Geist', '600 20px Geist', '700 20px Geist', '400 20px Figtree', '500 20px Figtree', '600 20px Figtree', '700 20px Figtree', '500 20px Inter', '600 20px Inter', '700 20px Inter'],
    images: { coast: 'assets/photo-coast.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO PICK', 'A COLOR COMBO?'], accent: 'COLOR COMBO?', ar: 'كيف تختار تركيبة ألوان تنجح في واجهتك؟', en: long ? 'FIVE COMBOS THAT WORK, AND WHY.' : undefined, art: Q.heroArt, hits: Q.hookHits || [], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `COMBO ${i + 1} / 5` })) : undefined,
    label: (i) => `COMBO 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['60-30-10,', 'THEN CHECK CONTRAST.'], ar: 'قاعدة \u206660-30-10\u2069، ثم تحقّق من التباين.', en: 'NAVY · DARK GRAY · TEAL · SAGE · ONE BLUE', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO PICK', 'A COLOR COMBO?'], ar: 'كيف تختار تركيبة ألوان؟', art: (ctx, x, y, w, h) => { Q.ladder(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 660), 9, false); } },
  };
}

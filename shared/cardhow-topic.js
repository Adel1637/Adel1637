// "How to design a card the right way" — five steps: one thing per card, a clear order (photo, title, details, action),
// the same spacing (8 px grid, less space inside than between cards), one action (whole card clickable when it has one
// destination), visible states (hover, focus, pressed). Facts checked online on 5 Dec 2026 (Material Design 3 cards
// guidelines, LogRocket, Setproduct, Alf Design Group, Shaheer Malik, Peterdraw — see docs/Textes-publication.txt).
// The fictional "cabin stays" app and the drawing helpers come from shared/cards5-topic.js.
import { makeCards5 } from './cards5-topic.js';
export function makeCardHow(M, K) {
  const { E, mix } = M;
  const { F, C, TAU, ez, spr, txt, rr, cursor } = K;
  const Q5 = makeCards5(M, K), { photo, shell } = Q5;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D', BLUE = '#2563EB', SOFT = '#2A2B30';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  const press = (v, a) => { const d = v - a; return d < 0 || d > 0.9 ? 0 : d < 0.3 ? d / 0.3 : Math.max(0, 1 - (d - 0.3) / 0.6); };
  const stage = (ctx, col = '#1F2024') => rr(ctx, 80, 330, 920, 790, 22, col, LINE, 1.5);
  const verdict = (ctx, bad, good, v, a = 2.6) => { const k = ez(v, a, a + 0.6); T(ctx, k < 0.5 ? bad : good, 540, 1060, 26, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const chip = (ctx, s, x, y, col = BLUE, size = 18) => { ctx.font = `600 ${size}px ${F.mono}`; const w = ctx.measureText(s).width + 16; rr(ctx, x - w / 2, y - 14, w, 28, 6, col); T(ctx, s, x, y + 6, size, 600, '#FFFFFF', 'center', F.mono); };

  // ---------- the card (light, elevated), with every knob the steps need ----------
  // o.g = [photo→title, title→details, details→action, side, bottom], o.a = alphas [photo, title, details, action]
  function layout(x, y, o = {}) {
    const w = o.w ?? 440, ph = o.ph ?? 250, g = o.g ?? [32, 10, 32, 28, 28], ex = o.extraH ?? 0;
    const ts = o.ts ?? 32, ds = o.ds ?? 21;
    const yT = y + ph + g[0] + ts * 0.8, yD = yT + g[1] + ds + 4, yA = yD + ex + g[2] + 26, h = yA - y + g[4] + 6;
    return { x, y, w, ph, g, ts, ds, yT, yD, yA, h, ex };
  }
  function card(ctx, x, y, o = {}) {
    const L = layout(x, y, o), { w, ph, g } = L, a = o.a ?? [1, 1, 1, 1], s = 1 - 0.02 * (o.press ?? 0), lift = o.lift ?? 0;
    ctx.save(); ctx.translate(x + w / 2, y + L.h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + L.h / 2)); ctx.translate(0, -6 * lift);
    if (!o.noShell) shell(ctx, 'elevated', x, y, w, L.h, { light: true, lift, fill: o.fill });
    if (o.ring) { ctx.save(); ctx.globalAlpha *= o.ring; ctx.beginPath(); ctx.roundRect(x - 7, y - 7, w + 14, L.h + 14, 28); ctx.strokeStyle = BLUE; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    if (o.hover) { ctx.save(); ctx.globalAlpha *= o.hover; ctx.beginPath(); ctx.roundRect(x, y, w, L.h, 22); ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    const A = (i, f) => { if (a[i] <= 0) return; ctx.save(); ctx.globalAlpha *= a[i]; ctx.translate(0, (1 - a[i]) * 16); f(); ctx.restore(); };
    A(0, () => photo(ctx, o.img ?? 'lake', x, y, w, ph, [22, 22, 0, 0], 0.5, 0.5));
    A(1, () => T(ctx, o.title ?? 'Lakeside cabin', x + g[3], L.yT, L.ts, o.tw ?? 700, o.tc ?? '#111827'));
    A(2, () => T(ctx, '2 guests · Lake view', x + g[3], L.yD, L.ds, o.dw ?? 500, o.dc ?? '#6B7280'));
    if (o.extra !== undefined && o.extra > 0 && L.ex > 4) { ctx.save(); ctx.globalAlpha *= o.extra; const ey = L.yD + 18;
      rr(ctx, x + g[3], ey, w - 2 * g[3], 40, 10, '#F3F4F6'); T(ctx, 'Sunny · 18°', x + g[3] + 16, ey + 27, 17, 600, '#6B7280'); T(ctx, 'Weather', x + w - g[3] - 16, ey + 27, 15, 600, '#9CA3AF', 'right', F.mono);
      rr(ctx, x + g[3], ey + 52, w - 2 * g[3] - 120, 44, 10, '#FFFFFF', '#D5D8DE', 1.5); T(ctx, 'Your email', x + g[3] + 14, ey + 80, 17, 500, '#9CA3AF'); rr(ctx, x + w - g[3] - 110, ey + 52, 110, 44, 10, '#111827'); T(ctx, 'Subscribe', x + w - g[3] - 55, ey + 80, 16, 600, '#FFFFFF', 'center');
      ctx.restore(); }
    A(3, () => {
      const by = L.yA;
      if (o.buttons) { const k = o.buttons, bw = (w - 2 * g[3] - 20) / 3; ctx.save(); ctx.globalAlpha *= k; ['Book', 'Share', 'Save'].forEach((l, i) => { const bx = x + g[3] + i * (bw + 10); rr(ctx, bx, by - 30, bw, 44, 10, i === 0 ? BLUE : i === 1 ? '#111827' : '#FFFFFF', i === 2 ? '#D5D8DE' : null, 1.5); T(ctx, l, bx + bw / 2, by - 1, 18, 600, i === 2 ? '#111827' : '#FFFFFF', 'center'); }); ctx.restore(); }
      const k = 1 - (o.buttons ?? 0); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; T(ctx, '$120', x + g[3], by, o.ps ?? (o.w && o.w < 400 ? 24 : 28), o.pw ?? 700, o.pc ?? '#111827'); ctx.font = `${o.pw ?? 700} ${o.ps ?? (o.w && o.w < 400 ? 24 : 28)}px ${F.title}`; const pw = ctx.measureText('$120').width; T(ctx, '/ night', x + g[3] + pw + 8, by, o.ps ? o.ps : 18, o.pw ?? 500, o.pc ?? '#6B7280'); T(ctx, 'View stay →', x + w - g[3], by, o.ls ?? 21, 600, BLUE, 'right'); ctx.restore(); }
    });
    ctx.restore(); return L;
  }
  // numbered callouts on the left of a card (hook art, order step, recap)
  function callouts(ctx, L, p = [1, 1, 1, 1], side = 'right') {
    const items = [[L.y + L.ph / 2, 'Photo'], [L.yT - L.ts * 0.32 - 8, 'Title'], [L.yD - L.ds * 0.32 + 8, 'Details'], [L.yA - 9 + 6, 'Action']];
    items.forEach(([yy, s], i) => { if (p[i] <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p[i]); const xr = side === 'right' ? L.x + L.w + 28 : L.x - 28, sc = Math.min(1, p[i]);
      ctx.strokeStyle = C.sel; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(side === 'right' ? L.x + L.w - 10 : L.x + 10, yy); ctx.lineTo(xr, yy); ctx.stroke();
      ctx.save(); ctx.translate(xr + (side === 'right' ? 22 : -22), yy); ctx.scale(sc, sc); ctx.fillStyle = C.sel; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill(); T(ctx, String(i + 1), 0, 8, 22, 700, '#FFFFFF', 'center'); ctx.restore();
      T(ctx, s, xr + (side === 'right' ? 54 : -54), yy + 8, 22, 600, '#EDEDED', side === 'right' ? 'left' : 'right', F.mono); ctx.restore(); });
  }
  const pop = (ctx, v, f) => { const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, b); ctx.translate(0, (1 - b) * 60); f(press(v, 2.6)); ctx.restore(); } };

  const V = {};
  // 1 ONE THING — the extra blocks (weather, newsletter) leave, one stay remains
  V.one = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.0, 2.9, E.inOutCubic), b = sp(v, 0.3); if (b <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, b);
    const ex = 110 * (1 - k), L = card(ctx, 320, 400, { extraH: ex, extra: 1 - k });
    if (k < 0.5) ok(ctx, 790, 420, false, sp(v, 1.2)); else ok(ctx, 790, 420, true, sp(v, 3.0));
    ctx.restore(); tag(ctx, k < 0.5 ? 'A stay, the weather, a newsletter…' : 'One card = one stay', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 1.0, 1.4), 21); },
    hits: [[0.3, 'card', 'whoosh', { len: 0.4 }], [1.2, 'bad', 'thud', { pitch: 'C3' }], [2.0, 'out', 'whoosh', { len: 0.5 }], [3.0, 'ok', 'pop', { pitch: 'A5' }]] };
  // 2 ORDER — the card is built piece by piece, numbered
  V.order = { draw(ctx, v) { stage(ctx); const a = [0, 1, 2, 3].map((i) => ez(v, 0.5 + i * 0.6, 1.0 + i * 0.6, E.outCubic)); const L = card(ctx, 200, 420, { a, noShell: false });
    callouts(ctx, L, a.map((x, i) => sp(v, 0.7 + i * 0.6)), 'right'); tag(ctx, 'Photo, title, details, action', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21); },
    hits: [[0.5, '1', 'tick'], [1.1, '2', 'tick'], [1.7, '3', 'tick'], [2.3, '4', 'pop', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };
  // 3 SPACING — padding shown in blue, the gap between cards in green
  function padOverlay(ctx, L, p, col = 'rgba(13,153,255,0.28)', labels = true, nums) {
    if (p <= 0) return; ctx.save(); ctx.globalAlpha *= p; const { x, w, g } = L, top = L.y + L.ph, bot = L.y + L.h;
    ctx.fillStyle = col; ctx.fillRect(x, top, g[3], bot - top); ctx.fillRect(x + w - g[3], top, g[3], bot - top); ctx.fillRect(x + g[3], bot - g[4], w - 2 * g[3], g[4]); ctx.fillRect(x + g[3], top, w - 2 * g[3], g[0]);
    if (labels) { const n = nums ?? [g[3], g[0], g[4]]; chip(ctx, String(n[0]), x - 24, (top + bot) / 2, C.sel, 16); chip(ctx, String(n[1]), x + w / 2, top + g[0] / 2, C.sel, 16); chip(ctx, String(n[2]), x + w / 2, bot - g[4] / 2, C.sel, 16); }
    ctx.restore();
  }
  V.space = { draw(ctx, v) { stage(ctx); const b = sp(v, 0.3); if (b <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, b);
    const o = { w: 340, ph: 220, ts: 26, ds: 18, ls: 18, g: [24, 8, 24, 24, 24], img: 'lake' }, L1 = card(ctx, 160, 440, o), L2 = card(ctx, 160 + 340 + 40, 440, { ...o, img: 'cabin', title: 'Meadow cabin' });
    padOverlay(ctx, L1, ez(v, 1.2, 1.8)); padOverlay(ctx, L2, ez(v, 1.6, 2.2), undefined, false);
    const q = ez(v, 2.4, 3.0); if (q > 0) { ctx.save(); ctx.globalAlpha *= q; ctx.fillStyle = 'rgba(48,164,108,0.35)'; ctx.fillRect(500, 440, 40, L1.h); chip(ctx, '40', 520, 440 + L1.h / 2, GRN, 16); ctx.restore(); }
    ctx.restore(); tag(ctx, 'Same padding inside, more space between', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21); },
    hits: [[0.3, 'cards', 'whoosh', { len: 0.4 }], [1.2, 'pad', 'tick'], [1.6, 'pad', 'tick'], [2.4, 'gap', 'pop', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };
  // 4 ONE ACTION — the cursor visits three spots, the whole card reacts each time
  const PATH = [[650, 540], [420, 730], [690, 820], [560, 790]];
  function cursorPath(v, a0 = 1.0, step = 0.9) { const u = Math.max(0, (v - a0) / step), i = Math.min(PATH.length - 2, Math.floor(u)), f = E.inOutCubic(Math.min(1, u - i)); const [x0, y0] = PATH[i], [x1, y1] = PATH[i + 1]; return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]; }
  V.action = { draw(ctx, v) { stage(ctx); const b = sp(v, 0.3); if (b <= 0) return; const on = v > 1.0 ? 1 : 0, hv = ez(v, 1.0, 1.3), pr = press(v, 3.8);
    ctx.save(); ctx.globalAlpha = Math.min(1, b); card(ctx, 320, 420, { lift: hv * 0.8, hover: hv, press: pr }); ctx.restore();
    if (on) { const [cx, cy] = cursorPath(v); cursor(ctx, cx, cy); }
    tag(ctx, 'One destination: the whole card is the link', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21); },
    hits: [[0.3, 'card', 'whoosh', { len: 0.4 }], [1.0, 'hover', 'tick'], [1.9, 'move', 'tick'], [2.8, 'move', 'tick'], [3.8, 'click', 'click']] };
  // 5 STATES — default, hover, focus, pressed
  V.states = { draw(ctx, v) { stage(ctx); const o = { w: 300, ph: 120, ts: 22, ds: 16, ls: 16, ps: undefined, g: [20, 6, 22, 20, 18] };
    [['DEFAULT', {}], ['HOVER', { lift: 1, hover: 1 }], ['FOCUS', { ring: 1 }], ['PRESSED', { press: 1.5 }]].forEach(([s, st], i) => { const b = sp(v, 0.4 + i * 0.45); if (b <= 0) return; const x = i % 2 ? 580 : 200, y = i < 2 ? 410 : 735; ctx.save(); ctx.globalAlpha = Math.min(1, b); ctx.translate(0, (1 - Math.min(1, b)) * 30);
      const live = ez(v, 0.6 + i * 0.45, 1.2 + i * 0.45); card(ctx, x, y, { ...o, lift: (st.lift ?? 0) * live, hover: (st.hover ?? 0) * live, ring: (st.ring ?? 0) * live, press: (st.press ?? 0) * live, fill: s === 'PRESSED' ? mix('#FFFFFF', '#F1F2F4', live) : undefined });
      T(ctx, s, x, y - 18, 18, 600, i ? '#93C5FD' : DIM, 'left', F.mono); ctx.restore(); });
    tag(ctx, 'Show hover, focus and pressed', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21); },
    hits: [[0.4, 'state', 'tick'], [0.85, 'hover', 'tick'], [1.3, 'focus', 'tick'], [1.75, 'pressed', 'pop', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };

  // ---------- mistakes (long) ----------
  const MH = [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]];
  V.oneMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); const L = card(ctx, 320, 400, { extraH: 0 });
    // inner boxes: a card for the details and a card for the price, each with its own border and shadow
    ctx.save(); ctx.globalAlpha *= 1 - k; const { x, w, g } = L; [[L.yT - L.ts - 12, L.yD + 16], [L.yA - 34, L.yA + 14]].forEach(([a, b]) => { ctx.save(); ctx.shadowColor = 'rgba(15,23,42,0.18)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; ctx.beginPath(); ctx.roundRect(x + 10, a, w - 20, b - a, 14); ctx.strokeStyle = '#C9CDD3'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); ctx.restore();
    ok(ctx, 800, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Boxes inside the box: what belongs together?', 'One card. Spacing groups the parts.', v); }, hits: MH };
  V.orderMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic);
    const L = card(ctx, 320, 400, { ts: 32 - 8 * (1 - k), ds: 24 - 3 * k, tw: 700, dw: k > 0.5 ? 500 : 700, dc: mix('#111827', '#6B7280', k), ps: k > 0.5 ? undefined : 24, pw: k > 0.5 ? undefined : 700, pc: k > 0.5 ? undefined : '#111827' });
    ok(ctx, 800, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Same size, same weight: nothing leads.', 'A big title, then smaller, lighter details.', v); }, hits: MH };
  V.spaceMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic), bad = [6, 30, 4, 12, 40], good = [32, 8, 32, 24, 24], g = bad.map((b, i) => Math.round(b + (good[i] - b) * k));
    const L = card(ctx, 320, 400, { g }); padOverlay(ctx, L, ez(v, 0.6, 1.2), k < 0.5 ? 'rgba(229,72,77,0.28)' : 'rgba(13,153,255,0.28)', true, [g[3], g[0], g[4]]);
    ok(ctx, 800, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, '12, 6, 40: the card looks broken.', 'Steps of 8: 8, 24, 32. Same on every side.', v); }, hits: MH };
  V.actionMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); card(ctx, 320, 420, { buttons: 1 - k }); ok(ctx, 800, 440, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Book, Share, Save: three actions fight.', 'One link. Share and Save go on the next page.', v); }, hits: MH };
  V.statesMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic), hv = k > 0.5 ? ez(v, 3.0, 3.3) : 0;
    card(ctx, 320, 420, { lift: hv, hover: hv }); const cx = 600 + Math.sin(v * 1.3) * 30, cy = 640 + Math.cos(v * 1.1) * 20; cursor(ctx, cx, cy);
    if (k < 0.5 && v > 1.2) { const p = sp(v, 1.4); ctx.save(); ctx.translate(cx + 70, cy - 30); ctx.scale(p, p); ctx.fillStyle = '#2E2F35'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill(); T(ctx, '?', 0, 12, 34, 700, '#FFFFFF', 'center'); ctx.restore(); }
    ok(ctx, 800, 440, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'The cursor is on it and nothing moves.', 'It lifts and gets an outline: it clicks.', v); }, hits: MH };

  // ---------- code (long) ----------
  const CODE = {
    one: ['<article class="card">', '  <img src="cabin.jpg" alt="">', '  <h3>Lakeside cabin</h3>', '  <p>2 guests · Lake view</p>', '  <a href="/stays/lake">', '    View stay', '  </a>', '</article>'],
    order: ['.card h3 {', '  font: 700 20px/1.3 sans-serif;', '}', '.card p {', '  font: 400 14px/1.5 sans-serif;', '  color: #6B7280;', '}'],
    space: ['.card {', '  padding: 24px;', '  display: grid;', '  gap: 8px;', '}', '.cards {', '  gap: 32px;', '}'],
    action: ['.card { position: relative; }', '.card a::after {', '  content: "";', '  position: absolute;', '  inset: 0;', '}'],
    states: ['.card:hover {', '  translate: 0 -4px;', '}', '.card:focus-within {', '  outline: 3px solid #2563EB;', '}', '.card:active { scale: .98; }'],
  };
  function codeLine(ctx, l, x, y) {
    ctx.font = `600 24px ${F.mono}`; let cx = x;
    const put = (s, col) => { T(ctx, s, cx, y, 24, 600, col, 'left', F.mono); cx += ctx.measureText(s).width; };
    if (l.trim().startsWith('<')) { l.split(/(<[^>]+>)/).forEach((p) => p && put(p, p.startsWith('<') ? '#93C5FD' : '#EDEDF0')); return; }
    const m = /^(\s*)([a-z-]+)(:\s*)(.*)$/.exec(l);
    if (m && !l.includes('{')) { put(m[1] + m[2] + m[3], '#EDEDF0'); put(m[4], '#86EFAC'); return; }
    put(l, l.trim() === '}' || l.includes('{') ? '#93C5FD' : '#EDEDF0');
  }
  ['one', 'order', 'space', 'action', 'states'].forEach((k) => {
    V[k + 'Code'] = { draw(ctx, v) { stage(ctx); const L = CODE[k], hgt = 70 + L.length * 44;
      rr(ctx, 140, 380, 800, hgt, 18, 'rgba(22,22,22,0.94)', LINE, 1.5);
      L.forEach((l, i) => { const p = ez(v, 0.4 + i * 0.22, 0.7 + i * 0.22); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; codeLine(ctx, l, 180, 440 + i * 44); ctx.restore(); });
      const b = sp(v, 2.6); if (b > 0) { const hv = press(v, 3.6) + press(v, 5); ctx.save(); ctx.globalAlpha = Math.min(1, b); Q5.row(ctx, 'elevated', 330, 400 + hgt + 50 - 6 * hv, 420, 110, { light: true, img: 'lake', lift: hv }); if (k === 'states') { ctx.save(); ctx.globalAlpha *= ez(v, 4.2, 4.5); ctx.beginPath(); ctx.roundRect(323, 400 + hgt + 43, 434, 124, 24); ctx.strokeStyle = BLUE; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); } ctx.restore(); }
    }, hits: [[0.4, 'code', 'type'], [2.6, 'card', 'pop', { pitch: 'E5' }], [3.6, 'hover', 'tick'], [5, 'hover', 'tick']] };
  });

  // ---------- hook art, recap, cover ----------
  function anatomy(ctx, cx, cy, sc, v = 9, anim = false) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); const L0 = layout(0, 0); ctx.translate(-L0.w / 2 - 90, -L0.h / 2);
    const fl = Math.sin(v * 0.6) * 4; ctx.translate(0, fl);
    const L = card(ctx, 0, 0, {}); callouts(ctx, L, [1, 1, 1, 1].map((x, i) => (anim ? sp(v, 0.2 + i * 0.25) : 1)), 'right'); ctx.restore();
  }
  function hookArt(ctx, v, t, long) { anatomy(ctx, long ? 1400 : 560, long ? 560 : 1130, long ? 0.95 : 1.24, v, false); }
  const recapVig = { draw(ctx, v) { stage(ctx, SOFT); anatomy(ctx, 540, 720, 0.98, v, true); }, hits: [[0.2, '1', 'tick'], [0.45, '2', 'tick'], [0.7, '3', 'tick'], [0.95, '4', 'pop', { pitch: 'A5' }]] };
  return { V, recapVig, hookArt, anatomy, card, layout, callouts };
}

export function cardHowTopic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['one', ['ONE CARD,', 'ONE THING.'], 'ONLY WHAT HELPS ONE DECISION.', 'بطاقة واحدة لشيء واحد: فقط ما يساعد على قرار واحد.', 'NEED A SECOND TOPIC? MAKE A SECOND CARD.', 'إذا احتجت موضوعًا ثانيًا، فاصنع بطاقة ثانية.',
      ['MISTAKE:', 'A CARD IN A CARD.'], 'BOXES INSIDE BOXES BREAK THE HIERARCHY.', 'خطأ شائع: بطاقة داخل بطاقة تكسر الترتيب.'],
    ['order', ['A CLEAR', 'ORDER.'], 'PHOTO, TITLE, DETAILS, THEN THE ACTION.', 'رتّب العناصر: الصورة، ثم العنوان، ثم التفاصيل، ثم الإجراء.', 'THE TITLE IS THE BIGGEST TEXT IN THE CARD.', 'العنوان هو أكبر نص في البطاقة.',
      ['MISTAKE:', 'EVERYTHING BOLD.'], 'WHEN ALL TEXT LOOKS THE SAME, NOTHING LEADS.', 'خطأ شائع: كل النصوص بالحجم نفسه والسماكة نفسها.'],
    ['space', ['THE SAME', 'SPACING.'], 'THE SAME PADDING IN EVERY CARD, ON AN 8 PX GRID.', 'الهامش الداخلي نفسه في كل بطاقة، على شبكة من 8 بكسل.', 'LESS SPACE INSIDE A CARD THAN BETWEEN CARDS.', 'اجعل المسافة داخل البطاقة أصغر من المسافة بين البطاقات.',
      ['MISTAKE:', 'RANDOM SPACING.'], 'A LITTLE HERE, A LOT THERE: IT LOOKS BROKEN.', 'خطأ شائع: مسافات عشوائية تجعل البطاقة تبدو مكسورة.'],
    ['action', ['ONE', 'ACTION.'], 'ONE DESTINATION? THE WHOLE CARD IS THE LINK.', 'إذا كانت للبطاقة وجهة واحدة، فاجعلها كلها قابلة للنقر.', 'NO NEED FOR THREE BUTTONS IN ONE CARD.', 'لا حاجة إلى ثلاثة أزرار في بطاقة واحدة.',
      ['MISTAKE:', 'THREE BUTTONS.'], 'THREE ACTIONS FIGHT FOR ONE CLICK.', 'خطأ شائع: ثلاثة أزرار تتنافس على نقرة واحدة.'],
    ['states', ['VISIBLE', 'STATES.'], 'HOVER, FOCUS AND PRESSED MUST LOOK DIFFERENT.', 'حالات واضحة: التمرير والتركيز والضغط يجب أن تختلف.', 'A FOCUS RING HELPS PEOPLE WHO USE A KEYBOARD.', 'إطار التركيز يساعد من يستخدم لوحة المفاتيح.',
      ['MISTAKE:', 'NO CLUE.'], 'NOTHING MOVES, SO NOBODY KNOWS IT CLICKS.', 'خطأ شائع: لا شيء يتغيّر، فلا أحد يعرف أنها قابلة للنقر.'],
  ];
  const V = Q.V;
  const C = {
    one: [['THE', 'HTML.'], 'ONE ARTICLE, FOUR PARTS.', 'عنصر واحد بأربعة أجزاء.'],
    order: [['THE TYPE', 'SCALE.'], 'TWO TEXT STYLES ARE ENOUGH.', 'نمطان للنص يكفيان.'],
    space: [['THE', 'SPACING.'], 'PADDING INSIDE, GAP BETWEEN.', 'هامش في الداخل، ومسافة أكبر بين البطاقات.'],
    action: [['THE CLICKABLE', 'CARD.'], 'ONE LINK, STRETCHED OVER THE CARD.', 'رابط واحد يغطي البطاقة كلها.'],
    states: [['THE', 'STATES.'], 'HOVER, FOCUS AND ACTIVE IN CSS.', 'التمرير والتركيز والضغط في الكود.'],
  };
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'step', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); const c = C[s[0]]; items.push({ kind: 'code', part: i, title: c[0], en: c[1], ar: c[2], vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'step', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], mistakeAr: s[8], vig: V[s[0]] }));
  const PN = [['ONE THING', 'شيء واحد'], ['CLEAR ORDER', 'ترتيب واضح'], ['SAME SPACING', 'مسافات ثابتة'], ['ONE ACTION', 'إجراء واحد'], ['VISIBLE STATES', 'حالات واضحة']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    images: { lake: 'assets/lake.jpg', cabin: 'assets/cabin.jpg', snow: 'assets/snow.jpg', peak: 'assets/peak.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO DESIGN', 'A CARD?'], accent: 'CARD?', ar: 'كيف تصمم بطاقة بالطريقة الصحيحة؟', en: long ? 'FIVE STEPS, AND THE MISTAKE TO AVOID AT EACH.' : undefined, art: Q.hookArt, hits: [[0.18, 'c', 'tick'], [0.36, 'c', 'tick'], [0.54, 'c', 'tick'], [0.72, 'c', 'pop', { pitch: 'A5' }]], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STEP ${i + 1} / 5` })) : undefined,
    label: (i) => `STEP 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['ONE CARD,', 'ONE ACTION.'], ar: 'بطاقة واحدة، وإجراء واحد.', en: 'ONE THING · ORDER · SPACING · ONE ACTION · STATES', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO DESIGN', 'A CARD?'], ar: 'كيف تصمم بطاقة بالطريقة الصحيحة؟', art: (ctx, x, y, w, h) => { Q.anatomy(ctx, x + w / 2, y + h / 2, Math.min(w / 700, h / 560), 9, false); } },
  };
}

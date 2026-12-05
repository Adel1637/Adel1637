// "How to start a website the right way" — one fictional site (Pedal Point, an invented bike repair shop) planned step by step.
// Plan checked online on 5 Dec 2026 (Network Solutions, GoDaddy, Wix, Techjury, Bluehost; Design Academy, Perrill, Designups,
// Kukoo Creative on content first; HostAfrica, Magier on builder vs code; Scrimba, Bootstrap.build, SoFast on domain and hosting).
// No statistic and no price is quoted. Shop, texts, address and domain are fictional; tool names are written as text (no logos).
export function makeWebsite(M, K) {
  const { E } = M;
  const { F, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const UI = 'Inter', CODE = 'Code', SF = 'Geist';
  const LINE = '#3A3B42', DIM = '#A3A3AC', INK = '#E6E6EA', GRN = '#30A46C', RED = '#E5484D';
  const BG = '#1F2024', BAR = '#2A2B30';
  const S_INK = '#18181B', S_DIM = '#6B6B73', S_LINE = '#E4E4E7', S_BLUE = '#2563EB';
  const URL = 'pedalpoint-bikes.com';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const circle = (c, x, y, r, fill, stroke, lw = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
  const ln = (c, col, w, pts, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); };
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const stage = (ctx) => rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
  const typed = (s, v, a, dur) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, (v - a) / dur))));
  const pill = (c, s, x, y, bg, col = '#FFFFFF', fs = 14, align = 'center') => { c.font = `700 ${fs}px ${UI}`; const w = c.measureText(s).width + fs * 2, h = fs * 2.4, x0 = align === 'center' ? x - w / 2 : x; rr(c, x0, y - h / 2, w, h, h / 2, bg); T(c, s, x0 + w / 2, y + fs * 0.36, fs, 700, col, 'center', UI); return w; };
  function label(ctx, s, x, y, p) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(0, (1 - Math.min(1, p)) * 14); T(ctx, s, x, y + 11, 30, 700, '#FFFFFF', 'left', UI); ctx.restore(); }

  // ---------- window chrome (local coords) ----------
  function chrome(c, w, h, title, bg = BG) {
    c.save(); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 18; rr(c, 0, 0, w, h, 14, bg); c.restore();
    c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 14); c.clip();
    c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = BAR; c.fillRect(0, 0, w, 44); c.fillStyle = LINE; c.fillRect(0, 44, w, 1);
    [0, 1, 2].forEach((i) => circle(c, 24 + i * 22, 22, 6.5, '#5A5B63'));
    if (title) T(c, title, w / 2, 28, 15, 500, DIM, 'center', UI);
  }
  const endChrome = (c, w, h) => { c.restore(); rr(c, 0, 0, w, h, 14, null, '#45464E', 1.5); };

  // ---------- code text (markdown only here) ----------
  function md(c, s, x, y, fs, alpha = 1) {
    if (alpha <= 0) return; c.save(); c.globalAlpha *= alpha;
    const m = /^([A-Za-z ]+:)(.*)$/.exec(s);
    if (/^#/.test(s)) T(c, s, x, y, fs, 500, '#7DB7FF', 'left', CODE);
    else if (m) { c.font = `400 ${fs}px ${CODE}`; T(c, m[1], x, y, fs, 400, '#F9E07A', 'left', CODE); T(c, m[2], x + c.measureText(m[1]).width, y, fs, 400, INK, 'left', CODE); }
    else T(c, s, x, y, fs, 400, INK, 'left', CODE);
    c.restore();
  }

  // =====================================================================================================
  // the fictional site — one layout, drawn finished or as a wireframe (gray boxes)
  // =====================================================================================================
  function layout(w) {
    const m = w < 600, P = m ? 22 : 40;
    if (!m) {
      const ix = Math.round(w * 0.55), cw = (w - 2 * P - 40) / 3;
      return { m, P, nav: [P, 18, w - 2 * P, 26], title: [P, 92, ix - P - 30, 92], sub: [P, 196, ix - P - 40, 46], b1: [P, 262, 150, 40], b2: [P + 162, 262, 112, 40],
        img: [ix, 80, w - P - ix, 222], svc: [P, 340, 120, 24], cards: [0, 1, 2].map((i) => [P + i * (cw + 20), 376, cw, 128]), hours: [P, 528, w - 2 * P, 44],
        how: [P, 600, w - 2 * P, 150] };
    }
    return { m, P, nav: [P, 18, w - 2 * P, 26], title: [P, 84, w - 2 * P, 76], sub: [P, 172, w - 2 * P, 66], b1: [P, 254, 176, 46], b2: null,
      img: [P, 322, w - 2 * P, 176], svc: [P, 528, 120, 24], cards: [0, 1, 2].map((i) => [P, 566 + i * 124, w - 2 * P, 108]), hours: [P, 940, w - 2 * P, 44], how: null };
  }
  function bike(c, cx, cy, s, col) {
    const r = 26 * s, d = 44 * s;
    c.save(); c.strokeStyle = col; c.lineWidth = 4 * s; c.lineCap = 'round'; c.lineJoin = 'round';
    [-1, 1].forEach((k) => { c.beginPath(); c.arc(cx + k * d, cy, r, 0, TAU); c.stroke(); });
    c.beginPath(); c.moveTo(cx - d, cy); c.lineTo(cx - 8 * s, cy - 2 * s); c.lineTo(cx + 22 * s, cy - 34 * s); c.lineTo(cx - 18 * s, cy - 34 * s); c.lineTo(cx - 8 * s, cy - 2 * s);
    c.moveTo(cx + 22 * s, cy - 34 * s); c.lineTo(cx + d, cy); c.moveTo(cx - 18 * s, cy - 34 * s); c.lineTo(cx - 22 * s, cy - 44 * s); c.moveTo(cx - 30 * s, cy - 44 * s); c.lineTo(cx - 14 * s, cy - 44 * s);
    c.moveTo(cx + 22 * s, cy - 34 * s); c.lineTo(cx + 26 * s, cy - 48 * s); c.lineTo(cx + 36 * s, cy - 50 * s); c.stroke();
    c.restore();
  }
  const SVC = [['Flat tire', 'Fixed while you wait.'], ['Brakes', 'Checked and adjusted.'], ['Gears', 'Tuned to shift smoothly.']];
  function svcIcon(c, i, x, y, col) {
    if (i === 0) { circle(c, x, y, 9, null, col, 2.4); circle(c, x, y, 3, col); }
    if (i === 1) { c.save(); c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y, 9, 0.6, TAU - 0.6); c.stroke(); c.restore(); ln(c, col, 2.4, [[x + 2, y], [x + 10, y]]); }
    if (i === 2) { c.save(); c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; c.moveTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); c.lineTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); } c.stroke(); c.restore(); circle(c, x, y, 5, null, col, 2.4); }
  }
  function brand(c, x, y, fs) { circle(c, x + 9, y - fs * 0.32, 9, null, S_INK, 2.4); ln(c, S_INK, 2, [[x + 9, y - fs * 0.32 - 9], [x + 9, y - fs * 0.32 + 9]]); ln(c, S_INK, 2, [[x, y - fs * 0.32], [x + 18, y - fs * 0.32]]); T(c, 'Pedal Point', x + 26, y, fs, 700, S_INK, 'left', SF); }
  function navLinks(c, w, L, o = {}) {
    if (L.m) { [-6, 0, 6].forEach((d) => ln(c, S_INK, 2.2, [[w - L.P - 18, 31 + d], [w - L.P, 31 + d]])); return; }
    let x = w - L.P; ['Contact', 'About', 'Services'].forEach((s) => { c.font = `500 14px ${SF}`; T(c, s, x, 36, 14, 500, S_DIM, 'right', SF); x -= c.measureText(s).width + 26; });
  }
  function drawFinal(c, w, h, L) {
    c.fillStyle = '#FAFAF9'; c.fillRect(0, 0, w, h);
    brand(c, L.P, 37, L.m ? 17 : 18); navLinks(c, w, L);
    c.fillStyle = S_LINE; c.fillRect(0, 58, w, 1);
    const [tx, ty] = L.title, fs = L.m ? 30 : 40;
    T(c, 'Bike repairs', tx, ty + fs * 0.95, fs, 700, S_INK, 'left', SF); T(c, 'in 24 hours.', tx, ty + fs * 2.05, fs, 700, S_INK, 'left', SF);
    const sub = L.m ? ['Flat tire, brakes, gears. Drop it', 'off in the morning, ride home', 'tonight.'] : ['Flat tire, brakes, gears. Drop it off in', 'the morning, ride home tonight.'];
    sub.forEach((s, i) => T(c, s, L.sub[0], L.sub[1] + 16 + i * 22, L.m ? 15 : 16, 500, S_DIM, 'left', SF));
    const [bx, by, bw, bh] = L.b1; rr(c, bx, by, bw, bh, bh / 2, S_BLUE); T(c, 'Book a repair', bx + bw / 2, by + bh / 2 + 5, 14, 600, '#FFFFFF', 'center', SF);
    if (L.b2 && !L.noB2) { const [x2, y2, w2, h2] = L.b2; rr(c, x2, y2, w2, h2, h2 / 2, null, '#D4D4D8', 1.5); T(c, 'Services', x2 + w2 / 2, y2 + h2 / 2 + 5, 14, 600, S_INK, 'center', SF); }
    const [ix, iy, iw, ih] = L.img; rr(c, ix, iy, iw, ih, 14, '#E6ECF3'); circle(c, ix + iw * 0.78, iy + ih * 0.26, ih * 0.11, '#F6D38A'); rr(c, ix, iy + ih * 0.78, iw, ih * 0.22, 0, '#D5DDE8'); c.save(); c.beginPath(); c.roundRect(ix, iy, iw, ih, 14); c.clip(); rr(c, ix, iy + ih * 0.78, iw, ih * 0.22, 0, '#D5DDE8'); c.restore();
    bike(c, ix + iw / 2, iy + ih * 0.66, ih / 150, '#1F2A3A');
    T(c, 'Services', L.svc[0], L.svc[1] + 20, L.m ? 20 : 22, 700, S_INK, 'left', SF);
    L.cards.forEach(([x, y, cw, ch], i) => {
      rr(c, x, y, cw, ch, 12, '#FFFFFF', S_LINE, 1.2);
      if (L.m) { rr(c, x + 16, y + 24, 40, 40, 10, '#EEF3FE'); svcIcon(c, i, x + 36, y + 44, S_BLUE); T(c, SVC[i][0], x + 72, y + 44, 16, 700, S_INK, 'left', SF); T(c, SVC[i][1], x + 72, y + 68, 13.5, 500, S_DIM, 'left', SF); return; }
      rr(c, x + 16, y + 16, 40, 40, 10, '#EEF3FE'); svcIcon(c, i, x + 36, y + 36, S_BLUE);
      T(c, SVC[i][0], x + 16, y + 84, 16, 700, S_INK, 'left', SF); T(c, SVC[i][1], x + 16, y + 106, 13.5, 500, S_DIM, 'left', SF);
    });
    const [hx, hy, hw, hh] = L.hours; rr(c, hx, hy, hw, hh, 10, '#F1F3F6');
    T(c, 'Open Mon–Sat · 9:00–19:00', hx + 16, hy + hh / 2 + 5, 14, 600, S_INK, 'left', SF);
    if (!L.m) T(c, '14 Market Street', hx + hw - 16, hy + hh / 2 + 5, 14, 500, S_DIM, 'right', SF);
    if (L.how) {
      const [x, y, hw2] = L.how; T(c, 'How it works', x, y + 20, 22, 700, S_INK, 'left', SF);
      ['Book online', 'Drop it off', 'Ride home'].forEach((s, i) => { const cx = x + i * (hw2 / 3); circle(c, cx + 18, y + 70, 18, S_INK); T(c, String(i + 1), cx + 18, y + 76, 16, 700, '#FFFFFF', 'center', SF); T(c, s, cx + 48, y + 76, 16, 600, S_INK, 'left', SF); });
    }
  }
  // gray boxes in the same places; rv(i) = how far box i has sprung in
  function drawWire(c, w, h, L, rv = () => 1) {
    c.fillStyle = '#FAFAF9'; c.fillRect(0, 0, w, h);
    let n = 0;
    const box = (r, lab, opt = {}) => {
      const p = rv(n++); if (p <= 0 || !r) return; const [x, y, bw, bh] = r;
      c.save(); c.globalAlpha *= Math.min(1, p); c.translate(x + bw / 2, y + bh / 2); c.scale(0.9 + 0.1 * Math.min(1, p), 0.9 + 0.1 * Math.min(1, p)); c.translate(-(x + bw / 2), -(y + bh / 2));
      rr(c, x, y, bw, bh, opt.r || 8, opt.fill || '#ECECEF'); c.setLineDash([6, 5]); rr(c, x, y, bw, bh, opt.r || 8, null, opt.stroke || '#B4B4BB', 1.5); c.setLineDash([]);
      if (opt.cross) { ln(c, '#C9C9CF', 1.5, [[x + 10, y + 10], [x + bw - 10, y + bh - 10]]); ln(c, '#C9C9CF', 1.5, [[x + bw - 10, y + 10], [x + 10, y + bh - 10]]); }
      if (lab) { c.font = `500 12px ${CODE}`; const tw = c.measureText(lab).width + 14; rr(c, x + bw / 2 - tw / 2, y + bh / 2 - 12, tw, 22, 6, '#FAFAF9'); T(c, lab, x + bw / 2, y + bh / 2 + 4, 12, 500, opt.stroke === '#93B4F5' ? S_BLUE : '#7A7A83', 'center', CODE); }
      c.restore();
    };
    box(L.nav, 'Logo · menu'); box(L.title, 'Headline'); box(L.sub, 'Text'); box(L.b1, 'Main button', { stroke: '#93B4F5', fill: '#EEF3FE', r: 20 }); box(L.b2, 'Link', { r: 20 });
    box(L.img, 'Photo', { cross: true }); box(L.svc, 'Title'); L.cards.forEach((r) => box(r, 'Service')); box(L.hours, 'Hours · address'); box(L.how, '3 steps');
  }
  // o: { wire: true } gray boxes; { wipe: 0..1, from: 'left'|'right' } finished part revealed over the wireframe
  function site(c, w, h, o = {}) {
    const L = layout(w); L.noB2 = o.noB2;
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (o.wipe === undefined) { if (o.wire) drawWire(c, w, h, L, o.rv); else drawFinal(c, w, h, L); c.restore(); return; }
    drawWire(c, w, h, L, o.rv);
    const k = Math.max(0, Math.min(1, o.wipe)), right = o.from === 'right', x0 = right ? w * (1 - k) : 0, x1 = right ? w : w * k;
    if (k > 0) { c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, h); c.clip(); drawFinal(c, w, h, L); c.restore(); }
    if (k > 0 && k < 1) { const xl = right ? x0 : x1; const g = c.createLinearGradient(xl - 30, 0, xl + 30, 0); g.addColorStop(0, 'rgba(37,99,235,0)'); g.addColorStop(0.5, 'rgba(37,99,235,0.35)'); g.addColorStop(1, 'rgba(37,99,235,0)'); c.fillStyle = g; c.fillRect(xl - 30, 0, 60, h); c.fillStyle = S_BLUE; c.fillRect(xl - 1.5, 0, 3, h); }
    c.restore();
  }
  const WW = 860, WH = 600;
  function browserSite(c, v, o = {}, bh = WH) {
    chrome(c, WW, bh, null, '#26272C');
    rr(c, 92, 8, 200, 36, 10, BG); T(c, 'Pedal Point', 116, 31, 14, 500, INK, 'left', UI);
    c.fillStyle = BG; c.fillRect(0, 45, WW, 44); rr(c, 60, 53, 600, 28, 14, '#2C2D33'); T(c, o.url || URL, 82, 72, 14, 500, DIM, 'left', UI);
    c.save(); c.translate(0, 89); site(c, WW, bh - 89, o); c.restore();
    endChrome(c, WW, bh);
  }
  // a phone with real proportions (1:2.1)
  function phone(ctx, px, py, pw, draw) {
    const ph = pw * 2.1, R = pw * 0.12, b = pw * 0.03;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b, u = sw / 400;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); ctx.translate(sx, sy); ctx.scale(u, u);
    const H = sh / u; ctx.fillStyle = '#FAFAF9'; ctx.fillRect(0, 0, 400, H);
    T(ctx, '9:41', 36, 38, 16, 600, S_INK, 'left', SF); rr(ctx, 145, 13, 110, 32, 16, '#0B0B0D'); rr(ctx, 334, 26, 26, 12, 4, null, S_INK, 1.4); rr(ctx, 336, 28, 18, 8, 2, S_INK);
    ctx.save(); ctx.translate(0, 56); draw(ctx, H - 56); ctx.restore();
    rr(ctx, 130, H - 16, 140, 5, 2.5, S_INK);
    ctx.restore();
  }
  const phoneSite = (ctx, px, py, pw, o = {}) => phone(ctx, px, py, pw, (c, H) => site(c, 400, H, o));

  // =====================================================================================================
  // the five steps (860 x 600 windows)
  // =====================================================================================================
  // 1. one goal -> one main button
  function goalWin(c, v, o = {}) {
    chrome(c, WW, WH, 'goal.txt');
    const st = o.still;
    T(c, 'What should a visitor do on this site?', 40, 100, 19, 500, DIM, 'left', UI);
    const ans = 'Book a repair.', s = st ? ans : typed(ans, v, 0.8, 0.9);
    T(c, s, 40, 164, 46, 700, '#FFFFFF', 'left', SF);
    if (!st && v < 2.4 && Math.floor(v * 2.2) % 2 === 0) { c.font = `700 46px ${SF}`; c.fillStyle = '#3B82F6'; c.fillRect(44 + c.measureText(s).width, 126, 4, 48); }
    const p = st ? 1 : sp(v, 2.4);
    if (p > 0) {
      const k = 780 / 860, X = 40, Y = 202 + (1 - p) * 24;
      c.save(); c.globalAlpha *= Math.min(1, p);
      c.save(); c.beginPath(); c.roundRect(X, Y, 780, 370, 12); c.clip(); c.translate(X, Y); c.scale(k, k); site(c, 860, 370 / k, { noB2: true }); c.restore();
      rr(c, X, Y, 780, 370, 12, null, '#45464E', 1.2);
      const L = layout(860), [bx, by, bw, bh] = L.b1, rp = st ? 1 : sp(v, 3.4), pulse = st ? 0 : (Math.sin(v * 3) + 1) * 0.5;
      if (rp > 0) {
        c.save(); c.globalAlpha *= Math.min(1, rp); c.strokeStyle = '#3B82F6'; c.lineWidth = 3; c.beginPath(); c.roundRect(X + (bx - 8) * k - pulse * 3, Y + (by - 8) * k - pulse * 3, (bw + 16) * k + pulse * 6, (bh + 16) * k + pulse * 6, 30); c.stroke();
        ln(c, '#3B82F6', 2.5, [[X + (bx + bw + 12) * k, Y + (by + bh / 2) * k], [X + (bx + bw + 60) * k, Y + (by + bh / 2) * k]]);
        pill(c, 'One main button', X + (bx + bw + 64) * k, Y + (by + bh / 2) * k, 'rgba(37,99,235,0.95)', '#FFFFFF', 14, 'left');
        c.restore();
      }
      c.restore();
    }
    endChrome(c, WW, WH);
  }
  // 2. the real words before the design
  const CONTENT = ['# Bike repairs in 24 hours.', 'Flat tire, brakes, gears. Drop it off', 'in the morning, ride home tonight.', '## Services', 'Flat tire · Brakes · Gears', 'Open: Mon–Sat, 9:00–19:00', 'Address: 14 Market Street'];
  function photo(c, k, x, y, w, h) {
    c.save(); c.beginPath(); c.roundRect(x, y, w, h, 8); c.clip();
    if (k === 0) { c.fillStyle = '#DCE4EE'; c.fillRect(x, y, w, h); rr(c, x + w * 0.15, y + h * 0.3, w * 0.7, h * 0.7, 4, '#F4F1EA'); rr(c, x + w * 0.15, y + h * 0.22, w * 0.7, h * 0.14, 3, '#2563EB'); rr(c, x + w * 0.42, y + h * 0.55, w * 0.16, h * 0.45, 2, '#8A6F55'); rr(c, x + w * 0.2, y + h * 0.48, w * 0.16, h * 0.22, 2, '#BFD3EA'); rr(c, x + w * 0.64, y + h * 0.48, w * 0.16, h * 0.22, 2, '#BFD3EA'); }
    if (k === 1) { c.fillStyle = '#E9E4DA'; c.fillRect(x, y, w, h); rr(c, x, y + h * 0.62, w, h * 0.12, 0, '#8A6F55'); [0.2, 0.32, 0.44, 0.56].forEach((q, i) => ln(c, '#4A4B52', 3, [[x + w * q, y + h * 0.18], [x + w * q, y + h * (0.4 + (i % 2) * 0.08)]])); circle(c, x + w * 0.78, y + h * 0.4, h * 0.14, null, '#4A4B52', 3); }
    if (k === 2) { c.fillStyle = '#E6ECF3'; c.fillRect(x, y, w, h); rr(c, x, y + h * 0.8, w, h * 0.2, 0, '#D5DDE8'); bike(c, x + w / 2, y + h * 0.66, h / 130, '#1F2A3A'); }
    c.restore();
  }
  function contentWin(c, v, o = {}) {
    chrome(c, WW, WH, 'content.md — pedal-point');
    const st = o.still, cut = st ? 1 : ez(v, 0.6, 1.2), gone = st ? 1 : ez(v, 1.6, 2.0);
    if (gone < 1) { c.save(); c.globalAlpha *= 1 - gone; const s = 'Lorem ipsum dolor sit amet, consectetur.'; T(c, s, 40, 100, 21, 400, '#A3A3AC', 'left', CODE); c.font = `400 21px ${CODE}`; c.fillStyle = RED; c.fillRect(40, 93, c.measureText(s).width * cut, 2.5); c.restore(); }
    let t = 2.0;
    CONTENT.forEach((s, i) => { const a = t; t += s.length * 0.03 + 0.2; if (!st && v < a) return; const y = 100 + i * 40; T(c, String(i + 1), 24, y, 15, 400, '#5B5E68', 'right', CODE); md(c, st ? s : typed(s, v, a, s.length * 0.03), 40, y, 20); });
    const pp = st ? 1 : ez(v, t + 0.2, t + 0.5);
    if (pp > 0) { c.save(); c.globalAlpha *= pp; T(c, 'PHOTOS', 40, 410, 13, 700, DIM, 'left', UI); c.restore(); }
    ['shop-front.jpg', 'workbench.jpg', 'bike.jpg'].forEach((n, i) => { const p = st ? 1 : sp(v, t + 0.3 + i * 0.3); if (p <= 0) return; const x = 40 + i * 262; c.save(); c.globalAlpha *= Math.min(1, p); c.translate(0, (1 - Math.min(1, p)) * 18); photo(c, i, x, 426, 244, 122); T(c, n, x, 574, 13, 500, DIM, 'left', CODE); c.restore(); });
    endChrome(c, WW, WH);
  }
  // 3. the pages, then the menu they become
  const NODES = [['Services', 190], ['About', 430], ['Contact', 670]];
  function node(c, s, cx, y, on, p) { if (p <= 0) return; c.save(); c.globalAlpha *= Math.min(1, p); c.translate(cx, y + 30); c.scale(0.8 + 0.2 * Math.min(1, p), 0.8 + 0.2 * Math.min(1, p)); rr(c, -95, -30, 190, 60, 12, on ? S_BLUE : '#2A2B30', on ? null : '#4A4B52', 1.5); rr(c, -95 + 16, -14, 22, 28, 3, null, on ? '#FFFFFF' : DIM, 2); T(c, s, -95 + 50, 7, 19, 600, '#FFFFFF', 'left', UI); c.restore(); }
  function pagesWin(c, v, o = {}) {
    chrome(c, WW, WH, 'sitemap');
    const st = o.still, a = (t) => (st ? 1 : sp(v, t));
    T(c, 'PAGES', 40, 84, 13, 700, DIM, 'left', UI);
    node(c, 'Home', 430, 96, true, a(0.6));
    const lp = st ? 1 : ez(v, 1.0, 1.6, E.outCubic);
    if (lp > 0) { ln(c, '#5A5B63', 2, [[430, 156], [430, 156 + 30 * lp]]); const hx = 240 * lp; ln(c, '#5A5B63', 2, [[430 - hx, 186], [430 + hx, 186]]); }
    NODES.forEach(([s, cx], i) => { const p = a(1.4 + i * 0.3); if (p > 0) ln(c, '#5A5B63', 2, [[cx, 186], [cx, 216]]); node(c, s, cx, 216, false, p); });
    const np = a(3.0);
    if (np > 0) {
      c.save(); c.globalAlpha *= Math.min(1, np); c.translate(0, (1 - Math.min(1, np)) * 20);
      T(c, 'YOUR MENU', 40, 352, 13, 700, DIM, 'left', UI);
      rr(c, 40, 368, 780, 76, 12, '#FAFAF9'); brand(c, 64, 413, 18);
      const XS = [440, 540, 626]; NODES.forEach(([s], i) => T(c, s, XS[i], 413, 15, 500, S_DIM, 'left', SF));
      rr(c, 700, 386, 104, 40, 20, S_BLUE); T(c, 'Book', 752, 411, 14, 600, '#FFFFFF', 'center', SF);
      c.restore();
      const dp = st ? 1 : ez(v, 3.4, 4.2);
      if (dp > 0) NODES.forEach(([, cx], i) => { const x2 = XS[i] + 28; ln(c, 'rgba(59,130,246,0.8)', 2, [[cx, 276], [cx, 276 + (300 - 276) * dp], [cx + (x2 - cx) * dp, 300 + (392 - 300) * dp]], [5, 5]); });
    }
    const cp = a(4.6);
    if (cp > 0) { c.save(); c.globalAlpha *= Math.min(1, cp); T(c, 'Home + 3 pages. The main action is a button, not a page.', 40, 500, 17, 500, INK, 'left', UI); pill(c, '4 pages to start', 40, 548, 'rgba(48,164,108,0.95)', '#FFFFFF', 14, 'left'); c.restore(); }
    endChrome(c, WW, WH);
  }
  // 4. gray boxes, then the colors
  function wireWin(c, v, o = {}) {
    chrome(c, WW, WH, 'Home — wireframe');
    const st = o.still, rv = (i) => (st ? 1 : sp(v, 0.5 + i * 0.2)), wipe = st ? 0.5 : 0.5 * ez(v, 4.4, 5.6, E.inOutCubic);
    c.save(); c.translate(0, 45); site(c, WW, WH - 45, { rv, wipe, from: 'right' }); c.restore();
    const p1 = st ? 1 : sp(v, 3.2), p2 = st ? 1 : sp(v, 5.8);
    if (p1 > 0) { c.save(); c.globalAlpha *= Math.min(1, p1); pill(c, '1 · Gray boxes', 215, 560, 'rgba(24,24,27,0.92)', '#FFFFFF', 15); c.restore(); }
    if (p2 > 0) { c.save(); c.globalAlpha *= Math.min(1, p2); pill(c, '2 · Then colors', 645, 560, 'rgba(37,99,235,0.95)', '#FFFFFF', 15); c.restore(); }
    endChrome(c, WW, WH);
  }
  // 5. builder or code, then domain + hosting
  function buildWin(c, v, o = {}) {
    chrome(c, WW, WH, 'Build and publish');
    const st = o.still, a = (t) => (st ? 1 : sp(v, t));
    const card = (x, p, ico, h, s1, s2) => { if (p <= 0) return; c.save(); c.globalAlpha *= Math.min(1, p); c.translate(0, (1 - Math.min(1, p)) * 20); rr(c, x, 72, 370, 210, 14, '#26272C', '#45464E', 1.2); rr(c, x + 24, 96, 56, 56, 14, '#2F3B52'); ico(x + 52, 124); T(c, h, x + 24, 192, 24, 700, '#FFFFFF', 'left', UI); T(c, s1, x + 24, 222, 16, 500, INK, 'left', UI); T(c, s2, x + 24, 256, 14, 500, DIM, 'left', UI); c.restore(); };
    card(40, a(0.6), (x, y) => { [[-12, -12], [2, -12], [-12, 2]].forEach(([dx, dy]) => rr(c, x + dx, y + dy, 10, 10, 2, null, '#C8E1FF', 2)); c.save(); c.translate(x + 4, y + 2); c.scale(0.55, 0.55); K.cursor(c, 0, 0); c.restore(); }, 'Visual builder', 'Fast. No code to write.', 'Framer · Webflow · WordPress');
    card(450, a(1.0), (x, y) => { ln(c, '#C8E1FF', 2.6, [[x - 6, y - 10], [x - 16, y], [x - 6, y + 10]]); ln(c, '#C8E1FF', 2.6, [[x + 6, y - 10], [x + 16, y], [x + 6, y + 10]]); ln(c, '#C8E1FF', 2.6, [[x + 3, y - 13], [x - 3, y + 13]]); }, 'Code', 'Learn it. Control everything.', 'HTML · CSS · JavaScript');
    const orp = a(1.4); if (orp > 0) { c.save(); c.globalAlpha *= Math.min(1, orp); circle(c, 430, 177, 24, BG, '#45464E', 1.5); T(c, 'or', 430, 183, 16, 700, INK, 'center', UI); c.restore(); }
    const d = a(2.8), hst = a(3.4);
    if (d > 0) { c.save(); c.globalAlpha *= Math.min(1, d); rr(c, 40, 316, 370, 140, 14, '#26272C', '#45464E', 1.2); T(c, 'DOMAIN', 64, 350, 13, 700, DIM, 'left', UI); T(c, URL, 64, 388, 19, 500, '#86EFAC', 'left', CODE); T(c, 'The address. Renewed every year.', 64, 428, 15, 500, INK, 'left', UI); c.restore(); }
    if (hst > 0) {
      c.save(); c.globalAlpha *= Math.min(1, hst); ln(c, '#5A5B63', 2.5, [[418, 386], [442, 386]]); ln(c, '#5A5B63', 2.5, [[434, 378], [442, 386], [434, 394]]);
      rr(c, 450, 316, 370, 140, 14, '#26272C', '#45464E', 1.2); T(c, 'HOSTING', 474, 350, 13, 700, DIM, 'left', UI);
      ['index.html', 'style.css', 'photos/'].forEach((s, i) => T(c, s, 474 + i * 112, 388, 15, 500, INK, 'left', CODE)); T(c, 'Where the files live.', 474, 428, 15, 500, INK, 'left', UI); c.restore();
    }
    const lv = a(4.6);
    if (lv > 0) { c.save(); c.globalAlpha *= Math.min(1, lv); c.translate(0, (1 - Math.min(1, lv)) * 16); rr(c, 40, 484, 780, 72, 12, 'rgba(48,164,108,0.14)', GRN, 1.5); circle(c, 72, 520, 11, GRN); ln(c, '#FFFFFF', 2.4, [[66, 520], [71, 525], [78, 515]]); T(c, 'Live:', 96, 527, 18, 700, '#FFFFFF', 'left', UI); T(c, 'https://' + URL, 150, 527, 18, 500, '#86EFAC', 'left', CODE); c.restore(); }
    endChrome(c, WW, WH);
  }

  // =====================================================================================================
  // vignettes (Short coords; window at 110, 420)
  // =====================================================================================================
  const WX = 110, WY = 420;
  const at = (ctx, v, fn) => { const pa = ez(v, 0.2, 0.9, E.outCubic); ctx.save(); ctx.globalAlpha *= pa; ctx.translate(WX, WY + (1 - pa) * 40); fn(); ctx.restore(); };
  const LB = { goal: 'The goal', content: 'The content', pages: 'The pages', wire: 'The wireframe', build: 'Build and publish' };
  const DRAW = { goal: goalWin, content: contentWin, pages: pagesWin, wire: wireWin, build: buildWin };
  const HT = { goal: [[0.8, 'type', 'type'], [2.4, 'preview', 'pop', { pitch: 'D5' }], [3.4, 'button', 'bell', { pitch: 'A5' }]],
    content: [[0.6, 'cross', 'tick'], [1.6, 'remove', 'whoosh', { len: 0.25 }], [2.0, 'type', 'type'], [3.4, 'type', 'type'], [5.0, 'type', 'type'], [7.6, 'photos', 'pop', { pitch: 'A5' }]],
    pages: [[0.6, 'home', 'pop', { pitch: 'D5' }], [1.4, 'page', 'pop', { pitch: 'E5' }], [1.7, 'page', 'pop', { pitch: 'F#5' }], [2.0, 'page', 'pop', { pitch: 'A5' }], [3.0, 'menu', 'whoosh', { len: 0.35 }], [4.6, 'ok', 'tick']],
    wire: [[0.5, 'box', 'tick'], [1.1, 'box', 'tick'], [1.7, 'box', 'tick'], [2.3, 'box', 'tick'], [4.4, 'colors', 'whoosh', { len: 0.5 }], [5.8, 'pill', 'pop', { pitch: 'A5' }]],
    build: [[0.6, 'card', 'pop', { pitch: 'D5' }], [1.0, 'card', 'pop', { pitch: 'E5' }], [2.8, 'domain', 'click'], [3.4, 'hosting', 'click'], [4.6, 'live', 'bell', { pitch: 'A5' }]] };
  const V = {};
  Object.keys(DRAW).forEach((key) => { V[key] = { draw(ctx, v) { stage(ctx); label(ctx, LB[key], 112, 378, ez(v, 0.3, 1.0)); at(ctx, v, () => DRAW[key](ctx, v)); }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [0.4, 'label', 'tick'], ...HT[key]] }; });

  // ---------- the steps as a checklist (recap, cover) ----------
  const IC = '#C8E1FF';
  const ICON = {
    goal: (c, x, y) => { circle(c, x, y, 20, null, IC, 2.5); circle(c, x, y, 11, null, IC, 2.5); circle(c, x, y, 3.5, IC); },
    content: (c, x, y) => { rr(c, x - 18, y - 22, 36, 44, 5, null, IC, 2.5); [-8, 0, 8].forEach((d, i) => ln(c, IC, 2.5, [[x - 10, y + d], [x + (i === 2 ? 2 : 10), y + d]])); },
    pages: (c, x, y) => { rr(c, x - 8, y - 22, 16, 14, 3, null, IC, 2.4); ln(c, IC, 2.2, [[x, y - 8], [x, y]]); ln(c, IC, 2.2, [[x - 16, y], [x + 16, y]]); [-16, 0, 16].forEach((d) => { ln(c, IC, 2.2, [[x + d, y], [x + d, y + 6]]); rr(c, x + d - 6, y + 6, 12, 14, 3, null, IC, 2.2); }); },
    wire: (c, x, y) => { rr(c, x - 20, y - 18, 40, 36, 5, null, IC, 2.5); rr(c, x - 13, y - 11, 16, 10, 2, null, IC, 2); ln(c, IC, 2, [[x - 13, y + 7], [x + 13, y + 7]]); rr(c, x + 6, y - 11, 7, 10, 2, null, IC, 2); },
    build: (c, x, y) => { circle(c, x, y, 20, null, IC, 2.5); ln(c, IC, 2.2, [[x - 20, y], [x + 20, y]]); c.save(); c.strokeStyle = IC; c.lineWidth = 2.2; c.beginPath(); c.ellipse(x, y, 9, 20, 0, 0, TAU); c.stroke(); c.restore(); },
  };
  const STEPS = [['goal', 'One goal, one main button'], ['content', 'Real content before design'], ['pages', '4 to 5 pages'], ['wire', 'Gray boxes before colors'], ['build', 'Build it, then publish']];
  function checklist(ctx, cx, cy, sc, v, anim = true) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -720);
    STEPS.forEach(([k, name], i) => {
      const p = anim ? Math.min(1, spr(v, 0.2 + i * 0.3, { stiffness: 260, damping: 16 })) : 1; if (p <= 0) return;
      const y = 440 + i * 140; ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * 40, 0);
      rr(ctx, 120, y - 56, 840, 112, 18, '#26272C', LINE, 1.5);
      T(ctx, `0${i + 1}`, 150, y + 9, 22, 600, '#5B5B63', 'left', F.mono);
      rr(ctx, 206, y - 34, 68, 68, 16, '#2F3B52'); ICON[k](ctx, 240, y);
      T(ctx, name, 300, y + 10, 29, 600, '#EDEDF0', 'left', UI);
      ok(ctx, 912, y, true, anim ? sp(v, 0.6 + i * 0.3) : 1, 20);
      ctx.restore();
    });
    ctx.restore();
  }
  const recapVig = { draw(ctx, v) { stage(ctx); checklist(ctx, 540, 735, 1.0, v); }, hits: [[0, 'list', 'riser', { len: 0.9 }], [0.6, 'row', 'pop', { pitch: 'D5' }], [0.9, 'row', 'pop', { pitch: 'E5' }], [1.2, 'row', 'pop', { pitch: 'F#5' }], [1.5, 'row', 'pop', { pitch: 'A5' }], [1.8, 'row', 'pop', { pitch: 'B5' }]] };

  // ---------- hook art: the wireframe turns into the finished site, then the phone ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.45 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.18 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const WIPE = [0.8, 2.6], PH = 3.4, LIVE = 4.8;
  function heroArt(ctx, v, t, long) {
    const rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const s = long ? 0.98 : 1.08, bx = long ? 1010 : 76, by = (long ? 250 : 790) + rise * 70;
    const zk = long ? 1 + 0.06 * ez(v, 2.0, 7.5, E.inOutCubic) : 1;
    glow(ctx, bx + WW * s / 2, by + WH * s / 2, 900, 0.9 + 0.1 * Math.sin(v * 1.1));
    ctx.save(); ctx.translate(bx + WW * s / 2, by + WH * s / 2); ctx.scale(zk, zk); ctx.translate(-(bx + WW * s / 2), -(by + WH * s / 2));
    ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); browserSite(ctx, v, { wipe: ez(v, WIPE[0], WIPE[1], E.inOutCubic), from: 'left' }, long ? WH : 860); ctx.restore();
    const pp = Math.min(1, spr(v, PH, { stiffness: 240, damping: 15 }));
    if (pp > 0) { const pw = long ? 230 : 290, px = long ? 1640 : 730, py = (long ? 470 : 1200) + (1 - pp) * 80; ctx.save(); ctx.globalAlpha = Math.min(1, pp * 1.5); phoneSite(ctx, px, py, pw, {}); ctx.restore(); }
    if (long) { const lp = Math.min(1, spr(v, LIVE, { stiffness: 260, damping: 15 })); if (lp > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, lp); ctx.translate(1060, 840 + (1 - lp) * 30); rr(ctx, 0, 0, 470, 60, 30, 'rgba(48,164,108,0.95)'); T(ctx, 'Live · ' + URL, 235, 38, 20, 700, '#FFFFFF', 'center', UI); ctx.restore(); } }
    ctx.restore();
  }
  const hookHits = [[0, 'page', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], [WIPE[0], 'colors', 'whoosh', { len: 0.6 }], [WIPE[1], 'done', 'pop', { pitch: 'E5' }], [PH, 'phone', 'whoosh', { len: 0.35 }], [PH + 0.1, 'phone', 'pop', { pitch: 'A5' }]];
  const hookHitsLong = [...hookHits, [LIVE, 'live', 'bell', { pitch: 'B5' }]];
  return { V, recapVig, heroArt, checklist, hookHits, hookHitsLong };
}

export function websiteTopic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['goal', ['ONE', 'GOAL.'], 'WHAT SHOULD A VISITOR DO ON YOUR SITE?', 'حدّد هدفًا واحدًا: ماذا يجب أن يفعل الزائر؟', 'ONE GOAL = ONE MAIN BUTTON.', 'هدف واحد يعني زرًّا رئيسيًا واحدًا.',
      ['MISTAKE:', 'A SITE FOR EVERYTHING.'], 'FIVE BUTTONS, AND NOBODY KNOWS WHERE TO CLICK.', 'خطأ شائع: خمسة أزرار، ولا أحد يعرف أين يضغط.'],
    ['content', ['CONTENT', 'BEFORE DESIGN.'], 'REAL TITLES, REAL TEXT, REAL PHOTOS.', 'اكتب المحتوى قبل التصميم: عناوين ونصوص وصور حقيقية.', 'NO LOREM IPSUM: THE DESIGN FOLLOWS THE WORDS.', 'بلا نص وهمي: التصميم يتبع الكلمات.',
      ['MISTAKE:', 'DESIGN WITH FAKE TEXT.'], 'THE LAYOUT BREAKS WHEN THE REAL TEXT ARRIVES.', 'خطأ شائع: التصميم ينكسر عند وصول النص الحقيقي.'],
    ['pages', ['4 TO 5', 'PAGES.'], 'MAP YOUR PAGES BEFORE YOU BUILD THEM.', 'ارسم خريطة الصفحات: من 4 إلى 5 صفحات تكفي للبداية.', 'YOUR SITEMAP BECOMES YOUR MENU.', 'خريطة الصفحات تصبح قائمة موقعك.',
      ['MISTAKE:', '12 LINKS IN THE MENU.'], 'TOO MANY CHOICES, SO NOBODY CHOOSES.', 'خطأ شائع: خيارات كثيرة، فلا يختار أحد.'],
    ['wire', ['GRAY BOXES', 'BEFORE COLORS.'], 'SKETCH WHAT GOES WHERE, THEN STYLE IT.', 'ارسم مخططًا بسيطًا قبل اختيار الألوان.', 'MOVING A GRAY BOX IS EASIER THAN REDOING A DESIGN.', 'تحريك مربع رمادي أسهل من إعادة تصميم كامل.',
      ['MISTAKE:', 'COLORS FIRST.'], 'PERFECT COLORS ON THE WRONG LAYOUT.', 'خطأ شائع: ألوان جميلة على ترتيب خاطئ.'],
    ['build', ['BUILD IT,', 'THEN PUBLISH.'], 'A VISUAL BUILDER TO GO FAST, CODE TO LEARN.', 'اختر طريقة البناء، ثم النطاق والاستضافة.', 'DOMAIN = THE ADDRESS. HOSTING = WHERE THE FILES LIVE.', 'النطاق هو العنوان، والاستضافة مكان الملفات.',
      ['MISTAKE:', 'DOMAIN = HOSTING?'], 'TWO DIFFERENT THINGS, OFTEN BOUGHT SEPARATELY.', 'خطأ شائع: الخلط بين النطاق والاستضافة.'],
  ];
  const V = Q.V;
  const items = S.map((s) => ({ kind: 'step', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], mistakeAr: s[8], vig: V[s[0]] }));
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex', '400 20px Inter', '500 20px Inter', '600 20px Inter', '700 20px Inter', '400 20px Code', '500 20px Code', '500 20px Geist', '600 20px Geist', '700 20px Geist'],
    images: {},
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO START', 'A WEBSITE?'], accent: 'WEBSITE?', ar: 'كيف تبدأ موقعك بالطريقة الصحيحة؟', en: long ? 'FIVE STEPS, AND THE MISTAKE TO AVOID AT EACH.' : undefined, art: Q.heroArt, hits: (long ? Q.hookHitsLong : Q.hookHits) || [], tags: [] },
    items,
    label: (i) => `STEP 0${i + 1} / 05`,
    recap: { title: ['GOAL FIRST,', 'CODE LAST.'], ar: 'الهدف أولًا، والكود في النهاية.', en: 'GOAL · CONTENT · PAGES · GRAY BOXES · BUILD', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO START', 'A WEBSITE?'], ar: 'كيف تبدأ موقعك بالطريقة الصحيحة؟', art: (ctx, x, y, w, h) => { Q.checklist(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 720), 9, false); } },
  };
}

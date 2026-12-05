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
      const cw = (w - 2 * P - 40) / 3;
      return { m, P, nav: [P, 18, w - 2 * P, 26], hero: [0, 59, w, 262], title: [P, 100, 420, 92], sub: [P, 204, 400, 46], b1: [P, 264, 150, 40], b2: [P + 162, 264, 128, 40],
        svc: [P, 348, 120, 24], cards: [0, 1, 2].map((i) => [P + i * (cw + 20), 384, cw, 160]), hours: [P, 566, w - 2 * P, 44], how: [P, 636, w - 2 * P, 120] };
    }
    return { m, P, nav: [P, 18, w - 2 * P, 26], hero: [0, 59, w, 300], title: [P, 140, w - 2 * P, 76], sub: [P, 226, w - 2 * P, 46], b1: [P, 290, 176, 46], b2: null,
      svc: [P, 392, 120, 24], cards: [0, 1, 2].map((i) => [P, 428 + i * 112, w - 2 * P, 96]), hours: [P, 822, w - 2 * P, 44], how: null };
  }
  // real photos (CC0, Wikimedia Commons / Unsplash), cover-fitted
  function img(c, key, x, y, w, h, r = 0, fx = 0.5, fy = 0.5) {
    const im = K.IMGS && K.IMGS[key];
    c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip();
    if (!im) { c.fillStyle = '#C9CDD3'; c.fillRect(x, y, w, h); c.restore(); return; }
    const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k;
    c.drawImage(im, x - (dw - w) * fx, y - (dh - h) * fy, dw, dh); c.restore();
  }
  const SVC = [['Flat tire', 'Fixed while you wait.', 'wheel', 0.5, 0.5], ['Brakes', 'Checked and adjusted.', 'brakes', 0.6, 0.85], ['Gears', 'Tuned to shift smoothly.', 'gears', 0.45, 0.5]];
  function brand(c, x, y, fs, col = S_INK) { const s = fs * 1.35; rr(c, x, y - fs * 0.32 - s / 2, s, s, s * 0.28, col); T(c, 'P', x + s / 2, y - fs * 0.32 + s * 0.24, s * 0.66, 700, col === S_INK ? '#FFFFFF' : S_INK, 'center', SF); T(c, 'Pedal Point', x + s + 9, y, fs, 700, col, 'left', SF); }
  function navLinks(c, w, L) {
    if (L.m) { [-6, 0, 6].forEach((d) => ln(c, S_INK, 2.2, [[w - L.P - 18, 31 + d], [w - L.P, 31 + d]])); return; }
    let x = w - L.P; ['Contact', 'About', 'Services'].forEach((s) => { c.font = `500 14px ${SF}`; T(c, s, x, 36, 14, 500, S_DIM, 'right', SF); x -= c.measureText(s).width + 26; });
  }
  function drawFinal(c, w, h, L) {
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h);
    const O = L.o || {};
    if (O.navMany) { let x = w - L.P; ['Contact', 'Events', 'Rent', 'Shop', 'FAQ', 'Gallery', 'News', 'Blog', 'Team', 'Prices', 'Services', 'Home'].forEach((s2) => { c.font = `500 14px ${SF}`; T(c, s2, x, 36, 14, 500, S_DIM, 'right', SF); x -= c.measureText(s2).width + 16; }); brand(c, L.P, 37, 18); }
    else { brand(c, L.P, 37, L.m ? 17 : 18); navLinks(c, w, L); }
    c.fillStyle = S_LINE; c.fillRect(0, 58, w, 1);
    const [hx, hy, hw, hh] = L.hero; img(c, 'hero', hx, hy, hw, hh, 0, L.m ? 0.62 : 0.5, 0.55);
    const g = L.m ? c.createLinearGradient(0, hy, 0, hy + hh) : c.createLinearGradient(0, 0, hw, 0);
    g.addColorStop(0, 'rgba(12,12,14,0.86)'); g.addColorStop(L.m ? 0.75 : 0.5, 'rgba(12,12,14,0.55)'); g.addColorStop(1, 'rgba(12,12,14,0.05)'); c.fillStyle = g; c.fillRect(hx, hy, hw, hh);
    const [tx, ty] = L.title, fs = L.m ? 30 : 40;
    if (O.wrong) {
      T(c, 'PEDAL POINT', w / 2, hy + hh / 2 + 22, 64, 700, '#FFFFFF', 'center', SF);
    } else if (O.lorem || O.longTitle) {
      const TL = O.longTitle ? ['Professional bicycle repair', 'and maintenance services', 'for every kind of bike', 'and every kind of rider.'] : ['Lorem ipsum', 'dolor sit amet.'];
      TL.forEach((s2, k) => T(c, s2, tx, ty + fs * 0.95 + k * fs * 1.1, fs, 700, '#FFFFFF', 'left', SF));
      ['Lorem ipsum dolor sit amet, consectetur', 'adipiscing elit, sed do eiusmod.'].forEach((s2, k) => T(c, s2, L.sub[0], L.sub[1] + 16 + k * 22, 16, 500, 'rgba(255,255,255,0.82)', 'left', SF));
      const [bx, by, bw, bh] = L.b1; rr(c, bx, by, bw, bh, 10, S_BLUE); T(c, 'Lorem ipsum', bx + bw / 2, by + bh / 2 + 5, 14, 600, '#FFFFFF', 'center', SF);
    } else if (O.busy) {
      T(c, 'BIKE REPAIR · CITY CENTER', tx, ty - 12, 11.5, 700, 'rgba(255,255,255,0.7)', 'left', SF);
      T(c, 'Bike repairs', tx, ty + fs * 0.95, fs, 700, '#FFFFFF', 'left', SF); T(c, 'in 24 hours.', tx, ty + fs * 2.05, fs, 700, '#FFFFFF', 'left', SF);
      const sub = L.m ? ['Flat tire, brakes, gears. Drop it off', 'in the morning, ride home tonight.'] : ['Flat tire, brakes, gears. Drop it off in', 'the morning, ride home tonight.'];
      sub.forEach((s, i) => T(c, s, L.sub[0], L.sub[1] + 16 + i * 22, L.m ? 14 : 16, 500, 'rgba(255,255,255,0.82)', 'left', SF));
      const B = [['Book a repair', S_BLUE], ['Shop bikes', '#16A34A'], ['Rent a bike', '#DB2777'], ['Our blog', '#0EA5E9'], ['Newsletter', '#CA8A04']];
      let bx2 = L.P, by2 = 258; B.forEach(([s2, col]) => { c.font = `600 13px ${SF}`; const bw2 = c.measureText(s2).width + 26; if (bx2 + bw2 > 470) { bx2 = L.P; by2 += 40; } rr(c, bx2, by2, bw2, 32, 8, col); T(c, s2, bx2 + bw2 / 2, by2 + 21, 13, 600, '#FFFFFF', 'center', SF); bx2 += bw2 + 8; });
    } else {
      T(c, 'BIKE REPAIR · CITY CENTER', tx, ty - 12, 11.5, 700, 'rgba(255,255,255,0.7)', 'left', SF);
      T(c, 'Bike repairs', tx, ty + fs * 0.95, fs, 700, '#FFFFFF', 'left', SF); T(c, 'in 24 hours.', tx, ty + fs * 2.05, fs, 700, '#FFFFFF', 'left', SF);
      const sub = L.m ? ['Flat tire, brakes, gears. Drop it off', 'in the morning, ride home tonight.'] : ['Flat tire, brakes, gears. Drop it off in', 'the morning, ride home tonight.'];
      sub.forEach((s, i) => T(c, s, L.sub[0], L.sub[1] + 16 + i * 22, L.m ? 14 : 16, 500, 'rgba(255,255,255,0.82)', 'left', SF));
      const [bx, by, bw, bh] = L.b1; rr(c, bx, by, bw, bh, 10, S_BLUE); T(c, 'Book a repair', bx + bw / 2, by + bh / 2 + 5, 14, 600, '#FFFFFF', 'center', SF);
      if (L.b2 && !L.noB2) { const [x2, y2, w2, h2] = L.b2; rr(c, x2, y2, w2, h2, 10, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.45)', 1.2); T(c, 'Our services', x2 + w2 / 2, y2 + h2 / 2 + 5, 14, 600, '#FFFFFF', 'center', SF); }
    }
    T(c, 'Services', L.svc[0], L.svc[1] + 20, L.m ? 20 : 22, 700, S_INK, 'left', SF);
    L.cards.forEach(([x, y, cw, ch], i) => {
      const [n, d, k, fx, fy] = SVC[i];
      rr(c, x, y, cw, ch, 12, '#FFFFFF', S_LINE, 1.2);
      if (L.m) { img(c, k, x + 8, y + 8, 110, ch - 16, 8, fx, fy); T(c, n, x + 134, y + 42, 16, 700, S_INK, 'left', SF); T(c, d, x + 134, y + 66, 13.5, 500, S_DIM, 'left', SF); return; }
      img(c, k, x + 1, y + 1, cw - 2, 92, 11, fx, fy); c.fillStyle = '#FFFFFF'; c.fillRect(x + 1, y + 82, cw - 2, 11);
      T(c, n, x + 16, y + 118, 16, 700, S_INK, 'left', SF); T(c, d, x + 16, y + 140, 13.5, 500, S_DIM, 'left', SF);
      T(c, '→', x + cw - 18, y + 118, 16, 600, S_BLUE, 'right', SF);
    });
    if (O.wrong) { T(c, 'Bike repairs in 24 hours. Flat tire, brakes, gears.', L.P, L.svc[1] - 6, 12, 500, S_DIM, 'left', SF); }
    const [ox, oy, ow, oh] = L.hours; rr(c, ox, oy, ow, oh, 10, '#F4F4F5');
    circle(c, ox + 22, oy + oh / 2, 5, '#22A06B'); T(c, 'Open Mon–Sat · 9:00–19:00', ox + 36, oy + oh / 2 + 5, 14, 600, S_INK, 'left', SF);
    if (!L.m) T(c, '14 Market Street', ox + ow - 16, oy + oh / 2 + 5, 14, 500, S_DIM, 'right', SF);
    if (L.how) {
      const [x, y, hw2] = L.how; T(c, 'How it works', x, y + 20, 22, 700, S_INK, 'left', SF);
      if (O.wrong) T(c, 'book a repair', x + hw2, y + 110, 11, 500, '#9CA3AF', 'right', SF);
      ['Book online', 'Drop it off', 'Ride home'].forEach((s, i) => { const cx = x + i * (hw2 / 3); rr(c, cx, y + 50, 34, 34, 9, '#EEF3FE'); T(c, String(i + 1), cx + 17, y + 73, 15, 700, S_BLUE, 'center', SF); T(c, s, cx + 48, y + 73, 16, 600, S_INK, 'left', SF); });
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
      if (lab) { c.font = `500 12px ${CODE}`; const tw = c.measureText(lab).width + 14; const lx = x + bw * (opt.lx || 0.5); rr(c, lx - tw / 2, y + bh / 2 - 12, tw, 22, 6, '#FAFAF9'); T(c, lab, lx, y + bh / 2 + 4, 12, 500, opt.stroke === '#93B4F5' ? S_BLUE : '#7A7A83', 'center', CODE); }
      c.restore();
    };
    box(L.nav, 'Logo · menu'); box(L.hero, 'Photo', { cross: true, r: 0, lx: L.m ? 0.5 : 0.8 }); box(L.title, 'Headline'); box(L.sub, 'Text'); box(L.b1, 'Main button', { stroke: '#93B4F5', fill: '#EEF3FE', r: 20 }); box(L.b2, 'Link', { r: 20 });
    box(L.svc, 'Title'); L.cards.forEach((r) => box(r, 'Service')); box(L.hours, 'Hours · address'); box(L.how, '3 steps');
  }
  // o: { wire: true } gray boxes; { wipe: 0..1, from: 'left'|'right' } finished part revealed over the wireframe
  function site(c, w, h, o = {}) {
    const L = layout(w); L.noB2 = o.noB2; L.o = o;
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (o.parked) { c.fillStyle = '#F4F4F5'; c.fillRect(0, 0, w, h); T(c, URL, w / 2, 170, 30, 700, S_INK, 'center', SF); T(c, 'This domain is registered.', w / 2, 214, 18, 500, S_DIM, 'center', SF); T(c, 'There is no website here yet.', w / 2, 242, 18, 500, S_DIM, 'center', SF); rr(c, w / 2 - 110, 280, 220, 2, 1, S_LINE); T(c, 'Domain parked by your registrar', w / 2, 316, 13, 500, '#9CA3AF', 'center', SF); c.restore(); return; }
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
  const photo = (c, k, x, y, w, h) => img(c, ['tools', 'bike', 'wheel'][k], x, y, w, h, 8);
  function contentWin(c, v, o = {}) {
    chrome(c, WW, WH, 'content.md — pedal-point');
    const st = o.still, cut = st ? 1 : ez(v, 0.6, 1.2), gone = st ? 1 : ez(v, 1.6, 2.0);
    if (gone < 1) { c.save(); c.globalAlpha *= 1 - gone; const s = 'Lorem ipsum dolor sit amet, consectetur.'; T(c, s, 40, 100, 21, 400, '#A3A3AC', 'left', CODE); c.font = `400 21px ${CODE}`; c.fillStyle = RED; c.fillRect(40, 93, c.measureText(s).width * cut, 2.5); c.restore(); }
    let t = 2.0;
    CONTENT.forEach((s, i) => { const a = t; t += s.length * 0.03 + 0.2; if (!st && v < a) return; const y = 100 + i * 40; T(c, String(i + 1), 24, y, 15, 400, '#5B5E68', 'right', CODE); md(c, st ? s : typed(s, v, a, s.length * 0.03), 40, y, 20); });
    const pp = st ? 1 : ez(v, t + 0.2, t + 0.5);
    if (pp > 0) { c.save(); c.globalAlpha *= pp; T(c, 'PHOTOS', 40, 410, 13, 700, DIM, 'left', UI); c.restore(); }
    ['workshop.jpg', 'bike.jpg', 'wheel.jpg'].forEach((n, i) => { const p = st ? 1 : sp(v, t + 0.3 + i * 0.3); if (p <= 0) return; const x = 40 + i * 262; c.save(); c.globalAlpha *= Math.min(1, p); c.translate(0, (1 - Math.min(1, p)) * 18); photo(c, i, x, 426, 244, 122); T(c, n, x, 574, 13, 500, DIM, 'left', CODE); c.restore(); });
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

  // ---------- mistakes (long): the bad state, then the fix ----------
  const FX = 8;
  const verdict = (ctx, bad, good, v, a = FX) => { const k = ez(v, a, a + 0.6); ctx.font = `600 23px ${F.title}`; const s = k < 0.5 ? bad : good, w = ctx.measureText(s).width + 48; rr(ctx, 540 - w / 2, 1046, w, 50, 25, 'rgba(15,17,21,0.94)'); T(ctx, s, 540, 1079, 23, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const ML = { goal: 'Your homepage', content: 'Your homepage', pages: 'Your menu', wire: 'Your homepage', build: 'Your domain' };
  const mistake = (key, bad, good, badT, goodT) => ({ draw(ctx, v) {
    stage(ctx); label(ctx, ML[key], 112, 378, ez(v, 0.3, 1.0));
    const k = ez(v, FX, FX + 0.6) > 0.5;
    at(ctx, v, () => (k ? good : bad)(ctx, k ? 99 : v));
    ok(ctx, 940, 378, k, sp(v, k ? FX + 0.8 : 4.6), 24);
    verdict(ctx, badT, goodT, v);
  }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [1.4, 'bad', 'tick'], [4.6, 'bad', 'thud', { pitch: 'C3' }], [FX, 'fix', 'whoosh', { len: 0.5 }], [FX + 0.8, 'ok', 'pop', { pitch: 'A5' }]] });
  const good = (c) => browserSite(c, 0, {});
  V.goalMistake = mistake('goal', (c) => browserSite(c, 0, { busy: true }), good, 'Five buttons: where do I click?', 'One main button: Book a repair.');
  V.contentMistake = mistake('content', (c, v) => browserSite(c, 0, v < 3.2 ? { lorem: true } : { longTitle: true }), good, 'Designed with fake text: the real one breaks it.', 'Designed around the real words.');
  V.pagesMistake = mistake('pages', (c) => browserSite(c, 0, { navMany: true }), good, '12 links: nobody reads the menu.', '3 links and one button.');
  V.wireMistake = mistake('wire', (c) => browserSite(c, 0, { wrong: true }), good, 'Nice colors, but the button is hidden.', 'The right order first, then the colors.');
  V.buildMistake = mistake('build', (c) => browserSite(c, 0, { parked: true, url: URL }), (c) => browserSite(c, 0, {}), 'A domain alone: nothing to show.', 'Domain + hosting: the site is live.');

  // ---------- templates (long) ----------
  function codeCard(ctx, v, file, lines, note) {
    stage(ctx);
    const fs = Math.min(26, Math.floor(700 / (Math.max(...lines.map((l) => l.length)) * 0.6)));
    rr(ctx, 120, 380, 840, 690, 18, '#1B1C20', LINE, 1.5);
    [0, 1, 2].forEach((i) => circle(ctx, 152 + i * 22, 414, 7, '#5A5B63'));
    T(ctx, file, 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
    const lh = fs * 1.85, y0 = 380 + (690 - lines.length * lh) / 2 + fs;
    lines.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.32, 0.6 + i * 0.32); if (p <= 0 || !l) return; md(ctx, l, 160, y0 + i * lh, fs, p); });
    const p = sp(v, 3.6); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; T(ctx, note, 160, 1010, 18, 500, DIM, 'left', UI); ctx.restore(); }
  }
  const CODES = {
    goal: ['goal.txt', ['Who is it for: people with a broken bike', 'What should they do: book a repair', 'Main button: Book a repair', 'Everything else: secondary'], 'One sentence. If you can’t write it, don’t design yet.'],
    content: ['content.md', ['# Headline: what you do, for whom', 'Intro: two lines, plain words', '## Services: a name + one line each', 'Hours, address, contact', 'Photos: real ones, yours if possible'], 'Write it in a document first, then design around it.'],
    pages: ['sitemap.txt', ['Home', '  - Services', '  - About', '  - Contact', '', 'Menu: Services · About · Contact', 'Button: Book a repair'], 'Add a page only when the content needs one.'],
    wire: ['wireframe.txt', ['1. Headline + main button', '2. Photo', '3. Services', '4. Hours and address', '5. How it works'], 'On paper or in Figma: gray boxes only.'],
    build: ['launch-checklist.md', ['[ ] Open it on a real phone', '[ ] Speed: PageSpeed Insights', '[ ] A title on every page', '[ ] No broken links', '[ ] Contrast and alt text'], 'Check the links again every month.'],
  };
  Object.entries(CODES).forEach(([key, [file, lines, note]]) => { V[key + 'Code'] = { draw(ctx, v) { codeCard(ctx, v, file, lines, note); }, hits: [[0.3, 'code', 'type'], ...Array.from({ length: Math.min(6, lines.length - 1) }, (_, i) => [0.62 + i * 0.32, 'code', 'type'])] }; });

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
  const C = {
    goal: [['YOUR GOAL,', 'IN ONE LINE.'], 'A SIMPLE TEMPLATE TO FILL IN.', 'قالب بسيط: هدف موقعك في سطر واحد.'],
    content: [['THE CONTENT', 'CHECKLIST.'], 'WRITE THESE BEFORE ANY DESIGN.', 'اكتب هذه العناصر قبل أي تصميم.'],
    pages: [['A SMALL', 'SITEMAP.'], 'FOUR PAGES AND ONE BUTTON.', 'أربع صفحات وزر واحد.'],
    wire: [['THE ORDER', 'OF THE BOXES.'], 'FROM TOP TO BOTTOM, BY IMPORTANCE.', 'من الأعلى إلى الأسفل، حسب الأهمية.'],
    build: [['BEFORE YOU', 'LAUNCH.'], 'FIVE CHECKS BEFORE YOU SHARE THE LINK.', 'خمسة فحوص قبل أن تشارك الرابط.'],
  };
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'step', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); const c = C[s[0]]; items.push({ kind: 'code', part: i, title: c[0], en: c[1], ar: c[2], vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'step', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], mistakeAr: s[8], vig: V[s[0]] }));
  const PN = [['ONE GOAL', 'هدف واحد'], ['CONTENT FIRST', 'المحتوى أولًا'], ['4 TO 5 PAGES', 'خريطة الصفحات'], ['GRAY BOXES', 'المخطط قبل الألوان'], ['BUILD & PUBLISH', 'البناء والنشر']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex', '400 20px Inter', '500 20px Inter', '600 20px Inter', '700 20px Inter', '400 20px Code', '500 20px Code', '500 20px Geist', '600 20px Geist', '700 20px Geist'],
    images: { hero: 'assets/hero.jpg', wheel: 'assets/wheel.jpg', brakes: 'assets/brakes.jpg', gears: 'assets/gears.jpg', tools: 'assets/tools.jpg', bike: 'assets/bike.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO START', 'A WEBSITE?'], accent: 'WEBSITE?', ar: 'كيف تبدأ موقعك بالطريقة الصحيحة؟', en: long ? 'FIVE STEPS, AND THE MISTAKE TO AVOID AT EACH.' : undefined, art: Q.heroArt, hits: (long ? Q.hookHitsLong : Q.hookHits) || [], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STEP ${i + 1} / 5` })) : undefined,
    label: (i) => `STEP 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['GOAL FIRST,', 'CODE LAST.'], ar: 'الهدف أولًا، والكود في النهاية.', en: 'GOAL · CONTENT · PAGES · GRAY BOXES · BUILD', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO START', 'A WEBSITE?'], ar: 'كيف تبدأ موقعك بالطريقة الصحيحة؟', art: (ctx, x, y, w, h) => { Q.checklist(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 720), 9, false); } },
  };
}

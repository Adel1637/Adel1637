// "How to make your first app the right way" — kinetic dark-software style (Short + long).
// Same content as appfirst/content.mjs (checked online on 13 Dec 2026): one job, the path before the screens,
// gray boxes first (thumb zone, tabs with words), every state (loading, empty, error), build and test on a real
// phone (no-code, Flutter / React Native, Swift; a Mac for the App Store). Fictional plant-watering app, no brand.
// Short coordinates: x 80..1000, y 280..1150. Phones are drawn in logical 390 x 819 screen coordinates.
export function makeApp(M, K) {
  const { lerp, E } = M;
  const { F, C, TAU, ez, spr, txt, rr, cursor } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const DBG = '#26272C', LINE = '#3A3B42', DIM = '#A3A3AC', INK = '#111827', SUB = '#6B7280', ACC = C.sel, GRN = '#30A46C', RED = '#E5484D', DGRN = '#1A7F37';
  const COL = { str: '#86EFAC', kw: '#FCA5A5', txt: '#EDEDF0' };
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const fade = (ctx, p, fn) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); fn(); ctx.restore(); };
  const check = (ctx, x, y, r, color = '#FFFFFF') => { ctx.strokeStyle = color; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x - r * 0.1, y + r * 0.32); ctx.lineTo(x + r * 0.45, y - r * 0.34); ctx.stroke(); };
  const ok = (ctx, x, y, good, p, r = 26) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); if (good) check(ctx, 0, 0, r); else { ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); ctx.stroke(); } ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 24) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.4, h = size * 1.8; ctx.translate(x, y); const k = 0.9 + 0.1 * Math.min(1, p); ctx.scale(k, k); rr(ctx, -w / 2, -h / 2, w, h, h / 2, col); T(ctx, s, 0, size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };

  // ---------------------------------------------------------------- a phone (about 1:2.1), screen in logical 390 x 819
  function phone(ctx, x, y, w, fn, o = {}) {
    const s = (w - 20) / 390, sh = 819 * s, h = sh + 20, r = 54 * s + 10;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 22; rr(ctx, x, y, w, h, r, '#2E2F35'); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#4A4B52'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, sh, 54 * s); ctx.clip(); ctx.translate(x + 10, y + 10); ctx.scale(s, s);
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.fillRect(0, 0, 390, 819);
    fn(ctx);
    const sc = o.sb || INK; T(ctx, '9:41', 40, 38, 16, 600, sc); rr(ctx, 140, 14, 110, 32, 16, '#18181B');
    [0, 1, 2].forEach((i) => { ctx.fillStyle = sc; ctx.beginPath(); ctx.arc(318 + i * 12, 32, 3.5, 0, TAU); ctx.fill(); });
    ctx.restore(); ctx.restore();
    return h;
  }
  function tabs(ctx, list, on = 0, col0 = '#6B7280') {
    ctx.fillStyle = '#E5E7EB'; ctx.fillRect(0, 735, 390, 1.5); const n = list.length;
    list.forEach((t, i) => { const cx = (i + 0.5) * 390 / n, col = i === on ? ACC : col0; ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(cx - 12, 752, 24, 24, 7); ctx.stroke(); T(ctx, t, cx, 798, n > 4 ? 11 : 12, 600, col, 'center'); });
  }
  // the app's main screen: Today, plants to water
  function today(ctx, o = {}) {
    const big = o.big, top0 = big ? 190 : 176, h = big ? 96 : 80;
    T(ctx, 'Today', 22, 122, 30, 700, INK); T(ctx, '2 plants need water', 22, 154, 15, 500, SUB);
    [['Fern', 'Every 3 days'], ['Basil', 'Every 2 days'], ['Cactus', 'Every 14 days']].forEach(([n, sub], k) => {
      const y = top0 + h * k, done = k === 2 || (o.done && o.done(k)), ps = big ? 56 : 48;
      rr(ctx, 16, y + (h - ps) / 2, ps, ps, 12, '#E6F4EA');
      T(ctx, n, 16 + ps + 16, y + h / 2 - 3, big ? 21 : 18, 600, INK); T(ctx, sub, 16 + ps + 16, y + h / 2 + 19, big ? 15 : 13, 500, SUB);
      const bw = big ? 118 : 92, bh = big ? 52 : 38, bx = 374 - bw, by = y + (h - bh) / 2;
      rr(ctx, bx, by, bw, bh, bh / 2, null, done ? '#D1D5DB' : ACC, big ? 2.5 : 1.6); T(ctx, done ? '✓ Done' : 'Water', bx + bw / 2, by + bh / 2 + (big ? 6 : 5), big ? 18 : 15, 600, done ? '#9CA3AF' : ACC, 'center');
      ctx.fillStyle = '#EEF0F2'; ctx.fillRect(16, y + h - 1, 358, 1);
    });
    tabs(ctx, ['Today', 'Plants', 'Settings'], 0);
  }
  const box = (ctx, x, y, w, h, c = '#E5E7EB', r = 10) => rr(ctx, x, y, w, h, r, c);
  function pot(ctx, x, y, k = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = '#CFE6FF'; ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(32, 0); ctx.lineTo(24, 50); ctx.lineTo(-24, 50); ctx.closePath(); ctx.fill();
    ctx.fillStyle = ACC; ctx.globalAlpha *= 0.85; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(0, -32, -20, -42, -38, -40); ctx.bezierCurveTo(-34, -18, -18, -6, 0, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(2, -36, 24, -54, 44, -50); ctx.bezierCurveTo(40, -24, 20, -6, 0, 0); ctx.fill(); ctx.restore();
  }
  function emptyState(ctx) {
    T(ctx, 'My plants', 22, 122, 30, 700, INK); pot(ctx, 195, 300, 1.5);
    T(ctx, 'No plants yet', 195, 420, 24, 700, INK, 'center');
    T(ctx, 'Add your first plant to get a', 195, 458, 15, 500, SUB, 'center'); T(ctx, 'reminder when it needs water.', 195, 480, 15, 500, SUB, 'center');
    rr(ctx, 80, 516, 230, 58, 14, ACC); T(ctx, 'Add a plant', 195, 552, 18, 600, '#FFFFFF', 'center');
    tabs(ctx, ['Today', 'Plants', 'Settings'], 1);
  }
  function wire(ctx, btn = '#9CA3AF') {
    box(ctx, 22, 96, 150, 28); [150, 240, 330].forEach((y) => box(ctx, 22, y, 346, 76));
    rr(ctx, 22, 640, 346, 58, 12, btn); T(ctx, 'Water now', 195, 676, 17, 600, '#FFFFFF', 'center');
    tabs(ctx, ['Today', 'Plants', 'Settings'], -1, '#9CA3AF');
  }
  const finger = (ctx, x, y, col, p) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p) * 0.9; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 36 * p, 0, TAU); ctx.fill(); ctx.restore(); };

  // ---------------------------------------------------------------- before / after on two phones (Short item)
  const LX = 110, RX = 568, PY = 330, PW = 362;
  function pair(ctx, v, before, after, bad, good, ob = {}) {
    T(ctx, 'BEFORE', LX + 4, PY - 18, 22, 600, '#FCA5A5', 'left', F.mono); fade(ctx, ez(v, 2.4, 3.0), () => T(ctx, 'AFTER', RX + 4, PY - 18, 22, 600, ACC, 'left', F.mono));
    phone(ctx, LX, PY, PW, (c) => before(c, v), ob);
    ok(ctx, LX + PW - 6, PY + 6, false, sp(v, 2.0));
    const p = Math.min(1, spr(v, 2.6, { stiffness: 220, damping: 16 }));
    if (p > 0) { ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 60); phone(ctx, RX, PY, PW, (c) => after(c, v)); ctx.restore(); ok(ctx, RX + PW - 6, PY + 6, true, sp(v, 4.4)); }
    tag(ctx, bad, LX + PW / 2, 1112, RED, ez(v, 2.0, 2.5), 22); tag(ctx, good, RX + PW / 2, 1112, ACC, ez(v, 4.4, 4.9), 22);
  }
  const PAIR_HITS = [[2.0, 'before', 'thud', { pitch: 'C3' }], [4.4, 'after', 'pop', { pitch: 'A5' }]];
  const V = {};
  const TILES = ['Plants', 'Shop', 'Forum', 'Weather', 'Recipes', 'Music', 'Calendar', 'Chat', 'News'];
  V.job = { draw(ctx, v) { pair(ctx, v,
    (c) => { T(c, 'Home', 22, 122, 30, 700, INK);
      TILES.forEach((n, i) => { const p = ez(v, 0.2 + i * 0.15, 0.6 + i * 0.15); if (p <= 0) return; const x = 21 + 120 * (i % 3), y = 150 + 108 * Math.floor(i / 3);
        fade(c, p, () => { box(c, x, y, 108, 96, '#F1F2F4', 16); c.fillStyle = '#D5D9DF'; c.beginPath(); c.arc(x + 54, y + 36, 13, 0, TAU); c.fill(); T(c, n, x + 54, y + 76, 14, 600, '#374151', 'center'); }); });
      box(c, 21, 482, 348, 64, '#F1F2F4', 12); tabs(c, ['Home', 'Shop', 'Forum', 'Chat', 'News', 'Me'], 0); },
    (c) => today(c), 'Does everything…', 'One job: water plants'); }, hits: PAIR_HITS };
  const PATH = ['Home', 'Menu', 'My plants', 'Fern', 'Care'];
  V.path = { draw(ctx, v) { pair(ctx, v,
    (c) => { const k = Math.min(4, Math.floor(ez(v, 0.3, 2.2, (q) => q) * 5));
      if (k === 0) { T(c, 'Home', 22, 122, 30, 700, INK); [0, 1, 2, 3].forEach((i) => box(c, 22, 170 + 110 * i, 346, 92, '#F1F2F4', 14)); }
      else if (k < 3) { T(c, ['', 'Menu', 'My plants'][k], 22, 122, 30, 700, INK); (k === 1 ? ['Home', 'My plants', 'Shop', 'Forum', 'Settings'] : ['Fern', 'Basil', 'Cactus']).forEach((n, i) => { T(c, n, 22, 186 + 58 * i, 18, 600, INK); T(c, '›', 368, 188 + 58 * i, 26, 400, '#9CA3AF', 'right'); c.fillStyle = '#EEF0F2'; c.fillRect(22, 204 + 58 * i, 346, 1); }); }
      else if (k === 3) { T(c, 'Fern', 22, 122, 30, 700, INK); box(c, 22, 150, 346, 190, '#E6F4EA', 14); T(c, 'Info     Care     Photos', 22, 380, 17, 600, SUB); }
      else { T(c, 'Home › Menu › My plants › Fern ›', 22, 80, 12, 600, '#9CA3AF'); T(c, 'Care', 22, 122, 30, 700, INK); [190, 220, 250].forEach((y, i) => box(c, 22, y, [346, 300, 320][i], 16, '#F1F2F4', 8)); rr(c, 22, 520, 346, 58, 14, ACC); T(c, 'Water now', 195, 556, 18, 600, '#FFFFFF', 'center'); }
      if (v < 2.3) finger(c, 195, [210, 210, 186, 380, 549][k], 'rgba(229,72,77,0.35)', 1);
      if (v > 2.0) { rr(c, 100, 620, 190, 48, 24, RED); T(c, '5 taps', 195, 652, 20, 700, '#FFFFFF', 'center'); } },
    (c) => { today(c, { done: (k) => k === 0 && v > 4.1 }); finger(c, 328, 216, 'rgba(13,153,255,0.35)', v > 3.4 && v < 4.6 ? sp(v, 3.4) : 0);
      if (v > 4.1) { rr(c, 110, 560, 170, 48, 24, ACC); T(c, '1 tap', 195, 592, 20, 700, '#FFFFFF', 'center'); } },
    '5 taps to water a plant', 'Open, tap, done'); }, hits: PAIR_HITS };
  V.gray = { draw(ctx, v) { pair(ctx, v,
    (c) => { c.fillStyle = '#F4FBF7'; c.fillRect(0, 0, 390, 819);
      const g = c.createLinearGradient(0, 0, 390, 330); g.addColorStop(0, '#12B76A'); g.addColorStop(1, '#0B7A75'); c.fillStyle = g; c.fillRect(0, 0, 390, 330);
      c.fillStyle = 'rgba(255,255,255,0.16)'; c.beginPath(); c.arc(330, 250, 100, 0, TAU); c.fill(); c.beginPath(); c.arc(20, 300, 80, 0, TAU); c.fill();
      T(c, 'PLANT', 24, 170, 48, 700, '#FFFFFF'); T(c, 'CARE', 24, 218, 48, 700, '#FFFFFF');
      rr(c, 300, 64, 70, 28, 14, '#FFFFFF'); T(c, '+ Add', 335, 83, 13, 700, '#0B7A75', 'center');
      rr(c, 22, 352, 166, 120, 18, '#FDE2E7'); rr(c, 202, 352, 166, 120, 18, '#FFF1B8'); rr(c, 22, 486, 346, 90, 18, '#D1FADF');
      const q = ez(v, 1.2, 1.9); if (q > 0) { c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.ellipse(335, 78, 52, 30, 0, -Math.PI / 2, -Math.PI / 2 + q * TAU); c.stroke(); } },
    (c) => { wire(c); const z = ez(v, 3.4, 4.2); if (z > 0) { c.save(); c.globalAlpha = z; c.fillStyle = 'rgba(13,153,255,0.14)'; c.beginPath(); c.ellipse(195, 819, 300, 330, 0, Math.PI, TAU); c.fill(); T(c, 'THUMB ZONE', 195, 560, 14, 600, ACC, 'center', F.mono); c.restore(); } },
    'Colors first, button out of reach', 'Gray boxes, action at the bottom', { sb: '#FFFFFF' }); }, hits: PAIR_HITS };
  V.state = { draw(ctx, v) { pair(ctx, v,
    (c) => { T(c, 'My plants', 22, 122, 30, 700, INK); c.strokeStyle = '#E5E7EB'; c.lineWidth = 5; c.beginPath(); c.arc(195, 400, 22, 0, TAU); c.stroke();
      const a = v * 3; c.strokeStyle = '#9CA3AF'; c.beginPath(); c.arc(195, 400, 22, a, a + 1.4); c.stroke(); T(c, 'No data', 195, 460, 14, 500, '#C0C4CC', 'center'); tabs(c, ['Today', 'Plants', 'Settings'], 1); },
    (c) => emptyState(c), 'Blank… and now what?', 'Tell them what to do'); }, hits: PAIR_HITS };
  V.real = { draw(ctx, v) { pair(ctx, v,
    (c) => { T(c, 'Today', 22, 100, 16, 700, INK);
      ['Fern', 'Basil', 'Cactus'].forEach((n, i) => { const y = 130 + 34 * i; T(c, n, 22, y, 11, 600, INK); T(c, 'every ' + [3, 2, 14][i] + ' days', 60, y, 11, 400, '#9CA3AF');
        rr(c, 326, y - 11, 42, 15, 5, null, ACC, 1); T(c, i === 2 ? 'Done' : 'Water', 347, y, 9, 600, ACC, 'center'); c.fillStyle = '#F1F2F4'; c.fillRect(22, y + 10, 346, 1); });
      finger(c, 344, 150, 'rgba(229,72,77,0.35)', sp(v, 1.2)); },
    (c) => { today(c, { big: true }); finger(c, 315, 238, 'rgba(13,153,255,0.35)', sp(v, 3.6)); },
    'Too small to tap', 'Big enough to tap'); }, hits: PAIR_HITS };

  // ---------------------------------------------------------------- "how" scenes (long film)
  const SENT = [[['This app helps you', 'txt']], [['water your plants ', 'txt'], ['on time.', 'str']]];
  V.jobHow = { draw(ctx, v) {
    rr(ctx, 80, 340, 920, 250, 16, DBG, LINE, 1.5); rr(ctx, 96, 352, 200, 36, 8, '#1F2024'); T(ctx, 'my-app.txt', 112, 377, 17, 600, DIM, 'left', F.mono);
    const total = 45, n = Math.floor(total * ez(v, 0.4, 2.6, (q) => q)); let left = n;
    SENT.forEach((l, i) => { let x = 124; l.forEach(([t, k]) => { if (left <= 0) return; const s = t.slice(0, left); left -= t.length; T(ctx, s, x, 460 + i * 64, 44, 700, COL[k]); ctx.font = `700 44px ${F.title}`; x += ctx.measureText(t).width; }); });
    T(ctx, 'MAIN TASKS → TABS', 80, 660, 22, 600, DIM, 'left', F.mono);
    rr(ctx, 80, 900, 920, 130, 20, '#FFFFFF'); ctx.fillStyle = '#E5E7EB'; ctx.fillRect(80, 900, 920, 2);
    ['Today', 'Plants', 'Settings'].forEach((s, i) => { const p = sp(v, 3.0 + i * 0.3); if (p <= 0) return; const m = ez(v, 4.4, 5.2, E.inOutCubic);
      const x0 = 230 + i * 310, y0 = 740, x1 = 80 + (i + 0.5) * 920 / 3, y1 = 990; const x = lerp(x0, x1, m), y = lerp(y0, y1, m);
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
      if (m < 1) { rr(ctx, -120, -38, 240, 76, 38, ACC); T(ctx, s, 0, 10, 28, 700, '#FFFFFF', 'center'); }
      else { ctx.strokeStyle = i === 0 ? ACC : '#6B7280'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-18, -66, 36, 36, 10); ctx.stroke(); T(ctx, s, 0, 0, 24, 600, i === 0 ? ACC : '#6B7280', 'center'); }
      ctx.restore(); });
  }, hits: [[0.4, 'typing', 'type', { n: 12, len: 1.2 }], [5.2, 'tabs', 'pop', { pitch: 'A5' }]] };
  V.pathHow = { draw(ctx, v) {
    const N = ['Open', 'Today', 'Water', 'Done ✓'];
    N.forEach((s, i) => { const p = sp(v, 0.4 + i * 0.6); const x = 80 + i * 243; if (p <= 0) return;
      if (i > 0) { const a = ez(v, 0.1 + i * 0.6, 0.5 + i * 0.6); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 50, 560); ctx.lineTo(x - 50 + 46 * a, 560); ctx.stroke(); if (a > 0.9) { ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(x - 2, 560); ctx.lineTo(x - 16, 551); ctx.lineTo(x - 16, 569); ctx.closePath(); ctx.fill(); } }
      ctx.save(); ctx.translate(x + 96, 560); ctx.scale(p, p); rr(ctx, -96, -60, 192, 120, 22, i === 3 ? 'rgba(48,164,108,0.16)' : DBG, i === 3 ? GRN : LINE, 2); T(ctx, s, 0, 11, 32, 700, '#FFFFFF', 'center'); ctx.restore(); });
    fade(ctx, ez(v, 3.2, 3.8), () => { T(ctx, 'NOT THIS', 80, 760, 22, 600, '#FCA5A5', 'left', F.mono); T(ctx, 'Home › Menu › My plants › Fern › Care', 80, 830, 34, 600, '#6B6B73', 'left', F.mono);
      const s = ez(v, 3.8, 4.4); ctx.fillStyle = RED; ctx.fillRect(80, 818, 860 * s, 4); });
    fade(ctx, ez(v, 4.8, 5.4), () => T(ctx, 'Write the path before any screen.', 540, 1000, 36, 700, '#FFFFFF', 'center'));
  }, hits: [[2.2, 'done', 'pop', { pitch: 'A5' }], [3.8, 'strike', 'thud', { pitch: 'C3' }]] };
  V.grayHow = { draw(ctx, v) {
    const px = 350, w = 380;
    phone(ctx, px, 340, w, (c) => { wire(c, ACC);
      const z = ez(v, 0.8, 1.8); if (z > 0) { c.save(); c.globalAlpha = z; c.fillStyle = 'rgba(229,72,77,0.12)'; c.fillRect(0, 0, 390, 250);
        c.fillStyle = 'rgba(48,164,108,0.18)'; c.beginPath(); c.ellipse(195, 819, 300, 330, 0, Math.PI, TAU); c.fill(); c.restore(); } });
    [['HARD TO REACH', '#FCA5A5', 470, 1.6], ['OK', DIM, 720, 2.2], ['EASY: MAIN ACTIONS', '#86EFAC', 960, 2.8]].forEach(([s, col, y, at]) => fade(ctx, ez(v, at, at + 0.5), () => {
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(320, y - 8); ctx.lineTo(340, y - 8); ctx.stroke(); T(ctx, s, 310, y, 20, 600, col, 'right', F.mono); }));
    fade(ctx, ez(v, 3.6, 4.2), () => { T(ctx, 'TABS WITH', 760, 900, 22, 600, ACC, 'left', F.mono); T(ctx, 'WORDS, NOT', 760, 932, 22, 600, ACC, 'left', F.mono); T(ctx, 'ONLY ICONS', 760, 964, 22, 600, ACC, 'left', F.mono); });
  }, hits: [[2.8, 'easy', 'pop', { pitch: 'A5' }]] };
  V.stateHow = { draw(ctx, v) {
    const S = [['LOADING', (c) => { box(c, 22, 96, 150, 28); [150, 240, 330].forEach((y) => { const sh = 0.5 + 0.5 * Math.sin(v * 3 + y); box(c, 22, y, 346, 76, `rgba(229,231,235,${0.6 + 0.4 * sh})`); }); tabs(c, ['Today', 'Plants', 'Settings'], 1); }],
      ['EMPTY', (c) => emptyState(c)],
      ['ERROR', (c) => { T(c, 'My plants', 22, 122, 30, 700, INK); c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.arc(195, 320, 40, 0, TAU); c.stroke(); T(c, '!', 195, 340, 52, 700, RED, 'center');
        T(c, 'Couldn’t load your plants.', 195, 420, 20, 700, INK, 'center'); T(c, 'Check your connection.', 195, 452, 15, 500, SUB, 'center'); rr(c, 100, 490, 190, 54, 14, ACC); T(c, 'Try again', 195, 524, 18, 600, '#FFFFFF', 'center'); tabs(c, ['Today', 'Plants', 'Settings'], 1); }]];
    S.forEach(([l, fn], i) => { const p = Math.min(1, spr(v, 0.4 + i * 0.7, { stiffness: 220, damping: 16 })); if (p <= 0) return; const x = 95 + i * 305;
      ctx.save(); ctx.globalAlpha *= p; ctx.translate(0, (1 - p) * 50); T(ctx, l, x + 4, 362, 22, 600, DIM, 'left', F.mono); phone(ctx, x, 380, 280, fn); ctx.restore();
      ok(ctx, x + 140, 1000, true, sp(v, 2.8 + i * 0.3), 24); });
    fade(ctx, ez(v, 4, 4.6), () => T(ctx, 'For every screen.', 540, 1090, 36, 700, '#FFFFFF', 'center'));
  }, hits: [[2.8, 'checks', 'pop', { pitch: 'A5' }]] };
  V.realHow = { draw(ctx, v) {
    [['No-code tool', 'to go fast', 'FAST START'], ['Flutter · React Native', 'to learn real code', 'IPHONE + ANDROID'], ['Swift', 'Apple’s language', 'IPHONE ONLY']].forEach(([t, s, k], i) => {
      const p = ez(v, 0.4 + i * 0.5, 1.1 + i * 0.5, E.outCubic); if (p <= 0) return; const y = 350 + i * 190;
      ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 40, 0); rr(ctx, 80, y, 920, 166, 20, DBG, LINE, 1.5);
      T(ctx, t, 124, y + 76, 40, 700, '#FFFFFF'); T(ctx, s, 124, y + 122, 22, 600, DIM, 'left', F.mono);
      ctx.font = `600 18px ${F.mono}`; const w = ctx.measureText(k).width + 34; rr(ctx, 956 - w, y + 30, w, 40, 20, 'rgba(13,153,255,0.16)'); T(ctx, k, 956 - w / 2, y + 56, 18, 600, '#7CC4FF', 'center', F.mono); ctx.restore(); });
    tag(ctx, 'Then test it on a real phone  ✓', 540, 960, GRN, sp(v, 3.0), 28);
    fade(ctx, ez(v, 3.8, 4.4), () => T(ctx, 'App Store: you need a Mac to publish.', 540, 1060, 28, 600, DIM, 'center'));
  }, hits: [[3.0, 'test', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- recaps
  const STEPS = [['One job', 'one sentence'], ['The path first', 'open, tap, done'], ['Gray boxes first', 'action where the thumb reaches'], ['Every state', 'loading, empty, error'], ['A real phone', 'big enough to tap']];
  const CHECK = ['One task works from start to finish', 'A friend did it without your help', 'Loading, empty and error screens', 'Tested on a real phone', 'A store account (+ a Mac for iPhone)'];
  function rows(ctx, v, list, numbered) {
    list.forEach((r, i) => { const p = ez(v, 0.5 + i * 0.3, 1.1 + i * 0.3, E.outCubic); if (p <= 0) return; const y = 340 + i * 150, two = Array.isArray(r);
      ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 40, 0); rr(ctx, 80, y, 920, 126, 18, DBG, LINE, 1.5);
      if (numbered) { ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(144, y + 63, 28, 0, TAU); ctx.fill(); T(ctx, String(i + 1), 144, y + 74, 30, 700, '#FFFFFF', 'center'); }
      else { ctx.strokeStyle = '#55565E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(120, y + 39, 48, 48, 10); ctx.stroke(); }
      T(ctx, two ? r[0] : r, 200, two ? y + 58 : y + 74, two ? 38 : 32, 700, '#FFFFFF'); if (two) T(ctx, r[1], 200, y + 98, 22, 600, DIM, 'left', F.mono); ctx.restore();
      if (numbered) ok(ctx, 940, y + 63, true, sp(v, 2.6 + i * 0.25));
      else { const c = sp(v, 2.4 + i * 0.35); if (c > 0) { ctx.save(); ctx.translate(144, y + 63); ctx.scale(c, c); rr(ctx, -24, -24, 48, 48, 10, GRN); check(ctx, 0, 0, 22); ctx.restore(); } } });
  }
  const recapShort = { draw: (ctx, v) => rows(ctx, v, STEPS, true), hits: [[2.6, 'checks', 'pop', { pitch: 'A5' }]] };
  const recapLong = { draw: (ctx, v) => rows(ctx, v, CHECK, false), hits: [[2.4, 'checks', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- hook art + cover: three phones, from gray boxes to the app
  const ART = [(c) => wire(c), (c) => emptyState(c), (c) => today(c)];
  const SHORT_P = [[110, 930, 270, -8], [405, 900, 270, 0], [700, 930, 270, 8]];
  function three(ctx, L, t) {
    L.forEach(([x, y, w, rot], i) => { const bob = t === undefined ? 0 : Math.sin(t * 1.4 + i) * 5; const h = (w - 20) * 2.1 + 20;
      ctx.save(); ctx.translate(x + w / 2, y + h / 2 + bob); ctx.rotate((rot * Math.PI) / 180); ctx.translate(-(x + w / 2), -(y + h / 2)); phone(ctx, x, y, w, ART[i]);
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(x + w / 2, y + h + 34, 20, 0, TAU); ctx.fill(); T(ctx, String(i + 1), x + w / 2, y + h + 42, 22, 700, '#FFFFFF', 'center'); ctx.restore(); });
  }
  function hookArt(ctx, v, t, long) { three(ctx, long ? [[1000, 190, 290, -7], [1270, 160, 290, 0], [1540, 190, 290, 7]] : SHORT_P, t); }
  function coverArt(ctx, x, y, w, h) {
    const s = Math.min(w / 900, h / 700); ctx.save(); ctx.translate(x + (w - 900 * s) / 2 - 90 * s, y - 880 * s); ctx.scale(s, s); three(ctx, SHORT_P); ctx.restore();
  }
  return { V, recapShort, recapLong, hookArt, coverArt, phone, today };
}

export const STEPS_T = [
  { k: 'job', name: 'ONE JOB', title: ['GIVE IT', 'ONE JOB.'], en: 'ONE SENTENCE: WHAT DOES YOUR APP DO?', ar: 'امنح تطبيقك مهمة واحدة.', partAr: 'مهمة واحدة',
    tip: 'WRITE IT: “THIS APP HELPS YOU WATER YOUR PLANTS.”', tipAr: 'اكتبها: «هذا التطبيق يساعدك على سقي نباتاتك».',
    how: [['HOW: ONE', 'SENTENCE.'], 'YOUR 3 TO 5 MAIN TASKS BECOME THE TABS.', 'كيف؟ جملة واحدة، ومهامك الرئيسية تصبح أزرار التنقّل.'],
    mistake: ['An app that tries to do everything.', 'تطبيق يحاول أن يفعل كل شيء.'] },
  { k: 'path', name: 'THE PATH', title: ['MAP THE PATH', 'BEFORE SCREENS.'], en: 'OPEN → TAP → DONE.', ar: 'ارسم المسار قبل الشاشات.', partAr: 'المسار أولًا',
    tip: 'WRITE THE PATH, FROM OPENING THE APP TO THE GOAL.', tipAr: 'اكتب المسار، من فتح التطبيق إلى الهدف.',
    how: [['HOW: WRITE', 'THE PATH.'], 'OPEN → TODAY → WATER → DONE.', 'كيف؟ اكتب المسار من البداية إلى الهدف.'],
    mistake: ['Drawing screens one by one, with no path between them.', 'رسم الشاشات واحدة تلو الأخرى، بلا طريق بينها.'] },
  { k: 'gray', name: 'GRAY FIRST', title: ['SKETCH IN GRAY', 'FIRST.'], en: 'MAIN BUTTONS LOW, WHERE THE THUMB REACHES.', ar: 'ارسم بالرمادي أولًا.', partAr: 'الرمادي أولًا',
    tip: 'COLORS AND LOGO COME AFTER THE LAYOUT WORKS.', tipAr: 'الألوان والشعار بعد أن يعمل التخطيط.',
    how: [['HOW: THE', 'THUMB ZONE.'], 'MAIN ACTIONS LOW. TABS WITH WORDS.', 'كيف؟ ضع الأزرار الرئيسية حيث يصل الإبهام.'],
    mistake: ['Colors and a logo before the layout works.', 'الألوان والشعار قبل أن يعمل التخطيط.'] },
  { k: 'state', name: 'EVERY STATE', title: ['DESIGN EVERY', 'STATE.'], en: 'LOADING, EMPTY AND ERROR.', ar: 'صمّم كل حالات الشاشة.', partAr: 'كل الحالات',
    tip: 'AN EMPTY SCREEN SAYS WHAT TO DO NEXT.', tipAr: 'الشاشة الفارغة تقول للمستخدم ماذا يفعل.',
    how: [['HOW: THREE', 'MORE SCREENS.'], 'LOADING, EMPTY, ERROR: FOR EVERY SCREEN.', 'كيف؟ ثلاث حالات إضافية لكل شاشة.'],
    mistake: ['Designing only the perfect screen.', 'تصميم الشاشة المثالية فقط.'] },
  { k: 'real', name: 'REAL PHONE', title: ['TEST ON A', 'REAL PHONE.'], en: 'BIG ENOUGH TO TAP WITH A THUMB.', ar: 'جرّبه على هاتف حقيقي.', partAr: 'البناء والاختبار',
    tip: 'BUILD IT, THEN TRY IT ON A REAL PHONE.', tipAr: 'ابنِه، ثم جرّبه على هاتف حقيقي.',
    how: [['HOW: PICK', 'YOUR TOOL.'], 'NO-CODE, FLUTTER, REACT NATIVE OR SWIFT.', 'كيف؟ اختر أداة البناء، ثم جرّب على هاتف.'],
    mistake: ['Testing only on a big computer screen.', 'الاختبار على شاشة الحاسوب فقط.'] },
];

export function appTopic(K, D, long) {
  const V = D.V, items = [];
  STEPS_T.forEach((s, i) => {
    items.push({ step: i, part: long ? i : undefined, title: s.title, en: s.en, ar: s.ar, tip: s.tip, tipAr: s.tipAr, tipAt: 16, vig: V[s.k] });
    if (long) items.push({ step: i, part: i, title: s.how[0], en: s.how[1], ar: s.how[2], vig: V[s.k + 'How'], len: 24 });
  });
  const parts = STEPS_T.map((s, i) => ({ en: s.name, ar: s.partAr, count: `STEP ${i + 1} / 5` }));
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'], quiet: true,
    span: long ? 28 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO MAKE', 'YOUR FIRST', 'APP?'], accent: 'APP?', ar: 'كيف تصنع تطبيقك الأول؟', en: '5 STEPS, BEFORE ANY CODE.', art: D.hookArt, hits: [] },
    items, parts: long ? parts : undefined,
    label: (i) => `STEP 0${items[i].step + 1} / 05`,
    recap: long ? { title: ['BEFORE YOU', 'LAUNCH.'], ar: 'قبل الإطلاق.', en: 'THE CHECKLIST.', vig: D.recapLong, len: 18 }
      : { title: ['ONE JOB,', 'ONE PATH.'], ar: 'مهمة واحدة، ومسار واحد.', en: 'GRAY FIRST · EVERY STATE · REAL PHONE', vig: D.recapShort, len: 12 },
    cover: { lines: ['HOW TO MAKE', 'YOUR FIRST', 'APP?'], accent: 'APP?', ar: 'كيف تصنع تطبيقك الأول؟', art: D.coverArt },
  };
}

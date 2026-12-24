// "How to learn to code for free: 6 sites, in order" — kinetic dark-software style (Short + long).
// Same facts as devsites/content.mjs (checked online on 23 Dec 2026): roadmap.sh (free roadmaps), CS50x (Harvard's
// free intro course), freeCodeCamp / The Odin Project (free, you code at every step), MDN Web Docs (reference for
// HTML, CSS, JS; <center> and <font> are deprecated), Exercism (tests + free volunteer mentors), Frontend Mentor
// (real designs, free tier). No site is redrawn: generic, fictional pages; site names only appear as text.
// Short coordinates: x 80..1000, y 280..1150.
export function makeSites(M, K) {
  const { lerp, E } = M;
  const { F, C, TAU, ez, spr, txt, rr, cursor } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const DBG = '#26272C', LINE = '#3A3B42', DIM = '#A3A3AC', INK = '#18181B', SUB = '#71717A', ACC = C.sel, GRN = '#30A46C', RED = '#E5484D', DGRN = '#1A7F37';
  const COL = { tag: '#7AA7FF', attr: '#93C5FD', str: '#86EFAC', kw: '#FCA5A5', fn: '#FDE68A', txt: '#EDEDF0', com: '#6B6B73' };
  const LCOL = { tag: '#0A6CC2', attr: '#0A6CC2', str: DGRN, kw: '#0A6CC2', fn: '#0A6CC2', txt: INK, com: '#9CA3AF' };
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const fade = (ctx, p, fn) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); fn(); ctx.restore(); };
  const check = (ctx, x, y, r, color = '#FFFFFF') => { ctx.strokeStyle = color; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x - r * 0.1, y + r * 0.32); ctx.lineTo(x + r * 0.45, y - r * 0.34); ctx.stroke(); };
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); if (good) check(ctx, 0, 0, r); else { ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); ctx.stroke(); } ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 24, align = 'center') => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.4, h = size * 1.8; const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x; ctx.translate(x0 + w / 2, y); ctx.scale(0.9 + 0.1 * Math.min(1, p), 0.9 + 0.1 * Math.min(1, p)); rr(ctx, -w / 2, -h / 2, w, h, h / 2, col); T(ctx, s, 0, size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  // light browser frame (generic, no real site redrawn), content drawn by fn
  function browser(ctx, x, y, w, h, url, fn) {
    rr(ctx, x, y, w, h, 18, '#EDEDED'); [0, 1, 2].forEach((i) => { ctx.fillStyle = '#C9C9C9'; ctx.beginPath(); ctx.arc(x + 26 + i * 20, y + 26, 6.5, 0, TAU); ctx.fill(); });
    ctx.font = `600 19px ${F.mono}`; const uw = Math.min(w - 130, ctx.measureText(url).width + 50);
    rr(ctx, x + 96, y + 11, uw, 32, 16, '#FFFFFF'); T(ctx, url, x + 118, y + 34, 19, 600, '#555', 'left', F.mono);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y + 54, w, h - 54, [0, 0, 18, 18]); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y + 54, w, h - 54); fn(x, y + 54, w, h - 54); ctx.restore();
  }
  // code with colours; p types the characters (1 = all shown)
  function code(ctx, x, y, lines, size, p, pal, lh = 1.6) {
    const total = lines.reduce((s, l) => s + l.reduce((a, [t]) => a + t.length, 0), 0); let left = Math.floor(total * Math.min(1, p));
    lines.forEach((l, i) => { let cx = x; const cy = y + i * size * lh; ctx.font = `600 ${size}px ${F.mono}`;
      l.forEach(([t, c]) => { if (left <= 0) return; const s = t.slice(0, left); left -= t.length; T(ctx, s, cx, cy, size, 600, pal[c] || pal.txt, 'left', F.mono); cx += ctx.measureText(t).width; }); });
  }
  const lbox = (ctx, x, y, w, h) => rr(ctx, x, y, w, h, 16, '#F4F5F7');
  function editor(ctx, x, y, w, h, file, lines, p, size = 24) {
    rr(ctx, x, y, w, h, 16, DBG, LINE, 1.5); rr(ctx, x + 16, y + 12, 200, 36, 8, '#1F2024'); T(ctx, file, x + 32, y + 37, 17, 600, DIM, 'left', F.mono);
    code(ctx, x + 40, y + 96, lines, size, p, COL, 1.55);
  }
  const bar = (ctx, x, y, w, s, good, p) => fade(ctx, p, () => { rr(ctx, x, y, w, 72, 14, good ? '#E6F4EA' : '#FDECEC'); T(ctx, s, x + 26, y + 46, 27, 700, good ? DGRN : RED, 'left', good ? F.title : F.mono); });
  const BX = 80, BY = 330, BW = 920, BH = 760;   // browser box of the site vignettes (content starts at y 384)

  const V = {};
  // 1 roadmap.sh: a path, in order, you are here
  const NODES = ['HTML', 'CSS', 'JavaScript', 'Git and GitHub', 'A framework'];
  V.roadmap = { draw(ctx, v) {
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'roadmap.sh', (x, y, w) => {
      T(ctx, 'Frontend path', x + 50, y + 84, 46, 700, INK); T(ctx, 'Step by step, in order', x + 50, y + 128, 25, 500, SUB);
      ctx.fillStyle = '#E5E7EB'; ctx.fillRect(x + 88, y + 200, 4, 4 * 112);
      NODES.forEach((n, i) => { const p = ez(v, 0.8 + i * 0.35, 1.5 + i * 0.35, E.outCubic); if (p <= 0) return; const ny = y + 200 + i * 112, done = i < 2, here = i === 2 && v > 3.6;
        ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 30, 0);
        ctx.beginPath(); ctx.arc(x + 90, ny, 21, 0, TAU); ctx.fillStyle = done ? ACC : '#FFFFFF'; ctx.fill(); ctx.lineWidth = here ? 8 : 4; ctx.strokeStyle = done || here ? ACC : '#C9CED6'; ctx.stroke(); if (done) check(ctx, x + 90, ny, 20);
        rr(ctx, x + 140, ny - 44, w - 190, 88, 18, here ? '#EAF4FF' : '#F1F2F4', here ? ACC : null, 3);
        T(ctx, n, x + 172, ny + 12, 32, 700, here ? ACC : i > 2 ? '#9CA3AF' : INK);
        if (here) T(ctx, 'YOU ARE HERE', x + w - 80, ny + 8, 18, 600, ACC, 'right', F.mono);
        ctx.restore(); });
    }));
    if (v > 2.6 && v < 7) { const k = ez(v, 2.6, 3.4, E.inOutCubic); cursor(ctx, lerp(820, 520, k), lerp(1120, 800, k)); }
    tag(ctx, 'One path, in order', 540, 1140, ACC, sp(v, 4.2), 26);
  }, hits: [[3.6, 'here', 'click']] };

  // 2 CS50: a free intro course, week by week
  const WEEKS = [['WEEK 0', 'Scratch'], ['WEEK 1', 'C'], ['WEEK 2', 'Arrays'], ['WEEK 3', 'Algorithms'], ['WEEK 4', 'Memory'], ['THEN', 'Python · SQL · web']];
  V.cs50 = { draw(ctx, v) {
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'cs50.harvard.edu/x', (x, y, w) => {
      T(ctx, 'Intro to Computer Science', x + 50, y + 84, 42, 700, INK); T(ctx, 'Free course · lectures + problem sets', x + 50, y + 128, 25, 500, SUB);
      WEEKS.forEach(([wk, t], i) => { const p = ez(v, 0.8 + i * 0.25, 1.4 + i * 0.25, E.outCubic); if (p <= 0) return; const ry = y + 166 + i * 88;
        ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 30, 0);
        rr(ctx, x + 40, ry, w - 80, 74, 14, '#F4F5F7'); T(ctx, wk, x + 70, ry + 46, 20, 600, SUB, 'left', F.mono); T(ctx, t, x + 230, ry + 49, 31, 700, i === 5 ? SUB : INK);
        const c = i < 3 ? sp(v, 2.6 + i * 0.45) : 0; ctx.beginPath(); ctx.arc(x + w - 84, ry + 37, 18, 0, TAU); ctx.lineWidth = 3; ctx.strokeStyle = '#C9CED6'; ctx.stroke();
        if (c > 0) { ctx.save(); ctx.translate(x + w - 84, ry + 37); ctx.scale(c, c); ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(0, 0, 19, 0, TAU); ctx.fill(); check(ctx, 0, 0, 18); ctx.restore(); }
        ctx.restore(); });
    }));
    tag(ctx, 'How code really works', 540, 1140, ACC, sp(v, 4.4), 26);
  }, hits: [[2.6, 'done', 'pop', { pitch: 'A5' }]] };

  // 3 freeCodeCamp: you write the code, the tests check it
  const H1 = [[['<body>', 'tag']], [['  <h1>', 'tag'], ['Hello', 'txt'], ['</h1>', 'tag']], [['</body>', 'tag']]];
  V.fcc = { draw(ctx, v) {
    const press = v > 4 && v < 4.25 ? 0.96 : 1;
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'freecodecamp.org', (x, y, w) => {
      T(ctx, 'STEP 3', x + 50, y + 70, 21, 600, SUB, 'left', F.mono); T(ctx, 'Add an h1 that says Hello.', x + 50, y + 122, 38, 700, INK);
      lbox(ctx, x + 40, y + 160, w - 80, 230);
      code(ctx, x + 76, y + 222, [H1[0]], 30, 1, LCOL); code(ctx, x + 76, y + 222 + 62, [H1[1]], 30, ez(v, 1.0, 3.0, (q) => q), LCOL); code(ctx, x + 76, y + 222 + 124, [H1[2]], 30, 1, LCOL);
      ctx.save(); ctx.translate(x + w / 2, y + 470); ctx.scale(press, press); rr(ctx, -(w - 80) / 2, -42, w - 80, 84, 16, INK); T(ctx, 'Check your code', 0, 11, 30, 700, '#FFFFFF', 'center'); ctx.restore();
      bar(ctx, x + 40, y + 550, w - 80, '✓  Tests passed', true, sp(v, 4.3));
    }));
    if (v > 3.0 && v < 6.5) { const k = ez(v, 3.0, 3.9, E.inOutCubic); cursor(ctx, lerp(860, 600, k), lerp(1120, 860, k)); }
    tag(ctx, 'You code at every step', 540, 1140, ACC, sp(v, 5.0), 26);
  }, hits: [[4.3, 'passed', 'pop', { pitch: 'A5' }]] };

  // 4 MDN Web Docs: a clear, current reference
  V.mdn = { draw(ctx, v) {
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'developer.mozilla.org', (x, y, w) => {
      T(ctx, 'text-align', x + 50, y + 84, 46, 700, INK); T(ctx, 'CSS property', x + 50, y + 128, 25, 500, SUB);
      fade(ctx, ez(v, 0.8, 1.5), () => { lbox(ctx, x + 40, y + 160, w - 80, 96); code(ctx, x + 72, y + 220, [[['h1 { ', 'txt'], ['text-align', 'kw'], [': center; }', 'txt']]], 30, 1, LCOL); });
      fade(ctx, ez(v, 1.4, 2.1), () => { rr(ctx, x + 40, y + 284, w - 80, 210, 16, '#FFFFFF', '#E5E7EB', 2); T(ctx, 'RESULT', x + w / 2, y + 322, 18, 600, '#9CA3AF', 'center', F.mono);
        const k = ez(v, 2.4, 3.4, E.inOutCubic); T(ctx, 'Hi', lerp(x + 110, x + w / 2, k), y + 430, 64, 700, INK, 'center'); });
      fade(ctx, ez(v, 3.6, 4.2), () => T(ctx, 'Browser compatibility', x + 50, y + 552, 25, 700, '#374151'));
      const cw = (w - 80 - 3 * 16) / 4;
      ['Chrome', 'Firefox', 'Safari', 'Edge'].forEach((b, i) => { const p = sp(v, 4.0 + i * 0.25); if (p <= 0) return; const cx = x + 40 + i * (cw + 16);
        ctx.save(); ctx.translate(cx + cw / 2, y + 616); ctx.scale(p, p); rr(ctx, -cw / 2, -34, cw, 68, 14, '#E6F4EA'); T(ctx, '✓ ' + b, 0, 9, 24, 700, DGRN, 'center'); ctx.restore(); });
    }));
    tag(ctx, 'Clear and up to date', 540, 1140, ACC, sp(v, 5.2), 26);
  }, hits: [[4.0, 'browsers', 'pop', { pitch: 'A5' }]] };

  // 5 Exercism: tests + a mentor's feedback
  const LOOP = [[['def ', 'kw'], ['total(nums):', 'txt']], [['    t = 0', 'txt']], [['    for ', 'kw'], ['n ', 'txt'], ['in ', 'kw'], ['nums:', 'txt']], [['        t = t + n', 'txt']], [['    return ', 'kw'], ['t', 'txt']]];
  const SUM = [[['def ', 'kw'], ['total(nums):', 'txt']], [['    return ', 'kw'], ['sum(nums)', 'txt']]];
  V.ex = { draw(ctx, v) {
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'exercism.org', (x, y, w) => {
      T(ctx, 'total.py', x + 50, y + 66, 21, 600, SUB, 'left', F.mono);
      lbox(ctx, x + 40, y + 90, w - 80, 270); const sw = ez(v, 4.0, 4.6);
      fade(ctx, 1 - sw, () => code(ctx, x + 72, y + 146, LOOP, 28, 1, LCOL, 1.65)); fade(ctx, sw, () => code(ctx, x + 72, y + 146, SUM, 28, 1, LCOL, 1.65));
      const b = ez(v, 1.8, 2.6, E.outCubic);
      fade(ctx, b, () => { ctx.save(); ctx.translate(0, (1 - b) * 24); rr(ctx, x + 40, y + 390, w - 80, 170, 18, '#EAF4FF');
        ctx.fillStyle = '#C9D3DE'; ctx.beginPath(); ctx.arc(x + 100, y + 446, 30, 0, TAU); ctx.fill();
        T(ctx, 'Mentor', x + 152, y + 438, 24, 700, ACC); T(ctx, 'Nice! Python has a built-in sum().', x + 152, y + 482, 27, 600, INK); T(ctx, 'Try: return sum(nums)', x + 152, y + 526, 25, 600, '#374151', 'left', F.mono); ctx.restore(); });
      bar(ctx, x + 40, y + 590, w - 80, '✓  All tests passed', true, sp(v, 4.8));
    }));
    tag(ctx, 'Tests + free mentors', 540, 1140, ACC, sp(v, 5.4), 26);
  }, hits: [[4.8, 'passed', 'pop', { pitch: 'A5' }]] };

  // 6 Frontend Mentor: a real design, your code next to it
  function card(ctx, x, y, w, parts) {   // parts: [image, title, price, button] progress 0..1
    rr(ctx, x, y, w, 430, 18, '#F1F2F4');
    const P = (i, fn) => { const p = parts[i]; if (p >= 1) fn(); else { ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 2; fn(true); ctx.restore(); if (p > 0) fade(ctx, p, fn); } };
    P(0, (o) => { if (o) { ctx.beginPath(); ctx.roundRect(x + 20, y + 20, w - 40, 190, 12); ctx.stroke(); return; } rr(ctx, x + 20, y + 20, w - 40, 190, 12, '#DCE7F5'); rr(ctx, x + w / 2 - 50, y + 80, 100, 100, 16, '#B8CBE4'); ctx.strokeStyle = '#B8CBE4'; ctx.lineWidth = 8; ctx.setLineDash([]); ctx.beginPath(); ctx.arc(x + w / 2, y + 82, 30, Math.PI, 0); ctx.stroke(); });
    P(1, (o) => { if (o) { ctx.beginPath(); ctx.roundRect(x + 20, y + 236, w * 0.6, 36, 8); ctx.stroke(); return; } T(ctx, 'Linen tote', x + 22, y + 266, 32, 700, INK); });
    P(2, (o) => { if (o) { ctx.beginPath(); ctx.roundRect(x + 20, y + 290, w * 0.3, 32, 8); ctx.stroke(); return; } T(ctx, '$48', x + 22, y + 318, 28, 700, ACC); });
    P(3, (o) => { if (o) { ctx.beginPath(); ctx.roundRect(x + 20, y + 346, w - 40, 64, 14); ctx.stroke(); return; } rr(ctx, x + 20, y + 346, w - 40, 64, 14, INK); T(ctx, 'Add to cart', x + w / 2, y + 387, 25, 700, '#FFFFFF', 'center'); });
  }
  V.fem = { draw(ctx, v) {
    fade(ctx, 1, () => browser(ctx, BX, BY, BW, BH, 'frontendmentor.io', (x, y, w) => {
      T(ctx, 'Challenge: product card', x + 50, y + 76, 36, 700, INK);
      const cw = (w - 120) / 2;
      T(ctx, 'DESIGN', x + 40, y + 130, 19, 600, SUB, 'left', F.mono); T(ctx, 'YOUR CODE', x + 80 + cw, y + 130, 19, 600, ACC, 'left', F.mono);
      card(ctx, x + 40, y + 150, cw, [1, 1, 1, 1]);
      card(ctx, x + 80 + cw, y + 150, cw, [0, 1, 2, 3].map((i) => ez(v, 1.4 + i * 0.6, 1.9 + i * 0.6)));
      bar(ctx, x + 40, y + 610, w - 80, '✓  Matches the design', true, sp(v, 4.4));
    }));
    tag(ctx, 'Real designs, real portfolio', 540, 1140, ACC, sp(v, 5.0), 26);
  }, hits: [[4.4, 'match', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- the common mistakes (long film)
  const VIDS = ['React in 1 hour', 'Python full course', 'Docker crash course', 'Learn Rust fast', 'AI for beginners', 'Java in 10 minutes', 'Become a dev fast', 'Coding in 5 days'];
  V.roadmapMistake = { draw(ctx, v) {
    VIDS.forEach((s, i) => { const p = sp(v, 0.4 + i * 0.22); if (p <= 0) return; const x = i % 2 ? 770 : 310, y = 420 + Math.floor(i / 2) * 140;
      ctx.save(); ctx.translate(x, y); ctx.rotate((((i * 37) % 11) - 5) * 0.018); ctx.scale(p, p); rr(ctx, -215, -50, 430, 100, 16, DBG, LINE, 1.5);
      rr(ctx, -195, -30, 84, 60, 10, '#3A3B42'); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-162, -14); ctx.lineTo(-162, 14); ctx.lineTo(-138, 0); ctx.closePath(); ctx.fill();
      T(ctx, s, -92, 10, 26, 600, '#FFFFFF'); ctx.restore(); });
    tag(ctx, 'Random tutorials, no plan', 540, 1010, RED, ez(v, 3, 3.6), 28);
    fade(ctx, ez(v, 4, 4.6), () => T(ctx, 'Pick one path instead.', 540, 1110, 34, 700, '#FFFFFF', 'center'));
  }, hits: [[3, 'bad', 'thud', { pitch: 'C3' }]] };
  const PASTED = [[['#include ', 'kw'], ['<cs50.h>', 'str']], [['#include ', 'kw'], ['<stdio.h>', 'str']], [['int ', 'kw'], ['main(void)', 'txt']], [['{', 'txt']], [['    int ', 'kw'], ['x = get_int(', 'txt'], ['"x: "', 'str'], [')', 'txt']], [['    printf(', 'txt'], ['"%i\\n"', 'str'], [', x);', 'txt']], [['}', 'txt']]];
  V.cs50Mistake = { draw(ctx, v) {
    T(ctx, 'COPIED FROM A FORUM', 80, 350, 20, 600, DIM, 'left', F.mono);
    editor(ctx, 80, 370, 920, 380, 'pasted.c', PASTED, 1, 24);
    fade(ctx, ez(v, 1.4, 2.0), () => { rr(ctx, 80, 780, 920, 150, 16, '#121316', LINE, 1.5); T(ctx, 'TERMINAL', 110, 818, 16, 600, DIM, 'left', F.mono); rr(ctx, 100, 838, 880, 70, 8, 'rgba(229,72,77,0.14)'); T(ctx, "✕ error: expected ';' after expression", 120, 882, 23, 600, '#FCA5A5', 'left', F.mono); });
    ok(ctx, 950, 860, false, sp(v, 1.8));
    fade(ctx, ez(v, 2.6, 3.0), () => T(ctx, '???', 540, 1020, 64, 700, '#FCA5A5', 'center'));
    tag(ctx, 'Copy-paste, no idea why', 540, 1105, RED, ez(v, 3.4, 4), 28);
  }, hits: [[1.6, 'error', 'thud', { pitch: 'C3' }]] };
  V.fccMistake = { draw(ctx, v) {
    rr(ctx, 80, 360, 920, 440, 20, '#2F3237'); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(505, 535); ctx.lineTo(505, 625); ctx.lineTo(580, 580); ctx.closePath(); ctx.fill();
    const prog = lerp(0.12, 0.92, ez(v, 0, 9, (q) => q)); rr(ctx, 110, 760, 860, 8, 4, '#555A61'); rr(ctx, 110, 760, 860 * prog, 8, 4, ACC);
    T(ctx, 'Coding full course · part 1', 80, 860, 32, 700, '#FFFFFF');
    ['Part 2', 'Part 3', 'Part 4'].forEach((s, i) => fade(ctx, ez(v, 1 + i * 0.5, 1.5 + i * 0.5), () => { rr(ctx, 80, 890 + i * 70, 920, 58, 12, DBG); T(ctx, 'Up next · Coding full course · ' + s.toLowerCase(), 110, 928 + i * 70, 23, 600, DIM); }));
    tag(ctx, 'Watching ≠ coding', 540, 1125, RED, ez(v, 3.2, 3.8), 28);
  }, hits: [[3.2, 'bad', 'thud', { pitch: 'C3' }]] };
  const OLD = [[['<center>', 'tag']], [['  <font ', 'tag'], ['color', 'attr'], ['=', 'txt'], ['"red"', 'str'], ['>', 'tag'], ['Hi', 'txt'], ['</font>', 'tag']], [['</center>', 'tag']]];
  V.mdnMistake = { draw(ctx, v) {
    browser(ctx, BX, 350, BW, 600, 'forum · how to center text', (x, y, w) => {
      T(ctx, 'How to center text?', x + 50, y + 80, 40, 700, INK); T(ctx, 'asked years ago · ✓ accepted answer', x + 50, y + 124, 24, 500, SUB);
      lbox(ctx, x + 40, y + 160, w - 80, 230); code(ctx, x + 76, y + 226, OLD, 30, 1, LCOL, 2);
      fade(ctx, ez(v, 1.6, 2.2), () => { rr(ctx, x + w - 330, y + 175, 270, 50, 25, '#FDECEC'); T(ctx, 'deprecated tags', x + w - 195, y + 208, 22, 700, RED, 'center'); });
    });
    tag(ctx, 'Old answer, old code', 540, 1040, RED, ez(v, 2.8, 3.4), 28);
  }, hits: [[1.6, 'old', 'thud', { pitch: 'C3' }]] };
  const LOOPD = LOOP;
  V.exMistake = { draw(ctx, v) {
    editor(ctx, 80, 370, 920, 330, 'total.py', LOOPD, 1, 26);
    fade(ctx, ez(v, 1.2, 1.8), () => { ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = '#55565E'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(80, 740, 920, 170, 18); ctx.stroke(); ctx.restore();
      T(ctx, 'FEEDBACK', 116, 790, 18, 600, DIM, 'left', F.mono); T(ctx, 'No reviews yet', 116, 860, 36, 700, '#6B6B73'); });
    tag(ctx, 'It works… but is it good code?', 540, 1010, RED, ez(v, 2.4, 3), 28);
    fade(ctx, ez(v, 3.6, 4.2), () => T(ctx, 'Nobody checks your code.', 540, 1105, 32, 700, '#FFFFFF', 'center'));
  }, hits: [[2.4, 'bad', 'thud', { pitch: 'C3' }]] };
  V.femMistake = { draw(ctx, v) {
    T(ctx, 'MY PORTFOLIO', 80, 380, 22, 600, DIM, 'left', F.mono);
    [['To-do app', 0.4], ['Weather app', 0.7], ['Calculator', 1.0]].forEach(([s, at], i) => { const p = sp(v, at); if (p <= 0) return; const x = 80 + i * 313;
      ctx.save(); ctx.translate(x + 147, 600); ctx.scale(p, p); ctx.translate(-(x + 147), -600);
      rr(ctx, x, 420, 294, 360, 18, DBG, LINE, 1.5); rr(ctx, x + 20, 440, 254, 170, 12, '#3A3B42'); T(ctx, s, x + 24, 660, 30, 700, '#FFFFFF'); T(ctx, 'from a tutorial', x + 24, 702, 20, 600, DIM, 'left', F.mono); ctx.restore(); });
    tag(ctx, 'Same projects as everyone', 540, 900, RED, ez(v, 2.4, 3), 28);
    fade(ctx, ez(v, 3.6, 4.2), () => T(ctx, 'Build from a real design.', 540, 1010, 34, 700, '#FFFFFF', 'center'));
  }, hits: [[2.4, 'bad', 'thud', { pitch: 'C3' }]] };

  // ---------------------------------------------------------------- recap: the 6 sites, in order
  const RECAP = [['roadmap.sh', 'pick your path'], ['CS50', 'understand the basics'], ['freeCodeCamp', 'learn by coding'], ['MDN Web Docs', 'look things up'], ['Exercism', 'practice with feedback'], ['Frontend Mentor', 'build real designs']];
  const recapVig = { draw(ctx, v) {
    RECAP.forEach(([s, d], i) => { const p = ez(v, 0.5 + i * 0.3, 1.1 + i * 0.3, E.outCubic); if (p <= 0) return; const y = 330 + i * 134;
      ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 40, 0); rr(ctx, 80, y, 920, 112, 18, DBG, LINE, 1.5);
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(140, y + 56, 26, 0, TAU); ctx.fill(); T(ctx, String(i + 1), 140, y + 66, 28, 700, '#FFFFFF', 'center');
      T(ctx, s, 196, y + 52, 36, 700, '#FFFFFF'); T(ctx, d, 196, y + 88, 21, 600, DIM, 'left', F.mono); ctx.restore();
      ok(ctx, 940, y + 56, true, sp(v, 2.6 + i * 0.25)); });
  }, hits: [[2.6, 'checks', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- hook art + cover: three tilted browser windows
  const WIN = [['roadmap.sh', 'Frontend path', 1], ['cs50.harvard.edu/x', 'Intro to Computer Science', 2], ['freecodecamp.org', 'Step 3: Add an h1', 3]];
  function win(ctx, i, x, y, w, rot, p, bob) {
    if (p <= 0) return; const [url, title] = WIN[i], h = 230;
    ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(x + w / 2, y + h / 2 + (1 - p) * 80 + bob); ctx.rotate((rot * Math.PI) / 180); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, x, y, w, h, 18, '#EDEDED'); ctx.shadowColor = 'transparent';
    browser(ctx, x, y, w, h, url, (bx, by, bw) => { T(ctx, title, bx + 34, by + 62, 32, 700, INK); rr(ctx, bx + 34, by + 92, bw * 0.62, 18, 9, '#E5E7EB'); rr(ctx, bx + 34, by + 124, bw * 0.42, 18, 9, '#E5E7EB'); });
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(x + w - 34, y + 27, 18, 0, TAU); ctx.fill(); T(ctx, String(i + 1), x + w - 34, y + 34, 20, 700, '#FFFFFF', 'center');
    ctx.restore();
  }
  const SHORT_W = [[90, 930, 760, -6, 0], [240, 1105, 720, 4, 0.4], [110, 1290, 820, -2, 0.8]];
  function hookArt(ctx, v, t, long) {
    const L = long ? [[1010, 190, 700, -6, 0], [1110, 420, 640, 5, 0], [1030, 640, 760, -2, 0]] : SHORT_W.map((r) => [...r.slice(0, 4), 0]);
    L.forEach(([x, y, w, rot, at], i) => win(ctx, i, x, y, w, rot, at === 0 ? 1 : Math.min(1, spr(v, at, { stiffness: 240, damping: 15 })), Math.sin(t * 1.4 + i) * 4));
  }
  function coverArt(ctx, x, y, w, h) {
    const s = Math.min(w / 940, h / 640); ctx.save(); ctx.translate(x + (w - 940 * s) / 2 - 70 * s, y - 900 * s); ctx.scale(s, s);
    SHORT_W.forEach(([wx, wy, ww, rot], i) => win(ctx, i, wx, wy, ww, rot, 1, 0)); ctx.restore();
  }
  return { V, recapVig, hookArt, coverArt };
}

export const SITES = [
  { k: 'roadmap', name: 'roadmap.sh', title: ['ROADMAP.SH', 'PICK A PATH.'], en: 'FREE ROADMAPS FOR EVERY PATH.', ar: 'اختر مسارك أولًا.', partAr: 'اختر مسارك',
    tip: 'PICK ONE ROADMAP AND FOLLOW IT IN ORDER.', tipAr: 'اختر خريطة واحدة واتبعها بالترتيب.',
    mistake: [['MISTAKE:', 'RANDOM TUTORIALS.'], 'NO PLAN: YOU START OVER AGAIN AND AGAIN.', 'خطأ شائع: دروس عشوائية بلا خطة.'] },
  { k: 'cs50', name: 'CS50', title: ['CS50', 'LEARN THE BASICS.'], en: 'HARVARD’S FREE INTRO COURSE.', ar: 'افهم كيف يعمل الكود.', partAr: 'افهم الأساسيات',
    tip: 'LEARN WHY THE CODE WORKS, NOT ONLY WHAT TO TYPE.', tipAr: 'افهم لماذا يعمل الكود، لا ما تكتبه فقط.',
    mistake: [['MISTAKE:', 'COPY-PASTE CODE.'], 'IT BREAKS AND YOU DON’T KNOW WHY.', 'خطأ شائع: نسخ كود لا تفهمه.'] },
  { k: 'fcc', name: 'freeCodeCamp', title: ['FREECODECAMP', 'LEARN BY CODING.'], en: 'FREE. YOU CODE AT EVERY STEP. (OR THE ODIN PROJECT)', ar: 'تعلّم بكتابة الكود.', partAr: 'تعلّم بكتابة الكود',
    tip: 'TYPE EVERY LINE YOURSELF. NO COPY-PASTE.', tipAr: 'اكتب كل سطر بنفسك، بلا نسخ ولصق.',
    mistake: [['MISTAKE:', 'ONLY WATCHING.'], 'WATCHING VIDEOS IS NOT WRITING CODE.', 'خطأ شائع: المشاهدة دون كتابة كود.'] },
  { k: 'mdn', name: 'MDN Web Docs', title: ['MDN WEB DOCS', 'CHECK THE DOCS.'], en: 'CLEAR, UP-TO-DATE DOCS FOR HTML, CSS, JS.', ar: 'ابحث في المرجع الموثوق.', partAr: 'المرجع الموثوق',
    tip: 'CHECK MDN BEFORE AN OLD FORUM ANSWER.', tipAr: 'ابحث في MDN قبل أي إجابة قديمة.',
    mistake: [['MISTAKE:', 'OLD ANSWERS.'], 'OLD FORUM CODE CAN BE OUTDATED.', 'خطأ شائع: الثقة بإجابات قديمة.'] },
  { k: 'ex', name: 'Exercism', title: ['EXERCISM', 'GET FEEDBACK.'], en: 'EXERCISES, TESTS AND FREE MENTORS.', ar: 'احصل على ملاحظات على الكود.', partAr: 'ملاحظات على الكود',
    tip: 'ASK FOR FEEDBACK, THEN IMPROVE YOUR CODE.', tipAr: 'اطلب الملاحظات، ثم حسّن الكود.',
    mistake: [['MISTAKE:', 'NO FEEDBACK.'], 'IT WORKS, BUT IS IT GOOD CODE?', 'خطأ شائع: البرمجة دون ملاحظات.'] },
  { k: 'fem', name: 'Frontend Mentor', title: ['FRONTEND MENTOR', 'BUILD REAL DESIGNS.'], en: 'REAL DESIGNS TO CODE. FREE CHALLENGES.', ar: 'ابنِ تصاميم حقيقية.', partAr: 'تصاميم حقيقية',
    tip: 'BUILD FROM A DESIGN, NOT FROM A TUTORIAL.', tipAr: 'ابنِ من تصميم، لا من درس جاهز.',
    mistake: [['MISTAKE:', 'TUTORIAL COPIES.'], 'A PORTFOLIO OF THE SAME CLONES.', 'خطأ شائع: مشاريع منسوخة من الدروس.'] },
];

export function sitesTopic(K, D, long) {
  const V = D.V;
  const items = [];
  SITES.forEach((s, i) => {
    items.push({ site: i, part: long ? i : undefined, title: s.title, en: s.en, ar: s.ar, tip: s.tip, tipAr: s.tipAr, tipAt: 16, vig: V[s.k] });
    if (long) items.push({ site: i, part: i, title: s.mistake[0], en: s.mistake[1], ar: s.mistake[2], vig: V[s.k + 'Mistake'], len: 22 });
  });
  const parts = SITES.map((s, i) => ({ en: s.name.toUpperCase(), ar: s.partAr, count: `SITE ${i + 1} / 6` }));
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'], quiet: true,
    span: long ? 28 : 18, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO LEARN', 'TO CODE', 'FOR FREE'], accent: 'FREE', ar: 'كيف تتعلم البرمجة مجانًا؟', en: '6 FREE SITES, IN THE RIGHT ORDER.', art: D.hookArt,
      hits: [] },
    items, parts: long ? parts : undefined,
    label: (i) => `SITE 0${items[i].site + 1} / 06`,
    recap: { title: ['ONE SITE', 'AT A TIME.'], ar: 'موقع واحد في كل مرة.', en: 'ALL FREE TO START.', vig: D.recapVig, len: long ? 16 : 12 },
    cover: { lines: ['HOW TO LEARN', 'TO CODE', 'FOR FREE'], accent: 'FREE', ar: 'كيف تتعلم البرمجة مجانًا؟', art: D.coverArt },
  };
}

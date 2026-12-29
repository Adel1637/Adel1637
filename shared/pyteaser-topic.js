// Teaser of the "Python for beginners" series: one continuous camera move over a canvas of 12 live tiles (one per lesson),
// from the first line of code to the complete café checkout, then the camera pulls back and shows the whole series.
// Vertical film (9:16). Codes and results are the ones of the lessons: python/outputs.js (real runs).
import { makeKit } from './kit-dark.js';
import { makeLesson, pyTokens } from './lesson.js';
import { lessonRuns } from './lesson-run.js';
import { PY } from '../python/outputs.js';

export function makePyTeaser(M, K) {
  const { W, H, E, lerp, clamp } = M, { F, C, ez, spr, maskUp, fit, rr } = K, D = makeKit(M, K), L = makeLesson(M, K, D);
  const { T, sp, ok, tilt, fade, wrap, width, COL, DBG, LINE, DIM, ACC, GRN, RED } = D, IO = E.inOutCubic;
  const mono = (ctx, s, x, y, size, col, al = 'left') => T(ctx, s, x, y, size, 600, col, al, F.mono);
  const code = (ctx, s, x, y, size, n = 999) => { const w1 = width(ctx, '0000000000', size, 600, F.mono) / 10; let k = 0; pyTokens(s).forEach(([q, c]) => { const m = q.slice(0, Math.max(0, n - k)); if (m) mono(ctx, m, x + k * w1, y, size, COL[c] || COL.txt); k += q.length; }); };
  const line = (f, n) => PY.code[f].split('\n')[n - 1].trim(), out = (f) => PY.files[f].out.split('\n');

  // ---------------------------------------------------------------- the 12 tiles (920 x 520), u = beats since the tile is on
  const TW = 920, TH = 520, GAP = 40;
  const chip = (ctx, s, cx, cy, w, h, p, o = {}) => { if (p <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, o.r || 18, o.fill || '#33343B', o.stroke || '#4A4B53', o.lw || 2); const z = Math.min(o.size || 46, (w - 28) / s.length / 0.6); mono(ctx, s, 0, z * 0.35, z, o.col || '#FFFFFF', 'center'); ctx.restore(); };
  const screen = (ctx, y, h) => rr(ctx, 40, y, 840, h, 16, '#1B1C1F', '#33343B', 1.5);
  const CY = 172;   // baseline of the line of code
  const boxed = (ctx, name, val, cx, p, col) => { if (p <= 0) return; ctx.save(); ctx.translate(cx, 372); ctx.scale(p, p); rr(ctx, -112, -74, 224, 148, 20, '#33343B', '#4A4B53', 2); mono(ctx, val, 0, 32, 66, col, 'center'); const w = width(ctx, name, 32, 600, F.mono) + 34; rr(ctx, -w / 2, -102, w, 54, 14, ACC); mono(ctx, name, 0, -65, 32, '#FFFFFF', 'center'); ctx.restore(); };
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const TILES = [
    ['FIRST LINE', 'أول سطر', (ctx, u) => {
      const s = line('01_first_program.py', 2), n = Math.floor(s.length * ez(u, 1.3, 4, (q) => q)); code(ctx, s, 40, CY + 30, 47, n);
      if (u < 4.2 && Math.floor(u * 2) % 2 === 0) { ctx.fillStyle = ACC; ctx.fillRect(42 + n * 47 * 0.6, CY - 8, 4, 48); }
      fade(ctx, ez(u, 4.4, 5), () => { screen(ctx, 290, 170); mono(ctx, out('01_first_program.py')[0], 76, 392, 56, '#FFFFFF'); });
    }],
    ['VARIABLES', 'المتغيرات', (ctx, u) => {
      code(ctx, line('02_variables.py', 4), 40, CY, 46); boxed(ctx, 'price', '3.5', 160, sp(u, 0.4), '#93C5FD'); mono(ctx, '×', 310, 394, 60, DIM, 'center'); boxed(ctx, 'quantity', '2', 460, sp(u, 1), '#93C5FD'); mono(ctx, '=', 610, 394, 60, DIM, 'center'); boxed(ctx, 'total', '7.0', 760, sp(u, 1.9), '#86EFAC');
    }],
    ['INPUT', 'سؤال المستخدم', (ctx, u) => {
      code(ctx, line('03_first.py', 1), 40, CY, 46); screen(ctx, 226, 252); mono(ctx, 'Your name?', 76, 330, 54, '#EDEDF0'); mono(ctx, 'Sara'.slice(0, Math.floor(4 * ez(u, 0.6, 1.7, (q) => q) + 0.01)), 76 + 11 * 54 * 0.6, 330, 54, '#7CC4FF');
      fade(ctx, ez(u, 2.1, 2.6), () => mono(ctx, out('03_first.py')[1], 76, 424, 54, '#FFFFFF'));
    }],
    ['DECISIONS', 'القرارات', (ctx, u) => {
      code(ctx, line('04_first.py', 3), 40, CY, 46); chip(ctx, 'total = 24', 170, 356, 260, 100, sp(u, 0.2), { fill: '#0E3A5E', stroke: ACC, size: 38 });
      const p = ez(u, 0.7, 1.7, IO), on = u > 1.8, path = (y) => { ctx.beginPath(); ctx.moveTo(300, 356); ctx.bezierCurveTo(350, 356, 340, y, 392, y); }; ctx.lineWidth = 6; ctx.lineCap = 'round';
      [[290, on ? 0.9 : 0.6], [424, 0.5]].forEach(([y]) => { ctx.strokeStyle = '#4A4B53'; path(y); ctx.stroke(); }); if (p > 0) { ctx.save(); ctx.strokeStyle = ACC; ctx.setLineDash([140 * p, 400]); path(290); ctx.stroke(); ctx.restore(); }
      [[290, out('04_first.py')[0], true], [424, PY.files['04_else.py'].out, false]].forEach(([y, s, yes]) => { ctx.save(); if (on && !yes) ctx.globalAlpha *= 0.35; rr(ctx, 396, y - 52, 484, 104, 18, on && yes ? '#173A2A' : '#33343B', on && yes ? GRN : '#4A4B53', on && yes ? 4 : 2); T(ctx, s, 424, y + 13, 38, 700, '#FFFFFF'); ctx.restore(); });
      ok(ctx, 838, 290, true, sp(u, 1.9), 26);
    }],
    ['LOOPS', 'التكرار', (ctx, u) => {
      code(ctx, line('05_first.py', 1), 40, CY, 46); [1, 2, 3].forEach((i) => { const x = 460 + (i - 2) * 262, p = sp(u, 0.1 + i * 0.7); ctx.strokeStyle = '#5A5B63'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, 326, 78, 0, 7); ctx.stroke(); mono(ctx, String(i), x, 348, 62, '#7C7D86', 'center'); if (p > 0) ok(ctx, x, 326, true, p, 78); T(ctx, `Coffee ${i}`, x, 466, 38, 600, p > 0 ? '#FFFFFF' : DIM, 'center'); });
    }],
    ['LISTS', 'القوائم', (ctx, u) => {
      code(ctx, line('06_first.py', 1), 40, CY, 43); ['Latte', 'Tea', 'Cake'].forEach((s, i) => { const p = ez(u, 0.2 + i * 0.6, 1.1 + i * 0.6), x = 460 + (i - 1) * 284; if (p <= 0) return; ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 260, 0); chip(ctx, s, x, 326, 264, 132, 1, { size: 54, col: '#86EFAC', fill: i === 0 && u > 2.4 ? '#0E3A5E' : '#33343B', stroke: i === 0 && u > 2.4 ? ACC : '#4A4B53', lw: 3 }); mono(ctx, String(i), x, 456, 46, i === 0 && u > 2.4 ? '#7CC4FF' : DIM, 'center'); ctx.restore(); });
    }],
    ['DICTIONARIES', 'القواميس', (ctx, u) => {
      code(ctx, 'menu["Latte"]', 40, CY, 46); [['Latte', '3.5'], ['Tea', '2.0']].forEach(([a, b], i) => { const y = 282 + i * 134, p = sp(u, 0.2 + i * 0.5), q = ez(u, 0.7 + i * 0.5, 1.4 + i * 0.5), hit = i === 0 && u > 2.2; if (p <= 0) return;
        chip(ctx, a, 190, y, 300, 112, p, { size: 52, col: '#86EFAC', fill: hit ? '#0E3A5E' : '#33343B', stroke: hit ? ACC : '#4A4B53', lw: 3 }); ctx.strokeStyle = hit ? ACC : '#5A5B63'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(362, y); ctx.lineTo(362 + 196 * q, y); if (q > 0.95) { ctx.moveTo(538, y - 18); ctx.lineTo(558, y); ctx.lineTo(538, y + 18); } ctx.stroke(); chip(ctx, b, 730, y, 300, 112, sp(u, 1.1 + i * 0.5), { size: 56, col: '#93C5FD', fill: hit ? '#0E3A5E' : '#33343B', stroke: hit ? ACC : '#4A4B53', lw: 3 }); });
    }],
    ['FUNCTIONS', 'الدوال', (ctx, u) => {
      code(ctx, line('08_return.py', 1), 40, CY, 44); const q = ez(u, 0.7, 1.7, IO), hot = u > 1.6 && u < 2.3;
      [['3.5', 296], ['2', 412]].forEach(([s, y]) => { ctx.save(); ctx.globalAlpha *= 1 - 0.55 * ez(u, 1.5, 1.8); chip(ctx, s, 118 + 22 * q, y, 156, 94, sp(u, 0.1), { size: 48, col: '#93C5FD' }); ctx.restore(); ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(228, y); ctx.lineTo(228 + 52 * q, lerp(y, 354, 0.35 * q)); ctx.stroke(); });
      rr(ctx, 294, 270, 336, 168, 24, '#0E3A5E', ACC, hot ? 8 : 4); mono(ctx, 'get_total', 462, 370, 50, '#FDE68A', 'center');
      const r = ez(u, 1.9, 2.4); if (r > 0) { ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(646, 354); ctx.lineTo(646 + 44 * r, 354); ctx.stroke(); } chip(ctx, PY.files['08_return.py'].out, 792, 354, 176, 128, sp(u, 2.2), { size: 62, col: '#86EFAC', fill: '#173A2A', stroke: GRN, lw: 4 });
    }],
    ['ERRORS', 'الأخطاء', (ctx, u) => {
      const g = u > 2.1; code(ctx, line('09_first.py', 4), 40, CY, 46); screen(ctx, 216, 104); mono(ctx, 'How many coffees?', 70, 284, 46, '#EDEDF0'); mono(ctx, 'two'.slice(0, Math.floor(3 * ez(u, 0.2, 0.9, (q) => q) + 0.01)), 70 + 18 * 46 * 0.6, 284, 46, '#7CC4FF');
      const p = g ? 0.9 + 0.1 * sp(u, 2.1) : sp(u, 1.1); if (p <= 0) return; ctx.save(); ctx.translate(460 + (g ? 0 : Math.sin(u * 40) * 10 * Math.max(0, 1 - (u - 1.1) / 0.6)), 406); ctx.scale(p, p); rr(ctx, -420, -58, 840, 116, 20, g ? '#173A2A' : '#43201F', g ? GRN : RED, 4); T(ctx, g ? out('09_first.py')[1] : 'ValueError', -384, 15, 44, 700, '#FFFFFF'); ok(ctx, 366, 0, g, 1, 28); ctx.restore();
    }],
    ['FILES', 'الملفات', (ctx, u) => {
      code(ctx, line('10_first.py', 1), 40, CY, 36); ctx.save(); ctx.translate(250, 0); ctx.fillStyle = '#33343B'; ctx.strokeStyle = '#5A5B63'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-190, 222); ctx.lineTo(130, 222); ctx.lineTo(190, 282); ctx.lineTo(190, 484); ctx.lineTo(-190, 484); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(130, 222); ctx.lineTo(130, 282); ctx.lineTo(190, 282); ctx.stroke();
      ['Latte', 'Cake'].forEach((s, i) => mono(ctx, s.slice(0, Math.floor(s.length * ez(u, 0.4 + i * 0.8, 1.1 + i * 0.8, (q) => q) + 0.01)), -150, 330 + i * 84, 58, '#86EFAC')); ctx.restore();
      mono(ctx, 'receipt.txt', 492, 334, 50, '#FFFFFF'); const p = sp(u, 2.2); ok(ctx, 520, 414, true, p, 30); fade(ctx, p, () => T(ctx, PY.files['10_first.py'].out, 570, 430, 48, 700, '#86EFAC'));
    }],
    ['LIBRARIES', 'المكتبات', (ctx, u) => {
      code(ctx, line('11_first.py', 1), 40, CY, 46); const end = u > 2, n = end ? Number(PY.files['11_first.py'].out) : [5, 2, 6, 1, 4, 2, 5, 6][Math.max(0, Math.floor(u / 0.28)) % 8], a = end ? 0 : u * 3.4, p = sp(u, 0.1); if (p <= 0) return;
      ctx.save(); ctx.translate(190, 356); ctx.rotate(a * 0.5 - 0.06); ctx.scale(p, p); rr(ctx, -108, -108, 216, 216, 38, '#F4F4F5'); ctx.fillStyle = '#1B1C1F'; PIPS[n].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x * 56, y * 56, 21, 0, 7); ctx.fill(); }); ctx.restore();
      code(ctx, 'random.randint(1, 6)', 366, 332, 42); fade(ctx, ez(u, 2, 2.4), () => mono(ctx, PY.files['11_first.py'].out, 366, 440, 86, '#86EFAC'));
    }],
    ['REAL PROGRAM', 'برنامج كامل', (ctx, u) => { PY.code['12_cafe.py'].split('\n').filter((l) => l).slice(-6).forEach((l, i) => fade(ctx, ez(u, i * 0.15, 0.5 + i * 0.15), () => code(ctx, l, 40, 172 + i * 62, 36))); }],
  ];
  const pos = (i) => [Math.floor(i / 4) * (TW + GAP), (i % 4) * (TH + GAP)];

  // ---------------------------------------------------------------- when each tile turns on, and the way of the camera
  const ON = [-1, 9.6, 14.3, 15.9, 20.3, 21.9, 26.3, 27.9, 32.3, 33.9, 38.3, 39.6], RUN = 42.5, LEN = 56, WALL = 14, FY = 790;
  const pair = (i) => { const [x, y] = pos(i); return [x + TW / 2, y + TH + GAP / 2, 1]; };
  const STOPS = [[0, [TW / 2, TH / 2 + 150, 1.0]], [9, pair(0)], [13.5, pair(2)], [19.5, pair(4)], [25.5, pair(6)], [31.5, pair(8)], [37.5, pair(10)]], MOVE = 1.15;
  const WALLCAM = [(3 * TW + 2 * GAP) / 2, (4 * TH + 3 * GAP) / 2, 920 / (3 * TW + 2 * GAP)];
  function camera(v) { let c = STOPS[0][1]; STOPS.forEach(([t, to]) => { if (t && v > t) c = c.map((q, i) => lerp(q, to[i], ez(v, t, t + MOVE, IO))); }); return c; }

  function canvas(ctx, v, cam, fy, wall = 0, at = pos) {   // v = time of the flight, wall = 0..1 (labels grow when the camera pulls back)
    const [cx, cy, z] = cam, near = wall > 0 ? 0 : 1; ctx.fillStyle = '#161616'; ctx.fillRect(0, 0, W, H);
    const st = 80, x0 = cx - 540 / z, y0 = cy - fy / z; ctx.fillStyle = '#2B2C31'; const g = z < 0.6 ? st * 2 : st;
    for (let x = Math.floor(x0 / g) * g; x < x0 + W / z; x += g) for (let y = Math.floor(y0 / g) * g; y < y0 + H / z; y += g) { ctx.beginPath(); ctx.arc((x - cx) * z + 540, (y - cy) * z + fy, 2.4, 0, 7); ctx.fill(); }
    ctx.save(); ctx.translate(540, fy); ctx.scale(z, z); ctx.translate(-cx, -cy);
    TILES.forEach(([en, ar, draw], i) => {
      const [x, y] = at(i); if ((x - cx) * z > 600 || (x + TW - cx) * z < -600 || (y - cy) * z + fy > H + 20 || (y + TH - cy) * z + fy < -20) return;
      const u = v - ON[i], p = ez(u, 0, 0.8), last = near && u >= 0 && (i === 11 || v < ON[i + 1]), k = 0.97 + 0.03 * Math.min(1, spr(u, 0, { stiffness: 260, damping: 15 }));
      ctx.save(); ctx.translate(x + TW / 2, y + TH / 2); ctx.scale(k, k); ctx.translate(-TW / 2, -TH / 2);
      rr(ctx, 0, 0, TW, TH, 28, u >= 0 ? DBG : '#1C1D20', last ? ACC : LINE, last ? 5 : 2.5 / Math.sqrt(z));
      if (wall < 0.5) fade(ctx, p * (1 - wall * 2), () => { T(ctx, en, 40, 82, 52, 700, '#FFFFFF'); K.txt(ctx, ar, TW - 40, 80, 48, { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' }); ctx.beginPath(); ctx.rect(0, 100, TW, TH - 104); ctx.clip(); draw(ctx, u); });
      if (wall > 0.5) fade(ctx, wall * 2 - 1, () => { K.txt(ctx, en, TW / 2, 246, 108, { align: 'center', color: '#FFFFFF' }); K.txt(ctx, ar, TW / 2, 402, 100, { family: F.ar, align: 'center', rtl: true, color: '#7CC4FF' }); });
      ctx.restore();
    });
    ctx.restore();
  }
  function progress(ctx, v) { const n = 12, w = (920 - 8 * (n - 1)) / n; for (let i = 0; i < n; i++) { const p = i === 11 ? ez(v, ON[11], ON[11] + 0.8) : ez(v, ON[i], ON[i] + 0.8), x = 80 + i * (w + 8); rr(ctx, x, 222, w, 7, 4, '#3A3B42'); if (p > 0) rr(ctx, x, 222, w * p, 7, 4, ACC); } }

  // ---------------------------------------------------------------- captions, English then Arabic
  const CAPS = [[0, 'It starts\nwith one line.', 'البداية سطر واحد فقط.'], [9, 'Each lesson adds\none new idea.', 'كل درس يضيف فكرة جديدة.'], [25.5, 'Real code, real errors,\nand a challenge every time.', 'أكواد وأخطاء حقيقية، مع تمرين في كل درس.'], [RUN - 0.3, 'And at the end,\na complete program.', 'وفي النهاية، برنامج كامل يعمل.']];
  function caption(ctx, v) {
    let k = 0; CAPS.forEach((c, i) => { if (v >= c[0]) k = i; }); const [at, en, ar] = CAPS[k], u = v - at, end = CAPS[k + 1] ? CAPS[k + 1][0] : LEN, off = 1 - ez(v, end - 0.35, end);
    const s = 60; ctx.save(); ctx.globalAlpha *= off; en.split('\n').forEach((l, i) => maskUp(ctx, l, 80, 1420 + i * 68, s, ez(u, 0.1 + i * 0.15, 1.1 + i * 0.15), { color: '#FFFFFF' })); maskUp(ctx, ar, 1000, 1580, fit(ctx, ar, 56, 920, 700, F.ar), ez(u, 0.5, 1.5), { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' }); ctx.restore();
  }

  // ---------------------------------------------------------------- the complete program: the last tile opens, the code scrolls, the checkout runs, the receipt comes out
  const R = lessonRuns(PY, 'cafe.py'), SRC = PY.code['12_cafe.py'].split('\n');
  const TERM = R.lines('12_cafe.py', 0).map((l, i) => ({ ...l, fast: 0.4, at: [1.6, 1.75, 1.9, 2.3, 3.6, 4.8, 5.4, 6.7, 8, 8.15, 8.3, 8.6][i] }));
  const RECEIPT = PY.files['12_cafe.py'].made['receipt.txt'].split('\n');
  function paper(ctx, w, lines, size) {   // white receipt with a zigzag end, drawn from (0, 0)
    const h = 86 + lines.length * size * 1.75 + 30, n = 12; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; ctx.fillStyle = '#F4F4F5'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); for (let i = 1; i <= n; i++) ctx.lineTo(w - (i - 0.5) * w / n, h + 18), ctx.lineTo(w - i * w / n, h); ctx.closePath(); ctx.fill(); ctx.restore();
    mono(ctx, 'receipt.txt', 34, 50, size * 0.62, '#5F6673'); ctx.fillStyle = '#C9CED6'; ctx.fillRect(34, 72, w - 68, 3); lines.forEach((l, i) => { const tot = i === lines.length - 1, y = 86 + (i + 0.95) * size * 1.75; if (tot) { ctx.fillStyle = '#C9CED6'; ctx.fillRect(34, y - size * 1.28, w - 68, 3); } mono(ctx, l, 34, y, size, '#111827'); }); return h;
  }
  function program(ctx, u, rect, p) {   // u = beats since the tile opens, rect = screen rect, p = 0..1 opened
    const [x, y, w, h] = rect; ctx.save(); ctx.globalAlpha *= Math.min(1, p * 3); ctx.beginPath(); ctx.roundRect(x - 4, y - 4, w + 8, h + 8, 24); ctx.clip(); ctx.fillStyle = '#161616'; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    const e = [x, y, w, h * 0.42], t = [x, y + h * 0.42 + 24, w, h * 0.58 - 24]; L.chrome(ctx, e, 'cafe.py'); ctx.save(); ctx.beginPath(); ctx.rect(e[0], e[1] + 52, e[2], e[3] - 54); ctx.clip();
    const s = 22, lh = 40, max = SRC.length * lh - (e[3] - 80), sc = max * ez(u, 0.6, 8.6, IO); SRC.forEach((l, i) => { const yy = e[1] + 98 + i * lh - sc; if (yy < e[1] || yy > e[1] + e[3] + 40) return; mono(ctx, String(i + 1), e[0] + 56, yy, 20, '#6B6C75', 'right'); const ind = l.length - l.trimStart().length; code(ctx, l.trimStart(), e[0] + 76 + ind * s * 0.6, yy, s); }); ctx.restore();
    if (h > 700) L.terminal(ctx, u, { lines: TERM, cols: 34 }, t); ctx.restore();
  }
  const OPEN = [80, 250, 920, 1080];
  function receipt(ctx, u, y0) { const p = Math.min(1, spr(u, 9.5, { stiffness: 170, damping: 17 })); if (u < 9.5) return; ctx.save(); ctx.translate(560, y0 + (1 - p) * 700); ctx.rotate(-0.045); ctx.translate(-250, 0); paper(ctx, 500, RECEIPT, 52); ctx.restore(); ok(ctx, 836, y0 + 26, true, sp(u, 10.4), 46); }

  function flight(ctx, v, topline) {
    canvas(ctx, v, camera(v), FY); const q = ez(v, RUN, RUN + 1.2, IO);
    if (q > 0) { const tile = [80, FY + GAP / 2, TW, TH], r = tile.map((a, i) => lerp(a, OPEN[i], q)); program(ctx, v - RUN, r, q); receipt(ctx, v - RUN, 830); }
    bars(ctx); topline(ctx, 'PYTHON FOR BEGINNERS'); progress(ctx, v); caption(ctx, v);
  }
  // the canvas slides under the header and the captions
  function bars(ctx) { [[0, 238, 262, 1], [1338, H, 1318, 0]].forEach(([a, b, soft, top]) => { ctx.fillStyle = '#161616'; ctx.fillRect(0, a, W, b - a); const g = ctx.createLinearGradient(0, top ? b : a, 0, soft); g.addColorStop(0, '#161616'); g.addColorStop(1, 'rgba(22,22,22,0)'); ctx.fillStyle = g; ctx.fillRect(0, Math.min(top ? b : soft, soft), W, Math.abs(soft - (top ? b : a))); }); }

  // ---------------------------------------------------------------- the whole series
  function wall(ctx, v, topline) {
    const q = ez(v, 0, 1.9, IO), from = pair(10), z = Math.exp(lerp(Math.log(from[2]), Math.log(WALLCAM[2]), q)), k = (1 / z - 1 / from[2]) / (1 / WALLCAM[2] - 1 / from[2]), cam = [lerp(from[0], WALLCAM[0], k), lerp(from[1], WALLCAM[1], k), z], fy = lerp(FY, 906, q);
    // the tiles were laid out in columns for the camera; they take their reading order (left to right) while it pulls back
    const m = ez(v, 0.7, 2.3, IO), at = (i) => { const [x, y] = pos(i); return [lerp(x, (i % 3) * (TW + GAP), m), lerp(y, Math.floor(i / 3) * (TH + GAP), m)]; };
    canvas(ctx, 99, cam, fy, ez(q, 0.3, 0.8, (a) => a), at);
    const c = 1 - ez(v, 0, 0.9, IO); if (c > 0) {   // the program goes back into its tile while the camera leaves
      const r = OPEN.map((a, i) => lerp([80, FY + GAP / 2, TW, TH][i], a, c)); ctx.save(); ctx.globalAlpha *= c; ctx.translate(540, fy); ctx.scale(z, z); ctx.translate(from[0] - cam[0] - 540, from[1] - cam[1] - FY); program(ctx, 99, r, 1); receipt(ctx, 99, 830); ctx.restore();
    }
    bars(ctx); fade(ctx, 1 - q * 2, () => progress(ctx, 99));
    // a light runs over the 12 lessons, in order
    for (let i = 0; i < 12; i++) { const a = v - 4 - i * 0.32, g = a > 0 ? Math.max(0, 1 - a / 1.1) : 0; if (g <= 0) continue; const [x, y] = at(i), z1 = cam[2]; ctx.save(); ctx.globalAlpha *= g; rr(ctx, (x - cam[0]) * z1 + 540 - 3, (y - cam[1]) * z1 + fy - 3, TW * z1 + 6, TH * z1 + 6, 12, null, ACC, 5); ctx.restore(); }
    topline(ctx, 'PYTHON FOR BEGINNERS');
    const s = fit(ctx, '12 LESSONS.', 160, 920), w = K.measure(ctx, '12 ', s); maskUp(ctx, '12', 76, 394, s, ez(v, 1.8, 2.8), { color: C.sel }); maskUp(ctx, 'LESSONS.', 76 + w, 394, s, ez(v, 1.95, 2.95), { color: '#FFFFFF' });
    maskUp(ctx, 'سلسلة بايثون للمبتدئين في 12 درسًا', 1000, 492, 56, ez(v, 2.3, 3.3), { family: F.ar, align: 'right', rtl: true, color: '#FFFFFF' });
    maskUp(ctx, 'No experience needed.', 80, 1400, 66, ez(v, 2.8, 3.8), { color: '#FFFFFF' }); maskUp(ctx, 'لا تحتاج إلى أي خبرة سابقة.', 1000, 1500, 60, ez(v, 3.2, 4.2), { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' });
  }

  // ---------------------------------------------------------------- cover: one line of code becomes a real receipt, in 12 lessons
  function art(ctx, t) {
    const bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.5 + i * 2) * 7);
    tilt(ctx, 430, 110, -3, () => { L.chrome(ctx, [0, 20 + bob(0), 800, 170], 'first.py'); code(ctx, line('01_first_program.py', 2), 40, 144 + bob(0), 42); });
    T(ctx, '12', 6, 470 + bob(2) * 0.4, 230, 700, ACC); T(ctx, 'LESSONS', 14, 552 + bob(2) * 0.4, 72, 700, '#FFFFFF');
    const a = t === undefined ? 1 : 0.86 + 0.14 * Math.sin(t * 2.4); ctx.strokeStyle = ACC; ctx.lineWidth = 12; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(20, 622); ctx.lineTo(20 + 330 * a, 622); ctx.moveTo(20 + 330 * a - 32, 590); ctx.lineTo(20 + 330 * a, 622); ctx.lineTo(20 + 330 * a - 32, 654); ctx.stroke();
    ctx.save(); ctx.translate(420, 262 + bob(1)); ctx.rotate(0.05); paper(ctx, 440, RECEIPT, 45); ctx.restore(); ok(ctx, 858, 276 + bob(1), true, 1, 44);
  }
  const AF = D.artFns(art), pop = (at, p) => [at, 'idea', 'pop', { pitch: p }];
  const hook = { lines: ['HOW TO', 'LEARN PYTHON', 'FROM ZERO?'], accent: 'PYTHON', ar: 'كيف تتعلم بايثون من الصفر؟', en: 'NEW SERIES. FROM ONE LINE TO A REAL PROGRAM.' };
  const HOOK = 6;
  return {
    beats: HOOK + LEN + WALL + 12, ON, STOPS, RUN, LEN, TILES,
    cfg: {
      fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'], quiet: true, end: 'button', hookLen: HOOK, label: () => '',
      fast: [...STOPS.slice(1).map(([t]) => HOOK + t), HOOK + RUN, HOOK + LEN, HOOK + LEN + 1.2],
      hook: { style: 'cover', hits: [], ...hook, art: AF.hookArt }, cover: { ...hook, art(ctx, x, y, w) { const k = 0.94; ctx.save(); ctx.translate(x + (w - 900 * k) / 2, y + 10); ctx.scale(k, k); art(ctx); ctx.restore(); } },
      items: [{ hold: true, len: LEN, bg: '#161616', full: flight, vig: { hits: [pop(3.5, 'D5'), pop(ON[1], 'E5'), pop(ON[2], 'F#5'), pop(ON[4], 'A5'), pop(ON[6], 'B5'), pop(ON[8], 'D6'), pop(ON[10], 'E6'), [RUN + 9.7, 'receipt', 'success']] } }],
      recap: { len: WALL, full: wall, vig: { hits: [] } },
    },
  };
}

// "The 5 best gradients" in UI design — subtle (tonal), mesh, grainy, scrim, glow. Each one in a fictional screen,
// light and dark side by side, with the mistake to avoid and (long version) the key CSS. Facts checked online on
// 3 Dec 2026: mesh/aurora = layered radial blobs, keep 2-3 and text contrast high; grain hides banding on large areas
// (more stops don't); scrim = transparent to ~60-70% black under text on photos; check the lightest spot behind text
// (WCAG 4.5:1), not the average; `linear-gradient(in oklch, …)` avoids the gray middle of sRGB blends (Chrome/Edge 111+).
// Photo: "Granite sea cliffs and surf along Ocean Path in a portrait view, Acadia National Park, Maine", Wikimedia Commons, CC0.
export function makeGradients5(M, K) {
  const { E, mix } = M;
  const { F, C, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  const stage = (ctx, col = '#1F2024') => rr(ctx, 80, 330, 920, 790, 22, col, LINE, 1.5);
  const clipStage = (ctx, f) => { ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.clip(); f(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); };
  const verdict = (ctx, bad, good, v, a = 2.6) => { const k = ez(v, a, a + 0.6); rr(ctx, 150, 1032, 780, 50, 25, 'rgba(15,17,21,0.9)'); T(ctx, k < 0.5 ? bad : good, 540, 1066, 25, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };

  // ---------- color math (OKLab / OKLCH) ----------
  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => v / 255); };
  const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), toS = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
  const lab = (h) => { const [r, g, b] = hex(h).map(toLin); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
  const rgbOf = ([L, a, b]) => { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((v) => Math.round(Math.max(0, Math.min(1, toS(v))) * 255)); };
  const oklchMix = (a, b, k) => { const A = lab(a), B = lab(b), ca = Math.hypot(A[1], A[2]), cb = Math.hypot(B[1], B[2]); let ha = Math.atan2(A[2], A[1]), hb = Math.atan2(B[2], B[1]); if (hb - ha > Math.PI) hb -= TAU; if (ha - hb > Math.PI) hb += TAU; const L = A[0] + (B[0] - A[0]) * k, c = ca + (cb - ca) * k, h = ha + (hb - ha) * k; return `rgb(${rgbOf([L, c * Math.cos(h), c * Math.sin(h)]).join(',')})`; };

  // ---------- grain (deterministic noise tile) ----------
  let NOISE = null;
  const noise = () => { if (NOISE) return NOISE; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), id = g.createImageData(256, 256); let s = 12345; for (let i = 0; i < 256 * 256; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = (s >> 16) & 255; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0); NOISE = c; return c; };
  const grain = (ctx, x, y, w, h, a) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = ctx.createPattern(noise(), 'repeat'); ctx.fillRect(x, y, w, h); ctx.restore(); };

  // ---------- the five gradients as fills ----------
  const TONAL = ['#2563EB', '#1E40AF'];
  const tonal = (ctx, x, y, w, h, r = 0) => { const g = ctx.createLinearGradient(x, y, x + w * 0.6, y + h); g.addColorStop(0, TONAL[0]); g.addColorStop(1, TONAL[1]); rr(ctx, x, y, w, h, r, g); };
  const BLOBS = { light: ['#F8FAFC', ['#93C5FD', 0.25, 0.7, 0.45], ['#99F6E4', 0.8, 0.62, 0.42], ['#FBCFE8', 0.55, 0.95, 0.38]], dark: ['#111318', ['#1D4ED8', 0.25, 0.72, 0.45], ['#0F766E', 0.82, 0.6, 0.42], ['#0284C7', 0.55, 0.96, 0.36]] };
  function mesh(ctx, x, y, w, h, light, v = 0, many = false) {
    const B = BLOBS[light ? 'light' : 'dark']; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = B[0]; ctx.fillRect(x, y, w, h);
    let list = B.slice(1); if (many) list = [...list, [light ? '#A5F3FC' : '#0E7490', 0.5, 0.35, 0.36], [light ? '#BFDBFE' : '#1E40AF', 0.15, 0.25, 0.32], [light ? '#F9A8D4' : '#0369A1', 0.85, 0.3, 0.34]].map((b, i) => (many && i < 3 ? [b[0], b[1], b[2] - 0.25, b[3]] : b));
    ctx.filter = `blur(${Math.round(Math.min(w, h) * 0.1)}px)`; ctx.globalAlpha = light ? 0.95 : 0.85;
    list.forEach(([c, fx, fy, fr], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + w * fx + Math.sin(v * 0.5 + i * 2) * w * 0.04, y + h * fy + Math.cos(v * 0.4 + i) * h * 0.03, Math.max(w, h) * fr * 0.55, 0, TAU); ctx.fill(); });
    ctx.restore();
  }
  function grainy(ctx, x, y, w, h, light, banded = false, withGrain = true) {
    const top = light ? '#BFDBFE' : '#1E3A8A', bot = light ? '#F8FAFC' : '#0B1220';
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (banded) { const n = 9; for (let i = 0; i < n; i++) { ctx.fillStyle = mix(top, bot, i / (n - 1)); ctx.fillRect(x, y + (h * i) / n, w, h / n + 1); } }
    else { const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
    ctx.restore(); if (withGrain) grain(ctx, x, y, w, h, light ? 0.16 : 0.2);
  }
  function photo(ctx, x, y, w, h, fx = 0.5, fy = 0.5) {
    const im = K.IMGS && K.IMGS.coast; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (!im) { ctx.fillStyle = '#5B6B78'; ctx.fillRect(x, y, w, h); ctx.restore(); return; }
    const s = Math.max(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s; ctx.drawImage(im, x - (dw - w) * fx, y - (dh - h) * fy, dw, dh); ctx.restore();
  }
  const scrim = (ctx, x, y, w, h, from = 0.4, a = 0.7) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(from, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };
  const glow = (ctx, cx, cy, r, light, a = 1) => { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, light ? `rgba(59,130,246,${0.5 * a})` : `rgba(59,130,246,${0.9 * a})`); g.addColorStop(0.55, light ? `rgba(59,130,246,${0.2 * a})` : `rgba(37,99,235,${0.38 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); };

  // ---------- light / dark side by side ----------
  const PAL = { light: { bg: '#F3F4F6', card: '#FFFFFF', line: '#E2E4E9', text: '#111827', dim: '#6B7280', field: '#F9FAFB', tagBg: '#E5E7EB', tagFg: '#374151' },
    dark: { bg: '#1F2024', card: '#26272C', line: '#3A3B42', text: '#FFFFFF', dim: '#A3A3AC', field: '#1C1D21', tagBg: '#2E2F35', tagFg: '#E5E7EB' } };
  function split(ctx, v, half, opt = {}) {
    [['light', 80], ['dark', 540]].forEach(([m, x0]) => {
      const P = PAL[m], light = m === 'light';
      ctx.save(); ctx.beginPath(); ctx.roundRect(x0, 330, 460, 790, light ? [22, 0, 0, 22] : [0, 22, 22, 0]); ctx.clip();
      if (opt.bg) opt.bg(ctx, light, x0, v); else { ctx.fillStyle = P.bg; ctx.fillRect(x0, 330, 460, 790); }
      const pa = ez(v, 0.3, 1.1, E.outCubic); ctx.globalAlpha = pa; half(ctx, x0 + 230, light, P, v); ctx.globalAlpha = 1;
      const tg = light ? 'LIGHT' : 'DARK'; ctx.font = `600 18px ${F.mono}`; const tw = ctx.measureText(tg).width + 28; rr(ctx, x0 + 230 - tw / 2, 352, tw, 34, 17, opt.bg ? (light ? 'rgba(255,255,255,0.85)' : 'rgba(20,22,26,0.8)') : P.tagBg); T(ctx, tg, x0 + 230, 375, 18, 600, P.tagFg, 'center', F.mono);
      ctx.restore();
    });
    ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    if (opt.tag) tag(ctx, opt.tag, 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21);
  }
  const pop = (ctx, v, f, at = 1.4) => { const b = sp(v, at); if (b > 0) { ctx.save(); ctx.globalAlpha *= b; f(b); ctx.restore(); } };
  const btn = (ctx, cx, cy, w, h, label, bg, fg, size = 22) => { rr(ctx, cx - w / 2, cy - h / 2, w, h, Math.round(h * 0.22), bg); T(ctx, label, cx, cy + size * 0.36, size, 600, fg, 'center'); };

  const V = {};
  // 1 SUBTLE — an upgrade card on a tonal blue gradient
  V.subtle = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { pop(c, v, (b) => { c.save(); c.shadowColor = 'rgba(37,99,235,0.35)'; c.shadowBlur = 40; c.shadowOffsetY = 16; tonal(c, cx - 190, 460, 380, 520, 24); c.restore(); T(c, 'PRO PLAN', cx - 150, 530, 19, 600, '#BFDBFE', 'left', F.mono); T(c, 'Go Pro', cx - 150, 610, 52, 700, '#FFFFFF'); T(c, 'Unlimited projects', cx - 150, 670, 22, 500, '#DBEAFE'); T(c, 'and team spaces.', cx - 150, 700, 22, 500, '#DBEAFE'); btn(c, cx, 880, 300, 70, 'Upgrade', '#FFFFFF', '#1E40AF', 24); }, 0.6); }, { tag: 'Two close shades of one blue' }); }, hits: [[0.6, 'card', 'whoosh', { len: 0.4 }], [3.2, 'tag', 'tick']] };
  // 2 MESH — a welcome screen
  V.mesh = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { T(c, 'Plan your week,', cx - 180, 500, 36, 700, light ? '#0F172A' : '#FFFFFF'); T(c, 'together.', cx - 180, 546, 36, 700, light ? '#0F172A' : '#FFFFFF'); T(c, 'Shared tasks for small teams.', cx - 180, 594, 21, 500, light ? '#475569' : '#CBD5E1'); pop(c, v, () => btn(c, cx, 1000, 360, 72, 'Get started', light ? '#0F172A' : '#FFFFFF', light ? '#FFFFFF' : '#0F172A', 24)); }, { bg: (c, light, x0, v) => mesh(c, x0, 330, 460, 790, light, v), tag: '2 to 3 soft blobs, text on the calm part' }); }, hits: [[0.3, 'mesh', 'whoosh', { len: 0.6 }], [1.4, 'button', 'pop', { pitch: 'E5' }], [3.2, 'tag', 'tick']] };
  // 3 GRAINY — a large sign-in background
  V.grainy = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { pop(c, v, () => { rr(c, cx - 180, 560, 360, 380, 22, light ? 'rgba(255,255,255,0.92)' : 'rgba(17,24,39,0.85)', light ? '#E2E4E9' : '#334155', 1.5); T(c, 'Welcome back', cx - 145, 630, 28, 700, P.text); T(c, 'Email', cx - 145, 690, 18, 600, P.dim); rr(c, cx - 145, 706, 290, 60, 10, light ? '#F9FAFB' : '#0F172A', light ? '#E2E4E9' : '#334155', 1.5); T(c, 'sam@example.com', cx - 125, 744, 19, 500, P.text); btn(c, cx, 850, 290, 64, 'Sign in', '#2563EB', '#FFFFFF', 22); }, 0.8); }, { bg: (c, light, x0) => grainy(c, x0, 330, 460, 790, light), tag: 'A large gradient with a light grain' }); }, hits: [[0.3, 'bg', 'whoosh', { len: 0.5 }], [0.8, 'card', 'pop', { pitch: 'D5' }], [3.2, 'tag', 'tick']] };
  // 4 SCRIM — text over a photo card
  V.scrim = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { const x = cx - 190, y = 430, w = 380, h = 600; c.save(); c.beginPath(); c.roundRect(x, y, w, h, 22); c.clip(); photo(c, x, y, w, h, 0.5, 0.4); const k = ez(v, 1.2, 2.2); c.globalAlpha = k; scrim(c, x, y, w, h, 0.4, 0.72); c.restore(); T(c, 'Coastal trails', x + 28, y + h - 92, 34, 700, '#FFFFFF'); T(c, '12 routes · 3 to 9 km', x + 28, y + h - 50, 21, 500, '#E2E8F0'); rr(c, x, y, w, h, 22, 'rgba(0,0,0,0)', light ? '#E2E4E9' : '#3A3B42', 1.5); }, { tag: 'Transparent to 70% black, under the text' }); }, hits: [[0.3, 'card', 'whoosh', { len: 0.4 }], [1.2, 'scrim', 'whoosh', { len: 0.6 }], [3.2, 'tag', 'tick']] };
  // 5 GLOW — the featured plan
  V.glow = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { const card = (y, name, price, feat) => { rr(c, cx - 180, y, 360, 200, 20, P.card, feat ? '#3B82F6' : P.line, feat ? 2 : 1.5); T(c, name, cx - 150, y + 56, 20, 600, feat ? (light ? '#1D4ED8' : '#93C5FD') : P.dim, 'left', F.mono); T(c, price, cx - 150, y + 130, 52, 700, P.text); T(c, '/ month', cx - 150 + (price.length * 30) + 8, y + 130, 20, 500, P.dim); }; const g = sp(v, 1.4); if (g > 0) glow(c, cx, 820, 380, light, Math.min(1, g) * (0.9 + 0.1 * Math.sin(v * 1.2))); card(470, 'STARTER', '$0', false); card(720, 'PRO', '$12', true); }, {}); tag(ctx, 'One soft light behind one card', 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21); }, hits: [[0.3, 'cards', 'whoosh', { len: 0.4 }], [1.4, 'glow', 'riser', { len: 0.7 }], [3.2, 'tag', 'tick']] };

  // ---------- mistakes (long) ----------
  const bar = (ctx, x, y, w, h, f) => { const n = 120; for (let i = 0; i < n; i++) { ctx.fillStyle = f(i / (n - 1)); ctx.fillRect(x + (w * i) / n, y, w / n + 1, h); } };
  V.subtleMistake = { draw(ctx, v) { stage(ctx); const A = '#2563EB', B = '#FACC15'; const p = ez(v, 0.3, 1.0); ctx.save(); ctx.globalAlpha = p; T(ctx, 'Blue to yellow, default (sRGB)', 160, 430, 22, 600, DIM, 'left', F.mono); ctx.save(); ctx.beginPath(); ctx.roundRect(160, 450, 760, 110, 16); ctx.clip(); const g = ctx.createLinearGradient(160, 0, 920, 0); g.addColorStop(0, A); g.addColorStop(1, B); ctx.fillStyle = g; ctx.fillRect(160, 450, 760, 110); ctx.restore(); ctx.restore(); ok(ctx, 540, 505, false, sp(v, 1.4)); const k = ez(v, 2.6, 3.2); if (k > 0) { ctx.save(); ctx.globalAlpha = k; T(ctx, 'Same colors, in oklch', 160, 640, 22, 600, DIM, 'left', F.mono); ctx.save(); ctx.beginPath(); ctx.roundRect(160, 660, 760, 110, 16); ctx.clip(); bar(ctx, 160, 660, 760, 110, (t) => oklchMix(A, B, t)); ctx.restore(); T(ctx, 'Or two close shades', 160, 850, 22, 600, DIM, 'left', F.mono); ctx.save(); ctx.beginPath(); ctx.roundRect(160, 870, 760, 110, 16); ctx.clip(); const g2 = ctx.createLinearGradient(160, 0, 920, 0); g2.addColorStop(0, TONAL[0]); g2.addColorStop(1, TONAL[1]); ctx.fillStyle = g2; ctx.fillRect(160, 870, 760, 110); ctx.restore(); ctx.restore(); ok(ctx, 960, 715, true, sp(v, 3.4)); ok(ctx, 960, 925, true, sp(v, 3.7)); } verdict(ctx, 'Far-apart colors: a gray, muddy middle.', 'No gray middle.', v); }, hits: [[0.3, 'bar', 'whoosh', { len: 0.4 }], [1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.4, 'ok', 'pop', { pitch: 'A5' }], [3.7, 'ok', 'pop', { pitch: 'D5' }]] };
  V.meshMistake = { draw(ctx, v) { const k = ez(v, 2.6, 3.4, E.inOutCubic); clipStage(ctx, (c) => { mesh(c, 80, 330, 920, 790, false, v, true); c.globalAlpha = k; mesh(c, 80, 330, 920, 790, false, v, false); c.globalAlpha = 1; const ty = 600 - 160 * k; T(c, 'Plan your week, together.', 140, ty, 44, 700, '#FFFFFF'); T(c, 'Shared tasks for small teams.', 140, ty + 50, 24, 500, '#E2E8F0'); }); ok(ctx, 930, 380, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Six blobs and the text on the busiest part.', 'Three blobs, text on the calm part.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.grainyMistake = { draw(ctx, v) { const k = ez(v, 2.6, 3.4, E.inOutCubic); clipStage(ctx, (c) => { grainy(c, 80, 330, 920, 790, false, true, false); c.globalAlpha = k; grainy(c, 80, 330, 920, 790, false, false, true); c.globalAlpha = 1; }); tag(ctx, k < 0.5 ? 'Visible steps on a large area' : 'A light grain on top', 540, 700, 'rgba(15,23,42,0.88)', 1, 24); ok(ctx, 930, 380, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'More color stops won’t fix banding.', 'The grain hides the bands.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.scrimMistake = { draw(ctx, v) { const k = ez(v, 2.6, 3.4, E.inOutCubic); clipStage(ctx, (c) => { photo(c, 80, 330, 920, 790, 0.5, 0.15); c.globalAlpha = k; scrim(c, 80, 330, 920, 790, 0.35, 0.72); c.globalAlpha = 1; T(c, 'Coastal trails', 140, 930, 56, 700, '#FFFFFF'); T(c, '12 routes · 3 to 9 km', 140, 980, 26, 500, '#F1F5F9'); }); ok(ctx, 930, 380, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'White text on a bright photo: unreadable.', 'Check the lightest spot behind the text: 4.5:1.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.6 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.glowMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); const P = PAL.dark; [['STARTER', '$0'], ['PRO', '$12'], ['TEAM', '$24']].forEach(([n, pr], i) => { const x = 260 + i * 280, feat = i === 1, a = feat ? 1 : 1 - k; if (a > 0) { ctx.save(); ctx.globalAlpha = a * Math.min(1, sp(v, 0.4 + i * 0.3)); glow(ctx, x, 700, 240, false); ctx.restore(); } rr(ctx, x - 120, 560, 240, 280, 20, P.card, feat && k > 0.5 ? '#3B82F6' : P.line, 1.5); T(ctx, n, x - 92, 616, 18, 600, feat ? '#93C5FD' : DIM, 'left', F.mono); T(ctx, pr, x - 92, 700, 50, 700, '#FFFFFF'); T(ctx, '/ month', x - 92, 740, 18, 500, DIM); }); ok(ctx, 930, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Every card glows: none stands out.', 'One glow, on the plan you recommend.', v); }, hits: [[0.4, 'g', 'tick'], [0.7, 'g', 'tick'], [1.0, 'g', 'tick'], [1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };

  // ---------- key CSS (long) ----------
  const CSS = {
    subtle: ['.card {', '  background: linear-gradient(', '    in oklch, #2563EB, #1E40AF);', '}'],
    mesh: ['.hero {', '  background:', '    radial-gradient(at 25% 70%, #1D4ED8, transparent 55%),', '    radial-gradient(at 80% 60%, #0F766E, transparent 55%),', '    radial-gradient(at 55% 95%, #0284C7, transparent 50%),', '    #111318;', '}'],
    grainy: ['.section {', '  background: linear-gradient(#1E3A8A, #0B1220);', '}', '.section::after { /* the grain */', '  background: url(noise.png);', '  mix-blend-mode: overlay;', '  opacity: .2;', '}'],
    scrim: ['.card::after {', '  background: linear-gradient(', '    transparent 40%,', '    rgb(0 0 0 / .7));', '}'],
    glow: ['.plan--featured {', '  background: radial-gradient(', '    circle, rgb(59 130 246 / .9),', '    transparent 70%);', '}'],
  };
  const preview = (ctx, th, x, y, w, h, v) => { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip(); if (th === 'subtle') tonal(ctx, x, y, w, h); else if (th === 'mesh') mesh(ctx, x, y, w, h, false, v); else if (th === 'grainy') grainy(ctx, x, y, w, h, false); else if (th === 'scrim') { photo(ctx, x, y, w, h, 0.5, 0.6); scrim(ctx, x, y, w, h, 0.3, 0.72); T(ctx, 'Coastal trails', x + 24, y + h - 30, 26, 700, '#FFFFFF'); } else { ctx.fillStyle = '#16171B'; ctx.fillRect(x, y, w, h); glow(ctx, x + w / 2, y + h / 2, h * 1.1, false); } ctx.restore(); };
  ['subtle', 'mesh', 'grainy', 'scrim', 'glow'].forEach((th) => {
    V[th + 'Code'] = { draw(ctx, v) {
      stage(ctx); const L = CSS[th], fs = Math.min(24, Math.floor(740 / (Math.max(...L.map((l) => l.length)) * 0.6)));
      rr(ctx, 130, 370, 820, 470, 18, '#161616', LINE, 1.5);
      L.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.2, 0.6 + i * 0.2); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; const y = 420 + i * (fs * 1.85); const sel = /^[.}]/.test(l.trim()) && !l.includes(':') || l.trim().startsWith('.') ; if (sel || l.trim() === '}') T(ctx, l, 165, y, fs, 600, '#93C5FD', 'left', F.mono); else if (/^\s*[a-z-]+:/.test(l)) { const i2 = l.indexOf(':') + 1; ctx.font = `600 ${fs}px ${F.mono}`; T(ctx, l.slice(0, i2), 165, y, fs, 600, '#EDEDF0', 'left', F.mono); T(ctx, l.slice(i2), 165 + ctx.measureText(l.slice(0, i2)).width, y, fs, 600, '#86EFAC', 'left', F.mono); } else T(ctx, l, 165, y, fs, 600, l.includes('/*') ? '#7C7F88' : '#86EFAC', 'left', F.mono); ctx.restore(); });
      const b = sp(v, 2.4); if (b > 0) { ctx.save(); ctx.globalAlpha = b; preview(ctx, th, 230, 880, 620, 200, v); ctx.restore(); }
    }, hits: [[0.3, 'code', 'type'], [1.2, 'code', 'type'], [2.4, 'preview', 'pop', { pitch: 'E5' }]] };
  });

  // ---------- the five side by side (hook art, recap, cover) ----------
  const ROWS = [['subtle', 'Subtle'], ['mesh', 'Mesh'], ['grainy', 'Grainy'], ['scrim', 'Scrim'], ['glow', 'Glow']];
  function ladder(ctx, cx, cy, sc, v, t, anim = true, focus = -1) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -700);
    ROWS.forEach(([k, n], i) => {
      const p = anim ? Math.min(1, spr(v, i * 0.18, { stiffness: 260, damping: 16 }) + (i === 0 ? 1 : 0)) : 1; if (p <= 0) return;
      const y = 440 + i * 130; ctx.save(); ctx.globalAlpha = Math.min(1, p) * (focus >= 0 && i !== focus ? 0.3 : 1); ctx.translate(0, (1 - Math.min(1, p)) * 40);
      T(ctx, `0${i + 1}`, 240, y + 10, 26, 600, '#5B5B63', 'left', F.mono);
      preview(ctx, k, 340, y - 54, 440, 108, v + (anim ? 0 : 0));
      T(ctx, n, 806, y + 8, 24, 600, DIM, 'left', F.mono); ctx.restore();
    });
    ctx.restore();
  }
  function hookArt(ctx, v, t, long) { const kk = long && v > 3.4 ? Math.floor(((v - 3.4) / 0.9) % 5) : -1; ladder(ctx, long ? 1380 : 520, long ? 560 : 1170, long ? 0.92 : 1.22, v, t, true, kk); }
  // hero hook: one phone with a rich dark gradient screen rising from the bottom, a soft glow behind it (no list, no spoilers)
  function heroArt(ctx, v, t, long) {
    const W = long ? 1920 : 1080, H = long ? 1080 : 1920;
    const pw = long ? 380 : 620, ph = pw * 2.1, cx = long ? 1440 : 540, rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const top = (long ? (1080 - pw * 2.1) / 2 : 900) + rise * 80;
    glow(ctx, cx, top + ph * 0.42, pw * 1.25, false, 0.75 + 0.1 * Math.sin(v * 1.1));
    const x = cx - pw / 2, R = pw * 0.12, b = pw * 0.028;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30; rr(ctx, x, top, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, x, top, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = x + b, sy = top + b, sw = pw - 2 * b, sh = ph - 2 * b;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip();
    ctx.fillStyle = '#111318'; ctx.fillRect(sx, sy, sw, sh);
    const vis = Math.min(sh, H - sy);
    ctx.filter = `blur(${Math.round(sw * (long ? 0.16 : 0.09))}px)`;
    [['#1D4ED8', 0.1, 0.55, 0.5], ['#14B8A6', 0.95, 0.48, 0.42], ['#0EA5E9', 0.45, 0.82, 0.45], ['#6EE7B7', 0.88, 0.95, 0.3], ['#2563EB', 0.7, 0.3, 0.3]].forEach(([c, fx, fy, fr], i) => { ctx.globalAlpha = 0.95; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(sx + sw * fx + Math.sin(v * 0.9 + i * 2) * sw * 0.06, sy + vis * fy + Math.cos(v * 0.7 + i) * vis * 0.04, sw * fr, 0, TAU); ctx.fill(); });
    ctx.filter = 'none'; ctx.globalAlpha = 1;
    grain(ctx, sx, sy, sw, sh, 0.12);
    const u = sw / 500;
    rr(ctx, cx - 60 * u, sy + 18 * u, 120 * u, 34 * u, 17 * u, '#0B0C0F');
    T(ctx, '9:41', sx + 44 * u, sy + 44 * u, 20 * u, 600, '#FFFFFF');
    T(ctx, 'Plan your week,', sx + 40 * u, sy + 150 * u, 44 * u, 700, '#FFFFFF'); T(ctx, 'together.', sx + 40 * u, sy + 204 * u, 44 * u, 700, '#FFFFFF');
    T(ctx, 'Shared tasks for small teams.', sx + 40 * u, sy + 252 * u, 22 * u, 500, '#CBD5E1');
    ctx.restore();
  }
  const recapVig = { draw(ctx, v, t) { stage(ctx); ladder(ctx, 540, 740, 1.05, v, t, true, -1); }, hits: [[0, 'ladder', 'riser', { len: 0.9 }]] };
  return { V, recapVig, hookArt, heroArt, ladder };
}

const HOOKS = {
  best: { lines: ['THE 5 BEST', 'GRADIENTS.'], accent: 'GRADIENTS.', ar: 'أفضل 5 تدرّجات في تصميم الواجهات.', en: 'FIVE GRADIENTS, AND WHEN TO USE EACH.' },
  how: { lines: ['HOW TO USE', 'GRADIENTS', 'THE RIGHT WAY?'], accent: 'GRADIENTS', ar: 'كيف تستخدم التدرّجات بالطريقة الصحيحة؟' },
  cheap: { lines: ['WHY DOES YOUR', 'GRADIENT LOOK', 'CHEAP?'], accent: 'CHEAP?', ar: 'لماذا يبدو تدرّجك رخيصًا؟' },
};
const HOOKV = HOOKS.best;
export function gradients5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['subtle', ['SUBTLE', 'GRADIENT.'], 'TWO CLOSE SHADES OF ONE COLOR.', 'التدرّج الخفيف: درجتان متقاربتان من لون واحد.', 'FOR BUTTONS, CARDS AND HEADERS.', 'للأزرار والبطاقات والترويسات.', ['MISTAKE:', 'A GRAY MIDDLE.'], 'FAR-APART COLORS TURN MUDDY IN THE MIDDLE.', 'خطأ شائع: لونان متباعدان يعطيان وسطًا رماديًا باهتًا.'],
    ['mesh', ['MESH', 'GRADIENT.'], 'SOFT COLOR BLOBS BLENDED TOGETHER.', 'التدرّج الشبكي: بقع لونية ناعمة ممتزجة.', 'FOR WELCOME SCREENS AND HERO SECTIONS. 2 TO 3 BLOBS.', 'لشاشات الترحيب والأقسام الرئيسية، مع بقعتين أو ثلاث فقط.', ['MISTAKE:', 'TEXT ON THE BUSY PART.'], 'TOO MANY BLOBS, NO CALM PLACE FOR TEXT.', 'خطأ شائع: بقع كثيرة ولا مكان هادئ للنص.'],
    ['grainy', ['GRAINY', 'GRADIENT.'], 'A GRADIENT WITH A LIGHT GRAIN ON TOP.', 'التدرّج المحبّب: تدرّج تعلوه حبيبات خفيفة.', 'FOR LARGE BACKGROUNDS: THE GRAIN HIDES BANDING.', 'للخلفيات الكبيرة، فالحبيبات تخفي الخطوط الظاهرة.', ['MISTAKE:', 'VISIBLE BANDS.'], 'A LARGE AREA SHOWS STEPS INSTEAD OF A BLEND.', 'خطأ شائع: خطوط ظاهرة بدل تدرّج ناعم.'],
    ['scrim', ['SCRIM', 'GRADIENT.'], 'FROM TRANSPARENT TO DARK, UNDER THE TEXT.', 'تدرّج التظليل: من الشفاف إلى الداكن تحت النص.', 'USE IT FOR TEXT OVER PHOTOS.', 'استخدمه للنص فوق الصور.', ['MISTAKE:', 'TEXT ON A BRIGHT PHOTO.'], 'WITHOUT A SCRIM, THE TITLE DISAPPEARS.', 'خطأ شائع: نص فوق صورة فاتحة بلا تظليل.'],
    ['glow', ['GLOW', 'GRADIENT.'], 'A SOFT RADIAL LIGHT BEHIND ONE ELEMENT.', 'التوهّج: ضوء دائري ناعم خلف عنصر واحد.', 'HIGHLIGHT ONE PLAN OR ONE CARD.', 'أبرز به خطة واحدة أو بطاقة واحدة.', ['MISTAKE:', 'GLOW EVERYWHERE.'], 'WHEN EVERYTHING GLOWS, NOTHING STANDS OUT.', 'خطأ شائع: توهّج في كل مكان.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'COPY THESE LINES TO GET THE LOOK.', ar: 'انسخ هذه الأسطر لتحصل على الشكل نفسه.', vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['SUBTLE', 'التدرّج الخفيف'], ['MESH', 'التدرّج الشبكي'], ['GRAINY', 'التدرّج المحبّب'], ['SCRIM', 'تدرّج التظليل'], ['GLOW', 'التوهّج']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    images: { coast: 'assets/photo-coast.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: HOOKV.lines, accent: HOOKV.accent, ar: HOOKV.ar, en: long ? HOOKV.en : undefined, art: Q.heroArt, hits: [[0, 'phone', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], [0.5, 'glow', 'riser', { len: 0.6 }]], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `GRADIENT ${i + 1} / 5` })) : undefined,
    label: (i) => `GRADIENT 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['FIVE GRADIENTS,', 'ONE RULE: READABLE.'], ar: 'خمسة تدرّجات وقاعدة واحدة: نص مقروء.', en: 'SUBTLE · MESH · GRAINY · SCRIM · GLOW', vig: Q.recapVig, len: 16 },
    cover: { lines: ['THE 5 BEST', 'GRADIENTS.'], ar: 'أفضل 5 تدرّجات', art: (ctx, x, y, w, h) => { Q.ladder(ctx, x + w / 2, y + h / 2, Math.min(w / 760, h / 620), 9, 0, false); } },
  };
}

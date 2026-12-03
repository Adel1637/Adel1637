// "The 5 best buttons" — five button STYLES (themes): flat, glass, soft UI (neumorphism), neo-brutalism, gradient 3D.
// Each one in a fictional screen, with the mistake to avoid and (long version) the key CSS. Facts checked online on
// 3 Dec 2026: neo-brutalism = thick border + hard offset shadow with zero blur, now used as one accent CTA rather than a
// whole page; neumorphism / "Soft UI" revived with a 4.5:1 text-contrast target; glass = translucent + backdrop blur,
// contrast depends on what is behind it (main criticism of Apple's Liquid Glass, Apple added an opacity/contrast setting
// in iOS 26.1); gradients for depth, kept restrained. Contrast values shown are computed from the colors drawn.
export function makeButtons5(M, K) {
  const { E, mix } = M;
  const { F, C, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D', SOFT = '#2A2B30';
  const lum = (h) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  // press pulse: 0 → 1 → 0 starting at beat a
  const press = (v, a) => { const d = v - a; return d < 0 || d > 0.9 ? 0 : d < 0.3 ? d / 0.3 : Math.max(0, 1 - (d - 0.3) / 0.6); };

  // ---------- the five styles ----------
  function themeBtn(ctx, th, cx, cy, o = {}) {
    const label = o.label ?? 'Get started', size = o.size ?? 30, h = o.h ?? 92, pr = o.press ?? 0;
    const weight = th === 'brutal' || th === 'gradient' ? 700 : 600;
    ctx.font = `${weight} ${size}px ${F.title}`;
    const w = o.w ?? ctx.measureText(label).width + (o.padX ?? 52) * 2, x = -w / 2, y = -h / 2;
    ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= o.alpha ?? 1; const s = o.scale ?? 1; ctx.scale(s, s);
    let fg = '#FFFFFF';
    if (th === 'flat') {
      const bg = o.bg ?? '#2563EB'; rr(ctx, x, y, w, h, o.r ?? Math.round(h * 0.18), mix(bg, '#1E3A8A', pr * 0.6)); fg = o.fg ?? '#FFFFFF';
    } else if (th === 'glass') {
      const r = h / 2;
      if (o.backdrop) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); ctx.scale(1 / s, 1 / s); ctx.translate(-cx, -cy); ctx.filter = 'blur(16px)'; o.backdrop(ctx); ctx.filter = 'none'; ctx.restore(); }
      rr(ctx, x, y, w, h, r, o.tint ?? 'rgba(255,255,255,0.16)');
      const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(255,255,255,0.30)'); g.addColorStop(0.5, 'rgba(255,255,255,0.04)'); g.addColorStop(1, 'rgba(255,255,255,0.10)');
      rr(ctx, x, y, w, h, r, g); ctx.save(); ctx.beginPath(); ctx.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, r); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      if (pr) rr(ctx, x, y, w, h, r, `rgba(255,255,255,${pr * 0.12})`); fg = o.fg ?? '#FFFFFF';
    } else if (th === 'soft') {
      const surf = o.surf ?? SOFT, r = Math.round(h * 0.32), k = 1 - pr;
      ctx.save(); ctx.shadowColor = `rgba(0,0,0,${0.6 * k})`; ctx.shadowBlur = h * 0.36; ctx.shadowOffsetX = ctx.shadowOffsetY = h * 0.11; rr(ctx, x, y, w, h, r, surf); ctx.restore();
      ctx.save(); ctx.shadowColor = `rgba(255,255,255,${0.09 * k})`; ctx.shadowBlur = h * 0.36; ctx.shadowOffsetX = ctx.shadowOffsetY = -h * 0.11; rr(ctx, x, y, w, h, r, surf); ctx.restore();
      const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, mix(surf, '#FFFFFF', 0.035 * k)); g.addColorStop(1, mix(surf, '#000000', 0.08 + 0.12 * pr)); rr(ctx, x, y, w, h, r, g);
      if (pr) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); ctx.shadowColor = `rgba(0,0,0,${0.7 * pr})`; ctx.shadowBlur = 18; ctx.shadowOffsetX = ctx.shadowOffsetY = 6; ctx.strokeStyle = '#000'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(x - 6, y - 6, w + 12, h + 12, r + 6); ctx.stroke(); ctx.restore(); }
      fg = o.fg ?? '#93C5FD';
    } else if (th === 'brutal') {
      const off = 9 * (1 - pr), r = 10;
      rr(ctx, x + 9, y + 9, w, h, r, o.shadow ?? '#F4F4F5'); ctx.translate(9 - off, 9 - off);
      rr(ctx, x, y, w, h, r, o.bg ?? '#60A5FA', o.border ?? '#0B0B0D', 3.5); fg = o.fg ?? '#0B0B0D';
    } else if (th === 'gradient') {
      const d = 9 * (1 - pr) + 2, r = Math.round(h * 0.3), c = o.colors ?? ['#3B82F6', '#1E40AF'], base = o.base ?? '#172554';
      ctx.save(); ctx.shadowColor = 'rgba(37,99,235,0.32)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 14; rr(ctx, x, y + 11, w, h, r, base); ctx.restore();
      rr(ctx, x, y + 11, w, h, r, base); ctx.translate(0, 11 - d);
      const g = ctx.createLinearGradient(0, y, 0, y + h); c.forEach((col, i) => g.addColorStop(i / (c.length - 1), col)); rr(ctx, x, y, w, h, r, g);
      const hl = ctx.createLinearGradient(0, y, 0, y + h * 0.5); hl.addColorStop(0, 'rgba(255,255,255,0.28)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); rr(ctx, x + 6, y + 4, w - 12, h * 0.48, Math.max(2, r - 4), hl);
      fg = o.fg ?? '#FFFFFF';
    }
    T(ctx, label, 0, size * 0.36, size, weight, fg, 'center');
    ctx.restore(); return { w, h };
  }

  // ---------- backdrops ----------
  const stage = (ctx, col = '#1F2024') => rr(ctx, 80, 330, 920, 790, 22, col, LINE, 1.5);
  const clipStage = (ctx, f) => { ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.clip(); f(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); };
  // a fictional coastal "photo": dusk sky, sea, hills (no real place)
  function coast(ctx, bright = false) {
    const g = ctx.createLinearGradient(0, 330, 0, 1120);
    if (bright) { g.addColorStop(0, '#7DD3FC'); g.addColorStop(0.55, '#E0F2FE'); g.addColorStop(1, '#F8FAFC'); }
    else { g.addColorStop(0, '#0B2A3D'); g.addColorStop(0.5, '#155E75'); g.addColorStop(1, '#0E3B47'); }
    ctx.fillStyle = g; ctx.fillRect(80, 330, 920, 790);
    ctx.fillStyle = bright ? 'rgba(255,255,255,0.9)' : 'rgba(253,230,138,0.85)'; ctx.beginPath(); ctx.arc(780, 470, bright ? 70 : 54, 0, TAU); ctx.fill();
    if (bright) { ctx.fillStyle = '#FFFFFF'; [[330, 560, 70], [410, 540, 90], [500, 570, 64], [620, 600, 80], [720, 590, 100]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); }); }
    ctx.fillStyle = bright ? '#BFDBFE' : '#0F766E'; ctx.fillRect(80, 820, 920, 300);
    ctx.fillStyle = bright ? '#93C5FD' : '#134E4A'; ctx.beginPath(); ctx.moveTo(80, 860); ctx.quadraticCurveTo(300, 690, 560, 840); ctx.quadraticCurveTo(780, 740, 1000, 830); ctx.lineTo(1000, 1120); ctx.lineTo(80, 1120); ctx.fill();
    ctx.fillStyle = bright ? '#DBEAFE' : '#0B3B39'; ctx.beginPath(); ctx.moveTo(80, 980); ctx.quadraticCurveTo(420, 900, 1000, 990); ctx.lineTo(1000, 1120); ctx.lineTo(80, 1120); ctx.fill();
  }
  const coastD = (ctx) => coast(ctx, false), coastB = (ctx) => coast(ctx, true);
  // soft color blobs behind the glass row of the ladder
  // a small fictional photo tile (sea + hills) behind the glass row of the ladder
  const photoTile = (ctx, y) => { ctx.save(); ctx.beginPath(); ctx.roundRect(336, y - 64, 448, 128, 18); ctx.clip(); const g = ctx.createLinearGradient(0, y - 64, 0, y + 64); g.addColorStop(0, '#0B2A3D'); g.addColorStop(0.55, '#155E75'); g.addColorStop(1, '#0F766E'); ctx.fillStyle = g; ctx.fillRect(330, y - 64, 460, 128); ctx.fillStyle = 'rgba(253,230,138,0.9)'; ctx.beginPath(); ctx.arc(720, y - 26, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#134E4A'; ctx.beginPath(); ctx.moveTo(330, y + 30); ctx.quadraticCurveTo(450, y - 30, 560, y + 20); ctx.quadraticCurveTo(680, y - 10, 790, y + 24); ctx.lineTo(790, y + 64); ctx.lineTo(330, y + 64); ctx.fill(); ctx.restore(); };
  const blobs = (ctx, cx, cy) => { [['#0EA5E9', -150, -10, 70], ['#14B8A6', 40, 20, 80], ['#2563EB', 170, -20, 66]].forEach(([c, dx, dy, r]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, TAU); ctx.fill(); }); };

  const V = {};
  // 1 FLAT — sign-up form
  V.flat = { draw(ctx, v) { stage(ctx); const p = ez(v, 0.3, 1.1, E.outCubic); ctx.save(); ctx.globalAlpha = p; rr(ctx, 200, 400, 680, 600, 24, '#26272C', LINE, 1.5); T(ctx, 'Create your account', 250, 480, 36, 700, '#FFFFFF'); T(ctx, 'Email', 250, 550, 22, 600, DIM); rr(ctx, 250, 570, 580, 76, 12, '#1C1D21', LINE, 1.5); T(ctx, 'sam@example.com', 278, 618, 24, 500, '#EDEDF0'); T(ctx, 'Password', 250, 700, 22, 600, DIM); rr(ctx, 250, 720, 580, 76, 12, '#1C1D21', LINE, 1.5); T(ctx, '••••••••••', 278, 770, 26, 600, '#EDEDF0'); ctx.restore(); const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha = b; themeBtn(ctx, 'flat', 540, 900, { label: 'Create account', w: 580, size: 28, h: 84, press: press(v, 2.6) }); ctx.restore(); } tag(ctx, 'Plain color, no effects: the safest choice', 540, 1068, '#2E2F35', ez(v, 3.2, 3.8), 22); }, hits: [[0.3, 'card', 'whoosh', { len: 0.4 }], [1.4, 'button', 'pop', { pitch: 'A5' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };
  // 2 GLASS — travel card over a photo
  V.glass = { draw(ctx, v) { clipStage(ctx, (c) => { coastD(c); const p = ez(v, 0.3, 1.1, E.outCubic); c.globalAlpha = p; T(c, 'Explore the coast', 150, 450, 44, 700, '#FFFFFF'); T(c, '3-day guided tour', 150, 500, 24, 500, '#E0F2FE'); c.globalAlpha = 1; const b = sp(v, 1.4); if (b > 0) { c.save(); c.globalAlpha = b; themeBtn(c, 'glass', 540, 960, { label: 'Book a tour', size: 30, h: 92, padX: 60, backdrop: coastD, press: press(v, 2.6) }); c.restore(); } }); tag(ctx, 'Frosted glass: for photos, maps and video', 540, 1068, 'rgba(15,23,42,0.8)', ez(v, 3.2, 3.8), 22); }, hits: [[0.3, 'photo', 'whoosh', { len: 0.5 }], [1.4, 'glass', 'pop', { pitch: 'E5' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };
  // 3 SOFT UI — smart-home panel
  V.soft = { draw(ctx, v) { stage(ctx, SOFT); const p = ez(v, 0.3, 1.1, E.outCubic); ctx.save(); ctx.globalAlpha = p; T(ctx, 'Living room', 150, 430, 34, 700, '#EDEDF0'); T(ctx, '21°', 930, 430, 34, 600, DIM, 'right', F.mono); ['Lights', 'Heating', 'Blinds'].forEach((l, i) => themeBtn(ctx, 'soft', 250 + i * 290, 600, { label: l, w: 230, h: 150, size: 26, fg: i === 0 ? '#93C5FD' : '#C9CAD1', press: i === 0 ? 1 : 0 })); ctx.restore(); const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha = b; themeBtn(ctx, 'soft', 540, 860, { label: 'Turn everything off', w: 560, size: 28, h: 92, press: press(v, 2.6) }); ctx.restore(); } tag(ctx, 'Soft UI: same color as the background, raised', 540, 1060, '#3A3B42', ez(v, 3.2, 3.8), 22); }, hits: [[0.3, 'panel', 'whoosh', { len: 0.4 }], [1.4, 'button', 'pop', { pitch: 'D5' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };
  // 4 NEO-BRUTALISM — landing hero, one CTA
  V.brutal = { draw(ctx, v) { stage(ctx); const p = ez(v, 0.3, 1.1, E.outCubic); ctx.save(); ctx.globalAlpha = p; T(ctx, 'NOTEBOARD', 150, 420, 24, 700, '#EDEDF0', 'left', F.mono); T(ctx, 'Ship your', 150, 560, 76, 700, '#FFFFFF'); T(ctx, 'side project.', 150, 650, 76, 700, '#FFFFFF'); T(ctx, 'Plan it, build it, launch it in one place.', 150, 720, 24, 500, DIM); ctx.restore(); const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha = b; themeBtn(ctx, 'brutal', 330, 870, { label: 'Start free', size: 30, h: 92, padX: 56, press: press(v, 2.6) }); ctx.restore(); } tag(ctx, 'Thick border, hard shadow, zero blur', 540, 1060, '#2E2F35', ez(v, 3.2, 3.8), 22); }, hits: [[0.3, 'hero', 'whoosh', { len: 0.4 }], [1.4, 'button', 'thud', { pitch: 'D3' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };
  // 5 GRADIENT 3D — daily challenge
  V.gradient = { draw(ctx, v) { stage(ctx); const p = ez(v, 0.3, 1.1, E.outCubic); ctx.save(); ctx.globalAlpha = p; rr(ctx, 200, 400, 680, 580, 28, '#26272C', LINE, 1.5); T(ctx, 'DAILY CHALLENGE', 540, 470, 22, 600, '#93C5FD', 'center', F.mono); T(ctx, '20 squats', 540, 560, 56, 700, '#FFFFFF', 'center'); ctx.strokeStyle = '#3A3B42'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(540, 690, 54, 0, TAU); ctx.stroke(); const a = ez(v, 0.6, 1.8); if (a > 0) { ctx.strokeStyle = '#3B82F6'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(540, 690, 54, -TAU / 4, -TAU / 4 + TAU * 0.6 * a); ctx.stroke(); } T(ctx, '6 / 10', 540, 698, 22, 600, '#EDEDF0', 'center', F.mono); ctx.restore(); const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha = b; themeBtn(ctx, 'gradient', 540, 850, { label: 'Start workout', w: 500, size: 30, h: 90, press: press(v, 2.6) }); ctx.restore(); } tag(ctx, 'A gradient and a base: it looks pressable', 540, 1060, '#2E2F35', ez(v, 3.2, 3.8), 22); }, hits: [[0.3, 'card', 'whoosh', { len: 0.4 }], [1.4, 'button', 'pop', { pitch: 'A5' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };

  // ---------- mistakes (long) ----------
  const verdict = (ctx, bad, good, v, a = 2.6) => { const k = ez(v, a, a + 0.6); T(ctx, k < 0.5 ? bad : good, 540, 1060, 26, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  V.flatMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); rr(ctx, 200, 420, 680, 470, 24, '#26272C', LINE, 1.5); T(ctx, 'Your plan', 250, 500, 34, 700, '#FFFFFF'); ctx.save(); ctx.globalAlpha = 1 - k; themeBtn(ctx, 'flat', 400, 640, { label: 'Pro plan', w: 260, size: 24, h: 72, r: 8 }); themeBtn(ctx, 'flat', 680, 640, { label: 'Upgrade', w: 260, size: 24, h: 72, r: 8 }); ctx.restore(); ctx.save(); ctx.globalAlpha = k; rr(ctx, 250, 540, 160, 44, 22, 'rgba(37,99,235,0.18)', '#3B82F6', 1.5); T(ctx, 'Pro plan', 330, 570, 20, 600, '#93C5FD', 'center'); themeBtn(ctx, 'flat', 540, 780, { label: 'Upgrade', w: 580, size: 26, h: 80, press: press(v, 3.9) }); ctx.restore(); ok(ctx, 830, 490, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Badge or button? Flat makes them look the same.', 'A small badge, one clear button with a pressed state.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.glassMistake = { draw(ctx, v) { const k = ez(v, 2.6, 3.4, E.inOutCubic); clipStage(ctx, (c) => { coastB(c); T(c, 'Explore the coast', 150, 450, 44, 700, '#0F172A'); themeBtn(c, 'glass', 540, 640, { label: 'Book a tour', size: 30, h: 92, padX: 60, backdrop: coastB, alpha: 1 - k }); c.save(); c.globalAlpha = k; themeBtn(c, 'glass', 540, 640, { label: 'Book a tour', size: 30, h: 92, padX: 60, backdrop: coastB, tint: 'rgba(15,23,42,0.62)' }); c.restore(); }); ok(ctx, 830, 640, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); tag(ctx, k < 0.5 ? 'White text on a bright photo' : 'A darker tint behind the text', 540, 950, 'rgba(15,23,42,0.85)', 1, 22); verdict(ctx, 'Glass takes the color of what is behind it.', 'Check contrast on the brightest part.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.softMistake = { draw(ctx, v) { stage(ctx, SOFT); const k = ez(v, 2.6, 3.4, E.inOutCubic); [['Save', 'enabled'], ['Save', 'disabled'], ['Save', 'selected']].forEach(([l, s], i) => { const x = 250 + i * 290, fgGood = ['#93C5FD', '#55565E', '#93C5FD'][i]; themeBtn(ctx, 'soft', x, 600, { label: l, w: 220, h: 110, size: 26, fg: mix('#7A7B84', fgGood, k), press: i === 2 ? k : 0 }); T(ctx, s, x, 720, 20, 600, DIM, 'center', F.mono); }); ok(ctx, 900, 440, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); const c1 = cr('#7A7B84', SOFT).toFixed(1), c2 = cr('#93C5FD', SOFT).toFixed(1); T(ctx, k < 0.5 ? `Gray on gray: ${c1}:1` : `Blue label: ${c2}:1`, 540, 880, 30, 700, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center', F.mono); verdict(ctx, 'Which one is disabled? Nobody can tell.', 'Color + pressed state make each state clear.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.brutalMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); [['Start free', 330, 540], ['Pricing', 720, 540], ['Log in', 330, 700], ['Docs', 720, 700], ['Blog', 330, 860], ['Contact', 720, 860]].forEach(([l, x, y], i) => { const p = sp(v, 0.3 + i * 0.15); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; if (i === 0) themeBtn(ctx, 'brutal', x, y, { label: l, w: 300, size: 26, h: 80 }); else { if (k < 1) themeBtn(ctx, 'brutal', x, y, { label: l, w: 300, size: 26, h: 80, alpha: 1 - k }); if (k > 0) themeBtn(ctx, 'flat', x, y, { label: l, w: 300, size: 24, h: 72, bg: '#2E2F35', fg: '#C9CAD1', alpha: k }); } ctx.restore(); }); ok(ctx, 930, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Everything shouts, nothing stands out.', 'One brutal button, the rest stays calm.', v); }, hits: [[0.3, 'b', 'tick'], [0.6, 'b', 'tick'], [0.9, 'b', 'tick'], [1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };
  V.gradientMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); themeBtn(ctx, 'gradient', 540, 600, { label: 'Start workout', w: 560, size: 30, h: 96, colors: ['#22D3EE', '#A3E635', '#FDE047'], base: '#3F6212', alpha: 1 - k }); ctx.save(); ctx.globalAlpha = k; themeBtn(ctx, 'gradient', 540, 600, { label: 'Start workout', w: 560, size: 30, h: 96, press: press(v, 3.9) }); ctx.restore(); ok(ctx, 870, 600, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); const c1 = cr('#FFFFFF', '#FDE047').toFixed(1), c2 = cr('#FFFFFF', '#1E40AF').toFixed(1); T(ctx, k < 0.5 ? `White on yellow: ${c1}:1` : `White on dark blue: ${c2}:1`, 540, 820, 30, 700, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center', F.mono); verdict(ctx, 'A rainbow gradient hides the label.', 'Two shades of one color.', v); }, hits: [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };

  // ---------- key CSS (long) ----------
  const CSS = {
    flat: ['background: #2563EB;', 'border: none;', 'border-radius: 12px;', 'box-shadow: none;'],
    glass: ['background: rgba(255,255,255,.16);', 'backdrop-filter: blur(16px);', 'border: 1px solid', '  rgba(255,255,255,.5);', 'border-radius: 999px;'],
    soft: ['background: #2A2B30;', 'color: #93C5FD;', 'box-shadow:', '  8px 8px 24px #141518,', '  -8px -8px 24px #3A3B41;'],
    brutal: ['background: #60A5FA;', 'border: 3px solid #0B0B0D;', 'border-radius: 10px;', 'box-shadow: 9px 9px 0 #F4F4F5;'],
    gradient: ['background: linear-gradient(', '  #3B82F6, #1E40AF);', 'border-radius: 28px;', 'box-shadow: 0 9px 0 #172554;'],
  };
  const ACTIVE = { flat: 'background: #1E40AF;', glass: 'background: rgba(255,255,255,.28);', soft: 'box-shadow: inset 6px 6px 16px #141518;', brutal: 'translate: 9px 9px; box-shadow: none;', gradient: 'translate: 0 7px; box-shadow: 0 2px 0 #172554;' };
  ['flat', 'glass', 'soft', 'brutal', 'gradient'].forEach((th) => {
    V[th + 'Code'] = { draw(ctx, v) {
      if (th === 'glass') clipStage(ctx, coastD); else stage(ctx, th === 'soft' ? SOFT : '#1F2024');
      rr(ctx, 140, 380, 800, 480, 18, 'rgba(22,22,22,0.94)', LINE, 1.5);
      T(ctx, '.button {', 180, 440, 25, 600, '#93C5FD', 'left', F.mono);
      const L = CSS[th]; L.forEach((l, i) => { const p = ez(v, 0.4 + i * 0.25, 0.7 + i * 0.25); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; const [a, b] = l.includes(':') && !l.startsWith('  ') ? [l.split(':')[0] + ':', l.slice(l.indexOf(':') + 1)] : ['', l]; ctx.font = `600 24px ${F.mono}`; T(ctx, a, 210, 486 + i * 44, 24, 600, '#EDEDF0', 'left', F.mono); T(ctx, b, 210 + ctx.measureText(a).width, 486 + i * 44, 24, 600, '#86EFAC', 'left', F.mono); ctx.restore(); });
      const n = L.length, pa = ez(v, 1.8, 2.2); T(ctx, '}', 180, 486 + n * 44, 25, 600, '#93C5FD', 'left', F.mono);
      if (pa > 0) { ctx.save(); ctx.globalAlpha = pa; T(ctx, '.button:active {', 180, 486 + (n + 1) * 44 + 8, 25, 600, '#93C5FD', 'left', F.mono); T(ctx, ACTIVE[th], 210, 486 + (n + 2) * 44 + 8, 24, 600, '#86EFAC', 'left', F.mono); T(ctx, '}', 180, 486 + (n + 3) * 44 + 8, 25, 600, '#93C5FD', 'left', F.mono); ctx.restore(); }
      const b = sp(v, 2.6); if (b > 0) { ctx.save(); ctx.globalAlpha = b; themeBtn(ctx, th, 540, 1000, { label: 'Get started', size: 30, h: 88, padX: 60, backdrop: th === 'glass' ? coastD : undefined, press: press(v, 3.6) + press(v, 5) }); ctx.restore(); }
    }, hits: [[0.4, 'code', 'type'], [1.8, 'active', 'type'], [2.6, 'button', 'pop', { pitch: 'E5' }], [3.6, 'press', 'tick'], [5, 'press', 'tick']] };
  });

  // ---------- the five side by side (hook art, recap, cover) ----------
  const ROWS = [['flat', 'Flat'], ['glass', 'Glass'], ['soft', 'Soft UI'], ['brutal', 'Neo-brutalism'], ['gradient', 'Gradient 3D']];
  function ladder(ctx, cx, cy, sc, v, t, anim = true, focus = -1, bg = C.bg) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -700);
    ROWS.forEach(([k, n], i) => {
      const p = anim ? Math.min(1, spr(v, i * 0.18, { stiffness: 260, damping: 16 }) + (i === 0 ? 1 : 0)) : 1; if (p <= 0) return;
      const y = 440 + i * 130; ctx.save(); ctx.globalAlpha = Math.min(1, p) * (focus >= 0 && i !== focus ? 0.3 : 1); ctx.translate(0, (1 - Math.min(1, p)) * 40);
      T(ctx, `0${i + 1}`, 240, y + 10, 26, 600, '#5B5B63', 'left', F.mono);
      if (k === 'glass') photoTile(ctx, y);
      themeBtn(ctx, k, 560, y, { label: 'Get started', w: 380, size: 28, h: 84, surf: bg, backdrop: k === 'glass' ? (c) => photoTile(c, y) : undefined, press: focus === i ? press(v, 3.4 + Math.floor((v - 3.4) / 0.9) * 0.9 + 0.1) : 0 });
      T(ctx, n, 806, y + 8, 22, 600, DIM, 'left', F.mono); ctx.restore();
    });
    ctx.restore();
  }
  function hookArt(ctx, v, t, long) { const kk = long && v > 3.4 ? Math.floor(((v - 3.4) / 0.9) % 5) : -1; ladder(ctx, long ? 1380 : 520, long ? 560 : 1170, long ? 0.92 : 1.22, v, t, true, kk); }
  const recapVig = { draw(ctx, v, t) { stage(ctx, SOFT); ladder(ctx, 540, 740, 1.05, v, t, true, -1, SOFT); }, hits: [[0, 'ladder', 'riser', { len: 0.9 }]] };
  return { V, recapVig, hookArt, ladder, themeBtn };
}

export function buttons5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['flat', ['FLAT', 'BUTTON.'], 'PLAIN COLOR, NO EFFECTS. WORKS EVERYWHERE.', 'الزر المسطّح: لون واحد بلا مؤثرات، يناسب كل مكان.', 'THE SAFEST CHOICE FOR APPS AND DASHBOARDS.', 'الخيار الأكثر أمانًا للتطبيقات ولوحات التحكم.', ['MISTAKE:', 'BADGE OR BUTTON?'], 'FLAT CAN MAKE EVERYTHING LOOK THE SAME.', 'خطأ شائع: الشارة والزر يبدوان متشابهين.'],
    ['glass', ['GLASS', 'BUTTON.'], 'TRANSLUCENT AND BLURRED, LIKE FROSTED GLASS.', 'الزر الزجاجي: شفاف ومموّه مثل الزجاج المصنفر.', 'USE IT OVER PHOTOS, MAPS AND VIDEO.', 'استخدمه فوق الصور والخرائط والفيديو.', ['MISTAKE:', 'TEXT YOU CAN’T READ.'], 'GLASS TAKES THE COLOR OF WHAT’S BEHIND IT.', 'خطأ شائع: نص لا يُقرأ فوق خلفية فاتحة.'],
    ['soft', ['SOFT UI', 'BUTTON.'], 'SAME COLOR AS THE BACKGROUND, GENTLY RAISED.', 'زر الواجهة الناعمة: بلون الخلفية نفسه، بارز بلطف.', 'GOOD FOR CONTROLS AND TOGGLES. KEEP TEXT AT 4.5:1.', 'مناسب لأزرار التحكم والتبديل، مع تباين نص 4.5:1 على الأقل.', ['MISTAKE:', 'NO VISIBLE STATES.'], 'ENABLED, DISABLED, SELECTED: ALL ALIKE.', 'خطأ شائع: لا فرق بين حالات الزر.'],
    ['brutal', ['NEO-BRUTALIST', 'BUTTON.'], 'THICK BORDER, HARD SHADOW, ZERO BLUR.', 'الزر النيو-بروتالي: إطار سميك وظل حاد بلا تمويه.', 'USE IT FOR ONE CALL TO ACTION, NOT THE WHOLE PAGE.', 'استخدمه لزر دعوة واحد، لا للصفحة كلها.', ['MISTAKE:', 'EVERYTHING BRUTAL.'], 'WHEN EVERYTHING SHOUTS, NOTHING STANDS OUT.', 'خطأ شائع: كل العناصر بالأسلوب نفسه.'],
    ['gradient', ['GRADIENT 3D', 'BUTTON.'], 'A GRADIENT AND A BASE: IT LOOKS PRESSABLE.', 'الزر المتدرّج ثلاثي الأبعاد: تدرّج وقاعدة تجعله قابلًا للضغط.', 'TWO SHADES OF ONE COLOR, NOT A RAINBOW.', 'درجتان من لون واحد، لا ألوان قوس قزح.', ['MISTAKE:', 'A RAINBOW GRADIENT.'], 'THE LIGHT END HIDES THE LABEL.', 'خطأ شائع: تدرّج بألوان كثيرة يخفي النص.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'COPY THESE LINES TO GET THE LOOK.', ar: 'انسخ هذه الأسطر لتحصل على الشكل نفسه.', vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['FLAT', 'الزر المسطّح'], ['GLASS', 'الزر الزجاجي'], ['SOFT UI', 'زر الواجهة الناعمة'], ['NEO-BRUTALISM', 'الزر النيو-بروتالي'], ['GRADIENT 3D', 'الزر المتدرّج']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['THE 5 BEST', 'BUTTONS.'], accent: 'BUTTONS.', ar: 'أفضل 5 أنماط للأزرار، ومتى تستخدم كلًّا منها.', en: 'FIVE BUTTON STYLES, AND WHEN TO USE EACH.', art: Q.hookArt, hits: [[0.18, 'b', 'tick'], [0.36, 'b', 'tick'], [0.54, 'b', 'tick'], [0.72, 'b', 'pop', { pitch: 'A5' }], ...(long ? [[3.4, 'scan', 'whoosh', { len: 0.4 }]] : [])], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STYLE ${i + 1} / 5` })) : undefined,
    label: (i) => `STYLE 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['FIVE STYLES,', 'PICK ONE.'], ar: 'خمسة أنماط، اختر واحدًا منها.', en: 'FLAT · GLASS · SOFT UI · NEO-BRUTALISM · GRADIENT 3D', vig: Q.recapVig, len: 16 },
    cover: { lines: ['THE 5 BEST', 'BUTTONS.'], ar: 'أفضل 5 أزرار', art: (ctx, x, y, w, h) => { Q.ladder(ctx, x + w / 2, y + h / 2, Math.min(w / 760, h / 620), 9, 0, false); } },
  };
}

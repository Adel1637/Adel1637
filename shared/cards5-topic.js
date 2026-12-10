// "The 5 best cards" — five card STYLES: elevated, outlined, filled (the three Material Design 3 card types), glass and
// neo-brutalism (both cited in 2026 trend articles). Each one in a fictional "cabin stays" screen, in light and dark,
// with the mistake to avoid and (long version) the key CSS. Facts checked online on 5 Dec 2026:
// M3: elevated = shadow, more separation than filled; filled = subtle separation, least emphasis; outlined = visual
// boundary; in dark themes elevation shows as a lighter surface. Glass = translucent + backdrop blur, contrast depends
// on what is behind it. Neo-brutalism = thick border + hard offset shadow, zero blur. Contrast values shown are computed
// from the colors drawn. Photos: CC0 (Wikimedia Commons / Unsplash), see assets/SOURCES-photos.txt.
export function makeCards5(M, K) {
  const { E, mix } = M;
  const { F, C, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D', SOFT = '#2A2B30', BLUE = '#2563EB';
  const lum = (h) => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  const press = (v, a) => { const d = v - a; return d < 0 || d > 0.9 ? 0 : d < 0.3 ? d / 0.3 : Math.max(0, 1 - (d - 0.3) / 0.6); };
  function photo(ctx, key, x, y, w, h, r = 0, fx = 0.5, fy = 0.5) {
    const im = K.IMGS && K.IMGS[key];
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
    if (!im) { ctx.fillStyle = '#5B6B78'; ctx.fillRect(x, y, w, h); ctx.restore(); return; }
    const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k;
    ctx.drawImage(im, x - (dw - w) * fx, y - (dh - h) * fy, dw, dh); ctx.restore();
  }

  // ---------- the five card containers ----------
  // returns the text colors to use inside. o.under(ctx) redraws what is behind (glass blurs it).
  function shell(ctx, th, x, y, w, h, o = {}) {
    const L = !!o.light, r = o.r ?? (th === 'brutal' ? 14 : 22), lift = o.lift ?? 0;
    if (th === 'elevated') {
      const fill = o.fill ?? (L ? '#FFFFFF' : '#2C2D33');
      ctx.save(); ctx.shadowColor = L ? `rgba(15,23,42,${0.16 + lift * 0.06})` : 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 44 + lift * 16; ctx.shadowOffsetY = 16 + lift * 8; rr(ctx, x, y, w, h, r, fill); ctx.restore();
      return { ink: L ? '#111827' : '#FFFFFF', dim: L ? '#6B7280' : '#B4B5BD', r };
    }
    if (th === 'outlined') {
      const sel = o.selected ?? 0;
      rr(ctx, x, y, w, h, r, o.fill ?? (L ? '#FFFFFF' : '#1F2024'), sel > 0.5 ? (L ? BLUE : '#60A5FA') : (L ? '#D5D8DE' : '#44454D'), sel > 0.5 ? 3 : 1.5);
      return { ink: L ? '#111827' : '#FFFFFF', dim: L ? '#6B7280' : '#A3A3AC', r };
    }
    if (th === 'filled') {
      rr(ctx, x, y, w, h, r, o.fill ?? (L ? '#E9EBEF' : '#2E2F35'));
      return { ink: o.ink ?? (L ? '#111827' : '#F1F1F3'), dim: o.dim ?? (L ? '#4B5563' : '#B4B5BD'), r };
    }
    if (th === 'glass') {
      const blur = o.blur ?? 22, tint = o.tint ?? (L ? 'rgba(255,255,255,0.72)' : 'rgba(20,22,26,0.58)');
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; rr(ctx, x, y, w, h, r, 'rgba(0,0,0,0.01)'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
      if (o.under && blur > 0) { ctx.fillStyle = L ? '#DADDE2' : '#2A2B30'; ctx.fillRect(x, y, w, h); ctx.filter = `blur(${blur}px)`; o.under(ctx); ctx.filter = 'none'; }
      ctx.fillStyle = tint; ctx.fillRect(x, y, w, h);
      const sh = ctx.createLinearGradient(0, y, 0, y + h * 0.5); sh.addColorStop(0, L ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.10)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(x, y, w, h * 0.5);
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, r); ctx.strokeStyle = L ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      return { ink: o.ink ?? (L ? '#111827' : '#FFFFFF'), dim: o.dim ?? (L ? '#374151' : '#D4D5DB'), r };
    }
    // neo-brutalism
    const off = 10 * (1 - (o.press ?? 0)), sh = L ? '#0B0B0D' : '#F4F4F5';
    rr(ctx, x + 10, y + 10, w, h, r, sh);
    rr(ctx, x + 10 - off, y + 10 - off, w, h, r, o.fill ?? (L ? '#FFFFFF' : '#26272C'), L ? '#0B0B0D' : '#F4F4F5', 3.5);
    return { ink: L ? '#0B0B0D' : '#FFFFFF', dim: L ? '#374151' : '#C9CAD1', r, dx: 10 - off };
  }
  // a vertical "stay" card: photo on top, title, details, price
  const STAYS = { lake: ['Lakeside cabin', '2 guests · Lake view', '$120'], cabin: ['Meadow cabin', '4 guests · Fireplace', '$95'], snow: ['Snow cabin', '2 guests · Sauna', '$140'], peak: ['Mountain lodge', '6 guests · Hiking', '$180'] };
  function stay(ctx, th, cx, y, w, h, o = {}) {
    const key = o.img ?? 'lake', [ti, de, pr] = STAYS[key], x = cx - w / 2, s = 1 - 0.015 * (o.press ?? 0);
    ctx.save(); ctx.translate(cx, y + h / 2); ctx.scale(s, s); ctx.translate(-cx, -(y + h / 2));
    if (th === 'glass') {
      photo(ctx, key, x, y, w, h, 22, 0.5, o.fy ?? 0.5);
      const ph = 136, py = y + h - ph - 16;
      const P = shell(ctx, 'glass', x + 16, py, w - 32, ph, { ...o, r: 18, under: (c) => photo(c, key, x, y, w, h, 22, 0.5, o.fy ?? 0.5) });
      T(ctx, ti, x + 40, py + 52, 28, 700, P.ink); T(ctx, de, x + 40, py + 90, 19, 500, P.dim); T(ctx, pr, x + w - 40, py + 52, 26, 700, P.ink, 'right'); T(ctx, '/ night', x + w - 40, py + 82, 17, 500, P.dim, 'right');
      ctx.restore(); return;
    }
    const P = shell(ctx, th, x, y, w, h, o), dx = P.dx ?? 0, X = x + dx, Y = y + dx;
    if (th === 'brutal') { photo(ctx, key, X + 18, Y + 18, w - 36, h * 0.48, 8, 0.5, o.fy ?? 0.5); ctx.save(); ctx.beginPath(); ctx.roundRect(X + 18, Y + 18, w - 36, h * 0.48, 8); ctx.strokeStyle = o.light ? '#0B0B0D' : '#F4F4F5'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
    else photo(ctx, key, X + (th === 'outlined' ? 1.5 : 0), Y + (th === 'outlined' ? 1.5 : 0), w - (th === 'outlined' ? 3 : 0), h * 0.52, [P.r, P.r, 0, 0], 0.5, o.fy ?? 0.5);
    const ty = Y + h * (th === 'brutal' ? 0.48 : 0.52) + (th === 'brutal' ? 74 : 56);
    T(ctx, ti, X + 28, ty, 28, 700, P.ink); T(ctx, de, X + 28, ty + 38, 19, 500, P.dim);
    T(ctx, pr, X + 28, ty + 96, 28, 700, P.ink); ctx.font = `700 28px ${F.title}`; T(ctx, '/ night', X + 36 + ctx.measureText(pr).width, ty + 96, 18, 500, P.dim);
    if (th === 'brutal') tag(ctx, 'WINTER DEAL', X + w - 100, Y + 50, '#2563EB', 1, 17);
    ctx.restore();
  }
  // a horizontal row card (lists, ladder, code demo)
  function row(ctx, th, x, y, w, h, o = {}) {
    const key = o.img ?? 'lake', [ti, de, pr] = STAYS[key], s = h / 110;
    if (th === 'glass') {
      const under = o.under ?? ((c) => photo(c, key, x - 30, y - 30, w + 60, h + 60, 0, 0.5, 0.6));
      const P = shell(ctx, 'glass', x, y, w, h, { ...o, r: 18 * s, under });
      photo(ctx, key, x + 16 * s, y + 16 * s, h - 32 * s, h - 32 * s, 12 * s); T(ctx, ti, x + h + 4 * s, y + 48 * s, 24 * s, 700, P.ink); T(ctx, `${pr} / night`, x + h + 4 * s, y + 80 * s, 18 * s, 500, P.dim);
      return;
    }
    const P = shell(ctx, th, x, y, w, h, { ...o, r: (th === 'brutal' ? 12 : 18) * s }), dx = P.dx ?? 0;
    photo(ctx, key, x + dx + 16 * s, y + dx + 16 * s, h - 32 * s, h - 32 * s, 12 * s);
    T(ctx, ti, x + dx + h + 4 * s, y + dx + 48 * s, 24 * s, 700, P.ink); T(ctx, `${pr} / night`, x + dx + h + 4 * s, y + dx + 80 * s, 18 * s, 500, P.dim);
    if (o.check) ok(ctx, x + w - 36 * s, y + h / 2, true, o.check, 15 * s);
  }

  // ---------- backdrops ----------
  const stage = (ctx, col = '#1F2024') => rr(ctx, 80, 330, 920, 790, 22, col, LINE, 1.5);
  const PAL = { light: { bg: '#F3F4F6', text: '#111827', dim: '#6B7280', tagBg: '#E5E7EB', tagFg: '#374151' }, dark: { bg: '#1F2024', text: '#FFFFFF', dim: '#A3A3AC', tagBg: '#2E2F35', tagFg: '#E5E7EB' } };
  function split(ctx, v, half, opt = {}) {
    [['light', 80], ['dark', 540]].forEach(([m, x0]) => {
      const P = PAL[m], light = m === 'light';
      ctx.save(); ctx.beginPath(); ctx.roundRect(x0, 330, 460, 790, light ? [22, 0, 0, 22] : [0, 22, 22, 0]); ctx.clip();
      if (opt.bg) opt.bg(ctx, light, x0); else { ctx.fillStyle = P.bg; ctx.fillRect(x0, 330, 460, 790); }
      const pa = ez(v, 0.3, 1.1, E.outCubic); ctx.globalAlpha = pa; half(ctx, x0 + 230, light, P, v); ctx.globalAlpha = 1;
      const tg = light ? 'LIGHT' : 'DARK'; ctx.font = `600 18px ${F.mono}`; const tw = ctx.measureText(tg).width + 28; rr(ctx, x0 + 230 - tw / 2, 352, tw, 34, 17, opt.bg ? (light ? 'rgba(255,255,255,0.85)' : 'rgba(20,22,26,0.8)') : P.tagBg); T(ctx, tg, x0 + 230, 375, 18, 600, P.tagFg, 'center', F.mono);
      ctx.restore();
    });
    ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    if (opt.tag) tag(ctx, opt.tag, 540, 1080, 'rgba(15,23,42,0.9)', ez(v, 3.2, 3.8), 21);
  }
  // card springs in at beat 1.4, presses at 2.6
  const pop = (ctx, v, f) => { const b = sp(v, 1.4); if (b > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, b); ctx.translate(0, (1 - b) * 60); f(press(v, 2.6)); ctx.restore(); } };
  const head = (ctx, cx, s, P, y = 440) => T(ctx, s, cx - 190, y, 26, 700, P.text);

  const V = {};
  const H4 = [[0.3, 'screen', 'whoosh', { len: 0.4 }], [1.4, 'card', 'pop', { pitch: 'A5' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']];
  // 1 ELEVATED — one stay card on a page
  V.elevated = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { head(c, cx, 'Stays near you', P); pop(c, v, (pr) => stay(c, 'elevated', cx, 480, 380, 540, { light, img: 'lake', lift: pr, press: pr })); }, { tag: 'Elevated: a shadow lifts it off the page' }); }, hits: H4 };
  // 2 OUTLINED — a list of choices, one selected
  V.outlined = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { head(c, cx, 'Choose a cabin', P); ['lake', 'cabin', 'snow'].forEach((k, i) => { const b = sp(v, 1.0 + i * 0.25); if (b <= 0) return; c.save(); c.globalAlpha *= Math.min(1, b); c.translate(0, (1 - b) * 40); const sel = i === 1 ? ez(v, 2.6, 2.9) : 0; row(c, 'outlined', cx - 190, 490 + i * 150, 380, 124, { light, img: k, selected: sel, check: i === 1 ? sp(v, 2.7) : 0 }); c.restore(); }); }, { tag: 'Outlined: a border, no shadow' }); }, hits: [[0.3, 'screen', 'whoosh', { len: 0.4 }], [1.0, 'row', 'tick'], [1.25, 'row', 'tick'], [1.5, 'row', 'tick'], [2.6, 'select', 'pop', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };
  // 3 FILLED — booking summary, low emphasis cards next to the main content
  V.filled = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => {
    head(c, cx, 'Your trip', P); photo(c, 'cabin', cx - 190, 470, 380, 200, 18, 0.5, 0.55); T(c, 'Meadow cabin', cx - 190, 712, 26, 700, P.text); T(c, '4 guests · Fireplace', cx - 190, 746, 19, 500, P.dim);
    pop(c, v, (pr) => { const s = 1 - 0.015 * pr; c.save(); c.translate(cx, 870); c.scale(s, s); c.translate(-cx, -870); const Q = shell(c, 'filled', cx - 190, 786, 380, 170, { light }); [['CHECK-IN', 'Fri, 12 Jan'], ['CHECK-OUT', 'Sun, 14 Jan']].forEach(([a, b], i) => { T(c, a, cx - 162 + i * 190, 836, 16, 600, Q.dim, 'left', F.mono); T(c, b, cx - 162 + i * 190, 874, 23, 700, Q.ink); }); c.fillStyle = light ? '#D5D8DE' : '#44454D'; c.fillRect(cx - 162, 900, 324, 1.5); T(c, '2 nights · $190', cx - 162, 934, 20, 600, Q.dim); c.restore(); });
  }, { tag: 'Filled: a soft tint, low emphasis' }); }, hits: H4 };
  // 4 GLASS — info panel over the photo
  V.glass = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { pop(c, v, (pr) => stay(c, 'glass', cx, 440, 400, 600, { light, img: light ? 'peak' : 'snow', fy: light ? 0.35 : 0.5, press: pr })); }, { tag: 'Glass: blur and tint what is behind it' }); }, hits: H4 };
  // 5 NEO-BRUTALISM — one promo card
  V.brutal = { draw(ctx, v) { split(ctx, v, (c, cx, light, P, v) => { head(c, cx, 'Deals', P); pop(c, v, (pr) => stay(c, 'brutal', cx - 5, 480, 370, 540, { light, img: 'snow', press: pr })); }, { tag: 'Thick border, hard shadow, zero blur' }); }, hits: [[0.3, 'screen', 'whoosh', { len: 0.4 }], [1.4, 'card', 'thud', { pitch: 'D3' }], [2.6, 'press', 'tick'], [3.2, 'tag', 'tick']] };

  // ---------- mistakes (long) ----------
  const verdict = (ctx, bad, good, v, a = 2.6) => { const k = ez(v, a, a + 0.6); T(ctx, k < 0.5 ? bad : good, 540, 1060, 26, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const MH = [[1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]];
  V.elevatedMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); stay(ctx, 'elevated', 540, 400, 380, 560, { img: 'lake', fill: mix('#1F2024', '#2C2D33', k) }); ok(ctx, 800, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Same color as the page: the shadow barely shows.', 'A lighter surface lifts the card in dark mode.', v); }, hits: MH };
  V.outlinedMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic), x = 300, y = 420, w = 480, h = 540;
    rr(ctx, x, y, w, h, 22, '#1F2024', '#44454D', 1.5); photo(ctx, 'cabin', x + 24, y + 24, w - 48, 230, 14, 0.5, 0.55);
    ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#5A5B63'; ctx.lineWidth = 1.5; [[x + 12, y + 12, w - 24, 254], [x + 24, y + 290, w - 48, 86], [x + 24, y + 392, (w - 64) / 2, 120], [x + 40 + (w - 64) / 2, y + 392, (w - 64) / 2, 120]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.roundRect(a, b, c, d, 10); ctx.stroke(); }); ctx.restore();
    T(ctx, 'Meadow cabin', x + 44, y + 330, 28, 700, '#FFFFFF'); T(ctx, '4 guests · Fireplace', x + 44, y + 362, 19, 500, '#A3A3AC');
    T(ctx, 'CHECK-IN', x + 44, y + 440, 16, 600, '#A3A3AC', 'left', F.mono); T(ctx, 'Fri, 12 Jan', x + 44, y + 476, 22, 700, '#FFFFFF'); T(ctx, 'CHECK-OUT', x + 56 + (w - 64) / 2, y + 440, 16, 600, '#A3A3AC', 'left', F.mono); T(ctx, 'Sun, 14 Jan', x + 56 + (w - 64) / 2, y + 476, 22, 700, '#FFFFFF');
    ok(ctx, 850, 420, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Borders inside borders: the eye has nowhere to rest.', 'One border. Spacing does the rest.', v); }, hits: MH };
  V.filledMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic), ink = mix('#6B6C74', '#F1F1F3', k), dim = mix('#5C5D65', '#B4B5BD', k);
    const Q = shell(ctx, 'filled', 270, 450, 540, 250, { fill: '#2E2F35', ink, dim }); [['CHECK-IN', 'Fri, 12 Jan'], ['CHECK-OUT', 'Sun, 14 Jan']].forEach(([a, b], i) => { T(ctx, a, 310 + i * 260, 520, 18, 600, Q.dim, 'left', F.mono); T(ctx, b, 310 + i * 260, 566, 30, 700, Q.ink); }); T(ctx, '2 nights · $190', 310, 650, 24, 600, Q.dim);
    const c1 = cr('#6B6C74', '#2E2F35').toFixed(1), c2 = cr('#F1F1F3', '#2E2F35').toFixed(1); T(ctx, k < 0.5 ? `Gray on gray: ${c1}:1` : `Light text: ${c2}:1`, 540, 820, 30, 700, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center', F.mono);
    ok(ctx, 840, 450, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'A soft fill with soft text: hard to read.', 'Keep the text at 4.5:1 or more.', v); }, hits: MH };
  V.glassMistake = { draw(ctx, v) { const k = ez(v, 2.6, 3.4, E.inOutCubic); ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.clip(); photo(ctx, 'snow', 80, 330, 920, 790, 0, 0.5, 0.5); ctx.restore();
    const under = (c) => photo(c, 'snow', 80, 330, 920, 790, 0, 0.5, 0.5), x = 230, y = 760, w = 620, h = 200;
    const P = shell(ctx, 'glass', x, y, w, h, { under, blur: 2 + 26 * k, tint: `rgba(20,22,26,${0.12 + 0.5 * k})`, r: 22 });
    T(ctx, 'Snow cabin', x + 40, y + 78, 40, 700, '#FFFFFF'); T(ctx, '2 guests · Sauna · $140 / night', x + 40, y + 130, 24, 500, '#E5E7EB');
    ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.strokeStyle = LINE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    ok(ctx, 900, 740, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); rr(ctx, 150, 1030, 780, 50, 25, 'rgba(15,23,42,0.88)'); verdict(ctx, 'Too clear: the photo shows through the text.', 'More blur and a darker tint behind the text.', v); }, hits: MH };
  V.brutalMistake = { draw(ctx, v) { stage(ctx); const k = ez(v, 2.6, 3.4, E.inOutCubic); [['lake', 150, 420], ['cabin', 550, 420], ['snow', 150, 640], ['peak', 550, 640], ['lake', 150, 860], ['cabin', 550, 860]].forEach(([img, x, y], i) => { const p = sp(v, 0.3 + i * 0.15); if (p <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, p);
      if (i === 0) row(ctx, 'brutal', x, y, 370, 160 * 0.8, { img }); else { if (k < 1) { ctx.save(); ctx.globalAlpha *= 1 - k; row(ctx, 'brutal', x, y, 370, 128, { img }); ctx.restore(); } if (k > 0) { ctx.save(); ctx.globalAlpha *= k; row(ctx, 'outlined', x, y, 370, 128, { img }); ctx.restore(); } } ctx.restore(); });
    ok(ctx, 950, 400, k > 0.5, sp(v, k > 0.5 ? 3.6 : 1.4)); verdict(ctx, 'Everything shouts, nothing stands out.', 'One brutal card, the rest stays calm.', v); }, hits: [[0.3, 'c', 'tick'], [0.6, 'c', 'tick'], [0.9, 'c', 'tick'], [1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]] };

  // ---------- key CSS (long) ----------
  const CSS = {
    elevated: ['background: #FFFFFF;', 'border-radius: 22px;', 'box-shadow: 0 16px 44px', '  rgba(15,23,42,.16);', '/* dark mode: #2C2D33 */'],
    outlined: ['background: #FFFFFF;', 'border: 1.5px solid #D5D8DE;', 'border-radius: 18px;', 'box-shadow: none;'],
    filled: ['background: #E9EBEF;', 'border: none;', 'border-radius: 18px;', 'color: #111827;'],
    glass: ['background: rgba(20,22,26,.58);', 'backdrop-filter: blur(22px);', 'border: 1px solid', '  rgba(255,255,255,.22);', 'border-radius: 18px;'],
    brutal: ['background: #FFFFFF;', 'border: 3px solid #0B0B0D;', 'border-radius: 12px;', 'box-shadow: 10px 10px 0 #0B0B0D;'],
  };
  const HOVER = { elevated: 'translate: 0 -4px;', outlined: 'border-color: #2563EB;', filled: 'background: #E1E4EA;', glass: 'background: rgba(20,22,26,.68);', brutal: 'translate: 10px 10px; box-shadow: none;' };
  ['elevated', 'outlined', 'filled', 'glass', 'brutal'].forEach((th) => {
    V[th + 'Code'] = { draw(ctx, v) {
      const light = th !== 'glass';
      if (th === 'glass') { ctx.save(); ctx.beginPath(); ctx.roundRect(80, 330, 920, 790, 22); ctx.clip(); photo(ctx, 'peak', 80, 330, 920, 790, 0, 0.5, 0.45); ctx.restore(); } else stage(ctx, '#1F2024');
      rr(ctx, 140, 380, 800, 480, 18, 'rgba(22,22,22,0.94)', LINE, 1.5);
      T(ctx, '.card {', 180, 440, 25, 600, '#93C5FD', 'left', F.mono);
      const Lc = CSS[th]; Lc.forEach((l, i) => { const p = ez(v, 0.4 + i * 0.25, 0.7 + i * 0.25); if (p <= 0) return; ctx.save(); ctx.globalAlpha = p; if (l.startsWith('/*')) { T(ctx, l, 210, 486 + i * 44, 24, 600, '#7C7F88', 'left', F.mono); ctx.restore(); return; } const [a, b] = l.includes(':') && !l.startsWith('  ') ? [l.split(':')[0] + ':', l.slice(l.indexOf(':') + 1)] : ['', l]; ctx.font = `600 24px ${F.mono}`; T(ctx, a, 210, 486 + i * 44, 24, 600, '#EDEDF0', 'left', F.mono); T(ctx, b, 210 + ctx.measureText(a).width, 486 + i * 44, 24, 600, '#86EFAC', 'left', F.mono); ctx.restore(); });
      const n = Lc.length, pa = ez(v, 1.8, 2.2); T(ctx, '}', 180, 486 + n * 44, 25, 600, '#93C5FD', 'left', F.mono);
      if (pa > 0) { ctx.save(); ctx.globalAlpha = pa; T(ctx, '.card:hover {', 180, 486 + (n + 1) * 44 + 8, 25, 600, '#93C5FD', 'left', F.mono); T(ctx, HOVER[th], 210, 486 + (n + 2) * 44 + 8, 24, 600, '#86EFAC', 'left', F.mono); T(ctx, '}', 180, 486 + (n + 3) * 44 + 8, 25, 600, '#93C5FD', 'left', F.mono); ctx.restore(); }
      const b = sp(v, 2.6); if (b > 0) { const hv = press(v, 3.6) + press(v, 5); ctx.save(); ctx.globalAlpha = Math.min(1, b); const lift = th === 'elevated' ? -4 * hv : 0;
        row(ctx, th, 330, 945 + lift, 420, 110, { light: th === 'glass' ? false : light, img: 'lake', lift: hv, selected: th === 'outlined' ? hv : 0, press: th === 'brutal' ? hv : 0, fill: th === 'filled' ? mix('#E9EBEF', '#E1E4EA', hv) : th === 'glass' ? undefined : undefined, tint: th === 'glass' ? `rgba(20,22,26,${0.58 + 0.1 * hv})` : undefined, under: th === 'glass' ? (c) => photo(c, 'peak', 80, 330, 920, 790, 0, 0.5, 0.45) : undefined });
        ctx.restore(); }
    }, hits: [[0.4, 'code', 'type'], [1.8, 'hover', 'type'], [2.6, 'card', 'pop', { pitch: 'E5' }], [3.6, 'hover', 'tick'], [5, 'hover', 'tick']] };
  });

  // ---------- the five side by side (hook art, recap, cover) ----------
  const ROWS = [['elevated', 'Elevated', 'lake'], ['outlined', 'Outlined', 'cabin'], ['filled', 'Filled', 'snow'], ['glass', 'Glass', 'peak'], ['brutal', 'Neo-brutalism', 'lake']];
  function ladder(ctx, cx, cy, sc, v, t, anim = true, focus = -1, bg = C.bg) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -700);
    ROWS.forEach(([k, n, img], i) => {
      const p = anim ? Math.min(1, spr(v, i * 0.18, { stiffness: 260, damping: 16 }) + (i === 0 ? 1 : 0)) : 1; if (p <= 0) return;
      const y = 440 + i * 130; ctx.save(); ctx.globalAlpha = Math.min(1, p) * (focus >= 0 && i !== focus ? 0.3 : 1); ctx.translate(0, (1 - Math.min(1, p)) * 40);
      T(ctx, `0${i + 1}`, 240, y + 10, 26, 600, '#5B5B63', 'left', F.mono);
      const lift = focus === i ? press(v, 3.4 + Math.floor((v - 3.4) / 0.9) * 0.9 + 0.1) : 0;
      row(ctx, k, 370, y - 48, 380, 96, { light: k !== 'glass', img, lift, press: k === 'brutal' ? lift : 0, selected: k === 'outlined' ? lift : 0, under: k === 'glass' ? (c) => photo(c, 'peak', 330, y - 90, 460, 180, 0, 0.5, 0.3) : undefined });
      T(ctx, n, 806, y + 8, 22, 600, DIM, 'left', F.mono); ctx.restore();
    });
    ctx.restore();
  }
  function hookArt(ctx, v, t, long) { const kk = long && v > 3.4 ? Math.floor(((v - 3.4) / 0.9) % 5) : -1; ladder(ctx, long ? 1380 : 520, long ? 560 : 1170, long ? 0.92 : 1.22, v, t, false, kk); }
  const recapVig = { draw(ctx, v, t) { stage(ctx, SOFT); ladder(ctx, 540, 740, 1.05, v, t, true, -1, SOFT); }, hits: [[0, 'ladder', 'riser', { len: 0.9 }]] };
  return { V, recapVig, hookArt, ladder, stay, row, shell, photo };
}

export function cards5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['elevated', ['ELEVATED', 'CARD.'], 'A SOFT SHADOW LIFTS IT OFF THE PAGE.', 'البطاقة المرتفعة: ظل ناعم يرفعها عن الصفحة.', 'IN DARK MODE, USE A LIGHTER SURFACE INSTEAD.', 'في الوضع الداكن، استخدم سطحًا أفتح بدل الظل.', ['MISTAKE:', 'A SHADOW ON DARK.'], 'ON A DARK PAGE, THE SHADOW DISAPPEARS.', 'خطأ شائع: الظل يختفي على الخلفية الداكنة.'],
    ['outlined', ['OUTLINED', 'CARD.'], 'A THIN BORDER, NO SHADOW. CALM AND CLEAN.', 'البطاقة المحدّدة: إطار رفيع بلا ظل، هادئة وواضحة.', 'GREAT FOR LISTS AND CHOICES. BLUE BORDER = SELECTED.', 'مثالية للقوائم والاختيارات، والإطار الأزرق يعني التحديد.', ['MISTAKE:', 'LINES EVERYWHERE.'], 'BORDERS INSIDE BORDERS: NOWHERE TO REST.', 'خطأ شائع: إطارات داخل إطارات.'],
    ['filled', ['FILLED', 'CARD.'], 'A SOFT TINT, NO BORDER. LOW EMPHASIS.', 'البطاقة المعبّأة: لون خفيف بلا إطار، لمحتوى ثانوي.', 'FOR SUMMARIES AND SIDE INFO, NOT THE MAIN ACTION.', 'للملخصات والمعلومات الجانبية، لا للإجراء الرئيسي.', ['MISTAKE:', 'GRAY ON GRAY.'], 'SOFT TEXT ON A SOFT FILL IS HARD TO READ.', 'خطأ شائع: نص رمادي على خلفية رمادية.'],
    ['glass', ['GLASS', 'CARD.'], 'A FROSTED PANEL OVER A PHOTO.', 'البطاقة الزجاجية: لوح مصنفر فوق صورة.', 'BLUR AND TINT ENOUGH TO KEEP THE TEXT READABLE.', 'زِد التمويه والتعتيم ليبقى النص مقروءًا.', ['MISTAKE:', 'TOO CLEAR.'], 'THE PHOTO SHOWS THROUGH THE TEXT.', 'خطأ شائع: الصورة تظهر من خلال النص.'],
    ['brutal', ['NEO-BRUTALIST', 'CARD.'], 'THICK BORDER, HARD SHADOW, ZERO BLUR.', 'البطاقة النيو-بروتالية: إطار سميك وظل حاد بلا تمويه.', 'USE IT FOR ONE PROMO, NOT FOR EVERY CARD.', 'استخدمها لعرض واحد، لا لكل البطاقات.', ['MISTAKE:', 'EVERYTHING BRUTAL.'], 'WHEN EVERYTHING SHOUTS, NOTHING STANDS OUT.', 'خطأ شائع: كل البطاقات بالأسلوب نفسه.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'COPY THESE LINES TO GET THE LOOK.', ar: 'انسخ هذه الأسطر لتحصل على الشكل نفسه.', vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], mistakeAr: s[8], vig: V[s[0]] }));
  const PN = [['ELEVATED', 'البطاقة المرتفعة'], ['OUTLINED', 'البطاقة المحدّدة'], ['FILLED', 'البطاقة المعبّأة'], ['GLASS', 'البطاقة الزجاجية'], ['NEO-BRUTALISM', 'البطاقة النيو-بروتالية']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    images: { lake: 'assets/lake.jpg', cabin: 'assets/cabin.jpg', snow: 'assets/snow.jpg', peak: 'assets/peak.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['THE 5 BEST', 'CARDS.'], accent: 'CARDS.', ar: 'أفضل 5 أنماط للبطاقات، ومتى تستخدم كلًّا منها.', en: 'FIVE CARD STYLES, AND WHEN TO USE EACH.', art: Q.hookArt, hits: [[0.18, 'c', 'tick'], [0.36, 'c', 'tick'], [0.54, 'c', 'tick'], [0.72, 'c', 'pop', { pitch: 'A5' }], ...(long ? [[3.4, 'scan', 'whoosh', { len: 0.4 }]] : [])], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STYLE ${i + 1} / 5` })) : undefined,
    label: (i) => `STYLE 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['FIVE STYLES,', 'PICK ONE.'], ar: 'خمسة أنماط، اختر واحدًا منها.', en: 'ELEVATED · OUTLINED · FILLED · GLASS · NEO-BRUTALISM', vig: Q.recapVig, len: 16 },
    cover: { lines: ['THE 5 BEST', 'CARDS.'], ar: 'أفضل 5 أنماط للبطاقات', art: (ctx, x, y, w, h) => { Q.ladder(ctx, x + w / 2, y + h / 2, Math.min(w / 760, h / 620), 9, 0, false); } },
  };
}

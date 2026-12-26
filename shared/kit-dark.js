// Shared vignette kit for the kinetic dark-software films (Short coordinates: x 80..1000, y 280..1150).
// Phones (about 1:2.1) are drawn in logical 300 x 630 screens, so the text inside stays large enough to read.
//   pair()    two phones side by side, BEFORE / AFTER
//   pairWin() two windows stacked, BEFORE / AFTER (chat, editor, site)
//   rows()    recap or checklist cards
//   buildTopic() turns a list of steps into the config of shared/kinetic-film.js (Short or long)
export function makeKit(M, K) {
  const { lerp, E } = M;
  const { F, C, TAU, ez, spr, txt, rr, cursor } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const P = { DBG: '#26272C', LINE: '#3A3B42', DIM: '#A3A3AC', INK: '#111827', SUB: '#5F6673', ACC: C.sel, GRN: '#30A46C', RED: '#E5484D', DGRN: '#1A7F37', PALE: '#F1F2F4' };
  const COL = { tag: '#7AA7FF', attr: '#93C5FD', str: '#86EFAC', kw: '#FCA5A5', fn: '#FDE68A', txt: '#EDEDF0', com: '#8B8B95', add: '#86EFAC', del: '#FCA5A5' };
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const lin = (q) => q;
  const fade = (ctx, p, fn) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); fn(); ctx.restore(); };
  const rise = (ctx, p, fn, d = 40) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(0, (1 - p) * d); fn(); ctx.restore(); };
  const width = (ctx, s, size, w = 600, family = F.title) => { ctx.font = `${w} ${size}px ${family}`; return ctx.measureText(s).width; };
  const check = (ctx, x, y, r, color = '#FFFFFF') => { ctx.strokeStyle = color; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x - r * 0.1, y + r * 0.32); ctx.lineTo(x + r * 0.45, y - r * 0.34); ctx.stroke(); };
  const cross = (ctx, x, y, r, color = '#FFFFFF') => { ctx.strokeStyle = color; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.35, y - r * 0.35); ctx.lineTo(x + r * 0.35, y + r * 0.35); ctx.moveTo(x + r * 0.35, y - r * 0.35); ctx.lineTo(x - r * 0.35, y + r * 0.35); ctx.stroke(); };
  const ok = (ctx, x, y, good, p, r = 26) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? P.GRN : P.RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); (good ? check : cross)(ctx, 0, 0, r); ctx.restore(); };
  // pill label; maxW shrinks the text when the label is long
  function tag(ctx, s, x, y, col, p = 1, size = 24, align = 'center', maxW = 900) {
    if (p <= 0) return; const w0 = width(ctx, s, size) + size * 1.4; if (w0 > maxW) size = Math.floor(size * maxW / w0);
    const w = width(ctx, s, size) + size * 1.4, h = size * 1.8, cx = align === 'right' ? x - w / 2 : align === 'left' ? x + w / 2 : x, k = 0.9 + 0.1 * Math.min(1, p);
    ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(cx, y); ctx.scale(k, k); rr(ctx, -w / 2, -h / 2, w, h, h / 2, col); T(ctx, s, 0, size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore();
  }
  const typed = (s, v, a, b) => s.slice(0, Math.floor(s.length * ez(v, a, b, lin)));
  const blink = (v) => Math.floor(v * 2) % 2 === 0;
  const finger = (ctx, x, y, col, p, r = 28) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p) * 0.9; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * p, 0, TAU); ctx.fill(); ctx.restore(); };
  // wrap a sentence on spaces
  function wrap(ctx, s, size, maxW, w = 600, family = F.title) { const out = []; let l = ''; s.split(' ').forEach((k) => { const n = l ? l + ' ' + k : k; if (width(ctx, n, size, w, family) > maxW && l) { out.push(l); l = k; } else l = n; }); if (l) out.push(l); return out; }

  // ---------------------------------------------------------------- devices
  const SW = 300, SH = 630;
  function phone(ctx, x, y, w, fn, o = {}) {
    const s = (w - 20) / SW, sh = SH * s, h = sh + 20, r = 42 * s + 10;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 44; ctx.shadowOffsetY = 22; rr(ctx, x, y, w, h, r, '#2E2F35'); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#4A4B52'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x + 10, y + 10, w - 20, sh, 42 * s); ctx.clip(); ctx.translate(x + 10, y + 10); ctx.scale(s, s);
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.fillRect(0, 0, SW, SH);
    fn(ctx);
    const sc = o.sb || P.INK; T(ctx, '9:41', 30, 30, 13, 600, sc); rr(ctx, 107, 11, 86, 25, 13, '#18181B');
    [0, 1, 2].forEach((i) => { ctx.fillStyle = sc; ctx.beginPath(); ctx.arc(244 + i * 10, 25, 2.8, 0, TAU); ctx.fill(); });
    ctx.restore(); ctx.restore();
    return h;
  }
  function tabs(ctx, list, on = 0, o = {}) {
    if (!o.noLine) { ctx.fillStyle = '#E5E7EB'; ctx.fillRect(0, 556, SW, 1.5); }
    list.forEach((t, i) => { const cx = (i + 0.5) * SW / list.length, col = i === on ? P.ACC : o.col || '#6B7280'; ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(cx - 10, 568, 20, 20, 6); ctx.stroke(); T(ctx, t, cx, 607, 12.5, 600, col, 'center'); });
  }
  const box = (ctx, x, y, w, h, c = '#E5E7EB', r = 10) => rr(ctx, x, y, w, h, r, c);
  const btn = (ctx, s, x, y, w, h, o = {}) => { rr(ctx, x, y, w, h, o.r || 12, o.fill === undefined ? P.ACC : o.fill, o.stroke, 1.8); T(ctx, s, x + w / 2, y + h / 2 + (o.size || 17) * 0.35, o.size || 17, 600, o.color || '#FFFFFF', 'center'); };
  // form field with its label above
  function field(ctx, y, label, value, o = {}) {
    const x = 20, w = 260, h = o.h || 44, col = o.err ? P.RED : o.good ? P.GRN : o.focus ? P.ACC : '#C9CED6';
    if (label) T(ctx, label, x, y - 8, o.ls || 14, 600, P.INK);
    rr(ctx, x, y, w, h, 10, '#FFFFFF', col, o.err || o.good || o.focus ? 2.4 : 1.4);
    T(ctx, value || '', x + 13, y + h / 2 + 6, o.vs || 16, 500, o.dim ? '#9CA3AF' : P.INK);
    if (o.caret) { const cx = x + 14 + width(ctx, value || '', o.vs || 16, 500); ctx.fillStyle = P.ACC; ctx.fillRect(cx, y + 11, 2, h - 22); }
    if (o.right) T(ctx, o.right, x + w - 12, y + h / 2 + 5, 14, 600, P.ACC, 'right');
    if (o.msg) T(ctx, o.msg, x, y + h + 19, 13.5, 600, o.err ? '#C62A2F' : P.DGRN);
  }
  // window chrome: light (site) or dark (chat, editor)
  function win(ctx, x, y, w, h, title, fn, o = {}) {
    const dark = !o.light, hd = 46;
    rr(ctx, x, y, w, h, 16, dark ? P.DBG : '#EDEDED', dark ? P.LINE : null, 1.5);
    [0, 1, 2].forEach((i) => { ctx.fillStyle = dark ? '#4A4B52' : '#C9C9C9'; ctx.beginPath(); ctx.arc(x + 24 + i * 18, y + hd / 2, 5.5, 0, TAU); ctx.fill(); });
    if (dark) T(ctx, title, x + 92, y + 30, 19, 600, P.DIM, 'left', F.mono);
    else { rr(ctx, x + 84, y + 9, width(ctx, title, 17, 600, F.mono) + 36, 28, 14, '#FFFFFF'); T(ctx, title, x + 102, y + 29, 17, 600, '#555', 'left', F.mono); }
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y + hd, w, h - hd, [0, 0, 16, 16]); ctx.clip(); if (!dark) { ctx.fillStyle = o.bg || '#FFFFFF'; ctx.fillRect(x, y + hd, w, h - hd); } fn(x, y + hd, w, h - hd); ctx.restore();
  }
  // coloured code; p types the characters (1 = all shown). line = [[text, colour key], ...]
  function code(ctx, x, y, lines, size, p = 1, lh = 1.6) {
    let left = Math.floor(lines.reduce((s, l) => s + l.reduce((a, [t]) => a + t.length, 0), 0) * Math.min(1, p));
    lines.forEach((l, i) => { let cx = x; const cy = y + i * size * lh; l.forEach(([t, c]) => { if (left <= 0) return; const s = t.slice(0, left); left -= t.length; T(ctx, s, cx, cy, size, 600, COL[c] || COL.txt, 'left', F.mono); cx += width(ctx, t, size, 600, F.mono); }); });
  }
  // chat bubbles (dark window). user on the right, assistant on the left
  function bubble(ctx, s, x, y, maxW, o = {}) {
    const size = o.size || 26, lines = Array.isArray(s) ? s : wrap(ctx, s, size, maxW - 44, 600), w = Math.max(...(o.full ? Array.isArray(o.full) ? o.full : [o.full] : lines).map((l) => width(ctx, l, size))) + 44, h = lines.length * size * 1.36 + 26;
    const bx = o.right ? x - w : x; rr(ctx, bx, y, w, h, 18, o.fill || (o.right ? P.ACC : '#33343B'), o.stroke, 2);
    lines.forEach((l, i) => T(ctx, l, bx + 22, y + 13 + size * 1.02 + i * size * 1.36, size, 600, o.color || '#FFFFFF')); return h;
  }

  // ---------------------------------------------------------------- before / after. The "after" comes late enough to read the "before".
  const LX = 110, RX = 568, PY = 330, PW = 362, T_BAD = 2.0, T_IN = 4.4, T_OK = 6.4;
  const HITS = [[T_BAD, 'before', 'thud', { pitch: 'C3' }], [T_OK, 'after', 'pop', { pitch: 'A5' }]];
  function pair(ctx, v, before, after, bad, good, ob = {}, oa = {}) {
    T(ctx, ob.label || 'BEFORE', LX + 4, PY - 18, 22, 600, '#FCA5A5', 'left', F.mono); fade(ctx, ez(v, T_IN - 0.2, T_IN + 0.4), () => T(ctx, oa.label || 'AFTER', RX + 4, PY - 18, 22, 600, P.ACC, 'left', F.mono));
    phone(ctx, LX, PY, PW, (c) => before(c, v), ob); ok(ctx, LX + PW - 6, PY + 6, false, sp(v, T_BAD));
    const p = Math.min(1, spr(v, T_IN, { stiffness: 220, damping: 16 }));
    if (p > 0) { rise(ctx, p, () => phone(ctx, RX, PY, PW, (c) => after(c, v - T_IN), oa), 60); ok(ctx, RX + PW - 6, PY + 6, true, sp(v, T_OK)); }
    tag(ctx, bad, LX + PW / 2, 1112, P.RED, ez(v, T_BAD, T_BAD + 0.5), 23, 'center', 440); tag(ctx, good, RX + PW / 2, 1112, P.ACC, ez(v, T_OK, T_OK + 0.5), 23, 'center', 440);
  }
  function pairWin(ctx, v, b, a, bad, good, o = {}) {
    const H = 366, Y1 = 340, Y2 = 768;
    T(ctx, 'BEFORE', 84, Y1 - 16, 22, 600, '#FCA5A5', 'left', F.mono); win(ctx, 80, Y1, 920, H, b.title, (x, y, w, h) => b.draw(ctx, v, x, y, w, h), b);
    tag(ctx, bad, 948, Y1 - 24, P.RED, ez(v, T_BAD, T_BAD + 0.5), 22, 'right', 640); ok(ctx, 978, Y1 - 24, false, sp(v, T_BAD), 20);
    const p = Math.min(1, spr(v, T_IN, { stiffness: 220, damping: 16 })); if (p <= 0) return;
    rise(ctx, p, () => { T(ctx, 'AFTER', 84, Y2 - 16, 22, 600, P.ACC, 'left', F.mono); win(ctx, 80, Y2, 920, H, a.title, (x, y, w, h) => a.draw(ctx, v - T_IN, x, y, w, h), a); }, 60);
    tag(ctx, good, 948, Y2 - 24, P.ACC, ez(v, T_OK, T_OK + 0.5), 22, 'right', 640); ok(ctx, 978, Y2 - 24, true, sp(v, T_OK), 20);
  }

  // ---------------------------------------------------------------- cards: recap, checklist, rules
  // list items: 'text' or [title, sub] or { t, s, badge, col }; o.mode: 'num' | 'check' | 'badge'
  function rows(ctx, v, list, o = {}) {
    const n = list.length, y0 = o.y0 || 320, y1 = o.y1 || 1130, gap = Math.min(o.maxGap || 158, (y1 - y0) / n), h = gap - (n > 6 ? 14 : 22), mode = o.mode || 'num', at = o.at || 0.5, st = o.step || 0.35;
    list.forEach((r, i) => {
      const it = typeof r === 'string' ? { t: r } : Array.isArray(r) ? { t: r[0], s: r[1] } : r, p = ez(v, at + i * st, at + 0.6 + i * st, E.outCubic); if (p <= 0) return; const y = y0 + i * gap, m = y + h / 2;
      ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 40, 0); rr(ctx, 80, y, 920, h, 18, P.DBG, P.LINE, 1.5);
      let tx = 200;
      if (mode === 'num') { ctx.fillStyle = P.ACC; ctx.beginPath(); ctx.arc(144, m, 28, 0, TAU); ctx.fill(); T(ctx, String(i + 1), 144, m + 11, 30, 700, '#FFFFFF', 'center'); }
      else if (mode === 'badge') { const good = it.good !== false; rr(ctx, 108, m - 25, 92, 50, 25, good ? P.GRN : P.RED); T(ctx, it.badge, 154, m + 9, 25, 700, '#FFFFFF', 'center'); tx = 228; }
      else { ctx.strokeStyle = '#55565E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(120, m - 24, 48, 48, 10); ctx.stroke(); }
      let ts = it.s ? (n > 6 ? 32 : 37) : 33; const maxW = 1000 - tx - (mode === 'num' ? 110 : 34); while (width(ctx, it.t, ts, 700) > maxW) ts--;
      T(ctx, it.t, tx, it.s ? m - (n > 6 ? 3 : 5) : m + 11, ts, 700, '#FFFFFF');
      if (it.s) { let ss = n > 6 ? 21 : 23; while (width(ctx, it.s, ss, 600, F.mono) > maxW) ss--; T(ctx, it.s, tx, m + (n > 6 ? 27 : 33), ss, 600, P.DIM, 'left', F.mono); }
      ctx.restore();
      const c0 = at + n * st + 0.8;
      if (mode === 'num' && !o.noCheck) ok(ctx, 940, m, true, sp(v, c0 + i * 0.25));
      if (mode === 'check') { const c = sp(v, c0 + i * 0.3); if (c > 0) { ctx.save(); ctx.translate(144, m); ctx.scale(c, c); rr(ctx, -24, -24, 48, 48, 10, P.GRN); check(ctx, 0, 0, 22); ctx.restore(); } }
    });
  }
  const rowsVig = (list, o = {}) => ({ draw: (ctx, v) => rows(ctx, v, list, o), hits: [[(o.at || 0.5) + list.length * (o.step || 0.35) + 0.8, 'checks', 'pop', { pitch: 'A5' }]] });
  // a chain of boxes joined by arrows
  function chain(ctx, v, list, y, o = {}) {
    const n = list.length, w = o.w || 192, gap = (920 - w) / (n - 1), h = o.h || 120, st = o.step || 0.6;
    list.forEach((s, i) => { const p = sp(v, (o.at || 0.4) + i * st); if (p <= 0) return; const x = 80 + i * gap, last = i === n - 1 && o.last !== false;
      if (i > 0) { const a = ez(v, (o.at || 0.4) + i * st - 0.3, (o.at || 0.4) + i * st + 0.1), x0 = x - gap + w + 6, x1 = x - 6; ctx.strokeStyle = P.ACC; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0 - 8) * a, y); ctx.stroke(); if (a > 0.9) { ctx.fillStyle = P.ACC; ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 - 14, y - 9); ctx.lineTo(x1 - 14, y + 9); ctx.closePath(); ctx.fill(); } }
      ctx.save(); ctx.translate(x + w / 2, y); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 20, last ? 'rgba(48,164,108,0.16)' : P.DBG, last ? P.GRN : P.LINE, 2); T(ctx, s, 0, 11, o.size || 31, 700, '#FFFFFF', 'center'); ctx.restore(); });
  }
  const say = (ctx, s, y, p, size = 36, col = '#FFFFFF') => rise(ctx, p, () => T(ctx, s, 540, y, size, 700, col, 'center'), 24);

  // ---------------------------------------------------------------- hook / cover art drawn in a 900 x 690 box
  function artFns(box900) {
    return {
      hookArt(ctx, v, t, long) { ctx.save(); if (long) { ctx.translate(985, 225); ctx.scale(0.92, 0.92); } else ctx.translate(90, 880); box900(ctx, t, v); ctx.restore(); },
      coverArt(ctx, x, y, w, h) { const s = Math.min(w / 900, h / 690); ctx.save(); ctx.translate(x + (w - 900 * s) / 2, y + (w < 700 ? 60 : 0)); ctx.scale(s, s); box900(ctx, undefined, 99); ctx.restore(); },
    };
  }
  const tilt = (ctx, cx, cy, deg, fn) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(deg * Math.PI / 180); ctx.translate(-cx, -cy); fn(); ctx.restore(); };
  return { ...P, P, COL, T, sp, lin, fade, rise, width, check, cross, ok, tag, typed, blink, finger, wrap, phone, tabs, box, btn, field, win, code, bubble, pair, pairWin, rows, rowsVig, chain, say, artFns, tilt, HITS, lerp, E, F, C, TAU, ez, spr, rr, cursor };
}

// steps: [{ k, name, title, en, ar, partAr, tip, tipAr, how: [title, en, ar], mistake: [en, ar] }]
// cfg: { steps, hook, cover, label(step, n), count(step, n), recapShort, recapLong, spanShort? }
export function buildTopic(D, cfg, long) {
  const { steps } = cfg, n = steps.length, items = [];
  steps.forEach((s, i) => {
    items.push({ step: i, part: long ? i : undefined, title: s.title, en: s.en, ar: s.ar, tip: s.tip, tipAr: s.tipAr, tipAt: 15, vig: D.V[s.k] });
    if (long) items.push({ step: i, part: i, title: s.how[0], en: s.how[1], ar: s.how[2], vig: D.V[s.k + 'How'], len: 24 });
  });
  const pad = (i) => String(i + 1).padStart(2, '0');
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'], images: cfg.images || {}, quiet: true, span: long ? 28 : cfg.spanShort || 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', art: D.hookArt, hits: [], ...cfg.hook }, items,
    parts: long ? steps.map((s, i) => ({ en: s.name, ar: s.partAr, count: cfg.count ? cfg.count(s, i, n) : `STEP ${i + 1} / ${n}` })) : undefined,
    label: (i) => (cfg.label ? cfg.label(steps[items[i].step], items[i].step, n) : `STEP ${pad(items[i].step)} / ${pad(n - 1)}`),
    recap: long ? cfg.recapLong : cfg.recapShort,
    cover: { ...cfg.cover, art: D.coverArt },
  };
}

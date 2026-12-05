// "The 5 best login page styles" — centered card, split screen, full background, minimal, identifier-first (email first).
// Each one on web (a browser window) and mobile (a phone), light. Fictional product, no real brand.
// Facts checked online on 3 Dec 2026: centered card = the most common (tools, dashboards); split screen = form + brand
// panel (SaaS); full background = image behind the form, readable thanks to an overlay (visual brands); minimal = just the
// form (content sites); identifier-first = email first, then the system picks password, passkey or code.
// Photo: "Granite sea cliffs and surf along Ocean Path…, Acadia National Park, Maine", Wikimedia Commons, CC0.
import { makeLogin5 } from './login5-topic.js';
export function makeLoginStyles5(M, K) {
  const { E } = M;
  const { F, C, TAU, ez, spr, txt, rr } = K;
  const L5 = makeLogin5(M, K), form = L5.form, P = L5.PAL.light;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', GRN = '#30A46C', RED = '#E5484D';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };
  const FORM_H = 515;  // height of form() from its y0 to the "New here?" line
  const E1 = 'sam@example.com';

  // ---------- shared pieces ----------
  function photo(ctx, x, y, w, h, fx = 0.5, fy = 0.5) {
    const im = K.IMGS && K.IMGS.coast; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (!im) { ctx.fillStyle = '#5B6B78'; ctx.fillRect(x, y, w, h); ctx.restore(); return; }
    const s = Math.max(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s; ctx.drawImage(im, x - (dw - w) * fx, y - (dh - h) * fy, dw, dh); ctx.restore();
  }
  const brand = (ctx, x, y, s, light = true) => { rr(ctx, x, y, 34 * s, 34 * s, 9 * s, light ? '#2563EB' : '#FFFFFF'); rr(ctx, x + 9 * s, y + 9 * s, 16 * s, 16 * s, 4 * s, light ? '#FFFFFF' : '#2563EB'); T(ctx, 'Planner', x + 46 * s, y + 25 * s, 22 * s, 700, light ? P.text : '#FFFFFF'); };
  // ---------- a product-grade sign-in form (380 units wide, ~640 tall) ----------
  // o: { email, pwd, focus, caret, brand (default true), center, labels, faint, ghost(white on photo), dark }
  const icKey = (c, x, y, s, col) => { c.save(); c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round'; c.beginPath(); c.arc(x - 5 * s, y, 6 * s, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x + 1 * s, y); c.lineTo(x + 13 * s, y); c.moveTo(x + 9 * s, y); c.lineTo(x + 9 * s, y + 5 * s); c.moveTo(x + 13 * s, y); c.lineTo(x + 13 * s, y + 4 * s); c.stroke(); c.restore(); };
  const mark = (c, x, y, s) => { rr(c, x, y, 40 * s, 40 * s, 11 * s, '#2563EB'); rr(c, x + 9 * s, y + 10 * s, 22 * s, 6 * s, 3 * s, '#FFFFFF'); rr(c, x + 9 * s, y + 20 * s, 14 * s, 6 * s, 3 * s, 'rgba(255,255,255,0.75)'); rr(c, x + 9 * s, y + 30 * s, 18 * s, 0.1, 0, 'rgba(0,0,0,0)'); c.save(); c.fillStyle = '#93C5FD'; c.beginPath(); c.arc(x + 29 * s, y + 29 * s, 4 * s, 0, TAU); c.fill(); c.restore(); };
  function proForm(c, cx, y0, o = {}) {
    const x = cx - 190, w = 380, ink = o.ghost ? '#FFFFFF' : P.text, dim = o.ghost ? '#E2E8F0' : P.dim, line = o.faint ? '#F1F2F4' : o.ghost ? 'rgba(255,255,255,0.55)' : '#D0D5DD', fieldBg = o.ghost ? 'rgba(255,255,255,0.08)' : '#FFFFFF';
    const al = o.center ? 'center' : 'left', tx = o.center ? cx : x;
    let y = y0;
    if (o.brand !== false) { if (o.center) { mark(c, cx - 20, y, 1); } else { mark(c, x, y, 1); T(c, 'Planner', x + 52, y + 28, 24, 700, ink); } y += 70; }
    T(c, 'Sign in to Planner', tx, y + 30, 32, 700, ink, al); T(c, 'Welcome back. Please enter your details.', tx, y + 64, 18, 500, dim, al); y += 96;
    if (!o.noPasskey) { rr(c, x, y, w, 54, 10, o.ghost ? 'rgba(255,255,255,0.1)' : '#FFFFFF', line, 1.5); icKey(c, cx - 96, y + 27, 1, ink); T(c, 'Sign in with a passkey', cx + 14, y + 34, 18, 600, ink, 'center'); y += 54 + 26;
      rr(c, x, y, w, 1.5, 1, line); c.font = `500 16px ${F.title}`; const ow = 36; rr(c, cx - ow / 2, y - 10, ow, 22, 4, o.ghost ? 'rgba(0,0,0,0)' : (o.bg || '#FFFFFF')); T(c, 'or', cx, y + 6, 16, 500, dim, 'center'); y += 26; }
    const field = (label, val, ph, foc, extra) => {
      if (o.labels !== false) { T(c, label, x, y + 14, 16, 600, o.faint ? '#C4C7CC' : ink); y += 24; }
      rr(c, x, y, w, 52, 10, fieldBg, foc ? '#2563EB' : line, foc ? 2.2 : 1.4);
      if (foc) { c.save(); c.globalAlpha = 0.16; rr(c, x - 4, y - 4, w + 8, 60, 13, 'rgba(0,0,0,0)', '#2563EB', 4); c.restore(); }
      if (val) T(c, val, x + 16, y + 33, 18, 500, ink); else if (o.labels === false || o.ph) T(c, ph, x + 16, y + 33, 18, 500, o.faint ? '#D1D5DB' : '#9CA3AF');
      if (foc && o.caret) { c.font = `500 18px ${F.title}`; rr(c, x + 18 + (val ? c.measureText(val).width : 0), y + 15, 2.2, 23, 1, '#2563EB'); }
      if (extra) extra(y); y += 52 + 18;
    };
    field('Email', o.email, 'Email', o.focus === 'email');
    field('Password', o.pwd ? '•'.repeat(o.pwd.length) : '', 'Password', o.focus === 'pwd', (fy) => T(c, 'Show', x + w - 16, fy + 32, 16, 600, o.ghost ? '#FFFFFF' : P.link, 'right'));
    rr(c, x, y, 18, 18, 5, o.ghost ? 'rgba(255,255,255,0.15)' : '#FFFFFF', line, 1.4); T(c, 'Remember me', x + 28, y + 15, 16, 500, ink); T(c, 'Forgot password?', x + w, y + 15, 16, 600, o.ghost ? '#FFFFFF' : P.link, 'right'); y += 40;
    rr(c, x, y, w, 54, 10, '#2563EB'); T(c, 'Sign in', cx, y + 34, 19, 600, '#FFFFFF', 'center'); y += 54 + 34;
    c.font = `500 16px ${F.title}`; const a1 = 'Don’t have an account? ', bw = c.measureText(a1).width; c.font = `600 16px ${F.title}`; const sx0 = cx - (bw + c.measureText('Sign up').width) / 2;
    T(c, a1, sx0, y, 16, 500, dim); T(c, 'Sign up', sx0 + bw, y, 16, 600, o.ghost ? '#FFFFFF' : P.link);
    return y;
  }
  const FORM_H2 = 640;
  // form scaled into a box: centre x, top y, scale s
  const formAt = (ctx, cx, y, s, o = {}) => { ctx.save(); ctx.translate(cx, y); ctx.scale(s, s); proForm(ctx, 0, 0, o); ctx.restore(); };
  // identifier-first steps, drawn at scale s around cx (380 wide in form units)
  function idFirst(ctx, cx, y, s, step, o = {}) {
    ctx.save(); ctx.translate(cx, y); ctx.scale(s, s); const x = -190, w = 380;
    T(ctx, 'Sign in', x, 40, 40, 700, P.text);
    if (step === 1) {
      T(ctx, 'Enter your email to continue.', x, 80, 21, 500, P.dim);
      T(ctx, 'Email', x, 136, 19, 600, P.text); rr(ctx, x, 150, w, 62, 12, P.field, o.focus ? P.focus : P.line, o.focus ? 2.5 : 1.5); if (o.email) T(ctx, o.email, x + 18, 189, 21, 500, P.text);
      rr(ctx, x, 244, w, 64, 12, P.btn); T(ctx, 'Continue', 0, 284, 22, 600, '#FFFFFF', 'center');
      rr(ctx, x, 352, w, 1.5, 1, P.line); rr(ctx, -22, 340, 44, 24, 6, '#FFFFFF'); T(ctx, 'or', 0, 358, 17, 600, P.dim, 'center');
      rr(ctx, x, 384, w, 64, 12, '#FFFFFF', P.line, 1.5); T(ctx, 'Sign in with a passkey', 0, 424, 21, 600, P.text, 'center');
    } else {
      if (o.showEmail !== false) { rr(ctx, x, 70, w, 52, 26, '#F3F4F6'); T(ctx, E1, x + 20, 104, 19, 600, P.text); T(ctx, 'Change', x + w - 20, 104, 19, 600, P.link, 'right'); }
      else T(ctx, 'Enter your password.', x, 80, 21, 500, P.dim);
      T(ctx, 'Password', x, 176, 19, 600, P.text); rr(ctx, x, 190, w, 62, 12, P.field, P.focus, 2.5); if (o.pwd) T(ctx, '•'.repeat(o.pwd.length), x + 18, 229, 26, 500, P.text); T(ctx, 'Show', x + w - 18, 229, 19, 600, P.link, 'right');
      T(ctx, 'Forgot password?', x + w, 290, 18, 600, P.link, 'right');
      rr(ctx, x, 320, w, 64, 12, P.btn); T(ctx, 'Sign in', 0, 360, 22, 600, '#FFFFFF', 'center');
    }
    ctx.restore();
  }

  // ---------- web pages (inside the browser's content box) ----------
  const footer = (ctx, x, y, w, col = '#98A2B3') => { T(ctx, '© Planner', x + 24, y, 13, 500, col); T(ctx, 'Privacy · Terms · Help', x + w - 24, y, 13, 500, col, 'right'); };
  function appPreview(ctx, x, y, w, h) {   // a small, generic task-planner window (fictional)
    ctx.save(); ctx.shadowColor = 'rgba(2,6,23,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; rr(ctx, x, y, w, h, 12, '#FFFFFF'); ctx.restore();
    rr(ctx, x, y, w, 30, [12, 12, 0, 0], '#F2F4F7'); [0, 1, 2].forEach((i) => { ctx.fillStyle = '#D0D5DD'; ctx.beginPath(); ctx.arc(x + 16 + i * 14, y + 15, 4, 0, TAU); ctx.fill(); });
    T(ctx, 'This week', x + 16, y + 56, 15, 700, P.text);
    const cols = ['#DBEAFE', '#DCFCE7', '#FEF3C7'], names = ['Mon', 'Tue', 'Wed'];
    names.forEach((n, i) => { const cx0 = x + 16 + i * ((w - 32) / 3); T(ctx, n, cx0, y + 82, 12, 600, '#667085'); [0, 1].forEach((j) => rr(ctx, cx0, y + 92 + j * 40, (w - 32) / 3 - 10, 32, 6, cols[(i + j) % 3])); });
  }
  const WEB = {
    card(ctx, x, y, w, h, v, o) {
      ctx.fillStyle = '#F6F7F9'; ctx.fillRect(x, y, w, h); const g = ctx.createLinearGradient(0, y, 0, y + 160); g.addColorStop(0, 'rgba(37,99,235,0.08)'); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, 160);
      const s = 0.62, cw = 380 * s + 60, ch = (FORM_H2 - 70) * s + 56, cx = x + 380, cy = y + 64;
      mark(ctx, cx - 14, y + 18, 0.7);
      ctx.save(); ctx.shadowColor = 'rgba(16,24,40,0.10)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; rr(ctx, cx - cw / 2, cy, cw, ch, 14, '#FFFFFF'); ctx.restore(); rr(ctx, cx - cw / 2, cy, cw, ch, 14, 'rgba(0,0,0,0)', '#EAECF0', 1.2);
      formAt(ctx, cx, cy + 26, s, { ...o, brand: false, center: true }); footer(ctx, x, y + h - 14, w);
    },
    split(ctx, x, y, w, h, v, o) {
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h);
      const px = x + 390, g = ctx.createLinearGradient(px, y, x + w, y + h); g.addColorStop(0, '#1E3A8A'); g.addColorStop(1, '#2563EB'); ctx.fillStyle = g; ctx.fillRect(px, y, w - 390, h);
      T(ctx, 'Plan your week,', px + 28, y + 70, 22, 700, '#FFFFFF'); T(ctx, 'together.', px + 28, y + 98, 22, 700, '#FFFFFF'); T(ctx, 'Shared tasks for small teams.', px + 28, y + 126, 14, 500, '#BFDBFE');
      appPreview(ctx, px + 28, y + 160, 320, 210);
      formAt(ctx, x + 195, y + 30, 0.68, o); footer(ctx, x - 10, y + h - 14, 400);
    },
    full(ctx, x, y, w, h, v, o) {
      photo(ctx, x, y, w, h, 0.5, 0.55); const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(15,23,42,0.72)'); g.addColorStop(1, 'rgba(15,23,42,0.2)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      const s = 0.6, cw = 380 * s + 56, ch = FORM_H2 * s + 50, cx = x + 250, cy = y + (h - ch) / 2;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; rr(ctx, cx - cw / 2, cy, cw, ch, 14, '#FFFFFF'); ctx.restore(); formAt(ctx, cx, cy + 24, s, o);
    },
    minimal(ctx, x, y, w, h, v, o) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); mark(ctx, x + 24, y + 18, 0.6); formAt(ctx, x + 310, y + 40, 0.68, { ...o, brand: false }); footer(ctx, x, y + h - 14, w); },
    idfirst(ctx, x, y, w, h, v, o) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); mark(ctx, x + 24, y + 18, 0.6); idFirst(ctx, x + 310, y + 80, 0.78, o.step || 1, o); footer(ctx, x, y + h - 14, w); },
  };
  // ---------- mobile screens (good and bad versions) ----------
  const MOB = {
    card(ctx, x, y, w, h, v, o) { const u = w / 440; if (o.bad) { ctx.fillStyle = '#F1F3F6'; ctx.fillRect(x, y, w, h); const m = 22, s = (w - 2 * m - 44) / 380; rr(ctx, x + m, y + 110 * u, w - 2 * m, FORM_H2 * s + 50, 14, '#FFFFFF', '#E5E7EB', 1.5); formAt(ctx, x + w / 2, y + 110 * u + 25, s, o); return; } ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); formAt(ctx, x + w / 2, y + 100 * u, u, { ...o, center: true }); },
    split(ctx, x, y, w, h, v, o) { const u = w / 440; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); const bh = o.bad ? h * 0.72 : h * 0.2; const g = ctx.createLinearGradient(x, y, x + w, y + bh); g.addColorStop(0, '#1E3A8A'); g.addColorStop(1, '#2563EB'); ctx.fillStyle = g; ctx.fillRect(x, y, w, bh); mark(ctx, x + 30 * u, y + bh - 70 * u, u); T(ctx, 'Planner', x + 82 * u, y + bh - 42 * u, 24 * u, 700, '#FFFFFF'); if (o.bad) appPreview(ctx, x + 30 * u, y + 140 * u, w - 60 * u, 230 * u); formAt(ctx, x + w / 2, y + bh + 30 * u, u, { ...o, brand: false }); },
    full(ctx, x, y, w, h, v, o) { const u = w / 440; photo(ctx, x, y, w, h, 0.5, 0.35); if (o.bad) { formAt(ctx, x + w / 2, y + h * 0.3, u, { ...o, ghost: true, noPasskey: true }); return; } const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(15,23,42,0.6)'); g.addColorStop(0.35, 'rgba(15,23,42,0.15)'); g.addColorStop(1, 'rgba(15,23,42,0.65)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); T(ctx, 'Find your next trail.', x + 30 * u, y + 150 * u, 30 * u, 700, '#FFFFFF'); const sy = y + h - (FORM_H2 - 70) * u - 50 * u; rr(ctx, x, sy - 30 * u, w, h, [24 * u, 24 * u, 0, 0], '#FFFFFF'); formAt(ctx, x + w / 2, sy, u, { ...o, brand: false }); },
    minimal(ctx, x, y, w, h, v, o) { const u = w / 440; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); formAt(ctx, x + w / 2, y + 110 * u, u, o); },
    idfirst(ctx, x, y, w, h, v, o) { const u = w / 440; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); mark(ctx, x + 30 * u, y + 100 * u, u); idFirst(ctx, x + w / 2, y + 170 * u, u, o.step || 1, o); },
  };
  const DARKBAR = { full: true, split: true };

  // ---------- browser + phone ----------
  function devices(ctx, v, style, o, tagText) {
    const pa = ez(v, 0.2, 0.9, E.outCubic), pb = ez(v, 0.45, 1.15, E.outCubic);
    rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
    const pill = (s, x, y) => { ctx.font = `600 18px ${F.mono}`; const tw = ctx.measureText(s).width + 28; rr(ctx, x, y, tw, 34, 17, '#2E2F35'); T(ctx, s, x + tw / 2, y + 23, 18, 600, '#E5E7EB', 'center', F.mono); };
    const bx = 100, by = 410, bw = 760, bh = 560;
    ctx.save(); ctx.globalAlpha = pa; ctx.translate(0, (1 - pa) * 30);
    pill('WEB', bx, 356);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; rr(ctx, bx, by, bw, bh, 14, '#FFFFFF'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 14); ctx.clip();
    ctx.fillStyle = '#E5E7EB'; ctx.fillRect(bx, by, bw, 44);
    ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(bx + 24 + i * 20, by + 22, 6, 0, TAU); ctx.fill(); });
    rr(ctx, bx + 110, by + 9, 330, 26, 13, '#FFFFFF'); T(ctx, 'example.com/sign-in', bx + 126, by + 28, 15, 500, '#6B7280', 'left', F.mono);
    ctx.save(); ctx.beginPath(); ctx.rect(bx, by + 44, bw, bh - 44); ctx.clip(); WEB[style](ctx, bx, by + 44, bw, bh - 44, v, o(v, 'web')); ctx.restore();
    ctx.restore(); rr(ctx, bx, by, bw, bh, 14, 'rgba(0,0,0,0)', '#4A4B52', 1.5);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = pb; ctx.translate(0, (1 - pb) * 40);
    const pw = 290, px = 690, py = 400;
    pill('MOBILE', px + pw - 112, 356);
    phone(ctx, px, py, pw, (c, sx, sy, sw, sh) => MOB[style](c, sx, sy, sw, sh, v, o(v, 'mobile')), !DARKBAR[style]);
    ctx.restore();
    if (tagText) tag(ctx, tagText, 380, 1052, 'rgba(15,23,42,0.92)', ez(v, 3.2, 3.8), 21);
  }
  function phone(ctx, px, py, pw, screen, darkText = true) {
    const ph = pw * 2.1, R = pw * 0.12, b = pw * 0.03;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); screen(ctx, sx, sy, sw, sh);
    const u = sw / 440; rr(ctx, sx + sw / 2 - 60 * u, sy + 14 * u, 120 * u, 34 * u, 17 * u, '#121316'); T(ctx, '9:41', sx + 34 * u, sy + 40 * u, 20 * u, 600, darkText ? P.text : '#FFFFFF');
    ctx.restore();
  }
  const typed = (s, v, a, b) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, (v - a) / (b - a)))));
  const blink = (v) => Math.floor(v * 2.2) % 2 === 0;

  const V = {};
  // 1 CENTERED CARD — on web a card on a calm page; on mobile the card goes away and the form takes the full width
  V.card = { draw(ctx, v) { devices(ctx, v, 'card', (v) => ({ email: typed(E1, v, 1.2, 2.6), focus: 'email', caret: blink(v), toggle: true }), 'On mobile, the form takes the full width'); }, hits: [[0.2, 'web', 'whoosh', { len: 0.4 }], [0.5, 'phone', 'pop', { pitch: 'E5' }], [1.2, 'type', 'type'], [3.2, 'tag', 'tick']] };

  V.split = { draw(ctx, v) { devices(ctx, v, 'split', (v) => ({ email: typed(E1, v, 1.2, 2.6), focus: 'email', caret: blink(v) }), 'On mobile, the panel becomes a slim header'); }, hits: [[0.2, 'web', 'whoosh', { len: 0.4 }], [0.5, 'phone', 'pop', { pitch: 'E5' }], [1.2, 'type', 'type'], [3.2, 'tag', 'tick']] };
  V.full = { draw(ctx, v) { devices(ctx, v, 'full', (v) => ({ email: typed(E1, v, 1.2, 2.6), focus: 'email', caret: blink(v) }), 'A dark overlay keeps the form readable'); }, hits: [[0.2, 'web', 'whoosh', { len: 0.4 }], [0.5, 'phone', 'pop', { pitch: 'E5' }], [1.2, 'type', 'type'], [3.2, 'tag', 'tick']] };
  V.minimal = { draw(ctx, v) { devices(ctx, v, 'minimal', (v) => ({ email: typed(E1, v, 1.2, 2.6), focus: 'email', caret: blink(v) }), 'Just the form, with clear labels and borders'); }, hits: [[0.2, 'web', 'whoosh', { len: 0.4 }], [0.5, 'phone', 'pop', { pitch: 'E5' }], [1.2, 'type', 'type'], [3.2, 'tag', 'tick']] };
  V.idfirst = { draw(ctx, v) { const st = v > 2.8 ? 2 : 1; devices(ctx, v, 'idfirst', (v) => ({ step: st, email: typed(E1, v, 0.8, 2.0), focus: true, pwd: st === 2 ? typed('blue-harbor-27', v, 3.2, 4.4) : '' }), 'Step 2 shows the email, with “Change”'); }, hits: [[0.2, 'web', 'whoosh', { len: 0.4 }], [0.5, 'phone', 'pop', { pitch: 'E5' }], [0.8, 'type', 'type'], [2.8, 'next', 'whoosh', { len: 0.4 }], [3.2, 'type', 'type']] };

  // ---------- hook: one phone whose screen changes style (no names, no list) ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.55 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.22 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const CYCLE = ['card', 'full', 'split', 'minimal'];
  function heroArt(ctx, v, t, long) {
    const pw = long ? 380 : 620, ph = pw * 2.1, cx = long ? 1440 : 540, rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const top = (long ? (1080 - ph) / 2 : 900) + rise * 80;
    glow(ctx, cx, top + ph * 0.4, pw * 1.2, 0.9);
    const i = Math.min(CYCLE.length - 1, Math.floor(Math.max(0, v - 0.2) / 1.5)), k = ez(v, 0.2 + i * 1.5, 0.2 + i * 1.5 + 0.5, E.outCubic);
    const draw = (st, c, sx, sy, sw, sh) => MOB[st](c, sx, sy, sw, sh, v, { email: E1, toggle: true });
    phone(ctx, cx - pw / 2, top, pw, (c, sx, sy, sw, sh) => { if (i > 0) draw(CYCLE[i - 1], c, sx, sy, sw, sh); c.save(); c.beginPath(); c.rect(sx, sy, sw, sh * (i > 0 ? k : 1)); c.clip(); draw(CYCLE[i], c, sx, sy, sw, sh); c.restore(); }, !DARKBAR[CYCLE[i]]);
  }
  return { V, heroArt, devices, MOB, WEB };
}

export function loginStyles5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['card', ['CENTERED', 'CARD.'], 'ONE CARD IN THE MIDDLE OF A CALM PAGE.', 'بطاقة واحدة في وسط صفحة هادئة.', 'FOR TOOLS AND DASHBOARDS. ON MOBILE, DROP THE CARD.', 'للأدوات ولوحات التحكم، وعلى الجوال تخلَّ عن البطاقة.', ['MISTAKE:', 'A CARD ON MOBILE.'], 'MARGINS AND SHADOW SQUEEZE THE FORM.', 'خطأ شائع: بطاقة على الجوال تضيّق النموذج.'],
    ['split', ['SPLIT', 'SCREEN.'], 'THE FORM ON ONE SIDE, THE BRAND ON THE OTHER.', 'النموذج في جهة، والعلامة التجارية في الأخرى.', 'FOR SAAS PRODUCTS. ON MOBILE, SHRINK THE PANEL.', 'للمنتجات البرمجية، وعلى الجوال صغّر اللوحة.', ['MISTAKE:', 'A GIANT PANEL ON MOBILE.'], 'THE FORM ENDS UP BELOW THE SCREEN.', 'خطأ شائع: لوحة ضخمة تدفع النموذج خارج الشاشة.'],
    ['full', ['FULL', 'BACKGROUND.'], 'A PHOTO BEHIND THE FORM, WITH AN OVERLAY.', 'صورة خلف النموذج، مع طبقة داكنة.', 'FOR VISUAL BRANDS. ALWAYS ADD AN OVERLAY.', 'للعلامات البصرية، ولا تنسَ الطبقة الداكنة.', ['MISTAKE:', 'FIELDS ON A BUSY PHOTO.'], 'NO OVERLAY, NO CARD: NOTHING IS READABLE.', 'خطأ شائع: حقول فوق صورة مزدحمة بلا طبقة.'],
    ['minimal', ['MINIMAL', 'FORM.'], 'NO CARD, NO IMAGE: JUST THE FORM.', 'بلا بطاقة ولا صورة: النموذج فقط.', 'FOR CONTENT SITES. KEEP LABELS AND BORDERS.', 'لمواقع المحتوى، مع الإبقاء على التسميات والحدود.', ['MISTAKE:', 'TOO MINIMAL.'], 'NO LABELS, FIELDS YOU CAN BARELY SEE.', 'خطأ شائع: بلا تسميات، وحقول بالكاد تُرى.'],
    ['idfirst', ['EMAIL', 'FIRST.'], 'EMAIL FIRST, THEN PASSWORD, PASSKEY OR CODE.', 'البريد الإلكتروني أولًا، ثم كلمة المرور أو مفتاح المرور.', 'SHOW THE EMAIL ON STEP 2, WITH "CHANGE".', 'اعرض البريد في الخطوة الثانية مع رابط «تغيير».', ['MISTAKE:', 'WHICH ACCOUNT IS THIS?'], 'STEP 2 HIDES THE EMAIL YOU TYPED.', 'خطأ شائع: الخطوة الثانية تُخفي البريد الذي كتبته.'],
  ];
  const V = Q.V, vig = (k) => V[k] || V.card;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: vig(s[0]) }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: vig(s[0] + 'Mistake') }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'CSS.'], en: 'THE LAYOUT IN A FEW LINES.', ar: 'التخطيط في بضعة أسطر.', vig: vig(s[0] + 'Code') }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: vig(s[0]) }));
  const PN = [['CENTERED CARD', 'البطاقة الوسطى'], ['SPLIT SCREEN', 'الشاشة المقسومة'], ['FULL BACKGROUND', 'الخلفية الكاملة'], ['MINIMAL', 'النموذج البسيط'], ['EMAIL FIRST', 'البريد أولًا']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    images: { coast: 'assets/photo-coast.jpg' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['THE 5 BEST', 'LOGIN PAGES.'], accent: 'LOGIN PAGES.', ar: 'أفضل 5 أنماط لصفحة تسجيل الدخول.', en: long ? 'FIVE STYLES, AND WHEN TO USE EACH.' : undefined, art: Q.heroArt, hits: [[0, 'phone', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], [1.7, 'swap', 'tick'], [3.2, 'swap', 'tick'], [4.7, 'swap', 'tick']], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STYLE ${i + 1} / 5` })) : undefined,
    label: (i) => `STYLE 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['FIVE STYLES,', 'ONE READABLE FORM.'], ar: 'خمسة أنماط، ونموذج واحد واضح.', en: 'CARD · SPLIT · FULL BACKGROUND · MINIMAL · EMAIL FIRST', vig: V.card, len: 16 },
    cover: { lines: ['THE 5 BEST', 'LOGIN PAGES.'], ar: 'أفضل 5 أنماط لصفحة تسجيل الدخول', art: () => {} },
  };
}

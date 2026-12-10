// "How to design a login page" — 5 steps, each in a fictional sign-in screen, light and dark side by side.
// Facts checked online on 3 Dec 2026: visible labels (placeholders vanish while typing); a show/hide password toggle;
// let password managers work (autocomplete="username" / "current-password", never block paste — WCAG 2.2 SC 3.3.8, AA);
// passkeys offered through autofill in the same form (autocomplete="username webauthn"), password kept as a fallback;
// errors: "Incorrect email or password" under the field, keep the email, "Forgot password?" close by.
export function makeLogin5(M, K) {
  const { E } = M;
  const { F, C, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const LINE = '#3A3B42', DIM = '#A3A3AC', GRN = '#30A46C', RED = '#E5484D';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const tag = (ctx, s, x, y, col, p = 1, size = 22) => { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.font = `600 ${size}px ${F.title}`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2, col); T(ctx, s, x, y + size * 0.36, size, 600, '#FFFFFF', 'center'); ctx.restore(); };

  // ---------- palette (dark UI = dark gray, never pure black) ----------
  const PAL = {
    light: { bg: '#F3F4F6', card: '#FFFFFF', line: '#D1D5DB', text: '#111827', dim: '#6B7280', ph: '#9CA3AF', field: '#FFFFFF', tagBg: '#E5E7EB', tagFg: '#374151', focus: '#2563EB', link: '#1D4ED8', btn: '#2563EB', err: '#B91C1C', errBg: '#FEF2F2' },
    dark: { bg: '#1F2024', card: '#26272C', line: '#45464E', text: '#FFFFFF', dim: '#A3A3AC', ph: '#7C7F88', field: '#1C1D21', tagBg: '#2E2F35', tagFg: '#E5E7EB', focus: '#3B82F6', link: '#93C5FD', btn: '#2563EB', err: '#FCA5A5', errBg: 'rgba(229,72,77,0.12)' },
  };

  // ---------- one sign-in form, 380 wide, drawn around cx, from y0 ----------
  // o: { labels, email, pwd (raw), show, toggle, focus: 'email'|'pwd', caret, error, errorText, errAll, paste, autofilled,
  //      pop: { rows: [[kind, title, sub]], hi, p }, choice, forgot, forgotHi, tap: { at: 'show'|'btn'|'pop', p }, press }
  const key = (c, x, y, s, col) => { c.save(); c.strokeStyle = col; c.lineWidth = 2.6 * s; c.beginPath(); c.arc(x - 6 * s, y, 7 * s, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x + 1 * s, y); c.lineTo(x + 14 * s, y); c.moveTo(x + 10 * s, y); c.lineTo(x + 10 * s, y + 6 * s); c.moveTo(x + 14 * s, y); c.lineTo(x + 14 * s, y + 5 * s); c.stroke(); c.restore(); };
  const ripple = (c, x, y, p, col = '#2563EB') => { if (p <= 0 || p >= 1) return; c.save(); c.globalAlpha = 0.35 * (1 - p); c.fillStyle = col; c.beginPath(); c.arc(x, y, 10 + p * 46, 0, TAU); c.fill(); c.restore(); };
  function form(c, cx, y0, P, o = {}) {
    const x = cx - 190, w = 380, lab = o.labels !== false;
    T(c, 'Sign in', x, y0 + 40, 40, 700, P.text); T(c, o.choice ? 'How do you want to sign in?' : 'Welcome back.', x, y0 + 80, 21, 500, P.dim);
    if (o.choice) {
      [['Use a password', 0], ['Use a passkey', 1]].forEach(([s, i]) => { const y = y0 + 140 + i * 84; rr(c, x, y, w, 66, 12, P.field, P.line, 1.5); T(c, s, x + 24, y + 41, 21, 600, P.text); T(c, '›', x + w - 24, y + 42, 28, 600, P.dim, 'right'); });
      T(c, 'Not sure? Learn more', cx, y0 + 340, 18, 600, P.link, 'center');
      return y0 + 340;
    }
    const fieldY = { email: y0 + 150, pwd: y0 + 270 };
    const field = (k, label, y, value, ph, extra) => {
      if (lab) T(c, label, x, y - 14, 19, 600, P.text);
      const foc = o.focus === k, bad = (o.error && k === 'pwd') || o.errAll || (o.paste && k === 'pwd');
      rr(c, x, y, w, 62, 12, o.autofilled ? '#E8F0FE' : P.field, bad ? RED : foc ? P.focus : P.line, foc || bad ? 2.5 : 1.5);
      if (foc && !bad) { c.save(); c.globalAlpha = 0.18; rr(c, x - 4, y - 4, w + 8, 70, 15, 'rgba(0,0,0,0)', P.focus, 4); c.restore(); }
      const dots = k === 'pwd' && !o.show, shown = value ? (dots ? '•'.repeat(value.length) : value) : '';
      if (shown) T(c, shown, x + 18, y + 39, dots ? 26 : 21, 500, P.text); else if (!lab || o.phAlways) T(c, ph, x + 18, y + 39, 21, 500, P.ph);
      if (foc && o.caret) { c.font = `500 ${dots ? 26 : 21}px ${F.title}`; const cw = shown ? c.measureText(shown).width : 0; rr(c, x + 20 + cw, y + 18, 2.5, 28, 1, P.focus); }
      if (extra) extra(y);
    };
    field('email', 'Email', fieldY.email, o.email, 'Email');
    field('pwd', 'Password', fieldY.pwd, o.pwd, 'Password', (y) => { if (o.toggle) { T(c, o.show ? 'Hide' : 'Show', x + w - 18, y + 39, 19, 600, P.link, 'right'); if (o.tap && o.tap.at === 'show') ripple(c, x + w - 40, y + 32, o.tap.p); } });
    let y = y0 + 352;
    if (o.error || o.errAll || o.paste) { const msg = o.paste ? 'Pasting is not allowed.' : o.errorText || 'Incorrect email or password.'; rr(c, x, y - 6, w, 44, 10, P.errBg); T(c, msg, x + 14, y + 23, 18, 600, P.err); y += 52; }
    if (o.forgot !== false) { if (o.forgotHi) { c.save(); c.globalAlpha = o.forgotHi; rr(c, x + w - 164, y - 4, 172, 34, 8, '#DBEAFE'); c.restore(); } T(c, 'Forgot password?', x + w, y + 20, 18, 600, P.link, 'right'); if (o.forgotHi) rr(c, x + w - 158, y + 25, 158, 2, 1, P.link); }
    y += 46;
    c.save(); if (o.press) c.globalAlpha = 1 - 0.25 * o.press; rr(c, x, y, w, 64, 12, P.btn); c.restore(); T(c, 'Sign in', cx, y + 40, 22, 600, '#FFFFFF', 'center');
    if (o.tap && o.tap.at === 'btn') ripple(c, cx, y + 32, o.tap.p, '#FFFFFF');
    c.font = `500 18px ${F.title}`; const a = 'New here? ', bw = c.measureText(a).width; c.font = `600 18px ${F.title}`; const cw2 = c.measureText('Create an account').width, sx0 = cx - (bw + cw2) / 2;
    T(c, a, sx0, y + 112, 18, 500, P.dim); T(c, 'Create an account', sx0 + bw, y + 112, 18, 600, P.link);
    // autofill / passkey suggestion under the email field (drawn last, on top)
    if (o.pop && o.pop.p > 0) {
      const R = o.pop.rows, py = fieldY.email + 68, rh = 64, ph = R.length * rh + 12, k = Math.min(1, o.pop.p);
      c.save(); c.globalAlpha *= k; c.translate(0, (1 - k) * -10);
      c.save(); c.shadowColor = 'rgba(15,23,42,0.22)'; c.shadowBlur = 24; c.shadowOffsetY = 8; rr(c, x, py, w, ph, 12, '#FFFFFF', '#E2E4E9', 1.5); c.restore();
      R.forEach(([kind, t1, t2], i) => { const ry = py + 6 + i * rh; if (o.pop.hi === i) rr(c, x + 6, ry, w - 12, rh, 8, '#EFF4FF'); rr(c, x + 18, ry + 14, 36, 36, 18, kind === 'passkey' ? '#DBEAFE' : '#F3F4F6'); if (kind === 'passkey' || kind === 'pwd') key(c, x + 37, ry + 32, 0.8, '#1D4ED8'); else { c.fillStyle = '#6B7280'; c.beginPath(); c.arc(x + 36, ry + 27, 6, 0, TAU); c.fill(); c.beginPath(); c.arc(x + 36, ry + 44, 10, Math.PI, 0); c.fill(); } T(c, t1, x + 68, ry + 28, 19, 600, P.text); T(c, t2, x + 68, ry + 52, 16, 500, P.dim); });
      if (o.tap && o.tap.at === 'pop') ripple(c, x + 120, py + 38, o.tap.p);
      c.restore();
    }
    return y + 112;
  }
  // web + mobile, light, inside the 920×790 stage: a browser window (two columns: form | blue panel) and a phone in front
  function webMobile(ctx, v, o, tagText) {
    const P = PAL.light, pa = ez(v, 0.2, 0.9, E.outCubic), pb = ez(v, 0.45, 1.15, E.outCubic);
    rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
    const pill = (s, x, y) => { ctx.font = `600 18px ${F.mono}`; const tw = ctx.measureText(s).width + 28; rr(ctx, x, y, tw, 34, 17, '#2E2F35'); T(ctx, s, x + tw / 2, y + 23, 18, 600, '#E5E7EB', 'center', F.mono); };
    // browser
    ctx.save(); ctx.globalAlpha = pa; ctx.translate(0, (1 - pa) * 30);
    const bx = 110, by = 400, bw = 760, bh = 580;
    pill('WEB', bx, 352);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; rr(ctx, bx, by, bw, bh, 14, P.bg); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 14); ctx.clip();
    ctx.fillStyle = '#E5E7EB'; ctx.fillRect(bx, by, bw, 44);
    ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(bx + 24 + i * 20, by + 22, 6, 0, TAU); ctx.fill(); });
    rr(ctx, bx + 110, by + 9, 330, 26, 13, '#FFFFFF'); T(ctx, 'example.com/sign-in', bx + 126, by + 28, 15, 500, '#6B7280', 'left', F.mono);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(bx, by + 44, bw, bh - 44);
    const g = ctx.createLinearGradient(bx + 420, by + 44, bx + bw, by + bh); g.addColorStop(0, '#2563EB'); g.addColorStop(1, '#1E40AF'); ctx.fillStyle = g; ctx.fillRect(bx + 420, by + 44, bw - 420, bh - 44);
    ctx.save(); ctx.translate(bx + 210, by + 44); const sc = 0.82; ctx.scale(sc, sc); form(ctx, 0, 30, P, o(v, 'web')); ctx.restore();
    ctx.restore(); rr(ctx, bx, by, bw, bh, 14, 'rgba(0,0,0,0)', '#4A4B52', 1.5);
    ctx.restore();
    // phone
    ctx.save(); ctx.globalAlpha = pb; ctx.translate(0, (1 - pb) * 40);
    const pw = 300, ph = pw * 2.1, px = 660, py = 420, R = 36, b = 9;
    pill('MOBILE', px + pw - 112, 352);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx, sy, sw, sh);
    rr(ctx, sx + sw / 2 - 38, sy + 10, 76, 22, 11, '#121316'); T(ctx, '9:41', sx + 22, sy + 27, 13, 600, P.text);
    const u = sw / 440; ctx.translate(sx + sw / 2, sy); ctx.scale(u, u); form(ctx, 0, 80, P, o(v, 'mobile'));
    ctx.restore(); ctx.restore();
    if (tagText) tag(ctx, tagText, 375, 1050, 'rgba(15,23,42,0.92)', ez(v, 3.2, 3.8), 21);
  }
  const typed = (s, v, a, b) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, (v - a) / (b - a)))));
  const blink = (v) => Math.floor(v * 2.2) % 2 === 0;

  const V = {};
  const E1 = 'sam@example.com', PW = 'blue-harbor-27';
  const tapP = (v, at) => Math.max(0, Math.min(1, (v - at) / 0.9));
  // 1 LABELS — the label stays above the field while you type
  V.labels = { draw(ctx, v) { webMobile(ctx, v, (v) => ({ email: typed(E1, v, 1.2, 2.6), focus: 'email', caret: blink(v), toggle: true }), 'The label stays visible while you type'); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], [1.2, 'type', 'type'], [2.0, 'type', 'type'], [3.2, 'tag', 'tick']] };
  // 2 SHOW — type blind, then tap Show
  V.show = { draw(ctx, v) { webMobile(ctx, v, (v) => ({ email: E1, pwd: typed(PW, v, 0.8, 2.0), focus: 'pwd', caret: blink(v), toggle: true, show: v > 2.7, tap: { at: 'show', p: tapP(v, 2.6) } }), 'Tap “Show” to check what you typed'); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], [0.8, 'type', 'type'], [1.5, 'type', 'type'], [2.6, 'tap', 'click'], [3.2, 'tag', 'tick']] };
  // 3 AUTOFILL — the password manager fills both fields
  V.autofill = { draw(ctx, v) { webMobile(ctx, v, (v) => { const filled = v > 2.5; return { email: filled ? E1 : '', pwd: filled ? PW : '', autofilled: filled, focus: filled ? null : 'email', caret: !filled && blink(v), toggle: true, pop: { rows: [['user', E1, 'Saved password · ••••••••']], hi: v > 1.8 ? 0 : -1, p: filled ? 0 : sp(v, 1.0) }, tap: { at: 'pop', p: tapP(v, 1.9) } }; }, 'One tap: the saved password fills the form'); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], [1.0, 'menu', 'pop', { pitch: 'E5' }], [1.9, 'tap', 'click'], [2.5, 'fill', 'bell', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };
  // 4 PASSKEY — offered by autofill in the same form; the password field stays
  V.passkey = { draw(ctx, v) { webMobile(ctx, v, (v) => ({ email: '', focus: 'email', caret: blink(v), toggle: true, pop: { rows: [['passkey', E1, 'Passkey · this device']], hi: v > 2.0 ? 0 : -1, p: sp(v, 1.0) } }), 'The password field stays as a backup'); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], [1.0, 'menu', 'pop', { pitch: 'E5' }], [2.0, 'hover', 'tick'], [3.2, 'tag', 'tick']] };
  // 5 ERROR — keep the email, say what went wrong, Forgot password close by
  V.error = { draw(ctx, v) { webMobile(ctx, v, (v) => ({ email: E1, pwd: PW.slice(0, 11), toggle: true, press: ez(v, 1.0, 1.3) * (1 - ez(v, 1.3, 1.6)), tap: { at: 'btn', p: tapP(v, 1.0) }, error: v > 1.6, forgotHi: ez(v, 2.6, 3.0) }), 'The email stays. The fix is one tap away'); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], [1.0, 'tap', 'click'], [1.6, 'error', 'thud', { pitch: 'D3' }], [2.6, 'link', 'pop', { pitch: 'A5' }], [3.2, 'tag', 'tick']] };

  // ---------- mistakes (long): bad state, then the fix ----------
  const verdict = (ctx, bad, good, v, a = 2.6) => { const k = ez(v, a, a + 0.6); ctx.font = `600 22px ${F.title}`; const s = k < 0.5 ? bad : good, w = ctx.measureText(s).width + 44; rr(ctx, 375 - w / 2, 1028, w, 48, 24, 'rgba(15,17,21,0.94)'); T(ctx, s, 375, 1060, 22, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const mistake = (badO, goodO, badT, goodT, hits = []) => ({ draw(ctx, v) { const k = ez(v, 2.6, 3.2) > 0.5; webMobile(ctx, v, (v, m) => (k ? goodO(v, m) : badO(v, m))); ok(ctx, 620, 369, k, sp(v, k ? 3.4 : 1.4), 20); verdict(ctx, badT, goodT, v); }, hits: [[0.2, 'form', 'whoosh', { len: 0.4 }], ...hits, [1.4, 'bad', 'thud', { pitch: 'C3' }], [2.6, 'fix', 'whoosh', { len: 0.5 }], [3.4, 'ok', 'pop', { pitch: 'A5' }]] });
  V.labelsMistake = mistake((v) => ({ labels: false, email: typed(E1, v, 0.6, 1.6), focus: 'email', caret: blink(v), toggle: true }), () => ({ email: E1, toggle: true }), 'The placeholder is gone: which field was it?', 'The label stays above the field.', [[0.6, 'type', 'type']]);
  V.showMistake = mistake((v) => ({ email: E1, pwd: typed(PW.slice(0, 13) + 'x', v, 0.5, 1.4), focus: 'pwd', caret: blink(v) }), () => ({ email: E1, pwd: PW, toggle: true, show: true }), 'Typing blind: one typo, and it fails.', '“Show” lets people check before they send.', [[0.5, 'type', 'type']]);
  V.autofillMistake = mistake(() => ({ email: E1, focus: 'pwd', toggle: true, paste: true }), () => ({ email: E1, pwd: PW, autofilled: true, toggle: true }), 'Paste blocked: password managers break.', 'Autofill and paste work.');
  V.passkeyMistake = mistake(() => ({ choice: true }), (v) => ({ email: '', focus: 'email', caret: blink(v), toggle: true, pop: { rows: [['passkey', E1, 'Passkey · this device']], hi: 0, p: 1 } }), 'A choice screen before you can sign in.', 'One form: passkey offered, password still there.');
  V.errorMistake = mistake(() => ({ email: '', pwd: '', toggle: true, errAll: true, errorText: 'Invalid input.', forgot: false }), () => ({ email: E1, pwd: PW.slice(0, 11), toggle: true, error: true, forgotHi: 1 }), '“Invalid input.” and every field cleared.', 'Clear message, email kept, reset link close.');

  // ---------- key HTML (long) ----------
  const CODE = {
    labels: ['<label for="email">Email</label>', '<input id="email" type="email">', '', '<label for="password">Password</label>', '<input id="password" type="password">'],
    show: ['<input id="password" type="password">', '<button type="button"', '  aria-pressed="false">Show</button>', '', '<!-- on tap: type="text" -->'],
    autofill: ['<input type="email"', '  autocomplete="username">', '<input type="password"', '  autocomplete="current-password">', '', '<!-- never block paste -->'],
    passkey: ['<input type="email"', '  autocomplete="username webauthn">', '', '<script>', 'navigator.credentials.get({', '  mediation: "conditional",', '  publicKey: options });', '</script>'],
    error: ['<input type="password"', '  aria-invalid="true"', '  aria-describedby="pw-error">', '<p id="pw-error" role="alert">', '  Incorrect email or password.</p>', '<a href="/reset">Forgot password?</a>'],
  };
  const tok = (l) => { const out = []; const re = /(<!--.*?-->)|("[^"]*")|(<\/?[a-zA-Z]+|\/?>)|([a-zA-Z-]+=)/g; let i = 0, m; while ((m = re.exec(l))) { if (m.index > i) out.push([l.slice(i, m.index), '#EDEDF0']); out.push([m[0], m[1] ? '#7C7F88' : m[2] ? '#86EFAC' : m[3] ? '#93C5FD' : '#F9C97A']); i = m.index + m[0].length; } if (i < l.length) out.push([l.slice(i), '#EDEDF0']); return out; };
  Object.keys(CODE).forEach((th) => {
    V[th + 'Code'] = { draw(ctx, v) {
      rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
      const L = CODE[th], fs = Math.min(27, Math.floor(760 / (Math.max(...L.map((l) => l.length)) * 0.6)));
      rr(ctx, 120, 380, 840, 690, 18, '#161616', LINE, 1.5);
      ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(152 + i * 22, 414, 7, 0, TAU); ctx.fill(); });
      T(ctx, th === 'passkey' ? 'sign-in.html' : 'sign-in.html', 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
      const y0 = 380 + (690 - L.length * fs * 1.9) / 2 + fs;
      L.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.22, 0.6 + i * 0.22); if (p <= 0 || !l) return; ctx.save(); ctx.globalAlpha = p; let x = 160; ctx.font = `600 ${fs}px ${F.mono}`; tok(l).forEach(([s2, col]) => { T(ctx, s2, x, y0 + i * fs * 1.9, fs, 600, col, 'left', F.mono); x += ctx.measureText(s2).width; }); ctx.restore(); });
    }, hits: [[0.3, 'code', 'type'], [1.2, 'code', 'type'], [2.0, 'code', 'type']] };
  });
  const recapVig = { draw(ctx, v) { webMobile(ctx, v, (v) => ({ email: E1, pwd: PW, toggle: true, show: true, autofilled: true })); }, hits: [[0, 'form', 'riser', { len: 0.9 }]] };

  // ---------- hook art: a phone with the sign-in screen (no spoilers) ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.55 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.22 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  function heroArt(ctx, v, t, long) {
    const pw = long ? 380 : 620, ph = pw * 2.1, cx = long ? 1440 : 540, rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const top = (long ? (1080 - ph) / 2 : 900) + rise * 80;
    glow(ctx, cx, top + ph * 0.4, pw * 1.2, 0.85 + 0.1 * Math.sin(v * 1.1));
    const x = cx - pw / 2, R = pw * 0.12, b = pw * 0.028;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30; rr(ctx, x, top, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, x, top, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = x + b, sy = top + b, sw = pw - 2 * b, sh = ph - 2 * b, P = PAL.light;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx, sy, sw, sh);
    const u = sw / 460;
    rr(ctx, cx - 60 * u, sy + 18 * u, 120 * u, 34 * u, 17 * u, '#121316');
    T(ctx, '9:41', sx + 40 * u, sy + 44 * u, 20 * u, 600, P.text);
    ctx.translate(sx, sy); ctx.scale(u, u);
    const e = typed('sam@example.com', v, 0.6, 2.4), pwT = typed('blue-harbor-27', v, 2.8, 4.5);
    form(ctx, 230, 150, P, { email: e, pwd: pwT, focus: v > 2.8 ? 'pwd' : 'email', caret: v < 4.6 && blink(v), toggle: true, press: ez(v, 4.7, 4.9) * (1 - ez(v, 4.9, 5.1)), tap: { at: 'btn', p: tapP(v, 4.7) } });
    const done = ez(v, 5.0, 5.5, E.outCubic);
    if (done > 0) { ctx.save(); ctx.globalAlpha = done; ctx.fillStyle = '#2563EB'; ctx.fillRect(0, 0, 460, 2000); rr(ctx, 170, 18, 120, 34, 17, '#121316'); T(ctx, '9:41', 40, 44, 20, 600, '#FFFFFF'); ok(ctx, 230, 330, true, sp(v, 5.1), 46); T(ctx, 'You’re signed in.', 230, 440, 36, 700, '#FFFFFF', 'center'); T(ctx, 'Welcome back, Sam.', 230, 486, 22, 500, '#DBEAFE', 'center'); ctx.restore(); }
    ctx.restore();
  }
  return { V, heroArt, form, PAL, recapVig };
}

export function login5Topic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar]
  const S = [
    ['labels', ['VISIBLE', 'LABELS.'], 'A LABEL ABOVE EACH FIELD, IN ONE COLUMN.', 'تسمية ظاهرة فوق كل حقل، في عمود واحد.', 'A PLACEHOLDER DISAPPEARS WHEN YOU TYPE.', 'النص الرمادي داخل الحقل يختفي عند الكتابة.', ['MISTAKE:', 'PLACEHOLDERS AS LABELS.'], 'ONCE YOU TYPE, YOU FORGET WHICH FIELD IT WAS.', 'خطأ شائع: نص رمادي بدل التسمية، فيختفي عند الكتابة.'],
    ['show', ['SHOW THE', 'PASSWORD.'], 'LET PEOPLE CHECK WHAT THEY TYPED.', 'زر إظهار ليتأكّد المستخدم ممّا كتبه.', 'A "SHOW" BUTTON INSIDE THE FIELD.', 'ضع زر «إظهار» داخل الحقل.', ['MISTAKE:', 'TYPING BLIND.'], 'ONE TYPO, AND THE SIGN-IN FAILS.', 'خطأ شائع: كتابة عمياء، وخطأ واحد يُفشل الدخول.'],
    ['autofill', ['LET AUTOFILL', 'WORK.'], 'PASSWORD MANAGERS FILL THE FORM IN ONE TAP.', 'دع مدير كلمات المرور يملأ النموذج بلمسة واحدة.', 'NEVER BLOCK PASTE.', 'لا تمنع اللصق أبدًا.', ['MISTAKE:', 'BLOCKING PASTE.'], 'IT BREAKS PASSWORD MANAGERS AND ACCESSIBILITY.', 'خطأ شائع: منع اللصق يعطّل مديري كلمات المرور.'],
    ['passkey', ['PASSKEYS,', 'SAME FORM.'], 'OFFERED BY AUTOFILL. THE PASSWORD STAYS AS A BACKUP.', 'مفاتيح المرور في النموذج نفسه، وكلمة المرور تبقى بديلًا.', 'NO EXTRA SCREEN TO CHOOSE A METHOD.', 'بلا شاشة إضافية لاختيار طريقة الدخول.', ['MISTAKE:', 'A CHOICE SCREEN FIRST.'], 'PEOPLE STOP TO THINK BEFORE THEY CAN SIGN IN.', 'خطأ شائع: شاشة اختيار قبل تسجيل الدخول.'],
    ['error', ['AN ERROR', 'THAT HELPS.'], 'SAY WHAT WENT WRONG AND KEEP THE EMAIL.', 'رسالة واضحة، مع الإبقاء على البريد الإلكتروني.', '"FORGOT PASSWORD?" RIGHT NEXT TO IT.', 'ضع رابط «نسيت كلمة المرور؟» بجانبه.', ['MISTAKE:', 'AN EMPTY FORM.'], '"INVALID INPUT" AND EVERY FIELD CLEARED.', 'خطأ شائع: «إدخال غير صالح» وحقول فارغة من جديد.'],
  ];
  const V = Q.V;
  const vig = (k) => V[k] || V.labels;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'style', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: vig(s[0]) }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: vig(s[0] + 'Mistake') }); items.push({ kind: 'code', part: i, title: ['THE KEY', 'HTML.'], en: 'COPY THESE LINES.', ar: 'انسخ هذه الأسطر.', vig: vig(s[0] + 'Code') }); }); }
  else items = S.map((s) => ({ kind: 'style', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: vig(s[0]) }));
  const PN = [['LABELS', 'التسميات'], ['SHOW PASSWORD', 'إظهار كلمة المرور'], ['AUTOFILL', 'الملء التلقائي'], ['PASSKEYS', 'مفاتيح المرور'], ['ERRORS', 'رسائل الخطأ']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'],
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO DESIGN', 'A LOGIN PAGE?'], accent: 'LOGIN PAGE?', ar: 'كيف تصمّم صفحة تسجيل دخول بالطريقة الصحيحة؟', en: long ? 'THE RIGHT WAY, IN 5 STEPS.' : undefined, art: Q.heroArt, hits: [[0, 'phone', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], [0.8, 'type', 'type'], [2.8, 'type', 'type'], [3.8, 'type', 'type'], [4.7, 'tap', 'click'], [5.1, 'done', 'pop', { pitch: 'D6' }]], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STEP ${i + 1} / 5` })) : undefined,
    label: (i) => `STEP 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['A LOGIN PAGE', 'THAT GETS OUT OF THE WAY.'], ar: 'صفحة دخول لا تعترض طريق المستخدم.', en: 'LABELS · SHOW · AUTOFILL · PASSKEYS · ERRORS', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO DESIGN', 'A LOGIN PAGE?'], ar: 'كيف تصمّم صفحة تسجيل دخول؟', art: () => {} },
  };
}

// "How to set up your beginner dev kit" — 5 tools, each shown in a fictional window (dark gray, never pure black),
// with the beginner mistake to avoid and, in the long film, the first settings / commands to copy.
// Plan checked online on 5 Dec 2026 (daily.dev, DEV Community x2, Medium, GitHub developer-starter-pack-2026,
// Priygop, Jobaaj): one free editor with a couple of extensions, the browser DevTools, a terminal, Git + GitHub,
// an AI assistant once the basics are known. Logos: only the files supplied by Adel (shared/logos-dev), never redrawn.
// Shortcuts and commands are the real ones (Chrome DevTools, PowerShell/zsh aliases, Git, VS Code settings).
export function makeDevkit(M, K) {
  const { E } = M;
  const { F, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const UI = 'Inter', CODE = 'Code';
  const LINE = '#3A3B42', DIM = '#A3A3AC', INK = '#E6E6EA', GRN = '#30A46C', RED = '#E5484D';
  const BG = '#1F2024', BAR = '#2A2B30', SIDE = '#25262B';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const circle = (c, x, y, r, fill, stroke, lw = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
  const ln = (c, col, w, pts) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); };
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const stage = (ctx) => rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);

  // ---------- logos: the supplied files, drawn as they are (Copilot is black: it sits on a light tile) ----------
  const LIGHT = { copilot: true };
  function logo(c, key, cx, cy, s, tile = false) {
    const im = K.IMGS && K.IMGS[key];
    if (tile || LIGHT[key]) rr(c, cx - s * 0.62, cy - s * 0.62, s * 1.24, s * 1.24, s * 0.26, LIGHT[key] ? '#EDEDF0' : '#2E2F35', LIGHT[key] ? null : '#45464E', 1.5);
    if (!im) return;
    const k = Math.min(s / im.width, s / im.height) * (LIGHT[key] ? 0.82 : 1), w = im.width * k, h = im.height * k;
    c.drawImage(im, cx - w / 2, cy - h / 2, w, h);
  }
  // logo row + tool name, above the window
  function brand(ctx, keys, name, x, y, p) {
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(0, (1 - Math.min(1, p)) * 14);
    let cx = x + 26; keys.forEach((k) => { logo(ctx, k, cx, y, 46, LIGHT[k]); cx += LIGHT[k] ? 70 : 60; });
    T(ctx, name, cx - 8, y + 11, 30, 700, '#FFFFFF', 'left', UI);
    ctx.restore();
  }

  // ---------- window chrome (local coords, 0,0 top-left) ----------
  function chrome(c, w, h, title, bg = BG) {
    c.save(); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 18; rr(c, 0, 0, w, h, 14, bg); c.restore();
    c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 14); c.clip();
    c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = BAR; c.fillRect(0, 0, w, 44); c.fillStyle = LINE; c.fillRect(0, 44, w, 1);
    ['#5A5B63', '#5A5B63', '#5A5B63'].forEach((col, i) => circle(c, 24 + i * 22, 22, 6.5, col));
    if (title) T(c, title, w / 2, 28, 15, 500, DIM, 'center', UI);
  }
  const endChrome = (c, w, h) => { c.restore(); rr(c, 0, 0, w, h, 14, null, '#45464E', 1.5); };

  // ---------- code text: a tiny tokenizer (JS / JSON / shell) ----------
  const KW = /^(function|const|let|return|for|of|if|true|false|document|null)$/;
  function tokens(s, lang) {
    if (lang === 'sh') {
      const m = /^([^$#]*\$ )?(.*?)(\s+#.*)?$/.exec(s); const out = [];
      if (m[1]) out.push([m[1], '#7DB7FF']);
      const cmd = m[2]; const i = cmd.indexOf(' ');
      if (cmd) { if (m[1] || /^(git|pwd|ls|cd|mkdir|code|npm)\b/.test(cmd)) { out.push([i < 0 ? cmd : cmd.slice(0, i), '#FFFFFF']); if (i >= 0) out.push([cmd.slice(i), '#C8E1FF']); } else out.push([cmd, DIM]); }
      if (m[3]) out.push([m[3], '#7C7F88']);
      return out;
    }
    const out = []; const re = /("(?:[^"\\]|\\.)*"|'[^']*')|(\/\/.*$)|([A-Za-z_][A-Za-z0-9_.]*)|(\d+)|(\s+)|(.)/g; let m;
    while ((m = re.exec(s))) {
      if (m[1]) out.push([m[1], lang === 'json' && s.slice(m.index + m[1].length).trimStart().startsWith(':') ? '#93C5FD' : '#86EFAC']);
      else if (m[2]) out.push([m[2], '#7C7F88']);
      else if (m[3]) out.push([m[3], KW.test(m[3]) ? '#7DB7FF' : s[m.index + m[3].length] === '(' ? '#F9E07A' : INK]);
      else if (m[4]) out.push([m[4], '#F9E07A']);
      else out.push([m[0], m[5] ? INK : '#B4B6BE']);
    }
    return out;
  }
  function code(c, s, x, y, fs, lang = 'js', alpha = 1, w = 400) {
    if (alpha <= 0) return; c.save(); c.globalAlpha *= alpha; c.font = `${w} ${fs}px ${CODE}`; let cx = x;
    tokens(s, lang).forEach(([t, col]) => { T(c, t, cx, y, fs, w, col, 'left', CODE); cx += c.measureText(t).width; });
    c.restore(); return cx;
  }
  const typed = (s, v, a, dur) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, (v - a) / dur))));
  function keycap(c, s, x, y, size = 20, p = 1) {
    if (p <= 0) return 0; c.font = `600 ${size}px ${UI}`; const w = c.measureText(s).width + size * 1.1, h = size * 1.8;
    c.save(); c.globalAlpha *= Math.min(1, p); rr(c, x, y - h + 4, w, h, 8, '#3A3B42'); rr(c, x, y - h, w, h, 8, '#4A4B52', '#5E5F67', 1.2); T(c, s, x + w / 2, y - h / 2 + size * 0.36, size, 600, '#FFFFFF', 'center', UI); c.restore(); return w;
  }
  const keys = (c, arr, x, y, size, p = 1) => { arr.forEach((k, i) => { if (i) { T(c, '+', x + 6, y - size * 0.5, size, 600, DIM, 'left', UI); x += size * 1.1; } x += keycap(c, k, x, y, size, p) + 4; }); return x; };
  function cursorAt(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); K.cursor(c, 0, 0); c.restore(); }

  // =====================================================================================================
  // the five windows, 860 x 600 local units
  // =====================================================================================================
  const WW = 860, WH = 600;
  const EXT = [['prettier', 'Prettier', 'Formats your code'], ['eslint', 'ESLint', 'Finds problems in your JS']];
  const MESSY = ['function greet(name){', 'const msg="Hi, "+name', '      return msg}'];
  const CLEAN = ['function greet(name) {', '  const msg = "Hi, " + name;', '  return msg;', '}'];
  const JUNK = ['Theme Pack Pro', 'Snippets Plus', 'Rainbow Tabs', 'Icon Theme 9', 'Fancy Cursor', 'Bracket Glow', 'Code Time+', 'Emoji Notes', 'Night Theme 4', 'Auto Comment', 'Color Picker X', 'Font Switcher'];
  function vscode(c, v, o = {}) {
    chrome(c, WW, WH, 'app.js — my-site');
    // activity bar + side panel
    c.fillStyle = SIDE; c.fillRect(0, 45, 56, WH - 45 - 28);
    [['files', 84], ['search', 136], ['ext', 188]].forEach(([k, y]) => {
      const on = k === 'ext', col = on ? '#FFFFFF' : '#7C7F88';
      if (on) { c.fillStyle = '#FFFFFF'; c.fillRect(0, y - 20, 3, 40); }
      if (k === 'files') { rr(c, 18, y - 13, 18, 24, 3, null, col, 2); } else if (k === 'search') { circle(c, 26, y - 3, 8, null, col, 2.2); ln(c, col, 2.2, [[32, y + 3], [38, y + 9]]); } else { [[17, y - 12], [29, y - 12], [17, y], [29, y]].forEach(([x, yy], i) => rr(c, x, yy, 10, 10, 2, i === 1 ? null : col, i === 1 ? col : null, 2)); }
    });
    c.fillStyle = '#222328'; c.fillRect(56, 45, 300, WH - 45 - 28); c.fillStyle = LINE; c.fillRect(356, 45, 1, WH - 45 - 28);
    T(c, 'EXTENSIONS', 76, 78, 13, 600, DIM, 'left', UI);
    const junk = o.junk, fixd = !junk;
    rr(c, 70, 92, 272, 32, 6, '#2C2D33', '#3A3B42', 1); T(c, 'Search extensions', 82, 113, 13.5, 500, '#6B6E78', 'left', UI);
    T(c, `INSTALLED`, 76, 154, 12.5, 700, DIM, 'left', UI);
    rr(c, 300, 140, 34, 20, 10, '#3A3B42'); T(c, junk ? '30' : '2', 317, 155, 12, 700, INK, 'center', UI);
    if (fixd) EXT.forEach(([k, a, b], i) => { const p = o.still ? 1 : sp(v, 0.8 + i * 0.4); if (p <= 0) return; const y = 172 + i * 74; c.save(); c.globalAlpha *= p; c.translate((1 - p) * 20, 0); if (i === 0) rr(c, 58, y, 296, 68, 0, '#2C3240'); logo(c, k, 100, y + 34, 38); T(c, a, 134, y + 30, 16, 600, '#FFFFFF', 'left', UI); T(c, b, 134, y + 52, 13, 500, DIM, 'left', UI); c.restore(); });
    else JUNK.forEach((s, i) => { const y = 172 + i * 31; rr(c, 76, y + 4, 20, 20, 5, ['#3B4A66', '#4A3B3B', '#3B5A4A', '#55503A'][i % 4]); T(c, s, 106, y + 20, 13.5, 500, INK, 'left', UI); });
    // editor
    c.fillStyle = BG; c.fillRect(357, 45, WW - 357, WH - 45 - 28);
    c.fillStyle = '#26272C'; c.fillRect(357, 45, WW - 357, 38); c.fillStyle = BG; c.fillRect(357, 45, 130, 38); c.fillStyle = '#3B82F6'; c.fillRect(357, 45, 130, 2);
    T(c, 'app.js', 378, 70, 14, 500, '#FFFFFF', 'left', UI); T(c, junk && !o.still ? '●' : '×', 470, 70, 14, 500, DIM, 'center', UI);
    const saved = o.clean || (!junk && !o.messy && (o.still || v > 3.0)), mix = o.still || o.clean ? 1 : ez(v, 3.0, 3.6, E.outCubic);
    const L = saved ? CLEAN : MESSY;
    L.forEach((s, i) => { const y = 124 + i * 32; T(c, String(i + 1), 392, y, 15, 400, '#5B5E68', 'right', CODE); code(c, s, 410, y, 17, 'js', saved ? mix : 1); });
    if (!o.still && !o.clean && !junk && v > 2.4 && v < 3.6) { const p = sp(v, 2.4) * (1 - ez(v, 3.3, 3.6)); c.save(); c.globalAlpha *= p; keys(c, ['Ctrl', 'S'], 600, 330, 20); c.restore(); }
    if (junk) { // slow start + notifications piling up
      const sp1 = (v * 0.9) % TAU; c.save(); c.strokeStyle = '#7DB7FF'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(400, 300, 12, sp1, sp1 + 4); c.stroke(); c.restore();
      T(c, 'Activating extensions…', 424, 306, 15, 500, DIM, 'left', UI);
      ['Theme Pack Pro: rate us!', 'Snippets Plus has an update', 'Sign in to sync settings'].forEach((s, i) => { const p = o.still ? 1 : sp(v, 1.6 + i * 0.7); if (p <= 0) return; const y = 392 + i * 58; c.save(); c.globalAlpha *= p; c.translate((1 - p) * 30, 0); rr(c, 470, y, 370, 48, 8, '#2C2D33', '#45464E', 1); circle(c, 494, y + 24, 8, '#3B82F6'); T(c, 'i', 494, y + 29, 12, 700, '#FFFFFF', 'center', UI); T(c, s, 512, y + 30, 14, 500, INK, 'left', UI); c.restore(); });
    }
    // status bar
    c.fillStyle = '#26272C'; c.fillRect(0, WH - 28, WW, 28); c.fillStyle = LINE; c.fillRect(0, WH - 28, WW, 1);
    T(c, 'main', 30, WH - 9, 13, 500, DIM, 'left', UI); T(c, junk ? '30 extensions' : (saved ? 'Prettier  ✓' : 'Prettier'), WW - 18, WH - 9, 13, 500, saved && !junk ? '#86EFAC' : DIM, 'right', UI);
    endChrome(c, WW, WH);
  }

  // ---- browser + DevTools ----
  function browser(c, v, o = {}) {
    chrome(c, WW, WH, null, '#26272C');
    // tab + address bar
    rr(c, 92, 8, 200, 36, 10, BG); T(c, 'My site', 116, 31, 14, 500, INK, 'left', UI);
    c.fillStyle = BG; c.fillRect(0, 45, WW, 44); rr(c, 60, 53, 600, 28, 14, '#2C2D33'); T(c, 'localhost:3000', 82, 72, 14, 500, DIM, 'left', UI);
    ln(c, '#7C7F88', 2, [[28, 67], [20, 67]]); ln(c, '#7C7F88', 2, [[24, 63], [20, 67], [24, 71]]);
    // the page (light, fictional)
    const devOpen = !o.closed, top = 89, ph = devOpen ? 200 : WH - 89;
    c.fillStyle = '#F7F8FA'; c.fillRect(0, top, WW, ph);
    T(c, 'Join the newsletter', 60, top + 58, 26, 700, '#111827', 'left', UI);
    T(c, 'One email a week. No spam.', 60, top + 88, 15, 500, '#6B7280', 'left', UI);
    rr(c, 60, top + 112, 300, 48, 10, '#FFFFFF', '#D1D5DB', 1.5); T(c, 'you@example.com', 76, top + 142, 15, 500, '#9CA3AF', 'left', UI);
    const bx = 376, by = top + 112, bw = 150, bh = 48;
    rr(c, bx, by, bw, bh, 10, '#2563EB'); T(c, 'Subscribe', bx + bw / 2, by + 30, 16, 600, '#FFFFFF', 'center', UI);
    if (o.closed) { // clicking, nothing happens
      [0, 1, 2].forEach((i) => { const a = 1.4 + i * 1.6, r = ez(v, a, a + 0.8, E.outCubic); if (!o.still && r > 0 && r < 1) circle(c, bx + 100, by + 28, 10 + 40 * r, null, `rgba(37,99,235,${1 - r})`, 3); });
      cursorAt(c, bx + 96, by + 24, 0.9);
      T(c, '(nothing happens)', bx + bw / 2, by + 90, 15, 500, '#9CA3AF', 'center', UI);
      [['console.log("here 1")', 0.6], ['console.log("here 2")', 1.2], ['console.log("here???")', 1.8]].forEach(([s, a], i) => { const p = o.still ? 1 : sp(v, a); if (p <= 0) return; c.save(); c.globalAlpha *= p; const x = 70 + i * 30, y = 380 + i * 62; rr(c, x, y, 420, 46, 10, BG, '#45464E', 1.2); code(c, s, x + 18, y + 30, 17); c.restore(); });
      endChrome(c, WW, WH); return;
    }
    // inspect highlight
    const hp = o.still ? 1 : ez(v, 1.4, 1.8);
    if (!o.still && !o.console) { const k = ez(v, 0.6, 1.4, E.inOutCubic); cursorAt(c, 760 + (bx + 100 - 760) * k, 260 + (by + 30 - 260) * k, 0.9); }
    if (hp > 0 && !o.console) {
      c.save(); c.globalAlpha *= hp; c.fillStyle = 'rgba(147,196,125,0.55)'; c.fillRect(bx, by, bw, bh); c.fillStyle = 'rgba(111,168,220,0.66)'; c.fillRect(bx + 24, by + 12, bw - 48, bh - 24);
      rr(c, bx, by - 40, 196, 30, 6, '#FFFFFF', '#D1D5DB', 1); T(c, 'button.btn', bx + 12, by - 20, 13.5, 600, '#9B3FB0', 'left', CODE); T(c, '150 × 48', bx + 184, by - 20, 13, 500, '#6B7280', 'right', CODE); c.restore();
    }
    // DevTools panel
    const dy = top + ph; c.fillStyle = BG; c.fillRect(0, dy, WW, WH - dy); c.fillStyle = LINE; c.fillRect(0, dy, WW, 1);
    const tabs = ['Elements', 'Console', 'Sources', 'Network']; let tx = 20; const act = o.console ? 1 : 0;
    tabs.forEach((s, i) => { c.font = `500 14px ${UI}`; const w = c.measureText(s).width; T(c, s, tx, dy + 26, 14, 500, i === act ? '#FFFFFF' : DIM, 'left', UI); if (i === act) { c.fillStyle = '#7DB7FF'; c.fillRect(tx - 4, dy + 36, w + 8, 2); } tx += w + 30; });
    c.fillStyle = LINE; c.fillRect(0, dy + 38, WW, 1);
    if (!o.console) {
      const rows = [['<body>', 0], ['<h1>Join the newsletter</h1>', 1], ['<input type="email">', 1], ['<button class="btn">Subscribe</button>', 1], ['</body>', 0]];
      rows.forEach(([s, ind], i) => { const y = dy + 66 + i * 26; if (i === 3 && hp > 0) { c.save(); c.globalAlpha *= hp; c.fillStyle = '#2F3B52'; c.fillRect(0, y - 18, 520, 26); c.restore(); } htmlLine(c, s, 18 + ind * 22, y, 14.5); });
      c.fillStyle = LINE; c.fillRect(520, dy + 39, 1, WH - dy - 39);
      T(c, 'Styles', 536, dy + 62, 13, 600, DIM, 'left', UI);
      const st = ['.btn {', '  padding: 12px 24px;', '  background: #2563EB;', '  border-radius: 10px;', '}'];
      st.forEach((s, i) => { const p = o.still ? 1 : ez(v, 2.0 + i * 0.15, 2.4 + i * 0.15); cssLine(c, s, 536, dy + 92 + i * 24, 14, p); });
    }
    // console drawer: the real error and its line
    const cp = o.still || o.console ? 1 : sp(v, 4.4);
    if (cp > 0) {
      const cy0 = o.console ? dy + 39 : WH - 86;
      c.save(); c.globalAlpha *= Math.min(1, cp);
      c.fillStyle = '#26272C'; c.fillRect(0, cy0, WW, o.console ? 120 : 86); c.fillStyle = LINE; c.fillRect(0, cy0, WW, 1);
      if (!o.console) T(c, 'Console', 18, cy0 + 22, 13, 600, DIM, 'left', UI);
      const ey = cy0 + (o.console ? 20 : 34); c.fillStyle = 'rgba(229,72,77,0.16)'; c.fillRect(0, ey, WW, 48); c.fillStyle = 'rgba(229,72,77,0.5)'; c.fillRect(0, ey, WW, 1); c.fillRect(0, ey + 48, WW, 1);
      circle(c, 26, ey + 24, 8, RED); T(c, '×', 26, ey + 29, 13, 700, '#FFFFFF', 'center', UI);
      T(c, 'Uncaught TypeError: Cannot read properties of null', 44, ey + 21, 14, 500, '#FCA5A5', 'left', CODE);
      T(c, "(reading 'addEventListener')", 44, ey + 41, 14, 500, '#FCA5A5', 'left', CODE);
      T(c, 'app.js:12', WW - 20, ey + 21, 14, 500, '#C8E1FF', 'right', CODE); c.fillStyle = '#C8E1FF'; c.fillRect(WW - 20 - 76, ey + 25, 76, 1.2);
      if (o.console) { c.font = `400 15px ${CODE}`; const x1 = 44 + c.measureText('12  document.querySelector(').width, w1 = c.measureText('"#sumbit"').width; rr(c, x1 - 3, ey + 74, w1 + 6, 26, 4, 'rgba(249,224,122,0.22)'); code(c, '12  document.querySelector("#sumbit")', 44, ey + 92, 15); T(c, 'typo: #submit', x1 + w1 + 30, ey + 92, 14, 600, '#F9E07A', 'left', UI); }
      c.restore();
    }
    endChrome(c, WW, WH);
  }
  function htmlLine(c, s, x, y, fs) {
    c.font = `400 ${fs}px ${CODE}`; const re = /(<\/?[a-z0-9]+)|( [a-z-]+=)|("[^"]*")|(>)|([^<>"]+)/g; let m;
    while ((m = re.exec(s))) { const col = m[1] || m[4] ? '#7DB7FF' : m[2] ? '#93C5FD' : m[3] ? '#F9E07A' : INK; T(c, m[0], x, y, fs, 400, m[2] ? '#9CDCFE' : col, 'left', CODE); x += c.measureText(m[0]).width; }
  }
  function cssLine(c, s, x, y, fs, p) {
    if (p <= 0) return; c.save(); c.globalAlpha *= p; c.font = `400 ${fs}px ${CODE}`; const m = /^(\s*)([a-z-]+)(:)(.*)$/.exec(s);
    if (m) { let cx = x; [[m[1], INK], [m[2], '#9CDCFE'], [m[3], INK], [m[4], '#F9E07A']].forEach(([t, col]) => { T(c, t, cx, y, fs, 400, col, 'left', CODE); cx += c.measureText(t).width; }); const hx = /#[0-9A-F]{6}/.exec(s); if (hx) rr(c, cx + 8, y - 12, 14, 14, 3, hx[0], '#FFFFFF', 1); }
    else T(c, s, x, y, fs, 400, INK, 'left', CODE);
    c.restore();
  }

  // ---- terminal ----
  const TERM = [['~ $ ', 'cd projects'], ['~/projects $ ', 'ls'], [null, 'my-site    portfolio    notes'], ['~/projects $ ', 'cd my-site'], ['~/projects/my-site $ ', 'code .']];
  function terminal(c, v, o = {}) {
    chrome(c, WW, WH, o.title || 'Terminal');
    const lines = o.lines || TERM, fs = 22, lh = 46; let t = 0.8;
    lines.forEach(([pr, cmd], i) => {
      const y = 100 + i * lh, a = t; t += pr ? 0.35 + cmd.length * 0.06 + 0.5 : 0.3;
      if (!o.still && v < a) return;
      const s = pr && !o.still ? typed(cmd, v, a, cmd.length * 0.06 + 0.2) : cmd;
      let end = 30; if (pr) end = code(c, pr + s, 30, y, fs, 'sh', 1, 500); else T(c, cmd, 30, y, fs, 500, DIM, 'left', CODE);
      const last = i === lines.length - 1;
      if (pr && last && (o.still ? true : Math.floor(v * 2) % 2 === 0)) { c.fillStyle = '#E6E6EA'; c.fillRect((end || 30) + 4, y - fs + 2, fs * 0.55, fs + 4); }
    });
    if (o.opens) { const p = o.still ? 1 : sp(v, t + 0.2); if (p > 0) { c.save(); c.globalAlpha *= p; c.translate(0, (1 - p) * 20); rr(c, 30, WH - 130, 520, 86, 14, '#26272C', '#45464E', 1.2); logo(c, 'vscode', 80, WH - 87, 46); T(c, 'my-site opens in VS Code', 124, WH - 92, 19, 600, '#FFFFFF', 'left', UI); T(c, 'in the right folder, in one line', 124, WH - 66, 15, 500, DIM, 'left', UI); c.restore(); } }
    if (o.tab) { const p = o.still ? 1 : sp(v, 3.2); if (p > 0) { c.save(); c.globalAlpha *= p; keycap(c, 'Tab', 30, 260, 22); T(c, 'completes the folder names for you', 110, 248, 18, 500, DIM, 'left', UI); c.restore(); } }
    endChrome(c, WW, WH);
  }
  // fear of the terminal: clicking folder after folder
  function folders(c, v, o = {}) {
    chrome(c, WW, WH, 'Files');
    const path = ['Documents', 'Web', 'Projects', '2026', 'my-site'];
    const n = o.still ? path.length : Math.min(path.length, Math.max(1, Math.floor((v - 0.6) / 1.1) + 1));
    c.fillStyle = '#26272C'; c.fillRect(0, 45, WW, 50); let x = 24;
    path.slice(0, n).forEach((s, i) => { if (i) { T(c, '›', x, 77, 18, 500, DIM, 'left', UI); x += 22; } c.font = `500 16px ${UI}`; T(c, s, x, 77, 16, 500, i === n - 1 ? '#FFFFFF' : DIM, 'left', UI); x += c.measureText(s).width + 12; });
    const items = n < path.length ? [path[n], 'Old stuff', 'Downloads (2)', 'New folder', 'Untitled', 'Backup'] : ['index.html', 'style.css', 'app.js'];
    items.forEach((s, i) => {
      const cx = 110 + (i % 4) * 190, cy = 190 + Math.floor(i / 4) * 170, file = n >= path.length;
      if (file) { rr(c, cx - 30, cy - 42, 60, 76, 6, '#3A3B42', '#5A5B63', 1.2); T(c, s.split('.')[1].toUpperCase(), cx, cy + 8, 13, 700, DIM, 'center', UI); }
      else { rr(c, cx - 46, cy - 30, 40, 14, 4, '#5B7BA8'); rr(c, cx - 46, cy - 22, 92, 60, 6, i === 0 ? '#7DA2D6' : '#5B7BA8'); }
      T(c, s, cx, cy + 64, 15, 500, INK, 'center', UI);
    });
    if (!o.still && n < path.length) { const ph = ((v - 0.6) % 1.1) / 1.1; cursorAt(c, 120 + 30 * (1 - ph), 200 + 20 * (1 - ph), 0.9); if (ph > 0.6 && ph < 0.9) { circle(c, 112, 192, 12 + 30 * (ph - 0.6) / 0.3, null, `rgba(255,255,255,${0.9 - (ph - 0.6) * 3})`, 2.5); } }
    T(c, `${o.still ? path.length : n} double-clicks…`, WW - 30, WH - 30, 17, 600, '#FCA5A5', 'right', UI);
    endChrome(c, WW, WH);
  }

  // ---- Git + GitHub ----
  const COMMITS = [['Add contact form', 'now'], ['Style the header', '2 days ago'], ['First page', '5 days ago']];
  function git(c, v, o = {}) {
    // terminal strip
    c.save(); chrome(c, WW, 240, 'Terminal — my-site');
    const cmds = [['~/my-site $ ', 'git add .'], ['~/my-site $ ', 'git commit -m "Add contact form"'], ['~/my-site $ ', 'git push']];
    let t = 0.6; cmds.forEach(([pr, cmd], i) => { const a = t; t += 0.35 + cmd.length * 0.045 + 0.45; if (!o.still && v < a) return; code(c, pr + (o.still ? cmd : typed(cmd, v, a, cmd.length * 0.045 + 0.2)), 26, 92 + i * 50, 21, 'sh', 1, 500); });
    endChrome(c, WW, 240); c.restore();
    const tc = 0.6 + (0.35 + 9 * 0.045 + 0.45) + (0.35 + 31 * 0.045 + 0.45), tp = tc + 0.35 + 8 * 0.045 + 0.4;
    // history (left)
    c.save(); c.translate(0, 270); chrome(c, 420, 330, 'History');
    const nc = o.still || v > tc ? 3 : 2;
    COMMITS.slice(3 - nc).forEach(([m, d], i) => {
      const y = 94 + i * 76, fresh = nc === 3 && i === 0, p = fresh && !o.still ? sp(v, tc) : 1;
      c.save(); c.globalAlpha *= p; if (i < nc - 1) { c.fillStyle = '#4A4B52'; c.fillRect(39, y, 3, 76); }
      circle(c, 40, y, 11, fresh ? '#3B82F6' : '#5A5B63', fresh ? '#93C5FD' : null, 3);
      T(c, m, 66, y + 2, 18, 600, '#FFFFFF', 'left', UI); T(c, d, 66, y + 26, 14, 500, DIM, 'left', UI); c.restore();
    });
    endChrome(c, 420, 330); c.restore();
    // GitHub repo card (right)
    const gp = o.still ? 1 : sp(v, tp);
    c.save(); c.translate(440, 270); chrome(c, 420, 330, 'github.com');
    c.save(); c.globalAlpha *= Math.max(0.25, Math.min(1, gp));
    logo(c, 'github', 46, 96, 40); T(c, 'you / my-site', 80, 104, 20, 700, '#FFFFFF', 'left', UI);
    rr(c, 24, 138, 92, 28, 14, '#2C2D33', '#45464E', 1); T(c, 'main', 70, 157, 13.5, 600, INK, 'center', UI);
    T(c, `${gp > 0.5 ? 3 : 2} commits`, 132, 157, 14, 500, DIM, 'left', UI);
    rr(c, 24, 186, 372, 120, 10, '#26272C', '#3A3B42', 1);
    T(c, gp > 0.5 ? 'Add contact form' : 'Style the header', 42, 220, 15, 600, '#FFFFFF', 'left', UI); T(c, gp > 0.5 ? 'now' : '2 days ago', 380, 220, 13, 500, DIM, 'right', UI);
    ['index.html', 'style.css', 'app.js'].forEach((s, i) => T(c, s, 42, 252 + i * 22, 14, 500, '#C8E1FF', 'left', CODE));
    c.restore(); endChrome(c, 420, 330); c.restore();
  }
  function zips(c, v, o = {}) {
    chrome(c, WW, WH, 'my-site — Downloads');
    const Z = ['my-site.zip', 'my-site-final.zip', 'my-site-final-v2.zip', 'my-site-final-v3-REAL.zip', 'my-site-final-v3-REAL (1).zip', 'my-site-OLD-dont-touch.zip'];
    T(c, 'Name', 30, 80, 13, 600, DIM, 'left', UI); T(c, 'Modified', WW - 30, 80, 13, 600, DIM, 'right', UI); c.fillStyle = LINE; c.fillRect(0, 92, WW, 1);
    Z.forEach((s, i) => { const p = o.still ? 1 : sp(v, 0.5 + i * 0.35); if (p <= 0) return; const y = 132 + i * 62; c.save(); c.globalAlpha *= p; c.translate((1 - p) * 20, 0); rr(c, 30, y - 26, 34, 40, 5, '#3A3B42', '#5A5B63', 1); ln(c, '#8A8B93', 2, [[47, y - 22], [47, y + 6]]); T(c, s, 82, y + 2, 18, 500, INK, 'left', UI); T(c, ['Mon', 'Tue', 'Tue', 'Wed', 'Wed', 'Thu'][i], WW - 30, y + 2, 15, 500, DIM, 'right', UI); c.restore(); });
    const q = o.still ? 1 : sp(v, 3.0); if (q > 0) { c.save(); c.globalAlpha *= q; rr(c, 520, 300, 300, 60, 30, 'rgba(229,72,77,0.18)', RED, 2); T(c, 'Which one works?', 670, 337, 19, 700, '#FCA5A5', 'center', UI); c.restore(); }
    endChrome(c, WW, WH);
  }
  function gitLog(c, v, o = {}) {
    terminal(c, v, { ...o, title: 'Terminal — my-site', lines: [['~/my-site $ ', 'git log --oneline'], [null, 'a1f3c2d  Add contact form'], [null, '9be41d0  Style the header'], [null, '4c02e7a  First page'], ['~/my-site $ ', 'git status'], [null, 'nothing to commit, working tree clean']] });
  }

  // ---- AI assistant: explain, don't think for you ----
  const FN = ['function total(items) {', '  let sum = 0;', '  for (const item of items) {', '    sum += item.price;', '  }', '  return sum;', '}'];
  function ai(c, v, o = {}) {
    chrome(c, WW, WH, 'cart.js — my-site');
    c.fillStyle = LINE; c.fillRect(500, 45, 1, WH - 45);
    // editor (left): you write, the assistant suggests in gray
    const ghost = o.still ? 1 : ez(v, 1.0, 1.4), acc = o.still ? 1 : ez(v, 2.2, 2.4);
    FN.forEach((s, i) => { const y = 100 + i * 34; T(c, String(i + 1), 34, y, 15, 400, '#5B5E68', 'right', CODE); const isG = i === 3 || i === 5; if (!isG) code(c, s, 50, y, 17); else if (acc > 0.5) code(c, s, 50, y, 17); else if (ghost > 0) T(c, s, 50, y, 17, 400, `rgba(160,162,170,${0.75 * ghost})`, 'left', CODE); });
    if (!o.still && v > 1.4 && v < 2.4) { c.save(); c.globalAlpha *= sp(v, 1.4) * (1 - ez(v, 2.2, 2.4)); keycap(c, 'Tab', 300, 248, 18); T(c, 'accept', 360, 238, 15, 500, DIM, 'left', UI); c.restore(); }
    const sel = o.still ? 1 : ez(v, 2.8, 3.2); if (sel > 0) { c.save(); c.globalAlpha *= 0.35 * sel; c.fillStyle = '#3B82F6'; c.fillRect(48, 100 + 3 * 34 - 22, 210, 30); c.restore(); }
    // chat (right)
    T(c, 'AI ASSISTANT', 524, 80, 12.5, 700, DIM, 'left', UI); logo(c, 'copilot', 826, 74, 22);
    const q = o.still ? 1 : sp(v, 3.4), a = o.still ? 1 : sp(v, 4.6);
    if (q > 0) { c.save(); c.globalAlpha *= q; rr(c, 610, 104, 226, 48, 14, '#2F3B52'); T(c, 'Why += here?', 628, 134, 16, 600, '#FFFFFF', 'left', UI); c.restore(); }
    if (a > 0) {
      c.save(); c.globalAlpha *= a; rr(c, 520, 170, 316, 196, 14, '#2A2B30', '#3A3B42', 1);
      code(c, 'sum += x', 538, 204, 16); T(c, 'is short for', 625, 204, 15, 500, INK, 'left', UI);
      code(c, 'sum = sum + x', 538, 232, 16);
      ['It adds each price to the total.', 'Try it with 2 items and check', 'the result in the console.'].forEach((s, i) => T(c, s, 538, 268 + i * 26, 15, 500, INK, 'left', UI));
      c.restore();
    }
    const yp = o.still ? 1 : sp(v, 6.0); if (yp > 0) { c.save(); c.globalAlpha *= yp; rr(c, 520, 392, 316, 46, 12, 'rgba(48,164,108,0.16)', GRN, 1.5); T(c, 'Now you can explain it.', 678, 421, 15, 600, '#86EFAC', 'center', UI); c.restore(); }
    rr(c, 520, WH - 64, 316, 42, 10, '#26272C', '#45464E', 1); T(c, 'Ask a question…', 536, WH - 37, 14, 500, '#6B6E78', 'left', UI);
    endChrome(c, WW, WH);
  }
  function aiBlind(c, v, o = {}) {
    chrome(c, WW, WH, 'cart.js — my-site');
    const n = o.still ? 15 : Math.min(15, Math.floor(ez(v, 0.6, 4.0, (q) => q) * 15));
    const rnd = (i) => 120 + ((i * 97) % 9) * 40;
    for (let i = 0; i < 15; i++) { const y = 80 + i * 24; T(c, String(i + 41), 34, y + 6, 12, 400, '#5B5E68', 'right', CODE); rr(c, 50 + (i % 3) * 18, y - 4, rnd(i) + 120, 10, 5, i < n ? '#5E626E' : 'rgba(160,162,170,0.25)'); }
    if (!o.still && v < 4.2) [0, 1, 2].forEach((i) => { const p = sp(v, 0.8 + i * 1.0) * (1 - ez(v, 3.8, 4.2)); if (p > 0) { c.save(); c.globalAlpha *= p; keycap(c, 'Tab', 560 + i * 80, 140, 22); c.restore(); } });
    const e = o.still ? 1 : sp(v, 4.6);
    if (e > 0) { c.save(); c.globalAlpha *= e; const ey = 450; c.fillStyle = 'rgba(229,72,77,0.16)'; c.fillRect(0, ey, WW, 54); c.fillStyle = 'rgba(229,72,77,0.5)'; c.fillRect(0, ey, WW, 1); circle(c, 26, ey + 27, 8, RED); T(c, '×', 26, ey + 32, 13, 700, '#FFFFFF', 'center', UI); T(c, 'TypeError: items.reduce is not a function', 46, ey + 33, 16, 500, '#FCA5A5', 'left', CODE); rr(c, 560, 520, 270, 48, 24, '#2A2B30', '#45464E', 1); T(c, 'What does this code do?', 695, 550, 15, 600, INK, 'center', UI); c.restore(); }
    endChrome(c, WW, WH);
  }

  // =====================================================================================================
  // vignettes (Short coords: stage 80..1000 x 330..1120; window at 110, 420)
  // =====================================================================================================
  const WX = 110, WY = 420;
  const at = (ctx, v, fn, still = false) => { const pa = ez(v, 0.2, 0.9, E.outCubic); ctx.save(); ctx.globalAlpha *= pa; ctx.translate(WX, WY + (1 - pa) * 40); fn(); ctx.restore(); };
  const BR = { vscode: [['vscode'], 'Visual Studio Code'], chrome: [['chrome'], 'Chrome DevTools'], term: [['wterm', 'mterm'], 'Terminal'], git: [['git', 'github'], 'Git + GitHub'], ai: [['copilot'], 'AI assistant · e.g. Copilot'] };
  const DRAW = { vscode, chrome: browser, term: (c, v, o) => terminal(c, v, { opens: true, ...o }), git, ai };
  const HT = { vscode: [[0.8, 'ext', 'pop', { pitch: 'D5' }], [1.2, 'ext', 'pop', { pitch: 'E5' }], [2.4, 'save', 'click'], [3.0, 'format', 'tok', { pitch: 'A5' }]],
    chrome: [[0.6, 'cursor', 'whoosh', { len: 0.25 }], [1.4, 'inspect', 'pop', { pitch: 'D5' }], [2.0, 'styles', 'tick'], [4.4, 'error', 'thud', { pitch: 'C3' }]],
    term: [[0.8, 'type', 'type'], [2.4, 'type', 'type'], [3.6, 'type', 'type'], [5.0, 'type', 'type'], [6.4, 'opens', 'pop', { pitch: 'A5' }]],
    git: [[0.6, 'type', 'type'], [1.8, 'type', 'type'], [4.0, 'commit', 'pop', { pitch: 'D5' }], [4.0, 'type', 'type'], [5.1, 'push', 'whoosh', { len: 0.4 }], [5.2, 'github', 'bell', { pitch: 'A5' }]],
    ai: [[1.0, 'ghost', 'tick'], [2.2, 'tab', 'click'], [3.4, 'ask', 'pop', { pitch: 'D5' }], [4.6, 'answer', 'pop', { pitch: 'E5' }], [6.0, 'ok', 'bell', { pitch: 'A5' }]] };
  const V = {};
  Object.keys(DRAW).forEach((key) => {
    V[key] = { draw(ctx, v) { stage(ctx); brand(ctx, ...BR[key], 112, 378, ez(v, 0.3, 1.0)); at(ctx, v, () => DRAW[key](ctx, v)); }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [0.4, 'logo', 'tick'], ...HT[key]] };
  });

  // ---------- mistakes (long): the bad state, then the fix ----------
  const FX = 8;
  const verdict = (ctx, bad, good, v, a = FX) => { const k = ez(v, a, a + 0.6); ctx.font = `600 23px ${F.title}`; const s = k < 0.5 ? bad : good, w = ctx.measureText(s).width + 48; rr(ctx, 540 - w / 2, 1046, w, 50, 25, 'rgba(15,17,21,0.94)'); T(ctx, s, 540, 1079, 23, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const mistake = (key, bad, good, badT, goodT) => ({ draw(ctx, v) {
    stage(ctx); brand(ctx, ...BR[key], 112, 378, ez(v, 0.3, 1.0));
    const k = ez(v, FX, FX + 0.6) > 0.5;
    at(ctx, v, () => (k ? good : bad)(ctx, k ? 99 : v));
    ok(ctx, 940, 378, k, sp(v, k ? FX + 0.8 : 4.6), 24);
    verdict(ctx, badT, goodT, v);
  }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [1.4, 'bad', 'tick'], [4.6, 'bad', 'thud', { pitch: 'C3' }], [FX, 'fix', 'whoosh', { len: 0.5 }], [FX + 0.8, 'ok', 'pop', { pitch: 'A5' }]] });
  V.vscodeMistake = mistake('vscode', (c, v) => vscode(c, v, { junk: true }), (c) => vscode(c, 0, { still: true }), '30 extensions: slow, and full of popups.', 'Prettier + ESLint. Add the rest later.');
  V.chromeMistake = mistake('chrome', (c, v) => browser(c, v, { closed: true }), (c) => browser(c, 0, { console: true }), 'console.log("here"): still guessing.', 'The Console shows the error and its line.');
  V.termMistake = mistake('term', (c, v) => folders(c, v), (c) => terminal(c, 0, { still: true, tab: true, lines: [['~ $ ', 'cd Documents/Web/Projects/2026/my-site'], ['~/…/my-site $ ', '']] }), 'Folder after folder, with the mouse.', 'One line. Tab completes the names.');
  V.gitMistake = mistake('git', (c, v) => zips(c, v), (c) => gitLog(c, 0, { still: true }), 'Zip copies: which one is the real one?', 'One folder. Every step saved in Git.');
  V.aiMistake = mistake('ai', (c, v) => aiBlind(c, v), (c) => ai(c, 0, { still: true }), 'Code you can’t explain, so you can’t fix it.', 'Small steps you understand.');

  // ---------- the key settings / commands (long) ----------
  function codeCard(ctx, v, file, lines, lang, notes = []) {
    stage(ctx);
    const fs = Math.min(27, Math.floor(700 / (Math.max(...lines.map((l) => l.length)) * 0.6)));
    rr(ctx, 120, 380, 840, 690, 18, '#1B1C20', LINE, 1.5);
    ['#5A5B63', '#5A5B63', '#5A5B63'].forEach((c, i) => circle(ctx, 152 + i * 22, 414, 7, c));
    T(ctx, file, 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
    const lh = fs * 1.9, y0 = 380 + (690 - lines.length * lh) / 2 + fs;
    lines.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.35, 0.6 + i * 0.35); if (p <= 0 || !l) return; ctx.save(); ctx.globalAlpha *= p; code(ctx, l, 160, y0 + i * lh, fs, lang, 1, 500); ctx.restore(); });
    notes.forEach(([s, y], i) => { const p = sp(v, 3.2 + i * 0.4); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; T(ctx, s, 160, y, 18, 500, DIM, 'left', UI); ctx.restore(); } });
  }
  const codeHits = (n) => [[0.3, 'code', 'type'], ...Array.from({ length: n - 1 }, (_, i) => [0.65 + i * 0.35, 'code', 'type'])];
  V.vscodeCode = { draw(ctx, v) { codeCard(ctx, v, 'settings.json', ['{', '  "editor.formatOnSave": true,', '  "editor.defaultFormatter":', '      "esbenp.prettier-vscode"', '}'], 'json', [['Settings › Open Settings (JSON)', 1000]]); }, hits: codeHits(5) };
  V.termCode = { draw(ctx, v) { codeCard(ctx, v, 'Windows Terminal · macOS Terminal', ['pwd            # where am I?', 'ls             # what is in this folder?', 'cd my-site     # go into a folder', 'cd ..          # go back up', 'mkdir notes    # make a new folder', 'code .         # open it in VS Code'], 'sh'); }, hits: codeHits(6) };
  V.gitCode = { draw(ctx, v) { codeCard(ctx, v, 'Terminal — my-site', ['git init', 'git add .', 'git commit -m "First page"', 'git remote add origin <repo URL>', 'git push -u origin main'], 'sh', [['Then each time: add, commit, push.', 1000]]); }, hits: codeHits(5) };
  // shortcuts as keycaps
  const SC = [['Open DevTools', ['F12'], ['Cmd', 'Option', 'I']], ['Inspect an element', ['Ctrl', 'Shift', 'C'], ['Cmd', 'Shift', 'C']], ['Open the Console', ['Ctrl', 'Shift', 'J'], ['Cmd', 'Option', 'J']]];
  V.chromeCode = { draw(ctx, v) {
    stage(ctx); brand(ctx, ...BR.chrome, 112, 378, ez(v, 0.3, 1.0));
    T(ctx, 'WINDOWS', 470, 470, 18, 600, DIM, 'left', F.mono); T(ctx, 'MAC', 740, 470, 18, 600, DIM, 'left', F.mono);
    SC.forEach(([a, w, m], i) => { const p = sp(v, 0.6 + i * 0.6); if (p <= 0) return; const y = 570 + i * 150; ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 30, 0); rr(ctx, 110, y - 62, 860, 116, 16, '#26272C', LINE, 1.2); T(ctx, a, 140, y + 8, 24, 600, '#FFFFFF', 'left', UI); keys(ctx, w, 470, y + 18, 19); keys(ctx, m, 740, y + 18, 19); ctx.restore(); });
    const p = sp(v, 2.8); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; T(ctx, 'Or right-click on the page › Inspect', 540, 1040, 22, 600, '#C8E1FF', 'center', UI); ctx.restore(); }
  }, hits: [[0.6, 'key', 'click'], [1.2, 'key', 'click'], [1.8, 'key', 'click'], [2.8, 'tip', 'tick']] };
  const PR = ['Explain this code line by line.', 'Why does this error happen?', 'Give me a hint, not the answer.', 'How can I test that it works?'];
  V.aiCode = { draw(ctx, v) {
    stage(ctx); brand(ctx, ...BR.ai, 112, 378, ez(v, 0.3, 1.0));
    T(ctx, 'PROMPTS THAT TEACH YOU', 110, 470, 18, 600, DIM, 'left', F.mono);
    PR.forEach((s, i) => { const p = sp(v, 0.6 + i * 0.6); if (p <= 0) return; const y = 510 + i * 128; ctx.save(); ctx.globalAlpha *= p; ctx.translate((1 - p) * 30, 0); ctx.font = `600 27px ${UI}`; const w = ctx.measureText(s).width + 64; rr(ctx, 970 - w, y, w, 88, 22, '#2F3B52'); T(ctx, s, 970 - w + 32, y + 54, 27, 600, '#FFFFFF', 'left', UI); ctx.restore(); });
  }, hits: [[0.6, 'ask', 'pop', { pitch: 'D5' }], [1.2, 'ask', 'pop', { pitch: 'E5' }], [1.8, 'ask', 'pop', { pitch: 'A5' }], [2.4, 'ask', 'pop', { pitch: 'B5' }]] };

  // ---------- the kit as a checklist (recap, cover) ----------
  const KIT = [[['vscode'], 'Code editor + 2 extensions'], [['chrome'], 'Browser DevTools'], [['wterm', 'mterm'], 'Terminal'], [['git', 'github'], 'Git + GitHub'], [['copilot'], 'AI assistant, after the basics']];
  function kit(ctx, cx, cy, sc, v, anim = true) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -720);
    KIT.forEach(([ks, name], i) => {
      const p = anim ? Math.min(1, spr(v, 0.2 + i * 0.3, { stiffness: 260, damping: 16 })) : 1; if (p <= 0) return;
      const y = 440 + i * 140; ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * 40, 0);
      rr(ctx, 120, y - 56, 840, 112, 18, '#26272C', LINE, 1.5);
      T(ctx, `0${i + 1}`, 150, y + 9, 22, 600, '#5B5B63', 'left', F.mono);
      let x = 228; ks.forEach((k) => { logo(ctx, k, x, y, 52, LIGHT[k]); x += LIGHT[k] ? 78 : 66; });
      T(ctx, name, x + 2, y + 10, 29, 600, '#EDEDF0', 'left', UI);
      ok(ctx, 912, y, true, anim ? sp(v, 0.6 + i * 0.3) : 1, 20);
      ctx.restore();
    });
    ctx.restore();
  }
  const recapVig = { draw(ctx, v) { stage(ctx); kit(ctx, 540, 735, 1.0, v); }, hits: [[0, 'kit', 'riser', { len: 0.9 }], [0.6, 'row', 'pop', { pitch: 'D5' }], [0.9, 'row', 'pop', { pitch: 'E5' }], [1.2, 'row', 'pop', { pitch: 'F#5' }], [1.5, 'row', 'pop', { pitch: 'A5' }], [1.8, 'row', 'pop', { pitch: 'B5' }]] };

  // ---------- hook art: an empty desk screen that fills with the windows (no list of the tools on frame 0) ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.45 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.18 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const POP = [0, 1.0, 2.2, 3.6];
  const HW = [[(c) => vscode(c, 0, { still: true }), 30, 34, 0.6], [(c) => browser(c, 0, { still: true }), 450, 70, 0.58], [(c) => terminal(c, 0, { still: true, opens: false }), 90, 300, 0.52], [(c) => git(c, 0, { still: true }), 520, 300, 0.52]];
  // Short: the windows themselves, big, cascading down the frame (a monitor would leave them unreadable)
  const CAS = [[60, 790, 0.78], [410, 960, 0.7], [40, 1262, 0.7], [392, 1404, 0.72]];
  function heroArt(ctx, v, t, long) {
    if (!long) {
      glow(ctx, 540, 1280, 900, 0.9 + 0.1 * Math.sin(v * 1.1));
      HW.forEach(([fn], i) => {
        const [x, y, s] = CAS[i], p = i === 0 ? Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6) : Math.min(1, spr(v, POP[i], { stiffness: 260, damping: 15 })); if (p <= 0) return;
        const fl = Math.sin(v * 0.9 + i * 1.7) * 6;
        ctx.save(); ctx.translate(x + WW * s / 2, y + WH * s / 2 + fl + (1 - Math.min(1, p)) * 60); ctx.scale(s * (0.88 + 0.12 * p), s * (0.88 + 0.12 * p)); ctx.globalAlpha = Math.min(1, p * 1.5); ctx.translate(-WW / 2, -WH / 2); fn(ctx); ctx.restore();
      });
      return;
    }
    const mw = long ? 840 : 940, mh = mw * 0.625, cx = long ? 1440 : 540, rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const top = (long ? (1080 - mh) / 2 - 40 : 860) + rise * 80, x0 = cx - mw / 2, b = mw * 0.022;
    glow(ctx, cx, top + mh * 0.5, mw * 0.95, 0.9 + 0.1 * Math.sin(v * 1.1));
    // stand
    rr(ctx, cx - mw * 0.08, top + mh - 4, mw * 0.16, mw * 0.11, 6, '#2A2B30'); rr(ctx, cx - mw * 0.2, top + mh + mw * 0.1, mw * 0.4, 16, 8, '#33343A');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20; rr(ctx, x0, top, mw, mh, 22, '#2A2B30'); ctx.restore();
    rr(ctx, x0, top, mw, mh, 22, '#2A2B30', '#4A4B52', 2);
    const sx = x0 + b, sy = top + b, sw = mw - 2 * b, sh = mh - 2 * b, u = sw / 1000;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 12); ctx.clip(); ctx.translate(sx, sy); ctx.scale(u, u);
    const g = ctx.createLinearGradient(0, 0, 1000, 625); g.addColorStop(0, '#262A33'); g.addColorStop(1, '#1C1E23'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1000, 625);
    // long only: a 5th window (the assistant) and a slow push-in keep the hook moving between 1.5 s and 3 s
    const zk = 1 + 0.1 * ez(v, 2.0, 7.5, E.inOutCubic); ctx.translate(500, 312); ctx.scale(zk, zk); ctx.translate(-500, -312);
    [...HW, [(c) => ai(c, 0, { still: true }), 250, 150, 0.56]].forEach(([fn, x, y, s], i) => {
      const p = i === 0 ? 1 : Math.min(1, spr(v, [...POP, 4.8][i], { stiffness: 260, damping: 15 })); if (p <= 0) return;
      ctx.save(); ctx.translate(x + WW * s / 2, y + WH * s / 2); ctx.scale(s * (0.85 + 0.15 * p), s * (0.85 + 0.15 * p)); ctx.globalAlpha = Math.min(1, p * 1.5); ctx.translate(-WW / 2, -WH / 2); fn(ctx); ctx.restore();
    });
    ctx.restore();
  }
  const hookHits = [[0, 'screen', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], ...POP.slice(1).map((b, i) => [b, 'window', 'pop', { pitch: ['D5', 'E5', 'A5'][i] }]), ...POP.slice(1).map((b) => [b, 'window', 'whoosh', { len: 0.25 }])];
  const hookHitsLong = [...hookHits, [4.8, 'window', 'pop', { pitch: 'B5' }], [4.8, 'window', 'whoosh', { len: 0.25 }]];
  return { V, recapVig, heroArt, kit, hookHits, hookHitsLong };
}

export function devkitTopic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar, code title, code en, code ar]
  const S = [
    ['vscode', ['A CODE EDITOR,', '2 EXTENSIONS.'], 'VS CODE, WITH PRETTIER AND ESLINT. THAT’S ENOUGH.', 'محرّر مجاني واحد مع إضافتين فقط: Prettier وESLint.', 'TURN ON FORMAT ON SAVE.', 'فعّل التنسيق عند الحفظ، فتترتّب الشيفرة وحدها.',
      ['MISTAKE:', '30 EXTENSIONS.'], 'A SLOW EDITOR, FULL OF POPUPS YOU DON’T NEED.', 'خطأ شائع: إضافات كثيرة من اليوم الأول تُثقل المحرّر.',
      ['THE KEY', 'SETTING.'], 'FORMAT ON SAVE, IN SETTINGS.JSON.', 'إعداد واحد مهم: التنسيق التلقائي عند الحفظ.'],
    ['chrome', ['BROWSER', 'DEVTOOLS.'], 'SEE THE HTML, THE CSS AND THE ERRORS.', 'أدوات المطوّر في المتصفح: ترى HTML وCSS والأخطاء.', 'RIGHT-CLICK › INSPECT, OR F12.', 'انقر بالزر الأيمن ثم «فحص»، أو اضغط F12.',
      ['MISTAKE:', 'DEBUGGING BLIND.'], 'CONSOLE.LOG("HERE") EVERYWHERE, AND STILL GUESSING.', 'خطأ شائع: التخمين بدل فتح أدوات المطوّر.',
      ['THE KEY', 'SHORTCUTS.'], 'OPEN DEVTOOLS AND INSPECT WITH THE KEYBOARD.', 'اختصارات لفتح أدوات المطوّر وفحص العناصر.'],
    ['term', ['THE', 'TERMINAL.'], 'ONE LINE INSTEAD OF A DOZEN CLICKS.', 'الطرفية: سطر واحد بدل نقرات كثيرة.', 'START WITH 5 COMMANDS: PWD, LS, CD, MKDIR, CODE .', 'ابدأ بخمسة أوامر فقط، وهذا يكفي.',
      ['MISTAKE:', 'FEAR OF THE TERMINAL.'], 'CLICKING FOLDER AFTER FOLDER.', 'خطأ شائع: الخوف من الطرفية والتنقّل بالفأرة بين المجلدات.',
      ['YOUR FIRST', 'COMMANDS.'], 'THEY WORK IN WINDOWS TERMINAL AND ON A MAC.', 'أوامر تعمل في ويندوز وماك.'],
    ['git', ['GIT +', 'GITHUB.'], 'SAVE EVERY STEP, AND PUT YOUR CODE ONLINE.', 'نظام Git مع GitHub: احفظ كل خطوة وانشر شيفرتك.', 'COMMIT SMALL, WITH A CLEAR MESSAGE.', 'احفظ تغييرات صغيرة برسالة واضحة.',
      ['MISTAKE:', 'FINAL-V3-REAL.ZIP'], 'ZIP COPIES INSTEAD OF COMMITS.', 'خطأ شائع: نسخ مضغوطة بأسماء مثل «النهائي-الحقيقي» بدل الحفظ في Git.',
      ['YOUR FIRST', 'COMMITS.'], 'FROM AN EMPTY FOLDER TO GITHUB.', 'من مجلد فارغ إلى GitHub.'],
    ['ai', ['AI ASSISTANT,', 'AFTER THE BASICS.'], 'USE IT TO EXPLAIN, NOT TO THINK FOR YOU.', 'مساعد الذكاء الاصطناعي بعد الأساسيات: ليشرح لك، لا ليفكّر عنك.', 'ASK “WHY?”, THEN WRITE IT YOURSELF.', 'اسأله «لماذا؟»، ثم اكتب الشيفرة بنفسك.',
      ['MISTAKE:', 'CODE YOU CAN’T EXPLAIN.'], 'IT WORKS UNTIL IT BREAKS, AND THEN YOU’RE STUCK.', 'خطأ شائع: شيفرة لا تفهمها، فإذا تعطّلت لا تعرف كيف تصلحها.',
      ['PROMPTS', 'THAT TEACH YOU.'], 'ASK FOR EXPLANATIONS AND HINTS.', 'اطلب الشرح والتلميحات، لا الحلّ الجاهز.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'tool', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: s[9], en: s[10], ar: s[11], vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'tool', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['CODE EDITOR', 'محرّر الشيفرة'], ['DEVTOOLS', 'أدوات المطوّر'], ['TERMINAL', 'الطرفية'], ['GIT + GITHUB', 'نظام Git وموقع GitHub'], ['AI ASSISTANT', 'مساعد الذكاء الاصطناعي']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex', '400 20px Inter', '500 20px Inter', '600 20px Inter', '700 20px Inter', '400 20px Code', '500 20px Code'],
    images: { vscode: 'assets/vscode.png', chrome: 'assets/chrome.png', github: 'assets/github-white.png', git: 'assets/git.png', wterm: 'assets/windows-terminal.png', mterm: 'assets/macos-terminal.png', copilot: 'assets/copilot.png', prettier: 'assets/prettier.png', eslint: 'assets/eslint.png' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO SET UP', 'YOUR DEV KIT?'], accent: 'DEV KIT?', ar: 'كيف تجهّز أدواتك كمبرمج مبتدئ؟', en: long ? 'FIVE TOOLS, AND THE MISTAKE TO AVOID WITH EACH.' : undefined, art: Q.heroArt, hits: (long ? Q.hookHitsLong : Q.hookHits) || [], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `TOOL ${i + 1} / 5` })) : undefined,
    label: (i) => `TOOL 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['ADD A TOOL', 'WHEN YOU NEED IT.'], ar: 'أضف أداة جديدة فقط عندما تحتاجها.', en: 'EDITOR · DEVTOOLS · TERMINAL · GIT · AI', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO SET UP', 'YOUR DEV KIT?'], ar: 'كيف تجهّز أدواتك كمبرمج مبتدئ؟', art: (ctx, x, y, w, h) => { Q.kit(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 720), 9, false); } },
  };
}

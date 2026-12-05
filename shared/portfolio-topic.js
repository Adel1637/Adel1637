// "How to build your first portfolio website" — one fictional portfolio (Nora Lane, invented) that gets built step by step.
// Plan checked online on 5 Dec 2026 (GreatFrontEnd, Scrimba, DEV Community, CoderMantra, NIT Education, Hakia,
// CodeTalentHub, devbio, Showproof): write first, 3 real projects with context, plain HTML/CSS/JS, check on a phone,
// deploy free (GitHub Pages) with pinned repos and READMEs. No statistic is quoted (the guides' figures can't be checked).
// Fictional site, names, projects and links; the GitHub logo is the supplied file; GitHub Pages steps are the real ones.
export function makePortfolio(M, K) {
  const { E } = M;
  const { F, TAU, ez, spr, txt, rr } = K;
  const T = (ctx, s, x, y, size, w, color, align = 'left', family = F.title) => txt(ctx, s, x, y, size, { w, color, align, family });
  const UI = 'Inter', CODE = 'Code', SF = 'Geist';
  const LINE = '#3A3B42', DIM = '#A3A3AC', INK = '#E6E6EA', GRN = '#30A46C', RED = '#E5484D';
  const BG = '#1F2024', BAR = '#2A2B30';
  const S_INK = '#18181B', S_DIM = '#6B6B73', S_LINE = '#E4E4E7', S_BLUE = '#2563EB';
  const sp = (v, t) => Math.min(1, spr(v, t, { stiffness: 280, damping: 14 }));
  const circle = (c, x, y, r, fill, stroke, lw = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
  const ln = (c, col, w, pts) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); };
  const ok = (ctx, x, y, good, p, r = 22) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.fillStyle = good ? GRN : RED; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF'; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); if (good) { ctx.moveTo(-r * 0.4, 0); ctx.lineTo(-r * 0.1, r * 0.3); ctx.lineTo(r * 0.45, -r * 0.35); } else { ctx.moveTo(-r * 0.35, -r * 0.35); ctx.lineTo(r * 0.35, r * 0.35); ctx.moveTo(r * 0.35, -r * 0.35); ctx.lineTo(-r * 0.35, r * 0.35); } ctx.stroke(); ctx.restore(); };
  const stage = (ctx) => rr(ctx, 80, 330, 920, 790, 22, '#1F2024', LINE, 1.5);
  const typed = (s, v, a, dur) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, (v - a) / dur))));
  function logo(c, key, cx, cy, s) { const im = K.IMGS && K.IMGS[key]; if (!im) return; const k = Math.min(s / im.width, s / im.height); c.drawImage(im, cx - im.width * k / 2, cy - im.height * k / 2, im.width * k, im.height * k); }
  // the label above the window (file name / tool), with an optional logo
  function label(ctx, s, x, y, p, lg) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, p); ctx.translate(0, (1 - Math.min(1, p)) * 14); let cx = x; if (lg) { logo(ctx, lg, x + 22, y, 42); cx += 56; } T(ctx, s, cx, y + 11, 30, 700, '#FFFFFF', 'left', UI); ctx.restore(); }

  // ---------- window chrome (local coords) ----------
  function chrome(c, w, h, title, bg = BG) {
    c.save(); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 40; c.shadowOffsetY = 18; rr(c, 0, 0, w, h, 14, bg); c.restore();
    c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 14); c.clip();
    c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = BAR; c.fillRect(0, 0, w, 44); c.fillStyle = LINE; c.fillRect(0, 44, w, 1);
    [0, 1, 2].forEach((i) => circle(c, 24 + i * 22, 22, 6.5, '#5A5B63'));
    if (title) T(c, title, w / 2, 28, 15, 500, DIM, 'center', UI);
  }
  const endChrome = (c, w, h) => { c.restore(); rr(c, 0, 0, w, h, 14, null, '#45464E', 1.5); };
  function keycap(c, s, x, y, size = 20, p = 1) {
    if (p <= 0) return 0; c.font = `600 ${size}px ${UI}`; const w = c.measureText(s).width + size * 1.1, h = size * 1.8;
    c.save(); c.globalAlpha *= Math.min(1, p); rr(c, x, y - h + 4, w, h, 8, '#3A3B42'); rr(c, x, y - h, w, h, 8, '#4A4B52', '#5E5F67', 1.2); T(c, s, x + w / 2, y - h / 2 + size * 0.36, size, 600, '#FFFFFF', 'center', UI); c.restore(); return w;
  }
  const cursorAt = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); K.cursor(c, 0, 0); c.restore(); };

  // ---------- code text ----------
  function seg(c, parts, x, y, fs, w = 400) { c.font = `${w} ${fs}px ${CODE}`; parts.forEach(([t, col]) => { T(c, t, x, y, fs, w, col, 'left', CODE); x += c.measureText(t).width; }); return x; }
  function tok(s, lang) {
    if (lang === 'md') { if (/^#/.test(s)) return [[s, '#7DB7FF']]; const m = /^([A-Za-z ]+:)(.*)$/.exec(s); return m ? [[m[1], '#F9E07A'], [m[2], INK]] : [[s, s.startsWith('~~') ? '#7C7F88' : INK]]; }
    if (lang === 'html') { const out = []; const re = /(<\/?[a-z0-9]+)|( [a-z-]+=)|("[^"]*")|(\/?>)|(<!--.*-->)|([^<>"]+)/g; let m; while ((m = re.exec(s))) out.push([m[0], m[5] ? '#7C7F88' : m[1] || m[4] ? '#7DB7FF' : m[2] ? '#9CDCFE' : m[3] ? '#86EFAC' : INK]); return out; }
    if (lang === 'css') { if (/^\s*\/\*/.test(s)) return [[s, '#7C7F88']]; const m = /^(\s*)([a-z-]+)(:)(.*)$/.exec(s); if (m && !/^\s*@/.test(s)) return [[m[1], INK], [m[2], '#9CDCFE'], [m[3], INK], [m[4], '#F9E07A']]; return [[s, /^\s*@/.test(s) ? '#C8E1FF' : '#7DB7FF']]; }
    if (lang === 'sh') { const m = /^(\$ )?(.*)$/.exec(s); return m[1] ? [[m[1], '#7DB7FF'], [m[2], '#FFFFFF']] : [[s, s.startsWith('→') ? '#86EFAC' : INK]]; }
    return [[s, INK]];
  }
  const code = (c, s, x, y, fs, lang, alpha = 1, w = 400) => { if (alpha <= 0) return x; c.save(); c.globalAlpha *= alpha; const e = seg(c, tok(s, lang), x, y, fs, w); c.restore(); return e; };

  // =====================================================================================================
  // the fictional portfolio site — drawn at any width (desktop >= 600, phone below)
  // =====================================================================================================
  const REAL = [['bakery', 'Bakery booking page', 'Orders came by phone only.'], ['budget', 'Budget tracker', 'See where the money goes.'], ['recipe', 'Recipe finder', 'Cook with what’s in the fridge.']];
  const CLONE = [['todo', 'To-do app', 'Followed a tutorial.'], ['weather', 'Weather app', 'Followed a tutorial.'], ['movie', 'Movie app clone', 'Followed a tutorial.']];
  function thumb(c, k, x, y, w, h) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    const bgs = { bakery: '#EEF2F7', budget: '#EEF6F1', recipe: '#F1F3F6', todo: '#FFFFFF', weather: '#7DB7EA', movie: '#2A2B30' };
    c.fillStyle = bgs[k]; c.fillRect(x, y, w, h); const u = w / 240;
    if (k === 'bakery') { for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) rr(c, x + (20 + q * 34) * u, y + (24 + r * 26) * u, 26 * u, 18 * u, 4 * u, r === 1 && q === 3 ? S_BLUE : '#FFFFFF', '#D5DAE3', 1); rr(c, x + 150 * u, y + 104 * u, 70 * u, 18 * u, 9 * u, S_INK); }
    if (k === 'budget') { [0.5, 0.8, 0.35, 0.65, 0.9, 0.55].forEach((q, i) => rr(c, x + (26 + i * 32) * u, y + (110 - 80 * q) * u, 18 * u, 80 * q * u, 4 * u, i === 4 ? '#15803D' : '#86C9A0')); }
    if (k === 'recipe') { rr(c, x + 20 * u, y + 20 * u, 200 * u, 22 * u, 11 * u, '#FFFFFF', '#D5DAE3', 1); ['Eggs', 'Rice', 'Tomato'].forEach((s, i) => { rr(c, x + (20 + i * 56) * u, y + 52 * u, 50 * u, 18 * u, 9 * u, i ? '#E4E7EC' : S_INK); }); [0, 1].forEach((i) => rr(c, x + (20 + i * 104) * u, y + 80 * u, 96 * u, 40 * u, 6 * u, '#FFFFFF', '#D5DAE3', 1)); }
    if (k === 'todo') { [0, 1, 2, 3].forEach((i) => { rr(c, x + 24 * u, y + (22 + i * 26) * u, 14 * u, 14 * u, 3 * u, null, '#9CA3AF', 1.5); rr(c, x + 48 * u, y + (26 + i * 26) * u, (120 - i * 14) * u, 7 * u, 3 * u, '#D4D4D8'); }); }
    if (k === 'weather') { circle(c, x + 80 * u, y + 64 * u, 26 * u, '#FDE68A'); T(c, '21°', x + 130 * u, y + 76 * u, 34 * u, 700, '#FFFFFF', 'left', SF); }
    if (k === 'movie') { [0, 1].forEach((r) => [0, 1, 2, 3, 4].forEach((q) => rr(c, x + (16 + q * 44) * u, y + (18 + r * 56) * u, 38 * u, 48 * u, 4 * u, ['#4A4B52', '#5A4448', '#3F4A5A'][(q + r) % 3]))); }
    c.restore();
  }
  // o: { bad, clones, cards: [p0,p1,p2] (0..1), scroll, hl (highlight the links of card 0), noProjects }
  function site(c, w, h, o = {}) {
    const m = w < 600, P = m ? 22 : 40;
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    c.fillStyle = '#FAFAF9'; c.fillRect(0, 0, w, h);
    c.save(); c.translate(0, -(o.scroll || 0));
    T(c, 'Nora Lane', P, 36, m ? 17 : 18, 700, S_INK, 'left', SF);
    if (m) [-6, 0, 6].forEach((d) => ln(c, S_INK, 2.2, [[w - P - 18, 31 + d], [w - P, 31 + d]]));
    else { let x = w - P; ['Contact', 'About', 'Projects'].forEach((s) => { c.font = `500 14px ${SF}`; T(c, s, x, 36, 14, 500, S_DIM, 'right', SF); x -= c.measureText(s).width + 26; }); }
    c.fillStyle = S_LINE; c.fillRect(0, 58, w, 1);
    let y = 58;
    if (o.bad) {
      T(c, 'Hi! I’m a passionate', P, y + 66, m ? 26 : 34, 700, S_INK, 'left', SF); T(c, 'developer ✨', P, y + 104, m ? 26 : 34, 700, S_INK, 'left', SF);
      T(c, 'I love coding and learning new things.', P, y + 136, m ? 13 : 15, 500, S_DIM, 'left', SF);
      [['HTML', 0.9], ['CSS', 0.85], ['JavaScript', 0.7]].forEach(([s, q], i) => { const yy = y + 166 + i * 26; T(c, s, P, yy + 5, 12, 600, S_DIM, 'left', SF); rr(c, P + 84, yy - 4, 200, 8, 4, '#E4E4E7'); rr(c, P + 84, yy - 4, 200 * q, 8, 4, '#A1A1AA'); T(c, `${Math.round(q * 100)}%`, P + 296, yy + 5, 12, 600, S_DIM, 'left', SF); });
      y += 250;
    } else {
      T(c, 'Hi, I’m Nora.', P, y + (m ? 62 : 72), m ? 30 : 40, 700, S_INK, 'left', SF);
      const sub = m ? ['Front-end developer. I build', 'fast, accessible websites', 'for small businesses.'] : ['Front-end developer. I build fast, accessible websites', 'for small businesses. Looking for my first junior role.'];
      sub.forEach((s, i) => T(c, s, P, y + (m ? 96 : 108) + i * (m ? 22 : 24), m ? 15 : 16, 500, S_DIM, 'left', SF));
      const by = y + (m ? 172 : 168); rr(c, P, by, 150, 40, 20, S_INK); T(c, 'See my projects', P + 75, by + 25, 14, 600, '#FFFFFF', 'center', SF);
      rr(c, P + 162, by, 112, 40, 20, null, '#D4D4D8', 1.5); T(c, 'Contact me', P + 218, by + 25, 14, 600, S_INK, 'center', SF);
      y += m ? 244 : 236;
    }
    if (!o.noProjects) {
      T(c, 'Projects', P, y, m ? 20 : 22, 700, S_INK, 'left', SF); y += 18;
      const L = o.clones ? CLONE : REAL, cols = m ? 1 : 3, gap = m ? 16 : 20, cw = (w - 2 * P - gap * (cols - 1)) / cols, ch = m ? 236 : 222;
      L.forEach(([k, a, b], i) => {
        const p = o.cards ? o.cards[i] : 1; if (p <= 0) return;
        const x = P + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
        c.save(); c.globalAlpha *= Math.min(1, p); c.translate(0, (1 - Math.min(1, p)) * 24);
        rr(c, x, yy, cw, ch, 12, '#FFFFFF', S_LINE, 1.2);
        c.save(); c.beginPath(); c.roundRect(x, yy, cw, ch, 12); c.clip(); thumb(c, k, x, yy, cw, cw * 0.48); c.restore();
        const ty = yy + cw * 0.48;
        T(c, a, x + 14, ty + 28, 15, 700, S_INK, 'left', SF); T(c, b, x + 14, ty + 48, 12.5, 500, S_DIM, 'left', SF);
        T(c, 'HTML · CSS · JS', x + 14, ty + 70, 11.5, 600, '#71717A', 'left', SF);
        const ly = ty + 96;
        if (!o.clones) { T(c, 'Live demo ↗', x + 14, ly, 13, 600, S_BLUE, 'left', SF); T(c, 'Code', x + 110, ly, 13, 600, S_INK, 'left', SF); if (o.hl && i === 0) { c.save(); c.globalAlpha *= o.hl; rr(c, x + 6, ly - 20, 148, 30, 8, null, S_BLUE, 2.5); c.restore(); } }
        else T(c, 'Code', x + 14, ly, 13, 600, S_DIM, 'left', SF);
        c.restore();
      });
    }
    c.restore(); c.restore();
  }
  function browserSite(c, v, o = {}, url = 'nora-lane.github.io', bh = WH) {
    chrome(c, WW, bh, null, '#26272C');
    rr(c, 92, 8, 200, 36, 10, BG); T(c, o.tab || 'Nora Lane', 116, 31, 14, 500, INK, 'left', UI);
    c.fillStyle = BG; c.fillRect(0, 45, WW, 44); rr(c, 60, 53, 600, 28, 14, '#2C2D33'); T(c, url, 82, 72, 14, 500, DIM, 'left', UI);
    c.save(); c.translate(0, 89); (o.draw || site)(c, WW, bh - 89, o); c.restore();
    endChrome(c, WW, bh);
  }
  // a phone with real proportions (1:2.1)
  function phone(ctx, px, py, pw, draw) {
    const ph = pw * 2.1, R = pw * 0.12, b = pw * 0.03;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; rr(ctx, px, py, pw, ph, R, '#2A2B30'); ctx.restore();
    rr(ctx, px, py, pw, ph, R, '#2A2B30', '#4A4B52', 2);
    const sx = px + b, sy = py + b, sw = pw - 2 * b, sh = ph - 2 * b, u = sw / 400;
    ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, R - b); ctx.clip(); ctx.translate(sx, sy); ctx.scale(u, u);
    const H = sh / u; ctx.fillStyle = '#FAFAF9'; ctx.fillRect(0, 0, 400, H);
    T(ctx, '9:41', 36, 38, 16, 600, S_INK, 'left', SF); rr(ctx, 145, 13, 110, 32, 16, '#0B0B0D'); rr(ctx, 334, 26, 26, 12, 4, null, S_INK, 1.4); rr(ctx, 336, 28, 18, 8, 2, S_INK);
    ctx.save(); ctx.translate(0, 56); draw(ctx, H - 56); ctx.restore();
    rr(ctx, 130, H - 16, 140, 5, 2.5, S_INK);
    ctx.restore();
  }
  // the phone view: squeezed desktop layout (no viewport tag) or the one-column layout
  function phoneSite(ctx, px, py, pw, squeeze, o = {}) {
    phone(ctx, px, py, pw, (c, H) => {
      if (squeeze) { c.save(); c.scale(0.62, 0.62); site(c, 860, H / 0.62, { ...o }); c.restore(); }
      else site(c, 400, H, { scroll: o.scroll || 0 });
    });
  }

  // =====================================================================================================
  // the five steps (860 x 600 windows)
  // =====================================================================================================
  const WW = 860, WH = 600;
  const BIO = ['# Nora Lane', 'Front-end developer.', 'I build fast, accessible websites', 'for small businesses.', 'Looking for: my first junior role.'];
  function writeWin(c, v, o = {}) {
    chrome(c, WW, WH, 'about.md — my-portfolio');
    const st = o.still;
    // the generic line, crossed out then removed
    const cut = st ? 1 : ez(v, 0.6, 1.2), gone = st ? 1 : ez(v, 1.6, 2.0);
    if (gone < 1) { c.save(); c.globalAlpha *= 1 - gone; T(c, 'Passionate developer who loves coding.', 40, 100, 21, 400, '#A3A3AC', 'left', CODE); c.font = `400 21px ${CODE}`; const w = c.measureText('Passionate developer who loves coding.').width; c.fillStyle = RED; c.fillRect(40, 93, w * cut, 2.5); c.restore(); }
    let t = 2.0;
    BIO.forEach((s, i) => { const a = t; t += s.length * 0.035 + 0.25; if (!st && v < a) return; const y = 100 + i * 44; T(c, String(i + 1), 24, y, 15, 400, '#5B5E68', 'right', CODE); code(c, st ? s : typed(s, v, a, s.length * 0.035), 40, y, 21, 'md', 1, i ? 400 : 500); });
    // then a wireframe
    const wp = st ? 1 : sp(v, t + 0.4);
    if (wp > 0) {
      c.save(); c.globalAlpha *= wp; c.translate(0, (1 - wp) * 20);
      T(c, 'THEN THE DESIGN', 40, 372, 13, 700, DIM, 'left', UI);
      rr(c, 40, 390, 560, 180, 12, '#26272C', '#45464E', 1.2); c.setLineDash([6, 5]);
      rr(c, 60, 408, 520, 16, 4, null, '#7C7F88', 1.5); rr(c, 60, 438, 300, 26, 4, null, '#C8E1FF', 1.5); rr(c, 60, 472, 240, 12, 4, null, '#7C7F88', 1.5);
      [0, 1, 2].forEach((i) => rr(c, 60 + i * 176, 500, 160, 54, 6, null, '#7C7F88', 1.5)); c.setLineDash([]);
      c.restore();
    }
    endChrome(c, WW, WH);
  }
  const cardsP = (v, o, a = 0.8) => (o.still ? [1, 1, 1] : [0, 1, 2].map((i) => sp(v, a + i * 0.35)));
  const projectsWin = (c, v, o = {}) => browserSite(c, v, { scroll: 214, cards: cardsP(v, o), hl: o.still ? 1 : ez(v, 3.0, 3.4), clones: o.clones });
  const FILES = ['index.html', 'style.css', 'script.js'];
  const SKEL = ['<header>Nora Lane + links</header>', '<main>', '  <section id="projects">…</section>', '  <section id="about">…</section>', '</main>', '<footer id="contact">…</footer>', '<script src="script.js"></script>'];
  function techWin(c, v, o = {}) {
    chrome(c, WW, WH, 'index.html — my-portfolio');
    c.fillStyle = '#222328'; c.fillRect(0, 45, 230, WH - 45); c.fillStyle = LINE; c.fillRect(230, 45, 1, WH - 45);
    T(c, 'MY-PORTFOLIO', 22, 80, 12.5, 700, DIM, 'left', UI);
    FILES.forEach((s, i) => { const p = o.still ? 1 : sp(v, 0.6 + i * 0.35); if (p <= 0) return; const y = 116 + i * 36; c.save(); c.globalAlpha *= p; if (i === 0) rr(c, 8, y - 22, 214, 32, 6, '#2C3240'); const col = ['#7DB7FF', '#9CDCFE', '#F9E07A'][i]; T(c, ['<>', '#', 'JS'][i], 30, y, 12, 700, col, 'left', CODE); T(c, s, 62, y, 15, 500, INK, 'left', UI); c.restore(); });
    let t = 1.8; SKEL.forEach((s, i) => { const a = t; t += 0.45; if (!o.still && v < a) return; const y = 96 + i * 38; T(c, String(i + 1), 262, y, 14, 400, '#5B5E68', 'right', CODE); code(c, s, 280, y, 17, 'html', o.still ? 1 : ez(v, a, a + 0.3)); });
    const pp = o.still ? 1 : sp(v, 5.4);
    if (pp > 0 && !o.noPreview) { c.save(); c.globalAlpha *= pp; c.translate(520, 360 + (1 - pp) * 20); rr(c, -6, -6, 312, 212, 10, '#26272C', '#45464E', 1.2); c.save(); c.beginPath(); c.roundRect(0, 0, 300, 200, 6); c.clip(); c.scale(300 / 860, 300 / 860); site(c, 860, 200 * 860 / 300, {}); c.restore(); c.restore(); }
    endChrome(c, WW, WH);
  }
  // heavy tech, nothing to read
  function heavyWin(c, v, o = {}) {
    browserSite(c, v, { draw: (cc, w, h) => { const g = cc.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2A2D36'); g.addColorStop(1, '#1D1F25'); cc.fillStyle = g; cc.fillRect(0, 0, w, h); const a = (o.still ? 0 : v) * 1.2; cc.save(); cc.strokeStyle = '#7DB7FF'; cc.lineWidth = 4; cc.lineCap = 'round'; cc.beginPath(); cc.arc(w / 2, h / 2 - 30, 26, a, a + 4.2); cc.stroke(); cc.restore(); T(cc, 'Loading experience…', w / 2, h / 2 + 30, 18, 500, DIM, 'center', UI); } });
    const p = o.still ? 1 : sp(v, 1.4);
    if (p > 0) { c.save(); c.globalAlpha *= p; rr(c, 470, 330, 360, 240, 12, BG, '#45464E', 1.2); T(c, 'main.js', 490, 362, 13, 600, DIM, 'left', UI); ['import * as THREE from "three";', 'import gsap from "gsap";', 'import { Particles } from "…";', '// TODO: add my projects'].forEach((s, i) => T(c, s, 490, 400 + i * 38, 14, 400, i === 3 ? '#7C7F88' : INK, 'left', CODE)); c.restore(); }
  }
  // phone check: desktop window + phone
  function phoneWin(c, v, o = {}) {
    chrome(c, WW, WH, 'Phone check');
    c.save(); c.translate(30, 74); c.scale(0.52, 0.52); browserSite(c, v, { scroll: 0 }); c.restore();
    T(c, 'DESKTOP', 30, WH - 26, 13, 700, DIM, 'left', UI);
    const flip = o.forceSqueeze ? 0 : o.still ? 1 : ez(v, 3.0, 3.5), sq = flip < 0.5;
    phoneSite(c, 560, 60, 236, sq, { scroll: 0 });
    T(c, 'PHONE', 678, WH - 26 + 6, 13, 700, DIM, 'center', UI);
    if (sq) { c.save(); c.globalAlpha *= o.still || o.forceSqueeze ? 1 : sp(v, 1.2); rr(c, 520, 300, 148, 34, 17, 'rgba(229,72,77,0.92)'); T(c, 'Text too small', 594, 322, 14, 700, '#FFFFFF', 'center', UI); rr(c, 700, 380, 150, 34, 17, 'rgba(229,72,77,0.92)'); T(c, 'Cards cut off', 775, 402, 14, 700, '#FFFFFF', 'center', UI); c.restore(); }
    else { const p = o.still ? 1 : sp(v, 3.6); if (p > 0) { c.save(); c.globalAlpha *= p; rr(c, 330, 520, 210, 34, 17, 'rgba(48,164,108,0.95)'); T(c, 'One column', 435, 542, 14, 700, '#FFFFFF', 'center', UI); c.restore(); } }
    endChrome(c, WW, WH);
  }
  // GitHub Pages settings (the real steps), then the live link
  function pagesWin(c, v, o = {}) {
    chrome(c, WW, WH, 'github.com');
    c.fillStyle = BG; c.fillRect(0, 45, WW, 50); logo(c, 'github', 34, 70, 26); T(c, 'nora-lane / portfolio', 58, 76, 16, 600, '#FFFFFF', 'left', UI); T(c, 'Settings', WW - 24, 76, 14, 600, DIM, 'right', UI); c.fillStyle = LINE; c.fillRect(0, 95, WW, 1);
    ['General', 'Collaborators', 'Branches', 'Pages'].forEach((s, i) => { const y = 132 + i * 38, on = i === 3; if (on) { rr(c, 16, y - 24, 180, 34, 6, '#2C2D33'); c.fillStyle = '#3B82F6'; c.fillRect(16, y - 20, 3, 26); } T(c, s, 30, y - 2, 15, on ? 600 : 500, on ? '#FFFFFF' : DIM, 'left', UI); });
    c.fillStyle = LINE; c.fillRect(212, 96, 1, WH - 96);
    T(c, 'GitHub Pages', 236, 140, 24, 700, '#FFFFFF', 'left', UI);
    T(c, 'Build and deployment', 236, 186, 16, 600, INK, 'left', UI);
    T(c, 'Source', 236, 220, 14, 600, DIM, 'left', UI); rr(c, 236, 232, 250, 36, 6, '#2C2D33', '#45464E', 1); T(c, 'Deploy from a branch', 252, 256, 14, 500, INK, 'left', UI); ln(c, DIM, 2, [[466, 246], [472, 252], [478, 246]]);
    T(c, 'Branch', 236, 300, 14, 600, DIM, 'left', UI);
    const b1 = o.still ? 1 : ez(v, 1.4, 1.6);
    rr(c, 236, 312, 120, 36, 6, '#2C2D33', '#45464E', 1); T(c, b1 > 0.5 ? 'main' : 'None', 252, 336, 14, 500, INK, 'left', UI);
    rr(c, 366, 312, 120, 36, 6, '#2C2D33', '#45464E', 1); T(c, '/ (root)', 382, 336, 14, 500, INK, 'left', UI);
    const pr = o.still ? 0 : ez(v, 3.0, 3.15) * (1 - ez(v, 3.15, 3.4));
    rr(c, 498 + pr, 312 + pr, 76 - 2 * pr, 36 - 2 * pr, 6, '#238636'); T(c, 'Save', 536, 336, 14, 600, '#FFFFFF', 'center', UI);
    if (!o.still) { const k = ez(v, 0.8, 1.4, E.inOutCubic) - ez(v, 2.2, 2.9, E.inOutCubic) * 0; const x = 700 + (300 - 700) * ez(v, 0.6, 1.3, E.inOutCubic) + (540 - 300) * ez(v, 2.2, 2.9, E.inOutCubic), y = 460 + (330 - 460) * ez(v, 0.6, 1.3, E.inOutCubic); if (v < 4) cursorAt(c, x, y, 0.85); }
    const live = o.still ? 1 : sp(v, 4.2);
    if (live > 0) { c.save(); c.globalAlpha *= live; rr(c, 236, 380, 600, 70, 8, 'rgba(48,164,108,0.14)', GRN, 1.5); circle(c, 262, 415, 9, GRN); ln(c, '#FFFFFF', 2.2, [[257, 415], [261, 419], [267, 411]]); T(c, 'Your site is live at', 282, 408, 14, 500, INK, 'left', UI); T(c, 'https://nora-lane.github.io/portfolio/', 282, 432, 15, 600, '#86EFAC', 'left', CODE); c.restore(); }
    const rp = o.still ? 1 : sp(v, 5.6);
    if (rp > 0) { c.save(); c.globalAlpha *= rp; T(c, 'Pinned', 236, 488, 14, 600, DIM, 'left', UI); ['bakery-booking', 'budget-tracker', 'recipe-finder'].forEach((s, i) => { const x = 236 + i * 204; rr(c, x, 500, 192, 70, 8, '#26272C', '#3A3B42', 1); T(c, s, x + 14, 528, 13.5, 600, '#7DB7FF', 'left', UI); T(c, 'README · live demo', x + 14, 552, 12, 500, DIM, 'left', UI); }); c.restore(); }
    endChrome(c, WW, WH);
  }
  function deadWin(c, v, o = {}) {
    browserSite(c, v, { tab: '404', draw: (cc, w, h) => { cc.fillStyle = '#FFFFFF'; cc.fillRect(0, 0, w, h); T(cc, '404', w / 2, 150, 80, 700, '#D4D4D8', 'center', SF); T(cc, 'There isn’t a GitHub Pages site here.', w / 2, 200, 20, 600, S_INK, 'center', SF); } }, 'nora-lane.github.io/budget-trackr');
    const p = o.still ? 1 : sp(v, 2.0);
    if (p > 0) { c.save(); c.globalAlpha *= p; c.translate(0, (1 - p) * 20); rr(c, 60, 340, 740, 220, 12, BG, '#45464E', 1.2); logo(c, 'github', 90, 378, 24); T(c, 'nora-lane / budget-tracker', 112, 384, 16, 600, '#FFFFFF', 'left', UI); T(c, 'No description, website, or topics provided.', 90, 430, 15, 500, DIM, 'left', UI); rr(c, 90, 460, 680, 74, 8, '#26272C', '#3A3B42', 1); T(c, 'Help people interested in this repository understand your project.', 110, 492, 14, 500, DIM, 'left', UI); rr(c, 110, 504, 130, 22, 6, '#238636'); T(c, 'Add a README', 175, 520, 12.5, 600, '#FFFFFF', 'center', UI); c.restore(); }
  }
  function readmeWin(c) {
    chrome(c, WW, WH, 'github.com');
    c.fillStyle = BG; c.fillRect(0, 45, WW, 50); logo(c, 'github', 34, 70, 26); T(c, 'nora-lane / budget-tracker', 58, 76, 16, 600, '#FFFFFF', 'left', UI); c.fillStyle = LINE; c.fillRect(0, 95, WW, 1);
    T(c, 'README.md', 40, 130, 14, 600, DIM, 'left', UI);
    T(c, 'Budget tracker', 40, 178, 30, 700, '#FFFFFF', 'left', UI);
    T(c, 'See where the money goes, month by month.', 40, 212, 16, 500, INK, 'left', UI);
    rr(c, 40, 232, 360, 190, 8, '#FFFFFF'); thumb(c, 'budget', 40, 232, 360, 190);
    [['Live demo', 'nora-lane.github.io/budget-tracker'], ['Built with', 'HTML, CSS, JavaScript'], ['My role', 'design and code, solo'], ['Run it', 'open index.html']].forEach(([a, b], i) => { const y = 262 + i * 44; T(c, a, 430, y, 14, 700, '#FFFFFF', 'left', UI); T(c, b, 430, y + 20, 14, 500, i === 0 ? '#86EFAC' : DIM, 'left', i === 0 ? CODE : UI); });
    T(c, '✓  Demo link checked', 40, 470, 16, 600, '#86EFAC', 'left', UI);
    endChrome(c, WW, WH);
  }

  // =====================================================================================================
  // vignettes (Short coords; window at 110, 420)
  // =====================================================================================================
  const WX = 110, WY = 420;
  const at = (ctx, v, fn) => { const pa = ez(v, 0.2, 0.9, E.outCubic); ctx.save(); ctx.globalAlpha *= pa; ctx.translate(WX, WY + (1 - pa) * 40); fn(); ctx.restore(); };
  const LB = { write: ['about.md'], projects: ['Projects section'], tech: ['index.html · style.css · script.js'], phone: ['Desktop and phone'], online: ['GitHub Pages', 'github'] };
  const DRAW = { write: writeWin, projects: projectsWin, tech: techWin, phone: phoneWin, online: pagesWin };
  const HT = { write: [[0.6, 'cross', 'tick'], [1.6, 'remove', 'whoosh', { len: 0.25 }], [2.0, 'type', 'type'], [3.0, 'type', 'type'], [4.2, 'type', 'type'], [5.6, 'wire', 'pop', { pitch: 'A5' }]],
    projects: [[0.8, 'card', 'pop', { pitch: 'D5' }], [1.15, 'card', 'pop', { pitch: 'E5' }], [1.5, 'card', 'pop', { pitch: 'A5' }], [3.0, 'links', 'bell', { pitch: 'A5' }]],
    tech: [[0.6, 'file', 'tick'], [0.95, 'file', 'tick'], [1.3, 'file', 'tick'], [1.8, 'code', 'type'], [3.2, 'code', 'type'], [5.4, 'preview', 'pop', { pitch: 'A5' }]],
    phone: [[1.2, 'bad', 'thud', { pitch: 'C3' }], [3.0, 'reflow', 'whoosh', { len: 0.35 }], [3.6, 'ok', 'pop', { pitch: 'A5' }]],
    online: [[1.4, 'branch', 'click'], [3.0, 'save', 'click'], [4.2, 'live', 'bell', { pitch: 'A5' }], [5.6, 'pinned', 'pop', { pitch: 'D5' }]] };
  const V = {};
  Object.keys(DRAW).forEach((key) => { V[key] = { draw(ctx, v) { stage(ctx); label(ctx, LB[key][0], 112, 378, ez(v, 0.3, 1.0), LB[key][1]); at(ctx, v, () => DRAW[key](ctx, v)); }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [0.4, 'label', 'tick'], ...HT[key]] }; });

  // ---------- mistakes (long): the bad state, then the fix ----------
  const FX = 8;
  const verdict = (ctx, bad, good, v, a = FX) => { const k = ez(v, a, a + 0.6); ctx.font = `600 23px ${F.title}`; const s = k < 0.5 ? bad : good, w = ctx.measureText(s).width + 48; rr(ctx, 540 - w / 2, 1046, w, 50, 25, 'rgba(15,17,21,0.94)'); T(ctx, s, 540, 1079, 23, 600, k < 0.5 ? '#FCA5A5' : '#86EFAC', 'center'); };
  const ML = { write: ['Your homepage'], tech: ['Your homepage'], online: ['Your project links', 'github'] };
  const mistake = (key, bad, good, badT, goodT) => ({ draw(ctx, v) {
    const lb = ML[key] || LB[key]; stage(ctx); label(ctx, lb[0], 112, 378, ez(v, 0.3, 1.0), lb[1]);
    const k = ez(v, FX, FX + 0.6) > 0.5;
    at(ctx, v, () => (k ? good : bad)(ctx, k ? 99 : v));
    ok(ctx, 940, 378, k, sp(v, k ? FX + 0.8 : 4.6), 24);
    verdict(ctx, badT, goodT, v);
  }, hits: [[0.2, 'window', 'whoosh', { len: 0.4 }], [1.4, 'bad', 'tick'], [4.6, 'bad', 'thud', { pitch: 'C3' }], [FX, 'fix', 'whoosh', { len: 0.5 }], [FX + 0.8, 'ok', 'pop', { pitch: 'A5' }]] });
  V.writeMistake = mistake('write', (c) => browserSite(c, 0, { bad: true, noProjects: true }), (c) => browserSite(c, 0, { noProjects: true }), 'A bio and skill bars that say nothing.', 'What you build, and what you’re looking for.');
  V.projectsMistake = mistake('projects', (c, v) => projectsWin(c, v, { clones: true, still: true }), (c) => projectsWin(c, 0, { still: true }), 'Tutorial clones, and no demo.', 'A real problem, your role, a demo, the code.');
  V.techMistake = mistake('tech', (c, v) => heavyWin(c, v), (c) => browserSite(c, 0, {}), 'A 3D intro, and nothing to read.', 'Plain HTML and CSS: it loads, it reads.');
  V.phoneMistake = mistake('phone', (c, v) => phoneWin(c, v, { forceSqueeze: true }), (c) => phoneWin(c, 0, { still: true }), 'Tiny text, cards cut off.', 'One column on a phone.');
  V.onlineMistake = mistake('online', (c, v) => deadWin(c, v), (c) => readmeWin(c), 'A 404 demo, a repo with no README.', 'A README, and a demo link that works.');

  // ---------- the templates / code to copy (long) ----------
  function codeCard(ctx, v, file, lines, lang, notes = []) {
    stage(ctx);
    const fs = Math.min(26, Math.floor(700 / (Math.max(...lines.map((l) => l.length)) * 0.6)));
    rr(ctx, 120, 380, 840, 690, 18, '#1B1C20', LINE, 1.5);
    [0, 1, 2].forEach((i) => circle(ctx, 152 + i * 22, 414, 7, '#5A5B63'));
    T(ctx, file, 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
    const lh = fs * 1.85, y0 = 380 + (690 - lines.length * lh) / 2 + fs;
    lines.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.32, 0.6 + i * 0.32); if (p <= 0 || !l) return; code(ctx, l, 160, y0 + i * lh, fs, lang, p, 500); });
    notes.forEach(([s, y], i) => { const p = sp(v, 3.6 + i * 0.4); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; T(ctx, s, 160, y, 18, 500, DIM, 'left', UI); ctx.restore(); } });
  }
  const codeHits = (n) => [[0.3, 'code', 'type'], ...Array.from({ length: Math.min(6, n - 1) }, (_, i) => [0.62 + i * 0.32, 'code', 'type'])];
  const CODES = {
    write: ['about.md', ['# Your Name', 'Front-end developer.', 'I build ___ for ___.', 'Looking for: ___', 'Contact: you@example.com'], 'md', [['Two lines a recruiter can repeat.', 1010]]],
    projects: ['projects.md', ['## Bakery booking page', 'Problem: orders came by phone only.', 'My role: design and code, solo.', 'Built with: HTML, CSS, JavaScript', 'Links: live demo · code'], 'md', [['Then a screenshot, and one thing you learned.', 1010]]],
    tech: ['index.html', ['<header>Your name + links</header>', '<main>', '  <section id="projects">…</section>', '  <section id="about">…</section>', '</main>', '<footer id="contact">…</footer>'], 'html', [['+ style.css, + script.js. That’s the whole site.', 1010]]],
    phone: ['index.html + style.css', ['<meta name="viewport"', '  content="width=device-width, initial-scale=1">', '', '@media (max-width: 700px) {', '  .projects {', '    grid-template-columns: 1fr;', '  }', '}'], 'mix', [['Then open it on your own phone.', 1010]]],
    online: ['GitHub Pages', ['$ git push -u origin main', 'Settings › Pages', 'Source: Deploy from a branch', 'Branch: main / (root) › Save', '→ https://yourname.github.io/portfolio/'], 'sh', [['Then click every link once.', 1010]]],
  };
  Object.entries(CODES).forEach(([key, [file, lines, lang, notes]]) => {
    V[key + 'Code'] = { draw(ctx, v) { if (lang === 'mix') { codeCard(ctx, v, file, lines, 'html', notes); return; } codeCard(ctx, v, file, lines, lang, notes); }, hits: codeHits(lines.length) };
  });
  // the phone card mixes HTML and CSS: draw the CSS lines with the CSS colors
  const mixDraw = V.phoneCode.draw;
  V.phoneCode.draw = (ctx, v) => {
    const [file, lines, , notes] = CODES.phone; stage(ctx);
    const fs = Math.min(26, Math.floor(700 / (Math.max(...lines.map((l) => l.length)) * 0.6)));
    rr(ctx, 120, 380, 840, 690, 18, '#1B1C20', LINE, 1.5); [0, 1, 2].forEach((i) => circle(ctx, 152 + i * 22, 414, 7, '#5A5B63')); T(ctx, file, 540, 421, 18, 600, '#7C7F88', 'center', F.mono);
    const lh = fs * 1.85, y0 = 380 + (690 - lines.length * lh) / 2 + fs;
    lines.forEach((l, i) => { const p = ez(v, 0.3 + i * 0.32, 0.6 + i * 0.32); if (p <= 0 || !l) return; code(ctx, l, 160, y0 + i * lh, fs, i < 2 ? 'html' : 'css', p, 500); });
    const p = sp(v, 3.6); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; T(ctx, notes[0][0], 160, notes[0][1], 18, 500, DIM, 'left', UI); ctx.restore(); }
  };
  void mixDraw;

  // ---------- the steps as a checklist (recap, cover) ----------
  const ICON = {
    write: (c, x, y) => { rr(c, x - 18, y - 22, 36, 44, 5, null, '#C8E1FF', 2.5); [-8, 0, 8].forEach((d, i) => ln(c, '#C8E1FF', 2.5, [[x - 10, y + d], [x + (i === 2 ? 2 : 10), y + d]])); },
    projects: (c, x, y) => [-15, 0, 15].forEach((d) => rr(c, x + d - 6, y - 14, 12, 28, 3, null, '#C8E1FF', 2.5)),
    tech: (c, x, y) => { ln(c, '#C8E1FF', 3, [[x - 8, y - 12], [x - 20, y], [x - 8, y + 12]]); ln(c, '#C8E1FF', 3, [[x + 8, y - 12], [x + 20, y], [x + 8, y + 12]]); ln(c, '#C8E1FF', 3, [[x + 4, y - 16], [x - 4, y + 16]]); },
    phone: (c, x, y) => { rr(c, x - 12, y - 24, 24, 48, 6, null, '#C8E1FF', 2.5); ln(c, '#C8E1FF', 2.5, [[x - 4, y + 17], [x + 4, y + 17]]); },
    online: (c, x, y) => { circle(c, x, y, 20, null, '#C8E1FF', 2.5); ln(c, '#C8E1FF', 2.2, [[x - 20, y], [x + 20, y]]); c.save(); c.strokeStyle = '#C8E1FF'; c.lineWidth = 2.2; c.beginPath(); c.ellipse(x, y, 9, 20, 0, 0, TAU); c.stroke(); c.restore(); },
  };
  const STEPS = [['write', 'Write first, design after'], ['projects', '3 real projects, with context'], ['tech', 'HTML, CSS, a little JS'], ['phone', 'Check it on a phone'], ['online', 'Online, links checked']];
  function checklist(ctx, cx, cy, sc, v, anim = true) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-540, -720);
    STEPS.forEach(([k, name], i) => {
      const p = anim ? Math.min(1, spr(v, 0.2 + i * 0.3, { stiffness: 260, damping: 16 })) : 1; if (p <= 0) return;
      const y = 440 + i * 140; ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * 40, 0);
      rr(ctx, 120, y - 56, 840, 112, 18, '#26272C', LINE, 1.5);
      T(ctx, `0${i + 1}`, 150, y + 9, 22, 600, '#5B5B63', 'left', F.mono);
      rr(ctx, 206, y - 34, 68, 68, 16, '#2F3B52'); ICON[k](ctx, 240, y);
      T(ctx, name, 300, y + 10, 29, 600, '#EDEDF0', 'left', UI);
      ok(ctx, 912, y, true, anim ? sp(v, 0.6 + i * 0.3) : 1, 20);
      ctx.restore();
    });
    ctx.restore();
  }
  const recapVig = { draw(ctx, v) { stage(ctx); checklist(ctx, 540, 735, 1.0, v); }, hits: [[0, 'list', 'riser', { len: 0.9 }], [0.6, 'row', 'pop', { pitch: 'D5' }], [0.9, 'row', 'pop', { pitch: 'E5' }], [1.2, 'row', 'pop', { pitch: 'F#5' }], [1.5, 'row', 'pop', { pitch: 'A5' }], [1.8, 'row', 'pop', { pitch: 'B5' }]] };

  // ---------- hook art: the portfolio filling up in a browser, then the phone ----------
  function glow(ctx, cx, cy, r, a = 1) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.45 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.18 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  const CARDS = [1.0, 1.6, 2.2], PH = 3.4, LIVE = 4.8;
  function heroArt(ctx, v, t, long) {
    const cards = CARDS.map((a) => Math.min(1, spr(v, a, { stiffness: 260, damping: 15 })));
    const rise = 1 - Math.min(1, spr(v, 0, { stiffness: 120, damping: 18 }) + 0.6);
    const s = long ? 0.98 : 1.08, bx = long ? 1010 : 76, by = (long ? 250 : 790) + rise * 70;
    const zk = long ? 1 + 0.06 * ez(v, 2.0, 7.5, E.inOutCubic) : 1;
    glow(ctx, bx + WW * s / 2, by + WH * s / 2, 900, 0.9 + 0.1 * Math.sin(v * 1.1));
    ctx.save(); ctx.translate(bx + WW * s / 2, by + WH * s / 2); ctx.scale(zk, zk); ctx.translate(-(bx + WW * s / 2), -(by + WH * s / 2));
    ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); browserSite(ctx, v, { cards, scroll: 0 }, 'nora-lane.github.io', long ? WH : 860); ctx.restore();
    const pp = Math.min(1, spr(v, PH, { stiffness: 240, damping: 15 }));
    if (pp > 0) { const pw = long ? 230 : 290, px = long ? 1640 : 730, py = (long ? 470 : 1200) + (1 - pp) * 80; ctx.save(); ctx.globalAlpha = Math.min(1, pp * 1.5); phoneSite(ctx, px, py, pw, false, { scroll: 0 }); ctx.restore(); }
    if (long) { const lp = Math.min(1, spr(v, LIVE, { stiffness: 260, damping: 15 })); if (lp > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, lp); ctx.translate(1060, 840 + (1 - lp) * 30); rr(ctx, 0, 0, 470, 60, 30, 'rgba(48,164,108,0.95)'); T(ctx, 'Live · nora-lane.github.io', 235, 38, 20, 700, '#FFFFFF', 'center', UI); ctx.restore(); } }
    ctx.restore();
  }
  const hookHits = [[0, 'page', 'whoosh', { len: 0.5 }], [0.06, 'title', 'pop', { pitch: 'A5' }], ...CARDS.map((b, i) => [b, 'card', 'pop', { pitch: ['D5', 'E5', 'F#5'][i] }]), [PH, 'phone', 'whoosh', { len: 0.35 }], [PH + 0.1, 'phone', 'pop', { pitch: 'A5' }]];
  const hookHitsLong = [...hookHits, [LIVE, 'live', 'bell', { pitch: 'B5' }]];
  return { V, recapVig, heroArt, checklist, hookHits, hookHitsLong };
}

export function portfolioTopic(K, Q, long) {
  // [key, title, en, ar, tip, tipAr, mistake title, mistake en, mistake ar, code title, code en, code ar]
  const S = [
    ['write', ['WRITE FIRST,', 'DESIGN AFTER.'], 'WHO YOU ARE AND WHAT YOU WANT, IN TWO LINES.', 'اكتب أولًا، ثم صمّم: من أنت وماذا تريد، في سطرين.', 'SAY WHAT YOU BUILD, AND WHAT YOU’RE LOOKING FOR.', 'قل ماذا تبني، وما العمل الذي تبحث عنه.',
      ['MISTAKE:', '“PASSIONATE DEVELOPER”.'], 'A BIO AND SKILL BARS THAT SAY NOTHING.', 'خطأ شائع: تعريف عام وأشرطة مهارات لا تقول شيئًا.',
      ['YOUR INTRO,', 'IN 5 LINES.'], 'A SIMPLE TEMPLATE TO FILL IN.', 'قالب بسيط تملؤه بمعلوماتك.'],
    ['projects', ['3 REAL', 'PROJECTS.'], 'THE PROBLEM, YOUR ROLE, A DEMO AND THE CODE.', 'ثلاثة مشاريع حقيقية: المشكلة، ودورك، ورابط التجربة والشيفرة.', 'THREE FINISHED PROJECTS BEAT TEN HALF-DONE.', 'ثلاثة مشاريع مكتملة أفضل من عشرة ناقصة.',
      ['MISTAKE:', 'TUTORIAL CLONES.'], 'A TO-DO APP SAYS “I FOLLOWED A VIDEO”.', 'خطأ شائع: نسخ مشاريع الدروس، مثل تطبيق المهام والطقس.',
      ['EACH PROJECT,', 'IN 4 LINES.'], 'PROBLEM, ROLE, TOOLS, LINKS.', 'لكل مشروع: المشكلة، ودورك، والأدوات، والروابط.'],
    ['tech', ['HTML, CSS,', 'A LITTLE JS.'], 'NO FRAMEWORK NEEDED FOR A FIRST PORTFOLIO.', 'لا تحتاج إطار عمل لأول موقع: HTML وCSS وقليل من JavaScript.', 'THREE FILES: INDEX.HTML, STYLE.CSS, SCRIPT.JS.', 'ثلاثة ملفات فقط تكفي للبداية.',
      ['MISTAKE:', 'TECH BEFORE CONTENT.'], 'A 3D INTRO THAT LOADS, AND NOTHING TO READ.', 'خطأ شائع: مؤثرات ثلاثية الأبعاد بلا محتوى يُقرأ.',
      ['THE PAGE', 'SKELETON.'], 'FOUR SECTIONS IN INDEX.HTML.', 'هيكل الصفحة: أربعة أقسام في ملف واحد.'],
    ['phone', ['CHECK IT ON', 'A PHONE.'], 'MANY PEOPLE WILL OPEN YOUR LINK ON A PHONE.', 'افتحه على الهاتف، فكثيرون سيزورونه منه.', 'ONE COLUMN ON SMALL SCREENS.', 'عمود واحد على الشاشات الصغيرة.',
      ['MISTAKE:', 'DESKTOP ONLY.'], 'TINY TEXT, AND CARDS CUT OFF ON A PHONE.', 'خطأ شائع: نص صغير وبطاقات مقطوعة على الهاتف.',
      ['THE KEY', 'MOBILE CODE.'], 'THE VIEWPORT TAG AND ONE MEDIA QUERY.', 'وسم العرض وقاعدة واحدة للشاشات الصغيرة.'],
    ['online', ['PUT IT', 'ONLINE.'], 'FREE ON GITHUB PAGES, WITH CLEAN REPOS.', 'انشره مجانًا على GitHub Pages، مع مستودعات مرتّبة.', 'PIN YOUR 3 PROJECTS, A README FOR EACH.', 'ثبّت مشاريعك الثلاثة، واكتب ملف README لكل منها.',
      ['MISTAKE:', 'DEAD LINKS.'], 'A 404 DEMO, AND A REPO WITH NO README.', 'خطأ شائع: رابط تجربة معطّل ومستودع بلا شرح.',
      ['ONLINE IN', '4 STEPS.'], 'FROM GITHUB TO A LIVE LINK.', 'من GitHub إلى رابط مباشر في أربع خطوات.'],
  ];
  const V = Q.V;
  let items;
  if (long) { items = []; S.forEach((s, i) => { items.push({ kind: 'step', part: i, title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], tipAt: 13, vig: V[s[0]] }); items.push({ kind: 'mistake', part: i, title: s[6], en: s[7], ar: s[8], vig: V[s[0] + 'Mistake'] }); items.push({ kind: 'code', part: i, title: s[9], en: s[10], ar: s[11], vig: V[s[0] + 'Code'] }); }); }
  else items = S.map((s) => ({ kind: 'step', title: s[1], en: s[2], ar: s[3], tip: s[4], tipAr: s[5], mistake: s[6], mistakeEn: s[7], vig: V[s[0]] }));
  const PN = [['WRITE FIRST', 'اكتب أولًا'], ['3 PROJECTS', 'ثلاثة مشاريع'], ['SIMPLE TECH', 'تقنية بسيطة'], ['PHONE CHECK', 'اختبار الهاتف'], ['ONLINE', 'النشر على الإنترنت']];
  return {
    fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex', '400 20px Inter', '500 20px Inter', '600 20px Inter', '700 20px Inter', '400 20px Code', '500 20px Code', '500 20px Geist', '600 20px Geist', '700 20px Geist'],
    images: { github: 'assets/github-white.png' },
    span: long ? 32 : 20, hookLen: long ? 8 : 6,
    hook: { style: 'cover', lines: ['HOW TO BUILD', 'YOUR FIRST PORTFOLIO?'], accent: 'PORTFOLIO?', ar: 'كيف تبني أول موقع لعرض أعمالك؟', en: long ? 'FIVE STEPS, AND THE MISTAKE TO AVOID AT EACH.' : undefined, art: Q.heroArt, hits: (long ? Q.hookHitsLong : Q.hookHits) || [], tags: [] },
    items, parts: long ? PN.map(([en, ar], i) => ({ en, ar, count: `STEP ${i + 1} / 5` })) : undefined,
    label: (i) => `STEP 0${(long ? items[i].part : i) + 1} / 05`,
    recap: { title: ['SHIP IT,', 'THEN IMPROVE IT.'], ar: 'انشره، ثم حسّنه.', en: 'WRITE · 3 PROJECTS · SIMPLE TECH · PHONE · ONLINE', vig: Q.recapVig, len: 16 },
    cover: { lines: ['HOW TO BUILD', 'YOUR FIRST PORTFOLIO?'], ar: 'كيف تبني أول موقع لعرض أعمالك؟', art: (ctx, x, y, w, h) => { Q.checklist(ctx, x + w / 2, y + h / 2, Math.min(w / 860, h / 720), 9, false); } },
  };
}

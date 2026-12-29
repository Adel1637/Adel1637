// Detailed programming lessons (code editor + terminal + bilingual captions), kinetic dark-software style.
// Built on shared/kinetic-film.js: hook, recap, end page and covers are the channel's usual ones; every lesson scene is a full frame.
// Method: Predict, Run, Understand, Change, Fix, Your turn (PRIMM). Outputs come from python/outputs.json, i.e. from real runs.
//
// scene = { sec, len, layout: 'split' | 'splitw' | 'stack' | 'ed' | 'tm' | 'stage',
//   ed: { file, src, type?: [from, to], keep?: chars already there, focus?: [line numbers], marks?: [{ line, s, nth?, at, label, col, right?: label under the end of the mark }], dirty? },
//   ed.start: number of the first line shown (excerpt of a longer file) ; tm.title: another window than the terminal (a text file)
//   tm: { lines: [{ k: 'cmd' | 'out' | 'err' | 'ask' (ans = the typed part, fast: 0.4 = answered quicker), s, at }], marks?: [{ i, at, label, col }], count?: { at, n } },
//   stage?(ctx, v, rect), over?(ctx, v, rect) drawn on top of the windows, caps: [{ at, en, ar }], hits }
const KW = new Set('if elif else for while in def return import from as try except break continue and or not with True False None class'.split(' '));
const FN = new Set('print input int float str len range max min sum open type round'.split(' '));
export function pyTokens(line) {
  const out = [], re = /(#.*$)|(f?"[^"]*"?|f?'[^']*'?)|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)|([^A-Za-z_\d"'#]+)/g; let m;
  while ((m = re.exec(line))) {
    if (m[1]) out.push([m[1], 'com']);
    else if (m[2]) { if (m[2][0] === 'f') m[2].split(/(\{[^}]*\})/).forEach((q) => q && out.push([q, q[0] === '{' ? 'attr' : 'str'])); else out.push([m[2], 'str']); }
    else if (m[3]) out.push([m[3], KW.has(m[3]) ? 'kw' : FN.has(m[3]) ? 'fn' : 'txt']);
    else if (m[4]) out.push([m[4], 'attr']); else out.push([m[5], 'txt']);
  }
  return out;
}

export function makeLesson(M, K, D) {
  const { W, H, E, lerp } = M, LONG = W > H;
  const { F, C, TAU, ez, spr, maskUp, rr, fit } = K;
  const { T, fade, ok, tag, wrap, COL, DBG, LINE, DIM, ACC, GRN, RED } = D;
  const mono = (c, s, x, y, size, col, al = 'left', w = 600) => T(c, s, x, y, size, w, col, al, F.mono);
  const cw = (ctx, size) => { ctx.font = `600 ${size}px ${F.mono}`; return ctx.measureText('0000000000').width / 10; };
  const X = LONG ? 110 : 80, FW = W - 2 * X, Y = LONG ? 176 : 290, SH = LONG ? 620 : 820;
  const RECT = LONG
    ? { split: { ed: [X, Y, 920, SH], tm: [X + 950, Y, FW - 950, SH] }, stack: { ed: [X, Y, FW, 250], tm: [X, Y + 274, FW, SH - 274] } }
    : { split: { ed: [X, Y, FW, 400], tm: [X, Y + 426, FW, 394] }, stack: { ed: [X, Y, FW, 330], tm: [X, Y + 356, FW, 464] } };
  RECT.splitw = LONG ? { ed: [X, Y, 1130, SH], tm: [X + 1160, Y, FW - 1160, SH] } : RECT.split;   // long lines of code: wider editor, narrower terminal
  const full = [X, Y, FW, SH];
  const rectOf = (sc, k) => (sc.layout === 'stage' ? null : sc.layout === k ? full : sc.layout === (k === 'ed' ? 'tm' : 'ed') ? null : RECT[sc.layout][k]);
  const mix = (a, b, p) => (!a ? b : a.map((q, i) => lerp(q, b[i], p)));

  function chrome(ctx, r, title, o = {}) {
    const [x, y, w, h] = r; rr(ctx, x, y, w, h, 16, o.fill || DBG, LINE, 1.5);
    [0, 1, 2].forEach((i) => { ctx.fillStyle = '#4A4B52'; ctx.beginPath(); ctx.arc(x + 26 + i * 20, y + 25, 6, 0, TAU); ctx.fill(); });
    mono(ctx, title, x + 100, y + 32, 21, '#C9CAD1', 'left', 600);
    if (o.dirty) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x + 116 + cw(ctx, 21) * title.length, y + 25, 6, 0, TAU); ctx.fill(); }
    ctx.fillStyle = LINE; ctx.fillRect(x, y + 50, w, 1.5);
  }
  const caret = (ctx, x, y, size, v) => { if (Math.floor(v * 2) % 2 === 0) { ctx.fillStyle = ACC; ctx.fillRect(x + 2, y - size * 0.82, 3, size * 1.05); } };

  function editor(ctx, v, e, r) {
    const [x, y, w, h] = r, lines = e.src.split('\n'), long = Math.max(20, e.cols || 0, ...lines.map((l) => l.length)), num = 64;
    chrome(ctx, r, e.file, { dirty: e.dirty && v > (e.dirtyAt || 0) && !(e.saveAt && v > e.saveAt) });
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 51, w, h - 52); ctx.clip();
    const lh = e.lh || lerp(1.5, 1.75, Math.min(1, Math.max(0, (h - 250) / 150))), size = Math.min(LONG ? 50 : 46, (w - num - 50) / long / 0.6, (h - 84) / Math.max(lines.length, 3) / lh), W1 = cw(ctx, size), x0 = x + num + 14, top = y + 64 + size * 1.15;
    let left = e.type ? (e.keep || 0) + Math.floor((e.src.length - (e.keep || 0)) * ez(v, e.type[0], e.type[1], (q) => q)) : Infinity; const typing = e.type && left < e.src.length;
    const fp = e.focus ? ez(v, e.focusAt || 0.2, (e.focusAt || 0.2) + 0.7) : 0;
    lines.forEach((l, i) => {
      const cy = top + i * size * lh, on = !e.focus || e.focus.includes(i + 1); if (left <= 0 && i > 0) { return; }
      if (e.focus && on && fp > 0) { ctx.save(); ctx.globalAlpha *= fp; ctx.fillStyle = 'rgba(13,153,255,0.13)'; ctx.fillRect(x + 1, cy - size * 1.14, w - 2, size * 1.6); ctx.fillStyle = ACC; ctx.fillRect(x + 1, cy - size * 1.14, 5, size * 1.6); ctx.restore(); }
      ctx.save(); if (!on) ctx.globalAlpha *= 1 - 0.68 * fp;
      mono(ctx, String(i + (e.start || 1)), x + num - 14, cy, size * 0.72, on && e.focus ? '#D6ECFF' : '#6B6C75', 'right');
      let col = 0; pyTokens(l).forEach(([s, c]) => { const n = Math.max(0, Math.min(s.length, left - col)); if (n) mono(ctx, s.slice(0, n), x0 + col * W1, cy, size, c === 'com' ? '#9A9BA5' : COL[c]); col += s.length; });
      ctx.restore();
      if (typing && left <= l.length) caret(ctx, x0 + Math.max(0, left) * W1, cy, size, 0);
      left -= l.length + 1;
    });
    if (!e.type && e.src === '') caret(ctx, x0, top, size, v);
    // e.side: labels that would hide the next line of code go to the end of their own line (same colour as the box)
    const LS = Math.max(LONG ? 25 : 26, size * 0.6), tag = (m) => { ctx.font = `600 ${LS}px ${F.title}`; return ctx.measureText(m.label).width + LS * 1.5; }, side = new Map();
    if (e.side) [...new Set((e.marks || []).map((m) => m.line))].forEach((n) => {
      const ms = e.marks.filter((m) => m.line === n && m.label), nx = lines[n] || '', up = nx.trim(), a = x0 + Math.max(0, nx.search(/\S/)) * W1, b = x0 + nx.length * W1 + (e.marks.some((m) => m.line === n + 1 && m.label) ? 300 : 0); if (!ms.length) return;
      const at = ms.map((m) => { const c = x0 + lines[n - 1].indexOf(m.s) * W1 - 6, t = tag(m), q = m.right ? c + m.s.length * W1 + 12 - t : Math.min(c, x + w - t - 20); return [q, q + t]; }), hit = (up && at.some(([q, t]) => q < b + 6 && t > a - 6)) || at.some(([q], i) => i && q < at[i - 1][1] + 4) || top + (n - 1) * size * lh + size * 0.58 + LS * 1.7 > y + h - 4, tot = ms.reduce((q, m) => q + tag(m) + 12, 0); let bx = x0 + lines[n - 1].length * W1 + 26;
      if (hit && bx + tot < x + w - 8) ms.forEach((m) => { side.set(m, bx); bx += tag(m) + 12; });
    });
    (e.marks || []).forEach((m) => {
      const p = Math.min(1, spr(v, m.at || 1, { stiffness: 260, damping: 16 })); if (p <= 0) return;
      const l = lines[m.line - 1]; let c = -1; for (let k = 0; k <= (m.nth || 0); k++) c = l.indexOf(m.s, c + 1);
      const mx = x0 + c * W1 - 6, my = top + (m.line - 1) * size * lh, mw = m.s.length * W1 + 12, col = m.col || ACC;
      ctx.save(); ctx.globalAlpha *= p; rr(ctx, mx, my - size * 1.02, mw, size * 1.4, 8, null, col, 3.5);
      if (m.label) { const ls = LS, tw = tag(m), sd = side.get(m), bx = sd || (m.right ? mx + mw - tw : Math.min(mx, x + w - tw - 20)), by = sd ? my - size * 0.32 - ls * 0.85 : my + size * 0.58; rr(ctx, bx, by, tw, ls * 1.7, ls * 0.5, col); T(ctx, m.label, bx + tw / 2, by + ls * 1.2, ls, 600, '#FFFFFF', 'center'); }
      ctx.restore();
    });
    ctx.restore();
  }

  function terminal(ctx, v, t, r) {
    const [x, y, w, h] = r; chrome(ctx, r, t.title || 'Terminal', { fill: '#202125' });
    ctx.save(); ctx.beginPath(); ctx.rect(x, y + 51, w, h - 52); ctx.clip();
    if (t.count) { count(ctx, v, t.count, x + w / 2, y + 50 + (h - 50) / 2); ctx.restore(); return; }
    const L = t.lines || [], longest = Math.max(24, t.cols || 0, ...L.map((l) => l.s.length + (l.k === 'cmd' ? 2 : 0)));
    let size = Math.min(LONG ? 42 : 38, (w - 64) / longest / 0.6); size = Math.min(size, (h - 92) / Math.max(4, L.length) / 1.25); const min = LONG ? 22 : 27, wrapAt = t.wrap || (size < min ? Math.floor((w - 64) / min / 0.6) : 0); if (t.wrap) size = Math.min(LONG ? 42 : 38, (w - 64) / t.wrap / 0.6); else if (wrapAt) size = min;
    const rows = []; L.forEach((l, i) => { const s = (l.k === 'cmd' ? '$ ' : '') + l.s; if (wrapAt && s.length > wrapAt) { let q = s; while (q.length > wrapAt) { let c = q.lastIndexOf(' ', wrapAt); if (c < 8) c = wrapAt; rows.push([l, i, q.slice(0, c)]); q = '  ' + q.slice(c).trimStart(); } rows.push([l, i, q]); } else rows.push([l, i, s]); });
    const lh = Math.min(1.62, (h - 92) / rows.length / size), W1 = cw(ctx, size), top = y + 66 + size * 1.1, box = {};
    rows.forEach(([l, i, s], n) => {
      const at = l.at || 0, cy = top + n * size * lh; if (v < at) return; const k = l.k === 'cmd' && l.at !== undefined && !l.done ? s.slice(0, 2 + Math.floor((s.length - 2) * ez(v, at, at + (l.dur || 2), (q) => q))) : s;
      const dim = t.focus && !t.focus.includes(i) ? 1 - 0.65 * ez(v, t.focusAt || 0.3, (t.focusAt || 0.3) + 0.6) : 1;
      ctx.save(); ctx.globalAlpha *= dim * (l.k === 'cmd' ? 1 : ez(v, at, at + 0.4));
      if (l.k === 'ask') { const f = l.fast || 1, a = l.ans || l.s.slice(l.s.lastIndexOf(' ') + 1), j = l.s.length - a.length, q = l.done ? a : a.slice(0, Math.floor(a.length * ez(v, at + 1.5 * f, at + 2.5 * f, (z) => z) + 0.001)); mono(ctx, l.s.slice(0, j), x + 32, cy, size, '#EDEDF0'); mono(ctx, q, x + 32 + j * W1, cy, size, '#7CC4FF', 'left', 600); if (!l.done && v < at + 2.9 * f) caret(ctx, x + 32 + (j + q.length) * W1, cy, size, v < at + 1.5 * f ? (v - at) * 1.4 : 0); }
      else mono(ctx, k, x + 32, cy, size, l.k === 'cmd' ? '#8FD0FF' : l.k === 'err' ? '#FCA5A5' : '#EDEDF0');
      ctx.restore();
      const b = box[i] || (box[i] = [cy, cy, 0]); b[1] = cy; b[2] = Math.max(b[2], s.length);
    });
    (t.marks || []).forEach((m) => {
      const p = Math.min(1, spr(v, m.at || 1, { stiffness: 260, damping: 16 })), b = box[m.i]; if (p <= 0 || !b) return; const col = m.col || ACC, c0 = m.s ? L[m.i].s.indexOf(m.s) + (L[m.i].k === 'cmd' ? 2 : 0) : 0, n = m.s ? m.s.length : b[2];
      const mx = x + 32 + c0 * W1 - 8, my = b[0] - size * 1.05, mw = n * W1 + 16, mh = b[1] - b[0] + size * 1.45;
      ctx.save(); ctx.globalAlpha *= p; rr(ctx, mx, my, mw, mh, 8, null, col, 3.5);
      if (m.label) { const ls = Math.max(size, 32); ctx.font = `600 ${ls * 0.72}px ${F.title}`; const tw = ctx.measureText(m.label).width + ls, right = mx + mw + 14 + tw < x + w - 12, bx = right ? mx + mw + 14 : Math.min(mx, x + w - tw - 14), by = right ? my + mh / 2 - ls * 0.62 : my + mh + 8; rr(ctx, bx, by, tw, ls * 1.24, ls * 0.34, col); T(ctx, m.label, bx + tw / 2, by + ls * 0.87, ls * 0.72, 600, '#FFFFFF', 'center'); }
      ctx.restore();
    });
    ctx.restore();
  }
  // "pause the video" countdown
  function count(ctx, v, c, cx, cy) {
    const n = c.n || 5, q = (v - (c.at || 0)) * K.B, left = Math.max(0, n - q), r = LONG ? 104 : 96, over = q >= n; if (q < 0) return;
    ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = '#3A3B42'; ctx.beginPath(); ctx.arc(cx, cy - 24, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = ACC; ctx.beginPath(); ctx.arc(cx, cy - 24, r, -TAU / 4, -TAU / 4 + TAU * Math.max(0.001, left / n)); ctx.stroke();
    T(ctx, over ? '?' : String(Math.ceil(left)), cx, cy + 12, 104, 700, '#FFFFFF', 'center');
    mono(ctx, 'PAUSE AND THINK', cx, cy + r + 34, 24, '#A8A8A8', 'center', 600);
  }

  // same number of lines as a plain wrap, but of similar length (no lonely last word)
  function balance(ctx, s, size, maxW, w, fam) { if (s.includes('\n')) return s.split('\n'); const n = wrap(ctx, s, size, maxW, w, fam).length; let k = maxW; if (n > 1) while (k > maxW * 0.45 && wrap(ctx, s, size, k - 12, w, fam).length === n) k -= 12; return wrap(ctx, s, size, k, w, fam); }
  function captions(ctx, v, caps) {
    let k = -1; caps.forEach((c, i) => { if (v >= (c.at || 0)) k = i; }); if (k < 0) return;
    const c = caps[k], u = v - (c.at || 0), p = c.still ? 1 : ez(u, 0.1, 1.1), q = c.still ? 1 : ez(u, 0.5, 1.5);
    if (LONG) {
      maskUp(ctx, c.en, X, 886, fit(ctx, c.en, 54, FW, 700, F.title), p, { color: '#FFFFFF' });
      maskUp(ctx, c.ar, W - X, 974, fit(ctx, c.ar, 52, FW, 700, F.ar), q, { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' });
    } else {
      const s = 58, a = balance(ctx, c.en, s, FW, 700), b = balance(ctx, c.ar, 54, FW, 700, F.ar), y0 = 1222;
      a.forEach((l, i) => maskUp(ctx, l, X, y0 + i * s * 1.16, s, ez(u, 0.1 + i * 0.15, 1.1 + i * 0.15), { color: '#FFFFFF' }));
      b.forEach((l, i) => maskUp(ctx, l, W - X, y0 + a.length * s * 1.16 + 26 + i * 78, 54, ez(u, 0.5 + i * 0.15, 1.5 + i * 0.15), { family: F.ar, align: 'right', rtl: true, color: '#7CC4FF' }));
    }
  }
  // where we are in the lesson
  function stepper(ctx, v, secs, i, prev) {
    const n = secs.length; if (LONG) {
      const s = 21, W1 = cw(ctx, s), gap = 34, tot = secs.reduce((a, q) => a + q.length * W1, 0) + gap * (n - 1); let x = W / 2 - tot / 2 + 40;
      secs.forEach((q, k) => { const w = q.length * W1, on = k === i; mono(ctx, q, x, 84, s, on ? '#FFFFFF' : k < i ? '#A8A8A8' : '#696A73', 'left', 600);
        ctx.fillStyle = k <= i ? ACC : '#3A3B42'; const p = on && prev !== i ? ez(v, 0, 1) : 1; ctx.fillRect(x, 98, w * p, 4); x += w + gap; });
    } else {
      const w = (FW - 10 * (n - 1)) / n; secs.forEach((q, k) => { const p = k < i ? 1 : k === i ? (prev !== i ? ez(v, 0, 1) : 1) : 0; rr(ctx, X + k * (w + 10), 228, w, 7, 4, '#3A3B42'); if (p > 0) rr(ctx, X + k * (w + 10), 228, w * p, 7, 4, ACC); });
    }
  }

  // ---------------------------------------------------------------- lesson -> config of kineticFilm
  function build(les) {
    const S = LONG ? les.long : les.short, secs = LONG ? les.sections : les.sectionsShort || les.sections;
    const items = S.map((sc, i) => {
      const prev = S[i - 1];
      return { hold: i < S.length - 1, bg: '#1A1A1B', len: sc.len, vig: { hits: (sc.hits || []).filter((q) => q[2] !== 'type') },   // no keyboard sound: Adel finds it annoying (29 Dec 2026)
       
        full(ctx, v, topline) {
          topline(ctx, LONG ? les.seriesLong || les.series : `${les.series} · ${secs[sc.sec]}`); stepper(ctx, v, secs, sc.sec, prev ? prev.sec : -1);
          const p = prev ? ez(v, 0, 1.1, E.inOutCubic) : 1;
          [['ed', editor], ['tm', terminal]].forEach(([k, fn]) => {
            const b = rectOf(sc, k), a = prev && prev[k] ? rectOf(prev, k) : null;
            if (b && sc[k]) { if (a) fn(ctx, v, sc[k], mix(a, b, p)); else fade(ctx, p, () => { ctx.save(); ctx.translate(0, (1 - p) * 40); fn(ctx, v, sc[k], b); ctx.restore(); }); }
            else if (a && p < 1) fade(ctx, 1 - p * 1.6, () => fn(ctx, 99, prev[k], a));
          });
          if (sc.stage) fade(ctx, p, () => sc.stage(ctx, v, full)); else if (prev && prev.stage && p < 1) fade(ctx, 1 - p * 1.6, () => prev.stage(ctx, 99, full));
          if (sc.over) sc.over(ctx, v, full);
          captions(ctx, v, sc.caps);
        } };
    });
    return { fonts: ['400 20px Plex', '500 20px Plex', '600 20px Plex'], quiet: true, end: 'button', hookLen: LONG ? 8 : 6, items, label: () => '',
      hook: { style: 'cover', hits: [], ...les.hook, art: D.hookArt }, cover: { ...les.hook, art: D.coverArt }, recap: LONG ? les.recapLong : les.recapShort };
  }
  // total length in beats (hook + scenes + recap + last page), for shared/new-lesson.py
  const beats = (les) => (LONG ? 8 : 6) + (LONG ? les.long : les.short).reduce((a, s) => a + s.len, 0) + (LONG ? les.recapLong : les.recapShort).len + (LONG ? 17 : 12);
  return { build, beats, editor, terminal, chrome, mono, cw, LONG, X, Y, FW, SH };
}

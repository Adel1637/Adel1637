// Lessons 4 to 12 of the Python series: common toolkit on top of shared/lesson.js (same scenes, same drawing, fewer lines to write).
//   export const makePyNN = (M, K) => pyTopic(M, K, { file, hook, art, sectionsShort, long, short, recapS, recapL, recapShort, recapLong })
// long / short / art are functions of the kit k:
//   k.S(sec, len, layout, { ed, tm, stage, hits }, [en, ar], [at, en, ar]...)   one scene, sounds are found automatically (one per scene)
//   k.e(code file, options)  editor   k.part(code file, from, to, options)  excerpt with its real line numbers
//   k.r(code file, at, options) run   k.d(code file, options) already run   k.rE / k.dE the same for an error   k.txt(name, lines, at) a text file
//   k.cards, k.tagged, k.ladder, k.stamps: drawings for the 'stage' layout and the cover
import { makeKit } from './kit-dark.js';
import { makeLesson } from './lesson.js';
import { lessonRuns } from './lesson-run.js';
import { PY } from '../python/outputs.js';

export const SECTIONS = ['START', 'PREDICT', 'RUN', 'UNDERSTAND', 'CHANGE', 'FIX', 'YOUR TURN'];
export function pyTopic(M, K, o) {
  const D = makeKit(M, K), { T, sp, ok, tilt, rr = K.rr, DBG, LINE, ACC, GRN, RED, DIM, COL } = D, { F, ez } = K, { W, H } = M, LONG = W > H;
  const R = lessonRuns(PY, o.file), { src, run, done } = R;
  const mono = (ctx, s, x, y, size, col, al = 'left') => T(ctx, s, x, y, size, 600, col, al, F.mono);
  const G = { M, K, D, PY, LONG, T, mono, sp, ez, ok, tilt, rr, DBG, LINE, ACC, GRN, RED, DIM, COL, F, src, run, done, file: o.file };

  G.e = (f, x = {}) => ({ side: 1, file: o.file, src: f ? src(f) : '', ...x });
  G.part = (f, a, b, x = {}) => ({ side: 1, file: o.file, src: src(f).split('\n').slice(a - 1, b).join('\n'), start: a, ...x });
  G.r = (f, at = 0.6, x = {}) => { const { step, ask, ...t } = x; return { lines: run(f, at, { step, ask }), ...t }; };
  G.d = (f, x = {}) => ({ lines: done(f), ...x });
  G.rE = (f, at = 1, x = {}) => ({ cols: LONG ? 64 : 0, lines: run(f, at, { k: 'err' }), ...x });
  G.dE = (f, x = {}) => ({ cols: LONG ? 64 : 0, lines: done(f, { k: 'err' }), ...x });
  G.txt = (title, list, at, x = {}) => ({ title, lines: list.map((s, i) => ({ k: 'out', s, at: at === undefined ? -99 : at + i * 0.5 })), ...x });
  G.goal = (f, at = 0.8, x = {}) => ({ lines: R.lines(f, at, { done: 1 }).map((l, i) => ({ ...l, at: at + i * 0.3 })), ...x });   // expected result of a challenge
  G.think = (n = 6) => ({ count: { at: 2, n } });
  G.mk = (line, s, at, label, col, x = {}) => ({ line, s, at, label, col, ...x });
  G.mt = (i, s, at, label, col) => ({ i, s, at, label, col });

  // one sound per scene: the result, the error, the first mark, or the countdown
  function sounds(sc) {
    if (sc.hits) return sc.hits; const tm = sc.tm || {};
    if (tm.count) return [[tm.count.at, 'think', 'tok', { pitch: 'D5' }]];
    const live = (tm.lines || []).filter((l) => l.k !== 'cmd' && !l.done && l.at > 0), bad = live.find((l) => l.k === 'err'), out = live.filter((l) => l.k === 'out').pop();
    if (bad) return [R.BAD(bad.at)]; if (out) return [R.POP(out.at)];
    const m = [...((sc.ed || {}).marks || []), ...(tm.marks || [])].filter((q) => q.at > 0).sort((a, b) => a.at - b.at)[0]; return m ? [R.POP(m.at, 'mark')] : [];
  }
  // code inside an Arabic sentence keeps its own direction: range(1, 4), order[0], >=
  const bidi = (t) => t.replace(/(?:[A-Za-z_][\w.]*)?[([][^\u0600-\u06FF]*?[)\]]|[!<>=]=|[<>]|(?<![\w\d])-\d+/g, (m) => `\u200E${m}\u200E`);
  G.S = (sec, len, layout, x, ...caps) => { const sc = { sec, len, layout, ...x, caps: caps.map((c) => (typeof c[0] === 'number' ? { at: c[0], en: c[1], ar: bidi(c[2]) } : { at: 0, en: c[0], ar: bidi(c[1]) })) }; sc.hits = sounds(sc); return sc; };

  // ---------------------------------------------------------------- drawings
  // a value with its name (or its position) on a blue label; tcol = colour of the label
  G.tagged = (ctx, cx, cy, w, h, name, val, col, sub, p = 1, tcol = ACC) => {
    if (p <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 22, DBG, LINE, 2);
    const s = Math.min(h * 0.32, (w - 50) / val.length / 0.6), t = h * 0.17; mono(ctx, val, 0, sub ? s * 0.34 + h * 0.02 : s * 0.42 + h * 0.04, s, col, 'center'); if (sub) T(ctx, sub, 0, h / 2 - h * 0.12, h * 0.105, 600, DIM, 'center');
    ctx.font = `600 ${t}px ${F.mono}`; const tw = ctx.measureText(name).width + t * 1.3; rr(ctx, -tw / 2, -h / 2 - t * 0.85, tw, t * 1.7, t * 0.4, tcol); mono(ctx, name, 0, -h / 2 + t * 0.34, t, '#FFFFFF', 'center'); ctx.restore();
  };
  // list = [[name, value, colour, sub, appears at, label colour]] in a row (long) or in a column (Short)
  G.row = (list, x = {}) => (ctx, v, r) => { const n = list.length; list.forEach(([a, b, c, d, at, tc], i) => {
    const p = sp(v, at === undefined ? 0.6 + i * 1.2 : at); if (LONG) G.tagged(ctx, r[0] + r[2] * (i + 0.5) / n, r[1] + (x.dy || 320), Math.min(500, r[2] / n - 40), x.h || 300, a, b, c, d, p, tc); else G.tagged(ctx, r[0] + r[2] / 2, r[1] + 70 + (r[3] - 40) * (i + 0.5) / n, 640, Math.min(230, r[3] / n - 60), a, b, c, d, p, tc); }); if (x.over) x.over(ctx, v, r); };
  // steps joined by arrows: [title, code, sub, code colour, appears at, highlight colour]; o2.arrows === false for independent cards
  G.cards = (list, o2 = {}) => (ctx, v, r) => {
    const n = list.length, gap = o2.arrows === false ? 40 : LONG ? 110 : 70, w = LONG ? Math.min(560, (r[2] - gap * (n - 1)) / n) : 780, h = LONG ? o2.h || 310 : Math.min(230, (r[3] - gap * (n - 1)) / n), tot = LONG ? n * w + (n - 1) * gap : n * h + (n - 1) * gap;
    list.forEach(([a, b, c, col, at = 0.6 + 1.8 * list.findIndex((q) => q[0] === a), hi], i) => {
      const x = LONG ? r[0] + (r[2] - tot) / 2 + w / 2 + i * (w + gap) : r[0] + r[2] / 2, y = LONG ? r[1] + 300 : r[1] + (r[3] - tot) / 2 + h / 2 + i * (h + gap), p = sp(v, at); if (p <= 0) return;
      if (i && o2.arrows !== false) { const q = ez(v, at - 0.4, at + 0.3); ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
        if (LONG) { const x0 = x - w / 2 - gap + 16, x1 = x - w / 2 - 18, e = x0 + (x1 - x0) * q; ctx.moveTo(x0, y); ctx.lineTo(e, y); ctx.moveTo(e - 16, y - 16); ctx.lineTo(e, y); ctx.lineTo(e - 16, y + 16); } else { const y0 = y - h / 2 - gap + 12, y1 = y - h / 2 - 14, e = y0 + (y1 - y0) * q; ctx.moveTo(x, y0); ctx.lineTo(x, e); ctx.moveTo(x - 14, e - 14); ctx.lineTo(x, e); ctx.lineTo(x + 14, e - 14); } ctx.stroke(); }
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p); rr(ctx, -w / 2, -h / 2, w, h, 24, hi === ACC ? '#0E3A5E' : hi === GRN ? '#173A2A' : hi === RED ? '#43201F' : DBG, hi || LINE, hi ? 4 : 1.5);
      const ts = Math.min(LONG ? 48 : 44, (w - 50) / a.length / 0.56), cs = Math.min(LONG ? 36 : 34, (w - 44) / Math.max(1, b.length) / 0.6), ss = Math.min(31, (w - 40) / Math.max(1, c.length) / 0.52);
      T(ctx, a, 0, b ? -h * 0.18 : -h * 0.06, ts, 700, '#FFFFFF', 'center'); if (b) mono(ctx, b, 0, h * 0.08, cs, col || '#8FD0FF', 'center'); T(ctx, c, 0, h * (b ? 0.31 : 0.2), ss, 600, DIM, 'center'); ctx.restore(); });
  };
  // conditions read from top to bottom: [condition, result, true?]; a value goes down until the first true one
  G.ladder = (value, list, x = {}) => (ctx, v, r) => {
    const n = list.length, w = LONG ? 1180 : 900, x0 = r[0] + (r[2] - w) / 2, h = LONG ? 118 : 150, g = LONG ? 26 : 34, y0 = r[1] + (LONG ? 170 : 200), k = list.findIndex((q) => q[2]), t0 = x.at || 6, st = 1.6;
    const pv = sp(v, 0.6); if (pv > 0) { ctx.save(); ctx.translate(r[0] + r[2] / 2, r[1] + (LONG ? 70 : 90)); ctx.scale(pv, pv); rr(ctx, -210, -46, 420, 92, 18, '#0E3A5E', ACC, 3); mono(ctx, value, 0, 16, 46, '#FFFFFF', 'center'); ctx.restore(); }
    list.forEach(([a, b], i) => { const p = sp(v, 1.6 + i * 0.9); if (p <= 0) return; const y = y0 + i * (h + g), tst = v > t0 + i * st && i <= k, hit = tst && i === k, no = tst && i < k, off = i > k && v > t0 + k * st + 0.6;
      ctx.save(); ctx.globalAlpha *= p * (off ? 0.35 : 1); rr(ctx, x0, y, w, h, 20, hit ? '#173A2A' : DBG, hit ? GRN : no ? RED : LINE, hit || no ? 4 : 1.5); mono(ctx, a, x0 + 40, y + h / 2 + 15, LONG ? 42 : 40, '#FDE68A'); T(ctx, b, x0 + w - (LONG ? 120 : 110), y + h / 2 + 15, LONG ? 40 : 36, 700, '#FFFFFF', 'right'); ctx.restore();
      if (hit || no) ok(ctx, x0 + w - 56, y + h / 2, hit, sp(v, t0 + i * st), 32); });
  };
  // loyalty card: n stamps, one more each time
  G.stamps = (ctx, cx, cy, w, n, on) => {
    const h = w * 0.42, r = Math.min(w / (n * 2.6), h * 0.2); rr(ctx, cx - w / 2, cy - h / 2, w, h, 26, DBG, LINE, 2); T(ctx, 'LOYALTY CARD', cx - w / 2 + 34, cy - h / 2 + h * 0.21, w * 0.042, 700, '#FFFFFF'); mono(ctx, `${Math.max(0, Math.min(n, Math.floor(on + 0.01)))} / ${n}`, cx + w / 2 - 34, cy - h / 2 + h * 0.21, w * 0.042, '#8FD0FF', 'right');
    for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * r * 2.45, y = cy + h * 0.12, p = Math.max(0, Math.min(1, on - i)); ctx.strokeStyle = '#5A5B63'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); mono(ctx, String(i + 1), x, y + r * 0.3, r * 0.8, '#7C7D86', 'center'); if (p > 0) ok(ctx, x, y, true, p, r); }
  };

  // ---------------------------------------------------------------- cover art: editor on top, result (or a drawing) below
  const box900 = (ctx, t, v) => { const L = makeLesson(M, K, D), bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i * 2) * 6); o.art({ ...G, L, bob, v }, ctx); };
  G.artCode = (kk, ctx, code, cols, h = 290) => tilt(ctx, 430, 170, -3, () => kk.L.editor(ctx, 99, { file: o.file, src: code, cols }, [0, 20 + kk.bob(0), 800, h]));
  G.artRun = (kk, ctx, lines, cols, y = 330, h = 330, good = true) => { tilt(ctx, 520, y + 160, 2.5, () => kk.L.terminal(ctx, 99, { cols, lines }, [130, y + kk.bob(1), 760, h])); ok(ctx, 884, y + 6 + kk.bob(1), good, 1, 38); };

  const L = makeLesson(M, K, { ...D, ...D.artFns(box900) }), long = o.long(G), short = o.short(G);
  const les = { series: 'PYTHON', seriesLong: 'PYTHON FOR BEGINNERS', sections: SECTIONS, sectionsShort: o.sectionsShort, long, short, hook: o.hook,
    recapShort: { ...o.recapShort, vig: D.rowsVig(o.recapS), len: 14 },
    recapLong: { title: ['WHAT YOU', 'CAN DO NOW.'], ar: 'ما أصبحت تجيده الآن.', en: 'CHECK EACH LINE BEFORE YOU GO ON.', vig: D.rowsVig(o.recapL, { mode: 'check' }), len: 20 } };
  return { cfg: L.build(les), beats: L.beats(les), les };
}

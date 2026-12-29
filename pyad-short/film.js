// How to learn Python from zero — ADVERT for the Python series (vertical). A different style from the lessons on purpose (Adel, 29 Dec 2026):
// a bright studio, 3-D objects, poster type. Idea: you order a course at a café, the printer prints the 12 lessons as a receipt, the price is FREE.
// The set and the objects: lib/ad-set.js. Type on the wall is painted before the 3-D picture, so the objects and their shadows fall on it.
import * as M from './lib/motion.js';
import { makeSet, COL, PX, ITEM0, ITEMH, TOT0, PAPERH, STAMPY } from './lib/ad-set.js';
import { BRAND } from '../shared/brand.js';
const { W, H, E, lerp, clamp, spring } = M, B = 60 / 128;
const ez = (v, a, b, f = E.outExpo) => f(clamp((v - a) / (b - a))), IO = E.inOutCubic, spr = (v, a, k = 240, d = 14) => (v < a ? 0 : spring((v - a) * B, { stiffness: k, damping: d })), mix = (a, b, p) => a.map((q, i) => lerp(q, b[i], p));
const COVER = new URLSearchParams(location.search).get('cover');
let SET;

// ---------------------------------------------------------------- type
const TX = 70, TWD = 940;
const F = { big: (s) => `400 ${s}px Anton`, ar: (s) => `900 ${s}px Cairo`, sm: (s) => `700 ${s}px Cairo` };
const wd = (c, s, f) => { c.font = f; return c.measureText(s).width; }, fit = (c, s, f, max, w) => Math.min(max, max * w / wd(c, s, f(max)));
function put(c, s, x, y, font, col, { al = 'left', rtl = false, k = 1, a = 1, ox = 0 } = {}) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.font = font; c.textAlign = al; c.direction = rtl ? 'rtl' : 'ltr'; c.fillStyle = col; c.translate(x + ox, y); c.scale(k, k); c.fillText(s, 0, 0); c.restore(); }
// a word that lands: big, then in place (p = 0..1)
const slam = (v, at) => ({ a: at <= 0.1 ? 1 : ez(v, at, at + 0.18, (q) => q), k: 1 + 0.35 * (1 - ez(v, at, at + 0.7)) });
const sign = (c, col) => { put(c, BRAND.series, TX, 118, F.sm(30), col); put(c, 'AG STUDIO', W - TX, 118, F.sm(30), col, { al: 'right' }); };
const bg = (c, a, b) => { const g = c.createRadialGradient(W * 0.32, H * 0.3, 100, W * 0.5, H * 0.5, H * 0.75); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const YEL = (c) => bg(c, '#FFE44F', '#FFDB1F'), BLU = (c) => bg(c, '#1C78FF', '#0560F2');
const wave = (v, k = 1) => (d) => [d, 0.1 * k * Math.sin(d * 0.75 + v * 0.55) + 0.05 * k * Math.sin(d * 1.7 - v * 0.8), 0.03 * k * Math.sin(d * 0.6 + v * 0.45), 0.035 * k * Math.sin(d * 0.9 + v * 0.6)];

// ---------------------------------------------------------------- the shots (v = beats since the start of the shot)
const T = { hook: 0, no: 7, print: 16, total: 40.5, pack: 50, daily: 61, end: 71, all: 83 };

// 1. cover: the question on the wall, the printer starts
function hook(c, v, dy = 0) {
  YEL(c); sign(c, COL.ink); const L = ['HOW TO LEARN', 'PYTHON', 'FROM ZERO?'], s1 = fit(c, L[0], F.big, 200, TWD), s2 = fit(c, L[1], F.big, 420, TWD), s3 = fit(c, L[2], F.big, 200, TWD); let y = 172 + dy;
  y += s1 * 0.98; put(c, L[0], TX - 4, y, F.big(s1), COL.ink); y += s2 * 1.0; put(c, L[1], TX - 6, y, F.big(s2), COL.blue); y += s3 * 1.12; put(c, L[2], TX - 4, y, F.big(s3), COL.ink);
  y += 100; put(c, 'كيف تتعلم بايثون من الصفر؟', W - TX, y, F.ar(fit(c, 'كيف تتعلم بايثون من الصفر؟', F.ar, 76, TWD)), COL.ink, { al: 'right', rtl: true });
  const q = ez(v, 0, 7, (a) => a), out = 330 + 342 * ez(v, 0.3, 1.9, IO), hop = Math.max(0, Math.sin(Math.PI * clamp((v - 0.05) / 0.9))) * 0.45;
  SET.render(c, { shade: COL.yellowS, printer: { pos: [-0.1, 0, 0], ry: 0, press: Math.max(0, 1 - Math.abs(v - 0.2) / 0.4) }, cup: { pos: [2.34, hop, 2.3], ry: -0.25 + 0.25 * q, sq: 0.1 * Math.max(0, 1 - Math.abs(v - 1.05) / 0.3) }, paper: { from: 0, to: out, pos: [-0.1, SET.SLOT[1], SET.SLOT[2]] }, cam: [lerp(-2.4, -1.4, q), 7.4, lerp(26.6, 25.4, q)], look: [0.79, 4.15 + dy * 0.0064, 0], focus: [0, 2, 0] });
}
// 2. the objection and the answer
function no(c, v) {
  BLU(c); const two = v >= 4.4, w = two ? v - 4.4 : v, L = two ? ['NO', 'PROBLEM.'] : ['NO', 'EXPERIENCE?'], ar = two ? 'لا مشكلة.' : 'بلا خبرة سابقة؟', col = two ? COL.yellow : '#FFFFFF';
  const s1 = 350, s2 = fit(c, L[1], F.big, 330, TWD); let y = 190 + s1 * 0.9; put(c, L[0], TX - 6, y, F.big(s1), col, slam(w, 0)); y += s2 * 1.12; put(c, L[1], TX - 4, y, F.big(s2), col, slam(w, 0.4)); put(c, ar, W - TX, y + 140, F.ar(104), col, { al: 'right', rtl: true, ...slam(w, 0.9) });
  const fall = v < 1.1 ? 9 * (1 - (v / 1.1) ** 2) : 0, b = v < 1.1 ? 0 : 0.5 * Math.max(0, Math.sin(Math.PI * clamp((v - 1.1) / 0.8))), jump = 1.0 * Math.sin(Math.PI * clamp((w - 0.1) / 1.1)) * (two ? 1 : 0), sq = 0.16 * (Math.max(0, 1 - Math.abs(v - 1.15) / 0.28) + (two ? Math.max(0, 1 - Math.abs(w - 1.25) / 0.28) : 0));
  SET.render(c, { shade: COL.blueS, cup: { pos: [0.55, fall + b + jump, 0], ry: two ? -0.2 + Math.PI * 2 * ez(w, 0.1, 1.5, E.outCubic) : -0.42 + 0.05 * v, rz: v < 1.1 ? -0.2 * (1 - v / 1.1) : 0, sq }, cam: [-1.6, 5.6, lerp(20.4, 19.6, v / 9)], look: [0.35, 3.75, 0], focus: [0, 2, 0] });
}
// 3 and 4. the receipt: one lesson per feed, then the total, the stamp, and the paper is torn off
const BASE = 112, FEED = 1.65, START = 3.6, HITAT = 5.2, TEAR = 8.6;
function feed(v) { let L = ITEM0 + BASE; for (let i = 0; i < 12; i++) L += ITEMH * ez(v, START + i * FEED, START + i * FEED + 0.55, IO); return L; }
function receipt(c, v) {
  YEL(c);
  const w = v - (T.total - T.print), long = PAPERH - 30, L = w < 0 ? feed(v) : lerp(ITEM0 + BASE + 12 * ITEMH, long, ez(w, 0, 2.6, IO));
  const near = { cam: [-1.1, 5.0, 14.2], look: [0.02, 4.02, 0.4] }, start = { cam: [-3.2, 5.6, 17], look: [0.1, 3.6, 0.3] }, tot = { cam: [2.5, 5.5, 11.7], look: [0.06, 3.72, 0.4] };
  const p = ez(v, 0, 2.4, IO), q = ez(w, 0.4, 3, IO), drift = clamp(v / 24), hit = w - HITAT, sh = hit > 0 ? Math.exp(-hit * 3.2) * Math.sin(hit * 26) : 0;
  const cam = mix(mix(start.cam, [near.cam[0] + 1.5 * drift, near.cam[1], near.cam[2]], p), tot.cam, q), look = mix(mix(start.look, near.look, p), tot.look, q); look[0] += sh * 0.09; look[1] += sh * 0.13;
  // the words stand on the wall, then the paper pushes them up and out of the picture
  if (v < 24) {
    SET.aim({ cam, look }); const top = SET.project([0, SET.SLOT[1] + SET.table(L / PX)[0], SET.SLOT[2]])[1], z1 = 270, z2 = fit(c, 'THE MENU.', F.big, 330, TWD), y2 = 330 + z2 * 1.12, mv = Math.min(0, top - 34 - (y2 + 172));
    if (y2 + 180 + mv > 0) { put(c, 'HERE’S', TX - 4, 330 + mv, F.big(z1), COL.ink, slam(v, 0.05)); put(c, 'THE MENU.', TX - 4, y2 + mv, F.big(z2), COL.blue, slam(v, 0.45)); put(c, 'إليك القائمة.', W - TX, y2 + 136 + mv, F.ar(104), COL.ink, { al: 'right', rtl: true, ...slam(v, 0.9) }); }
  }
  const y0 = SET.SLOT[1] + (long - (TOT0 + STAMPY)) / PX, tz = SET.SLOT[2] - 0.05 * (y0 - SET.SLOT[1]), z = hit < -1.3 || hit > 1.6 ? null : hit < 0 ? lerp(3.4, 0, ez(hit, -1.3, 0, E.inExpo)) : 3.4 * ez(hit, 0.35, 1.5, IO), away = hit < 0 ? 1 - ez(hit, -1.3, -0.25, IO) : ez(hit, 0.35, 1.5, IO);
  const g = w - TEAR, fly = g > 0 ? g * g * 9 + g * 3 : 0;
  SET.render(c, { shade: COL.yellowS, printer: {}, cup: { pos: [2.75, 0, 1.3], ry: 0.1 }, paper: { from: 0, to: g > 0 ? PAPERH : L, stamped: hit >= 0, pos: [SET.SLOT[0] + fly * 0.12, SET.SLOT[1] + fly, SET.SLOT[2] + Math.min(1.2, fly * 0.3) - 0.12 * Math.max(0, sh)], rz: g > 0 ? -0.2 * Math.min(1, g * 1.4) : 0 }, stamp: z === null ? null : { pos: [0.02 + away * 4.6, y0 - away * 1.2, tz + z + 0.02], rx: -0.5 * away, ry: 0.55 * away, rz: 0.13 }, cam, look, focus: [0, 4, 0] });
}
// 5. the product shot and the slogan
function pack(c, v) {
  YEL(c); put(c, BRAND.series, TX, 118, F.sm(30), COL.ink); const s = 182, L = [['PYTHON,', COL.blue], ['SERVED', COL.ink], ['SIMPLE.', COL.ink]]; L.forEach(([t, col], i) => put(c, t, TX - 4, 390 + i * s * 1.14, F.big(s), col, slam(v, 0.5 + i * 0.45)));
  put(c, 'بايثون، بكل بساطة.', TX + 515, 945, F.ar(fit(c, 'بايثون، بكل بساطة.', F.ar, 66, 515)), COL.blue, { rtl: true, al: 'right', a: ez(v, 1.9, 2.5), ox: -60 * (1 - ez(v, 1.9, 2.9)) });
  const dr = spr(v, 0.1, 90, 11), q = v / 11;
  SET.render(c, { shade: COL.yellowS, cup: { pos: [-1.75, 0.35, 1.0], ry: -0.18 + 0.22 * q }, paper: { from: 0, to: PAPERH, stamped: true, path: wave(v, 1), pos: [1.98, 1.1 + 10 * (1 - dr), -0.3], rz: -0.03 + 0.015 * Math.sin(v * 0.5), ry: -0.12 }, cam: [lerp(-1.1, -0.6, q), 7.2, lerp(30.4, 29.6, q)], look: [0.15, 5.2, 0], focus: [0, 4, 0], wallZ: -2.6 });
  const e = ez(v, 3, 3.8), g = ez(v, 3.4, 4.2); put(c, '12 LESSONS,', TX, 1070 + 30 * (1 - e), F.ar(50), COL.ink, { a: e }); put(c, 'ONE COMPLETE PROGRAM.', TX, 1134 + 30 * (1 - e), F.ar(fit(c, 'ONE COMPLETE PROGRAM.', F.ar, 50, 515)), COL.ink, { a: e }); put(c, 'دروس قصيرة، ثم برنامج كامل.', TX + 515, 1216 + 30 * (1 - g), F.ar(fit(c, 'دروس قصيرة، ثم برنامج كامل.', F.ar, 50, 515)), COL.ink, { al: 'right', rtl: true, a: g });
}
// 6. the promise: a new lesson every day. The cups move on by one, like the days
const STEP = 1.55;
function daily(c, v) {
  BLU(c); sign(c, '#FFFFFF'); const a = 'A NEW LESSON', b = 'EVERY DAY.', s1 = fit(c, a, F.big, 260, TWD), s2 = fit(c, b, F.big, 300, TWD), y1 = 190 + s1 * 0.95, y2 = y1 + s2 * 1.12;
  put(c, a, TX - 4, y1, F.big(s1), '#FFFFFF', { k: 1 + 0.05 * (1 - ez(v, 0, 0.7)) }); put(c, b, TX - 4, y2, F.big(s2), COL.yellow, slam(v, 0.5));
  put(c, 'درس جديد كل يوم.', W - TX, y2 + 150, F.ar(110), COL.yellow, { al: 'right', rtl: true, ...slam(v, 1.0) });
  const e = ez(v, 2, 2.9); put(c, 'On my account.', TX, y2 + 262 + 24 * (1 - e), F.ar(54), '#FFFFFF', { a: e }); put(c, 'على حسابي.', W - TX, y2 + 262 + 24 * (1 - e), F.ar(58), '#FFFFFF', { al: 'right', rtl: true, a: e });
  let at = 1; for (let i = 0; i < 5; i++) at += ez(v, 1.5 + i * STEP, 1.5 + i * STEP + 0.75, IO);
  SET.render(c, { shade: COL.blueS, row: { at, gap: 2.55, ry: -0.06 }, cam: [-0.9, 5.2, 17.4], look: [0, 3.35, 0], focus: [0, 2, 0] });
}
// 7. the button
const CLICK = 5.4;
function end(c, v) {
  YEL(c); sign(c, COL.ink); const s1 = fit(c, 'KEEP IT', F.big, 300, TWD), s2 = fit(c, 'SIMPLE.', F.big, 330, TWD); put(c, 'KEEP IT', TX - 4, 470, F.big(s1), COL.ink, slam(v, 0.1)); put(c, 'SIMPLE.', TX - 4, 830, F.big(s2), COL.blue, slam(v, 0.55)); put(c, 'اجعلها بسيطة.', W - TX, 975, F.ar(104), COL.ink, { al: 'right', rtl: true, ...slam(v, 1.1) });
  const on = v >= CLICK + 0.25, press = Math.max(0, 1 - Math.abs(v - CLICK - 0.1) / 0.4), k = spr(v, 1.4, 200, 13), p = ez(v, CLICK - 2.2, CLICK - 0.25, IO), away = ez(v, CLICK + 1.2, CLICK + 3, E.inCubic), px = lerp(lerp(4.6, 1.3, p), 4.6, away), py = lerp(lerp(-5, -0.08, p), -4.6, away), pz = lerp(lerp(2.4, 1.15, p), 2.4, away) - 0.32 * press;
  SET.render(c, { shade: COL.yellowS, floor: false, wallZ: -0.12, button: { pos: [0, -1.27, 0], k: Math.max(0.001, k * 0.9), press, on }, pointer: p > 0 ? { pos: [px, py - 0.95, pz], rx: -0.12, ry: -0.18 } : null, cam: [-1.2, 0.7, 21], look: [0, 0, 0], focus: [0, -1, 0], sun: [-5, 9, 11] });
  const e = ez(v, 2.2, 3.1), t = `Follow for more ${BRAND.topic}`, a = `تابعني لمزيد من ${BRAND.topicAr}`; put(c, t, TX, 1528 + 30 * (1 - e), F.sm(fit(c, t, F.sm, 54, TWD)), COL.ink, { a: e }); const g = ez(v, 2.6, 3.5); put(c, a, W - TX, 1616 + 30 * (1 - g), F.ar(fit(c, a, F.ar, 58, TWD)), COL.ink, { al: 'right', rtl: true, a: g });
}

const SHOTS = [[T.hook, hook], [T.no, no], [T.print, receipt], [T.pack, pack], [T.daily, daily], [T.end, end]];
M.film({
  fonts: ['400 100px Anton', '700 60px Mono', '900 60px Cairo', '700 60px Cairo'], shutter: 0.55,
  samples: (t) => { const u = t / B, S = T.total + HITAT, X = T.total + TEAR, R = [[T.no, T.no + 0.7, 4], [T.no + 0.7, T.no + 1.3, 10], [T.no + 4.4, T.no + 5.8, 8], [S - 1.3, S + 0.8, 18], [S + 0.8, S + 1.6, 10], [X, X + 0.5, 20], [T.pack, T.pack + 1.0, 14], [T.end + CLICK - 2, T.end + CLICK, 4], ...[0, 1, 2, 3, 4].map((i) => [T.daily + 1.5 + i * STEP, T.daily + 2.25 + i * STEP, 6])], h = R.find(([a, b]) => u > a && u < b); return h ? h[2] : 1; },
  // five soft touches, no more (Adel: more is « trop gênant »); each one on the frame of its contact. The first one is the sound on image 0 (shared/accroche.md)
  hits: [[0.2, 'printer button', 'press', { gain: 0.8 }], [T.no + 1.1, 'cup lands', 'set'], [T.no + 5.6, 'cup lands again', 'set', { gain: 0.8 }], [T.total + HITAT, 'stamp', 'stamp'], [T.end + CLICK + 0.02, 'button down', 'press']],
  async init() { await Promise.all(['900 60px Cairo', '700 60px Cairo'].map((f) => document.fonts.load(f, 'بايثون للمبتدئين'))); SET = await makeSet(W, H); },
  draw(ctx, u) {
    if (COVER) { hook(ctx, 3.2, COVER === 'tiktok' ? 100 : 40); return; }
    let k = 0; SHOTS.forEach(([t], i) => { if (u >= t) k = i; }); SHOTS[k][1](ctx, u - SHOTS[k][0]);
  },
});

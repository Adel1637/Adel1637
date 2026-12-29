// AG Studio "paper & ink" sound palette (Dec. 2026), made for the paper-cut / before-after style.
// Everything is modelled (no samples): paper, marker and chalk, scissors, tape, rubber stamp, soft phone taps,
// and a wooden marimba for the tuned notes, all in one key (D major pentatonic), with a new 3-note signature.
//   node shared/sfx-paper.mjs <film>                       -> <film>/audio/sfx.wav
//   node shared/sfx-paper.mjs --demo out.wav               a sampler of the palette
//   node shared/sfx-paper.mjs --hits hits.json dur out.wav stand-alone pieces
// The older hit names (click, thud, whoosh, ...) still work: they map to the paper sounds.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const SR = 48000, TAU = Math.PI * 2, STEM = 0.4;
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let rnd = mulberry32(1);
const gauss = () => { const u = Math.max(rnd(), 1e-12), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); };
const NOTES = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const midiOf = (p) => { if (typeof p === 'number') return 69 + 12 * Math.log2(p / 440); const m = /^([A-G][#b]?)(-?\d)$/.exec(p); return NOTES[m[1]] + 12 * (Number(m[2]) + 1); };
const fromMidi = (m) => 440 * 2 ** ((m - 69) / 12);
const SCALE = [2, 4, 6, 9, 11];                                    // D E F# A B
function snap(p) { const m = Math.round(midiOf(p)); for (let d = 0; d < 7; d++) for (const s of [m + d, m - d]) if (SCALE.includes(((s % 12) + 12) % 12)) return fromMidi(s); return fromMidi(m); }
const buf = (s) => new Float32Array(Math.max(1, Math.round(s * SR)));
class Biquad {
  constructor(kind, f, q = 0.707) { this.kind = kind; this.x1 = this.x2 = this.y1 = this.y2 = 0; this.set(f, q); }
  set(f, q = this.q) {
    this.q = q; const w = TAU * Math.min(Math.max(f, 20), SR * 0.45) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2;
    if (this.kind === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (this.kind === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; }
    const a0 = 1 + al; [this.b0, this.b1, this.b2, this.a1, this.a2] = [b0 / a0, b1 / a0, b2 / a0, (-2 * c) / a0, (1 - al) / a0];
  }
  tick(x) { const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2; this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y; return y; }
}
const filt = (x, k, f, q) => { const b = new Biquad(k, f, q); for (let i = 0; i < x.length; i++) x[i] = b.tick(x[i]); return x; };
const add = (d, s, g = 1, at = 0) => { for (let i = 0; i < s.length && at + i < d.length; i++) if (at + i >= 0) d[at + i] += g * s[i]; return d; };
const norm = (x, peak = 1) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (m > 0) for (let i = 0; i < x.length; i++) x[i] *= peak / m; return x; };
const fadeOut = (x, sec = 0.01) => { const n = Math.round(sec * SR); for (let i = 0; i < n && i < x.length; i++) x[x.length - 1 - i] *= i / n; return x; };

// ---------------------------------------------------------------- the palette
const env = (len, a, d) => (i) => { const t = i / SR; return (1 - Math.exp(-t / a)) * Math.exp(-t / d); };
// paper fibres: a cloud of tiny random clicks, density shaped by e(p) (p = 0..1 along the sound)
function grains(len, rate, e = () => 1, o = {}) {
  const x = buf(len), n = Math.round(rate * len);
  for (let k = 0; k < n; k++) {
    const at = Math.floor(rnd() * x.length), p = at / x.length; if (rnd() > e(p)) continue;
    const L = Math.round((0.0003 + rnd() * (o.grain || 0.0014)) * SR), a = (0.3 + rnd() * 0.7) * (rnd() < 0.5 ? -1 : 1);
    for (let i = 0; i < L && at + i < x.length; i++) x[at + i] += a * gauss() * Math.exp(-i / (L * 0.3));
  }
  return filt(x, 'hp', o.hp || 1800);
}
const bell1 = (p, c = 0.5, w = 0.5) => Math.max(0, 1 - Math.abs(p - c) / w);
// wooden marimba bar: tuned (D pentatonic), 1 : 3.93 : 9.2 partials, felt-mallet attack
function marimba(o = {}) {
  const f = snap(o.pitch || 'D5'), len = o.len || 0.9, x = buf(len);
  [[1, 1, 0.32], [3.93, 0.32, 0.06], [9.2, 0.08, 0.02]].forEach(([r, a, tau]) => { for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] += a * Math.sin(TAU * f * r * t) * Math.exp(-t / (tau * len / 0.9)) * (1 - Math.exp(-t / 0.0015)); } });
  add(x, filt(Float32Array.from({ length: Math.round(0.004 * SR) }, () => gauss()), 'lp', 2500), 0.12);
  return fadeOut(norm(x, 1), 0.04);
}
function notes(list, gap = 0.08, len = 1) { const x = buf(len + gap * list.length + 0.2); list.forEach((p, k) => add(x, marimba({ pitch: p, len }), 0.7 - 0.08 * k, Math.round(k * gap * SR))); return norm(x, 1); }
// a sheet of paper landing flat on a desk
function slap(o = {}) {
  const x = buf(0.22), e = env(0.22, 0.0006, 0.009);
  const body = filt(Float32Array.from({ length: x.length }, (_, i) => gauss() * e(i)), 'bp', o.tone || 1300, 0.6); add(x, body, 1);
  let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; ph += TAU * (120 - 50 * Math.min(1, t / 0.04)) / SR; x[i] += 0.5 * Math.sin(ph) * Math.exp(-t / 0.035); }
  add(x, grains(0.08, 500, (p) => 1 - p), 0.08);
  return norm(filt(x, 'lp', 2400), 1);
}
// paper sliding through the air (anchored on its peak)
function rustle(o = {}) {
  const len = o.len || 0.5, x = buf(len), bp = new Biquad('bp', 2000, 0.7);
  for (let i = 0; i < x.length; i++) { const p = i / x.length; if (i % 32 === 0) bp.set(600 + 1000 * Math.sin(Math.PI * p), 0.6); x[i] = bp.tick(gauss()) * Math.sin(Math.PI * p) ** 2; }
  add(x, grains(len, 500, (p) => Math.sin(Math.PI * p) ** 1.5), 0.15);
  return norm(filt(x, 'lp', 2800), 0.85);
}
// page turn: a fast rustle with a few crisp folds and a soft landing
function flip() { const x = buf(0.55); add(x, rustle({ len: 0.35 }), 0.8); add(x, grains(0.3, 2600, (p) => bell1(p, 0.55, 0.35), { grain: 0.0008 }), 0.7); add(x, slap({ tone: 1800 }), 0.35, Math.round(0.34 * SR)); return norm(x, 1); }
// crumpling paper: bursts of crackle
function crumple(o = {}) {
  const len = o.len || 0.55, centers = Array.from({ length: 5 }, () => rnd() * 0.8 + 0.1);
  const x = grains(len, 4000, (p) => Math.min(1, centers.reduce((s, c) => s + bell1(p, c, 0.09), 0) + 0.1), { grain: 0.002, hp: 900 });
  add(x, filt(Float32Array.from({ length: x.length }, (_, i) => gauss() * Math.sin(Math.PI * i / x.length)), 'lp', 600), 0.15);
  return fadeOut(norm(filt(x, 'lp', 3500), 0.9), 0.02);
}
// marker or chalk writing: friction strokes (a few per second), grit, a faint felt-tip squeak
function scribble(o = {}) {
  const len = o.len || 0.5, x = buf(len), rate = o.rate || 7, bp = new Biquad('bp', 1600, 0.9); let ph = 0, sq = 0;
  const jit = Array.from({ length: 64 }, () => 0.7 + rnd() * 0.6);
  for (let i = 0; i < x.length; i++) {
    const t = i / SR, k = Math.floor(t * rate), s = (t * rate) % 1, stroke = Math.sin(Math.PI * s) ** 0.6 * jit[k % 64];
    if (i % 64 === 0) bp.set(1300 + 700 * stroke, 0.9);
    ph += TAU * (1900 + 300 * stroke + 60 * Math.sin(TAU * 31 * t)) / SR; sq = 0.02 * Math.sin(ph) * stroke * (k % 3 === 1 ? 1 : 0.2);
    x[i] = bp.tick(gauss()) * stroke + sq;
  }
  for (let i = 0; i < Math.min(x.length, 0.01 * SR); i++) x[i] *= i / (0.01 * SR);
  return fadeOut(norm(filt(x, 'lp', 3000), 0.8), 0.03);
}
// one short pencil tick
function pencil() { const x = buf(0.05), e = env(0.05, 0.0005, 0.007); for (let i = 0; i < x.length; i++) x[i] = gauss() * e(i); filt(x, 'bp', 4200, 1.4); add(x, marimba({ pitch: 'A7', len: 0.05 }), 0.08); return norm(x, 1); }
// scissors: shear, then two metal clicks
function snip() {
  const x = buf(0.2), metal = (at) => { const y = buf(0.05); [[3100, 1, 0.012], [4700, 0.6, 0.008], [7900, 0.3, 0.005]].forEach(([f, a, tau]) => { for (let i = 0; i < y.length; i++) { const t = i / SR; y[i] += a * Math.sin(TAU * f * t) * Math.exp(-t / tau); } }); add(x, y, 1, Math.round(at * SR)); };
  const sh = filt(Float32Array.from({ length: Math.round(0.07 * SR) }, (_, i) => gauss() * Math.sin(Math.PI * i / (0.07 * SR))), 'bp', 5000, 1); add(x, sh, 0.5, Math.round(0.01 * SR));
  metal(0.0); metal(0.08); return norm(x, 1);
}
// tape ripped off the roll, accelerating to the hit (anchored on its end)
function tear(o = {}) {
  const len = o.len || 0.8, x = grains(len, 5000, (p) => 0.05 + 0.95 * p ** 1.8, { grain: 0.0009, hp: 700 }), bp = new Biquad('bp', 900, 1.2);
  for (let i = 0; i < x.length; i++) { const p = i / x.length; if (i % 32 === 0) bp.set(800 + 2800 * p, 1.2); x[i] += 0.5 * bp.tick(gauss()) * p ** 1.5; }
  return fadeOut(norm(filt(x, 'lp', 3000), 0.9), 0.004);
}
// rubber stamp on paper: low thump, rubber knock, paper slap
function stamp() {
  const x = buf(0.6); let ph = 0;
  for (let i = 0; i < x.length; i++) { const t = i / SR; ph += TAU * (62 + 60 * Math.exp(-t / 0.05)) / SR; x[i] = Math.tanh(1.8 * Math.sin(ph)) * Math.exp(-t / 0.16); }
  const knock = buf(0.08); for (let i = 0; i < knock.length; i++) { const t = i / SR; knock[i] = Math.sin(TAU * 230 * t) * Math.exp(-t / 0.018); } add(x, knock, 0.5);
  add(x, slap({ tone: 900 }), 0.6); return norm(x, 1);
}
// fingertip on glass: soft, short, a little body
function touch(o = {}) {
  const x = buf(0.06), f = o.f || 260;
  for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = Math.sin(TAU * f * t) * Math.exp(-t / 0.008) + 0.5 * gauss() * Math.exp(-t / 0.0015); }
  return norm(filt(x, 'lp', 2600), 1);
}
// typing on a phone keyboard: soft taps, uneven rhythm
function softkeys(o = {}) {
  const n = o.n || 10, len = o.len || 1, x = buf(len + 0.08);
  for (let k = 0; k < n; k++) add(x, touch({ f: 220 + rnd() * 120 }), 0.5 + rnd() * 0.5, Math.round(((k + 0.1 + rnd() * 0.6) / n) * len * SR));
  return norm(x, 0.9);
}
// the new AG Studio signature: three marimba notes D5 - F#5 - A5 and a soft paper landing under the first
function motif() { const x = buf(1.8); add(x, notes(['D5', 'F#5', 'A5'], 0.12, 1.3), 1); add(x, slap({ tone: 1600 }), 0.18); return norm(x, 1); }

const P = {
  // paper & ink
  slap: { fn: (o) => slap(o), gain: 0.22 },
  rustle: { fn: (o) => rustle(o), gain: 0.12, anchor: 'peak', peak: (o) => (o.len || 0.5) / 2 },
  flip: { fn: () => flip(), gain: 0.14 },
  crumple: { fn: (o) => crumple(o), gain: 0.1 },
  scribble: { fn: (o) => scribble(o), gain: 0.09 },
  pencil: { fn: () => pencil(), gain: 0.14 },
  snip: { fn: () => snip(), gain: 0.14 },
  tear: { fn: (o) => tear(o), gain: 0.1, anchor: 'end' },
  stamp: { fn: () => stamp(), gain: 0.35 },
  touch: { fn: (o) => touch(o), gain: 0.4 },
  softkeys: { fn: (o) => softkeys(o), gain: 0.3 },
  note: { fn: (o) => marimba(o), gain: 0.3 },
  success: { fn: () => notes(['D5', 'F#5', 'A5', 'D6'], 0.07, 1.1), gain: 0.3 },
  nope: { fn: () => notes(['B4', 'F#4'], 0.13, 0.6), gain: 0.3 },
  motif: { fn: () => motif(), gain: 0.34 },
  // the older names, mapped to the paper sounds
  click: { fn: (o) => touch(o), gain: 0.4 },
  tick: { fn: () => pencil(), gain: 0.14 },
  tok: { fn: (o) => marimba({ pitch: 'D4', len: 0.35, ...o }), gain: 0.3 },
  pop: { fn: (o) => marimba({ pitch: 'A5', len: 0.6, ...o }), gain: 0.26 },
  blip: { fn: (o) => marimba({ pitch: 'F#6', len: 0.5, ...o }), gain: 0.16 },
  bell: { fn: () => notes(['D5', 'F#5', 'A5', 'D6'], 0.07, 1.1), gain: 0.3 },
  coins: { fn: () => notes(['A5', 'D6', 'F#6'], 0.05, 0.8), gain: 0.25 },
  thud: { fn: (o) => slap(o), gain: 0.22 },
  whoosh: { fn: (o) => rustle(o), gain: 0.12, anchor: 'peak', peak: (o) => (o.len || 0.5) / 2 },
  crash: { fn: (o) => crumple({ len: 1, ...o }), gain: 0.1 },
  riser: { fn: (o) => tear(o), gain: 0.1, anchor: 'end' },
  swell: { fn: (o) => tear({ len: 1.2, ...o }), gain: 0.08, anchor: 'end' },
  sub: { fn: () => stamp(), gain: 0.5 },
  impact: { fn: () => stamp(), gain: 0.6 },
  boing: { fn: () => notes(['B4', 'F#4'], 0.13, 0.6), gain: 0.3 },
  type: { fn: (o) => softkeys(o), gain: 0.3 },
};

function reverb(send, room = 0.82, damp = 0.35) {
  const s = SR / 44100, combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], alls = [556, 441, 341, 225], out = [];
  for (const spread of [0, 23]) {
    const y = new Float32Array(send.length);
    for (const d of combs) { const L = Math.round((d + spread) * s), b = new Float32Array(L); let idx = 0, store = 0; for (let i = 0; i < send.length; i++) { const o = b[idx]; store = o * (1 - damp) + store * damp; b[idx] = send[i] * 0.015 + store * room; y[i] += o; idx = (idx + 1) % L; } }
    for (const d of alls) { const L = Math.round((d + spread) * s), b = new Float32Array(L); let idx = 0; for (let i = 0; i < y.length; i++) { const bo = b[idx], o = -y[i] + bo; b[idx] = y[i] + bo * 0.5; y[i] = o; idx = (idx + 1) % L; } }
    out.push(y);
  }
  return out;
}
function writeWav(file, L, R) {
  const n = L.length, data = Buffer.alloc(n * 8);
  for (let i = 0; i < n; i++) { data.writeFloatLE(L[i], i * 8); data.writeFloatLE(R[i], i * 8 + 4); }
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(3, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 8, 28); h.writeUInt16LE(8, 32); h.writeUInt16LE(32, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.concat([h, data]));
}
function place(hits, duration) {
  const n = Math.round(duration * SR), L = new Float32Array(n), R = new Float32Array(n), send = new Float32Array(n);
  let placed = 0;
  hits.forEach((h, k) => {
    if (!h.sfx) return;
    const names = h.sfx.split('+').map((s) => s.trim());
    if (/hook slam|end wipe/.test(h.label || '')) names.push('motif');        // signature at the start and on the end page
    names.forEach((name, j) => {
      const def = P[name]; if (!def) { console.error(`unknown sfx "${name}" (${h.label})`); process.exit(1); }
      const o = h.opts || {}; rnd = mulberry32(k * 7919 + j * 104729 + 1);
      const x = def.fn(o), anchor = o.anchor || def.anchor || 'start';
      const lead = anchor === 'end' ? x.length / SR : anchor === 'peak' ? (def.peak ? def.peak(o) : x.length / SR / 2) : 0;
      const at = Math.round((h.t - lead) * SR), g = (o.gain ?? def.gain) * STEM, pan = Math.max(-1, Math.min(1, o.pan ?? (rnd() - 0.5) * 0.3));
      const gl = g * Math.sqrt((1 - pan) / 2) * Math.SQRT2, gr = g * Math.sqrt((1 + pan) / 2) * Math.SQRT2, verb = name === 'motif' || name === 'bell' ? 0.35 : o.verb ?? 0.12;
      for (let i = 0; i < x.length; i++) { const d = at + i; if (d < 0 || d >= n) continue; L[d] += gl * x[i]; R[d] += gr * x[i]; send[d] += g * verb * x[i]; }
      placed++;
    });
  });
  const [wl, wr] = reverb(send); for (let i = 0; i < n; i++) { L[i] += wl[i]; R[i] += wr[i]; }
  return { L, R, placed };
}

const args = process.argv.slice(2);
if (args[0] === '--demo') {
  const seq = ['motif', 'slap', 'rustle', 'flip', 'crumple', 'scribble', 'pencil', 'snip', 'tear', 'stamp', 'touch', 'softkeys', 'note', 'nope', 'success'];
  const hits = []; let t = 0.4; const marks = [];
  seq.forEach((s) => { const at = s === 'tear' ? t + 0.8 : s === 'rustle' ? t + 0.25 : t; hits.push({ t: at, sfx: s, label: s, opts: s === 'softkeys' ? { n: 9, len: 0.9 } : s === 'scribble' ? { len: 0.9 } : {} }); marks.push(`${t.toFixed(1)}s ${s}`); t += s === 'motif' ? 1.8 : s === 'tear' || s === 'scribble' || s === 'softkeys' ? 1.4 : 1.0; });
  const { L, R } = place(hits, t + 1.5); writeWav(args[1] || 'sfx-demo.wav', L, R); console.log('demo ->', args[1]); console.log(marks.join('\n')); process.exit(0);
}
if (args[0] === '--hits') {                                              // --hits hits.json duration out.wav (stand-alone pieces: stories...)
  const hits = JSON.parse(fs.readFileSync(args[1], 'utf8')), { L, R, placed } = place(hits, Number(args[2]) + 1);
  writeWav(args[3], L, R); console.log(`AG paper palette: ${placed} sounds -> ${args[3]}`); process.exit(0);
}
const film = args[0];
if (!film) { console.error('usage: sfx-paper.mjs <film> | --demo out.wav | --hits hits.json duration out.wav'); process.exit(1); }
const ROOT = process.cwd(), SYNC = '/root/.claude/plugins/synced';
const SKILL = process.env.MOTION_REEL_SKILL || fs.readdirSync(SYNC).filter((a) => fs.statSync(`${SYNC}/${a}`).isDirectory()).flatMap((a) => fs.readdirSync(`${SYNC}/${a}`).map((b) => `${SYNC}/${a}/${b}/skills/motion-reel`)).find((p) => fs.existsSync(p));
// the film's own format: without it a Short was read as 16:9, so it got the sound times of the long video (fixed 29 Dec 2026)
const FMT = (JSON.parse(fs.readFileSync(path.join(ROOT, film, 'film.json'), 'utf8')).formats || ['16x9'])[0];
const r = spawnSync('node', [path.join(SKILL, 'scripts', 'render.mjs'), '--film', film, '--format', FMT, '--hits'], { cwd: ROOT, encoding: 'utf8' });
if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
const hits = JSON.parse(fs.readFileSync(path.join(ROOT, 'out', film, 'hits.json'), 'utf8'));
const duration = Number(JSON.parse(fs.readFileSync(path.join(ROOT, film, 'film.json'), 'utf8')).duration || 15);
const { L, R, placed } = place(hits, duration + 1);
writeWav(path.join(ROOT, film, 'audio', 'sfx.wav'), L, R);
console.log(`AG paper palette: ${placed} sounds -> ${film}/audio/sfx.wav`);

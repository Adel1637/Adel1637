// Advert foley (29 Dec 2026): for the teasers in advertising style. Adel: the paper-and-marimba sounds of the lessons do not suit the advert.
// Rule: every sound is the sound of an object you see, on the frame where it moves. No marimba, no whoosh for decoration, no keyboard.
// Modelled, no samples: receipt printer, paper cup, rubber stamp, torn paper, counter bell, push button.
//   node shared/sfx-ad.mjs <film>   -> <film>/audio/sfx.wav     (film.json "sound": "sfx-ad" makes shared/produce.sh use it)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const SR = 48000, TAU = Math.PI * 2;
let seed = 1; const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(Math.max(rnd(), 1e-12))) * Math.cos(TAU * rnd());
const buf = (s) => new Float32Array(Math.max(1, Math.round(s * SR))), clamp = (x) => Math.max(0, Math.min(1, x));
function biquad(kind) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0, b1, b2, a1, a2;
  return { set(f, q = 0.707) { const w = TAU * Math.min(Math.max(f, 20), SR * 0.45) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al, k = kind === 'lp' ? [(1 - c) / 2, 1 - c, (1 - c) / 2] : kind === 'hp' ? [(1 + c) / 2, -(1 + c), (1 + c) / 2] : [al, 0, -al]; [b0, b1, b2, a1, a2] = [k[0] / a0, k[1] / a0, k[2] / a0, -2 * c / a0, (1 - al) / a0]; return this; },
    tick(x) { const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; } };
}
const filt = (x, k, f, q) => { const b = biquad(k).set(f, q); for (let i = 0; i < x.length; i++) x[i] = b.tick(x[i]); return x; };
const add = (d, s, g = 1, at = 0) => { const o = Math.round(at * SR); for (let i = 0; i < s.length && o + i < d.length; i++) d[o + i] += g * s[i]; return d; };
const norm = (x) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < x.length; i++) x[i] /= m; const n = Math.min(x.length, 480); for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; return x; };
const dense = (x, k) => { norm(x); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(k * x[i]); return norm(x); };
// struck object: a few modes [Hz, level, decay s] and a short contact noise
function hit(len, modes, noise = 0, nf = 2000, nd = 0.004, soft = 0.0006) {
  const x = buf(len), z = buf(Math.min(len, nd * 8)); for (const [f, a, d] of modes) { const p = rnd() * 0.6; for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] += a * Math.sin(TAU * f * t + p) * Math.exp(-t / d) * (1 - Math.exp(-t / soft)); } }
  for (let i = 0; i < z.length; i++) z[i] = gauss() * Math.exp(-i / SR / nd); return add(x, filt(z, 'lp', nf), noise);
}
// speed of an ease-in-out-cubic move, 0..1 at its middle: the motor and the paper follow the picture
const speed = (p) => (p <= 0 || p >= 1 ? 0 : p < 0.5 ? 4 * p * p : 4 * (1 - p) * (1 - p));

const P = {
  // receipt printer: mostly paper sliding out, over a soft stepper motor in a plastic case (kept above 350 Hz: lower, it sounds like a phone that vibrates). len = length of the move
  feed(o) {
    const len = o.len || 0.26, x = buf(len + 0.05), h = buf(len + 0.05), f0 = (o.f || 392) * (0.985 + 0.03 * rnd()); let ph = 0, gr = 0; const bp = biquad('bp').set(2900, 0.6);
    for (let i = 0; i < x.length; i++) {
      const p = i / SR / len, s = speed(p) ** 0.42, f = f0 * (0.86 + 0.14 * s) * (1 + 0.004 * Math.sin(TAU * 23 * i / SR)); ph += TAU * f / SR; gr += TAU * 58 * (0.7 + 0.3 * s) / SR; let v = 0;
      for (let k = 1; k <= 7; k++) v += Math.sin(k * ph + k * k * 0.7) / k ** 1.3; x[i] = v * s * (0.8 + 0.2 * Math.sin(gr)); h[i] = bp.tick(gauss()) * s * (0.62 + 0.38 * Math.sin(gr));
    }
    const a = Float32Array.from(x), b = Float32Array.from(x); filt(a, 'bp', 800, 1.4); filt(b, 'bp', 1700, 1.6); filt(x, 'lp', 900); add(x, a, 0.7); add(x, b, 0.5); add(x, h, 3.4);
    return norm(filt(filt(x, 'hp', 260), 'lp', 5200));
  },
  // empty paper cup with its lid, put down on a table
  cup(o) { const k = o.k || 1; const x = hit(0.3, [[112, 0.6, 0.05], [238 * k, 0.9, 0.034], [415 * k, 0.8, 0.028], [690 * k, 0.6, 0.02], [1240 * k, 0.28, 0.011]], 0.8, 2400, 0.004); add(x, hit(0.1, [[1750, 0.1, 0.012], [2480, 0.06, 0.009]]), 0.8, 0.016); return dense(x, 2); },
  // big rubber stamp with a wooden handle, on paper, on a table
  stamp() {
    const x = buf(0.7); let ph = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; ph += TAU * (58 + 70 * Math.exp(-t / 0.03)) / SR; x[i] = 0.6 * Math.sin(ph) * Math.exp(-t / 0.13) * (1 - Math.exp(-t / 0.0008)); }
    add(x, hit(0.35, [[172, 0.8, 0.1], [305, 0.8, 0.09], [540, 0.85, 0.075], [905, 0.5, 0.045], [1480, 0.22, 0.02]], 2.2, 2600, 0.012), 1.3); add(x, hit(0.2, [[128, 0.4, 0.04], [260, 0.2, 0.03]], 0.2, 900, 0.006), 0.35, 0.052); return dense(x, 3.2);
  },
  // the rubber leaves the paper
  peel() { const n = 0.13, x = buf(n), bp = biquad('bp'); for (let i = 0; i < x.length; i++) { const p = i / x.length; if (i % 32 === 0) bp.set(500 + 900 * p, 1.1); x[i] = bp.tick(gauss()) * Math.sin(Math.PI * p) ** 0.7 * (0.5 + 0.5 * (rnd() < 0.5 + 0.4 * p)); } return norm(filt(x, 'lp', 2200)); },
  // paper torn on the metal teeth in one pull: starts on the frame, tooth after tooth, then the sheet flies off
  rip(o) {
    const n = o.len || 0.3, x = buf(n + 0.4), bp = biquad('bp'), b2 = biquad('bp').set(900, 0.8);
    let tooth = 0, e = 0; for (let i = 0; i < n * SR; i++) { const p = i / (n * SR); tooth += (110 + 150 * p) / SR; if (tooth >= 1) { tooth -= 1; e = 0.55 + 0.45 * rnd(); } e *= Math.exp(-1 / (0.0042 * SR)); if (i % 32 === 0) bp.set(1700 + 2100 * p, 0.8); const g = gauss(), a = Math.min(1, p / 0.05) * (1 - 0.35 * p); x[i] = (bp.tick(g) * (0.35 + e) + 0.6 * b2.tick(g) * (0.3 + 0.7 * e)) * a * (p > 0.96 ? (1 - p) / 0.04 : 1); }
    const w = buf(0.4), wp = biquad('bp'); for (let i = 0; i < w.length; i++) { const p = i / w.length; if (i % 32 === 0) wp.set(1100 - 500 * p, 0.8); w[i] = wp.tick(gauss()) * Math.sin(Math.PI * p ** 0.6) ** 2 * (0.7 + 0.3 * Math.sin(TAU * 26 * i / SR)); } add(x, w, 0.45, n * 0.75); return norm(filt(x, 'lp', 5200));
  },
  // the long sheet drops into the picture and settles
  flap(o) { const n = o.len || 0.6, x = buf(n), bp = biquad('bp'); let ph = 0; for (let i = 0; i < x.length; i++) { const p = i / x.length; ph += TAU * (21 - 11 * p) / SR; if (i % 32 === 0) bp.set(620 + 700 * (1 - p), 0.8); x[i] = bp.tick(gauss()) * Math.min(1, p / 0.18) * (1 - p) ** 1.6 * (0.45 + 0.55 * Math.max(0, Math.sin(ph))); } return norm(filt(x, 'lp', 2600)); },
  // counter bell: the order is ready. Steel dome, two close modes each so it lives, felt-soft striker
  bell(o) { const f = o.f || 1568, x = buf(2.6); [[1, 1, 0.75], [1.0011, 0.16, 0.7], [2.62, 0.3, 0.32], [2.625, 0.08, 0.3], [4.75, 0.09, 0.13]].forEach(([r, a, d]) => { for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] += a * Math.sin(TAU * f * r * t) * Math.exp(-t / d) * (1 - Math.exp(-t / 0.0012)); } }); add(x, hit(0.06, [[620, 0.5, 0.008], [1100, 0.3, 0.006]], 0.3, 2500, 0.002), 0.25); return norm(x); },
  // big plastic push button, down then back up; "small" = the little button of the printer
  down(o) { const k = o.small ? 1.7 : 1; return dense(hit(0.18, [[138 * k, 0.9, 0.032], [330 * k, 0.8, 0.02], [720 * k, 0.4, 0.012], [1480 * k, 0.16, 0.007]], 0.6, 2600, 0.003), 2); },
  up() { return dense(hit(0.12, [[210, 0.4, 0.02], [470, 0.7, 0.014], [1050, 0.4, 0.009], [1900, 0.15, 0.006]], 0.5, 3000, 0.002), 2); },
  // short breath of air before the stamp lands: ends on the hit
  air(o) { const n = o.len || 0.3, x = buf(n), bp = biquad('bp'); for (let i = 0; i < x.length; i++) { const p = i / x.length; if (i % 32 === 0) bp.set(260 + 620 * p, 0.7); x[i] = bp.tick(gauss()) * p ** 2.4; } return norm(filt(x, 'lp', 1500)); },
};
// peak level of each sound
const GAIN = { feed: 0.11, cup: 0.25, stamp: 0.36, peel: 0.05, rip: 0.24, flap: 0.17, bell: 0.07, down: 0.22, up: 0.11, air: 0.05 }, VERB = { bell: 0.3, stamp: 0.4, cup: 0.14 };

function room(send) { // small bright studio
  const out = [new Float32Array(send.length), new Float32Array(send.length)];
  out.forEach((y, c) => { for (const [ms, g] of [[23.1, 0.62], [29.7, 0.6], [34.3, 0.58], [41.9, 0.55]]) { const L = Math.round((ms + c * 0.7) * SR / 1000), b = new Float32Array(L); let k = 0, lp = 0; for (let i = 0; i < y.length; i++) { const o = b[k]; lp += 0.45 * (o - lp); b[k] = send[i] + lp * g; y[i] += o * 0.25; k = (k + 1) % L; } } });
  return out;
}
function writeWav(file, L, R) {
  const n = L.length, d = Buffer.alloc(44 + n * 8); d.write('RIFF', 0); d.writeUInt32LE(36 + n * 8, 4); d.write('WAVEfmt ', 8); d.writeUInt32LE(16, 16); d.writeUInt16LE(3, 20); d.writeUInt16LE(2, 22); d.writeUInt32LE(SR, 24); d.writeUInt32LE(SR * 8, 28); d.writeUInt16LE(8, 32); d.writeUInt16LE(32, 34); d.write('data', 36); d.writeUInt32LE(n * 8, 40);
  for (let i = 0; i < n; i++) { d.writeFloatLE(L[i], 44 + i * 8); d.writeFloatLE(R[i], 48 + i * 8); } fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, d);
}
const film = process.argv[2]; if (!film) { console.error('usage: sfx-ad.mjs <film>'); process.exit(1); }
const SYNC = '/root/.claude/plugins/synced', SKILL = process.env.MOTION_REEL_SKILL || fs.readdirSync(SYNC).filter((a) => fs.statSync(`${SYNC}/${a}`).isDirectory()).flatMap((a) => fs.readdirSync(`${SYNC}/${a}`).map((b) => `${SYNC}/${a}/${b}/skills/motion-reel`)).find((p) => fs.existsSync(p));
const cfg = JSON.parse(fs.readFileSync(path.join(film, 'film.json'), 'utf8')), r = spawnSync('node', [path.join(SKILL, 'scripts', 'render.mjs'), '--film', film, '--format', (cfg.formats || ['9x16'])[0], '--hits'], { encoding: 'utf8' }); if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); }
const hits = JSON.parse(fs.readFileSync(path.join('out', film, 'hits.json'), 'utf8')).filter((h) => h.sfx), N = Math.round((cfg.duration + 1) * SR), L = new Float32Array(N), R = new Float32Array(N), send = new Float32Array(N);
hits.forEach((h, k) => {
  const o = h.opts || {}; if (!P[h.sfx]) { console.error(`unknown sfx "${h.sfx}" (${h.label})`); process.exit(1); } seed = k * 7919 + 1;
  const x = P[h.sfx](o), g = GAIN[h.sfx] * (o.gain ?? 1) * 0.5, pan = clamp(((o.pan ?? 0) + 1) / 2), gl = g * Math.cos(pan * Math.PI / 2) * Math.SQRT2, gr = g * Math.sin(pan * Math.PI / 2) * Math.SQRT2, at = Math.round((h.t - (h.sfx === 'air' ? x.length / SR : 0)) * SR), v = VERB[h.sfx] ?? 0.07;
  for (let i = 0; i < x.length; i++) { const d = at + i; if (d < 0 || d >= N) continue; L[d] += gl * x[i]; R[d] += gr * x[i]; send[d] += g * v * x[i]; }
});
const [a, b] = room(send); for (let i = 0; i < N; i++) { L[i] += a[i]; R[i] += b[i]; }
writeWav(path.join(film, 'audio', 'sfx.wav'), L, R); console.log(`advert foley: ${hits.length} sounds -> ${film}/audio/sfx.wav`);

// Sound of the teasers in advertising style (29 Dec 2026). Adel refused the marimba (does not suit the advert), then a full foley of 29 sounds
// (« trop gênant »). So: at most 4 or 5 short, round, quiet touches, and NO -14 LUFS master: with so few sounds it pushes every one of them to full scale.
//   node shared/sfx-ad.mjs <film>   -> out/<film>/final.mp4 (soft touches) and out/<film>/final-sans-son.mp4 (no audio track)
// Hits in film.js: [beat, label, 'set' | 'stamp' | 'press', { gain }]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const SR = 48000, TAU = Math.PI * 2;
// round touch: a few low modes [Hz, level, decay s], 4 ms attack (no click), nothing sharp above 1.5 kHz
function touch(modes, len = 0.4) {
  const x = new Float32Array(len * SR); let m = 0;
  for (const [f, a, d] of modes) for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] += a * Math.sin(TAU * f * t) * Math.exp(-t / d) * (t < 0.004 ? 0.5 - 0.5 * Math.cos(Math.PI * t / 0.004) : 1); }
  for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] *= Math.min(1, (x.length - i) / 2400) / m; return x;
}
const P = { set: () => touch([[220, 0.8, 0.05], [440, 1, 0.045], [660, 0.4, 0.03]]), stamp: () => touch([[147, 0.9, 0.11], [294, 1, 0.09], [494, 0.8, 0.07], [740, 0.35, 0.04]]), press: () => touch([[330, 0.9, 0.035], [660, 0.7, 0.03], [990, 0.15, 0.015]], 0.25) };
const PEAK = { set: 0.2, stamp: 0.38, press: 0.18 };                        // -14, -8 and -15 dBFS peaks, very short: stays in the background
const run = (cmd, a) => { const r = spawnSync(cmd, a, { encoding: 'utf8' }); if (r.status !== 0) { console.error(r.stderr || r.stdout); process.exit(1); } };
const film = process.argv[2]; if (!film) { console.error('usage: sfx-ad.mjs <film>'); process.exit(1); }
const SYNC = '/root/.claude/plugins/synced', SKILL = process.env.MOTION_REEL_SKILL || fs.readdirSync(SYNC).filter((a) => fs.statSync(`${SYNC}/${a}`).isDirectory()).flatMap((a) => fs.readdirSync(`${SYNC}/${a}`).map((b) => `${SYNC}/${a}/${b}/skills/motion-reel`)).find((p) => fs.existsSync(p));
const cfg = JSON.parse(fs.readFileSync(path.join(film, 'film.json'), 'utf8')), fmt = (cfg.formats || ['9x16'])[0]; run('node', [path.join(SKILL, 'scripts', 'render.mjs'), '--film', film, '--format', fmt, '--hits']);
const hits = JSON.parse(fs.readFileSync(path.join('out', film, 'hits.json'), 'utf8')).filter((h) => h.sfx), N = Math.round(cfg.duration * SR), y = new Float32Array(N);
for (const h of hits) { if (!P[h.sfx]) { console.error(`unknown sfx "${h.sfx}" (${h.label})`); process.exit(1); } const x = P[h.sfx](), at = Math.round(h.t * SR), g = PEAK[h.sfx] * (h.opts?.gain ?? 1); for (let i = 0; i < x.length && at + i < N; i++) y[at + i] += g * x[i]; }
const wav = path.join(film, 'audio', 'sfx.wav'), d = Buffer.alloc(44 + N * 4); d.write('RIFF', 0); d.writeUInt32LE(36 + N * 4, 4); d.write('WAVEfmt ', 8); d.writeUInt32LE(16, 16); d.writeUInt16LE(3, 20); d.writeUInt16LE(1, 22); d.writeUInt32LE(SR, 24); d.writeUInt32LE(SR * 4, 28); d.writeUInt16LE(4, 32); d.writeUInt16LE(32, 34); d.write('data', 36); d.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) d.writeFloatLE(y[i], 44 + i * 4); fs.mkdirSync(path.dirname(wav), { recursive: true }); fs.writeFileSync(wav, d);
const v = path.join('out', film, `video_${fmt}.mp4`), out = (n) => path.join('out', film, n), q = ['-v', 'error', '-y', '-i', v];
run('ffmpeg', [...q, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ac', '2', '-movflags', '+faststart', out('final.mp4')]); run('ffmpeg', [...q, '-map', '0:v', '-c:v', 'copy', '-movflags', '+faststart', out('final-sans-son.mp4')]);
console.log(`soft touches: ${hits.length} sounds -> ${out('final.mp4')} + ${out('final-sans-son.mp4')}`);

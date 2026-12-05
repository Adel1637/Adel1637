// Teaser cover for the TikTok carousel (slide 1 only): three of the five styles, big and tilted; the other two stay hidden.
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeButtons5, buttons5Topic } from '../shared/buttons5-topic.js';
const K = makeKinetic(M), Q = makeButtons5(M, K);
const cfg = buttons5Topic(K, Q, false);
function glow(ctx, cx, cy, r, a) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.42 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.16 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
cfg.hook.art = (ctx, v, t) => {
  glow(ctx, 600, 1180, 760, 1);
  ctx.save(); ctx.translate(560, 1180); ctx.rotate(-0.13);
  const B = [['glass', -150, -250], ['gradient', 70, -20], ['brutal', 290, 210]];
  B.forEach(([k, dx, dy]) => Q.themeBtn(ctx, k, dx, dy, { label: 'Get started', w: 640, h: 136, size: 44, t: 1.2, glowX: 0.82 }));
  ctx.restore();
};
cfg.hook.hits = []; cfg.hook.en = undefined;
kineticFilm(M, K, cfg);

// Teaser cover for the TikTok carousel (slide 1 only): three of the five styles, big and tilted; the other two stay hidden.
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeButtons5, buttons5Topic } from '../shared/buttons5-topic.js';
const K = makeKinetic(M), Q = makeButtons5(M, K);
const cfg = buttons5Topic(K, Q, false);
function glow(ctx, cx, cy, r, a) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(59,130,246,${0.42 * a})`); g.addColorStop(0.55, `rgba(37,99,235,${0.16 * a})`); g.addColorStop(1, 'rgba(37,99,235,0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
const VAR = 'macro';
cfg.hook.art = (ctx, v, t) => {
  if (VAR === 'tilt') {
    glow(ctx, 600, 1180, 760, 1);
    ctx.save(); ctx.translate(560, 1180); ctx.rotate(-0.13);
    [['glass', -150, -250], ['gradient', 70, -20], ['brutal', 290, 210]].forEach(([k, dx, dy]) => Q.themeBtn(ctx, k, dx, dy, { label: 'Get started', w: 640, h: 136, size: 44, t: 1.2, glowX: 0.82 }));
    ctx.restore(); return;
  }
  if (VAR === 'deck') {
    // one style in front, the next ones stacked behind it like a deck: only their edges show
    glow(ctx, 540, 1230, 760, 1.1);
    const cy = 1130, W0 = 880, H0 = 196;
    [['brutal', 3], ['flat', 2], ['gradient', 1]].forEach(([k, d]) => { ctx.save(); ctx.globalAlpha = [1, 0.85, 0.6, 0.38][d]; Q.themeBtn(ctx, k, 540, cy + d * 78, { label: '', w: W0 * (1 - d * 0.08), h: H0 * (1 - d * 0.04), size: 54, t: 1.2 }); ctx.restore(); });
    Q.themeBtn(ctx, 'glass', 540, cy, { label: 'Get started', w: W0, h: H0, size: 62, t: 1.2, glowX: 0.86 });
    ctx.save(); ctx.translate(800, 1170); ctx.scale(2.6, 2.6); K.cursor(ctx, 0, 0); ctx.restore();
    K.rr(ctx, 100, 940, 150, 52, 26, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.18)', 1.5); ctx.font = '600 24px "Plex Mono", monospace'; ctx.fillStyle = '#C9CAD0'; ctx.textAlign = 'center'; ctx.fillText('01 / 05', 175, 974); ctx.textAlign = 'left';
    return;
  }
  if (VAR === 'macro') {
    glow(ctx, 540, 1240, 820, 1);
    ctx.save(); ctx.translate(470, 1060); ctx.rotate(-0.07); Q.themeBtn(ctx, 'gradient', 0, 0, { label: 'Get started', w: 1180, h: 240, size: 80, t: 1.2 }); ctx.restore();
    ctx.save(); ctx.translate(780, 1420); ctx.rotate(0.05); Q.themeBtn(ctx, 'brutal', 0, 0, { label: 'Get started', w: 800, h: 170, size: 58 }); ctx.restore();
  }
};
cfg.hook.hits = []; cfg.hook.en = undefined;
kineticFilm(M, K, cfg);

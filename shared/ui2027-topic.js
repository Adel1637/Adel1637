// "UI in 2027: what's in, what's out" — kinetic dark-software style (Short + long). Follow-up to ui2026.js.
// Checked online on 26 Dec 2026 (Lyssna survey of 100 designers, Nov. 2026; Lollypop, Dec. 2026; Smartters, Nov. 2026;
// uxdesign.cc on AI buttons). Trends are designers' opinions, so no percentage is shown on screen.
// IN: agents that show their steps and ask first, screens that adapt with a stable menu, design with real components,
// accessibility from day one (European Accessibility Act, applied since 28 June 2025).
// OUT: glass everywhere, an AI button everywhere, the generic "made by AI" look. All screens are fictional.
// Photos: CC0 (Wikimedia Commons / Unsplash), see assets/SOURCES-photos.txt in the film folders.
import { makeKit, buildTopic } from './kit-dark.js';

export function make2027(M, K) {
  const D = makeKit(M, K);
  const { T, sp, fade, rise, check, ok, tag, typed, finger, phone, tabs, box, btn, field, code, bubble, pair, pairWin, rowsVig, say, HITS, INK, SUB, DIM, ACC, GRN, RED, DGRN, DBG, LINE, PALE, F, TAU, ez, rr, cursor, E, lerp } = D;
  const V = {};
  const img = (c, key, x, y, w, h, r = 0, fx = 0.5, fy = 0.5) => { const im = K.IMGS && K.IMGS[key]; c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); if (!im) { c.fillStyle = '#C9CDD3'; c.fillRect(x, y, w, h); } else { const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k; c.drawImage(im, x - (dw - w) * fx, y - (dh - h) * fy, dw, dh); } c.restore(); };
  const star = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 - TAU / 4, b = a + TAU / 8; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(b) * r * 0.32, y + Math.sin(b) * r * 0.32); } c.closePath(); c.fill(); };

  // ---------------------------------------------------------------- IN 1: agents that ask first
  function agentBad(c, v) {
    T(c, 'Assistant', 20, 90, 25, 700, INK); bubble(c, 'Book my trip', 280, 108, 240, { right: true, size: 17 });
    rise(c, ez(v, 0.5, 1.1), () => { bubble(c, ['All done!', 'I paid for everything.'], 20, 172, 260, { size: 17, fill: PALE, color: INK }); });
    ['Flight', 'Hotel', 'Car', 'Insurance'].forEach((s, i) => rise(c, ez(v, 0.9 + i * 0.25, 1.4 + i * 0.25), () => { rr(c, 20, 262 + i * 66, 260, 56, 12, '#FFFFFF', '#E5E7EB', 1.5); T(c, s, 36, 296 + i * 66, 18, 600, INK); T(c, 'Paid', 264, 296 + i * 66, 17, 600, '#C62A2F', 'right'); }, 20));
  }
  function agentGood(c, v) {
    T(c, 'Assistant', 20, 90, 25, 700, INK); bubble(c, 'Book my trip', 280, 108, 240, { right: true, size: 17 });
    ['Checked your dates', 'Found 3 flights'].forEach((s, i) => fade(c, ez(v, 0.5 + i * 0.7, 1.0 + i * 0.7), () => { c.fillStyle = GRN; c.beginPath(); c.arc(32, 196 + i * 36, 11, 0, TAU); c.fill(); check(c, 32, 196 + i * 36, 11); T(c, s, 52, 202 + i * 36, 17, 600, INK); }));
    rise(c, ez(v, 1.8, 2.5), () => {
      rr(c, 16, 268, 268, 236, 18, '#FFFFFF', ACC, 2.4); T(c, 'Book this flight?', 34, 306, 20, 700, INK); T(c, 'Monday · 8:40', 34, 336, 17, 500, SUB); T(c, 'Nothing is paid yet.', 34, 362, 15.5, 600, DGRN);
      btn(c, 'Approve', 32, 382, 236, 48, { size: 18 }); btn(c, 'Change', 32, 440, 236, 46, { fill: null, stroke: '#C9CED6', color: INK, size: 17 }); }, 30);
    fade(c, ez(v, 3.4, 4), () => T(c, 'You can undo for 24 h', 150, 540, 15, 600, SUB, 'center'));
  }
  V.agent = { draw(ctx, v) { pair(ctx, v, agentBad, agentGood, 'Acts without asking', 'Shows steps, asks first'); }, hits: HITS };
  const cards3 = (list, hits) => ({ draw(ctx, v) {
    list.forEach(([a, b, t, col], i) => rise(ctx, ez(v, 0.5 + i * 0.9, 1.2 + i * 0.9), () => { const y = 340 + i * 226; rr(ctx, 80, y, 920, 196, 20, DBG, LINE, 1.5); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(80, y, 12, 196, [20, 0, 0, 20]); ctx.fill();
      T(ctx, a, 130, y + 84, 44, 700, '#FFFFFF'); T(ctx, b, 130, y + 138, 25, 600, DIM, 'left', F.mono); tag(ctx, t, 964, y + 98, col, sp(v, 1.2 + i * 0.9), 25, 'right'); }));
    say(ctx, 'More risk, more control.', 1090, ez(v, 4.2, 4.9)); }, hits });
  V.agentHow = cards3([['Read', 'search, compare, sort', 'Just do it', '#6B7280'], ['Change', 'rename, move, edit', 'Do it, with Undo', ACC], ['Pay, send, delete', 'hard to reverse', 'Ask first', RED]], [[3.0, 'ask', 'pop', { pitch: 'A5' }]]);

  // ---------------------------------------------------------------- IN 2: screens that adapt, stable menu
  const ORD = [['Home', 'Map', 'Pay'], ['Pay', 'Home', 'Map'], ['Map', 'Pay', 'Home']], LAYS = [[[20, 110, 260, 150], [20, 274, 124, 120], [156, 274, 124, 120]], [[20, 110, 124, 250], [156, 110, 124, 250], [20, 374, 260, 90]], [[20, 110, 260, 70], [20, 194, 260, 70], [20, 278, 260, 180]]];
  function adaptBad(c, v) { const i = Math.floor(Math.max(0, v) / 1.7) % 3; T(c, ['Hello', 'Your day', 'For you'][i], 20, 90, 25, 700, INK); LAYS[i].forEach(([x, y, w, h], k) => box(c, x, y, w, h, ['#E3E7ED', '#EDEFF3', '#D9DEE6'][k], 14)); tabs(c, ORD[i], ORD[i].indexOf('Home')); const q = 1 - ez(v % 1.7, 0, 1.2); c.strokeStyle = `rgba(229,72,77,${0.35 + 0.65 * q})`; c.lineWidth = 3.5; c.beginPath(); c.roundRect(6, 560, 288, 58, 14); c.stroke(); }
  function adaptGood(c, v) {
    const S = [['Good morning', 'Train to work', '8:40 · Platform 2'], ['Good evening', 'Train home', '18:15 · Platform 5']], k = ez(v, 5.4, 6.2);
    S.forEach(([a, b, d], i) => fade(c, i ? k : 1 - k, () => { T(c, a, 20, 90, 25, 700, INK); rr(c, 20, 110, 260, 146, 16, '#E8F3FF'); T(c, 'NEXT FOR YOU', 38, 142, 12.5, 600, '#0A6CC2', 'left', F.mono); T(c, b, 38, 180, 23, 700, INK); T(c, d, 38, 212, 17, 600, SUB); }));
    ['My tickets', 'Lines', 'Help'].forEach((s, i) => { rr(c, 20, 272 + i * 66, 260, 56, 12, '#FFFFFF', '#E5E7EB', 1.5); T(c, s, 36, 306 + i * 66, 18, 600, INK); T(c, '›', 262, 308 + i * 66, 24, 400, '#9CA3AF', 'right'); });
    tabs(c, ['Home', 'Map', 'Pay'], 0); const q = ez(v, 1.4, 2.2); if (q > 0) { c.strokeStyle = ACC; c.globalAlpha = q; c.lineWidth = 3.5; c.beginPath(); c.roundRect(6, 560, 288, 58, 14); c.stroke(); c.globalAlpha = 1; }
  }
  V.adapt = { draw(ctx, v) { pair(ctx, v, adaptBad, adaptGood, 'The menu moves', 'Content adapts, menu stays'); }, hits: HITS };
  V.adaptHow = { draw(ctx, v) {
    T(ctx, 'YOUR COMPONENTS', 80, 340, 22, 600, DIM, 'left', F.mono);
    const P0 = [['Card', 130], ['List', 190], ['Button', 70]], Y0 = [370, 540, 770], S = 342 / 300;
    P0.forEach(([n, h], i) => { rr(ctx, 80, Y0[i], 400, [140, 200, 90][i], 18, DBG, LINE, 1.5); T(ctx, n, 280, Y0[i] + [140, 200, 90][i] / 2 + 11, 32, 700, '#FFFFFF', 'center'); });
    phone(ctx, 580, 330, 362, (c) => { [[70, 130], [212, 190], [414, 70]].forEach(([y, h], i) => { const p = ez(v, 1.0 + i * 0.8, 1.6 + i * 0.8, E.outBack || E.outCubic); c.setLineDash([7, 7]); c.strokeStyle = '#C9CED6'; c.lineWidth = 2; c.beginPath(); c.roundRect(20, y, 260, h, 14); c.stroke(); c.setLineDash([]);
      if (p > 0) { c.save(); c.globalAlpha = Math.min(1, p); if (i === 0) { rr(c, 20, y, 260, h, 14, '#E8F3FF'); T(c, 'Train home', 38, y + 56, 22, 700, INK); T(c, '18:15', 38, y + 88, 18, 600, SUB); } else if (i === 1) { rr(c, 20, y, 260, h, 14, '#FFFFFF', '#E5E7EB', 1.5); ['Tickets', 'Lines', 'Help'].forEach((s, k) => { T(c, s, 38, y + 40 + k * 60, 18, 600, INK); if (k < 2) { c.fillStyle = '#EEF0F2'; c.fillRect(34, y + 62 + k * 60, 232, 1.5); } }); } else btn(c, 'Buy a ticket', 20, y + 8, 260, 54, { size: 19 }); c.restore(); } });
      tabs(c, ['Home', 'Map', 'Pay'], 0); });
    tag(ctx, 'Locked: the menu', 280, 960, GRN, sp(v, 4.0), 28); if (v > 4) { ctx.strokeStyle = GRN; ctx.lineWidth = 4; ctx.globalAlpha = ez(v, 4, 4.6); ctx.beginPath(); ctx.roundRect(598, 972, 326, 72, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(430, 962); ctx.lineTo(594, 1000); ctx.stroke(); ctx.globalAlpha = 1; }
    say(ctx, 'The AI picks. You set the rules.', 1118, ez(v, 5, 5.6), 34);
  }, hits: [[2.6, 'slots', 'tok', { pitch: 'D5' }], [4.0, 'locked', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- IN 3: design with real components
  V.code = { draw(ctx, v) { pairWin(ctx, v,
    { title: 'button-final-v3.png', light: true, bg: '#F4F5F7', draw(c, v, x, y, w, h) { rr(c, x + 250, y + 98, 420, 108, 20, '#9DB9D8'); T(c, 'Save', x + 460, y + 166, 42, 700, '#EAF1F8', 'center');
      c.strokeStyle = RED; c.lineWidth = 2.5; [[250, 236, 670, 236], [700, 98, 700, 206]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(x + a, y + b); c.lineTo(x + d, y + e); c.stroke(); }); T(c, '420', x + 460, y + 270, 24, 600, RED, 'center', F.mono); T(c, '108', x + 716, y + 160, 24, 600, RED, 'left', F.mono); T(c, 'just an image', x + 40, y + 284, 24, 600, SUB, 'left', F.mono); } },
    { title: 'Button', draw(c, v, x, y, w, h) { const press = v > 3.6 && v < 4.1, done = v > 4.1;
      code(c, x + 36, y + 62, [[['<Button', 'tag']], [['  color', 'attr'], ['=', 'txt'], ['"accent"', 'str']], [['  loading', 'attr'], ['=', 'txt'], ['{saving}', 'fn']], [['>', 'tag'], ['Save', 'txt'], ['</Button>', 'tag']]], 29, ez(v, 0.3, 2.4, D.lin), 1.75);
      rr(c, x + 540, y + 24, 344, h - 48, 16, '#FFFFFF'); const bs = press ? 0.96 : 1; c.save(); c.translate(x + 712, y + 134); c.scale(bs, bs); rr(c, -130, -44, 260, 88, 16, done ? GRN : ACC); T(c, done ? 'Saved ✓' : 'Save', 0, 12, 34, 700, '#FFFFFF', 'center'); c.restore(); T(c, done ? 'it works' : 'try it', x + 712, y + 240, 24, 600, SUB, 'center', F.mono);
      if (v > 2.6) { const k = ez(v, 2.6, 3.5, E.inOutCubic); cursor(c, lerp(x + 860, x + 740, k), lerp(y + 290, y + 146, k)); } } },
    'A picture of a button', 'A button that works'); }, hits: HITS };
  V.codeHow = { draw(ctx, v) {
    const k = ez(v, 3.2, 3.9), col = k < 0.5 ? ACC : '#0F9D77';
    rr(ctx, 80, 340, 920, 220, 18, DBG, LINE, 1.5); T(ctx, 'tokens.css', 112, 386, 20, 600, DIM, 'left', F.mono); code(ctx, 116, 448, [[['--accent: ', 'attr'], [k < 0.5 ? 'blue' : 'green', 'str'], [';', 'txt']], [['--radius: ', 'attr'], ['16px', 'str'], [';', 'txt']]], 38, 1, 1.6);
    if (v > 2.4) { rr(ctx, 337, 408, k < 0.5 ? 105 : 126, 56, 8, null, col, 3); }
    ctx.fillStyle = '#FFFFFF'; rr(ctx, 80, 610, 920, 380, 22, '#FFFFFF');
    rr(ctx, 130, 670, 280, 84, 16, col); T(ctx, 'Save', 270, 724, 34, 700, '#FFFFFF', 'center'); rr(ctx, 130, 790, 280, 84, 16, null, col, 3.5); T(ctx, 'Cancel', 270, 844, 34, 700, col, 'center'); T(ctx, 'Read more →', 130, 940, 30, 600, col);
    rr(ctx, 480, 670, 470, 270, 20, PALE); T(ctx, 'Notifications', 514, 730, 32, 700, INK); rr(ctx, 836, 704, 80, 44, 22, col); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(894, 726, 17, 0, TAU); ctx.fill(); T(ctx, 'Storage', 514, 812, 30, 600, INK); rr(ctx, 514, 838, 400, 20, 10, '#D9DEE6'); rr(ctx, 514, 838, 260, 20, 10, col); T(ctx, 'Manage', 514, 910, 30, 600, col);
    say(ctx, 'One change, every screen.', 1080, ez(v, 4.4, 5.0));
  }, hits: [[3.4, 'token', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- IN 4: accessible from day one
  function a11yBad(c) { T(c, 'Payment', 20, 90, 25, 700, '#B9BEC7'); [['Card number', '4242 42', 1], ['Name', '', 0], ['Date', '', 0]].forEach(([l, t, e], i) => { const y = 132 + i * 80; T(c, l, 20, y - 6, 11, 500, '#C9CDD4'); rr(c, 20, y, 260, 42, 10, '#FFFFFF', e ? '#F3A6A8' : '#ECEEF1', 1.4); T(c, t, 33, y + 27, 15, 500, '#C4C8CF'); }); rr(c, 20, 400, 260, 46, 12, '#D7E9FB'); T(c, 'Pay', 150, 429, 16, 600, '#F5FAFF', 'center'); T(c, 'Need help?', 150, 482, 11, 500, '#D0D4DA', 'center'); }
  function a11yGood(c, v) { T(c, 'Payment', 20, 90, 27, 700, INK); field(c, 136, 'Card number', '4242 42', { err: true, h: 50, vs: 19, ls: 16.5 }); c.fillStyle = '#C62A2F'; c.beginPath(); c.arc(29, 205, 9, 0, TAU); c.fill(); T(c, '!', 29, 210, 14, 700, '#FFFFFF', 'center'); T(c, 'Number too short', 45, 211, 16, 600, '#C62A2F');
    field(c, 258, 'Name on the card', 'Sara', { h: 50, vs: 19, ls: 16.5, focus: v > 1.4 }); if (v > 1.4) { rr(c, 15, 253, 270, 60, 14, null, 'rgba(13,153,255,0.35)', 5); } field(c, 350, 'Date', '08 / 29', { h: 50, vs: 19, ls: 16.5 }); btn(c, 'Pay now', 20, 428, 260, 58, { size: 21, fill: '#0A5FB0' }); T(c, 'Need help?', 150, 528, 18, 600, '#0A5FB0', 'center'); }
  V.a11y = { draw(ctx, v) { pair(ctx, v, a11yBad, a11yGood, 'Hard to read', 'Readable by everyone'); }, hits: HITS };
  V.a11yHow = rowsVig([['Contrast', 'text stands out from the background'], ['Focus', 'you see where you are'], ['Labels', 'every field and icon has a name'], ['Keyboard', 'everything works without a mouse'], ['Text size', 'nothing breaks when it grows']], { mode: 'check', step: 0.6 });

  // ---------------------------------------------------------------- OUT 1: glass everywhere
  const glass = (c, x, y, w, h, r, a = 0.3) => { rr(c, x, y, w, h, r, `rgba(255,255,255,${a})`, 'rgba(255,255,255,0.65)', 1.6); };
  function glassBad(c) { img(c, 'coast', 0, 0, 300, 630); T(c, 'Coast walk', 20, 92, 25, 700, 'rgba(255,255,255,0.85)'); [[110, 100, 'Weather today', 'Clouds, light wind'], [224, 100, 'Best time to go', 'Early in the morning'], [338, 100, 'What to bring', 'Water, a warm layer'], [452, 80, 'Parking', 'Small, fills up early']].forEach(([y, h, a, b]) => { glass(c, 16, y, 268, h, 18, 0.2); T(c, a, 34, y + 40, 18, 600, 'rgba(255,255,255,0.8)'); T(c, b, 34, y + 66, 15, 500, 'rgba(255,255,255,0.62)'); }); glass(c, 16, 552, 268, 62, 26, 0.22); ['Home', 'Map', 'Saved'].forEach((s, i) => T(c, s, 62 + i * 88, 589, 14, 600, 'rgba(255,255,255,0.75)', 'center')); }
  function glassGood(c) { img(c, 'coast', 0, 0, 300, 630); rr(c, 16, 132, 268, 392, 22, '#FFFFFF'); T(c, 'Coast walk', 34, 178, 25, 700, INK); [['Weather', 'Clouds, light wind'], ['Best time', 'Early morning'], ['Bring', 'Water, a warm layer'], ['Parking', 'Fills up early']].forEach(([a, b], i) => { T(c, a, 34, 226 + i * 74, 14.5, 600, SUB); T(c, b, 34, 252 + i * 74, 19, 600, INK); if (i < 3) { c.fillStyle = '#EEF0F2'; c.fillRect(34, 270 + i * 74, 232, 1.5); } });
    glass(c, 16, 546, 268, 66, 28, 0.62); ['Home', 'Map', 'Saved'].forEach((q, i) => T(c, q, 62 + i * 88, 585, 16.5, 700, i ? INK : '#0A4F94', 'center')); }
  V.glass = { draw(ctx, v) { pair(ctx, v, glassBad, glassGood, 'Text lost in the glass', 'Glass on the bar only', { sb: '#FFFFFF' }, { sb: '#FFFFFF' }); }, hits: HITS };
  V.glassHow = { draw(ctx, v) { const on = v > 2.8, k = ez(v, 2.8, 3.3);
    phone(ctx, 80, 330, 362, (c) => { img(c, 'coast', 0, 0, 300, 630); T(c, 'Coast walk', 20, 92, 25, 700, '#FFFFFF'); glass(c, 16, 548, 268, 66, 26, 0.34); if (k > 0) { c.globalAlpha = k; rr(c, 16, 548, 268, 66, 26, '#FFFFFF', '#C9CED6', 2); c.globalAlpha = 1; } ['Home', 'Map', 'Saved'].forEach((s, i) => T(c, s, 62 + i * 88, 587, 16, 600, on ? (i ? INK : '#0A5FB0') : '#FFFFFF', 'center')); }, { sb: '#FFFFFF' });
    rr(ctx, 500, 430, 500, 250, 22, DBG, LINE, 1.5); T(ctx, 'PHONE SETTINGS', 536, 486, 20, 600, DIM, 'left', F.mono); T(ctx, 'Reduce', 536, 560, 38, 700, '#FFFFFF'); T(ctx, 'transparency', 536, 608, 38, 700, '#FFFFFF');
    rr(ctx, 856, 542, 104, 58, 29, k > 0.5 ? GRN : '#4A4B52'); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(lerp(886, 930, k), 571, 23, 0, TAU); ctx.fill(); finger(ctx, 908, 571, 'rgba(13,153,255,0.45)', v > 2.2 && v < 3.4 ? sp(v, 2.2) : 0, 46);
    fade(ctx, ez(v, 3.6, 4.2), () => { T(ctx, 'The bar turns solid.', 500, 780, 38, 700, '#FFFFFF'); T(ctx, 'Same place, easy to read.', 500, 832, 28, 600, DIM); }); ok(ctx, 436, 336, true, sp(v, 3.6)); ctx.globalAlpha = 1;
  }, hits: [[2.8, 'switch', 'click'], [3.6, 'solid', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- OUT 2: AI on every button
  const NOTE = ['Launch moved to Friday.', 'Sara writes the texts.', 'Two bugs left to fix.', 'Next call: Thursday.'];
  const aiPill = (c, s, x, y, w) => { rr(c, x, y, w, 34, 17, '#E8F3FF', '#9CCBF5', 1.4); star(c, x + 19, y + 17, 9, ACC); T(c, s, x + 33, y + 22.5, 14, 600, '#0A6CC2'); };
  function aiBad(c, v) { T(c, 'Notes', 20, 90, 25, 700, INK); const L = [['AI title', 196, 64, 86], ['AI rewrite', 20, 112, 112], ['AI ideas', 142, 112, 98], ['AI tone', 20, 234, 92], ['AI emoji', 122, 234, 100], ['AI cover', 20, 356, 98], ['AI tags', 128, 356, 90]]; NOTE.slice(0, 2).forEach((s, i) => T(c, s, 20, 176 + i * 28, 16, 500, SUB)); NOTE.slice(2).forEach((s, i) => T(c, s, 20, 298 + i * 28, 16, 500, SUB));
    L.forEach(([s, x, y, w], i) => { const p = i < 2 ? 1 : ez(v, 0.2 + i * 0.22, 0.6 + i * 0.22); fade(c, p, () => aiPill(c, s, x, y, w)); }); rise(c, ez(v, 1.4, 2), () => { bubble(c, ['Hi! Can I help', 'with something?'], 70, 424, 230, { size: 15.5, fill: '#1F2937' }); c.fillStyle = ACC; c.beginPath(); c.arc(252, 548, 28, 0, TAU); c.fill(); star(c, 252, 548, 15, '#FFFFFF'); }); }
  function aiGood(c, v) { T(c, 'Notes', 20, 90, 25, 700, INK); T(c, 'Monday meeting', 20, 126, 18, 600, INK); const d = v > 3.0; for (let i = 0; i < 6; i++) box(c, 20, 146 + i * 22, [260, 236, 252, 210, 246, 170][i], 11, '#E5E7EB', 6);
    rr(c, 20, 296, 260, 50, 14, d ? '#E8F3FF' : ACC); star(c, 48, 321, 11, d ? ACC : '#FFFFFF'); T(c, d ? 'Summary' : 'Summarize this note', 68, 327, 18, 600, d ? '#0A6CC2' : '#FFFFFF'); finger(c, 150, 321, 'rgba(255,255,255,0.45)', v > 2.2 && v < 3 ? sp(v, 2.2) : 0);
    NOTE.forEach((s, i) => rise(c, ez(v, 3.1 + i * 0.3, 3.6 + i * 0.3), () => { c.fillStyle = ACC; c.beginPath(); c.arc(28, 378 + i * 36, 4, 0, TAU); c.fill(); T(c, s, 42, 384 + i * 36, 17.5, 600, INK); }, 14)); }
  V.ai = { draw(ctx, v) { pair(ctx, v, aiBad, aiGood, 'AI on every button', 'One useful action'); }, hits: HITS };
  V.aiHow = { draw(ctx, v) {
    rr(ctx, 80, 350, 920, 190, 24, DBG, ACC, 3); T(ctx, 'Which task does it', 540, 430, 46, 700, '#FFFFFF', 'center'); T(ctx, 'make easier?', 540, 490, 46, 700, '#7CC4FF', 'center');
    [[80, 'No clear answer', ['Don’t add it.', 'A normal button', 'is enough.'], RED, false, 1.4], [560, '“A long note”', ['Add one action,', 'next to the note:', '“Summarize”.'], GRN, true, 3.0]].forEach(([x, a, l, col, good, at]) => { rise(ctx, ez(v, at, at + 0.7), () => { ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 220, 544); ctx.lineTo(x + 220, 616); ctx.stroke(); rr(ctx, x, 620, 440, 330, 22, DBG, LINE, 1.5); ok(ctx, x + 60, 684, good, 1, 28); T(ctx, a, x + 104, 696, 33, 700, '#FFFFFF'); l.forEach((s, i) => T(ctx, s, x + 34, 776 + i * 52, 34, 600, '#D5D5DB')); }); });
    say(ctx, 'And let people turn it off.', 1050, ez(v, 4.6, 5.2));
  }, hits: [[1.6, 'no', 'thud', { pitch: 'C3' }], [3.2, 'yes', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- OUT 3: the "made by AI" look
  function lookBad(c, v, x, y, w, h) { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#6D4AFF'); g.addColorStop(1, '#B14CF0'); c.fillStyle = g; c.fillRect(x, y, w, h); T(c, 'Build the future, faster', x + w / 2, y + 74, 48, 700, '#FFFFFF', 'center'); rr(c, x + w / 2 - 110, y + 100, 220, 52, 26, '#FFFFFF'); T(c, 'Get started', x + w / 2, y + 135, 24, 600, '#6D4AFF', 'center');
    ['Fast', 'Simple', 'Smart'].forEach((s, i) => { const cx = x + 60 + i * 272; rr(c, cx, y + 178, 256, 118, 18, 'rgba(255,255,255,0.95)'); star(c, cx + 38, y + 216, 15, '#8B5CF6'); T(c, s, cx + 66, y + 225, 25, 700, INK); box(c, cx + 24, y + 248, 200, 10, '#E3E3EA', 5); box(c, cx + 24, y + 268, 150, 10, '#E3E3EA', 5); }); }
  function lookGood(c, v, x, y, w, h) { c.fillStyle = '#F2F5F4'; c.fillRect(x, y, w, h); img(c, 'bike', x + 470, y, w - 470, h, 0, 0.5, 0.45); T(c, 'We fix your bike', x + 40, y + 96, 47, 700, '#12372A'); T(c, 'while you wait.', x + 40, y + 150, 47, 700, '#12372A'); T(c, 'Open today until 18:00', x + 40, y + 200, 24, 600, '#476257'); rr(c, x + 40, y + 226, 250, 62, 8, '#12372A'); T(c, 'Book a repair', x + 165, y + 266, 26, 700, '#FFFFFF', 'center'); }
  V.look = { draw(ctx, v) { pairWin(ctx, v, { title: 'your-site', light: true, draw: lookBad }, { title: 'your-site', light: true, draw: lookGood }, 'Looks like every site', 'Looks like you'); }, hits: HITS };
  V.lookHow = { draw(ctx, v) {
    const R = [['1', 'Your color', (x, y) => ['#12372A', '#2F7A5B', '#DCE9E3'].forEach((q, i) => { ctx.fillStyle = q; ctx.beginPath(); ctx.arc(x + i * 92, y, 40, 0, TAU); ctx.fill(); })], ['2', 'Your font', (x, y) => { T(ctx, 'Aa', x - 30, y + 24, 78, 700, '#FFFFFF'); T(ctx, 'Aa', x + 100, y + 24, 78, 400, '#A3A3AC', 'left', F.serif); ok(ctx, x + 74, y - 34, true, sp(v, 3.0), 18); }], ['3', 'Your photos', (x, y) => img(ctx, 'bike', x - 40, y - 74, 264, 148, 14, 0.5, 0.45)]];
    R.forEach(([n, t, fn], i) => rise(ctx, ez(v, 0.5 + i * 0.8, 1.2 + i * 0.8), () => { const y = 340 + i * 226; rr(ctx, 80, y, 920, 196, 20, DBG, LINE, 1.5); ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(152, y + 98, 32, 0, TAU); ctx.fill(); T(ctx, n, 152, y + 110, 34, 700, '#FFFFFF', 'center'); T(ctx, t, 214, y + 113, 44, 700, '#FFFFFF'); fn(734, y + 98); }));
    say(ctx, 'Decide first, then ask the AI.', 1090, ez(v, 4.2, 4.9));
  }, hits: [[3.0, 'choices', 'pop', { pitch: 'A5' }]] };

  // ---------------------------------------------------------------- recap + cover art
  const LIST = [{ badge: 'IN', t: 'Agents that ask first' }, { badge: 'IN', t: 'Screens that adapt, stable menu' }, { badge: 'IN', t: 'Real components' }, { badge: 'IN', t: 'Accessible from day one' }, { badge: 'OUT', good: false, t: 'Glass everywhere' }, { badge: 'OUT', good: false, t: 'AI on every button' }, { badge: 'OUT', good: false, t: 'The “made by AI” look' }];
  const recap = rowsVig(LIST, { mode: 'badge', step: 0.45 });
  const art = D.artFns((ctx, t, v) => {
    const bob = (i) => (t === undefined ? 0 : Math.sin(t * 1.4 + i) * 6);
    [[0, 34, -7, (c) => glassBad(c), { sb: '#FFFFFF' }], [600, 34, 7, (c) => aiBad(c, 9), {}], [292, 0, 0, (c) => agentGood(c, 9), {}]].forEach(([x, y, deg, fn, o], i) => { const w = i === 2 ? 316 : 296; D.tilt(ctx, x + w / 2, y + 310, deg, () => phone(ctx, x, y + bob(i), w, fn, o)); });
    const k = t === undefined ? 1 : 1 + 0.06 * Math.max(0, Math.sin((v - 3.4) * 2)) * (v > 3.4 ? 1 : 0);
    [['OUT', 148, 620, RED], ['IN', 450, 640, GRN], ['OUT', 752, 620, RED]].forEach(([s, x, y, col]) => { ctx.save(); ctx.translate(x, y + 14); ctx.scale(k, k); rr(ctx, -62, -32, 124, 64, 32, col, '#161616', 6); T(ctx, s, 0, 12, 34, 700, '#FFFFFF', 'center'); ctx.restore(); });
  });
  return { ...D, V, recap, ...art };
}

export const STEPS_27 = [
  { k: 'agent', io: 'IN', name: 'AI AGENTS', title: ['IN: AGENTS', 'THAT ASK FIRST.'], en: 'SHOW THE STEPS. ASK BEFORE ANYTHING COSTLY.', ar: 'الرائج: وكلاء ذكاء اصطناعي يستأذنون أولًا.', partAr: 'وكلاء يستأذنون أولًا',
    tip: 'GIVE EVERY ACTION AN UNDO.', tipAr: 'أضف زر تراجع لكل إجراء.', how: [['HOW: THREE', 'LEVELS.'], 'THE RISKIER THE ACTION, THE MORE YOU ASK.', 'كيف؟ كلما زادت الخطورة، زاد الاستئذان.'], mistake: ['An agent that acts and pays on its own.', 'وكيل ينفّذ ويدفع من تلقاء نفسه.'] },
  { k: 'adapt', io: 'IN', name: 'ADAPTIVE UI', title: ['IN: SCREENS', 'THAT ADAPT.'], en: 'THE CONTENT CHANGES. THE MENU STAYS.', ar: 'الرائج: شاشات تتكيّف وقائمة ثابتة.', partAr: 'شاشات تتكيّف',
    tip: 'KEEP THE MENU AND CHECKOUT PREDICTABLE.', tipAr: 'اجعل القائمة وصفحة الدفع ثابتتين.', how: [['HOW: GIVE THE', 'AI SOME RULES.'], 'IT ONLY USES YOUR COMPONENTS.', 'كيف؟ يستخدم الذكاء الاصطناعي مكوّناتك فقط.'], mistake: ['A menu that moves every time.', 'قائمة يتغيّر مكانها في كل مرة.'] },
  { k: 'code', io: 'IN', name: 'REAL COMPONENTS', title: ['IN: REAL', 'COMPONENTS.'], en: 'DESIGN WITH CODE, NOT WITH PICTURES.', ar: 'الرائج: التصميم بمكوّنات حقيقية.', partAr: 'مكوّنات حقيقية',
    tip: 'LEARN ENOUGH CODE TO READ A COMPONENT.', tipAr: 'تعلّم من الكود ما يكفي لقراءة مكوّن.', how: [['HOW: START', 'WITH TOKENS.'], 'CHANGE ONE COLOR, EVERYTHING FOLLOWS.', 'كيف؟ غيّر لونًا واحدًا فيتغيّر كل شيء.'], mistake: ['Handing over pictures only.', 'تسليم صور ثابتة فقط.'] },
  { k: 'a11y', io: 'IN', name: 'ACCESSIBLE', title: ['IN: ACCESSIBLE', 'FROM DAY ONE.'], en: 'IN THE EU, IT IS THE LAW FOR MANY PRODUCTS.', ar: 'الرائج: تصميم يناسب الجميع منذ البداية.', partAr: 'تصميم للجميع',
    tip: 'NEVER USE COLOR ALONE TO SHOW AN ERROR.', tipAr: 'لا تعتمد على اللون وحده لإظهار الخطأ.', how: [['HOW: FIVE', 'CHECKS.'], 'DO THEM BEFORE YOU LAUNCH.', 'كيف؟ خمسة فحوصات قبل الإطلاق.'], mistake: ['Pale gray text, errors shown by color only.', 'نص رمادي باهت وأخطاء باللون فقط.'] },
  { k: 'glass', io: 'OUT', name: 'GLASS OVERLOAD', title: ['OUT: GLASS', 'EVERYWHERE.'], en: 'KEEP IT ON THE BAR, NEVER BEHIND TEXT.', ar: 'المتراجع: الزجاج في كل مكان.', partAr: 'الزجاج في كل مكان',
    tip: 'TEST ON YOUR BUSIEST PHOTO.', tipAr: 'اختبر التصميم فوق أكثر الصور ازدحامًا.', how: [['HOW: PLAN A', 'SOLID VERSION.'], 'SOME USERS TURN TRANSPARENCY OFF.', 'كيف؟ جهّز نسخة معتمة من الشريط.'], mistake: ['Long text on a glass card.', 'نص طويل فوق بطاقة زجاجية.'] },
  { k: 'ai', io: 'OUT', name: 'AI EVERYWHERE', title: ['OUT: AI ON', 'EVERY BUTTON.'], en: 'ONE USEFUL ACTION, WHERE THE TASK IS.', ar: 'المتراجع: ذكاء اصطناعي على كل زر.', partAr: 'ذكاء اصطناعي على كل زر',
    tip: 'NO CLEAR TASK? NO AI BUTTON.', tipAr: 'لا توجد مهمة واضحة؟ إذن لا حاجة إلى الزر.', how: [['HOW: ASK ONE', 'QUESTION.'], 'BEFORE YOU ADD ANY AI.', 'كيف؟ اسأل: أيّ مهمة يسهّلها؟'], mistake: ['Adding AI because others did.', 'إضافة الذكاء الاصطناعي لأن غيرك فعل ذلك.'] },
  { k: 'look', io: 'OUT', name: 'THE AI LOOK', title: ['OUT: THE', '“MADE BY AI” LOOK.'], en: 'PURPLE GRADIENT, THREE IDENTICAL CARDS.', ar: 'المتراجع: مواقع متشابهة يصنعها الذكاء الاصطناعي.', partAr: 'المواقع المتشابهة',
    tip: 'SHOW YOUR REAL WORK, NOT GENERIC WORDS.', tipAr: 'اعرض عملك الحقيقي لا كلمات عامة.', how: [['HOW: MAKE', 'THREE CHOICES.'], 'COLOR, FONT, PHOTOS.', 'كيف؟ ثلاثة اختيارات: اللون والخط والصور.'], mistake: ['Keeping the first design the AI gives you.', 'الاكتفاء بأول تصميم يقترحه الذكاء الاصطناعي.'] },
];

export function topic2027(D, long) {
  const no = (s, i) => (s.io === 'IN' ? `IN ${i + 1} / 4` : `OUT ${i - 3} / 3`);
  const h = { lines: ['UI IN 2027:', 'WHAT’S IN,', 'WHAT’S OUT?'], accent: '2027', ar: 'الواجهات في 2027: ما الرائج وما المتراجع؟' };
  return buildTopic(D, {
    steps: STEPS_27, images: { coast: 'assets/photo-coast.jpg', bike: 'assets/bike.jpg' }, label: no, count: no,
    hook: { ...h, en: '4 IDEAS IN, 3 OUT.' }, cover: h,
    recapShort: { title: ['CLEAR, CALM,', 'YOURS.'], ar: 'واضحة وهادئة وتشبهك.', en: '4 IN · 3 OUT', vig: D.recap, len: 16 },
    recapLong: { title: ['CLEAR, CALM,', 'YOURS.'], ar: 'واضحة وهادئة وتشبهك.', en: '4 IN · 3 OUT', vig: D.recap, len: 20 },
  }, long);
}

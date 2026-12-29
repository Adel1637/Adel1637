// Checks a Python lesson without rendering it: node shared/check-lesson.mjs py04 [py05 ...]
// lengths, scene starts, chapter times, reading time of every sentence (12 beats = 5.6 s at least), marks that do not exist in the code, Arabic rules.
import { pathToFileURL } from 'url'; import path from 'path';
globalThis.window = globalThis; globalThis.location = { search: '' }; globalThis.document = { fonts: { load: async () => [], ready: Promise.resolve() }, createElement: () => ({ getContext: () => ({}) }) };
const R = (p) => pathToFileURL(path.resolve(p)).href, { makeKinetic } = await import(R('shared/kinetic.js')), src = await import(R('py02-long/lib/motion.js'));
const B = 60 / 128, mm = (b) => { const s = Math.floor(b * B); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
for (const key of process.argv.slice(2)) {
  const T = await import(R(`shared/${key}-topic.js`)), mk = T[Object.keys(T).find((q) => q.startsWith('make'))], len = {}, all = {};
  for (const [kind, W, H] of [['short', 1080, 1920], ['long', 1920, 1080]]) {
    const M = { ...src, W, H }, K = makeKinetic(M), o = mk(M, K), L = o.les[kind]; let t = kind === 'long' ? 8 : 6; const st = [], warn = [], bt = all[kind] = [0]; len[kind] = o.beats;
    L.forEach((sc, i) => { st.push([sc.sec, t]); if (sc.caps[1]) bt.push(t + sc.caps[1].at - 0.5); bt.push(t + sc.len - 0.6); t += sc.len;
      sc.caps.forEach((c, j) => { const d = (j + 1 < sc.caps.length ? sc.caps[j + 1].at : sc.len) - c.at; if (d < 12) warn.push(`scene ${i}: ${d} beats to read « ${c.en} »`); if (/^[\s\u200E]*[A-Za-z0-9]/.test(c.ar)) warn.push(`scene ${i}: Arabic starts with Latin/digit « ${c.ar} »`); if (/[٠-٩]/.test(c.ar)) warn.push(`scene ${i}: Arabic digits`); if (kind === 'long' && c.en.length > 58) warn.push(`scene ${i}: ${c.en.length} characters « ${c.en} »`); });
      if (sc.ed) (sc.ed.marks || []).forEach((m) => { const l = sc.ed.src.split('\n')[m.line - 1]; if (l === undefined || !l.includes(m.s)) warn.push(`scene ${i}: mark « ${m.s} » not in line ${m.line} : ${l}`); if (m.at > sc.len - 4) warn.push(`scene ${i}: mark too late`); });
      if (sc.tm) (sc.tm.marks || []).forEach((m) => { const l = (sc.tm.lines || [])[m.i]; if (!l || (m.s && !l.s.includes(m.s))) warn.push(`scene ${i}: terminal mark ${m.i} « ${m.s} » : ${l && l.s}`); });
      const last = Math.max(0, ...((sc.tm || {}).lines || []).map((l) => (l.k === 'ask' && !l.done ? l.at + 2.5 : l.at || 0))); if (last > sc.len - 4) warn.push(`scene ${i}: last output at ${last.toFixed(1)} / ${sc.len}`);
      if (sc.ed && sc.ed.type) { const n = sc.ed.src.length / (sc.ed.type[1] - sc.ed.type[0]); if (n > 34) warn.push(`scene ${i}: types ${n.toFixed(0)} characters per beat`); if (sc.len - sc.ed.type[1] < 6) warn.push(`scene ${i}: ${sc.len - sc.ed.type[1]} beats after typing`); } });
    bt.push(t + (kind === 'long' ? 18 : 12)); (all.starts = all.starts || {})[kind] = { at: st.map((x) => x[1] * B), sec: st.map((x) => x[0]), caps: L.map((sc) => sc.caps[0].en), rec: t * B, end: (t + (kind === 'long' ? 20 : 14)) * B, total: o.beats * B }; const rec = t, end = t + (kind === 'long' ? 20 : 14); console.log(key, kind, o.beats, 'beats', (o.beats * B).toFixed(1) + ' s =', mm(o.beats), '| scenes', st.map((x) => x[1]).join(' '), '| recap', rec, 'end', end);
    if (kind === 'long') { const f = {}; st.forEach(([s, b]) => { if (!(s in f)) f[s] = mm(b); }); console.log('  sections', JSON.stringify(f), 'recap', mm(rec), 'end', mm(end), '| all', st.map((x) => mm(x[1])).join(' ')); }
    warn.forEach((w) => console.log('  !!', w));
  }
  if (process.env.BEATS) (await import('fs')).writeFileSync(`${process.env.BEATS}/${key}.json`, JSON.stringify(all));
  console.log('LEN', key, len.short, len.long);
}

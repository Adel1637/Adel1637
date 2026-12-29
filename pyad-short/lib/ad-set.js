// The 3-D set of the advert: a bright one-colour studio with hard sunlight, a receipt printer, a take-away cup, a long receipt,
// a rubber stamp, a push button and a pointer. Everything is modelled here (no downloaded model, no logo).
// All poses are set again on every frame by film.js: nothing is remembered from one frame to the next.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
export { THREE };
export const COL = { yellow: '#FFE03B', yellowS: '#DDB800', blue: '#0B6BFF', blueS: '#0543B0', ink: '#14161C', white: '#FFFFFF', green: '#12A150' };

export function canvasTex(w, h, fn) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); fn(c, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}

// ---------------------------------------------------------------- the receipt: 1024 px wide = PW units
export const PW = 2.5, PX = 1024 / PW, ITEM0 = 640, ITEMH = 165;
export const LESSONS = [['FIRST LINE', 'أول سطر'], ['VARIABLES', 'المتغيرات'], ['INPUT', 'سؤال المستخدم'], ['DECISIONS', 'القرارات'], ['LOOPS', 'التكرار'], ['LISTS', 'القوائم'], ['DICTIONARIES', 'القواميس'], ['FUNCTIONS', 'الدوال'], ['ERRORS', 'الأخطاء'], ['FILES', 'الملفات'], ['LIBRARIES', 'المكتبات'], ['REAL PROGRAM', 'برنامج كامل']];
export const TOT0 = ITEM0 + 12 * ITEMH, PAPERH = TOT0 + 1440;
const C39 = { '*': 'nwnnwnwnn', P: 'nnwnwnnwn', Y: 'wwnnwnnnn', T: 'nnnnwnwwn', H: 'wnnnnwwnn'.slice(0, 9), O: 'wnnnwnnwn', N: 'nnnnwnnww' };
function paperArt(stamp) {
  return (c, w, h) => {
    const I = COL.ink, t = (s, x, y, font, al = 'left', rtl = false, col = I) => { c.font = font; c.textAlign = al; c.direction = rtl ? 'rtl' : 'ltr'; c.fillStyle = col; c.fillText(s, x, y); };
    const dash = (y) => { c.fillStyle = I; for (let x = 60; x < w - 60; x += 34) c.fillRect(x, y, 20, 5); };
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(0, 26); for (let i = 0; i < 26; i++) { c.lineTo((i + 0.5) * w / 26, 0); c.lineTo((i + 1) * w / 26, 26); } c.lineTo(w, h - 26); for (let i = 26; i > 0; i--) { c.lineTo((i - 0.5) * w / 26, h); c.lineTo((i - 1) * w / 26, h - 26); } c.closePath(); c.fill();
    t('PYTHON', w / 2, 300, '400 270px Anton', 'center'); t('FOR BEGINNERS', w / 2, 420, '700 78px Mono', 'center'); t('بايثون للمبتدئين', w / 2, 530, '900 88px Cairo', 'center', true); dash(596);
    LESSONS.forEach(([a, b], i) => { const y = ITEM0 + i * ITEMH + 104; t(a, 60, y, '700 64px Mono'); t(b, w - 60, y, '900 70px Cairo', 'right', true); });
    dash(TOT0 + 20); t('TOTAL', 60, TOT0 + 172, '400 122px Anton'); t('12 LESSONS', w - 60, TOT0 + 172, '400 122px Anton', 'right');
    t('PRICE', 60, TOT0 + 332, '400 122px Anton'); t('0.00', w - 60, TOT0 + 332, '400 122px Anton', 'right'); dash(TOT0 + 384);
    t('START WITH ONE LINE.', w / 2, TOT0 + 1000, '700 62px Mono', 'center'); t('ابدأ بسطر واحد.', w / 2, TOT0 + 1100, '900 74px Cairo', 'center', true);
    let x = 0; const bars = []; [...'*PYTHON*'].forEach((ch) => { [...(C39[ch] || '')].forEach((q, i) => { const n = q === 'w' ? 3 : 1; if (i % 2 === 0) bars.push([x, n]); x += n; }); x += 1; }); const k = 760 / x; c.fillStyle = I; bars.forEach(([a, n]) => c.fillRect(132 + a * k, TOT0 + 1160, n * k, 190));
    if (stamp) {
      const s = document.createElement('canvas'); s.width = 860; s.height = 520; const q = s.getContext('2d'); q.strokeStyle = q.fillStyle = COL.blue; q.lineWidth = 20; q.beginPath(); q.roundRect(20, 20, 820, 480, 46); q.stroke(); q.lineWidth = 7; q.beginPath(); q.roundRect(50, 50, 760, 420, 30); q.stroke();
      q.textAlign = 'center'; q.font = '400 270px Anton'; q.fillText('FREE', 430, 318); q.direction = 'rtl'; q.font = '900 118px Cairo'; q.fillText('مجاني', 430, 432);
      q.globalCompositeOperation = 'destination-out'; let r = 7; const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; }; for (let i = 0; i < 1500; i++) { q.globalAlpha = rnd() * 0.8; q.beginPath(); q.arc(rnd() * 860, rnd() * 520, rnd() * 3.4, 0, 7); q.fill(); }
      c.save(); c.globalCompositeOperation = 'multiply'; c.translate(w / 2 + 10, TOT0 + STAMPY); c.rotate(-0.13); c.globalAlpha = 0.94; c.drawImage(s, -430, -260); c.restore();
    }
  };
}
export const STAMPY = 640;

export async function makeSet(W, H) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(W, H, false); R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setClearColor(0, 0);
  const scene = new THREE.Scene(); scene.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42;
  const cam = new THREE.PerspectiveCamera(24, W / H, 1, 80);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 2.2; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; const sc = sun.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 11; sc.bottom = -9; sc.near = 1; sc.far = 50; scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xfff2c0, 0.75));
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, parent = scene) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; parent.add(q); return q; };
  // studio: the colour is painted in 2-D behind; floor and wall only receive the shadows
  const shF = new THREE.ShadowMaterial({ opacity: 0.8 }), floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), shF); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), shF); wall.receiveShadow = true; scene.add(floor, wall);

  // ---------------------------------------------------------------- printer (slot at SLOT)
  const pr = new THREE.Group(); scene.add(pr); const blue = mat(COL.blue, { roughness: 0.28 }), navy = mat('#0A3FA8', { roughness: 0.35 }), black = mat('#1B1D24', { roughness: 0.5 });
  mesh(new RoundedBoxGeometry(3.7, 1.75, 3.1, 6, 0.32), blue, 0, 1.0, 0, pr); mesh(new RoundedBoxGeometry(3.5, 0.34, 2.9, 4, 0.12), navy, 0, 0.2, 0, pr);
  mesh(new RoundedBoxGeometry(3.3, 0.34, 1.75, 5, 0.16), blue, 0, 1.96, -0.5, pr);                                      // lid
  mesh(new RoundedBoxGeometry(3.3, 0.3, 0.62, 5, 0.14), blue, 0, 1.95, 0.98, pr);                                       // front lip
  mesh(new THREE.BoxGeometry(2.86, 0.1, 0.32), black, 0, 1.9, 0.53, pr);                                                // slot
  const teeth = new THREE.Shape(); teeth.moveTo(-1.4, 0); for (let i = 0; i < 35; i++) { teeth.lineTo(-1.4 + (i + 0.5) * 0.08, 0.075); teeth.lineTo(-1.4 + (i + 1) * 0.08, 0); } teeth.lineTo(1.4, -0.12); teeth.lineTo(-1.4, -0.12); mesh(new THREE.ExtrudeGeometry(teeth, { depth: 0.03, bevelEnabled: false }), mat('#D8DCE4', { metalness: 0.75, roughness: 0.3 }), 0, 2.1, 0.68, pr);
  const lab = mesh(new THREE.PlaneGeometry(2.3, 0.62), new THREE.MeshStandardMaterial({ roughness: 0.4, transparent: true, map: canvasTex(920, 248, (c) => { c.fillStyle = '#FFFFFF'; c.font = '400 190px Anton'; c.textBaseline = 'middle'; c.fillText('12 LESSONS', 8, 132); }) }), -0.44, 1.05, 1.556, pr); lab.castShadow = false;
  mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.1, 40).rotateX(Math.PI / 2), navy, 1.28, 1.05, 1.55, pr); const btn = mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.16, 40).rotateX(Math.PI / 2), mat('#FFE03B', { roughness: 0.3 }), 1.28, 1.05, 1.62, pr);
  [[-1.5, 1.2], [1.5, 1.2], [-1.5, -1.2], [1.5, -1.2]].forEach(([x, z]) => mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 20), black, x, 0.03, z, pr));
  const SLOT = [0, 1.93, 0.53];

  // ---------------------------------------------------------------- receipt: a strip bent along a path
  const N = 150, pg = new THREE.PlaneGeometry(PW, 1, 1, N), T0 = canvasTex(1024, PAPERH, paperArt(false)), T1 = canvasTex(1024, PAPERH, paperArt(true));
  const pm = new THREE.MeshStandardMaterial({ map: T0, roughness: 0.9, alphaTest: 0.5, envMapIntensity: 0.6 }), bm = new THREE.MeshStandardMaterial({ map: T0, color: '#F3F4F7', roughness: 0.95, side: THREE.BackSide, alphaTest: 0.5 });
  const paper = new THREE.Group(), pf = new THREE.Mesh(pg, pm), pb = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: '#EEF0F4', roughness: 0.95, side: THREE.BackSide })); void bm; pf.castShadow = pf.receiveShadow = true; pb.castShadow = false; paper.add(pf, pb); scene.add(paper); paper.traverse((o) => { o.frustumCulled = false; });
  pm.shadowSide = THREE.DoubleSide;
  // from = first visible px of the paper, to = last one; path(d) with d = units from the "to" end -> [y, z, sway in x]
  function setPaper(from, to, path) {
    const P = pg.attributes.position, UV = pg.attributes.uv;
    for (let i = 0; i <= N; i++) { const q = from + (to - from) * i / N, [y, z, sx = 0, tw = 0] = path((to - q) / PX); for (let k = 0; k < 2; k++) { const j = i * 2 + k, s = k ? 1 : -1; P.setXYZ(j, s * PW / 2 + sx, y, z + s * tw); UV.setXY(j, k, 1 - q / PAPERH); } }
    P.needsUpdate = UV.needsUpdate = true; pg.computeVertexNormals();
  }
  // out of the printer: straight and leaning a little, then it rolls backwards
  const table = (() => { const a = []; let y = 0, z = 0, th = 0.05; const st = 0.02; for (let d = 0; d < 12; d += st) { a.push([y, -z]); if (d > 4.3) th = Math.min(3.0, th + st / 1.5); y += Math.cos(th) * st; z += Math.sin(th) * st; } return (d) => { const f = Math.min(a.length - 2, Math.max(0, d / st)), i = Math.floor(f), k = f - i; return [a[i][0] + (a[i + 1][0] - a[i][0]) * k, a[i][1] + (a[i + 1][1] - a[i][1]) * k]; }; })();

  // ---------------------------------------------------------------- take-away cup
  const cup = new THREE.Group(); scene.add(cup); const lathe = (pts, m, seg = 64) => { const q = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), m); q.castShadow = q.receiveShadow = true; cup.add(q); return q; };
  lathe([[0, 0.02], [0.6, 0.02], [0.62, 0.05], [0.86, 2.25], [0.89, 2.28]], mat('#FFFFFF', { roughness: 0.7 })); lathe([[0.92, 2.22], [0.95, 2.26], [0.95, 2.36], [0.88, 2.4], [0.84, 2.56], [0.8, 2.6], [0.7, 2.6], [0.68, 2.54], [0, 2.54]], mat('#FFFFFF', { roughness: 0.35 }));
  const hole = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 20), black, 0, 2.55, 0.48, cup); hole.scale.x = 1.7;
  const slv = new THREE.MeshStandardMaterial({ roughness: 0.75, map: canvasTex(2048, 512, (c, w, h) => { c.fillStyle = COL.blue; c.fillRect(0, 0, w, h); c.fillStyle = '#FFFFFF'; c.textAlign = 'center'; c.textBaseline = 'middle'; [0.25, 0.75].forEach((x) => { c.font = '700 74px Mono'; c.fillStyle = COL.yellow; c.fillText('print("Hello")', w * x, h * 0.52); }); }) });
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.81, 0.715, 1.02, 64, 1, true), slv); sleeve.position.y = 1.25; sleeve.castShadow = sleeve.receiveShadow = true; cup.add(sleeve); sleeve.rotation.y = Math.PI / 2 * 3;

  // a row of the same cups, one per lesson: each sleeve carries a line of code of its lesson
  const row = new THREE.Group(); scene.add(row);
  const rowCups = ['print("Hello")', 'name = "Lina"', 'input("Name?")', 'if age >= 18:', 'for i in menu:', '["tea", "pie"]', '{"tea": 2}', 'def hello():'].map((code) => {
    const q = cup.clone(), m = slv.clone(); m.map = canvasTex(2048, 512, (c, w, h) => { c.fillStyle = COL.blue; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; [0.25, 0.75].forEach((x) => { c.font = '700 74px Mono'; c.fillStyle = COL.yellow; c.fillText(code, w * x, h * 0.52); }); });
    q.children[q.children.length - 1].material = m; row.add(q); return q;
  });

  // ---------------------------------------------------------------- rubber stamp (pushes along -z)
  const st = new THREE.Group(); scene.add(st); mesh(new RoundedBoxGeometry(2.16, 1.34, 0.42, 5, 0.12), black, 0, 0, 0.22, st); const wood = mat(COL.yellow, { roughness: 0.35 });
  const hp = new THREE.SplineCurve([[0.46, 0], [0.45, 0.08], [0.24, 0.3], [0.16, 0.7], [0.19, 1.05], [0.36, 1.35], [0.4, 1.6], [0.3, 1.85], [0.12, 1.96], [0.001, 1.98]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60);
  const hg = new THREE.LatheGeometry(hp, 64).rotateX(Math.PI / 2); mesh(hg, wood, 0, 0, 0.42, st);

  // ---------------------------------------------------------------- push button and pointer (they face the camera)
  const rrs = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const pill = (w, h, d, m, bev = 0.1) => mesh(new THREE.ExtrudeGeometry(rrs(w - 2 * bev, h - 2 * bev, (h - 2 * bev) / 2 - 0.001), { depth: d, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 6, curveSegments: 24 }), m);
  const big = new THREE.Group(); scene.add(big); const base = pill(4.9, 1.72, 0.16, mat('#FFFFFF', { roughness: 0.5 })); big.add(base); const capM = mat(COL.blue, { roughness: 0.25 }), cap = pill(4.4, 1.26, 0.42, capM, 0.14); big.add(cap);
  const lt = (s, chk) => canvasTex(1100, 300, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.font = '400 215px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, w / 2 - (chk ? 80 : 0), h / 2 + 12); if (chk) { const x = w / 2 - 80 + c.measureText(s).width / 2 + 60; c.strokeStyle = '#FFFFFF'; c.lineWidth = 30; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x, 160); c.lineTo(x + 46, 206); c.lineTo(x + 128, 104); c.stroke(); } });
  const L0 = lt('FOLLOW'), L1 = lt('FOLLOWING', true), lm = new THREE.MeshBasicMaterial({ map: L0, transparent: true }), lbl = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 3.9 * 300 / 1100), lm); big.add(lbl);
  const ar = new THREE.Shape(); [[0, 0], [0, -46], [12, -35], [22, -56], [30, -52], [20, -31], [36, -31]].forEach(([x, y], i) => (i ? ar.lineTo(x, y) : ar.moveTo(x, y))); ar.closePath();
  const ptr = new THREE.Group(); scene.add(ptr); mesh(new THREE.ExtrudeGeometry(ar, { depth: 7, bevelEnabled: true, bevelThickness: 1.5, bevelSize: 4, bevelSegments: 3 }), black, 0, 0, 0, ptr); mesh(new THREE.ExtrudeGeometry(ar, { depth: 5, bevelEnabled: true, bevelThickness: 1, bevelSize: 0.6, bevelSegments: 2 }), mat('#FFFFFF', { roughness: 0.3 }), 0, 0, 5, ptr); ptr.scale.setScalar(0.0185);

  const aim = (s) => { cam.fov = s.fov || 24; cam.position.set(...s.cam); cam.up.set(0, 1, 0); cam.lookAt(...s.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); };
  // s = the whole state of the picture
  function render(ctx, s) {
    const on = (o, v) => { o.visible = !!v; }; on(pr, s.printer); on(cup, s.cup); on(row, s.row); on(paper, s.paper); on(st, s.stamp); on(big, s.button); on(ptr, s.pointer);
    aim(s);
    const f = s.focus || [0, 2, 0], d = s.sun || [-6, 10, 9]; sun.target.position.set(...f); sun.position.set(f[0] + d[0], f[1] + d[1], f[2] + d[2]); shF.color.set(s.shade); floor.visible = s.floor !== false; wall.position.z = s.wallZ ?? -3.4;
    if (s.printer) { pr.position.set(...(s.printer.pos || [0, 0, 0])); pr.rotation.set(0, s.printer.ry || 0, 0); pr.scale.set(1, 1, 1); btn.position.z = 1.62 - 0.07 * (s.printer.press || 0); }
    if (s.cup) { cup.position.set(...s.cup.pos); cup.rotation.set(s.cup.rx || 0, s.cup.ry || 0, s.cup.rz || 0); const q = s.cup.sq || 0; cup.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5); }
    if (s.row) rowCups.forEach((q, i) => { q.position.set((i - s.row.at) * s.row.gap, 0, 0); q.rotation.set(0, s.row.ry || 0, 0); });
    if (s.paper) { setPaper(s.paper.from, s.paper.to, s.paper.path || table); paper.position.set(...(s.paper.pos || SLOT)); paper.rotation.set(s.paper.rx || 0, s.paper.ry || 0, s.paper.rz || 0); const m = s.paper.stamped ? T1 : T0; if (pm.map !== m) { pm.map = m; } }
    if (s.stamp) { st.position.set(...s.stamp.pos); st.rotation.set(s.stamp.rx || 0, s.stamp.ry || 0, s.stamp.rz || 0); }
    if (s.button) { big.position.set(...s.button.pos); big.scale.setScalar(s.button.k ?? 1); cap.position.z = 0.34 - 0.3 * s.button.press; lbl.position.z = cap.position.z + 0.575; const m = s.button.on ? L1 : L0; if (lm.map !== m) lm.map = m; capM.color.set(s.button.on ? COL.green : COL.blue); }
    if (s.pointer) { ptr.position.set(...s.pointer.pos); ptr.rotation.set(s.pointer.rx || 0, s.pointer.ry || 0, 0); }
    R.render(scene, cam); ctx.drawImage(cv, 0, 0);
  }
  return { render, aim, table, SLOT, cam, project: (p) => { const v = new THREE.Vector3(...p).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; } };
}

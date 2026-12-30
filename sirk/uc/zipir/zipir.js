/* Zıpır, the clown: one figure for all acts. kit.zipir.pose(name, frame, o) shows him as the rules say, in the same outline as the
   pixel picture; between two poses he moves for FADE seconds, with o.snap at once. Forward is +x, his right side is towards us.
   Bones lie side by side (see Rig): hip, trunk, neck, head, hat, two pieces for each limb, hands, feet. */
import { Group, SkinnedMesh, Mesh, InstancedBufferGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, Vector2, Vector3, Color, MathUtils } from '../vendor/three.js';
import { melt, hard, join, hairy, sheet, Rig } from '../sculpt.js';
import { SHELLS } from '../mat.js';
import { faces, FACES, drop } from '../tex.js';
import { WEAR, dress } from './costumes.js';
import BASE from './poses.js';
import lion from './lion.js';
import balls from './balls.js';
import rope from './rope.js';
import horse from './horse.js';
import trapeze from './trapeze.js';

const { lerp, clamp, damp } = MathUtils, PI = Math.PI; export const POSES = Object.assign({}, BASE, lion, balls, rope, horse, trapeze);
export const FADE = 0.065;
// where the joints are while he is being made
export const H = [0, 9.5], N = [0, 16.5], HC = [1.5, 21.15], SH = [0, 14.5, 3.3], EL = [0, 10.3, 4.6], HA = [0, 6.3, 4.6], HI = [0, 9.5, 2.1], KN = [0, 5.9, 2.4], AN = [0, 2.6, 2.4], SHOE = [1.3, -0.75];
const TOE = [[0, 1.3, -0.75], [0.5, 1.1, 0.35], [-0.62, 1.6, -0.55], [-1.2, 0.35, -1.15]]; // turn of the shoe, its middle from the foot point

// a pose as a row of numbers, so that two of them can be mixed
const K = { hx: 0, hy: 1, nx: 2, ny: 3, dx: 4, dy: 5, aN: 6, aF: 10, lN: 14, lF: 18, tN: 22, tF: 25, hat: 28, wind: 29, turn: 30, swing: 31, zaN: 32, zaF: 34, zlN: 36, zlF: 38, bare: 40, ox: 41, oy: 42, low: 43, yaw: 44 }, LEN = 45, flat = new Map();
const cook = (name, frame) => {
  const list = POSES[name]; if (!list) return null; const f = ((frame % list.length) + list.length) % list.length, id = name + f; let r = flat.get(id); if (r) return r; const q = list[f], v = new Float32Array(LEN), d = q.d || [0, 0], h = q.h || [0, 9], n = q.n || [h[0], h[1] + 7];
  v.set([h[0], h[1] + 0.5, n[0], n[1] + 0.5, d[0], d[1]]); v.set(q.aN, K.aN); v.set(q.aF, K.aF); v.set(q.lN.slice(0, 4), K.lN); v.set(q.lF.slice(0, 4), K.lF); v.set(TOE[q.lN[4] || 0], K.tN); v.set(TOE[q.lF[4] || 0], K.tF); v[K.hat] = q.hat || 0; v[K.wind] = q.wind || 0; v[K.turn] = q.turn || 0; v[K.swing] = q.swing || 0; v[K.bare] = q.bare ? 1 : 0; v[K.low] = +q.low || 0;
  // to the side: arms keep clear of head and trunk
  const cx = n[0] + d[0] + 1.5, cy = n[1] + 0.5 + d[1] + 4.65, bx = (h[0] + n[0]) / 2, by = (h[1] + n[1]) / 2, near = (x, y, X, Y, a, b) => 1 - clamp((Math.hypot(x - X, y - Y) - a) / (b - a), 0, 1);
  for (const [k, w, s] of [['aN', 'zaN', -1], ['aF', 'zaF', 1]]) { const a = q[k], X = n[0] + s, Y = n[1] - 1.5; for (const i of [0, 1]) { const x = X + a[i * 2], y = Y + a[i * 2 + 1]; v[K[w] + i] = q.za ? q.za[i] : Math.max(3.4, lerp(3.4, 7.1, near(x, y, cx, cy, 5, 8.6)), lerp(3.4, i ? 5.4 : 5.2, near(x, y, bx, by, 4.5, 8))); } }
  for (const [k, w] of [['lN', 'zlN'], ['lF', 'zlF']]) for (const i of [0, 1]) v[K[w] + i] = q.zl ? q.zl[i] : i ? 2.6 : 2.5;
  v[K.yaw] = q.yaw === undefined ? 0.82 : q.yaw; r = { id, v, face: q.face || 'calm', bare: !!q.bare, sunk: !!q.sunk }; flat.set(id, r); return r;
};

export function* makeZipir(kit) {
  const T = kit.T, wind = new Vector3(), soot = { value: 0 }, cell = { value: new Vector2(0, 1) }, skin = { value: new Color('#ffe0c0') }, group = new Group(), inner = new Group(); group.add(inner); group.visible = false;
  // ---- bones
  const R = { pel: [H[0], H[1], 0], body: [H[0], H[1], 0, 0, N[0], N[1], 0], neck: [N[0], N[1], 0], head: [HC[0], HC[1], 0], hat: [HC[0] - 1.1, HC[1] + 3.9, 0, 'head'], pom: [HC[0] - 1.6, HC[1] + 10.3, 0, 'hat'], curl: [HC[0] - 0.6, HC[1] + 4.6, 0, 'head'], c0: [N[0] - 2, N[1] - 1, 0], c1: [N[0] - 3.5, N[1] - 6, 0], tail: [H[0] - 3.5, H[1] + 1, 0, 'pel'] };
  for (const [q, s] of [['N', 1], ['F', -1]]) { R['au' + q] = [SH[0], SH[1], SH[2] * s, 0, EL[0], EL[1], EL[2] * s]; R['al' + q] = [EL[0], EL[1], EL[2] * s, 0, HA[0], HA[1], HA[2] * s]; R['ha' + q] = [HA[0], HA[1], HA[2] * s]; R['lu' + q] = [HI[0], HI[1], HI[2] * s, 0, KN[0], KN[1], KN[2] * s]; R['ll' + q] = [KN[0], KN[1], KN[2] * s, 0, AN[0], AN[1], AN[2] * s]; R['fo' + q] = [AN[0], AN[1], AN[2] * s]; }
  const rig = new Rig(R), n = k => rig.n(k); inner.add(rig.group);

  // ---- the body, once for all costumes: white, only its shade is in the colours. Each piece knows which cloth it is
  const part = (slot, q) => Object.assign(q, { slot }), fine = { cell: 1.02, soft: 1.3, ao: 2.4 }, F = (x, y, z, a, b, c, bone, o) => Object.assign({ e: [x, y, z, a, b, c], b: n(bone), fur: 0.1, k: 1.4 }, o), C = (a, r, c, q, bone, o) => Object.assign({ c: [a[0], a[1], a[2], r, c[0], c[1], c[2], q], b: n(bone), fur: 0.1, k: 1.4 }, o), out = [], both = [['N', 1], ['F', -1]], at = (p, s) => [p[0], p[1], p[2] * s];
  const legs = [], sleeves = [], hands = [], shoes = []; // each leg and shoe is a body of its own: melted together there would be a skin between them when he runs
  for (const [q, s] of both) {
    legs.push([F(0, H[1] + 0.2, 1.75 * s, 3.7, 2.9, 2.25, 'pel'), C(at(HI, s), 2.75, at(KN, s), 2.4, 'lu' + q), C(at(KN, s), 2.4, at(AN, s), 2.15, 'll' + q)]); sleeves.push(C(at(SH, s), 2.15, at(EL, s), 1.95, 'au' + q), C(at(EL, s), 1.95, [HA[0], HA[1] + 1.2, HA[2] * s], 1.9, 'al' + q));
    hands.push(F(HA[0], HA[1] - 0.5, HA[2] * s, 1.75, 2.1, 1.75, 'ha' + q, { k: 0.6 }), F(HA[0] + 1.35, HA[1] + 0.1, HA[2] * s, 0.8, 1.35, 0.85, 'ha' + q, { k: 0.6 }), F(HA[0], HA[1] + 1.35, HA[2] * s, 1.95, 0.75, 1.95, 'ha' + q, { k: 0.25 }));
    shoes.push([F(AN[0] + SHOE[0] + 1, AN[1] + SHOE[1] - 0.05, AN[2] * s, 3.1, 1.85, 2.2, 'fo' + q, { k: 0.8 }), F(AN[0] - 0.35, AN[1] - 0.2, AN[2] * s, 2.1, 2.2, 2, 'fo' + q, { k: 0.8 }), F(AN[0] - 0.1, AN[1] + 1.35, AN[2] * s, 2.4, 0.7, 2.35, 'fo' + q, { k: 0.3 })]);
  }
  for (const l of legs) { out.push(part('legs', melt(l, fine))); yield; } out.push(part('sleeves', melt(sleeves, fine))); yield; out.push(part('hands', melt(hands, fine))); yield; for (const l of shoes) { out.push(part('shoes', melt(l, fine))); yield; }
  out.push(part('coat', melt([F(0.1, 13.6, 0, 3.7, 4.2, 4.1, 'body'), F(0.3, 10.6, 0, 4.1, 2.9, 4.2, 'body', { k: 2 }), F(0.2, 15.4, 0, 3.2, 2.2, 3.9, 'neck', { k: 2 })], Object.assign({}, fine, { paint: (x, y, z, M, c) => { if (Math.abs(z) < 0.42 && M[0] > 0) { c[0] *= 0.6; c[1] *= 0.55; c[2] *= 0.55; } } })))); yield;
  const lock = (x, y, z, r, fur) => F(HC[0] + x, HC[1] + y, z, r, r * 1.05, r * 0.95, 'head', { fur, k: 1 }); // hair: tufts on both sides and behind
  const tufts = melt([...both.flatMap(([, s]) => [lock(-2.6, 0.6, 4 * s, 2.3, 1.7), lock(-3.1, -1.8, 3.5 * s, 2, 1.6), lock(-2.2, 2.7, 3.3 * s, 1.7, 1.5)]), lock(-4, 0.6, 1.6, 2, 1.5), lock(-4, -0.6, -1.6, 2, 1.5), lock(-4.1, -1.8, 0, 1.9, 1.4)], { cell: 1.1, ao: 1 }); out.push(part('hair', tufts)); yield;

  // ---- four meshes: felt with fur, its hairs, what shines, the painted head
  const M = kit.mats, base = new SkinnedMesh(undefined, M.plush(T, wind, false, soot)), hair = new SkinnedMesh(undefined, M.plush(T, wind, true, soot)), gloss = new SkinnedMesh(undefined, M.toy(T, soot)); let pic = faces({ skin: '#ffe0c0' });
  const ball = new SphereGeometry(5, 34, 24), face = new Mesh(ball, M.visage(T, pic, cell, skin, soot)); face.castShadow = face.receiveShadow = true; rig.head.add(face); yield;
  const ready = {}; let worn = null, extra = null;
  const tint = (q, look) => { // the cloth of a costume on a white piece
    const s = look[q.slot]; if (!s || s.none) return null; const c = new Color(s.col || s), r = Object.assign({}, q, { col: new Array(q.col.length), aux: q.aux.slice() }), at2 = s.map; for (let i = 0; i < q.col.length; i += 3) { let k = [c.r, c.g, c.b]; if (at2) k = at2(q.pos[i], q.pos[i + 1], q.pos[i + 2], k) || k; r.col[i] = q.col[i] * k[0]; r.col[i + 1] = q.col[i + 1] * k[1]; r.col[i + 2] = q.col[i + 2] * k[2]; if (s.fur) r.aux[i + 2] = q.aux[i + 2] * s.fur / 0.1; } return r;
  };
  function* sew(id) { // one costume: its geometry stays in the memory
    if (ready[id]) return ready[id]; const W = WEAR[id], add = dress(id, { n, part, melt, hard, sheet, F, C, HC, N, H, SH, HA, AN, both, both2: both }), soft = [...out.map(q => tint(q, W)).filter(Boolean), ...add.soft]; yield; const g = join(soft, true), S = new InstancedBufferGeometry(); S.setIndex(hairy(g, WEAR[id].bird ? 0.75 : 0.25)); for (const k in g.attributes) S.setAttribute(k, g.attributes[k]); S.instanceCount = SHELLS; yield; const h = join(add.hard, true); yield; return ready[id] = { base: g, hair: S, gloss: h, W, glass: add.glass };
  }
  const run = g => { for (;;) { const r = g.next(); if (r.done) return r.value; } };
  const wear = id => { if (!WEAR[id]) id = 'klasik'; if (id === worn) return; const q = run(sew(id)), old = worn && ready[worn]; worn = id; base.geometry = q.base; hair.geometry = q.hair; gloss.geometry = q.gloss; skin.value.set(q.W.skin || '#ffe0c0'); faces({ skin: q.W.skin || '#ffe0c0', bird: q.W.bird }, pic.image); pic.needsUpdate = true; if (old) { old.base.dispose(); old.hair.dispose(); old.gloss.dispose(); }
    if (extra) { rig.head.remove(extra); extra.geometry.dispose(); extra.material.dispose(); extra = null; } if (q.glass) { extra = q.glass(kit); rig.head.add(extra); } api.costume = id; api.keeps = !!q.W.keep; };
  yield* sew('klasik');
  const meshes = [base, hair, gloss]; for (const m of meshes) { m.frustumCulled = false; m.receiveShadow = true; m.castShadow = m !== hair; inner.add(m); }

  // ---- how he moves
  const now = new Float32Array(LEN), from = new Float32Array(LEN), v = now, s = { id: null, k: 1, faceNow: 'calm', hat: 0, hatv: 0, bent: 0, px: 0, py: 0, mood: null, moodT: 0, seen: false, last: -1, cape: 0 }; const TW = PI * 2;
  const limbs = (nx, ny, hx, hy) => {
    for (let i = 0; i < 2; i++) {
      const q = i ? 'F' : 'N', d = i ? -1 : 1, a = i ? K.aF : K.aN, za = i ? K.zaF : K.zaN, sx = nx + (i ? 1 : -1) * 0.8, sy = ny - 2, ex = nx + (i ? 1 : -1) + v[a], ey = ny - 2 + v[a + 1], gx = nx + (i ? 1 : -1) + v[a + 2], gy = ny - 2 + v[a + 3], ez = v[za] * d, gz = v[za + 1] * d, L = Math.hypot(ex - sx, ey - sy), fat = clamp(1.08 - (L - 4.2) * 0.02, 0.9, 1.08);
      rig.span('au' + q, sx, sy, SH[2] * d, ex, ey, ez, fat); rig.chain('al' + q, 'au' + q, ex, ey, ez, gx, gy, gz, fat); const w = rig['ha' + q]; w.position.set(gx, gy, gz); w.quaternion.copy(rig['al' + q].quaternion).multiply(Q); // the hand goes on in the direction of the forearm
      const l = i ? K.lF : K.lN, zl = i ? K.zlF : K.zlN, t = i ? K.tF : K.tN, jx = hx + (i ? 0.8 : -0.8), kx = hx + v[l], ky = hy + v[l + 1], fx = hx + v[l + 2], fy = hy + v[l + 3], kz = v[zl] * d, fz = v[zl + 1] * d; rig.span('lu' + q, jx, hy, HI[2] * d, kx, ky, kz, 1); rig.chain('ll' + q, 'lu' + q, kx, ky, kz, fx, fy + 0.4, fz, 1);
      const r = v[t], c = Math.cos(r), e = Math.sin(r), f = rig['fo' + q]; f.position.set(fx + v[t + 1] - (SHOE[0] * c - SHOE[1] * e), fy + v[t + 2] - (SHOE[0] * e + SHOE[1] * c), fz); f.rotation.set(0, -0.1 * d, r);
    }
  };
  const Q = rig.alN.lay.clone().invert(); // the hand is made hanging down like the arm
  const show = (o, dt) => {
    const nx = v[K.nx], ny = v[K.ny], hx = v[K.hx], hy = v[K.hy], a = Math.atan2(ny - hy, nx - hx) - PI / 2; rig.pel.position.set(hx, hy, 0); rig.pel.rotation.z = a * 0.6; rig.span('body', hx, hy, 0, nx, ny, 0, 1); rig.neck.position.set(nx, ny, 0); rig.neck.rotation.z = a * 0.85;
    const X = nx + v[K.dx] + HC[0], Y = ny + v[K.dy] + HC[1] - N[1], t = kit.time.value, calm = kit.calm; rig.head.position.set(X, Y, 0); rig.head.rotation.set(0, -(o.yaw === undefined ? v[K.yaw] : o.yaw) - (calm ? 0 : 0.05 * Math.sin(t * 1.7)), a * 0.12 + (o.nod || 0), 'YZX');
    limbs(nx, ny, hx, hy);
    // the hat is loose on its elastic: its tip comes a moment later. Nobody is hurt by it
    const vx = dt > 0 ? (o.dy || 0) + (o.y || 0) - s.py : 0; s.py = (o.dy || 0) + (o.y || 0); const want = -v[K.hat] * 0.15 + clamp(vx * 0.05, -0.25, 0.25); if (dt > 0 && !calm && !o.snap && !kit.cut) { s.hatv += ((want - s.hat) * 260 - s.hatv * 15) * dt; s.hat = clamp(s.hat + s.hatv * dt, -0.6, 0.6); } else { s.hat = want; s.hatv = 0; }
    const bare = v[K.bare] > 0.5 && !api.keeps; rig.hat.rotation.set(0, 0, 0.1 + s.hat); rig.hat.position.copy(rig.hat.rest); rig.hat.position.y -= 0.9 * v[K.low]; if (o.bend || s.bent) { s.bent = o.bend || 0; rig.hat.scale.y = 1 - 0.72 * s.bent; rig.hat.rotation.z += 0.3 * s.bent; } rig.pom.rotation.z = s.hat * 0.8; rig.pom.position.copy(rig.pom.rest); rig.pom.position.x -= s.hat * 1.2; rig.curl.scale.setScalar(bare ? 1 : 0.001);
    if (bare) { if (o.hat) { const w = v[K.swing] * PI / 180, r = (v[K.turn] + (o.turn || 0)) * TW - w, cy = w ? 0 : 15, c = Math.cos(r), e = Math.sin(r), hy = o.hat[1] - cy; /* he may turn head over heels meanwhile, the hat does not turn with him */ rig.hat.position.set(o.hat[0] * c - hy * e, o.hat[0] * e + hy * c + cy, o.hat[2] || 0); rig.hat.rotation.z = (o.hat[3] || 0) + r; loose(); } else rig.hat.scale.setScalar(0.001); } else rig.hat.scale.set(1, 1 - 0.45 * v[K.low], 1); // lying flat he presses his hat down
    if (rig.c0.scale.x < 0.5) for (const n of ['c0', 'c1', 'tail']) if (rig[n]) rig[n].scale.setScalar(1); const w = v[K.wind], blow = calm ? 0 : Math.sin(t * 9) * 0.1 * w; s.cape = damp(s.cape, 0.12 + w * 0.3, 14, dt || 1); rig.c0.position.set(nx - 2 * Math.cos(a) , ny - 1, 0); rig.c0.rotation.z = a - s.cape * 0.8 - blow; const c = Math.cos(rig.c0.rotation.z), e = Math.sin(rig.c0.rotation.z), lx = rig.c1.rest.x - rig.c0.rest.x, ly = rig.c1.rest.y - rig.c0.rest.y; rig.c1.position.set(rig.c0.position.x + lx * c - ly * e, rig.c0.position.y + lx * e + ly * c, 0); rig.c1.rotation.z = a - s.cape * 1.7 - blow * 2; rig.tail.rotation.z = calm ? 0 : 0.12 * Math.sin(t * 8) * (1 + w);
    wind.set(-0.1 - w * 0.28, 0.02 + clamp(-vx * 0.12, -0.3, 0.3), 0);
  };
  const mat4 = kit.scene.matrixWorld.clone(), pos = new Vector3(), loose = () => { // the hat has a place of its own in the world: taken back from the head it hangs on
    rig.head.updateMatrix(); mat4.copy(rig.head.matrix).invert(); pos.copy(rig.hat.position).applyMatrix4(mat4); const r = rig.hat.rotation.z; rig.hat.position.copy(pos); rig.hat.quaternion.copy(rig.head.quaternion).invert(); q1.setFromAxisAngle(Zaxis, r); rig.hat.quaternion.multiply(q1); };
  // o.flow: the frame is a number with a fraction, he moves with it without steps
  const mid = { id: '', v: new Float32Array(LEN), face: '', bare: false, sunk: false }, between = (name, frame, a) => { const b = cook(name, Math.ceil(frame)), k = frame - Math.floor(frame); for (let i = 0; i < LEN; i++) mid.v[i] = a.v[i] + (b.v[i] - a.v[i]) * k; const n = k < 0.5 ? a : b; mid.id = name; mid.face = n.face; mid.bare = n.bare; mid.sunk = n.sunk; return mid; };
  const Zaxis = new Vector3(0, 0, 1), q1 = rig.head.quaternion.clone();

  const api = {
    group, rig, now, soot, costume: null, keeps: false, POSES, wear, sew, meshes: [base, hair, gloss, face], K,
    has: name => !!POSES[name.replace('zipir.', '')],
    /* name: 'zipir.up' or 'up'. o: x, y his place in the world (exact), dx, dy what the pose adds (moves over FADE like the pose), z,
       flow: true = the frame may have a fraction and changes all the time (a swing): he moves with it, mixing only when he comes from another pose,
       snap: this very pose, no mixing. soot 0..1, face: another face than the pose has, turn: more turn, yaw: head towards us (0 = straight ahead, 1.5 = at us), hat: [x, y, z, turn] place of the
       hat that has flown off, from his foot point; size: [x, y, z] how much he is squeezed, about his foot point; way: turned about the upright axis, -1.4 = he faces us (only when nothing can happen any more); hide: not to be seen in this picture; bend 0..1: something above presses his hat flat. Returns false when the pose is unknown. */
    pose(name, frame, o) {
      let q = cook(name.replace('zipir.', ''), Math.floor(frame)); if (!q) return false; if (o.flow) q = between(name.replace('zipir.', ''), frame, q); const dt = kit.dt; s.seen = true; const dx = o.dx || 0, dy = o.dy || 0;
      if (o.snap || kit.snap || kit.cut || !s.id || !s.last) { now.set(q.v); now[K.ox] = dx; now[K.oy] = dy; s.k = 1; s.id = q.id; }
      else { if (q.id !== s.id) { from.set(now); s.k = 0; s.id = q.id; } s.k = Math.min(1, s.k + dt / FADE); const k = s.k; if (k >= 1) { now.set(q.v); now[K.ox] = dx; now[K.oy] = dy; } else { for (let i = 0; i < LEN; i++) now[i] = from[i] + (q.v[i] - from[i]) * k; let d = q.v[K.turn] - from[K.turn]; d -= Math.round(d); now[K.turn] = from[K.turn] + d * k; now[K.ox] = from[K.ox] + (dx - from[K.ox]) * k; now[K.oy] = from[K.oy] + (dy - from[K.oy]) * k; } }
      show(o, dt); const t = (now[K.turn] + (o.turn || 0)) * -TW, w = now[K.swing] * PI / 180, r = t + w, px = 0, py = w ? 0 : 15, c = Math.cos(r), e = Math.sin(r); group.position.set(o.x + now[K.ox], o.y + now[K.oy], o.z || 0); group.rotation.y = o.way || 0; inner.position.set(px - (px * c - py * e), py - (px * e + py * c), 0); inner.rotation.z = r;
      soot.value = o.soot || 0; if (s.mood && (s.moodT -= dt) <= 0) s.mood = null; let F = o.face || q.face; if (s.mood && (F === 'calm' || F === 'glad')) F = s.mood; if (F === 'calm' && ((kit.time.value * 0.31 + 0.2) % 1) < 0.028) F = 'shut'; if (o.soot > 0.5) F = 'soot'; if (F !== s.faceNow) s.faceNow = F; const i = FACES.indexOf(F); cell.value.set(i % 4, 1 - (i >> 2));
      if ((F === 'dizzy' || (o.soot > 0.5 && q.face === 'dizzy')) && !q.sunk) this.stars(o); const under = q.sunk ? 0.001 : 1; rig.head.scale.setScalar(under); rig.haN.scale.setScalar(under); rig.haF.scale.setScalar(under); if (o.size) group.scale.set(o.size[0], o.size[1], o.size[2]); else group.scale.setScalar(1); group.visible = !o.hide; return true;
    },
    // tools: takes off what is soft (hat, tail, cape), so that only what counts is left. The next pose brings it back
    strip() { for (const n of ['hat', 'pom', 'c0', 'c1', 'tail']) if (rig[n]) rig[n].scale.setScalar(0.001); },
    // little stars go round his head
    stars(o) { const t = kit.time.value * (kit.calm ? 0 : 4.6), r = inner.rotation.z, c = Math.cos(r), e = Math.sin(r), hx = rig.head.position.x - 0.3, hy = rig.head.position.y + 6.2, x = group.position.x + inner.position.x + hx * c - hy * e, y = group.position.y + inner.position.y + hx * e + hy * c; for (let i = 0; i < 4; i++) { const a = t + i * PI / 2; kit.fx.star(x + Math.cos(a) * 6.5, y + Math.sin(a) * 1.3, (o.z || 0) + Math.sin(a) * 6.5, 1.5 + 0.5 * Math.sin(a), a, 1); } },
    // a feeling that stays for a moment, when the pose has none of its own: 'proud', 'glad', 'afraid'
    feel(face, seconds) { s.mood = face; s.moodT = seconds; },
    begin() { s.seen = false; }, end() { if (!s.seen) { group.visible = false; s.last = 0; s.id = null; } else s.last = 1; },
    // memory of the graphics chip: he is in every act, so he stays
    free() { drop(pic); for (const k in ready) { ready[k].base.dispose(); ready[k].hair.dispose(); ready[k].gloss.dispose(); } }
  };
  wear('klasik'); for (const m of meshes) m.bind(rig.skeleton, m.matrixWorld); rig.group.updateMatrixWorld(true); return api;
}

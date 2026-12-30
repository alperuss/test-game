/* The cats of the neighbourhood, for the act "İp". Little plush animals with fur, bones and four coats: they walk, sit on each other, leap, ride a bicycle.
   All cats of one picture are ONE skinned figure: the same cat MOST times in one geometry, every one with bones of its own, so that they cost
   four calls together however many there are. A cat gets a free place, its coat is written into the colours of that place once.
   Numbers of the poses are those of js/sprites.js (cat, satCat, kedi.teker): x forward for Zıpır, so a cat looks to -x, y up, from its foot point.
   cats.begin(); cats.put(owner, storey, name, frame, x, y, o); cats.end(dt) */
import { SkinnedMesh, InstancedBufferGeometry, BufferGeometry, BufferAttribute, DynamicDrawUsage, Skeleton, SphereGeometry, CylinderGeometry, TorusGeometry, Color, Vector3 } from '../vendor/three.js';
import { melt, hard, join, sheet, Rig } from '../sculpt.js';

const PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t), FADE = 0.07, MOST = 14, LAYERS = 5;
const YAW = 1.02; // they look at us a little more than at him: so both ears stand where the pixels have them
const HEAD = [-1.75, 7.35, 0.7];
// bones: a point, or a piece of a limb from one point to the next
const REST = {
  hip: [3.2, 5.1, 0], chest: [-1.3, 5.2, 0], head: HEAD, earN: [-1.5, 9.6, 3.5, 'head'], earF: [-1.5, 9.6, -2.1, 'head'], eyes: [-5.2, 7.6, 0.7, 'head'], mouth: [-5.6, 5.4, 0.7, 'head'], cap: [-1.75, 9.4, 0.7, 'head'],
  fuN: [-2, 4.4, 1.6, , -2, 2.5, 1.6], flN: [-2, 2.5, 1.6, , -2, 0.7, 1.6], huN: [4, 4.4, 1.7, , 4, 2.5, 1.7], hlN: [4, 2.5, 1.7, , 4, 0.7, 1.7],
  fuF: [-2, 4.4, -1.6, , -2, 2.5, -1.6], flF: [-2, 2.5, -1.6, , -2, 0.7, -1.6], huF: [4, 4.4, -1.7, , 4, 2.5, -1.7], hlF: [4, 2.5, -1.7, , 4, 0.7, -1.7],
  t0: [5, 6.2, 0, , 8.4, 6.2, 0], t1: [8.4, 6.2, 0, , 11.8, 6.2, 0], t2: [11.8, 6.2, 0, , 15.2, 6.2, 0], s0: [1.5, 4.6, 2.6], s1: [4.4, 4.6, 2.6]
}, NAMES = Object.keys(REST), BONES = NAMES.length, LEGS = [['fuN', 'flN', 1.6], ['huN', 'hlN', 1.7], ['fuF', 'flF', -1.6], ['huF', 'hlF', -1.7]];

// ---- coats: the colour of a point of the resting cat. part: b body, h head, e ear, t tail
const C = h => { const c = new Color(h); return [c.r, c.g, c.b]; }, W = C('#fff6e6').map(v => v * 1.2), PINK = C('#f08c84');
const blot = (x, y, z, l) => { for (const q of l) { const a = (x - q[0]) / q[3], b = (y - q[1]) / q[4], c = (z - q[2]) / q[5]; if (a * a + b * b + c * c < 1) return true; } return false; };
const tabby = (base, dark, light, white) => (part, x, y, z, n) => {
  const X = x - HEAD[0], Y = y - HEAD[1], Z = z - HEAD[2];
  if (part === 'e') return n[0] < -0.35 && y > 9.5 ? PINK : y > 11.6 ? dark : base;
  if (part === 'h') { if (X < -2.3 && Y < -0.5 + 0.35 * Math.abs(Z)) return light; if (Y < -2.2) return light; if (Y > 1.5 && X < 1.5 && Math.abs(Math.abs(Z) - 1.15) < 0.48) return dark; if (Y > 1.9 && Math.abs(Z) < 0.4) return dark; if (X > -2 && Math.abs(Z) > 2.6 && Math.abs(Y + 0.1) < 0.5) return dark; if (X > 1.2 && Y > 0 && Math.sin(X * 2.2 + 1) > 0.2) return dark; return base; }
  if (part === 't') return x > 13.4 ? white ? light : dark : Math.sin(x * 2.05 + 0.6) > 0.25 ? dark : base;
  if (y < 1.5) return light; if (y < 4.6 && x < -2 && Math.abs(z) < 1.9) return light; if (n[1] < -0.55 && y < 4) return light;
  if (y > 5 && Math.sin(x * 2.2 + 0.4) > 0.35) return dark; if (y > 2 && y < 3.6 && Math.sin(y * 3.4) > 0.55) return dark; return base;
};
const patchy = (part, x, y, z, n) => { // white, with patches of orange and dark
  const X = x - HEAD[0], Y = y - HEAD[1], Z = z - HEAD[2], O = C('#e0842a'), D = C('#5a4f60');
  if (part === 'e') return n[0] < -0.35 && y > 9.5 ? PINK : Z > 0 ? O : D; if (part === 'h') return Z > 0.5 && Y > 0.35 && X > -3.4 ? O : Z < -0.6 && Y > 0.9 ? D : W; if (part === 't') return x > 9 && x < 12.4 ? O : x >= 12.4 ? D : W;
  return blot(x, y, z, [[0.4, 7.4, 1.6, 2.2, 2.1, 2.6]]) ? O : blot(x, y, z, [[4.6, 6.6, 1, 2.3, 2.5, 3.2], [-2.4, 7.4, -1, 1.6, 1.8, 2]]) ? D : W;
};
const COATS = {
  sarman: { fur: tabby(C('#ef942c'), C('#b9560f'), C('#ffe9c4')), eyes: ['#7fb52a', '#7fb52a'], collar: '#c4142c' },
  gri: { fur: tabby(C('#a3aabd'), C('#5d647c'), C('#f6f4f2'), true), eyes: ['#e8b62a', '#e8b62a'], collar: '#c4142c' },
  alaca: { fur: patchy, eyes: ['#d98a1e', '#d98a1e'], collar: '#1f7f8c' },
  beyaz: { fur: (part, x, y, z, n) => part === 'e' && n[0] < -0.35 && y > 9.5 ? PINK : W, eyes: ['#3f8fe0', '#eca51e'], collar: '#c4142c' } // from Van: one eye blue, one like amber
}, COATNAMES = Object.keys(COATS);

// ---- poses: one row of numbers each. hip x y turn size, chest the same, head x y yaw nod, four legs (near fore, near hind, far fore, far hind) [shoulder, knee, paw], tail root and three points, mouth, eyes, ears
const LEN = 47, L0 = 12, T0 = 36, MOUTH = 44, EYES = 45, EARS = 46;
const GAIT = [[[-2, 0], [1, 0], [1, 0], [-1, 0]], [[-1, 1], [1, 1], [0, 0], [0, 0]], [[1, 0], [-1, 0], [-2, 0], [1, 0]], [[0, 0], [0, 0], [-1, 1], [1, 1]]]; // [forward, up] of each paw in the four pictures of a walk
const TAIL = [[3, 2, 4, 6, 3, 9], [3, 2, 3, 6, 5, 9], [3, 2, 3, 5, 6, 8], [3, 1, 5, 5, 5, 9], [2.4, -1.4, 3.4, -4.4, 6, -6]];
const leg = (v, i, sx, sy, kx, ky, fx, fy) => { const p = L0 + i * 6; v[p] = sx; v[p + 1] = sy; v[p + 2] = kx; v[p + 3] = ky; v[p + 4] = fx; v[p + 5] = fy; };
const set = (v, p, a, b, c, d) => { v[p] = a; v[p + 1] = b; v[p + 2] = c; v[p + 3] = d; };
const POSE = {
  kedi(v, F, exact) {
    const g = exact ? Math.floor(F) : F - 0.5, i = Math.floor(g), k = exact ? 0 : soft(g - i), a = GAIT[i & 3], b = GAIT[(i + 1) & 3], down = (i & 3) === 2 ? 1 - k : ((i + 1) & 3) === 2 ? k : 0;
    set(v, 0, 3.2, 5.35, 0, 1); set(v, 4, -1.3, 5.5, 0, 1.03); set(v, 8, HEAD[0], HEAD[1] + 0.6 - down, YAW, 0);
    for (let q = 0; q < 4; q++) { const x = q & 1 ? 4 : -2, d = mix(a[q][0], b[q][0], k), u = mix(a[q][1], b[q][1], k); leg(v, q, x, 4.4, x + d * 0.4 + (q & 1 ? -0.5 : 0.35) * (0.4 + u), 2.5 + u * 0.7, x + d, 0.7 + u); }
    v[T0] = 5; v[T0 + 1] = 6.2; v[MOUTH] = 0; v[EYES] = 1; v[EARS] = 0;
  },
  'kedi.jump'(v) {
    set(v, 0, 3.6, 5.9, 0.05, 1); set(v, 4, -1.4, 6.3, 0.05, 1); set(v, 8, HEAD[0], HEAD[1] + 1, YAW, -0.1);
    leg(v, 0, -2.8, 5, -4, 2.8, -5.2, 0.9); leg(v, 1, 4.4, 5, 5.9, 2.6, 7, -0.3); leg(v, 2, -2.8, 5, -4.8, 4, -6, 2.9); leg(v, 3, 4.4, 5, 6.2, 3.4, 7, 1.7);
    set(v, T0, 5.2, 7.4, 7.9, 8.6); set(v, T0 + 4, 8.3, 12.4, 7.7, 16.2); v[MOUTH] = 1; v[EYES] = 1; v[EARS] = 0.5;
  },
  'kedi.sit'(v, F, exact, wave) {
    const n = exact ? Math.floor(F) & 1 : 0.5 - 0.5 * Math.cos(F * PI); // breathes, nearly asleep
    set(v, 0, 1.85, 2.55, -0.95, 1.2); set(v, 4, 0.1, 6.2, -0.95, 1.06); set(v, 8, HEAD[0], HEAD[1] + 3.6 - n, YAW, 0.04 + 0.05 * n);
    leg(v, 0, -1.4, 4.6, -2.2, 2.5, -2.5, 0.45); leg(v, 1, 1.7, 2.4, 0.4, 1.8, 0, 0.2); leg(v, 2, -0.9, 4.6, -1, 2.5, -1, 0.45); leg(v, 3, 1.9, 2.4, 1.7, 1.7, 1.6, 0.2);
    const t = exact ? 2 * n : 1 + wave; set(v, T0, 4, 1.4, 7.2, 0.9); set(v, T0 + 4, 9.9, 2.4, 10.6 + t * 0.3, 5.4 + t); v[MOUTH] = 0; v[EYES] = 0; v[EARS] = 0;
  },
  'kedi.teker'(v, F, exact, wave) { // F: quarters of a turn of the pedals
    const a = F * PI / 2, c = Math.cos(a) * 1.8, s = Math.sin(a) * 1.8, n = exact ? Math.floor(F) & 1 : 0.5 - 0.5 * Math.cos(F * PI);
    set(v, 0, 4, 11.4, -1.1, 1.02); set(v, 4, 2, 14.6, -1.1, 0.98); set(v, 8, -0.8, 17.4 - n, YAW, 0);
    leg(v, 0, 1.6, 14.2, -2, 12.4, -5.2, 12.5); leg(v, 1, 3.4, 10, 0.7 + c * 0.3, 7.9 + s * 0.35, c - 0.55, 5 + s); leg(v, 2, 1.6, 14.2, -1.6, 12.9, -5, 12.7); leg(v, 3, 3.6, 10, 0.7 - c * 0.3, 7.7 - s * 0.35, -c - 0.55, 5 - s);
    set(v, T0, 6, 11.4, 8.8, 11.9); set(v, T0 + 4, 10.6, 13.8, 11.4, 16.6 + (exact ? n : wave)); v[MOUTH] = 0.8; v[EYES] = 1; v[EARS] = 0.7;
  }
};
const RISE = { 'kedi.jump': 0.5, 'kedi.teker': 0.4 }; // a point of the pixel picture is one unit high, its middle lies half a unit above its number
const CUT = { kedi: 0, 'kedi.sit': 0, 'kedi.jump': 3, 'kedi.teker': 2 }; // for the tools: so many pieces of the tail are a part of the outline, the rest is soft
const AS = { 'kedi.kasket': 'kedi' };

export function* makeCats(kit) {
  const { T } = kit, M = kit.mats, one = new Rig(REST), n = b => one.n(b), wind = new Vector3(0.12, 0.02, 0);
  // ---- one cat
  const E = (x, y, z, a, b, c, bone, o) => Object.assign({ e: [x, y, z, a, b, c], b: n(bone), fur: 0.5, k: 1.3 }, o), L = (a, r, c, q, bone, o) => Object.assign({ c: [a[0], a[1], a[2], r, c[0], c[1], c[2], q], b: n(bone), fur: 0.42, k: 1.2 }, o), F = (x, y, z, a, b, c, o) => E(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z, a, b, c, 'head', o);
  const torso = [E(-1.5, 5.1, 0, 2.6, 2.6, 2.6, 'chest'), E(0.6, 5.05, 0, 2.5, 2.5, 2.55, 'chest'), E(2, 5.05, 0, 2.5, 2.5, 2.6, 'hip'), E(3.35, 5.15, 0, 2.65, 2.7, 2.8, 'hip')];
  for (const [u, l, z] of LEGS) { const h = u[0] === 'h', x = h ? 4 : -2; torso.push(L([x, 4.3, z], h ? 1.75 : 1.35, [x, 2.5, z], 1.2, u), L([x, 2.5, z], 1.2, [x, 0.9, z], 1.1, l), E(x - 0.45, 0.35, z, 1.45, 1.05, 1.2, l, { k: 0.8, fur: 0.25 })); }
  const body = melt(torso, { cell: 1.26, soft: 1, ao: 2.4 }); yield;
  const skull = [F(0, 0.05, 0, 4.35, 3.4, 4.3), F(-1.3, -0.95, 1.7, 2.3, 1.75, 1.9), F(-1.3, -0.95, -1.7, 2.3, 1.75, 1.9), F(-3.55, -1.15, 0.72, 1.15, 0.95, 1.05, { k: 0.8, fur: 0.2 }), F(-3.55, -1.15, -0.72, 1.15, 0.95, 1.05, { k: 0.8, fur: 0.2 })], head = melt(skull, { cell: 1.16, ao: 1.6 }); yield;
  const ears = melt([1, -1].map(s => L([HEAD[0] + 0.2, HEAD[1] + 2.2, HEAD[2] + 2.75 * s], 1.55, [HEAD[0] + 0.35, HEAD[1] + 4.75, HEAD[2] + 3.4 * s], 0.45, s > 0 ? 'earN' : 'earF', { fur: 0.22 })), { cell: 0.85, ao: 1 }), tail = melt([L([4.6, 6.2, 0], 1.05, [8.4, 6.2, 0], 0.95, 't0'), L([8.4, 6.2, 0], 0.95, [11.8, 6.2, 0], 0.9, 't1'), L([11.8, 6.2, 0], 0.9, [14.6, 6.2, 0], 0.95, 't2')], { cell: 1.12, soft: 1.4, ao: 1 }); yield;
  const wool = [[body, 'b'], [head, 'h'], [ears, 'e'], [tail, 't']], shade = wool.flatMap(q => q[0].col), first = join(wool.map(q => q[0]), true), N0 = first.attributes.position.count;
  const furs = COATNAMES.map(k => { const a = new Float32Array(N0 * 3), f = COATS[k].fur; let i = 0; for (const [q, part] of wool) for (let j = 0; j < q.pos.length; j += 3, i += 3) { const c = f(part, q.pos[j], q.pos[j + 1], q.pos[j + 2], [q.nor[j], q.nor[j + 1], q.nor[j + 2]]), s = shade[i]; a[i] = c[0] * s; a[i + 1] = c[1] * s; a[i + 2] = c[2] * s; } return a; }); yield;
  // what shines: eyes, nose, collar with a bell; a cap and a scarf for those who have one
  const SEG = { iris: [8, 5], pupil: [7, 4] }, at = (x, y, z) => [HEAD[0] + x, HEAD[1] + y, HEAD[2] + z], S = (p, size, col, o) => hard(new SphereGeometry(1, (o && o.w) || 8, (o && o.h) || 5), Object.assign({ at: at(...p), size, col, rough: 0.25, b: n('head') }, o)), shine = [], eyes = [];
  for (const s of [1, -1]) {
    const a = 0.5 * s, c = -Math.cos(a), d = Math.sin(a), turn = [0, a, 0], e = (r, y, size, col, o) => S([c * r, y, d * r], size, col, Object.assign({ turn, b: n('eyes'), rough: 0.12 }, o)); eyes.push(shine.length);
    shine.push(e(3.8, 0.3, [0.66, 1.34, 1.2], '#fff', { w: SEG.iris[0], h: SEG.iris[1], glow: 0.25 }), e(4.16, 0.3, [0.42, 1.08, 0.74], '#120a10', { w: SEG.pupil[0], h: SEG.pupil[1] }), hard(new SphereGeometry(0.33, 4, 3), { at: at(c * 4.5, 0.82, d * 4.5 - 0.15), col: '#fff', glow: 1.4, b: n('eyes') }));
    for (let i = -1; i < 2; i++) shine.push(hard(new CylinderGeometry(0.05, 0.11, 3.6, 3, 1, true), { at: at(-3.4, -1.1 + i * 0.35, 3 * s), turn: [s * (PI / 2 + i * 0.16), 0, 0], col: '#fff4e0', rough: 0.4, b: n('head') }));
  }
  shine.push(S([-4.55, -0.62, 0], [0.5, 0.42, 0.62], '#e8607a', { w: 6, h: 4 }), S([-4.1, -2.05, 0], [0.75, 0.95, 0.95], '#7a1526', { b: n('mouth'), w: 7, h: 5 }), hard(new TorusGeometry(2.55, 0.5, 4, 11), { at: at(0.3, -3, 0), turn: [PI / 2, 0.16, 0], col: '#fff', rough: 0.55, b: n('head') }), S([-2.55, -3.35, 0], [0.8, 0.85, 0.8], '#ffcb48', { metal: 0.9, rough: 0.25, w: 7, h: 4 })); const collar = shine.length - 2;
  const CAP = shine.length;
  // the cap of the one who plays leapfrog: yellow, a red button, its peak over the eyes
  const K = (g, o) => shine.push(hard(g, Object.assign({ b: n('cap'), rough: 0.75, rep: 2 }, o))); K(new SphereGeometry(4.35, 12, 5, 0, PI * 2, 0, PI / 2), { at: at(0.1, 1.35, 0), size: [1, 1.24, 1.02], col: '#ffc529', paint: (p, u, c) => { if (((u[0] * 6) % 1) < 0.08) { c[0] *= 0.72; c[1] *= 0.6; } } }); K(new TorusGeometry(4.35, 0.42, 4, 12), { at: at(0.1, 1.5, 0), turn: [PI / 2, 0, 0], col: '#e8930f' }); K(new SphereGeometry(1, 10, 5), { at: at(-4, 1.5, 0), size: [2.5, 0.4, 3], turn: [0, 0, 0.18], col: '#e8930f', rough: 0.5 }); K(new SphereGeometry(0.75, 6, 4), { at: at(0.1, 6.75, 0), col: '#d3182a' });
  // a scarf in the wind of the ride
  const G = '#2f9a56', wave = (b, x0, w0, w1) => sheet(3, 5, (u, v) => [x0 + u * 3.1, 4.6 + (v - 0.5) * mix(w0, w1, u), 2.6 + Math.sin(u * 4 + x0) * 0.35], { colour: (u, v) => v > 0.35 && v < 0.65 ? '#8fd07a' : G, b: n(b), rough: 0.9 }); const SCARF = shine.length; shine.push(hard(new TorusGeometry(2.5, 0.85, 5, 11), { at: at(0.4, -3.1, 0), turn: [PI / 2, 0.12, 0], col: G, rough: 0.9, b: n('s0') }), wave('s0', 1.5, 2, 2.4), wave('s1', 4.4, 2.4, 3)); yield;
  const second = join(shine, true), N1 = second.attributes.position.count, spots = []; { let i = 0; for (const q of shine) { spots.push([i, q.pos.length]); i += q.pos.length; } }
  const glass = COATNAMES.map(k => { const a = second.attributes.color.array.slice(), q = COATS[k], dye = (i, h) => { const c = C(h), [p, l] = spots[i]; for (let j = p; j < p + l; j += 3) { a[j] = c[0]; a[j + 1] = c[1]; a[j + 2] = c[2]; } }; dye(eyes[0], q.eyes[0]); dye(eyes[1], q.eyes[1]); dye(collar, q.collar); return a; });
  // hairs only where the camera can see them: a cat never turns round
  const back = (() => { const c = Math.cos(YAW), s = Math.sin(YAW), a = first.attributes, idx = first.index.array, out = [], nb = body.pos.length / 3, nh = nb + (head.pos.length + ears.pos.length) / 3; for (let i = 0; i < idx.length; i += 3) { let z = 0; for (let j = 0; j < 3; j++) { const v = idx[i + j], x = a.normal.getX(v), q = a.normal.getZ(v); z += v >= nb && v < nh ? -x * s + q * c : q; } if (z / 3 > -0.32) out.push(idx[i], idx[i + 1], idx[i + 2]); } return out; })();

  // ---- the same MOST times
  const many = (g, idx) => { const N = g.attributes.position.count, o = {}; for (const k in g.attributes) { const s = g.attributes[k], a = new s.array.constructor(s.array.length * MOST); for (let i = 0; i < MOST; i++) { a.set(s.array, i * s.array.length); if (k === 'skinIndex') for (let j = i * s.array.length; j < (i + 1) * s.array.length; j++) a[j] += i * BONES; } o[k] = new BufferAttribute(a, s.itemSize); } o.color.setUsage(DynamicDrawUsage); const rows = l => { const a = new (N * MOST > 65535 ? Uint32Array : Uint16Array)(l.length * MOST); for (let i = 0; i < MOST; i++) for (let j = 0; j < l.length; j++) a[i * l.length + j] = l[j] + i * N; return new BufferAttribute(a, 1); }; return { o, index: rows(g.index.array), hair: idx && rows(idx), per: g.index.count, perHair: idx && idx.length }; };
  const A = many(first, back), B = many(second); yield;
  const geo = (o, index, g) => { for (const k in o) g.setAttribute(k, o[k]); g.setIndex(index); return g; }, gBase = geo(A.o, A.index, new BufferGeometry()), gHair = geo(A.o, A.hair, new InstancedBufferGeometry()), gShine = geo(B.o, B.index, new BufferGeometry()); gHair.instanceCount = LAYERS;
  const rigs = [], bones = []; for (let i = 0; i < MOST; i++) { const r = i ? new Rig(REST) : one; rigs.push(r); bones.push(...r.bones); } const skeleton = new Skeleton(bones);
  const base = new SkinnedMesh(gBase, M.plush(T, wind, false)), hair = new SkinnedMesh(gHair, M.plush(T, wind, true)), gloss = new SkinnedMesh(gShine, M.toy(T)), meshes = [base, hair, gloss]; for (const m of [base, hair]) m.material.emissive.set('#54443a'); /* so that one sees them outside the light of the lamp, too */ for (const m of meshes) { m.frustumCulled = false; m.receiveShadow = true; m.castShadow = m === base; kit.group.add(m); m.bind(skeleton, m.matrixWorld); } for (const r of rigs) kit.group.add(r.group); first.dispose(); second.dispose(); yield;

  // of what shines only that is drawn which somebody wears: the list of triangles is written anew when that changes
  const parts3 = [[], [], []]; { const l = second.index.array, a = spots[CAP][0] / 3, b = spots[SCARF][0] / 3; for (let i = 0; i < l.length; i += 3) parts3[l[i] < a ? 0 : l[i] < b ? 1 : 2].push(l[i], l[i + 1], l[i + 2]); }
  const worn = new Int8Array(MOST).fill(-1); let count3 = 0; const dress = () => {
    let same = true; for (const s of slots) { const k = s.seen ? 1 + (s.cap ? 1 : 0) + (s.scarf ? 2 : 0) : 0; if (k !== worn[s.i]) { worn[s.i] = k; same = false; } } if (same) return; const a = B.index.array; count3 = 0;
    for (const s of slots) if (s.seen) for (let g = 0; g < 3; g++) { if (g === 1 && !s.cap || g === 2 && !s.scarf) continue; const l = parts3[g], o = s.i * N1; for (let j = 0; j < l.length; j++) a[count3++] = l[j] + o; }
    B.index.clearUpdateRanges(); B.index.addUpdateRange(0, count3); B.index.needsUpdate = true; };

  const slots = rigs.map((r, i) => ({ i, rig: r, owner: null, storey: 0, seen: false, coat: -1, light: 0, id: '', k: 1, now: new Float32Array(LEN), from: new Float32Array(LEN), tail: 0, cap: false, scarf: false, down: 0 })), want = new Float32Array(LEN); let used = 0;
  // light: 0 = as it is, each step an eighth brighter: for those who are still outside the light of the lamp
  const dyed = (to, at, from, k) => { for (let i = 0; i < from.length; i++) to[at + i] = from[i] * k; };
  const paint = (s, coat, light) => { if (s.coat === coat && s.light === light) return; s.coat = coat; s.light = light; const a = A.o.color, b = B.o.color, k = 1 + light / 8; dyed(a.array, s.i * N0 * 3, furs[coat], k); a.addUpdateRange(s.i * N0 * 3, N0 * 3); a.needsUpdate = true; dyed(b.array, s.i * N1 * 3, glass[coat], k); b.addUpdateRange(s.i * N1 * 3, N1 * 3); b.needsUpdate = true; };
  const show = (s, o, x, y) => {
    const r = s.rig, v = s.now, t = kit.time.value + s.i * 1.7, calm = kit.calm;
    r.hip.position.set(v[0], v[1], 0); r.hip.rotation.z = v[2]; r.hip.scale.setScalar(v[3]); r.chest.position.set(v[4], v[5], 0); r.chest.rotation.z = v[6]; r.chest.scale.setScalar(v[7]);
    r.head.position.set(v[8], v[9] - s.down * 0.8, HEAD[2]); r.head.rotation.set(0, v[10] - s.down * 0.25, v[11] + s.down * 0.45, 'YZX');
    for (let i = 0; i < 4; i++) { const q = LEGS[i], p = L0 + i * 6, z = q[2]; r.span(q[0], v[p], v[p + 1], z, v[p + 2], v[p + 3], z, 1); r.chain(q[1], q[0], v[p + 2], v[p + 3], z, v[p + 4], v[p + 5], z, 1); }
    r.span('t0', v[T0], v[T0 + 1], 0, v[T0 + 2], v[T0 + 3], -0.4, 1); r.chain('t1', 't0', v[T0 + 2], v[T0 + 3], -0.4, v[T0 + 4], v[T0 + 5], -0.2, 1); r.chain('t2', 't1', v[T0 + 4], v[T0 + 5], -0.2, v[T0 + 6], v[T0 + 7], 0.3, 1);
    const oh = o.oh ? 1 : v[MOUTH]; r.mouth.scale.setScalar(Math.max(0.001, oh)); let open = v[EYES]; if (o.oh) open = 1.22; else if (open > 0.9 && !calm && !o.snap && (t * 0.29) % 1 < 0.03) open = 0.12; r.eyes.scale.set(1, Math.max(0.12, open), open > 1 ? 1.12 : 1);
    const flat = v[EARS] + (o.cap ? 1.15 : 0), tw = !calm && (t * 0.23) % 1 < 0.05 ? 0.25 : 0; r.earN.rotation.set(flat * 0.75, 0, -flat * 0.3 + tw); r.earF.rotation.set(-flat * 0.75, 0, -flat * 0.3); const es = o.cap ? 0.62 : 1; r.earN.scale.setScalar(es); r.earF.scale.setScalar(es);
    r.cap.scale.setScalar(o.cap ? 1 : 0.001); const sc = o.scarf; r.s0.scale.setScalar(sc ? 1 : 0.001); r.s1.scale.setScalar(sc ? 1 : 0.001); if (sc) { const X = v[8] + 1.9, Y = v[9] - 3.1, a = calm ? 0.1 : 0.12 + 0.16 * Math.sin(t * 9), b = calm ? 0.05 : 0.05 + 0.3 * Math.sin(t * 9 - 1.1); r.s0.position.set(X, Y, 2.6); r.s0.rotation.z = a; r.s1.position.set(X + 2.9 * Math.cos(a), Y + 2.9 * Math.sin(a), 2.6); r.s1.rotation.z = b; }
    r.group.position.set(x, y, 0); r.group.scale.setScalar(1);
  };
  const api = {
    MOST, meshes, slots, coat: k => COATNAMES.indexOf(k),
    begin() { for (const s of slots) s.seen = false; },
    /* a cat of `owner` (any object), storey 0 = on the rope. o: coat (number), cap, scarf, oh (open mouth), snap (this very picture), tail 0..1 (1 = pulled in),
       down 0..1 (looks down after him), light (whole steps, see paint). frame may be broken: then the walk is smooth */
    put(owner, storey, name, frame, x, y, o) {
      let s = null, free = null; for (const q of slots) { if (q.owner === owner && q.storey === storey) { s = q; break; } if (!free && !q.owner) free = q; } const born = !s; if (born) { if (!free) return false; s = free; s.owner = owner; s.storey = storey; s.k = 1; s.id = ''; s.tail = o.tail || 0; s.down = 0; }
      const id = AS[name] || name, cook = POSE[id]; if (!cook) return false; const dt = kit.dt, wave = kit.calm ? 0 : Math.sin(kit.time.value * 3.1 + s.i * 2.3); s.seen = true; s.cap = !!o.cap; s.scarf = !!o.scarf; paint(s, o.coat || 0, o.light || 0); want.fill(0); cook(want, frame, !!o.snap, wave);
      if (id === 'kedi') { // the tail waves; when he comes over it, it is pulled in
        const want1 = o.tail || 0; s.tail = born || o.snap || kit.cut ? want1 : s.tail + clamp(want1 - s.tail, -dt * 8, dt * 8); const p = 1.5 - 1.5 * Math.cos((kit.calm ? 0 : kit.time.value * 3.14) + s.i * 1.9), i = Math.min(2, Math.floor(p)), k = p - i, u = TAIL[i], w = TAIL[i + 1], q = TAIL[4], e = soft(s.tail); for (let j = 0; j < 6; j++) want[T0 + 2 + j] = want[T0 + (j & 1)] + mix(mix(u[j], w[j], k), q[j], e); }
      if (o.snap || !s.id || kit.snap || kit.cut) { s.now.set(want); s.k = 1; } else { if (id !== s.id) { s.from.set(s.now); s.k = 0; } s.k = Math.min(1, s.k + dt / FADE); if (s.k >= 1) s.now.set(want); else for (let i = 0; i < LEN; i++) s.now[i] = mix(s.from[i], want[i], s.k); } s.id = id;
      s.down += clamp((o.down || 0) - s.down, -dt * 4, dt * 4); show(s, o, x, y + (RISE[id] || 0)); return true;
    },
    // tools: takes off what is soft of the tails
    strip() { for (const s of slots) if (s.seen) for (let i = CUT[s.id]; i < 3; i++) s.rig['t' + i].scale.setScalar(0.001); },
    end() { used = 0; for (const s of slots) { if (!s.seen) { s.owner = null; s.rig.group.scale.setScalar(0); } else used = s.i + 1; } const on = used > 0; for (const m of meshes) m.visible = on; gBase.setDrawRange(0, used * A.per); gHair.setDrawRange(0, used * A.perHair); dress(); gShine.setDrawRange(0, count3); gHair.instanceCount = kit.M.upright ? LAYERS - (used > 9 ? 1 : 0) : used > 11 ? 2 : 3; /* on its side a phone shows twice as many cats and twice as much audience: fewer hairs, and only the light of the hall under them */ base.castShadow = kit.M.upright; base.material.emissiveIntensity = hair.material.emissiveIntensity = kit.M.upright ? 0.2 : 0.4; },
    sleep() { for (const s of slots) { s.owner = null; s.seen = false; } gBase.dispose(); gHair.dispose(); gShine.dispose(); },
    cost: globalThis.__cost = [A.per / 3, A.perHair / 3, B.per / 3]
  };
  return api;
}

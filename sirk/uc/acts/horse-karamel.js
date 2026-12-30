/* Karamel, the horse of the act "horse": velvet coat, woollen mane and tail, saddle cushion, bridle and a plume.
   karamel.pose(name, frame, o) shows him as the rules say. The poses are those of HORSE in js/sprites.js (x forward, there y DOWN, from the
   foot point): l: near hind, far hind, near fore, far fore [knee x, y from the joint, foot x, foot y], dy: height of the body, r f: how much
   lower croup and chest are, n: shift of the head, tail: three points, wind.
   Soles stand at y = 1 here, because the rules put his picture one unit below his hooves. The seat stays where Zıpır's feet are (26.2), whatever the back does. */
import { Group, SkinnedMesh, InstancedMesh, InstancedBufferGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, Matrix4, Color, MathUtils, DynamicDrawUsage, BufferGeometry, Float32BufferAttribute } from '../vendor/three.js';
import { melt, hard, join, hairy, sheet, Rig, lin } from '../sculpt.js';

const { lerp, clamp } = MathUtils, PI = Math.PI, FADE = 0.065, V = (...a) => new Vector3(...a), smooth = k => k * k * (3 - 2 * k);
const STOOD = [[0, 8, 0, 0], [0, 8, 0, 0], [0, 8, 0, 0], [0, 8, 1, 0]];
export const POSES = {
  run: [
    { l: [[4, 5, 9, -6], [6, 5, 12, -5], [5, 6, 0, -7], [8.4, 3.2, 0.9, -9.4]], dy: -3, hip: 1, r: 0.4, f: 0, in: -0.5, n: [0, 0], tail: [[-5, 0], [-9, 2], [-11, 7]], wind: 1 },
    { l: [[4, 7, 9, -2], [2, 8, 5, 0], [8, 3, 7.9, -9.8], [8, 2, 8, -12.4]], dy: -1, hip: 1.2, r: 0.5, f: -0.6, n: [-1, 0], tail: [[-4, 2], [-8, 6], [-10, 11]], wind: 0.6 },
    { l: [[0, 9, 2, 0], [-1, 9, -2, 0], [9, 3, 13, -8.6], [8, 3, 11, -6.8]], dy: 0, hip: 0.9, r: 0.2, f: -0.5, n: [0, 1], tail: [[-5, 2], [-8, 7], [-11, 11]], wind: 1 },
    { l: [[-5, 6, -6.6, -3.6], [-5, 7, -8, 0], [8, 6, 13, -1], [7, 5, 12, -5]], dy: 0, r: 0, f: 0, n: [1, 2], tail: [[-5, -1], [-9, 1], [-12, 0]], wind: 2 },
    { l: [[-5, 4, -6, -10.2], [-5, 5, -7.6, -7.2], [2, 9, 3, 0], [5, 8, 8, 0]], dy: 1, r: -0.6, f: 0.3, n: [2, 3], tail: [[-5, -3], [-9, -3], [-12, 1]], wind: 2 },
    { l: [[-3, 5, -5, -10.4], [-1, 5, -3.4, -9.4], [-3.4, 8, -7, -2], [-1.5, 8.6, -3, 0]], in: 1.7, dy: 0, r: -0.4, f: 0.3, n: [1, 1], tail: [[-5, -2], [-9, -1], [-12, 4]], wind: 2 }],
  jump: [
    { l: [[-1, 6, -4, 0], [1, 6, -2, 0], [8, 1, 5.4, -17.4], [8, 0, 7, -18.4]], dy: -1, hip: 1, r: 3, f: -3, n: [-3, -6], tail: [[-5, 2], [-8, 6], [-11, 8]], wind: 0, eyes: 'wide', nod: 0.12 },
    { l: [[-4, 4, -7, -7], [-3, 4, -8, -9], [9, 0, 5.2, -17.4], [9, -1, 6.6, -18.6]], dy: -1, r: 2, f: -2, n: [-1, -4], tail: [[-5, 0], [-9, 1], [-12, 4]], wind: 1, eyes: 'wide', nod: 0.06 },
    { l: [[3, 3, -3, -14], [4, 3, -2, -15], [9, 1, 5, -14], [9, 0, 7, -15]], dy: -1, hip: 0.9, r: 0, f: 0, n: [1, 0], tail: [[-5, -2], [-9, -1], [-12, 2]], wind: 2, eyes: 'wide' },
    { l: [[0, 2, -6, -15], [1, 2, -5, -16], [9, 3, 13, -10], [8, 3, 12, -12]], dy: -1, r: -2, f: 2, n: [2, 3], tail: [[-4, -4], [-8, -7], [-12, -7]], wind: 3, eyes: 'wide', nod: -0.05 },
    { l: [[-2, 1, -7, -16], [-1, 1, -7, -17], [7, 5.6, 8.6, -2.8], [7.2, 5, 8, -5.8]], dy: 0, r: -3, f: 2, n: [2, 4], tail: [[-4, -5], [-8, -9], [-12, -11]], wind: 3, eyes: 'wide', nod: -0.08 }],
  land: [
    { l: [[0, 0.4, -6, -15.4], [1, 0.4, -5, -16.4], [2, 8, 3, 0], [4, 8, 7, 0]], dy: 1, r: -2, f: 1, n: [2, 4], tail: [[-4, -4], [-8, -7], [-12, -7]], wind: 3, eyes: 'shut', nod: -0.08 },
    { l: [[4, 2, 0, -13], [5, 2, 2, -14], [-3.4, 8, -7, -2], [-1.5, 8.6, -3, 0]], in: 1.7, dy: 0, r: -1, f: 1, n: [1, 2], tail: [[-5, -3], [-9, -3], [-12, 1]], wind: 2 }],
  stand: [{ l: STOOD, n: [0, 0], tail: [[-3, 4], [-4, 9], [-3, 15]] }, { l: STOOD, n: [0, 1], tail: [[-4, 4], [-6, 9], [-7, 14]] }],
  brake: [{ l: [[6, 7, 12, 0], [7, 7, 15, 0], [6, 7, 12, 0], [7, 7, 15, 0]], dy: 2, n: [-4, -2], tail: [[-4, -4], [-5, -9], [-2, -13]], wind: -1, jaw: 0.5, eyes: 'wide', nod: 0.1 }],
  // looks round at whoever fell off. Nobody touches him then: his face may turn to us
  look: [{ l: STOOD, n: [-1, 0], tail: [[-3, 4], [-4, 9], [-3, 15]], yaw: 2.25, ear: 0.4 }, { l: STOOD, n: [-1, 1], tail: [[-4, 3], [-7, 7], [-9, 12]], yaw: 2.4, ear: -0.3, nod: -0.06 }],
  // the bow at the end: one foreleg stretched out, the other folded
  bow: [{ l: [[-1, 8, -2, 0], [-1, 8, -2, 0], [8, 4, 15, 0], [2, 9, -5, -1]], dy: 1.5, r: -1, f: 6.5, n: [3, 9.5], tail: [[-4, 0], [-7, 4], [-8, 10]], eyes: 'shut', nod: -0.45, yaw: 0.5 }]
};
const COAT = '#b9712f', COAT2 = '#c88742', SOCK = '#f7e8c8', MUZZLE = '#eecfa6', HAIR = ['#f3dfb0', '#e6c98c', '#fbeecb', '#d8b673', '#fff6dd', '#efd59b'];
const HIPS = [-13, 19.5], CHEST = [10, 19.5], BELLY = [-2, 18], SEAT = [-2.5, 26.2], NECK = [9, 21], HEAD = [19.5, 35], SOLE = 1, HOOF = [0.4, 2.7], ANKLE = [-0.4, 2.1];
const LEG = [['hN', -13, 4.4, 0], ['hF', -13, -4.4, 3], ['fN', 10, 4.2, 0], ['fF', 10, -4.2, 3]], ROOT = 17.5, KNEE = 8.5, TAIL = [-20.5, 23];
// what belongs to the costume of Zıpır: saddle cloth, its trimming and mark, plume, bridle
const ROBE = {
  klasik: ['#c4142c', '#ffc24a', 'star', '#d8162c', '#b3122a'], kaptan: ['#1d3f94', '#ffc24a', 'line', '#f6f0e2', '#1d3f94'], asci: ['#fff4e2', '#d3182a', 'check', '#fffaf0', '#d3182a'], kovboy: ['#8a5226', '#e0b060', 'zig', '#c4452a', '#7a3f1c'],
  tavuk: ['#ffd24a', '#fff8ea', 'dot', '#ffd22e', '#e0761a'], sihirbaz: ['#2450b8', '#ffd24a', 'star', '#8c2a78', '#5a2f9a'], astronot: ['#d9d6e2', '#f0701e', 'line', '#f0701e', '#8a8794'], yildiz: ['#8c2f8a', '#ffd24a', 'dot', '#e86ab0', '#8c2f8a']
};

// ---- a pose as a row of numbers
const LEN = 66, L0 = 20, T0 = 48, WIND = 56, YAW = 57, EAR = 58, OX = 60, OY = 61, flat = new Map(), LID = { open: -0.55, shut: 1, wide: -1.1 };
const cook = (name, frame) => {
  const list = POSES[name]; if (!list) return null; const f = ((frame % list.length) + list.length) % list.length, id = name + f; let c = flat.get(id); if (c) return c;
  const q = list[f], v = new Float32Array(LEN), up = -(q.dy || 0), r = -(q.r || 0), h = -(q.f || 0), n = q.n || [0, 0], at = x => r + (h - r) * (x + 13) / 23, tilt = Math.atan2(h - r, 23);
  v[0] = HIPS[0]; v[1] = HIPS[1] + up + r + (q.hip || 0); v[2] = tilt * 0.8; v[3] = CHEST[0] - (q.in || 0); v[4] = CHEST[1] + up + h; v[5] = tilt * 0.8;
  // the back below the saddle keeps its height: there he stands. Only the belly goes up and down with the rest
  const mid = at(-2.5), low = 11 + up + mid * 0.6, seat = SEAT[1] + clamp(up, -0.2, 3) * 0.3 + (name === 'bow' ? up + mid : 0), top = seat - 2.7; v[6] = BELLY[0]; v[7] = (low + top) / 2; v[8] = tilt; v[9] = (top - low) / 14; v[10] = seat;
  v[11] = HEAD[0] + n[0]; v[12] = HEAD[1] + up - n[1]; v[13] = q.nod || 0; v[14] = q.jaw || 0; v[15] = LID[q.eyes || 'open']; v[16] = q.eyes === 'wide' ? 1.1 : 1;
  q.l.forEach((l, j) => { const x = LEG[j][1] + LEG[j][3], a = at(LEG[j][1]), i = L0 + j * 7, kx = x + l[0], ky = 16.5 + up - l[1] + a, free = clamp(-l[3] / 6, 0, 1); let hx = x + l[2] + HOOF[0], hy = -l[3] + HOOF[1] - (l[2] < l[0] && l[3] < -13 && j > 1 ? 1 : 0); const turn = free * clamp(Math.atan2(hx - kx, ky - hy), -2, 0.9) * 0.85, s = Math.sin(turn), k = Math.cos(turn), ux = hx + ANKLE[0] * k - ANKLE[1] * s - kx, uy = hy + ANKLE[0] * s + ANKLE[1] * k - ky, d = Math.hypot(ux, uy), m = Math.hypot(hx - kx, hy - ky), miss = Math.max(0, 3.6 - d) / m * smooth(clamp(-l[3] / 9, 0, 1)); // a folded leg keeps its length: the hoof goes back under the belly
    v[i] = x - LEG[j][3] * 0.6 - (j > 1 && q.in || 0); /* in: legs gathered under him, the breast goes back */ const lift = j > 1 ? clamp((-l[3] - 5) / 6, 0, 1) : 0; v[i + 1] = ROOT + up + a + 1.3 * lift; v[i + 2] = kx; v[i + 3] = ky + 0.7 * lift; /* a leg that is drawn up takes the chest with it */ v[i + 4] = hx + (hx - kx) * miss; v[i + 5] = hy + (hy - ky) * miss; v[i + 6] = turn; });
  const T = q.tail; v[T0] = TAIL[0]; v[T0 + 1] = TAIL[1] + up + r; for (let i = 0; i < 3; i++) { v[T0 + 2 + i * 2] = T[i][0]; v[T0 + 3 + i * 2] = -T[i][1]; }
  v[WIND] = q.wind || 0; v[YAW] = q.yaw === undefined ? 0.3 : q.yaw; v[EAR] = q.ear || 0; c = { id, v }; flat.set(id, c); return c;
};

export function* makeKaramel(kit) {
  const T = kit.T, M = kit.mats, wind = V(), group = new Group(); group.visible = false;
  const R = { hips: [...HIPS, 0], belly: [...BELLY, 0], chest: [...CHEST, 0], seat: [...SEAT, 0], neck: [...NECK, 0, 0, HEAD[0] - 0.5, HEAD[1] - 0.5, 0], head: [...HEAD, 0], jaw: [22.6, 31.4, 0, 'head'], plume: [18.6, 41.2, 0, 'head'] };
  for (const s of [1, -1]) { const q = s > 0 ? 'N' : 'F'; R['eye' + q] = [22.7, 35.9, 2.75 * s, 'head']; R['lid' + q] = [22.7, 35.9, 2.75 * s, 'head']; R['ear' + q] = [19.2, 39.6, 2.6 * s, 'head']; }
  for (const [q, x, z] of LEG) { R[q + 'u'] = [x, ROOT, z, 0, x, KNEE, z]; R[q + 'l'] = [x, KNEE, z, 0, x, HOOF[1] + ANKLE[1], z]; R[q + 'p'] = [x + HOOF[0], HOOF[1], z]; } R.dock = [...TAIL, 0];
  const rig = new Rig(R), n = k => rig.n(k); group.add(rig.group);

  // ---- body: one piece of velvet
  const E = (x, y, z, a, b, c, bone, o) => Object.assign({ e: [x, y, z, a, b, c], b: n(bone), col: COAT, k: 4, fur: 0.5 }, o), C = (a, r, b, q, bone, o) => Object.assign({ c: [...a, r, ...b, q], b: n(bone), col: COAT, k: 3, fur: 0.5 }, o);
  const parts = [E(-13.2, 19.8, 0, 8.6, 8.9, 7.4, 'hips'), E(-17.2, 19.6, 0, 4.9, 6.4, 6, 'hips'), E(-2, 18, 0, 13.6, 7, 7.3, 'belly', { k: 5 }), E(10, 19.3, 0, 8.2, 8.4, 7, 'chest', { k: 5 }), E(13.2, 18, 0, 5, 6.2, 5.6, 'chest'), E(4.6, 22.6, 0, 5, 4, 3.6, 'chest'), C([8.6, 20.6, 0], 6.9, [18.6, 34, 0], 4.5, 'neck', { k: 4 })];
  LEG.forEach(([q, x, z], j) => { const hind = j < 2; parts.push(hind ? E(x + 0.4, 17, z, 6.2, 7.6, 3.7, 'hips', { k: 3 }) : E(x - 0.4, 17, z, 5, 6.8, 3.2, 'chest', { k: 3 }), C([x, ROOT, z], hind ? 4.5 : 4, [x, KNEE, z], 2.75, q + 'u'), C([x, KNEE, z], 2.75, [x, 4.9, z], 2, q + 'l', { k: 2 }), hind ? E(x - 1.5, KNEE + 0.6, z, 1.7, 2.2, 1.7, q + 'u', { k: 2 }) : E(x + 0.8, KNEE, z, 2.1, 2.3, 2.3, q + 'u', { k: 1.5 }), E(x, 5.3, z, 2.35, 2.2, 2.35, q + 'l', { col: SOCK, k: 1, fur: 0.7 }), E(x + 0.2, 4.1, z, 2.75, 1.5, 2.75, q + 'p', { col: SOCK, k: 1, fur: 1 })); });
  const spot = (x, y, z) => Math.sin(x * 1.1 + 2 * Math.sin(y * 0.55)) * Math.sin(y * 1.2 + 1.7 * Math.sin(z * 0.6 + x * 0.3)) * Math.sin(z * 0.9 + x * 0.4), pale = lin('#e2ae6c'), dark = lin('#7d4319');
  const body = melt(parts, { cell: 1.5, soft: 3.4, blend: 0.9, ao: 6, paint: (x, y, z, N, c, l) => { const leg = y < 9.5; if (!leg) { const under = clamp(-N[1] * 1.4 - 0.15, 0, 1) * 0.7, back = clamp(N[1] * 1.5 - 0.5, 0, 1) * 0.45, d = clamp((spot(x, y, z) - 0.12) * 5, 0, 1) * clamp(1 - Math.hypot(x + 14, y - 21) / 9, 0, 0.55); for (let i = 0; i < 3; i++) { c[i] = lerp(c[i], pale[i], under); c[i] = lerp(c[i], dark[i], back * 0.6); c[i] = lerp(c[i], pale[i], d); } } return l; } }); yield;

  // ---- head
  const hb = n('head'), F = (x, y, z, a, b, c, o) => E(x, y, z, a, b, c, 'head', Object.assign({ fur: 0.35, k: 2.2 }, o)), P = [F(20.4, 36.6, 0, 4.7, 4.7, 4), { c: [21.6, 35.4, 0, 3.7, 26.6, 30.4, 0, 2.9], b: hb, col: COAT, k: 2.4, fur: 0.35 }, F(27.3, 29.9, 0, 3.3, 3.5, 3.25, { col: MUZZLE, fur: 0.25, k: 1.6 }), F(26, 28.6, 0, 3, 2, 2.8, { col: MUZZLE, fur: 0.25 })];
  for (const s of [1, -1]) P.push(F(20.2, 33.6, 1.7 * s, 4, 4.4, 2.6), F(29, 30.9, 1.75 * s, 1.35, 1.3, 1.1, { col: MUZZLE, fur: 0.2, k: 0.9 }), F(22.6, 38, 2.5 * s, 2.2, 1.1, 1.5, { k: 1.2 }), Object.assign(F(23.3, 35.9, 3.6 * s, 2, 1.9, 1.7), { cut: true, k: 0.8 }));
  const skull = melt(P, { cell: 1.05, soft: 1, blend: 0.6, ao: 2.6, paint: (x, y, z, N, c, l) => {
    const along = (x - 21) * 0.69 - (y - 38) * 0.72, front = N[0] * 0.72 + N[1] * 0.69; if (front > 0.35 && along > -1 && along < 9 && Math.abs(z) < 1.5 - Math.abs(along - 2.5) * 0.09) { const w = lin(SOCK), k = clamp((front - 0.35) * 5, 0, 1); for (let i = 0; i < 3; i++) c[i] = lerp(c[i], w[i], k); }
    if (Math.hypot((x - 29.9) * 1.1, y - 31, (Math.abs(z) - 2.1) * 1.1) < 0.95) { c[0] *= 0.22; c[1] *= 0.13; c[2] *= 0.12; } return l; } }); yield;
  const jaw = melt([F(25.6, 27.7, 0, 2.7, 1.35, 2.3, { col: MUZZLE, fur: 0.25, b: n('jaw') }), F(23.2, 29.6, 0, 2.4, 1.5, 2, { b: n('jaw') })], { cell: 1.05, ao: 1 }), ears = [];
  for (const s of [1, -1]) { const b = n('ear' + (s > 0 ? 'N' : 'F')); ears.push(melt([{ c: [19.2, 39.4, 2.6 * s, 1.5, 19.4, 41.6, 3 * s, 1.35], b, col: COAT, k: 1, fur: 0.35 }, { c: [19.4, 41.6, 3 * s, 1.35, 20, 44.6, 3 * s, 0.35], b, col: COAT, k: 1, fur: 0.35 }, { e: [20.2, 41.4, 3.6 * s, 0.75, 2, 0.8], b, col: '#e8a88a', k: 0.3, fur: 0.3 }], { cell: 0.95, ao: 1 })); } yield;
  const dock = melt([C([-19, 23, 0], 2.4, [-22.6, 22.6, 0], 1.9, 'dock', { fur: 0.4 })], { cell: 1.3, ao: 1 });
  // the plume: three ostrich feathers in one cup
  const feather = melt([C([18.2, 41.6, 0], 1.35, [17.8, 44.6, 0], 1.8, 'plume', { col: '#ffffff', fur: 1.1, k: 1 }), C([17.9, 44.6, 0], 1.7, [16.1, 48, 0], 2.1, 'plume', { col: '#ffffff', fur: 1.3, k: 1 }), E(15.4, 48.4, 0, 1.9, 1.5, 1.7, 'plume', { col: '#ffffff', fur: 1.4, k: 1 }), C([18.4, 42, 0.8], 0.9, [17.8, 46, 2], 1.3, 'plume', { col: '#ffffff', fur: 1.2, k: 0.8 }), C([18.4, 42, -0.8], 0.9, [17.8, 46, -2], 1.3, 'plume', { col: '#ffffff', fur: 1.2, k: 0.8 })], { cell: 1, ao: 1.4 }); yield;

  // ---- saddle cloth on the true surface of the back, cushion on it
  const skinAt = (x, a, y0, field, off, from) => { const c = Math.cos(a), s = Math.sin(a); let r = from || 4; for (let i = 0; i < 26; i++) { const d = field(x, y0 + c * r, s * r); if (d > off) break; r += Math.max(0.12, off + 0.05 - d) * 0.8; } return r; };
  const RUG = [-10.6, 4.8, 1.62], cloth = (u, v) => { const x = lerp(RUG[0], RUG[1], u), a = lerp(-RUG[2], RUG[2], v), r = skinAt(x, a, 17.6, body.field, 0.55) + Math.sin(u * 21) * 0.22 * Math.pow(Math.abs(v - 0.5) * 2, 3); return [x, 17.6 + Math.cos(a) * r, Math.sin(a) * r]; };
  const NU = 26, NV = 44, rug = sheet(NU, NV, cloth, { fur: 0.12, share: (x, y, z) => { const w = clamp((y - 19.5) / 3.5, 0, 1) * smooth(clamp((x + 9.6) / 3.6, 0, 1)), l = body.share(x, y, z).slice(0, 3); let k = 0; for (const t of l) k += t[1]; return [...l.map(t => [t[0], t[1] / k * (1 - w)]), [n('seat'), w]]; } /* its top lies under the saddle and goes with it */, flip: true, col: '#fff', shade: (u, v) => 1 - 0.28 * Math.pow(Math.abs(v - 0.5) * 2, 4) }); yield;
  const hide = { b: n('seat'), col: '#7a3a18', fur: 0 }, pad = melt([E(-2.7, 24.5, 0, 7.6, 1.95, 5.6, 'seat', { ...hide, k: 1.6 }), { c: [-9.4, 26.2, -3.2, 1.75, -9.4, 26.2, 3.2, 1.75], ...hide, k: 2.4 }, { c: [4.4, 26.3, -2.8, 1.6, 4.4, 26.3, 2.8, 1.6], ...hide, k: 2 }], { cell: 1.05, ao: 2.5, rough: 0.42, paint: (x, y, z, N, c) => { const w = 0.92 + 0.16 * Math.sin(x * 1.9) * Math.sin(z * 2.1); c[0] *= w; c[1] *= w; c[2] *= w; return 0; } }); for (let i = 0; i < pad.pos.length / 3; i++) { const x = pad.pos[i * 3], w = 1 - smooth(clamp((x + 9) / 3.4, 0, 1)); if (w > 0) { const l = body.share(x - 2, 26.5, pad.pos[i * 3 + 2]).filter(t => t[0] !== n('belly')).slice(0, 3); let k = 0; for (const t of l) k += t[1]; for (let j = 0; j < l.length; j++) { pad.si[i * 4 + j] = l[j][0]; pad.sw[i * 4 + j] = l[j][1] / k * w; } pad.si[i * 4 + 3] = n('seat'); pad.sw[i * 4 + 3] = 1 - w; } } /* the cantle rises with the croup */ yield;

  // ---- what shines
  const gl = [], on = (geo, bone, o) => gl.push(hard(geo, Object.assign({ b: n(bone) }, o))), bind = (q, w) => { for (let i = 0; i < q.pos.length / 3; i++) for (let j = 0; j < 4; j++) { q.si[i * 4 + j] = w[j][0]; q.sw[i * 4 + j] = w[j][1]; } return q; }, GOLDEN = { col: '#ffbf45', rough: 0.28, metal: 1 };
  for (const [q, x, z] of LEG) { on(new LatheGeometry([[0.02, 0], [2.9, 0.05], [2.75, 1.3], [2.3, 2.7], [0.02, 2.8]].map(p => new Vector2(...p)), 18), q + 'p', { at: [x + HOOF[0] + 0.1, SOLE, z], size: [1.06, 1, 0.98], col: '#4b2c22', rough: 0.3, paint: (p, u, c) => { const w = 0.85 + 0.2 * Math.sin(p[1] * 9); c[0] *= w; c[1] *= w; c[2] *= w; } }); on(new TorusGeometry(2.7, 0.3, 5, 18), q + 'p', { at: [x + HOOF[0] + 0.1, SOLE + 0.3, z], turn: [PI / 2, 0, 0], size: [1.06, 1, 1], ...GOLDEN }); }
  for (const s of [1, -1]) {
    const q = s > 0 ? 'N' : 'F', at = [22.7, 35.9, 2.75 * s], ring = [0, 0.3, 0.62, 0.63, 0.8, 1.02, 1.03, 1.2, 1.6, 2.1, 2.7, PI]; // eyes look along +x here, their bones turn them to the side
    on(new LatheGeometry(ring.map(a => new Vector2(Math.max(0.001, Math.sin(a) * 2.05), Math.cos(a) * 2.05)).reverse(), 18), 'eye' + q, { at, turn: [0, 0, -PI / 2], col: '#fff3dc', rough: -0.06, rep: 0.001, paint: (p, u, c) => { const a = Math.acos(clamp(p[1] / 2.05, -1, 1)); if (a < 0.625) c[0] = c[1] = c[2] = 0.006; else if (a < 1.025) { const k = (a - 0.62) / 0.4; c[0] = 0.32 - 0.2 * k; c[1] = 0.11 - 0.07 * k; c[2] = 0.03; } else if (a < 1.21) { c[0] = 0.03; c[1] = 0.012; c[2] = 0.008; } } });
    on(new SphereGeometry(0.46, 8, 6), 'eye' + q, { at: [22.7 + 1.62, 35.9 + 0.95, 2.75 * s + 0.5], col: '#ffffff', rough: -0.3, glow: 1.2 }); on(new SphereGeometry(0.22, 6, 4), 'eye' + q, { at: [22.7 + 1.85, 35.9 - 0.65, 2.75 * s - 0.5], col: '#ffffff', rough: -0.3, glow: 0.7 });
    on(new SphereGeometry(2.32, 14, 6, 0, PI * 2, 0, PI * 0.5), 'lid' + q, { at, col: '#a35f26', rough: 1, glow: 0.12 }); on(new TorusGeometry(2.28, 0.26, 5, 16), 'lid' + q, { at, turn: [PI / 2, 0, 0], col: '#3a1b10', rough: 0.9 }); for (const w of [-0.75, -0.25, 0.25]) on(new CylinderGeometry(0.03, 0.17, 1.5, 4), 'lid' + q, { at: [22.7 + Math.cos(w) * 2.8, 36.2, 2.75 * s + Math.sin(w) * 2.8 * s], turn: [0, -w * s, -PI / 2 + 0.5], col: '#2a130c', rough: 0.9 });
  } yield;
  const line = (pts, r, col, bone, o) => gl.push(hard(new TubeGeometry(new CatmullRomCurve3(pts.map(p => V(...p))), 16, r, 6), Object.assign({ col, b: n(bone), rough: 0.55 }, o)));
  line([[24.6, 28.9, 2.75], [26.8, 28.35, 2.75], [28.9, 28.5, 1.9], [30, 28.7, 0], [28.9, 28.5, -1.9], [26.8, 28.35, -2.75], [24.6, 28.9, -2.75]], 0.2, '#6a3422', 'head'); on(new SphereGeometry(1, 14, 8), 'head', { at: [26, 28.5, 0], size: [3, 1, 2.2], col: '#6d1019', rough: 0.5 }); on(new SphereGeometry(1, 12, 7), 'jaw', { at: [26, 28.3, 0], size: [2.4, 0.6, 1.6], col: '#f0677a', rough: 0.35 });
  // bridle: straps on the true surface of the head, rings of brass. The straps carry the colour of the costume
  const strapAt = []; const strap = (centre, e1, axis, wide, field, a0, a1, bone, off) => sheet(26, 2, (u, v) => { const a = lerp(a0, a1, u), c = Math.cos(a), s = Math.sin(a), k = (v - 0.5) * wide; let r = 1.4; const X = q => [centre[0] + e1[0] * c * q + axis[0] * k, centre[1] + e1[1] * c * q + axis[1] * k, s * q]; for (let i = 0; i < 26; i++) { const p = X(r), d = field(...p); if (d > off) break; r += Math.max(0.08, off + 0.05 - d) * 0.8; } return X(r); }, { b: n(bone), col: '#ffffff', rough: 0.45, flip: false, fur: 0 });
  const nose = [0.72, -0.69], over = [0.69, 0.72]; strapAt.push(strap([24.3, 32.6], over, nose, 1.1, skull.field, 0, PI * 2, 'head', 0.42), strap([21.8, 35.2], [0.5, 0.86], [0.86, -0.5], 1, skull.field, -1.25, 1.25, 'head', 0.5), strap([20.6, 35.4], [-0.45, 0.9], [0.9, 0.45], 1, skull.field, -PI, PI, 'head', 0.45)); yield;
  for (const s of [1, -1]) { on(new TorusGeometry(1.05, 0.28, 6, 16), 'head', { at: [24.7, 29.9, 3.35 * s], turn: [0, 0.15 * s, 0], ...GOLDEN }); on(new SphereGeometry(0.75, 10, 8), 'head', { at: [21.3, 37.7, 4.15 * s], size: [1, 1, 0.5], ...GOLDEN }); }
  on(new CylinderGeometry(1.3, 0.9, 1.6, 14), 'head', { at: [18.6, 41.3, 0], turn: [0, 0, 0.15], ...GOLDEN }); on(new SphereGeometry(1.05, 12, 8), 'plume', { at: [18.55, 42.2, 0], ...GOLDEN });
  // gold on the saddle: piping round the cushion, handle, buttons
  const pipe = (pts, r, o) => gl.push(hard(new TubeGeometry(new CatmullRomCurve3(pts.map(p => V(...p)), true), 44, r, 5), Object.assign({ b: n('seat'), ...GOLDEN }, o))); pipe([[-10.6, 25.4, 4.2], [-6, 23.9, 5.9], [-1, 23.7, 6.1], [3.8, 24.2, 4.3], [5.6, 24.8, 1.8], [5.6, 24.8, -1.8], [3.8, 24.2, -4.3], [-1, 23.7, -6.1], [-6, 23.9, -5.9], [-10.6, 25.4, -4.2], [-11.3, 26, 0]], 0.36); for (const z of [-3.2, 0, 3.2]) gl.push(bind(hard(new SphereGeometry(0.62, 8, 6), { at: [-11, 26.8, z], ...GOLDEN }), body.share(-13, 26.5, z))); for (const s of [1, -1]) { on(new TorusGeometry(0.95, 0.26, 6, 14), 'seat', { at: [2.6, 23, 6.3 * s], ...GOLDEN }); }
  // his sign on both sides: a star of brass
  for (const s of [1, -1]) { const v0 = s > 0 ? 0.835 : 0.165, c = cloth(0.5, v0), a = V(...cloth(0.7, v0)).sub(V(...cloth(0.3, v0))).normalize(), b = V(...cloth(0.5, v0 - 0.06 * s)).sub(V(...cloth(0.5, v0 + 0.06 * s))).normalize(), nn = V().crossVectors(a, b).multiplyScalar(s), pos = [], put = (x, y, z) => { const p = V(...c).addScaledVector(a, x).addScaledVector(b, y).addScaledVector(nn, z); pos.push(p.x, p.y, p.z); }; for (let i = 0; i < 10; i++) { const p = [i, i + 1].map(k => { const A = PI / 2 - k * PI / 5 * s, R = k % 2 ? 1.45 : 3.3; return [Math.cos(A) * R, Math.sin(A) * R]; }); put(0, 0, 0.95); if (s > 0) { put(...p[1], 0.15); put(...p[0], 0.15); } else { put(...p[1], 0.15); put(...p[0], 0.15); } } const G = new BufferGeometry(); G.setAttribute('position', new Float32BufferAttribute(pos, 3)); G.computeVertexNormals(); gl.push(bind(hard(G, { col: '#ffc24a', rough: 0.36, metal: 0.75, glow: 0.22 }), body.share(...c))); }
  // fringe of the cloth: little tassels along both lower edges, each bound like the cloth above it
  for (const v of [0.004, 0.996]) for (let i = 0; i < 13; i++) { const p = cloth((i + 0.5) / 13, v), s = v < 0.5 ? -1 : 1; gl.push(bind(hard(new CylinderGeometry(0.28, 0.62, 1.7, 6), { at: [p[0], p[1] - 0.75, p[2] + 0.12 * s], col: '#ffbf45', rough: 0.55, metal: 0.5 }), body.share(...p)), bind(hard(new SphereGeometry(0.5, 6, 4), { at: [p[0], p[1] + 0.1, p[2] + 0.15 * s], ...GOLDEN }), body.share(...p))); } yield;
  // side reins: from the bit to the saddle, they give with neck and head
  const out = (x, y, off, from) => { let z = from || 2; for (let i = 0; i < 40 && body.field(x, y, z) < off; i++) z += 0.3; return z; };
  for (const s of [1, -1]) { const w = u => { const k = smooth(clamp(u * 1.15 - 0.05, 0, 1)); return [[n('head'), 1 - k], [n('chest'), k], [0, 0], [0, 0]]; }, q = hard(new TubeGeometry(new CatmullRomCurve3([[24.4, 29.2, 3.6], [19.5, 26.8, Math.max(4.6, out(19.5, 26.8, 0.8))], [14, 24.8, out(14, 24.8, 0.9)], [8, 23.8, out(8, 23.8, 0.8)], [2.8, 23, 6.5]].map(p => V(p[0], p[1], p[2] * s))), 24, 0.32, 5), { col: '#ffffff', rough: 0.5 }), k = 6; for (let i = 0; i < q.pos.length / 3; i++) { const l = w(Math.floor(i / k) / 24); for (let j = 0; j < 4; j++) { q.si[i * 4 + j] = l[j][0]; q.sw[i * 4 + j] = l[j][1]; } } strapAt.push(q); } yield;
  // a strap round the breast with little bells
  const breast = (a, w) => { const c = Math.cos(a), e = Math.sin(a), y = 21.6 - 5.2 * Math.pow(Math.max(0, c), 1.5) + w; let r = 5; for (let i = 0; i < 40; i++) { const d = body.field(5 + c * r, y, e * r); if (d > 0.5) break; r += Math.max(0.1, 0.55 - d) * 0.8; } return [5 + c * r, y, e * r]; };
  strapAt.push(sheet(36, 2, (u, v) => breast(lerp(-1.75, 1.75, u), (v - 0.5) * 1.7), { share: body.share, col: '#ffffff', rough: 0.45, flip: true, fur: 0 })); for (let i = 0; i < 9; i++) { if (i === 4) continue; const p = breast(lerp(-1.4, 1.4, i / 8), -0.6), q = breast(lerp(-1.4, 1.4, i / 8), 0); gl.push(bind(hard(new SphereGeometry(0.95, 10, 8), { at: [p[0] * 1.012, p[1] - 0.5, p[2] * 1.04], ...GOLDEN, paint: (P, u, c) => { if (Math.abs(P[1] + 0.25) < 0.16) { c[0] *= 0.3; c[1] *= 0.22; c[2] *= 0.2; } } }), body.share(...q))); } yield;

  // ---- the hair: one lock of wool, many times. Each knows where it grows and which way it falls
  const lockForm = () => { const c = new CatmullRomCurve3([[0, 0, 0], [0, 0.26, 0.1], [0, 0.55, 0.09], [0, 0.8, -0.02], [0, 1, 0.05]].map(p => V(...p))), g = new TubeGeometry(c, 6, 1, 5), p = g.attributes.position, m = g.attributes.normal, u = g.attributes.uv, v = V(), q = V(); for (let i = 0; i < p.count; i++) { const t = u.getX(i); c.getPointAt(t, q); const r = 0.115 * Math.pow(Math.sin(PI * clamp(0.2 + t * 0.8, 0, 1)), 0.6) + 0.004; v.fromBufferAttribute(m, i); p.setXYZ(i, q.x + v.x * r, q.y + v.y * r, q.z + v.z * r); u.setXY(i, u.getY(i), t * 3.2); } return g; };
  const LOCKS = []; let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, neckN = n('neck'), headN = hb;
  const NB = V(-0.801, 0.598, 0), n1 = V(), d1 = V(); for (let i = 0; i < 19; i++) for (let j = 0; j < (i < 2 ? 3 : 5); j++) { const u = (i + (j % 2) * 0.5 + (rnd() - 0.5) * 0.4) / 17, f = [-0.55, -0.05, 0.3, 0.62, 0.95][j] + (rnd() - 0.5) * 0.12, r = lerp(6.9, 4.5, u) + 0.1; // round the crest: most of them fall on the near side and lie on the neck
    n1.copy(NB).multiplyScalar(Math.cos(f)); n1.z = Math.sin(f); const at = V(8.6 + 10 * u, 20.6 + 13.4 * u, 0).addScaledVector(n1, r); d1.set(-0.42 - rnd() * 0.25, -0.85, (f > -0.2 ? 0.55 : -0.7) + (rnd() - 0.5) * 0.2); const k = d1.dot(n1); d1.addScaledVector(n1, 0.2 - k).normalize();
    LOCKS.push({ b: neckN, at, hang: d1.clone(), blow: V(-1, -0.13 + 0.36 * u + 0.38 * Math.max(0, u - 0.78) / 0.22 + (rnd() - 0.5) * 0.24 - Math.max(0, f) * 0.2, f * 0.45 + (rnd() - 0.5) * 0.2).normalize(), l: (6.4 + rnd() * 2 + (j > 2 ? 0.8 : 0)) * lerp(0.55, 1.12, Math.min(1, u * 1.15)) * (1 - 0.14 * smooth(clamp((u - 0.5) * 4, 0, 1))), w: 1.35 + rnd() * 0.45, ph: u * 5 + j, col: HAIR[Math.floor(rnd() * 6)] }); }
  for (let i = 0; i < 13; i++) { const z = (i - 6) / 6, a = rnd(), low = i % 3, at = V(20 + low * 0.9, 38, z * 2.4), f = (x, y, z) => skull.field(x, y, z); for (let k = 0; k < 40 && f(at.x, at.y, at.z) < 0.1; k++) at.y += 0.15; const e = 0.1; // forelock: lies on the brow, between the ears
    n1.set(f(at.x + e, at.y, at.z) - f(at.x - e, at.y, at.z), f(at.x, at.y + e, at.z) - f(at.x, at.y - e, at.z), f(at.x, at.y, at.z + e) - f(at.x, at.y, at.z - e)).normalize(); d1.set(0.9 - a * 0.4, -0.5 - a * 0.4, z * 0.9 + (rnd() - 0.5) * 0.3); d1.addScaledVector(n1, -0.3 - d1.dot(n1)).normalize(); LOCKS.push({ b: headN, at, hang: d1.clone(), blow: V(0.6, 0.45, z * 0.5).normalize(), l: 4.2 + rnd() * 2, w: 1.8, ph: i, stiff: 0.35, col: HAIR[Math.floor(rnd() * 6)] }); }
  const TAILS = 34; for (let i = 0; i < TAILS; i++) { const u = i / TAILS * 0.6, a = i * 2.39996; LOCKS.push({ tail: true, u, a, r: 1.1 + 1.2 * Math.sin(Math.min(1, u * 2) * PI / 2), l: Math.min(6.6, (0.82 - u) * 13) + rnd() * 1.1, w: 1.5 + rnd() * 0.5, ph: a, col: HAIR[Math.floor(rnd() * 6)] }); }
  const wool = new InstancedMesh(lockForm(), M.wool(T, wind), LOCKS.length), cc = new Color(); wool.instanceMatrix.setUsage(DynamicDrawUsage); LOCKS.forEach((l, i) => wool.setColorAt(i, cc.set(l.col))); wool.frustumCulled = false; wool.receiveShadow = true; group.add(wool); yield;

  // ---- meshes. What changes its colour with the costume is written into the same geometry again
  const softs = [body, skull, jaw, ...ears, dock, feather, rug], g = join(softs, true); yield; const S = new InstancedBufferGeometry(); S.setIndex(hairy(g, 0.2)); for (const k in g.attributes) S.setAttribute(k, g.attributes[k]); S.instanceCount = 4; yield; const hards = [...gl, pad, ...strapAt], h = join(hards, true);
  const from = (list, q) => { let i = 0; for (const p of list) { if (p === q) return i; i += p.pos.length / 3; } return -1; }, MARK = { star: () => false, line: (u, v) => Math.abs(Math.abs(v - 0.5) - 0.27) < 0.018, check: (u, v) => (Math.floor(u * 8) + Math.floor(v * 14)) % 2 === 0, zig: (u, v) => Math.abs((v * 26 + Math.abs(((u * 5) % 1) - 0.5) * 3) % 8 - 4) < 0.8, dot: (u, v) => Math.hypot((u * 4) % 1 - 0.5, (v * 7) % 1 - 0.5) < 0.24 };
  const base = new SkinnedMesh(g, M.plush(T, wind, false)), hair = new SkinnedMesh(S, M.plush(T, wind, true)), gloss = new SkinnedMesh(h, M.toy(T)) /* its own material: one shared with things makes three.js think again in every picture */; let worn = null; const k3 = new Color();
  const dye = (geo, list, q, f) => { const a = geo.attributes.color, o = from(list, q); for (let i = 0; i < q.pos.length / 3; i++) { k3.set(f(i)); a.setXYZ(o + i, q.col[i * 3] * k3.r, q.col[i * 3 + 1] * k3.g, q.col[i * 3 + 2] * k3.b); } a.needsUpdate = true; };
  const wear = id => { if (!ROBE[id]) id = 'klasik'; if (id === worn) return; worn = id; const W = ROBE[id], mark = MARK[W[2]]; dye(g, softs, rug, i => { const u = (i % (NU + 1)) / NU, v = Math.floor(i / (NU + 1)) / NV, e = Math.min(u * 15, (1 - u) * 15, v * 28, (1 - v) * 28); return e < 1.1 || (e > 1.9 && e < 2.4) || (e > 1.2 && mark(u, v)) ? W[1] : W[0]; }); dye(g, softs, feather, i => feather.pos[i * 3 + 1] > 47.6 ? W[1] : W[3]); for (const q of strapAt) dye(h, hards, q, () => W[4]); api.costume = id; };

  // ---- how he moves
  const now = new Float32Array(LEN), goal = new Float32Array(LEN), rest = new Float32Array(LEN), v = now, s = { id: null, next: null, k: 1, last: 0, seen: false, flap: 0, flapv: 0, py: 0, toss: 0, tx: [0, 0, 0], ty: [0, 0, 0], vx: [0, 0, 0], vy: [0, 0, 0] };
  const D = V(), G = V(), X = V(), m4 = new Matrix4(), B = {}; for (const k of ['neck', 'head']) B[n(k)] = { m: new Matrix4(), q: rig[k].quaternion.clone(), bone: rig[k], inv: rig.skeleton.boneInverses[n(k)], lay: rig[k].lay ? rig[k].lay.clone().invert() : null }; const DOWN = V(-0.35, -1, 0).normalize();
  const place = (i, at, dir, long, wide, curl) => { const Y = D.copy(dir).normalize(); X.crossVectors(Y, curl); if (X.lengthSq() < 1e-4) X.set(0, 0, 1); X.normalize(); G.crossVectors(X, Y); m4.makeBasis(X.multiplyScalar(long * wide), Y.multiplyScalar(long), G.multiplyScalar(long * wide)); m4.setPosition(at); wool.setMatrixAt(i, m4); };
  const dir = V(), at = V(), TX = [0, 0, 0, 0], TY = [0, 0, 0, 0], TZ = [0, 0, 0, 0];
  const show = (o, dt) => {
    const t = kit.time.value, calm = kit.calm, still = o.snap || calm || kit.snap, y = (o.y || 0) + (o.dy || 0), vy = dt > 0 && s.last ? clamp((y - s.py) / dt, -260, 260) : 0; s.py = y;
    if (dt > 0 && !still && !kit.cut) { s.flapv += ((clamp(-vy * 0.0042, -0.7, 0.7) - s.flap) * 150 - s.flapv * 11) * dt; s.flap = clamp(s.flap + s.flapv * dt, -0.9, 0.9); } else s.flap = s.flapv = 0; const fl = s.flap;
    const pose = (b, i) => { b.position.set(v[i], v[i + 1], 0); b.rotation.z = v[i + 2]; }; pose(rig.hips, 0); pose(rig.chest, 3); pose(rig.belly, 6); rig.belly.scale.set(1, v[9], 1 + (1 - v[9]) * 0.3); rig.seat.position.set(SEAT[0], v[10], 0); rig.seat.rotation.z = v[8];
    // neck and head. The head turns a little towards us: he looks where he goes, and at us
    const look = v[YAW], hx = v[11], hy = v[12], a = v[5], bx = v[3] + (NECK[0] - CHEST[0]) * Math.cos(a) - (NECK[1] - CHEST[1]) * Math.sin(a), by = v[4] + (NECK[0] - CHEST[0]) * Math.sin(a) + (NECK[1] - CHEST[1]) * Math.cos(a); rig.span('neck', bx, by, 0, hx - 0.5, hy - 0.5, 0, 1);
    rig.head.position.set(hx, hy, 0); rig.head.rotation.set(0, -look, v[13] + (still ? 0 : fl * 0.05 + 0.012 * Math.sin(t * 1.7) + 0.2 * Math.sin(s.toss * PI * 2) * s.toss), 'YZX'); s.toss = Math.max(0, s.toss - dt * 2); rig.jaw.rotation.z = -v[14];
    let lid = v[15]; if (lid < 0.5 && lid > -0.8 && (t * 0.33 + 0.4) % 1 < 0.035) lid = 1; const w = v[16];
    rig.eyeN.rotation.y = -0.86; rig.eyeF.rotation.y = 0.86; rig.lidN.rotation.set(0, -0.86, -lid, 'YZX'); rig.lidF.rotation.set(0, 0.86, -lid, 'YZX'); rig.eyeN.scale.setScalar(w); rig.eyeF.scale.setScalar(w); rig.lidN.scale.setScalar(w); rig.lidF.scale.setScalar(w);
    const back = clamp(v[WIND], -1, 3) * 0.14 + v[EAR] * 0.3, tw = still ? 0 : 0.12 * Math.max(0, Math.sin(t * 2.3) - 0.86) * 7 * Math.sin(t * 40) * 0.3; rig.earN.rotation.set(0.12, -0.5, back + fl * 0.3 + tw); rig.earF.rotation.set(-0.12, 0.3, back + fl * 0.3);
    const wd = clamp(v[WIND], 0, 3); rig.plume.rotation.z = wd * 0.13 + (still ? 0 : clamp(fl * 0.12 + 0.03 * Math.sin(t * 11) * (1 + wd), -0.12, 0.12));
    // legs
    for (let j = 0; j < 4; j++) { const [q, , z0] = LEG[j], i = L0 + j * 7, r = v[i + 6], c = Math.cos(r), e = Math.sin(r), ax = v[i + 4] + ANKLE[0] * c - ANKLE[1] * e, ay = v[i + 5] + ANKLE[0] * e + ANKLE[1] * c; const e2 = smooth(clamp((v[i + 5] - 6.5) / 6, 0, 1)) * Math.sign(z0), zk = z0 + e2 * (j < 2 ? 2.4 : 2.2), zf = z0 + e2 * (j < 2 ? 4 : 3.6); /* folded up in a leap the legs lie beside the belly, not in it */ rig.span(q + 'u', v[i], v[i + 1], z0, v[i + 2], v[i + 3], zk, 1); rig.chain(q + 'l', q + 'u', v[i + 2], v[i + 3], zk, ax, ay, zf, 1); const p = rig[q + 'p']; p.position.set(v[i + 4], v[i + 5], zf); p.rotation.z = r; api.sx[j] = v[i + 4] + e * (HOOF[1] - SOLE); api.sy[j] = v[i + 5] - c * (HOOF[1] - SOLE); }
    // the tail: three points that are drawn to where the pose has them, later and later
    TX[0] = v[T0]; TY[0] = v[T0 + 1]; for (let i = 0; i < 3; i++) { const gx = v[T0 + 2 + i * 2], gy = v[T0 + 3 + i * 2] + fl * (5 + i * 4); if (still || kit.cut || !(dt > 0) || !s.last) { s.tx[i] = gx; s.ty[i] = gy; s.vx[i] = s.vy[i] = 0; } else { const k = 260 - i * 70, d = 17 - i * 3; s.vx[i] += ((gx - s.tx[i]) * k - s.vx[i] * d) * dt; s.vy[i] += ((gy - s.ty[i]) * k - s.vy[i] * d) * dt; s.tx[i] += s.vx[i] * dt; s.ty[i] += s.vy[i] * dt; } TX[i + 1] = TX[0] + s.tx[i]; TY[i + 1] = TY[0] + s.ty[i]; TZ[i + 1] = still ? 0 : (i + 1) * 0.9 * Math.sin(t * 5.1 - i * 0.9); }
    rig.dock.position.set(TX[0], TY[0], 0); rig.dock.rotation.z = Math.atan2(TY[1] - TY[0], TX[1] - TX[0]) - PI > -PI ? clamp(Math.atan2(TY[0] - TY[1], TX[0] - TX[1]), -1.2, 1.2) : 0;
    // hair
    for (const k in B) { const b = B[k]; b.bone.updateMatrix(); b.m.multiplyMatrices(b.bone.matrix, b.inv); b.q.copy(b.bone.quaternion); if (b.lay) b.q.multiply(b.lay); }
    const blow = 1 - Math.pow(1 - clamp(v[WIND] / 3, 0, 1), 2.2); for (let i = 0; i < LOCKS.length; i++) { const l = LOCKS[i];
      if (l.tail) { const u = l.u * 3, k = Math.min(2, Math.floor(u)), f = u - k; at.set(lerp(TX[k], TX[k + 1], f), lerp(TY[k], TY[k + 1], f), lerp(TZ[k], TZ[k + 1], f)); const k2 = Math.min(2, Math.floor(u + 0.9)); dir.set(TX[k2 + 1] - TX[k2], TY[k2 + 1] - TY[k2], TZ[k2 + 1] - TZ[k2]).normalize(); const c = Math.cos(l.a), e2 = Math.sin(l.a); at.y += c * l.r * Math.abs(dir.x) * 0.9; at.x += c * l.r * Math.abs(dir.y) * 0.9; at.z += e2 * l.r; dir.y += c * 0.16 * Math.abs(dir.x); dir.x += c * 0.16 * Math.abs(dir.y); dir.z += e2 * 0.22; if (!still) dir.y += 0.07 * Math.sin(t * 7 + l.ph); place(i, at, dir, l.l * (0.86 + 0.14 * blow), l.w, DOWN); continue; }
      const b = B[l.b]; at.copy(l.at).applyMatrix4(b.m); const k = clamp((l.stiff || 1) * (blow + (still ? 0 : fl * 0.5 + 0.1 * Math.sin(t * 8.5 - l.ph) * (0.35 + blow))), -0.15, 1); dir.copy(l.hang).lerp(l.blow, k); if (l.stiff) dir.applyQuaternion(b.q); place(i, at, dir, l.l * (1 + 0.32 * blow * (l.stiff ? 0 : 1)), l.w * (1 - 0.18 * blow), DOWN); }
    wool.instanceMatrix.needsUpdate = true; wind.set(-0.12 - v[WIND] * 0.1, clamp(-vy * 0.0015, -0.25, 0.3), 0);
  };
  const api = {
    group, rig, costume: null, wear, sx: [0, 0, 0, 0], sy: [0, 0, 0, 0], // where the four soles are, from his foot point
    toss(k) { s.toss = k; }, // throws his head up: he is proud
    coat(n) { S.instanceCount = n; }, // how many layers of hair
    meshes: [base, hair, gloss, wool], POSES, seat: () => v[10],
    /* o: x, y exact, dx, dy blended with the pose, snap: this very pose. near: the pose that comes next or was before (name, frame) and
       mix 0..0.5 how far he is on the way to it: so two pictures of the gallop flow into each other, half of the way before the change and half after it */
    pose(name, frame, o) {
      const q = cook(name.replace('karamel.', ''), Math.floor(frame)); if (!q) return false; const dt = kit.dt, dx = o.dx || 0, dy = o.dy || 0, snap = o.snap || kit.snap || kit.cut; s.seen = true;
      const near = !snap && o.mix > 0 && o.near ? cook(o.near.replace('karamel.', ''), Math.floor(o.nearFrame)) : null, m = near ? o.mix : 0; for (let i = 0; i < LEN; i++) goal[i] = near ? q.v[i] + (near.v[i] - q.v[i]) * m : q.v[i]; goal[OX] = dx; goal[OY] = dy;
      if (snap || !s.id || !s.last) { s.k = 1; now.set(goal); }
      else { if (q.id !== s.id && s.next !== q.id) { for (let i = 0; i < LEN; i++) rest[i] = now[i] - goal[i]; s.k = 0; } s.k = Math.min(1, s.k + dt / FADE); const k = 1 - s.k; for (let i = 0; i < LEN; i++) now[i] = goal[i] + rest[i] * k; }
      s.id = q.id; s.next = near && o.ahead ? near.id : null;
      show(o, dt); s.last = 1; group.position.set(o.x + now[OX], o.y + now[OY], o.z || 0); group.visible = !o.hide; return true;
    },
    strip() { for (let i = 0; i < LOCKS.length; i++) if (LOCKS[i].tail) { m4.makeScale(0.0001, 0.0001, 0.0001); wool.setMatrixAt(i, m4); } rig.dock.scale.setScalar(0.001); }, // tools: the tail does not count
    begin() { s.seen = false; rig.dock.scale.setScalar(1); }, end() { if (!s.seen) { group.visible = false; s.last = 0; s.id = null; } },
    sleep() { for (const q of [g, S, h, wool.geometry]) q.dispose(); wool.dispose(); }
  };
  for (const m of [base, hair, gloss]) { m.frustumCulled = false; m.receiveShadow = true; m.castShadow = m === base; group.add(m); m.bind(rig.skeleton, m.matrixWorld); } wear('klasik'); rig.group.updateMatrixWorld(true); return api;
}

/* Minnoş, the lion: body, legs, tail and head of plush, a mane of woollen locks. minnos.pose(name, frame, o) shows him as the rules say.
   POSES are taken over from js/sprites.js (LION): x forward, y up, from the foot point. dy: height of the body, len: longer, sq: flat and
   wide, wob: the belly hangs behind, head: shift, legs: near hind, near fore, far hind, far fore [knee x, y, foot x, height of the paw,
   1 = tucked up], tail: three points from its root, eyes: half open shut wide love, mouth: open yawn full. */
import { Group, SkinnedMesh, InstancedMesh, InstancedBufferGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, TubeGeometry, BoxGeometry, CatmullRomCurve3, Mesh, Vector2, Vector3, Quaternion, Matrix4, Color, MathUtils } from './vendor/three.js';
import { melt, hard, join, hairy, sheet, Rig } from './sculpt.js';
import { SHELLS } from './mat.js';
import { glassBall } from './zipir/costumes.js';

const { lerp, clamp } = MathUtils, PI = Math.PI, FADE = 0.065, V = (...a) => new Vector3(...a);
const T0 = [[-4, 2], [-7, 7], [-6, 13]];
export const POSES = {
  run: [
    { dy: 0, wob: -1, head: [0, 1], legs: [[3.2, -4, 6, 0], [-3.8, -4, -7, 0], [-0.4, -4, -6, 0], [2.4, -4, 7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]] },
    { dy: 2, wob: 1, head: [0, -1], legs: [[0.8, -4, 0, 0], [-1, -2.8, 0, 3], [2, -2.8, 0, 3], [-0.4, -4, 0, 0]], tail: [[-4, 1], [-6, 7], [-8, 13]] },
    { dy: 0, wob: -1, head: [0, 1], legs: [[-0.4, -4, -6, 0], [2.4, -4, 7, 0], [3.2, -4, 6, 0], [-3.8, -4, -7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]] },
    { dy: 2, wob: 1, head: [0, -1], legs: [[2, -2.8, 0, 3], [-0.4, -4, 0, 0], [0.8, -4, 0, 0], [-1, -2.8, 0, 3]], tail: [[-4, 1], [-6, 7], [-4, 13]] }],
  awake: [
    { dy: 0, wob: -1, head: [0, 1], legs: [[3.2, -4, 6, 0], [-3.8, -4, -7, 0], [-0.4, -4, -6, 0], [2.4, -4, 7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]], eyes: 'open' },
    { dy: 1, wob: 1, legs: [[2, -4, 3, 0], [-2.4, -3.15, -3.5, 2.12], [0.8, -3.15, -3, 2.12], [1, -4, 3.5, 0]], tail: [[-4, 1.29], [-6.29, 7], [-7, 13]], eyes: 'open' },
    { dy: 2, wob: 1, head: [0, -1], legs: [[0.8, -4, 0, 0], [-1, -2.8, 0, 3], [2, -2.8, 0, 3], [-0.4, -4, 0, 0]], tail: [[-4, 1], [-6, 7], [-8, 13]], eyes: 'open' },
    { dy: 1, wob: -1, legs: [[-0.4, -4, -3, 0], [0.4, -3.15, 3.5, 2.12], [3.2, -3.15, 3, 2.12], [-1.8, -4, -3.5, 0]], tail: [[-4, 1.29], [-6.29, 7], [-7, 13]], eyes: 'open' },
    { dy: 0, wob: -1, head: [0, 1], legs: [[-0.4, -4, -6, 0], [2.4, -4, 7, 0], [3.2, -4, 6, 0], [-3.8, -4, -7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]], eyes: 'open' },
    { dy: 1, wob: 1, legs: [[0.8, -3.15, -3, 2.12], [1, -4, 3.5, 0], [2, -4, 3, 0], [-2.4, -3.15, -3.5, 2.12]], tail: [[-4, 1.29], [-6.29, 7], [-5, 13]], eyes: 'open' },
    { dy: 2, wob: 1, head: [0, -1], legs: [[2, -2.8, 0, 3], [-0.4, -4, 0, 0], [0.8, -4, 0, 0], [-1, -2.8, 0, 3]], tail: [[-4, 1], [-6, 7], [-4, 13]], eyes: 'open' },
    { dy: 1, wob: -1, legs: [[3.2, -3.15, 3, 2.12], [-1.8, -4, -3.5, 0], [-0.4, -4, -3, 0], [0.4, -3.15, 3.5, 2.12]], tail: [[-4, 1.29], [-6.29, 7], [-5, 13]], eyes: 'open' }],
  trot: [
    { dy: 0, wob: -1, head: [0, 1], legs: [[3.2, -4, 6, 0], [-3.8, -4, -7, 0], [-0.4, -4, -6, 0], [2.4, -4, 7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]] },
    { dy: 1, wob: 1, legs: [[2, -4, 3, 0], [-2.4, -3.15, -3.5, 2.12], [0.8, -3.15, -3, 2.12], [1, -4, 3.5, 0]], tail: [[-4, 1.29], [-6.29, 7], [-7, 13]] },
    { dy: 2, wob: 1, head: [0, -1], legs: [[0.8, -4, 0, 0], [-1, -2.8, 0, 3], [2, -2.8, 0, 3], [-0.4, -4, 0, 0]], tail: [[-4, 1], [-6, 7], [-8, 13]] },
    { dy: 1, wob: -1, legs: [[-0.4, -4, -3, 0], [0.4, -3.15, 3.5, 2.12], [3.2, -3.15, 3, 2.12], [-1.8, -4, -3.5, 0]], tail: [[-4, 1.29], [-6.29, 7], [-7, 13]] },
    { dy: 0, wob: -1, head: [0, 1], legs: [[-0.4, -4, -6, 0], [2.4, -4, 7, 0], [3.2, -4, 6, 0], [-3.8, -4, -7, 0]], tail: [[-4, 2], [-7, 7], [-6, 13]] },
    { dy: 1, wob: 1, legs: [[0.8, -3.15, -3, 2.12], [1, -4, 3.5, 0], [2, -4, 3, 0], [-2.4, -3.15, -3.5, 2.12]], tail: [[-4, 1.29], [-6.29, 7], [-5, 13]] },
    { dy: 2, wob: 1, head: [0, -1], legs: [[2, -2.8, 0, 3], [-0.4, -4, 0, 0], [0.8, -4, 0, 0], [-1, -2.8, 0, 3]], tail: [[-4, 1], [-6, 7], [-4, 13]] },
    { dy: 1, wob: -1, legs: [[3.2, -3.15, 3, 2.12], [-1.8, -4, -3.5, 0], [-0.4, -4, -3, 0], [0.4, -3.15, 3.5, 2.12]], tail: [[-4, 1.29], [-6.29, 7], [-5, 13]] }],
  crouch: [
    { dy: -1, sq: 2, head: [0, 3], legs: [[4, -3, 0, 0], [3, -0.6, 5, 6.5, 1], [4, -3, -1, 0], [3, 0.4, 5.8, 8.3, 1]], tail: [[-6, -1], [-11, 0], [-14, 4]], eyes: 'open' }],
  up: [
    { dy: 2, len: 1, head: [1, 3], legs: [[-1, -5, -5, -1, 1], [4, 1, 7, 8.6, 1], [-1, -5, -7, 0, 1], [4, 2, 8, 10.6, 1]], tail: [[-4, -2], [-8, -3], [-12, -1]], eyes: 'open' }],
  leap: [
    { dy: 2, len: 1, wob: -1, wind: 2, head: [2, 1], legs: [[-3, -2, -7, 6, 1], [5, 1, 12, 8.4, 1], [-6, -1, -11, 8, 1], [5, 2, 13, 10.4, 1]], tail: [[-5, 1], [-10, 3], [-15, 2]], eyes: 'open', mouth: 'open' }],
  down: [
    { dy: 2, len: 0.6, wob: -2, wind: 3, head: [1, -1], legs: [[-3, 0, -5.6, 8.6, 1], [2, -5, 4.2, 0], [-3, 1, -6.4, 10.4, 1], [2, -5, 5.2, 1]], tail: [[-3, 4], [-5, 10], [-3, 16]], eyes: 'wide' }],
  land: [
    { dy: -3, sq: 4, wob: 1, head: [0, 3], legs: [[2, -3, -2, 0], [-1, -3, 3, 0], [2, -3, -2, 0], [-1, -3, 3, 0]], tail: [[-4, 4], [-6, 9], [-3, 14]], eyes: 'shut' },
    { dy: -1, wob: 2, head: [0, -1], legs: [[1, -4, 0, 0], [-1, -4, 1, 0], [1, -4, 0, 0], [-1, -4, 1, 0]], tail: [[-4, 1], [-8, 6], [-8, 12]] }],
  stand: [
    { dy: 0, legs: [[1, -4, 0, 0], [-1, -4, 0, 0], [1, -4, 0, 0], [-1, -4, 0, 0]], tail: [[-4, 1], [-6, -4], [-3, -9]] },
    { dy: 0, wob: 1, head: [0, -1], legs: [[1, -4, 0, 0], [-1, -4, 0, 0], [1, -4, 0, 0], [-1, -4, 0, 0]], tail: [[-4, 0], [-8, -4], [-9, -8]], eyes: 'shut' }],
  yawn: [
    { dy: 0, head: [0, 1], legs: [[1, -4, 0, 0], [-1, -4, 0, 0], [1, -4, 0, 0], [-1, -4, 0, 0]], tail: [[-4, 1], [-6, -4], [-3, -9]], eyes: 'shut', mouth: 'open' },
    { dy: 0, head: [-1, 3], legs: [[1, -4, 0, 0], [-1, -4, 0, 0], [1, -4, 0, 0], [-1, -4, 0, 0]], tail: [[-5, 1], [-8, 4], [-9, 9]], eyes: 'shut', mouth: 'yawn' }],
  shock: [
    { dy: -1, sq: 1, wob: -1, wind: 4, head: [-2, 1], legs: [[3, -3, 4, 0], [3, -3, 6, 0], [3, -3, 4, 0], [3, -3, 6, 0]], tail: [[-3, 5], [-3, 11], [-3, 17]], eyes: 'wide', mouth: 'yawn' },
    { dy: -2, sq: 2, wob: 1, wind: 4, head: [-2, 0], legs: [[3, -3, 5, 0], [3, -3, 7, 0], [3, -3, 5, 0], [3, -3, 7, 0]], tail: [[-4, 5], [-5, 11], [-4, 17]], eyes: 'wide', mouth: 'yawn' }],
  // sitting: legs begin at [.., 5, 6]
  sit: [
    { sit: 1, legs: [[6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14], [6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14]], tail: [[-5, -1.4], [-8, 1], [-8.4, 3.4]], eyes: 'wide' },
    { sit: 1, legs: [[6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14], [6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14]], tail: [[-5, -1.4], [-8, 2], [-8.4, 5.4]], eyes: 'shut' }],
  eat: [
    { sit: 1, legs: [[6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14], [6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14]], tail: [[-5, -1.4], [-8, 1], [-8.4, 3.4]], eyes: 'love', mouth: 'open' },
    { sit: 1, head: [0, -1], legs: [[6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14], [6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14]], tail: [[-5, -1.4], [-8, 2], [-8.4, 5.4]], eyes: 'shut', mouth: 'full' },
    { sit: 1, legs: [[6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14], [6, 0, 9, 0, 0, -8, 5.5], [2, -6, 2, 0, 0, 5, 14]], tail: [[-5, -1.4], [-8, 1], [-8.4, 3.4]], eyes: 'shut' }]
};
const GOLD = '#eb9f2e', LIGHT = '#f9d389', CREAM = '#fbe9c4', PAW = '#f3bd62', MANE = '#6e2f10';
const HIP = [-14, 13], CHEST = [9, 13], MID = [-3, 12.5], HEAD = [16, 19.3, 0], LEG = { h: { t: [-14, 10], k: [-13, 6], f: [-14, 2.2], z: 5.8 }, f: { t: [9, 10], k: [8, 6], f: [9, 2.2], z: 5.9 } }, TAIL = [-20.5, 14.5], TL = 5, LEGS = [['hN', 'h', 1, 0], ['fN', 'f', 1, 0], ['hF', 'h', -1, 4], ['fF', 'f', -1, 4]];
// what each costume of Zıpır does to him
const ROBE = {
  klasik: { cloth: ['#c4142c', '#ffc24a', 'star'] }, kaptan: { cloth: ['#1d3f94', '#ffc24a', 'line'] }, asci: { cloth: ['#fff4e2', '#d3182a', 'check'] }, kovboy: { cloth: ['#8a5226', '#e0b060', 'zig'] },
  tavuk: { cloth: ['#ffd24a', '#fff8ea', 'dot'] }, sihirbaz: { cloth: ['#2450b8', '#ffd24a', 'star'] }, astronot: { cloth: ['#d9d6e2', '#f0701e', 'line'] }, yildiz: { cloth: ['#8c2f8a', '#ffd24a', 'dot'], mane: ['#8c2f6a', '#a83f86', '#c45aa0', '#d878b4', '#7a2560', '#e89ac8'], tuft: '#a83f86' }
};

// ---- a pose as a row of numbers
const LEN = 64, flat = new Map(), LID = { half: -0.05, open: -0.6, shut: 1, wide: -1.05, love: -1.05 }, JAW = { open: 0.5, yawn: 0.95, full: 0.12 };
const cook = (name, frame) => {
  const list = POSES[name]; if (!list) return null; const f = ((frame % list.length) + list.length) % list.length, id = name + f; let r = flat.get(id); if (r) return r; const q = list[f], v = new Float32Array(LEN); let i = 0; const put = (...a) => { for (const x of a) v[i++] = x; }, dy = q.dy || 0, len = q.len || 0, s = q.sq || 0, w = q.wob || 0, h = q.head || [0, 0];
  if (q.sit) { put(-6.5, 9.2, 0.35, 1.14, 1.02, -2.4, 14.6, 1.02, 0.68, 0.98, 2, 18, 1.2, 1, 0.98, 6 + h[0] + 2, 29 + h[1] + 0.8, 0.02); }
  else put(HIP[0] - len, 13 + dy - s * 0.5, 0, 1 + s * 0.05, 1 - s * 0.055, MID[0], 12.5 + dy - s * 0.62 - w * 0.35, 0, 1 + len * 0.07 + s * 0.02, 1 - s * 0.075 + w * 0.02, CHEST[0] + len, 13 + dy - s * 0.5, 0, 1, 1 - s * 0.055, HEAD[0] + len + h[0], HEAD[1] + 0.4 + dy + h[1], q.nod || 0);
  put(JAW[q.mouth] || 0, LID[q.eyes || 'half'], q.eyes === 'wide' ? 1.14 : 1);
  q.legs.forEach((l, j) => { const hind = j % 2 === 0, far = LEGS[j][3], X = q.sit ? l[5] : (hind ? HIP[0] - len : CHEST[0] + len) + far, Y = q.sit ? l[6] : 10 + dy; put(X - far * 0.4, Y, X + l[0], Y + l[1] + 0.2, X + l[2], l[3] + 2.1, l[4] ? (hind ? -1.15 : -0.3) : 0); });
  const t = q.tail || T0, tx = q.sit ? -13 : HIP[0] - len - 5.5, ty = q.sit ? 4.4 : 14.4 + dy; put(tx, ty); for (const p of t) put(tx + p[0], ty + p[1]); put(q.wind || 0, q.eyes === 'love' ? 1 : 0, q.sit ? 1 : 0, 0, 0); r = { id, v }; flat.set(id, r); return r;
};
const L0 = 21, TL0 = 49, WIND = 57, LOVE = 58, SIT = 59, OX = 60, OY = 61;

export function* makeMinnos(kit) {
  const T = kit.T, M = kit.mats, wind = new Vector3(), soot = { value: 0 }, group = new Group(); group.visible = false;
  const R = { hips: [HIP[0], HIP[1], 0], belly: [MID[0], MID[1], 0], chest: [CHEST[0], CHEST[1], 0], head: HEAD }, on = (n, x, y, z, p) => { R[n] = [HEAD[0] + x, HEAD[1] + y, HEAD[2] + z, p || 'head']; };
  on('jaw', 2, -3.6, 0); on('love', 5.6, 1.9, 0); for (const s of [1, -1]) { const q = s > 0 ? 'N' : 'F'; on('eye' + q, 5.35, 1.75, 3.15 * s); on('lid' + q, 5.35, 1.75, 3.15 * s); on('ear' + q, -1.6, 6.2, 5 * s); }
  for (const [q, k, s] of LEGS) { const L = LEG[k], z = L.z * s; R[q + 'u'] = [L.t[0], L.t[1], z, 0, L.k[0], L.k[1], z]; R[q + 'l'] = [L.k[0], L.k[1], z, 0, L.f[0], L.f[1], z]; R[q + 'p'] = [L.f[0], L.f[1], z]; }
  for (let i = 0; i < 3; i++) R['t' + i] = [TAIL[0] - i * TL, TAIL[1], 0, 0, TAIL[0] - (i + 1) * TL, TAIL[1], 0]; R.tuft = [TAIL[0] - 3 * TL, TAIL[1], 0];
  const rig = new Rig(R), n = k => rig.n(k); group.add(rig.group);

  // ---- plush
  const E = (x, y, z, a, b, c, bone, o) => Object.assign({ e: [x, y, z, a, b, c], b: n(bone), col: GOLD, k: 5 }, o), body0 = [
    E(-14.1, 13.2, 0, 8.5, 8.4, 8.4, 'hips'), E(-3, 13.4, 0, 13.4, 8.1, 9.2, 'belly', { k: 6 }), E(-3, 11, 0, 11.6, 6, 8.6, 'belly', { col: LIGHT }), E(9, 13.4, 0, 8, 8.2, 8.2, 'chest', { k: 6 }), E(12, 15, 0, 6.2, 7, 7, 'chest', { k: 4 }), E(-14, 10.6, 5.4, 5.4, 6, 3.7, 'hips', { k: 3 }), E(-14, 10.6, -5.4, 5.4, 6, 3.7, 'hips', { k: 3 }), E(9.2, 11, 5.4, 4.6, 5.4, 3.6, 'chest', { k: 3 }), E(9.2, 11, -5.4, 4.6, 5.4, 3.6, 'chest', { k: 3 }) ], legs = [];
  for (const [q, k, s] of LEGS) { const L = LEG[k], z = L.z * s, hind = k === 'h'; legs.push({ c: [L.t[0], L.t[1], z * 0.95, hind ? 3.9 : 3.6, L.k[0], L.k[1], z, 2.9], b: n(q + 'u'), col: GOLD, k: 3 }, { c: [L.k[0], L.k[1], z, 2.9, L.f[0], L.f[1], z, 2.5], b: n(q + 'l'), col: GOLD, k: 2.5 }, E(L.f[0] + 0.9, L.f[1] - 0.5, z, 4.1, 2, 3.1, q + 'p', { col: PAW, k: 2, fur: 0.6 })); for (const d of [-1.8, 0, 1.8]) legs.push(E(L.f[0] + 3 - Math.abs(d) * 0.35, L.f[1] - 0.9, z + d, 1.6, 1.6, 1.15, q + 'p', { col: LIGHT, k: 0.7, fur: 0.4 })); }
  const body = melt([...body0, ...legs], { cell: 1.9, soft: 3.6, blend: 1.3, ao: 6, paint: (x, y, z, N, c, l) => { const under = clamp(-N[1] * 1.5 - 0.1, 0, 1) * clamp((11 - y) / 5, 0, 1) * (y > 4.5 ? 1 : 0), cr = [0.93, 0.76, 0.5]; for (let i = 0; i < 3; i++) c[i] = lerp(c[i], cr[i], under * 0.85); const top = clamp(N[1] * 1.4 - 0.6, 0, 1); c[0] *= 1 - 0.1 * top; c[1] *= 1 - 0.2 * top; c[2] *= 1 - 0.3 * top; return l * (y < 6 ? 0.7 : 1.05); } }); yield;
  // his blanket lies on the true surface of the back
  const cloth = (u, v) => { const x = lerp(-11, 4, u), a = lerp(-1.45, 1.45, v), dy = Math.cos(a), dz = Math.sin(a); let r = 4; for (let i = 0; i < 24; i++) { const d = body.field(x, 12.4 + dy * r, dz * r); if (d > 1.1) break; r += Math.max(0.15, 1.15 - d) * 0.8; } const w = Math.sin(u * 22) * 0.28 * Math.pow(Math.abs(v - 0.5) * 2, 3); return [x, 12.4 + dy * (r + w), dz * (r + w)]; };
  const star = (u, v) => { for (const s of [0.2, 0.8]) { const x = Math.abs(u - 0.5) * 15, y = Math.abs(v - s) * 26; if (Math.sqrt(x) + Math.sqrt(y) < 2) return true; } return false; }, MARK = { star, line: (u, v) => Math.abs(Math.abs(v - 0.5) - 0.22) < 0.018, check: (u, v) => (Math.floor(u * 8) + Math.floor(v * 14)) % 2 === 0, zig: (u, v) => Math.abs((v * 26 + Math.abs(((u * 5) % 1) - 0.5) * 3) % 8 - 4) < 0.8, dot: (u, v) => Math.hypot((u * 4) % 1 - 0.5, (v * 7) % 1 - 0.5) < 0.24 };
  const rug = sheet(26, 44, cloth, { fur: 0.1, share: body.share, flip: true, col: '#fff', shade: (u, v) => 1 - 0.3 * Math.pow(Math.abs(v - 0.5) * 2, 4) }), rugAt = []; for (let j = 0; j <= 44; j++) for (let i = 0; i <= 26; i++) rugAt.push([i / 26, j / 44]); yield;
  const tail = []; for (let i = 0; i < 3; i++) tail.push({ c: [TAIL[0] - i * TL + (i ? 0 : 2), TAIL[1], 0, 1.75 - i * 0.15, TAIL[0] - (i + 1) * TL, TAIL[1], 0, 1.6 - i * 0.15], b: n('t' + i), col: GOLD, k: 1, fur: 0.7 }); const tuftAt = [TAIL[0] - 3 * TL, TAIL[1]];
  const tailQ = melt(tail, { cell: 1.1, soft: 1.8, ao: 2 }), tuft = melt([E(tuftAt[0] - 0.6, tuftAt[1], 0, 3.1, 2.2, 2.2, 'tuft', { col: '#ffffff', fur: 2.4 })], { cell: 1.2, ao: 1 }); yield;
  // head: skull, muzzle, brows, cheeks, eye holes
  const hb = n('head'), H = (x, y, z) => [HEAD[0] + x, HEAD[1] + y, z], F = (x, y, z, a, b, c, o) => Object.assign({ e: [...H(x, y, z), a, b, c], b: hb, col: GOLD, fur: 0.7, k: 2 }, o), P = [F(0, 0.3, 0, 6.3, 6.6, 7.1), F(5.9, -2, 0, 3.6, 3, 3.8, { col: CREAM, fur: 0.4 }), { c: [...H(3.6, 2.6, 0), 2.4, ...H(8, 0.2, 0), 1.75], b: hb, col: '#f2b04a', fur: 0.35, k: 1.6 }];
  for (const s of [1, -1]) P.push(F(2.6, -3, 4.2 * s, 3.6, 3.3, 3.2, { col: '#f6c063' }), F(4.4, 4.15, 3.1 * s, 2.3, 1.35, 2.7, { k: 1.4, col: '#d98722' }), F(7.4, -2.75, 1.95 * s, 2.5, 2.2, 2.4, { col: CREAM, fur: 0.4, k: 0.8 }), Object.assign(F(5.9, 1.7, 3.2 * s, 2.1, 1.9, 2.1), { cut: true, k: 0.6 }));
  const skull = melt(P, { cell: 1.15, soft: 1, blend: 0.55, ao: 2.4, paint: (x, y, z, N, c, l) => { const X = x - HEAD[0], Y = y - HEAD[1]; if (X > 6.3 && Y < -1) for (const s of [1, -1]) for (const q of [[8.3, -2.2, 3.4], [7.6, -3.2, 4], [9, -3.2, 2.9]]) if (Math.hypot(X - q[0], Y - q[1], z - q[2] * s) < 0.55) { c[0] *= 0.35; c[1] *= 0.25; c[2] *= 0.2; } return l; } }); yield;
  const wooly = melt([F(-3.6, 0, 0, 4.6, 7.4, 7.8, { col: '#ffffff', fur: 2.2 })], { cell: 2.4 }), jaw = melt([F(4.9, -5.4, 0, 3.3, 1.7, 3.1, { col: CREAM, fur: 0.5, b: n('jaw') }), F(2.4, -4.9, 0, 2.6, 2, 3.5, { col: '#f2c676', fur: 0.6, b: n('jaw') })], { cell: 1.15, ao: 1 }), bits = []; yield;
  for (const s of [1, -1]) {
    const q = s > 0 ? 'N' : 'F'; bits.push(melt([F(-1.6, 7.7, 5.5 * s, 1.7, 3, 2.9, { b: n('ear' + q), fur: 0.8 }), F(-0.4, 7.9, 5.6 * s, 1.5, 2.1, 2, { b: n('ear' + q), col: '#e98a7a', fur: 0.5, k: 0.4 })], { cell: 1.15, ao: 1 }));
    bits.push(hard(new SphereGeometry(2.42, 14, 6, 0, PI * 2, 0, PI * 0.5), { at: H(5.35, 1.75, 3.15 * s), col: '#dc8d26', b: n('lid' + q), glow: 0.3, rough: 1 }), hard(new TorusGeometry(2.38, 0.24, 5, 14), { at: H(5.35, 1.75, 3.15 * s), turn: [PI / 2, 0, 0], col: '#5b2813', b: n('lid' + q), glow: 0.12, rough: 1 }));
  } yield;

  // ---- what shines: nose, eyes, teeth, whiskers, mouth
  const shine = []; shine.push(hard(new SphereGeometry(1, 18, 12), { at: H(9.4, 0.15, 0), size: [1.25, 1.25, 2], col: '#3a1a1c', b: hb, rough: 0.22, rep: 0.2, paint: (p, u, c) => { if (p[1] > 0.2) { c[0] *= 1.5; c[1] *= 1.3; c[2] *= 1.3; } } }));
  for (const s of [1, -1]) {
    const q = s > 0 ? 'N' : 'F', at = H(5.35, 1.75, 3.15 * s), ring = [0, 0.2, 0.44, 0.45, 0.6, 0.78, 0.79, 0.88, 0.89, 1.2, 1.6, 2.1, 2.7, PI], eye = new LatheGeometry(ring.map(a => new Vector2(Math.max(0.001, Math.sin(a) * 2.12), Math.cos(a) * 2.12)).reverse(), 18); // turned about the line of sight: iris and pupil are true circles
    shine.push(hard(eye, { at, turn: [0, -0.16 * s, -PI / 2 - 0.08], col: '#fff3dc', b: n('eye' + q), rough: -0.07, rep: 0.001, paint: (p, u, c) => { const a = Math.acos(clamp(p[1] / 2.12, -1, 1)); if (a < 0.445) c[0] = c[1] = c[2] = 0.006; else if (a < 0.785) { const k = (a - 0.44) / 0.34; c[0] = 0.85 - 0.5 * k; c[1] = 0.36 - 0.25 * k; c[2] = 0.03; } else if (a < 0.885) { c[0] = 0.07; c[1] = 0.025; c[2] = 0.01; } } }), hard(new SphereGeometry(0.34, 8, 6), { at: H(5.35 + 1.66, 1.75 + 0.68, 3.15 * s + 0.74), col: '#ffffff', b: n('eye' + q), rough: -0.3, glow: 1.1 }));
    shine.push(hard(new CylinderGeometry(0.02, 0.42, 1.3, 7), { at: H(7.8, -4.75, 1.5 * s), turn: [PI, 0, 0], col: '#fffaf0', b: hb, rough: 0.35 })); for (let i = 0; i < 3; i++) shine.push(hard(new CylinderGeometry(0.035, 0.07, 7, 4), { at: H(7.9, -2.1 - i * 0.5, 6.4 * s), turn: [s * (PI / 2 + (1 - i) * 0.16), 0.35 * s, 0], col: '#fff1d0', b: hb, rough: 0.6 }));
    for (const [y, z, r] of [[0.55, -0.72, 1], [0.55, 0.72, 1]]) shine.push(hard(new SphereGeometry(r, 12, 9), { at: H(7.7, 2.1 + y, 3.15 * s + z), size: [0.7, 1, 1], col: '#f0304a', b: n('love'), rough: 0.25, glow: 0.35 })); shine.push(hard(new CylinderGeometry(1.45, 0.05, 2.3, 14), { at: H(7.7, 1.2, 3.15 * s), size: [0.5, 1, 1], col: '#f0304a', b: n('love'), rough: 0.25, glow: 0.35 }));
  }
  const line = (pts, r, col, b, rough) => hard(new TubeGeometry(new CatmullRomCurve3(pts.map(p => V(...H(...p)))), 14, r, 6), { col, b, rough });
  shine.push(line([[10.1, -0.9, 0], [10.25, -1.8, 0], [9.9, -2.9, 0]], 0.22, '#4a1f18', hb, 0.7), line([[6.9, -3.9, 4.3], [8.6, -4.6, 3.1], [9.6, -4.2, 1.3], [9.9, -2.9, 0], [9.6, -4.2, -1.3], [8.6, -4.6, -3.1], [6.9, -3.9, -4.3]], 0.24, '#4a1f18', hb, 0.7), hard(new SphereGeometry(1, 16, 10), { at: H(5.4, -4.2, 0), size: [3.4, 1.5, 3], col: '#6d1019', b: hb, rough: 0.5 }), hard(new SphereGeometry(1, 14, 8), { at: H(5.7, -4.35, 0), size: [2.8, 0.75, 1.9], col: '#f0677a', b: n('jaw'), rough: 0.35 })); yield;

  // ---- the mane: one lock many times
  const lock = () => { const c = new CatmullRomCurve3([[0, 0, 0], [0.05, 0.3, 0.02], [0.02, 0.58, 0.12], [-0.06, 0.82, 0.3], [-0.05, 0.95, 0.52]].map(p => V(...p))), g = new TubeGeometry(c, 4, 1, 5), p = g.attributes.position, m = g.attributes.normal, u = g.attributes.uv, v = V(), q = V(); for (let i = 0; i < p.count; i++) { const t = u.getX(i); c.getPointAt(t, q); const r = 0.1 * Math.pow(Math.sin(PI * clamp(0.24 + t * 0.76, 0, 1)), 0.55) + 0.004; v.fromBufferAttribute(m, i); p.setXYZ(i, q.x + v.x * r, q.y + v.y * r, q.z + v.z * r); u.setXY(i, u.getY(i), t * 3.2); } return g; };
  const LOCKS = [], ROWS = [[3.3, 6, 44, 2.5, 0.75], [2.9, 6.2, 48, 3.2, 0.42], [2, 6.4, 50, 3.9, 0.2], [0.9, 6.6, 50, 4.4, 0], [-0.4, 6.7, 48, 4.8, -0.2], [-1.9, 6.7, 44, 5, -0.42], [-3.4, 6.6, 40, 5.1, -0.66], [-4.9, 6.3, 34, 5.1, -0.92], [-6.3, 5.8, 28, 5, -1.2], [-7.6, 4.9, 22, 4.8, -1.6]], COL = ['#6b2c0e', '#833812', '#9a4615', '#b05519', '#5a240c', '#c26a26'];
  { const q = new Quaternion(), e = V(), Y = V(0, 1, 0), t = new Quaternion(), s = V(), flow = V(); let k = 11; const r = () => { k = (k * 16807) % 2147483647; return k / 2147483647; };
    ROWS.forEach((R, j) => { for (let i = 0; i < R[2]; i++) { const a = (i + (j % 2) * 0.5 + (r() - 0.5) * 0.5) / R[2] * PI * 2, y = Math.sin(a), z = Math.cos(a), low = clamp(-y, 0, 1); if (j > 6 && y < 0.3) continue; e.set(R[4] + (r() - 0.5) * 0.25, y, z).normalize(); q.setFromUnitVectors(Y, e); flow.set(-0.75, -0.8, z * 0.25).applyQuaternion(t.copy(q).invert()); t.setFromAxisAngle(Y, Math.atan2(flow.x, flow.z) + (r() - 0.5) * 1.3); q.multiply(t); // all curls go one way, back and down, as if combed
      const l = R[3] * (0.85 + r() * 0.4) * (1 + low * 0.12) * (y > 0.45 && Math.abs(z) > 0.3 && j < 3 ? 0.72 : 1) * (j > 5 && y < 0.35 ? 0.7 : 1); s.set(l * (1.05 + r() * 0.3), l, l * (1.05 + r() * 0.3)); LOCKS.push([new Matrix4().compose(V(R[0] + (r() - 0.5) * 0.7, y * R[1] * 0.98 - 0.2, z * R[1]), q, s), Math.min(5, Math.floor(r() * 4 + (j < 2 ? 1.5 : j > 5 ? -0.3 : 0.2)) + (r() < 0.06 ? 1 : 0))]); } }); }
  const mane = new InstancedMesh(lock(), M.wool(T, wind, soot), LOCKS.length), cc = new Color(); LOCKS.forEach((l, i) => { mane.setMatrixAt(i, l[0]); mane.setColorAt(i, cc.set(COL[Math.max(0, l[1])])); }); mane.frustumCulled = false; mane.receiveShadow = true; rig.head.add(mane); yield;

  // ---- costumes
  const base = new SkinnedMesh(undefined, M.plush(T, wind, false, soot)), hair = new SkinnedMesh(undefined, M.plush(T, wind, true, soot)), gloss = new SkinnedMesh(undefined, M.toy(T, soot)), ready = {}; let worn = null, extra = null;
  const colour = (q, f) => { const r = Object.assign({}, q, { col: q.col.slice() }), k = new Color(); for (let i = 0; i < q.col.length / 3; i++) { k.set(f(i)); r.col[i * 3] *= k.r; r.col[i * 3 + 1] *= k.g; r.col[i * 3 + 2] *= k.b; } return r; };
  const dress = id => { // hats sit between the ears and stay low: he walks under the hanging ring with them
    const out = [], soft = [], v2 = l => l.map(p => new Vector2(...p)), on = (geo, o) => out.push(hard(geo, Object.assign({ b: hb }, o))), top = (x, y, z) => H(-0.8 + x, 7.4 + y, z || 0), hat = (l, o) => on(new LatheGeometry(v2(l), 24), Object.assign({ at: top(0, 0), turn: [0, 0, 0.06], rough: 0.75 }, o)), neck = (x, y, z) => H(-2 + x, -8.6 + y, z || 0);
    if (id === 'kaptan') { hat([[3.6, 0], [3.7, 1.5]], { col: '#1d3f94' }); hat([[3.7, 1.4], [5, 2.6], [4.9, 3.3], [3.2, 4.1], [0.02, 4.2]], { col: '#fffaf0' }); on(new CylinderGeometry(3, 3.4, 0.5, 18, 1, false, 0, PI), { at: top(2.4, 0.1), turn: [0, 0, -0.2], col: '#1c1418', rough: 0.2 }); on(new SphereGeometry(0.9, 12, 8), { at: top(3.6, 1.4), size: [0.5, 1, 1], col: '#ffc23d', metal: 1, rough: 0.25 }); for (const s of [1, -1]) on(new SphereGeometry(1, 12, 9), { at: H(4.2, -8.8, 2.2 * s), size: [1, 1.7, 2.1], turn: [0.35 * s, 0, 0], col: '#1f4fb0', rough: 0.8 }); on(new SphereGeometry(0.95, 10, 8), { at: H(4.8, -8.8, 0), col: '#ffc23d', metal: 1, rough: 0.3 }); }
    if (id === 'asci') { hat([[3.2, 0], [3.3, 2.2]], { col: '#fff4e2' }); const puff = []; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; puff.push(F(-0.8 + Math.cos(a) * 2.1, 10.4, Math.sin(a) * 2.1, 1.9, 1.7, 1.9, { col: '#fffaf0', fur: 0.1, k: 0.9 })); } puff.push(F(-0.8, 10.8, 0, 2.6, 1.7, 2.6, { col: '#fffaf0', fur: 0.1 })); soft.push(melt(puff, { cell: 1.15, ao: 2 })); on(new CylinderGeometry(3.4, 0.6, 5, 4, 5), { at: H(3.6, -10, 0), size: [0.28, 1, 1], turn: [0, 0, 0.12], col: '#fff', rough: 0.9, each: true, paint: (p, u, c) => { if ((Math.floor(p[1] * 0.9 + 9) + Math.floor(p[2] * 0.9 + 9)) % 2) { c[0] = 0.62; c[1] = 0.01; c[2] = 0.02; } } }); }
    if (id === 'kovboy') { hat([[0.02, -0.3], [4, -0.4], [6.6, 0.3], [7, 0.9], [6.6, 0.6], [4, 0.2], [3.5, 0.7], [3, 3.8], [2.4, 4.4], [1.3, 3.7], [0.02, 4]], { col: '#a56a34', rough: 0.85 }); on(new TorusGeometry(3.4, 0.4, 6, 22), { at: top(0, 0.9), turn: [PI / 2, 0, 0], col: '#7a1c24', rough: 0.7 }); on(new CylinderGeometry(4.6, 0.3, 4.6, 3, 1), { at: H(2.6, -9.6, 0), size: [0.4, 1, 1.1], turn: [0, PI / 2, 0], col: '#cf2030', rough: 0.9 }); for (let i = 0; i < 7; i++) on(new SphereGeometry(0.42, 7, 5), { at: H(4.4, -8.4 - (i % 3) * 1.1, (i - 3) * 0.9), size: [0.3, 1, 1], col: '#fff3dc', rough: 0.9 }); }
    if (id === 'tavuk') { on(new SphereGeometry(4.3, 18, 8, 0, PI * 2, 0, PI * 0.5), { at: top(0, -0.6), size: [1, 0.9, 1], col: '#fff6e6', rough: 0.35 }); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; on(new CylinderGeometry(0.02, 1.35, 2.2, 3), { at: top(Math.cos(a) * 3.9, -1.2, Math.sin(a) * 3.9), turn: [PI, -a, 0], size: [0.4, 1, 1], col: '#fff6e6', rough: 0.35 }); } on(new SphereGeometry(2, 14, 10), { at: top(0.2, 3.6), col: '#ffd22e', rough: 0.8 }); on(new CylinderGeometry(0.05, 0.75, 1.5, 7), { at: top(2.4, 3.5), turn: [0, 0, -PI / 2], col: '#f08a14', rough: 0.4 }); for (const s of [1, -1]) on(new SphereGeometry(0.36, 8, 6), { at: top(1.7, 4.3, 0.9 * s), col: '#140c10', rough: 0.15 }); }
    if (id === 'sihirbaz') { hat([[0.02, -0.2], [4.6, -0.1], [5.1, 0.2], [4.7, 0.6], [3.2, 0.8], [3, 2], [3.3, 4.6], [0.02, 4.8]], { col: '#8c2a78', rough: 0.45 }); on(new CylinderGeometry(3.25, 3.35, 0.9, 22), { at: top(0, 1.3), col: '#ffc23d', rough: 0.6 }); }
    if (id === 'astronot') { on(new TorusGeometry(8.2, 1, 8, 30), { at: H(-1.6, -9.4, 0), turn: [PI / 2, 0.05, 0], col: '#c9c6d2', metal: 0.7, rough: 0.35 }); for (const x of [-1.8, 0, 1.8]) out.push(hard(new CylinderGeometry(1.35, 1.35, 7, 12), { at: [-14.4 + x * 1.5, 21.2 - Math.abs(x) * 0.3, 0], turn: [PI / 2, 0, 0], b: n('hips'), col: x ? '#f2f0f4' : '#f0701e', rough: 0.4 })); for (const s of [1, -1]) out.push(hard(new SphereGeometry(0.8, 9, 7), { at: [-14.4, 22.9, 2 * s], b: n('hips'), col: s > 0 ? '#ff3a2a' : '#3a8aff', rough: 0.4, glow: 0.7 })); }
    if (id === 'yildiz') { for (const s of [1, -1]) { on(new SphereGeometry(1, 14, 10), { at: H(7.4, 1.9, 3.1 * s), size: [0.9, 2, 2.6], turn: [0, -0.3 * s, 0], col: '#160e14', rough: 0.08 }); on(new BoxGeometry(6, 0.6, 0.5), { at: H(4, 2.8, 6 * s), turn: [0, 0.16 * s, 0], col: '#160e14', rough: 0.15 }); } on(new BoxGeometry(0.6, 0.6, 2.4), { at: H(8.4, 2.4, 0), col: '#160e14', rough: 0.15 }); for (let i = 0; i < 7; i++) { const a = (0.12 + i * 0.13) * PI, x = -1.4 - (i % 2) * 2.6; on(new CylinderGeometry(1.15, 1.15, 4, 10), { at: H(x, Math.sin(a) * 9.4, Math.cos(a) * 9.4), turn: [0, 0, PI / 2], col: i % 2 ? '#8bbdee' : '#6aa4e8', rough: 0.4 }); } }
    return { soft, out };
  };
  function* sew(id) {
    if (ready[id]) return ready[id]; const W = ROBE[id], C = W.cloth, mark = MARK[C[2]], more = dress(id); yield;
    const rugged = colour(rug, i => { const [u, v] = rugAt[i], e = Math.min(u * 15, (1 - u) * 15, v * 26, (1 - v) * 26); return e < 1.1 || (e > 1.9 && e < 2.4) || (e > 1.2 && mark(u, v)) ? C[1] : C[0]; }), hairs = W.tuft || MANE, g = join([body, rugged, tailQ, colour(tuft, () => hairs), skull, colour(wooly, () => hairs), jaw, ...bits, ...more.soft], true); yield;
    const S = new InstancedBufferGeometry(); S.setIndex(hairy(g, 0.25)); for (const k in g.attributes) S.setAttribute(k, g.attributes[k]); S.instanceCount = SHELLS; yield; const h = join([...shine, ...more.out], true); return ready[id] = { base: g, hair: S, gloss: h };
  }
  const run = g => { for (;;) { const r = g.next(); if (r.done) return r.value; } };
  const wear = id => { if (!ROBE[id]) id = 'klasik'; if (id === worn) return; const q = run(sew(id)), old = worn && ready[worn], L = ROBE[id].mane || COL; worn = id; base.geometry = q.base; hair.geometry = q.hair; gloss.geometry = q.gloss; LOCKS.forEach((l, i) => mane.setColorAt(i, cc.set(L[Math.max(0, l[1])]))); mane.instanceColor.needsUpdate = true; if (old) for (const k in old) old[k].dispose(); if (extra) { rig.head.remove(extra); extra.geometry.dispose(); extra.material.dispose(); extra = null; } if (id === 'astronot') { extra = glassBall(13.2); extra.position.set(-1.2, 0.2, 0); rig.head.add(extra); } api.costume = id; };

  // ---- how he moves
  const now = new Float32Array(LEN), from = new Float32Array(LEN), v = now, s = { id: null, k: 1, last: 0, seen: false, flap: 0, flapv: 0, py: 0, sway: 0, blink: 0 };
  const bone = (b, i) => { b.position.set(v[i], v[i + 1], 0); b.rotation.z = v[i + 2]; b.scale.set(v[i + 3], v[i + 4], 1 + (1 - v[i + 4]) * 0.7); };
  const show = (o, dt) => {
    const t = kit.time.value, calm = kit.calm, still = o.snap || calm; bone(rig.hips, 0); bone(rig.belly, 5); bone(rig.chest, 10); const y = (o.y || 0) + (o.dy || 0), vy = dt > 0 && s.last ? (y - s.py) / dt : 0; s.py = y;
    // ears, mane and tail come a moment later than the rest
    if (dt > 0 && !still && !kit.cut) { s.flapv += ((clamp(-vy * 0.0035, -0.6, 0.6) - s.flap) * 190 - s.flapv * 13) * dt; s.flap = clamp(s.flap + s.flapv * dt, -0.8, 0.8); } else s.flap = s.flapv = 0;
    const nod = still ? 0 : 0.025 * Math.sin(t * 1.3) + s.flap * 0.06; rig.head.position.set(v[15], v[16], 0); rig.head.rotation.set(still ? 0 : 0.03 * Math.sin(t * 1.3), -(o.yaw === undefined ? lerp(0.7, 0.95, v[SIT]) : o.yaw), v[17] + nod + 0.03, 'YZX'); rig.jaw.rotation.z = -v[18];
    let lid = v[19]; if (lid < 0.5 && lid > -0.8 && (t * 0.37 + 0.62) % 1 < 0.035) lid = 1; rig.lidN.rotation.z = rig.lidF.rotation.z = -lid; const w = v[20]; for (const e of [rig.eyeN, rig.eyeF, rig.lidN, rig.lidF]) e.scale.setScalar(w); rig.eyeN.rotation.y = rig.eyeF.rotation.y = v[SIT] * -0.1; rig.love.scale.setScalar(Math.max(0.001, v[LOVE]));
    rig.earN.rotation.set(-s.flap * 0.5, 0, v[WIND] * 0.12); rig.earF.rotation.set(s.flap * 0.5, 0, v[WIND] * 0.12);
    for (let j = 0; j < 4; j++) { const q = LEGS[j][0], d = LEGS[j][2], z = (j % 2 ? LEG.f.z : LEG.h.z) * d, i = L0 + j * 7, side = z * (1 + v[SIT] * (j % 2 ? -0.35 : 0.25)); rig.span(q + 'u', v[i], v[i + 1], side * 0.96, v[i + 2], v[i + 3], side, 1); rig.chain(q + 'l', q + 'u', v[i + 2], v[i + 3], side, v[i + 4], v[i + 5], side, 1); const p = rig[q + 'p']; p.position.set(v[i + 4], v[i + 5], side); p.rotation.set(0, 0, v[i + 6]); }
    let ax = v[TL0], ay = v[TL0 + 1], az = 0; for (let i = 0; i < 3; i++) { const lag = still ? 0 : (i + 1) * (s.flap * 2.2 + 0.5 * Math.sin(t * 3.1 - i * 0.9)), bx = v[TL0 + 2 + i * 2] + lag * 0.4, by = v[TL0 + 3 + i * 2] + lag * 0.5, bz = still ? 0 : (i + 1) * 0.8 * Math.sin(t * 2.2 - i * 0.8); if (i) rig.chain('t' + i, 't' + (i - 1), ax, ay, az, bx, by, bz, 1); else rig.span('t0', ax, ay, az, bx, by, bz, 1); ax = bx; ay = by; az = bz; } rig.tuft.scale.setScalar(1); rig.tuft.position.set(ax, ay, az); rig.tuft.quaternion.copy(rig.t2.quaternion).multiply(TQ);
    wind.set(-0.3 - v[WIND] * 0.16, clamp(-vy * 0.0022, -0.4, 0.5) - s.flap * 0.2, 0).multiplyScalar(v[SIT] > 0.5 ? 0.3 : 1);
  };
  const TQ = rig.t2.lay.clone().invert();
  const api = { group, rig, soot, costume: null, wear, sew, meshes: [base, hair, gloss, mane], POSES,
    // as kit.zipir.pose: x, y place, dx, dy what the pose adds, snap, soot, hide, yaw
    pose(name, frame, o) {
      const q = cook(name.replace('minnos.', ''), Math.floor(frame)); if (!q) return false; const dt = kit.dt, dx = o.dx || 0, dy = o.dy || 0; s.seen = true;
      if (o.snap || kit.snap || kit.cut || !s.id || !s.last) { now.set(q.v); now[OX] = dx; now[OY] = dy; s.k = 1; s.id = q.id; }
      else { if (q.id !== s.id) { from.set(now); s.k = 0; s.id = q.id; } s.k = Math.min(1, s.k + dt / FADE); const k = s.k; if (k >= 1) { now.set(q.v); now[OX] = dx; now[OY] = dy; } else { for (let i = 0; i < LEN; i++) now[i] = from[i] + (q.v[i] - from[i]) * k; now[OX] = from[OX] + (dx - from[OX]) * k; now[OY] = from[OY] + (dy - from[OY]) * k; } }
      show(o, dt); s.last = 1; group.position.set(o.x + now[OX], o.y + now[OY], o.z || 0); group.rotation.y = o.way || 0; soot.value = o.soot || 0; group.visible = !o.hide; return true;
    },
    coat(n) { hair.geometry.instanceCount = n; }, // how many layers of hair, as with the horse
    strip() { for (const n of ['t0', 't1', 't2', 'tuft']) rig[n].scale.setScalar(0.001); }, // tools: the tail does not count
    begin() { s.seen = false; }, end() { if (!s.seen) { group.visible = false; s.last = 0; s.id = null; } },
    sleep() { for (const k in ready) for (const g in ready[k]) ready[k][g].dispose(); mane.geometry.dispose(); mane.dispose(); }
  };
  yield* sew('klasik'); wear('klasik'); for (const m of [base, hair, gloss]) { m.frustumCulled = false; m.receiveShadow = true; m.castShadow = m === base; group.add(m); m.bind(rig.skeleton, m.matrixWorld); } rig.group.updateMatrixWorld(true); return api;
}

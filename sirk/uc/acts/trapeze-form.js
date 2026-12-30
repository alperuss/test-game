/* Forms of the act "trapeze": bar, yoke, rope, net, trampoline, towers, arrow, pearls. All hard toys out of points that carry their own colour. */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry, Mesh, DynamicDrawUsage } from '../vendor/three.js';
import { hard, join } from '../sculpt.js';
import { brass, hoopForm, v2, soft2, RED } from '../things.js';

const PI = Math.PI, SIDEWAYS = [0, 0, -PI / 2]; // a lathe lies along x then, its lower end at -x
export const PLAT = 64, NET = 20, DEEP = 32, TILE = 16, TILES = 9, MAT = 11, HOLE = 15.4; // the net is 64 deep; its tiles are 16 long; MAT: height of the cloth of a trampoline

// a line of points with some thickness: pieces of the net, cords. r may be a list
export const tube = (P, r, sides, col, o) => {
  const c = hexy(col), q = { pos: [], nor: [], col: [], si: [], sw: [], aux: [], idx: [], uv: [] }, n = P.length; o = o || {};
  for (let i = 0; i < n; i++) {
    const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
    let ux = Math.abs(ty) > 0.9 ? 1 : 0, uy = ux ? 0 : 1, uz = 0; const d = ux * tx + uy * ty; ux -= d * tx; uy -= d * ty; uz -= d * tz; const k = Math.hypot(ux, uy, uz); ux /= k; uy /= k; uz /= k; const wx = ty * uz - tz * uy, wy = tz * ux - tx * uz, wz = tx * uy - ty * ux, R = r.length ? r[i] : r;
    for (let j = 0; j < sides; j++) { const f = j / sides * PI * 2 + (o.turn || 0), x = Math.cos(f), y = Math.sin(f), nx = ux * x + wx * y, ny = uy * x + wy * y, nz = uz * x + wz * y, s = o.shade ? o.shade(i, j) : 1; q.pos.push(P[i][0] + nx * R, P[i][1] + ny * R, P[i][2] + nz * R); q.nor.push(nx, ny, nz); q.col.push(c[0] * s, c[1] * s, c[2] * s); q.si.push(0, 0, 0, 0); q.sw.push(1, 0, 0, 0); q.aux.push(o.rough === undefined ? 0.85 : o.rough, 0, o.glow || 0); q.uv.push(j / sides, i * 0.4); }
  }
  for (let i = 0; i + 1 < n; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides; q.idx.push(a, b, a + sides, b, b + sides, a + sides); } return q;
};
const hexy = h => hard(new BoxGeometry(1, 1, 1), { col: h }).col.slice(0, 3);
const band = n => Math.floor(n) % 4 < 2 ? 1 : 0; // two ribbons wind up a post of eight sides
const twist = (i, j) => (i + j) % 3 ? 1 : 0.42; // two dark furrows wind around a rope of six sides
// how high the net lies: it hangs a little between its two edges
export const netHigh = z => NET + 3.6 * (z / DEEP) * (z / DEEP);
const across = x => { const l = []; for (let z = -DEEP; z <= DEEP; z += 8) l.push([x, netHigh(z), z]); return l; };

export function* forms(kit) {
  const T = kit.things, put = (n, p, k, o) => T.add(n, p, k, o), dark = { col: '#5a4a48', rough: 0.35, metal: 1 };
  if (!T.many.hoop) put('hoop', hoopForm(), 7, { shadow: false }); yield;
  // ---- the bar: turned wood, taped in the middle, red leather and brass at its ends. 27 long, 5 thick, as the rules have it
  const rod = [hard(new LatheGeometry(v2([[2.1, -9.6], [2.25, -5.5], [2.3, -1.95], [2.36, -1.85], [2.36, -1.2], [2.3, -1.1], [2.3, 1.1], [2.36, 1.2], [2.36, 1.85], [2.3, 1.95], [2.25, 5.5], [2.1, 9.6]]), 12), { turn: SIDEWAYS, col: '#f2c078', rough: 0.5, glow: 0.3, paint: (p, u, c) => { const y = Math.abs(p[1]), g = 0.8 + 0.16 * Math.sin(p[1] * 0.9 + Math.sin(u[0] * PI * 4) * 1.4) + 0.1 * Math.sin(u[0] * PI * 2 * 5 + p[1] * 0.4); if (y > 1.2 && y < 1.9) { c[0] = 0.62; c[1] = 0.03; c[2] = 0.03; } else { c[0] = 0.86 * g; c[1] = 0.44 * g * g; c[2] = 0.12 * g * g; } } })];
  for (const s of [-1, 1]) rod.push(hard(new LatheGeometry(soft2([[2.35, 0], [2.62, 0.4], [2.5, 1.2], [2.62, 2], [2.5, 2.8], [2.6, 3.6], [2.3, 4]], 9), 13), { at: [s * 8.4 + (s < 0 ? -4 : 0), 0, 0], turn: SIDEWAYS, col: '#d8182f', rough: 0.55, glow: 0.35, paint: (p, u, c) => { const w = 0.8 + 0.3 * Math.sin(p[1] * 7.8); c[0] *= w; c[1] *= w; c[2] *= w; } }),
    brass(new LatheGeometry(soft2(s > 0 ? [[2.3, 0], [2.75, 0.25], [2.6, 0.8], [1.7, 1.25], [0.02, 1.4]] : [[0.02, -1.4], [1.7, -1.25], [2.6, -0.8], [2.75, -0.25], [2.3, 0]], 6), 13), { at: [s * 12.2, 0, 0], turn: SIDEWAYS }), brass(new TorusGeometry(2.55, 0.42, 5, 13), { at: [s * 7, 0, 0], turn: [0, PI / 2, 0] }), brass(new TorusGeometry(0.95, 0.3, 4, 9), { at: [s * 7, 3.1, 0] }));
  put('tz.sopa3', rod, 9); yield;
  // ---- the yoke it hangs on: a painted beam with two brass rolls
  const yoke = [hard(new LatheGeometry(soft2([[0.02, -9.4], [1.3, -9.2], [1.9, -8], [1.5, -6.2], [1.7, -3], [2.1, 0], [1.7, 3], [1.5, 6.2], [1.9, 8], [1.3, 9.2], [0.02, 9.4]], 18), 10), { turn: SIDEWAYS, col: '#c0182e', rough: 0.5, glow: 0.2, paint: (p, u, c) => { const a = Math.abs(p[1]); if (a < 1.1 || (a > 4.2 && a < 5)) { c[0] = 0.8; c[1] = 0.55; c[2] = 0.22; } } })];
  for (const s of [-1, 1]) yoke.push(brass(new SphereGeometry(1.7, 9, 6), { at: [s * 9.8, 0, 0], size: [0.8, 1, 1] }), brass(new CylinderGeometry(2.4, 2.4, 1.1, 14), { at: [s * 7, 0, 0], turn: [PI / 2, 0, 0], size: [1, 3.4, 1] }), hard(new CylinderGeometry(0.8, 0.8, 4.6, 8), { at: [s * 7, 0, 0], turn: [PI / 2, 0, 0], ...dark }));
  put('tz.yoke', yoke, 9, { shadow: false }); yield;
  // ---- rope: ten units in one piece, stretched to the length that is needed
  const up = []; for (let i = 0; i <= 8; i++) up.push([0, i * 1.25, 0]); put('tz.halat', [tube(up, 0.62, 6, '#f0d09a', { shade: twist, rough: 0.9, glow: 0.16 })], 190, { shadow: false });
  // ---- the net: 16 units of it, meshes of 16, a thick red and white rope on both edges
  put('tz.ag3', netTile(0), 34, { shadow: false });
  const post = []; for (const s of [-1, 1]) { const z = s * (DEEP + 2.4); post.push(hard(new CylinderGeometry(0.95, 1.2, 25.5, 8, 9), { at: [0, 12.7, z], each: true, col: '#fff', rough: 0.55, paint: (p, u, c) => { const k = band(u[0] * 8 + (1 - u[1]) * 9); c[0] = k ? 0.78 : 0.5; c[1] = k ? 0.56 : 0.014; c[2] = k ? 0.3 : 0.024; } }), brass(new SphereGeometry(1.75, 10, 8), { at: [0, 26.4, z] }), brass(new CylinderGeometry(2.6, 3, 0.9, 12), { at: [0, 0.45, z] }), tube([[0, 25, z], [0, 0.4, z + s * 15]], 0.32, 4, '#e8cf9c', {}), brass(new CylinderGeometry(0.5, 0.35, 3.2, 6), { at: [0, 0.8, z + s * 15.4], turn: [s * 0.5, 0, 0] })); }
  put('tz.direk3', post, 14, { shadow: false }); put('tz.enine', [tube(across(0), 0.7, 5, '#d8b070', { rough: 0.9 })], 10, { shadow: false }); yield;
  yield* trampoline(put); yield* towers(put);
  // ---- arrow at the edge: "the next bar is over there"
  put('tz.ok3', [hard(new CylinderGeometry(0.02, 4.4, 6.4, 22), { at: [2.6, 0, 0], turn: SIDEWAYS, size: [1, 1, 0.62], col: '#ffc53a', rough: 0.3, metal: 0.5, glow: 0.55 }), hard(new CylinderGeometry(4.5, 4.3, 0.8, 22), { at: [-0.8, 0, 0], turn: SIDEWAYS, size: [1, 1, 0.62], col: '#c8142c', rough: 0.4, glow: 0.3 }), hard(new CylinderGeometry(1.7, 1.7, 5, 14), { at: [-3.4, 0, 0], turn: SIDEWAYS, size: [1, 1, 0.62], col: '#ffc53a', rough: 0.3, metal: 0.5, glow: 0.5 }), hard(new SphereGeometry(1.75, 12, 8), { at: [-5.9, 0, 0], size: [0.7, 1, 0.62], col: '#c8142c', rough: 0.4, glow: 0.3 })], 1, { shadow: false });
  // ---- pearls of light: the way he would fly now
  put('tz.inci', [hard(new SphereGeometry(1.5, 12, 9), { col: '#fff', rough: 0.2, glow: 1.25 })], 14, { shadow: false }); yield;
}

/* one tile, its left edge at x. fine: more points, for the soft one. All strands lie in the plane of the net */
export const netTile = (x, fine) => {
  const l = [], H = 8, col = '#efe2c8';
  for (let i = 0; i < 2; i++) for (let j = 0; j < 8; j++) { const up = (i + j) % 2, z0 = -DEEP + j * H, a = [x + i * H, netHigh(z0 + (up ? H : 0)), z0 + (up ? H : 0)], b = [x + (i + 1) * H, netHigh(z0 + (up ? 0 : H)), z0 + (up ? 0 : H)]; l.push(tube(fine ? [a, [(a[0] + b[0]) / 2, netHigh((a[2] + b[2]) / 2), (a[2] + b[2]) / 2], b] : [a, b], 0.34, 4, col, { rough: 0.95, glow: 0.05 })); }
  for (let i = 0; i < 2; i++) for (let j = 1; j < 8; j++) if ((i + j) % 2 === 0) l.push(hard(new SphereGeometry(0.66, 4, 2), { at: [x + i * H, netHigh(-DEEP + j * H), -DEEP + j * H], col, rough: 0.95 })); // knots
  for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 8; i++) p.push([x + i * 2, netHigh(DEEP), s * DEEP]); const e = tube(p, 1.05, 5, '#fff', { rough: 0.85, glow: 0.06 }); for (let i = 0; i <= 8; i++) for (let j = 0; j < 5; j++) { const k = (i * 5 + j) * 3, r = (i + j + 9) % 4 < 2; e.col[k] = r ? 0.68 : 0.88; e.col[k + 1] = r ? 0.012 : 0.76; e.col[k + 2] = r ? 0.03 : 0.55; } l.push(e); }
  return l;
};

function* trampoline(put) {
  // a ring with padding round it, a blue cloth on springs, steel legs. From the side: 41 wide, 13 high, as the rules have it
  const pad = hard(new TorusGeometry(17.5, 1.75, 9, 40), { at: [0, 9.9, 0], turn: [PI / 2, 0, 0], size: [1, 1, 1.05], col: '#fff', rough: 0.5, glow: 0.05, paint: (p, u, c) => { const k = Math.floor(u[0] * 12 + 0.5) % 2; if (k) { c[0] = 0.8; c[1] = 0.66; c[2] = 0.42; } else { c[0] = 0.62; c[1] = 0.012; c[2] = 0.03; } } }), l = [pad];
  l.push(brass(new TorusGeometry(15.9, 0.42, 5, 40), { at: [0, 10.4, 0], turn: [PI / 2, 0, 0] })); for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2; l.push(hard(new BoxGeometry(1.7, 0.34, 0.5), { at: [Math.cos(a) * 15.4, 10.7, Math.sin(a) * 15.4], turn: [0, -a, 0], col: '#ffe2a0', rough: 0.3, metal: 1 })); }
  for (const [x, X, z] of [[14.6, 11.4, 8.5], [5.6, 5, 15.5]]) for (const s of [-1, 1]) for (const k of [-1, 1]) l.push(tube([[s * x, 9.6, k * z], [s * (x * 0.55 + X * 0.45), 5, k * z * 1.02], [s * X, 0.7, k * z]], 0.95, 7, '#2f6ad0', { rough: 0.35, glow: 0.05 }), hard(new SphereGeometry(1.5, 9, 6), { at: [s * X, 0.8, k * z], size: [1.15, 0.8, 1.15], col: '#241c26', rough: 0.8 }));
  put('tz.sicra', l, 4); yield; put('tz.bez', [clothForm()], 4, { shadow: false }); yield;
}
/* the cloth of a trampoline, rings of points round its middle (y = MAT). weights(at) says how far each point goes down when somebody
   stands at x = at: most under his feet, nothing at the rim */
const RINGS = 9, SPOKES = 28;
export const clothForm = () => {
  const q = { pos: [], nor: [], col: [], si: [], sw: [], aux: [], idx: [], uv: [] }, B = hexy('#2a6cf0'), Y = hexy('#ffc233'), W = hexy('#fff2d8');
  for (let i = 0; i <= RINGS; i++) for (let j = 0; j < SPOKES; j++) { const r = HOLE * i / RINGS, a = j / SPOKES * PI * 2, k = i < 3 ? Y : i === 3 ? W : i === 7 ? W : B, s = 0.9 + 0.12 * Math.sin(a * 7 + i); q.pos.push(Math.cos(a) * r, MAT, Math.sin(a) * r); q.nor.push(0, 1, 0); q.col.push(k[0] * s, k[1] * s, k[2] * s); q.si.push(0, 0, 0, 0); q.sw.push(1, 0, 0, 0); q.aux.push(0.7, 0, 0.1); q.uv.push(Math.cos(a) * r * 0.06, Math.sin(a) * r * 0.06); }
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SPOKES; j++) { const a = i * SPOKES + j, b = i * SPOKES + (j + 1) % SPOKES; q.idx.push(a, b, a + SPOKES, b, b + SPOKES, a + SPOKES); } return q;
};
// the same cloth and a piece of the net as meshes of their own, whose points move while somebody is on them
export const softCloth = kit => {
  const g = join([clothForm()]), P = g.attributes.position, w = new Float32Array(P.count), m = new Mesh(g, kit.mats.thing); P.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.receiveShadow = true; m.visible = false; let was = null;
  // d: how far down (below 0: it swings up), at: where
  m.userData.bend = (d, at) => {
    if (at !== was) { was = at; for (let i = 0; i < P.count; i++) { const dx = P.getX(i) - at, z = P.getZ(i), l = Math.hypot(dx, z); if (l < 0.01) { w[i] = 1; continue; } const ux = dx / l, uz = z / l, b = at * ux, far = -b + Math.sqrt(Math.max(0, b * b - at * at + HOLE * HOLE)), u = Math.min(1, l / far); w[i] = 1 - u * u; } }
    for (let i = 0; i < P.count; i++) P.setY(i, MAT - d * w[i]); P.needsUpdate = true;
  }; return m;
};
export const softNet = kit => {
  const from = []; let n = 0; const list = []; const add = (l, i, kind) => { let k = 0; for (const q of l) { k += q.pos.length / 3; list.push(q); } from.push([n, n + k, i, kind]); n += k; };
  for (let i = 0; i < TILES; i++) { add(netTile(i * TILE, true), i, 0); add([tube(across(i * TILE), 0.7, 5, '#d8b070', { rough: 0.9 })], i, 1); } add([tube(across(TILES * TILE), 0.7, 5, '#d8b070', { rough: 0.9 })], TILES, 1);
  const g = join(list), P = g.attributes.position, rest = P.array.slice(), m = new Mesh(g, kit.mats.thing); P.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.receiveShadow = true; m.visible = false;
  // here[i]: is there a net in tile i? The rest is folded up into one point under the ground. depth at x (from the left edge of the piece): what lies in it is `wide` to both sides
  m.userData.bend = (depth, x, here) => {
    const a = P.array; for (let k = 0; k < from.length; k++) { const f = from[k], i = f[2], on = f[3] ? (i > 0 && here[i - 1]) !== (i < TILES && here[i]) && i > 0 && i < TILES : here[i]; for (let v = f[0]; v < f[1]; v++) { const p = v * 3; if (!on) { a[p] = 0; a[p + 1] = -60; a[p + 2] = 0; continue; } a[p] = rest[p]; a[p + 2] = rest[p + 2]; a[p + 1] = rest[p + 1] - depth * give(rest[p] - x, rest[p + 2]); } } P.needsUpdate = true;
  }; return m;
};
const give = (x, z) => { let u = (Math.abs(x) - 8) / 48, v = (Math.abs(z) - 5) / (DEEP - 5); u = u < 0 ? 0 : u > 1 ? 1 : u; v = v < 0 ? 0 : v > 1 ? 1 : v; const a = 1 - u, b = 1 - v; return a * a * (1 + u) * b * (1 + 0.6 * v); };

function* towers(put) {
  const leg = (x, z) => [hard(new CylinderGeometry(1.35, 1.6, PLAT - 3, 8, 18), { at: [x, (PLAT - 3) / 2, z], each: true, col: '#fff', rough: 0.5, paint: (p, u, c) => { const k = band(u[0] * 8 + (1 - u[1]) * 18); if (k) { c[0] = 0.8; c[1] = 0.6; c[2] = 0.34; } else { c[0] = 0.5; c[1] = 0.012; c[2] = 0.028; } } }), brass(new CylinderGeometry(2, 2.6, 1.6, 12), { at: [x, 0.8, z] }), brass(new TorusGeometry(1.7, 0.45, 5, 12), { at: [x, PLAT - 7, z], turn: [PI / 2, 0, 0] })];
  const tower = (x0, x1, ladders) => { // a platform of planks, its upper side at 64, a red cloth with golden tips around it, ladders below
    const w = x1 - x0, m = (x0 + x1) / 2, D = DEEP + 6, l = [], n = Math.round(w / 6.4); let k = 5; const r = () => { k = (k * 16807) % 2147483647; return k / 2147483647; };
    for (let i = 0; i < n; i++) { const s = 0.82 + r() * 0.3; l.push(hard(new BoxGeometry(w / n - 0.35, 1.7, D * 2 - 1), { at: [x0 + (i + 0.5) * w / n, PLAT - 0.9, 0], col: '#b9783e', rough: 0.72, paint: (p, u, c) => { const g = s * (0.9 + 0.12 * Math.sin(p[2] * 0.8 + i * 2)); c[0] *= g; c[1] *= g * g; c[2] *= g * g; } })); }
    l.push(hard(new BoxGeometry(w - 1, 3, D * 2 - 2), { at: [m, PLAT - 3.2, 0], col: '#4a2612', rough: 0.9 })); for (const s of [-1, 1]) l.push(brass(new CylinderGeometry(0.75, 0.75, w + 0.6, 10), { at: [m, PLAT - 0.4, s * D], turn: SIDEWAYS }), brass(new CylinderGeometry(0.75, 0.75, D * 2, 8), { at: [s > 0 ? x1 : x0, PLAT - 0.4, 0], turn: [PI / 2, 0, 0] })), [x0, x1].forEach(x => l.push(brass(new SphereGeometry(1.35, 9, 7), { at: [x, PLAT - 0.4, s * D] })));
    // the cloth: a band and pennants with a golden bead at each tip, on the front and on both small sides
    const rim = (len, place) => { const c = Math.round(len / 6.3), s = len / c; l.push(hard(new BoxGeometry(len, 3.4, 0.5), { ...place(0, PLAT - 2.8), col: '#c4162c', rough: 0.85 })); for (let i = 0; i < c; i++) { const u = -len / 2 + (i + 0.5) * s, at = place(u, PLAT - 6.2); const flag = new CylinderGeometry(s * 0.577, 0.05, 3.9, 3, 1).toNonIndexed(); flag.computeVertexNormals(); l.push(hard(flag, { at: at.at, turn: [0, at.turn[1] + PI, 0], size: [1, 1, 0.22], col: i % 2 ? '#f7dfb2' : '#d0182e', rough: 0.85, glow: 0.12 }), brass(new SphereGeometry(0.62, 7, 5), { at: place(u, PLAT - 8.4).at }), brass(new SphereGeometry(0.75, 6, 4), { at: place(u, PLAT - 2.8).at })); } };
    rim(w, (u, y) => ({ at: [m + u, y, D + 0.2], turn: [0, 0, 0] })); rim(D * 2, (u, y) => ({ at: [x0 - 0.2, y, u], turn: [0, -PI / 2, 0] })); rim(D * 2, (u, y) => ({ at: [x1 + 0.2, y, u], turn: [0, PI / 2, 0] }));
    for (const x of ladders) for (const s of [-1, 1]) { const z = s * (D - 2.2); l.push(...leg(x - 10, z), ...leg(x + 10, z)); for (let y = 7; y < PLAT - 9; y += 8) l.push(hard(new CylinderGeometry(0.72, 0.72, 20, 7), { at: [x, y, z], turn: SIDEWAYS, col: '#e8b878', rough: 0.55 })); } return l;
  };
  put('tz.kule3', tower(-18.5, 18.5, [0]), 1); yield; put('tz.varis3', tower(-31.5, 31.5, [-12.5, 13.5]), 1); yield;
}

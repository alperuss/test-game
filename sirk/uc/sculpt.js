/* Sculpt: soft bodies out of round pieces that melt into each other, with skin weights; hard
   pieces out of turned and bent forms. All end in one kind of piece {pos, nor, col, si, sw, aux, idx},
   so that a whole figure needs few draw calls. aux of a point = roughness, metal, glow (hard) or length of the hair (soft);
   a negative roughness means: never sooty (eyes). */
import { BufferGeometry, BufferAttribute, Matrix4, Vector3, Euler, Quaternion, Color, Group, Bone, Skeleton } from './vendor/three.js';

const smin = (a, b, k) => { if (k <= 0) return a < b ? a : b; const h = Math.max(k - Math.abs(a - b), 0) / k; return (a < b ? a : b) - h * h * k * 0.25; };
export const lin = hex => { const c = new Color(hex); return [c.r, c.g, c.b]; };

/* part: {e: [x,y,z, rx,ry,rz], turn: [ax,ay,az]}  ellipsoid
         {c: [x,y,z,r, x,y,z,r]}                   rounded cone
   + k: how far it melts, b: bone, col, fur: length of the hair, cut: true takes away */
const prepare = p => {
  const q = { ...p, k: p.k === undefined ? 2.5 : p.k, col: lin(p.col || '#fff'), fur: p.fur === undefined ? 1 : p.fur };
  if (p.e) {
    const [x, y, z, rx, ry, rz] = p.e, m = new Matrix4(); if (p.turn) m.makeRotationFromEuler(new Euler(...p.turn)).transpose(); const E = p.turn ? m.elements : null;
    q.d = (X, Y, Z) => {
      let a = X - x, b = Y - y, c = Z - z;
      if (E) { const u = E[0] * a + E[4] * b + E[8] * c, v = E[1] * a + E[5] * b + E[9] * c, w = E[2] * a + E[6] * b + E[10] * c; a = u; b = v; c = w; }
      const i = a / rx, j = b / ry, l = c / rz, k0 = Math.sqrt(i * i + j * j + l * l), g = Math.sqrt(i * i / rx / rx + j * j / ry / ry + l * l / rz / rz);
      return k0 < 1e-4 ? -Math.min(rx, ry, rz) : k0 * (k0 - 1) / g;
    };
    const R = Math.max(rx, ry, rz); q.box = p.turn ? [x - R, y - R, z - R, x + R, y + R, z + R] : [x - rx, y - ry, z - rz, x + rx, y + ry, z + rz];
  } else {
    const [ax, ay, az, ra, bx, by, bz, rb] = p.c, ux = bx - ax, uy = by - ay, uz = bz - az, L = ux * ux + uy * uy + uz * uz || 1e-6;
    q.d = (X, Y, Z) => { const a = X - ax, b = Y - ay, c = Z - az, h = Math.min(1, Math.max(0, (a * ux + b * uy + c * uz) / L)), i = a - ux * h, j = b - uy * h, l = c - uz * h; return Math.sqrt(i * i + j * j + l * l) - (ra + (rb - ra) * h); };
    q.box = [Math.min(ax - ra, bx - rb), Math.min(ay - ra, by - rb), Math.min(az - ra, bz - rb), Math.max(ax + ra, bx + rb), Math.max(ay + ra, by + rb), Math.max(az + ra, bz + rb)];
  }
  return q;
};
const CORNER = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], EDGE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];

/* One melted body. cell: size of the net, soft: how wide bones share the skin, blend: how wide colours do, ao: reach of the
   baked shade, paint(x, y, z, normal, rgb, hair) changes the colour and may return another length of hair.
   The piece also has field(x, y, z) (distance to the skin) and share(x, y, z) (bones there), for cloth that lies on it. */
export const melt = (list, opts) => {
  const o = Object.assign({ cell: 1.2, soft: 2.2, ao: 4, rough: 1, blend: 0.8 }, opts), P = list.map(prepare), h = o.cell, B = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
  for (const p of P) if (!p.cut) for (let i = 0; i < 3; i++) { B[i] = Math.min(B[i], p.box[i] - h * 1.6); B[i + 3] = Math.max(B[i + 3], p.box[i + 3] + h * 1.6); }
  const mix = (L, x, y, z) => { let d = 1e9; for (let i = 0; i < L.length; i++) { const p = L[i]; if (!p.cut) d = smin(d, p.d(x, y, z), d > 1e8 ? 0 : p.k); } for (let i = 0; i < L.length; i++) { const p = L[i]; if (p.cut) d = -smin(-d, p.d(x, y, z), p.k); } return d; };
  const field = (x, y, z) => mix(P, x, y, z), n3 = [0, 1, 2].map(i => Math.ceil((B[i + 3] - B[i]) / h) + 1), [nx, ny, nz] = n3, N3 = nx * ny * nz, V = new Float32Array(N3).fill(1e9), at = (i, j, k) => i + nx * (j + ny * k);
  // every piece only asks the part of the net it can reach
  for (const cut of [false, true]) for (const p of P) { if (!!p.cut !== cut) continue; const m = p.k + h * 2.2, a = [0, 1, 2].map(i => Math.max(0, Math.floor((p.box[i] - m - B[i]) / h))), b = [0, 1, 2].map(i => Math.min(n3[i] - 1, Math.ceil((p.box[i + 3] + m - B[i]) / h)));
    for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0]; i <= b[0]; i++) { const q = at(i, j, k), d = p.d(B[0] + i * h, B[1] + j * h, B[2] + k * h), v = V[q]; V[q] = cut ? -smin(-v, d, p.k) : smin(v, d, v > 1e8 ? 0 : p.k); } }
  const id = new Int32Array(N3).fill(-1), pos = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const s = V[at(i, j, k)] < 0; if ((V[at(i + 1, j, k)] < 0) === s && (V[at(i, j + 1, k)] < 0) === s && (V[at(i + 1, j + 1, k)] < 0) === s && (V[at(i, j, k + 1)] < 0) === s && (V[at(i + 1, j, k + 1)] < 0) === s && (V[at(i, j + 1, k + 1)] < 0) === s && (V[at(i + 1, j + 1, k + 1)] < 0) === s) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const e of EDGE) { const a = CORNER[e[0]], b = CORNER[e[1]], va = V[at(i + a[0], j + a[1], k + a[2])], vb = V[at(i + b[0], j + b[1], k + b[2])]; if ((va < 0) === (vb < 0)) continue; const t = va / (va - vb); x += a[0] + (b[0] - a[0]) * t; y += a[1] + (b[1] - a[1]) * t; z += a[2] + (b[2] - a[2]) * t; n++; }
    id[at(i, j, k)] = pos.length / 3; pos.push(B[0] + (i + x / n) * h, B[1] + (j + y / n) * h, B[2] + (k + z / n) * h);
  }
  const quad = (a, b, c, d, flip) => { if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = V[at(i, j, k)] < 0;
    if (v !== V[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], !v);
    if (v !== V[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], !v);
    if (v !== V[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], !v);
  }
  // onto the true surface, normals from the field, colour and bones from the pieces nearby
  const share = (L, x, y, z) => { const w = new Map(); for (const p of L) { if (p.cut) continue; const u = Math.exp(-Math.max(0, p.d(x, y, z)) / o.soft * 1.8) + 1e-6; w.set(p.b || 0, Math.max(w.get(p.b || 0) || 0, u)); } const top = [...w].sort((a, c) => c[1] - a[1]).slice(0, 4); let s = 0; for (const t of top) s += t[1]; while (top.length < 4) top.push([0, 0]); return top.map(t => [t[0], t[1] / s]); };
  const N = pos.length / 3, nor = [], col = [], si = [], sw = [], aux = [], E = 0.06, AO = [0, 0.42, 0.26, 0.2]; let gx, gy, gz, l;
  for (let v = 0; v < N; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2]; const m = o.ao + 1.5, L = P.filter(p => { const b = p.box, k = m + p.k; return x > b[0] - k && x < b[3] + k && y > b[1] - k && y < b[4] + k && z > b[2] - k && z < b[5] + k; });
    const grad = () => { gx = mix(L, x + E, y, z) - mix(L, x - E, y, z); gy = mix(L, x, y + E, z) - mix(L, x, y - E, z); gz = mix(L, x, y, z + E) - mix(L, x, y, z - E); l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; };
    grad(); { const d = Math.max(-h, Math.min(h, mix(L, x, y, z) / Math.max(0.6, l / E / 2))) * 0.9; x -= gx * d; y -= gy * d; z -= gz * d; } grad();
    pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; nor.push(gx, gy, gz);
    let sum = 0, r = 0, g = 0, b = 0, fur = 0; for (const p of L) { if (p.cut) continue; const a = Math.exp(-Math.max(0, p.d(x, y, z)) / o.blend * 1.8) + 1e-7; sum += a; r += p.col[0] * a; g += p.col[1] * a; b += p.col[2] * a; fur += p.fur * a; }
    for (const t of share(L, x, y, z)) { si.push(t[0]); sw.push(t[1]); }
    const c = [r / sum, g / sum, b / sum]; let len = fur / sum, ao = 1; for (let i = 1; i <= 3; i++) { const q = o.ao * i / 3; ao -= Math.max(0, q - mix(L, x + gx * q, y + gy * q, z + gz * q)) / q * AO[i]; }
    if (o.paint) { const q = o.paint(x, y, z, [gx, gy, gz], c, len); if (q !== undefined) len = q; }
    ao = Math.max(0.25, ao); col.push(c[0] * ao, c[1] * ao, c[2] * ao); aux.push(o.rough, 0, len);
  }
  return { pos, nor, col, si, sw, aux, idx, uv: null, field, share: (x, y, z) => share(P, x, y, z) };
};

/* A sheet of cloth: point(u, v) gives the place, colour(u, v) or col the colour, shade(u, v) dark folds, share(x, y, z) or b the bones. */
export const sheet = (nu, nv, point, o) => {
  const r = { pos: [], nor: [], col: [], si: [], sw: [], aux: [], idx: [], uv: [] }, a = new Vector3(), b = new Vector3(), c = new Vector3(), e = 0.004;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, p = point(u, v); a.set(...p); b.set(...point(Math.min(1, u + e), v)).sub(c.set(...point(Math.max(0, u - e), v))); c.set(...point(u, Math.min(1, v + e))); c.sub(new Vector3(...point(u, Math.max(0, v - e)))); b.cross(c).normalize(); if (o.flip) b.negate();
    r.pos.push(...p); r.nor.push(b.x, b.y, b.z); const k = lin(o.colour ? o.colour(u, v) : o.col), s = o.shade ? o.shade(u, v) : 1; r.col.push(k[0] * s, k[1] * s, k[2] * s);
    const w = o.share ? o.share(...p) : [[o.b || 0, 1], [0, 0], [0, 0], [0, 0]]; for (const t of w) { r.si.push(t[0]); r.sw.push(t[1]); }
    r.aux.push(o.rough === undefined ? 1 : o.rough, o.metal || 0, typeof o.fur === 'function' ? o.fur(u, v) : o.fur || 0); r.uv.push(u, v);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j * (nu + 1) + i, l = k + nu + 1; if (o.flip) r.idx.push(k, l, k + 1, k + 1, l, l + 1); else r.idx.push(k, k + 1, l, k + 1, l + 1, l); }
  return r;
};

/* A hard piece: any geometry of the library, put in place, one colour, one bone. o: {at, turn, size, col, b, rough, metal, glow,
   rep: how often the brush strokes repeat, paint(point, uv, rgb, normal), each: every face has one colour, painted by its middle} */
export const hard = (geo, o) => {
  const m = new Matrix4().compose(new Vector3(...(o.at || [0, 0, 0])), new Quaternion().setFromEuler(new Euler(...(o.turn || [0, 0, 0]))), new Vector3(...(o.size || [1, 1, 1])));
  const g = o.each && geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, N = p.count, v = new Vector3(), nm = m.clone().invert().transpose();
  const c0 = lin(o.col || '#fff'), r = { pos: [], nor: [], col: [], si: [], sw: [], aux: [], idx: [], uv: [] }; nm.setPosition(0, 0, 0); const E = nm.elements; E[3] = E[7] = E[11] = 0;
  for (let i = 0; i < N; i++) {
    const raw = [p.getX(i), p.getY(i), p.getZ(i)]; v.set(...raw).applyMatrix4(m); r.pos.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix4(nm).normalize(); r.nor.push(v.x, v.y, v.z);
    const c = c0.slice(); if (o.paint) { let w = u ? [u.getX(i), u.getY(i)] : [0, 0]; if (o.each) { const k = i - i % 3; w = [(u.getX(k) + u.getX(k + 1) + u.getX(k + 2)) / 3, (u.getY(k) + u.getY(k + 1) + u.getY(k + 2)) / 3]; } o.paint(raw, w, c, v); }
    r.col.push(...c); r.si.push(o.b || 0, 0, 0, 0); r.sw.push(1, 0, 0, 0); r.aux.push(o.rough === undefined ? 0.5 : o.rough, o.metal || 0, o.glow || 0); r.uv.push(u ? u.getX(i) * (o.rep || 1) : 0, u ? u.getY(i) * (o.rep || 1) : 0);
  }
  if (g.index) r.idx = Array.from(g.index.array); else for (let i = 0; i < N; i++) r.idx.push(i);
  if (m.determinant() < 0) for (let i = 0; i < r.idx.length; i += 3) { const t = r.idx[i]; r.idx[i] = r.idx[i + 1]; r.idx[i + 1] = t; }
  geo.dispose(); return r;
};

// all pieces in one geometry; skin: with bones
export const join = (list, skin) => {
  let n = 0, m = 0; for (const q of list) { n += q.pos.length / 3; m += q.idx.length; }
  const g = new BufferGeometry(), F = (k, s) => { const a = new Float32Array(n * s); let i = 0; for (const q of list) { if (q[k]) a.set(q[k], i); i += q.pos.length / 3 * s; } return new BufferAttribute(a, s); };
  g.setAttribute('position', F('pos', 3)); g.setAttribute('normal', F('nor', 3)); g.setAttribute('color', F('col', 3)); g.setAttribute('aux', F('aux', 3)); g.setAttribute('uv', F('uv', 2));
  if (skin) { const a = new Uint16Array(n * 4); let i = 0; for (const q of list) { a.set(q.si, i); i += q.si.length; } g.setAttribute('skinIndex', new BufferAttribute(a, 4)); g.setAttribute('skinWeight', F('sw', 4)); }
  const x = new (n > 65535 ? Uint32Array : Uint16Array)(m); let b = 0, i = 0; for (const q of list) { for (const v of q.idx) x[i++] = v + b; b += q.pos.length / 3; }
  g.setIndex(new BufferAttribute(x, 1)); return g;
};
// the faces that carry hair longer than `least`: only they get the skins of the fur
export const hairy = (g, least) => { const len = g.attributes.aux, x = g.index.array, some = []; for (let i = 0; i < x.length; i += 3) if (len.getZ(x[i]) > least) some.push(x[i], x[i + 1], x[i + 2]); return new BufferAttribute(new (x.constructor)(some), 1); };

// puts a finished piece somewhere else (before joining)
export const move = (q, m) => { const v = new Vector3(), n = new Matrix4().extractRotation(m); for (let i = 0; i < q.pos.length; i += 3) { v.set(q.pos[i], q.pos[i + 1], q.pos[i + 2]).applyMatrix4(m); q.pos[i] = v.x; q.pos[i + 1] = v.y; q.pos[i + 2] = v.z; v.set(q.nor[i], q.nor[i + 1], q.nor[i + 2]).applyMatrix4(n); q.nor[i] = v.x; q.nor[i + 1] = v.y; q.nor[i + 2] = v.z; } return q; };

/* Bones side by side, not one inside the other: each is told its place and turn in the figure's own space. Small parts (jaw,
   lids, hat) may hang on another one, then place and turn count from there.
   rest: {name: [x, y, z, on]} a point, or {name: [x, y, z, , X, Y, Z]} a piece of a limb from one point to another: rig.span(name, a, b) lays it between two new points. */
const X = new Vector3(1, 0, 0), D = new Vector3(), D2 = new Vector3(), Q0 = new Quaternion(), Q1 = new Quaternion();
export class Rig {
  static all = []; // every skeleton there is: words look here for figures they must not lie on (Uc.gap)
  constructor(rest) {
    Rig.all.push(this); this.group = new Group(); this.at = {}; this.bones = [];
    for (const n in rest) { const b = new Bone(), r = rest[n]; b.position.set(r[0], r[1], r[2]); if (r[3]) { const q = rest[r[3]]; b.position.set(r[0] - q[0], r[1] - q[1], r[2] - q[2]); this[r[3]].add(b); } else this.group.add(b);
      if (r.length > 4) { D.set(r[4] - r[0], r[5] - r[1], r[6] - r[2]); b.long = D.length(); b.way = D.clone().normalize(); b.lay = new Quaternion().setFromUnitVectors(X, b.way); b.quaternion.copy(b.lay); }
      b.rest = b.position.clone(); this.at[n] = this.bones.length; this.bones.push(b); this[n] = b; }
    this.group.updateMatrixWorld(true); this.skeleton = new Skeleton(this.bones);
  }
  n(name) { return this.at[name]; }
  // fat: how much of the change in length goes into the thickness
  span(name, ax, ay, az, bx, by, bz, fat) { const b = this[name]; D.set(bx - ax, by - ay, bz - az); const l = Math.max(0.6, D.length()), s = l / b.long; D.divideScalar(l); b.position.set(ax, ay, az); b.quaternion.copy(b.lay).premultiply(Q0.setFromUnitVectors(b.way, D)); const f = fat || 1; b.scale.set(s, f, f); return b; }
  // the same for the lower piece of a limb: it turns with the upper one first, so that the skin between them is not wrung
  chain(name, upper, ax, ay, az, bx, by, bz, fat) { const b = this[name], u = this[upper]; D.set(bx - ax, by - ay, bz - az); const l = Math.max(0.6, D.length()), s = l / b.long; D.divideScalar(l); b.position.set(ax, ay, az); Q1.copy(u.lay).invert().premultiply(u.quaternion); D2.copy(b.way).applyQuaternion(Q1); b.quaternion.copy(b.lay).premultiply(Q1).premultiply(Q0.setFromUnitVectors(D2, D)); const f = fat || 1; b.scale.set(s, f, f); return b; }
}

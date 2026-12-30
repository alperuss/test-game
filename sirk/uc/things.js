/* Things: hard toys (wood, brass, leather, glass) out of few forms, each form drawn once for all of its copies in sight.
   things.add(name, pieces, most) registers a form (pieces come from sculpt.js), things.put(name, x, y, z, ...) places a copy
   for this picture. Every picture begins empty: begin(), put.., end().
   Below: forms that more than one act needs (makeShared) and builders for more. */
import { Group, InstancedMesh, SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry, CatmullRomCurve3, Matrix4, Quaternion, Euler, Vector2, Vector3, Color, DynamicDrawUsage } from './vendor/three.js';
import { hard, join } from './sculpt.js';

const PI = Math.PI; export const RED = '#b3122a', GOLD = '#ffbf45', WOOD = '#8a5230', CREAM = '#f3dcb0';
export const v2 = l => l.map(p => new Vector2(...p));
// the same, but the line through the points is a soft curve of n pieces: for bags, pots, bells
export const soft2 = (l, n) => new CatmullRomCurve3(l.map(p => new Vector3(p[0], p[1], 0)), false, 'centripetal').getPoints(n || 24).map(p => new Vector2(Math.max(0.01, p.x), p.y));
export const brass = (geo, o) => hard(geo, Object.assign({ col: GOLD, rough: 0.28, metal: 1 }, o));
export const wood = (geo, o) => hard(geo, Object.assign({ col: WOOD, rough: 0.6 }, o));

export const makeThings = mat => {
  const group = new Group(), many = {}, q = new Matrix4(), Q = new Quaternion(), P = new Vector3(), S = new Vector3(), E = new Euler(), WHITE = new Color('#fff'), c = new Color();
  const api = {
    group, many, owner: 'kit', mat,
    // o: {shadow: false} throws no shadow, {mat} another material (plush for something soft)
    add(name, pieces, most, o) { if (many[name]) return many[name]; const m = new InstancedMesh(Array.isArray(pieces) ? join(pieces) : pieces, (o && o.mat) || mat, most || 1); m.instanceMatrix.setUsage(DynamicDrawUsage); for (let i = 0; i < (most || 1); i++) m.setColorAt(i, WHITE); m.instanceColor.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !(o && o.shadow === false); m.count = 0; m.visible = false; m.userData.owner = api.owner; many[name] = m; group.add(m); return m; },
    // returns the number of the copy, or -1 when there are too many. rx ry rz turns, sx sy sz sizes (sy, sz as sx when left out)
    put(name, x, y, z, rx, ry, rz, sx, sy, sz) { const m = many[name]; if (!m || m.count >= m.instanceMatrix.count) return -1; q.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx || 0, ry || 0, rz || 0)), S.set(sx || 1, sy || sx || 1, sz || sx || 1)); m.setMatrixAt(m.count, q); if (m.userData.tinted) m.setColorAt(m.count, WHITE); return m.count++; },
    // the same with a colour that multiplies the painted one
    tint(name, col, x, y, z, rx, ry, rz, sx, sy, sz) { const i = api.put(name, x, y, z, rx, ry, rz, sx, sy, sz); if (i < 0) return i; const m = many[name]; m.userData.tinted = true; m.setColorAt(i, typeof col === 'string' ? hex(col) : col); return i; },
    begin() { for (const n in many) many[n].count = 0; },
    end() { for (const n in many) { const m = many[n]; m.visible = m.count > 0; if (!m.visible) continue; m.instanceMatrix.needsUpdate = true; if (m.userData.tinted) m.instanceColor.needsUpdate = true; } },
    // gives the memory of the graphics chip back; the next picture that needs the form brings it back by itself
    sleep(owner) { for (const n in many) { const m = many[n]; if (m.userData.owner === owner) { m.count = 0; m.visible = false; m.geometry.dispose(); m.dispose(); } } },
    free() { for (const n in many) { many[n].geometry.dispose(); many[n].dispose(); } }
  };
  const names = {}; const hex = h => names[h] || (names[h] = new Color(h)); void c;
  return api;
};

// ---- forms ----
/* a hoop: a bent lath, painted in bands, scorched at the edges. Radius 41 in its middle, lies in the plane x = 0. Scale it with r / 41 */
export const hoopForm = () => {
  const lath = v2([[39.2, -2], [39.5, -2.35], [41.6, -2.35], [42, -2], [42, 2], [41.6, 2.35], [39.5, 2.35], [39.2, 2], [39.2, -2]]);
  const l = [hard(new LatheGeometry(lath, 56), { turn: [0, 0, PI / 2], col: '#fff', rough: 0.55, glow: 0.12, paint: (p, u, c) => { const k = ((u[0] * 18) % 1 + 1) % 1, burn = 0.75 + 0.25 * Math.sin(u[0] * 91) * Math.sin(u[0] * 37); if (k < 0.62) { c[0] = 0.34 * burn; c[1] = 0.008; c[2] = 0.014; } else { c[0] = 0.62 * burn; c[1] = 0.36 * burn; c[2] = 0.09 * burn; } } })];
  for (let i = 0; i < 18; i++) for (const s of [2.4, -2.4]) { const a = (i / 18 + 0.31 / 9) * PI * 2; l.push(brass(new SphereGeometry(0.85, 5, 2), { at: [s, Math.cos(a) * 40.6, Math.sin(a) * 40.6] })); }
  return l;
};
// numbers out of short strokes, for signs: middle at (x, y), height h
const STROKES = { 0: [[-.3, .3], [-.3, -.3], [-.12, -.5], [.12, -.5], [.3, -.3], [.3, .3], [.12, .5], [-.12, .5], [-.3, .3]], 1: [[-.18, .3], [.06, .5], [.06, -.5]], 2: [[-.3, .28], [-.12, .5], [.14, .5], [.3, .28], [.24, .04], [-.3, -.5], [.32, -.5]], 3: [[-.28, .4], [-.08, .5], [.16, .48], [.28, .26], [.16, .06], [-.05, .02], [.16, -.02], [.3, -.24], [.16, -.48], [-.08, -.5], [-.3, -.36]], 4: [[.14, -.5], [.14, .5], [-.32, -.18], [.34, -.18]], 5: [[.26, .5], [-.24, .5], [-.27, .06], [.1, .12], [.3, -.12], [.2, -.42], [-.06, -.5], [-.3, -.38]], 6: [[.2, .46], [-.1, .4], [-.3, .02], [-.3, -.26], [-.12, -.5], [.14, -.5], [.3, -.24], [.14, .02], [-.1, .02], [-.28, -.16]], 7: [[-.3, .5], [.3, .5], [-.06, -.5]], 8: [[0, .04], [-.24, .22], [-.14, .48], [.14, .48], [.24, .22], [0, .04], [-.3, -.2], [-.16, -.5], [.16, -.5], [.3, -.2], [0, .04]], 9: [[.28, .16], [.1, -.02], [-.14, -.02], [-.3, .24], [-.14, .5], [.12, .5], [.3, .26], [.3, -.02], [.1, -.4], [-.2, -.46]] };
export const number = (n, x, y, z, h, col, b) => { const s = String(n), r = { pos: [], nor: [], col: [], si: [], sw: [], aux: [], idx: [], uv: [] }, c = new Color(col), w = h * 0.085; [...s].forEach((d, i) => { const X = x + (i - (s.length - 1) / 2) * h * 0.82, P = STROKES[d]; for (let k = 1; k < P.length; k++) { const ax = X + P[k - 1][0] * h, ay = y + P[k - 1][1] * h, bx = X + P[k][0] * h, by = y + P[k][1] * h, l = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / l * w, uy = (by - ay) / l * w, o = r.pos.length / 3; r.pos.push(ax - ux - uy, ay - uy + ux, z, ax - ux + uy, ay - uy - ux, z, bx + ux + uy, by + uy - ux, z + 0.01, bx + ux - uy, by + uy + ux, z + 0.01); for (let j = 0; j < 4; j++) { r.nor.push(0, 0, 1); r.col.push(c.r, c.g, c.b); r.si.push(b || 0, 0, 0, 0); r.sw.push(1, 0, 0, 0); r.aux.push(0.7, 0, 0.1); r.uv.push(0, 0); } r.idx.push(o, o + 1, o + 2, o, o + 2, o + 3); } }); return r; };

/* what every act may need: podium, flag, sign posts, purse, balloon, cord, loose hat (comes with the costume), shoe and rose that people throw */
export function* makeShared(things) {
  const trim = { col: '#f0a02c', rough: 0.42, metal: 0.8 }, pod = [hard(new CylinderGeometry(32, 33, 10.4, 48, 1, true), { at: [0, 5.2, 0], each: true, rough: 0.6, paint: (p, u, c) => { const k = Math.floor(u[0] * 24 + 1e-6) % 2; c[0] = k ? 0.86 : 0.40; c[1] = k ? 0.62 : 0.010; c[2] = k ? 0.33 : 0.022; } }), hard(new CylinderGeometry(33.4, 33.4, 1.6, 44), { at: [0, 11, 0], ...trim }), hard(new CylinderGeometry(32, 32, 0.5, 44), { at: [0, 11.75, 0], col: '#7c0f1f', rough: 0.95 }), hard(new CylinderGeometry(34, 34, 1.4, 44), { at: [0, 0.8, 0], ...trim }), hard(new TorusGeometry(22, 0.5, 4, 44), { at: [0, 12, 0], turn: [PI / 2, 0, 0], col: '#ffb63c', rough: 0.6 }), hard(new TorusGeometry(9, 0.5, 4, 30), { at: [0, 12, 0], turn: [PI / 2, 0, 0], col: '#ffb63c', rough: 0.6 })];
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; pod.push(hard(new SphereGeometry(1.5, 9, 6), { at: [Math.cos(a) * 33, 5.6, Math.sin(a) * 33], col: '#ffc76a', rough: 0.4, glow: 1.6 })); }
  things.add('podium', pod, 2); yield;
  // flag: pole and five strips that swing one after the other

  things.add('pole', [hard(new CylinderGeometry(0.8, 0.95, 34, 8), { at: [0, 17, 0], col: CREAM, rough: 0.5 }), brass(new SphereGeometry(1.9, 10, 8), { at: [0, 35, 0] }), brass(new CylinderGeometry(2.6, 3.2, 1.4, 12), { at: [0, 0.7, 0] })], 3); things.add('cloth', [hard(new BoxGeometry(3.7, 2, 0.35, 1, 1, 1), { at: [1.8, 0, 0], col: '#fff', rough: 0.95 })], 12); yield;
  things.add('balloon', [hard(new LatheGeometry(soft2([[0.02, -7.6], [0.9, -7.4], [2.6, -5.6], [4.7, -2.6], [5.8, 0.6], [5.5, 3.6], [4, 6], [1.9, 7.3], [0.02, 7.6]], 18), 24), { col: '#fff', rough: 0.13, rep: 0.001 }), hard(new CylinderGeometry(0.3, 1.1, 1.3, 8), { at: [0, -8, 0], col: '#ddd', rough: 0.3 })], 10);
  // a sack of soft leather: gathered at the neck, its folds run out over the belly
  const sack = new LatheGeometry(soft2([[0.02, -8.1], [4, -7.9], [7, -5], [7.5, -1.6], [6.4, 1.6], [3.1, 3.9], [2.7, 4.7], [4.9, 9.1], [3.9, 8.8], [0.02, 6.8]], 22), 40), sp = sack.attributes.position, fold = (x, y, z) => { const a = Math.atan2(x, z), k = Math.min(1, Math.max(0, (y + 4) / 7)); return Math.sin(a * 9 + Math.sin(y * 0.6) * 0.5) * k; };
  for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), k = 1 + 0.085 * fold(x, y, z) + 0.03 * Math.sin(Math.atan2(x, z) * 2 + y * 0.4); sp.setXYZ(i, x * k, y, z * k); } sack.computeVertexNormals();
  things.add('purse', [hard(sack, { turn: [0, PI, 0], col: '#f2a127', rough: 0.86, rep: 0.35, glow: 0.1, paint: (p, u, c) => { const w = 0.86 + 0.2 * fold(...p) - (p[1] < -5 ? 0.12 : 0); c[0] *= w; c[1] *= w * w; c[2] *= w * w; } }), hard(new TorusGeometry(2.95, 0.6, 7, 20), { at: [0, 4.3, 0], turn: [PI / 2, 0, 0], col: '#c4142c', rough: 0.6 }), hard(new TorusGeometry(2.6, 0.5, 6, 20), { at: [0, 3.4, 0.3], turn: [PI / 2 + 0.2, 0, 0], col: '#a01024', rough: 0.6 }), brass(new CylinderGeometry(2.7, 2.7, 0.7, 20), { at: [0, -2.4, 7.3], turn: [PI / 2 - 0.12, 0, 0], col: '#ffc238' }), brass(new TorusGeometry(2.7, 0.38, 6, 22), { at: [0, -2.4, 7.6], turn: [-0.12, 0, 0] }), brass(new SphereGeometry(1, 4, 2), { at: [0, -2.4, 7.7], size: [1.35, 1.35, 0.5] })], 5);
  things.add('cord', [hard(new CylinderGeometry(0.22, 0.22, 1, 5), { at: [0, 0.5, 0], col: '#f3dcb0', rough: 0.8 })], 16, { shadow: false }); yield;
  // sawdust thrown up in a ring, for one who sticks in it head first: 10 to each side, 4 high
  things.add('heap', [hard(new LatheGeometry(v2([[0.02, 0.6], [2.5, 1.4], [4.6, 3.4], [6.4, 3.2], [8.6, 1.4], [10.6, 0.1]].reverse()), 26), { col: '#c99655', rough: 0.95, rep: 3, paint: (p, u, c) => { const w = 0.82 + 0.22 * Math.sin(p[0] * 2.1 + p[2] * 1.3) * Math.sin(p[2] * 2.7 - p[1]); c[0] *= w; c[1] *= w; c[2] *= w; } })], 1);
  // a shoe and a rose, thrown by the audience
  things.add('slipper', [hard(new SphereGeometry(1, 12, 8), { size: [5.4, 0.9, 2.4], col: '#c98a3a', rough: 0.8 }), hard(new SphereGeometry(1, 12, 8, 0, PI * 2, 0, PI / 2), { at: [2, 0.2, 0], size: [2.6, 2.6, 2.5], col: '#c4142c', rough: 0.6 })], 3);
  things.add('rose', [hard(new CylinderGeometry(0.32, 0.32, 7, 5), { at: [0, -3.5, 0], col: '#2f7a3a', rough: 0.8 }), hard(new SphereGeometry(1, 5, 4), { at: [1.3, -3.4, 0], size: [1.6, 0.4, 0.9], turn: [0, 0, 0.5], col: '#2f8a3a', rough: 0.8 }), ...[0, 1, 2, 3].map(i => hard(new TorusGeometry(1.7 - i * 0.42, 0.85 - i * 0.1, 5, 9), { at: [0, i * 0.55, 0], turn: [PI / 2 + 0.2 * i, 0.3 * i, 0], col: i % 2 ? '#d3182a' : '#a80f22', rough: 0.7 }))], 9); yield;
}
export const NUMBERS = 40; // signs know the numbers 10, 20 .. 400
/* the sign posts of an act: one form holds them all, only the number that is needed is drawn. Two at a time */
export const makeSigns = things => {
  const list = [], from = []; let n = 0; const add = (q, k) => { list.push(q); n += q.idx.length; void k; };
  for (let i = 1; i <= NUMBERS; i++) { from.push(n); add(hard(new BoxGeometry(2.4, 15, 1.6), { at: [0, 7.5, 0], col: '#8a5a34', rough: 0.7 })); add(hard(new BoxGeometry(9, 1.6, 4), { at: [0, 0.8, 0], col: '#6a4024', rough: 0.7 })); add(hard(new BoxGeometry(24, 14, 1.4), { at: [0, 20, 0.6], col: '#7a4a28', rough: 0.6 })); add(hard(new BoxGeometry(21.4, 11.4, 0.8), { at: [0, 20, 1.4], col: i === 1 ? '#dba23e' : '#b58f5e', rough: 0.85, paint: (p, u, c) => { const w = 0.93 + 0.1 * Math.sin(p[1] * 2.6 + Math.sin(p[0] * 0.4 + i) * 1.5) - (Math.abs(p[0]) > 10 || Math.abs(p[1]) > 5 ? 0.12 : 0); c[0] *= w; c[1] *= w; c[2] *= w; } })); add(number(i * 10, 0, 20, 2, 7.8, i === 1 ? '#7d0a1c' : '#4d0a16')); /* aged wood, dark red digits: never brighter than the next danger */ } from.push(n);
  const all = join(list), M = ['signA', 'signB'].map(k => { const g = all.clone(); for (const a in all.attributes) g.setAttribute(a, all.attributes[a]); g.setIndex(all.index); return things.add(k, g, 1, { shadow: false }); });
  return (which, metres, x, y, z) => { const i = metres / 10 - 1; if (i < 0 || i >= NUMBERS) return; M[which].geometry.setDrawRange(from[i], from[i + 1] - from[i]); things.put(which ? 'signB' : 'signA', x, y, z, 0, 0, 0, 0.88, 0.88, 0.88); };
};

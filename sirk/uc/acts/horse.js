/* 3D part of "At": Karamel gallops, Zıpır stands on him. Barriers, bales, a paddling pool, pennants, trampolines, bags.
   It asks the rules where everything is (Acts.horse.pose, hoof, horseAt, flow) and only draws. Things stand on the ground (y = 0); the rules put
   their outlines 3 lower (DOWN), so every top here is that of the outline. Barriers are turned a little (TURN), else they were a line from the side. */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry, TubeGeometry, CatmullRomCurve3, Vector3, MathUtils } from '../vendor/three.js';
import { hard, melt, sheet } from '../sculpt.js';
import { brass, wood, v2, soft2, RED, CREAM } from '../things.js';
import { makeKaramel } from './horse-karamel.js';

const { clamp, lerp } = MathUtils, PI = Math.PI, TURN = 0.4, BACK = 25, STRIDE = 13, MAT = 7, FLAT = 6.2, LOW = 90, smooth = k => k * k * (3 - 2 * k);
const RAILS = { engel: [4.2, 9.2], yuksek: [5, 10.6, 16.2] }, TOPS = { engel: 10.8, yuksek: 17.8, saman: 9.4 }, BLUE = '#1f5fd0', FLAGS = ['#d8162c', '#2f6fe0', '#ffb829', '#8a3fb0'];

export default kit => {
  let horse = null, live = null, step = 0, shown = 0, world = null, T = null; const fx = () => kit.fx, spot = (x, z, w, d, a) => kit.hall.spot(x, z, w, d, a, 0);
  const q = { x: 0, y: 0, dx: 0, dy: 0, z: 0, snap: false, soot: 0, hide: false, hat: null, way: 0, yaw: undefined, nod: 0, face: undefined }, k = { x: 0, y: 0, dx: 0, dy: 0, z: 0, snap: false, hide: false, near: '', nearFrame: 0, mix: 0, ahead: false };
  const flow = { kind: 0, q: 0, k: 0 }, mat = { thing: null, d: 0, v: 0, at: 0, on: false }, hand = new Vector3(), hat = [0, 0, 0, 0], mesh = { x: null, n: null };

  // ---------------------------------------------------------------- forms
  const rail = (y, col, o) => [hard(new CylinderGeometry(1.4, 1.4, 21.4, 10, 7), { at: [0, y, 0], turn: [PI / 2, 0, 0], each: true, col: '#fff', rough: 0.5, glow: 0.4, paint: (p, u, c) => { const w = 0.9 + 0.12 * Math.sin(p[1] * 5 + p[0] * 3); if (Math.floor(u[1] * 7) % 2 === 0) { const r = col === RED ? [0.52, 0.012, 0.03] : [0.02, 0.1, 0.52]; c[0] = r[0] * w; c[1] = r[1] * w; c[2] = r[2] * w; } else { c[0] = 1 * w; c[1] = 0.92 * w; c[2] = 0.78 * w; } } }), ...[-10.9, 10.9].map(z => brass(new SphereGeometry(1.5, 10, 6), { at: [0, y, z], size: [1, 1, 0.55] }))];
  const posts = (top, ys) => { const l = []; const full = top; for (const z of [-9.9, 9.9]) { top = full - (z > 0 ? 1.9 : 1); l.push(hard(new LatheGeometry(soft2([[0.02, 0], [2.3, 0.05], [2.2, 1], [1.25, 1.9], [1.05, 3], [1.15, top * 0.5], [0.95, top - 2.6], [1.25, top - 2], [0.02, top - 1.7]], 15), 11), { at: [0, 0, z * 1.02], col: '#fff6e2', rough: 0.45, glow: 0.42, paint: (p, u, c) => { const w = 0.86 + 0.14 * Math.sin(p[1] * 2.3 + p[0]) - (p[1] < 2 ? 0.14 : 0); c[0] *= w; c[1] *= w * 0.98; c[2] *= w * 0.94; } }), brass(new SphereGeometry(1.35, 10, 7), { at: [0, top - 0.8, z * 1.02] }), brass(new TorusGeometry(1.2, 0.3, 4, 11), { at: [0, top - 2.2, z * 1.02], turn: [PI / 2, 0, 0] })); for (const y of ys) l.push(brass(new TorusGeometry(1.55, 0.34, 4, 11), { at: [0, y, z] })); } return l; };
  function* forms() {
    T.add('low', [...posts(13, RAILS.engel), ...RAILS.engel.flatMap(y => rail(y, RED))], 7); T.add('high', [...posts(20, RAILS.yuksek), ...RAILS.yuksek.flatMap(y => rail(y, BLUE))], 5); yield;
    T.add('lowposts', posts(13, RAILS.engel), 1, { shadow: false }); T.add('highposts', posts(20, RAILS.yuksek), 1, { shadow: false }); T.add('railR', rail(0, RED), 2, { shadow: false }); T.add('railB', rail(0, BLUE), 3, { shadow: false }); yield;
    /* a bale: pressed pale straw, much lighter and yellower than any sawdust, two broad red straps over it from end to end (one sees them from the
       side), blades that stick out. It shines a little by itself: it must be seen at once, outside the light of the lamp too */
    let n = 5; const r = () => { n = (n * 16807) % 2147483647; return n / 2147483647; }, W = 13.4, H = 9.3, D = 21, box = new BoxGeometry(2, 2, 2, 10, 8, 14), p = box.attributes.position, straw = ['#ffd95a', '#ffe68a', '#f6c544', '#dba034', '#fff0b4'], STRAP = 0.44, BROAD = 1.05;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const m = Math.pow(Math.abs(x) ** 5 + Math.abs(y) ** 5 + Math.abs(z) ** 5, 1 / 5); x /= m; y /= m; z /= m; const tie = Math.exp(-(((Math.abs(x) - STRAP) / 0.15) ** 2)) * 0.04, bump = 1 + 0.025 * Math.sin(x * 9 + z * 7) * Math.sin(y * 8 + z * 5) - tie; p.setXYZ(i, x * W / 2 * bump, y * H / 2 * bump, z * D / 2 * bump); } box.computeVertexNormals();
    const bale = [hard(box, { col: '#ffdd6e', rough: 0.95, rep: 2, glow: 0.42, paint: (P, u, c) => { const f = 0.78 + 0.16 * Math.sin(P[1] * 6.3 + Math.sin(P[0] * 1.7 + P[2]) * 1.4) + 0.12 * Math.sin(P[2] * 9 + P[0] * 5) - (P[1] < -3.4 ? 0.12 : 0); c[0] *= f; c[1] *= f * 0.98; c[2] *= f * 0.88; } })];
    for (const s of [-1, 1]) bale.push(sheet(40, 3, (u, v) => { const a = u * PI * 2, y = Math.cos(a), z = Math.sin(a), x = s * STRAP + (v - 0.5) * 2 * BROAD / (W / 2), m = Math.pow(Math.abs(y) ** 5 + Math.abs(z) ** 5 + Math.abs(x) ** 5, 1 / 5), k = 1.012 - Math.pow(Math.abs(v - 0.5) * 2, 4) * 0.04; return [x * W / 2, y / m * H / 2 * k, z / m * D / 2 * (k + 0.012)]; }, { flip: false, col: '#d01230', rough: 0.55, fur: 0.16, shade: (u, v) => 0.7 + 0.4 * Math.sin(v * PI) - 0.1 * (Math.floor(v * 3.99) % 2) }));
    for (let i = 0; i < 210; i++) { const s = [0, 1, 2, 1, 2, 3, 4][Math.floor(r() * 7)], a = r() * 2 - 1, b = r() * 2 - 1, at = s === 0 ? [a * W / 2 * 0.86, H / 2 * 0.98, b * D / 2 * 0.9] : s < 3 ? [a * W / 2 * 0.76, b * H / 2 * 0.8, D / 2 * 1.022 / Math.pow(1 + Math.abs(a * 0.76) ** 5 + Math.abs(b * 0.8) ** 5, 0.2)] : [(s === 3 ? 1 : -1) * W / 2 * 0.94, a * H / 2 * 0.8, b * D / 2 * 0.9], front = s === 1 || s === 2, len = front ? 2 + r() * 2 : 1.4 + r() * 1.7; if (s < 3 && Math.abs(Math.abs(at[0]) - STRAP * W / 2) < BROAD + (front ? 0.7 : 0.2)) continue; bale.push(hard(new CylinderGeometry(0.05, front ? 0.2 : 0.13, len, 3, 1, true), { at, turn: front ? [0.1 * r(), 0, PI / 2 + (r() - 0.5) * 1.5] : [r() * PI, r() * PI, r() * PI], col: straw[Math.floor(r() * 5)], rough: 0.85, glow: 0.3 })); } T.add('bale', bale, 5); yield;
    // the pool: two rings of rubber one on the other, water in it, a duck on the water
    const ring = (y, R, w, a, b) => hard(new TorusGeometry(R, w, 9, 56), { at: [0, y, 0], turn: [PI / 2, 0, 0], col: '#fff', rough: 0.22, paint: (P, u, c) => { const g = u[0] * 22, s = Math.abs(g % 1 - 0.5) < 0.5 && Math.hypot((g % 1 - 0.5) * 2.1, (((u[1] + 0.02) % 1) - 0.02 - 0) * 6) < 0.62; const l = s ? b : a; c[0] = l[0]; c[1] = l[1]; c[2] = l[2]; } });
    T.add('pool', [ring(1.6, 20.2, 1.75, [0.03, 0.22, 0.75], [1, 0.72, 0.1]), ring(4.3, 17.2, 1.65, [0.16, 0.52, 0.95], [0.95, 0.95, 0.9]), hard(new CylinderGeometry(16.6, 16.6, 0.3, 40, 1), { at: [0, 4.4, 0], col: '#1d8fd8', rough: 0.08, rep: 0.4, glow: 0.1 }), ...[4, 8, 12, 15.2].map((R, i) => hard(new TorusGeometry(R, 0.16, 4, 40), { at: [0, 4.56, 0], turn: [PI / 2, 0, 0], size: [1, 1, 0.5], col: i % 2 ? '#9fdcff' : '#5cb8f0', rough: 0.1, glow: 0.12 })), brass(new CylinderGeometry(0.7, 0.9, 1.3, 9), { at: [-21.3, 3.2, 5.5], turn: [0, 0, 0.9], col: '#ffd24a' })], 3, { shadow: false });
    T.add('ripple', [hard(new TorusGeometry(1, 0.05, 4, 36), { turn: [PI / 2, 0, 0], col: '#e6f8ff', rough: 0.15, glow: 0.35 })], 9, { shadow: false }); yield;
    const E = (x, y, z, a, b, c, col, kk) => ({ e: [x, y, z, a, b, c], col, k: kk || 1, fur: 0 }), duck = melt([E(-0.3, 1.3, 0, 3.2, 2, 2.4, '#ffc81e', 1.2), { c: [-2.4, 1.9, 0, 1.2, -4, 3.2, 0, 0.35], col: '#ffc81e', k: 1.2, fur: 0 }, E(1.5, 3.9, 0, 1.7, 1.7, 1.6, '#ffc81e', 0.9), E(-0.6, 1.7, 2, 1.7, 1.1, 0.7, '#ffb70f', 0.4), E(-0.6, 1.7, -2, 1.7, 1.1, 0.7, '#ffb70f', 0.4), E(3.5, 3.55, 0, 1.2, 0.5, 0.95, '#ff7a14', 0.25)], { cell: 0.6, soft: 0.5, blend: 0.25, ao: 1, rough: 0.28 });
    T.add('duck', [duck, ...[1, -1].flatMap(s => [hard(new SphereGeometry(0.42, 8, 6), { at: [2.45, 4.4, 1.2 * s], col: '#120c10', rough: 0.1 }), hard(new SphereGeometry(0.14, 5, 4), { at: [2.75, 4.6, 1.42 * s], col: '#fff', glow: 1 })])], 3, { shadow: false }); T.add('drop', [hard(new SphereGeometry(1, 7, 5), { col: '#4fb2f2', rough: 0.08, glow: 0.25 })], 34, { shadow: false }); yield;
    // the trampoline: a frame of steel, red cushions at both ends, springs. The mat lies in it: two flat ones, and one that gives way
    const steel = { col: '#9a96b4', rough: 0.3, metal: 0.9 }, tube = (l, w, o) => hard(new TubeGeometry(new CatmullRomCurve3(l.map(p => new Vector3(...p)), !!(o && o.closed)), o && o.n || 20, w, 7), { ...steel, ...o }), frame = [tube([[-16.6, 5.3, 11.6], [0, 5.3, 12], [16.6, 5.3, 11.6], [17.6, 5.3, 0], [16.6, 5.3, -11.6], [0, 5.3, -12], [-16.6, 5.3, -11.6], [-17.6, 5.3, 0]], 0.75, { closed: true, n: 60 })];
    for (const x of [-12.8, -4.6, 4.6, 12.8]) for (const z of [-11.2, 11.2]) { frame.push(tube([[x, 5.2, z], [x * 0.95, 2.6, z * 1.02], [x * 0.92, 0.4, z * 1.03]], 0.62, { n: 6 }), hard(new CylinderGeometry(1, 1.2, 0.9, 9), { at: [x * 0.92, 0.45, z * 1.03], col: '#3a2a38', rough: 0.7 }), hard(new CylinderGeometry(0.9, 0.9, 1.4, 6), { at: [x * 0.92, -0.7, z * 1.03], col: '#3a2a38', rough: 0.7 }) /* a little deep in the sawdust */); }
    for (const x of [-16.8, 16.8]) frame.push(hard(rounded(4.6, 4.2, 24, 1.5), { at: [x, 4.55, 0], col: '#d2182e', rough: 0.55, rep: 2, paint: (P, u, c) => { if (Math.abs(Math.abs(P[2]) - 6) < 0.35) { c[0] = 0.9; c[1] = 0.62; c[2] = 0.12; } } })); for (let i = 0; i < 9; i++) for (const s of [1, -1]) frame.push(brass(new CylinderGeometry(0.28, 0.28, 1.6, 5), { at: [-12.8 + i * 3.2, 5.9, 11.1 * s], turn: [PI / 2, 0, 0], col: '#e8dcc8' })); T.add('tramp', frame, 3);
    const cloth = () => sheet(28, 12, (u, v) => [lerp(-14.6, 14.6, u), 0, lerp(10.4, -10.4, v)], { flip: false, rough: 0.6, col: '#fff', colour: (u, v) => { const x = Math.abs(u - 0.5) * 29.2, z = Math.abs(v - 0.5) * 20.8, e = Math.min(14.6 - x, 10.4 - z); return e < 0.9 ? '#ffd24a' : Math.hypot(x, z * 1.15) < 5.4 ? Math.hypot(x, z * 1.15) < 2.4 ? '#d8162c' : '#ffc72e' : Math.round(u * 28) % 4 === 0 || Math.round(v * 12) % 4 === 0 ? '#5f9af5' : '#2060d2'; } }); live = T.add('live', [cloth()], 3, { shadow: false }); /* one form for all of them: a flat one is this one with no height */ mesh.x = live.geometry.attributes.position; mesh.n = live.geometry.attributes.normal; mesh.o = mesh.x.array.slice();
    const bar = s => hard(rounded(5.2, 1.7, 1.9, 0.7), { at: [s * 1.62, -1.7, 0], turn: [0, 0, -s * 0.8], col: '#ffc21e', rough: 0.3, glow: 0.55 }); T.add('arrow', [bar(1), bar(-1)], 6, { shadow: false }); yield;
    // the pennants: masts behind the track, their arms reach over it, the string hangs right above it
    const mast = [hard(new CylinderGeometry(0.85, 1.15, 95, 10, 40), { at: [0, 47.5, 0], each: true, col: '#fff', rough: 0.5, paint: (P, u, c) => { const g = ((u[1] * 13 + u[0]) % 1 + 1) % 1 < 0.42; c[0] = g ? 0.6 : 0.86; c[1] = g ? 0.02 : 0.76; c[2] = g ? 0.035 : 0.58; } }), brass(new SphereGeometry(2.1, 14, 10), { at: [0, 96.6, 0] }), brass(new CylinderGeometry(1.7, 1.7, 1, 12), { at: [0, 94.6, 0] }), hard(new LatheGeometry(v2([[0.02, 3], [1.5, 2.9], [2, 1.4], [4, 0.9], [4.2, 0], [0.02, 0]]), 16), { col: '#6a3a1c', rough: 0.6 }), brass(new TubeGeometry(new CatmullRomCurve3([[0, 90, 0.4], [0, 95.6, 3], [0, 96.6, 9], [0, 95.7, 14.8]].map(p => new Vector3(...p))), 14, 0.5, 6), {}), brass(new TorusGeometry(0.8, 0.25, 5, 10), { at: [0, 94.9, 15] })]; T.add('mast', mast, 6);
    T.add('flag', [sheet(5, 6, (u, v) => { const w = (1 - v) * 3.35, x = (u - 0.5) * 2 * w; return [x, -6.6 * v, 0.35 * Math.sin(u * PI + v * 2)]; }, { col: '#fff', rough: 0.85, glow: 0.22, shade: (u, v) => v < 0.12 ? 1.25 : 0.9 + 0.15 * Math.sin(u * 6) }), sheet(5, 6, (u, v) => { const w = (1 - v) * 3.35, x = (u - 0.5) * 2 * w; return [x, -6.6 * v, 0.35 * Math.sin(u * PI + v * 2) - 0.12]; }, { flip: true, col: '#fff', rough: 0.85, glow: 0.22 })], 13, { shadow: false }); yield;
    // his umbrella: eight red and white fields, ribs, a stick with a crook
    const R = 11.3, gore = (u, v) => { const a = u * PI * 2, r = v * R, s = Math.abs(((u * 8) % 1) - 0.5) * 2, y = 25.4 - 6.6 * Math.pow(v, 2.1) + (1 - s * s) * 0.5 * v + (v > 0.94 ? s * -0.35 : 0); return [Math.cos(a) * r, y, Math.sin(a) * r]; }, top = [sheet(48, 9, gore, { col: '#fff', flip: false, rough: 0.7, colour: u => Math.floor(u * 8) % 2 ? '#fff1d6' : '#d8162c' }), sheet(48, 5, (u, v) => { const p = gore(u, v); return [p[0], p[1] - 0.3, p[2]]; }, { flip: true, col: '#fff', rough: 0.8, colour: u => Math.floor(u * 8) % 2 ? '#d9b894' : '#8e1020' })];
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; top.push(brass(new SphereGeometry(0.42, 6, 5), { at: [Math.cos(a) * R, 18.75, Math.sin(a) * R] })); } top.push(brass(new CylinderGeometry(0.1, 0.5, 1.8, 7), { at: [0, 26, 0] })); top.push(hard(new CylinderGeometry(0.42, 0.42, 25, 8), { at: [0, 12.6, 0], col: '#7a4a28', rough: 0.45 }), hard(new TubeGeometry(new CatmullRomCurve3([[0, 0.6, 0], [0, -2.6, 0], [1, -3.9, 0], [2.2, -3.1, 0], [2.3, -2.2, 0]].map(p => new Vector3(...p))), 12, 0.55, 7), { col: '#c4142c', rough: 0.35 })); T.add('brolly', top, 1);
    T.add('chip', [hard(new BoxGeometry(2.6, 0.7, 0.9), { col: '#fff', rough: 0.7 })], 16, { shadow: false }); yield;
  }

  // ---------------------------------------------------------------- things, each at x in the world
  const bagUp = (o, t) => o.y - Math.sin(t * 2.2 + o.seed);
  const gift = (x, y, t, seed) => { T.tint('balloon', '#3a7cf0', x, y + 28, 0, 0, 0, kit.calm ? 0 : 0.05 * Math.sin(t * 1.7 + x)); T.put('cord', x, y + 7, 0, 0, 0, 0, 1, 12.6, 1); purse(x, y, 0.35 + 0.3 * Math.sin(t * 1.6 + seed)); };
  const purse = (x, y, turn) => T.put('purse', x, y, 0, 0, turn, 0, 0.9, 0.93, 0.9); // a touch smaller than elsewhere: he turns over right beside it, and what only brushes it must not look like a grab
  // towards the right edge one looks along a thing that is turned by TURN: there a barrier would be a mere post. So it turns with the line of sight and always looks as wide as its outline
  const turned = x => kit.snap ? -TURN : -TURN - Math.atan((x - kit.M.eyeX) / kit.M.D);
  const barrier = (type, x, y, turn) => { T.put(type === 'yuksek' ? 'high' : 'low', x - 0.5, y, 0, 0, turn, 0); };
  const pool = (x, y, t, wild) => {
    const calm = kit.calm, w = wild || 0; T.put('pool', x - 0.4, y, 0, 0, 0, 0, 0.98, 1.1, 0.8);
    if (!calm && w > 0.02) for (let i = 0; i < 3; i++) { const g = (t * (0.35 + w * 0.5) + i / 3) % 1; T.put('ripple', x + 4.6, y + 5.1, 3, 0, 0, 0, 3 + g * 8.5, 1.5 * (1 - g) + 0.2, 2.4 + g * 6); }
  };
  const duck = (x, y, t, up, tilt) => { const b = kit.calm ? 0 : 1; T.put('duck', x + 4.6, y + 4.3 + (up || 0) + b * 0.35 * Math.sin(t * 3.1), 3, 0.05 * b * Math.sin(t * 2.1), 0.15 + b * 0.25 * Math.sin(t * 0.9), (tilt || 0) + b * 0.09 * Math.sin(t * 2.6), 1.08, 1.08, 1.08); };
  const trampoline = (x, y, deep) => { T.put('tramp', x, y, 0); T.put('live', x, y + FLAT, 0, 0, 0, 0, 1, deep ? 1 : 0.001, 1); };
  // the mat below him: sunk(x) = 1 where it is pushed, 0 at the frame
  const sag = (d, at) => { const P = mesh.x.array, N = mesh.n.array, O = mesh.o; at = clamp(at, -11.5, 11.5); for (let i = 0; i < O.length; i += 3) { const x = O[i], z = O[i + 2], l = x < at, w = l ? at + 14.6 : 14.6 - at, u = (l ? at - x : x - at) / w, g = 1 - Math.pow(u, 1.7), h = 1 - Math.pow(Math.abs(z) / 10.4, 2.6); P[i + 1] = O[i + 1] - d * g * h; const sx = d * h * 1.7 * Math.pow(Math.max(0.001, u), 0.7) / w * (l ? 1 : -1); const nx = sx, nz = -d * g * 2.6 * Math.pow(Math.abs(z) / 10.4, 1.6) / 10.4 * Math.sign(z), m = 1 / Math.sqrt(1 + nx * nx + nz * nz); N[i] = nx * m; N[i + 1] = m; N[i + 2] = nz * m; } mesh.x.needsUpdate = mesh.n.needsUpdate = true; };
  // the string of pennants at x: pull = somebody hangs in it at gx, gy
  const garland = (x, y, t, gy, bare) => {
    if (!bare) for (const s of SIDES) T.put('mast', x + 15.5 * s, y, -15); const e = y + 94.9; const mid = gy === undefined ? e - 1.1 : gy;
    for (const s of SIDES) { const dx = -15.5 * s, dy = mid - e, l = Math.hypot(dx, dy); T.put('cord', x + 15.5 * s, e, 0, 0, 0, Math.atan2(-dx, dy), 1.5, l, 1.5); }
    for (let i = 0; i < 4; i++) { const px = -10 + 7 * i, u = 1 - Math.abs(px) / 15.5, w = kit.calm ? 0 : Math.sin(t * 5 + i * 1.3 + x) * 0.14; T.tint('flag', FLAGS[i], x + px, lerp(e, mid, u) + 0.2, 0, w, 0, Math.atan2(mid - e, 15.5) * -Math.sign(px)); }
  }, SIDES = [-1, 1];
  const splinters = (n, x, y, t, col) => { if (kit.calm) return; for (let i = 0; i < n; i++) { const vx = (i * 29 % 11 - 3) * 11, v0 = 60 + (i * 37) % 70, h = y + v0 * t - 230 * t * t, z = ((i * 17) % 9 - 4) * 9 * t; if (h > 0.4) T.tint('chip', col[i % col.length], x + vx * t, h, z + 4, t * (5 + i), t * (3 + i % 4), t * (7 - i), 0.55 + (i % 3) * 0.2); else if (t < 2.2) T.tint('chip', col[i % col.length], x + vx * Math.min(t, (v0 + Math.sqrt(v0 * v0 + 920 * y)) / 460), 0.4, z * 0.8 + 4, 0, i, 0, 0.55 + (i % 3) * 0.2); } };
  const WOODR = ['#f3dcb0', '#c4142c', '#ffd98a'], WOODB = ['#f3dcb0', '#1f5fd0', '#ffd98a'], STRAW = ['#ffd766', '#e0a838', '#fff0b0'];
  // what happens to a thing somebody ran into: t seconds ago. Pushed it shakes, or it tips over and its rails come out of their cups
  const jolt = t => 2 * (1 - Math.exp(-t * 30)) + 2.4 * Math.exp(-t * 9) * Math.sin(t * 28);
  const wrecked = (o, x, t, over) => {
    if (o.type === 'saman') { splinters(12, x, 6, t, STRAW); if (!over) { T.put('bale', x - 0.5 + jolt(t), 4.65, 0); return; } const f = t * 3.4, a = (f < 1 ? f * f : 1 - 0.09 * Math.sin((f - 1) * 7) * Math.exp(-(f - 1) * 2.2)) * PI / 2, c = Math.cos(a), s = Math.sin(a); T.put('bale', x - 0.5 + 6.7 - 6.7 * c + 4.65 * s, 6.7 * s + 4.65 * c, 0, 0, 0, -a); return; }
    const hi = o.type === 'yuksek', R = hi ? RAILS.yuksek : RAILS.engel; splinters(12, x, hi ? 12 : 8, t, hi ? WOODB : WOODR); const turn = turned(x); if (!over) { barrier(o.type, x + jolt(t), 0, turn); return; }
    const f = t * (hi ? 3 : 3.8), a = (f < 1 ? f * f : 1 - 0.1 * Math.abs(Math.sin((f - 1) * 6)) * Math.exp(-(f - 1) * 2.4)) * 1.5; T.put(hi ? 'highposts' : 'lowposts', x + 0.5, 0.2 + 1.7 * Math.sin(a), 0, 0, turn, -a);
    for (let i = 0; i < R.length; i++) { const vy = 26 + i * 16, vx = 20 + i * 9, tl = (vy + Math.sqrt(vy * vy + 460 * (R[i] - 1.4))) / 230, u = Math.min(t, tl), w = Math.max(0, t - tl), dx = vx * u + vx * 0.5 * (1 - Math.exp(-3 * w)) / 3; spot(x + dx, 0, 3.4, 11, 0.55 * Math.min(1, t / tl)); T.put(hi ? 'railB' : 'railR', x + dx, Math.max(1.4, R[i] + vy * u - 115 * u * u), 0, 0, turn - 0.5 * (i - 0.4) * Math.min(1, t * 1.6), -dx / 1.4); }
  };

  // ---------------------------------------------------------------- the two of them
  const NEXT = (o, name, frame, mix, ahead) => { o.near = name; o.nearFrame = frame; o.mix = mix; o.ahead = ahead; };
  // d: how far from the change, 1 = the end of the blending (0.035 s on each side of it)
  const half = d => 0.5 * smooth(clamp(1 - d, 0, 1));
  const between = (s, a) => { // the picture that comes next, or was before
    k.mix = 0; k.ahead = false; const f = window.Acts.horse.flow(s, flow); if (!f.kind) return;
    if (f.kind === 1) { const n = Math.floor(f.q), u = f.q - n, run = a.name === 'karamel.run'; if (a.name !== 'karamel.run' && a.name !== 'karamel.land') return; const slow = 0.1 * Math.abs(2 * u - 1); // and all the time a little on the way: he never stands still
      if (u > 0.5) NEXT(k, run || a.frame === 1 ? 'karamel.run' : 'karamel.land', run ? a.frame + 1 : a.frame === 1 ? 0 : 1, half((1 - u) / 0.28) * 0.8 + slow, true); else if (run) { if (n === 2) NEXT(k, 'karamel.land', 1, half(u / 0.28) * 0.8 + slow, false); else NEXT(k, 'karamel.run', a.frame + 5, half(u / 0.28) * 0.8 + slow, false); } else if (a.frame === 1) NEXT(k, 'karamel.land', 0, half(u / 0.28) * 0.8 + slow, false); return; }
    if (a.name !== 'karamel.jump') return; const L = window.Acts.horse.LEAN, i = a.frame; if (i < 4 && f.k - L[i] < 0.09) NEXT(k, 'karamel.jump', i + 1, half((f.k - L[i]) / 0.09), true); else if (i > 0 && L[i - 1] - f.k < 0.09) NEXT(k, 'karamel.jump', i - 1, half((L[i - 1] - f.k) / 0.09), false);
  };
  const brolly = (x, y, open, lean) => { if (open < 0.02) return; const w = smooth(clamp(open, 0, 1)); T.put('brolly', x, y + 1.4, 4.2, 0, 0, lean, 0.12 + 0.88 * w, 0.45 + 0.55 * w, 0.12 + 0.88 * w); };
  const inHand = () => kit.zipir.rig.haN.getWorldPosition(hand);

  const things = (s, v, t) => {
    const M = kit.M, d = s.dead; world = null; for (let i = 0; i < s.things.length; i++) {
      const o = s.things[i], x = o.at; if (o.gone) continue; if (x > M.right + 34) { if (x - s.x > M.W * 2) break; continue; } if (x < M.left - 34) continue; const hit = d && d.thing === i && d.t > 0 ? d.t : 0;
      switch (o.type) {
        case 'bag': if (!o.got) { gift(x, d ? o.y - Math.round(Math.sin(s.t * 2.2 + o.seed)) : bagUp(o, t), t, o.seed); spot(x, 0, 9, 7, 0.25); } break;
        case 'engel': case 'yuksek': if (hit) wrecked(o, x, hit, window.Acts.horse.broken(s, 'engel')); else barrier(o.type, x, 0, turned(x)); spot(x, 0, 6, 14, 0.6); break;
        case 'saman': if (hit) wrecked(o, x, hit, window.Acts.horse.broken(s, 'saman')); else T.put('bale', x - 0.5, 4.65, 0); spot(x, 0, 12, 15, 0.9); spot(x - 1, 9, 9, 5, 0.6); break;
        case 'su': { const w = hit ? Math.exp(-hit * 1.6) : 0; pool(x, 0, t, w); duck(x + (hit ? 5 * Math.min(1, hit * 1.4) : 0), 0, t, hit ? 26 * Math.max(0, Math.sin(Math.min(1, hit / 0.75) * PI)) : 0, hit && hit < 0.75 ? -hit / 0.75 * PI * 2 : 0); spot(x, 0, 25, 21, 0.6); break; }
        case 'flama': garland(x, 0, t, hit > 0.06 ? 93.2 - 5 * Math.exp(-hit * 3) * Math.cos(hit * 14) : undefined); for (const e of SIDES) spot(x + 15.5 * e, -15, 6, 5, 0.5); break;
        case 'tramp': if (o === mat.thing) { world = o; T.put('tramp', x, 0, 0); } else trampoline(x, 0, false); if (!o.used) { const b = kit.calm ? 1 : 1 + Math.sin(t * 5.2); T.put('arrow', x, 23 + b, 0); T.put('arrow', x, 17.6 + b, 0); } spot(x, 0, 22, 15, 0.55); break;
      }
    }
  };
  // on the mat he is a little lower than the rules have him, and the mat follows his hooves
  const onMat = (s, hx, hy) => { const o = mat.thing; if (!o) return 0; const u = 1 - clamp((Math.abs(hx - o.at) - 30) / 10, 0, 1); return 1.9 * u * smooth(clamp(1 - (hy - MAT) / 4, 0, 1)); };
  const press = (gx, gy, dt) => { // after pose(): how deep do his hooves push?
    const o = mat.thing; if (!o) return; let deep = 0, at = mat.at, room = 9; for (let j = 0; j < 4; j++) { const x = gx + horse.sx[j] - o.at, y = gy + horse.sy[j]; if (Math.abs(x) > 14) continue; const h = FLAT - y; room = Math.min(room, Math.max(0, -h)); if (h > deep) { deep = h; at = x; } }
    if (dt > 0) { if (deep > 0.05) mat.on = true; else if (mat.on) { mat.on = false; if (!kit.calm) mat.v = -100; } /* it throws him: up it goes itself, as far as in the pictures of the rules */ if (deep > mat.d - 0.01 && deep > 0) { mat.v = Math.max(mat.v, (deep - mat.d) / dt * 0.25); mat.d = deep; mat.at = lerp(mat.at, at, deep > 0.5 ? 0.6 : 0.2); } else { mat.v += (-mat.d * 800 - mat.v * 7) * dt; mat.d = Math.max(deep || -room, clamp(mat.d + mat.v * dt, -3.4, 4)); if (Math.abs(mat.d) < 0.01 && Math.abs(mat.v) < 0.5) mat.d = mat.v = 0; } }
    if (kit.snap) { const f = window.Acts.horse.mat(now); mat.d = f === 1 ? 4 : f === 2 ? -3.4 : 0; } /* tools: the picture of the rules */ if (kit.calm && mat.d < 0) mat.d *= 0.5; sag(mat.d, mat.d < 0 ? 0 : mat.at); if (world) T.put('live', o.at, FLAT, 0);
  };
  const give = (s, i) => { mat.thing = s.things[i]; mat.d = 0; mat.v = kit.calm ? 0 : 90; mat.at = -8; mat.on = false; }; // first it gives way, then it throws

  const ride = (s, v, dt) => {
    const A = window.Acts.horse, x = v.x + (v.lean || 0), t = s.t, d = A.horseAt(s), hy = A.hoof(s), [a, b] = A.pose(s), H = Math.round(hy), f = s.fly, home = s.done && s.x >= s.done.x;
    const deep = onMat(s, x + d, hy), hx = x + d; k.x = hx; k.y = hy - 1 - deep; k.dx = k.dy = k.z = 0; k.snap = false; k.hide = v.blink; between(s, a); let name = a.name, frame = a.frame;
    if (home) { const u = s.done.t; name = u > 1.1 && u < 2.7 ? 'karamel.bow' : 'karamel.stand'; frame = Math.floor(u * 1.3); }
    horse.pose(name, frame, k); press(hx, k.y, dt);
    // Zıpır: exact where the rules have him, what the pose adds goes softly
    q.x = x; q.dx = 0; q.snap = false; q.hide = v.blink; q.hat = null; q.nod = 0; q.face = undefined; q.z = 0; q.way = 0; q.yaw = undefined; let n = b.name, m = b.frame;
    if (f) { q.y = BACK + f.y; q.dy = 0; } else { q.y = BACK + hy - deep; q.dy = b.y - BACK - H; if (s.landed < 0.12 && s.drop) { const e = s.drop * (1 - s.landed / 0.12); q.dy += e - Math.round(e); } }
    if (home) { const u = s.done.t, w = smooth(clamp((u - 0.8) * 3, 0, 1)); q.way = -1.2 * w; q.yaw = 0.82 - 0.7 * w; q.y = horse.group.position.y + horse.seat() - 0.4; q.dy = 0; q.dx = -2.6; shown += dt; if (u > 1.2 && u < 2.6) { n = 'zipir.bow'; m = u < 1.35 || u > 2.4 ? 1 : 0; } else if (u >= 2.7 && Math.floor(u * 0.5) % 2) { n = 'zipir.wave'; m = u * 5; } }
    kit.zipir.pose(n, m, q);
    const open = f && f.open; shownOpen = kit.calm || kit.snap || kit.cut ? (open ? 1 : 0) : clamp(shownOpen + (open ? 13 : -17) * dt, 0, 1); if (shownOpen > 0 && !v.blink) { inHand(); brolly(hand.x + (open ? 0.6 : 0), hand.y, shownOpen, -0.07 + (kit.calm ? 0 : 0.05 * Math.sin(t * 3.4))); }
    if (!v.blink) { const h = Math.max(0, hy - (mat.thing && Math.abs(hx - mat.thing.at) < 32 ? 6 : 0)); kit.shade(hx - 2, h, 24, 0); if (f) { kit.shade(x, Math.min(70, q.y * 0.6), 9, 0); } }
    if (home || v.blink || kit.calm || !(dt > 0)) return;
    // dust when hooves come down: hind legs first, then the front ones; wind that goes past him
    const g = Math.floor((s.x + d) / STRIDE); if (g !== step) { step = g; if (hy < 1 && !s.h.air && !s.leap && (a.name === 'karamel.run' && (a.frame === 1 || a.frame === 2 || a.frame === 4) || a.name === 'karamel.land')) fx().burst('dust', 2, hx + (a.frame === 4 || a.name === 'karamel.land' ? 11 : -13), 0, 3, 7, 34, 14); }
    if (s.speed > 50 && !s.done) for (let i = 0; i < 4; i++) { const M = kit.M, w = M.W + 70, p = (i * 53 + t * s.speed * 1.75) % w, e = Math.min(1, p / 30, (w - p) / 30); fx().glow(M.right + 34 - p, 9 + i * 13.5 + 3 * Math.sin(i * 5), 11, 11 + i * 2.5, 0.5, 0, 0.32 * e, 1, 0.86, 0.66); }
  };
  let shownOpen = 0, now = null; const airy = on => { T.many.balloon.castShadow = T.many.purse.castShadow = on; }; // here they fly so high that nobody misses their shadow, and it saves two calls

  // ---------------------------------------------------------------- the fall: first exactly what touched, then the joke
  const tumble = (px, py, T0, up, t, x0, y0, f) => { const u = Math.min(1, t / T0); if (u >= 1) return true; q.x = x0 + (px - x0) * u; q.y = y0 + (py - y0) * u + up * 4 * u * (1 - u); kit.zipir.pose('zipir.tumble', f, q); if (!q.hide) kit.shade(q.x, q.y, 9, q.z); return false; };
  const down = (s, v, dt) => {
    const A = window.Acts.horse, d = s.dead, t = d.t, f = Math.floor(t * 12), o = d.thing >= 0 ? s.things[d.thing] : null, [a, b] = d.pose, x0 = b.x, y0 = b.y, stop = o ? d.how === 'late' && d.by !== 'flama' : d.d < -20; shownOpen = 0;
    let up = false; for (let i = 0; i < s.things.length; i++) { const g = s.things[i]; if (g.type === 'tramp' && !g.gone && Math.abs(g.at - a.x) < 36) { up = true; if (mat.thing !== g) give(s, i); } }
    const H = Math.max(s.h.y, up ? MAT : 0); q.dx = q.dy = 0; q.z = 0; q.hide = false; q.hat = null; q.nod = 0; q.way = 0; q.yaw = undefined; q.face = undefined; q.snap = !t; k.dx = k.dy = k.z = 0; k.hide = false; k.mix = 0; k.snap = !t; k.ahead = false;
    if (!t) { k.x = a.x; k.y = a.y; horse.pose(a.name, a.frame, k); press(k.x, k.y, 0); q.x = x0; q.y = y0; kit.zipir.pose(b.name, b.frame, q); if (b.name === 'zipir.semsiye') { inHand(); brolly(hand.x + 0.6, hand.y, 1, -0.07); } kit.shade(a.x - 2, a.y + 1, 24, 0); return; }
    if (b.name === 'zipir.semsiye') brolly(x0 + 8.2 + 26 * t, y0 + 21.5 + 34 * t + (kit.calm ? 0 : 1.5 * Math.sin(t * 9)), 1, -0.07 - 0.7 * Math.min(1.4, t)); // the wind takes the umbrella
    // Karamel
    let hx = a.x, name = 'karamel.look', frame = Math.floor(t * 1.4); const tail = d.joke === 1 && !stop && o && d.by === 'engel';
    if (tail) { hx = a.x + 60 * t + 150 * t * t; name = 'karamel.run'; frame = Math.floor((a.x + 90 * t + 150 * t * t) / STRIDE); }
    else if (stop) { hx = d.halt + (a.x - d.halt) * 0.4 * Math.max(0, 1 - t / 0.06); if (t < 0.42) name = 'karamel.brake'; if (t < 0.2 && dt > 0 && !kit.calm) fx().burst('dust', 1, hx + 6 + 16 * (f & 1), 0, 5, 8, 50, 40); }
    else { const w = Math.min(58, 60 * t + 420 * t * t); hx = a.x + w; if (t <= 0.3) { name = 'karamel.run'; frame = Math.floor(hx / STRIDE); } }
    k.x = hx; k.y = H - 1 - onMat(s, hx, H); horse.pose(name, frame, k); press(hx, k.y, dt); kit.shade(hx - 2, H, 24, 0);
    // Zıpır
    if (tail) { const u = Math.min(1, t / 0.12), e = kit.calm ? 0 : Math.sin(t * 17); q.x = x0 + (hx - 27 - x0) * u; q.y = y0 + (17 + H - y0) * u + e; kit.zipir.pose('zipir.kuyruk', f >> 1, q); kit.shade(q.x - 12, q.y, 12, 0); return; }
    if (d.by === 'su') { // sits in the pool, the duck looks at him
      const px = o.at - 3; q.z = 2 * Math.min(1, t * 4); if (tumble(px, 6, 0.24, 14, t, x0, y0, f)) { q.x = px; q.y = 3.6 + (kit.calm ? 0 : 0.35 * Math.sin(t * 4) + 5 * Math.exp(-(t - 0.24) * 9) * 0.3); q.way = 0; kit.zipir.pose('zipir.sit', Math.floor(t * 3), q); }
      if (t > 0.18) { const u = t - 0.18; for (let i = 0; i < 30; i++) { const v0 = 70 + (i * 37) % 46, y = 5 + v0 * u - 130 * u * u, vx = (i - 15) * 4.4, z = 3 + ((i * 23) % 11 - 5) * 6 * u; if (y > 3) T.put('drop', px + vx * u, y, z, 0, 0, Math.atan2(vx, v0 - 260 * u) * -1, 0.5 + (i % 4) * 0.17, 0.85 + (i % 3) * 0.35); } if (u < 0.7 && !kit.calm) for (let i = 0; i < 5; i++) fx().puff(px + (i - 2) * (4 + 6 * u), 7 + 16 * u - 18 * u * u + (i % 2) * 3, 6, i * 0.3, 4 + 6 * u, 0.26 * (1 - u / 0.7), 0.7, 1.5, 2.6); for (let i = 0; i < 3; i++) { const g = clamp(u * 1.3 - i * 0.22, 0, 1); if (g > 0 && g < 1) T.put('ripple', px, 5.15, 2, 0, 0, 0, 4 + g * 14, 3 * (1 - g), 3 + g * 10); } } return;
    }
    if (d.by === 'flama') { if (!tumble(o.at, LOW - 20, 0.07, 0, t, x0, y0, f)) return; const e = kit.calm ? 0 : Math.sin(t * 5) * Math.exp(-t * 0.7); q.x = o.at + e * 1.4; q.y = 93.2 - 5 * Math.exp(-t * 3) * Math.cos(t * 14) - 25; kit.zipir.pose('zipir.hang', 1 + (Math.floor(t * 4) & 1), q); T.tint('flag', FLAGS[2], q.x + 1.6, q.y + 27.6, 5.4, -0.25, 0.3, 0.2 + e * 0.1, 0.9); return; } // hangs in the pennants, one of them over his face
    if (o) {
      const px = o.at, top = TOPS[o.type] || 11.6; if (d.joke === 0) { // over it like a towel, on our side of the horse
        q.z = 8.4 * Math.min(1, t / 0.12); const side = o.type === 'saman' ? 0 : -3.3; if (tumble(px + side, top + 2, 0.2, 10, t, x0, y0, f)) { const w = kit.calm ? 0 : Math.sin((t - 0.2) * 4.4) * Math.exp(-(t - 0.2) * 0.5); q.x = px + side + jolt(t); q.y = top + 1.4 - 1.5 * Math.exp(-(t - 0.2) * 9) * Math.cos((t - 0.2) * 24); q.nod = -2.5 + 0.12 * w; hat[0] = 13 + 4 * Math.min(1, (t - 0.2) * 3); hat[1] = Math.max(3.4 - q.y, 8 - 260 * (t - 0.2) ** 2); hat[2] = 0; hat[3] = -1.5 * Math.min(1, (t - 0.2) * 4); q.hat = hat; kit.zipir.pose('zipir.havlu', Math.floor(t * 2.6), q); kit.shade(q.x, 4, 9, q.z); } return; }
      const far = px + (d.joke === 1 ? 26 : 30), T0 = 0.26; q.z = 13 * Math.min(1, t * 5); if (tumble(far, 0, T0, 16, t, x0, y0, f)) lie(d.joke === 1, far, t - T0, f, 12); return;
    }
    const T0 = Math.sqrt(Math.max(0, d.y) / 420); q.z = 13 * Math.min(1, t * 5); if (t < T0) { q.x = x0; q.y = Math.max(0, d.y - 420 * t * t); kit.zipir.pose('zipir.tumble', f, q); kit.shade(x0, q.y, 9, q.z); } else lie(d.joke !== 0, x0, t - T0, f, 14); // beside the horse
  };
  const lie = (slide, x, u, f, most) => { q.y = 0; if (!slide) { q.x = x; kit.zipir.pose('zipir.stuck', kit.calm ? 0 : Math.floor(u * 6), q); T.put('heap', x, 0, q.z); } else { q.x = x + most * (1 - Math.exp(-u * 60 / most)); kit.zipir.pose('zipir.slide', f >> 1, q); if (u < 0.35 && !kit.calm && kit.dt > 0) fx().burst('dust', 1, q.x + 8, 0, q.z, 5, 30, 40); } kit.hall.spot(q.x, q.z, 12, 8, 0.55, 0); };

  return {
    *warm() { T = kit.things; yield* forms(); horse = yield* makeKaramel(kit); kit.group.add(horse.group); },
    enter(s, v) { horse.wear(v.costume); airy(false); step = 0; shown = shownOpen = 0; mat.thing = null; mat.d = mat.v = 0; },
    draw(s, v, dt) {
      now = s; const wide = kit.M.W > 230; T.many.mast.castShadow = !wide; horse.coat(wide ? 3 : 4); /* on its side the screen shows twice as many things */ if (s.fly && !s.dead && mat.thing !== s.things[s.fly.from]) give(s, s.fly.from); horse.begin(); if (mat.thing && !s.things.includes(mat.thing)) mat.thing = null; things(s, v, s.t); if (s.goal < kit.M.right + 10) kit.podium(s.goal + 38);
      if (s.dead) down(s, v, dt); else ride(s, v, dt); horse.end();
    },
    leave() { horse.sleep(); airy(true); }, strip() { horse.strip(); },
    event(name, d) { if (name === 'perfect' || name === 'record') horse.toss(1); if (name === 'land' && d && d.y > 5) { fx().burst('star', 5, d.x, d.y + 2, 4, 14, 40, 90, [1, 0.86, 0.6]); return true; } if (name === 'bounce') { horse.toss(0.6); if (!kit.calm) fx().burst('star', 6, d.x, d.y + 1, 6, 24, 60, 60, [0.8, 0.9, 1]); return true; } return name === 'float'; }, // coming down on the saddle whirls up no sawdust
    // tools: what belongs to one of Zıpır's own pictures
    with(name) { if (name === 'zipir.semsiye') { inHand(); brolly(hand.x + 0.6, hand.y, 1, -0.07); } },
    figure(name, frame, look, o) {
      horse.begin(); look = look || {}; if (name.startsWith('karamel.')) { horse.wear(o.costume || 'klasik'); const ok = horse.pose(name, frame, Object.assign({ x: 0, y: 0, snap: true }, o.more)); horse.end(); return ok; } horse.end();
      if (name === 'kese') { purse(0, 0, 0.35); return true; }
      const y = 3; // the rules put these outlines 3 below the ground line
      if (name === 'engel' || name === 'engel.high') { barrier(name === 'engel.high' || look.h > 17 ? 'yuksek' : 'engel', 0, y, -TURN); return true; } if (name === 'saman') { T.put('bale', -0.5, 4.65 + y, 0); return true; } if (name === 'havuz') { pool(0, y, 0); duck(0, y, 0, frame ? -0.5 : 0.3); return true; }
      if (name === 'flama') { garland(0, 2, 0, undefined, o.strip); return true; } if (name === 'trambolin.low' || (name === 'trambolin' && look.low)) { sag(frame === 1 ? 4 : frame === 2 ? -3.4 : 0, look.at || 0); trampoline(0, y, true); return true; }
      return false;
    }
  };
};
// a block with round edges
const rounded = (w, h, d, r) => { const g = new BoxGeometry(w, h, d, 4, 4, 6), p = g.attributes.position, n = g.attributes.normal, a = new Vector3(), b = new Vector3(), X = w / 2 - r, Y = h / 2 - r, Z = d / 2 - r; for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const e = (v, s, m) => { const k = v / s; return Math.sign(k) * (Math.abs(k) >= 0.99 ? m + r : Math.min(m, Math.abs(k) * m * 1.99)); }; a.set(e(a.x, w / 2, X), e(a.y, h / 2, Y), e(a.z, d / 2, Z)); b.set(clamp(a.x, -X, X), clamp(a.y, -Y, Y), clamp(a.z, -Z, Z)); a.sub(b).normalize(); n.setXYZ(i, a.x, a.y, a.z); b.addScaledVector(a, r); p.setXYZ(i, b.x, b.y, b.z); } return g; };

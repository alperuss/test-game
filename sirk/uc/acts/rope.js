/* 3D part of "İp": Zıpır walks on a rope high above the ring, the cats of the neighbourhood come the other way. y = 0 is the rope at rest, the
   sawdust lies M.floor below it, a net is spanned over it. Everything is asked from the rules (Acts.rope: where, lift, line, pose, parts) and only drawn.
   The rope is laid out of short twisted pieces along the line the rules know, so that it always goes exactly under his shoes and under the paws.
   The cats are in rope-cats.js. */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry, Color, DynamicDrawUsage } from '../vendor/three.js';
import { hard, sheet, join } from '../sculpt.js';
import { brass, wood, number, soft2, CREAM } from '../things.js';
import { makeCats } from './rope-cats.js';

const PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), soft = t => t * t * (3 - 2 * t);
const PIECE = 8, THICK = 1.3, OVER = 0.8, TOP = 0.2; // length of a piece of rope, its radius, how far its top lies above line(), how far that of the platform under y = 0: both just under his soles
const LAMP = 70, SPAN = 28, CELL = 10, DEPTH = 3.2; // net: half width across the ring, size of a mesh, how far it hangs through
const HELD = 25; // so far below the rope his foot point is when he hangs on it

export default kit => {
  let cats = null, net = null, white = false; const weights = new Float32Array(48), opt = { coat: 0, cap: false, scarf: false, oh: false, snap: false, tail: 0, down: 0, light: 0 }, q = { x: 0, y: 0, z: 0, dx: 0, dy: 0, snap: false, hide: false, way: 0, yaw: undefined, bend: 0 }; let cut = false, nw = 0, mid = 1e9, hit = -9, deep = 0, hitX = 0;
  const dye = new Color(), GLOW = new Color(2.6, 1.75, 0.5), PLAIN = new Color(1, 1, 1);

  // ---- forms
  function* forms() {
    const T = kit.things;
    // rope: three strands turned round each other, once round in one piece, so that all pieces fit together. Only the half that can be seen
    const twist = (() => { const g = new CylinderGeometry(1, 1, PIECE, 6, 8, true, -1.92, 3.84), p = g.attributes.position, n = g.attributes.normal; g.rotateZ(PI / 2); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, y), w = 1.5 * (a - x / PIECE * 2 * PI), k = Math.abs(Math.cos(w)), r = THICK * (0.78 + 0.28 * Math.pow(k, 0.7)), l = Math.hypot(y, z) || 1; p.setXYZ(i, x + PIECE / 2, y / l * r, z / l * r); const s = Math.sin(2 * w) * 0.35; n.setXYZ(i, 0.25 * s, Math.cos(a) + Math.sin(a) * s, Math.sin(a) - Math.cos(a) * s); } return g; })();
    T.add('halat', [hard(twist, { col: '#d8ad68', rough: 0.95, rep: 1.6, paint: (p, u, c) => { const a = Math.atan2(p[2], p[1]), k = Math.abs(Math.cos(1.5 * (a - (p[0] - PIECE / 2) / PIECE * 2 * PI))), w = 0.34 + 0.72 * Math.pow(k, 0.8); c[0] *= w; c[1] *= w * w ** 0.2; c[2] *= w * w ** 0.35; } })], 64); yield;
    // platform: planks with a brass edge, a cloth in scallops round it, lamps along the front. Its top is where the rope is
    const W = 36, D = 34, deck = []; for (let i = 0; i < 6; i++) deck.push(wood(new BoxGeometry(W / 6 - 0.25, 1.6, D), { at: [-W / 2 + (i + 0.5) * W / 6, -0.8 - TOP, 0], col: i % 2 ? '#9a6236' : '#8a542c', rep: 1.5 }));
    deck.push(brass(new BoxGeometry(W + 0.8, 1.1, 1.2), { at: [0, -0.9 - TOP, D / 2 + 0.4] }), brass(new BoxGeometry(W + 0.8, 1.1, 1.2), { at: [0, -0.9 - TOP, -D / 2 - 0.4] }));
    for (const s of [1, -1]) deck.push(sheet(36, 3, (u, v) => { const x = (u - 0.5) * (W + 0.4), k = Math.abs(Math.sin(u * PI * 6)); return [x, -1.6 - TOP - v * (2.6 + 3 * Math.pow(k, 0.7)), s * (D / 2 + 0.55 + Math.sin(u * PI * 12) * 0.35 * v)]; }, { colour: u => Math.floor(u * 6 - 1e-6) % 2 ? '#f7e6c4' : '#c4142c', shade: (u, v) => (0.72 + 0.28 * Math.abs(Math.sin(u * PI * 6))) * (1 - 0.15 * v), rough: 0.95, flip: s > 0 }));
    for (let i = 0; i < 6; i++) deck.push(hard(new SphereGeometry(0.95, 8, 6), { at: [-W / 2 + (i + 0.5) * W / 6, -0.9 - TOP, D / 2 + 1.3], col: '#ffae3c', rough: 0.4, glow: 1.15 })); T.add('taht', deck, 3); yield;
    // the ladder under it, one unit high (stretched to the ground): four posts with rungs, crosses between them
    const ladder = []; for (const x of [-11, 11]) for (const z of [-13, 13]) ladder.push(hard(new CylinderGeometry(1.15, 1.35, 1, 9, 14, true), { at: [x, 0.5, z], each: true, rough: 0.55, paint: (p, u, c) => { const k = Math.floor(u[1] * 14 + 1e-6) % 2; c[0] = k ? 0.62 : 0.86; c[1] = k ? 0.012 : 0.68; c[2] = k ? 0.03 : 0.42; } }));
    for (let i = 0; i < 8; i++) for (const z of [-13, 13]) ladder.push(wood(new BoxGeometry(22, 0.017, 1.3), { at: [0, 0.08 + i * 0.112, z], col: '#c08a4c' })); T.add('iskele', ladder, 3, { shadow: false }); yield;
    // the net is held by posts with a brass ball; they reach below the sand
    T.add('direk', [hard(new CylinderGeometry(0.75, 1, 44, 7, 1, true), { at: [0, -22, 0], col: '#b98a4e', rough: 0.6 }), brass(new SphereGeometry(1.5, 9, 7), { at: [0, 0.4, 0] })], 24, { shadow: false }); yield;
    // board that says how low it hangs, bulbs below it
    const board = [hard(new BoxGeometry(41, 12, 2.6), { at: [0, 15.4, -0.4], col: '#c4142c', rough: 0.55, rep: 2 }), hard(new BoxGeometry(39.4, 6.2, 0.5), { at: [0, 6.5, -1.9], col: '#e8a948', rough: 0.35, metal: 0.4, glow: 0.22 })]; // behind the bulbs a sheet of tin that throws their light down
    for (const s of [1, -1]) board.push(brass(new BoxGeometry(42.4, 1.2, 3.6), { at: [0, 15.4 + 6 * s, -0.2] }), brass(new BoxGeometry(1.2, 12.6, 3.6), { at: [20.6 * s, 15.4, -0.2] }), brass(new TorusGeometry(0.95, 0.35, 6, 12), { at: [17 * s, 21.9, -0.2] }));
    board.push(...letters('ALÇAK', 0, 15.9, 1.15, 6.7, '#fff1cc')); for (let i = 0; i < 5; i++) board.push(hard(new CylinderGeometry(1.5, 1.8, 2.2, 10), { at: [-16 + i * 8, 8.2, -0.2], col: '#4a3a3a', rough: 0.4, metal: 0.9 })); T.add('tabela', board, 3, { shadow: false });
    T.add('ampul', [hard(new LatheGeometry(soft2([[0.02, 0.25], [1.8, 0.5], [3.4, 1.9], [3.7, 3.7], [2.7, 5.6], [1.6, 6.9], [1.4, 7.6]], 12), 14), { col: '#ffb84a', rough: 0.2, glow: 1 })], 15, { shadow: false }); yield;
    // the bicycle: rolls to -x. Frame, saddle, bar with a bell, a lamp in front
    const tube = (a, b, r, col) => { const dx = b[0] - a[0], dy = b[1] - a[1], z = a[2] || 0; return hard(new CylinderGeometry(r, r, Math.hypot(dx, dy), 7), { at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], turn: [0, 0, Math.atan2(dy, dx) - PI / 2], col: col || '#d3182a', rough: 0.3 }); }, bike = [tube([-6, 8.4], [0.2, 4.2], 0.6), tube([0.2, 4.2], [4, 9.2], 0.6), tube([-5.6, 9.2], [3.6, 8.7], 0.5), tube([-5.4, 9], [-5, 12.4], 0.5, '#c9c2ba')];
    for (const z of [1, -1]) bike.push(tube([-7, 3.1, z], [-5.4, 9.6, z * 0.6], 0.42), tube([7, 3.1, z], [0.2, 4.2, z * 0.8], 0.36), tube([7, 3.1, z], [3.9, 9, z * 0.8], 0.36), brass(new CylinderGeometry(0.8, 0.8, 0.7, 8), { at: [-7, 3.1, z * 1.3], turn: [PI / 2, 0, 0] }), brass(new CylinderGeometry(0.8, 0.8, 0.7, 8), { at: [7, 3.1, z * 1.3], turn: [PI / 2, 0, 0] }));
    bike.push(hard(new CylinderGeometry(0.4, 0.4, 6.4, 7), { at: [-5.2, 12.5, 0], turn: [PI / 2, 0, 0], col: '#c9c2ba', rough: 0.25, metal: 0.9 }), ...[1, -1].map(s => hard(new CylinderGeometry(0.62, 0.62, 1.7, 8), { at: [-5.2, 12.5, 3 * s], turn: [PI / 2, 0, 0], col: '#2f1a16', rough: 0.8 })), brass(new SphereGeometry(0.85, 9, 6, 0, PI * 2, 0, PI / 2), { at: [-5.6, 12.9, 1.3] }), hard(new SphereGeometry(1, 10, 7), { at: [4.3, 9.2, 0], size: [2.6, 0.95, 1.9], col: '#5a2f16', rough: 0.5 }), brass(new CylinderGeometry(1.7, 1.7, 0.4, 12), { at: [0.2, 4.2, 0.9], turn: [PI / 2, 0, 0] }), brass(new SphereGeometry(0.95, 9, 7), { at: [-6.7, 10.4, 0] }), hard(new SphereGeometry(0.75, 8, 5), { at: [-7.2, 10.4, 0], size: [0.6, 1, 1], col: '#ffe2a0', glow: 2.4 })); for (const [x, a, l] of [[-7, -0.45, 2.45], [7, 0.75, 1.6]]) bike.push(hard(new TorusGeometry(4.15, 0.3, 4, 10, l), { at: [x, 3.2, 0], turn: [0, 0, a], size: [1, 1, 2.6], col: '#d3182a', rough: 0.3 })); // mudguards
    T.add('velo', bike, 4, { shadow: false });
    const wheel = [hard(new TorusGeometry(3.25, 0.6, 6, 20), { col: '#f3dcb0', rough: 0.7 }), brass(new TorusGeometry(2.72, 0.22, 4, 18), {}), brass(new CylinderGeometry(0.65, 0.65, 1.8, 8), { turn: [PI / 2, 0, 0] })]; for (let i = 0; i < 4; i++) wheel.push(hard(new CylinderGeometry(0.11, 0.11, 5.6, 4), { turn: [0, 0, i * PI / 4], col: '#e6d9c4', rough: 0.3, metal: 0.8 })); T.add('teker', wheel, 8, { shadow: false }); T.add('pedal', [hard(new BoxGeometry(0.5, 1.8, 0.4), { at: [0, 0.9, 0], col: '#c9c2ba', rough: 0.3, metal: 0.9 }), hard(new BoxGeometry(1.7, 0.5, 1.3), { at: [0, 1.8, 0.7], col: '#2f1a16', rough: 0.8 })], 8, { shadow: false }); yield;
    // what the walking cat of a tower carries on its back for the others: a small round stool of cloth
    T.add('minder', [hard(new LatheGeometry(soft2([[0.02, -2.4], [2.3, -2.35], [3.1, -1.6], [3.2, 0], [3.1, 1.6], [2.3, 2.35], [0.02, 2.4]], 7), 24), { col: '#fff', rough: 0.95, rep: 2, paint: (p, u, c) => { const k = Math.floor(u[0] * 12 + 1e-6) % 2; c[0] = k ? 0.84 : 0.05; c[1] = k ? 0.60 : 0.12; c[2] = k ? 0.26 : 0.50; } }), brass(new TorusGeometry(2.75, 0.4, 4, 12), { at: [0, 2, 0], turn: [PI / 2, 0, 0] }), brass(new TorusGeometry(2.75, 0.4, 4, 12), { at: [0, -2, 0], turn: [PI / 2, 0, 0] })], 12, { shadow: false }); yield;
    metres(); yield; mesh(); yield;
  }
  // letters out of strokes, as the numbers of things.js: a board needs few
  const STROKE = { A: [[[-0.32, -0.5], [0, 0.5], [0.32, -0.5]], [[-0.2, -0.14], [0.2, -0.14]]], L: [[[-0.24, 0.5], [-0.24, -0.5], [0.28, -0.5]]], K: [[[-0.26, 0.5], [-0.26, -0.5]], [[0.28, 0.5], [-0.24, -0.02], [0.3, -0.5]]], 'Ç': [[[0.28, 0.32], [0.08, 0.5], [-0.12, 0.5], [-0.3, 0.26], [-0.3, -0.26], [-0.12, -0.5], [0.08, -0.5], [0.28, -0.32]], [[0, -0.52], [0.06, -0.66], [-0.08, -0.74]]] };
  function letters(text, x, y, z, h, col) { const l = []; [...text].forEach((ch, i) => { const X = x + (i - (text.length - 1) / 2) * h * 1.02; for (const row of STROKE[ch]) for (let k = 1; k < row.length; k++) { const a = row[k - 1], b = row[k], dx = (b[0] - a[0]) * h, dy = (b[1] - a[1]) * h, L = Math.hypot(dx, dy); l.push(hard(new BoxGeometry(L + h * 0.17, h * 0.19, 0.8), { at: [X + (a[0] + b[0]) / 2 * h, y + (a[1] + b[1]) / 2 * h, z], turn: [0, 0, Math.atan2(dy, dx)], col, rough: 0.5, glow: 0.35 })); } }); return l; }
  // boards with the metres, hanging under the rope: one form holds all numbers, three may be seen at a time
  const from = [], BOARD = ['levhaA', 'levhaB', 'levhaC']; let boards = null;
  function metres() {
    const list = []; let n = 0; const add = p => { list.push(p); n += p.idx.length; };
    for (let i = 1; i <= 40; i++) { from.push(n); const last = i === 1, w = String(i * 10).length * 6.2 + 6.5; for (const s of [1, -1]) { add(hard(new CylinderGeometry(0.22, 0.22, 4.6, 5), { at: [5 * s, -2.2, 0], col: CREAM, rough: 0.9 })); add(brass(new TorusGeometry(1.55, 0.36, 5, 10), { at: [5 * s, 0.2, 0], turn: [0, PI / 2, 0] })); } add(wood(new BoxGeometry(w + 1.6, 11.6, 1.5), { at: [0, -10, 0], col: '#7a4a28' })); add(hard(new BoxGeometry(w - 0.6, 9.4, 0.8), { at: [0, -10, 0.7], col: last ? '#b01228' : '#cfae78', rough: 0.8 })); add(number(i * 10, 0, -10, 1.3, 6.8, last ? '#ffe9b8' : '#4d0a16')); } from.push(n);
    const all = join(list); boards = BOARD.map(k => { const g = all.clone(); for (const a in all.attributes) g.setAttribute(a, all.attributes[a]); g.setIndex(all.index); return kit.things.add(k, g, 1, { shadow: false }); });
  }
  // the net: cords crossing each other, hanging a little through. Where somebody falls into it, it gives way
  const NX = 44; // so many meshes along the ring
  function mesh() {
    const p = [], nor = [], col = [], aux = [], uv = [], idx = [], R = 0.34, c0 = new Color('#cdb48a'), c1 = new Color('#b3122a'), N = 8;
    const cord = (x0, z0, x1, z1, r, c, seg) => { const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), sx = -dz / l, sz = dx / l; for (let i = 0; i <= seg; i++) { const t = i / seg, x = x0 + dx * t, z = z0 + dz * t, o = p.length / 3; for (let k = 0; k < 3; k++) { const a = k / 3 * 2 * PI + PI / 2, cy = Math.sin(a), cs = Math.cos(a); p.push(x + sx * cs * r, cy * r, z + sz * cs * r); nor.push(sx * cs, cy, sz * cs); const u = (c === c1 && Math.floor(i / 1) % 2) ? 1 : 0; col.push(u ? 0.9 : c.r, u ? 0.72 : c.g, u ? 0.45 : c.b); aux.push(0.9, 0, 0.03); uv.push(t * l / 6, k / 3); } if (i) for (let k = 0; k < 3; k++) { const a = o - 3 + k, b = o - 3 + (k + 1) % 3, d = o + k, e = o + (k + 1) % 3; idx.push(a, b, d, b, e, d); } } };
    const n = SPAN * 2 / CELL; for (let i = -Math.ceil(n); i <= NX; i++) { const x = (i - NX / 2) * CELL; cord(x, -SPAN, x + SPAN * 2, SPAN, R, c0, N); cord(x, SPAN, x + SPAN * 2, -SPAN, R, c0, N); }
    const e = NX / 2 * CELL + SPAN; cord(-e, SPAN, e, SPAN, 1, c1, Math.round(e / 4)); cord(-e, -SPAN, e, -SPAN, 0.9, c1, Math.round(e / 4));
    const g = join([{ pos: p, nor, col, aux, uv, idx }]); net = kit.things.add('ag', g, 1, { shadow: false }); net.userData.rest = g.attributes.position.array.slice(); g.attributes.position.setUsage(DynamicDrawUsage); }
  // gives every point of the net its height: at rest it hangs through in the middle, at `at` (counted from the middle of the form) it is `d` lower
  // Beyond the platforms at both ends (a, b) there is none: what would lie there is laid on its last cord
  const hang = (at, d, lo, hi) => { const g = net.geometry.attributes.position, a = g.array, r = net.userData.rest; for (let i = 0; i < a.length; i += 3) { const x = clamp(r[i], lo, hi); a[i] = x; const z = r[i + 2], k = 1 - (z / SPAN) * (z / SPAN), u = (x - at) / 34, w = d ? d * Math.max(0, 1 - u * u) : 0; a[i + 1] = r[i + 1] - Math.max(0, k) * (DEPTH + w * Math.max(0, 1 - u * u * 0.5)); } g.needsUpdate = true; };

  // ---- where the rope is
  const dipOf = up => up > 6 ? 0 : 2 * soft(clamp((6 - up) / 4, 0, 1)); // so far a cat pulls it down: the rules say 2 while it is lower than 4
  // height of the top of the rope at the place w of the world
  const ropeAt = (s, A, x, w) => { let y = 0; for (let i = 0; i < nw; i += 2) { const b = Math.abs(w - weights[i]); if (b < 22) { const c = Math.cos(b / 22 * PI / 2); y = Math.max(y, weights[i + 1] * c * c); } } return A.line(s, w - x, w) + OVER - y; };
  // the picture reaches beyond the light of the lamp: what comes from there gets a little more colour, so that one sees it as early as in the pixels
  const far = x => 1 + 1.5 * soft(clamp((Math.abs(x - kit.M.x) - 72) / 64, 0, 1)), RED = new Color('#e8203c'), BLUE = new Color('#3a7cf0');
  const balloon = (x, y, col, to) => { kit.things.tint('balloon', dye.copy(col).multiplyScalar(far(x)), x, y, 0, 0, 0, kit.calm ? 0 : 0.05 * Math.sin(kit.time.value * 1.7 + x)); kit.things.put('cord', x, to, 0, 0, 0, 0, 1, y - 8.4 - to, 1); };
  const bag = (o, x, t) => { const y = o.y + (kit.calm ? 0 : 0.5 * Math.sin(t * 2.2 + o.seed)); balloon(x, y + 28, o.y > 70 ? RED : BLUE, y + 7); kit.things.tint('purse', dye.copy(PLAIN).multiplyScalar(far(x)), x, y, 0, 0, 0.35 + (kit.calm ? 0 : 0.3 * Math.sin(t * 1.6 + o.seed))); };
  const HOT = new Color(1.9, 1.75, 1.45), COOL = new Color(0.8, 0.62, 0.42);
  const lamp = (o, x, y, t, world) => { const T = kit.things, f = kit.calm ? 0 : t * 2 + o.seed; if (world) T.tint('tabela', dye.copy(PLAIN).multiplyScalar(far(x)), x, y, 0); else T.put('tabela', x, y, 0); for (let i = 0; i < 5; i++) { const k = 0.5 + 0.5 * Math.sin((f + i) * PI), on = soft(clamp(k * 1.6 - 0.3, 0, 1)); dye.copy(COOL).lerp(HOT, kit.calm ? 0.7 : on); T.tint('ampul', dye, x - 16 + i * 8, y, 0); if (world) kit.fx.glow(x - 16 + i * 8, y + 3.4, 2, 9, 9, 0, 0.12 + 0.2 * on, 1, 0.62, 0.2); }
    if (world) { const top = kit.M.top + 4; for (const s of SIDES) T.put('cord', x + 17 * s, y + 22.4, -0.2, 0, 0, 0, 1.7, top - y - 22.4, 1.7); } };
  const SIDES = [-1, 1];
  const bike = (x, y, roll, pedals) => { const T = kit.things; y += 0.4; T.put('velo', x, y, 0); T.put('teker', x - 7, y + 3.2, 0, 0, 0, roll); T.put('teker', x + 7, y + 3.2, 0, 0, 0, roll); T.put('pedal', x + 0.2, y + 4.2, 1.4, 0, 0, pedals - PI / 2); T.put('pedal', x + 0.2, y + 4.2, -1.4, 0, PI, -pedals - PI / 2 + PI); };

  // a cat, or a whole tower. x, y: foot point in the world; exact: the pictures of the rules, not something between them
  const thing = (s, A, o, X, w, x, d, dt) => {
    const up = A.lift(s, o, x), still = !!d && !d.t, y0 = A.line(s, w - x, w) + up - dipOf(up), step = -w / (o.k > 0.4 ? 3 : 2.2) + o.seed, ouch = o.trod && s.t - o.trod < 0.5 ? s.t - o.trod : 0, hop = ouch && X < x - 23 ? 5 * Math.abs(Math.sin(ouch / 0.2 * PI)) : 0;
    const y = (still ? Math.round(A.line(s, Math.floor(w) - Math.floor(x), w) + up) - (up < 4 ? 2 : 0) : y0) + hop, near = X < x + 14 && X > x - 32 ? 1 : 0; opt.snap = still; opt.oh = !!ouch || !!d && d.hit === o.at; opt.tail = near; opt.cap = opt.scarf = false; opt.light = Math.round((far(X) - 1) * 8); opt.down = d && d.t > 0.35 && !opt.oh ? 1 : 0; if (!kit.M.upright) kit.hall.spot(X, 0, 9, 4, 0.34, kit.M.floor);
    if (o.type === 'bike') { opt.scarf = true; opt.coat = coat(o.seed); const F = -w / 5; cats.put(o, 0, 'kedi.teker', still ? Math.floor(F) : F, X, y, opt); bike(X, y, -w / 3.85, (still ? Math.floor(F) : F) * PI / 2); return; }
    if (o.type === 'frog') { opt.cap = true; opt.coat = coat(o.seed); opt.tail = up > 6 ? 0 : near; cats.put(o, 0, up > 6 ? 'kedi.jump' : 'kedi', step, X, y, opt); return; }
    opt.coat = coat(o.seed); cats.put(o, 0, 'kedi', step, X, y, opt); if (o.n > 1) kit.things.put('minder', X + 2.6, y + 10.7, 0, 0, o.seed, 0, 1, 1.2, 1);
    for (let i = 1; i < o.n; i++) { opt.coat = coat(o.seed + i); cats.put(o, i, 'kedi.sit', s.t + o.seed / 7 + i * 0.4, X + (i % 2 ? 1 : 0), y + i * 16 - 2, opt); if (i > 1) kit.things.put('minder', X + (i % 2 ? -1 : 0), y + i * 16 - 3, 0, 0, o.seed + i, 0, 0.78, 0.3, 0.78); } // a small cushion on each head
  };
  let van = false; const coat = n => van ? 3 : n % 4;

  // ---- after a fall: into the net, everybody has his own way. d: s.dead, y0 height when he touched, N: height of the net
  const into = (x, y0, N, d, dt) => {
    const Z = kit.zipir, t = d.t, f = t * 13, to = d.dir, low = N - 5, depth = -N + 4; q.snap = false; let name, frame = f, X = 0, y = 0;
    if (d.joke === 1 && d.y < 24) { // catches the rope, but not for long
      if (t < 0.1) { const k = t / 0.1; name = 'tumble'; X = to * 9 * k; y = y0 + (-HELD - y0) * k * k; }
      else if (t < 0.3) { name = 'hang'; frame = 1 + (Math.floor(f) & 1); X = to * 9; y = -HELD - 1.5 * Math.sin((t - 0.1) / 0.2 * PI); }
      else { const k = t - 0.3; X = to * 9; y = -HELD - k * k * 380; name = k * k * 380 < depth - 26 ? 'tumble' : 'net'; }
    } else if (d.joke === 0) { // runs on the spot in the empty air, looks at us, drops
      if (t < 0.17) { name = 'air'; X = to * t * 60; y = y0 + 7 * Math.sin(t / 0.17 * PI); }
      else if (t < 0.32) { name = 'wave'; frame = Math.floor(f) >> 1; X = to * 10; y = y0; }
      else { const k = t - 0.32; X = to * 10; y = y0 - k * k * 1500; name = y > N ? 'down' : 'net'; frame = Math.floor(f) >> 1; }
    } else { const T = Math.sqrt((depth + Math.max(0, d.y)) / 420); X = to * Math.min(t * 40, 22); y = t < T ? y0 - t * t * 420 : N - 4 + Math.max(0, (t - T) * 230 - (t - T) * (t - T) * 520); name = y < N ? 'net' : 'tumble'; } // the net sends him back up again
    // in the net: it gives way under him and swings out
    if (y <= N + 2 && hit < 0) { hit = t; hitX = x + X; } if (y <= N + 0.5) { if (hitX !== x + X && d.joke === 2) hitX = x + X; const k = t - hit, a = kit.calm ? 0.35 : 1; deep = 5 + a * 9 * Math.exp(-k * 5) * Math.cos(k * 15); y = Math.max(low, y) - (deep - 5) * 0.9; } else deep *= Math.exp(-dt * 7);
    q.dx = q.dy = 0; q.snap = false; q.x = x + X; q.y = y; if (name === 'net' && hit >= 0 && t - hit > (d.joke === 2 ? 1.3 : 0.8)) { name = 'sulk'; frame = t * 1.5; q.y = N - DEPTH - deep * 0.9 + 1.5; } // later he sits there and thinks about it
    Z.pose('zipir.' + name, frame, q); return X;
  };

  // so high above the ring nobody misses the shadow of a bag, on its side not that of a rose or a platform, and it saves up to five calls
  const shadows = (bags, gifts) => { const m = kit.things.many; m.purse.castShadow = m.balloon.castShadow = bags; m.rose.castShadow = m.slipper.castShadow = m.taht.castShadow = gifts; };

  return {
    lamp: v => v.sky - v.ground,
    *warm() { yield* forms(); cats = yield* makeCats(kit); },
    enter(s, v) { van = v.town === 4; kit.hall.set({ soft: 2.4 }); hit = -9; deep = 0; mid = 1e9; },
    draw(s, v, dt) {
      const A = window.Acts.rope, { things: T, fx, hall, M } = kit, d = s.dead, h = s.h, t = s.t, x = v.x, floor = M.floor, N = -(v.net - v.ground), there = s.done && s.x >= s.done.x; cats.begin(); nw = 0; q.bend = 0; shadows(false, M.upright);
      if (!d) hit = -9;
      // cats first: they weigh something. After a fall they stand in whole units, exactly as they were judged
      let to = s.x; for (const o of s.things) {
        if (o.gone || o.got) continue; const w = A.where(o, d ? s.x : x), X = d ? x + Math.floor(w) - Math.floor(s.x) : w; if (X > M.right + 34) { if (o.at - x > M.W * 2) break; continue; } if (X < M.left - 34) continue;
        if (o.type === 'bag') { bag(o, X, t); continue; } if (o.type === 'lamp') { lamp(o, X, LAMP, v.t, true); q.bend = Math.max(q.bend, clamp((26 - Math.abs(X - x)) / 5, 0, 1) * clamp((h.y + 28 - LAMP) / 5, 0, 1)); continue; } // under it his hat is pressed flat
        if (d && o.type === 'frog') { to = s.x; for (let i = 0; i < 90 && to < s.x + s.speed * d.t && A.lift(s, o, to) > 1.5; i++) to++; const w2 = A.where(o, to), up2 = A.lift(s, o, to), X2 = x + Math.floor(w2) - Math.floor(s.x) ; if (up2 < 6 && nw < 46) { weights[nw++] = X2; weights[nw++] = dipOf(up2) * 1.65; } leap(s, A, o, X2, w2, up2, d); continue; } // who is in the air when he falls still comes down
        const up = A.lift(s, o, x); if (up < 6 && nw < 46) { weights[nw++] = X; weights[nw++] = dipOf(up) * (o.type === 'bike' ? 1.75 : 1.65); } thing(s, A, o, X, w, d ? s.x : x, d, dt);
      }
      // rope, from tower to tower. Under him it shines while it is at its lowest
      const a = Math.max(M.left - 10, -34), b = Math.min(M.right + 10, s.goal + 22), low = !d && !s.done && !h.air ? clamp((A.depth(s) - 0.7) / 0.2, 0, 1) : 0; let i0 = Math.floor(a / PIECE), y0 = ropeAt(s, A, x, i0 * PIECE) - THICK;
      for (let i = i0; i * PIECE < b; i++) { const y1 = ropeAt(s, A, x, (i + 1) * PIECE) - THICK, r = Math.atan2(y1 - y0, PIECE), l = Math.hypot(PIECE, y1 - y0) / PIECE, n = low * clamp(1.5 - Math.abs((i + 0.5) * PIECE - x) / 18, 0, 1); T.tint('halat', dye.copy(PLAIN).lerp(GLOW, n), i * PIECE, y0, 0, 0, 0, r, l * 1.004, 1, 1); y0 = y1; }
      if (low > 0) fx.glow(x, -8, 3, 34, 9, 0, 0.28 * low, 1, 0.6, 0.14);
      // metres hang under it
      let k = 0; for (let i = 0; i < Math.round(s.goal / A.metre / 10) && k < 3; i++) { const X = i * 10 * A.metre; if (X < M.left - 16 || X > M.right + 16) continue; const n = Math.round(s.goal / A.metre / 10) - i - 1; if (n < 0 || n > 39) continue; const g = boards[k].geometry; g.setDrawRange(from[n], from[n + 1] - from[n]); T.put(BOARD[k], X, ropeAt(s, A, x, X) - THICK, 0, 0, 0, kit.calm ? 0 : 0.035 * Math.sin(v.t * 1.9 + i) + clamp(h.vy || 0, -60, 60) * 0.0004 * Math.max(0, 1 - Math.abs(X - x) / 70)); k++; }
      // towers at both ends, on the last one a flag
      if (-26 + 24 > M.left) tower(-26, floor); if (s.goal < M.right + 10) { tower(s.goal + 26, floor); tower(s.goal + 62.2, floor); kit.flag(s.goal + 60, -TOP, -11); }
      // the net
      const at = Math.round((M.left + M.right) / 2 / CELL) * CELL, west = -7.5, east = s.goal + 7.5, half = NX / 2 * CELL + SPAN, ends = (at - half < west || at + half > east) && (M.left < west + 60 || M.right > east - 60);
      if (hit >= 0 || white || mid > 1e8 || (ends ? at !== mid : cut)) { hang(hitX - at, hit >= 0 ? deep : 0, ends ? west - at : -1e9, ends ? east - at : 1e9); white = hit >= 0; mid = at; cut = ends; } T.put('ag', at, N, 0);
      for (let i = Math.floor((M.left - 12) / 56); i * 56 < M.right + 12; i++) { if (i * 56 > west + 9 && i * 56 < east - 9) stake(i * 56, N, floor); } if (west > M.left - 12) stake(west, N, floor); if (east < M.right + 12) stake(east, N, floor);
      // himself
      const y = d ? Math.round(h.y) : h.y; q.z = 0; q.way = 0; q.yaw = undefined; q.dx = q.dy = 0; q.hide = false; q.x = x; q.y = y; q.snap = !!d && !d.t;
      if (d && d.t) into(x, y, N, d, dt); else if (d) kit.zipir.pose(d.pose.name, d.pose.frame, q);
      else if (s.done && !h.air) { // on the platform he turns to us, bows, waves
        if (!there) { q.y = A.line(s, 0, x) + 0.7 * clamp((s.goal + 6 - x) / 20, 0, 1); /* h.y knows nothing of the end of the rope */ kit.zipir.pose('zipir.ip', s.x / 5, q); } else { const D = s.done.t, u = D < 1.2 ? -1 : (D - 1.2) * 0.42 % 1, k = clamp((D - 0.9) * 3, 0, 1); q.y = 0; q.way = -1.25 * soft(k); q.yaw = 0.82 - 0.7 * k; if (u > 0.1 && u < 0.42) kit.zipir.pose('zipir.bow', u < 0.16 || u > 0.36 ? 1 : 0, q); else kit.zipir.pose(u > 0.5 ? 'zipir.wave' : 'zipir.cheer', u > 0.5 ? D * 5 : v.t * 6, q); }
      } else { const p = A.pose(s); q.hide = v.blink; kit.zipir.pose(p.name, p.frame, q); }
      cats.end();
    },
    leave() { cats.sleep(); shadows(true, true); }, strip() { cats.strip(); }, hush() { cats.begin(); cats.end(); },
    event(name, d) {
      if (name === 'jump' || name === 'land') { if (!kit.calm) kit.fx.burst('dust', name === 'jump' ? 3 : 4, d.x, -1, 1, 9, 34, 30, CHALK); return true; } // chalk from his shoes, there is no sawdust up here
      if (name === 'finish') kit.fx.throw('paper', 50, d.x + 30, 74, 150, -16, 0); return false;
    },
    figure(name, frame, look) {
      look = look || {}; if (name === 'lamba') { lamp({ seed: frame }, 0, 0, 0, false); return true; }
      if (!name.startsWith('kedi')) return false; const n = Math.max(0, ['sarman', 'gri', 'alaca', 'beyaz'].indexOf(look.fur)); cats.begin(); FIG.n = name; opt.coat = n; opt.snap = true; opt.cap = !!look.cap || name === 'kedi.kasket' || (name === 'kedi.jump' && !look.fur); opt.scarf = name === 'kedi.teker'; opt.oh = !!look.oh; opt.tail = look.tail === 4 ? 1 : 0; opt.down = opt.light = 0; const ok = cats.put(FIG, 0, name, frame, 0, 0, opt); if (name === 'kedi.teker') bike(0, 0, frame * PI / 2 * 1.5, frame * PI / 2); cats.end(); return ok;
    }
  };
  function leap(s, A, o, X, w, up, d) { opt.snap = !d.t; opt.coat = coat(o.seed); opt.cap = true; opt.scarf = false; opt.oh = d.hit === o.at; opt.tail = 0; opt.down = 0; opt.light = 0; const line = A.line(s, X - kit.M.x, w); cats.put(o, 0, up > 6 ? 'kedi.jump' : 'kedi', -w / (o.k > 0.4 ? 3 : 2.2) + o.seed, X, d.t ? line + up - dipOf(up) : Math.round(line + up) - (up < 4 ? 2 : 0), opt); }
  function stake(x, N, floor) { for (const s of SIDES) { kit.things.put('direk', x, N, s * (SPAN + 0.4)); } kit.hall.spot(x, SPAN, 5, 4, 0.4, floor); }
  function tower(x, floor) { kit.things.put('taht', x, 0, 0); kit.things.put('iskele', x, floor, 0, 0, 0, 0, 1, -floor - 2.4, 1); kit.hall.spot(x, 0, 26, 24, 0.5, floor); }
};
const FIG = { n: '' }, CHALK = [0.95, 0.95, 1.05];

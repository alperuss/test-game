/* The rolling balls: leather gores with seams, sewn over a gold cord, brass caps with a star. One set of forms for all of them, drawn
   in three calls however many there are: 'goreA' (every other gore, takes the strong colour), 'goreB' (the ones between, the light colour), 'trim' (cords, caps, stars).
   Only the half that looks at us is made: a ball rolls about the axis across the track, its back is never seen. 'core' is the dark ball inside, it throws the shadow of all.
   Made with radius R; the pole leans a little (LEAN) away from the axis it rolls on, so that its star goes round. */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry, TubeGeometry, CatmullRomCurve3, BufferGeometry, Float32BufferAttribute, Matrix4, Vector3 } from '../vendor/three.js';
import { hard, sheet, move } from '../sculpt.js';
import { brass, v2, soft2 } from '../things.js';

export const R = 14; const MOST = 26; /* so many balls can be in one picture: one too many would not be seen */ const PI = Math.PI, SIX = PI / 3, LEAN = 0.3, FROM = 0.2, TO = 1.98, tilt = new Matrix4().makeRotationY(0.8).multiply(new Matrix4().makeRotationX(-LEAN)).multiply(new Matrix4().makeRotationY(-0.8));
// a place on the ball: b = angle from the pole that looks at us, a = angle round it, r = distance from the middle. The seams bend towards the pole like the leaves of a wheel
const bend = b => 0.62 * (1 - Math.sin(Math.min(b, PI / 2))), spot = (a, b, r) => { const A = a + bend(b), s = Math.sin(b) * r; return [Math.cos(A) * s, Math.sin(A) * s, Math.cos(b) * r]; };
const noise = (x, y, z) => Math.sin(x * 0.61 + 1.3 * Math.sin(z * 0.5 + y * 0.3)) * Math.sin(y * 0.57 + 1.1 * Math.sin(x * 0.43)) * 0.5 + 0.5 * Math.sin(x * 1.9 + z * 1.3) * Math.sin(y * 2.1 - z * 0.7);
const lean = list => list.map(q => move(q, tilt));

// one gore, a little blown up between its seams. limp: 0..1 how empty the ball is: folds
const gore = (i, nu, nv, limp, col) => {
  const B = v => FROM + (TO - FROM) * v, edge = (u, v) => Math.min(u, 1 - u) * SIX * Math.sin(B(v)) * R;
  const point = (u, v) => { const b = B(v), e = edge(u, v), a = (i + u) * SIX; let r = R + 0.05 - 0.62 * Math.exp(-e * e / 1.1) - 0.3 * Math.exp(-Math.pow((b - FROM) * R, 2) / 1.2); if (limp) r -= limp * (0.5 + Math.sin(a * 5 + Math.sin(b * 6) * 1.4) * Math.sin(b * 7 + a * 2)); return spot(a, b, r); };
  return sheet(nu, nv, point, { flip: true, col: col || '#fff', rough: limp ? 0.62 : 0.4, fur: 0.07 /* glows a little of itself: one must see it coming in the dark beside the big lamp */, shade: (u, v) => {
    const e = edge(u, v), [x, y, z] = point(u, v), n = noise(x, y, z), worn = Math.max(0, Math.sin(x * 1.7 + n * 4) * Math.sin(y * 1.3 - z) - 0.72) * 0.9; // dirt sits in the seams, the paint is rubbed off here and there
    return (1 - 0.5 * Math.exp(-e * e / 0.7)) * (0.93 + 0.09 * n) * (1 - 0.12 * Math.max(0, B(v) - 1.3)) + worn; } });
};
// a star with five rays and a ridge on each, laid on the ball
const star = (a, b, size, turn, high) => {
  const pos = [], C = new Vector3(...spot(a, b, 1)), U = new Vector3(0, 1, 0).cross(C).normalize(), V = C.clone().cross(U), at = (r, w, h) => { const p = C.clone().addScaledVector(U, Math.cos(w) * r / R).addScaledVector(V, Math.sin(w) * r / R).normalize().multiplyScalar(R + h); return [p.x, p.y, p.z]; };
  for (let k = 0; k < 10; k++) { const p = i => at(i % 2 ? size * 0.44 : size, turn + i * PI / 5, 0.12); pos.push(...at(0, 0, high), ...p(k), ...p(k + 1)); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new Float32BufferAttribute(new Array(pos.length / 3 * 2).fill(0), 2)); g.computeVertexNormals(); return g;
};
const cap = () => [ // a brass button on the pole, a star in it
  brass(new LatheGeometry(v2([[0.02, 1.15], [1.7, 1.05], [2.1, 0.7], [2.5, 0.75], [2.95, 0.55], [3.25, 0.1], [3.2, -0.5]].reverse()), 26), { at: [0, 0, R - 0.25], turn: [PI / 2, 0, 0], rough: 0.3 }),
  hard(new CylinderGeometry(1.75, 1.75, 0.3, 20), { at: [0, 0, R + 0.78], turn: [PI / 2, 0, 0], col: '#8c0f20', rough: 0.4 }), brass(new SphereGeometry(0.8, 10, 6), { at: [0, 0, R + 0.9], size: [1, 1, 0.6] })];
const cord = i => { const l = []; for (let k = 0; k <= 9; k++) l.push(new Vector3(...spot(i * SIX, FROM + (TO - FROM) * k / 9, R - 0.3))); return hard(new TubeGeometry(new CatmullRomCurve3(l), 22, 0.4, 5), { col: '#e8a53a', rough: 0.45, metal: 0.65, rep: 0.2, paint: (p, u, c) => { const w = Math.sin(u[0] * 190) > 0 ? 1.1 : 0.72; c[0] *= w; c[1] *= w; c[2] *= w; } }); };

// something flat laid on the ball: w long, h wide, turned, d thick, middle at (a, b)
const plaster = (a, b, w, h, turn, d, col) => {
  const g = new BoxGeometry(w, h, d, 8, 3, 1), p = g.attributes.position, C = new Vector3(...spot(a, b, 1)), U = new Vector3(0, 1, 0).cross(C).normalize(), V = C.clone().cross(U), c = Math.cos(turn), e = Math.sin(turn), q = new Vector3();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = Math.max(0, Math.abs(x) - w / 2 + h * 0.5) / (h * 0.5), y = p.getY(i) * (1 - 0.4 * k * k); q.copy(C).addScaledVector(U, (x * c - y * e) / R).addScaledVector(V, (x * e + y * c) / R).normalize().multiplyScalar(R + d / 2 + p.getZ(i)); p.setXYZ(i, q.x, q.y, q.z); }
  g.computeVertexNormals(); return hard(g, { col, rough: 0.85 });
};
const mend = () => { // the ball that leaks: two plasters crossed over the hole, a third one, a valve with a cork that does not hold
  const at = spot(SIX * 3.5, 0.92, R - 0.2), n = new Vector3(...at).normalize(), tz = Math.acos(n.y), ty = Math.atan2(n.x, n.z);
  return [plaster(SIX * 1.5, 0.82, 7.4, 2.4, 0.6, 0.5, '#ff9f86'), plaster(SIX * 1.5, 0.82, 7.4, 2.4, -0.8, 0.95, '#ffb49a'), plaster(SIX * 5.5, 0.95, 6.4, 2.4, 1.2, 0.5, '#ff9f86'),
    brass(new CylinderGeometry(1.15, 1.5, 1.5, 12), { at, turn: [tz, ty, 0] }), brass(new TorusGeometry(1.5, 0.35, 6, 14), { at, turn: [tz + PI / 2, ty, 0] }), hard(new CylinderGeometry(0.75, 0.95, 1.5, 10), { at: spot(SIX * 3.5, 0.92, R + 0.9), turn: [tz, ty + 0.2, 0], col: '#b98a55', rough: 0.9 })];
};

export function* ballForms(T) {
  const A = [0, 2, 4], B = [1, 3, 5];
  T.add('goreA', lean(A.map(i => gore(i, 12, 18))), MOST, { shadow: false }); yield; T.add('goreB', lean(B.map(i => gore(i, 12, 18))), MOST, { shadow: false }); yield;
  T.add('trim', lean([...[0, 1, 2, 3, 4, 5].map(cord), ...cap(), ...A.map(i => brass(star((i + 0.5) * SIX, 0.98, 3.5, 0.5 + i, 0.75), { rough: 0.34, col: '#ffc04a' }))]), MOST, { shadow: false }); yield;
  T.add('patch', lean(mend()), 3, { shadow: false }); yield;
  for (const [n, k] of [['limp1', 0.55], ['limp2', 1.15]]) { T.add(n, lean([0, 1, 2, 3, 4, 5].map(i => gore(i, 14, 22, k, i % 2 ? '#fff0da' : '#e2590c'))), 2, { shadow: false }); yield; }
  // sawdust pressed aside where a ball stands: a low wall round the hollow. R wide, one unit high
  const wall = hard(new LatheGeometry(v2([[4.2, -0.4], [5.4, 0.7], [6.4, 0.95], [7.6, 0.6], [9.6, 0.05], [10, -0.3]].reverse()), 30), { col: '#94602f', rough: 1, rep: 3, paint: (p, u, c) => { const w = 0.8 + 0.3 * Math.sin(p[0] * 2.1 + p[2] * 1.3) * Math.sin(p[2] * 2.7 - p[0]); c[0] *= w; c[1] *= w; c[2] *= w; } });
  for (let i = 0; i < wall.nor.length; i += 3) { const y = wall.nor[i + 1] * 0.6, z = wall.nor[i + 2] * 0.6 + 0.8, x = wall.nor[i] * 0.6, n = Math.hypot(x, y, z); wall.nor[i] = x / n; wall.nor[i + 1] = y / n; wall.nor[i + 2] = z / n; } // it looks more towards us than it does: the cold light from behind would make it blue
  T.add('ridge', [wall], MOST, { shadow: false });
  // the sign over his head when the balls have knocked: touch now
  T.add('bang', [hard(new LatheGeometry(soft2([[0.02, 0], [1.1, 0.2], [2.1, 6.4], [1.9, 8.4], [0.02, 9]], 14), 16), { at: [0, 4.6, 0], col: '#ffc62e', rough: 0.35, glow: 0.75 }), hard(new SphereGeometry(1.75, 14, 10), { at: [0, 1.75, 0], col: '#ffc62e', rough: 0.35, glow: 0.75 }), ...[[0, 8.8, 0.9]].map(q => hard(new SphereGeometry(1, 10, 6), { at: [q[0] - 0.7, q[1] + 2.4, 1.4], size: [0.5, 1.2, 0.4], col: '#fff', rough: 0.2, glow: 0.9 }))], 1, { shadow: false }); yield;
  T.add('core', [hard(new SphereGeometry(R - 1.05, 22, 14), { col: '#3a1a10', rough: 0.9 })], MOST); yield;
}

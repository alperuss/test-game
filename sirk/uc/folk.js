/* Heads that speak, as small pictures with a clear background: the director ('mudur': 0 looks at us, 1 through the megaphone) and the
   man in the cap who knows better ('kasketli': 0, 1 finger in the air), drawn once when the circus is built; Zıpır and Minnoş in any
   pose for menus. Same clay and cloth, same lamps as in the ring. */
import { InstancedMesh, OrthographicCamera, Matrix4, SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry } from './vendor/three.js';
import { melt, hard, join } from './sculpt.js';
import { brass, v2 } from './things.js';

const PI = Math.PI, SKIN = '#f2b48e', S = 6, BOX = [-17, -4, 38, 46]; // units: left, low, wide, high; S points for one unit
const E = (x, y, z, a, b, c, col, o) => Object.assign({ e: [x, y, z, a, b, c], b: 0, col, k: 1.6 }, o), C = (p, col, o) => Object.assign({ c: p, b: 0, col, k: 1 }, o), two = f => [1, -1].flatMap(f), ball = (r, at, o) => hard(new SphereGeometry(r, 16, 12), Object.assign({ at }, o));
const eyes = (y, z, x) => two(s => [ball(1.55, [x * s, y, z], { col: '#fffaf0', rough: 0.2 }), ball(0.85, [x * s + 0.25, y - 0.05, z + 0.95], { col: '#170f14', rough: 0.12 }), ball(0.28, [x * s + 0.55, y + 0.4, z + 1.62], { col: '#ffffff', rough: 0.1, glow: 1 })]);
const clay = { cell: 0.95, ao: 3 };
const PEOPLE = {
  mudur(f) {
    const RED = '#c4142c', up = f ? 0.7 : 0, l = [
      melt([E(0, 3, 0, 10.5, 9, 6.5, RED, { k: 4 }), ...two(s => [E(7.6, 9.6, 0, 4.4, 4, 5, RED, { k: 3 })].map(q => (q.e[0] *= s, q))), E(0, 5, 4.3, 3.6, 8.6, 3.3, '#fff6e6', { k: 0.5 }), ...(f ? [C([8, 8, 2, 3, 11, 4, 9, 2.6], RED, { k: 2 }), C([11, 4, 9, 2.6, 7.6, 11.5, 12.5, 2.2], RED), E(7.4, 13, 13, 2.1, 1.9, 2, '#fffaf0', { k: 0.5 })] : [])], clay),
      melt([E(0, 20.4, 0, 7, 6.7, 6.6, SKIN), ...two(s => [E(3.4 * s, 18.4, 4.6, 2.7, 2.4, 2.2, '#ee9a7c'), E(7.1 * s, 20, -0.4, 1.3, 2, 1.1, SKIN)]), E(0, 14.6, 4, 2.6, 1.6, 2.2, SKIN)], { cell: 0.9, ao: 2 }), ball(1.75, [0, 19.9, 7.2], { col: '#e87a5c', rough: 0.45, size: [1, 0.9, 1] }),
      melt(two(s => [C([0.6 * s, 17.7, 7.4, 1.35, 4 * s, 16.7, 6.9, 1.35], '#2a1614'), C([4 * s, 16.7, 6.9, 1.3, 7.2 * s, 17.4, 5.3, 0.95], '#2a1614'), C([7.2 * s, 17.4, 5.3, 0.9, 8.8 * s, 19.4, 4.3, 0.5], '#2a1614')]), { cell: 0.6, ao: 0.6 }), ball(1.2, [0, 15.7, 6.3], { col: '#7a1622', size: [1.4, f ? 0.9 : 0.4, 0.7], rough: 0.5 }),
      ...eyes(22.1, 5.3, 2.8), melt(two(s => [C([1.4 * s, 24.4 + up, 6, 0.55, 4.4 * s, 24.7 + up * 1.4, 5.2, 0.7], '#2a1614')]), { cell: 0.5, ao: 0.4 }), melt(two(s => [E(6.3 * s, 22.6, -0.6, 1.6, 3, 3, '#2a1614')]), { cell: 0.8 }),
      hard(new LatheGeometry(v2([[0.02, 25.2], [9.4, 25.5], [9.9, 26.1], [9.3, 26.7], [6.2, 26.6], [5.6, 28], [6.1, 36], [5.6, 36.6], [0.02, 36.7]]), 36), { col: '#191624', rough: 0.3 }), hard(new CylinderGeometry(5.95, 5.85, 2.1, 36, 1, true), { at: [0, 27.9, 0], col: '#d3182a', rough: 0.6 }),
      ...two(s => [ball(1, [8.6 * s, 13, 0.4], { size: [3.7, 1.1, 3.9], col: '#ffbf45', metal: 1, rough: 0.3 }), ...[-2.6, -1.3, 0, 1.3, 2.6].map(d => brass(new CylinderGeometry(0.42, 0.5, 1.9, 7), { at: [8.6 * s + d * s * 0.9, 11.8, 2.9 + (2 - Math.abs(d)) * 0.35] })), ball(1, [1.9 * s, 12.6, 6.6], { size: [1.9, 1.35, 0.8], turn: [0, 0, 0.2 * s], col: '#15121c', rough: 0.4 })]), ball(0.8, [0, 12.6, 7.1], { col: '#d3182a' }), ...[8.6, 4.8, 1].map(y => brass(new SphereGeometry(0.75, 10, 8), { at: [0, y, 7.5] })) ];
    if (f) { const m = new LatheGeometry(v2([[1.1, 0], [1.5, 0.3], [2, 4], [3.4, 8.4], [5.8, 11.6], [6.3, 11.9], [6, 12.2], [5.4, 11.7], [3, 8.4], [1.6, 4], [0.9, 0.4]]), 28); l.push(hard(m, { at: [2.4, 15.9, 8.4], turn: [0.55, 0, -1.22], col: '#ffbf45', metal: 0.75, rough: 0.34, glow: 0.1 })); }
    return l;
  },
  kasketli(f) {
    const G = '#5f9a34', check = (x, y, z, N, c, l) => { if (c[1] > c[0] * 1.6) { const k = (Math.abs(((x + 40) % 3.4) - 1.7) < 0.42 ? 1 : 0) + (Math.abs(((y + 40) % 3.4) - 1.7) < 0.42 ? 1 : 0); for (let i = 0; i < 3; i++) c[i] *= k === 2 ? 0.35 : k ? 0.6 : 1; } return l; }, tweed = (p, u, c) => { const k = (Math.abs(((p[0] + 40) % 2.6) - 1.3) < 0.35) || (Math.abs(((p[2] + 40) % 2.6) - 1.3) < 0.35); if (k) for (let i = 0; i < 3; i++) c[i] *= 0.55; };
    const l = [
      melt([E(0, 2, 0, 10, 8.4, 6.2, G, { k: 4 }), ...two(s => [E(7.2 * s, 7.4, 0, 3.9, 3.7, 4.6, G, { k: 3 })]), E(0, 4, 4.2, 2.9, 7.6, 2.9, '#fff1d6', { k: 0.5 }), ...(f ? [C([8.4, 5.6, 2, 3, 11.4, 4.4, 7, 2.6], G, { k: 2 }), C([11.4, 4.4, 7, 2.5, 11.6, 11, 9, 2.1], G)] : [C([8.4, 5.4, 2, 3, 6.4, 0.4, 7.6, 2.5], G, { k: 2 }), C([6.4, 0.4, 7.6, 2.4, -3, 1.6, 8.6, 2.2], G), C([-8.4, 5.4, 2, 3, -6.6, -0.6, 7, 2.5], G, { k: 2 })])], { ...clay, cell: 0.7, paint: check }),
      melt([E(0, 16.8, 0, 6.7, 6.6, 6.3, SKIN), ...two(s => [E(3.2 * s, 14.9, 4.4, 2.6, 2.3, 2.1, '#ea9c7e'), E(6.8 * s, 16.6, -0.4, 1.3, 1.9, 1.1, SKIN)]), ...(f ? [E(11.7, 13.2, 9.6, 2.3, 2.1, 1.9, SKIN, { k: 0.8 }), C([11.2, 14, 9.8, 0.85, 11, 18.6, 9.9, 0.75], SKIN, { k: 0.6 })] : [E(-4.4, 2, 9.4, 2, 1.9, 1.8, SKIN, { k: 0.6 })])], { cell: 0.75, ao: 2 }), ball(2.05, [0.2, 16.3, 6.8], { col: '#e07a5a', rough: 0.5, size: [1, 0.95, 1] }),
      melt(two(s => [E(1.9 * s, 13.6, 6.6, 2.4, 1.35, 1.3, '#5a3522', { k: 0.8 }), E(4 * s, 12.8, 5.6, 1.4, 1.2, 1, '#5a3522', { k: 0.8 })]), { cell: 0.55, ao: 0.6 }), ball(1.1, [0, 11.9, 5.7], { col: '#7a1622', size: [1.3, f ? 0.8 : 0.35, 0.7] }), ...eyes(18.9, 5, 2.7), melt(two(s => [C([1.3 * s, 20.8 + (s < 0 && f ? 0.7 : 0), 5.7, 0.55, 4.2 * s, 20.9, 4.9, 0.65], '#5a3522')]), { cell: 0.5, ao: 0.4 }), melt(two(s => [E(6 * s, 18.6, -1, 1.4, 2.6, 2.6, '#8b7a70')]), { cell: 0.8 }),
      hard(new SphereGeometry(1, 34, 16), { at: [-0.4, 23.6, -0.6], size: [8.6, 3.5, 8.6], turn: [0.16, 0, 0], col: '#9a6236', rough: 0.95, paint: tweed }), hard(new CylinderGeometry(6.7, 6.9, 1.7, 30), { at: [0, 21.6, 0], col: '#7a4a28', rough: 0.95 }), ball(1, [0.3, 21.6, 6.6], { size: [6, 0.7, 4], turn: [0.28, 0, 0], col: '#8a5630', rough: 0.9 }), ball(0.9, [-0.4, 27, -0.6], { size: [1, 0.6, 1], col: '#7a4a28', rough: 0.95 }), hard(new TorusGeometry(3.2, 0.9, 8, 20), { at: [0, 10.4, 1.6], turn: [PI / 2 + 0.2, 0, 0], col: '#fff1d6', rough: 0.9 }), ...[6.6, 3].map(y => ball(0.6, [0, y, 7.1], { col: '#8b8999', rough: 0.4 })) ];
    return l;
  }
};

export function* makeFolk(kit) {
  const done = {}, order = [], cam = new OrthographicCamera(); let probe = null;
  const alone = (mesh, f) => { const l = kit.scene.children.filter(o => o !== mesh && !o.isLight && o.visible); for (const o of l) o.visible = false; try { return f(); } finally { for (const o of l) o.visible = true; } };
  const look = b => { cam.left = b[0]; cam.right = b[0] + b[2]; cam.bottom = b[1]; cam.top = b[1] + b[3]; cam.near = 1; cam.far = 900; cam.position.set(0, 0, 400); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
  const bust = (who, f) => {
    const mesh = new InstancedMesh(join(PEOPLE[who](f)), kit.mats.thing, 1), white = kit.Color; mesh.setMatrixAt(0, new Matrix4().makeRotationY(0.42)); mesh.setColorAt(0, new white('#fff')); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; kit.scene.add(mesh);
    kit.engine.aim({ x: 0, hero: 40, ground: 260, sky: 260, unit: 2, upright: true }); look(BOX); const c = alone(mesh, () => kit.engine.shoot(cam, BOX[2] * S, BOX[3] * S, 0.62)); kit.scene.remove(mesh); mesh.geometry.dispose(); mesh.dispose(); return c;
  };
  const api = {
    BOX, use(p) { probe = p; },
    // the four of the bubbles, after everything has its program
    *paint() { for (const who in PEOPLE) for (const f of [0, 1]) { done[who + f] = bust(who, f); yield; } },
    /* q: {who: 'mudur' | 'kasketli', frame} or {who: 'zipir' | 'minnos', pose: 'cheer', frame, costume, box: [left, low, wide, high] in units, scale: points for
       one unit}. A canvas, kept for the next time (do not draw on it), or null. For menus and pauses: not while an act is being played, figures lose their pose */
    portrait(q) {
      if (PEOPLE[q.who]) { const k = q.who + (q.frame ? 1 : 0); return done[k] || (done[k] = bust(q.who, q.frame ? 1 : 0)); } if (!probe) return null; const b = q.box || (q.who === 'minnos' ? [-32, -3, 60, 44] : [-13, -3, 26, 42]), s = q.scale || 4, costume = q.costume || 'klasik', key = [q.who, q.pose, q.frame || 0, costume, b, s].join(); if (done[key]) return done[key];
      const c = probe(q.who + '.' + (q.pose || (q.who === 'minnos' ? 'stand' : 'cheer')), q.frame || 0, { costume, x0: b[0], y0: b[1], w: b[2], h: b[3], s, real: true, more: q.more }); if (!c) return null; done[key] = c; order.push(key); if (order.length > 40) delete done[order.shift()]; return c;
    }
  };
  yield; return api;
}

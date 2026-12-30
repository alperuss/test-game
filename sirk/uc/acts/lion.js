/* 3D part of "Alevli çember": Minnoş runs, Zıpır sits on him, rings of fire come. THE MODEL for the other acts.
   It asks the rules where everything is (Acts.lion.pose, where, middle) and only draws. Rings stand turned a little (TURN), else they
   were a line from the side; what counts of them is their lowest and highest part, and that stands where the rules say. */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, BoxGeometry } from '../vendor/three.js';
import { hard } from '../sculpt.js';
import { brass, hoopForm, v2, RED, GOLD } from '../things.js';
import { makeMinnos } from '../minnos.js';

const PI = Math.PI, TURN = 0.4, SEAT = -4, HOLE = 0.03; // HOLE: so much of the lowest part of a ring is bare lath, one goes over it. Beside it small flames, as high as the rules have the ring there
const bagUp = (o, t) => o.cy + Math.sin(t * 2 + o.seed);

export default kit => {
  const near = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (!o.gone && !o.passed) return window.Acts.lion.where(o, s.x) - s.x < 36; } return false; };
  let cat = null, step = 0, puff = 0; const q = { x: 0, y: 0, way: 0, yaw: undefined, dx: 0, dy: 0, snap: false, soot: 0, hide: false, hat: null }, spot = { x: 0, speed: 1 }, loose = [0, 0, 0, 0];

  function* forms() {
    const T = kit.things, dark = { col: '#5a4a48', rough: 0.35, metal: 1 };
    T.add('hoop', hoopForm(), 7, { shadow: false }); yield; // it gives light: a shadow of it would only darken the rider
    // the cart is as low and narrow as the rules have it: 12 wide, 4.5 high. It is long across the track
    const cart = [hard(new BoxGeometry(11.6, 1.5, 26), { at: [0, 3, 0], col: RED, rough: 0.5 }), brass(new BoxGeometry(12.1, 0.5, 26.6), { at: [0, 3.9, 0] }), hard(new BoxGeometry(11, 0.5, 25.4), { at: [0, 4.15, 0], col: '#4a2612', rough: 0.9 }), brass(new BoxGeometry(12.1, 0.45, 26.6), { at: [0, 2.2, 0] })];
    for (const x of [-3.7, 3.7]) cart.push(hard(new CylinderGeometry(0.4, 0.4, 29, 6), { at: [x, 1.9, 0], turn: [PI / 2, 0, 0], ...dark })); for (const x of [-3.2, 0, 3.2]) cart.push(brass(new SphereGeometry(0.75, 8, 6), { at: [x, 3.05, 13.1], size: [1, 1, 0.5] }));
    for (const z of [-9, 9]) cart.push(brass(new BoxGeometry(5.2, 1.3, 2.6), { at: [0, 4.9, z * Math.cos(TURN)] })); T.add('cart', cart, 7);
    const wheel = [hard(new TorusGeometry(1.95, 0.5, 5, 13), { col: '#3a2320', rough: 0.6 }), brass(new CylinderGeometry(0.75, 0.75, 1.3, 7), { turn: [PI / 2, 0, 0] })]; for (let i = 0; i < 3; i++) wheel.push(hard(new BoxGeometry(3.6, 0.5, 0.5), { turn: [0, 0, i * PI / 3], col: '#f1c35c', rough: 0.5 })); T.add('wheel', wheel, 28, { shadow: false }); yield;
    // what carries a high ring: two turned posts, one unit high, stretched as needed, and a fork under the lath
    const post = []; for (const z of [-7, 7]) post.push(hard(new CylinderGeometry(0.8, 1.05, 1, 9), { at: [0, 0.5, z], col: '#fff', rough: 0.55, paint: (p, u, c) => { const k = Math.floor(p[1] * 5 + u[0] * 2) % 2; c[0] = k ? 0.7 : 0.42; c[1] = k ? 0.47 : 0.012; c[2] = k ? 0.2 : 0.02; } })); T.add('post', post, 5);
    T.add('fork', [-7, 7].map(z => brass(new LatheGeometry(v2([[0.6, -1.4], [1.5, -1], [1.2, -0.3], [2.1, 0.8], [2.2, 1.5], [0.02, 1.5]]), 12), { at: [0, 0, z] })), 5, { shadow: false });
    // chain: ten links in one piece, two units each
    const link = []; for (let i = 0; i < 10; i++) link.push(brass(new TorusGeometry(1.15, 0.32, 4, 8), { at: [0, i * 3 + 1.5, 0], size: [0.72, 1.5, 0.72], turn: [0, i % 2 ? PI / 2 : 0, 0] })); T.add('chain', link, 22, { shadow: false }); T.add('eyelet', [brass(new TorusGeometry(1.7, 0.45, 6, 14), { at: [0, 1.6, 0] }), brass(new BoxGeometry(2.6, 1.4, 5.6), {})], 4, { shadow: false }); yield;
    // the brazier burns no higher than its outline says: a flat dish on three feet
    const bowl = [hard(new LatheGeometry(v2([[0.02, 1.6], [2.2, 1.7], [4.2, 2.6], [5.6, 4.4], [6, 5.4], [6.45, 5.55], [6.4, 6], [5.5, 5.9], [4.9, 5.1], [2, 4.9], [0.02, 4.9]]), 20), { col: '#ffb050', rough: 0.36, metal: 0.72, glow: 0.12 })];
    for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + 0.5; bowl.push(hard(new CylinderGeometry(0.7, 0.45, 3.2, 7), { at: [Math.cos(a) * 3.5, 1.2, Math.sin(a) * 3.5], turn: [Math.sin(a) * 0.35, 0, Math.cos(a) * 0.35], col: '#8f5a2a', rough: 0.35, metal: 1 }), brass(new SphereGeometry(0.85, 8, 6), { at: [Math.cos(a) * 4, 0.1, Math.sin(a) * 4] })); }
    let k = 3; const r = () => { k = (k * 16807) % 2147483647; return k / 2147483647; }; for (let i = 0; i < 15; i++) { const a = i * 2.4, d = 4.3 * Math.sqrt(i / 15), hot = r(); bowl.push(hard(new SphereGeometry(1.35, 5, 3), { at: [Math.cos(a) * d, 5.5 + r() * 0.5, Math.sin(a) * d], turn: [r() * 3, r() * 3, 0], size: [1, 0.75, 0.85], col: hot > 0.4 ? '#ff5a10' : '#2a1512', rough: 0.9, glow: hot > 0.4 ? 1.7 : 0 })); }
    T.add('bowl', bowl, 6); T.add('meatball', [hard(new SphereGeometry(4, 14, 10), { col: '#8a4a22', rough: 0.5, paint: (p, u, c) => { const w = 0.8 + 0.25 * Math.sin(p[0] * 2.3 + p[1] * 3.1) * Math.sin(p[2] * 2.7); c[0] *= w; c[1] *= w; c[2] *= w; } })], 1); yield;
  }

  /* Towards the right edge one looks along a ring that is turned by TURN: far away it would be a burning pole. So beyond the middle of the picture it and
     what carries it turn on with the line of sight, and it is seen as a ring all the way. Where he meets it, it stands as the rules have it. */
  const further = x => kit.snap ? 0 : Math.max(0, Math.atan((x - kit.M.eyeX) / kit.M.D));
  // ---- one thing at x, its middle at cy
  const balloon = (x, y, z, col, to) => { kit.things.tint('balloon', col, x, y, z, 0, 0, kit.calm ? 0 : 0.05 * Math.sin(kit.time.value * 1.7 + x)); kit.things.put('cord', x, to, z, 0, 0, 0, 1, y - 8.4 - to, 1); };
  const ring = (o, x, cy, t, fine, dead) => {
    const T = kit.things, R = o.ry + 0.7, k = R / 39.2 /* its opening is that of the rules: from ry - 1 below the middle to ry + 2 above it */; cy += 1.3; const low = cy - 42 * k, cart = o.type !== 'bag' && o.type !== 'swing' && o.type !== 'hoop', more = further(x), turn = TURN + more; T.put('hoop', x, cy, 0, 0, -turn, 0, k);
    kit.fx.hoop(x, cy, R * 1.03, o.seed * 0.37, fine > 0 ? 1.25 + 0.5 * fine : 1, dead ? 0 : -0.1 - o.k * 0.35, turn, HOLE);
    if (cart) wagon(x, 0, low, more);
    if (o.type === 'swing') { T.put('eyelet', x, cy + R + 1.2, 0, 0, -turn, 0); for (let y = cy + R + 3.6; y < kit.M.top + 4; y += 30) T.put('chain', x, y, 0); kit.hall.spot(x, 0, 20, 12, 0.3, 0); }
    if (o.type === 'bag') { const b = o.cy - bagUp(o, t), top = cy + R; balloon(x - 7, top + 25 - b, -3, '#e8203c', top + 0.4); balloon(x + 6, top + 29 + b, 3, '#3a7cf0', top + 0.4); if (!o.got) { const y = bagUp(o, t); T.put('purse', x, y, 0, 0, 0.35 + 0.3 * Math.sin(t * 1.6 + o.seed)); T.put('cord', x, y + 7, 0, 0, 0, 0, 1, top - 2 - y - 7, 1); } kit.hall.spot(x, 0, 16, 10, 0.3, 0); }
  }, WX = [-3.7, 3.7], WZ = [-13.4, 13.4];
  // low: where the lath begins
  const wagon = (x, y, low, more) => {
    const T = kit.things, a = -x / 2.4, c = Math.cos(more || 0), e = -Math.sin(more || 0); T.put('cart', x, y, 0, 0, -(more || 0), 0); for (const dx of WX) for (const z of WZ) T.put('wheel', x + dx * c + z * e, y + 2.2, z * c - dx * e, 0, -(more || 0), a);
    if (low > 5) { T.put('post', x, y + 4.4, 0, 0, -TURN - (more || 0), 0, 1, low - 4.4 + 0.6, 1); T.put('fork', x, y + low + 0.4, 0, 0, -TURN - (more || 0), 0); } kit.hall.spot(x, 0, 11, 20, 0.6, 0);
  };
  const gift = (o, x, t) => { if (o.got) return; const y = bagUp(o, t); balloon(x, y + 28, 0, '#3a7cf0', y + 7); kit.things.put('purse', x, y, 0, 0, 0.35 + 0.3 * Math.sin(t * 1.6 + o.seed)); kit.hall.spot(x, 0, 9, 7, 0.3, 0); };
  const bowl = (o, x, y) => { y = y || 0; kit.things.put('bowl', x, y, 0, 0, o.seed); kit.fx.bowl(x, y + 5.4, o.seed * 0.37, 1, 5.3, 13.4); kit.hall.spot(x, 0, 10, 9, 0.7, 0); };

  const small = on => { const m = kit.things.many; m.balloon.castShadow = m.purse.castShadow = m.post.castShadow = on; cat.coat(on ? 6 : 5); }; // shadows nobody misses (each one costs a call) and a layer of hair
  return {
    *warm() { yield* forms(); cat = yield* makeMinnos(kit); kit.group.add(cat.group); },
    enter(s, v) { cat.wear(v.costume); step = puff = 0; },
    draw(s, v, dt) {
      small(kit.M.W <= 230); // on its side the screen shows twice as many things
      const A = window.Acts.lion, { fx, hall, M } = kit, d = s.dead, h = s.h, t = s.t, home = s.done && s.x >= s.done.x, x = v.x, y0 = d ? Math.round(h.y) : h.y; cat.begin();
      spot.x = x; spot.speed = s.speed;
      // things: from x of this very picture. After a fall they stand in whole units, exactly as they were judged
      for (const o of s.things) {
        if (o.gone) continue; const X = d ? x + Math.floor(A.where(o, s.x)) - Math.floor(s.x) : A.where(o, x); if (X > M.right + 34) { if (o.at - x > M.W * 2) break; continue; } if (X < M.left - 34) continue;
        if (o.type === 'bowl') bowl(o, X); else if (o.type === 'gift') gift(o, X, t); else ring(o, X, d ? Math.round(A.middle(o, s)) : A.middle(o, spot), t, o.fine && t - o.fine < 0.35 ? 1 - (t - o.fine) / 0.35 : 0, d);
      }
      if (s.goal < M.right + 10) kit.podium(s.goal + 38);
      // the two of them
      const singed = s.singed && t - s.singed < 0.8 && !d && !near(s), hide = v.blink && !d, list = A.pose(s), base = Math.round(h.y); let hat = null; for (const p of list) if (p.name === 'hat') hat = p;
      for (const p of list) {
        if (p.name === 'hat') continue; const z = p.name.charCodeAt(0) === 122, at = p.frame; q.x = x; q.y = y0; q.dx = p.x; q.dy = p.y - base; q.snap = !!d && !d.t; q.soot = p.soot || (singed && z ? 0.55 : 0); q.hide = hide; q.hat = null; q.z = 0;
        if (z) { if (hat) { loose[0] = hat.x - p.x + 1; loose[1] = Math.max(1, hat.y - p.y); loose[2] = 0; loose[3] = d.t * 7; q.hat = loose; } if (home) { // he turns to us, bows, waves
            const u = s.done.t < 1.2 ? -1 : (s.done.t - 1.2) * 0.42 % 1, k = Math.max(0, Math.min(1, (s.done.t - 0.9) * 3)); q.way = -1.25 * k * k * (3 - 2 * k); q.yaw = 0.82 - 0.7 * k; q.dx -= 3 * k; if (u > 0.1 && u < 0.42) kit.zipir.pose('zipir.bow', u < 0.16 || u > 0.36 ? 1 : 0, q); else kit.zipir.pose(u > 0.5 ? 'zipir.wave' : p.name, u > 0.5 ? s.done.t * 5 : at, q); }
          else { q.way = 0; q.yaw = undefined; kit.zipir.pose(p.name, at, q); } } else cat.pose(p.name, at, q);
        // smoke: from a hat that was in the fire, from both when they are black
        if ((p.soot && d.t < 2.4 || singed && z) && !hide) for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i * 0.25) % 1; fx.puff(x + p.x + (z ? 1 : 4) + Math.sin(i * 2.1 + k * 4) * 3 - k * 5, y0 + p.y - base + (z ? 27 : p.name === 'minnos.sit' ? 34 : 26) + k * 22, 3, i * 0.31, 3 + k * 7, 0.55 * (1 - k) * Math.min(1, k * 6), 0.16, 0.15, 0.17); }
      }
      if (!hide) { if (!home) kit.shade(x - 1 + (d ? list[0].x : 0), y0, 27, 0); if (d && !(list[1].y > 40)) kit.shade(x + list[1].x, list[1].y, 9, 2); }
      if (home) { const u = (t * 5) % 3; if (u < 1) kit.things.put('meatball', x + 21.5 - 2 * u, DECK + 25.5, 5, 0, 0, u, 1 - 0.55 * u); }
      // sawdust under his paws
      if (!d && !h.air && !home && dt > 0) { const f = Math.floor(x / 14); if (f !== step) { step = f; if (!kit.calm) fx.burst('dust', 2, x + (f % 2 ? 12 : -13), 0, 4, 6, 26, -8); } }
      cat.end();
    },
    get cat() { return cat; }, // the title and the costumes borrow Minnoş, see uc/title.js
    leave() { cat.sleep(); small(true); }, strip() { cat.strip(); },
    figure(name, frame, look, o) {
      const T = kit.things; look = look || {};
      if (name.startsWith('minnos.')) { cat.begin(); if (cat.costume !== (o.costume || 'klasik')) cat.wear(o.costume || 'klasik'); const ok = cat.pose(name, frame, Object.assign({ x: 0, y: 0, snap: true }, o.more)); cat.end(); return ok; } cat.begin(); cat.end();
      if (name === 'mangal') { bowl({ seed: frame }, 0, 2); return true; } // the rules put its outline 2 below the ground line
      if (name === 'kese') { T.put('purse', 0, 0, 0); return true; } if (name === 'balon') { T.tint('balloon', look.hue === 'r' ? '#e8203c' : '#3a7cf0', 0, 21, 0); return true; }
      if (name === 'cember') { ring({ type: 'hoop', seed: 0, ry: (look.ry || 30) - 2 /* the picture is asked with 2 more */, cy: 0, k: 0 }, 0, 0, 0, 0, null); return true; } if (name === 'araba') { wagon(0, 2, (look.h || 9) - 3.4); return true; }
      return false;
    }
  };
};
const DECK = 12;

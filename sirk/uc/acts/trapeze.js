/* 3D part of "Trapez": bars on long ropes swing under the roof, Zıpır flies from one to the next, below him lies the net.
   Where everything is comes from the rules (Acts.trapeze: barX, barY, angle, pose, outcome), forms from trapeze-form.js.
   A bar lies along the way, because the rules have it 27 long and 5 thick; it hangs on two ropes of the same length, so it stays level.
   He swings with it without steps (zipir.pose, flow); whole poses only when somebody judges (dead.t = 0, tools). */
import { forms, softCloth, softNet, PLAT, NET, DEEP, TILE, TILES, MAT } from './trapeze-form.js';

// he lingers a little at each frame of the rules and passes quicker between two: so he is never off their outline for longer than 0.07 s (measured: without this 0.155 s)
const near = F => { const n = Math.round(F), d = F - n; return n + d * (0.6 + 1.6 * d * d); };
const PI = Math.PI, SIDE = 4.2, TURN = 0.4, BAREST = 0.03, HOLES = 26 + 9; // HOLES: so near a trampoline the net has none of itself (netAt in the rules)
const UP = { 'zipir.flip': -25, 'zipir.uc': -13, 'zipir.up': -28, 'zipir.trapez': 0 }, STAND = -30; // how far the foot point of a pose is above his hands
const CHALK = [0.46, 0.64, 1.02], clamp = (v, a, b) => Math.min(b, Math.max(a, v)), RED = '#e8203c', STEEL = '#9a93a8';

export default kit => {
  const q = { x: 0, y: 0, dx: 0, dy: 0, z: 0, way: 0, yaw: undefined, nod: 0, snap: false, soot: 0, hide: false, hat: null, flow: false, face: undefined }, z = { fly: null }, zf = {}, loose = [0, 0, 0, 0], hat = { on: false, x: 0, y: 0, vx: 0, vy: 0, a: 0 };
  const net = { d: 0, v: 0, x: 0, first: 0, here: new Array(TILES).fill(false), on: false, hit: false }; let cloth = null, soft = null, wasDead = false, home = 0, lane = 0;
  const holed = (s, i) => { for (let k = 0; k < s.tramps.length; k++) if (Math.abs(s.tramps[k].x - i * TILE - TILE / 2) < HOLES) return true; return false; };
  const flat = v => Math.floor(v);

  const rope = (x, y, a, long, step, col, z) => { const T = kit.things, n = Math.max(1, Math.ceil(long / step)), h = long / n, c = Math.cos(a) * h, e = -Math.sin(a) * h; for (let i = 0; i < n; i++) if (col) T.tint('tz.halat', col, x + e * i, y + c * i, 0, 0, 0, a, 1, h / 10, 1); else T.put('tz.halat', x + e * i, y + c * i, z * (1 - i / n), 0, 0, a, 1, h / 10, 1); };
  const bar = (b, x, y, a, z) => { // bar at (x, y), its yoke above, ropes up to the roof. z: how far it gives way to somebody who flies past
    const T = kit.things, X = b.px, Y = b.py + 0.5, l = Math.hypot(x - X, y + 0.5 - Y); T.put('tz.sopa3', x, y + 0.5, z); T.put('tz.yoke', X, Y, 0); for (let k = -7; k <= 7; k += 14) { rope(x + k, y + 0.5, a, l, 11, null, z); rope(X + k, Y, 0, kit.M.top + 8 - Y, 26, null, 0); }
  };
  const ring = (x, y, o, lit, dead) => { const R = o.ry - 1.3, k = R / 39.2, cy = y + 1.3, turn = TURN + (dead === undefined ? 0 : Math.atan((x - kit.M.eyeX) / kit.M.D)); /* far ahead on a wide screen one would look along its plane: there it is turned further, so that its hole is seen from the first moment */ kit.things.put('hoop', x, cy, 0, 0, -turn, 0, k); kit.fx.hoop(x, cy, R * 1.03, o.seed * 0.37, 1 + 0.6 * lit, dead ? 0 : -0.06, turn, BAREST); if (dead !== undefined) rope(x, cy + 42 * k, 0, kit.M.top + 8 - cy - 42 * k, 20, STEEL); };
  const gift = (x, y, seed, t) => { const T = kit.things, w = kit.calm ? 0 : 1; T.put('purse', x, y, 0, 0, 0.35 + 0.3 * w * Math.sin(t * 1.6 + seed)); T.tint('balloon', RED, x, y + 28, 0, 0, 0, 0.05 * w * Math.sin(t * 1.7 + seed)); T.put('cord', x, y + 7, 0, 0, 0, 0, 1, 12.8, 1); };
  const tramp = (x, y, soft) => { kit.things.put('tz.sicra', x, y, 0); if (!soft) kit.things.put('tz.bez', x, y, 0); };
  const puff = (n, x, y, wide, speed, vx) => { if (!kit.calm) kit.fx.burst('dust', n, x, y, 0, wide, speed, vx, CHALK); };

  // the net between left and right, without what the soft one shows
  const mesh = (s, M) => {
    const T = kit.things, a = Math.floor((M.left - 22) / TILE), b = Math.ceil((M.right + 22) / TILE), from = net.on ? net.first : 1e9; let was = !holed(s, a - 1);
    for (let i = a; i <= b; i++) {
      const here = !holed(s, i), x = i * TILE, inside = i >= from && i < from + TILES; if (here && !inside) T.put('tz.ag3', x, 0, 0);
      const tower = Math.abs(x + 74) < 26 || (x > s.plat - 16 && x < s.plat + 60); if (here !== was) { if (!(i > from && i < from + TILES)) T.put('tz.enine', x, 0, 0); if (!tower) T.put('tz.direk3', x, 0, 0); } else if (here && !tower && ((i % 4) + 4) % 4 === 2) T.put('tz.direk3', x, 0, 0); was = here;
    }
  };
  // somebody lies in it: goes down with him, swings up again
  const give = (s, list, dt) => {
    const d = s.dead, p = d && list[0], low = p ? p.y + (p.name === 'zipir.net' ? -1 : -2) : 99, press = d && low < NET ? Math.min(11, NET - low) : -99;
    if (press > 0 && (!net.on || Math.abs(p.x - net.x) > 30)) { net.on = true; net.x = p.x; net.first = Math.floor(p.x / TILE) - 4; net.d = 0; net.v = 0; net.hit = false; for (let i = 0; i < TILES; i++) net.here[i] = !holed(s, net.first + i); }
    if (!net.on) { soft.visible = false; return; }
    if (press > 0 && !net.hit) { net.hit = true; puff(5, p.x, NET + 2, 26, 46, 0); }
    if (kit.calm) net.d = Math.max(0, press); else { net.v += (-620 * net.d - 8.5 * net.v) * dt; net.d += net.v * dt; if (net.d < press) { net.d = press; net.v = Math.max(net.v, 40); } }
    if (press < 0 && Math.abs(net.d) < 0.08 && Math.abs(net.v) < 2) { net.on = false; soft.visible = false; return; }
    soft.visible = true; soft.position.x = net.first * TILE; soft.userData.bend(net.d, net.x - net.first * TILE, net.here);
  };

  return {
    lamp: () => 74,
    *warm() { yield* forms(kit); cloth = softCloth(kit); soft = softNet(kit); kit.group.add(cloth, soft); yield; },
    enter() { net.on = false; net.d = net.v = 0; hat.on = false; wasDead = false; home = lane = 0; if (soft) soft.visible = cloth.visible = false; },
    leave() { kit.engine.key.angle = 0.36; if (soft) soft.visible = cloth.visible = false; },
    draw(s, v, dt) {
      kit.engine.key.angle = v.upright ? 0.54 : 0.62; /* the lamp shines wider here: the next bar is far away and must be seen */ const A = window.Acts.trapeze, { M, fx, hall } = kit, T = kit.things, d = s.dead, still = !!d && !d.t, e = d || s.done ? 0 : v.ahead || 0, c = s.c + e, whole = still || kit.snap, t = v.t; let f = s.fly;
      if (e && f) { Object.assign(zf, f); zf.x += f.vx * e; zf.y += f.vy * e; f = zf; } Object.assign(z, s); z.c = c; z.fly = f; const list = A.pose(z), p = list[0];

      // ---- below: net, trampolines, towers, signs
      give(s, list, dt); mesh(s, M); hall.spot((M.left + M.right) / 2, 0, M.W, DEEP + 20, 0.34, 0); let sagging = false;
      for (let i = 0; i < s.tramps.length; i++) {
        const o = s.tramps[i]; if (o.x < M.left - 34 || o.x > M.right + 34) continue; const u = o.hit === undefined ? 9 : s.t - o.hit, moves = u >= 0 && u < 0.7 && !sagging; tramp(o.x, -1, moves); hall.spot(o.x, 0, 24, 22, 0.75, 0);
        if (moves) { sagging = true; cloth.position.set(o.x, -1, 0); cloth.userData.bend(kit.calm ? (u < 0.05 ? 3 : 0) : 4.6 * Math.cos(u * 33) * Math.exp(-u * 7.5), clamp(o.sag || 0, -11, 11)); }
      } cloth.visible = sagging;
      if (M.left < -40) { T.put('tz.kule3', -74, 0, 0); hall.spot(-74, 0, 26, DEEP + 14, 0.5, 0); } if (M.right > s.plat - 24) { T.put('tz.varis3', s.plat + 22.5, 0, 0); hall.spot(s.plat + 22.5, 0, 42, DEEP + 14, 0.55, 0); kit.flag(s.plat + 46, PLAT, -24); }
      const metres = Math.round(s.goal / s.metre); for (let i = 0, k = 0; i < metres / 10 && k < 2; i++) { const x = i * 10 * s.metre; if (x < M.left - 20 || x > M.right + 20) continue; let free = true; for (let j = 0; j < s.tramps.length; j++) if (Math.abs(s.tramps[j].x - x) < 42) free = false; if (free && metres - i * 10 > 0) { kit.signs(k++, metres - i * 10, x, 0, DEEP + 22); hall.spot(x, DEEP + 22, 13, 6, 0.6, 0); } }

      // ---- above: rings, bags, bars. Who flies past a bar goes past it on our side, else it would go through his head
      const way = whole || s.done ? 0 : d ? (d.fly ? 1 : 0) : f ? 1 : clamp((Math.abs(s.snap[0]) + Math.abs(s.snap[1]) - 1) / 14, 0, 1); lane = whole || kit.cut ? 0 : lane + (way - lane) * Math.min(1, dt * 30);
      for (let i = 0; i < s.rings.length; i++) { const o = s.rings[i]; if (o.x < M.left - 34 || o.x > M.right + 34) continue; const lit = o.lit && s.t - o.lit < 0.35 ? 1 - (s.t - o.lit) / 0.35 : 0; ring(whole ? flat(o.x) : o.x, whole ? Math.round(o.y) : o.y, o, lit, !!d); }
      for (let i = 0; i < s.bags.length; i++) { const o = s.bags[i]; if (o.got || o.x < M.left - 24 || o.x > M.right + 24) continue; gift(o.x, o.y + (kit.calm ? 0 : 1.2 * Math.sin(t * 2.2 + o.seed)), o.seed, t); }
      for (let i = 0; i < s.bars.length; i++) { const b = s.bars[i]; if (b.px < M.left - 72 || b.px > M.right + 72) continue; const x = A.barX(b, c), y = A.barY(b, c); const by = i === s.on ? 1 : clamp((74 - Math.hypot(x - p.x, y - p.y - 13)) / 26, 0, 1); bar(b, whole ? flat(x) : x, whole ? Math.round(y) : y, A.angle(b, c), -SIDE * lane * by); }
      if (s.on >= 0 && s.bars[s.on + 1]) { // the next bar is outside for a moment: an arrow at the edge goes up and down with it
        const b = s.bars[s.on + 1], x = A.barX(b, c), far = x - M.right + 4; if (far > 0) { const k = 0.92 + 0.04 * Math.min(8, 2 + far / 8), w = kit.calm ? 0 : Math.sin(t * 7) * 0.9; T.put('tz.ok3', M.right - 6.6 * k + w - 0.6, A.barY(b, c) + 0.5, 14, 0, 0, 0, k); }
        if (s.dots && v.phase === 'play' && A.turnRate(s.bars[s.on], c) >= 0.35) pearls(A, z, c);
      }

      // ---- he
      const name = p.name, hang = name === 'zipir.trapez', lift = d && !d.fly && d.t ? -25 : UP[name] === undefined ? STAND : UP[name]; q.x = p.x; q.y = p.y - lift; q.dy = lift; q.dx = 0; q.snap = still || (wasDead && !d); wasDead = !!d; q.soot = p.soot ? 1 : 0; q.hide = v.blink && !d; q.flow = false; q.hat = null; q.way = 0; q.yaw = undefined; q.nod = 0; q.face = undefined; q.z = SIDE * lane; let F = p.frame;
      if (still) { q.x = flat(p.x); q.y = Math.round(p.y) - lift; q.soot = d.pose[0].soot ? 1 : 0; }
      else if (hang && !whole) { const b = s.bars[s.on]; q.flow = true; F = near(clamp((A.angle(b, c) - A.turnRate(b, c) * 0.1) * 12 / PI, -4, 4) + 4); q.nod = 0.1 * Math.sin(A.angle(b, c)); }
      if (d) tumble(d, p, dt); else hat.on = false;
      if (s.done) finale(s, p, dt, F); else { home = 0; kit.zipir.pose(name, F, q); }
      if (q.soot && d.t && d.t < 2.6) for (let i = 0; i < 5; i++) { const k = (s.t * 0.9 + i * 0.2) % 1; fx.puff(p.x + Math.sin(i * 2.1 + k * 4) * 4 - k * 3, p.y + 12 + k * 24, 3, i * 0.31, 3 + k * 7, 0.6 * (1 - k) * Math.min(1, k * 6), 0.16, 0.15, 0.17); }
    },
    event(name, d) {
      if (name === 'catch') { puff(5, d.x, d.y + 2, 12, 22, 20); return true; } if (name === 'bounce' || name === 'toss') { puff(6, d.x, MAT + 1, 22, 40, 10); return true; } if (name === 'land') { puff(7, d.x, PLAT + 1, 16, 44, 30); return true; } if (name === 'release') { puff(2, d.x, d.y, 8, 12, 10); return true; } return false;
    },
    figure(name, frame, look) {
      const T = kit.things; look = look || {}; cloth.visible = soft.visible = false;
      switch (name) {
        case 'sopa': T.put('tz.sopa3', 0, 0.5, 0); return true;
        case 'kese': T.put('purse', 0, 0, 0); return true;
        case 'balon': T.tint('balloon', RED, 0, 21, 0); return true;
        case 'cember': ring(0, 0, { ry: look.ry || 36, seed: 0 }, 0, undefined); return true;
        case 'kule': T.put('tz.kule3', 0, -PLAT, 0); return true;
        case 'trambolin': if (look.low) return false; tramp(0, 0, frame % 3 !== 0); if (frame % 3) { cloth.visible = true; cloth.position.set(0, 0, 0); cloth.userData.bend(frame % 3 === 1 ? 5 : -3, look.at || 0); } return true;
        default: return false;
      }
    }
  };

  // the way he would fly if he let go now. Bright and large = he gets there
  function pearls(A, s, c) {
    const b = s.bars[s.on], good = A.outcome(s, s.on, c), f = A.letGo(b, c), end = good ? good.t : 0.6; let i = 0;
    for (let t = 0.09; t < end; t += 0.085) { const x = f.x + f.vx * t, y = f.y - 10 + f.vy * t - 215 * t * t; if (good) kit.things.tint('tz.inci', '#ffc04a', x, y, -7, 0, 0, 0, 1.22 + (kit.calm ? 0 : 0.12 * Math.sin(kit.time.value * 9 - i))); else kit.things.tint('tz.inci', '#7d6f9c', x, y, -7, 0, 0, 0, 0.72); i++; }
  }
  // his hat does not fall as fast as he does: it comes down after him and stays on the net
  function tumble(d, p, dt) {
    const bare = kit.zipir.POSES[p.name.slice(6)][0].bare; if (!bare) { hat.on = false; return; }
    if (!hat.on) { hat.on = true; hat.x = p.x - 2; hat.y = p.y + 26; hat.vx = 38; hat.vy = 46; hat.a = 0.1; }
    const floor = NET + 1.5 - (net.on ? net.d * 0.6 : 0); hat.vy = Math.max(-150, hat.vy - 420 * dt); hat.y += hat.vy * dt; hat.x += hat.vx * dt; if (hat.y <= floor) { hat.y = floor; hat.vy = hat.vy < -40 ? -hat.vy * 0.35 : 0; hat.vx *= 0.86; hat.a += (1.25 - hat.a) * Math.min(1, 9 * dt); } else hat.a += (kit.calm ? 0 : 3.4) * dt;
    loose[0] = hat.x - p.x; loose[1] = hat.y - p.y; loose[2] = 5; loose[3] = hat.a; q.hat = loose;
  }
  // on the platform: he walks to its middle, turns to us, cheers, bows, waves
  function finale(s, p, dt, F) {
    const D = s.done, there = D.x >= s.plat + 25.5; home = there ? home + dt : 0; const k = clamp((home - 0.1) * 3.2, 0, 1), k3 = k * k * (3 - 2 * k); q.way = -1.25 * k3; if (there) q.yaw = 0.82 - 0.7 * k3; q.dx = -3 * k3;
    if (there && D.t > 1.2) { const u = (D.t - 1.2) * 0.42 % 1; if (u > 0.1 && u < 0.42) kit.zipir.pose('zipir.bow', u < 0.16 || u > 0.36 ? 1 : 0, q); else if (u > 0.5) kit.zipir.pose('zipir.wave', D.t * 5, face(q)); else kit.zipir.pose('zipir.cheer', D.t * 5, q); } else kit.zipir.pose(p.name, F, q);
    kit.hall.spot(p.x, 0, 10, 8, 0.5, PLAT + 0.2);
  }
  function face(o) { o.face = 'glad'; return o; }
};

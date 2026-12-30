/* 3D part of "Toplar": Zıpır runs backwards on a rolling ball and jumps to the next one. Asks the rules where everything is (Acts.balls.where, pose)
   and only draws. A ball of radius r has its middle at height r and is r + 1 thick: it lies one unit deep in the sawdust.
   How a ball gives way (soft) follows from the state and from the time of the last knock, never the other way round. See API3D.md. */
import { Matrix4, Quaternion, Vector3, Color } from '../vendor/three.js';
import { ballForms, R } from './balls-form.js';

const PI = Math.PI, hex = l => l.map(c => new Color(c)), { min, max, abs, exp, cos, sin, floor, round } = Math;
// strong and light colour of a ball, as in the pixels: red, blue, green, small purple, the leaking one
const A = hex(['#c4101f', '#1c57d8', '#12805a', '#7427b4', '#ee6a12']), B = hex(['#ffe3b4', '#ffc02e', '#ffe3b4', '#ff93c4', '#fff4e2']);
const EARTH = new Color(0.5, 0.42, 0.34), DUST = [0.4, 0.44, 0.48], DECK = 12, EDGE = 47 /* middle of the podium after the goal: his last ball just touches it */, NONE = -9, size = o => max(4, round(o.r)); // as the rules round it
// how far apart the middles of two balls are that touch, both on the ground
const touch = (a, b) => 2 * Math.sqrt((a.r + 1) * (b.r + 1)), MANY = 26, at = new Float64Array(MANY), who = new Int32Array(MANY);

export default kit => {
  const m = new Matrix4(), S = new Matrix4(), P = new Vector3(), Q = new Quaternion(), Z = new Vector3(0, 0, 1), ONE = new Vector3(1, 1, 1);
  const q = { x: 0, y: 0, z: 0, way: 0, yaw: undefined, nod: 0, dx: 0, dy: 0, snap: false, hide: false, hat: null, face: undefined, size: null }, hat = [0, 0, 0, 0], thin = [1, 1, 1];
  // what the picture remembers: when a ball was pushed off or knocked, how far the smooth height of his shoes is behind the one in whole units
  let slip = 0, last = 0, held = false, now = null, cut = false /* he is somewhere else at once: no mixing of poses */; const push = [NONE, -1], knock = [NONE, -1, -1];

  // ---- one thing
  // a copy that is squeezed after it was turned: put() of the kit knows only the other order
  const copy = (name, col) => { const f = kit.things.many[name]; if (!f || f.count >= f.instanceMatrix.count) return; f.setMatrixAt(f.count, m); if (col) { f.userData.tinted = true; f.setColorAt(f.count, col); } f.count++; };
  // x, y the middle, r as in the rules, sq units flatter and wider, wide: more or less wide, leak 0 = tight, 1..2.7 = so much air has gone, z nearer to us
  const ball = (x, y, r, hue, roll, sq, wide, leak, z) => {
    z = z || 0;
    const k = (r + 1) / R, g = kit.things; x -= 0.5; S.makeScale(k * (r + 1 + sq + (wide || 0)) / (r + 1), k * (r + 1 - sq) / (r + 1), k); m.compose(P.set(0, 0, 0), Q.setFromAxisAngle(Z, roll), ONE).premultiply(S).setPosition(x, y - sq, z);
    copy('trim'); if (leak > 1.18) { copy(leak > 1.75 ? 'limp2' : 'limp1'); S.makeScale(0.86, 0.86, 0.86); m.multiply(S); } else { copy('goreA', A[hue]); copy('goreB', B[hue]); } if (leak) copy('patch'); copy('core');
    g.put('ridge', x, 0, z, 0, 0, 0, k, 0.8 + 0.35 * max(0, sq), k); kit.hall.spot(x, z, r * 0.95 + sq, 8 * k + 2, 0.8, 0);
  };
  const gift = (o, x, t, still) => { const b = sin(t * 2.2 + o.seed) * 1.5, y = o.y - (still ? round(b) : b), T = kit.things; T.tint('balloon', '#3a7cf0', x, y + 28, 0, 0, 0, kit.calm ? 0 : 0.05 * sin(kit.time.value * 1.7 + x)); T.put('cord', x, y + 7, 0, 0, 0, 0, 1, 12.6, 1); T.put('purse', x, y, 0, 0, 0.35 + 0.3 * sin(t * 1.6 + o.seed)); kit.hall.spot(x, 0, 9, 7, 0.22, 0); };
  // how much a ball gives way now, in units: his landing swings out like a spring, a push and a knock are added
  const soft = (s, o, i, t) => {
    const T = s.things, on = s.on >= 0 ? T[s.on] : null; if (s.spring && on && (o === on || o === T[on.twin])) return -1; let u = min(o.sq * 2, size(o) / 5); if (o === on) u = 2 * exp(-8 * s.landed) * cos(11 * s.landed) * min(1, o.r / 10);
    if (push[1] === i && t - push[0] < 0.6) { const a = t - push[0]; u += 1.1 * exp(-9 * a) * cos(15 * a); } return kit.calm ? max(0, u) : u;
  };

  // ---- Zıpır on the ground: three endings, as funny as they are harmless
  const down = (s, d, x) => {
    const Zi = kit.zipir, t = d.t, f = floor(t * 11), up = Math.sqrt(2 * d.y / 760), u = max(0, t - up); // u: since he came down
    q.x = x; q.y = -0.6; q.dx = q.dy = 0; hat[2] = 0; q.hat = hat;
    if (d.joke === 0) { // rolled flat like dough, his hat hops beside him
      const k = 0.3 - 0.16 * exp(-9 * u) * cos(26 * u), wake = max(0, min(1, (t - 1.7) * 7)); hat[0] = 6 + 9 * min(1, u * 3); hat[1] = 0.6 + abs(sin(t * 8)) * 8 * max(0.12, exp(-u * 1.2)); hat[3] = 0.25 * sin(t * 8);
      if (wake < 1) { thin[0] = 1.22 - 0.2 * wake; thin[1] = k + (1 - k) * wake; thin[2] = 1.5 - 0.5 * wake; hat[1] = max(hat[1], 2.6) / thin[1]; q.size = thin; Zi.pose('zipir.flat', f >> 2, q); q.size = null; if (!Zi.keeps) Zi.rig.hat.scale.set(1 / thin[0], 1 / thin[1], 1 / thin[2]) /* he is flat, his hat is not */; return; } hat[0] = 15; hat[1] = 0.6; hat[3] = -0.2; Zi.pose('zipir.sit', f >> 2, q); if (!Zi.keeps) Zi.rig.hat.scale.setScalar(1); return;
    }
    if (d.joke === 1) { const a = max(0, 0.4 - t) * 60; hat[0] = -3.2 + (a ? 0 : 0.5 * sin(t * 5)); hat[1] = 18.4 + a; hat[3] = 0.12 + (a ? a * 0.05 : 0.1 * sin(t * 5)); Zi.pose('zipir.sit', f >> 1, q); if (!Zi.keeps) Zi.rig.hat.scale.setScalar(1); return; } // sits, his hat comes down on his head
    q.hat = null; q.y = -0.5 * exp(-5 * u) - 0.6; kit.things.tint('heap', EARTH, x, 0, 0); Zi.pose('zipir.dive', f >> 1, q); // head first in the sawdust, only his legs are seen
  };

  return {
    *warm() { yield* ballForms(kit.things); },
    enter(s) { now = s; slip = 0; held = false; push[0] = knock[0] = NONE; push[1] = knock[1] = knock[2] = -1; },
    draw(s, v, dt) {
      const L = window.Acts.balls, { M, fx } = kit, d = s.dead, still = d && !d.t, h = s.h, t = s.t, x = v.x, e = x - s.x, ahead = s.speed ? e / s.speed : 0, home = s.done && s.x >= s.done.x; now = s;
      let sink = 0, n = 0;
      for (let i = 0; i < s.things.length; i++) { // where is everything?
        const o = s.things[i]; if (o.gone) continue; if (o.at - s.x > M.W * 1.6) break;
        let X = o.type === 'bag' ? o.at : o.mode === 'come' ? L.where(o, x) : o.x + (o.mode === 'ride' ? e : o.v * ahead);
        if (s.done && i === s.last && X > s.goal - 12) X -= min(X - s.goal + 12, 14) * (1 - exp(-3.5 * s.done.t)); // his last push sends it back from the podium
        if (still) X = x + floor(X) - floor(s.x); if (X < M.left - 34 || X > M.right + 34) continue;
        if (o.type === 'bag') { if (!o.got) gift(o, X, t, still); continue; }
        if (n < MANY) { let k = n++; while (k && at[k - 1] > X) { at[k] = at[k - 1]; who[k] = who[k - 1]; k--; } at[k] = X; who[k] = i; } // from left to right
      }
      if (d && !still) { // the balls near him roll away from him: whatever stands in their way is pushed along
        for (let k = 1, go = false; k < n; k++) { const a = s.things[who[k - 1]], b = s.things[who[k]], D = touch(a, b); go = go || a.to > 0; if (go && at[k] < at[k - 1] + D) at[k] = at[k - 1] + D; else go = false; }
        for (let k = n - 1, go = false; k > 0; k--) { const a = s.things[who[k - 1]], b = s.things[who[k]], D = touch(a, b); go = go || b.to < 0; if (go && at[k - 1] > at[k] - D) at[k - 1] = at[k] - D; else go = false; }
      }
      for (let k = 0; k < n; k++) {
        const i = who[k], X = at[k], o = s.things[i], own = i === s.on, r = still ? size(o) : o.r; let u = still ? min(round(o.sq * 2), size(o) / 5 | 0) : soft(s, o, i, t), low = 0.3 * max(0, u), wide = 0, roll = -X / (o.r0 + 1), pace = o.mode === 'come' ? d ? 0 : -o.k * s.speed : o.v;
        if (own) sink = 2 * u + low; const kt = t - knock[0]; if (!still && kt >= 0 && kt < 0.4 && (i === knock[1] || i === knock[2])) wide = -1.5 * exp(-12 * kt) * cos(20 * kt);
        if (o.leak > 1 && !kit.calm && !still && !d) { const a = (o.leak - 1) * 0.5; wide += a * sin(t * 47); roll += 0.03 * sin(t * 61); }
        const near = X - x - 2, clear = d && !still ? Math.sqrt(max(0, (r + 8) * (r + 8) - near * near)) * min(1, d.t * 9) : 0; // he comes down where a ball still is: it rolls round him, in front, not through him
        ball(X, r - low, r, o.hue, roll, u, wide, o.leak, clear);
        if (abs(pace) > 12 && !still) kit.hall.spot(X - 0.5 - (pace > 0 ? 17 : -17), 0.5, 33, 5, 0.3 * min(1, abs(pace) / 60) * min(1, r / 11), 0); // the furrow it leaves in the sawdust: soft, darkest just behind it
        // air goes out with a hiss; a fast ball throws up sawdust behind it
        if (o.leak > 1 && own && !d) for (let j = 0; j < 7; j++) { const a = (t * 2.6 + j / 7) % 1; fx.puff(X - r * 0.8 - a * 17, r * 0.8 + a * 5 + sin(j * 2.4) * 2.5 * a, 6, j * 0.37, 1.4 + a * 5.5, 0.55 * (1 - a) * min(1, a * 9), 0.42, 0.62, 1.05); }
        if (abs(pace) > 34 && !still && k < 8) for (let j = 0; j < 2; j++) { const a = (t * 2 + j / 2 + i * 0.31) % 1, w = pace > 0 ? -1 : 1; fx.puff(X + w * (4 + a * 9), 1 + a * 4, 5 - j * 7, j * 0.4 + i * 0.13, 2.5 + a * 4.5, 0.24 * (1 - a) * min(1, a * 6) * min(1, abs(pace) / 80), DUST[0], DUST[1], DUST[2]); }
      }
      if (s.goal < M.right + 10) kit.podium(s.goal + EDGE);

      // ---- him
      q.y = 0; q.dx = q.dy = q.z = q.nod = q.way = 0; q.yaw = q.face = undefined; q.hat = q.size = null; q.snap = !!still || cut; cut = false; q.hide = v.blink && !d;
      if (s.on >= 0) { if (held && abs(h.y - last) <= 4) slip = max(-3, min(3, slip + last - h.y)); held = true; } else held = false; last = h.y; slip *= exp(-22 * dt);
      if (d) {
        slip = 0; if (still) { q.x = x; q.y = round(d.pose.y); kit.zipir.pose(d.pose.name, d.pose.frame, q); kit.shade(x, q.y, 9, 0); return; }
        kit.shade(x, h.y, 11, 2); if (h.y > 1) { q.x = x; q.y = h.y; hat[0] = -2 - d.t * 20; hat[1] = 26 + d.y - h.y + d.t * 60 - d.t * d.t * 330; hat[2] = 0; hat[3] = d.t * 7; q.hat = hat; kit.zipir.pose('zipir.tumble', floor(d.t * 11), q); if (!kit.zipir.keeps) kit.zipir.rig.hat.scale.setScalar(1); } else down(s, d, x); return;
      }
      const p = L.pose(s)[0], on = s.on >= 0 ? s.things[s.on] : null; q.x = x; q.y = on ? h.y + slip - sink : p.y; q.hide = v.blink;
      if (home) { // he turns to us, bows, waves
        const u = s.done.t < 1.2 ? -1 : (s.done.t - 1.2) * 0.42 % 1, k = max(0, min(1, (s.done.t - 0.9) * 3)); q.way = -1.25 * k * k * (3 - 2 * k); q.yaw = 0.82 - 0.7 * k;
        if (u > 0.1 && u < 0.42) kit.zipir.pose('zipir.bow', u < 0.16 || u > 0.36 ? 1 : 0, q); else kit.zipir.pose(u > 0.5 ? 'zipir.wave' : p.name, u > 0.5 ? s.done.t * 5 : p.frame, q);
      } else { if (on && on.leak > 1.5) q.face = 'afraid'; kit.zipir.pose(p.name, p.frame, q); if (!q.hide && !(s.done && h.y <= DECK)) kit.shade(x, h.y, 11, 0); }
      if (s.save && !s.save.ok && s.save.t <= 0.18) { const a = min(1, s.save.t * 14 + 0.3), w = kit.calm ? 1 : 1 + 0.35 * sin(a * PI); kit.things.put('bang', x, h.y + 34, 2, 0, 0, kit.calm ? 0 : 0.12 * sin(t * 40), a * w); }
    },
    event(name, d) {
      const s = now, fx = kit.fx; if (!s) return false;
      switch (name) {
        case 'land': case 'jump': case 'bounce': if (s.done || d.y < 6) return false; if (name !== 'land') { push[0] = s.t; push[1] = s.last; } // the sawdust flies where the ball presses into it, not in mid-air at his shoes
          fx.burst('dust', name === 'land' ? 5 : 3, d.x - 8, 0, 6, 10, 70, -26, DUST); fx.burst('dust', name === 'land' ? 5 : 3, d.x + 8, 0, 6, 10, 70, 60, DUST); return true;
        case 'danger': if (d.what === 'tok' && s.save) { knock[0] = s.t; knock[1] = s.last; knock[2] = s.save.i; const a = s.things[s.last], b = s.things[s.save.i]; if (a && b) fx.burst('star', 7, (a.x + b.x) / 2, max(a.r, b.r) * 1.1, 6, 3, 62, s.speed, [1, 0.7, 0.2]); } return false;
        case 'tok': fx.burst('star', 4, d.x, d.y, 6, 2, 40, 0, [1, 0.7, 0.2]); return false;
        case 'again': slip = 0; held = false; cut = true; push[0] = knock[0] = NONE; return false;
      }
      return false;
    },
    leave() { now = null; }, strip() {},
    figure(name, frame, look) {
      const T = kit.things; look = look || {}; if (name.startsWith('top')) { const r = look.r || +name.slice(4) || 12; ball(0, r + 1, r, look.hue || 0, -frame / 12 * PI * 2, look.sq || 0, 0, look.leak || 0); return true; }
      if (name === 'bang') { T.put('bang', 0, 0, 0); return true; }
      return false;
    }
  };
};

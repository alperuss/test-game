/* The two scenes of the menus. 'baslik': the title, an evening in the ring that plays by itself, the same little play of 17 seconds as the
   pixel title (js/app.js, actors). 'kostum': Zıpır and Minnoş on a turning platform, in what one taps. Both borrow Minnoş from the lion act.
   view: x 0, hero = middle of the scene from the left edge. view.empty: nobody there (for the pictures of the towns). */
import { SphereGeometry, CylinderGeometry, TorusGeometry, LatheGeometry } from './vendor/three.js';
import { hard } from './sculpt.js';
import { brass, soft2, RED, GOLD, CREAM } from './things.js';

const PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = q => q * q * (3 - 2 * q), LOOP = 17;
const borrow = kit => ({ *warm() { yield* kit.warmPart('lion'); }, get cat() { return kit.part('lion').api.cat; }, back() { const L = kit.part('lion'), c = L.api.cat; if (c.group.parent !== L.group) L.group.add(c.group); c.sleep(); } });

export const title = kit => {
  const lion = borrow(kit), z = { x: 0, y: 0, z: 0, way: 0, yaw: undefined, dx: 0, dy: 0, turn: 0, face: undefined }, l = { x: 0, y: 0, dx: 0, dy: 0, way: 0, yaw: undefined }; let way = 0, look = 0;
  const say = (name, f, x, y, back) => { z.pose = 'zipir.' + name; z.f = f; z.x = x; z.y = y; z.back = back; z.turn = 0; };
  return {
    *warm() {
      yield* lion.warm(); const seg = Math.floor, red = [0.62, 0.016, 0.03], cream = [0.93, 0.8, 0.58], blue = [0.02, 0.09, 0.42];
      kit.things.add('playball', [hard(new SphereGeometry(10, 60, 20), { col: '#fff', rough: 0.34, turn: [PI / 2, 0, 0], paint: (p, u, c) => { const a = Math.atan2(p[2], p[0]) / PI * 3 + 6, r = Math.hypot(p[0], p[2]), k = r < 3.1 ? blue : seg(a) % 2 ? red : cream, e = 0.86 + 0.14 * Math.min(1, Math.abs(a - Math.round(a)) * r * 1.6); c[0] = k[0] * e; c[1] = k[1] * e; c[2] = k[2] * e; } }), brass(new TorusGeometry(3.1, 0.32, 6, 26), { at: [0, 0, 9.5] }), brass(new TorusGeometry(3.1, 0.32, 6, 26), { at: [0, 0, -9.5] }), brass(new SphereGeometry(0.95, 10, 8), { at: [0, 0, 9.95], size: [1, 1, 0.5] })], 2); yield;
    },
    enter(s, v) { lion.cat.wear(v.costume || 'klasik'); kit.group.add(lion.cat.group); way = 0; look = 0; },
    draw(s, v, dt) {
      const cat = lion.cat; cat.begin(); if (v.empty) { cat.end(); return; } const t = kit.calm ? 8.5 /* nothing moves: the moment when he stands on the lion's back */ : v.t0 || 0, q = t % LOOP, half = Math.min(kit.M.W / 2, v.hero) - 14, left = Math.min(half, 66) * 0.62, out = -v.hero - 26, B = kit.things, arc = (a, b, h, k) => a + (b - a) * k + 4 * h * k * (1 - k);
      let pose = 'stand', f = Math.floor(t * 1.2) % 5 === 4 ? 1 : 0, turned = 0, ballX = null, over = 0; if (q > 2.5 && q < 3.3) pose = 'shock'; else if (q > 7.6 && q < 7.9) pose = 'land'; else if (q > 9.7 && q < 11.1) pose = 'yawn'; else if (q >= 11.1 && q < 15.4) { pose = 'sit'; f = Math.floor(t * 0.8) % 3 === 0 ? 1 : 0; }
      const x0 = -left; let wantLook = 0;
      if (q < 2.3) { const x = out + (x0 - out) * q / 2.3; ballX = x; say('walk', Math.floor(q * 9), x, 20.4); }
      else if (q < 3.4) { const k = clamp((q - 2.45) / 0.85, 0, 1); ballX = x0 - Math.max(0, q - 2.45) * 40; if (k <= 0) say('crouch', 0, x0, 20); else { say(k < 0.12 ? 'up' : k < 0.8 ? 'flip' : 'down', Math.floor((k - 0.12) * 11), x0 + (left + 8 - x0) * k, arc(20, 0, 52, k)); over = 1; } }
      else if (q < 5.4) { ballX = x0 - (q - 2.45) * 40; wantLook = 1; say(q < 3.55 ? 'crouch' : q < 4.6 ? 'bow' : 'cheer', Math.floor(q * 5), left + 8, 0); }
      else if (q < 6.6) say('run', Math.floor(q * 10), left + 8 + (q - 5.4) * 8, 0);
      else if (q < 7.6) { const x1 = left + 8 + 9.6 + 5, k = clamp((q - 6.9) / 0.7, 0, 1); turned = 1; say(k <= 0 ? 'run' : k < 0.5 ? 'up' : 'down', Math.floor(q * 11), x1 - 5 - (q < 6.9 ? (q - 6.6) * 16 : 4.8) - (x1 - 6.8) * k, arc(0, 25, 30, k)); }
      else if (q < 9.7) { wantLook = 0.5; say('cheer', Math.floor(q * 5), -3, 25); }
      else if (q < 11.1) say('ride', 0, -4, 18);
      else if (q < 11.5) { const k = (q - 11.1) / 0.4; say('tumble', Math.floor(k * 4), -4 - 23 * k, arc(18, 0, 6, k)); }
      else if (q < 13.3) { wantLook = 0.4; say('sit', Math.floor(q * 3), -27, 0); } else if (q < 14.4) say('sulk', Math.floor(q * 3), -27, 0);
      else { turned = 1; say('run', Math.floor(q * 11), -27 - (q - 14.4) * Math.max(52, (-27 - out) / 2.5), 0); }
      // he turns round through us, never away from us
      way += clamp((turned ? -PI : wantLook === 1 ? -0.9 : 0) - way, -11 * dt, 11 * dt); if (!dt) way = turned ? -PI : 0; look += (wantLook - look) * Math.min(1, dt * 7); z.way = way; z.yaw = way < -1.7 ? -0.45 : wantLook || look > 0.05 ? 0.62 + 0.35 * look : undefined; z.z = q < 6.6 ? 15 : q < 7.6 ? 15 * (1 - clamp((q - 6.9) / 0.7, 0, 1)) : q < 11.1 ? 0 : 15 * clamp((q - 11.1) / 0.4, 0, 1); z.hide = false;
      kit.zipir.pose(z.pose, z.f, z); if (ballX !== null && ballX > kit.M.left - 12) { B.put('playball', ballX, 10, 15, 0, 0, -ballX / 10); kit.hall.spot(ballX, 15, 10, 8, 0.65, 0); }
      l.x = 4; l.yaw = pose === 'sit' || pose === 'yawn' ? undefined : 0.72 + (kit.calm ? 0 : 0.12 * Math.sin(t * 0.7)); cat.pose('minnos.' + pose, f, l); kit.shade(3, 0, 27, 0); if (z.z > 8) kit.shade(z.x, z.y, 9, z.z); cat.end();
    },
    leave() { lion.back(); }
  };
};

const R0 = 17, TOP = 9; // the platform: Zıpır turns on it, Minnoş sits beside it in the same costume and looks on
const PX = -21;
export const dress = kit => {
  const lion = borrow(kit), z = { x: 0, y: 0, z: 0, way: 0, dx: 0, dy: 0, yaw: 0.1 }, l = { x: 0, y: 0, z: 0, dx: 0, dy: 0, way: 0, yaw: 0.35 }; let worn = null, a = 0, sew = null, todo = [], quiet = 0, joy = 9;
  return {
    *warm() {
      yield* lion.warm(); const side = new LatheGeometry(soft2([[0.02, 0], [R0 + 1.5, 0], [R0 + 1.5, 1.2], [R0, 2], [R0 - 0.6, 7], [R0 + 0.6, 8.2], [R0 + 0.2, TOP], [R0 - 2, TOP], [0.02, TOP]], 40), 64), p = [hard(side, { col: '#fff', rough: 0.5, paint: (q, u, c) => { const r = Math.hypot(q[0], q[2]), n = Math.atan2(q[2], q[0]) / PI * 8; let k = null; if (q[1] > TOP - 0.2 && r < R0 - 1.6) { const w = 0.78 + 0.22 * Math.sin(r * 2.1 + Math.sin(n) * 0.6), s = r < 5 ? 0 : Math.floor(n / 2 + 14) % 2; c[0] = (s ? 0.62 : 0.86) * w; c[1] = (s ? 0.05 : 0.56) * w; c[2] = (s ? 0.05 : 0.2) * w; return; } k = Math.floor(n + 28) % 2 ? [0.6, 0.014, 0.03] : [0.92, 0.76, 0.5]; c[0] = k[0]; c[1] = k[1]; c[2] = k[2]; } }), brass(new TorusGeometry(R0 + 0.7, 0.75, 8, 64), { at: [0, 8.4, 0], turn: [PI / 2, 0, 0] }), brass(new TorusGeometry(R0 + 1.3, 0.8, 8, 64), { at: [0, 0.9, 0], turn: [PI / 2, 0, 0] })];
      for (let i = 0; i < 8; i++) { const b = (i + 0.5) / 8 * 2 * PI; p.push(hard(new SphereGeometry(1.05, 10, 8), { at: [Math.cos(b) * (R0 + 0.2), 4.9, Math.sin(b) * (R0 + 0.2)], col: '#ffd890', glow: 2.6 })); } kit.things.add('turntable', p, 1); yield;
    },
    enter(s, v) { worn = v.costume || 'klasik'; lion.cat.wear(worn); kit.group.add(lion.cat.group); a = -0.9; sew = null; todo = (v.all || []).slice(); quiet = 0; joy = 9; },
    draw(s, v, dt) {
      const cat = lion.cat, c = v.costume || 'klasik'; if (c !== worn) { worn = c; kit.zipir.wear(c); cat.wear(c); joy = 0; quiet = 0; if (!kit.calm) kit.fx.burst('star', 16, PX, 30, 10, 12, 64, 0, [1, 0.72, 0.2]); }
      // the other costumes are sewn while nothing happens, a little in every picture: then a tap shows them at once
      quiet += dt; if (quiet > 0.7 && (sew || todo.length)) { if (!sew) { const id = todo.shift(); sew = (function* () { yield* kit.zipir.sew(id); yield* cat.sew(id); })(); } if (sew.next().done) sew = null; }
      joy += dt; cat.begin(); if (!kit.calm) a -= dt * 0.55; const hop = joy < 0.5 && !kit.calm ? 13 * Math.sin(joy / 0.5 * PI) : 0;
      kit.things.put('turntable', PX, 0, 4, 0, a, 0); kit.hall.spot(PX, 4, 23, 21, 0.62, 0); z.x = PX; z.y = TOP + hop; z.z = 4; z.way = a;
      kit.zipir.pose(v.closed ? 'zipir.sulk' : hop ? 'zipir.up' : joy < 1.7 ? 'zipir.cheer' : v.t % 9 > 7 ? 'zipir.wave' : 'zipir.stand', Math.floor(v.t * 4), z); l.x = 21; l.way = -PI + 0.5; l.yaw = -0.75 + (kit.calm ? 0 : 0.1 * Math.sin(v.t * 0.9)); cat.pose(v.closed ? 'minnos.stand' : 'minnos.sit', v.t % 5 > 4.6 ? 1 : 0, l); kit.shade(21, 0, 21, 0); cat.end();
    },
    leave() { sew = null; lion.back(); }
  };
};

/* Act 1, "Alevli çember": Minnoş runs, Zıpır sits on him.
   Everything is written for the moment of meeting: a thing has `at`, the place
   where the lion and the thing are side by side, and k, how fast it comes
   compared with the lion. Where it is before and after follows from that. So a
   phrase keeps its rhythm whatever the speeds, and going on from a sign needs
   nothing but setting x back.
   What one sees is what counts: pose(s) says which pictures of the two are where, step()
   compares their outlines with those of ring, bowl and cart, draw() paints exactly them.
   A ring hurts at its lowest and highest part (hoop), one goes through the rest. So the lion
   tucks up his paws, rings stand on a very narrow cart, and he jumps as high as everybody
   but slower, because he is heavy.
   Nobody falls because of a new pose alone: if only that would touch, the two stay in the old one a little longer (last, stay).
   When it goes wrong, the picture that touched stands still for a moment (dead.pose), and only then comes the joke. */
(function (root) {
  'use strict';
  const Hand = root.Hand, Touch = root.Touch;

  /* What counts is what one sees: the outline of lion and rider against the outline of the thing, see
     touch.js. A ring is a hoop one goes through, so only its plane is in the way: its lowest and its
     highest part must not touch what is passing just then, from the nose to the croup. The front half is
     painted over him, the back half behind him. */
  const JUMP = { jump: Touch.slow(1.35) }, DOWN_ONLY = { noJump: true, jump: JUMP.jump }; // he is heavy: as high as everybody, but he takes his time
  const SEAT = -4, MID = 26; // where the rider sits; middle of lion and rider in the leap, above his feet
  // rings: middle, half of the opening
  const RING = {
    ring: { cy: 57, ry: 50 },   // on a low cart, the normal one: from 7 to 107
    high: { cy: 65, ry: 41 },   // on a pole, wants a hold
    low: { cy: 50, ry: 41 },    // the small one: a short tap goes through, a full one nearly always burns the hat
    bag: { cy: 72, ry: 34 },    // hangs from balloons, with a bag; one may also run under it, then the rider lies flat
    gift: { cy: 66, ry: 0 },    // only the balloon and the bag, for the first town: nothing burns
    swing: { cy: 65, ry: 45 }   // on a chain like a yo-yo
  };
  const REAR = -25; // no pose of the lion reaches further back (his tail counts for nothing)
  const SWING = 11, SMALLER = { cy: 55, ry: 46 }, REST = 1.15; // REST: seconds between the last thing and the platform
  const DECK = { up: 12, mid: 33, far: 52 };

  // ---- phrases, times in beats ------------------------------------------------
  // [what, beat, speed class, more]. s = slow, m = middle, f = fast, 0 = stands still
  const P = [
    { id: 'tek', from: 1, len: 4, hard: 1, things: [['ring', 2, 'm']] },
    { id: 'tek hizli', from: 1, len: 4, hard: 1.6, things: [['ring', 2, 'f']] },
    { id: 'mangal', from: 1, len: 3.5, hard: 1, things: [['bowl', 2, 0]] },
    { id: 'ilk kese', from: 1, to: 1.9, len: 4.2, hard: 1.4, weight: 1.6, things: [['gift', 2, 0]] },
    { id: 'kese', from: 2, len: 4.5, hard: 1.4, weight: 1.3, things: [['bag', 2, 'm']] },
    { id: 'cember mangal', from: 1, len: 7, hard: 2, things: [['ring', 2, 's'], ['bowl', 5, 0]] },
    { id: 'uc adim', from: 2, len: 9.8, hard: 2.6, things: [['bowl', 2, 0], ['ring', 4.9, 'm'], ['bowl', 7.8, 0]] },
    { id: 'kese yolu', from: 2, len: 7.5, hard: 2.8, things: [['ring', 2, 'm'], ['bag', 5, 'm']] },
    { id: 'yuksek', from: 2, len: 4.5, hard: 2.4, things: [['high', 2, 'm']] },
    { id: 'genis ates', from: 3, len: 5, hard: 3.2, things: [['bowl', 2, 0], ['bowl', 2, 0, { dx: 14 }]] },
    { id: 'cifte', from: 3, len: 5, hard: 3.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.21 }]] },
    { id: 'once hizli', from: 3, len: 7.4, hard: 3.8, things: [['ring', 2, 'f'], ['ring', 5, 's']] },
    { id: 'alcak', from: 3, need: 'low', free: 3, len: 4.5, hard: 3, weight: 1.6, things: [['low', 2, 'm']] },
    { id: 'arasina bas', from: 4, need: 'pair', free: 4, len: 7.4, hard: 4.8, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 1.08 }]] },
    { id: 'alcak yuksek', from: 5, need: 'low', free: 5, len: 8, hard: 5, weight: 1.6, things: [['low', 2, 'm'], ['high', 5.1, 'm']] },
    { id: 'yoyo', from: 4, need: 'swing', free: 5, len: 5, hard: 4.4, things: [['swing', 2.5, 's']] },
    { id: 'yoyo mangal', from: 6, need: 'swing', free: 6, len: 8.6, hard: 6, things: [['swing', 2.5, 's'], ['bowl', 5.8, 0]] },
    { id: 'sek sek', from: 5, len: 9.2, hard: 6.2, things: [['bowl', 2, 0], ['bowl', 4.5, 0], ['ring', 7.1, 'm']] },
    { id: 'kese ile cember', from: 5, len: 8.6, hard: 5.2, things: [['bag', 2, 'm'], ['ring', 5.1, 'f']] },
    { id: 'uclu', from: 7, need: 'pair', free: 7, len: 9.8, hard: 7.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 1.05 }], ['ring', 2, 'm', { dt: 2.1 }]] },
    { id: 'cifte ve mangal', from: 6, len: 9, hard: 6.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.21 }], ['bowl', 5.6, 0]] },
    { id: 'yagmur', from: 7, need: 'low', free: 7, len: 10.6, hard: 7.6, weight: 1.5, things: [['ring', 2, 'f'], ['low', 4.7, 'm'], ['high', 7.5, 'm']] },
    { id: 'yoyo cifte', from: 8, need: 'swing', free: 8, len: 9.2, hard: 8, things: [['swing', 2.5, 's'], ['swing', 5.9, 's']] },
    { id: 'sekerek', from: 8, len: 11.4, hard: 8.4, things: [['bowl', 2, 0], ['ring', 4.5, 'f'], ['bowl', 7, 0], ['ring', 9.5, 'm']] },
    { id: 'final', from: 9, need: 'pair', free: 9, len: 11, hard: 9.4, things: [['ring', 2, 'f'], ['ring', 2, 'f', { dt: 0.21 }], ['ring', 5.5, 'm'], ['ring', 5.5, 'm', { dt: 1.02 }]] }
  ];

  const speedOf = n => 94 + 0.7 * (Math.min(n, 14) - 1);
  const metreOf = n => Math.round(22 * speedOf(n) / (70 + 2.2 * (Math.min(n, 14) - 1))); // a hundred metres take 32 seconds at first and 23 at the end
  const beatOf = n => Hand.mix(n, 0.52, 0.37) - Math.max(0, Math.min(n, 14) - 10) * 0.006;
  // how fast things come. The narrowest phone shows 127 pixels ahead of the lion's
  // middle, so nothing closes in faster than 117 a second. Slower than 95 is no help: he is long, and
  // the slower the ring the longer he is in it.
  const kOf = (cls, v) => cls === 0 ? 0 : (cls === 's' ? Math.min(v + 6, 107) : cls === 'm' ? Math.min(v + 11, 111) : 117) / v - 1;

  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), metre = metreOf(n), goal = lv.metres * metre;
    const s = { act: 'lion', n, t: 0, x: 0, speed: v, metre, goal, h: Hand.body(), last: null, stay: null, things: [], next: 0, landed: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: lv.with && n < 2 || (lv.fresh || []).includes('low') ? 2 : 0 };
    const beats = (goal / v - REST) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[3] ? (d[3].dt || 0) + (d[3].dx || 0) / v : 0) / beat));
    for (const q of Hand.compose(P, lv, random, beats, 1.9 / beat, end)) {
      const shift = random.pick([0, 0, 0.12, -0.12]);
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      for (const d of q.phrase.things) {
        const more = d[3] || {}, type = d[0];
        const o = { type, at: (q.at + d[1]) * beat * v + (more.dt || 0) * v + (more.dx || 0), k: kOf(d[2], v), gone: false, passed: false, low: 99, top: 99, seed: Math.floor(random() * 1000), cy: 0, ry: 0, a: 0, w: 0, p: 0, mid: null, fine: 0, got: false };
        if (o.k) o.k = Math.max(0.03, o.k + shift * 0.4 * Math.min(1, o.k));
        if (RING[type]) {
          o.cy = RING[type].cy; o.ry = RING[type].ry; if (type === 'ring' && n > 6) { o.cy = SMALLER.cy; o.ry = SMALLER.ry; } // later they are smaller: held to the full the bobble burns
          if (type === 'swing') { // phase counted from the meeting: low, middle or high at that moment
            o.a = SWING; o.w = 2 * Math.PI / Hand.mix(n, 2.3, 1.7); o.p = random.pick([Math.PI, Math.PI * 1.25, Math.PI * 0.6, -0.5, 0.4]);
          }
          s.tricks += type === 'bag' ? 2 : 1;
        }
        s.things.push(o);
      }
    }
    // both rings of one phrase keep one speed, otherwise the gap would change
    for (let i = 1; i < s.things.length; i++) { const a = s.things[i - 1], b = s.things[i]; if (a.type !== 'bowl' && b.type !== 'bowl' && b.at - a.at < 1.0 * v && a.type === b.type) b.k = a.k; }
    s.things.sort((a, b) => a.at - b.at);
    if (n < 2 && s.things[0].type === 'ring') s.things[0].k = kOf('f', v); // the very first one comes quickly: so it is still well ahead of him when it is time to touch
    return s;
  };

  const where = (o, x) => o.at + (o.at - x) * o.k;
  const bagAt = (o, s) => o.cy + Math.round(Math.sin(s.t * 2 + o.seed)); // it bobs on its balloon
  const middle = (o, s) => o.a ? o.cy + o.a * Math.cos((o.at - s.x) / s.speed * o.w + o.p) : o.cy;

  /* The one place that says how lion and rider look now, made from the state alone. Rules and picture both
     use it. ride() keeps every pair that has come once, with the outline of both together: the bots ask very often */
  const LION = ['trot', 'awake', 'crouch', 'up', 'leap', 'down', 'land'], RIDER = ['ride', 'duck', 'leap'], [TROT, AWAKE, CROUCH, UP, LEAP, DOWN, LAND] = [0, 1, 2, 3, 4, 5, 6], [SITS, DUCKS, CHEERS] = [0, 1, 2], pairs = new Array(LION.length * 8 * 3 * 2 * 32).fill(null);
  const ride = (l, lf, z, zf, up) => {
    lf &= 7; const k = (((l * 8 + lf) * 3 + z) * 2 + zf) * 32 + up; if (pairs[k]) return pairs[k];
    const a = { name: 'minnos.' + LION[l], frame: lf, s: null }, b = { name: 'zipir.' + RIDER[z], frame: zf, s: null }; a.s = Touch.shape(a.name, lf); b.s = Touch.shape(b.name, zf);
    return pairs[k] = { a, b, up, him: Touch.join([{ s: a.s, x: 0, y: 0 }, { s: b.s, x: SEAT, y: up }]) };
  };
  const nextOne = (s, o) => { for (let i = s.next; i < s.things.length; i++) { const q = s.things[i]; if (q.gone || q.passed) continue; if (!o || q.type === o) return q; if (q.at - s.x > 60) return null; } return null; };
  const now = (s, y) => {
    if (s.stay) return s.stay;
    const h = s.h, b = nextOne(s, 'bag'), d = b ? gapOf(b, s) : 99, under = d < 46 && d > -20; // under the hanging ring the rider lies flat
    if (h.air) {
      if (h.airTime < 0.03) return ride(CROUCH, 0, under ? DUCKS : SITS, 0, 17);
      if (h.airTime < 0.08 || (under && d < 18 && y < 22)) return ride(UP, 0, under ? DUCKS : SITS, 0, 18); // he sits up when there is room above him
      return ride(h.vy > 45 ? UP : h.vy > 0 || y > 13 ? LEAP : DOWN, 0, CHEERS, 0, Math.min(22, 17 + Math.floor(h.airTime / 0.035))); // the paws reach down only just above the ground
    }
    if (s.landed < 0.09) return ride(LAND, 0, under ? DUCKS : SITS, 0, 14);
    const q = nextOne(s), lf = Math.floor(s.x / 7); // awake: his eyes open, he has seen what comes
    return ride(q && q.at - s.x < s.speed * 0.7 ? AWAKE : TROT, lf, under ? DUCKS : SITS, lf & 1, (lf & 7) > 5 ? 18 : 17);
  };
  // for the picture: list of {name, frame, x, y, soot}, x and y from his place on the ground, up
  const pose = s => {
    const y = Math.round(s.h.y); if (s.dead) return fallen(s, y);
    if (s.done && s.x >= s.done.x) return [{ name: 'minnos.eat', frame: Math.floor(s.t * 5), x: 0, y }, { name: 'zipir.cheer', frame: Math.floor(s.t * 6), x: SEAT, y: y + 18 }];
    const q = now(s, y); return [{ name: q.a.name, frame: q.a.frame, x: 0, y }, { name: q.b.name, frame: q.b.frame, x: SEAT, y: y + q.up }];
  };
  // three ways to end. First the picture that touched, then all of them begin where he was: the lion stays at the thing, the rider slides from the saddle
  const fallen = (s, y) => {
    const d = s.dead, t = d.t, f = Math.floor(t * 10); if (!t) return d.pose;
    const x = Math.round(d.sits - (s.x - d.x)), q = Math.min(1, t / 0.14), off = (to, up) => ({ x: Math.round(SEAT + (to - SEAT) * q), y: y + Math.round(17 * (1 - q * q) + (up || 0)) });
    if (d.joke === 0) { const z = off(x - 22); return [ // both black as coal, only the eyes are left
      { name: 'minnos.sit', frame: t > 0.3 ? f >> 1 : 0, x, y, soot: 1 }, { name: 'zipir.' + (y > 3 || q < 1 ? 'tumble' : 'sit'), frame: f, ...z, soot: 1 }, { name: 'hat', frame: 0, x: z.x - 2, y: z.y + 26 + Math.round(60 * t - 90 * t * t) }]; }
    if (d.joke === 1) { // Minnoş brakes, Zıpır does not
      const k = Math.min(t / 0.42, 1);
      return [{ name: t > 0.28 ? 'minnos.sit' : 'minnos.shock', frame: f, x, y }, { name: k < 1 ? 'zipir.tumble' : 'zipir.sit', frame: k < 1 ? f : f >> 1, x: Math.round(SEAT + 62 * k), y: Math.round((d.y + 17) * (1 - k) + 70 * k * (1 - k)) }];
    }
    // Minnoş goes home without him
    return [{ name: 'minnos.run', frame: f, x: Math.round(40 * t), y }, { name: y > 2 || q < 1 ? 'zipir.tumble' : 'zipir.sit', frame: f, ...off(-16 - 10 * t), soot: 1 }];
  };
  // how far the thing is in front of him, in whole pixels like in the picture
  const gapOf = (o, s) => Math.floor(where(o, s.x)) - Math.floor(s.x);
  // lowest and highest part of a hoop, from its middle. On a cart (edge = how high its opening begins) everything below is in the way, up in the air only the iron
  const hoops = [], hoop = (ry, edge) => {
    const cart = edge > 0, key = ry * 64 + (cart ? edge : 0); let q = hoops[key]; if (q) return q;
    q = { low: Touch.block(cart ? -6 : -3, cart ? 6 : 3, cart ? -999 : -ry - 2, -999), high: Touch.block(-3, 3, 999, ry + 12) }; const R = ry + 2, rx = Math.max(5, Math.round(R * 0.25));
    for (let i = 0; i <= R * 6; i++) for (const side of [1, -1]) for (const k of [0, 1]) { // the same points as in the picture, see cember in sprites.js
      const a = Math.PI / 2 - i / (R * 6) * Math.PI, x = Math.floor(Math.cos(a) * side * (rx - k) - 0.5) + 3, h = -Math.floor(Math.sin(a) * (R - k) - 0.5); if (x < 0 || x > 6) continue;
      if (h < 0) q.low.hi[x + (cart ? 3 : 0)] = Math.max(q.low.hi[x + (cart ? 3 : 0)], h); else q.high.lo[x] = Math.min(q.high.lo[x], h);
    }
    if (cart) for (const x of [0, 1, 2, 10, 11, 12]) q.low.hi[x] = 4 - edge - ry; // the cart sticks out on both sides, a paw on it counts
    return hoops[key] = q;
  };

  const fall = (s, o, by, how) => {
    const d = gapOf(o, s), sits = d > 14 ? Math.min(14, d - 14) : d < -10 ? Math.max(-8, d + 14) : 0; // sitting he is shorter: so he sits at what he touched, not in front of it
    s.dead = { by, t: 0, how, x: s.x, y: s.h.y, sits, pose: pose(s), thing: s.things.indexOf(o), joke: (s.falls++ + o.seed) % (o.type === 'bowl' ? 2 : 3) }; // through a bowl nobody goes home
    s.events.push({ name: 'fall', by, how, x: s.x, y: s.h.y + 14 });
  };

  // came he down on it, or did he run into it?
  const cause = s => s.h.air ? (s.h.vy < 0 ? 'early' : 'late') : s.landed < 0.12 ? 'early' : 'late';

  // does he touch it? 0 = no, 1 = its upper part, 2 = its lower part or the bowl. d = how far it is in front of him
  const isBowl = o => o.type === 'bowl', onCart = o => o.type !== 'bag' && o.type !== 'swing', hoopOf = o => hoop(o.ry, onCart(o) ? o.cy - o.ry : 0);
  const meets = (s, o, d, him, y) => {
    if (isBowl(o)) return d <= 38 && Touch.hits(him, 0, y, Touch.shape('mangal', 0), d, -2) ? 2 : 0; if (d > 34 || !o.ry) return 0;
    const cy = Math.round(middle(o, s)), ring = hoopOf(o); return Touch.hits(him, 0, y, ring.high, d, cy) ? 1 : Touch.hits(him, 0, y, ring.low, d, cy) ? 2 : 0;
  };
  // the pose of this moment, or the one before, if only the new one would touch
  const chosen = (s, y, last) => {
    const q = now(s, y); if (!last || last === q) return q; let bad = false;
    for (let i = s.next; i < s.things.length; i++) { const o = s.things[i], far = o.at - s.x; if (far > 60) break; if (o.passed || o.gone || far * (1 + o.k) > 46) continue; const d = gapOf(o, s); if (meets(s, o, d, last.him, y)) return q; bad = bad || meets(s, o, d, q.him, y) > 0; }
    if (bad) s.stay = last; return bad ? last : q;
  };

  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt;
    const h = s.h;
    if (s.dead) { // the world runs out, the lion sits down
      s.dead.t += dt; s.x += s.speed * 0.8 * Math.exp(-s.dead.t * 6) * dt;
      if (h.y > 0) { h.vy = Math.min(h.vy, 0) - 760 * dt; h.y = Math.max(0, h.y + h.vy * dt); }
      return;
    }
    if (s.done) { // trots on to the platform
      s.done.t += dt; s.x = Math.min(s.done.x, s.x + s.speed * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, DOWN_ONLY); if (h.y <= DECK.up && h.vy <= 0) { Hand.land(h, DECK.up); s.landed = 0; } }
      return;
    }
    s.x += s.speed * dt;
    if (Hand.move(h, input, dt, JUMP) === 'jump') s.events.push({ name: 'jump', x: s.x, y: 0 });
    if (s.x >= s.goal) { Hand.arrive(s, h, DECK); return; }
    if (h.air && h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: 0 }); }

    let q = null, him = null; const y = Math.round(h.y), last = s.last; s.last = s.stay = null; // his outline is only needed when something is near
    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], far = o.at - s.x; if (far > 60) break; if (far * (1 + o.k) > 46) continue;
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      const d = gapOf(o, s); if (!q) { q = s.last = chosen(s, y, last); him = q.him; }
      if (isBowl(o)) {
        if (d < REAR - 7) { o.passed = true; s.events.push({ name: o.low < 3 ? 'near' : 'pass', what: 'mangal', x: s.x, y: h.y, margin: o.low }); continue; }
        if (d > 38) continue; if (meets(s, o, d, him, y)) return fall(s, o, 'mangal', cause(s));
        o.low = Math.min(o.low, Touch.air(him, 0, y, Touch.shape('mangal', 0), d, -2)); continue;
      }
      if (o.type === 'gift' || (o.type === 'bag' && !o.got)) { // the balloons of the bag ring hang out of reach
        const by = bagAt(o, s), take = (f, x, y) => Touch.bag(f, x, y, d, by, o.type !== 'gift');
        if (y + 60 > by && (take(q.b.s, SEAT, y + q.up) || take(q.a.s, 0, y))) { o.got = true; s.events.push({ name: 'bag', x: s.x, y: o.cy }); }
        if (o.type === 'gift') { o.passed = o.got || d < REAR - 11; if (o.passed && s.hint) s.hint--; continue; }
      }
      if (d < REAR - (onCart(o) ? 6 : 3)) {
        o.passed = true; if (s.hint && o.type === 'low') s.hint--;
        if (o.mid === null || o.mid === 99) { s.events.push({ name: 'pass', what: 'alt', x: s.x, y: h.y }); continue; }
        const fine = o.mid <= 4 && Math.min(o.low, o.top) >= 3; if (o.top < 5) s.singed = s.t; // the bobble was in the fire
        s.events.push({ name: fine ? 'perfect' : Math.min(o.low, o.top) < 3 ? 'near' : 'pass', what: 'cember', can: o.type !== 'low', x: s.x, y: middle(o, s), margin: Math.min(o.low, o.top), lit: i });
        if (fine) o.fine = s.t; continue;
      }
      if (d > 34) continue; const cy = Math.round(middle(o, s)), ring = hoopOf(o), low = Touch.air(him, 0, y, ring.low, d, cy), top = Touch.air(him, 0, y, ring.high, d, cy), hit = low < 0 || top < 0 ? meets(s, o, d, him, y) : 0;
      if (hit) return fall(s, o, o.type === 'bag' ? 'kucuk' : 'cember', hit === 1 || (o.type === 'bag' && y + 20 < cy - o.ry) ? 'high' : cause(s)); // jumped into the bag ring from below: he should have stayed on the ground
      const under = y + 33 < cy - o.ry; if (!under) { o.low = Math.min(o.low, low); o.top = Math.min(o.top, top); }
      if (d <= 2 && o.mid === null) o.mid = under ? 99 : Math.max(0, Math.abs(h.y + MID - middle(o, s)) - (Math.abs(h.vy) < 45 ? 4 : 0)); // as much air above as below; at the top of the leap it need not be that exact
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = s.last = s.stay = null; s.next = 0; s.landed = 9;
    for (const o of s.things) { o.passed = o.at < x; o.gone = o.got || o.at < x + 1.25 * s.speed; o.low = o.top = 99; o.mid = null; o.fine = 0; }
  };
  // reach: how far ahead things may be touched before the next copy is taken
  const clone = (s, reach) => { reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.events = []; c.things = s.things.map(o => (o.passed || o.at - s.x > reach) ? o : { ...o }); return c; };
  const ready = s => !s.h.air;
  const key = s => Math.round(s.h.y * 2) + ',' + Math.round(s.h.vy / 4) + (s.h.hold ? 'h' : '') + (s.h.air ? 'a' : s.landed < 0.09 ? 'l' : '') + (s.stay ? 's' : '');
  // is there a bag, a ring or the platform soon for which a greedy player would jump?
  const tempts = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (o.gone || o.passed || o.type === 'bowl') continue; return o.at - s.x < s.speed * 1.2; } return s.goal - s.x < s.speed * 0.8; };
  const bot = (s, skill) => Hand.plan(api, s, skill);

  // ---- picture ---------------------------------------------------------------
  const draw = (s, view) => {
    const S = root.Sprites, g = view.g, gy = view.ground, f8 = Math.floor(view.t * 9), h = s.h;
    const x0 = Math.floor(s.x + (s.dead || (s.done && s.x >= s.done.x) ? 0 : s.speed * view.ahead)), ox = view.hero - x0, sx = w => Math.floor(w) + ox;
    const seen = [];
    for (const o of s.things) {
      if (o.gone) continue;
      const X = sx(where(o, s.x + s.speed * view.ahead)); if (X < -30 || X > view.W + 30) { if (o.at - s.x > view.W * 2) break; continue; }
      seen.push([o, X]);
    }
    const plat = sx(s.goal + 6); if (plat < view.W + 20) { S.draw(g, 'kursu', 0, plat, gy + 2); S.draw(g, 'bayrak', f8, plat + 48, gy - 11); }
    const says = (o, X, y, word) => { if (s.hint && !o.passed && !s.dead && !(h.air && o.type === 'low') && o.at - s.x < s.speed * 0.95) root.Pixels.text(g, word, Math.min(X, view.W - 34), y, { color: 'Y', align: 0, edge: 'k' }); };
    const half = front => { for (const q of seen) { const o = q[0], X = q[1]; if (o.type === 'bowl') { if (front) S.draw(g, 'mangal', f8 + o.seed, X, gy + 2); continue; }
      if (o.type === 'gift') { if (front || o.got) continue; const y = gy - bagAt(o, s); S.draw(g, 'balon', 0, X, y - 7, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, X, y); says(o, X, y - 50, 'Basılı tut!'); continue; }
      const cy = gy - Math.round(middle(o, s));
      if (!front) {
        if (o.type === 'swing') { for (let y = Math.max(0, view.top || 0); y < cy - o.ry - 2; y++) if (y % 4 !== 3) { g.fillStyle = root.Pixels.PAL[y % 4 === 1 ? 'c' : 'e']; g.fillRect(X, y, 1, 1); } }
        if (o.type === 'bag') { const b = o.cy - bagAt(o, s); S.draw(g, 'balon', 0, X - 7, cy - o.ry - 6 + b, { look: { hue: 'r' } }); S.draw(g, 'balon', 0, X + 6, cy - o.ry - 10 - b, { look: { hue: 'u' } }); if (!o.got) S.draw(g, 'kese', f8 >> 1, X, cy + b); }
        if (onCart(o)) S.draw(g, 'araba', Math.floor(X / 3) & 3, X, gy + 2, { look: { h: Math.round(o.cy - o.ry) } });
      }
      const lit = o.fine && s.t - o.fine < 0.35 ? 3 : 0;
      S.draw(g, 'cember', (f8 + o.seed + lit) & 3, X, cy, { look: { ry: o.ry + 2, front, lit: lit ? 1 : 0, base: 1 } });
      if (front && o.type === 'low') says(o, X, cy - o.ry - 28, 'Kısa dokun!'); // above the flames and gone when he jumps: one must see where his hat goes
    } };
    half(false);
    if (!s.dead && s.x < s.goal) { const w = Math.max(6, 17 - Math.round(h.y / 5)); g.fillStyle = root.Pixels.PAL.S; g.fillRect(view.hero - w, gy + 1, w * 2, 2); } // shadow shrinks with the height
    const n = nextOne(s), singed = s.singed && s.t - s.singed < 0.8 && !s.dead && !(n && gapOf(n, s) < 36); // a hat that was in the fire smokes for a moment
    if (!view.blink || s.dead) for (const p of pose(s)) { const who = p.name.startsWith('minnos') ? 'minnos' : 'zipir'; S.draw(g, p.name, p.frame, view.hero + p.x, gy - p.y, { look: S.look(who, view.costume, p.soot || (singed && who === 'zipir') ? { soot: 1 } : undefined) }); }
    half(true);
  };

  // the same words for the 3D picture, see words() in show.js: list of [text, x, y, 1 = must stand clear of the edge]
  const HINT = { gift: 'Basılı tut!', low: 'Kısa dokun!' }, words = (s, view) => {
    if (!s.hint || s.dead) return null; const l = []; for (const o of s.things) { if (o.gone || o.got || o.passed || !HINT[o.type] || (s.h.air && o.type === 'low') || o.at - s.x >= s.speed * 0.95) continue; const X = Math.floor(where(o, view.x)) - Math.floor(view.x) + view.hero; if (X > -30 && X < view.W + 30) l.push([HINT[o.type], Math.min(X, view.W - 34), view.ground - (o.type === 'low' ? Math.round(middle(o, s)) + o.ry + 28 : bagAt(o, s) + 50)]); } return l;
  };

  const api = {
    id: 'lion', share: 0.2, name: 'Alevli çember', metre: 29, tune: 'mars', make, step, draw, words, bot, resume, clone, ready, key, tempts, holds: [0.08, 0.16, 0.28, 0.42, 0.64], where, middle, pose, hoop, head: s => s.h.y + (s.h.air ? 52 : 45), phrases: P,
    tip: 'Dokun, Minnoş atlasın. Basılı tut, daha yükseğe.',
    says: {
      cember: ['Sigortan var mıydı?', 'Çemberin ortası boştu, kenarı değil.', 'Çember sıcak derken şaka yapmıyorduk.', 'Minnoş köftesini yine de alır.', 'Provada da burada düşmüştün.', 'Bugünkü yanık kokusu sen misin?'],
      kucuk: ['Kese güzeldi, değil mi?', 'Altından da geçebilirdin.', 'Balonlar bile üzüldü.'],
      mangal: ['Mangalı yarın yakacaktık.', 'Orada mangal var. Vardı.', 'Minnoş mangalı sever ama böyle değil.', 'Ayağını kaldırman yeterliydi.']
    },
    cap: { early: 'Ben olsam beklerdim.', late: 'Ben olsam atlardım.' }
  };
  root.Acts.lion = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

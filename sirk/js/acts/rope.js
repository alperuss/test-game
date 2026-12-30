/* Act 3, "İp": Zıpır walks on a rope high above the net. The cats of the
   neighbourhood have found out that the rope is the shortest way home. y = 0 is the rope at rest.
   - The rope springs. It starts to swing anew with every landing: down first,
     lowest after a fifth of a second, then again and again in the same rhythm.
     Who takes off at the lowest point flies higher and longer ("Tam dipten!").
     So one either waits for the right moment or makes one with a small hop.
   - Two speeds: walkers are slow, the bicycle is fast and jumps over them.
   - The one with the yellow cap plays leapfrog: it jumps over Zıpır, if one lets it.
   - Lamps hang low over some cats: the shortest tap always fits below, a long one never.
     Four cats on top of each other are the opposite: only from low down and with a long touch.
     Without these two one and the same long touch would do for everything.
   Things are written for the moment of meeting, as in the first two acts.
   What one sees is what counts: pose() and parts() say which pictures are where, step() compares
   their outlines and draw() paints exactly these. So the cats are small and he keeps his feet together.
   When he falls, the picture that touched stands still for a moment (dead.pose), and only then comes the joke. */
(function (root) {
  'use strict';
  const Hand = root.Hand, Touch = root.Touch, J = Hand.J;
  const METRE = 18, SWING = 0.82, CALM = 4.5, MORE = 0.2, DEEP = 0.85;
  const TALL = 12, STEP = 16, ROW = 13; // a cat, the next one on top of it, the next one behind it
  const LEAP = 52, WAVE = 86;
  const LAMP = 70, DUCK = 30; // lower edge of the lamps; from here on he pulls his head in below them
  const REACH = { man: 21, tower: 21, bike: 24, frog: 24, lamp: 36, bag: 26 }; // farther away the outlines cannot touch
  const TURN = 140; // he turns over around the highest point, from this speed up to this speed down: so he is above everything while he lies across
  const DECK = { up: 0, mid: 39, far: 56 }, REST = 0.95;

  // [what, beat, class, more]  s slow, m middle, f the bicycle
  const row = (n, beat, cls) => Array.from({ length: n }, (_, i) => ['man', beat, cls, { px: i * (n > 4 ? 10 : ROW) }]); // a long row walks closer, so that one sees all of it in time
  const P = [
    { id: 'tek', from: 1, to: 5, len: 3.2, hard: 1, things: [['man', 2, 's']] },
    { id: 'tek orta', from: 1, to: 8, len: 3, hard: 1.3, things: [['man', 2, 'm']] },
    { id: 'iki', from: 1, to: 7, len: 5.4, hard: 1.8, things: [['man', 2, 's'], ['man', 4.3, 'm']] },
    { id: 'kese', from: 1, len: 3.4, hard: 1.4, weight: 1.3, things: [['bag', 2, 0, { y: 56 }]] },
    { id: 'el ele', from: 1, to: 9, len: 3.6, hard: 2, things: row(2, 2, 's') },
    { id: 'yuksek kese', from: 2, len: 3.6, hard: 2, weight: 1.2, things: [['bag', 2, 0, { y: 86 }]] },
    { id: 'lamba', from: 2, need: 'lamba', free: 2, len: 3.6, hard: 2.4, weight: 1.6, things: [['man', 2, 'm'], ['lamp', 2, 0]] },
    { id: 'bisiklet', from: 2, need: 'bisiklet', free: 2, len: 3.4, hard: 2.6, things: [['bike', 2, 'f']] },
    { id: 'bisiklet once', from: 2, need: 'bisiklet', free: 3, len: 5.8, hard: 3.4, weight: 1.4, things: [['bike', 2, 'f'], ['man', 4.2, 's']] },
    { id: 'kule', from: 3, need: 'kule', free: 3, len: 3.8, hard: 3.2, weight: 1.3, things: [['tower', 2, 'm', { n: 2 }]] },
    { id: 'uclu', from: 2, to: 10, len: 3.8, hard: 2.9, things: row(3, 2, 's') },
    { id: 'sira', from: 3, to: 9, need: 'sira', free: 3, len: 4.4, hard: 3.8, weight: 1.6, things: row(4, 2.4, 'm') },
    { id: 'kese sonra sira', from: 4, need: 'sira', free: 4, len: 7, hard: 4.4, things: [['bag', 1.8, 0, { y: 56 }]].concat(row(4, 4.6, 'm')) },
    { id: 'kule bisiklet', from: 4, need: 'kule', free: 4, len: 6.2, hard: 4.8, things: [['tower', 2, 's', { n: 2 }], ['bike', 4.4, 'f']] },
    { id: 'birdirbir', from: 4, need: 'birdirbir', free: 5, len: 5.6, hard: 4.2, weight: 1.5, things: [['frog', 2.2, 'm'], ['man', 4.2, 's']] },
    { id: 'lamba bisiklet', from: 4, need: 'lamba', free: 4, len: 6, hard: 4.4, weight: 1.6, things: [['bike', 2, 'f'], ['lamp', 2, 0], ['man', 4.2, 's']] },
    { id: 'adim adim', from: 4, len: 7, hard: 4.4, things: [['man', 2, 'm'], ['man', 3.9, 'm'], ['man', 5.8, 'm']] },
    { id: 'once o sonra sen', from: 5, need: 'birdirbir', free: 6, len: 6.2, hard: 5.6, things: [['man', 2, 'm'], ['frog', 4, 'm'], ['man', 5.4, 's']] },
    { id: 'bisiklet arada', from: 5, need: 'bisiklet', free: 5, len: 7.6, hard: 5.6, things: [['man', 2, 'm'], ['bike', 4, 'f'], ['man', 6.1, 's']] },
    { id: 'arasina bas', from: 5, len: 6.4, hard: 5.8, weight: 1.3, things: [['man', 2, 'm'], ['man', 2, 'm', { dt: 0.92 }]] },
    { id: 'bekle de atla', from: 6, need: 'birdirbir', free: 6, len: 5.4, hard: 6.2, weight: 1.3, things: [['frog', 2.2, 'm'], ['man', 2.2, 'm', { dt: 0.52 }]] },
    { id: 'kule yaninda', from: 6, need: 'kule', free: 6, len: 4.4, hard: 6, things: [['man', 2.2, 'm'], ['tower', 2.2, 'm', { n: 2, px: ROW }], ['man', 2.2, 'm', { px: 2 * ROW }]] },
    { id: 'uzun kule', from: 6, need: 'kule', free: 7, len: 4.6, hard: 6.6, weight: 1.3, things: [['tower', 2.4, 's', { n: 3 }]] },
    { id: 'lamba sonra sira', from: 6, need: 'lamba', free: 6, len: 7.6, hard: 6.4, weight: 1.6, things: [['man', 2, 'm'], ['lamp', 2, 0]].concat(row(4, 4.8, 'm')) },
    { id: 'uzun sira', from: 7, need: 'sira', free: 7, len: 5, hard: 7, weight: 1.5, things: row(5, 2.4, 'm') },
    { id: 'iki bisiklet', from: 6, need: 'bisiklet', free: 6, len: 6, hard: 6.4, things: [['bike', 2, 'f'], ['bike', 3.7, 'f']] },
    { id: 'sira bisiklet', from: 7, need: 'sira', free: 7, len: 7.4, hard: 7.4, things: row(5, 2.4, 'm').concat([['bike', 5.2, 'f']]) },
    { id: 'kapmaca', from: 7, need: 'birdirbir', free: 7, len: 7, hard: 7.2, things: [['frog', 2, 'm'], ['bike', 3.7, 'f'], ['frog', 5.4, 'm']] },
    { id: 'uc adim', from: 7, len: 8.6, hard: 7.8, weight: 1.3, things: [['man', 2, 'm'], ['man', 2, 'm', { dt: 0.88 }], ['man', 2, 'm', { dt: 1.76 }]] },
    { id: 'lamba ikili', from: 8, need: 'lamba', free: 7, len: 4, hard: 7.6, weight: 1.6, things: row(2, 2.2, 'm').concat([['lamp', 2.35, 0]]) },
    { id: 'dort kat', from: 7, need: 'kule', free: 7, len: 4.6, hard: 7.4, weight: 1.5, things: [['tower', 2.4, 's', { n: 4 }]] },
    { id: 'iki grup', from: 8, need: 'sira', free: 8, len: 7.4, hard: 8.8, weight: 1.2, things: row(2, 2, 'm').concat(row(3, 2, 'm').map(q => ['man', 2, 'm', { px: q[3].px, dt: 1.04 }])) },
    { id: 'uzun kule sonra', from: 8, need: 'kule', free: 8, len: 7.2, hard: 8.2, things: [['tower', 2.4, 'm', { n: 3 }], ['bike', 5, 'f']] },
    { id: 'okul cikisi', from: 8, need: 'sira', free: 8, len: 8.6, hard: 8.6, things: row(5, 2.4, 'm').concat([['frog', 5.2, 'm'], ['tower', 6.8, 'm', { n: 2 }]]) },
    { id: 'final', from: 9, need: 'sira', free: 9, len: 9.4, hard: 9.6, things: [['bike', 2, 'f'], ['tower', 4.2, 'm', { n: 3 }]].concat(row(5, 6.8, 'm')) }
  ];

  const speedOf = n => 57 + 2.1 * (Math.min(n, 14) - 1);
  const beatOf = n => Hand.mix(n, 0.61, 0.45) - Math.max(0, Math.min(n, 14) - 10) * 0.006;
  const kOf = (cls, v) => cls === 0 ? 0 : (cls === 's' ? v + 15 : cls === 'm' ? v + 29 : Math.min(v * 2.05, 122)) / v - 1;

  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE, late = Math.min(7, Math.max(0, n - 6)), near = 1 - late * 0.011; // in the late towns rows are a little longer, and what belongs together comes a little closer
    const s = { act: 'rope', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), things: [], next: 0, landed: 9, swing: 0.5, wide: CALM, deep: false, turn: false, from: 0, last: null, stay: null, told: false, dip: false, off: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: 2, show: { birdirbir: 'frog', lamba: 'lamp' }[(lv.fresh || [])[0]] };
    const beats = (goal / v - REST) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[3] ? (d[3].dt || 0) + (d[3].px || 0) / 1.5 / v : 0) / beat));
    for (const q of Hand.compose(P, lv, random, beats, 1.6 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      const first = q.phrase.things[0][1];
      for (const d of q.phrase.things) {
        const more = d[3] || {}, k = kOf(d[2], v), at = (q.at + first + (d[1] - first) * near) * beat * v + (more.px || 0) * (1 + late * 0.02) / (1 + k) + (more.dt || 0) * near * v;
        const o = { type: d[0], at, k, n: more.n || 1, y: more.y || 0, tall: TALL + STEP * ((more.n || 1) - 1), over: null, trod: 0, gone: false, passed: false, got: false, low: 99, tied: !!more.px || (more.dt > 1 && more.px === 0), seed: Math.floor(random() * 1000) };
        if (d[0] === 'bag' || (d[0] !== 'lamp' && !o.tied)) s.tricks++;
        s.things.push(o);
      }
    }
    s.things.sort((a, b) => a.at - b.at);
    s.things.forEach((o, i) => { if (o.type === 'bike') o.over = s.things.map((q, j) => j).filter(j => Math.abs(j - i) < 7 && (s.things[j].type === 'man' || s.things[j].type === 'tower')); });
    return s;
  };

  const where = (o, x) => o.at + (o.at - x) * o.k;
  // how high above the rope the feet of a cat are
  const lift = (s, o, x) => {
    if (o.type === 'frog') return LEAP * Math.abs(Math.cos(Math.PI * (where(o, x) - x) / WAVE));
    if (o.type !== 'bike') return 0;
    let y = 0; const X = where(o, x);
    for (const j of o.over) { const q = s.things[j]; if (q.gone) continue; const d = Math.abs(where(q, x) - X); if (d < 25) y = Math.max(y, (q.tall + 9) * Math.cos(d / 25 * Math.PI / 2)); }
    return y;
  };
  // the rope under his feet: 1 = lowest, -1 = highest
  const depth = s => Math.sin(s.swing / SWING * 2 * Math.PI);
  const sag = s => -(CALM + (s.wide - CALM) * Math.exp(-s.swing / 0.9)) * depth(s);

  // how far the rope is pulled down (or springs up) d pixels away from him, w = place on the rope. Cats ride on it
  const line = (s, d, w) => {
    const a = Math.abs(d); if (a >= 74) return 0; const h = s.h, q = 1 - a / 74;
    const me = h.air ? s.from * Math.exp(-s.off * 6) * Math.cos(s.off * 22) : h.y - 1;
    return me * (s.dead ? Math.exp(-s.dead.t * 12) : 1) * q * q * (3 - 2 * q) * Math.min(1, Math.max(0, Math.min(w + 26, s.goal + 14 - w) / 40));
  };
  const soon = (s, type, far) => { for (let i = Math.max(0, s.next - 1); i < s.next + 4 && i < s.things.length; i++) { const o = s.things[i]; if (o.type === type && !o.gone && Math.abs((o.at - s.x) * (1 + o.k)) < far) return true; } return false; };
  /* His picture and with it his outline: x from himself, y above the rope at rest. Feet together and
     arms up in the air, because hands that are stretched out would touch the cat he has just jumped over. */
  const pose = s => {
    const h = s.h, y = Math.round(h.y), fig = (name, frame) => ({ name, frame, x: 0, y }); if (s.stay) return fig(s.stay.name, s.stay.frame);
    if (!h.air) return s.landed < 0.1 && !s.done ? fig('zipir.stand', 1) : soon(s, 'frog', 22) ? fig('zipir.crouch', 0) : fig('zipir.ip', Math.floor(s.x / 5)); // ducks for the one who leaps over him
    if (h.y > DUCK && soon(s, 'lamp', 38)) return fig('zipir.crouch', 0);
    if (s.turn && Math.abs(h.vy) < TURN) return fig('zipir.flip', Math.floor((TURN - h.vy) / TURN * 4));
    if (h.airTime < 0.07) return fig('zipir.up', 0);
    return Math.abs(h.vy) < 60 && h.y + h.vy * h.vy / 2 / (h.vy < 0 ? J.fall : h.hold ? J.hold : J.cut) > 42 && !s.turn && !soon(s, 'tower', 40) ? fig('zipir.mid', 0) : fig('zipir.cheer', 1); // legs apart only at the top of a long one
  };
  // the pictures of a thing, x from him
  const parts = (s, o, x) => {
    const w = o.at + (o.at - x) * o.k, d = Math.floor(w) - Math.floor(x);
    if (o.type === 'bag') return [{ name: 'kese', frame: 0, x: d, y: o.y }, { name: 'balon', frame: 0, x: d, y: o.y + 7 }];
    if (o.type === 'lamp') return [{ name: 'lamba', frame: 0, x: d, y: LAMP }];
    const up = lift(s, o, x), y = Math.round(line(s, d, w) + up) - dip(up), step = Math.floor(-w / (o.k > 0.4 ? 3 : 2.2)) + o.seed; // paws and wheels turn with the way
    if (o.type === 'bike') return [{ name: 'kedi.teker', frame: Math.floor(-w / 5), x: d, y }];
    if (o.type === 'frog') return [{ name: up > 6 ? 'kedi.jump' : 'kedi', as: up > 6 ? 'kedi.jump' : 'kedi.kasket', frame: step, x: d, y }]; // with its cap
    const list = [{ name: 'kedi', frame: step, x: d, y }]; for (let i = 1; i < o.n; i++) list.push({ name: 'kedi.sit', frame: Math.floor(s.t + o.seed / 7 + i * 0.4), x: d + (i % 2 ? 1 : 0), y: y + i * STEP - 2 }); return list;
  };
  const dip = up => up < 4 ? 2 : 0; // so far a cat pulls the rope down
  const TAIL = Touch.block(7, 12, 0, 5); // the tail behind a cat: it hurts nobody, but the cat minds

  const fall = (s, o, by, how) => {
    s.dead = { by, how, t: 0, y: s.h.y, pose: pose(s), joke: (s.falls++ + o.seed) % 3, hit: o.at, dir: o.type === 'lamp' || where(o, s.x) >= s.x ? -1 : 1 }; // away from what he touched
    s.events.push({ name: 'fall', by, how, x: s.x, y: Math.max(0, s.h.y) + 10 });
  };

  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt; s.swing += dt; s.off += dt;
    const h = s.h;
    if (s.dead) { s.dead.t += dt; s.x += s.speed * 0.15 * Math.exp(-s.dead.t * 7) * dt; return; }
    if (s.done) { // on to the platform of the tower
      s.done.t += dt; s.x = Math.min(s.done.x, s.x + s.speed * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, { noJump: true }); if (h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; } } else h.y = s.x < s.goal + 8 ? sag(s) * 0.5 : 0;
      return;
    }
    s.x += s.speed * dt;
    const d = depth(s);
    if (!h.air) { h.y = sag(s); if (d > 0.97 && !s.dip) { s.dip = true; s.events.push({ name: 'dip', x: s.x, y: h.y, deep: s.swing < 0.4 }); } else if (d < 0) s.dip = false; }
    const from = h.y;
    if (Hand.move(h, input, dt, { v0: J.v0 * (1 + MORE * Math.max(0, d)) }) === 'jump') { s.deep = d > DEEP; s.turn = s.deep && !soon(s, 'lamp', 90); s.told = false; s.off = 0; s.from = from - 1; s.events.push({ name: 'jump', x: s.x, y: 0, deep: s.deep }); }
    if (h.air && h.y <= 0 && h.vy <= 0 && s.x < s.goal) {
      s.wide = Math.min(9.5, 4 - h.vy / 60); s.swing = 0; s.dip = false;
      Hand.land(h, 0); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: 0 });
    }

    // nobody falls because of a new pose alone: if only that would touch, he stays in the old one a little longer (last, stay)
    let me = null, him = null; const { hits, air, shape } = Touch, last = s.last; s.last = s.stay = null;
    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], gap = (o.at - s.x) * (1 + o.k);
      if (gap > 36) { if (o.at - s.x > 60) break; continue; }
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      const far = REACH[o.type]; if (gap > far) continue;
      if (gap < -far) { // behind him
        o.passed = true;
        if (o.type === 'bag') continue;
        if (o.type === 'lamp') { if (s.show === 'lamp') s.hint--; continue; }
        if (o.type === 'frog') {
          if (s.show === 'frog') s.hint--;
          if (o.low >= 0 && o.low < 90) s.events.push({ name: 'trick', text: 'Onun da üstünden!', x: s.x, y: h.y + 24, points: 250 }); // over him too
          else s.events.push({ name: 'pass', what: 'birdirbir', x: s.x, y: 0 });
          continue;
        }
        const first = !s.told; s.told = true;
        if (s.deep && first && (h.air || s.landed < 0.3)) s.events.push({ name: 'perfect', text: 'Tam dipten!', x: s.x, y: h.y });
        else s.events.push({ name: o.low < 3 && first ? 'near' : 'pass', what: o.type, can: first, x: s.x, y: h.y, margin: Math.max(0, o.low) });
        continue;
      }
      if (h.y > o.tall + 8 && (o.type === 'man' || o.type === 'tower' || (o.type === 'bike' && h.y > o.tall + 8 + lift(s, o, s.x)))) continue; // high above it
      if ((o.type === 'lamp' && h.y < LAMP - 34) || (o.type === 'bag' && h.y < o.y - 46)) continue; // far below it
      if (!me) { me = pose(s); him = shape(me.name, me.frame); }
      if (o.type === 'bag') { const d = Math.floor(o.at) - Math.floor(s.x); if (Touch.bag(him, me.x, me.y, d, o.y)) { o.passed = o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); } continue; }
      if (o.type === 'frog' && Math.abs(gap) < 8) o.low = h.y > lift(s, o, s.x) ? Math.min(o.low, 1) : -1;
      const list = parts(s, o, s.x), meets = a => list.some(q => hits(a, me.x, me.y, shape(q.as || q.name, q.frame), q.x, q.y));
      if (last && (last.name !== me.name || last.frame !== me.frame) && meets(him) && !meets(shape(last.name, last.frame))) { s.stay = last; me = pose(s); him = shape(me.name, me.frame); }
      for (const q of list) {
        const it = shape(q.as || q.name, q.frame), a = air(him, me.x, me.y, it, q.x, q.y);
        if (a < 0 && hits(him, me.x, me.y, it, q.x, q.y)) {
          if (o.type === 'lamp') return fall(s, o, 'lamba', 'high');
          if (o.type === 'frog') return fall(s, o, 'birdirbir', h.vy > 0 ? 'early' : 'late');
          return fall(s, o, o.type === 'bike' ? 'bisiklet' : o.type === 'tower' ? 'kule' : 'kedi', h.air ? (h.vy < 0 ? 'early' : 'late') : s.landed < 0.15 ? 'early' : 'low');
        }
        if (o.type !== 'frog' && o.type !== 'lamp') o.low = Math.min(o.low, a);
      }
      if (!o.trod && gap < 0 && h.y < 10 && (o.type === 'man' || o.type === 'tower') && Touch.area(him, me.x, me.y, TAIL, list[0].x, list[0].y, 3) >= 3) { o.trod = s.t; s.events.push({ name: 'miyav', x: s.x + gap, y: o.tall }); }
    }
    s.last = me;
    if (s.x >= s.goal) { s.stay = null; Hand.arrive(s, h, DECK); }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = null; s.next = 0; s.landed = 9; s.swing = 0; s.wide = CALM + 1; s.deep = false; s.told = false; s.dip = false; s.off = 9; s.from = 0; s.last = s.stay = null;
    // a row comes as a whole or not at all
    let start = x;
    for (const o of s.things) { if (!o.tied) start = o.at; o.passed = o.at < x || (o.type === 'bag' && o.got); o.gone = start < x + 1.3 * s.speed; o.low = 99; o.trod = 0; }
  };
  const clone = (s, reach) => { reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.events = []; c.things = s.things.map(o => (o.passed || o.at - s.x > reach) ? o : { ...o }); return c; };
  const ready = s => !s.h.air;
  const key = s => s.h.air ? 'a' + Math.round(s.h.y / 2) + ',' + Math.round(s.h.vy / 10) + (s.h.hold ? 'h' : '') : 'r' + Math.round((s.swing % SWING) * 40);
  // a bag soon, or the platform
  const tempts = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (o.gone || o.passed || o.type === 'frog') continue; return o.type === 'bag' && o.at > s.x && o.at - s.x < s.speed * 1.5; } return s.goal - s.x < s.speed * 0.8; };
  // without a wish of its own (first evening, the world waits for the finger) it shows the lowest point
  const bot = (s, skill) => Hand.plan(api, s, skill && skill.greed !== undefined ? skill : { greed: 1 });

  // ---- picture ---------------------------------------------------------------
  const layout = view => {
    if (view.upright) view.sky = Math.min(view.H - 36, view.ground + Math.round(view.H * 0.05));
    const up = view.upright ? Math.max(58, Math.min(88, Math.round(view.H * 0.22))) : 50;
    view.ground = view.sky - up; view.net = view.sky - (view.upright ? 20 : 17);
  };
  const draw = (s, view) => {
    const S = root.Sprites, X = root.Pixels, C = X.PAL, g = view.g, gy = view.ground, h = s.h, net = view.net || gy + 40, f8 = Math.floor(view.t * 9);
    const e = s.dead || s.done ? 0 : s.speed * view.ahead, x = s.x + e, ox = view.hero - Math.floor(x), sx = w => Math.floor(w) + ox;
    // towers at both ends, net between them
    const post = view.sky - gy;
    for (let i = Math.floor((-ox) / 16) - 1; i < (view.W - ox) / 16 + 1; i++) S.draw(g, 'ag', 0, i * 16 + ox, net);
    // cats that are in the picture
    const seen = [];
    for (const o of s.things) { if (o.gone || o.got) continue; const w = where(o, x); if (w - x < -view.hero - 30) continue; if (w - x > view.W - view.hero + 30) { if (o.at - s.x > view.W * 2) break; continue; } seen.push([o, sx(w), lift(s, o, x)]); }
    const airy = o => o.type === 'bag' || o.type === 'lamp';
    const H = view.hero;
    const end = sx(s.goal + 14), start = sx(-26);
    const rope = px => {
      let y = 0; for (const q of seen) if (!airy(q[0]) && dip(q[2])) { const b = Math.abs(px - q[1]); if (b < 22) y = Math.max(y, 2 * (1 - b / 22)); } // every weight pulls it down a little
      return gy + 1 - Math.round(line(s, px - H, px - ox)) + Math.round(y);
    };
    if (start > -40) S.draw(g, 'kule', 0, start, gy + 1, { look: { h: post } });
    if (end < view.W + 30) { S.draw(g, 'kule', 0, end + 12, gy + 1, { look: { h: post } }); S.draw(g, 'kule', 0, end + 38, gy + 1, { look: { h: post } }); S.draw(g, 'bayrak', f8, end + 46, gy); }
    // metres hang under the rope
    for (let i = 0; i < Math.round(s.goal / METRE / 10); i++) {
      const px = sx(i * 10 * METRE); if (px < -16 || px > view.W + 16) continue; const n = Math.round(s.goal / METRE) - i * 10, y = rope(px) + 5, t = String(n), w = X.width(t) + 6, last = n <= 10;
      g.fillStyle = C.e; g.fillRect(px - 5, y - 4, 1, 4); g.fillRect(px + 5, y - 4, 1, 4);
      g.fillStyle = C.k; g.fillRect(px - (w >> 1) - 1, y - 1, w + 2, 13); g.fillStyle = last ? C.r : C.c; g.fillRect(px - (w >> 1), y, w, 11); X.text(g, t, px + 1, y + 1, { color: last ? 'w' : 'B', align: 0 });
    }
    const glow = !s.dead && !s.done && !h.air && depth(s) > DEEP - 0.12;
    for (let px = Math.max(0, start - 10); px < Math.min(view.W, end + 20); px++) { const y = rope(px), near = glow && Math.abs(px - H) < 26; g.fillStyle = near ? C.Y : (px - ox & 3) === 3 ? C.C : C.c; g.fillRect(px, y, 1, 1); g.fillStyle = near ? C.y : C.S; g.fillRect(px, y + 1, 1, 1); g.fillStyle = C.k; g.fillRect(px, y + 2, 1, 1); }
    for (const q of seen) thing(s, view, S, g, C, q[0], x, H, gy);
    hero(s, view, S, g, H, gy, h, rope, net);
    if (s.show && s.hint > 0 && !h.air && !s.dead) for (const q of seen) if (q[0].type === s.show && !q[0].passed && q[1] > H && (q[0].at - x) < s.speed * (s.show === 'frog' ? 1.1 : 0.95)) { X.text(g, s.show === 'frog' ? 'Bekle!' : 'Kısa dokun!', Math.max(H, 34), gy - 48, { color: 'Y', align: 0, edge: 'k' }); break; }
  };
  const COATS = ['sarman', 'gri', 'alaca', 'beyaz'], coat = n => root.Stage && root.Stage.town === 4 ? 'beyaz' : COATS[n % 4]; // Van has its white cats
  const thing = (s, view, S, g, C, o, x, H, gy) => {
    const f = Math.floor(view.t * 8) + o.seed; let to = x; if (s.dead && o.type === 'frog') while (to < x + s.speed * s.dead.t && lift(s, o, to) > 1.5) to++; // who is in the air when he falls still comes down
    const list = parts(s, o, to), X = H + list[0].x + Math.floor(to) - Math.floor(x), ouch = o.trod && s.t - o.trod < 0.5 ? s.t - o.trod : 0, hop = ouch && X < H - 23 ? Math.round(5 * Math.abs(Math.sin(ouch / 0.2 * Math.PI))) : 0; // somebody has trodden on its tail: it jumps up behind him, where nothing touches him any more
    if (o.type === 'bag') { const b = Math.round(Math.sin(view.t * 2.2 + o.seed)); S.draw(g, 'balon', 0, X, gy - o.y - 7 + b, { look: { hue: o.y > 70 ? 'r' : 'u' } }); S.draw(g, 'kese', f >> 2, X, gy - o.y + b); return; }
    if (o.type === 'lamp') { for (const d of [-17, 17]) { for (let q = Math.max(0, view.top); q < gy - LAMP - 21; q++) { g.fillStyle = q % 4 === 3 ? C.k : C.C; g.fillRect(X + d, q, 1, 1); } } S.draw(g, 'lamba', f >> 2, X, gy - LAMP); return; }
    // the tail is nothing for the rules: it waves, and when he comes over it, it is pulled in
    const tail = X < H + 12 && X > H - 30 ? 4 : [0, 1, 2, 1][(f >> 1) & 3];
    list.forEach((q, i) => { const look = { fur: coat(o.seed + i) }; if (o.type === 'frog') look.cap = 'y'; if (tail && !i && o.type !== 'bike') look.tail = tail; if (ouch || (s.dead && s.dead.hit === o.at)) look.oh = 1; S.draw(g, q.name, q.frame, X + q.x - list[0].x, gy - q.y - hop, { look }); });
  };
  const hero = (s, view, S, g, X, gy, h, rope, net) => {
    const Z = S.look('zipir', view.costume), y = gy - Math.round(h.y), to = s.dead ? s.dead.dir : 0;
    if (s.dead) { // into the net, everybody has his own way
      const d = s.dead, t = d.t, f = Math.floor(t * 13), deep = net - gy + 4;
      if (!t) { S.draw(g, d.pose.name, d.pose.frame, X, y, { look: Z }); return; } // first the picture that touched
      if (d.joke === 1 && d.y < 24) { // catches the rope, but not for long
        if (t < 0.1) { const q = t / 0.1; S.draw(g, 'zipir.tumble', f, X + to * 9 * q, y + (gy + 25 - y) * q * q, { look: Z }); return; } // slips off first, his hands need the way
        if (t < 0.3) { S.draw(g, 'zipir.hang', 1 + (f & 1), X + to * 9, gy + 25, { look: Z }); return; }
        const q = t - 0.3; S.draw(g, 'zipir.' + (q * q * 380 < deep - 26 ? 'tumble' : 'net'), f, X + to * 9, Math.min(gy + 25 + q * q * 380, net + 5), { look: Z }); return;
      }
      if (d.joke === 0) { // runs on the spot in the empty air, looks at us, drops
        if (t < 0.17) { S.draw(g, 'zipir.air', f, X + to * t * 60, y - 7 * Math.sin(t / 0.17 * Math.PI), { look: Z }); return; }
        if (t < 0.32) { S.draw(g, 'zipir.wave', f >> 1, X + to * 10, y, { look: Z }); return; }
        const q = t - 0.32, w = y + q * q * 1500; S.draw(g, w < net ? 'zipir.down' : 'zipir.net', f >> 1, X + to * 10, Math.min(w, net + 5), { look: Z }); return;
      }
      // the net sends him back up again
      const T = Math.sqrt((deep + Math.max(0, d.y)) / 420), w = t < T ? y + t * t * 420 : net + 4 - Math.max(0, (t - T) * 230 - (t - T) * (t - T) * 520); S.draw(g, w > net ? 'zipir.net' : 'zipir.tumble', f, X + to * t * 40, w, { look: Z }); return;
    }
    if (view.blink) return;
    if (s.done && !h.air) { const there = s.x >= s.done.x; S.draw(g, there ? 'zipir.cheer' : 'zipir.ip', there ? Math.floor(view.t * 6) : Math.floor(s.x / 5), X, there ? gy : rope(X), { look: Z }); return; }
    const q = pose(s); S.draw(g, q.name, q.frame, X + q.x, gy - q.y, { look: Z });
  };

  // the same words for the 3D picture, see words() in show.js: list of [text, x, y]
  const words = (s, view) => {
    if (!s.show || s.hint <= 0 || s.h.air || s.dead) return null; const x = view.x;
    for (const o of s.things) { if (o.type !== s.show || o.gone || o.got || o.passed) continue; if (o.at - s.x > view.W * 2) break; const w = where(o, x) - x; if (Math.floor(where(o, x)) > Math.floor(x) && w <= view.W - view.hero + 30 && o.at - x < s.speed * (s.show === 'frog' ? 1.1 : 0.95)) return [[s.show === 'frog' ? 'Bekle!' : 'Kısa dokun!', Math.max(view.hero, 34), view.ground - 48]]; }
    return null;
  };

  const api = {
    id: 'rope', share: 0.28, name: 'İp', metre: METRE, tune: 'ip', signs: false, layout, make, step, draw, words, bot, resume, clone, ready, key, tempts, where, lift, line, depth, pose, parts, head: s => s.h.y + 26, phrases: P,
    tip: 'Kedi yaklaşınca dokun. İp en alttayken daha yükseğe uçarsın.',
    says: {
      kedi: ['Kedi yol vermez, kedidir.', 'İp tek kişilik. Kedi önce binmiş.', 'Kedi evine gidiyordu.', 'Ağı boşuna germedik.', 'İp ince, biliyorum. Hep inceydi.', 'Aşağısı da güzel, değil mi?'],
      kule: ['Kat kat kedi. Asansör yok.', 'O kadar yükseğe ip en alttayken atlanır.', 'Kule sağlam. Sen değil.'],
      bisiklet: ['Zil çaldı, duymadın.', 'Bisiklete yol verilir.', 'Kedinin ehliyeti var, sordum.'],
      lamba: ['Alçak yazıyordu. Sana değil, lambaya.', 'Kısa dokunsan altından geçerdin.', 'Lambayı yeni takmıştık.'],
      birdirbir: ['O atlayacaktı, sen duracaktın.', 'Birdirbir böyle oynanmaz.', 'Bazen en iyisi durmak.']
    },
    cap: { early: 'Ben olsam beklerdim.', late: 'Ben olsam atlardım.', birdirbir: 'Ben olsam eğilirdim.', lamba: 'Ben olsam eğilirdim.' }
  };
  root.Acts.rope = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

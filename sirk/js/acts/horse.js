/* Act 4, "At": Karamel gallops, Zıpır stands on his back. The fastest act.
   - Barriers, hay, pool and pennants stand still: here the speed is the trick. A touch makes
     both jump: the jump of everybody, only slower, because a horse is heavy.
   - Hooves that come onto a trampoline, wherever and however, throw Zıpır up. Karamel goes on at
     his own pace: ahead, or behind because he likes the mat. Finger down = the umbrella
     opens and he floats, finger up = he drops. He has to come down on Karamel: whatever he
     touches there holds him, from the head to the croup.
   - Jumping over a trampoline is allowed too, it only brings nothing.
   What one sees is what counts: pose(s) says which pictures stand where, the rules compare their
   outlines (js/touch.js) and draw() paints exactly them. The back of the horse is BACK above his hooves.
   When it goes wrong, the picture that touched stands still for a moment (dead.pose), and only then comes the joke:
   Karamel stops with his hooves at the edge of the thing (dead.halt), or stumbles over it, and the thing gives way. */
(function (root) {
  'use strict';
  const Hand = root.Hand, Touch = root.Touch;
  const METRE = 32, BACK = 25, NEAR = 3, ARM = 6; // so close is close enough for everything that helps; as far as he reaches for Karamel when he comes down beside him
  const HEAVY = Touch.slow(1.3), JUMP = { jump: HEAVY }, REST = { jump: HEAVY, noJump: true };
  const FLY = { v: 290, free: 760, held: 560, sink: 46, open: 0.1 }; // 0.76 s without, about 2.1 s with the umbrella
  const LOW = 90; // lower edge of the pennants
  const DECK = { up: 12, mid: 36, far: 56 }, START = 1.3;
  const SIDE = { ahead: 34, behind: 26 }; // so far a painted horse reaches from the saddle
  const STRIDE = 13; // way for one picture of the gallop
  const MAT = 7, HOP = { from: 0.3, each: 0.36, until: 1.02 }; // the mat is that high; there he bounces on the spot when he likes it
  /* Things: picture, look, name of its outline, half its width, how it sits in the picture (y), and Karamel's
     own leap over it when he is alone: half its way and its height. */
  const KIND = {
    engel: { pic: 'engel', look: { h: 15 }, as: 'engel', half: 5, way: 50, top: 28 },
    yuksek: { pic: 'engel', look: { h: 22 }, as: 'engel.high', half: 5, way: 54, top: 36 },
    saman: { pic: 'saman', as: 'saman', half: 7, way: 50, top: 26 },
    su: { pic: 'havuz', as: 'havuz', half: 21, way: 64, top: 32 },
    flama: { pic: 'flama', look: { h: LOW }, as: 'flama', half: 13, y: -2 },
    tramp: { pic: 'trambolin', look: { low: 1 }, as: 'trambolin.low', half: 19, way: 60, top: 26 },
    bag: { half: 10 }
  };
  const SHAPE = {}; for (const k in KIND) if (KIND[k].as) SHAPE[k] = Touch.shape(KIND[k].as);
  const TOP = {}; for (const k in SHAPE) TOP[k] = Math.max(...SHAPE[k].hi);
  const DOWN = -3; // things stand a little nearer to us than the hooves

  /* What Karamel does while he is alone: [seconds after the throw, how far ahead]. D = how far, v = his speed.
     He never runs backwards. He does not wait for ever, either. The throw begins at the first touch, so
     the way is the same wherever on the mat that was. */
  const PACE = {
    uslu: () => [[0, 0], [0.35, 9], [0.8, 0]],
    kosar: (D, v) => { const R = D * 2.1 / v; return [[0, 0], [0.8, D], [1.15, D], [1.15 + R, 0], [1.55 + R, 0], [2.1 + R, D]]; },
    bakar: D => [[0, 0], [1.02, -D], [1.65, 0], [2.1, 0], [2.7, D * 0.8]],
    sabirsiz: D => [[0, 0], [0.62, 0], [1.15, D], [2.4, D]],
    gelgit: (D, v) => { const R = D * 1.75 / v; return [[0, 0], [0.6, D], [0.6 + R, 6], [1.2 + R, D], [2.4 + R, D]]; }
  };

  // [what, beat, more]
  const P = [
    { id: 'tek', from: 1, len: 3.4, hard: 1, things: [['engel', 2]] },
    { id: 'saman', from: 1, len: 3.4, hard: 1.1, things: [['saman', 2]] },
    { id: 'kese', from: 1, len: 3.6, hard: 1.3, weight: 1.3, things: [['bag', 2, { y: 72 }]] },
    { id: 'uslu', from: 1, need: 'trambolin', free: 1, len: 6.4, hard: 1.7, weight: 1.6, things: [['tramp', 2.2, { go: 'uslu' }], ['bag', 2.9, { y: 92, t: 0.45 }]] },
    { id: 'iki', from: 1, len: 6.2, hard: 1.9, things: [['engel', 2], ['saman', 4.8]] },
    { id: 'su', from: 2, need: 'su', free: 2, len: 4.4, hard: 2.4, weight: 1.4, things: [['su', 2.4]] },
    { id: 'cift', from: 2, len: 3.9, hard: 2.6, things: [['engel', 2.1], ['engel', 2.1, { dx: 16 }]] },
    { id: 'kosar', from: 2, need: 'trambolin', free: 2, len: 8.4, hard: 2.8, weight: 1.5, things: [['tramp', 2.2, { go: 'kosar' }], ['engel', 3.7, { alone: 1 }]] },
    { id: 'yuksek', from: 3, len: 3.9, hard: 3, things: [['yuksek', 2.1]] },
    { id: 'bakar', from: 3, need: 'trambolin', free: 3, len: 8, hard: 3.3, weight: 1.4, things: [['tramp', 2.2, { go: 'bakar' }], ['bag', 4, { y: 88, t: 1.1 }]] },
    { id: 'dort nala', from: 3, len: 7.8, hard: 3.6, things: [['engel', 2], ['engel', 4.1], ['engel', 6.2]] },
    { id: 'flama', from: 4, need: 'flama', free: 4, len: 4.3, hard: 4, weight: 1.6, things: [['engel', 2.1], ['flama', 2.1]] },
    { id: 'su engel', from: 4, need: 'su', free: 4, len: 6.6, hard: 4.4, things: [['su', 2.4], ['engel', 4.8]] },
    { id: 'sabirsiz', from: 4, need: 'trambolin', free: 5, len: 7, hard: 4.8, weight: 1.3, things: [['tramp', 2.2, { go: 'sabirsiz' }]] },
    { id: 'yuksek alcak', from: 5, len: 6.2, hard: 5, things: [['yuksek', 2.1], ['saman', 4.3]] },
    { id: 'flamali su', from: 5, need: 'flama', free: 6, len: 6.9, hard: 5.6, things: [['flama', 2.1], ['saman', 2.1], ['su', 4.7]] },
    { id: 'cift cift', from: 6, len: 6.6, hard: 6, things: [['engel', 2.1], ['engel', 2.1, { dx: 16 }], ['engel', 4.5], ['engel', 4.5, { dx: 16 }]] },
    { id: 'kosar cifte', from: 6, need: 'trambolin', free: 6, len: 10.6, hard: 6.2, weight: 1.3, things: [['tramp', 2.2, { go: 'kosar' }], ['engel', 3.7, { alone: 1 }], ['engel', 8.6]] },
    { id: 'gelgit', from: 7, need: 'trambolin', free: 7, len: 8.4, hard: 7, weight: 1.3, things: [['tramp', 2.2, { go: 'gelgit' }]] },
    { id: 'dortlu', from: 7, len: 10, hard: 7.2, things: [['engel', 2], ['saman', 4.05], ['engel', 6.1], ['saman', 8.15]] },
    { id: 'alcak yuksek', from: 7, need: 'flama', free: 7, len: 6.6, hard: 7.6, things: [['flama', 2.1], ['engel', 2.1], ['yuksek', 4.4]] },
    { id: 'su yuksek', from: 8, need: 'su', free: 8, len: 6.8, hard: 8.2, things: [['su', 2.4], ['yuksek', 4.8]] },
    { id: 'tramp tramp', from: 8, need: 'trambolin', free: 8, len: 14, hard: 8.6, weight: 1.2, things: [['tramp', 2.2, { go: 'bakar' }], ['tramp', 8, { go: 'sabirsiz' }]] },
    { id: 'final', from: 9, need: 'flama', free: 9, len: 8.6, hard: 9.5, things: [['engel', 2.1], ['engel', 2.1, { dx: 16 }], ['flama', 4.5], ['saman', 4.5], ['engel', 6.6], ['flama', 6.6]] }
  ];

  const speedOf = n => Math.min(112, 102 + 1.2 * (n - 1)); // faster, and the narrowest phone would show things too late
  const beatOf = n => 0.42 + 0.18 * Math.pow(Math.max(0, 10 - n) / 9, 1.6) - Math.max(0, Math.min(n, 14) - 10) * 0.006;

  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'horse', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), gait: -2 * STRIDE, pic: null, stay: null, fly: null, leap: null, care: -1, slide: 0, drop: 0, auto: false, things: [], next: 0, landed: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: n < 3 ? 3 : 0 };
    const beats = (goal / v - START) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[0] === 'tramp' ? 2 : d[2] && d[2].dx ? d[2].dx / v : 0) / beat)); // after a throw he needs time to come down
    for (const q of Hand.compose(P, lv, random, beats, 1.4 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      let tramp = 0;
      for (const d of q.phrase.things) {
        const more = d[2] || {}, far = more.go === 'bakar' ? Hand.mix(n, 62, 74) : more.go === 'sabirsiz' ? Hand.mix(n, 56, 72) : Hand.mix(n, 45, 54), D = far * random.range(0.95, 1.05);
        const o = { type: d[0], at: Math.round((q.at + d[1]) * beat * v + (more.dx || 0)), k: 0, half: KIND[d[0]].half, y: more.y || 0, go: more.go || '', pace: more.go ? PACE[more.go](D, v) : null, alone: !!more.alone, gone: false, passed: false, got: false, low: 99, mid: null, tied: !!more.dx || d[0] === 'flama', used: 0, seed: Math.floor(random() * 1000) };
        if (d[0] === 'tramp') { tramp = o.at; s.tricks++; } else if (more.alone) o.at = tramp + 86; // while he flies the horse jumps by himself
        if (d[0] === 'bag') { s.tricks++; if (tramp) o.at = Math.round(tramp - 47 + more.t * v); } else if (!o.tied && d[0] !== 'tramp' && !more.alone) s.tricks++;
        s.things.push(o);
      }
    }
    s.things.sort((a, b) => a.at - b.at);
    return s;
  };

  // ---- who stands where, and in which pose ------------------------------------
  const paceAt = (pace, t) => { // smooth way from point to point
    for (let i = 1; i < pace.length; i++) if (t <= pace[i][0]) { const a = pace[i - 1], b = pace[i], q = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (0.5 - 0.5 * Math.cos(Math.PI * q)); }
    return pace[pace.length - 1][1];
  };
  // where the horse is compared with Zıpır
  const horseAt = s => s.fly ? paceAt(s.things[s.fly.from].pace, s.fly.t) : s.slide;
  // how high his hooves are: with the rider, in a leap of his own (from a to b), or bouncing on the mat
  const hoof = s => {
    const p = s.leap, f = s.fly; if (!p && !f) return s.h.y;
    const x = s.x + horseAt(s);
    if (p) { if (x < p.m) return p.y + (MAT - p.y) * Math.min(1, (x - p.a) / 9); const q = Math.min(1, (x - p.m) / (p.b - p.m)); return (p.m > p.a ? MAT : p.y) * (1 - q) + p.top * 4 * q * (1 - q); }
    if (f.t < f.hops) { const k = Math.min(1, f.t / 0.08), on = MAT * Math.min(1, Math.max(0, (s.things[f.from].at + 44 - x) / 12)); return f.y0 * (1 - k) + on * k + (f.t < HOP.from ? 0 : 11 * Math.abs(Math.sin(Math.PI * (f.t - HOP.from) / HOP.each))); }
    return 0;
  };
  const LEAN = [0.72, 0.3, -0.3, -0.68]; // from which part of the first speed on the next picture of the leap comes
  const leapt = k => { let i = 0; while (i < 4 && k <= LEAN[i]) i++; return ['karamel.jump', i]; };
  const gallop = (s, x) => { const q = x - s.gait; return q < 2 * STRIDE ? ['karamel.land', q < STRIDE ? 0 : 1] : ['karamel.run', Math.floor(q / STRIDE) - 2]; }; // after a leap the hind legs come down last
  const legs = s => {
    const d = horseAt(s), f = s.fly, h = s.h;
    if (s.done && s.x >= s.done.x) return ['karamel.stand', Math.floor(s.t * 2)];
    if (s.leap && s.x + d >= s.leap.m) return leapt(1 - 2 * (s.x + d - s.leap.m) / (s.leap.b - s.leap.m));
    if (f) return f.t < f.hops && f.t > HOP.from ? leapt(Math.cos(Math.PI * (((f.t - HOP.from) / HOP.each) % 1)) * 0.6) : gallop(s, s.x + d);
    return s.stay || (h.air ? leapt(h.vy / HEAVY.v0) : gallop(s, s.x + d));
  };
  /* The pictures that count: [horse, Zıpır], each {name, frame, x, y}, x and y whole pixels in the world, y up.
     Only from the state: the same for the rules, for the bots and for draw(). */
  const pose = s => {
    const x = Math.floor(s.x), d = horseAt(s), hy = hoof(s), H = Math.round(hy), a = legs(s), h = s.h, f = s.fly, there = s.done && s.x >= s.done.x;
    const horse = { name: a[0], frame: a[1], x: x + Math.round(d), y: H - 1 };
    let b, y = BACK + H;
    if (f) { b = f.open ? ['zipir.semsiye', Math.floor(s.t * 5)] : f.t < 0.08 ? ['zipir.up', 0] : f.vy > 60 ? ['zipir.flip', Math.floor((f.t - 0.08) * 22)] : ['zipir.down', 0]; y = BACK + Math.round(f.y); }
    else if (there) b = ['zipir.cheer', Math.floor(s.t * 6)];
    else {
      const up = h.air && h.airTime > 0.05, top = up && !s.leap && h.vy < 30 && h.vy > -150;
      const beside = Math.abs(s.slide) > 12; // caught beside the saddle: he turns over into it, nobody sits on air
      y += Math.round(s.drop * Math.max(0, 1 - s.landed / 0.12)); // from where he was in the air, not in one jump
      if (beside) y += Math.round(Math.min(8, (Math.abs(s.slide) - 12) * 0.5));
      b = beside ? ['zipir.flip', Math.floor(s.landed * 26)] : s.landed < 0.09 || (up && !top) ? ['zipir.crouch', 0] : top ? ['zipir.mid', 0] : ['zipir.at', Math.floor((s.x + d - s.gait) / STRIDE)];
      y += (beside ? 0 : top ? 2 : s.landed < 0.08 ? -1 : 0) + climb(horse, s.slide);
    }
    return [horse, { name: b[0], frame: b[1], x, y }];
  };
  // he got hold of the neck or the head: there he sits higher and slides down into the saddle
  const climb = (horse, slide) => { if (Math.abs(slide) < 3) return 0; const q = Touch.shape(horse.name, horse.frame), c = -Math.round(slide) - q.x, top = i => { let m = 0; for (let k = i - 2; k <= i + 2; k++) if (q.hi[k] !== undefined) m = Math.max(m, q.hi[k]); return m; }; return Math.min(15, Math.max(0, top(c) - top(-q.x))); };
  const shapeOf = q => Touch.shape(q.name, q.frame);
  const place = o => ({ name: KIND[o.type].pic, look: KIND[o.type].look, x: o.at, y: KIND[o.type].y || DOWN });
  const bagY = (s, o) => o.y - Math.round(Math.sin(s.t * 2.2 + o.seed)); // bags bob a little
  const rider = s => s.fly ? s.fly.y : hoof(s); // height above the back at rest

  // ---- rules --------------------------------------------------------------------
  // Who runs into something stops there, Karamel too, and only Zıpır goes on. Who comes down on it stumbles over it.
  const stops = d => d.thing >= 0 ? d.how === 'late' && d.by !== 'flama' : d.d < -20;
  // braking he stretches his legs far ahead: so he stands where his hooves just touch the thing, not in the middle of it
  const haltAt = (x, o) => { const b = Touch.shape('karamel.brake'), to = x - 24; while (x > to && Touch.area(b, x, -1, SHAPE[o.type], o.at, DOWN, 9) >= 9) x--; return x; };
  const fall = (s, o, by, how) => {
    const p = pose(s), joke = (s.falls++ + (o ? o.seed : 0)) % 3;
    const d = s.dead = { by, how, t: 0, y: rider(s) + BACK, h: hoof(s), d: horseAt(s), pose: p, halt: p[0].x, thing: s.things.indexOf(o), joke: joke || (o && how === 'late') || !o ? joke : 2 }; // like a towel over it: only who runs into it
    if (o && stops(d)) d.halt = haltAt(p[0].x, o);
    s.h.y = s.dead.h;
    if (by === 'su') s.events.push({ name: 'splash', x: o.at, y: 6 });
    s.events.push({ name: 'fall', by, how, x: s.x, y: Math.max(6, rider(s) + BACK), says: by === 'engel' && how === 'late' && s.dead.joke === 0 ? 'Havlu gibi asıldın, yakıştı.' : '' });
  };
  /* Karamel jumps by himself, over everything that is so close together that one leap has to carry over it.
     Called while he is alone, and until he is over it when Zıpır comes back in the middle of a leap. */
  const start = (s, x, i, b, top, y, m) => {
    for (; i < s.things.length; i++) { const o = s.things[i], K = KIND[o.type]; if (!K.top || o.gone || o.at < x) continue; if (o.at - K.way > b) break; if (o.type === 'tramp' && !s.fly) break; b = Math.max(b, o.at + K.way); top = Math.max(top, K.top); }
    s.leap = { a: x, m: m || x, b, top, y }; // until m he is still on the mat
  };
  const alone = (s, x) => {
    if (s.leap) { if (x < s.leap.b) return; s.leap = null; s.gait = x; s.care = -1; if (!s.fly) { Hand.land(s.h, 0); s.landed = 0; s.events.push({ name: 'land', x, y: 0 }); } }
    if (s.fly && s.fly.t < s.fly.hops) return;
    for (let i = s.next; i < s.things.length; i++) { const o = s.things[i], K = KIND[o.type]; if (!K.top || o.gone || o.passed || o.at < x || (o.type === 'tramp' && !s.fly)) continue; if (o.at - x <= K.way) start(s, x, i, x + 40, 0, 0); return; }
  };

  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt; if (s.landed > 0.12) s.drop = 0;
    const h = s.h;
    if (s.dead) {
      const d = s.dead; d.t += dt; s.x += s.speed * (d.by === 'sirt' ? 0.7 : 0.25) * Math.exp(-d.t * 6) * dt;
      if (h.y > 0) { h.vy = Math.min(h.vy, 0) - 760 * dt; h.y = Math.max(0, h.y + h.vy * dt); }
      return;
    }
    if (s.done) {
      s.done.t += dt; s.slide *= 1 - 6 * dt; s.x = Math.min(s.done.x, s.x + s.speed * 0.6 * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, REST); if (h.y <= DECK.up && h.vy <= 0) { Hand.land(h, DECK.up); s.landed = 0; s.gait = s.x; } }
      return;
    }
    if (s.fly) { // alone in the air
      s.x += s.speed * dt;
      const f = s.fly; f.t += dt; const open = input.held && f.t > FLY.open; if (open && !f.open) s.events.push({ name: 'float', x: s.x, y: f.y + BACK }); f.open = open; if (open) f.long += dt;
      f.vy = Math.max(-Hand.J.floor, f.vy - (f.vy > 0 && input.held ? FLY.held : FLY.free) * dt); if (open && f.vy < -FLY.sink) f.vy = Math.min(-FLY.sink, f.vy + 2600 * dt);
      f.y += f.vy * dt;
      if (f.hops && f.t >= f.hops && f.t - dt < f.hops) start(s, s.x + horseAt(s), s.next, Math.max(s.x + horseAt(s) + 60, s.things[f.from].at + 52), 18, hoof(s)); // off the mat
      const d = horseAt(s); alone(s, s.x + d);
      if (f.vy < 0) catching(s, f, d);
      if (s.dead) return;
    } else {
      s.pic = legs(s);
      // who holds on beside the saddle pulls himself onto it: he moves, not the horse
      const pull = s.slide ? Math.max(-0.9 * s.speed, Math.min(2 * s.speed, s.slide * 7)) * dt : 0; s.slide = Math.abs(s.slide - pull) < 0.3 ? 0 : s.slide - pull; s.x += s.speed * dt + pull;
      if (s.care >= 0 && (h.air && !s.leap)) s.care = -1;
      if (s.leap || s.care >= 0) alone(s, s.x + s.slide);
      if (s.leap) { h.air = true; h.y = hoof(s); h.vy = 0; h.airTime += dt; if (input.down) h.buffer = HEAVY.buffer; else if (h.buffer > 0) h.buffer -= dt; }
      else {
        if (Hand.move(h, input, dt, JUMP) === 'jump') s.events.push({ name: 'jump', x: s.x, y: 0 });
        if (h.air && h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; s.gait = s.x + s.slide; s.events.push({ name: 'land', x: s.x, y: 0 }); }
      }
      if (s.x >= s.goal) { s.leap = null; Hand.arrive(s, h, DECK); return; }
    }
    meet(s);
  };

  // he comes down: whatever he touches of Karamel holds him, even the tail (no outline has it, it hurts nobody)
  const TAIL = Touch.block(-33, -23, 13, 28);
  const catching = (s, f, d) => {
    const y = hoof(s); if (f.y > y + 24) return; let ok = s.auto && f.y <= y;
    if (!ok && Math.abs(d) < 60) { const [a, b] = pose(s); const w = shapeOf(b), r = f.y <= y ? ARM : 1; ok = Touch.close(w, b.x, b.y, shapeOf(a), a.x, a.y, r) || Touch.close(w, b.x, b.y, TAIL, a.x, a.y, r); }
    if (ok) {
      const o = s.things[f.from], far = d > 25 || d < -28; o.used = 2; if (s.hint && o.go !== 'uslu') s.hint--;
      s.slide = s.auto ? 0 : d; s.drop = f.y - y; s.fly = null; s.pic = null; s.landed = 0; Hand.land(s.h, 0);
      if (!s.leap && y > 1) s.leap = { a: s.x + d, m: s.x + d, b: s.x + d + 30, y, top: 0 }; // he was just bouncing
      if (s.leap) { s.h.y = y; s.h.air = true; }
      else { let i = s.next; while (i < s.things.length && (!KIND[s.things[i].type].top || s.things[i].gone || s.things[i].at < s.x + d)) i++; if (i < s.things.length && s.things[i].type !== 'tramp' && s.things[i].at - s.x - d < 50 + 0.3 * s.speed) s.care = i; } // too late to ask Zıpır: Karamel has seen it himself
      s.events.push({ name: 'land', x: s.x, y: BACK });
      if (far && o.go !== 'uslu') s.events.push({ name: 'near', what: 'sirt', x: s.x, y: BACK + 10, margin: 4 });
      else s.events.push({ name: Math.abs(d) <= 5 ? 'perfect' : 'pass', text: 'Tam eyere!', what: 'sirt', can: true, x: s.x, y: BACK + 10 });
    } else if (f.y < y - 13 && f.y < 0) fall(s, null, 'sirt', f.t < back(s.things[f.from]) ? 'early' : 'late');
  };
  const back = o => o.go === 'kosar' ? o.pace[3][0] : o.go === 'bakar' || o.go === 'gelgit' ? o.pace[2][0] : o.go === 'sabirsiz' ? 0 : 0.5; // who comes down before this was too early

  const toss = (s, o, i, x) => {
    const h = s.h, y = hoof(s); o.used = 1; o.passed = true;
    s.fly = { t: 0, y, y0: y, vy: Math.sqrt(FLY.v * FLY.v - 2 * FLY.free * Math.min(y, 30)), from: i, open: false, long: 0, hops: o.go === 'bakar' ? HOP.until : 0 }; // from wherever he is: as high as always
    Hand.land(h, 0); s.slide = s.drop = 0; h.buffer = 0; s.care = -1; s.leap = null; s.gait = y > 2 ? x : x - 4 * STRIDE; // front hooves first
    if (!s.fly.hops) { const m = Math.max(x, o.at - 2); start(s, x, i + 1, Math.max(m + 60, o.at + 54), 18, y, m); } // two strides on the mat, then it throws Karamel, too, a little
    s.events.push({ name: 'bounce', go: o.go, x: Math.max(x - 14, Math.min(x + 24, o.at)), y: 8 });
  };

  // Outlines are columns: between raised hands and feet they are full, the picture is not. So the bag has to come 4 pixels further in, it is on its way there anyhow
  const takes = (q, x, y) => { const a = shapeOf(q); return Touch.bag(a, q.x - 4, q.y, x, y) && Touch.bag(a, q.x + 4, q.y, x, y); };
  // everything that stands on the way
  const meet = (s, again) => {
    if (!again) s.stay = null;
    const x = Math.floor(s.x), d = horseAt(s), hx = x + Math.round(d), h = s.h; let p = null;
    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], gap = o.at - hx;
      if (gap > 60 && o.at - x > 60) { if (gap > 140) break; continue; }
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      if (o.type === 'bag') {
        const g = o.at - x; if (g > 34 && gap > 46) continue;
        p = p || pose(s); if (p.some(q => takes(q, o.at, bagY(s, o)))) { o.passed = true; o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); } else if (g < -34 && gap < -36) o.passed = true;
        continue;
      }
      const near = gap < SIDE.ahead + o.half && gap > -SIDE.behind - o.half, K = SHAPE[o.type];
      if (o.type === 'flama') {
        if (near) { p = p || pose(s); const y = KIND.flama.y; if (p.some(q => Touch.hits(shapeOf(q), q.x, q.y, K, o.at, y))) return fall(s, o, 'flama', 'high'); } else if (gap < 0) o.passed = true;
        continue;
      }
      if (o.type === 'tramp') {
        if (gap < -SIDE.behind - o.half - NEAR) o.passed = true; // jumped over it
        else if (!s.fly && gap < SIDE.ahead + o.half + NEAR) { p = p || pose(s); if (Touch.close(shapeOf(p[0]), p[0].x, p[0].y, K, o.at, DOWN, NEAR)) { toss(s, o, i, s.x + d); p = null; } }
        continue;
      }
      if (s.fly || s.leap) { if (gap < -SIDE.behind - o.half) { o.passed = true; s.events.push({ name: 'alone', x: o.at, y: 0 }); } continue; } // Karamel manages
      if (near) {
        if (gap <= 4 && o.mid === null) o.mid = h.air ? Math.abs(h.vy) : 999;
        if (h.y > TOP[o.type] + 4) continue; // far above it, no need to look closely
        p = p || pose(s); const a = shapeOf(p[0]);
        if (Touch.hits(a, p[0].x, p[0].y, K, o.at, DOWN)) {
          // only his way may bring him against it, not the next picture: he keeps his legs as they were for these few pixels
          if (!s.stay && s.pic && (s.pic[0] !== p[0].name || s.pic[1] !== p[0].frame) && !Touch.hits(Touch.shape(s.pic[0], s.pic[1]), p[0].x, p[0].y, K, o.at, DOWN)) { s.stay = s.pic; return meet(s, true); }
          return fall(s, o, o.type === 'su' ? 'su' : 'engel', (h.air && h.vy < 0) || (!h.air && gap < 0) ? 'early' : 'late');
        }
        o.low = Math.min(o.low, Touch.air(a, p[0].x, p[0].y, K, o.at, DOWN))
      } else if (gap < 0) {
        o.passed = true; const fine = o.mid !== null && o.mid < 29;
        s.events.push({ name: fine ? 'perfect' : o.low < 1 ? 'near' : 'pass', text: 'Tam üstünden!', what: o.type, can: !o.tied, x: s.x, y: h.y + 16, margin: o.low });
      }
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.fly = null; s.leap = null; s.care = -1; s.gait = x - 2 * STRIDE; s.pic = s.stay = null; s.slide = s.drop = 0; s.dead = null; s.next = 0; s.landed = 9;
    let start = x;
    for (const o of s.things) { if (!o.tied) start = o.at; o.passed = o.at < x || (o.type === 'bag' && o.got); o.gone = start < x + 1.4 * s.speed; o.low = 99; o.mid = null; o.used = 0; }
  };
  const clone = (s, reach) => { reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.fly = s.fly && { ...s.fly }; c.leap = s.leap && { ...s.leap }; c.events = []; c.things = s.things.map(o => (o.at < s.x - 260 || o.at - s.x > reach) ? o : { ...o }); return c; };
  const ready = s => s.fly ? s.fly.t > 0.02 : !s.h.air;
  const key = s => s.fly ? 'f' + s.fly.from + ',' + Math.round(s.fly.y / 3) + ',' + Math.round(s.fly.vy / 16) + (s.fly.open ? 'o' : '') : Math.round(s.h.y) + ',' + Math.round(s.h.vy / 8) + (s.h.hold ? 'h' : '') + (s.h.air ? 'a' : '') + (s.leap ? 'l' : '') + (s.stay ? 's' : '') + (s.x - s.gait < 2 * STRIDE ? 'n' : '') + Math.round((s.x - s.gait) / 6) % 13;
  // a bag soon, or the platform
  const tempts = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (o.gone || o.passed || o.type === 'flama') continue; return o.type === 'bag' && o.at - s.x < s.speed * 0.9 && (i === 0 || s.things[i - 1].type !== 'tramp' || s.things[i - 1].passed); } return s.goal - s.x < s.speed * 0.9; };
  /* In the air: for how long does the umbrella have to be open? Tries all lengths
     with the real rules and takes the middle of the longest good stretch. */
  const glide = (s, skill) => {
    const wait = Math.max(0, Math.round(((skill && skill.react) || 0.12) / Hand.DT)), good = []; let run = null, best = null;
    for (let hold = 0; hold <= 252; hold += 6) {
      const c = clone(s, 360); let i = 0, bag = 0, d = 99;
      for (; c.fly && !c.dead && i < 340; i++) { const k = i - wait; d = horseAt(c); step(c, Hand.DT, { down: k === 0 && hold > 0, up: k === hold, held: hold > 0 && k >= 0 && k < hold }); for (const e of c.events) if (e.name === 'bag') bag++; c.events.length = 0; }
      const ok = !c.dead && !c.fly, v = ok ? 1 + (skill && skill.greed ? skill.greed * ((Math.abs(d) < 5 ? 0.8 : 0) + bag) : 0) : 0;
      if (v && run && run.v === v) run.b = hold; else run = v ? { a: hold, b: hold, v } : null;
      if (run) { good.push(run); const w = r => Math.min(40, r.b - r.a + 6) * r.v; if (!best || w(run) > w(best)) best = run; }
    }
    if (!best) return { in: 0, hold: 0.5, room: 0, lost: true };
    if (best.a === 0) return null;
    const mid = Math.min(best.a + 24, (best.a + best.b) / 2); // not later than needed
    return { in: wait * Hand.DT, hold: mid * Hand.DT, room: (best.b - best.a + 6) * Hand.DT, glide: true };
  };
  const bot = (s, skill) => {
    if (s.fly) return s.fly.t < 0.02 || s.fly.asked ? null : (s.fly.asked = true, glide(s, skill));
    const c = clone(s); c.auto = true; return Hand.plan(api, c, skill); // the landing after a throw is planned when he flies
  };

  // ---- picture ---------------------------------------------------------------
  const layout = view => { if (view.upright) view.hero = Math.max(33, Math.round(view.W * 0.18)); };
  // Karamel stays behind: the picture leans back, so that one always sees where he is
  const lean = (s, view) => Math.max(0, Math.min(66, 24 - view.hero - (s.dead ? s.dead.d * (s.dead.d < -20 ? 1 : Math.max(0, 1 - s.dead.t * 3)) : horseAt(s))));
  const draw = (s, view) => {
    const S = root.Sprites, C = root.Pixels.PAL, g = view.g, gy = view.ground, f8 = Math.floor(view.t * 9);
    const e = s.dead || (s.done && s.x >= s.done.x) ? 0 : s.speed * view.ahead, X = view.hero + Math.round(lean(s, view)), ox = X - Math.floor(s.x + e), sx = w => Math.floor(w) + ox;
    const plat = sx(s.goal + 6); if (plat < view.W + 20) { S.draw(g, 'kursu', 0, plat, gy + 2); S.draw(g, 'bayrak', f8, plat + 52, gy - 11); }
    for (let i = 0; i < s.things.length; i++) {
      const o = s.things[i]; if (o.gone) continue; const px = sx(o.at); if (px < -40) continue; if (px > view.W + 40) { if (o.at - s.x > view.W * 2) break; continue; }
      if (o.type === 'bag') { if (!o.got) { const y = gy - bagY(s, o); S.draw(g, 'balon', 0, px, y - 7, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, px, y); } continue; }
      const q = place(o); let f = 0;
      let look = q.look; if (o.type === 'tramp') { f = o.used ? mat(s) : 0; if (f) look = { ...look, at: under(s, o) }; if (!o.used) { g.fillStyle = C.y; const b = (f8 >> 1) % 3; for (let k = 0; k < 3; k++) { g.fillRect(px - k, gy - 22 - b + k, 1 + 2 * k, 1); g.fillRect(px - k, gy - 17 - b + k, 1 + 2 * k, 1); } } }
      if (o.type === 'su') f = f8 >> 1; if (o.type === 'flama') f = Math.floor(view.t * 6);
      const hit = s.dead && s.dead.thing === i ? s.dead.t : 0; // it gives way under the blow: tips over, or is pushed and shakes
      if (hit && broken(s, q.name)) S.draw(g, q.name + '.yikik', Math.min(3, Math.floor(hit * 26)), px, gy - q.y, { look });
      else S.draw(g, q.name, f, px + (hit && (q.name === 'engel' || q.name === 'saman') ? JOLT[Math.min(JOLT.length - 1, Math.floor(hit * 60))] : 0), gy - q.y, look ? { look } : undefined);
    }
    if (s.dead) down(s, view, S, g, C, X, gy, sx); else pair(s, view, S, g, C, X, gy);
  };
  // the mat goes down under the hooves and swings back
  const mat = s => { const f = s.fly, x = s.x + horseAt(s); if (!f) return 0; if (f.t < f.hops && f.t > HOP.from) { const q = (f.t - HOP.from) % HOP.each; return q < 0.07 || q > HOP.each - 0.05 ? 1 : q < 0.16 ? 2 : 0; } if (f.t < f.hops || (s.leap && x < s.leap.m)) return Math.floor((x - s.gait) / STRIDE) % 2 ? 2 : 1; return s.leap && x - s.leap.m < 9 ? 1 : s.leap && x - s.leap.m < 24 ? 2 : 0; };
  const under = (s, o) => { const x = s.x + horseAt(s) - o.at; return Math.max(-12, Math.min(12, Math.round((x < -4 ? x + 18 : x - 12) / 3) * 3)); }; // first the front hooves stand on it, then the hind ones
  const JOLT = [2, 3, 4, 4, 3, 1, 1, 2, 3, 3, 2];
  const pair = (s, view, S, g, C, X, gy) => {
    const Z = S.look('zipir', view.costume), K = S.look('karamel', view.costume), x = Math.floor(s.x), [a, b] = pose(s), HX = X + a.x - x;
    const w = Math.max(8, 20 - Math.round(hoof(s) / 5)); g.fillStyle = C.S; g.fillRect(HX - w, gy + 1, w * 2, 2);
    if (s.fly) { g.fillStyle = C.B; g.fillRect(X - 5, gy + 1, 10, 1); } // where he would come down
    if (!s.done && !view.calm) for (let i = 0; i < 4; i++) { const q = ((i * 53 + Math.floor(s.x * 1.6)) % (view.W + 60)); g.fillStyle = C[i % 2 ? 'C' : 's']; g.fillRect(view.W - q, gy - 8 - i * 13, 9 + i * 2, 1); } // wind
    if (view.blink) return;
    S.draw(g, a.name, a.frame, HX, gy - a.y, { look: K }); S.draw(g, b.name, b.frame, X, gy - b.y, { look: Z });
    for (const q of words(s, view)) root.Pixels.text(g, q[0], q[1], q[2], { color: 'Y', align: 0, edge: 'k' });
  };
  // the first throws: says what the finger can do. [text, x, y] in units of the screen, for both pictures
  const NONE = [], words = (s, view) => {
    if (!s.fly || !s.hint || s.done || s.dead || view.blink) return NONE;
    const f = s.fly, d = horseAt(s), away = d > 28 || d < -34, word = !f.open && (away || f.t < 0.4) && s.things[f.from].go !== 'uslu' ? 'Basılı tut!' : f.open && !away && f.t > 0.9 ? 'Şimdi bırak!' : '';
    return word ? [[word, Math.max(view.hero + Math.round(lean(s, view)), 34), Math.max((view.top || 0) + 44, view.ground - pose(s)[1].y - 58)]] : NONE;
  };
  /* For the 3D picture (uc/acts/horse.js), which moves smoothly between two pictures: where between them is Karamel? Only reads.
     o.kind: 1 gallop, o.q strides since the last landing; 2 leap, o.k its speed as in LEAN; 0 neither */
  const flow = (s, o) => {
    const x = s.x + horseAt(s), f = s.fly; o.kind = 0; if (s.dead || (s.done && s.x >= s.done.x)) return o;
    if (s.leap && x >= s.leap.m) { o.kind = 2; o.k = 1 - 2 * (x - s.leap.m) / (s.leap.b - s.leap.m); } else if (f && f.t < f.hops && f.t > HOP.from) { o.kind = 2; o.k = Math.cos(Math.PI * (((f.t - HOP.from) / HOP.each) % 1)) * 0.6; }
    else if (!f && s.stay) return o; else if (!f && s.h.air) { o.kind = 2; o.k = s.h.vy / HEAVY.v0; } else { o.kind = 1; o.q = (x - s.gait) / STRIDE; } return o;
  };
  // The fall
  const broken = (s, name) => (name === 'engel' && s.dead.joke !== 0) || (name === 'saman' && s.dead.how === 'early');
  const CHIPS = { engel: ['w', 'r', 'C'], yuksek: ['w', 'u', 'C'], saman: ['y', 'Y', 's'] };
  const down = (s, view, S, g, C, X, gy, sx) => {
    const Z = S.look('zipir', view.costume), K = S.look('karamel', view.costume), d = s.dead, t = d.t, f = Math.floor(t * 12), o = d.thing >= 0 ? s.things[d.thing] : null, a = d.pose[0], x0 = sx(d.pose[1].x), y0 = d.pose[1].y, H = Math.round(Math.max(s.h.y, s.things.some(q => q.type === 'tramp' && !q.gone && Math.abs(q.at - a.x) < 36) ? MAT : 0));
    if (!t) { S.draw(g, a.name, a.frame, sx(a.x), gy - a.y, { look: K }); S.draw(g, d.pose[1].name, d.pose[1].frame, x0, gy - y0, { look: Z }); return; } // that is how it happened
    if (o && CHIPS[o.type] && !view.calm) for (let i = 0; i < 9; i++) { const vx = (i * 29 % 11 - 3) * 11, v0 = 60 + (i * 37) % 70, h = 8 + v0 * t - 230 * t * t; if (h > 0) { g.fillStyle = C[CHIPS[o.type][i % 3]]; g.fillRect(Math.round(sx(o.at) + vx * t), Math.round(gy - h), i % 3 ? 1 : 2, 1); } }
    // Karamel
    if (d.joke === 1 && !stops(d) && o && d.by === 'engel') { // Zıpır has the tail in his hands and flies behind
      const hx = sx(a.x) + 60 * t + 150 * t * t; S.draw(g, 'karamel.run', Math.floor((a.x + 90 * t + 150 * t * t) / STRIDE), hx, gy - H + 1, { look: K }); const q = Math.min(1, t / 0.12); S.draw(g, 'zipir.kuyruk', f >> 1, x0 + (hx - 26 - x0) * q, gy - y0 + (y0 - 17 - H) * q + (f & 1), { look: Z }); return;
    }
    if (stops(d)) S.draw(g, t < 0.42 ? 'karamel.brake' : 'karamel.look', f >> 1, sx(d.halt + (a.x - d.halt) * 0.4 * Math.max(0, 1 - t / 0.06)), gy - H + 1, { look: K });
    else { const away = Math.min(58, 60 * t + 420 * t * t); S.draw(g, t > 0.3 ? 'karamel.look' : 'karamel.run', Math.floor((a.x + away) / STRIDE), sx(a.x) + away, gy - H + 1, { look: K }); }
    // Zıpır: a bow from the saddle to where he ends up
    const fly = (px, py, T, up) => { const q = Math.min(1, t / T); if (q < 1) S.draw(g, 'zipir.tumble', f, x0 + (px - x0) * q, gy - (y0 + (py - y0) * q + up * 4 * q * (1 - q)), { look: Z }); return q >= 1; };
    if (d.by === 'su') { // sits in the pool
      const px = sx(o.at) - 2; if (fly(px, 6, 0.24, 14)) S.draw(g, 'zipir.sit', f >> 1, px, gy - 5, { look: Z });
      if (t > 0.18) { g.fillStyle = C.U; for (let i = 0; i < 9; i++) { const b = t - 0.18, vx = (i - 4) * 13, v0 = 70 + (i * 37) % 40; g.fillRect(Math.round(px + vx * b), Math.round(gy - 6 - v0 * b + 260 * b * b), 2, 2); } }
      return;
    }
    if (d.by === 'flama') { if (!fly(sx(o.at), LOW - 20, 0.07, 0)) return; S.draw(g, 'zipir.hang', 1 + (f >> 1 & 1), sx(o.at), gy - LOW + 14, { look: Z }); g.fillStyle = C.y; g.fillRect(sx(o.at) - 6, gy - LOW - 12, 5, 5); return; } // hangs in the pennants
    if (o) {
      const px = sx(o.at), top = o.type === 'yuksek' ? 19 : o.type === 'saman' ? 8 : 12;
      if (d.joke === 0) { if (fly(px, top, 0.2, 10)) S.draw(g, 'zipir.havlu', f >> 2, px, gy - top, { look: Z }); } // over it like a towel
      else { const far = px + (d.joke === 1 ? 26 : 30), T = 0.26; if (fly(far, 0, T, 16)) S.draw(g, d.joke === 1 ? 'zipir.slide' : 'zipir.stuck', f >> 1, far + (d.joke === 1 ? Math.min(12, 60 * (t - T)) : 0), gy + 2, { look: Z }); }
      return;
    }
    const T = Math.sqrt(Math.max(0, d.y) / 420), y = gy - Math.max(0, d.y - 420 * t * t); // beside the horse
    if (t < T) S.draw(g, 'zipir.tumble', f, x0, y, { look: Z }); else S.draw(g, d.joke === 0 ? 'zipir.stuck' : 'zipir.slide', f >> 1, x0 + (d.joke ? Math.min(14, 60 * (t - T)) : 0), gy + 2, { look: Z });
  };

  const api = {
    words, flow, hoof, mat, broken, KIND, LEAN, lean, id: 'horse', share: 0.52, name: 'At', metre: METRE, tune: 'at', layout, make, step, draw, bot, resume, clone, ready, key, tempts, where: o => o.at, horseAt, pose, place, head: s => rider(s) + BACK + 26, holds: [0.1, 0.2, 0.32, 0.6], phrases: P,
    tip: 'Dokun, Karamel atlasın. Havadayken basılı tut, süzül.',
    says: {
      engel: ['Engel sana değil, ata göreydi.', 'Karamel geçti. Sen niye kaldın?', 'O engel sabahtan beri orada.', 'Karamel düştüğünü akşam öğrenecek.'],
      su: ['Havuz çocuklarındı.', 'Mayonu getirseydin.', 'Ördek senden iyi yüzüyor.'],
      flama: ['Flamaları yeni asmıştık.', 'Kısa dokun demiştik.', 'Süs oldun, sağ ol.'],
      sirt: ['At oradaydı. Az önce.', 'Karamel seni beklemez.', 'Şemsiye neye yarıyor sanıyorsun?', 'Eyer dar, yer geniş.', 'Yere de iyi indin aslında.']
    },
    cap: { early: 'Ben olsam beklerdim.', late: 'Ben olsam atlardım.', sirt: 'Ben olsam şemsiyeyi açardım.', flama: 'Ben olsam alttan geçerdim.' }
  };
  root.Acts.horse = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

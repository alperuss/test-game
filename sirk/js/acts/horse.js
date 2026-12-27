/* Act 4, "At": Karamel gallops, Zıpır stands on his back. The fastest act.
   - Barriers, hay, pool and pennants stand still: here the speed is the trick.
     A touch makes both jump.
   - A trampoline throws Zıpır up, Karamel runs on at his own pace: ahead, or
     behind because there was something to look at. Finger down = the umbrella
     opens and he floats, finger up = he drops. He has to come down on the saddle.
   - Jumping over a trampoline is allowed too, it only brings nothing.
   y = 0 is the ground, the back of the horse is BACK above his hooves. */
(function (root) {
  'use strict';
  const Hand = root.Hand;
  const METRE = 32, BACK = 25, SEAT = 17, LEGS = 4;
  const FLY = { v: 290, free: 760, held: 560, sink: 46, open: 0.1 }; // 0.76 s without, about 2.1 s with the umbrella
  const LOW = 90; // lower edge of the pennants
  const DECK = { up: 12, mid: 36, far: 56 }, REST = 1;
  const KIND = { // half = half of what hurts, tall = height that has to be reached: when it goes wrong, hooves and wood touch in the picture
    engel: { half: 6, tall: 12 }, saman: { half: 8, tall: 5 }, yuksek: { half: 6, tall: 21 }, su: { half: 22, tall: 2 }, flama: { half: 5, tall: 0 }
  };
  /* What Karamel does while he is alone: [seconds after the throw, how far ahead].
     B = moment when he is back under Zıpır. He does not wait there for ever. */
  const PACE = {
    uslu: () => [[0, 0], [0.35, 9], [0.8, 0]],
    kosar: (B, D) => [[0, 0], [B * 0.42, D], [B, 0], [B + 0.4, 0], [B + 0.85, D * 0.9]],
    bakar: (B, D) => [[0, 0], [B * 0.42, -D], [B, 0], [B + 0.4, 0], [B + 0.85, D * 0.9]],
    sabirsiz: (B, D) => [[0, 0], [0.72, 0], [1.2, D], [2.3, D]],
    gelgit: (B, D) => [[0, 0], [B * 0.45, D], [B * 1.55, -D * 0.9], [B * 2.1, 0]]
  };

  // [what, beat, more]
  const P = [
    { id: 'tek', from: 1, len: 3.4, hard: 1, things: [['engel', 2]] },
    { id: 'saman', from: 1, len: 3.4, hard: 1.1, things: [['saman', 2]] },
    { id: 'kese', from: 1, len: 3.6, hard: 1.3, weight: 1.3, things: [['bag', 2, { y: 66 }]] },
    { id: 'uslu', from: 1, need: 'trambolin', free: 1, len: 5.2, hard: 1.7, weight: 1.6, things: [['tramp', 2, { go: 'uslu' }], ['bag', 2.9, { y: 92 }]] },
    { id: 'iki', from: 1, len: 5.8, hard: 1.9, things: [['engel', 2], ['saman', 4.5]] },
    { id: 'su', from: 2, need: 'su', free: 2, len: 4.4, hard: 2.4, weight: 1.4, things: [['su', 2.4]] },
    { id: 'cift', from: 2, len: 3.9, hard: 2.6, things: [['engel', 2], ['engel', 2, { dx: 24 }]] },
    { id: 'kosar', from: 2, need: 'trambolin', free: 2, len: 6.4, hard: 2.8, weight: 1.5, things: [['tramp', 2, { go: 'kosar' }], ['engel', 3.7, { alone: 1 }]] },
    { id: 'yuksek', from: 3, len: 3.9, hard: 3, things: [['yuksek', 2]] },
    { id: 'bakar', from: 3, need: 'trambolin', free: 3, len: 6.2, hard: 3.3, weight: 1.4, things: [['tramp', 2, { go: 'bakar' }], ['bag', 4, { y: 88 }]] },
    { id: 'dort nala', from: 3, len: 7.4, hard: 3.6, things: [['engel', 2], ['engel', 3.7], ['engel', 5.4]] },
    { id: 'flama', from: 4, need: 'flama', free: 4, len: 4.2, hard: 4, weight: 1.6, things: [['engel', 2], ['flama', 2]] },
    { id: 'su engel', from: 4, need: 'su', free: 4, len: 6.8, hard: 4.4, things: [['su', 2.4], ['engel', 5]] },
    { id: 'sabirsiz', from: 4, need: 'trambolin', free: 5, len: 6.4, hard: 4.8, weight: 1.3, things: [['tramp', 2, { go: 'sabirsiz' }]] },
    { id: 'yuksek alcak', from: 5, len: 6.8, hard: 5, things: [['yuksek', 2], ['saman', 4.4]] },
    { id: 'flamali su', from: 5, need: 'flama', free: 6, len: 6.8, hard: 5.6, things: [['flama', 2], ['saman', 2], ['su', 4.9]] },
    { id: 'cift cift', from: 6, len: 6.6, hard: 6, things: [['engel', 2], ['engel', 2, { dx: 24 }], ['engel', 4.5], ['engel', 4.5, { dx: 24 }]] },
    { id: 'kosar cifte', from: 6, need: 'trambolin', free: 6, len: 8.4, hard: 6.2, weight: 1.3, things: [['tramp', 2, { go: 'kosar' }], ['engel', 3.7, { alone: 1 }], ['engel', 6.9]] },
    { id: 'gelgit', from: 7, need: 'trambolin', free: 7, len: 7, hard: 7, weight: 1.3, things: [['tramp', 2, { go: 'gelgit' }]] },
    { id: 'dortlu', from: 7, len: 8.8, hard: 7.2, things: [['engel', 2], ['saman', 3.6], ['engel', 5.2], ['saman', 6.8]] },
    { id: 'alcak yuksek', from: 7, need: 'flama', free: 7, len: 7, hard: 7.6, things: [['flama', 2], ['engel', 2], ['yuksek', 4.3]] },
    { id: 'su yuksek', from: 8, need: 'su', free: 8, len: 6.8, hard: 8.2, things: [['su', 2.4], ['yuksek', 4.8]] },
    { id: 'tramp tramp', from: 8, need: 'trambolin', free: 8, len: 11, hard: 8.6, weight: 1.2, things: [['tramp', 2, { go: 'bakar' }], ['tramp', 6.3, { go: 'sabirsiz' }]] },
    { id: 'final', from: 9, need: 'flama', free: 9, len: 9.4, hard: 9.5, things: [['engel', 2], ['engel', 2, { dx: 24 }], ['flama', 4.5], ['saman', 4.5], ['engel', 6.4], ['flama', 6.4]] }
  ];

  // The narrowest phone shows 131 pixels ahead: 128 a second is the most that can be seen in time
  const speedOf = n => Math.min(121, 103 + 2.2 * (n - 1));
  const beatOf = n => Hand.mix(n, 0.55, 0.42) - Math.max(0, Math.min(n, 14) - 10) * 0.006;

  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'horse', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), fly: null, slide: 0, auto: false, things: [], next: 0, landed: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: n < 3 ? 3 : 0 };
    const beats = (goal / v - REST) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[0] === 'tramp' ? 1.5 : d[2] && d[2].dx ? d[2].dx / v : 0) / beat)); // after a throw he needs time to come down
    for (const q of Hand.compose(P, lv, random, beats, 1.4 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      let tramp = 0;
      for (const d of q.phrase.things) {
        const more = d[2] || {}, K = KIND[d[0]] || { half: 0, tall: 0 }, B = random.range(1.05, Hand.mix(n, 1.2, 1.45)), D = Hand.mix(n, 34, 62) * random.range(0.9, 1.1);
        const o = { type: d[0], at: (q.at + d[1]) * beat * v + (more.dx || 0), k: 0, half: K.half, tall: K.tall, y: more.y || 0, go: more.go || '', pace: more.go ? PACE[more.go](more.go === 'gelgit' ? B * 0.95 : B, D) : null, alone: !!more.alone, gone: false, passed: false, got: false, low: 99, mid: null, tied: !!more.dx || d[0] === 'flama', used: 0, seed: Math.floor(random() * 1000) };
        if (d[0] === 'tramp') { tramp = o.at; s.tricks++; } else if (more.alone) o.at = tramp + 0.62 * v; // while he flies the horse jumps by himself
        if (d[0] === 'bag') { s.tricks++; if (tramp) o.at = tramp + (d[1] > 3.5 ? 1.05 : 0.5) * v; } else if (!o.tied && d[0] !== 'tramp') s.tricks++;
        s.things.push(o);
      }
    }
    s.things.sort((a, b) => a.at - b.at);
    return s;
  };

  const where = o => o.at;
  const paceAt = (pace, t) => { // smooth way from point to point
    for (let i = 1; i < pace.length; i++) if (t <= pace[i][0]) { const a = pace[i - 1], b = pace[i], q = (t - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * (0.5 - 0.5 * Math.cos(Math.PI * q)); }
    return pace[pace.length - 1][1];
  };
  // where the horse is compared with Zıpır, and how high his hooves are while he is alone
  const horseAt = s => s.fly ? paceAt(s.things[s.fly.from].pace, s.fly.t) : s.slide;
  const back = o => o.go === 'sabirsiz' ? 0 : o.go === 'kosar' || o.go === 'bakar' ? o.pace[2][0] : o.pace[o.pace.length - 1][0]; // who comes down before this was too early
  const hoof = (s, x) => { if (s.fly && s.fly.t < 0.3) return 10 * Math.sin(Math.PI * s.fly.t / 0.3); let y = 0; for (let i = Math.max(0, s.fly.from); i < s.things.length && i < s.fly.from + 4; i++) { const o = s.things[i]; if (o.gone || o.type === 'bag' || o.type === 'tramp' || o.type === 'flama') continue; const d = Math.abs(x - o.at); if (d < 44) y = Math.max(y, 27 * Math.cos(d / 44 * Math.PI / 2)); } return y; };
  const rider = s => s.fly ? s.fly.y : s.h.y; // height above the back at rest

  const fall = (s, o, by, how) => {
    s.dead = { by, how, t: 0, y: rider(s) + BACK, h: s.h.y, d: horseAt(s), thing: s.things.indexOf(o), joke: (s.falls++ + (o ? o.seed : 0)) % 3 };
    if (by === 'su') s.events.push({ name: 'splash', x: s.x, y: 6 });
    s.events.push({ name: 'fall', by, how, x: s.x, y: Math.max(6, rider(s) + BACK), says: by === 'engel' && s.dead.joke === 0 ? 'Havlu gibi asıldın, yakıştı.' : '' });
  };

  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt;
    const h = s.h;
    if (s.dead) {
      const d = s.dead; d.t += dt; s.x += s.speed * (d.by === 'sirt' ? 0.7 : 0.25) * Math.exp(-d.t * 6) * dt;
      if (h.y > 0) { h.vy = Math.min(h.vy, 0) - 760 * dt; h.y = Math.max(0, h.y + h.vy * dt); }
      return;
    }
    if (s.done) {
      s.done.t += dt; s.slide *= 1 - 6 * dt; s.x = Math.min(s.done.x, s.x + s.speed * 0.6 * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, { noJump: true }); if (h.y <= DECK.up && h.vy <= 0) { Hand.land(h, DECK.up); s.landed = 0; } }
      return;
    }
    s.x += s.speed * dt;
    if (s.fly) { // alone in the air
      const f = s.fly; f.t += dt; const open = input.held && f.t > FLY.open; if (open && !f.open) s.events.push({ name: 'float', x: s.x, y: f.y + BACK }); f.open = open; if (open) f.long += dt;
      f.vy = Math.max(-Hand.J.floor, f.vy - (f.vy > 0 && input.held ? FLY.held : FLY.free) * dt); if (open && f.vy < -FLY.sink) f.vy = Math.min(-FLY.sink, f.vy + 2600 * dt);
      f.y += f.vy * dt;
      const d = horseAt(s), y = hoof(s, s.x + d);
      if (f.vy < 0 && f.y <= y && f.y > y - 10 && (Math.abs(d) <= SEAT || s.auto)) {
        const o = s.things[f.from]; o.used = 2; if (s.hint && o.go !== 'uslu') s.hint--; s.slide = s.auto ? 0 : d; s.fly = null; s.landed = 0; Hand.land(h, 0); if (y > 1) { h.y = y; h.air = true; h.vy = 0; }
        s.events.push({ name: 'land', x: s.x, y: BACK });
        if (o.go !== 'uslu' && Math.abs(d) > SEAT - 3) s.events.push({ name: 'near', what: 'sirt', x: s.x, y: BACK + 10, margin: 4 });
        else s.events.push({ name: Math.abs(d) <= 4.5 ? 'perfect' : 'pass', text: 'Tam eyere!', what: 'sirt', can: true, x: s.x, y: BACK + 10 });
      } else if (f.y < y - 10 && f.y < 0) return fall(s, null, 'sirt', f.t < back(s.things[f.from]) - 0.05 ? 'early' : 'late');
    } else {
      s.slide *= Math.max(0, 1 - 7 * dt); if (Math.abs(s.slide) < 0.3) s.slide = 0;
      if (Hand.move(h, input, dt) === 'jump') s.events.push({ name: 'jump', x: s.x, y: 0 });
      if (s.x >= s.goal) { Hand.arrive(s, h, DECK); return; }
      if (h.air && h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: 0 }); }
    }

    const up = rider(s);
    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], gap = o.at - s.x - (s.fly ? 0 : s.slide);
      if (gap > 40) { if (gap > 60) break; continue; }
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      if (o.type === 'bag') {
        if (Math.abs(gap) < 14 && Math.abs(up + BACK + 12 - o.y) < 16) { o.passed = true; o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); } else if (gap < -15) o.passed = true;
        continue;
      }
      if (o.type === 'tramp') {
        if (gap > 0) continue; o.passed = true;
        if (s.fly || h.y > 3) continue; // jumped over it
        o.used = 1; s.fly = { t: 0, y: 0, vy: FLY.v, from: i, open: false, long: 0 }; Hand.land(h, 0); s.slide = 0; h.buffer = 0;
        s.events.push({ name: 'bounce', go: o.go, x: s.x, y: 8 }); continue;
      }
      if (s.fly) { if (gap < -60) o.passed = true; else if (gap < 0 && o.type !== 'flama') o.passed = s.x + horseAt(s) > o.at + 20; if (o.passed) s.events.push({ name: 'alone', x: o.at, y: 0 }); continue; } // Karamel manages
      if (o.type === 'flama') {
        if (Math.abs(gap) < o.half + 5) { const m = LOW - (h.y + BACK + 21); if (m < 0) return fall(s, o, 'flama', 'high'); o.low = Math.min(o.low, m); } else if (gap < 0) o.passed = true;
        continue;
      }
      if (Math.abs(gap) < o.half + LEGS) {
        if (h.y < o.tall) return fall(s, o, o.type === 'su' ? 'su' : 'engel', h.air && h.vy < 0 ? 'early' : 'late');
        o.low = Math.min(o.low, h.y - o.tall); if (gap <= 0 && o.mid === null) o.mid = Math.abs(h.vy);
      } else if (gap < 0) {
        o.passed = true; const fine = o.mid !== null && o.mid < 38;
        s.events.push({ name: fine ? 'perfect' : o.low < 3 ? 'near' : 'pass', text: 'Tam üstünden!', what: o.type, can: !o.tied, x: s.x, y: h.y + 16, margin: o.low });
      }
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.fly = null; s.slide = 0; s.dead = null; s.next = 0; s.landed = 9;
    let start = x;
    for (const o of s.things) { if (!o.tied) start = o.at; o.passed = o.at < x || (o.type === 'bag' && o.got); o.gone = start < x + 1.25 * s.speed; o.low = 99; o.mid = null; o.used = 0; }
  };
  const clone = (s, reach) => { reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.fly = s.fly && { ...s.fly }; c.events = []; c.things = s.things.map(o => (o.at < s.x - 260 || o.at - s.x > reach) ? o : { ...o }); return c; };
  const ready = s => s.fly ? s.fly.t > 0.02 : !s.h.air;
  const key = s => s.fly ? 'f' + s.fly.from + ',' + Math.round(s.fly.y / 3) + ',' + Math.round(s.fly.vy / 16) + (s.fly.open ? 'o' : '') : Math.round(s.h.y) + ',' + Math.round(s.h.vy / 8) + (s.h.hold ? 'h' : '') + (s.h.air ? 'a' : '');
  // a bag soon, or the platform
  const tempts = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (o.gone || o.passed || o.type === 'flama') continue; return o.type === 'bag' && o.at - s.x < s.speed * 0.9 && (i === 0 || s.things[i - 1].type !== 'tramp' || s.things[i - 1].passed); } return s.goal - s.x < s.speed * 0.8; };
  /* In the air: for how long does the umbrella have to be open? Tries all lengths
     with the real rules and takes the middle of the longest good stretch. */
  const glide = (s, skill) => {
    const wait = Math.max(0, Math.round(((skill && skill.react) || 0.12) / Hand.DT)), good = []; let run = null, best = null;
    for (let hold = 0; hold <= 230; hold += 6) {
      const c = clone(s, 330); let i = 0, bag = 0, d = 99;
      for (; c.fly && !c.dead && i < 320; i++) { const k = i - wait; d = horseAt(c); step(c, Hand.DT, { down: k === 0 && hold > 0, up: k === hold, held: hold > 0 && k >= 0 && k < hold }); for (const e of c.events) if (e.name === 'bag') bag++; c.events.length = 0; }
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
  const lean = (s, view) => Math.round(Math.max(0, Math.min(66, 24 - view.hero - (s.dead ? s.dead.d * Math.max(0, 1 - s.dead.t * 3) : horseAt(s)))));
  const draw = (s, view) => {
    const S = root.Sprites, C = root.Pixels.PAL, g = view.g, gy = view.ground, h = s.h, f8 = Math.floor(view.t * 9);
    const e = s.dead || (s.done && s.x >= s.done.x) ? 0 : s.speed * view.ahead, x = s.x + e, X = view.hero + lean(s, view), ox = X - Math.floor(x), sx = w => Math.floor(w) + ox;
    const plat = sx(s.goal + 6); if (plat < view.W + 20) { S.draw(g, 'kursu', 0, plat, gy + 2); S.draw(g, 'bayrak', f8, plat + 52, gy - 11); }
    for (const o of s.things) {
      if (o.gone) continue; const px = sx(o.at); if (px < -40) continue; if (px > view.W + 40) { if (o.at - s.x > view.W * 2) break; continue; }
      if (o.type === 'bag') { if (!o.got) { const b = Math.round(Math.sin(view.t * 2.2 + o.seed) * 1.5); S.draw(g, 'balon', 0, px, gy - o.y - 7 + b, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, px, gy - o.y + b); } continue; }
      if (o.type === 'tramp') { S.draw(g, 'trambolin', o.used && s.fly && s.fly.t < 0.07 ? 1 : o.used && s.fly && s.fly.t < 0.2 ? 2 : 0, px, gy + 3); if (!o.used) { g.fillStyle = C.y; const b = (f8 >> 1) % 3; for (let i = 0; i < 3; i++) { g.fillRect(px - i, gy - 26 - b + i, 1 + 2 * i, 1); g.fillRect(px - i, gy - 21 - b + i, 1 + 2 * i, 1); } } continue; }
      if (o.type === 'su') { S.draw(g, 'havuz', f8 >> 1, px, gy + 3); continue; }
      if (o.type === 'flama') { S.draw(g, 'flama', Math.floor(view.t * 6), px, gy + 2, { look: { h: LOW } }); continue; }
      S.draw(g, o.type === 'saman' ? 'saman' : 'engel', 0, px, gy + 3, { look: { h: o.type === 'yuksek' ? 29 : 20 } });
    }
    pair(s, view, S, g, C, X, gy, h, sx);
  };
  const pair = (s, view, S, g, C, X, gy, h, sx) => {
    const Z = S.look('zipir', view.costume), K = S.look('karamel', view.costume), t = view.t, run = Math.floor(s.x / 13);
    if (s.dead) { down(s, view, S, g, C, X, gy, h, sx, Z, K); return; }
    const d = Math.round(horseAt(s)), alone = s.fly ? hoof(s, s.x + horseAt(s)) : h.y, HX = X + d, y = gy - Math.round(alone);
    const w = Math.max(8, 20 - Math.round(alone / 5)); g.fillStyle = C.S; g.fillRect(HX - w, gy + 1, w * 2, 2);
    if (s.fly) { g.fillStyle = C.B; g.fillRect(X - 5, gy + 1, 10, 1); } // where he would come down
    if (!s.done && !view.calm) for (let i = 0; i < 4; i++) { const q = ((i * 53 + Math.floor(s.x * 1.6)) % (view.W + 60)); g.fillStyle = C[i % 2 ? 'C' : 's']; g.fillRect(view.W - q, gy - 8 - i * 13, 9 + i * 2, 1); } // wind
    if (view.blink) return;
    const there = s.done && s.x >= s.done.x, off = (s.fly || h.air) && alone > 2;
    const horse = there ? 'karamel.stand' : off ? 'karamel.jump' : 'karamel.run', hf = there ? Math.floor(t * 2) : off ? (s.fly ? 1 : h.vy > 70 ? 0 : h.vy > -90 ? 1 : 2) : run;
    S.draw(g, horse, hf, HX, y + 1, { look: K });
    if (s.fly) {
      const f = s.fly, zy = gy - BACK - Math.round(f.y);
      if (f.open) S.draw(g, 'zipir.semsiye', Math.floor(t * 5), X, zy, { look: Z });
      else if (f.vy > 60 && f.t > 0.08) S.draw(g, 'zipir.flip', Math.floor((f.t - 0.08) * 22), X, zy, { look: Z }); else S.draw(g, f.t < 0.08 ? 'zipir.up' : 'zipir.down', 0, X, zy, { look: Z });
      if (s.hint && !s.done) { // the first throws: says what the finger can do
        const away = Math.abs(d) > SEAT - 3, word = !f.open && (away || f.t < 0.4) && s.things[f.from].go !== 'uslu' ? 'Basılı tut!' : f.open && !away && f.t > 0.7 ? 'Şimdi bırak!' : '';
        if (word) root.Pixels.text(g, word, Math.max(X, 34), Math.max((view.top || 0) + 44, zy - 58), { color: 'Y', align: 0, edge: 'k' });
      }
      return;
    }
    const zy = y - BACK + (s.landed < 0.08 ? 1 : 0);
    if (there) { S.draw(g, 'zipir.cheer', Math.floor(t * 6), X, zy, { look: Z }); return; }
    if (s.landed < 0.09) S.draw(g, 'zipir.crouch', 0, X, zy, { look: Z });
    else if (h.air && h.airTime > 0.05) S.draw(g, h.vy > 30 ? 'zipir.crouch' : 'zipir.mid', 0, X, zy - (h.vy < 30 && h.vy > -200 ? 2 : 0), { look: Z });
    else S.draw(g, 'zipir.at', run, X, zy, { look: Z });
  };
  const down = (s, view, S, g, C, X, gy, h, sx, Z, K) => {
    const d = s.dead, t = d.t, f = Math.floor(t * 12), o = d.thing >= 0 ? s.things[d.thing] : null, away = 40 * t + 190 * t * t;
    const gone = (look) => { const hx = X + d.d + (look ? Math.min(58, 60 * t + 420 * t * t) : away); S.draw(g, look && t > 0.3 ? 'karamel.look' : 'karamel.run', Math.floor((s.x + away) / 13), hx, gy - Math.round(d.h > 0 ? h.y : 0) + 1, { look: K }); return hx; };
    if (d.by === 'su') { // sits in the pool
      gone(true); const px = sx(o.at) - 10, q = Math.min(1, t / 0.22), y = gy - 4 - Math.round((1 - q) * 20); S.draw(g, q < 1 ? 'zipir.tumble' : 'zipir.sit', q < 1 ? f : f >> 1, px, y, { look: Z });
      if (t > 0.18) { g.fillStyle = C.U; for (let i = 0; i < 9; i++) { const a = t - 0.18, vx = (i - 4) * 13, y0 = 70 + (i * 37) % 40; g.fillRect(Math.round(px + vx * a), Math.round(gy - 6 - y0 * a + 260 * a * a), 2, 2); } S.draw(g, 'havuz', f >> 1, sx(o.at), gy + 3); }
      return;
    }
    if (d.by === 'flama') { // hangs in the pennants
      gone(true); S.draw(g, 'zipir.hang', 1 + (f >> 1 & 1), sx(o.at), gy - LOW + 14, { look: Z }); g.fillStyle = C.y; g.fillRect(sx(o.at) - 6, gy - LOW - 12, 5, 5); return;
    }
    if (o && d.joke !== 1) { // over the barrier like a towel
      gone(true); const px = sx(o.at), top = gy - (o.type === 'yuksek' ? 27 : o.type === 'saman' ? 14 : 18), q = Math.min(1, t / 0.12); if (q < 1) S.draw(g, 'zipir.tumble', f, X + (px - X) * q, gy - d.y + (top - gy + d.y) * q, { look: Z }); else if (d.joke === 0) S.draw(g, 'zipir.havlu', f >> 2, px, top, { look: Z }); else S.draw(g, 'zipir.stuck', f >> 1, px + 18, gy + 2, { look: Z });
      return;
    }
    if (d.joke === 1) { // has the tail in his hands and flies behind
      const hx = X + d.d + (o ? 0 : -d.d * Math.min(1, t * 5)) + Math.min(17, 110 * t) + 60 * t * t; S.draw(g, 'karamel.run', Math.floor((s.x + 170 * t) / 13), hx, gy - Math.round(h.y) + 1, { look: K }); S.draw(g, 'zipir.kuyruk', f >> 1, hx - 26, gy - 17 - Math.round(h.y) + (f & 1), { look: Z }); return;
    }
    gone(d.joke === 2); const T = Math.sqrt(Math.max(0, d.y) / 420), y = gy - Math.max(0, d.y - 420 * t * t);
    if (t < T) S.draw(g, 'zipir.tumble', f, X, y, { look: Z }); else S.draw(g, d.joke === 0 ? 'zipir.stuck' : 'zipir.slide', f >> 1, X + (d.joke ? Math.min(14, 60 * (t - T)) : 0), gy + 2, { look: Z });
  };

  const api = {
    lean, id: 'horse', share: 0.6, name: 'At', metre: METRE, tune: 'at', layout, make, step, draw, bot, resume, clone, ready, key, tempts, where, horseAt, head: s => rider(s) + BACK + 26, holds: [0.08, 0.15, 0.24, 0.5], phrases: P,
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

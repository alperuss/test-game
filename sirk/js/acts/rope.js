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
   Things are written for the moment of meeting, as in the first two acts. */
(function (root) {
  'use strict';
  const Hand = root.Hand;
  const METRE = 18, SWING = 0.82, CALM = 4.5, MORE = 0.2, DEEP = 0.85;
  const HALF = 6, FEET = 3, TALL = 22, MAN = 14, STEP = 15, ROW = 13; // what hurts is smaller than what one sees
  const LEAP = 52, WAVE = 86;
  const LAMP = 70, UNDER = 50, WIDE = 16; // lower edge of the lamps; how high his feet may be below them; half of what hurts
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
    { id: 'uzun kule', from: 6, need: 'kule', free: 7, len: 4.6, hard: 6.6, weight: 1.3, things: [['tower', 2.4, 'm', { n: 3 }]] },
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
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'rope', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), things: [], next: 0, landed: 9, swing: 0.5, wide: CALM, low: 0, deep: false, told: false, dip: false, off: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: 2, show: { birdirbir: 'frog', lamba: 'lamp' }[(lv.fresh || [])[0]] };
    const beats = (goal / v - REST) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[3] ? (d[3].dt || 0) + (d[3].px || 0) / 1.5 / v : 0) / beat));
    for (const q of Hand.compose(P, lv, random, beats, 1.6 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      for (const d of q.phrase.things) {
        const more = d[3] || {}, k = kOf(d[2], v), at = (q.at + d[1]) * beat * v + (more.px || 0) / (1 + k) + (more.dt || 0) * v;
        const o = { type: d[0], at, k, n: more.n || 1, y: more.y || 0, half: d[0] === 'bike' ? 7 : HALF, tall: d[0] === 'bike' ? 19 : MAN + STEP * ((more.n || 1) - 1) - (more.n > 2 ? 1 : 0), over: null, gone: false, passed: false, got: false, low: 99, tied: !!more.px || (more.dt > 1 && more.px === 0), seed: Math.floor(random() * 1000) };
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

  const fall = (s, o, by, how) => {
    s.dead = { by, how, t: 0, y: s.h.y, joke: (s.falls++ + o.seed) % 3 };
    s.events.push({ name: 'fall', by, how, x: s.x, y: Math.max(0, s.h.y) + 10 });
  };

  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt; s.swing += dt; s.off += dt;
    const h = s.h;
    if (s.dead) { s.dead.t += dt; s.x += s.speed * 0.7 * Math.exp(-s.dead.t * 7) * dt; return; }
    if (s.done) { // on to the platform of the tower
      s.done.t += dt; s.x = Math.min(s.done.x, s.x + s.speed * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, { noJump: true }); if (h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; } } else h.y = s.x < s.goal + 8 ? sag(s) * 0.5 : 0;
      return;
    }
    s.x += s.speed * dt;
    const d = depth(s);
    if (!h.air) { h.y = sag(s); if (d > 0.97 && !s.dip) { s.dip = true; s.events.push({ name: 'dip', x: s.x, y: h.y, deep: s.swing < 0.4 }); } else if (d < 0) s.dip = false; }
    if (Hand.move(h, input, dt, { v0: Hand.J.v0 * (1 + MORE * Math.max(0, d)) }) === 'jump') { s.deep = d > DEEP; s.told = false; s.off = 0; s.events.push({ name: 'jump', x: s.x, y: 0, deep: s.deep }); }
    if (s.x >= s.goal) { Hand.arrive(s, h, DECK); return; }
    if (h.air && h.y <= 0 && h.vy <= 0) {
      s.wide = Math.min(9.5, 4 - h.vy / 60); s.swing = 0; s.dip = false; s.deep = false;
      Hand.land(h, 0); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: 0 });
    }

    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], gap = (o.at - s.x) * (1 + o.k);
      if (gap > 24) { if (o.at - s.x > 60) break; continue; }
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      if (o.type === 'bag') {
        if (Math.abs(gap) < 13 && Math.abs(h.y + 12 - o.y) < 15) { o.passed = true; o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); } else if (gap < -14) o.passed = true;
        continue;
      }
      if (o.type === 'lamp') {
        if (Math.abs(gap) < WIDE) { if (h.y > UNDER) return fall(s, o, 'lamba', 'high'); } else if (gap < 0) { o.passed = true; if (s.show === 'lamp') s.hint--; }
        continue;
      }
      if (o.type === 'frog') {
        const y = lift(s, o, s.x);
        if (Math.abs(gap) < o.half + FEET) {
          if (h.y >= y + MAN) o.low = Math.min(o.low, h.y - y - MAN); // over him too
          else if (h.y + TALL > y + 2) return fall(s, o, 'birdirbir', h.vy > 0 ? 'early' : 'late');
          else o.low = -1;
        } else if (gap < 0) {
          o.passed = true; if (s.show === 'frog') s.hint--;
          if (o.low >= 0 && o.low < 90) s.events.push({ name: 'trick', text: 'Onun da üstünden!', x: s.x, y: h.y + 24, points: 250 });
          else s.events.push({ name: 'pass', what: 'birdirbir', x: s.x, y: 0 });
        }
        continue;
      }
      if (Math.abs(gap) < o.half + FEET) {
        const y = o.tall + (o.type === 'bike' ? lift(s, o, s.x) : 0);
        if (h.y < y) return fall(s, o, o.type === 'bike' ? 'bisiklet' : o.type === 'tower' ? 'kule' : 'kedi', h.air && h.vy < 0 ? 'early' : h.air ? 'late' : 'low');
        o.low = Math.min(o.low, h.y - y);
      } else if (gap < 0) {
        o.passed = true;
        const first = !s.told; s.told = true;
        if (s.deep && first) s.events.push({ name: 'perfect', text: 'Tam dipten!', x: s.x, y: h.y });
        else s.events.push({ name: o.low < 4 && first ? 'near' : 'pass', what: o.type, can: first, x: s.x, y: h.y, margin: o.low });
      }
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = null; s.next = 0; s.landed = 9; s.swing = 0; s.wide = CALM + 1; s.deep = false; s.told = false; s.dip = false; s.off = 9;
    // a row comes as a whole or not at all
    let start = x;
    for (const o of s.things) { if (!o.tied) start = o.at; o.passed = o.at < x || (o.type === 'bag' && o.got); o.gone = start < x + 1.3 * s.speed; o.low = 99; }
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
    // the rope: every weight pulls it down a little
    const me = s.dead ? 0 : h.air ? 5 * Math.exp(-s.off * 5) * Math.cos(s.off * 22) : h.y - 1, H = view.hero;
    const end = sx(s.goal + 14), start = sx(-26);
    const rope = px => {
      let y = 0; const a = Math.abs(px - H); if (a < 74) { const q = 1 - a / 74; y -= me * q * q * (3 - 2 * q); }
      for (const q of seen) if (!airy(q[0]) && q[2] < 4) { const b = Math.abs(px - q[1]); if (b < 22) y += 2 * (1 - b / 22); }
      const t = Math.min(1, Math.max(0, Math.min(px - start, end - px) / 40)); return gy + 1 + Math.round(y * t);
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
    for (const q of seen) walker(s, view, S, g, C, q[0], q[1], (airy(q[0]) ? gy : rope(Math.max(0, Math.min(view.W - 1, q[1])))) - Math.round(q[2]), q[2]);
    hero(s, view, S, g, H, gy, h, rope, net);
    if (s.show && s.hint > 0 && !h.air && !s.dead) for (const q of seen) if (q[0].type === s.show && !q[0].passed && q[1] > H && (q[0].at - x) < s.speed * (s.show === 'frog' ? 1.1 : 0.95)) { X.text(g, s.show === 'frog' ? 'Bekle!' : 'Kısa dokun!', Math.max(H, 34), gy - 48, { color: 'Y', align: 0, edge: 'k' }); break; }
  };
  const COATS = ['sarman', 'gri', 'alaca', 'beyaz'], coat = n => root.Stage && root.Stage.town === 4 ? 'beyaz' : COATS[n % 4]; // Van has its white cats
  const walker = (s, view, S, g, C, o, x, y, up) => {
    const f = Math.floor(view.t * 8) + o.seed, fur = coat(o.seed);
    if (o.type === 'bag') { const b = Math.round(Math.sin(view.t * 2.2 + o.seed) * 1.5); S.draw(g, 'balon', 0, x, y - o.y - 7 + b, { look: { hue: o.y > 70 ? 'r' : 'u' } }); S.draw(g, 'kese', f >> 2, x, y - o.y + b); return; }
    if (o.type === 'lamp') { for (const d of [-17, 17]) { for (let q = Math.max(0, view.top); q < y - LAMP - 21; q++) { g.fillStyle = q % 4 === 3 ? C.k : C.C; g.fillRect(x + d, q, 1, 1); } } S.draw(g, 'lamba', f >> 2, x, y - LAMP); return; }
    if (o.type === 'bike') { S.draw(g, 'kedi.teker', f, x, y, { look: { fur } }); return; }
    if (o.type === 'frog') {
      S.draw(g, up > 6 ? 'kedi.jump' : 'kedi', f, x, y, { look: { fur, cap: 'y' } });
      return;
    }
    for (let i = 0; i < o.n; i++) S.draw(g, i ? 'kedi.sit' : 'kedi', i ? f >> 3 : f + (o.tied ? 1 : 0), x + (i % 2 ? 1 : 0), y - i * STEP, { look: { fur: coat(o.seed + i) } });
  };
  const hero = (s, view, S, g, X, gy, h, rope, net) => {
    const Z = S.look('zipir', view.costume), y = gy - Math.round(h.y);
    if (s.dead) { // into the net, everybody has his own way
      const d = s.dead, t = d.t, f = Math.floor(t * 13), deep = net - gy + 4;
      if (d.joke === 1 && d.y < 24) { // catches the rope, but not for long
        if (t < 0.1) { const q = t / 0.1; S.draw(g, 'zipir.tumble', f, X - 9 * q, y + (gy + 25 - y) * q * q, { look: Z }); return; } // slips off first, his hands need the way
        if (t < 0.3) { S.draw(g, 'zipir.hang', 1 + (f & 1), X - 9, gy + 25, { look: Z }); return; }
        const q = t - 0.3; S.draw(g, 'zipir.' + (q * q * 380 < deep - 26 ? 'tumble' : 'net'), f, X - 9, Math.min(gy + 25 + q * q * 380, net + 5), { look: Z }); return;
      }
      if (d.joke === 0) { // runs on in the empty air, looks at us, drops
        if (t < 0.17) { S.draw(g, 'zipir.air', f, X + t * 60, y, { look: Z }); return; }
        if (t < 0.32) { S.draw(g, 'zipir.wave', f >> 1, X + 10, y, { look: Z }); return; }
        const q = t - 0.32, w = y + q * q * 1500; S.draw(g, w < net ? 'zipir.down' : 'zipir.net', f >> 1, X + 10, Math.min(w, net + 5), { look: Z }); return;
      }
      // the net sends him back up again
      const T = Math.sqrt((deep + Math.max(0, d.y)) / 420), w = t < T ? y + t * t * 420 : net + 4 - Math.max(0, (t - T) * 230 - (t - T) * (t - T) * 520); S.draw(g, w > net ? 'zipir.net' : 'zipir.tumble', f, X - t * 16, w, { look: Z }); return;
    }
    if (view.blink) return;
    if (s.done && !h.air) { const there = s.x >= s.done.x; S.draw(g, there ? 'zipir.cheer' : 'zipir.ip', there ? Math.floor(view.t * 6) : Math.floor(s.x / 5), X, there ? gy : rope(X), { look: Z }); return; }
    if (!h.air) {
      if (s.landed < 0.1) { S.draw(g, 'zipir.crouch', 0, X, y, { look: Z }); return; }
      for (let i = Math.max(0, s.next - 1); i < s.next + 3 && i < s.things.length; i++) { const o = s.things[i]; if (o.type === 'frog' && !o.gone && Math.abs((o.at - s.x) * (1 + o.k)) < 22) { S.draw(g, 'zipir.crouch', 0, X, y, { look: Z }); return; } } // ducks for the one who leaps over him
      S.draw(g, 'zipir.ip', Math.floor(s.x / 5), X, y, { look: Z }); return;
    }
    for (let i = s.next; i < s.next + 3 && i < s.things.length; i++) { const o = s.things[i]; if (o.type === 'lamp' && !o.gone && Math.abs(o.at - s.x) < 34 && h.y <= UNDER) { S.draw(g, 'zipir.crouch', 0, X, y, { look: Z }); return; } } // pulls his head in below the lamps
    if (s.deep && h.airTime > 0.14 && h.airTime < 0.8) { S.draw(g, 'zipir.flip', Math.floor((h.airTime - 0.14) / 0.66 * 8), X, y, { look: Z }); return; }
    S.draw(g, h.vy > 40 ? 'zipir.up' : h.vy > -60 ? 'zipir.mid' : 'zipir.down', 0, X, y, { look: Z });
  };

  const api = {
    id: 'rope', share: 0.28, name: 'İp', metre: METRE, tune: 'ip', signs: false, layout, make, step, draw, bot, resume, clone, ready, key, tempts, where, lift, depth, head: s => s.h.y + 26, phrases: P,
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

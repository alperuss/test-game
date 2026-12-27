/* Act 2, "Toplar": Zıpır runs backwards on a rolling ball and jumps to the next.
   As in act 1 everything is written for the moment of meeting: at x = at the ball
   is exactly under him. He always moves on at the same speed, on a ball and in
   the air; what he decides is when he takes off and how long he stays up.
   - A small hop comes down on the own ball again, but the ball falls back a
     little each time: one hop is free, hammering is not.
   - Not jumping: the balls knock together and throw him up. Who touches at that
     moment still gets onto the next ball ("Son anda!").
   - Two balls that touch ("ikiz") squeeze him upwards like a spring; with the
     finger down he flies over both, without it he comes down on the second one. */
(function (root) {
  'use strict';
  const Hand = root.Hand;
  const METRE = 20, BIG = 13, SMALL = 9, DRIFT = 0.2, SAVE = 0.18, FALLG = 760, REST = 0.85;
  const DECK = { up: 12, mid: 37, far: 56 };
  const FRONT = 6, BACK = 5; // how much wider than the ball he may land, ahead and behind

  // [what, beat, class, more]  a = rolls away from him, s slow, m middle, f fast
  const P = [
    { id: 'tek', from: 1, len: 2.6, hard: 1, things: [['ball', 2, 's']] },
    { id: 'orta', from: 1, len: 2.6, hard: 1.3, things: [['ball', 2, 'm']] },
    { id: 'iki', from: 1, len: 5, hard: 1.7, things: [['ball', 2, 's'], ['ball', 4.3, 'm']] },
    { id: 'kese', from: 1, len: 4, hard: 1.5, weight: 1.4, things: [['bag', 1.35, 0], ['ball', 3.2, 's']] },
    { id: 'hizli', from: 2, len: 2.8, hard: 2.4, things: [['ball', 2, 'f']] },
    { id: 'kacan', from: 2, len: 3, hard: 2.2, things: [['ball', 2.3, 'a']] },
    { id: 'cift', from: 2, need: 'pair', free: 2, len: 4, hard: 2.8, weight: 1.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 60 }]] },
    { id: 'kucuk', from: 3, len: 3, hard: 3.2, things: [['small', 2, 'm']] },
    { id: 'ikiz', from: 3, need: 'twin', free: 3, len: 4.4, hard: 3.4, weight: 1.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 27 }]] },
    { id: 'ikiz kese', from: 4, need: 'twin', free: 4, len: 5.4, hard: 4.2, weight: 1.2, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 27 }], ['bag', 2.9, 0, { high: 1 }], ['ball', 3.9, 'm']] },
    { id: 'yavas hizli', from: 3, len: 5.4, hard: 3.8, things: [['ball', 2.2, 'a'], ['ball', 4.4, 'f']] },
    { id: 'sonen', from: 4, need: 'leak', free: 5, len: 4.8, hard: 4.4, weight: 1.2, things: [['leak', 2, 'm'], ['ball', 3.9, 'm']] },
    { id: 'kucuk buyuk', from: 4, len: 4.8, hard: 4.6, things: [['small', 2, 's'], ['ball', 3.8, 'm']] },
    { id: 'uc kisa', from: 5, need: 'pair', free: 5, len: 5.2, hard: 5.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 62 }], ['ball', 2, 'm', { px: 124 }]] },
    { id: 'kese ustu cift', from: 5, need: 'pair', free: 5, len: 4.4, hard: 5, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 64 }], ['bag', 1.7, 0, { high: 1 }]] },
    { id: 'iki kucuk', from: 6, len: 4.8, hard: 6.2, things: [['small', 2, 'm'], ['small', 3.7, 'm']] },
    { id: 'hizli hizli', from: 6, len: 4.8, hard: 6.4, things: [['ball', 2, 'f'], ['ball', 3.7, 'f']] },
    { id: 'sonen iki', from: 7, need: 'leak', free: 7, len: 6, hard: 7.2, things: [['leak', 2, 'm'], ['leak', 3.7, 'm'], ['ball', 5.4, 'm']] },
    { id: 'ikiz kucuk', from: 7, need: 'twin', free: 7, len: 5.6, hard: 7.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 27 }], ['small', 4.5, 'm']] },
    { id: 'kacan kucuk', from: 8, len: 5.2, hard: 8, things: [['ball', 2.2, 'a'], ['small', 4.1, 'f']] },
    { id: 'merdiven', from: 8, need: 'pair', free: 8, len: 6.4, hard: 8.6, things: [['small', 2, 'm'], ['ball', 2, 'm', { px: 62 }], ['ball', 4.6, 'f'], ['small', 4.6, 'f', { px: 66 }]] },
    { id: 'final', from: 9, need: 'pair', free: 9, len: 6.6, hard: 9.6, things: [['ball', 2, 'f'], ['small', 3.6, 'm'], ['ball', 3.6, 'm', { px: 62 }], ['leak', 5.6, 'm']] }
  ];
  const speedOf = n => 62 + 2 * (Math.min(n, 14) - 1);
  const beatOf = n => Hand.mix(n, 0.62, 0.47) - Math.max(0, Math.min(n, 14) - 10) * 0.006;
  const kOf = (cls, v) => cls === 0 ? 0 : cls === 'a' ? -0.28 : (cls === 's' ? v + 10 : cls === 'm' ? Math.min(v + 28, 108) : Math.min(v * 1.75, 122)) / v - 1;

  // balls and bags have the same fields: that keeps the steps fast
  const ball = (at, k, r) => ({ type: 'ball', at, k, r, r0: r, mode: 'come', x: 0, v: 0, hue: 0, gone: false, passed: false, leak: 0, sq: 0, twin: -1, tied: false, touch: false, y: 0, seed: 0, got: false });
  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'balls', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), things: [], on: 0, off: 0, next: 1, landed: 9, save: null, skipped: 0, last: 0, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], spring: false, sprung: false, hint: (lv.fresh || []).includes('twin') ? 2 : 0 };
    const first = ball(0, 0, BIG); first.mode = 'ride'; first.passed = true; s.things.push(first); s.h.y = BIG * 2;
    const beats = (goal / v - REST) / beat, list = [], end = p => Math.max(...p.things.map(d => d[1] + (d[3] && d[3].px ? d[3].px / 1.4 / v / beat : 0)));
    for (const q of Hand.compose(P, lv, random, beats, 0.7 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      const wiggle = random.range(-0.05, 0.05);
      for (const d of q.phrase.things) {
        const more = d[3] || {}, at = (q.at + d[1]) * beat * v;
        if (d[0] === 'bag') { const g = ball(at, 0, 5); g.type = 'bag'; g.y = more.high ? 84 : 74; g.seed = Math.floor(random() * 100); list.push(g); s.tricks++; continue; }
        const k = kOf(d[2], v) + (d[2] === 'a' ? 0 : wiggle), o = ball(at + (more.px || 0) / (1 + k), k, d[0] === 'small' ? SMALL : BIG);
        if (d[0] === 'leak') o.leak = 1; o.tied = !!more.px; o.touch = more.px === 27; o.hue = o.leak ? 4 : d[0] === 'small' ? 3 : Math.floor(random() * 3); list.push(o); s.tricks++;
      }
    }
    list.sort((a, b) => a.at - b.at);
    // a ball never rolls through the one before it while both can be seen
    let p = null;
    for (const o of list) {
      if (o.type !== 'ball') continue;
      if (p && o.tied) o.k = p.k; // written together, stays together
      if (p && !o.tied) { const x = p.at - 300 / (1 + p.k), k = 330 / (o.at - x) - 1; if (o.k < k) o.k = Math.min(k, 124 / v - 1); }
      p = o;
    }
    for (const o of list) s.things.push(o);
    for (let i = 1; i < s.things.length; i++) if (s.things[i].touch) for (let j = i - 1; j > 0; j--) if (s.things[j].type === 'ball') { s.things[i].twin = j; s.things[j].twin = i; break; }
    return s;
  };

  const where = (o, x) => o.mode === 'come' ? o.at + (o.at - x) * o.k : o.x;
  const touching = (a, b) => 2 * Math.sqrt(a.r * b.r);
  const fall = (s, by, how, i) => {
    s.dead = { by, how, t: 0, y: s.h.y, vx: by === 'carpma' ? -95 : s.speed * (how === 'late' ? 0.9 : 0.4), thing: i, joke: (s.falls++ + s.on + s.things.length + Math.floor(s.x)) % 3 }; s.on = -1; s.save = null;
    for (const o of s.things) if (o.type === 'ball' && !o.gone && o.at - s.x < 120) { const X = where(o, s.x); if (Math.abs(X - s.x) < 36) { o.mode = 'free'; o.x = X; o.v = X < s.x - 3 ? -70 : 105; } } // the balls roll away, so that one can see him
    s.events.push({ name: 'fall', by, how, x: s.x, y: Math.max(4, s.h.y) });
  };

  const settle = (s, i, dx) => { // his feet touch ball i, dx = how far behind its top he is
    const o = s.things[i], own = i === s.last && o.mode === 'free', first = o.mode === 'come';
    if (first) for (let j = s.next; j < i; j++) { const b = s.things[j]; if (b.type === 'ball' && !b.passed && !b.gone && b.mode === 'come') { b.passed = true; if (b.twin !== i) s.skipped++; } }
    o.mode = 'ride'; o.x = s.x - dx; o.v = s.speed; o.sq = 1; o.passed = true; s.on = i; s.last = i; s.off = dx; s.landed = 0;
    for (let j = Math.max(0, i - 6); j < i; j++) { const f = s.things[j]; if (f.mode === 'free') f.v = -30; }
    if (i > 6 && s.things[0].mode === 'free') s.things[0].v = -30;
    const saved = s.save && s.save.ok; s.save = null;
    Hand.land(s.h, top(o, s.off));
    s.events.push({ name: 'land', x: s.x, y: o.r * 2 });
    if (first) {
      if (saved) s.events.push({ name: 'save', text: 'Son anda!', x: s.x, y: o.r * 2 + 8 });
      else {
        const fine = Math.abs(dx) <= (o.r > 10 ? 4.5 : 3.8);
        s.events.push({ name: fine ? 'perfect' : 'pass', text: 'Tam tepeye!', what: 'top', can: true, x: s.x, y: o.r * 2 + 8, own });
        if (s.skipped) s.events.push({ name: 'trick', text: 'Birini atladın!', x: s.x, y: o.r * 2 + 30, points: 120 * s.skipped });
      }
      const w = o.twin >= 0 ? s.things[o.twin] : null; // squeezed between two balls
      if (w && !w.passed && !w.gone && w.mode === 'come' && s.things.indexOf(w) > i) { s.spring = true; }
    }
    s.skipped = 0;
  };
  const top = (o, dx) => o.r + Math.sqrt(Math.max(0, o.r * o.r - Math.min(dx * dx, o.r * o.r * 0.9)));
  const leave = s => { const o = s.things[s.on]; o.mode = 'free'; o.x = s.x - s.off; o.v = s.speed * (1 - DRIFT); s.last = s.on; s.on = -1; };

  const roll = (o, dt) => { if (o.mode === 'free') { o.x += o.v * dt; if (o.v < 0) o.v *= 1 - 1.2 * dt; } if (o.sq > 0) o.sq = Math.max(0, o.sq - dt * 6); };
  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt;
    const h = s.h;
    for (let i = Math.max(0, Math.min(s.last, s.next) - 4); i < s.next + 4 && i < s.things.length; i++) roll(s.things[i], dt);
    if (s.next > 5) roll(s.things[0], dt);
    if (s.dead) {
      const d = s.dead; d.t += dt; s.x += d.vx * Math.exp(-d.t * 5) * dt;
      if (h.y > 0) { h.vy -= FALLG * dt; h.y = Math.max(0, h.y + h.vy * dt); }
      return;
    }
    if (s.done) {
      s.done.t += dt; s.x = Math.min(s.done.x, s.x + s.speed * dt);
      if (h.air) { Hand.move(h, Hand.NONE, dt, { noJump: true }); if (h.vy <= 0 && h.y <= DECK.up) { Hand.land(h, DECK.up); s.landed = 0; } }
      return;
    }
    s.x += s.speed * dt;
    if (s.on >= 0) { // on the ball
      const o = s.things[s.on]; s.off *= 1 - 3.2 * dt; o.x = s.x - s.off;
      if (o.leak && s.landed > 0.1) { o.leak = Math.min(2.7, o.leak + dt); o.r = o.r0 - (o.leak - 1) * 5.2; if (o.leak >= 2.7) return fall(s, 'sonuk', 'late', s.on); }
      h.y = top(o, s.off);
      if (s.spring && s.landed > 0.05) { // the pair squeezes him up; finger down = much higher
        s.spring = false; leave(s); o.v = -46; o.x -= 2; if (s.hint) s.hint--;
        const big = input.held || h.buffer > 0 || input.down; Hand.toss(h, big ? 262 : 150, big); h.buffer = 0; s.events.push({ name: 'bounce', x: s.x, y: h.y, big }); s.sprung = true; return;
      }
    }
    if (s.save && !s.save.ok) { // knocked: a touch right now still counts
      s.save.t += dt; if (input.down || h.buffer > 0) { s.save.ok = true; h.buffer = 0; s.events.push({ name: 'flip', x: s.x, y: h.y }); }
      else if (s.save.t > SAVE) return fall(s, 'carpma', 'late', s.save.i);
    }
    if (Hand.move(h, input, dt, { noJump: !!s.save }) === 'jump') { if (s.on >= 0) leave(s); s.sprung = false; s.events.push({ name: 'jump', x: s.x, y: h.y }); }
    if (s.x >= s.goal && s.on < 0) { // over the edge of the platform; the ball stays outside
      const o = s.things[s.last]; if (o.v > 0) o.v = 0; s.save = null; Hand.arrive(s, h, DECK); return;
    }

    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i];
      if (o.at - s.x > 90) break;
      if (o.gone || o.passed) { if (i === s.next) s.next++; continue; }
      if (o.type === 'bag') {
        if (Math.abs(o.at - s.x) < 13 && Math.abs(h.y + 12 - o.y) < 15) { o.passed = true; o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); }
        else if (s.x > o.at + 14) o.passed = true;
        continue;
      }
      const X = where(o, s.x), dx = s.x - X; // dx > 0: the ball is already behind his middle
      if (dx > 60) { o.passed = true; continue; }
      if (s.on >= 0) {
        const a = s.things[s.on];
        if (X - a.x <= touching(a, o) && o.at > a.at && !s.spring) { // tok! (twins throw him up instead)
          leave(s); a.v = -52; s.save = { t: 0, i, ok: false }; Hand.toss(h, 118); s.events.push({ name: 'alarm', what: 'tok', ticks: 30, x: s.x, y: h.y + 30 });
          if (h.buffer > 0) { s.save.ok = true; h.buffer = 0; }
          return;
        }
      } else if (h.vy <= 0) {
        const t = o.r * 2;
        if (s.save && s.save.i === i && s.save.ok) { if (h.y <= t) { settle(s, i, Math.max(-8, Math.min(8, dx))); return; } continue; }
        if (h.y <= t && h.y >= t - 9 && dx <= o.r + BACK && dx >= -(o.r + FRONT)) { settle(s, i, Math.max(-o.r * 0.9, Math.min(o.r * 0.9, dx))); return; }
      }
      const own = s.things[s.last]; // the ball he left runs into the next one while he is above
      if (s.on < 0 && own.mode === 'free' && own.v > 0 && X - own.x <= touching(own, o)) { own.v = -44; s.events.push({ name: 'tok', x: own.x + own.r, y: own.r }); }
    }
    if (s.on < 0 && h.vy <= 0) {
      const o = s.things[s.last];
      if (o.mode === 'free' && o.v > 0 && h.y <= o.r * 2 && h.y >= o.r * 2 - 9 && Math.abs(s.x - o.x) <= o.r + 2) { settle(s, s.last, s.x - o.x); return; }
      if (h.y <= 0) { h.y = 0; let near = 'early'; for (let i = Math.max(0, s.next - 3); i < s.things.length && s.things[i].at < s.x + 60; i++) { const b = s.things[i]; if (b.mode === 'come' && b.type === 'ball' && !b.gone && s.x > b.at) near = 'late'; } return fall(s, 'talas', near, -1); }
    }
    if (s.x >= s.goal && !s.done) { // hops from the ball onto the platform
      s.done = { t: 0, x: s.goal + 34 }; leave(s); s.things[s.last].v = 0; Hand.toss(h, 190); s.events.push({ name: 'finish', x: s.goal, y: 12 });
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = null; s.save = null; s.spring = false; s.next = 1; s.landed = 9; s.off = 0; s.skipped = 0; s.on = 0; s.last = 0;
    s.things.forEach((o, i) => {
      if (!i) { Object.assign(o, ball(x, 0, BIG)); o.mode = 'ride'; o.passed = true; o.x = x; o.at = x; return; }
      if (o.type === 'ball') { o.mode = 'come'; o.r = o.r0; o.leak = o.leak ? 1 : 0; o.sq = 0; }
      o.passed = o.at < x; o.gone = o.at < x + 1.3 * s.speed || (o.type === 'bag' && o.got);
    });
    s.h.y = BIG * 2;
  };
  // reach: how far ahead things may change before the next copy is taken
  const clone = (s, reach) => {
    reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.save = s.save && { ...s.save }; c.events = []; c.things = s.things.slice();
    const to = Math.max(s.next, s.last); c.things[0] = { ...s.things[0] };
    for (let i = Math.max(1, Math.min(s.last, s.next) - 7); i < c.things.length && (i <= to || s.things[i].at - s.x < reach); i++) c.things[i] = { ...s.things[i] };
    return c;
  };
  const ready = s => s.on >= 0 && !s.spring && s.landed > 0.05;
  const key = s => (s.on >= 0 ? 'o' + s.on + ',' + Math.round(s.off / 3) + ',' + (s.things[s.on].leak ? Math.round(s.landed * 10) : s.landed > 0.05 ? 1 : 0) : 'a' + s.last + ',' + Math.round(s.h.y / 2) + ',' + Math.round(s.h.vy / 12) + ',' + Math.round((s.things[s.last].x - s.x) / 4)) + (s.h.hold ? 'h' : '') + (s.save ? 's' + s.save.ok : '') + (s.spring ? 'p' : '');
  // a bag soon, or the platform
  const tempts = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (o.gone || o.passed) continue; return o.type === 'bag' ? o.at - s.x < s.speed && o.at > s.x : false; } return s.goal - s.x < s.speed * 0.8; };
  const onward = (a, b) => b.on !== a.on || b.done; // a hop on the spot does not bring him anywhere
  const bot = (s, skill) => Hand.plan(api, s, skill);

  // ---- picture ---------------------------------------------------------------------
  const draw = (s, view) => {
    const S = root.Sprites, g = view.g, gy = view.ground, h = s.h, f8 = Math.floor(view.t * 9);
    const e = s.dead || (s.done && s.x >= s.done.x) ? 0 : s.speed * view.ahead, x0 = Math.floor(s.x + e), ox = view.hero - x0, sx = w => Math.floor(w) + ox, X = view.hero;
    const plat = sx(s.goal + 10); if (plat < view.W + 20) { S.draw(g, 'kursu', 0, plat, gy + 2); S.draw(g, 'bayrak', f8, plat + 48, gy - 11); }
    for (let i = 0; i < s.things.length; i++) {
      const o = s.things[i]; if (o.gone) continue; if (o.at - s.x > view.W * 1.6) break;
      if (o.type === 'bag') { const bx = sx(o.at); if (!o.got && bx > -20 && bx < view.W + 20) { const b = Math.round(Math.sin(view.t * 2.2 + o.seed) * 1.5); S.draw(g, 'balon', 0, bx, gy - o.y - 7 + b, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, bx, gy - o.y + b); } continue; }
      const wx = o.mode === 'come' ? where(o, s.x + e) : o.x + (o.mode === 'ride' ? e : o.v * view.ahead), px = sx(wx); if (px < -20 || px > view.W + 20) continue;
      const r = Math.max(4, Math.round(o.r)), turn = ((Math.floor(wx / o.r0 / 6.2832 * 12) % 12) + 12) % 12, sq = o.sq > 0.4 ? 2 : 0;
      g.fillStyle = root.Pixels.PAL.S; g.fillRect(px - r + 2, gy + 1, r * 2 - 3, 2);
      S.draw(g, 'top', turn, px, gy + 1, { look: { r, hue: o.hue, sq } });
      if (o.leak > 1 && o.mode === 'ride' && f8 % 2) { g.fillStyle = root.Pixels.PAL.w; g.fillRect(px - r - 4, gy - 3, 3, 1); g.fillRect(px - r - 6, gy - 5, 2, 1); }
    }
    hero(s, view, S, g, X, gy, h);
    if (s.hint && !s.dead) for (let i = s.next; i < s.things.length && s.things[i].at - s.x < s.speed; i++) { const o = s.things[i]; if (o.twin > i && !o.gone && !o.passed) { root.Pixels.text(g, 'Basılı tut!', Math.min(view.W - 34, sx(where(o, s.x + e)) + 14), gy - 42, { color: 'Y', align: 0, edge: 'k' }); break; } }
  };
  const hero = (s, view, S, g, X, gy, h) => {
    const Z = S.look('zipir', view.costume), y = gy - Math.round(h.y), t = view.t;
    if (s.dead) {
      const d = s.dead, f = Math.floor(d.t * 11);
      if (h.y > 1) { S.draw(g, 'zipir.tumble', f, X, y, { look: Z }); return; }
      if (d.joke === 0) { S.draw(g, d.t > 0.12 ? 'zipir.flat' : 'zipir.sit', 0, X, gy + 1, { look: Z }); if (d.t > 0.2) S.draw(g, 'hat', 0, X + 4, gy - 4 - Math.round(Math.abs(Math.sin(d.t * 8)) * 8), { look: Z }); return; }
      if (d.joke === 1) { S.draw(g, 'zipir.sit', f >> 1, X, gy + 1, { look: Z }); S.draw(g, 'hat', 0, X - 2 + (f >> 2) % 2, gy - 21 - Math.round(Math.max(0, 0.4 - d.t) * 60), { look: Z }); return; }
      S.draw(g, 'zipir.stuck', f >> 1, X, gy + 1, { look: Z }); return;
    }
    if (view.blink) return;
    if (s.done && !h.air) { S.draw(g, s.x >= s.done.x ? 'zipir.cheer' : 'zipir.walk', Math.floor(t * 7), X, y, { look: Z }); return; }
    if (s.on >= 0) {
      if (s.landed < 0.08) S.draw(g, 'zipir.crouch', 0, X, y, { look: Z });
      else if (Math.abs(s.off) > 5) S.draw(g, 'zipir.wobble', Math.floor(t * 9), X, y, { look: Z });
      else S.draw(g, 'zipir.walk', 3 - (Math.floor(s.x / 9) & 3), X, y, { look: Z }); // walks backwards
      return;
    }
    if (s.save) { S.draw(g, s.save.ok ? 'zipir.flip' : 'zipir.wobble', Math.floor(s.save.t * 22 + t * 12), X, y, { look: Z }); if (!s.save.ok) S.draw(g, 'uyari', 0, X, y - 34); return; }
    if (h.airTime > 0.1 && (s.sprung || h.vy > -60) && h.airTime < 0.62 && (s.sprung || h.hold || h.airTime > 0.3)) { S.draw(g, 'zipir.flip', Math.floor(h.airTime * 14), X, y, { look: Z }); return; }
    S.draw(g, h.vy > 40 ? 'zipir.up' : h.vy > -60 ? 'zipir.mid' : 'zipir.down', 0, X, y, { look: Z });
  };

  const api = {
    id: 'balls', share: 0.28, name: 'Toplar', metre: METRE, tune: 'toplar', make, step, draw, bot, resume, clone, ready, key, tempts, onward, where, head: s => s.h.y + 26, phrases: P,
    tip: 'Dokun, öteki topa atla. Basılı tut, daha uzağa.',
    says: {
      talas: ['Talaş yumuşak mı bari?', 'Topun üstü demiştik, altı değil.', 'Top yuvarlak. Söylemiştim.', 'Orada top yoktu. Baktım.', 'Yarın süpürürsün orayı.'],
      carpma: ['Toplar selamlaştı. Seni görmediler.', 'Atlaman gerekiyordu. Numara oydu.', 'Tok diye ses geldi. Kafan mıydı?'],
      sonuk: ['O top zaten emekliydi.', 'Havası kaçtı. Senin de.']
    },
    cap: { early: 'Ben olsam beklerdim.', late: 'Ben olsam atlardım.' }
  };
  root.Acts.balls = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

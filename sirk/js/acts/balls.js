/* Act 2, "Toplar": Zıpır runs backwards on a rolling ball and jumps to the next.
   As in act 1 everything is written for the moment of meeting: at x = at the ball
   is exactly under him. He always moves on at the same speed, on a ball and in
   the air; what he decides is when he takes off and how long he stays up.
   - A small hop comes down on the own ball again, but the ball falls back a
     little each time: one hop is free, hammering is not.
   - Not jumping: the balls knock together, throw him up and roll apart. Who touches at that
     moment still gets onto the next ball ("Son anda!"), the others come down in the gap.
   - Two balls that touch ("ikiz") squeeze him upwards like a spring, whichever of
     them he stands on; with the finger down much higher. Either way the second one
     is there when he comes down.
   What counts is the picture: his shoes rest on the painted curve of the ball. From
   above, on its upper half, a ball carries him, also for a hair beside it; what
   comes from the side below its middle knocks him over. */
(function (root) {
  'use strict';
  const Hand = root.Hand, Touch = root.Touch;
  const METRE = 20, BIG = 13, SMALL = 9, DRIFT = 0.2, SAVE = 0.18, FLOAT = 0.75, FALLG = 760, REST = 0.85;
  const DECK = { up: 12, mid: 37, far: 56 };
  const BESIDE = 3; // so many pixels beside the ball his shoes still catch it

  const TWIN = 27; // their outlines just touch

  // [what, beat, class, more]  a = rolls away from him, s slow, m middle, f fast
  const P = [
    { id: 'tek', from: 1, len: 2.6, hard: 1, things: [['ball', 2, 's']] },
    { id: 'orta', from: 1, len: 2.6, hard: 1.3, things: [['ball', 2, 'm']] },
    { id: 'iki', from: 1, len: 5, hard: 1.7, things: [['ball', 2, 's'], ['ball', 4.3, 'm']] },
    { id: 'kese', from: 1, len: 4, hard: 1.5, weight: 1.4, things: [['bag', 1.35, 0], ['ball', 3.2, 's']] },
    { id: 'hizli', from: 2, len: 2.8, hard: 2.4, things: [['ball', 2, 'f']] },
    { id: 'kacan', from: 2, len: 3, hard: 2.2, things: [['ball', 2.3, 'a']] },
    { id: 'cift', from: 2, need: 'pair', free: 2, len: 4, hard: 2.8, weight: 1.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 66 }]] },
    { id: 'kucuk', from: 3, len: 3, hard: 3.2, things: [['small', 2, 'm']] },
    { id: 'ikiz', from: 3, need: 'twin', free: 3, len: 4.4, hard: 3.4, weight: 1.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: TWIN }]] },
    { id: 'ikiz kese', from: 4, need: 'twin', free: 4, len: 5.8, hard: 4.2, weight: 1.2, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: TWIN }], ['bag', 2.9, 0, { high: 1 }], ['ball', 4.4, 'm']] },
    { id: 'yavas hizli', from: 3, len: 5.4, hard: 3.8, things: [['ball', 2.2, 'a'], ['ball', 4.4, 'f']] },
    { id: 'sonen', from: 4, need: 'leak', free: 5, len: 4.8, hard: 4.4, weight: 1.2, things: [['leak', 2, 'm'], ['ball', 3.9, 'm']] },
    { id: 'kucuk buyuk', from: 4, len: 4.8, hard: 4.6, things: [['small', 2, 's'], ['ball', 3.8, 'm']] },
    { id: 'uc kisa', from: 5, need: 'pair', free: 5, len: 5.2, hard: 5.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 72 }], ['ball', 2, 'm', { px: 154 }]] },
    { id: 'kese ustu cift', from: 5, need: 'pair', free: 5, len: 4.4, hard: 5, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: 69 }], ['bag', 1.7, 0, { high: 1 }]] },
    { id: 'iki kucuk', from: 6, len: 4.8, hard: 6.2, things: [['small', 2, 'm'], ['small', 3.7, 'm']] },
    { id: 'hizli hizli', from: 6, len: 4.8, hard: 6.4, things: [['ball', 2, 'f'], ['ball', 3.7, 'f']] },
    { id: 'sonen iki', from: 7, need: 'leak', free: 7, len: 6, hard: 7.2, things: [['leak', 2, 'm'], ['leak', 3.7, 'm'], ['ball', 5.4, 'm']] },
    { id: 'ikiz kucuk', from: 7, need: 'twin', free: 7, len: 6, hard: 7.4, things: [['ball', 2, 'm'], ['ball', 2, 'm', { px: TWIN }], ['small', 4.9, 'm']] },
    { id: 'kacan kucuk', from: 8, len: 5.6, hard: 8, things: [['ball', 2.2, 'a'], ['small', 4.5, 'f']] },
    { id: 'merdiven', from: 8, need: 'pair', free: 8, len: 6.6, hard: 8.6, things: [['small', 2, 'm'], ['ball', 2, 'm', { px: 72 }], ['ball', 4.8, 'f'], ['small', 4.8, 'f', { px: 76 }]] },
    { id: 'final', from: 9, need: 'pair', free: 9, len: 6.8, hard: 9.6, things: [['ball', 2, 'f'], ['small', 3.7, 'm'], ['ball', 3.7, 'm', { px: 72 }], ['leak', 5.8, 'm']] }
  ];
  const speedOf = n => 62 + 2 * (Math.min(n, 14) - 1);
  const beatOf = n => Hand.mix(n, 0.62, 0.47) - Math.max(0, Math.min(n, 14) - 10) * 0.006;
  const kOf = (cls, v) => cls === 0 ? 0 : cls === 'a' ? -0.28 : (cls === 's' ? v + 10 : cls === 'm' ? Math.min(v + 28, 108) : Math.min(v * 1.75, 122)) / v - 1;

  // balls and bags have the same fields: that keeps the steps fast
  const ball = (at, k, r) => ({ type: 'ball', at, k, r, r0: r, mode: 'come', x: 0, v: 0, back: 0, hue: 0, gone: false, passed: false, leak: 0, sq: 0, to: 0, twin: -1, tied: false, touch: false, y: 0, seed: 0, got: false });
  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'balls', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), things: [], on: 0, off: 0, next: 1, landed: 9, save: null, skipped: 0, last: 0, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], spring: false, flip: false, push: -1, from: -1, hint: (lv.fresh || []).includes('twin') ? 2 : 0 };
    const first = ball(0, 0, BIG); first.mode = 'ride'; first.passed = true; s.things.push(first); s.h.y = BIG * 2;
    const beats = (goal / v - REST) / beat, list = [], end = p => Math.max(...p.things.map(d => d[1] + (d[3] && d[3].px ? d[3].px / 1.4 / v / beat : 0)));
    for (const q of Hand.compose(P, lv, random, beats, 0.7 / beat, end)) {
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      const wiggle = random.range(-0.05, 0.05);
      for (const d of q.phrase.things) {
        const more = d[3] || {}, at = (q.at + d[1]) * beat * v;
        if (d[0] === 'bag') { const g = ball(at, 0, 5); g.type = 'bag'; g.y = more.high ? 84 : 74; g.seed = Math.floor(random() * 100); list.push(g); s.tricks++; continue; }
        const k = kOf(d[2], v) + (d[2] === 'a' ? 0 : wiggle), o = ball(at + (more.px || 0) / (1 + k), k, d[0] === 'small' ? SMALL : BIG);
        if (d[0] === 'leak') o.leak = 1; o.tied = !!more.px; o.touch = more.px === TWIN; o.hue = o.leak ? 4 : d[0] === 'small' ? 3 : Math.floor(random() * 3); list.push(o); s.tricks++;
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

  // ---- the painted shapes ------------------------------------------------------------
  // the picture of a ball has its foot point one pixel below the ground
  const ahead = (s, x) => Math.floor(x) - Math.floor(s.x); // so many painted pixels ahead of him
  const size = o => Math.max(4, Math.round(o.r)), round = o => Touch.shape('top.' + size(o));
  // How high does he stand on a ball of that size whose middle is d pixels ahead of him? The highest point
  // of the painted ball below his painted shoes. A little beside it he still catches its edge: `near`
  // is what his shoes would find if they were that much longer.
  const rests = [], meets = [];
  const table = r => {
    const b = Touch.shape('top.' + r), z = Touch.shape('zipir.down'), low = z.lo.map((v, i) => v <= 2 ? i + z.x : null).filter(v => v !== null), heel = low[0], toe = low[low.length - 1];
    const from = heel - b.x - b.lo.length + 1, to = toe - b.x, h = [], near = [], top = (d, more) => { let m = -1; for (let x = Math.max(heel - more, b.x + d); x <= Math.min(toe + more, b.x + d + b.lo.length - 1); x++) m = Math.max(m, b.hi[x - d - b.x] - 1); return m; };
    for (let d = from; d <= to; d++) h.push(top(d, 0)); for (let k = 0; k < BESIDE; k++) near.push([top(from - 1 - k, BESIDE), top(to + 1 + k, BESIDE)]);
    return (rests[r] = { from, to, h, near });
  };
  const rest = (o, d) => { const r = size(o), q = rests[r] || table(r); d = Math.round(d); const k = d < q.from ? q.from - d : d - q.to; return k <= 0 ? q.h[d - q.from] : k <= BESIDE ? q.near[k - 1][d < q.from ? 0 : 1] : -1; };
  // Standing between two balls he has a foot on each: the ball he came from or its twin may carry him higher
  const stand = s => {
    const o = s.things[s.on]; let y = rest(o, -s.off);
    for (let k = 0; k < 2; k++) { const j = k ? o.twin : s.from, b = j >= 0 && j !== s.on ? s.things[j] : null; if (!b || b.gone) continue; const q = rests[size(b)] || table(size(b)), d = ahead(s, where(b, s.x)); if (d >= q.from && d <= q.to) y = Math.max(y, q.h[d - q.from]); }
    return y;
  };
  // the distance at which the outlines of two balls on the ground touch
  const meet = (a, b) => { const p = size(a), q = size(b), k = p * 16 + q; if (!meets[k]) { let d = p + q + 6; while (!Touch.area(round(a), 0, 0, round(b), d, 0, 1)) d--; meets[k] = d; } return meets[k]; };
  // Him, the way he is painted now. Only from the state: the rules use the same
  const squash = (s, o) => s.spring && s.on >= 0 && (o === s.things[s.on] || o === s.things[s.things[s.on].twin]) ? -1 : Math.min(Math.round(o.sq * 2), size(o) / 5 | 0);
  const pose = s => {
    const h = s.h, q = (name, frame, y) => [{ name: 'zipir.' + name, frame: Math.floor(frame), x: s.x, y }];
    if (s.done && !h.air) return q(s.x >= s.done.x ? 'cheer' : 'walk', s.t * 7, h.y);
    if (s.on >= 0) {
      const y = h.y - 2 * squash(s, s.things[s.on]), a = Math.abs(s.off);
      if (a > 5) return q('wobble', a > 9 ? (s.off > 0 ? 1 : 0) : s.t * 9, y); // far out: the lifted foot is the one over the ball
      return s.landed < 0.08 || s.spring ? q('crouch', 0, y) : q('walk', 3 - (Math.floor(s.x / 9) & 3), y); // walks backwards
    }
    if (s.save && !s.save.ok) return q('wobble', s.t * 12, h.y);
    if (s.flip && h.vy > -60) return q('flip', h.airTime * (s.save ? 40 : 14), h.y); // never near a ball: turning, his outline is wild
    return q(h.vy > 40 ? 'up' : h.vy > -60 ? 'mid' : 'down', 0, h.y);
  };
  const bob = (s, o) => Math.round(Math.sin(s.t * 2.2 + o.seed) * 1.5); // a bag floats up and down
  const at = s => { const q = pose(s)[0]; return [Touch.shape(q.name, q.frame), 0, q.y]; };

  const SIDE = ['Topun üstüne dedik. Önüne değil.', 'Top geldi, bacağına tosladı.', 'Biraz bekleseydin top altına gelirdi.'];
  const fall = (s, by, how, i, side) => {
    const hit = side ? where(s.things[i], s.x) - s.x : 0; // knocked over: away from that ball
    s.dead = { by, how, t: 0, y: s.h.y, pose: pose(s)[0], vx: side ? (hit > 0 ? -60 : 60) : by === 'carpma' ? 15 : s.speed * (how === 'late' ? 0.9 : 0.4), thing: i, joke: (s.falls++ + s.on + s.things.length + Math.floor(s.x)) % 3 }; s.on = -1; s.save = null;
    for (const o of s.things) if (o.type === 'ball' && !o.gone && o.at - s.x < 120) { const X = where(o, s.x); if (Math.abs(X - s.x) < 40) { if (o.mode !== 'free') o.v = o.mode === 'ride' ? s.speed : -o.k * s.speed; o.mode = 'free'; o.x = X; o.to = X < s.x - 3 ? -120 : 100; } } // the balls roll away, so that one can see him
    const e = { name: 'fall', by, how, x: s.x, y: Math.max(4, s.h.y) }; if (side) e.says = SIDE[s.dead.joke]; s.events.push(e);
  };

  const settle = (s, i, dx) => { // his shoes touch ball i, dx = how far behind him its middle is
    const o = s.things[i], own = i === s.last && o.mode === 'free', first = !o.passed, q = rests[size(o)]; dx = Math.max(-q.to, Math.min(-q.from, dx));
    if (first) for (let j = s.next; j < i; j++) { const b = s.things[j]; if (b.type === 'ball' && !b.passed && !b.gone) { b.passed = true; if (b.twin !== i) s.skipped++; } }
    o.mode = 'ride'; o.x = s.x - dx; o.v = s.speed; o.sq = 1; o.passed = true; s.on = i; s.from = s.last; s.last = i; s.off = dx; s.landed = 0;
    for (let j = Math.max(0, i - 6); j < i; j++) { const f = s.things[j]; if (f.mode === 'free' && f.v > -50) f.v = -(f.back = 50); }
    if (i > 6 && s.things[0].mode === 'free') s.things[0].v = Math.min(s.things[0].v, -50);
    const saved = s.save && s.save.ok; s.save = null; s.flip = false; s.push = -1;
    Hand.land(s.h, stand(s));
    s.events.push({ name: 'land', x: s.x, y: o.r * 2 });
    if (first) {
      if (saved) s.events.push({ name: 'save', text: 'Son anda!', x: s.x, y: o.r * 2 + 8 });
      else {
        const fine = Math.abs(dx) <= (o.r > 10 ? 4.5 : 3.8);
        s.events.push({ name: fine ? 'perfect' : 'pass', text: 'Tam tepeye!', what: 'top', can: true, x: s.x, y: o.r * 2 + 8, own });
        if (s.skipped) s.events.push({ name: 'trick', text: 'Birini atladın!', x: s.x, y: o.r * 2 + 30, points: 120 * s.skipped });
      }
    }
    const w = o.twin >= 0 ? s.things[o.twin] : null; // the other one touches it: squeezed
    if (w && !w.gone && Math.abs(where(w, s.x) - o.x) <= meet(o, w) + BESIDE) s.spring = true; // a touch now belongs to the throw
    s.skipped = 0;
  };
  const leave = s => { const o = s.things[s.on]; o.mode = 'free'; o.x = s.x - s.off; o.v = s.speed * (1 - DRIFT); s.last = s.on; s.on = -1; };

  const roll = (s, o, dt) => { if (o.to) o.v += (o.to - o.v) * Math.min(1, dt * 12); if (o.mode === 'free') { o.x += o.v * dt; if (o.v < 0) o.v = Math.min(-o.back, o.v * (1 - 1.2 * dt)); else if (o.x > s.goal - 12) o.v = 0; } // stays outside the platform
    if (o.sq > 0) o.sq = Math.max(0, o.sq - dt * 6); };
  const pace = (s, o) => o.mode === 'come' ? -o.k * s.speed : o.v;
  const knock = (s, f, o) => { f.back = Math.max(0, -pace(s, o)); f.v = -26 - Math.max(18, f.back); f.sq = 0; }; // o hits f: it rolls back, always faster than o comes behind it
  // The coming ball hits his own one: they swap their speeds, as balls do, and he is above the gap
  const APART = 0.2, split = (s, a, i) => {
    const o = s.things[i], w = o.twin > i ? s.things[o.twin] : null, X = where(o, s.x);
    for (const b of w && !w.gone ? [o, w] : [o]) { b.x = where(b, s.x); b.mode = 'free'; b.v = s.speed + Math.max(0, 31 - X + s.x) / APART; } // a pair rolls on as a pair
    a.v = Math.min(a.v, s.speed - (28 + a.x - s.x) / APART);
  };
  // a touch in time turns him round once more, long enough for the ball to come below him
  const rescue = (s, i) => { const h = s.h; s.save.ok = s.flip = true; h.buffer = 0; Hand.toss(h, Math.max(h.vy, 120)); aim(s, i); const o = s.things[i], w = o.twin > i ? s.things[o.twin] : null; if (w && w.mode === 'free') w.v = o.v; };
  // He was thrown up and shall come down on ball i: the knock changes its speed as far as needed
  const aim = (s, i) => {
    const o = s.things[i], h = s.h, J = Hand.J, high = h.y + (h.vy > 0 ? h.vy * h.vy / 2 / J.cut : 0) - o.r * 2, v = Math.min(0, h.vy);
    const T = Math.max(0, h.vy) / J.cut + (v + Math.sqrt(v * v + 2 * J.fall * Math.max(1, high))) / J.fall, d = where(o, s.x) - s.x, end = d - (o.mode === 'come' ? (1 + o.k) * s.speed : s.speed - o.v) * T, good = Math.max(-8, Math.min(8, end));
    if (good === end) return;
    o.x = s.x + d; o.mode = 'free'; o.v = s.speed - (d - good) / T; s.push = i;
    for (const j of [s.last, o.twin]) if (j >= 0) { const f = s.things[j]; if (f !== o && f.mode === 'free' && f.v > o.v && f.x < o.x) { f.v = o.v; f.back = Math.max(f.back, -o.v); } } // the one behind it gives way
  };
  const bump = (s, j, i, X) => { const f = s.things[j], o = s.things[i]; if (f.mode === 'free' && f.v > pace(s, o) && X - f.x <= meet(f, o)) { knock(s, f, o); s.events.push({ name: 'tok', x: f.x + f.r, y: f.r }); } }; // a ball that rolls without him and the next one meet
  // Coming down: what is below his shoes? Every ball counts, also one that rolls away. true = something happened
  const under = (s, h) => {
    let best = -1, high = 0, hit = -1, on = -1;
    for (let i = Math.max(0, Math.min(s.last, s.next) - 3); i < s.things.length; i++) {
      const o = s.things[i]; if (o.mode === 'come' && o.at - s.x > 90) break; if (o.type === 'bag' || o.gone) continue;
      const d = ahead(s, where(o, s.x)); if (d > 30 || d < -30) continue;
      if (h.y < size(o) - 1) { if (Touch.hits(...at(s), round(o), d, -1)) hit = i; continue; } // lower than its middle: it knocks him over
      const y = rest(o, d); if (y > high && h.y <= y) { best = i; high = y; }
      if (!o.passed && h.y <= y + 5) on = i;
    }
    if (best >= 0 && on >= 0 && s.things[best].passed) best = on; // with one foot on the old ball and one on the next he goes on
    if (best >= 0) settle(s, best, s.x - where(s.things[best], s.x)); else if (hit >= 0) { if (s.save) fall(s, 'carpma', 'late', hit); else fall(s, 'talas', 'early', hit, true); } else return false;
    return true;
  };
  const step = (s, dt, input) => {
    s.t += dt; s.landed += dt;
    const h = s.h;
    const i0 = Math.max(0, Math.min(s.last, s.next) - 4); for (let i = i0; i < s.next + 4 && i < s.things.length; i++) roll(s, s.things[i], dt);
    if (i0 > 0) roll(s, s.things[0], dt); // the first one, also the one after a fall, stays in the picture for a while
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
      const w = s.spring ? s.things[o.twin] : null; // the one that comes presses his own ball back
      if (w && o.twin > s.on) { o.x = Math.min(o.x, where(w, s.x) - meet(o, w)); s.off = Math.min(s.x - o.x, -rests[size(o)].from); }
      h.y = stand(s);
      if (w && s.landed > 0.04) { // the pair throws him up; finger down = much higher, and then it is the second one that rolls along below him
        const big = input.held || h.buffer > 0 || input.down, over = w.at > o.at ? w : o, other = over === w ? o : w, X = where(over, s.x);
        s.spring = false; leave(s); if (s.hint) s.hint--; other.x = where(other, s.x); other.mode = 'free'; knock(s, other, over);
        const d = X - s.x, i = s.things.indexOf(over);
        Hand.toss(h, big ? 262 : 150 + 3 * Math.max(0, d - 34), big); // long enough for the second one to arrive
        if (big) { over.mode = 'free'; over.x = X; over.v = s.speed - d / FLOAT; s.push = i; } else aim(s, i);
        h.buffer = 0; s.flip = big; s.events.push({ name: 'bounce', x: s.x, y: h.y, big }); return;
      }
    }
    if (s.save && !s.save.ok) { // knocked: a touch right now still counts
      s.save.t += dt; if (s.save.t <= SAVE && (input.down || h.buffer > 0)) { rescue(s, s.save.i); s.events.push({ name: 'flip', x: s.x, y: h.y }); }
    }
    if (Hand.move(h, input, dt, { noJump: !!s.save || s.spring }) === 'jump') { if (s.on >= 0) leave(s); s.flip = false; s.events.push({ name: 'jump', x: s.x, y: h.y }); }
    if (h.hold && h.airTime > 0.14) s.flip = true;
    let p = s.next - 1; while (p > 0 && (s.things[p].type === 'bag' || s.things[p].gone)) p--;
    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i];
      if (o.at - s.x > 90) break;
      if (o.gone || o.passed) { if (i === s.next) s.next++; if (!o.gone && o.type === 'ball') p = i; continue; }
      if (o.type === 'bag') {
        if (Math.abs(o.at - s.x) < 26 && h.y > o.y - 42) { if (Touch.bag(...at(s), ahead(s, o.at), o.y - bob(s, o))) { o.passed = true; o.got = true; s.events.push({ name: 'bag', x: o.at, y: o.y }); } }
        else if (s.x > o.at + 25) o.passed = true;
        continue;
      }
      const X = where(o, s.x); if (s.x - X > 60) { o.passed = true; continue; }
      if (s.on >= 0) {
        const a = s.things[s.on];
        // tok! It meets his ball, or his legs when he stands far out in front. (twins throw him up instead)
        if (o.at > a.at && !s.spring && (X - a.x <= meet(a, o) || (s.off > 5 && X - s.x < o.r + 14 && Touch.hits(...at(s), round(o), ahead(s, X), -1)))) {
          const up = Math.max(8, o.r * 2 + 7 - h.y); // thrown so high that he is over both
          leave(s); knock(s, a, o); s.flip = false; s.save = { t: 0, i, ok: false }; Hand.toss(h, Math.sqrt(2 * Hand.J.cut * up)); s.events.push({ name: 'alarm', what: 'tok', ticks: 30, x: s.x, y: h.y + 30 });
          split(s, a, i); if (h.buffer > 0) rescue(s, i);
          return;
        }
      }
      bump(s, p, i, X); p = i;
    }
    if (s.on < 0) {
      if (h.vy <= 0 && h.y <= BIG * 2 && under(s, h)) return;
      if (s.x >= s.goal) { s.save = null; Hand.arrive(s, h, DECK); return; } // over the edge of the platform
      if (h.y <= 0) { // beside the balls. Late when the next one already went by below him
        h.y = 0; if (s.save) return fall(s, 'carpma', 'late', s.save.i);
        let how = 'early'; for (let i = Math.max(0, s.next - 3); i < s.things.length && s.things[i].at < s.x + 60; i++) { const b = s.things[i]; if (b.mode === 'come' && b.type === 'ball' && !b.gone && s.x > b.at) how = 'late'; }
        fall(s, 'talas', how, -1);
      }
      return;
    }
    if (s.x >= s.goal && !s.done) { // hops from the ball onto the platform
      s.done = { t: 0, x: s.goal + 34 }; leave(s); s.things[s.last].v = 0; Hand.toss(h, 190); s.events.push({ name: 'finish', x: s.goal, y: 12 });
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = null; s.save = null; s.spring = false; s.flip = false; s.push = s.from = -1; s.next = 1; s.landed = 9; s.off = 0; s.skipped = 0; s.on = 0; s.last = 0;
    s.things.forEach((o, i) => {
      if (!i) { Object.assign(o, ball(x, 0, BIG)); o.mode = 'ride'; o.passed = true; o.x = x; o.at = x; return; }
      if (o.type === 'ball') { o.mode = 'come'; o.r = o.r0; o.leak = o.leak ? 1 : 0; o.sq = 0; }
      o.to = 0; o.passed = o.at < x; o.gone = o.at < x + 1.3 * s.speed || (o.type === 'bag' && o.got);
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
      if (o.type === 'bag') { const bx = sx(o.at); if (!o.got && bx > -20 && bx < view.W + 20) { const b = bob(s, o); S.draw(g, 'balon', 0, bx, gy - o.y - 7 + b, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, bx, gy - o.y + b); } continue; }
      const wx = o.mode === 'come' ? where(o, s.x + e) : o.x + (o.mode === 'ride' ? e : o.v * view.ahead), px = sx(wx); if (px < -20 || px > view.W + 20) continue;
      const r = size(o), turn = ((Math.floor(wx / o.r0 / 6.2832 * 12) % 12) + 12) % 12, sq = squash(s, o);
      g.fillStyle = root.Pixels.PAL.S; g.fillRect(px - r + 2, gy + 1, r * 2 - 3, 2);
      S.draw(g, 'top', turn, px, gy + 1, { look: { r, hue: o.hue, sq } });
      if (o.leak > 1 && o.mode === 'ride' && f8 % 2) { g.fillStyle = root.Pixels.PAL.w; g.fillRect(px - r - 4, gy - 3, 3, 1); g.fillRect(px - r - 6, gy - 5, 2, 1); }
    }
    hero(s, view, S, g, X, gy, h);
    if (s.hint && !s.dead) for (let i = s.next; i < s.things.length && s.things[i].at - s.x < s.speed; i++) { const o = s.things[i]; if (o.twin > i && !o.gone && !o.passed) { root.Pixels.text(g, 'Basılı tut!', Math.min(view.W - 34, sx(where(o, s.x + e)) + 14), gy - 42, { color: 'Y', align: 0, edge: 'k' }); break; } }
  };
  // the same words for the 3D picture, see words() in show.js: list of [text, x, y]
  const words = (s, view) => { if (s.hint && !s.dead) for (let i = s.next; i < s.things.length && s.things[i].at - s.x < s.speed; i++) { const o = s.things[i]; if (o.twin > i && !o.gone && !o.passed) return [['Basılı tut!', Math.min(view.W - 34, Math.floor(where(o, view.x)) - Math.floor(view.x) + view.hero + 14), view.ground - 42]]; } return null; };
  const hero = (s, view, S, g, X, gy, h) => {
    const Z = S.look('zipir', view.costume), y = gy - Math.round(h.y);
    if (s.dead) {
      const d = s.dead, f = Math.floor(d.t * 11);
      if (!d.t) { S.draw(g, d.pose.name, d.pose.frame, X, gy - Math.round(d.pose.y), { look: Z }); return; } // first the picture that touched
      if (h.y > 1) { S.draw(g, 'zipir.tumble', f, X, y, { look: Z }); return; }
      if (d.joke === 0) { S.draw(g, d.t > 0.12 ? 'zipir.flat' : 'zipir.sit', 0, X, gy + 1, { look: Z }); if (d.t > 0.2) S.draw(g, 'hat', 0, X + 4, gy - 4 - Math.round(Math.abs(Math.sin(d.t * 8)) * 8), { look: Z }); return; }
      if (d.joke === 1) { S.draw(g, 'zipir.sit', f >> 1, X, gy + 1, { look: Z }); S.draw(g, 'hat', 0, X - 2 + (f >> 2) % 2, gy - 21 - Math.round(Math.max(0, 0.4 - d.t) * 60), { look: Z }); return; }
      S.draw(g, 'zipir.stuck', f >> 1, X, gy + 1, { look: Z }); return;
    }
    if (view.blink) return;
    for (const q of pose(s)) S.draw(g, q.name, q.frame, X, gy - Math.round(q.y), { look: Z });
    if (s.save && !s.save.ok && s.save.t <= SAVE) S.draw(g, 'uyari', 0, X, y - 34);
  };

  const api = {
    id: 'balls', share: 0.28, name: 'Toplar', metre: METRE, tune: 'toplar', make, step, draw, words, bot, resume, clone, ready, key, tempts, onward, where, pose, head: s => s.h.y + 26, phrases: P,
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

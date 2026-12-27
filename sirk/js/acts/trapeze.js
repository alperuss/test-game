/* Act 5, "Trapez": swing, let go, catch the next one.
   The only control is the moment of letting go. A touch in the air does nothing.
   - All trapezes run by one clock. Long ones need the time T for a swing, short ones
     two thirds of it. So what fits once fits again after one swing (short: two of
     the long, three of the short). Nobody waits in vain and nobody is hurried.
   - Every distance is built around a good moment: make() tries lengths, gaps and
     rhythms with the real flight until the window for letting go is as wide as the
     level wants it. That is also the proof that every distance can be crossed.
   - The trampoline throws him up so that he meets the bar above it.
   y = height of the hands, the body hangs BODY below. y = 0 is the ground. */
(function (root) {
  'use strict';
  const Hand = root.Hand, DT = Hand.DT, PI = Math.PI;
  const G = 430, PUSH = 62, BODY = 30, PLAT = 64, WAY = 15, NET = 20, TRAMP = 26, TRAMPY = 14, SEEN = 150; // SEEN: so far ahead of him the narrowest phone still shows the next bar
  // D = gap between two hanging points, lead = angle at which one has to let go (0 = straight down)
  const P = [
    { id: 'kolay', from: 1, to: 5, len: 1, hard: 1, D: [92, 106], wide: 1.15 },
    { id: 'kese', from: 1, len: 1, hard: 1.2, weight: 0.8, D: [96, 112], wide: 1.05, bag: 1 },
    { id: 'orta', from: 2, len: 1, hard: 2, D: [100, 116], wide: 1 },
    { id: 'erken', from: 2, len: 1, hard: 2.8, D: [100, 122], wide: 1, lead: [-0.2, 0.42] },
    { id: 'gec', from: 2, len: 1, hard: 2.6, D: [88, 106], wide: 1, lead: [0.62, 1.2] },
    { id: 'trambolin', from: 2, need: 'trambolin', free: 2, len: 1, hard: 2.2, weight: 1.2, D: [122, 142], tramp: 1 },
    { id: 'uzak', from: 3, len: 1, hard: 3.8, D: [126, 142], wide: 0.9, air: 0.74 },
    { id: 'kisa', from: 3, need: 'kisa', free: 4, len: 1, hard: 4.2, weight: 1.6, D: [84, 112], wide: 0.95, short: 1 },
    { id: 'uzak kese', from: 4, len: 1, hard: 4.4, weight: 0.8, D: [122, 140], wide: 0.95, bag: 1, air: 0.7 },
    { id: 'cember', from: 4, need: 'cember', free: 5, len: 1, hard: 5.4, weight: 1.6, D: [108, 128], wide: 0.95, ring: 25 },
    { id: 'erken uzak', from: 6, len: 1, hard: 6.4, D: [120, 136], wide: 0.9, lead: [-0.2, 0.45] },
    { id: 'kisa uzak', from: 6, need: 'kisa', free: 6, len: 1, hard: 6.8, D: [108, 124], wide: 0.9, short: 1 },
    { id: 'kucuk cember', from: 7, need: 'cember', free: 7, len: 1, hard: 7.6, D: [114, 134], wide: 0.85, ring: 21 },
    { id: 'kisa cember', from: 8, need: 'cember', free: 8, len: 1, hard: 8.6, D: [96, 118], wide: 0.85, short: 1, ring: 23 }
  ];

  // who only swings and never lets go gets to hear it
  const LAZY = ['Dokun, bıraksın.', 'Sopa rahat mı?', 'Bırakmadan karşıya geçilmez.', 'Acelem yok. Seyircinin var.'];

  const swingOf = n => Hand.mix(n, 2.3, 1.92) - Math.max(0, Math.min(n, 18) - 10) * 0.012;
  const windowOf = n => Hand.mix(n, 0.48, 0.21) - Math.max(0, Math.min(n, 14) - 10) * 0.004;

  // ---- the flight, used by the game, by make() and by the bot ---------------------
  const angle = (b, c) => b.A * Math.sin(b.w * c + b.p);
  const turnRate = (b, c) => b.A * b.w * Math.cos(b.w * c + b.p);
  const barX = (b, c) => b.px + b.L * Math.sin(angle(b, c)), barY = (b, c) => b.py - b.L * Math.cos(angle(b, c));
  const letGo = (b, c) => { const a = angle(b, c), v = b.L * turnRate(b, c); return { x: b.px + b.L * Math.sin(a), y: b.py - b.L * Math.cos(a), vx: v * Math.cos(a), vy: v * Math.sin(a) + PUSH, t: 0, best: 99, bag: -1, jumped: false }; };
  /* One step of the flight. s needs bars, tramps, rings, bags, plat, reach.
     Answers null, or what happens: {what: 'bar' | 'tramp' | 'plat' | 'cember' | 'miss', i, d} */
  const fly = (s, f, from, c) => {
    const ox = f.x; f.t += DT; f.x += f.vx * DT; f.y += f.vy * DT - G * DT * DT / 2; f.vy -= G * DT;
    for (let i = f.jumped ? f.aim : from + 1; i < s.bars.length && i < from + 3; i++) {
      const b = s.bars[i]; if (b.px - f.x > 90) break; const dx = f.x - barX(b, c), dy = f.y - barY(b, c), d = Math.sqrt(dx * dx + dy * dy);
      if (d < s.reach) { if (f.near === i && d > f.best || d < 1.5) return { what: 'bar', i, d: Math.min(d, f.best) }; f.near = i; f.best = d; } // he grabs where he is nearest
      else if (f.near === i) return { what: 'bar', i, d: f.best };
    }
    const feet = f.y - BODY;
    for (let i = 0; i < s.rings.length; i++) { const o = s.rings[i]; if (ox < o.x && f.x >= o.x) { const m = o.ry - 6 - Math.abs(f.y - 13 - o.y); if (m < 0) return { what: 'cember', i, d: m }; f.ring = i; f.ringM = m; } }
    for (let i = 0; i < s.bags.length; i++) { const o = s.bags[i]; if (!o.got && Math.abs(f.x - o.x) < 15 && Math.abs(f.y - 13 - o.y) < 17) f.bag = i; }
    if (f.vy < 0) {
      for (let i = 0; i < s.tramps.length; i++) { const o = s.tramps[i]; if (feet <= TRAMPY && feet > TRAMPY - 12 && Math.abs(f.x - o.x) < TRAMP) return { what: 'tramp', i, d: Math.abs(f.x - o.x) }; }
      if (s.plat !== null && feet <= PLAT && feet > PLAT - 12 && f.x > s.plat - 13) return { what: 'plat', i: 0, d: 0 };
      if (feet < 2) return { what: 'miss', i: 0, d: 0 };
    }
    return null;
  };
  const above = (s, x) => { let j = -1; for (let i = 0; i < s.bars.length; i++) if (s.bars[i].px > x - 34 && (j < 0 || Math.abs(s.bars[i].px - x) < Math.abs(s.bars[j].px - x))) j = i; return j < 0 ? s.bars.length - 1 : j; };
  // up from the trampoline: he and the bar are at its lowest point at the same moment
  const bounce = (s, f, c) => {
    const j = above(s, f.x), b = s.bars[j]; let q = 0.46; const p = b.w * (c + q) + b.p, rest = (Math.ceil(p / PI) * PI - p) / b.w; q += rest;
    const Y = b.py - b.L; f.vx = (b.px - f.x) / q; f.vy = (Y - f.y + G * q * q / 2) / q; f.t = 0; f.jumped = true; f.aim = j; f.near = undefined; f.best = 99; return j;
  };
  // what comes of it if he lets go of bar i at the time c?
  const outcome = (s, i, c) => {
    const f = letGo(s.bars[i], c), z = s.bars[i + 1], low = s.tramps.length || !z ? -99 : z.py - z.L - s.reach - 1; if (f.vx <= 0) return null;
    let q = null, n = 0; while (!q && n < 170) { n++; q = fly(s, f, i, c + n * DT); if (!q && f.vy < 0 && f.y < low) return null; } if (!q || q.what === 'miss' || q.what === 'cember' || (q.what === 'tramp' && above(s, f.x) <= i)) return null; q.t = n * DT; q.bag = f.bag; q.f = f; return q;
  };
  const cycle = s => s.T * (s.mixed ? 2 : 1);

  // ---- building -----------------------------------------------------------------------
  const pick = (r, a) => a[0] + (a[1] - a[0]) * r();
  const windows = (s, i, every, c0) => { // good moments within one cycle
    const out = [], n = Math.round(cycle(s) / (DT * every)); let run = null; c0 = c0 || 0;
    for (let k = 0; k < n * 1.5; k++) { const c = c0 + k * every * DT, q = turnRate(s.bars[i], c) > 0 ? outcome(s, i, c) : null; if (q) { if (!run) out.push(run = { a: c, b: c, all: [] }); run.b = c; run.all.push([c, q]); } else { run = null; if (k > n) break; } }
    return out;
  };
  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, T = swingOf(n), want = windowOf(n), least = Hand.mix(n, 0.22, 0.13);
    const s = { act: 'trapeze', n, t: 0, c: 0, x: 0, v: 0, speed: 0, metre: 11, goal: 1, T, mixed: false, reach: Hand.mix(n, 15, 12.5), dots: !!lv.dots || (!lv.with && n < 2), bars: [], tramps: [], rings: [], bags: [], plat: null, on: 0, last: 0, hung: 9, turns: 0, snap: [0, 0], fly: null, falls: 0, dead: null, done: null, events: [], tricks: 0, phrases: [], tight: 9 };
    const bar = (px, short, r) => { const L = short ? 40 + 6 * r() : 60 + 9 * r(), low = 90 + 9 * r(); return { px, L, py: low + L, A: short ? 0.98 : 0.9 + 0.1 * r(), w: 2 * PI / T * (short ? 1.5 : 1), p: 0, short: !!short }; };
    const first = bar(0, false, random); first.p = -PI / 2; s.bars.push(first);
    const count = Math.max(3, Math.round(lv.metres * WAY / 112) - 1);
    const list = Hand.compose(P, lv, random, count, 0);
    for (const q of list) {
      const K = q.phrase, a = s.bars[s.bars.length - 1], i = s.bars.length - 1; let best = null;
      s.phrases.push({ id: K.id, x: a.px });
      for (let go = 0; go < 90; go++) {
        const plain = go >= 60; if (plain && best && best.off < 0.5) break; // nothing good found with the extra: then without it
        const b = bar(a.px + pick(random, plain ? [94, 112] : K.D), K.short && !plain, random); b.p = random() * 2 * PI;
        // alone with the two bars: which moments are good?
        const o = { bars: [a, b], tramps: [], rings: [], bags: [], plat: null, reach: s.reach, T, mixed: a.short || b.short };
        if (K.tramp && !plain) o.tramps.push({ x: b.px - 4 });
        let w = windows(o, 0, 14); if (!w.length || (best && w.every(q => q.b - q.a < want * 0.5))) continue; // a quick look first
        w = windows(o, 0, 6); if (!w.length) continue;
        w.sort((x, y) => (y.b - y.a) - (x.b - x.a));
        const mid = w[0].all[w[0].all.length >> 1];
        if (o.tramps.length && mid[1].what !== 'tramp') continue;
        if (K.ring && !plain) { // on the way of the best flight
          const f = letGo(a, mid[0]); for (let j = 0; j < mid[1].t * 0.52 / DT; j++) { f.x += f.vx * DT; f.y += f.vy * DT - G * DT * DT / 2; f.vy -= G * DT; }
          o.rings.push({ x: f.x, y: f.y - 13, ry: K.ring }); w = windows(o, 0, 6); if (!w.length) continue; w.sort((x, y) => (y.b - y.a) - (x.b - x.a));
        }
        const m = w[0].all[w[0].all.length >> 1], wide = w[0].b - w[0].a + 6 * DT, at = angle(a, m[0]), goal = want * (K.wide || 1);
        const off = (K.tramp ? Math.max(0, Math.min(0.26, want) - wide) : Math.abs(wide - goal)) + (K.lead ? Math.max(0, K.lead[0] - at, at - K.lead[1]) : 0) + Math.max(0, (K.air || 0.44) - m[1].t) * 0.6 + (wide < least || (wide < goal * 0.7 && !K.tramp) ? 1 : 0)
          + [0, 0.25, 0.5].filter(q => barX(b, m[0] - q) - a.px > SEEN).length * 0.12; // the other bar should be in sight when one has to decide
        if (best && off >= best.off) continue;
        let whole = true; for (let c = w[0].a; c < w[0].b && whole; c += 2 * DT) whole = !!outcome(o, 0, c); // no hole in the middle
        if (!whole && best) continue;
        best = { off: off + (whole ? 0 : 2), b, o, m, wide };
        if (best.off < 0.04) break;
      }
      const b = best.b; s.bars.push(b); s.tight = Math.min(s.tight, best.wide); if (!best.o.tramps.length) s.tricks++; if (b.short) s.mixed = true;
      if (best.o.tramps.length) s.tramps.push(best.o.tramps[0]); if (best.o.rings.length) s.rings.push(Object.assign({ from: i, seed: Math.floor(random() * 9) }, best.o.rings[0]));
      if (K.bag) { const f = letGo(a, best.m[0]); for (let j = 0; j < best.m[1].t * 0.5 / DT; j++) { f.x += f.vx * DT; f.y += f.vy * DT - G * DT * DT / 2; f.vy -= G * DT; } s.bags.push({ x: f.x, y: f.y - 13 + (n > 3 ? 7 : 3), got: false, seed: Math.floor(random() * 99) }); s.tricks++; }
      if (n < 2 && i === 0) s.tramps.push({ x: b.px - 8 }); // the very first distance forgives everything
    }
    const z = s.bars[s.bars.length - 1]; s.plat = z.px + 96; s.goal = s.plat - 46; // the picture is a little behind him, the last metre counts when he lands
    s.metre = s.goal / lv.metres; s.phrases.push({ id: 'son', x: z.px });
    return s;
  };

  const fall = (s, by, how, f) => { s.dead = { by, how, t: 0, x: f.x, y: f.y, vx: f.vx, vy: f.vy, joke: (s.falls++ + s.last) % 3 }; s.fly = null; s.events.push({ name: 'fall', by, how, x: f.x, y: Math.max(8, f.y - 13) }); };
  const hands = s => s.fly ? [s.fly.x, s.fly.y] : s.on >= 0 ? [barX(s.bars[s.on], s.c) + s.snap[0], barY(s.bars[s.on], s.c) + s.snap[1]] : [s.x, PLAT + BODY];

  const step = (s, dt, input) => {
    s.t += dt; s.c += dt; s.hung += dt;
    let to = s.x;
    if (s.dead) { s.dead.t += dt; s.v *= 1 - 7 * dt; s.x += s.v * dt; s.speed = 0; return; }
    if (s.done) { const d = s.done; d.t += dt; if (d.t > 0.12) d.x = Math.min(s.plat + 26, d.x + 62 * dt); s.x += Math.max(0, d.x - s.x) * Math.min(1, 5 * dt); s.speed = 0; return; }
    if (s.on >= 0) {
      const b = s.bars[s.on]; to = b.px; s.snap[0] *= 1 - 14 * dt; s.snap[1] *= 1 - 14 * dt;
      if (input.down && s.hung > 0.06) {
        s.fly = letGo(b, s.c); s.last = s.on; s.on = -1; s.fly.back = s.fly.vx <= 0;
        s.events.push({ name: 'release', x: s.fly.x, y: s.fly.y }, { name: 'danger', what: 'trapez' });
      } else { const a = b.w * s.c + b.p, k = Math.floor(a / PI + 0.5); if (k !== s.beat) { s.beat = k; s.events.push({ name: 'swing', side: k & 1 }); if (++s.turns % 10 === 0) s.events.push({ name: 'talk', text: LAZY[(s.turns / 10 - 1) % LAZY.length] }); } } // for the ear: once at each end
    } else if (s.fly) {
      const f = s.fly, bag = f.bag, q = fly(s, f, s.last, s.c); to = Math.min(f.x, s.last + 1 < s.bars.length ? s.bars[s.last + 1].px : s.plat);
      if (f.bag !== bag && f.bag >= 0) { s.bags[f.bag].got = true; s.events.push({ name: 'bag', x: s.bags[f.bag].x, y: s.bags[f.bag].y }); }
      if (f.ring !== undefined && !f.rung) { f.rung = true; s.rings[f.ring].lit = s.t; s.events.push({ name: 'trick', text: 'Çemberden!', x: f.x, y: f.y - 40, points: 120 }); }
      if (q && q.what === 'bar') {
        const b = s.bars[q.i]; s.on = q.i; s.hung = 0; s.turns = 0; s.snap = [f.x - barX(b, s.c), f.y - barY(b, s.c)]; s.fly = null; s.beat = undefined;
        s.events.push({ name: 'catch', x: f.x, y: f.y });
        if (!f.jumped) {
          if (f.t > 0.74) s.events.push({ name: 'trick', text: 'Çift takla!', x: f.x, y: f.y - 44, points: 150 });
          s.events.push({ name: q.d <= 6.5 ? 'perfect' : q.d > s.reach - 2.2 ? 'near' : 'pass', text: 'Tam tuttun!', what: 'trapez', can: true, x: f.x, y: f.y - 46, margin: s.reach - q.d + 1 });
        } else if (s.on > s.last) s.events.push({ name: 'pass', what: 'trambolin', x: f.x, y: f.y });
      } else if (q && q.what === 'tramp') { bounce(s, f, s.c); const o = s.tramps[q.i]; o.hit = s.t; s.events.push({ name: o.used ? 'toss' : 'bounce', x: f.x, y: TRAMPY }); o.used = true; } // points only once
      else if (q && q.what === 'plat') { s.done = { t: 0, x: f.x }; s.fly = null; s.events.push({ name: 'land', x: f.x, y: PLAT }); if (Math.abs(f.x - s.plat - 23) <= 9) s.events.push({ name: 'perfect', text: 'Tam ortasına!', what: 'kursu', x: f.x, y: PLAT + 20 }); s.events.push({ name: 'finish', x: s.goal, y: PLAT }); }
      else if (q && q.what === 'cember') return fall(s, 'cember', f.y - 13 > s.rings[q.i].y ? 'early' : 'late', f);
      else if (q) return fall(s, 'ag', f.back ? 'late' : 'early', f);
      else if (f.vy < -70 && !f.jumped) { // nothing left that could help: do not wait for the net
        const next = s.bars[s.last + 1], lost = next ? f.y < next.py - next.L - s.reach - 2 : f.y - BODY < PLAT - 12;
        if (lost && !s.tramps.some(o => { const T1 = (f.vy + Math.sqrt(f.vy * f.vy + 2 * G * Math.max(0, f.y - BODY - TRAMPY))) / G; return Math.abs(f.x + f.vx * T1 - o.x) < TRAMP + 1; })) return fall(s, 'ag', f.back || (next && f.x < barX(next, s.c)) ? 'late' : 'early', f);
      }
    }
    // the picture follows, but never goes back
    const v = Math.max(0, Math.min(300, (to - s.x) * 5.5)); s.v += (v - s.v) * Math.min(1, 14 * dt); s.x += s.v * dt; s.speed = s.v;
  };

  const resume = (s, x) => {
    let i = 0; for (let j = 0; j < s.bars.length; j++) if (s.bars[j].px <= x + 2) i = j;
    i = Math.max(i, s.last); s.on = i; s.last = i; s.fly = null; s.dead = null; s.hung = 0; s.turns = 0; s.snap = [0, 0]; s.beat = undefined;
    s.x = Math.max(x, s.bars[i].px); s.v = 0; s.speed = 0;
    const b = s.bars[i], now = b.w * s.c + b.p, turn = Math.ceil((now + PI / 2) / (2 * PI)) * 2 * PI - PI / 2; s.c += (turn - now) / b.w + 0.06; // starts at the far back, swinging forward
  };
  const clone = s => { const c = { ...s }; c.fly = s.fly && { ...s.fly }; c.snap = s.snap.slice(); c.events = []; c.bags = s.bags.map(o => ({ ...o })); c.tramps = s.tramps.map(o => ({ ...o })); c.rings = s.rings.map(o => ({ ...o })); return c; };
  const ready = s => s.on >= 0 && s.hung > 0.06;
  const key = s => s.on >= 0 ? 'b' + s.on + ',' + Math.round((s.c % cycle(s)) * 30) : s.fly ? 'f' + Math.round(s.fly.x / 2) + ',' + Math.round(s.fly.y / 2) + ',' + Math.round(s.fly.vy / 9) : 'x';
  /* Looks through the coming swings and takes the middle of the first good moment. */
  const bot = (s, skill) => {
    if (s.on < 0) return null; const greed = (skill && skill.greed) || 0, w = windows(s, s.on, 2, s.c); let best = null;
    for (const q of w) {
      let a = q.a, b = q.b, gain = 0;
      if (greed) { let run = null, top = null; for (const [c, o] of q.all) { const g = (o.what === 'bar' && !o.f.jumped && o.d <= 4 ? 1 : 0) + (o.bag >= 0 ? 1.5 : 0); if (g && run && run.g === g) run.b = c; else run = g ? { a: c, b: c, g } : null; if (run && (!top || (run.b - run.a) * run.g > (top.b - top.a) * top.g)) top = run; } if (top && top.b - top.a > 0.035 - 0.02 * greed) { a = top.a; b = top.b; gain = top.g; } }
      const wait = (a + b) / 2 - s.c, v = Math.min(0.3, q.b - q.a) * 2 + gain * greed * 0.2 - wait * 0.12 - (q.b - q.a < 0.06 ? 1 : 0) - (wait < 0.25 ? 0.4 : 0);
      if (!best || v > best.v) best = { v, in: wait, room: q.b - q.a };
    }
    return best ? { in: best.in, hold: 0.08, room: best.room } : { in: 0, hold: 0.08, room: 0, lost: true };
  };

  // ---- picture ---------------------------------------------------------------------
  const layout = view => { if (view.upright) view.hero = Math.round(view.W * 0.285); };
  /* On an upright phone the picture leans back with him, so that he never swings out of it, and
     forward with him, so that the next bar is in sight when he has to let go. */
  const lean = (s, view) => {
    const out = (s.dead ? s.dead.x : s.done ? s.done.x : hands(s)[0]) - s.x, calmer = Math.max(0, 1 - 2.5 * (s.dead ? s.dead.t : s.done ? s.done.t : 0));
    return Math.max(0, Math.min(34, 17 - view.hero - out)) - (view.upright ? Math.max(0, Math.min(46, out)) * calmer : 0);
  };
  const draw = (s, view) => {
    const S = root.Sprites, X = root.Pixels, C = X.PAL, g = view.g, gy = view.ground, f8 = Math.floor(view.t * 9);
    const e = s.dead || s.done ? 0 : view.ahead, c = s.c + e, ox = view.hero - Math.floor(view.x), sx = w => Math.floor(w) + ox, sy = y => gy - Math.round(y);
    // net with holes for the trampolines, towers at both ends
    for (let i = Math.floor(-ox / 16) - 1; i < (view.W - ox) / 16 + 1; i++) { const mid = i * 16 + 8; if (s.tramps.some(o => Math.abs(o.x - mid) < TRAMP + 9)) continue; S.draw(g, 'ag', 0, i * 16 + ox, sy(NET)); }
    for (const o of s.tramps) { const px = sx(o.x); if (px > -30 && px < view.W + 30) S.draw(g, 'trambolin', s.t - (o.hit || -9) < 0.09 ? 1 : s.t - (o.hit || -9) < 0.25 ? 2 : 0, px, gy + 1); }
    const start = sx(-74), end = sx(s.plat + 4); if (start > -20) S.draw(g, 'kule', 0, start, sy(PLAT), { look: { h: PLAT } });
    if (end < view.W + 20) { S.draw(g, 'kule', 0, end + 6, sy(PLAT), { look: { h: PLAT } }); S.draw(g, 'kule', 0, end + 32, sy(PLAT), { look: { h: PLAT } }); S.draw(g, 'bayrak', f8, end + 42, sy(PLAT)); }
    // metres on the edge of the ring
    for (let i = 0; i < Math.round(s.goal / s.metre / 10); i++) { const px = sx(i * 10 * s.metre); if (px < -16 || px > view.W + 16) continue; const n = Math.round(s.goal / s.metre) - i * 10; S.draw(g, 'tabela', 0, px, gy + 12, { look: { n, last: n <= 10 ? 1 : 0 } }); }
    for (const o of s.rings) half(S, g, o, sx(o.x), sy(o.y), f8, false, s);
    for (const o of s.bags) { const px = sx(o.x); if (o.got || px < -20 || px > view.W + 20) continue; const b = Math.round(Math.sin(view.t * 2.2 + o.seed) * 1.5); S.draw(g, 'balon', 0, px, sy(o.y) - 7 + b, { look: { hue: 'r' } }); S.draw(g, 'kese', f8 >> 1, px, sy(o.y) + b); }
    // trapezes
    const top = Math.max(0, view.top || 0);
    s.bars.forEach(b => {
      const px = sx(b.px); if (px < -70 || px > view.W + 70) return; const bx = sx(barX(b, c)), by = sy(barY(b, c)), py = sy(b.py);
      g.fillStyle = C.k; g.fillRect(px - 10, py - 3, 20, 5); g.fillStyle = C.C; g.fillRect(px - 9, py - 2, 18, 3); g.fillStyle = C.S; g.fillRect(px - 9, py, 18, 1);
      g.fillStyle = C.e; for (let y = top; y < py - 3; y++) if (y % 3) { g.fillRect(px - 7, y, 1, 1); g.fillRect(px + 6, y, 1, 1); }
      const n = Math.max(1, Math.abs(by - py)); for (const d of [-7, 7]) for (let k = 0; k <= n; k++) { const q = k / n; g.fillStyle = k % 4 === 3 ? C.e : C.c; g.fillRect(Math.round(px + d + (bx - px) * q), py + k, 1, 1); }
      S.draw(g, 'sopa', 0, bx, by);
    });
    if (s.dots && s.on >= 0 && view.phase === 'play') dots(s, c, g, C, sx, sy);
    if (s.on >= 0 && s.bars[s.on + 1]) { // the next bar is outside for a moment: an arrow at the edge goes up and down with it
      const b = s.bars[s.on + 1], far = sx(barX(b, c)) - view.W + 4;
      if (far > 0) { const y = sy(barY(b, c)), q = Math.min(8, 2 + (far >> 3)), r = view.W; g.fillStyle = C.k; g.fillRect(r - 9 - q, y - 5, 9 + q, 11); g.fillStyle = C.Y; for (let i = 0; i < 4; i++) g.fillRect(r - 3 - i, y - i, 1, 2 * i + 1); g.fillRect(r - 7 - q, y - 1, q + 1, 3); }
    }
    hero(s, view, S, g, C, gy, c, sx, sy, f8);
    for (const o of s.rings) half(S, g, o, sx(o.x), sy(o.y), f8, true, s);
  };
  const half = (S, g, o, x, y, f, front, s) => { if (x < -20 || x > 460) return; const lit = o.lit && s.t - o.lit < 0.35; if (!front) { g.fillStyle = root.Pixels.PAL.e; for (let q = 0; q < y - o.ry - 2; q++) if (q % 4 !== 3) g.fillRect(x, q, 1, 1); } S.draw(g, 'cember', (f + o.seed + (lit ? 3 : 0)) & 3, x, y, { look: { ry: o.ry + 2, front, lit: lit ? 1 : 0 } }); };
  // first town: the way he would fly if he let go now. Light = he gets there
  const dots = (s, c, g, C, sx, sy) => {
    const b = s.bars[s.on]; if (turnRate(b, c) < 0.35) return; const good = outcome(s, s.on, c), f = letGo(b, c), end = good ? good.t : 0.6;
    for (let t = 0.09; t < end; t += 0.085) { const x = sx(f.x + f.vx * t), y = sy(f.y - 10 + f.vy * t - G * t * t / 2); const q = good ? 3 : 2; g.fillStyle = C.k; g.fillRect(x - 1, y - 1, q + 2, q + 2); g.fillStyle = good ? C.w : C.e; g.fillRect(x, y, q, q); }
  };
  const hero = (s, view, S, g, C, gy, c, sx, sy, f8) => {
    const Z = S.look('zipir', view.costume), t = view.t;
    if (s.dead) {
      const d = s.dead, q = d.t, f = Math.floor(q * 12), net = gy - NET + 6; let x = sx(d.x), y = sy(d.y - 13);
      if (d.by === 'cember') { const Q = S.look('zipir', view.costume, { soot: 1 }); y += Math.round(q * q * 420); x += Math.round(d.vx * 0.3 * q); S.draw(g, y < net - 6 ? 'zipir.tumble' : 'zipir.net', f, x, Math.min(y + 12, net), { look: Q }); return; }
      const hold = d.joke === 2 ? 0 : 0.24; // for a moment he does not believe it
      if (q < hold) { S.draw(g, d.joke ? 'zipir.wave' : 'zipir.air', d.joke ? f >> 1 : f, x + Math.round(q * 30), y + 12, { look: Z }); return; }
      const p = q - hold, fallen = y + 12 + (hold ? 0 : Math.max(0, -d.vy) * p) + 620 * p * p, T = Math.max(0.01, Math.sqrt(Math.max(1, net - y - 12) / 620)); x += Math.round((hold ? 7 : d.vx * 0.5 * p));
      if (fallen < net) S.draw(g, d.joke === 1 ? 'zipir.down' : 'zipir.tumble', f, x, fallen, { look: Z }); else { const a = p - T, up = Math.max(0, 130 * a - 420 * a * a); S.draw(g, up > 3 ? 'zipir.tumble' : 'zipir.net', f >> 1, x, net - up, { look: Z }); }
      return;
    }
    if (view.blink) return;
    if (s.done) { const d = s.done, y = sy(PLAT), there = d.x >= s.plat + 25.5; S.draw(g, d.t < 0.1 ? 'zipir.crouch' : there ? (d.t > 1.2 ? 'zipir.bow' : 'zipir.cheer') : 'zipir.walk', there ? Math.floor(t * 5) : Math.floor(d.t * 11), sx(d.x), y, { look: Z }); return; }
    if (s.on >= 0) {
      const b = s.bars[s.on], a = angle(b, c), late = turnRate(b, c) * -0.1, k = Math.max(0, Math.min(8, Math.round((a + late) * 180 / PI / 15) + 4));
      S.draw(g, 'zipir.trapez', k, sx(barX(b, c) + s.snap[0]), sy(barY(b, c) + s.snap[1]), { look: Z }); return;
    }
    const f = s.fly, e = view.ahead, x = sx(f.x + f.vx * e), y = sy(f.y - 13 + f.vy * e), next = s.bars[s.last + 1], near = next && Math.hypot(barX(next, c) - f.x, barY(next, c) - f.y) < 30;
    if (f.jumped && f.t < 0.12) S.draw(g, 'zipir.up', 0, x, y + 15, { look: Z });
    else if (near || f.t < 0.1) S.draw(g, 'zipir.uc', near ? 1 : 0, x, y, { look: Z });
    else S.draw(g, 'zipir.flip', Math.floor((f.t - 0.1) * 15), x, y + 12, { look: Z });
  };

  const api = {
    lean, id: 'trapeze', share: 0.32, name: 'Trapez', tune: 'trapez', signs: false, layout, make, step, draw, bot, resume, clone, ready, key, guess: 2, airy: true, head: s => hands(s)[1] + 6, hands, outcome, windows, cycle, angle, phrases: P,
    tip: 'Dokununca sopayı bırakır. Öbür sopaya doğru sallanırken dokun.',
    says: {
      ag: ['Ağ iyi ki var, değil mi?', 'Erken mi bıraktın, geç mi? İkisi de.', 'Uçtun. Kısa sürdü.', 'Öbür trapez seni bekledi.', 'Yere bakma demiştim. Gitme de demeliymişim.', 'Ağı her akşam senin için geriyoruz.'],
      cember: ['Çemberin ortası boştu.', 'Havada bile mi yandın?', 'Saçın biraz kısaldı. Yakıştı.']
    },
    cap: { early: 'Ben olsam beklerdim.', late: 'Ben olsam erken bırakırdım.' }
  };
  root.Acts.trapeze = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

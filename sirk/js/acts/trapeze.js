/* Act 5, "Trapez": swing, let go, catch the next one.
   The only control is the moment of letting go. A touch in the air does nothing.
   - All trapezes run by one clock. Long ones need the time T for a swing, short ones
     two thirds of it. So what fits once fits again after one swing (short: two of
     the long, three of the short). Nobody waits in vain and nobody is hurried.
   - Every distance is built around a good moment: make() tries lengths, gaps and
     rhythms with the real flight until the window for letting go is as wide as the
     level wants it. That is also the proof that every distance can be crossed.
   - What one sees counts: whatever of him touches a bar, a trampoline, a bag or the platform
     has it, whatever touches the fire burns. The outlines are those of the pictures, and
     pose() and flying() choose the picture for the rules and for the drawing alike.
   - The trampoline throws him up so that he meets the bar above it.
   y = height of the hands, the body hangs BODY below. y = 0 is the ground. */
(function (root) {
  'use strict';
  const Hand = root.Hand, DT = Hand.DT, PI = Math.PI;
  const G = 430, PUSH = 62, BODY = 30, PLAT = 64, WAY = 15, NET = 20, TRAMP = 26, TRAMPY = 14, NARROW = 120, HOLD = 3, GRAB = 40, AWAY = 44, FINE = 8, SLIP = 1 - 16 * DT;
  /* HOLD: so close is touched, for everything that helps. GRAB: from here on he stretches out for the bar. AWAY: so far from the
     bar he left, it counts again. FINE: hands so near its middle are perfect. SLIP: how fast he slides into the grip.
     NARROW: so many pixels ahead of his bar are in the picture on the narrowest phone (160). */
  // D = gap between two hanging points, lead = angle at which one has to let go (0 = straight down)
  const P = [
    { id: 'kolay', from: 1, to: 5, len: 1, hard: 1, D: [102, 118], wide: 1.15 },
    { id: 'kese', from: 1, len: 1, hard: 1.2, weight: 0.8, D: [106, 122], wide: 1.05, bag: 1 },
    { id: 'orta', from: 2, len: 1, hard: 2, D: [110, 128], wide: 1 },
    { id: 'erken', from: 2, len: 1, hard: 2.8, D: [110, 132], wide: 1, lead: [-0.2, 0.42] },
    { id: 'gec', from: 2, len: 1, hard: 2.6, D: [100, 120], wide: 1, lead: [0.62, 1.2] },
    { id: 'trambolin', from: 2, need: 'trambolin', free: 2, len: 1, hard: 2.2, weight: 1.2, D: [126, 146], tramp: 1 },
    { id: 'uzak', from: 3, len: 1, hard: 3.8, D: [134, 150], wide: 0.9, air: 0.74 },
    { id: 'kisa', from: 3, need: 'kisa', free: 4, len: 1, hard: 4.2, weight: 1.6, D: [96, 122], wide: 0.95, short: 1 },
    { id: 'uzak kese', from: 4, len: 1, hard: 4.4, weight: 0.8, D: [130, 146], wide: 0.95, bag: 1, air: 0.7 },
    { id: 'cember', from: 4, need: 'cember', free: 5, len: 1, hard: 5.4, weight: 1.6, D: [122, 144], wide: 0.95, ring: 37 },
    { id: 'erken uzak', from: 6, len: 1, hard: 6.4, D: [128, 144], wide: 0.9, lead: [-0.2, 0.45] },
    { id: 'kisa uzak', from: 6, need: 'kisa', free: 6, len: 1, hard: 6.8, D: [118, 136], wide: 0.9, short: 1 },
    { id: 'kucuk cember', from: 7, need: 'cember', free: 7, len: 1, hard: 7.6, D: [124, 146], wide: 0.85, ring: 35 },
    { id: 'kisa cember', from: 8, need: 'cember', free: 8, len: 1, hard: 8.6, D: [112, 136], wide: 0.85, short: 1, ring: 36 }
  ];

  // who only swings and never lets go gets to hear it
  const LAZY = ['Dokun, bıraksın.', 'Sopa rahat mı?', 'Bırakmadan karşıya geçilmez.', 'Acelem yok. Seyircinin var.'];

  const swingOf = n => Hand.mix(n, 2.3, 1.92) - Math.max(0, Math.min(n, 18) - 10) * 0.012;
  const windowOf = n => Hand.mix(n, 0.48, 0.2) - Math.max(0, Math.min(n, 14) - 7) * 0.013;

  // ---- what he looks like: one choice for the rules and for the picture ---------------
  // every pose of the flight: name, frame and how far its foot point is above his hands
  const FLIP = 8, DIVE = 8, REACH = 9, UP = 10, DOWN = 11, POSES = [];
  for (let i = 0; i < FLIP; i++) POSES.push({ name: 'zipir.flip', frame: i, up: -25 });
  POSES.push({ name: 'zipir.uc', frame: 0, up: -13 }, { name: 'zipir.uc', frame: 1, up: -13 }, { name: 'zipir.up', frame: 0, up: -28 }, { name: 'zipir.down', frame: 0, up: -BODY });
  const shape = (name, frame) => root.Touch.shape(name, frame), round = Math.round, floor = Math.floor;
  const flying = (s, f, from, c) => {
    if (f.jumped && f.t < 0.16) return f.t < 0.05 ? DOWN : UP;
    for (let i = 0; i < s.rings.length; i++) if (f.x > s.rings[i].x - 30 && f.x < s.rings[i].x + 21) return DIVE; // stretched out and level: so he fits through
    const b = s.bars[f.jumped ? f.aim : from + 1]; if (b && f.x > b.px - b.L - GRAB) { const q = place(b, c), dx = f.x - q.x, dy = f.y - q.y; if (dx * dx + dy * dy < GRAB * GRAB) return REACH; }
    if (f.vy < 0) { // feet first onto everything one can stand on
      for (let i = 0; i < s.tramps.length; i++) if (f.y < TRAMPY + BODY + 40 && Math.abs(f.x - s.tramps[i].x) < 46) return DOWN;
      if (s.plat !== null && f.x > s.plat - 34 && f.y < PLAT + BODY + 34) return f.soon ? f.p : f.y > PLAT + BODY - 8 ? DOWN : REACH;
    }
    return f.t < 0.1 ? DIVE : floor((f.t - 0.1) * 15) % FLIP;
  };
  const hanging = (b, c) => Math.max(0, Math.min(8, round((angle(b, c) - turnRate(b, c) * 0.1) * 180 / PI / 15) + 4));
  // just caught: until he has slid into the grip he keeps the pose of the flight, so that no leg jumps into anything
  const holding = (b, c, sx, sy, was) => sx * sx + sy * sy > 80 ? was : HANG + hanging(b, c);
  const lift = p => p < HANG ? POSES[p].up : 0;
  /* Does pose p at (x, y) touch the bar, the trampoline, the bag, the platform at (bx, by)? Whole pixels as painted,
     y = foot point; closer than HOLD is touched, as in Touch.close. Asked a million times by make() and by
     the bots, always for the same few poses: so there is a table of all distances for each of them. With TIGHT added: really touched.
     Poses of the flight are 0.., those on the bar HANG and more. */
  const BAR = 0, MAT = 1, BAG = 2, FLOOR = 3, TIGHT = 4, HANG = 20, SPAN = 90, WIDE = 2 * SPAN + 1, tables = [];
  const outline = p => p < HANG ? shape(POSES[p].name, POSES[p].frame) : shape('zipir.trapez', p - HANG);
  const things = kind => kind === BAR ? [[shape('sopa'), 0]] : kind === MAT ? [[shape('trambolin'), 0]] : kind === BAG ? [[shape('kese'), 0], [shape('balon'), 7]] : [[root.Touch.block(-9, 54, -8, 1), 0]]; // the balloon counts like the bag; the platform is two towers wide
  const table = (kind, p) => {
    const m = new Uint8Array(WIDE * WIDE), hold = kind < TIGHT ? HOLD : 0, me = outline(p), list = kind === BAG ? [me, me.tip] : [me]; // the tip of his hat takes bags, too
    for (const a of list) for (const [b, up] of things(kind % TIGHT)) for (let i = 0; i < a.lo.length; i++) for (let j = 0; j < b.lo.length; j++) {
      const from = Math.max(-SPAN, a.lo[i] - b.hi[j] - up - hold), to = Math.min(SPAN, a.hi[i] - b.lo[j] - up + hold), d = a.x + i - b.x - j;
      for (let dx = Math.max(-SPAN, d - hold); dx <= d + hold && dx <= SPAN; dx++) for (let dy = from; dy <= to; dy++) m[(dy + SPAN) * WIDE + dx + SPAN] = 1;
    }
    return m;
  };
  const known = (kind, p) => tables[kind * 40 + p] || (tables[kind * 40 + p] = table(kind, p));
  const touches = (kind, p, x, y, bx, by) => { const dx = bx - x, dy = by - y; if (dx > SPAN || dx < -SPAN || dy > SPAN || dy < -SPAN) return false; return known(kind, p)[(dy + SPAN) * WIDE + dx + SPAN] === 1; };
  const onBag = (p, x, y, o) => touches(BAG, p, x, y, floor(o.x), round(o.y));
  /* A ring is in the way with its lowest and its highest part, flames included; he goes through what is between.
     The numbers follow the picture 'cember' with look.ry = o.ry. */
  const hoops = new Map();
  const hoop = ry => { let h = hoops.get(ry); if (!h) { const rx = ringX(ry), top = { x: -3, lo: [], hi: [] }, low = { x: -3, lo: [], hi: [] }; for (let x = -3; x < 4; x++) { const q = floor((ry - 1) * Math.sqrt(1 - Math.pow((x + 0.5) / (rx - 1), 2))); top.lo.push(q); top.hi.push(ry + 10); low.lo.push(-ry); low.hi.push(3 - q); } hoops.set(ry, h = { top, low }); } return h; };
  const ringX = ry => Math.max(5, round(ry * 0.25));
  const burns = (a, x, y, o) => { const h = hoop(o.ry), ox = floor(o.x), oy = round(o.y); return root.Touch.hits(a, x, y, h.top, ox, oy) || root.Touch.hits(a, x, y, h.low, ox, oy); };
  // the net has holes for the trampolines
  const netAt = (s, i) => !s.tramps.some(o => Math.abs(o.x - i * 16 - 8) < TRAMP + 9);

  // so far the picture goes forward with him, so that one sees what comes, and back with him, so that he stays in it
  const forward = out => Math.max(0, Math.min(62, 1.25 * out)), back = (out, hero) => Math.max(0, 17 - hero - out);

  // ---- the flight, used by the game, by make() and by the bot ---------------------
  const angle = (b, c) => b.A * Math.sin(b.w * c + b.p);
  const turnRate = (b, c) => b.A * b.w * Math.cos(b.w * c + b.p);
  const barX = (b, c) => b.px + b.L * Math.sin(angle(b, c)), barY = (b, c) => b.py - b.L * Math.cos(angle(b, c));
  // where the bar is; asked twice in every step of a flight, so the last answer is kept
  const spot = { b: null, c: 0, x: 0, y: 0 }, place = (b, c) => { if (spot.b !== b || spot.c !== c) { const a = angle(b, c); spot.b = b; spot.c = c; spot.x = b.px + b.L * Math.sin(a); spot.y = b.py - b.L * Math.cos(a); } return spot; };
  const letGo = (b, c) => { const a = angle(b, c), v = b.L * turnRate(b, c); return { x: b.px + b.L * Math.sin(a), y: b.py - b.L * Math.cos(a), vx: v * Math.cos(a), vy: v * Math.sin(a) + PUSH, t: 0, aim: -1, near: -1, wait: 0, soon: 0, ring: -1, bag: -1, jumped: false, free: false, asked: false, sx: 0, sy: 0, p: DIVE }; };
  // how well did he aim? So near his hands would have come to the middle of the bar
  const grip = (f, b, c) => { let m = 1e9; for (let k = 0; k < 20; k++) { const t = k * DT, q = place(b, c + t), dx = f.x + f.vx * t - q.x, dy = f.y + f.vy * t - G * t * t / 2 - q.y; m = Math.min(m, dx * dx + dy * dy); } return Math.sqrt(m); };
  /* One step of the flight. s needs bars, tramps, rings, bags, plat.
     Answers null, or what happens: {what: 'bar' | 'tramp' | 'plat' | 'cember' | 'miss', i, d} */
  const fly = (s, f, from, c) => {
    const ox = f.x; f.t += DT; f.x += f.vx * DT; f.y += f.vy * DT - G * DT * DT / 2; f.vy -= G * DT;
    const p = f.p = flying(s, f, from, c), P = POSES[p], X = floor(f.x + f.sx), Y = round(f.y + f.sy + P.up); f.sx *= SLIP; f.sy *= SLIP;
    for (let i = 0; i < s.rings.length; i++) { const o = s.rings[i]; if (Math.abs(f.x - o.x) > 40) continue; if (burns(outline(p), X, Y, o)) return { what: 'cember', i, d: 0 }; if (ox < o.x && f.x >= o.x && Math.abs(f.y - 12 - o.y) < o.ry) f.ring = i; }
    // whatever of him touches a bar holds it, at once. The bar he has just left counts again when he has been well away from it
    // and the one before it when he flew off backwards
    for (let i = f.jumped ? f.aim : Math.max(0, from - 1); i < s.bars.length && i < from + 3; i++) {
      if (!f.jumped && (i === from ? !f.free : i < from && f.x > s.bars[from].px - AWAY)) continue; const b = s.bars[i]; if (b.px - b.L - f.x > 40) break; const q = place(b, c), dx = f.x - q.x, dy = f.y - q.y;
      const by = dx < 40 && dx > -40 && dy < 45 && touches(BAR, p, X, Y, floor(q.x), round(q.y));
      if (by && ++f.wait < 4 && !touches(TIGHT + BAR, p, X, Y, floor(q.x), round(q.y))) { f.near = i; break; } // it comes still nearer: he does not grasp at air
      if (by || f.near === i) return { what: 'bar', i, d: grip(f, b, c) };
    }
    if (!f.free && !f.jumped) { const q = place(s.bars[from], c); f.free = Math.abs(f.x - q.x) > AWAY || Math.abs(f.y - 12 - q.y) > AWAY; }
    for (let i = 0; i < s.bags.length; i++) { const o = s.bags[i]; if (!o.got && Math.abs(f.x - o.x) < 50 && onBag(p, X, Y, o)) f.bag = i; }
    if (f.vy < 0) {
      for (let i = 0; i < s.tramps.length; i++) { const o = s.tramps[i]; if (f.y < 60 && Math.abs(f.x - o.x) < 50 && lands(f, MAT, p, X, Y, floor(o.x), -1)) return { what: 'tramp', i, d: Math.abs(f.x - o.x) }; }
      if (s.plat !== null && f.x > s.plat - 50 && lands(f, FLOOR, p, X, Y, floor(s.plat), PLAT)) return { what: 'plat', i: 0, d: 0 };
      if (f.y - BODY < NET && (f.y < BODY || netAt(s, floor(f.x / 16)))) return { what: 'miss', i: 0, d: 0 };
    }
    return null;
  };
  // close is enough, but as long as he comes still nearer he comes nearer
  const lands = (f, kind, p, x, y, bx, by) => (f.soon || touches(kind, p, x, y, bx, by)) && (touches(TIGHT + kind, p, x, y, bx, by) || ++f.soon > 2);
  const above = (s, x) => { let j = -1; for (let i = 0; i < s.bars.length; i++) if (s.bars[i].px > x - 34 && (j < 0 || Math.abs(s.bars[i].px - x) < Math.abs(s.bars[j].px - x))) j = i; return j < 0 ? s.bars.length - 1 : j; };
  // up from the trampoline: he and the bar are at its lowest point at the same moment
  const bounce = (s, f, c) => {
    const j = above(s, f.x), b = s.bars[j]; let q = 0.46; const p = b.w * (c + q) + b.p, rest = (Math.ceil(p / PI) * PI - p) / b.w; q += rest;
    const Y = b.py - b.L; f.vx = (b.px - f.x) / q; f.vy = (Y - f.y + G * q * q / 2) / q; f.t = 0; f.jumped = true; f.aim = j; f.near = -1; f.wait = 0; f.soon = 0; f.asked = false; return j;
  };
  const grab = f => f.p === DIVE ? DIVE : REACH;
  const low = b => b.py - b.L - 7; // hands below this: he does not even come near the bar with his fingertips
  // how a flight ends that has begun
  const ends = (s, f, from, c, stop) => { let q = null, n = 0; while (!q && n < 170) { n++; q = fly(s, f, from, c + n * DT); if (!q && f.vy < 0 && f.y < stop) return null; } if (q) q.t = n * DT; return q; };
  // does this flight come anywhere near the bar z? Coarse and quick, never wrongly no: make() asks it before it flies for real
  const comes = (f, z, c) => { for (let t = 0; t < 1.45; t += 4 * DT) { const y = f.y + f.vy * t - G * t * t / 2, q = place(z, c + t), dx = f.x + f.vx * t - q.x, dy = y - q.y; if (dx > -54 && dx < 54 && dy > -40 && dy < 60) return true; if (f.vy - G * t < 0 && y < low(z)) return false; } return true; };
  // what comes of it if he lets go of bar i at the time c?
  const outcome = (s, i, c) => {
    const f = letGo(s.bars[i], c), z = s.bars[i + 1]; if (f.vx <= 0 || (s.plat === null && z && !s.tramps.length && !comes(f, z, c))) return null;
    const q = ends(s, f, i, c, !z || s.tramps.some(o => o.x > s.bars[i].px && o.x < z.px + 40) ? -99 : low(z));
    if (!q || q.what === 'miss' || q.what === 'cember' || (q.what === 'tramp' && above(s, f.x) <= i) || (q.what === 'bar' && q.i <= i)) return null;
    if (q.what === 'bar' && s.rings.length) { const b = s.bars[q.i], c1 = c + q.t, p = place(b, c1); let sx = f.x - p.x, sy = f.y - p.y; for (let k = 0; k < 30; k++) { if (singed(s, b, c1 + k * DT, sx, sy, grab(f))) return null; sx *= SLIP; sy *= SLIP; } }
    q.bag = f.bag; q.f = f; return q;
  };
  // on the bar b, with what is left of the slide into the grip: is he in the flames?
  const singed = (s, b, c, sx, sy, was) => {
    for (let i = 0; i < s.rings.length; i++) if (Math.abs(s.rings[i].x - b.px) < b.L + 60) { const q = place(b, c), p = holding(b, c, sx, sy, was); if (Math.abs(q.x + sx - s.rings[i].x) < 40 && burns(outline(p), floor(q.x + sx), round(q.y + sy + lift(p)), s.rings[i])) return true; }
    return false;
  };
  /* Too early or too late? The nearest moment that would have been good knows it. */
  const cause = (s, i, c) => { for (let k = 1; k < 60; k++) { if (outcome(s, i, c + k * 0.015)) return 'early'; if (outcome(s, i, c - k * 0.015)) return 'late'; } return null; };
  const cycle = s => s.T * (s.mixed ? 2 : 1);

  // ---- building -----------------------------------------------------------------------
  const pick = (r, a) => a[0] + (a[1] - a[0]) * r();
  const windows = (s, i, every, c0) => { // good moments within one cycle
    const out = [], n = Math.round(cycle(s) / (DT * every)); let run = null; c0 = c0 || 0;
    for (let k = 0; k < n * 1.5; k++) { const c = c0 + k * every * DT, q = turnRate(s.bars[i], c) > 0 ? outcome(s, i, c) : null; if (q) { if (!run) out.push(run = { a: c, b: c, all: [] }); run.b = c; run.all.push([c, q]); } else { run = null; if (k > n) break; } }
    return out;
  };
  // two good moments with a short bad one between them: there it would be luck
  const HOLE = 0.25, holes = w => { const a = w.slice().sort((x, y) => x.a - y.a); let n = 0; for (let i = 1; i < a.length; i++) if (a[i].a - a[i - 1].b < HOLE) n++; return n; };
  // the way of a flight, for everything that hangs in it: where his hands are at the time t
  const along = (f, t) => [f.x + f.vx * t, f.y + f.vy * t - G * t * t / 2];
  // does he touch it by swinging on b, without ever letting go?
  const swings = (b, test) => { for (let c = 0; c < 2 * PI / b.w; c += 5 * DT) if (test(hanging(b, c), floor(barX(b, c)), round(barY(b, c)))) return true; return false; };
  /* A ring on the way of a flight. He needs a while to get through with his whole length, and all this time there
     must be air above and below him; also for somebody who swings into it on one of the two bars. */
  const ringOn = (bars, f, end, ry) => {
    const h = hoop(ry), roof = Math.min(...h.top.lo), floors = Math.max(...h.low.hi), P = POSES[DIVE], pose = shape(P.name, P.frame), up = Math.max(...pose.hi) + P.up, down = Math.min(...pose.lo) + P.up; let best = null;
    for (let q = 0.32; q < 0.69; q += 0.06) {
      const x = f.x + f.vx * end * q; let hi = -999, lo = 999, top = -999, low = 999;
      for (let u = -19; u < 20; u += 2) { const y = along(f, (x + u - f.x) / f.vx)[1]; if (y + up > hi) hi = y + up; if (y + down < lo) lo = y + down; }
      for (const b of bars) if (Math.abs(b.px - x) < b.L + 32) for (let c = 0; c < 2 * PI / b.w; c += 5 * DT) { const s = shape('zipir.trapez', hanging(b, c)), k = floor(x) - floor(barX(b, c)) - s.x, by = barY(b, c); for (let j = Math.max(0, k - 4); j <= k + 4 && j < s.lo.length; j++) { if (s.hi[j] + by > top) top = s.hi[j] + by; if (s.lo[j] + by < low) low = s.lo[j] + by; } }
      const least = top + 5 - roof, most = low - 5 - floors; if (least > most) continue;
      const y = Math.max(least, Math.min(most, (hi + lo - roof - floors) / 2)), room = Math.min(y + roof - hi, lo - y - floors); if (room >= 2 && (!best || room > best.room)) best = { x, y, ry, room, from: 0 };
    }
    return best;
  };
  /* A bag above the swinging, on the way of as many good flights as possible: the best moment brings it for certain,
     and nobody gets it by swinging alone. */
  const bagOn = (o, w, m) => {
    const [a, b] = o.bars, every = Math.max(1, floor(w.all.length / 7)), some = w.all.filter((q, i) => i % every === 0), base = b.py - b.L; let best = null;
    for (const q of [0.5, 0.6, 0.4, 0.7, 0.78, 0.3]) for (const h of [36, 42, 30, 48, 24, 16, 8]) {
      const g = { x: a.px + (b.px - a.px) * q, y: base + h, got: false }; if (o.rings.some(r => Math.abs(r.x - g.x) < 24)) continue;
      const free = swings(a, (k, X, Y) => onBag(HANG + k, X, Y, g)) || swings(b, (k, X, Y) => onBag(HANG + k, X, Y, g)); if (free && best) continue;
      o.bags = [g]; let n = 0; for (const e of some) { const z = outcome(o, 0, e[0]); if (z && z.bag >= 0) n++; } const mid = outcome(o, 0, m[0]); o.bags = [];
      const off = 1 - n / some.length + (mid && mid.bag >= 0 ? 0 : 0.6) + (free ? 1 : 0); if (!best || off < best.off) best = { off, g }; if (off < 0.16) return g;
    }
    return best.g;
  };
  /* The next bar (or the trampoline) has to be in sight (13 pixels of it) for about a second in the time of the last long swing, and at best
     also when he lets go, on the narrowest phone too. What is missing makes a pair of bars worse. */
  const seen = (a, b, c, mat) => { const out = barX(a, c) - a.px; return (mat ? mat.x - 13 : barX(b, c)) + 1 < a.px + NARROW + forward(out) - back(out, 160 - NARROW); };
  const hidden = (a, b, c, T, mat) => { let n = 0; for (let k = 0; k < T; k += 6 * DT) if (seen(a, b, c - k, mat)) n += 6 * DT; return Math.max(0, 1 - n) + (n < 0.98 ? 0.8 : 0) + (seen(a, b, c, mat) ? 0 : 0.1); };
  // Building takes a while: this one stops after every attempt, so that Show can do it bit by bit while something else is played
  const build = function* (level, random) {
    const lv = Hand.level(level), n = lv.n, T = swingOf(n), want = windowOf(n), least = Hand.mix(n, 0.22, 0.11);
    const s = { act: 'trapeze', n, t: 0, c: 0, x: 0, v: 0, speed: 0, metre: 11, goal: 1, T, mixed: false, dots: !!lv.dots || (!lv.with && n < 2), bars: [], tramps: [], rings: [], bags: [], plat: null, on: 0, last: 0, hung: 9, turns: 0, snap: [0, 0], was: REACH, fly: null, far: 0, falls: 0, dead: null, done: null, events: [], tricks: 0, phrases: [], tight: 9 };
    const bar = (px, short, r) => { const L = short ? 40 + 6 * r() : 60 + 9 * r(), low = 90 + 9 * r(); return { px, L, py: low + L, A: short ? 0.98 : 0.9 + 0.1 * r(), w: 2 * PI / T * (short ? 1.5 : 1), p: 0, short: !!short }; };
    const first = bar(0, false, random); first.p = -PI / 2; s.bars.push(first);
    const count = Math.max(3, Math.round(lv.metres * WAY / 112) - 1);
    for (const kind of [BAR, TIGHT + BAR, BAG, MAT, TIGHT + MAT, FLOOR, TIGHT + FLOOR]) for (let p = 0; p < (kind === BAG ? HANG + 9 : POSES.length); p++) if ((p < POSES.length || p >= HANG) && !tables[kind * 40 + p]) { known(kind, p); yield; } // the first time these cost as much as an act
    const list = Hand.compose(P, lv, random, count, 0);
    for (const q of list) {
      const K = q.phrase, a = s.bars[s.bars.length - 1], i = s.bars.length - 1; let best = null;
      s.phrases.push({ id: K.id, x: a.px });
      for (let go = 0; go < 140; go++) {
        yield; const plain = go >= 60; if (plain && best && best.off < (go < 90 ? 0.5 : 0.8)) break; // nothing good found with the extra: then without it
        const b = bar(a.px + pick(random, plain ? [102, 122] : K.D), K.short && !plain, random); b.p = random() * 2 * PI;
        // alone with the two bars: which moments are good?
        const o = { bars: [a, b], tramps: [], rings: [], bags: [], plat: null, T, mixed: a.short || b.short };
        if (K.tramp && !plain) o.tramps.push({ x: b.px - 4 });
        let w = windows(o, 0, 14); if (!w.length || (best && w.every(q => q.b - q.a < want * 0.5))) continue; // a quick look first
        if (best && !o.tramps.length && w.every(q => hidden(a, b, (q.a + q.b) / 2, T) > 0.8)) continue;
        w = windows(o, 0, 6); if (!w.length) continue;
        w.sort((x, y) => (y.b - y.a) - (x.b - x.a));
        const mid = w[0].all[w[0].all.length >> 1];
        if (o.tramps.length && mid[1].what !== 'tramp') continue;
        if (K.ring && !plain) { // on the way of the best flight
          const r = ringOn(o.bars, letGo(a, mid[0]), mid[1].t, K.ring); if (!r) continue;
          o.rings.push(r); w = windows(o, 0, 6).filter(q => q.all[q.all.length >> 1][1].f.ring === 0); if (!w.length) continue; w.sort((x, y) => (y.b - y.a) - (x.b - x.a));
        }
        const m = w[0].all[w[0].all.length >> 1], wide = w[0].b - w[0].a + 6 * DT, at = angle(a, m[0]), goal = want * (K.wide || 1);
        let off = (K.tramp ? Math.max(0, Math.min(0.26, want) - wide) : Math.abs(wide - goal)) + (K.lead ? Math.max(0, K.lead[0] - at, at - K.lead[1]) : 0) + Math.max(0, (K.air || 0.44) - m[1].t) + Math.max(0, 0.24 - Math.min(...w[0].all.map(q => q[1].t))) * 0.5 + (wide < least || (wide < goal * 0.7 && !K.tramp) ? 1 : 0) + (holes(w) ? 0.6 : 0)
          + (best && best.off < 0.04 ? 0 : hidden(a, b, m[0], T, m[1].what === 'tramp' && o.tramps[0])) + (n < 2 && i === 0 && !(seen(a, b, m[0]) && seen(a, b, m[0] - 0.2)) ? 0.6 : 0); // the first of all bars is in the picture when the world waits for the finger; the mat makes that moment earlier
        if (best && off >= best.off) continue;
        let mat = null; if (n < 2 && i === 0) { // the very first distance forgives everything: whoever is too early for the bar comes down on the mat
          for (const q of [-8, 8, -16, 0, -24, 16]) { yield; if (!holes(windows({ ...o, tramps: [{ x: b.px + q }] }, 0, 1))) { mat = { x: b.px + q }; break; } }
          if (!mat) { mat = { x: b.px - 8 }; off += 0.6; if (best && off >= best.off) continue; }
        }
        let whole = true; for (let c = w[0].a; c < w[0].b && whole; c += 2 * DT) whole = !!outcome(o, 0, c); // no hole in the middle
        if (!whole && best) continue;
        best = { off: off + (whole ? 0 : 2), b, o, m, wide, w: w[0], mat };
        if (best.off < 0.04) break;
      }
      const b = best.b; s.bars.push(b); s.tight = Math.min(s.tight, best.wide); if (!best.o.tramps.length) s.tricks++; if (b.short) s.mixed = true;
      if (best.o.tramps.length) s.tramps.push(best.o.tramps[0]); if (best.o.rings.length) s.rings.push(Object.assign({ seed: Math.floor(random() * 9) }, best.o.rings[0], { from: i }));
      if (K.bag) { s.bags.push(Object.assign(bagOn(best.o, best.w, best.m), { seed: Math.floor(random() * 99) })); s.tricks++; }
      if (best.mat) s.tramps.push(best.mat);
    }
    const z = s.bars[s.bars.length - 1]; let far = 118; const o = { bars: [z], tramps: [], rings: [], bags: [], T, mixed: z.short }; do { far -= 3; o.plat = z.px + far; } while (far > 80 && !windows(o, 0, 6).some(q => q.b - q.a > 0.31));
    s.plat = o.plat; s.goal = s.plat - 46; // the picture is a little behind him, the last metre counts when he lands
    s.metre = s.goal / lv.metres; s.phrases.push({ id: 'son', x: z.px });
    return s;
  };
  const make = (level, random) => { const b = build(level, random); let q; do q = b.next(); while (!q.done); return q.value; };

  /* The picture that touched the ring stands still for a moment. Who has missed the bar flies on exactly as before (dead.fly) until he is below
     everything that swings there: only then he may stop in the air and wave, and no bar goes through him. */
  const CLEAR = 76;
  const fall = (s, by, how, f) => { s.dead = { by, how, t: 0, x: f.x, y: f.y, vx: f.vx, vy: f.vy, pose: pose(s), fly: by === 'ag' && f.y > CLEAR ? { ...f } : null, low: 0, joke: (s.falls++ + s.last) % 3 }; s.fly = null; s.on = -1; s.events.push({ name: 'fall', by, how, x: f.x, y: Math.max(8, f.y - 13) }); };
  const take = (s, i) => { const o = s.bags[i]; o.got = true; s.events.push({ name: 'bag', x: o.x, y: o.y }); };
  // where his hands are. snap: what is left of the way from where he touched the bar into the grip
  const hands = s => s.fly ? [s.fly.x + s.fly.sx, s.fly.y + s.fly.sy] : s.on >= 0 ? [barX(s.bars[s.on], s.c) + s.snap[0], barY(s.bars[s.on], s.c) + s.snap[1]] : [s.x, PLAT + BODY];

  const step = (s, dt, input) => {
    s.t += dt; s.c += dt; s.hung += dt;
    let to = s.x; s.snap[0] *= SLIP; s.snap[1] *= SLIP; // from where he touched the bar he slides into the grip
    if (s.dead) {
      const d = s.dead; d.t += dt; s.v *= 1 - 7 * dt; s.x += s.v * dt; s.speed = 0;
      if (d.fly) { const f = d.fly, q = fly(s, f, s.last, s.c); if (q || f.y < CLEAR) { d.fly = null; d.low = d.t; d.x = f.x + f.sx; d.y = f.y; d.vx = f.vx; d.vy = f.vy; } }
      return;
    }
    if (s.done) { const d = s.done; d.t += dt; if (d.t > 0.12) d.x = Math.min(s.plat + 26, d.x + 62 * dt); d.up *= SLIP; if (d.x < s.plat) d.x += (s.plat - d.x) * 16 * dt; // who only got hold of the edge climbs up
      s.x += Math.max(0, d.x - s.x) * Math.min(1, 5 * dt); s.speed = 0; return; }
    if (s.on >= 0) {
      const b = s.bars[s.on]; to = b.px;
      if (input.down && s.hung > 0.06) {
        s.fly = letGo(b, s.c); s.fly.from = s.c; s.fly.sx = s.snap[0]; s.fly.sy = s.snap[1]; s.last = s.on; s.on = -1; s.fly.back = s.fly.vx <= 0;
        s.events.push({ name: 'release', x: s.fly.x, y: s.fly.y }, { name: 'danger', what: 'trapez' });
      } else { const a = b.w * s.c + b.p, k = Math.floor(a / PI + 0.5); if (k !== s.beat) { s.beat = k; s.events.push({ name: 'swing', side: k & 1 }); if (++s.turns % 10 === 0) s.events.push({ name: 'talk', text: LAZY[(s.turns / 10 - 1) % LAZY.length] }); } } // for the ear: once at each end
      if (s.on >= 0) for (let i = 0; i < s.bags.length; i++) { const o = s.bags[i], p = holding(b, s.c, s.snap[0], s.snap[1], s.was); if (!o.got && Math.abs(o.x - b.px) < 150 && onBag(p, floor(barX(b, s.c) + s.snap[0]), round(barY(b, s.c) + s.snap[1] + lift(p)), o)) take(s, i); }
      if (s.on >= 0 && s.rings.length && singed(s, b, s.c, s.snap[0], s.snap[1], s.was)) { const h = hands(s), v = b.L * turnRate(b, s.c), a = angle(b, s.c); s.last = s.on; return fall(s, 'cember', 'late', { x: h[0], y: h[1], vx: v * Math.cos(a), vy: v * Math.sin(a) }); }
    } else if (s.fly) {
      const f = s.fly, bag = f.bag, q = fly(s, f, s.last, s.c); to = Math.min(f.x, s.last + 1 < s.bars.length ? s.bars[s.last + 1].px : s.plat);
      if (f.bag !== bag && f.bag >= 0) take(s, f.bag);
      if (f.ring >= 0 && !f.lit) { f.lit = true; s.rings[f.ring].lit = s.t; }
      if (f.lit && !f.rung && (q ? q.what !== 'cember' : f.x > s.rings[f.ring].x + 19)) { f.rung = true; s.events.push({ name: 'trick', text: 'Çemberden!', x: f.x, y: f.y - 40, points: 120 }); }
      if (q && q.what === 'bar') {
        const b = s.bars[q.i]; s.on = q.i; s.hung = 0; s.turns = 0; s.snap = [f.x + f.sx - barX(b, s.c), f.y + f.sy - barY(b, s.c)]; s.was = grab(f); s.fly = null; s.beat = undefined;
        s.events.push({ name: 'catch', x: f.x, y: f.y });
        if (!f.jumped) {
          if (f.t > 0.74 && q.i > s.far) s.events.push({ name: 'trick', text: 'Çift takla!', x: f.x, y: f.y - 44, points: 150 });
          if (q.i > s.far) s.events.push({ name: q.d <= FINE ? 'perfect' : q.d > 20 ? 'near' : 'pass', text: 'Tam tuttun!', what: 'trapez', can: true, x: f.x, y: f.y - 46, margin: 29 - q.d });
        } else if (s.on > s.far) s.events.push({ name: 'pass', what: 'trambolin', x: f.x, y: f.y });
        s.far = Math.max(s.far, s.on);
      } else if (q && q.what === 'tramp') { const o = s.tramps[q.i], on = Math.max(o.x - 13, Math.min(o.x + 13, f.x)); o.sag = round(f.x + f.sx - o.x); f.sy = Math.min(f.sy, TRAMPY - 4 - f.y - lift(f.p)); /* his feet stay on the mat while it gives way */ f.sx += f.x - on; f.x = on; bounce(s, f, s.c); o.hit = s.t; s.events.push({ name: o.used ? 'toss' : 'bounce', x: f.x, y: TRAMPY }); o.used = true; } // points only once
      else if (q && q.what === 'plat') { s.done = { t: 0, x: f.x, up: Math.min(0, f.y - BODY - PLAT) }; s.fly = null; s.events.push({ name: 'land', x: f.x, y: PLAT }); if (Math.abs(f.x - s.plat - 23) <= 9) s.events.push({ name: 'perfect', text: 'Tam ortasına!', what: 'kursu', x: f.x, y: PLAT + 20 }); else if (s.done.up < -12) s.events.push({ name: 'near', x: f.x, y: PLAT + 20, margin: 3 }); s.events.push({ name: 'finish', x: s.goal, y: PLAT }); }
      else if (q && q.what === 'cember') return fall(s, 'cember', cause(s, s.last, f.from) || 'late', f);
      else if (q) return fall(s, 'ag', cause(s, s.last, f.from) || (f.back ? 'late' : 'early'), f);
      else if (f.vy < -70 && !f.asked && f.y < (s.bars[s.last + 1] ? low(s.bars[s.last + 1]) : PLAT + BODY)) { // nothing left that could help? Then do not wait for the net
        f.asked = true; const e = ends(s, { ...f }, s.last, s.c, -99);
        if (!e || e.what === 'miss') return fall(s, 'ag', cause(s, s.last, f.from) || (f.back ? 'late' : 'early'), f);
      }
    }
    // the picture follows; it only goes back when he holds the bar behind him
    const v = Math.max(s.on >= 0 ? -200 : 0, Math.min(300, (to - s.x) * 5.5)); s.v += (v - s.v) * Math.min(1, 14 * dt); s.x += s.v * dt; s.speed = s.v;
  };

  const resume = (s, x) => {
    let i = 0; for (let j = 0; j < s.bars.length; j++) if (s.bars[j].px <= x + 2) i = j;
    i = Math.max(i, s.far); s.on = s.last = s.far = i; s.fly = null; s.dead = null; s.hung = 0; s.turns = 0; s.snap = [0, 0]; s.beat = undefined;
    s.x = s.bars[i].px; s.v = 0; s.speed = 0;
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
      if (greed) { let run = null, top = null; for (const [c, o] of q.all) { const g = (o.what === 'bar' && !o.f.jumped && o.d <= FINE * 0.6 ? 1 : 0) + (o.bag >= 0 ? 1.5 : 0); if (g && run && run.g === g) run.b = c; else run = g ? { a: c, b: c, g } : null; if (run && (!top || (run.b - run.a) * run.g > (top.b - top.a) * top.g)) top = run; } if (top && top.b - top.a > 0.035 - 0.02 * greed) { a = top.a; b = top.b; gain = top.g; } }
      const wait = (a + b) / 2 - s.c, v = Math.min(0.3, q.b - q.a) * 2 + gain * greed * 0.2 - wait * 0.12 - (q.b - q.a < 0.06 ? 1 : 0) - (wait < 0.25 ? 0.4 : 0);
      if (!best || v > best.v) best = { v, in: wait, room: q.b - q.a };
    }
    return best ? { in: best.in, hold: 0.08, room: best.room } : { in: 0, hold: 0.08, room: 0, lost: true };
  };

  // ---- picture ---------------------------------------------------------------------
  const layout = view => { if (view.upright) view.hero = Math.round(view.W * 0.25); };
  /* On an upright phone the picture leans back with him, so that he never swings out of it, and
     forward with him, so that the next bar is in sight when he has to let go. */
  const lean = (s, view) => {
    const out = (s.dead ? s.dead.x : s.done ? s.done.x : hands(s)[0]) - s.x, calmer = Math.max(0, 1 - 2.5 * (s.dead ? s.dead.t : s.done ? s.done.t : 0));
    return back(out, view.hero) - (view.upright ? forward(out) * calmer : 0);
  };
  const draw = (s, view) => {
    const S = root.Sprites, X = root.Pixels, C = X.PAL, g = view.g, gy = view.ground, f8 = Math.floor(view.t * 9);
    const e = s.dead || s.done ? 0 : view.ahead, c = s.c + e, ox = view.hero - Math.floor(view.x), sx = w => Math.floor(w) + ox, sy = y => gy - Math.round(y);
    // net with holes for the trampolines, towers at both ends
    for (let i = Math.floor(-ox / 16) - 1; i < (view.W - ox) / 16 + 1; i++) { if (!netAt(s, i)) continue; S.draw(g, 'ag', 0, i * 16 + ox, sy(NET)); }
    for (const o of s.tramps) { const px = sx(o.x); if (px > -30 && px < view.W + 30) S.draw(g, 'trambolin', s.t - (o.hit || -9) < 0.05 ? 1 : s.t - (o.hit || -9) < 0.25 ? 2 : 0, px, gy + 1, { look: { at: Math.max(-11, Math.min(11, o.sag >> 1 << 1)) } }); }
    const start = sx(-74), end = sx(s.plat + 4); if (start > -20) S.draw(g, 'kule', 0, start, sy(PLAT), { look: { h: PLAT } });
    if (end < view.W + 20) { S.draw(g, 'kule', 0, end + 6, sy(PLAT), { look: { h: PLAT } }); S.draw(g, 'kule', 0, end + 32, sy(PLAT), { look: { h: PLAT } }); S.draw(g, 'bayrak', f8, end + 42, sy(PLAT)); }
    // metres on the edge of the ring, but never in front of a trampoline: one has to see where it ends
    for (let i = 0; i < Math.round(s.goal / s.metre / 10); i++) { const px = sx(i * 10 * s.metre); if (px < -16 || px > view.W + 16 || s.tramps.some(o => Math.abs(o.x - i * 10 * s.metre) < 42)) continue; const n = Math.round(s.goal / s.metre) - i * 10; S.draw(g, 'tabela', 0, px, gy + 12, { look: { n, last: n <= 10 ? 1 : 0 } }); }
    for (const o of s.rings) half(S, g, o, sx(o.x), sy(o.y), f8, false, s);
    for (const o of s.bags) { const px = sx(o.x); if (o.got || px < -20 || px > view.W + 20) continue; const b = Math.round(Math.sin(view.t * 2.2 + o.seed) * 1.2); S.draw(g, 'balon', 0, px, sy(o.y) - 7 + b, { look: { hue: 'r' } }); S.draw(g, 'kese', f8 >> 1, px, sy(o.y) + b); }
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
    hero(s, view, S, g, sx, sy);
    for (const o of s.rings) half(S, g, o, sx(o.x), sy(o.y), f8, true, s);
  };
  const half = (S, g, o, x, y, f, front, s) => { if (x < -20 || x > 460) return; const lit = o.lit && s.t - o.lit < 0.35; if (!front) { g.fillStyle = root.Pixels.PAL.e; for (let q = 0; q < y - o.ry - 2; q++) if (q % 4 !== 3) g.fillRect(x, q, 1, 1); } S.draw(g, 'cember', (f + o.seed + (lit ? 3 : 0)) & 3, x, y, { look: { ry: o.ry, front, lit: lit ? 1 : 0 } }); };
  // first town: the way he would fly if he let go now. Light = he gets there
  const dots = (s, c, g, C, sx, sy) => {
    const b = s.bars[s.on]; if (turnRate(b, c) < 0.35) return; const good = outcome(s, s.on, c), f = letGo(b, c), end = good ? good.t : 0.6;
    for (let t = 0.09; t < end; t += 0.085) { const x = sx(f.x + f.vx * t), y = sy(f.y - 10 + f.vy * t - G * t * t / 2); const q = good ? 3 : 2; g.fillStyle = C.k; g.fillRect(x - 1, y - 1, q + 2, q + 2); g.fillStyle = good ? C.w : C.e; g.fillRect(x, y, q, q); }
  };
  /* What he looks like now, only from the state: [{name, frame, x, y, soot}], y = height of the foot point.
     Rules and picture take the same, see flying() and hanging(). */
  const pose = s => {
    if (s.dead) {
      const d = s.dead, q = d.t - d.low, f = floor(q * 12), net = NET - 6; let x = floor(d.x), y = round(d.y) - 13;
      if (!d.t) return d.pose;
      if (d.fly) { const P = POSES[d.fly.p]; return [{ name: P.name, frame: P.frame, x: d.fly.x + d.fly.sx, y: d.fly.y + d.fly.sy + P.up }]; }
      if (d.by === 'cember') { y = round(d.pose[0].y - q * q * 420); x += round(d.vx * 0.12 * q); return [{ name: y > net + 6 ? 'zipir.tumble' : 'zipir.net', frame: f, x, y: Math.max(y, net), soot: true }]; }
      const hold = d.joke === 2 || d.y < CLEAR - 12 ? 0 : 0.15; // for a moment he does not believe it
      if (q < hold) return [{ name: d.joke ? 'zipir.wave' : 'zipir.air', frame: d.joke ? f >> 1 : f, x: x + round(q * 30), y: y - 12 }];
      const p = q - hold, fallen = y - 12 - (hold ? 0 : Math.max(0, -d.vy) * p) - 900 * p * p, T = Math.max(0.01, Math.sqrt(Math.max(1, y - 12 - net) / 900)); x += round(hold ? 5 : d.vx * 0.5 * p);
      if (fallen > net) return [{ name: d.joke === 1 ? 'zipir.down' : 'zipir.tumble', frame: f, x, y: fallen }];
      const a = p - T, up = Math.max(0, 130 * a - 420 * a * a); return [{ name: up > 3 ? 'zipir.tumble' : 'zipir.net', frame: f >> 1, x, y: net + up }];
    }
    if (s.done) { // who came to the edge with his arms only pulls himself up first
      const d = s.done, there = d.x >= s.plat + 25.5; if (d.up < -5 || d.x < s.plat - 10) return [{ name: 'zipir.uc', frame: 1, x: d.x, y: PLAT + d.up + 17 }];
      return [{ name: d.t < 0.1 ? 'zipir.crouch' : there ? (d.t > 1.2 ? 'zipir.bow' : 'zipir.cheer') : 'zipir.walk', frame: there ? floor(d.t * 5) : floor(d.t * 11), x: d.x, y: PLAT + d.up }];
    }
    if (s.on >= 0) { const b = s.bars[s.on], p = holding(b, s.c, s.snap[0], s.snap[1], s.was), P = p < HANG ? POSES[p] : { name: 'zipir.trapez', frame: p - HANG }; return [{ name: P.name, frame: P.frame, x: barX(b, s.c) + s.snap[0], y: barY(b, s.c) + s.snap[1] + lift(p) }]; }
    const f = s.fly, P = POSES[flying(s, f, s.last, s.c)]; return [{ name: P.name, frame: P.frame, x: f.x + f.sx, y: f.y + f.sy + P.up }];
  };
  const hero = (s, view, S, g, sx, sy) => { // between two steps he is a little further
    if (view.blink && !s.dead) return; const e = s.dead || s.done ? 0 : view.ahead, f = s.fly, z = e ? { ...s, c: s.c + e, fly: f && { ...f, x: f.x + f.vx * e, y: f.y + f.vy * e } } : s;
    for (const p of pose(z)) S.draw(g, p.name, p.frame, sx(p.x), sy(p.y), { look: S.look('zipir', view.costume, p.soot ? { soot: 1 } : undefined) });
  };

  const api = {
    fly, letGo, barX, barY, flying, hanging, POSES, hoop, burns, touches, bounce, turnRate, // for the tests
    lean, pose, id: 'trapeze', share: 0.32, name: 'Trapez', tune: 'trapez', signs: false, layout, make, build, step, draw, bot, resume, clone, ready, key, guess: 2, airy: true, head: s => hands(s)[1] + 6, hands, outcome, windows, cycle, angle, phrases: P,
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

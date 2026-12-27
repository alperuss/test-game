/* Hand: what all acts share and what must be the same in node and on a phone.
   Seeded chance, the jump, levels, phrases, and a planner that looks ahead with
   the real rules of an act. No clock, no DOM, no Math.random. */
(function (root) {
  'use strict';
  const DT = 1 / 120;

  // ---- chance from a seed ---------------------------------------------------
  const hash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const random = seed => {
    let a = (typeof seed === 'number' ? seed : hash(seed)) >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    r.pick = list => list[Math.floor(r() * list.length)];
    r.range = (lo, hi) => lo + (hi - lo) * r();
    r.chance = p => r() < p;
    return r;
  };

  // ---- the jump -------------------------------------------------------------
  // One jump for all acts, so that the finger learns it once. Pixels and seconds.
  // Shortest tap about 34 high and 0.53 s, full hold 53 high and 0.83 s.
  const J = {
    v0: 236,      // speed at take-off
    hold: 520,    // gravity while the finger stays down
    cut: 1350,    // gravity on the way up after letting go
    fall: 760,    // gravity on the way down: heavier, so landing feels sure
    floor: 420,   // fastest fall
    least: 0.1,   // the quickest tap counts as held this long: a thumb is down for 0.05 to 0.09 s only
    buffer: 0.12, // a touch this long before landing still counts
    coyote: 0.09  // a touch this long after losing the ground still counts
  };
  const body = () => ({ y: 0, vy: 0, air: false, hold: false, buffer: 0, coyote: 0, airTime: 0 });
  /* One step of a jumping body. input {down, up, held}. opts {v0, noJump}.
     Returns 'jump' in the step of take-off. The act decides about landing and
     calls land(b, y). */
  const move = (b, input, dt, opts) => {
    let ev = null;
    const j = (opts && opts.jump) || J;
    if (input.down) b.buffer = j.buffer; else if (b.buffer > 0) b.buffer -= dt;
    if (b.air && b.coyote > 0) b.coyote -= dt;
    if (b.buffer > 0 && (!b.air || b.coyote > 0) && !(opts && opts.noJump)) {
      b.vy = (opts && opts.v0) || j.v0; b.air = true; b.hold = true; b.buffer = 0; b.coyote = 0; b.airTime = 0; ev = 'jump';
    }
    if (!input.held && b.airTime >= j.least) b.hold = false;
    if (b.air) {
      const g = b.vy > 0 ? (b.hold ? j.hold : j.cut) : j.fall;
      // half step before and after: same curve for any step length
      b.y += b.vy * dt - g * dt * dt / 2;
      b.vy = Math.max(-j.floor, b.vy - g * dt);
      b.airTime += dt;
      if (b.vy <= 0) b.hold = false;
    }
    return ev;
  };
  const land = (b, y) => { b.y = y; b.vy = 0; b.air = false; b.hold = false; b.coyote = 0; };
  // thrown up by something: no holding, an act may allow it with hold = true
  const toss = (b, v, hold) => { b.vy = v; b.air = true; b.hold = !!hold; b.airTime = 0; b.coyote = 0; };

  /* The last jump of an act, onto the platform behind the finish. Whoever crosses its edge in the air flies on
     and comes down where he comes down: near the middle is perfect. Whoever just runs on is helped up
     and gets nothing. Nobody dies here. p = {up: height, mid: middle behind the finish, far: end}.
     Answers true when he is on it. Call it when x has reached the goal. */
  const arrive = (s, h, p) => {
    if (h.air && (h.vy > 0 || h.y > p.up)) { s.x = Math.min(s.x, s.goal + p.far); return false; }
    const flew = h.air && h.y > p.up - 9, d = s.x - s.goal - p.mid;
    if (flew) { land(h, p.up); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: p.up }); s.events.push(Math.abs(d) <= 9 ? { name: 'perfect', text: 'Tam ortasına!', what: 'kursu', x: s.x, y: p.up + 14 } : { name: 'trick', text: 'Kürsüye!', points: 100, x: s.x, y: p.up + 34 }); }
    else if (p.up && h.y < p.up) { h.y = Math.max(0, h.y); toss(h, 150); }
    s.done = { t: 0, x: Math.max(s.x, s.goal + 34) }; s.events.push({ name: 'finish', x: s.goal, y: 12 }); return true;
  };

  // ---- levels ---------------------------------------------------------------
  // level: a number, or {n, with: [...], metres, ...}. n may go above 10 in the endless show.
  const level = l => {
    const o = typeof l === 'number' ? { n: l } : Object.assign({}, l || {});
    o.n = Math.max(1, +o.n || 1); o.with = o.with || null; o.metres = o.metres || 100;
    return o;
  };
  const mix = (n, a, b) => a + (b - a) * Math.min(1, Math.max(0, (n - 1) / 9));

  /* Phrases: [{id, from, to, need, len, things}] in beats. Order follows a curve
     of tension: easy, easy, middle, breath, hard ... never the same one twice in a
     row. Returns a list of {phrase, at} with `at` in beats.
     end(phrase): beats until its last thing is met. With it the stretch reaches right up to the
     last beat, what is left over is spread between the phrases: no empty run before the platform. */
  const compose = (list, lv, r, beats, lead, end) => {
    const fits = (p, at) => at + (end ? end(p) : p.len) <= beats;
    const can = list.filter(p => lv.n >= (p.from || 1) && lv.n <= (p.to || 99) && (!p.need || (lv.with && lv.with.includes(p.need)) || (!lv.with && lv.n >= (p.free || p.from || 1))));
    const hard = can.map(p => p.hard || 1), top = Math.max.apply(null, hard), low = Math.min.apply(null, hard);
    const CURVE = [0, 0.35, 0.6, 0.15, 0.75, 1, 0.1, 0.55, 0.85, 1, 0.2, 0.9];
    const out = []; let at = lead, i = 0, last = null, before = null;
    const wanted = lv.with ? can.filter(p => p.need) : [], often = new Map(), times = p => often.get(p) || 0, isNew = p => lv.fresh && lv.fresh.includes(p.need);
    while (true) {
      const aim = low + (top - low) * CURVE[i % CURVE.length] * (0.72 + 0.28 * r());
      let pool = can.filter(p => p !== last && fits(p, at));
      if (!pool.length) pool = can.filter(p => fits(p, at));
      if (!pool.length) break;
      // what the level is about must really come, about every second time, but nothing too often
      const fresh = wanted.filter(p => p !== last && fits(p, at) && times(p) < (isNew(p) ? 4 : 2) && Math.abs((p.hard || 1) - aim) < 2.2);
      if (fresh.length && i > 0 && i % 2 === 1) pool = fresh;
      const w = pool.map(p => Math.exp(-Math.abs((p.hard || 1) - aim) * 1.1) * (p === before ? 0.35 : 1) * Math.pow(0.65, times(p)) * (p.weight || 1));
      let sum = 0; for (const q of w) sum += q;
      let t = r() * sum, k = 0; while (k < w.length - 1 && (t -= w[k]) > 0) k++;
      out.push({ phrase: pool[k], at }); at += pool[k].len; before = last; last = pool[k]; often.set(last, times(last) + 1); i++;
    }
    if (end && out.length > 1) { const z = out[out.length - 1], over = beats - z.at - end(z.phrase); out.forEach((q, j) => { q.at += over * j / (out.length - 1); }); }
    return out;
  };

  // ---- looking ahead with the real rules ------------------------------------
  const NONE = { down: false, up: false, held: false };
  const HOLDS = [0.08, 0.15, 0.22, 0.32, 0.5];
  // runs a copy of the state: press after `wait` steps, hold for `hold` steps, stop when it is settled
  const trial = (act, from, wait, hold, horizon) => {
    const s = act.clone(from); s.events = [];
    let jumped = wait < 0, settled = 0, perfect = 0, bag = 0, i = 0;
    const end = horizon;
    for (; i < end; i++) {
      const k = i - wait, inp = wait < 0 ? NONE : { down: k === 0, up: k === hold, held: k >= 0 && k < hold };
      act.step(s, DT, inp);
      for (const e of s.events) { if (e.name === 'perfect') perfect++; if (e.name === 'bag') bag++; if (e.name === 'jump') jumped = true; }
      s.events.length = 0;
      if (s.dead) return { alive: false, at: i, perfect, bag, state: s };
      if (s.done) break;
      if (wait >= 0 && jumped && k > hold && act.ready(s)) { if (++settled > 10) break; } else settled = 0;
    }
    return { alive: true, at: i, perfect, bag, state: s };
  };
  /* What a careful player would do now. null = nothing to do soon.
     Otherwise {in: seconds until the touch, hold: seconds, room: seconds of slack}.
     skill.greed 0..1: goes for the exact middle and the bags when there is room. */
  const plan = (act, state, skill, depth) => {
    skill = skill || {}; depth = depth === undefined ? 1 : depth;
    const H = Math.round((skill.ahead || 1.9) / DT), every = depth ? 3 : 4;
    const idle = trial(act, state, -1, 0, H);
    const greed = skill.greed || 0;
    if (idle.alive && !(greed && act.tempts && act.tempts(state))) return null;
    const last = idle.alive ? H - 100 : idle.at, wins = [], holds = act.holds || HOLDS, runs = holds.map(() => null);
    const base = act.clone(state); base.events = [];
    for (let w = 0; w <= last; w += every) { // the waiting is walked only once
      for (let j = 0; j < holds.length; j++) {
        const t = trial(act, base, 0, Math.round(holds[j] / DT), 220);
        if (t.alive && act.onward && !t.bag && !act.onward(state, t.state)) t.alive = false;
        if (!t.alive) { runs[j] = null; continue; }
        if (!runs[j]) { runs[j] = { h: holds[j], a: w, b: w, fine: [] }; wins.push(runs[j]); }
        runs[j].b = w; const v = t.perfect * 1.2 + t.bag; if (v) runs[j].fine.push([w, v]);
      }
      for (let i = 0; i < every; i++) act.step(base, DT, NONE);
      base.events.length = 0; if (base.dead || base.done) break;
    }
    if (!wins.length) return { in: 0, hold: 0.5, room: 0, lost: true };
    const cand = [];
    for (const w of wins) {
      const wide = (w.b - w.a + every) * DT;
      cand.push({ w: (w.a + w.b) >> 1, h: w.h, room: wide, gain: 0 });
      if (greed && w.fine.length) { // longest run of good take-offs inside this window
        let best = null, cur = null;
        for (const f of w.fine) { if (cur && f[0] - cur.b <= every && f[1] === cur.v) cur.b = f[0]; else { cur = { a: f[0], b: f[0], v: f[1] }; } if (!best || (cur.b - cur.a) * cur.v > (best.b - best.a) * best.v || (cur === best)) best = cur; }
        cand.push({ w: (best.a + best.b) >> 1, h: w.h, room: Math.min(wide, (best.b - best.a + every) * DT), gain: best.v });
      }
    }
    const worth = c => Math.min(c.room, 0.34) + c.gain * greed * 0.32 * Math.min(1, c.room / 0.05);
    cand.sort((a, b) => worth(b) - worth(a));
    if (depth > 0) {
      let best = null;
      for (const c of cand.slice(0, 5)) { // a jump that leads into a trap is no plan
        const t = trial(act, state, c.w, Math.round(c.h / DT), c.w + 220);
        const next = t.alive && !t.state.done ? plan(act, t.state, { ahead: 1.5 }, depth - 1) : null;
        const v = worth(c) + (next ? Math.min(next.room, 0.3) * 0.8 - (next.lost ? 1 : 0) : 0.25);
        if (!best || v > best.v) best = { v, c };
      }
      cand[0] = best.c;
    }
    const c = cand[0];
    return { in: c.w * DT, hold: c.h, room: c.room, gain: c.gain };
  };

  /* The moment for the very first touch: one at which a short tap helps as well as a long hold,
     rather early in the longest such stretch. It has to carry him over the thing: a jump that comes
     down in front of it would teach the wrong time. null = nothing has to be done soon. */
  const moment = (act, state) => {
    const idle = trial(act, state, -1, 0, 228); if (idle.alive) return null;
    const base = act.clone(state); base.events = []; let run = null, best = null;
    for (let w = 0; w <= idle.at; w += 6) {
      const ok = [8, 20, 36, 60].filter(h => { const t = trial(act, base, 0, h, 220); return t.alive && (act.onward ? act.onward(state, t.state) : t.state.x > idle.state.x); });
      if (ok.length && run && run.n === ok.length) run.b = w; else run = ok.length ? { a: w, b: w, n: ok.length, h: ok[0] } : null;
      if (run && (!best || run.n > best.n || (run.n === best.n && run.b - run.a > best.b - best.a))) best = run;
      for (let i = 0; i < 6; i++) act.step(base, DT, NONE); base.events.length = 0; if (base.dead || base.done) break;
    }
    return best ? { in: (best.a + (best.b - best.a) * 0.3) * DT, hold: best.h * DT } : { in: 0, hold: 0.5, lost: true };
  };

  root.Acts = root.Acts || {};
  root.Hand = { DT, random, J, body, move, land, toss, arrive, level, mix, compose, trial, plan, moment, NONE };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Hand;
})(typeof globalThis !== 'undefined' ? globalThis : window);

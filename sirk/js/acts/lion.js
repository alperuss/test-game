/* Act 1, "Alevli çember": Minnoş runs, Zıpır sits on him.
   Everything is written for the moment of meeting: a thing has `at`, the place
   where the lion and the thing are side by side, and k, how fast it comes
   compared with the lion. Where it is before and after follows from that. So a
   phrase keeps its rhythm whatever the speeds, and going on from a sign needs
   nothing but setting x back. */
(function (root) {
  'use strict';
  const Hand = root.Hand;

  const METRE = 22, BODY = 7, TALL = 32, MID = 20;
  // rings: middle, half of the opening. `lo` = lower edge of the opening
  const RING = {
    ring: { cy: 53, ry: 39 },   // on a cart, the normal one
    high: { cy: 62, ry: 37 },   // on a high cart, wants a hold
    low: { cy: 43, ry: 28 },    // the small one: a short tap goes through, a long one always burns the hat
    bag: { cy: 74, ry: 27 },    // hangs from balloons, with a bag; one may also run under it
    gift: { cy: 66, ry: 0 },    // only the balloons and the bag, for the first town: nothing burns
    swing: { cy: 57, ry: 35 }   // on a chain like a yo-yo
  };
  const MERCY = 4, REST = 1.15; // REST: seconds between the last thing and the platform
  const DECK = { up: 12, mid: 33, far: 52 };

  // ---- phrases, times in beats ------------------------------------------------
  // [what, beat, speed class, more]. s = slow, m = middle, f = fast, 0 = stands still
  const P = [
    { id: 'tek', from: 1, len: 4, hard: 1, things: [['ring', 2, 's']] },
    { id: 'tek hizli', from: 1, len: 4, hard: 1.6, things: [['ring', 2, 'm']] },
    { id: 'mangal', from: 1, len: 3.5, hard: 1, things: [['bowl', 2, 0]] },
    { id: 'ilk kese', from: 1, to: 1.9, len: 4.2, hard: 1.4, weight: 1.6, things: [['gift', 2, 0]] },
    { id: 'kese', from: 2, len: 4.5, hard: 1.4, weight: 1.3, things: [['bag', 2, 's']] },
    { id: 'cember mangal', from: 1, len: 7, hard: 2, things: [['ring', 2, 's'], ['bowl', 5, 0]] },
    { id: 'uc adim', from: 2, len: 9, hard: 2.6, things: [['bowl', 2, 0], ['ring', 4.5, 'm'], ['bowl', 7, 0]] },
    { id: 'kese yolu', from: 2, len: 7.5, hard: 2.8, things: [['ring', 2, 'm'], ['bag', 5, 'm']] },
    { id: 'yuksek', from: 2, len: 4.5, hard: 2.4, things: [['high', 2, 'm']] },
    { id: 'genis ates', from: 3, len: 5, hard: 3.2, things: [['bowl', 2, 0], ['bowl', 2, 0, { dx: 17 }]] },
    { id: 'cifte', from: 3, len: 5, hard: 3.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.27 }]] },
    { id: 'once hizli', from: 3, len: 7, hard: 3.8, things: [['ring', 2, 'f'], ['ring', 4.6, 's']] },
    { id: 'alcak', from: 3, need: 'low', free: 3, len: 4.5, hard: 3, weight: 1.6, things: [['low', 2, 's']] },
    { id: 'arasina bas', from: 4, need: 'pair', free: 4, len: 7, hard: 4.8, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.92 }]] },
    { id: 'alcak yuksek', from: 5, need: 'low', free: 5, len: 7.5, hard: 5, weight: 1.6, things: [['low', 2, 'm'], ['high', 4.6, 'm']] },
    { id: 'yoyo', from: 4, need: 'swing', free: 5, len: 5, hard: 4.4, things: [['swing', 2.5, 's']] },
    { id: 'yoyo mangal', from: 6, need: 'swing', free: 6, len: 8, hard: 6, things: [['swing', 2.5, 'm'], ['bowl', 5.2, 0]] },
    { id: 'sek sek', from: 5, len: 8, hard: 6.2, things: [['bowl', 2, 0], ['bowl', 3.95, 0], ['ring', 6, 'm']] },
    { id: 'kese ile cember', from: 5, len: 8, hard: 5.2, things: [['bag', 2, 'm'], ['ring', 4.4, 'f']] },
    { id: 'uclu', from: 7, need: 'pair', free: 7, len: 9, hard: 7.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.9 }], ['ring', 2, 'm', { dt: 1.8 }]] },
    { id: 'cifte ve mangal', from: 6, len: 8, hard: 6.4, things: [['ring', 2, 'm'], ['ring', 2, 'm', { dt: 0.27 }], ['bowl', 4.5, 0]] },
    { id: 'yagmur', from: 7, need: 'low', free: 7, len: 9.5, hard: 7.6, weight: 1.5, things: [['ring', 2, 'f'], ['low', 4.1, 'm'], ['high', 6.3, 'm']] },
    { id: 'yoyo cifte', from: 8, need: 'swing', free: 8, len: 8.5, hard: 8, things: [['swing', 2.5, 'm'], ['swing', 5.2, 'm']] },
    { id: 'sekerek', from: 8, len: 9, hard: 8.4, things: [['bowl', 2, 0], ['ring', 3.8, 'f'], ['bowl', 5.5, 0], ['ring', 7.2, 'm']] },
    { id: 'final', from: 9, need: 'pair', free: 9, len: 9.5, hard: 9.4, things: [['ring', 2, 'f'], ['ring', 2, 'f', { dt: 0.27 }], ['ring', 4.5, 'm'], ['ring', 4.5, 'm', { dt: 0.86 }]] }
  ];

  const speedOf = n => 70 + 2.2 * (Math.min(n, 14) - 1);
  const beatOf = n => Hand.mix(n, 0.52, 0.37) - Math.max(0, Math.min(n, 14) - 10) * 0.006;
  // how fast things come. The narrowest phone shows 118 pixels ahead of the lion's
  // middle, so nothing closes in faster than 124 a second.
  const kOf = (cls, v) => cls === 0 ? 0 : (cls === 's' ? v + 9 : cls === 'm' ? Math.min(v + 24, 112) : Math.min(v * 1.62, 124)) / v - 1;

  const make = (level, random) => {
    const lv = Hand.level(level), n = lv.n, v = speedOf(n), beat = beatOf(n), goal = lv.metres * METRE;
    const s = { act: 'lion', n, t: 0, x: 0, speed: v, metre: METRE, goal, h: Hand.body(), things: [], next: 0, landed: 9, falls: 0, dead: null, done: null, events: [], tricks: 1, phrases: [], hint: lv.with && n < 2 || (lv.fresh || []).includes('low') ? 2 : 0 };
    const beats = (goal / v - REST) / beat, end = p => Math.max(...p.things.map(d => d[1] + (d[3] ? (d[3].dt || 0) + (d[3].dx || 0) / v : 0) / beat));
    for (const q of Hand.compose(P, lv, random, beats, 1.9 / beat, end)) {
      const shift = random.pick([0, 0, 0.12, -0.12]);
      s.phrases.push({ id: q.phrase.id, x: q.at * beat * v });
      for (const d of q.phrase.things) {
        const more = d[3] || {}, type = d[0];
        const o = { type, at: (q.at + d[1]) * beat * v + (more.dt || 0) * v + (more.dx || 0), k: kOf(d[2], v), gone: false, passed: false, low: 99, seed: Math.floor(random() * 1000), cy: 0, ry: 0, a: 0, w: 0, p: 0, mid: null, fine: 0, got: false };
        if (o.k) o.k = Math.max(0.05, o.k + shift * 0.4 * Math.min(1, o.k));
        if (RING[type]) {
          o.cy = RING[type].cy; o.ry = RING[type].ry; if (type === 'ring' && n > 6) { o.cy = 50; o.ry = 34; } // later they are smaller and hang lower: held to the full one burns the hat
          if (type === 'swing') { // phase counted from the meeting: low, middle or high at that moment
            o.a = 17; o.w = 2 * Math.PI / Hand.mix(n, 2.3, 1.7); o.p = random.pick([Math.PI, Math.PI * 1.25, Math.PI * 0.6, -0.5, 0.4]);
          }
          s.tricks += type === 'bag' ? 2 : 1;
        }
        s.things.push(o);
      }
    }
    // both rings of one phrase keep one speed, otherwise the gap would change
    for (let i = 1; i < s.things.length; i++) { const a = s.things[i - 1], b = s.things[i]; if (a.type !== 'bowl' && b.type !== 'bowl' && b.at - a.at < 1.0 * v && a.type === b.type) b.k = a.k; }
    s.things.sort((a, b) => a.at - b.at);
    return s;
  };

  const where = (o, x) => o.at + (o.at - x) * o.k;
  const middle = (o, s) => o.a ? o.cy + o.a * Math.cos((o.at - s.x) / s.speed * o.w + o.p) : o.cy;

  const fall = (s, o, by, how) => {
    s.dead = { by, t: 0, how, y: s.h.y, thing: s.things.indexOf(o), joke: (s.falls++ + o.seed) % 3 };
    s.events.push({ name: 'fall', by, how, x: s.x, y: s.h.y + 14 });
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
      if (h.air) { Hand.move(h, Hand.NONE, dt, { noJump: true }); if (h.y <= DECK.up && h.vy <= 0) { Hand.land(h, DECK.up); s.landed = 0; } }
      return;
    }
    s.x += s.speed * dt;
    if (Hand.move(h, input, dt) === 'jump') s.events.push({ name: 'jump', x: s.x, y: 0 });
    if (s.x >= s.goal) { Hand.arrive(s, h, DECK); return; }
    if (h.air && h.y <= 0 && h.vy <= 0) { Hand.land(h, 0); s.landed = 0; s.events.push({ name: 'land', x: s.x, y: 0 }); }

    for (let i = s.next; i < s.things.length; i++) {
      const o = s.things[i], gap = (o.at - s.x) * (1 + o.k); // distance on the screen
      if (gap > 24) { if (o.at - s.x > 60) break; continue; }
      if (o.passed || o.gone) { if (i === s.next) s.next++; continue; }
      if (o.type === 'bowl') {
        if (Math.abs(gap) < BODY + 3) { o.low = Math.min(o.low, h.y - 8); if (h.y < 8) return fall(s, o, 'mangal', 'low'); }
        else if (gap < 0) { o.passed = true; s.events.push({ name: o.low < 4 ? 'near' : 'pass', what: 'mangal', x: s.x, y: h.y, margin: o.low }); }
      } else if (o.type === 'gift') {
        if (Math.abs(gap) < 14 && Math.abs(h.y + MID - o.cy) < 17) { o.passed = o.got = true; s.events.push({ name: 'bag', x: s.x, y: o.cy }); } else if (gap < -15) o.passed = true;
        if (o.passed && s.hint) s.hint--;
      } else {
        const cy = middle(o, s), lo = cy - o.ry, hi = cy + o.ry;
        if (Math.abs(gap) < BODY + 1) {
          const under = h.y + TALL < lo - 2;
          if (!under) {
            const a = h.y - (lo - MERCY), b = hi + MERCY - (h.y + TALL);
            if (a < 0) return fall(s, o, o.type === 'bag' ? 'kucuk' : 'cember', 'low');
            if (b < 0) return fall(s, o, o.type === 'bag' ? 'kucuk' : 'cember', 'high');
            o.low = Math.min(o.low, a, b);
          }
          if (gap <= 0 && o.mid === null) o.mid = under ? 99 : h.y + MID - cy;
        } else if (gap < 0) {
          o.passed = true; if (s.hint && o.type === 'low') s.hint--;
          if (o.mid === null || o.mid === 99) { s.events.push({ name: 'pass', what: 'alt', x: s.x, y: h.y }); continue; }
          if (o.type === 'bag') { o.got = true; s.events.push({ name: 'bag', x: s.x, y: cy }); }
          const fine = Math.abs(o.mid) <= 4.5;
          s.events.push({ name: fine ? 'perfect' : o.low < 3.5 && h.y > 0 ? 'near' : 'pass', what: 'cember', can: true, x: s.x, y: cy, margin: o.low, lit: i });
          if (fine) o.fine = s.t;
        }
      }
    }
  };

  const resume = (s, x) => {
    s.x = x; s.h = Hand.body(); s.dead = null; s.next = 0; s.landed = 9;
    for (const o of s.things) { o.passed = o.at < x; o.gone = o.got || o.at < x + 1.25 * s.speed; o.low = 99; o.mid = null; o.fine = 0; }
  };
  // reach: how far ahead things may be touched before the next copy is taken
  const clone = (s, reach) => { reach = reach || 420; const c = { ...s }; c.h = { ...s.h }; c.events = []; c.things = s.things.map(o => (o.passed || o.at - s.x > reach) ? o : { ...o }); return c; };
  const ready = s => !s.h.air;
  const key = s => Math.round(s.h.y * 2) + ',' + Math.round(s.h.vy / 4) + (s.h.hold ? 'h' : '') + (s.h.air ? 'a' : '');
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
    const says = (o, X, y, word) => { if (s.hint && !o.passed && !s.dead && o.at - s.x < s.speed * 0.95) root.Pixels.text(g, word, Math.min(X, view.W - 34), y, { color: 'Y', align: 0, edge: 'k' }); };
    const half = front => { for (const q of seen) { const o = q[0], X = q[1]; if (o.type === 'bowl') { if (front) S.draw(g, 'mangal', f8 + o.seed, X, gy + 2); continue; }
      if (o.type === 'gift') { if (front || o.got) continue; const y = gy - o.cy + Math.round(Math.sin(view.t * 2 + o.seed)); S.draw(g, 'balon', 0, X, y - 7, { look: { hue: 'u' } }); S.draw(g, 'kese', f8 >> 1, X, y); says(o, X, y - 50, 'Basılı tut!'); continue; }
      const cy = gy - Math.round(middle(o, s));
      if (!front) {
        if (o.type === 'swing') { for (let y = Math.max(0, view.top || 0); y < cy - o.ry - 2; y++) if (y % 4 !== 3) { g.fillStyle = root.Pixels.PAL[y % 4 === 1 ? 'c' : 'e']; g.fillRect(X, y, 1, 1); } }
        if (o.type === 'bag') { const b = Math.round(Math.sin(view.t * 2 + o.seed)); S.draw(g, 'balon', 0, X - 7, cy - o.ry - 6 + b, { look: { hue: 'r' } }); S.draw(g, 'balon', 0, X + 6, cy - o.ry - 10 - b, { look: { hue: 'u' } }); if (!(o.passed && o.mid !== null && o.mid !== 99)) S.draw(g, 'kese', f8 >> 1, X, cy + b); }
        if (o.type !== 'swing' && o.type !== 'bag') S.draw(g, 'araba', Math.floor(X / 3) & 3, X, gy + 2, { look: { h: Math.round(o.cy - o.ry) } });
      }
      const lit = o.fine && s.t - o.fine < 0.35 ? 3 : 0;
      S.draw(g, 'cember', (f8 + o.seed + lit) & 3, X, cy, { look: { ry: o.ry + 2, front, lit: lit ? 1 : 0 } });
      if (front && o.type === 'low') says(o, X, cy - o.ry - 12, 'Kısa dokun!');
    } };
    half(false);
    drawPair(s, view, S, g, view.hero, gy, h);
    half(true);
  };
  const soon = s => { for (let i = s.next; i < s.things.length; i++) { const o = s.things[i]; if (!o.gone && !o.passed) return o.at - s.x < s.speed * 0.7; } return false; };
  const drawPair = (s, view, S, g, X, gy, h) => {
    const L = S.look('minnos', view.costume), Z = S.look('zipir', view.costume), y = gy - Math.round(h.y);
    if (!s.dead) { // shadow shrinks with the height
      const w = Math.max(6, 17 - Math.round(h.y / 5)); g.fillStyle = root.Pixels.PAL.S; if (s.x < s.goal) g.fillRect(X - w, gy + 1, w * 2, 2);
    }
    if (s.dead) {
      const d = s.dead, t = d.t, f = Math.floor(t * 10);
      if (d.joke === 0) { // both black as coal, only the eyes are left
        S.draw(g, 'minnos.sit', t > 0.3 ? f >> 1 : 0, X, y, { look: S.look('minnos', view.costume, { soot: 1 }) });
        S.draw(g, 'zipir.' + (h.y > 3 ? 'tumble' : 'sit'), f, X - 22, y, { look: S.look('zipir', view.costume, { soot: 1 }) });
        S.draw(g, 'hat', 0, X - 24, y - 26 - Math.round(60 * t - 90 * t * t), { look: Z }); return;
      }
      if (d.joke === 1) { // Minnoş brakes, Zıpır does not
        S.draw(g, t > 0.28 ? 'minnos.sit' : 'minnos.shock', f, X, y, { look: L });
        const q = Math.min(t / 0.42, 1), zx = X + 12 + 46 * q, zy = gy - Math.round((d.y + 14) * (1 - q) + 70 * q * (1 - q));
        S.draw(g, q < 1 ? 'zipir.tumble' : 'zipir.sit', q < 1 ? f : f >> 1, zx, zy, { look: Z }); return;
      }
      // Minnoş goes home without him
      S.draw(g, 'minnos.run', f, X + 40 * t, y, { look: L });
      S.draw(g, h.y > 2 ? 'zipir.tumble' : 'zipir.sit', f, X - 16 - 10 * t, y, { look: S.look('zipir', view.costume, { soot: 1 }) }); return;
    }
    let l = 'minnos.trot', lf = Math.floor(s.x / 7), z = 'zipir.ride', zf = lf & 1, up = 17, zx = 1;
    if (s.done && s.x >= s.done.x) { l = 'minnos.eat'; lf = Math.floor(view.t * 5); z = 'zipir.cheer'; zf = Math.floor(view.t * 6); up = 18; }
    else if (h.air) {
      if (h.airTime < 0.05) l = 'minnos.crouch'; else l = h.vy > 70 ? 'minnos.up' : h.vy > -110 ? 'minnos.leap' : 'minnos.down'; lf = 0;
      if (h.airTime > 0.07) { z = 'zipir.leap'; up = 18 + (h.vy < 40 ? 2 : 0); }
    } else if (s.landed < 0.09) { l = 'minnos.land'; lf = 0; up = 13; }
    else if (soon(s)) { l = 'minnos.awake'; lf = Math.floor(s.x / 13); }
    if (view.blink) return;
    S.draw(g, l, lf, X, y, { look: L });
    S.draw(g, z, zf, X - 5 + zx, y - up + (l === 'minnos.trot' && (lf & 7) > 5 ? -1 : 0), { look: Z });
  };

  const api = {
    id: 'lion', share: 0.2, name: 'Alevli çember', metre: METRE, tune: 'mars', make, step, draw, bot, resume, clone, ready, key, tempts, where, middle, head: s => s.h.y + 42, phrases: P,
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

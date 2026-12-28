/* Stage: the tent around the act. From back to front: the town seen under the lifted tent
   wall, the roof with its lamps, the stands with people who follow the show, the ring, and
   the heads of the first row. Stage.draw comes before the act, Stage.front after it.
   Everything is painted once per size and town and then only moved about. */
(function (root) {
  'use strict';
  const X = root.Pixels, P = X.PAL, Hand = root.Hand;
  const TILE = 240, ROW = 15;
  const TOWNS = [['izmir', 'İzmir'], ['antalya', 'Antalya'], ['kapadokya', 'Kapadokya'], ['mardin', 'Mardin'], ['van', 'Van'], ['trabzon', 'Trabzon'], ['ankara', 'Ankara'], ['istanbul', 'İstanbul']].map(t => ({ id: t[0], name: t[1] }));
  // roof: [stripe light, stripe dark, other stripe light, dark], cloth on the ring and curtains
  const CLOTH = [['R', 'B', 'C', 'S', 'R'], ['u', 'v', 'C', 'S', 'v'], ['P', 'v', 'C', 'S', 'v'], ['g', 't', 's', 'b', 't'], ['v', 'n', 'u', 'v', 'v'], ['g', 't', 'C', 'S', 't'], ['R', 'B', 'g', 't', 'R'], ['r', 'R', 's', 'b', 'R']];
  const mod = (a, n) => ((a % n) + n) % n;
  let V = null, act = 'lion', town = 0, key = '', L = null, t0 = 0, now = 0, M = null, flying = [], air = false, chain = 0;
  const calmMood = () => { M = { fear: -9, cheer: -9, gasp: -9, laugh: -9, wave: -9, big: 0, stand: 0 }; };
  calmMood();

  // ---- the eight views -----------------------------------------------------------
  // Each paints a strip w wide and h high (about 64), the sight sits at x = m. Ground line at h - 5.
  const dither = (p, w, h, cols) => { // colours from top to bottom, mixed at the borders
    const n = cols.length; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y / h * n - 0.5, i = Math.max(0, Math.min(n - 1, Math.floor(q))), f = q - i, b = [[0.12, 0.62], [0.87, 0.37]][y & 1][x & 1]; p.set(x, y, cols[Math.min(n - 1, f > b && q > 0 ? i + 1 : i)]); }
  };
  const hills = (p, w, base, amp, c, r, c2) => { const a = r() * 6, b = r() * 6; for (let x = 0; x < w; x++) { const y = Math.round(base - amp * (0.5 + 0.32 * Math.sin(x * 0.045 + a) + 0.18 * Math.sin(x * 0.11 + b))); for (let j = y; j < p.h; j++) p.set(x, j, c); if (c2) p.set(x, y, c2); } };
  const sea = (p, w, y, h, c, c2) => { p.rect(0, y, w, h, c); for (let i = 0; i < w / 5; i++) p.rect(mod(i * 37, w), y + 1 + mod(i * 7, h - 1), 3 + i % 4, 1, c2); };
  const palm = (p, x, y, h) => { p.limb([[x, y, 2], [x + 1, y - h * 0.5, 1], [x + 3, y - h, 1]], 'b', 'B'); for (const q of [[-7, 1], [-5, -3], [0, -5], [5, -3], [7, 2]]) p.line(x + 3, y - h, x + 3 + q[0], y - h + q[1], 't', 2); p.line(x + 3, y - h, x + 8, y - h - 3, 'g'); p.line(x + 3, y - h, x - 1, y - h - 3, 'g'); };
  const house = (p, x, y, w, h, wall, roof, lit) => { p.rect(x, y - h, w, h, wall); if (roof) p.poly([[x - 1, y - h], [x + w + 1, y - h], [x + w - 2, y - h - 3], [x + 2, y - h - 3]], roof); for (let j = 0; j + 3 < h; j += 4) for (let i = 1; i + 1 < w; i += 3) p.rect(x + i, y - h + 1 + j, 1, 2, (i * 7 + j * 3 + x) % 5 < 2 ? lit : 'B'); };
  const VIEW = [
    (p, w, h, m, r) => { // İzmir: clock tower on the quay
      dither(p, w, h, ['t', 'g', 'm', 'c']); hills(p, w, h - 14, 9, 'g', r); sea(p, w, h - 15, 6, 'u', 'U'); p.rect(0, h - 9, w, 9, 'S'); p.rect(0, h - 9, w, 1, 'C');
      const y = h - 9; p.rect(m - 9, y - 3, 19, 3, 'C'); p.rect(m - 7, y - 12, 15, 9, 'c'); for (const x of [-7, -1, 5]) { p.rect(m + x, y - 13, 2, 10, 'w'); } p.rect(m - 4, y - 9, 3, 6, 'b').rect(m + 2, y - 9, 3, 6, 'b'); p.rect(m - 7, y - 14, 15, 2, 'C'); p.poly([[m - 6, y - 14], [m - 3, y - 18], [m, y - 14]], 'w'); p.poly([[m + 1, y - 14], [m + 4, y - 18], [m + 7, y - 14]], 'w');
      p.rect(m - 3, y - 27, 7, 13, 'c'); p.rect(m + 2, y - 27, 2, 13, 'C'); p.disc(m + 0.5, y - 23, 2.6, 2.6, 'w'); p.set(m, y - 24, 'k').set(m, y - 23, 'k').set(m + 1, y - 23, 'k'); p.rect(m - 4, y - 28, 9, 1, 'w'); p.rect(m - 2, y - 33, 5, 5, 'c'); p.rect(m, y - 32, 1, 4, 'b'); p.disc(m + 0.5, y - 34, 2.6, 2.4, 'C'); p.rect(m, y - 39, 1, 4, 'y');
      palm(p, m - 28, y, 17); palm(p, m - 46, y, 13); palm(p, m + 24, y, 19); palm(p, m + 52, y, 14); for (let x = 8; x < w; x += 31) { p.rect(x, y - 7, 1, 7, 'B'); p.rect(x - 1, y - 8, 3, 2, 'Y'); }
    },
    (p, w, h, m, r) => { // Antalya: old harbour below the mountains
      dither(p, w, h, ['u', 'u', 'U', 'U', 'c']); hills(p, w, h - 14, 24, 'v', r, 'P'); hills(p, w, h - 13, 10, 't', r); sea(p, w, h - 15, 15, 'g', 'm');
      const y = h - 14; p.poly([[m - 34, h], [m - 30, y - 8], [m - 14, y - 10], [m + 4, y - 9], [m + 8, h]], 'S'); p.poly([[m - 28, h], [m - 30, y - 8], [m - 26, y - 9]], 's'); house(p, m - 30, y - 8, 8, 7, 'c', 'r', 'Y'); house(p, m - 20, y - 9, 9, 9, 'C', 'r', 'Y'); house(p, m - 9, y - 9, 8, 6, 'c', 'r', 'Y');
      p.rect(m + 12, h - 11, 6, 11, 'C'); p.rect(m + 13, h - 17, 4, 6, 'c'); p.rect(m + 13, h - 14, 4, 1, 'r'); p.rect(m + 13, h - 19, 4, 2, 'Y'); p.poly([[m + 12, h - 19], [m + 18, h - 19], [m + 15, h - 22]], 'r'); // lighthouse at the mole
      for (const q of [[34, 0], [56, 2], [-56, 1]]) { const x = m + q[0], b = h - 6 + q[1]; p.poly([[x - 8, b - 3], [x + 8, b - 3], [x + 5, b], [x - 6, b]], 'b'); p.rect(x - 8, b - 3, 16, 1, 'w'); p.rect(x, b - 20, 1, 17, 'C'); p.poly([[x + 1, b - 19], [x + 8, b - 5], [x + 1, b - 5]], 'w'); p.poly([[x - 1, b - 16], [x - 6, b - 5], [x - 1, b - 5]], 'c'); }
      palm(p, m - 40, h - 8, 14);
    },
    (p, w, h, m, r) => { // Kapadokya: fairy chimneys in the early morning
      dither(p, w, h, ['v', 'v', 'P', 'p', 'c']); hills(p, w, h - 10, 12, 'P', r); hills(p, w, h - 6, 6, 'S', r, 's');
      const cone = (x, s) => { const b = h - 3; p.poly([[x - 5 * s, b], [x + 6 * s, b], [x + 2 * s, b - 17 * s], [x - 1.4 * s, b - 17 * s]], 's'); p.poly([[x + 2 * s, b], [x + 6 * s, b], [x + 2 * s, b - 17 * s], [x + 0.6 * s, b - 17 * s]], 'S'); p.poly([[x - 4 * s, b - 16 * s], [x + 5 * s, b - 16 * s], [x + 1.5 * s, b - 22 * s], [x - 0.5 * s, b - 22 * s]], 'b'); p.line(x - 3 * s, b - 17 * s, x, b - 21 * s, 'S'); p.rect(x - 1, b - 9 * s, 2, 3, 'B'); p.rect(x + 1, b - 5 * s, 2, 3, 'B'); p.set(x - 1, b - 9 * s, 'Y'); };
      cone(m - 26, 1); cone(m - 12, 1.45); cone(m + 6, 1.7); cone(m + 25, 1.2); cone(m + 41, 0.9); cone(m - 60, 1.2); cone(m + 78, 1.3); cone(m - 84, 0.9);
    },
    (p, w, h, m, r) => { // Mardin: stone houses on the hill in the last light
      dither(p, w, h, ['n', 'v', 'v', 'P', 'P', 'o']); hills(p, w, h - 4, 5, 'b', r); p.poly([[m - 62, h], [m - 34, h - 24], [m - 10, h - 32], [m + 14, h - 31], [m + 40, h - 20], [m + 66, h]], 'S'); p.poly([[m - 14, h - 31], [m - 8, h - 38], [m + 12, h - 38], [m + 18, h - 30]], 'b'); p.rect(m - 8, h - 40, 4, 3, 'S').rect(m, h - 40, 4, 3, 'S').rect(m + 8, h - 40, 4, 3, 'S');
      for (let k = 0; k < 4; k++) { const y = h - 23 + k * 7, half = 26 + k * 10; let x = m - half; while (x < m + half - 6) { const q = 8 + Math.floor(r() * 5), hh = 6 + Math.floor(r() * 3); p.rect(x, y - hh, q, hh + 7, k % 2 ? 's' : 'C'); p.rect(x, y - hh, q, 1, 'c'); p.rect(x + q - 1, y - hh, 1, hh + 7, 'S'); for (let i = 2; i + 2 < q; i += 4) { p.rect(x + i, y - hh + 2, 2, 3, r() < 0.5 ? 'Y' : 'b'); } x += q + (r() < 0.3 ? 2 : 0); } }
    },
    (p, w, h, m, r) => { // Van: the lake in the blue hour, castle on the rock
      dither(p, w, h, ['n', 'v', 'u', 'u', 'U']); for (let i = 0; i < w / 9; i++) p.set(Math.floor(r() * w), Math.floor(r() * h * 0.4), 'c'); const x0 = m - 48; p.poly([[x0 - 34, h - 12], [x0, h - 36], [x0 + 36, h - 12]], 'v'); p.poly([[x0 - 13, h - 27], [x0, h - 36], [x0 + 13, h - 27], [x0 + 6, h - 29], [x0 + 1, h - 26], [x0 - 5, h - 29]], 'w'); hills(p, w, h - 12, 4, 'v', r); sea(p, w, h - 14, 14, 'u', 'U');
      p.poly([[m - 46, h - 4], [m - 40, h - 18], [m - 22, h - 24], [m + 4, h - 25], [m + 18, h - 15], [m + 26, h - 4]], 'b'); p.poly([[m - 44, h - 8], [m - 39, h - 18], [m - 22, h - 24], [m + 2, h - 25], [m - 14, h - 19], [m - 32, h - 14]], 'S'); p.rect(m - 34, h - 29, 34, 6, 's'); for (let i = 0; i < 9; i++) p.rect(m - 34 + i * 4, h - 31, 2, 2, 's'); p.rect(m - 36, h - 34, 6, 12, 'C'); p.rect(m - 6, h - 36, 7, 12, 'C'); for (let i = 0; i < 2; i++) { p.rect(m - 36 + i * 4, h - 36, 2, 2, 'C'); p.rect(m - 6 + i * 5, h - 38, 2, 2, 'C'); } p.rect(m - 34, h - 31, 1, 3, 'B').rect(m - 3, h - 33, 1, 3, 'B').rect(m - 20, h - 27, 3, 4, 'B'); p.rect(m - 22, h - 26, 1, 1, 'Y');
    },
    (p, w, h, m, r) => { // Trabzon: green hills down to the harbour, it rains a little
      dither(p, w, h, ['v', 'e', 'e', 'C']); hills(p, w, h - 14, 38, 't', r); hills(p, w, h - 12, 26, 'g', r, 'm'); const y = h - 12; for (let i = 0; i < 5; i++) for (let x = 0; x < w; x += 3) if (p.get(x, y - 4 - i * 4) === 'g' && (x >> 2) % 5) p.rect(x, y - 4 - i * 4 + ((x >> 3) & 1), 2, 1, 'l');
      sea(p, w, h - 12, 12, 't', 'g'); p.rect(m - 30, y - 1, 66, 3, 'S'); house(p, m - 26, y - 1, 9, 12, 'c', 'r', 'Y'); house(p, m - 15, y - 1, 10, 9, 's', 'R', 'Y'); house(p, m - 3, y - 1, 9, 14, 'C', 'r', 'Y'); house(p, m + 8, y - 1, 11, 10, 'c', 'R', 'Y'); house(p, m + 21, y - 1, 9, 12, 's', 'r', 'Y'); house(p, m - 40, y - 14, 8, 7, 'c', 'r', 'Y'); house(p, m + 38, y - 16, 8, 7, 'c', 'R', 'Y');
      for (const q of [[-48, 'r'], [44, 'u'], [66, 'o']]) { const x = m + q[0], b = h - 5; p.poly([[x - 9, b - 4], [x + 10, b - 5], [x + 6, b], [x - 7, b]], q[1]); p.rect(x - 9, b - 4, 18, 1, 'w'); p.rect(x - 4, b - 9, 6, 5, 'c'); p.rect(x - 3, b - 8, 2, 2, 'B'); p.rect(x + 3, b - 14, 1, 10, 'b'); }
    },
    (p, w, h, m, r) => { // Ankara: the castle above the old houses, dusk
      dither(p, w, h, ['v', 'P', 'P', 'p']); hills(p, w, h - 8, 10, 'v', r); p.poly([[m - 60, h], [m - 30, h - 20], [m - 16, h - 27], [m + 22, h - 27], [m + 36, h - 18], [m + 62, h]], 'b');
      p.rect(m - 18, h - 33, 40, 8, 'S'); p.rect(m - 18, h - 33, 40, 1, 's'); for (let i = 0; i < 10; i++) p.rect(m - 18 + i * 4, h - 35, 2, 2, 'S'); for (const x of [-20, -5, 10, 20]) { p.rect(m + x, h - 38, 6, 13, 's'); p.rect(m + x + 4, h - 38, 2, 13, 'S'); p.rect(m + x, h - 40, 2, 2, 's').rect(m + x + 4, h - 40, 2, 2, 'S'); p.rect(m + x + 2, h - 35, 1, 3, 'B'); } p.rect(m + 2, h - 46, 1, 8, 'C'); p.poly([[m + 3, h - 46], [m + 9, h - 44], [m + 3, h - 42]], 'y');
      for (let k = 0; k < 3; k++) for (let i = 0; i < 7 + k * 2; i++) { const x = m - 34 - k * 11 + i * (10 + (k === 2 ? 0 : 1)), y = h - 13 + k * 6 + (i % 2); house(p, x, y, 8, 6, i % 3 ? 'c' : 'C', i % 2 ? 'r' : 'R', 'Y'); }
    },
    (p, w, h, m, r) => { // İstanbul: Galata tower, bridge, ferry
      dither(p, w, h, ['n', 'n', 'v', 'u']); for (let i = 0; i < w / 6; i++) p.set(Math.floor(r() * w), Math.floor(r() * h * 0.6), i % 3 ? 'c' : 'Y'); p.disc(m - 34, 12, 6, 6, 'Y'); p.disc(m - 33, 13, 4.6, 4.6, 'c'); p.set(m - 35, 11, 'C').set(m - 33, 14, 'C').set(m - 32, 11, 'C'); hills(p, w, h - 12, 8, 'n', r); for (let i = 0; i < w / 4; i++) p.set(Math.floor(r() * w), h - 13 - Math.floor(r() * 5), r() < 0.7 ? 'y' : 'Y'); sea(p, w, h - 12, 12, 'v', 'u');
      // bridge with a string of lights
      const b0 = m + 26, b1 = m + 74; p.rect(b0 - 26, h - 16, 100, 2, 'e'); for (const x of [b0, b1]) { p.rect(x, h - 36, 2, 26, 'C').rect(x + 4, h - 36, 2, 26, 'C'); p.rect(x, h - 30, 6, 1, 'C').rect(x, h - 36, 6, 1, 'c'); } for (let x = b0 - 24; x <= b1 + 26; x++) { const q = x < b0 ? (x - b0 + 24) / 24 : x > b1 ? 1 - (x - b1) / 26 : Math.pow(Math.abs((x - (b0 + b1) / 2) / ((b1 - b0) / 2)), 2), y = h - 17 - Math.round(q * 18); p.set(x, y, x % 3 ? 'S' : 'Y'); if (x % 4 === 0) p.rect(x, y, 1, h - 16 - y, 'S'); }
      const y = h - 6; p.poly([[m - 34, h], [m - 28, y - 4], [m + 18, y - 4], [m + 24, h]], 'B'); house(p, m - 26, y - 2, 9, 11, 'S', 'b', 'Y'); house(p, m - 15, y - 3, 7, 14, 'b', 'B', 'Y'); house(p, m + 7, y - 3, 8, 12, 'S', 'b', 'Y'); p.rect(m - 6, y - 28, 12, 26, 'C'); p.rect(m - 6, y - 28, 3, 26, 'c'); p.rect(m + 3, y - 28, 3, 26, 'S'); for (const q of [[-3, -8], [1, -13], [-3, -18]]) p.rect(m + q[0], y + q[1], 2, 3, 'Y'); p.rect(m - 7, y - 29, 14, 2, 'c'); p.rect(m - 6, y - 34, 12, 5, 'C'); for (let i = 0; i < 4; i++) p.rect(m - 5 + i * 3, y - 33, 2, 3, 'Y'); p.rect(m - 7, y - 35, 14, 1, 'c'); p.poly([[m - 7, y - 35], [m + 7, y - 35], [m, y - 46]], 'u'); p.poly([[m + 1, y - 35], [m + 7, y - 35], [m, y - 46]], 'v'); p.rect(m, y - 49, 1, 4, 'y');
    }];
  const VH = 64;
  const view = (i, w, m) => { const p = new X.Paper(w, VH); VIEW[i](p, w, VH, m, Hand.random('town' + i)); return p; };
  const postcard = i => { const n = mod(i | 0, 8), van = n === 4, q = view(n, 128, 64), p = new X.Paper(64, 40); for (let y = 0; y < 40; y++) for (let x = 0; x < 64; x++) p.set(x, y, q.get(x + (van ? 40 : 32), y + 22));
    const c = p.canvas(); if (van) { const cat = outside(4)[0]; c.getContext('2d').drawImage(cat, 2, 40 - cat.height + 3); } return c; };
  // small things that move outside: name, w, h, painter
  const small = (w, h, fn) => { const p = new X.Paper(w, h); fn(p); return p.canvas(); };
  const outside = i => {
    if (i === 0) return [0, 1].map(f => small(9, 4, p => p.rows(0, 0, f ? ['ww.....ww', '..ww.ww..', '....w....'] : ['.........', '.www.www.', 'w...w...w'])));
    if (i === 2) return ['rc', 'yo', 'uU'].map(c => small(19, 27, p => { p.disc(9.5, 9, 9, 9, c[0]); for (const x of [2, 8, 14]) for (let y = 0; y < 18; y++) for (let k = 0; k < 3; k++) if (p.get(x + k, y)) p.set(x + k, y, c[1]); p.poly([[2, 14], [17, 14], [12, 21], [7, 21]], c[0]); p.rect(7, 23, 5, 3, 'b'); p.set(7, 22, 'C').set(11, 22, 'C'); p.outline('v'); }));
    if (i === 3 || i === 6) return ['ry', 'uw', 'yr'].map(c => small(13, 22, p => { p.poly([[6, 0], [12, 6], [6, 13], [0, 6]], c[0]); p.line(6, 0, 6, 12, c[1]); p.line(1, 6, 11, 6, c[1]); p.rows(5, 13, ['.x', 'xx', '..', 'x.', 'xx', '..', '.x'].map(r => r.replace(/x/g, c[1]))); }));
    if (i === 4) return [0, 1].map(f => small(34, 40, p => { // the cat of Van: one eye blue, one amber
      p.limb([[25, 36, 4], [30, 32, 4], [31, 24, 4], [f ? 28 : 32, 18, 3]], 'w', 'C'); p.blob(16, 30, 10, 11, ['w', 'w', 'C']); p.blob(13, 14, 9, 8, ['w', 'w', 'C']); p.poly([[5, 10], [6, 1], [12, 7]], 'w'); p.poly([[14, 7], [20, 1], [21, 10]], 'w'); p.poly([[7, 8], [7, 4], [10, 7]], 'p'); p.poly([[16, 7], [19, 4], [19, 8]], 'p'); p.rect(7, 12, 4, 4, 'u'); p.rect(15, 12, 4, 4, 'y'); p.rect(9, 12, 1, 4, 'k').rect(16, 12, 1, 4, 'k'); p.rect(12, 16, 2, 1, 'p'); p.rows(10, 17, ['C.C.C', '.C.C.']); p.rect(11, 33, 1, 6, 'C'); p.outline('v'); }));
    if (i === 7) return [small(30, 17, p => { p.rows(12, 0, ['rrr', 'yyy', 'kkk', 'kkk']); p.rect(5, 6, 19, 4, 'w'); for (let k = 0; k < 6; k++) p.rect(6 + k * 3, 7, 2, 2, 'Y'); p.rect(3, 10, 23, 3, 'w'); for (let k = 0; k < 7; k++) p.rect(4 + k * 3, 11, 2, 1, 'Y'); p.poly([[0, 13], [29, 13], [26, 17], [3, 17]], 'B'); p.rect(0, 13, 29, 1, 'r'); })];
    if (i === 1) return [0, 1].map(f => small(9, 4, p => p.rows(0, 0, f ? ['cc.....cc', '..cc.cc..', '....c....'] : ['.........', '.ccc.ccc.', 'c...c...c'])));
    return [];
  };

  // ---- the people ------------------------------------------------------------------
  /* One person is 13 x 19. Poses: 0 looks left, 1 right, 2 up left, 3 up right, 4 hands before the eyes,
     5 looks through the fingers, 6 7 cheers, 8 9 cracks seeds, 10 laughs, 11 startled, 12 nods off */
  const HAIR = [
    ['.hhhhh.', 'hhhhhhh', 'h.....h'], ['.hhhhh.', 'hhhhhhh', 'hh...hh', 'h.....h', 'h.....h', 'hh...hh', 'hh...hh'], ['.......', '.......', 'h.....h', 'h.....h'], ['.aaaaaa', 'aaaaaaa', 'aaaa...'],
    ['.aaaaa.', 'aaaaaaa', 'aa...aa', 'a.....a', 'a.....a', 'aa...aa', '.aaaaa.', '.aaaa..'], ['hhhhhhh', 'hhhhhhh', 'hh...hh', 'h.....h'], ['..hhh..', '.hhhhh.', 'hh...hh', 'h.....h'], ['..aaa..', '.aaaaa.', 'aaaaaaa', 'ccccccc'], ['.hhhhh.', 'hhhhhhh', 'h.....h', '.......', '.......']];
  const person = (p, k, pose, tone) => {
    const S = tone.skin, D = tone.line, x = 3, kid = k.kid ? 3 : 0, up = pose === 6 ? 2 : pose === 7 ? 1 : pose === 10 ? 1 : pose === 4 || pose === 5 ? -1 : 0, y = 4 + kid - up;
    p.rect(2, y + 8, 9, 14, k.cloth); p.set(2, y + 8, '').set(10, y + 8, ''); p.rect(9, y + 9, 2, 12, k.fold); if (k.open) p.rect(6, y + 8, 1, 6, k.open);
    if (k.afro) p.disc(x + 3.5, y + 2, 5, 4.6, k.hair);
    if (k.bun) p.disc(x + 3.5, y - 1.5, 2, 2, k.hair);
    p.rect(x, y + 1, 7, 6, S); p.rect(x + 1, y, 5, 8, S); p.rect(x + 6, y + 2, 1, 4, tone.shade);
    const r = HAIR[k.head].map(s => s.replace(/h/g, k.hair).replace(/a/g, k.hat).replace(/c/g, k.open || k.hair)); p.rows(x, y - (pose === 2 || pose === 3 || pose === 10 ? 0 : 0) - (k.head === 7 ? 1 : 0), r);
    if (k.head === 7) p.rect(x + 3, y - 3, 2, 2, k.open || 'c');
    const dx = pose === 0 || pose === 2 || pose === 8 ? -1 : pose === 1 || pose === 3 || pose === 9 ? 1 : 0, dy = pose === 2 || pose === 3 ? -1 : pose === 12 ? 1 : 0, ex = x + 2 + dx, ey = y + 3 + dy;
    if (pose === 12) { p.rect(ex - 0, ey, 1, 1, D).rect(ex + 2, ey, 1, 1, D); }
    else if (pose === 10) { p.set(ex, ey, D).set(ex + 2, ey, D); p.rect(ex, ey + 2, 3, 2, D); }
    else if (pose === 11) { p.rect(ex, ey - 1, 1, 2, D).rect(ex + 2, ey - 1, 1, 2, D); p.rect(ex + 1, ey + 2, 1, 2, D); }
    else if (pose !== 4) { p.set(ex, ey, D).set(ex + 2, ey, D); if (pose === 6 || pose === 7) p.rect(ex, ey + 2, 3, 1, D); }
    if (k.tache && pose !== 4) p.rect(ex - 0, ey + 2 - (pose === 6 || pose === 10 ? 1 : 0), 3, 1, k.hair);
    if (k.specs && pose !== 4 && pose !== 5) { p.set(ex - 1, ey, D).set(ex + 1, ey, D).set(ex + 3, ey, D); }
    if (pose === 4 || pose === 5) { const q = pose === 5 ? 1 : 0; p.rect(x, y + 2 + q * 2, 3, 3, S).rect(x + 4, y + 2, 3, 3, S); p.rect(x + 3, y + 2 + q, 1, 3, D); p.rect(x, y + 5 + q * 2, 3, 1, D).rect(x + 4, y + 5, 3, 1, D); p.rect(1, y + 6 + q, 2, 5, k.cloth).rect(10, y + 6, 2, 5, k.fold); }
    if (pose === 6 || pose === 7) { const a = pose === 6 ? 0 : 2; p.rect(0, y + a, 2, 10 - a, k.cloth).rect(11, y + a, 2, 10 - a, k.fold); p.rect(0, y + a - 2, 2, 2, S).rect(11, y + a - 2, 2, 2, S); }
    if (pose === 11) { p.rect(x - 1, y + 4, 2, 3, S).rect(x + 6, y + 4, 2, 3, S); }
    if (pose === 8) { p.rect(x + 1, y + 8, 5, 3, k.fold); p.rect(x + 1, y + 7, 2, 2, S); p.set(x + 4, y + 9, 'c'); }
    if (pose === 9) { p.rect(x + 2, y + 5, 2, 2, S); p.rect(x + 3, y + 7, 2, 3, k.fold); }
  };
  const TONES = [{ skin: 'b', line: 'n', shade: 'B' }, { skin: 'S', line: 'B', shade: 'b' }, { skin: 's', line: 'B', shade: 'S' }];
  const WEAR = [[['v', 'n'], ['t', 'n'], ['B', 'n'], ['t', 'n']], [['t', 'n'], ['v', 'n'], ['R', 'B'], ['g', 't'], ['v', 'B']], [['g', 't'], ['v', 'n'], ['R', 'B'], ['u', 'v'], ['P', 'v'], ['e', 'v']]];
  const HATS = [['t', 'v', 'g'], ['R', 'g', 'v', 'e'], ['r', 'g', 'P', 'e', 'm']];
  const HAIRS = [['n', 'k', 'B'], ['k', 'B', 'k', 'b', 'e'], ['k', 'B', 'b', 'e', 'C', 'S']];
  const KINDS = 14, POSES = 13;
  // sheet of all people in one light: tone 0 back rows, 2 front
  const sheets = {};
  const sheet = tone => {
    if (sheets[tone]) return sheets[tone];
    const p = new X.Paper(KINDS * 13, POSES * 19), r = Hand.random('people' + tone), T = TONES[tone];
    for (let i = 0; i < KINDS; i++) {
      const head = i === 0 ? 3 : r.pick([0, 0, 1, 1, 2, 3, 4, 5, 6, 7, 8]), c = r.pick(WEAR[tone]);
      const k = i === 0 ? { head: 3, cloth: tone === 2 ? 'l' : 'g', fold: tone === 2 ? 'g' : 't', open: tone === 2 ? 'c' : 'S', hat: tone === 2 ? 'S' : 'b', hair: 'B', tache: 1 } // he knows better
        : { head, cloth: c[0], fold: c[1], hair: r.pick(HAIRS[tone]), hat: r.pick(HATS[tone]), open: tone && r() < 0.4 ? r.pick(tone === 2 ? ['c', 'C', 'y', 'w'] : ['S', 'C']) : '', kid: r() < 0.2, tache: (head === 0 || head === 2 || head === 8) && r() < 0.45, specs: r() < 0.18, afro: head === 5, bun: head === 6 };
      for (let q = 0; q < POSES; q++) { const c1 = new X.Paper(13, 19); person(c1, k, q, T); p.stamp(c1, i * 13, q * 19); }
    }
    return (sheets[tone] = p.canvas());
  };

  // ---- the band ------------------------------------------------------------------------
  const band = f => small(70, 40, p => { // a box with red cloth: big drum, tuba, trumpet, clarinet
    p.rect(0, 2, 70, 38, 'n'); p.rect(0, 0, 70, 3, 'C'); p.rect(0, 2, 70, 1, 'S'); p.rect(0, 0, 3, 40, 'C').rect(67, 0, 3, 40, 'S'); for (let i = 0; i < 8; i++) p.poly([[3 + i * 8, 3], [11 + i * 8, 3], [7 + i * 8, 7]], i % 2 ? 'C' : 'R');
    const man = (x, hat, up) => { const y = 14 - up; p.rect(x - 4, y + 8, 9, 14, 'R'); p.rect(x + 3, y + 8, 2, 14, 'B'); p.rect(x - 4, y + 8, 9, 1, 'y'); p.set(x, y + 11, 'y').set(x, y + 14, 'y'); p.rect(x - 3, y + 1, 7, 6, 's'); p.rect(x + 3, y + 2, 1, 4, 'S'); p.rect(x - 3, y - 2, 7, 3, hat); p.rect(x - 3, y, 8, 1, 'k'); p.set(x, y - 2, 'y'); p.set(x - 1, y + 3, 'k').set(x + 2, y + 3, 'k'); return y; };
    let y = man(11, 'R', f === 0 ? 1 : 0); p.disc(11, 27, 8, 8, 'c'); p.disc(11, 27, 6, 6, 'C'); p.line(4, 21, 4, 32, 'r'); p.line(f ? 17 : 21, f ? 23 : 14, 19, 22, 'S'); p.disc(f ? 16 : 22, f ? 23 : 13, 1.6, 1.6, 'w');
    y = man(28, 'R', f === 1 ? 1 : 0); p.disc(33, y + 2, 5, 5.6, 'y'); p.disc(33, y + 2, 3, 3.6, 'o'); p.disc(33, y + 2, 1.4, 1.8, 'B'); p.limb([[32, y + 7, 3], [33, y + 15, 3], [26, y + 16, 3], [27, y + 6, 1]], 'y', 'o');
    y = man(44, 'R', f === 0 ? 1 : 0); p.limb([[46, y + 6, 1], [54, y + 5 - f, 1]], 'y', 'o'); p.poly([[53, y + 5 - f], [57, y + 2 - f], [57, y + 9 - f]], 'y'); p.rect(48, y + 7, 3, 3, 's');
    y = man(60, 'R', f === 1 ? 1 : 0); p.line(60, y + 6, 58 - f, y + 15, 'k', 2); p.rect(57 - f, y + 15, 4, 2, 'y'); p.rect(58, y + 9, 3, 2, 's');
    p.rect(0, 33, 70, 7, 'r'); p.rect(0, 33, 70, 1, 'y'); for (let i = 0; i < 9; i++) p.disc(4 + i * 8, 34, 3.6, 3, 'R'); p.rect(0, 33, 70, 1, 'y');
  });

  // ---- paint everything for this size and town ----------------------------------------
  const build = v => {
    const W = v.W, fy = v.sky || v.ground, C = CLOTH[town], q = {};
    q.fy = fy; const room = fy - 12;
    q.rows = Math.max(3, Math.min(5, Math.round(room * 0.29 / ROW))); q.standY = fy - 12 - q.rows * ROW - 4; // upper edge of the stands
    q.gap = Math.round(Math.max(38, Math.min(VH - 2, room * (v.upright ? 0.26 : 0.38)))); q.roofY = q.standY - q.gap;
    if (q.roofY < 22) { q.roofY = Math.min(22, Math.round(q.standY * 0.45)); q.gap = q.standY - q.roofY; }
    q.viewW = W + 90; q.view = view(town, q.viewW, Math.round(W * (v.upright ? 0.66 : 0.6)) + 20).canvas(); q.viewY = q.standY - VH + 3; q.out = outside(town);
    // roof: stripes run together at the top of the pole, the light comes from below
    const H = q.roofY, p = new X.Paper(W, H + 14), cx = W * 0.5, cy = -Math.max(24, H * 0.42), n = v.upright ? 13 : 17;
    const lampY = v.top + (v.upright ? 58 : 20), hx = v.hero + 8, glow = (x, y) => { let q = 0; for (const k of [-0.28, 0.28]) { const d = (y - lampY) / (fy - lampY); if (d < 0) continue; const mid = cx + k * W + (hx - cx - k * W) * d; if (Math.abs(x - mid) < 3 + 30 * d) q += 0.34 * (1 - d); } return q; }; // two beams of light
    const bay = [[0, 0.5, 0.125, 0.625], [0.75, 0.25, 0.875, 0.375], [0.1875, 0.6875, 0.0625, 0.5625], [0.9375, 0.4375, 0.8125, 0.3125]];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const a = Math.atan2(x - cx, y - cy) / Math.PI * n + 100.5, s = Math.floor(a) % 2, u = a - Math.floor(a), lit = (y / H) * 1.1 + 0.02 - u * 0.35 - Math.abs(x - cx) / W * 0.25 + glow(x, y);
      p.set(x, y, bay[y & 3][x & 3] < lit ? C[s ? 0 : 2] : C[s ? 1 : 3]);
    }
    // edge of the roof: scallops with a trim
    for (let x = 0; x < W; x++) { const k = mod(x, 12), l = 7 + Math.round(Math.sqrt(Math.max(0, 36 - (k - 5.5) * (k - 5.5))) * 0.7), s = Math.floor(x / 12) % 2; p.rect(x, H, 1, l, s ? C[4] : 'C'); p.set(x, H + l - 1, s ? 'B' : 'S'); p.rect(x, H - 1, 1, 2, 'y'); p.set(x, H + 1, 'o'); }
    // two masts that carry the roof, thin and dark: they must not look like something to jump over
    // the iron ring with the lamps
    const ty = lampY; if (H - ty > 14) { q.truss = ty; for (let k = 0; k < 70; k++) { const a = k / 70 * 6.2832; p.rect(Math.round(cx + Math.cos(a) * W * 0.3), Math.round(ty + Math.sin(a) * 5), 2, 1, Math.sin(a) > 0 ? 'e' : 'v'); } for (const x of [-0.3, 0.3, -0.1, 0.1]) p.line(cx + x * W, ty, cx + x * W * 0.2, 0, 'v'); for (const k of [-1, 1]) { const x = cx + k * W * 0.28; p.poly([[x - 4, ty + 3], [x + 4, ty + 3], [x + 5 - k * 2, ty + 11], [x - 5 - k * 2, ty + 11]], 'k'); p.rect(x - 3, ty + 4, 5, 6, 'v'); p.rect(Math.round(x - 4 - k * 2), ty + 10, 9, 2, 'Y'); } }
    q.roof = p.canvas();
    // stands: benches, stairs, rail
    const sh = q.rows * ROW + 16, s = new X.Paper(TILE, sh); s.rect(0, 0, TILE, sh, 'n');
    for (let j = 0; j < q.rows; j++) { const y = 4 + (j + 1) * ROW; s.rect(0, y - 2, TILE, 2, 't'); s.rect(0, y, TILE, 1, 'k'); }
    for (const x of [100, 220]) { s.rect(x, 4, 17, sh, 'k'); for (let y = 6; y < sh; y += 4) { s.rect(x + 1, y, 15, 2, 't'); s.rect(x + 1, y, 15, 1, 'g'); } s.rect(x, 0, 1, sh, 'S').rect(x + 16, 0, 1, sh, 'S'); }
    s.rect(0, 0, TILE, 3, 'S'); s.rect(0, 0, TILE, 1, 'C'); s.rect(0, 3, TILE, 1, 'k'); for (let x = 5; x < TILE; x += 20) s.rect(x, 3, 1, 5, 'S');
    q.stand = s.canvas();
    // who sits where
    const r = Hand.random('seats' + town); q.people = [];
    for (let j = 0; j < q.rows; j++) for (let x = 2 + (j % 2) * 5; x < TILE - 12; x += 12) {
      if ((x > 88 && x < 118) || x > 208 && x < 238) continue; if (r() < 0.1) continue;
      if (j < 3 && q.rows > 3 && x > 118 && x < 190 && j < 2) continue; // the band sits there
      q.people.push({ x: x + Math.floor(r() * 2), j, kind: j === q.rows - 1 && x > 50 && x < 63 ? 0 : 1 + Math.floor(r() * (KINDS - 1)), nerve: r(), loud: r(), slow: r(), seeds: r() < 0.3, sleepy: r() < 0.02, at: r() * 9 });
    }
    q.people.forEach(k => { k.tone = k.j >= q.rows - 1 ? 2 : k.j >= q.rows - 3 ? 1 : 0; k.y = q.standY + 4 + k.j * ROW - 4; });
    q.sheets = [0, 1, 2].map(sheet); q.band = q.rows > 3 ? [band(0), band(1)] : null; q.bandX = 121;
    // ring: low wall in quiet red so that everything on it stands out, then sawdust
    const gh = v.H - fy + 12, G = new X.Paper(TILE, gh), g = Hand.random('sand');
    for (let x = 0; x < TILE; x++) { const k = x % 40, a = k < 2; G.rect(x, 0, 1, 12, a ? 'S' : C[4]); G.set(x, 0, 'k').set(x, 1, 'C').set(x, 2, 'S').set(x, 3, a ? 'S' : 'B').set(x, 10, 'B').set(x, 11, 'k'); }
    for (let x = 21; x < TILE; x += 40) G.rows(x - 2, 4, ['..y..', '.yyy.', '..y..']);
    for (let y = 12; y < gh; y++) for (let x = 0; x < TILE; x++) G.set(x, y, y === 12 ? 'S' : 's');
    for (let i = 0; i < gh * 4.4; i++) { const y = 14 + Math.floor(Math.pow(g(), 0.8) * (gh - 14)); G.rect(Math.floor(g() * TILE), y, 1 + Math.floor(g() * (1 + y / 14)), 1, g.pick(['S', 'C', 'S', 'S', 'C', 'b'])); }
    q.floor = G.canvas();
    // the light: a warm pool under the hero and two beams from the roof
    const pool = new X.Paper(120, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 120; x++) { const a = (x - 60) / 58, b = (y - 7) / 8.5, d = a * a + b * b; if (d < 0.5 ? (x + y) % 2 === 0 : d < 1 && x % 2 === 0 && y % 2 === 0) pool.set(x, y, 'C'); }
    q.pool = pool.canvas();
    q.lamps = [0, 1, 2].map(f => small(W, 12, p => { for (let i = 0; i <= W / 12; i++) { const x = i * 12 + 5, on = (i + f) % 3 !== 0; p.rect(x, 5, 1, 2, 'k'); p.rect(x - 1, 7, 3, 3, on ? 'Y' : 'o'); p.set(x - 1, 7, on ? 'w' : 'y'); if (on) p.set(x - 2, 8, 'y').set(x + 2, 8, 'y').set(x, 10, 'y'); } }));
    // first row, seen from behind, light on the shoulders
    const front = up => small(TILE, 60, p => { const f = Hand.random('front'); p.rect(0, 30, TILE, 30, 'k'); for (let i = 0; i < TILE / 20; i++) { const x = i * 20 + 10, d = up && f() < 0.75 ? 4 : 0, kid = f() < 0.25 ? 4 : 0, c = f.pick(['n', 'k', 'B', 'n']), y = 14 + kid - d, cap = i === 4;
      p.poly([[x - 10, 60], [x - 9, y + 12], [x - 5, y + 8], [x + 5, y + 8], [x + 9, y + 12], [x + 10, 60]], c); p.disc(x, y + 3, 5.6, 6, c); if (cap) { p.rect(x - 6, y - 3, 12, 5, 'b'); p.rect(x + 4, y + 1, 6, 2, 'B'); } else if (i % 5 === 1) { p.rect(x - 9, y - 1, 18, 2, c); p.rect(x - 5, y - 6, 10, 6, c); } else if (i % 5 === 3) p.disc(x, y - 4, 3, 3, c);
      if (d) { p.limb([[x - 8, y + 12, 3], [x - 10, y + 2, 3], [x - 8, y - 6, 3]], c); p.limb([[x + 8, y + 12, 3], [x + 10, y + 2, 3], [x + 8, y - 6, 3]], c); } }
      for (let x = 0; x < TILE; x++) for (let y = 1; y < 28; y++) if (p.d[y * TILE + x] && !p.d[(y - 1) * TILE + x]) p.d[y * TILE + x] = 'S'; });
    q.front = [front(0), front(1)]; q.frontY = Math.max(fy + 36, v.H - 46);
    return q;
  };
  const resize = v => {
    V = v; const k = [v.W, v.H, v.sky || v.ground, v.ground, town, v.hero, v.top, v.upright].join();
    if (k !== key || !L) { key = k; L = build(v); }
  };

  // ---- what the audience does --------------------------------------------------------------
  const pose = (k, x, hero) => {
    const d = k.slow * 0.22, since = n => now - M[n] - d;
    if (since('gasp') > 0 && since('gasp') < 0.32) return k.nerve > 0.45 ? 4 : 11;
    if (since('laugh') > 0 && since('laugh') < 1.1) return k.loud > 0.3 ? (Math.floor((now + k.slow) * 9) % 2 ? 10 : 1 - (x < hero ? 0 : 1)) : k.nerve > 0.7 ? 5 : 11;
    if (since('cheer') > 0 && since('cheer') < M.big * (0.6 + k.loud * 0.6)) return k.loud > (M.big > 1 ? 0.05 : 0.45) ? 6 + Math.floor((now + k.slow) * (5 + k.loud * 3)) % 2 : x < hero ? 1 : 0;
    const w = now - M.wave; if (w > 0 && w < 2.2 && Math.abs(x + 40 - w * 260) < 24) return 6; // the wave goes round
    if (since('fear') > 0 && since('fear') < 0.6) { if (k.nerve > 0.72) return 4; if (k.nerve > 0.5) return 5; }
    if (k.sleepy) return 12;
    const c = mod(now * 0.9 + k.at, 6); if (k.seeds && !air) { if (c < 0.35) return 9; if (c < 0.8) return 8; }
    return (x < hero ? 1 : 0) + (air || act === 'trapeze' || act === 'rope' ? 2 : 0);
  };
  const throwIn = (name, n, from) => { for (let i = 0; i < n && flying.length < 26; i++) { const s = Math.sin((now + i) * 91.7) * 0.5 + 0.5, u = Math.sin((now * 3 + i) * 57.3) * 0.5 + 0.5; flying.push({ name, x: V.x - V.hero + (from === undefined ? s * V.W : from + s * 60), y: L.fy - L.standY - 10 - u * 40, vx: (V.state && V.state.speed || 60) * 0.6 + (u - 0.5) * 60, vy: 50 + s * 70, t: -i * 0.07 - u * 0.1, life: name === 'kabuk' ? 0.7 : 2.4, s }); } };
  const event = (name, d) => {
    d = d || {}; if (!V) return;
    switch (name) {
      case 'act': calmMood(); flying = []; air = false; chain = 0; break;
      case 'jump': air = true; M.fear = -9; break;
      case 'bounce': case 'toss': case 'release': air = true; break;
      case 'land': case 'catch': air = false; M.fear = -9; break;
      case 'danger': if (now - M.cheer > 0.5) M.fear = now; break;
      case 'perfect': M.cheer = now; M.big = 0.7; chain = d.chain || 0; if (chain === 3 || (chain > 3 && chain % 4 === 0)) { M.wave = now; throwIn('gul', 3); } break;
      case 'bag': case 'near': case 'trick': M.cheer = now; M.big = 0.6; break;
      case 'record': case 'life': M.cheer = now; M.big = 1.4; throwIn('gul', 5); break;
      case 'finish': M.cheer = now; M.big = 9; throwIn('gul', 9); break;
      case 'fall': air = false; M.cheer = -9; M.fear = -9; M.wave = -9; M.gasp = now; M.laugh = now + 0.3; throwIn('terlik', d.lives === 0 ? 3 : 1, V.W * 0.5); break;
      case 'again': M.laugh = Math.min(M.laugh, now - 0.6); flying = []; break;
    }
  };

  /* Figures are painted when they are first needed. To keep that out of the middle of a jump,
     every picture on the screen paints one figure of the act ahead of time. */
  const Z = 'tumble sit down up mid cheer walk wave', AHEAD = {
    lion: ['zipir', Z + ' ride leap duck', 'minnos', 'trot awake up leap down land crouch shock run sit eat'], balls: ['zipir', Z + ' flip crouch wobble flat stuck stand'],
    rope: ['zipir', Z + ' ip air net hang crouch wobble flip stand'], horse: ['zipir', Z + ' at stuck slide havlu kuyruk semsiye crouch flip hang', 'karamel', 'run jump land look brake stand'], trapeze: ['zipir', Z + ' trapez flip net air uc crouch bow'] };
  let ahead = [], dressed = null;
  const prepare = v => {
    const S = root.Sprites; if (!S) return; const id = act + '|' + (v.costume || '');
    if (id !== dressed) { dressed = id; ahead = []; const l = AHEAD[act] || []; for (let i = 0; i < l.length; i += 2) for (const n of l[i + 1].split(' ')) { const name = l[i] + '.' + n; if (S.make[name]) for (let f = 0; f < S.frames(name); f++) ahead.push([name, f, S.look(l[i], v.costume)]); } }
    const q = ahead.shift(); if (q) S.get(q[0], q[1], q[2]);
  };

  // ---- drawing --------------------------------------------------------------------------------
  const tile = (g, img, shift, y, W) => { for (let x = -mod(Math.floor(shift), TILE); x < W; x += TILE) g.drawImage(img, x, y); };
  const scenery = (g, v, W, X0) => { // life outside
    const t = v.t, y0 = L.viewY, o = L.out, m = Math.round(W * (v.upright ? 0.66 : 0.6)) + 20 + X0; if (!o.length) { if (town === 5) { g.fillStyle = P.U; for (let i = 0; i < W / 5; i++) { const x = mod(i * 23 - t * 14, W), y = mod(i * 31 + t * 90, L.gap + 6); g.fillRect(Math.floor(x), Math.floor(L.roofY + y), 1, 3); } } return; }
    if (town < 2) for (let i = 0; i < 3; i++) g.drawImage(o[Math.floor(t * 3 + i) % 2], Math.floor(mod(t * (7 + i) + i * 90, W + 40)) - 20, y0 + 16 + i * 5 + Math.round(Math.sin(t + i) * 2));
    if (town === 2) for (let i = 0; i < 3; i++) g.drawImage(o[i], m + [-52, 26, -14][i], y0 + 14 + [6, 0, 12][i] + Math.round(Math.sin(t * 0.5 + i * 2) * 4) - (i === 2 ? 8 : 0));
    if (town === 3 || town === 6) for (let i = 0; i < 3; i++) g.drawImage(o[i], m + [-48, 34, -74][i] + Math.round(Math.sin(t * 0.9 + i) * 5), y0 + 8 + i * 6 + Math.round(Math.sin(t * 1.4 + i * 2) * 3));
    if (town === 4) g.drawImage(o[Math.floor(t * 1.2) % 2], m - 92, L.standY - 36);
    if (town === 7) { g.drawImage(o[0], Math.floor(mod(t * 5, W + 60)) - 30, y0 + VH - 20); if (now - M.cheer < M.big && M.big > 1) for (let i = 0; i < 3; i++) { const q = mod(t * 0.9 + i * 0.37, 1), x = m - 30 + i * 44, y = y0 + 16 + (i % 2) * 9; g.fillStyle = P['ymp'[i]]; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.2832; if (q > 0.15) g.fillRect(Math.round(x + Math.cos(a) * q * 13), Math.round(y + Math.sin(a) * q * 11 + q * q * 5), 1, 1); } } }
  };
  const draw = (g, v) => {
    if (!L || V !== v) resize(v);
    now = v.t; const W = v.W, hero = v.hero, fy = L.fy, X0 = -Math.min(88, Math.round(v.x * 0.035));
    g.drawImage(L.view, X0, L.viewY); if (L.viewY > L.roofY) { g.fillStyle = P[['t', 'u', 'v', 'v', 'n', 'v', 'v', 'n'][town]]; g.fillRect(0, L.roofY, W, L.viewY - L.roofY); }
    scenery(g, v, W, X0);
    g.drawImage(L.roof, 0, 0);
    const fast = v.calm ? 0.7 : now - M.cheer < M.big ? 9 : 2.5; // no flicker for those who asked for quiet
    g.drawImage(L.lamps[Math.floor(now * fast) % 3], 0, L.roofY + 5);
    if (L.truss) for (let k = 0; k < 9; k++) { const a = (k + 0.5) / 9 * Math.PI, x = Math.round(W / 2 + Math.cos(a) * W * 0.3), y = Math.round(L.truss + Math.sin(a) * 5); g.fillStyle = P[(k + Math.floor(now * fast)) % 3 ? 'Y' : 'o']; g.fillRect(x, y + 1, 2, 2); }
    const sx = v.x * 0.3; tile(g, L.stand, sx, L.standY, W);
    const beat = root.Sound.beat();
    for (let base = -mod(Math.floor(sx), TILE); base < W; base += TILE) {
      for (const k of L.people) { const x = base + k.x; if (x < -13 || x > W) continue; const q = pose(k, x + 6, hero); g.drawImage(L.sheets[k.tone], k.kind * 13, q * 19, 13, 19, x, k.y + (q === 6 ? -1 : 0), 13, 19); }
    }
    for (let j = 0; j < L.rows; j++) { g.fillStyle = P.t; g.fillRect(0, L.standY + 4 + (j + 1) * ROW - 2, W, 1); }
    if (L.band) for (let base = -mod(Math.floor(sx), TILE); base < W; base += TILE) if (base + L.bandX < W && base + L.bandX > -70) g.drawImage(L.band[mod(Math.floor(beat || 0), 2)], base + L.bandX, L.standY - 7);
    tile(g, L.floor, v.x, fy - 12, W);
    if (v.ground === fy) g.drawImage(L.pool, hero - 60 + 6, fy + 1);
  };
  const front = (g, v) => {
    if (!L) return; prepare(v); const W = v.W, dt = Math.min(0.05, Math.max(0, v.t - t0)); t0 = v.t;
    const ox = v.hero - Math.floor(v.x), S = root.Sprites;
    for (let i = flying.length; i--;) { const f = flying[i]; f.t += dt; if (f.t < 0) continue; if (f.t > f.life) { flying.splice(i, 1); continue; } if (f.y > -6) { f.vy -= 380 * dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.y <= -6) f.y = -6 - Math.floor(f.s * 8); } const y = L.fy - Math.round(f.y); if (S) S.draw(g, f.name, f.y > -6 ? Math.floor(f.t * 12) : 0, Math.floor(f.x) + ox, y); }
    if (v.H - L.frontY < 12) return;
    const up = now - M.cheer < M.big && !v.calm; const y = L.frontY + (up ? Math.floor(now * 6) % 2 : 0); tile(g, L.front[up ? 1 : 0], v.x * 1.2, y, W);
  };
  const setup = q => { act = q.act; const t = q.town === undefined || q.town === null ? town : typeof q.town === 'string' ? Math.max(0, TOWNS.findIndex(a => a.id === q.town)) : mod(q.town | 0, 8); if (t !== town) { town = t; key = ''; } calmMood(); flying = []; };
  root.Stage = { TOWNS, postcard, setup, resize, draw, front, event, get act() { return act; }, get town() { return town; } };
})(typeof globalThis !== 'undefined' ? globalThis : window);

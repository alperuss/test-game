/* Simit kulesi: a simit swings on a stick, tap to drop it on the tower.
   What sticks out breaks off; three perfect ones in a row let it grow again.
   One world unit is one millimetre. Tower coordinates: y grows downwards, the
   tray on the head of the simit seller is at BASE and does not move; the camera does. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, lerp = M.lerp, part = M.part, ease = M.ease;

  const FULL = 150, H = 27;              // a whole simit seen from the side
  const MID = 180, BASE = 372;           // the tray
  const LOOK = 318;                      // where the top of the tower stays on the screen
  const HANG = 166, ROPE = 214;          // lower edge of the hanging simit; length of the rope
  const FALL = 0.26;                     // seconds from the finger to the tower
  const LIMIT = 40;                      // seconds
  const PERFECT = 9;                     // mm that still count as perfect: the simit snaps into place
  const GROW = 18, CHAIN = 3;            // mm that every perfect one gives back from the third in a row on
  const STREET = 566, STOREY = 98;       // the pavement and the height of one storey

  // How a stick swings: share of the way for an angle, starts at the side with 1.
  const SWINGS = {
    sakin: { tag: '', f: (a) => Math.cos(a), amp: 112, w: 1 },
    uyusuk: { tag: 'Uyuşuk değnek', f: (a) => clamp(Math.cos(a) * 1.45, -1, 1), amp: 112, w: 0.86 },
    kekeme: { tag: 'Kararsız değnek', f: (a) => Math.cos(a + 0.24 * Math.sin(3 * a)), amp: 112, w: 0.94 },
    saskin: { tag: 'Şaşkın değnek', f: (a) => 0.74 * Math.cos(a) + 0.3 * Math.cos(2 * a + 0.8), amp: 118, w: 0.94 },
    telas: { tag: 'Telaşlı değnek', f: (a) => Math.cos(a), amp: 66, w: 1.6 },
    uzun: { tag: 'Uzun kollu değnek', f: (a) => Math.cos(a), amp: 142, w: 0.86 }
  };

  const SAY = {
    perfect: ['Cuk oturdu!', 'Cetvel gibi!', 'Milim şaşmadı!', 'Tam göbekten!'],
    good: ['Kıl payı kaydı', 'Eli yüzü düzgün', 'Ucundan kıtır'],
    meh: ['Biraz yamuk', 'Kulağı koptu', 'Kedi görmesin'],
    bad: ['Yarısı kuşlara', 'Bu ne eğrilik?', 'Kahvaltı gitti'],
    miss: ['Güvercinin payı!', 'Boşa gitti!', 'Simit uçtu!']
  };
  const CHAT = { good: ['Maşallah!', 'Aferin sana!', 'Dik gidiyor!', 'Usta bu!'], bad: ['Eyvah!', 'Yamuk oldu!', 'Başıma düşecek!', 'Dikkat etsene!'], neck: ['Boynum!', 'Ağır oldu!', 'Belim tuttu!'] };

  // Millimetres beside the middle to a share of the points of one simit.
  const POINTS = [[0, 1], [4, 0.94], [9, 0.8], [18, 0.56], [32, 0.34], [60, 0.14], [110, 0]];
  // Everything collected to 0..1000. About 13 simits are an ordinary first tower.
  const CURVE = [[0, 0], [2, 140], [5, 370], [9, 565], [13, 670], [18, 760], [24, 850], [30, 920], [38, 965], [60, 1000]];
  const KIND = [1, 1.24, 1.14, 1, 1.12];

  function pieces(level, rng) {
    const list = [];
    const moods = ['sakin', 'uyusuk', 'uzun', 'kekeme', 'telas', 'saskin'];
    let deck = [], wind = 0, windLeft = 2, paws = [];
    for (let i = 0; i < 70; i++) {
      const p = { swing: 'sakin', side: rng.sign(), w: 2.05 + Math.min(i, 26) * 0.045, wind: 0, paw: 0, kind: rng.int(0, 3) };
      if (level === 2) {
        if (!deck.length) deck = rng.shuffle(moods);
        p.swing = i === 0 ? 'sakin' : deck.pop();
      }
      if (level === 3) {
        if (windLeft-- <= 0) {                                  // a new gust every two or three simits
          const old = wind;
          do { wind = rng.int(1, 3) * rng.sign(); } while (wind === old);
          windLeft = rng.int(1, 2);
        }
        p.wind = wind;
      }
      if (level === 4 && i > 0) {                               // two visits of the cat in every three simits
        if (!paws.length) paws = rng.shuffle([1, 1, 0]);
        p.paw = paws.pop() * rng.range(17, 36, 0.5) * rng.sign();
      }
      list.push(p);
    }
    return list;
  }
  const DRIFT = [0, 15, 28, 42];                                // mm that the wind carries a falling simit
  const drift = (w) => (w < 0 ? -1 : 1) * DRIFT[Math.abs(w)];

  /* ---------- pictures ------------------------------------------------------- */

  const DOUGH = [C.simit, '#d47f2e', '#b95e1b', '#cb7426'];

  /** A whole simit from the side around (0, 0). */
  function wholeSimit(c, kind) {
    const a = DOUGH[kind], r = M.rng('yan' + kind);
    c.save();
    art.solid(c, (p) => art.round(p, -FULL / 2, -H / 2, FULL, H, H / 2), a, art.dark(a, 0.32), -4, -7);
    c.beginPath(); art.round(c, -FULL / 2, -H / 2, FULL, H, H / 2); c.clip();
    c.lineCap = 'round';
    for (let x = -94; x < 80; x += 25) {                        // the twist
      c.strokeStyle = art.dark(a, 0.36); c.lineWidth = 4.2;
      c.beginPath(); c.moveTo(x - 2, 15); c.bezierCurveTo(x + 6, 5, x + 16, 1, x + 25, -15); c.stroke();
      c.strokeStyle = art.light(a, 0.36); c.lineWidth = 5;
      c.beginPath(); c.moveTo(x + 12, 1); c.quadraticCurveTo(x + 20, -4, x + 25, -8); c.stroke();
    }
    c.fillStyle = C.sesame;
    for (let i = 0; i < 34; i++) { c.beginPath(); c.ellipse(-71 + i * 4.2 + r() * 4, -9 + r() * 17, 2.7, 1.5, r() * 3, 0, 7); c.fill(); }
    c.restore();
  }

  /** The part of a simit from u to u + w (in mm along the whole one); x = left, y = top. */
  function piece(c, x, y, u, w, kind) {
    if (w <= 0.5) return;
    c.save();
    c.beginPath(); c.rect(x, y - 1, w, H + 2); c.clip();
    art.sprite(c, 'yan' + kind, x - u + FULL / 2, y + H / 2, FULL + 2, H + 2, (s) => wholeSimit(s, kind));
    c.restore();
    if (u > 0.4) crumb(c, x, y, u, 1);
    if (u + w < FULL - 0.4) crumb(c, x + w, y, FULL - u - w, -1);
  }
  // The soft inside at the place where a piece broke off.
  function crumb(c, x, y, depth, dir) {
    const r = H / 2, d = Math.min(depth, r), half = Math.sqrt(r * r - (r - d) * (r - d)) - 1.5, m = y + r;
    if (half < 3) return;
    const p = [[x, m - half]];
    for (let i = 0; i <= 6; i++) p.push([x + dir * (4 + (i % 2) * 3.4), m - half + 1 + (half * 2 - 2) * i / 6]);
    p.push([x, m + half]);
    art.poly(c, p, '#ffe9b8');
    c.fillStyle = '#e9b870'; c.fillRect(x + (dir > 0 ? 0 : -1.6), m - half, 1.6, half * 2);
  }

  /** A pigeon in the air or on a ledge; x, y = middle of the body. o: { dir, flap 0..1, sit } */
  function pigeon(c, x, y, k, o) {
    c.save(); c.translate(x, y); c.scale(k * (o.dir || 1), k);
    const grey = '#8d97b5', dark = '#6a7393';
    if (!o.sit) art.poly(c, [[-4, -2], [-26, -26 + o.flap * 44], [10, -5]], dark);
    art.poly(c, [[-12, -3], [-30, 1], [-28, 8], [-8, 7]], dark);
    art.solid(c, (p) => p.ellipse(0, 2, 17, 11, -0.15, 0, 7), grey, dark, -2, -4);
    if (o.sit) { art.oval(c, -5, 1, 12, 7, dark, -0.1); c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(-2, 11); c.lineTo(-2, 18); c.moveTo(4, 11); c.lineTo(4, 18); c.stroke(); }
    art.oval(c, 13, -6, 7, 9, C.teal, 0.5); art.disc(c, 17, -13, 7.5, grey);
    art.disc(c, 19, -14, 2.8, C.paper); art.disc(c, 19.6, -14, 1.5, C.ink);
    art.poly(c, [[23, -14], [31, -11], [23, -9]], C.orange);
    if (!o.sit) art.poly(c, [[-2, -3], [-14, -34 + o.flap * 52], [14, -3]], art.light(grey, 0.2));
    c.restore();
  }

  /** The gust as a cloud with cheeks, blowing to the right (dir 1) or left. */
  function gust(c, x, y, k, dir, power, t) {
    const puff = M.calm ? 0.5 : 0.5 + 0.5 * Math.sin(t * 5);
    c.save(); c.translate(x, y); c.scale(k * dir, k);
    [[-34, 4, 20], [-14, -12, 26], [14, -10, 24], [30, 6, 19], [4, 12, 24], [-18, 14, 20]].forEach((d) => art.disc(c, d[0] + 4, d[1] + 5, d[2], C.shadow));
    [[-34, 4, 20], [-14, -12, 26], [14, -10, 24], [30, 6, 19], [4, 12, 24], [-18, 14, 20]].forEach((d) => art.disc(c, d[0], d[1], d[2], C.paper));
    const cheek = 7 + power * 2 + puff * 1.5;
    art.disc(c, 10, 9, cheek, C.pink);
    art.disc(c, -4, -8, 3.4, C.ink); art.disc(c, 20, -8, 3.4, C.ink);
    c.strokeStyle = C.ink; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-11, -18); c.lineTo(1, -15); c.moveTo(26, -18); c.lineTo(16, -15); c.stroke();
    art.oval(c, 32, 8, 5, 4 + puff * 2.4, C.ink);
    c.restore();
  }

  /** The paw comes from the side; x = where the pads are, from = where the arm begins. */
  function paw(c, x, y, from, push) {
    const d = Math.sign(x - from) || 1, a = C.orange, b = art.dark(a, 0.24);
    c.save();
    c.fillStyle = b; c.beginPath(); art.round(c, Math.min(from, x - d * 14), y - 13, Math.abs(x - d * 14 - from), 30, 6); c.fill();
    c.fillStyle = a; c.beginPath(); art.round(c, Math.min(from, x - d * 14), y - 15, Math.abs(x - d * 14 - from), 26, 6); c.fill();
    c.fillStyle = b;
    for (let k = 34; k < Math.abs(x - from) - 4; k += 20) c.fillRect(x - d * k - 4, y - 15, 7, 15);
    art.disc(c, x - d * 15, y + 2, 21, b); art.disc(c, x - d * 16, y - 1, 20, a);
    [-13, 0, 13].forEach((k) => art.disc(c, x - d * (push ? 0 : 3) - Math.abs(k) * d * 0.3, y - 1 + k, 8, C.paper));
    [-13, 0, 13].forEach((k) => art.disc(c, x - d * (push ? -1 : 2) - Math.abs(k) * d * 0.3, y - 1 + k, 3.4, C.pink));
    c.restore();
  }

  // One storey without its wall: window, balcony, small life. (0, 0) = middle.
  function storey(c, shade, variant) {
    const wall = shade, deep = art.mix(wall, C.ink, 0.45), light = art.light(wall, 0.3);
    c.fillStyle = art.mix(wall, C.ink, 0.12); c.fillRect(-59, 42, 118, 6);
    c.fillStyle = light; c.fillRect(-33, -34, 66, 66);
    c.fillStyle = deep; c.fillRect(-28, -29, 56, 56);
    if (variant === 1) {                                        // curtains
      art.poly(c, [[-28, -29], [-4, -29], [-19, 6], [-20, 27], [-28, 27]], C.paper); art.poly(c, [[28, -29], [4, -29], [19, 6], [20, 27], [28, 27]], C.paper);
    } else if (variant === 2) {                                 // lamp is on, washing outside
      c.fillStyle = C.yellow; c.fillRect(-28, -29, 56, 56); c.fillStyle = light; c.fillRect(-2, -29, 4, 56); c.fillRect(-28, -4, 56, 4);
      [[-31, C.red], [-13, C.paper], [5, C.sky]].forEach((d) => { c.fillStyle = d[1]; c.fillRect(d[0], 34, 14, 17); });
      c.fillStyle = C.ink; c.fillRect(-36, 32, 74, 2);
    } else if (variant === 3) { c.fillStyle = light; c.fillRect(-2, -29, 4, 56); c.fillRect(-28, -4, 56, 4); }
    if (variant !== 2) {
      art.box(c, -37, 27, 74, 9, 2, light);
      if (variant !== 0) for (let i = 0; i < 4; i++) { art.box(c, -31 + i * 17, 17, 12, 11, 2, C.brown); art.disc(c, -25 + i * 17, 13, 6, C.green); art.disc(c, -27 + i * 17, 11, 3, i % 2 ? C.red : C.pink); }
    }
  }

  const WALLS = [art.mix(C.leaf, C.bottle, 0.42), art.mix(C.leaf, C.bottle, 0.58), art.mix(C.leaf, C.bottle, 0.3)];
  // Who lives where, seen from the street: side, storey, person, last mood by the game.
  const WINDOWS = { '-1:1': 'nermin', '1:2': 'efe', '-1:3': 'naci', '1:4': 'sevgi', '-1:5': 'leyla', '1:6': 'hasan', '-1:7': 'riza' };

  const heightOf = (side, col) => (col === 0 ? (side < 0 ? 9 : 8) : [6, 10, 7, 5, 9, 6, 8][(col + (side > 0 ? 2 : 0)) % 7]);

  /** Everything behind the tower, in tower coordinates. b = visible box. mood: of the people in the windows. */
  function city(c, b, t, mood, clock) {
    const at = (k) => STREET - k * STOREY;
    // far roofs
    const far = art.mix(C.leaf, C.bottle, 0.14);
    for (let i = Math.floor(b.x0 / 74); i * 74 < b.x1; i++) {
      const h = 330 + ((i * 7919) & 7) * 26;
      if (STREET - h < b.y1) { c.fillStyle = far; c.fillRect(i * 74, STREET - h, 68, h); }
    }
    [-1, 1].forEach((side) => {
      for (let col = 0; ; col++) {
        const x = MID + side * (155 + col * 124), left = x - 59;
        if (side < 0 ? left + 118 < b.x0 : left > b.x1) break;
        const n = heightOf(side, col), wall = WALLS[col % 3], top = at(n);
        if (top < b.y1) {
          c.fillStyle = wall; c.fillRect(left, top, 118, Math.min(b.y1, STREET) - top);
          c.fillStyle = art.dark(wall, 0.14); c.fillRect(left + 109, top, 9, Math.min(b.y1, STREET) - top);
          c.fillStyle = art.dark(wall, 0.4); c.fillRect(left - 4, top - 7, 126, 9);
          for (let k = 0; k < n; k++) {
            const y = at(k) - STOREY / 2;
            if (y + 50 < b.y0 || y - 50 > b.y1) continue;
            if (k === 0) { art.sprite(c, 'dukkan' + side + col, x, y, 118, STOREY + 2, (s) => { s.translate(0, STOREY / 2); s.scale(1.18, 1.42); art.shop(s, -50, 0, 100, [['Fırın', 'Terzi', 'Kasap', 'Manav'], ['Berber', 'Bakkal', 'Saatçi', 'Lokanta']][side < 0 ? 0 : 1][col % 4], [C.teal, C.orange, C.yellow, C.pink][(col + (side > 0 ? 1 : 0)) % 4], side + ':' + col); }); continue; }
            const who = col === 0 && WINDOWS[side + ':' + k], variant = who ? 0 : 1 + ((k * 5 + col * 3 + (side > 0 ? 1 : 0)) % 3);
            art.sprite(c, 'kat' + (col % 3) + variant, x, y, 118, STOREY, (s) => storey(s, wall, variant));
            if (who) {
              c.save(); c.beginPath(); c.rect(x - 28, y - 44, 56, 71); c.clip();
              const down = LOOK - y - b.cam > 0, hop = mood === 'happy' && !M.calm ? -Math.abs(Math.sin(clock * 9 + k)) * 5 : 0;      // they watch the top of the tower
              art.sprite(c, 'komsu' + who + mood + down, x - side * 2, y - 5 + hop, 76, 84, (s) => art.person(s, 0, 39, 74, art.cast(who), { mood: mood, look: -side * 0.8, lookY: down ? 0.7 : -0.7, talk: mood === 'happy' ? 0.7 : 0 }));
              c.restore();
              art.box(c, x - 37, y + 27, 74, 9, 2, art.light(wall, 0.3));
            }
          }
          // roofs
          if (top > b.y0 - 60) {
            c.fillStyle = C.ink; c.fillRect(left + 28, top - 40, 3, 34); c.fillRect(left + 16, top - 38, 27, 3); c.fillRect(left + 20, top - 30, 19, 3);
            c.save(); c.translate(left + 84, top - 20); c.rotate(-0.6); art.oval(c, 0, 0, 17, 9, C.steel); art.disc(c, 1, -9, 3, C.ink); c.restore();
            if (col === 0 && side > 0) art.cat(c, left + 58, top - 6, 58, { t: t, look: -0.8, mood: mood === 'shock' ? 'shock' : 'calm' });
            if (col === 0 && side < 0) { pigeon(c, left + 104, top - 24, 0.9, { sit: true, dir: 1 }); pigeon(c, left + 66, top - 24, 0.9, { sit: true, dir: 1 }); }
          }
        }
      }
    });
    // over the street: washing, bunting, a kite, clouds, the plane, stars and the simit moon
    const up = (h) => BASE - h;
    const soft = (k) => art.mix(k, C.leaf, 0.5), rope = art.mix(C.leaf, C.bottle, 0.6), flags = [soft(C.red), soft(C.paper), soft(C.yellow), soft(C.paper)];
    art.bunting(c, 84, up(-46), 276, up(-46), { t: t, sag: 18, n: 7, rope: rope, colors: flags });
    art.bunting(c, 84, up(270), 276, up(286), { t: t + 1, sag: 20, n: 7, rope: rope, colors: flags });
    c.strokeStyle = rope; c.lineWidth = 2; c.beginPath(); c.moveTo(84, up(448)); c.quadraticCurveTo(MID, up(426), 276, up(454)); c.stroke();
    [[104, soft(C.paper), 30, 34], [138, soft(C.red), 24, 26], [208, soft(C.paper), 26, 38], [238, soft(C.sky), 24, 26]].forEach((d, i) => { const s = M.calm ? 0 : Math.sin(t * 2 + i) * 2; art.poly(c, [[d[0], up(440)], [d[0] + d[2], up(439)], [d[0] + d[2] + s, up(439 - d[3])], [d[0] + s, up(440 - d[3])]], d[1]); });
    const w = b.x1 - b.x0, sway = M.calm ? 0 : t;
    [[0.1, 790, 92], [0.72, 835, 116], [0.35, 900, 84], [0.9, 960, 100], [0.05, 1040, 120], [0.55, 745, 70]].forEach((d) => {
      const x = b.x0 + ((d[0] + sway * 0.006) % 1.2 - 0.1) * w; if (up(d[1]) > b.y0 - 60 && up(d[1]) < b.y1 + 60) art.cloud(c, x, up(d[1]), d[2], art.mix(C.paper, C.teal, 0.12));
    });
    if (up(640) < b.y1 + 60 && up(34) > b.y0) {           // the kite of Efe
      const x = 246 + Math.sin(sway * 1.3) * 10, y = up(640) + Math.cos(sway * 1.7) * 6;
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y + 30); c.quadraticCurveTo(262, y + 330, 292, up(34)); c.stroke();
      art.poly(c, [[x, y - 34], [x + 24, y], [x, y + 34], [x - 24, y]], C.red); art.poly(c, [[x, y - 34], [x + 24, y], [x, y]], C.yellow); art.poly(c, [[x, y + 34], [x - 24, y], [x, y]], C.yellow);
    }
    if (up(790) < b.y1 + 60 && up(790) > b.y0 - 60) {            // a plane with a banner
      const x = b.x0 + ((sway * 0.05 + 0.2) % 1.3) * w - 60, y = up(790);
      art.poly(c, [[x - 150, y - 13], [x - 34, y - 13], [x - 34, y + 13], [x - 150, y + 13], [x - 140, y]], C.paper);
      art.text(c, 'Düşme!', x - 90, y + 1, { size: 22, color: C.red, min: 0 });
      c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 34, y); c.lineTo(x - 14, y); c.stroke();
      art.solid(c, (p) => { p.moveTo(x - 16, y - 4); p.lineTo(x - 20, y - 20); p.lineTo(x - 8, y - 9); p.quadraticCurveTo(x + 24, y - 14, x + 34, y); p.quadraticCurveTo(x + 24, y + 11, x - 6, y + 9); p.closePath(); }, C.yellow, C.orange, -3, -4);
      c.fillStyle = C.ink; c.fillRect(x + 34, y - 12, 3, 24);
    }
    for (let i = 0; i < 60; i++) {
      const y = up(900 + ((i * 97) % 520)); if (y < b.y0 || y > b.y1) continue;
      art.disc(c, b.x0 + ((i * 61.8) % 100) / 100 * w, y, i % 5 ? 1.6 : 3, C.sesame);
    }
    if (up(1090) > b.y0 - 60 && up(1090) < b.y1 + 60) art.sprite(c, 'aysimit', 292, up(1090), 100, 100, (s) => art.simit(s, 0, 0, 46, { color: C.yellow }));
    // the street
    if (STREET < b.y1) {
      c.fillStyle = art.light(C.steel, 0.3); c.fillRect(b.x0, STREET, w, 12);
      c.fillStyle = art.mix(C.ink, C.steel, 0.25); c.fillRect(b.x0, STREET + 12, w, b.y1 - STREET);
      c.fillStyle = C.paper; for (let x = Math.floor(b.x0 / 62) * 62; x < b.x1; x += 62) c.fillRect(x, STREET + 34, 34, 6);
    }
  }
  const skyAt = (h) => (h < 520 ? art.mix(C.leaf, C.teal, part(h, 140, 520)) : h < 860 ? art.mix(C.teal, C.bottle, part(h, 520, 860)) : art.mix(C.bottle, C.ink, part(h, 860, 1150) * 0.7));

  /** The seller under his tray; (x, y) = middle of the tray's upper edge. */
  function seller(c, x, y, o) {
    const who = art.cast('cemal'), sink = o.sink || 0;
    c.lineCap = 'round';
    [-1, 1].forEach((s) => {
      c.strokeStyle = s < 0 ? who.shirt : art.dark(who.shirt, 0.2); c.lineWidth = 25;
      c.beginPath(); c.moveTo(x + s * 60, y + 168 + sink); c.quadraticCurveTo(x + s * 104, y + 110 + sink, x + s * 88, y + 48); c.stroke();
    });
    art.person(c, x, y + 196 + sink, 176, who, { mood: o.mood, look: o.look || 0, lookY: -1, talk: o.talk || 0 });
    [-1, 1].forEach((s) => {
      art.box(c, x + s * 88 - 11, y + 2, 22, 40, 10, s < 0 ? who.skin : art.dark(who.skin, 0.16));
    });
    if (o.sweat) for (let i = 0; i < 3; i++) { const k = (o.t * 1.3 + i / 3) % 1, s = i % 2 ? 1 : -1; art.disc(c, x + s * (34 + k * 22), y + 66 + k * k * 46 + i * 5, 3.6 * (1 - k * 0.5), C.sky); }
    // the cloth ring and the round tray
    art.solid(c, (p) => art.round(p, x - 38, y + 11, 76, 17, 8), C.paper, '#d9cfe0', -8, -3);
    c.fillStyle = C.red; for (let i = 0; i < 6; i++) c.fillRect(x - 31 + i * 12, y + 11, 4, 17);
    art.solid(c, (p) => { p.moveTo(x - 122, y - 4); p.lineTo(x + 122, y - 4); p.lineTo(x + 108, y + 14); p.lineTo(x - 108, y + 14); p.closePath(); }, C.yellow, '#d08a12', -20, -3);
    c.fillStyle = C.red; c.fillRect(x - 118, y + 1, 236, 3);
  }

  /** The cart he stands behind, x = middle, y = pavement. */
  function cart(c, x, y) {
    art.oval(c, x + 8, y + 32, 136, 7, C.shadow);
    [-78, 78].forEach((d) => { art.disc(c, x + d, y + 16, 17, C.ink); art.disc(c, x + d, y + 16, 10, C.yellow); art.disc(c, x + d, y + 16, 4, C.ink); });
    art.solid(c, (p) => art.round(p, x - 122, y - 46, 244, 58, 6), C.red, art.dark(C.red), -10, 0);
    art.box(c, x - 130, y - 54, 260, 13, 5, C.yellow); c.fillStyle = '#d08a12'; c.fillRect(x - 126, y - 44, 252, 3);
    art.text(c, 'Taze simit', x - 4, y - 16, { size: 34, color: C.paper, min: 0 });
  }

  function icon(c, t) {
    const T = t ? t % 2.2 : 0.4, swing = T < 1.1, k = ease.in(part(T, 1.1, 1.3)), x = swing ? Math.cos(T / 1.1 * Math.PI * 1.5) * 66 : 0;
    const drop = (i, dx, w, u) => piece(c, -FULL / 2 + dx + u, 96 - (i + 1) * H, u, w, i % 4);
    c.save(); c.translate(-6, -2); c.scale(0.33, 0.33);
    const bump = T > 1.3 ? Math.sin(part(T, 1.3, 1.6) * Math.PI) * 5 : 0;
    c.translate(0, bump);
    art.solid(c, (p) => { p.moveTo(-122, 94); p.lineTo(122, 94); p.lineTo(108, 114); p.lineTo(-108, 114); p.closePath(); }, C.yellow, '#d08a12', -20, -3);
    drop(0, 0, FULL, 0); drop(1, 0, FULL, 0); drop(2, 0, FULL, 0);
    c.translate(0, -bump);
    const y = lerp(-104, 96 - 4 * H, k);
    if (T < 1.1) { const kx = lerp(-16, x, 0.6); c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(-16, -176); c.lineTo(kx, y - 40); c.moveTo(x - 54, y + 3); c.lineTo(kx, y - 40); c.lineTo(x + 54, y + 3); c.stroke(); }
    c.strokeStyle = C.brown; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(150, -196); c.lineTo(-20, -176); c.stroke();
    if (T < 2.05) piece(c, x - FULL / 2, y + (T > 1.3 ? bump : 0), 0, FULL, 3);
    c.restore();
    art.hand(c, 28, 16, 21, T > 1.02 && T < 1.3 ? 1 : 0);
  }

  /* ---------- the game -------------------------------------------------------- */

  M.game({
    id: 'kule', name: 'Simit kulesi', hint: 'Tam üstüne gelince dokun', skill: 'Zamanlama', color: C.leaf, touch: 'tap',
    levels: ['Sakin değnek', 'Her değnek başka huylu', 'Rüzgar itiyor', 'Kedi patisi', 'Düğün var, simitçi oynuyor'],
    lines: {
      low: ['Güvercinler sana teşekkür ediyor.', 'Bu kule değil, kahvaltı.', 'Simitçi tepsiyi senden sakladı.'],
      mid: ['Kule ayakta, itibarın sallanıyor.', 'Kırıntılar da sayılsa birinciydin.', 'Kedi bile daha düz oturuyor.'],
      good: ['Mahalleli başını kaldırıp bakıyor.', 'Simitçinin boynu tutuldu, sen devam et.', 'Üst komşu manzaram kapandı diyor.'],
      high: ['Bu kule için ruhsat lazım.', 'Simidin ucu buluta değdi.'],
      top: ['Kuleye asansör lazım, başkan.', 'Bulutlar susam kokuyor, muhtar sensin.']
    },
    outro: 0.7,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const plan = pieces(level, rng);
      const words = {}; Object.keys(SAY).forEach((k) => { words[k] = rng.shuffle(SAY[k]); });
      const chat = {}; Object.keys(CHAT).forEach((k) => { chat[k] = rng.shuffle(CHAT[k]); });
      const beat = 1.45, look = Math.random;                                 // look: for pictures only

      // l, r = edges in tower coordinates, u = which part of the whole simit is left (from u mm on)
      const tower = [{ l: MID - FULL / 2, r: MID + FULL / 2, u: 0, kind: 0 }];
      const marks = [], clockFace = { left: LIMIT, total: LIMIT };
      let steps = 0, clock = 0, i = 0;
      let phase = 'swing', t0 = 0.55, dropX = 0, dropT = 0, push = null;      // phase: swing, fall, over
      let streak = 0, longest = 0, perfects = 0, sum = 0, points = 0, missed = false, overT = 0, done = false;
      // pictures only
      let cam = 0, lean = 0, leanV = 0, squash = 0, squashV = 0, sink = 0, sinkV = 0, bits = [], mood = 'calm', moodT = 0, flash = 0;
      let say = '', sayT = 9, sayWhere = 'seller', bird = null, blown = 0, lastBeat = 0, grown = 0;

      /** Where the dance has carried the whole tower at a moment (level 5). */
      const dance = (t) => (level === 5 ? 34 * part(t, 1.2, 7) * Math.sin(t * beat) : 0);
      const pushed = (t) => (push ? push.d * ease.out(part(t, push.t, push.t + 0.1)) : 0);
      const mid = () => { const a = tower[tower.length - 1]; return (a.l + a.r) / 2; };
      /** Middle of the top of the tower at a moment. */
      const topAt = (t) => mid() + pushed(t) + dance(t);
      const hangAt = (t) => { const p = plan[i], s = SWINGS[p.swing]; return MID + p.side * s.amp * s.f(p.w * s.w * Math.max(0, t - t0)); };
      const wide = () => { const a = tower[tower.length - 1]; return a.r - a.l; };

      function speak(s, where, pitch) { say = s; sayT = 0; sayWhere = where; audio.babble(Math.min(5, Math.ceil(s.length / 4)), pitch || 0.85); }
      function feel(m) { mood = m; moodT = 1.1; }

      function finish(miss) {
        phase = 'over'; missed = miss; overT = 0; push = null;
        clockFace.left = miss ? clockFace.left : 0;
        const q = clamp(points / 1000, 0, 1);
        marks.push({ q: q, label: tower.length - 1 + ' kat' });
        marks.push({ q: clamp(perfects / 12, 0, 1), label: perfects + ' tam isabet' });
        marks.push({ q: clamp(longest / 7, 0, 1), label: 'Seri ' + longest });
      }

      function land(tl) {
        const p = plan[i], top = tower[tower.length - 1], w = top.r - top.l;
        const shift = pushed(tl);                                            // the paw has moved the top for good
        top.l += shift; top.r += shift; push = null;
        const off = dropX + drift(p.wind) - topAt(tl), miss = Math.abs(off), y = BASE - tower.length * H;
        if (miss >= w - 1.5) {                                               // nothing under it
          bits.push({ x: dropX + drift(p.wind) - w / 2, y: y - H, vx: drift(p.wind) + Math.sign(off) * 30, vy: 230, rot: 0, vr: Math.sign(off) * 2.2, u: top.u, w: w, kind: p.kind, whole: true });
          bird = { from: off > 0 ? 1 : -1 };
          fx.verdict({ title: words.miss[0], detail: fmt.mm(miss, 0) + (off > 0 ? ' sağdan' : ' soldan') + ' geçti', q: 0, life: 1.2 });
          audio.whoosh(); audio.bad(); haptics.bad(); feel('shock');
          finish(true);
          return;
        }
        const next = { l: top.l, r: top.r, u: top.u, kind: p.kind, grew: 0 };
        const share = M.curve(miss, POINTS);
        sum += 0.5 + 0.5 * share;
        const n = tower.length;
        leanV += off * 1.1 + (look() - 0.5) * 8; squashV += 150 + Math.min(90, miss * 2); sinkV += 130;
        const x = topAt(tl);
        if (miss <= PERFECT) {
          streak++; perfects++; longest = Math.max(longest, streak);
          const g = streak >= CHAIN ? Math.min(GROW, FULL - w) : 0;
          if (g > 0) {
            const right = FULL - next.u - w, a = Math.min(g / 2, next.u), b = Math.min(g - a, right), a2 = Math.min(g - b, next.u);
            next.l -= a2; next.u -= a2; next.r += g - a2;
            next.grew = g; grown = 1;
          }
          const high = Math.min(streak, 9);
          fx.verdict({ title: streak >= CHAIN ? (g > 0 ? 'Simit kabardı!' : streak + ' tane üst üste!') : words.perfect[n % 4], detail: fmt.mm(miss) + (streak > 1 ? ', seri ' + streak : ' sapma'), q: 1, life: 0.75 });
          audio.thud(0.7);
          [0, 4, 7].forEach((k, j) => audio.tone(392 * Math.pow(2, ([0, 2, 4, 5, 7, 9, 11, 12, 14][high - 1] + k) / 12), { dur: 0.3, type: 'triangle', gain: 0.15, at: j * 0.045 }));
          haptics.good();
          fx.ring(x, LOOK_Y(n) + H / 2, { r: 60 + w * 0.5 + streak * 5, color: C.yellow, width: 9 });
          fx.burst(x - w / 2, LOOK_Y(n) + H, { n: 6 + high, colors: [C.sesame, C.paper, C.yellow], shape: 'dot', size: 3.4, speed: 210, angle: -2.5, spread: 1.4 });
          fx.burst(x + w / 2, LOOK_Y(n) + H, { n: 6 + high, colors: [C.sesame, C.paper, C.yellow], shape: 'dot', size: 3.4, speed: 210, angle: -0.6, spread: 1.4 });
          if (streak === 5 || streak === 10) { fx.burst(x, LOOK_Y(n), { n: 40, shape: 'strip', colors: [C.red, C.yellow, C.paper, C.sky], speed: 360 }); audio.win(); }
          feel('happy');
          flash = 1;
        } else {
          streak = 0;
          const cut = miss, bit = { y: y - H, vy: -40, vx: Math.sign(off) * (60 + look() * 60), rot: 0, vr: Math.sign(off) * (2 + look() * 3), kind: p.kind, w: cut };
          if (off > 0) { next.l += off; bit.u = next.u + w - cut; bit.x = top.r + dance(tl); }
          else { next.r += off; next.u += cut; bit.u = top.u; bit.x = top.l + off + dance(tl); }
          bits.push(bit);
          const key = miss < 20 ? 'good' : miss < 45 ? 'meh' : 'bad';
          fx.verdict({ title: words[key][n % 3], detail: fmt.mm(miss, 0) + (off > 0 ? ' sağda' : ' solda'), q: clamp(share, 0.05, 0.8), life: 0.75 });
          audio.thud(1); audio.crack(); haptics.heavy();
          fx.burst(off > 0 ? top.r + dance(tl) : top.l + dance(tl), LOOK_Y(n) + H / 2, { n: 7 + Math.round(cut / 6), colors: [C.sesame, C.simit, '#ffe9b8'], shape: 'square', size: 3, speed: 170, angle: off > 0 ? -0.5 : -2.6, spread: 1.8 });
          if (miss > 30) fx.shake(0.35);
          feel(miss > 30 ? 'shock' : 'calm');
          if (miss > 30) speak(chat.bad[n % 4], 'window', 1.25);
        }
        tower.push(next);
        points = M.curve(sum * KIND[level - 1], CURVE);
        if (n === 4) speak(chat.neck[0], 'seller', 0.85);
        else if (streak === 4) speak(chat.good[n % 4], 'window', 1.2);
        if (n % 10 === 0) { fx.pop(n + '. kat!', 180, 250, { size: 52, color: C.yellow, life: 1.2 }); audio.bell(); }
        // the next one
        i++;
        phase = 'swing'; t0 = tl + 0.12;
        if (plan[i].paw) {
          const w2 = next.r - next.l, d = Math.sign(plan[i].paw) * Math.min(Math.abs(plan[i].paw), w2 * 0.45);
          push = { t: tl + 0.42, d: Math.abs(mid() + d - MID) > 58 ? -d : d };
        }
        if (plan[i].wind !== p.wind) { blown = 0; audio.whoosh(); }
      }
      // Screen height of the upper edge of simit number n when it has landed.
      const LOOK_Y = (n) => BASE - (n + 1) * H + Math.max(0, LOOK - BASE + (n + 1) * H - H * 0.6);

      if (level === 5) speak('Düğün var!', 'seller', 0.85);

      const game = {
        get done() { return done; },
        get score() { return points; },
        get measure() {
          const n = tower.length - 1;
          return n + ' kat, ' + fmt.num(n * H / 10, 0) + ' cm simit';
        },
        steps: { total: 0, marks: marks },
        clock: clockFace,
        get count() { return tower.length - 1 + ' kat'; },

        down(p) {
          if (phase !== 'swing' || p.t < t0 + 0.02 || p.t >= LIMIT) return;
          dropX = hangAt(p.t); dropT = p.t; phase = 'fall';
          audio.pop(); audio.whoosh(); haptics.tap();
        },

        update(dt) {
          steps++; clock = steps * M.DT;
          if (phase === 'fall' && clock >= dropT + FALL) land(dropT + FALL);
          if (phase !== 'over') {
            clockFace.left = Math.max(0, LIMIT - clock);
            if (phase === 'swing' && clock >= LIMIT + 0.05) {          // a touch may be reported a moment late
              fx.verdict({ title: 'Süre doldu!', detail: 'Kule ayakta', q: 0.9, life: 1.3 });
              audio.bell(); feel('happy');
              finish(false);
            }
          } else {
            overT += dt;
            if (overT >= (missed ? 0.8 : 1)) done = true;
          }

          // from here on looks only
          moodT -= dt; sayT += dt; flash = Math.max(0, flash - dt * 3.4); grown = Math.max(0, grown - dt * 2.5); blown += dt;
          if (moodT < 0 && phase !== 'over') mood = 'calm';
          const want = Math.max(0, LOOK - (BASE - tower.length * H));
          cam += (want - cam) * (1 - Math.exp(-7 * dt));
          leanV += (-lean * 150 - leanV * 5) * dt; lean += leanV * dt;
          squashV += (-squash * 900 - squashV * 22) * dt; squash += squashV * dt;
          sinkV += (-sink * 420 - sinkV * 17) * dt; sink += sinkV * dt;
          bits.forEach((b) => { if (b.held) return; b.vy += (b.whole ? 260 : 1500) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; });
          if (bits.length > 8) bits.shift();
          if (push && clock >= push.t && clock - dt < push.t) { audio.tone(620, { to: 900, dur: 0.16, type: 'triangle', gain: 0.12 }); audio.thud(0.4); leanV += push.d * 1.4; }
          if (level === 5 && phase !== 'over') {                             // the drum plays with the dance
            const k = Math.floor((clock * beat / Math.PI) * 4);
            if (k !== lastBeat) { lastBeat = k; if (k % 4 === 0) audio.thud(0.5); else if (k % 4 !== 1) audio.tick(false); }
          }
        },

        /** What a player can see; for the bots of the tests. */
        probe() {
          const p = plan[i];
          return { phase: phase, index: i, since: clock - t0, hang: hangAt, top: topAt, mid: mid() + pushed(clock) + dance(clock), wind: p.wind, drift: drift(p.wind), dancing: level === 5, odd: p.swing !== 'sakin', fall: FALL, width: wide(), floors: tower.length - 1, pushing: !!push && clock < push.t + 0.1, left: LIMIT - clock };
        },
        /** For the unit tests. */
        look: () => ({ tower: tower, streak: streak, perfects: perfects, sum: sum }),

        draw(c, t, lead) {
          const now = clock + lead, n = tower.length, f = phase === 'over' ? ease.inOut(part(overT + lead, missed ? 0.75 : 0.35, missed ? 1.45 : 0.95)) : 0;
          // The camera: at the end it steps back until the whole tower fits.
          const foot = Math.min(view.y1 - 12, 560), full = foot - Math.max(view.y0 + 60, 24), Z = Math.min(1, full / (n * H + 210));
          const z = lerp(1, Z, f), wy = lerp(LOOK - cam, BASE + 178, f), sy = lerp(LOOK, foot, f);
          const b = { x0: MID - (MID - view.x0) / z, x1: MID + (view.x1 - MID) / z, y0: wy - (sy - view.y0) / z, y1: wy + (view.y1 - sy) / z, cam: sy - wy };
          c.fillStyle = skyAt(lerp(cam, n * H * 0.5, f)); c.fillRect(view.x0, view.y0, view.x1 - view.x0, view.y1 - view.y0);
          c.save();
          c.translate(MID, sy); c.scale(z, z); c.translate(-MID, -wy);
          city(c, b, t, mood === 'angry' ? 'calm' : mood, now);

          // the seller, then the tower from the bottom up
          const sway = M.calm ? 0 : lean, base = dance(now - Math.min(n, 12) * 0.018), press = M.calm ? 0 : squash;
          if (BASE - 20 < b.y1) seller(c, MID + base, BASE, { sink: clamp(sink, -4, 10), mood: phase === 'over' && !missed ? 'happy' : n > 9 || mood === 'shock' ? 'shock' : mood, look: clamp((hangAt(now) - MID) / 130, -1, 1), talk: phase === 'over' && !missed ? 0.8 : sayT < 0.8 && sayWhere === 'seller' ? Math.abs(Math.sin(t * 16)) : 0, sweat: n > 6 && !M.calm, t: t });
          if (STREET - 60 < b.y1) cart(c, MID, STREET + 10);
          for (let k = 0; k < n; k++) {
            const y = BASE - (k + 1) * H, depth = n - 1 - k;
            if (y > b.y1 || y + H < b.y0) continue;
            const s = tower[k], x = s.l + dance(now - Math.min(depth, 12) * 0.018) + sway * Math.sin(Math.min(1, depth / 9) * Math.PI) * 0.5 * (k ? 1 : 0) + (depth === 0 ? pushed(now) : 0);
            const down = depth < 6 ? Math.max(-3, press) * (1 - depth / 6) : 0;
            let g = 0;
            if (depth === 0 && s.grew && grown > 0) g = -s.grew * 0.5 * (1 - ease.back(1 - grown));     // rises like dough
            if (k) { c.fillStyle = C.shadow; c.fillRect(x + 5, y + H + down - 1, s.r - s.l - 6, 4); }
            piece(c, x - g, y + down, s.u - g, s.r - s.l + g * 2, s.kind);
            if (depth === 0 && flash > 0) { c.globalAlpha = flash * 0.75; art.box(c, x, y + down, s.r - s.l, H, H / 2, C.paper); c.globalAlpha = 1; }
          }
          bits.forEach((b2) => {
            if (b2.y > b.y1 + 40) return;
            c.save(); c.translate(b2.x + b2.w / 2, b2.y + H / 2); c.rotate(b2.rot); piece(c, -b2.w / 2, -H / 2, b2.u, b2.w, b2.kind); c.restore();
          });
          if (bird) this.thief(c, overT + lead);
          c.restore();

          if (level === 3) this.air(c, now, t);
          if (level === 5 && phase !== 'over') this.music(c, now, t);
          if (phase !== 'over') this.swinging(c, t, now);
          if (f > 0.5) {                                                     // how high it is
            const x = MID + (FULL / 2) * z + 26, y0 = foot - (178) * z, y1 = y0 - n * H * z, k = part(f, 0.5, 1);
            c.fillStyle = C.ink; c.fillRect(x, lerp(y0, y1, k), 5, (y0 - y1) * k); c.fillRect(x - 7, y0 - 2, 19, 4); c.fillRect(x - 7, lerp(y0, y1, k) - 2, 19, 4);
            sign(c, clamp(x + 48, 0, 316), Math.max(24, (y0 + y1) / 2), n - 1 + ' kat', 30, k);
          }
          if (sayT < 1.3 && say) {
            const pop = Math.min(part(sayT, 0, 0.15), 1 - part(sayT, 1.15, 1.3));
            if (sayWhere === 'seller') { if (BASE + cam + 60 < view.y1) art.bubble(c, say, 74, BASE + cam - 30, { size: 25, tail: [150, BASE + cam + 96], pop: pop }); }
            else art.bubble(c, say, n % 2 ? 70 : 290, 246, { size: 25, tail: [n % 2 ? 24 : 336, 330], pop: pop });
          }
          if (level === 2 && phase === 'swing' && SWINGS[plan[i].swing].tag) sign(c, 78, 74, SWINGS[plan[i].swing].tag, 22, part(now - t0, 0, 0.12));
          if (level === 4) this.cat(c, now, t);
        },

        /** The simit on its rope, or falling. */
        swinging(c, t, now) {
          const p = plan[i], top = tower[tower.length - 1], w = top.r - top.l, pivotY = HANG - ROPE - H;
          const inn = 1 - ease.out(part(now, t0 - 0.12, t0 + 0.08)), x = phase === 'fall' ? dropX : hangAt(now);
          const dx = clamp(x - MID, -150, 150), hy = pivotY + Math.sqrt(ROPE * ROPE - dx * dx) - inn * 90, tilt = Math.asin(dx / ROPE) * -0.5;
          let px = x, py = hy, rot = tilt;
          if (phase === 'fall') {
            const k = part(now, dropT, dropT + FALL), land_ = BASE - tower.length * H + cam - H;
            px = dropX + drift(p.wind) * k * k; py = lerp(hy, land_, k * k); rot = tilt * (1 - ease.out(k * 1.6));
            if (!M.calm) { c.fillStyle = 'rgba(255,255,255,.35)'; [-0.36, 0, 0.34].forEach((q, j) => c.fillRect(px + q * w - 2, py - 26 - 30 * k * (1 + j % 2), 4, 22 * k + 6)); }
          }
          // a pole somebody holds out of a window
          c.lineCap = 'round';
          c.strokeStyle = art.dark(C.brown, 0.25); c.lineWidth = 13; c.beginPath(); c.moveTo(view.x1 + 30, pivotY - 44); c.lineTo(MID - 8, pivotY + 2); c.stroke();
          c.strokeStyle = C.brown; c.lineWidth = 9; c.beginPath(); c.moveTo(view.x1 + 30, pivotY - 46); c.lineTo(MID - 8, pivotY); c.stroke();
          c.strokeStyle = C.ink; c.lineWidth = 3;
          if (phase === 'fall') {                                            // the empty rope jumps back
            const k = part(now, dropT, dropT + FALL), end = lerp(hy, pivotY + 40, ease.out(k)), ex = lerp(dropX, MID, k) + Math.sin(k * 14) * 10 * (1 - k);
            c.beginPath(); c.moveTo(MID, pivotY); c.quadraticCurveTo((MID + ex) / 2 + Math.sin(k * 9) * 16, (pivotY + end) / 2, ex, end); c.stroke();
          } else {
            const co = Math.cos(tilt), si = Math.sin(tilt), hx = Math.max(8, w * 0.36), kx = lerp(MID, px, 0.72), ky = lerp(pivotY, py, 0.72);
            c.beginPath(); c.moveTo(MID, pivotY); c.lineTo(kx, ky);
            [-1, 1].forEach((s) => { c.moveTo(kx, ky); c.lineTo(px + s * hx * co, py + H / 2 + s * hx * si - H / 2 + 3); }); c.stroke();
            art.disc(c, kx, ky, 5, C.red);
          }
          c.save(); c.translate(px, py + H / 2); c.rotate(rot); piece(c, -w / 2, -H / 2, top.u, w, p.kind);
          if (phase !== 'fall') { c.strokeStyle = C.ink; c.lineWidth = 3; const hx = Math.max(8, w * 0.36); [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(s * hx, -H / 2 - 1); c.lineTo(s * hx, H / 2 + 1); c.stroke(); }); }
          c.restore();
        },

        /** The wind can be seen before it matters: a cloud blows from one side, one to three lines strong. */
        air(c, now, t) {
          const w = plan[i].wind; if (!w || phase === 'over') return;
          const d = Math.sign(w), n = Math.abs(w), come = ease.back(part(blown, 0, 0.3)), run = M.calm ? 0 : t, x = MID - d * 146, y = 238;
          c.lineCap = 'round'; c.lineJoin = 'round';
          for (let k = 0; k < n; k++) {
            const yy = y + 8 + (k - (n - 1) / 2) * 25, a = x + d * 48, len = (150 + (k % 2) * 34) * come, bend = Math.sin(run * 9 + k * 2) * 4;
            [[C.ink, 10, 2.5], [C.paper, 6, 0]].forEach((q) => {
              c.strokeStyle = q[0]; c.lineWidth = q[1]; c.beginPath(); c.moveTo(a, yy + q[2]);
              c.bezierCurveTo(a + d * len * 0.3, yy - 8 + bend + q[2], a + d * len * 0.6, yy + 8 - bend + q[2], a + d * len, yy + q[2]);
              c.lineTo(a + d * (len - 13), yy - 9 + q[2]); c.moveTo(a + d * len, yy + q[2]); c.lineTo(a + d * (len - 13), yy + 9 + q[2]); c.stroke();
            });
          }
          gust(c, x - d * (1 - come) * 80, y, 0.86 + n * 0.08, d, n, run);
        },
        /** The wedding: notes dance up beside the tower. */
        music(c, now, t) {
          for (let k = 0; k < 6; k++) {
            const q = ((M.calm ? 0.4 : t * 0.32) + k / 6) % 1, x = MID + (k % 2 ? 1 : -1) * (112 + (k * 37) % 30) + Math.sin(q * 9 + k) * 9, y = lerp(430, 190, q), z = Math.sin(q * Math.PI);
            c.save(); c.translate(x, y); c.rotate(Math.sin(t * beat * 2 + k) * 0.25); c.scale(z, z);
            [[C.ink, 2.5, 3], [[C.yellow, C.paper, C.red][k % 3], 0, 0]].forEach((o) => {
              c.save(); c.translate(o[1], o[2]); c.fillStyle = c.strokeStyle = o[0]; c.lineWidth = 4; c.lineCap = 'round';
              c.beginPath(); c.ellipse(-5, 11, 7.5, 5.5, -0.4, 0, 7); c.fill();
              if (k % 2) { c.beginPath(); c.ellipse(16, 7, 7.5, 5.5, -0.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(1, 10); c.lineTo(1, -16); c.lineTo(22, -20); c.lineTo(22, 6); c.stroke(); art.poly(c, [[1, -16], [22, -20], [22, -12], [1, -8]], o[0]); }
              else { c.beginPath(); c.moveTo(1, 10); c.lineTo(1, -18); c.quadraticCurveTo(4, -8, 13, -6); c.stroke(); }
              c.restore();
            });
            c.restore();
          }
        },
        /** The cat leans in from the side, stretches and pushes. */
        cat(c, now, t) {
          if (!push && !this.after) return;
          const p = push || this.after; if (push) this.after = push; else if (now > p.t + 0.5) { this.after = null; return; }
          const come = ease.out(part(now, p.t - 0.3, p.t - 0.08)) * (1 - ease.in(part(now, p.t + 0.2, p.t + 0.45))); if (come <= 0) return;
          const d = Math.sign(p.d), top = tower[tower.length - 1], w = top.r - top.l, edge = d > 0 ? view.x0 : view.x1, home = d > 0 ? Math.max(view.x0, -10) : Math.min(view.x1, 370);
          const y = LOOK + H / 2 + cam - Math.max(0, LOOK - (BASE - tower.length * H)), reach = mid() + pushed(now) - d * w / 2;
          c.save(); c.translate(home + d * lerp(-70, 14, come), y + 22); c.rotate(d * 0.28); art.cat(c, 0, 0, 96, { t: t, look: d * 0.9, mood: 'calm' }); c.restore();
          paw(c, lerp(home, reach, come), y, home + d * 8, now > p.t);
        },
        /** The pigeon that gets what fell beside the tower. */
        thief(c, s) {
          const b = bits.find((q) => q.whole); if (!b) return;
          const d = -bird.from, meet = 0.42;
          let x, y;
          if (s < meet) {
            const k = part(s, 0.05, meet); x = b.x + b.w / 2 - d * 260 * (1 - k); y = b.y - 8 - 120 * (1 - k) * (1 - k);
          } else {
            if (!b.held) { b.held = true; b.at = { x: b.x, y: b.y }; audio.babble(2, 2.4); }
            const k = s - meet; x = b.at.x + b.w / 2 + d * k * 210; y = b.at.y - 8 + 40 * Math.sin(Math.min(1, k * 2.4) * Math.PI) - k * k * 190;
            b.x = x - b.w / 2; b.y = y + 8 + 4; b.rot += (Math.sin(s * 14) * 0.08 - b.rot) * 0.2;
          }
          pigeon(c, x, y - 6, 1.5, { dir: d, flap: 0.5 + 0.5 * Math.sin(s * 34) });
        }
      };
      return game;
    }
  });

  function sign(c, x, y, s, size, k) {
    if (k <= 0) return;
    const w = art.width(c, s, size) + size, h = size * 1.45;
    c.save(); c.translate(x, y); c.rotate(-0.04); c.scale(ease.back(k), ease.back(k));
    art.box(c, -w / 2 + 3, -h / 2 + 4, w, h, 5, C.ink); art.box(c, -w / 2, -h / 2, w, h, 5, C.yellow);
    art.text(c, s, 0, 1, { size: size });
    c.restore();
  }
})();

/* Dudak payı: hold to pour tea, let go at the line.
   All lengths of the glasses are in millimetres, volumes in millilitres.
   The skill: what is still in the air and the last drops come after you let go. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, part = M.part, ease = M.ease, DT = M.DT;

  const U = 2.5;                         // world units per millimetre
  const FOOT = 428;                      // y of the foot of the glass
  const GX = 184;                        // x of the middle of the glass
  const SPOUT_Y = 126;                   // where the tea leaves the spout
  const FALL_V = 60, FALL_G = 9000;      // the falling stream, world units
  const DOME = 1.7;                      // mm of tea that surface tension holds over the brim
  const CUBE = 2.6;                      // ml that a lump of sugar pushes up

  // Inside radius along the height: [height mm, radius mm]
  const GLASSES = {
    ince: { h: 88, pts: [[0, 15], [4, 19.5], [17, 24], [33, 22.5], [51, 17], [67, 19], [88, 26.5]] },
    ajda: { h: 94, pts: [[0, 19], [5, 25], [20, 29.5], [38, 27], [56, 21.5], [73, 23.5], [94, 31]], band: C.orange },
    su: { h: 90, pts: [[0, 22], [3, 24], [90, 29]] },
    fincan: { h: 50, pts: [[0, 15], [5, 22], [20, 30], [50, 34]], cup: true },
    kavanoz: { h: 86, pts: [[0, 25], [5, 30], [12, 31], [56, 31], [66, 27], [74, 23], [86, 23]], jar: true },
    kulah: { h: 84, pts: [[0, 6], [42, 19.5], [84, 33]] }
  };

  // A smooth curve through the points.
  function smooth(pts, h) {
    const slope = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); };
    let i = 1;
    while (i < pts.length - 1 && h > pts[i][0]) i++;
    const a = pts[i - 1], b = pts[i], d = b[0] - a[0], t = clamp((h - a[0]) / d, 0, 1), u = 1 - t;
    return u * u * (1 + 2 * t) * a[1] + t * u * u * d * slope(i - 1) + t * t * (3 - 2 * t) * b[1] - t * t * u * d * slope(i);
  }
  // Volume below every half millimetre, so that a slim waist fills faster than a wide belly.
  Object.keys(GLASSES).forEach((k) => {
    const g = GLASSES[k];
    g.r = (h) => smooth(g.pts, clamp(h, 0, g.h));
    g.vol = [0];
    for (let i = 1; i <= g.h * 2; i++) { const r = g.r(i / 2 - 0.25); g.vol.push(g.vol[i - 1] + Math.PI * r * r * 0.5 / 1000); }
    g.full = g.vol[g.vol.length - 1];
    g.brim = Math.PI * g.r(g.h) * g.r(g.h) / 1000;      // ml per mm at the brim
  });
  function heightOf(g, v) {
    if (v >= g.full) return g.h + (v - g.full) / g.brim;
    let a = 0, b = g.vol.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; if (g.vol[m] <= v) a = m; else b = m; }
    return (a + (v - g.vol[a]) / (g.vol[b] - g.vol[a])) / 2;
  }

  // Moods of the pot in level 3: factor of the flow after s seconds of pouring.
  const MOODS = {
    sakin: { tag: '', f: () => 1 },
    kekeme: { tag: 'Nazlı demlik', f: (s) => (s % 0.46 < 0.17 && s > 0.3 ? 0.12 : 1.3) },
    cosan: { tag: 'Coşan demlik', f: (s) => 0.45 + 1.15 * part(s, 0.2, 1.9) },
    tikali: { tag: 'Tıkalı demlik', f: (s, g) => (s < g.clog ? 0.9 : s < g.clog + 0.45 ? 0.05 : 1.75) },
    yorgun: { tag: 'Yorgun demlik', f: (s) => 1.45 - 0.95 * part(s, 0.3, 1.7) },
    sel: { tag: 'Deli demlik', f: () => 1.75 }
  };

  const ORDERS = ['Bir çay, demli olsun', 'Dudak payı bırak', 'Çizgiye kadar koy', 'Hadi, vapur kaçıyor', 'Çayın taze mi?', 'Bana da bir tane'];
  const SUGAR = ['', 'Tek şekerli', 'İki şekerli', 'Üç şekerli', 'Dört şeker, doktora söyleme'];
  const HURRY = ['Hadi evladım!', 'Çay soğudu!', 'Kök saldım burada', 'Otobüsüm geldi!'];
  const SAY = {
    perfect: ['Tam kıvamında!', 'Usta işi!', 'Cetvelle mi koydun?', 'Elini öpeyim!'],
    good: ['Eline sağlık', 'Güzel çay', 'İçilir bu'],
    over: ['Biraz coştun', 'Dudağım yandı', 'Dudak payı nerede?', 'Elin ağırmış'],
    under: ['Bir yudum eksik', 'Yarım mı kaldı?', 'Gerisi nerede?', 'Tasarruf mu bu?'],
    spill: ['Tabak da içti', 'Masa yıkandı', 'Sel bastı!'],
    none: ['Çay gelmedi', 'Kuru kuru oturduk']
  };

  // Millimetres off the line to points. Everybody meets the after-pour first: 5 mm, about half the points.
  const POINTS = [[0, 1000], [0.3, 960], [1, 870], [2, 760], [3.5, 625], [5, 510], [8, 330], [12, 170], [20, 50], [32, 0]];
  const KIND = [1, 1.5, 0.74, 0.95, 1.25];            // makes the five levels about equally hard

  function tasks(level, rng) {
    const bands = rng.shuffle([54, 61, 68, 74, 80]);
    const near = (h) => h + rng.range(-2.4, 2.4, 0.1);
    if (level === 2) {
      return rng.shuffle(['su', 'fincan', 'kavanoz', 'kulah', 'ajda']).map((type) => {
        const g = GLASSES[type];
        return { type: type, targets: [Number((g.h * rng.range(0.64, 0.88)).toFixed(1))], flow: rng.range(44, 58, 1) };
      });
    }
    if (level === 3) {
      return rng.shuffle(['kekeme', 'cosan', 'tikali', 'yorgun', 'sel']).map((mood, i) =>
        ({ type: 'ince', targets: [near(bands[i])], flow: 44, mood: mood, clog: rng.range(0.5, 1, 0.05) }));
    }
    if (level === 4) {
      return rng.shuffle([1, 2, 3, 2, 4]).map((n, i) =>
        ({ type: i % 2 ? 'ajda' : 'ince', targets: [near(bands[i])], flow: 46, sugar: n }));
    }
    if (level === 5) {
      return rng.shuffle([[22, 72], [44, 78], [33, 66]]).map((t, i) =>
        ({ type: i === 1 ? 'ajda' : 'ince', targets: [near(t[0]), near(t[1])], flow: 34, order: t[0] < 30 ? 'Açık olsun' : t[0] > 40 ? 'Zift gibi olsun' : 'Tavşan kanı olsun' }));
    }
    return bands.map((h) => ({ type: 'ince', targets: [near(h)], flow: 46 }));
  }

  /* ---------- pictures ------------------------------------------------------- */

  /** Outline between two shares of the radius (-1 = left wall, 1 = right wall), foot at (0, 0). */
  function slab(g, k0, k1, from, to, wall) {
    const p = new Path2D(), w = wall || 0, x = (h, k) => (g.r(h) * k + w * Math.sign(k)) * U;
    for (let h = from; h < to; h += 2) p.lineTo(x(h, k0), -h * U);
    p.lineTo(x(to, k0), -to * U); p.lineTo(x(to, k1), -to * U);
    for (let h = to - 1; h > from; h -= 2) p.lineTo(x(h, k1), -h * U);
    p.lineTo(x(from, k1), -from * U);
    p.closePath();
    return p;
  }
  // Path2D exists only in a browser, so the outlines are made when they are first drawn.
  function shape(g) {
    if (!g.path) {
      g.path = {
        inside: slab(g, -1, 1, 0, g.h), outside: slab(g, -1, 1, 0, g.h, 2.2),
        shine: slab(g, -0.8, -0.66, g.h * 0.12, g.h * 0.86), dark: slab(g, 0.66, 1, 0, g.h, 2.2), glow: slab(g, -0.5, -0.06, 0, g.h)
      };
    }
    return g.path;
  }

  function saucer(c, w) {
    art.oval(c, 14, 15, w * 1.02, 8, C.shadow);
    art.solid(c, (p) => { p.moveTo(-w, 0); p.lineTo(w, 0); p.quadraticCurveTo(w * 0.72, 15, w * 0.42, 15); p.lineTo(-w * 0.42, 15); p.quadraticCurveTo(-w * 0.72, 15, -w, 0); }, C.paper, '#d9cfe0', -12, 0);
    c.fillStyle = C.red; c.fillRect(-w + 4, 2.5, w * 2 - 8, 3);
    for (let i = -4; i <= 4; i++) art.disc(c, i * w * 0.155, 10, 2.1, C.red);
  }

  /** The empty glass behind the tea; drawn around the middle of its foot. */
  function glassBack(c, g) {
    if (g.cup) { c.strokeStyle = '#d9f1f0'; c.lineWidth = 12; c.beginPath(); c.arc(g.r(28) * U + 7, -27 * U, 21, -1.5, 1.7); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.32)'; c.fill(shape(g).outside);
    c.fillRect(-(g.r(0) + 2.2) * U, 0, (g.r(0) + 2.2) * 2 * U, 5);
  }
  /** Foot, brim and shine in front of the tea. */
  function glassFront(c, g) {
    const p = shape(g), r = (g.r(g.h) + 2.6) * U, foot = (g.r(0) + 2.2) * U;
    c.fillStyle = 'rgba(43,19,34,.13)'; c.fill(p.dark);
    c.fillStyle = 'rgba(255,255,255,.82)'; c.fill(p.shine);
    c.fillRect(-foot, -2, foot * 2, 7);
    if (g.jar) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-(g.r(81) + 3.4) * U, -81 * U, (g.r(81) + 3.4) * 2 * U, 4); }
    if (g.band) { c.fillStyle = g.band; c.fillRect(-r + 1, -g.h * U + 3, r * 2 - 2, 5); }
    art.box(c, -r, -g.h * U - 3, r * 2, 6, 3, C.paper);
  }

  /** Pot with the tip of its spout at (0, 0), tilt 0..1. kettle: the big steel one for the water. */
  function pot(c, tilt, kettle, lid) {
    c.save();
    c.rotate(-0.62 * tilt);
    c.translate(80, 34);
    const a = kettle ? C.steel : C.red, b = kettle ? '#9aa9b1' : '#ab1c24';
    c.strokeStyle = C.ink; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(46, -26); c.bezierCurveTo(88, -34, 88, 28, 48, 24); c.stroke();
    art.solid(c, (p) => { p.moveTo(-84, -33); p.quadraticCurveTo(-66, 18, -36, 28); p.lineTo(-38, -8); p.quadraticCurveTo(-54, -16, -64, -45); p.closePath(); }, a, b, -4, -4);
    art.solid(c, (p) => { p.moveTo(-34, -36); p.lineTo(34, -36); p.bezierCurveTo(66, -18, 62, 40, 36, 40); p.lineTo(-36, 40); p.bezierCurveTo(-62, 40, -66, -18, -34, -36); }, a, b, -13, -4);
    if (kettle) {
      c.fillStyle = C.ink; c.fillRect(-44, 32, 88, 5);
      c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); art.round(c, -42, -18, 9, 36, 4); c.fill();
    } else {                                              // a painted tulip on enamel
      c.fillStyle = C.paper; c.beginPath(); c.moveTo(-6, 20); c.bezierCurveTo(-30, 4, -22, -14, -20, -20); c.lineTo(-13, -8); c.lineTo(-6, -23); c.lineTo(1, -8); c.lineTo(8, -20); c.bezierCurveTo(10, -14, 18, 4, -6, 20); c.fill();
      c.fillStyle = C.yellow; c.fillRect(-46, 32, 88, 4);
      c.strokeStyle = C.paper; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, 18); c.lineTo(-6, 31); c.stroke();
    }
    c.fillStyle = b; c.fillRect(-33, -42, 66, 8);
    c.translate(0, -36 - (lid || 0)); c.rotate((lid || 0) * 0.02);
    art.solid(c, (p) => { p.moveTo(-38, 1); p.quadraticCurveTo(-30, -19, 0, -19); p.quadraticCurveTo(30, -19, 38, 1); p.closePath(); }, a, b, -9, 0);
    art.disc(c, 0, -23, 7, C.ink);
    c.restore();
  }

  function cube(c, x, y, s, rot) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    art.box(c, -s / 2, -s / 2, s, s, 3, C.paper);
    c.fillStyle = '#d9cfe0'; c.fillRect(s / 2 - 5, -s / 2 + 2, 5, s - 4);
    c.restore();
  }

  /** The painted board, swinging a little. */
  function board(c, view, short, t) {
    const top = short ? view.y0 : Math.min(0, view.y0 + 60), rope = 40 - top * 0.4;
    c.save(); c.translate(view.x1 > 480 ? 20 : 88, top); c.rotate(M.calm ? 0 : Math.sin(t * 1.1) * 0.02);
    c.fillStyle = C.ink; c.fillRect(-54, 0, 3, rope); c.fillRect(51, 0, 3, rope);
    c.translate(0, 34 - top * 0.55);
    art.box(c, -71, -19, 150, 48, 4, C.ink); art.box(c, -75, -24, 150, 48, 4, C.yellow);
    art.text(c, 'Çay ocağı', 0, 1, { size: 33, max: 134, color: C.red });
    c.restore();
  }

  function room(c, view, t) {
    const w = view.x1 - view.x0, short = view.y0 > -60;
    c.fillStyle = C.teal; c.fillRect(view.x0, view.y0, w, view.y1 - view.y0);
    // sun through the door
    art.poly(c, [[-60, view.y0], [80, view.y0], [430, 440], [220, 440]], art.light(C.teal, 0.13));
    // the shelf of the tea house
    const shelf = 118;
    c.fillStyle = art.dark(C.teal, 0.34); c.fillRect(view.x0, shelf, 98 - view.x0, 7);
    for (let x = 78, n = 0; x > view.x0 - 20; x -= 25, n++) {
      if (n % 4 === 3) { art.box(c, x - 11, shelf - 33, 22, 33, 3, C.yellow); c.fillStyle = C.red; c.fillRect(x - 11, shelf - 24, 22, 11); continue; }
      c.fillStyle = art.light(C.teal, 0.5);
      c.beginPath(); c.moveTo(x - 7, shelf); c.quadraticCurveTo(x - 12, shelf - 10, x - 6, shelf - 17); c.lineTo(x - 9, shelf - 29); c.lineTo(x + 9, shelf - 29); c.lineTo(x + 6, shelf - 17); c.quadraticCurveTo(x + 12, shelf - 10, x + 7, shelf); c.fill();
    }
    if (!short) art.awning(c, view.x0, view.y0, w, Math.min(76, -view.y0 - 22), C.red, C.paper, Math.round(w / 80) * 2 + 1);
    else if (view.x1 > 480) {
      art.bunting(c, view.x0 - 10, view.y0 + 8, 60, view.y0 + 20, { t: t, sag: 22 });
      art.bunting(c, 350, view.y0 + 14, view.x1 + 10, view.y0 + 4, { t: t + 1, sag: 22 });
    }
    if (view.x1 < 480 || view.x0 < -240) board(c, view, short, t);
    if (view.x1 > 500) {                                    // wide screens: the samovar
      const x = Math.min(view.x1 - 90, 530), y = 424;
      art.solid(c, (p) => { p.moveTo(x - 34, y); p.lineTo(x - 24, y - 26); p.bezierCurveTo(x - 78, y - 70, x - 60, y - 150, x - 30, y - 160); p.lineTo(x + 30, y - 160); p.bezierCurveTo(x + 60, y - 150, x + 78, y - 70, x + 24, y - 26); p.lineTo(x + 34, y); p.closePath(); }, C.yellow, '#d08a12', -20, 0);
      art.solid(c, (p) => { art.round(p, x - 26, y - 196, 52, 38, 10); }, C.steel, '#9aa9b1', -9, 0);
      art.disc(c, x, y - 90, 21, C.red); art.disc(c, x, y - 90, 12, C.paper);
      c.strokeStyle = C.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 52, y - 62); c.lineTo(x - 76, y - 62); c.lineTo(x - 76, y - 48); c.moveTo(x - 66, y - 62); c.lineTo(x - 66, y - 76); c.stroke();
      art.steam(c, x, y - 200, 60, t);
    }
  }

  function table(c, view, t, cat) {
    const y = 420, s = 40, w = view.x1 - view.x0, hem = y + 30 + s * 2;
    if (view.y1 > hem + 40) {                               // tall screens: the floor, and the cat in front of the cloth
      c.fillStyle = art.dark(C.teal, 0.42); c.fillRect(view.x0, hem - 10, w, view.y1 - hem + 10);
      c.fillStyle = art.dark(C.teal, 0.58); c.fillRect(view.x0, hem - 10, w, 24);
      c.fillStyle = art.dark(C.teal, 0.5); for (let x = Math.floor(view.x0 / 72) * 72; x < view.x1; x += 72) c.fillRect(x, hem + 14, 3, 200);
    }
    for (let x = Math.floor(view.x0 / s) * s, i = Math.floor(view.x0 / s); x < view.x1; x += s, i++) {
      c.fillStyle = i & 1 ? C.paper : C.red;
      c.beginPath(); c.arc(x + s / 2, hem, s / 2, 0, Math.PI); c.fill();
    }
    art.checks(c, view.x0, y + 30, w, s * 2 + 0.5, s, C.red, C.paper);
    c.fillStyle = art.light(C.red, 0.12); c.fillRect(view.x0, y, w, 30);
    for (let x = Math.floor(view.x0 / (s * 2)) * s * 2; x < view.x1 + s; x += s * 2) art.poly(c, [[x + s + 4, y], [x + s * 2 + 4, y], [x + s * 2 - 1, y + 30], [x + s - 1, y + 30]], C.paper);
    c.fillStyle = C.shadow; c.fillRect(view.x0, y + 30, w, 6);
    if (view.y1 > hem + 40) art.cat(c, 296, view.y1 - 12, 96, Object.assign({ t: t }, cat));
  }

  /** Tea or half mixed water: dem share 0..1 */
  const brew = (k) => (k >= 0.99 ? C.tea : art.mix('#f0a045', C.tea, Math.pow(clamp(k, 0, 1), 0.7)));

  function icon(c, t) {
    const T = t ? t % 2.6 : 1.5, hold = T > 0.35 && T < 1.5, g = GLASSES.ince, line = 66;
    const lvl = 10 + (line - 10) * part(T, 0.55, 1.62);
    c.save(); c.translate(-13, 45); c.scale(0.262, 0.262);
    saucer(c, 80);
    glassBack(c, g);
    c.save(); c.clip(shape(g).inside);
    c.fillStyle = C.tea; c.fillRect(-90, -lvl * U, 180, 300);
    c.fillStyle = C.teaLight; c.fillRect(-90, -lvl * U, 180, 7);
    if (T > 0.5 && T < 1.62) { c.fillStyle = C.tea; c.fillRect(-6, -300, 12, 300); }
    c.restore();
    if (T > 0.45 && T < 1.62) { c.fillStyle = C.tea; c.fillRect(-6, -282 + 60 * part(T, 1.5, 1.62), 12, 66); }
    glassFront(c, g);
    c.fillStyle = C.yellow; c.fillRect(-84, -line * U - 4, 168, 8);
    art.poly(c, [[-112, -line * U - 17], [-84, -line * U], [-112, -line * U + 17]], C.yellow);
    art.poly(c, [[112, -line * U - 17], [84, -line * U], [112, -line * U + 17]], C.yellow);
    c.save(); c.translate(0, -282); const lift = ease.inOut(hold ? part(T, 0.35, 0.5) : T >= 1.5 ? 1 - part(T, 1.5, 1.7) : 0);
    c.translate(12 * (1 - lift), -40 * (1 - lift)); pot(c, lift, false, 0); c.restore();
    c.restore();
    art.hand(c, 29, 12, 21, hold ? 1 : 0);
  }

  /* ---------- the game -------------------------------------------------------- */

  M.game({
    id: 'cay', name: 'Dudak payı', hint: 'Basılı tut, çizgide bırak', skill: 'El ayarı', color: C.teal,
    levels: ['İnce belli, sakin demlik', 'Boy boy bardak', 'Huysuz demlikler', 'Şekeri sonra atıyorlar', 'Önce dem, sonra su'],
    lines: {
      low: ['Çay ocağı seni kapıdan uğurladı.', 'Masa örtüsü çaya doydu.', 'Bu çayı kedi bile koklamadı.'],
      mid: ['Şimdilik tepsiyi taşı, demliğe bakarız.', 'Çırak oldun, ustalık haftaya.', 'Bardaklar seni affetti.'],
      good: ['Eli yatkın, gözü dalgın.', 'Kahvede adın geçmeye başladı.', 'Hasan Amca bir tane daha istiyor.'],
      high: ['Kahve ayağa kalktı, herkes senden çay istiyor.', 'Demliği sana zimmetledik.'],
      top: ['Çay ocağının anahtarı artık sende.', 'Bu el ayarıyla muhtar olunur.']
    },
    outro: 0.35,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const list = tasks(level, rng);
      const crowd = rng.shuffle(art.CAST), orders = rng.shuffle(ORDERS), hurry = rng.shuffle(HURRY);
      const words = {}; Object.keys(SAY).forEach((k) => { words[k] = rng.shuffle(SAY[k]); });
      const drips = list.map(() => [rng.range(0.16, 0.22), rng.range(0.32, 0.4), rng.range(0.52, 0.66)]);
      const window_ = level === 4 ? 5 : level === 5 ? 4.8 : 6;       // seconds to deal with one line
      const marks = [], errors = [];
      const water = audio.loop('pour'), murmur = audio.loop('crowd');
      const N = 26, wave = new Float64Array(N), waveV = new Float64Array(N);

      let i = 0, task, glass;
      let phase = 'in', pt = 0, stage = 0;      // phase and seconds in it
      let vol = 0, dem = 0, air = [], spilled = 0, level_ = 0, shown = 0;
      let tilt = 0, tiltV = 0, flow = 0, pourT = 0, startVol = 0, stageVol = 0, wait = 0;
      let holding = false, fresh = false, released = 0, dripsLeft = [];
      let cubes = 0, cubeT = 0, sunk = [], person, mood = 'calm', talk = 0, say = '', sayT = 0, last = null, clock = 0;
      let slideV = 0, landed = 0, landedT = 0, done = false, total = 0, kettleIn = 1, bubbles = [], overT = 0;

      const count = list.length * list[0].targets.length;

      function serve() {
        task = list[i]; glass = GLASSES[task.type]; person = crowd[i % crowd.length];
        phase = 'in'; pt = 0; stage = 0; vol = 0; dem = 0; air = []; spilled = 0; level_ = shown = 0; startVol = stageVol = 0;
        cubes = task.sugar || 0; sunk = []; mood = 'calm'; last = null; bubbles = []; overT = 0; kettleIn = 1;
        wave.fill(0); waveV.fill(0);
        speak(task.sugar ? SUGAR[task.sugar] : task.order || orders[i % orders.length]);
      }
      function speak(s) { say = s; sayT = 0; talk = 1; audio.babble(Math.min(6, Math.ceil(s.length / 5)), person.pitch); }
      const target = () => task.targets[stage];

      function startPour() { phase = 'pour'; pt = 0; pourT = 0; startVol = vol; fresh = false; sayT = Math.max(sayT, 9); }
      function stopPour(late) {
        // Take back what left the spout after the finger was really up.
        const back = Math.min(flow * late, air.length ? air[air.length - 1].v : 0);
        if (back > 0) air[air.length - 1].v -= back;
        // A slip of the finger does not count. Measured since this step began: many small sips are no way to the line.
        const pouredSoFar = vol + air.reduce((a, p) => a + p.v, 0) - stageVol;
        if (pouredSoFar < glass.full * 0.04) { phase = 'wait'; return; }
        phase = 'settle'; pt = 0; released = clock - late;
        dripsLeft = drips[i].slice(0, task.targets.length > 1 ? 2 : 3);
        haptics.tap();
      }
      function add(v) {
        const before = vol;
        vol += v;
        if (stage === 0) dem += v;
        const max = glass.full + DOME * glass.brim;
        if (vol > max) {
          spilled += vol - max; vol = max;
          if (overT <= 0) { fx.burst(GX + (rng2() < 0.5 ? -1 : 1) * glass.r(glass.h) * U, FOOT - glass.h * U, { n: 3, colors: [brew(dem / vol)], shape: 'drop', size: 4, speed: 120, spread: 2 }); overT = 0.07; }
        }
        return vol - before;
      }
      // Looks only, never part of the result.
      const rng2 = Math.random;

      function judge() {
        const g = glass;
        let mm = level_ - target();
        if (spilled > 0) mm += spilled / g.brim;
        const none = vol < g.full * 0.04, err = Math.min(Math.abs(mm), 40);
        const points = none ? 0 : M.curve(err * KIND[level - 1], POINTS), q = points / 1000;
        errors.push(err); total += points;
        marks.push({ q: q, label: none ? 'Yok' : (mm > 0 ? '+' : '') + fmt.num(mm, 1) });
        last = { mm: mm, q: q, none: none };
        const key = none ? 'none' : spilled > 0 ? 'spill' : err <= 0.8 ? 'perfect' : err <= 2.6 ? 'good' : mm > 0 ? 'over' : 'under';
        const detail = none ? '' : err < 0.05 ? 'tam çizgide' : fmt.mm(Math.abs(mm)) + (mm > 0 ? ' fazla' : ' eksik');
        mood = q > 0.72 ? 'happy' : q > 0.3 ? 'calm' : key === 'spill' ? 'shock' : 'angry';
        return { key: key, detail: detail, q: q };
      }
      function verdict() {
        const v = judge();
        const last_ = stage + 1 >= task.targets.length;
        fx.verdict({ title: last_ ? words[v.key][marks.length % words[v.key].length] : v.detail || 'Dem gelmedi', detail: last_ ? v.detail : '', q: v.q, life: last_ ? 1.15 : 0.7 });
        audio.verdict(v.q);
        if (v.key === 'perfect') {
          haptics.good();
          fx.burst(GX, FOOT - level_ * U, { n: 26, shape: 'strip', colors: [C.yellow, C.paper, C.red, C.leaf], speed: 280 });
          fx.ring(GX, FOOT - level_ * U, { r: 110, color: C.yellow });
        } else if (v.key === 'spill') { haptics.bad(); fx.shake(0.5); } else haptics.tap();
        phase = last_ ? 'verdict' : 'between'; pt = 0; sayT = 9;
      }

      function land(v, now) {
        add(v);
        landed += v;
        const m = N >> 1, k = Math.min(v * 9, 2.2);
        for (let j = -2; j <= 2; j++) waveV[m + j] += k * (9 - Math.abs(j) * 3);
      }

      function rock(ax) {                       // the surface of the tea: springs in a row
        for (let j = 0; j < N; j++) {
          const l = j ? wave[j - 1] : wave[j], r = j < N - 1 ? wave[j + 1] : wave[j];
          waveV[j] += ((l + r - 2 * wave[j]) * 2600 - wave[j] * 130 + ax * (j - N / 2 + 0.5) / N) * DT;
          waveV[j] *= 1 - 3.4 * DT;
        }
        for (let j = 0; j < N; j++) wave[j] = clamp(wave[j] + waveV[j] * DT, -9, 9);
      }

      const slide = (p, s) => (p === 'in' ? 330 * (1 - ease.out(part(s, 0, 0.5))) : p === 'verdict' ? -330 * ease.in(part(s, 0.72, 1.1)) : 0);

      serve();

      return {
        get done() { return done; },
        get score() { return total / count; },
        get measure() {
          const a = errors.length ? errors.reduce((x, y) => x + y, 0) / errors.length : 0;
          return 'Ortalama ' + fmt.mm(a) + ' sapma';
        },
        steps: { total: count, marks: marks },

        down() { holding = true; fresh = true; },
        up(p) { holding = false; if (phase === 'pour') stopPour(p.late); },

        update(dt) {
          clock += dt; pt += dt; sayT += dt; overT -= dt;
          talk = Math.max(0, talk - dt * 1.4);
          if (done) { rock(0); return; }

          const x0 = slide(phase, pt - dt), x1 = slide(phase, pt), v = (x1 - x0) / dt, ax = (v - slideV) / dt;
          slideV = v;

          if (phase === 'in' && pt >= 0.5) { phase = 'wait'; pt = 0; wait = 0; audio.clink(1); }
          if (phase === 'wait' || phase === 'pour') {
            wait += dt;
            if (phase === 'wait' && holding && fresh) startPour();
            if (phase === 'wait' && wait > 3 && wait - dt <= 3) { mood = 'angry'; speak(hurry[i % hurry.length]); }
            if (wait >= window_) {
              if (phase === 'pour') stopPour(0);
              if (phase === 'wait') { phase = 'settle'; pt = 0; dripsLeft = []; released = clock; }
            }
          }

          // the pot: a heavy thing on a wrist, not a tap
          const want = phase === 'pour' ? 1 : 0;
          tiltV += ((want - tilt) * 480 - tiltV * 42) * dt;
          tilt += tiltV * dt;
          if (phase === 'pour') pourT += dt;
          const open = ease.inOut(part(tilt, 0.32, 0.95));
          flow = open * task.flow * (stage ? 1.25 : 1) * MOODS[task.mood || 'sakin'].f(pourT, task);
          if (flow > 0.2 && (phase === 'pour' || phase === 'settle')) air.push({ born: clock, v: flow * dt });
          while (phase === 'settle' && dripsLeft.length && clock - released >= dripsLeft[0]) {
            dripsLeft.shift();
            air.push({ born: clock, v: 0.75, drop: true });
          }

          // what arrives
          const surface = FOOT - Math.min(level_, glass.h + DOME) * U, room_ = surface - SPOUT_Y;
          let got = 0;
          while (air.length) {
            const a = clock - air[0].born;
            if (FALL_V * a + FALL_G * a * a / 2 < room_) break;
            const p = air.shift();
            got += p.v;
            if (p.drop) { land(p.v, clock); audio.plip(level_ / glass.h); for (let j = 0; j < N; j++) waveV[j] += 60 * Math.exp(-Math.pow((j - N / 2) / 2, 2)) * -1; }
            else land(p.v, clock);
          }
          landedT = got > 0 ? Math.min(1, landedT + dt * 14) : Math.max(0, landedT - dt * 9);
          level_ = heightOf(glass, vol);
          water.set(landedT * clamp(flow / 60, 0.35, 1), level_ / glass.h);
          murmur.set(0.5, 0.5);
          rock(-ax * 0.9);

          // sugar
          if (phase === 'sugar') {
            cubeT += dt;
            if (cubes > 0 && cubeT >= 0.24) {
              cubes--; cubeT = 0;
              add(CUBE); level_ = heightOf(glass, vol);
              sunk.push({ x: (rng2() - 0.5) * 34, y: surface, rot: rng2() * 3, v: 0 });
              waveV[N >> 1] -= 320; waveV[(N >> 1) - 2] += 160; waveV[(N >> 1) + 2] += 160;
              audio.plip(0.1); audio.thud(0.25);
              fx.burst(GX, surface, { n: 5, colors: [brew(dem / vol)], shape: 'drop', size: 3, speed: 150, spread: 1.4 });
            }
            if (cubes === 0 && cubeT > 0.34) verdict();
          }
          sunk.forEach((s) => { s.v += 500 * dt; s.y = Math.min(s.y + Math.min(s.v, 150) * dt, FOOT - 10); });

          if (phase === 'settle' && !air.length && !dripsLeft.length && tilt < 0.3 && pt > 0.2 + (task.targets.length > 1 ? 0 : 0.1)) {
            if (cubes > 0 && vol > 0.5) { phase = 'sugar'; pt = 0; cubeT = 0.05; } else { cubes = 0; verdict(); }
          }
          if (phase === 'between') {
            kettleIn = part(pt, 0, 0.35);
            if (pt >= 0.42) { stage = 1; stageVol = vol; phase = 'wait'; pt = 0; wait = 0; }
          }
          if (phase === 'verdict' && pt >= 1.1) {
            if (++i >= list.length) { i = list.length - 1; done = true; water.set(0, 0); } else serve();
          }
        },

        /** What a player can see; for the bots of the tests. */
        probe() {
          return { phase: phase, level: level_, target: target(), height: glass.h, index: marks.length, stage: stage, holding: phase === 'pour', cubes: task.sugar || 0, pourT: pourT, last: last && last.mm, widthAt: glass.r };
        },

        /** The first game of all: a hand shows that the finger stays down. */
        ghost(c, t) {
          const press = t % 2 < 1.4 ? 1 : 0;
          art.hand(c, 292, 316 + (press ? 0 : 12), 50, press);
        },

        draw(c, t, lead) {
          room(c, view, t);
          const gone = phase === 'verdict' ? ease.in(part(pt + lead, 0.78, 1.1)) : phase === 'in' ? 1 - ease.out(part(pt + lead, 0, 0.32)) : 0;
          const bob = Math.sin(t * (mood === 'angry' ? 9 : 2)) * 1.4;
          art.person(c, 44, 432 + gone * 210 + bob, 176, person, { mood: mood, look: phase === 'verdict' ? 0.4 : 0.9, lookY: phase === 'verdict' ? -0.2 : 0.4, talk: talk > 0 ? Math.abs(Math.sin(t * 17)) * Math.min(1, talk * 2) : 0 });
          table(c, view, t, { mood: mood === 'shock' ? 'shock' : 'calm', look: -0.6 });

          const x = GX + slide(phase, pt + lead), g = glass, y = FOOT;
          const color = brew(vol > 0 ? dem / vol : 1), lvl = Math.min(level_, g.h), surf = y - lvl * U;
          c.save(); c.translate(x, y + 5);
          saucer(c, 88);
          if (spilled > 0) { c.fillStyle = color; c.beginPath(); c.ellipse(0, 1, Math.min(84, 40 + spilled * 4), 4.5, 0, 0, 7); c.fill(); }
          c.translate(0, -5);
          glassBack(c, g);

          // tea with a living surface; everything here is measured from the foot upwards
          if (vol > 0.01) {
            const r = g.r(Math.max(0.5, lvl)) * U, calm = Math.min(1, lvl / 6), up = -lvl * U, p = shape(g);
            const top = (off) => {
              for (let j = 0; j < N; j++) {
                const k = j / (N - 1) * 2 - 1, dome = Math.max(0, level_ - g.h) * U * (1 - k * k * 0.85);
                c.lineTo(k * (r + 1), up + off - wave[j] * calm - dome);
              }
            };
            c.save();
            if (lvl >= g.h - 0.1) { c.beginPath(); c.rect(-r - 1, up - 14, r * 2 + 2, 15); const q = new Path2D(p.inside); q.rect(-r - 1, up - 14, r * 2 + 2, 15); c.clip(q); } else c.clip(p.inside);
            c.fillStyle = color; c.beginPath(); c.moveTo(-120, 4); c.lineTo(-120, up); top(0); c.lineTo(120, up); c.lineTo(120, 4); c.fill();
            c.save(); c.beginPath(); c.rect(-120, up + 5, 240, 400); c.clip();       // sun shining through
            c.fillStyle = art.mix(color, '#ff9a3c', 0.3); c.fill(p.glow); c.restore();
            if (landedT > 0.02) {                          // the stream digs in
              const deep = Math.min(lvl * U, 26 + flow * 0.9) * landedT, w = 12 + flow * 0.12;
              c.fillStyle = art.mix(color, '#ffc27a', 0.5);
              c.beginPath(); c.moveTo(-w * 0.5, up); c.quadraticCurveTo(-w * 1.3, up + deep * 0.7, Math.sin(t * 23) * 5, up + deep);
              c.quadraticCurveTo(w * 1.3, up + deep * 0.7, w * 0.5, up); c.fill();
              if (bubbles.length < 18 && rng2() < 0.5) bubbles.push({ x: (rng2() - 0.5) * w * 2.4, y: up + deep * (0.4 + rng2() * 0.6), r: 1.4 + rng2() * 2.6, born: t });
            }
            c.fillStyle = 'rgba(255,240,220,.6)';
            bubbles = bubbles.filter((b) => { const by = b.y - (t - b.born) * 70; if (by < up - 1 || t < b.born) return false; c.beginPath(); c.arc(b.x, by, b.r, 0, 7); c.fill(); return true; });
            sunk.forEach((s) => cube(c, s.x, s.y - y, 17, s.rot));
            c.strokeStyle = art.mix(color, '#ffc27a', 0.6); c.lineWidth = 4.5; c.lineJoin = 'round'; c.beginPath(); top(2); c.stroke();
            c.restore();
          }
          c.restore();

          // the stream: every parcel where it is now, so it starts, thins and breaks like water
          if (air.length) {
            c.save();
            c.beginPath(); c.rect(view.x0, view.y0, view.x1 - view.x0, surf + 3 - view.y0); c.clip();
            const tone = stage ? '#dff3f7' : C.tea, now = clock + lead;
            c.strokeStyle = tone; c.lineCap = 'round';
            let px = null, py = 0, pw = 0;
            for (let j = air.length - 1; j >= 0; j--) {
              const a = now - air[j].born, sy = SPOUT_Y + FALL_V * a + FALL_G * a * a / 2, sx = GX - 1;
              if (air[j].drop) { c.fillStyle = tone; c.beginPath(); c.arc(sx, sy, 4.6, 0, Math.PI); c.lineTo(sx, sy - 11); c.fill(); px = null; continue; }
              const w = clamp(Math.sqrt(air[j].v / DT) * 1.75 * (1 - 0.35 * part(sy, SPOUT_Y, FOOT)), 1.6, 17) + Math.sin(sy * 0.09 - t * 40) * 0.6;
              if (px !== null) { c.lineWidth = (w + pw) / 2; c.beginPath(); c.moveTo(px, py); c.lineTo(sx, sy + 0.5); c.stroke(); }
              px = sx; py = sy; pw = w;
            }
            c.restore();
          }
          c.save(); c.translate(x, y); glassFront(c, g); c.restore();

          // the line
          if (phase !== 'in' || pt > 0.25) this.lines(c, x, y);

          // sugar waiting on the saucer, then jumping
          for (let k = 0; k < cubes; k++) {
            let sx = 292 + (k % 2) * 27, sy = 408 - (k >> 1) * 23;
            if (phase === 'sugar' && k === cubes - 1) { const f = part(cubeT + lead, 0, 0.24); sx = M.lerp(sx, x, f); sy = M.lerp(sy, surf, f) - Math.sin(f * Math.PI) * 130; }
            else sx += slide(phase, pt + lead);
            cube(c, sx, sy, 22, phase === 'sugar' ? 0.2 : 0);
          }
          if (lvl > 20 && phase !== 'pour') art.steam(c, x, y - g.h * U - 6, 58, t);

          // the pot in a hand
          const swap = phase === 'between' ? kettleIn : 1, kettle = stage === 1 || (phase === 'between' && kettleIn > 0.5);
          const away = phase === 'verdict' ? ease.out(part(pt, 0, 0.3)) : phase === 'in' ? 1 - ease.out(part(pt, 0, 0.4)) : 0, hop = Math.sin(swap * Math.PI) * 260;
          const T = clamp(tilt + tiltV * lead, -0.1, 1.1), rest = 1 - T;
          c.save();
          c.translate(GX + 14 * rest + hop + away * 26, SPOUT_Y - 46 * rest - away * 18);
          c.save(); c.rotate(-0.62 * T); c.translate(80, 34);
          art.solid(c, (p) => { p.moveTo(74, -17); p.lineTo(900, -80 + 420 * T); p.lineTo(900, 20 + 420 * T); p.lineTo(80, 20); p.closePath(); }, C.paper, '#d9cfe0', -2, -14);
          c.restore();
          pot(c, T, kettle, phase === 'pour' ? Math.abs(Math.sin(t * 31)) * 2.2 : 0);
          c.save(); c.rotate(-0.62 * T); c.translate(80, 34);
          art.solid(c, (p) => { art.round(p, 62, -22, 24, 44, 11); }, '#f0b083', '#cf8a5c', -5, 0);
          c.fillStyle = '#cf8a5c'; [-10, 1, 12].forEach((k) => c.fillRect(63, k, 15, 2));
          c.restore();
          c.restore();

          const mood_ = MOODS[task.mood || 'sakin'];
          if (mood_.tag && phase !== 'verdict') tag(c, 262, 30, mood_.tag, C.yellow);
          if (level === 5 && phase !== 'verdict') tag(c, 262, 30, kettle ? 'Şimdi su' : 'Önce dem', C.yellow);
          if (sayT < 1.9 && say) art.bubble(c, say, 62, 212, { width: 104, size: 19, tail: [52, 330], pop: Math.min(part(sayT, 0, 0.18), 1 - part(sayT, 1.75, 1.9)) });
          if (phase === 'wait' && wait > window_ - 2.6) {     // patience runs out
            const k = part(window_ - wait, 0, 2.6);
            art.box(c, 104, 462, 160, 11, 5, C.ink); art.box(c, 106, 464, Math.max(7, 156 * k), 7, 3.5, C.yellow);
          }
        },

        lines(c, x, y) {
          task.targets.forEach((h, k) => {
            if (k < stage && phase !== 'verdict') return;
            const g = glass, ly = y - h * U, on = k === stage, r = (g.r(h) + 2) * U, blink = on && phase === 'wait' && !M.calm ? Math.abs(Math.sin(clock * 5)) * 4 : 0;
            const color = on || phase === 'verdict' ? C.yellow : art.mix(C.teal, C.yellow, 0.55);
            c.fillStyle = C.ink; c.fillRect(x - r, ly - 0.8, r * 2, 5);
            c.fillStyle = color; c.fillRect(x - r, ly - 2, r * 2, 4);
            art.poly(c, [[x - r - 23 - blink, ly - 10], [x - r - 3 - blink, ly], [x - r - 23 - blink, ly + 10]], color);
            art.poly(c, [[x + r + 23 + blink, ly - 10], [x + r + 3 + blink, ly], [x + r + 23 + blink, ly + 10]], color);
            if (task.targets.length > 1 && phase !== 'verdict') art.text(c, k ? 'su' : 'dem', x + r + 30 + blink, ly, { size: 24, align: 'left', color: C.paper });
          });
          if (last && (phase === 'verdict' || phase === 'between') && !last.none) {
            // how far off, as a measured gap beside the glass
            const h = task.targets[stage], a = y - h * U, b = a - last.mm * U, r = (glass.r(h) + 2) * U + 34, top = clamp(b, y - glass.h * U - 30, y);
            c.fillStyle = C.ink; c.fillRect(x + r, Math.min(a, top) - 1.5, 5, Math.abs(top - a) + 3);
            c.fillRect(x + r - 7, a - 2, 19, 4); c.fillRect(x + r - 7, top - 2, 19, 4);
          }
        }
      };
    }
  });

  function tag(c, x, y, s, color) {
    const w = art.width(c, s, 21) + 24;
    c.save(); c.translate(x, y); c.rotate(0.04);
    art.box(c, -w / 2 + 3, -14, w, 32, 5, C.ink);
    art.box(c, -w / 2, -17, w, 32, 5, color);
    art.text(c, s, 0, -1, { size: 21 });
    c.restore();
  }
})();

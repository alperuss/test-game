/* Yeşil yandı: honk the moment the light turns green, and at nothing else.
   All moments are fixed from the seed in create(); a honk is judged with p.t, the true
   time of the touch. A honk at red costs CEZA seconds and wakes the driver in front.
   Nothing that is heard gives the green away: muted players see everything too. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, lerp = M.lerp, part = M.part, ease = M.ease;

  const VX = 150, VY = 212;              // vanishing point of the street
  const GROUND = 410;                    // where the car in front stands
  const CARX = 128;
  const ROLL = 0.85;                     // seconds of rolling up to the next light
  const CEZA = 0.2;                      // every honk at red, in seconds
  const GUESS = 0.1;                     // nobody reacts faster than this: a lucky guess is an early honk
  const PATIENCE = 1.5;                  // after so long the others have honked for you
  const AWAY = 1.2;                      // the car in front drives off, we read the verdict
  const ON = { r: '#ff3b30', y: '#ffc51f', g: '#2fe57c', b: '#7fd4ff' };

  // Seconds of reaction (with penalties) to points.
  const POINTS = [[0.12, 1000], [0.18, 960], [0.22, 900], [0.26, 825], [0.3, 745], [0.35, 645], [0.4, 550], [0.46, 445], [0.55, 320], [0.7, 185], [0.9, 80], [1.3, 0]];

  // The tricks and how long they last.
  const TRICKS = { sari: 0.75, guvercin: 0.8, tabela: 0.95, balon: 1.7, papagan: 1.7, yaya: 1.9, adam: 1.1, firla: 0.6, arka: 0.7, kirp: 0.35, mavi: 0.75 };
  const MIX = [
    [['sari'], ['guvercin'], ['sari'], ['firla']],
    [['balon'], ['papagan'], ['tabela', 'sari'], ['tabela', 'tabela']],
    [['adam', 'yaya'], ['adam', 'sari'], ['yaya'], ['yaya', 'adam']],
    [['mavi'], ['kirp', 'mavi'], ['sari', 'mavi'], ['mavi', 'sari']],
    [['arka', 'tabela', 'sari'], ['yaya', 'arka'], ['papagan', 'firla'], ['adam', 'guvercin', 'mavi']]
  ];
  const FIRST = [[], ['tabela'], ['adam'], ['sari'], ['balon', 'sari']];

  const WORDS = {
    perfect: ['Şimşek gibi!', 'Yeşil bile şaşırdı!', 'Işıktan hızlı!'],
    good: ['Tam şoförsün', 'Güzel yakaladın', 'Refleks sağlam'],
    slow: ['Biraz daldın', 'Gözün neredeydi?', 'Uyandın mı?'],
    late: ['Günaydın!', 'Çay mı içiyordun?', 'Kuyruk uzadı'],
    miss: ['Herkes sana çaldı', 'Yeşil geçti gitti']
  };
  const GO = ['Tamam, gidiyorum!', 'Ay, ödüm koptu!', 'Gittim gittim!', 'Rüya görüyordum!', 'Kalktık işte!'];
  const ANGRY = ['Kırmızı, kırmızı!', 'Uçayım mı?', 'Acelen varsa dün çıksaydın', 'Işığa bak, bana değil', 'Kornan mı yeni?'];
  // The driver in front knows exactly what fooled you.
  const FOOLED = {
    sari: 'Sarı o, sarı!', guvercin: 'Güvercine mi çaldın?', tabela: 'O manavın tabelası!', balon: 'O balon, balon!', papagan: 'Papağan o yahu!',
    yaya: 'O şemsiye, ışık değil!', adam: 'O yayalara yandı!', firla: 'Ayağım kaydı, dur!', arka: 'Arkadakine uyma!', kirp: 'Ampul göz kırptı!', mavi: 'Mavi ne ayol?'
  };
  const HORNS = ['duut', 'vak', 'kamyon', 'zil', 'mehter'];
  const NOISE = { duut: 'Düüüt!', vak: 'Vak!', kamyon: 'Booop!', zil: 'Çın çın!', mehter: 'Tırırım!' };

  /* ---------- the plan --------------------------------------------------------- */

  // Where the lamps are. Units around the middle of the box.
  function lamps(rng, level) {
    const row = (list, gap, r, flat) => list.map((c, i) => ({ c: c, r: r, x: flat ? (i - (list.length - 1) / 2) * gap : 0, y: flat ? 0 : (i - (list.length - 1) / 2) * gap }));
    if (level !== 4) return { x: 300, y: 146, w: 86, h: 222, post: true, lamps: row(['r', 'y', 'g'], 68, 28) };
    const order = rng.shuffle(['r', 'y', 'g', 'b']), form = rng.pick(['dik', 'yatik', 'kare']);
    if (form === 'dik') return { x: 300, y: 146, w: 76, h: 232, post: true, lamps: row(order, 55, 24) };
    if (form === 'yatik') return { x: 226, y: 94, w: 236, h: 76, lamps: row(order, 56, 24, true) };
    return { x: 276, y: 122, w: 140, h: 140, lamps: order.map((c, i) => ({ c: c, r: 28, x: i % 2 ? 33 : -33, y: i > 1 ? 33 : -33 })) };
  }

  function plan(rng, level) {
    const list = [FIRST[level - 1]].concat(rng.shuffle(MIX[level - 1]));
    return list.map((ids) => {
      let at = rng.range(0.35, ids.length > 2 ? 0.5 : 0.95);
      const tricks = ids.map((id) => {
        const f = { id: id, at: at, to: at + TRICKS[id], pick: rng.int(0, 2) };
        at = f.to + rng.range(0.15, ids.length > 1 ? 0.45 : 0.9);
        return f;
      });
      if (!ids.length) at += 0.7;
      // Real lights show yellow before green too, but not always and never equally long.
      const yellow = rng.chance(0.55) && at < 3.9 ? at + rng.range(0.05, 0.6) : 0;
      const green = Math.min(5, yellow ? yellow + rng.range(0.35, 1) : at + rng.range(0.25, 1.7));
      return { tricks: tricks, yellow: yellow, green: green, box: lamps(rng, level) };
    });
  }

  /* ---------- pictures: the street ------------------------------------------------ */

  const back = (c) => art.mix(c, C.pink, 0.42);

  // Four houses like a piece of stage scenery; the inner edge is at the road.
  function houses(c, k, side) {
    const r = M.rng('ev' + k + side), walls = r.shuffle([C.yellow, C.teal, C.orange, C.paper, C.leaf, C.red]);
    let x = 190;
    for (let i = 0; i < 4; i++) {
      const w = [92, 104, 96, 110][(i + k) % 4], left = side < 0 ? x - w : -x, floors = [7, 5, 8, 6][(i * 3 + k) % 4];
      art.flat(c, left, 210 - 54, w, floors, back(walls[i % 6]), 'korna' + k + i + side);
      art.shop(c, left, 210, w, ['Manav', 'Berber', 'Fırın', 'Terzi', 'Kasap', 'Bakkal', 'Saatçi'][(k * 4 + i) % 7], back(walls[(i + 2) % 6]), 'k' + k + i);
      x -= w + 2;
    }
  }

  /** Runs draw() as if the thing stood at depth z (1 = at the red light). */
  function deep(c, z, draw) {
    if (z < 0.3 || z > 9) return;
    c.save(); c.translate(VX, VY); c.scale(1 / z, 1 / z); c.translate(-VX, -VY); draw(); c.restore();
  }

  function street(c, v, cam, t) {
    const w = v.x1 - v.x0;
    c.fillStyle = C.pink; c.fillRect(v.x0, v.y0, w, v.y1 - v.y0);
    const sky = art.light(C.pink, 0.2);
    for (let i = -6; i <= 6; i++) { const a = -Math.PI / 2 + i * 0.24; art.poly(c, [[VX, VY], [VX + Math.cos(a) * 900, VY + Math.sin(a) * 900], [VX + Math.cos(a + 0.12) * 900, VY + Math.sin(a + 0.12) * 900]], sky); }
    const drift = M.calm ? 0 : t * 3;
    art.cloud(c, v.x0 + ((90 + drift) % (w + 200)) - 40, Math.max(v.y0 + 78, -60), 92);
    art.cloud(c, v.x0 + ((w * 0.72 + drift * 0.7) % (w + 200)) - 40, Math.max(v.y0 + 40, -86), 66);
    // ground
    c.fillStyle = art.light(C.pink, 0.55); c.fillRect(v.x0, VY, w, v.y1 - VY);
    const far = 1.62, first = Math.floor(cam);
    for (let i = first + 6; i >= first - 2; i--) {
      const z = far + i - cam;
      if (z < 0.34 || z > 7.5) continue;
      const s = far / z, k = ((i % 3) + 3) % 3, y = VY + (GROUND - VY) / z - 210 * s;
      const left = VX - 186 / z, right = VX + 150 / z, near = s > 1.5 ? 2 : 1;
      if (left > v.x0) art.sprite(c, 'kornaL' + k + near, left - 200 * s, y, 400, 420, (p) => houses(p, k, -1), { scale: s, fine: near });
      if (right < v.x1) art.sprite(c, 'kornaR' + k + near, right + 200 * s, y, 400, 420, (p) => houses(p, k, 1), { scale: s, fine: near });
    }
    // road
    const at = (x, y) => VX + (x - VX) * (y - VY) / (GROUND - VY), end = v.y1 + 2, road = '#5a4a58';
    art.poly(c, [[VX, VY], [at(286, end), end], [at(-36, end), end]], art.light(C.steel, 0.4));
    art.poly(c, [[VX, VY], [at(272, end), end], [at(-24, end), end]], road);
    for (let i = Math.floor(cam * 3) - 3; i < cam * 3 + 26; i++) {           // dashes on the left of our lane
      const z0 = 0.55 + i / 3 - cam, z1 = z0 + 0.17;
      if (z0 < 0.42) continue;
      const y0 = VY + (GROUND - VY) / z0, y1 = VY + (GROUND - VY) / z1;
      art.poly(c, [[at(-4, y0), y0], [at(5, y0), y0], [at(5, y1), y1], [at(-4, y1), y1]], C.paper);
    }
    // the zebra crossing in front of every light, partly under the first car
    for (let j = Math.floor(cam / 2) - 1; j < cam / 2 + 3; j++) {
      const z0 = 1.12 + j * 2 - cam, z1 = z0 + 0.34;
      if (z0 < 0.42 || z0 > 5) continue;
      const y0 = VY + (GROUND - VY) / z0, y1 = VY + (GROUND - VY) / z1;
      for (let x = -16; x < 268; x += 36) art.poly(c, [[at(x, y0), y0], [at(x + 19, y0), y0], [at(x + 19, y1), y1], [at(x, y1), y1]], C.paper);
    }
  }

  /* ---------- pictures: the light ---------------------------------------------------- */

  function arrow(c, x, y, r, color) {
    art.poly(c, [[x, y - r * 0.62], [x + r * 0.56, y + r * 0.04], [x + r * 0.2, y + r * 0.04], [x + r * 0.2, y + r * 0.6], [x - r * 0.2, y + r * 0.6], [x - r * 0.2, y + r * 0.04], [x - r * 0.56, y + r * 0.04]], color);
  }
  function lamp(c, l, on, flash) {
    const color = ON[l.c], x = l.x, y = l.y, r = l.r;
    if (on) { c.globalAlpha = 0.3; art.disc(c, x, y, r + 9 + flash * 16, color); c.globalAlpha = 1; }
    art.disc(c, x, y, r, on ? color : art.mix(color, '#241019', 0.76));
    if (on) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x - r * 0.42, y - r * 0.5, r * 0.26, r * 0.14, -0.7, 0, 7); c.fill(); }
    // The green one carries an arrow: whoever cannot tell red from green sees it all the same.
    if (l.c === 'g') arrow(c, x, y + 1, r * 0.92, on ? '#0b6b3a' : '#12301f');
    if (l.c === 'b' && on) { art.disc(c, x - 8, y - 3, 3.4, C.ink); art.disc(c, x + 8, y - 3, 3.4, C.ink); c.strokeStyle = C.ink; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y + 3, 9, 0.3, 2.84); c.stroke(); }
    c.strokeStyle = '#140810'; c.lineWidth = 6; c.lineCap = 'butt';             // the visor
    c.beginPath(); c.arc(x, y, r + 1.5, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
  }
  /** on: the lamp that is lit, or ''. */
  function light(c, box, on, flash) {
    const w = box.w, h = box.h;
    c.save(); c.translate(box.x, box.y);
    if (box.post) {
      c.fillStyle = C.shadow; c.beginPath(); c.ellipse(16, GROUND + 18 - box.y, 34, 6, 0, 0, 7); c.fill();
      c.fillStyle = art.dark(C.yellow, 0.1); c.fillRect(-7, h / 2, 14, GROUND + 18 - box.y - h / 2);
      c.fillStyle = art.dark(C.yellow, 0.35); c.fillRect(3, h / 2, 4, GROUND + 18 - box.y - h / 2);
      c.fillStyle = C.ink; for (let y = h / 2 + 24; y < GROUND + 6 - box.y; y += 38) c.fillRect(-7, y, 14, 17);
      art.box(c, -16, GROUND + 10 - box.y, 32, 9, 3, C.ink);
    } else {
      c.fillStyle = C.ink; c.fillRect(-w * 0.3, -3000, 5, 3000); c.fillRect(w * 0.3 - 5, -3000, 5, 3000);
    }
    art.box(c, -w / 2 - 1, -h / 2 + 1, w + 13, h + 14, 25, C.shadow);
    art.box(c, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 25, C.paper);
    art.solid(c, (p) => art.round(p, -w / 2, -h / 2, w, h, 20), '#3a1f2f', '#241019', -7, -3);
    box.lamps.forEach((l) => lamp(c, l, on.indexOf(l.c) >= 0, l.c === 'g' ? flash : 0));
    c.restore();
  }
  /** The little light of the pedestrians, at the foot of ours. */
  function walkLight(c, go, t) {
    const x = 300, y = 318;
    art.box(c, x - 30, y - 38, 62, 80, 10, C.shadow);
    art.box(c, x - 33, y - 41, 62, 80, 10, C.paper);
    art.box(c, x - 29, y - 37, 54, 72, 7, '#241019');
    const color = go ? ON.g : ON.r, a = go && !M.calm ? Math.sin(t * 16) * 8 : 0;
    art.disc(c, x - 2, y - 22, 7, color);
    c.strokeStyle = color; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 2, y - 9); c.lineTo(x - 2, y + 7);
    if (go) { c.moveTo(x - 2, y + 7); c.lineTo(x - 12 - a, y + 25); c.moveTo(x - 2, y + 7); c.lineTo(x + 9 + a, y + 25); } else { c.moveTo(x - 5, y + 7); c.lineTo(x - 5, y + 26); c.moveTo(x + 2, y + 7); c.lineTo(x + 2, y + 26); }
    c.stroke();
  }

  /* ---------- pictures: the cars in front ------------------------------------------------ */

  /** A neighbour from behind; same size and place as art.person. */
  function behind(c, x, y, h, who) {
    const k = h / 100 * (who.small ? 0.86 : 1), dark = art.dark(who.skin, 0.2);
    c.save(); c.translate(x, y); c.scale(k, k);
    art.solid(c, (p) => { p.moveTo(-44, 1); p.bezierCurveTo(-44, -22, -34, -29, -14, -34); p.lineTo(14, -34); p.bezierCurveTo(34, -29, 44, -22, 44, 1); p.closePath(); }, who.shirt, art.dark(who.shirt, 0.2), -12, 0);
    art.box(c, -10, -48, 20, 20, 8, dark);
    art.disc(c, -21, -64, 5.5, who.skin); art.disc(c, 21, -64, 5.5, dark);
    const head = (p) => { p.moveTo(-22, -70); p.bezierCurveTo(-22, -100, 22, -100, 22, -70); p.lineTo(20, -54); p.bezierCurveTo(16, -40, -16, -40, -20, -54); p.closePath(); };
    if (who.scarf) art.solid(c, (p) => { p.moveTo(-26, -34); p.bezierCurveTo(-34, -108, 34, -108, 26, -34); p.lineTo(0, -16); p.closePath(); }, who.scarf, art.dark(who.scarf, 0.22), -8, 0);
    else {
      art.solid(c, head, who.bald ? who.skin : who.hair, who.bald ? dark : art.dark(who.hair, 0.3), -7, 0);
      if (who.bald) art.solid(c, (p) => { p.moveTo(-23, -72); p.quadraticCurveTo(0, -62, 23, -72); p.lineTo(20, -52); p.quadraticCurveTo(0, -44, -20, -52); p.closePath(); }, who.hair, art.dark(who.hair, 0.2), -7, 0);
      if (who.long) art.solid(c, (p) => art.round(p, -26, -84, 52, 62, 16), who.hair, art.dark(who.hair, 0.3), -7, 0);
      if (who.bun) { art.disc(c, 0, -94, 11, who.hair); art.disc(c, 3, -92, 3, C.yellow); }
      if (who.curls) [[-16, -82, 10], [0, -90, 11], [15, -82, 10], [-20, -68, 7], [20, -68, 7]].forEach((d) => art.disc(c, d[0], d[1], d[2], who.hair));
      if (who.cap) art.solid(c, (p) => { p.moveTo(-26, -72); p.bezierCurveTo(-30, -108, 30, -108, 26, -72); p.quadraticCurveTo(0, -64, -26, -72); }, who.cap, art.dark(who.cap, 0.3), -8, 0);
    }
    if (who.scarf) [[-14, -80], [2, -90], [14, -74], [-6, -62], [16, -52], [-18, -50], [3, -42]].forEach((d) => art.disc(c, d[0], d[1], 2.2, C.paper));
    c.restore();
  }
  /** turn 0 = we see the back of the head, 1 = the face. */
  function driver(c, x, y, h, who, turn, face, nod) {
    c.save(); c.translate(x, y); c.rotate(nod); c.scale(Math.max(0.12, Math.abs(Math.cos(turn * Math.PI))), 1);
    if (turn < 0.5) behind(c, 0, 0, h, who); else art.person(c, 0, 0, h, who, face);
    c.restore();
  }

  const glass = '#2c4a55';
  function pane(c, points) {
    art.poly(c, points, glass);
    return () => { c.beginPath(); points.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
  }
  const plate = (c, x, y, s) => { art.box(c, x - 40, y - 11, 80, 23, 4, C.paper); c.fillStyle = C.sky; c.fillRect(x - 38, y - 9, 8, 19); art.text(c, s, x + 4, y + 1, { size: 19, max: 64 }); };
  const tail = (c, x, y, w, h, on) => { art.box(c, x, y, w, h, 5, on ? '#ff5148' : '#b3202a'); c.fillStyle = C.orange; c.fillRect(x + 3, y + h - 8, w - 6, 5); };
  const wheels = (c, w) => { art.box(c, -w - 4, -34, 36, 36, 7, C.ink); art.box(c, w - 32, -34, 36, 36, 7, C.ink); };

  // Every car draws itself with the middle of its back wheels at (0, 0). seat: where the driver sits.
  const CARS = {
    sedan(c, who, o) {
      wheels(c, 88);
      art.solid(c, (p) => { p.moveTo(-84, -86); p.lineTo(-62, -150); p.quadraticCurveTo(-58, -158, -48, -158); p.lineTo(48, -158); p.quadraticCurveTo(58, -158, 62, -150); p.lineTo(84, -86); p.closePath(); }, C.yellow, '#d99a08', -9, -2);
      const clip = pane(c, [[-68, -90], [-50, -146], [50, -146], [68, -90]]);
      c.save(); clip(); c.clip(); driver(c, -24, -84, 64, who, o.turn, o.face, o.nod); c.fillStyle = 'rgba(255,255,255,.16)'; art.poly(c, [[20, -146], [44, -146], [14, -90], [-12, -90]], 'rgba(255,255,255,.18)'); c.restore();
      art.solid(c, (p) => art.round(p, -102, -98, 204, 78, 17), C.yellow, '#d99a08', -13, -5);
      c.fillStyle = '#d99a08'; c.fillRect(-72, -66, 144, 3);
      c.fillStyle = C.ink; for (let i = -9; i < 9; i++) c.fillRect(i * 10 + (i & 1 ? 0 : 0), i & 1 ? -86 : -80, 10, 6);      // checked band
      tail(c, -97, -74, 28, 26, o.brake); tail(c, 69, -74, 28, 26, o.brake);
      plate(c, 0, -46, '00 SİMİT 3');
      art.box(c, -106, -32, 212, 13, 6, C.steel); art.box(c, 56, -21, 18, 9, 4, C.ink);
      // half the house on the roof
      c.fillStyle = C.ink; c.fillRect(-56, -164, 112, 5);
      art.solid(c, (p) => art.round(p, -70, -186, 140, 23, 10), C.paper, '#d9cfe0', -6, -4);
      c.fillStyle = C.sky; for (let i = -58; i < 64; i += 22) c.fillRect(i, -186, 7, 19);
      art.solid(c, (p) => art.round(p, 12, -212, 48, 27, 5), C.red, art.dark(C.red), -7, 0);
      c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -160); c.lineTo(-36, -188); c.lineTo(36, -214); c.lineTo(62, -160); c.stroke();
    },
    dolmus(c, who, o) {
      wheels(c, 84);
      art.solid(c, (p) => art.round(p, -96, -212, 192, 192, 20), C.teal, art.dark(C.teal, 0.25), -13, -3);
      c.fillStyle = C.paper; c.fillRect(-96, -122, 183, 12);
      const clip = pane(c, [[-78, -198], [78, -198], [78, -130], [-78, -130]]);
      c.save(); clip(); c.clip();
      art.cat(c, 46, -124, 62, { t: o.t, look: -0.5, mood: o.turn > 0.5 ? 'shock' : 'calm' });
      driver(c, -28, -124, 74, who, o.turn, o.face, o.nod); art.poly(c, [[4, -198], [26, -198], [2, -130], [-20, -130]], 'rgba(255,255,255,.18)'); c.restore();
      c.fillStyle = art.dark(C.teal, 0.25); c.fillRect(-1, -110, 3, 78);
      art.box(c, -80, -104, 160, 30, 5, C.yellow); art.text(c, 'Arkamdan konuşma', 0, -89, { size: 21, max: 150 });
      tail(c, -92, -70, 18, 38, o.brake); tail(c, 74, -70, 18, 38, o.brake);
      plate(c, 0, -52, '00 ÇAY 11');
      art.box(c, -100, -34, 200, 14, 6, C.ink); art.box(c, 60, -22, 18, 9, 4, C.ink);
    },
    kamyonet(c, who, o) {
      wheels(c, 92);
      art.solid(c, (p) => art.round(p, -70, -212, 140, 110, 17), C.red, art.dark(C.red, 0.25), -11, -3);
      const clip = pane(c, [[-57, -198], [57, -198], [57, -136], [-57, -136]]);
      c.save(); clip(); c.clip(); driver(c, -16, -124, 74, who, o.turn, o.face, o.nod); art.poly(c, [[24, -198], [44, -198], [22, -130], [0, -130]], 'rgba(255,255,255,.18)'); c.restore();
      [[-74, -122, 21], [-38, -128, 24], [2, -124, 22], [40, -129, 24], [76, -121, 20]].forEach((d) => {           // a load of watermelons
        art.disc(c, d[0], d[1], d[2], C.green); c.strokeStyle = C.bottle; c.lineWidth = 4;
        [-0.5, 0.05, 0.6].forEach((k) => { c.beginPath(); c.ellipse(d[0] + k * d[2], d[1], d[2] * 0.22, d[2] * 0.92, 0, Math.PI * 0.5, Math.PI * 1.5, k > 0); c.stroke(); });
      });
      art.solid(c, (p) => art.round(p, -108, -114, 216, 80, 6), C.sky, art.dark(C.sky, 0.25), -10, -4);
      c.strokeStyle = C.yellow; c.lineWidth = 5; c.beginPath(); art.round(c, -98, -104, 190, 60, 5); c.stroke();
      art.text(c, 'Kesmece hayat', -3, -73, { size: 29, max: 164, color: C.paper });
      [[-90, -96], [84, -96], [-90, -52], [84, -52]].forEach((d) => art.disc(c, d[0], d[1], 6, C.red));
      tail(c, -104, -32, 26, 17, o.brake); tail(c, 78, -32, 26, 17, o.brake);
      plate(c, 0, -21, '00 KARPUZ 1');
    },
    motor(c, who, o) {
      art.box(c, -15, -60, 30, 62, 11, C.ink); art.box(c, -5, -52, 10, 48, 4, C.steel);
      c.strokeStyle = C.ink; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-54, -142); c.lineTo(-78, -176); c.moveTo(54, -142); c.lineTo(78, -176); c.stroke();
      art.oval(c, -82, -184, 15, 11, C.steel); art.oval(c, 82, -184, 15, 11, C.steel);
      art.solid(c, (p) => { p.moveTo(-60, -120); p.lineTo(60, -120); p.lineTo(46, -52); p.lineTo(-46, -52); p.closePath(); }, C.sky, art.dark(C.sky, 0.3), -8, 0);
      driver(c, 0, -122, 104, who, o.turn, o.face, o.nod);
      if (o.turn < 0.5 || o.turn > 0.6) {                                          // half a watermelon is a helmet too
        c.save(); c.translate(0, -122); c.rotate(o.nod); c.scale(1.04 * (who.small ? 0.86 : 1), 1.04 * (who.small ? 0.86 : 1)); c.translate(0, -76);
        art.solid(c, (p) => { p.moveTo(-31, 0); p.bezierCurveTo(-32, -42, 32, -42, 31, 0); p.closePath(); }, C.green, C.bottle, -8, 0);
        c.strokeStyle = C.bottle; c.lineWidth = 5; [-13, 1, 15].forEach((k) => { c.beginPath(); c.moveTo(k * 0.5, -31); c.quadraticCurveTo(k * 1.4, -18, k * 1.3, 0); c.stroke(); });
        c.fillStyle = C.paper; c.fillRect(-32, -3, 64, 5); c.restore();
      }
      c.fillStyle = C.ink; c.fillRect(-60, -66, 26, 20); c.fillRect(34, -66, 26, 20);
      art.solid(c, (p) => art.round(p, -72, -136, 144, 78, 9), C.red, art.dark(C.red, 0.25), -11, -4);
      art.text(c, 'Sıcak pide', -4, -108, { size: 31, max: 122, color: C.yellow }); art.text(c, 'soğutmadan gel', -4, -80, { size: 20, max: 122, color: C.paper });
      tail(c, -20, -56, 40, 14, o.brake);
      art.box(c, -26, -40, 52, 18, 4, C.paper); art.text(c, 'PİDE 1', 0, -31, { size: 19, max: 46 });
      art.steam(c, -52, -142, 38, o.t);
    },
    traktor(c, who, o) {
      c.fillStyle = C.ink; c.fillRect(-80, -72, 160, 14);
      c.fillStyle = C.ink; c.fillRect(56, -236, 9, 130); art.poly(c, [[52, -236], [69, -236], [74, -246], [58, -246]], C.ink);
      art.solid(c, (p) => art.round(p, -58, -124, 116, 86, 12), C.leaf, C.green, -11, -4);
      driver(c, 0, -118, 98, who, o.turn, o.face, o.nod);
      art.solid(c, (p) => art.round(p, -46, -142, 92, 44, 14), C.red, art.dark(C.red, 0.28), -9, -3);          // back of the seat
      art.text(c, 'Yavaş yavaş', -3, -119, { size: 21, max: 80, color: C.yellow });
      [-1, 1].forEach((s) => {
        art.solid(c, (p) => art.round(p, s < 0 ? -112 : 62, -132, 50, 134, 16), '#3a2432', C.ink, -9, 0);
        c.fillStyle = '#1c0b15'; for (let y = -122; y < 0; y += 17) c.fillRect(s < 0 ? -112 : 62, y, 41, 6);
        art.solid(c, (p) => { p.moveTo(s * 118, -120); p.quadraticCurveTo(s * 110, -152, s * 56, -140); p.lineTo(s * 56, -126); p.quadraticCurveTo(s * 100, -138, s * 106, -118); p.closePath(); }, C.leaf, C.green, -5, 0);
      });
      tail(c, -54, -92, 20, 22, o.brake); tail(c, 34, -92, 20, 22, o.brake);
      plate(c, 0, -56, '00 TARLA 5');
      // a hen that enjoys the ride
      c.save(); c.translate(-88, -150 + (M.calm ? 0 : Math.abs(Math.sin(o.t * 5)) * -3));
      art.solid(c, (p) => { p.moveTo(-19, 2); p.quadraticCurveTo(-26, -22, -14, -22); p.quadraticCurveTo(0, -12, 8, -28); p.quadraticCurveTo(20, -28, 18, -10); p.quadraticCurveTo(14, 4, -4, 4); p.closePath(); }, C.paper, '#d9cfe0', -5, 0);
      art.disc(c, 13, -30, 3.6, C.red); art.disc(c, 8, -30, 3.6, C.red); art.disc(c, 13, -20, 2, C.ink); art.poly(c, [[18, -21], [26, -17], [18, -14]], C.orange); c.restore();
    }
  };
  const PIPE = { sedan: 65, dolmus: 69, kamyonet: 80, motor: 18, traktor: 60 };
  const SEAT = { sedan: [-24, -126], dolmus: [-28, -166], kamyonet: [-16, -168], motor: [0, -188], traktor: [0, -178] };

  /* ---------- pictures: the tricks --------------------------------------------------------- */

  function shopSign(c, on, t) {
    const x = 44, y = 124;
    c.fillStyle = C.ink; c.fillRect(x - 60, y - 42, 80, 5); c.fillRect(x - 26, y - 40, 3, 16); c.fillRect(x + 14, y - 40, 3, 16);
    if (on) { c.globalAlpha = 0.35; art.box(c, x - 62, y - 38, 124, 76, 22, ON.g); c.globalAlpha = 1; }
    art.box(c, x - 46, y - 23, 100, 54, 9, C.shadow);
    art.box(c, x - 50, y - 27, 100, 54, 9, C.paper);
    art.box(c, x - 46, y - 23, 92, 46, 7, on ? ON.g : '#1c3b2a');
    art.text(c, 'Manav', x, y + 1, { size: 32, max: 84, color: on ? C.ink : '#3f7a58' });
    if (on && !M.calm) for (let i = 0; i < 7; i++) art.disc(c, x - 42 + i * 14, y - 20, 2.4, (i + Math.floor(t * 12)) % 2 ? C.paper : C.yellow);
  }
  function balloon(c, x, y, t) {
    const s = M.calm ? 0 : Math.sin(t * 3) * 5;
    c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y + 36); c.bezierCurveTo(x + 14 + s, y + 80, x - 12, y + 120, x + 8 + s, y + 170); c.stroke();
    art.solid(c, (p) => { p.moveTo(x, y + 38); p.bezierCurveTo(x - 48, y + 4, x - 34, y - 38, x, y - 38); p.bezierCurveTo(x + 34, y - 38, x + 48, y + 4, x, y + 38); p.closePath(); }, ON.g, '#16a052', -9, -2);
    art.poly(c, [[x - 7, y + 45], [x, y + 35], [x + 7, y + 45]], '#16a052');
    art.oval(c, x - 13, y - 16, 5, 9, 'rgba(255,255,255,.8)', 0.5);
  }
  function parrot(c, x, y, flap, s) {
    c.save(); c.translate(x, y); c.scale(s, 1);
    art.poly(c, [[14, 4], [58, 22], [52, 30], [6, 16]], C.sky);
    art.solid(c, (p) => { p.moveTo(-14, -20); p.bezierCurveTo(-34, -30, -30, -52, -12, -52); p.bezierCurveTo(8, -52, 22, -18, 22, 4); p.bezierCurveTo(20, 18, -10, 18, -14, -4); p.closePath(); }, ON.g, '#16a052', -6, 0);
    art.poly(c, [[-29, -42], [-42, -33], [-31, -27], [-26, -32]], C.red);
    art.disc(c, -17, -40, 5.5, C.paper); art.disc(c, -18.5, -40, 2.8, C.ink);
    c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(-26, -24); c.quadraticCurveTo(-8, -16, 2, -34); c.stroke();
    if (flap === null) art.poly(c, [[-4, -18], [20, -10], [30, 14], [6, 6]], '#16a052');
    else art.poly(c, [[-6, -14], [14, -10], [36, -14 - flap * 44], [8, -22 - flap * 20]], '#16a052');
    c.restore();
  }
  function pigeon(c, x, y, flap) {
    c.save(); c.translate(x, y); c.rotate(-0.12); c.scale(1.5, 1.5);
    art.poly(c, [[-22, 0], [-46, 8], [-44, -6]], '#8d9aa3');
    art.solid(c, (p) => { p.moveTo(-26, 2); p.bezierCurveTo(-14, -16, 12, -14, 22, -16); p.bezierCurveTo(36, -18, 36, -2, 24, 0); p.bezierCurveTo(14, 16, -14, 14, -26, 2); p.closePath(); }, C.steel, '#9aa9b1', -3, -4);
    art.poly(c, [[35, -10], [44, -7], [34, -5]], C.orange); art.disc(c, 27, -10, 2.6, C.red);
    art.poly(c, [[-10, -4], [12, -4], [-2, -8 - flap * 42], [-20, -6 - flap * 36]], '#7f8d97');
    c.restore();
  }
  /** Somebody walks right in front of our bonnet. kind 0 umbrella, 1 watermelon, 2 tray of simit. */
  function walker(c, x, who, kind, t) {
    const y = 456, s = M.calm ? 0.4 : Math.sin(t * 9), hop = Math.abs(s) * 4, k = who.small ? 0.86 : 1, top = y - 72 - hop - 104 * k;
    c.fillStyle = C.shadow; c.beginPath(); c.ellipse(x + 12, y - 4, 44, 7, 0, 0, 7); c.fill();
    c.strokeStyle = art.dark(C.sky, 0.45); c.lineWidth = 19; c.lineCap = 'butt';
    c.beginPath(); c.moveTo(x - 6, y - 76 - hop); c.lineTo(x - 6 - s * 21, y - 9); c.moveTo(x + 7, y - 76 - hop); c.lineTo(x + 7 + s * 21, y - 9); c.stroke();
    art.oval(c, x - 11 - s * 21, y - 6, 16, 7, C.ink); art.oval(c, x + 2 + s * 21, y - 6, 16, 7, C.ink);
    art.solid(c, (p) => { p.moveTo(x - 40 * k, y - 104 - hop); p.lineTo(x + 40 * k, y - 104 - hop); p.lineTo(x + 36 * k, y - 58 - hop); p.lineTo(x - 36 * k, y - 58 - hop); p.closePath(); }, who.shirt, art.dark(who.shirt, 0.2), -11, 0);
    art.person(c, x, y - 102 - hop, 92, who, { mood: 'happy', look: -1 });
    c.strokeStyle = who.shirt; c.lineWidth = 15; c.lineCap = 'round';
    if (kind === 0) {
      c.beginPath(); c.moveTo(x - 32, y - 118 - hop); c.lineTo(x - 46, y - 148 - hop); c.stroke();
      art.disc(c, x - 46, y - 156 - hop, 9, who.skin);
      c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 46, y - 146 - hop); c.lineTo(x - 26, y - 300 - hop); c.stroke();
      c.save(); c.translate(x - 26, y - 292 - hop); c.rotate(0.13);
      art.solid(c, (p) => { p.moveTo(-88, 34); p.quadraticCurveTo(-78, -48, 0, -52); p.quadraticCurveTo(78, -48, 88, 34); for (let i = 3; i > -4; i -= 2) p.quadraticCurveTo(i * 22 , 18, (i - 1) * 22, 34); p.closePath(); }, ON.g, '#16a052', -14, 0);
      c.strokeStyle = '#16a052'; c.lineWidth = 3; [-1, 0, 1].forEach((d) => { c.beginPath(); c.moveTo(0, -52); c.quadraticCurveTo(d * 40, -34, d * 44, 32); c.stroke(); });
      c.restore();
    } else {
      [-1, 1].forEach((d) => { c.strokeStyle = who.shirt; c.lineWidth = 15; c.beginPath(); c.moveTo(x + d * 34 * k, y - 120 - hop); c.lineTo(x + d * 42, top + 34); c.stroke(); art.disc(c, x + d * 40, top + 22, 9, who.skin); });
      if (kind === 1) {
        art.solid(c, (p) => p.ellipse(x, top - 20, 58, 46, 0, 0, 7), ON.g, '#16a052', -12, -3);
        c.strokeStyle = '#0d7a3d'; c.lineWidth = 7; [-34, -12, 12, 34].forEach((d) => { c.beginPath(); c.ellipse(x, top - 20, Math.abs(d), 45, 0, d < 0 ? 1.6 : -1.5, d < 0 ? 4.7 : 1.55); c.stroke(); });
      } else {
        art.box(c, x - 62, top + 6, 124, 12, 5, C.wood);
        for (let i = 0; i < 7; i++) art.sprite(c, 'kornaSimit', x - 42 + (i % 4) * 28 + (i > 3 ? 14 : 0), top - 6 - (i > 3 ? 18 : 0), 44, 44, (p) => art.simit(p, 0, 0, 20));
      }
    }
  }

  /* ---------- pictures: our own car ----------------------------------------------------------- */

  function cabin(c, v, t, press, steer, beat) {
    const top = 440, w = v.x1 - v.x0;
    // the dashboard with a fringe, as it should be
    art.solid(c, (p) => { p.moveTo(v.x0 - 5, top + 22); p.quadraticCurveTo(180, top - 22, v.x1 + 5, top + 22); p.lineTo(v.x1 + 5, v.y1 + 20); p.lineTo(v.x0 - 5, v.y1 + 20); p.closePath(); }, C.bottle, art.dark(C.bottle, 0.35), 0, -6);
    const n = Math.ceil(w / 22);
    for (let i = 0; i <= n; i++) {
      const k = i / n, x = lerp(v.x0, v.x1, k), y = top + 22 - 88 * k * (1 - k) * 0.96, sw = M.calm ? 0 : Math.sin(t * 5 + i) * 1.5;
      c.fillStyle = i % 2 ? C.yellow : C.red; c.beginPath(); c.moveTo(x - 7, y - 3); c.lineTo(x + 7, y - 3); c.lineTo(x + 4 + sw, y + 16); c.lineTo(x - 4 + sw, y + 16); c.fill();
    }
    if (v.y1 > 560) {                                        // more to see on tall screens
      const y = Math.min(588, v.y1 - 26);
      art.box(c, 160, y - 21, 104, 44, 6, C.ink); art.box(c, 166, y - 15, 70, 20, 3, C.orange); art.text(c, '88,8 FM', 201, y - 5, { size: 17, min: 0 });
      art.disc(c, 250, y - 5, 8, C.steel); c.fillStyle = C.steel; for (let i = 0; i < 5; i++) c.fillRect(167 + i * 14, y + 9, 10, 8);
      art.disc(c, 124, y, 25, C.ink); art.disc(c, 124, y, 20, C.paper);
      c.save(); c.translate(124, y); c.rotate(-2.2 + beat * 1.9 + (M.calm ? 0 : Math.sin(t * 31) * 0.04)); c.fillStyle = C.red; c.fillRect(-2, -17, 4, 20); c.restore(); art.disc(c, 124, y, 4, C.ink);
    }
    // the wheel
    const x = 180, y = 474;
    c.save(); c.translate(x, y + press * 3); c.scale(1, 0.72); c.rotate(steer);
    c.strokeStyle = C.shadow; c.lineWidth = 19; c.beginPath(); c.arc(5, 11, 108, 0, 7); c.stroke();
    c.strokeStyle = C.ink; c.lineWidth = 19; c.beginPath(); c.arc(0, 0, 108, 0, 7); c.stroke();
    c.strokeStyle = '#6d4a60'; c.lineWidth = 4; c.beginPath(); c.arc(-2, -4, 108, 3.5, 5.2); c.stroke();
    c.lineWidth = 17; c.strokeStyle = C.ink; c.beginPath(); c.moveTo(-100, 4); c.lineTo(100, 4); c.moveTo(0, 0); c.lineTo(0, 100); c.stroke();
    c.restore();
    c.save(); c.translate(x, y + 2); const s = 1 - press * 0.1; c.scale(s, s * 0.8);
    art.disc(c, 3, 8 - press * 6, 48, '#140810'); art.disc(c, 0, 0, 48, press > 0.3 ? '#fff0b8' : C.yellow);
    c.fillStyle = C.red; c.beginPath(); c.moveTo(-24, -8); c.lineTo(-10, -8); c.lineTo(10, -22); c.lineTo(10, 20); c.lineTo(-10, 7); c.lineTo(-24, 7); c.fill();
    c.strokeStyle = C.red; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(8, -1, 13, -0.8, 0.8); c.moveTo(8 + 22 * Math.cos(-0.8), -1 + 22 * Math.sin(-0.8)); c.arc(8, -1, 22, -0.8, 0.8); c.stroke();
    c.restore();
    // hands: the left one steers, the right one jumps to the horn
    hand(c, x - 101, y - 24 + steer * -60, 0.55, v);
    const k = ease.out(press);
    hand(c, lerp(x + 101, x + 26, k), lerp(y - 24 + steer * 60, y + 2, k), lerp(-0.55, -0.75, k), v);
  }
  function hand(c, x, y, rot, v) {
    c.save(); c.translate(x, y); c.rotate(rot);
    art.solid(c, (p) => { p.moveTo(-17, 16); p.lineTo(17, 16); p.lineTo(30, 260); p.lineTo(-30, 260); p.closePath(); }, C.sky, art.dark(C.sky, 0.25), -8, 0);
    art.box(c, -20, 13, 40, 11, 4, C.paper);
    art.solid(c, (p) => art.round(p, -17, -16, 34, 34, 13), C.skin, '#cf8a5c', -6, 0);
    c.fillStyle = '#cf8a5c'; [-8, 0, 8].forEach((k) => c.fillRect(k - 1, -15, 2.2, 15));
    c.restore();
  }
  function frame(c, v, t, mirror, swing) {
    const left = v.x0, right = v.x1;
    if (v.x1 > 440) {                                        // the window posts on wide screens
      art.poly(c, [[left - 5, v.y0 - 5], [left + 74, v.y0 - 5], [left + 14, v.y1 + 5], [left - 5, v.y1 + 5]], C.ink);
      art.poly(c, [[right + 5, v.y0 - 5], [right - 74, v.y0 - 5], [right - 14, v.y1 + 5], [right + 5, v.y1 + 5]], C.ink);
    }
    const tall = v.y0 < -70, x = tall ? 74 : Math.max(-92, v.x0 + v.px(v.h >= 640 ? 300 : 215) + 66);
    if (!tall && x > 160) return;                            // no room between the HUD and the traffic light
    const y = tall ? Math.max(v.y0 + v.px(62) + 22, -78) : v.y0 + 27;
    if (tall) { c.fillStyle = C.ink; c.fillRect(left, v.y0, right - left, Math.max(0, y - 40 - v.y0) * 0.35 + 4); }
    c.fillStyle = C.ink; c.fillRect(x - 5, v.y0, 10, y - v.y0);
    art.box(c, x - 62, y - 21, 124, 44, 14, C.ink);
    c.save(); c.beginPath(); art.round(c, x - 56, y - 15, 112, 32, 10); c.fillStyle = '#ffd7de'; c.fill(); c.clip();
    art.person(c, x + 4, y + 46, 88, mirror.who, { mood: mirror.mood, look: 0.2, talk: mirror.talk });
    c.restore();
    c.save(); c.translate(x, y + 22); c.rotate(swing);        // the blue bead against the evil eye
    c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 24); c.stroke();
    art.disc(c, 0, 36, 13, '#1668b8'); art.disc(c, 0, 36, 8.5, C.paper); art.disc(c, 0, 36, 5.5, C.sky); art.disc(c, 0, 36, 2.6, C.ink);
    c.restore();
  }

  function icon(c, t) {
    const T = t ? t % 2.4 : 1.35, on = T < 0.7 ? 'r' : T < 1.05 ? 'y' : 'g', press = T > 1.22 && T < 1.8 ? 1 : 0;
    c.save(); c.translate(-20, -4); c.scale(0.37, 0.37);
    light(c, { x: 0, y: 0, w: 86, h: 222, lamps: ['r', 'y', 'g'].map((k, i) => ({ c: k, r: 28, x: 0, y: (i - 1) * 68 })) }, on, on === 'g' ? 1 - part(T, 1.05, 1.4) : 0);
    c.restore();
    c.save(); c.translate(25, 8); const s = 1 - press * 0.08; c.scale(s, s);
    art.disc(c, 2, 3, 19, C.shadow); art.disc(c, 0, 0, 19, C.ink); art.disc(c, 0, 0, 14.5, press ? '#fff0b8' : C.yellow);
    c.fillStyle = C.red; c.beginPath(); c.moveTo(-8, -3); c.lineTo(-3, -3); c.lineTo(4, -8); c.lineTo(4, 8); c.lineTo(-3, 3); c.lineTo(-8, 3); c.fill();
    c.restore();
    if (press) { c.strokeStyle = C.paper; c.lineCap = 'round'; c.lineWidth = 3; const g = part(T, 1.22, 1.8); [0, 1].forEach((i) => { c.globalAlpha = 1 - g * 0.6; c.beginPath(); c.arc(25, 8, 24 + i * 7 + g * 4, -2.3, -0.8); c.stroke(); }); c.globalAlpha = 1; }
    art.hand(c, 29, 11 + (press ? 0 : 5), 18, 0);
  }

  /* ---------- the game ---------------------------------------------------------------------------- */

  M.game({
    id: 'korna', name: 'Yeşil yandı', hint: 'Yeşil yanınca bas, kanma', skill: 'Refleks', color: C.pink, touch: 'tap',
    levels: ['Sakin kavşak', 'Yeşil olan her şey', 'Yayalar yola indi', 'Şaşkın lambalar', 'Bütün mahalle yolda'],
    lines: {
      low: ['Işık seni bekledi, sen balonu.', 'Trafik sensiz daha hızlı akıyor.', 'Ehliyeti bakkaldan mı aldın?'],
      mid: ['Arkadakiler biraz söylendi.', 'Kornan hızlı, gözün başka yerde.', 'Dolmuş muavinliği için uygunsun.'],
      good: ['Öndeki araç seni unutmaz.', 'Kavşakta adın geçmeye başladı.', 'Dolmuşçular selam gönderdi.'],
      high: ['Yeşil yanmadan haberin oluyor sanki.', 'Kavşağın sahibi artık sensin.'],
      top: ['Işıkları söktük, seni diktik.', 'Bu refleksle muhtar olunur.']
    },
    outro: 0.3,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const rounds = plan(rng, level), N = rounds.length;
      const cars = rng.shuffle(Object.keys(CARS)), people = rng.shuffle(art.CAST).slice(), horns = rng.shuffle(HORNS), angry = rng.shuffle(ANGRY), go = rng.shuffle(GO);
      const words = {}; Object.keys(WORDS).forEach((k) => { words[k] = rng.shuffle(WORDS[k]); });
      const marks = [], results = [], engine = audio.loop('engine');

      let t = 0, i = 0, done = false, total = 0, penalties = 0;
      let start = 0.25, phase = 'wait';                       // wait: rolling up and red; go: after the green honk
      let green = start + ROLL + rounds[0].green;
      let shown = 0;                                          // when the player could see this green for the first time
      let early = 0, lastEarly = -9, honk = -9, honkKind = 0, answered = -9, quick = 0, missed = false;
      let say = '', sayAt = -9, sayLife = 1.3, turnAt = -9, turnTo = -9, mood = 'angry';
      let puff = 0;

      const red = () => start + ROLL;                         // from here on every honk counts
      const trick = (now) => rounds[i].tricks.filter((f) => now >= red() + f.at && now < red() + f.to);
      const active = (id, now) => phase === 'wait' && trick(now).find((f) => f.id === id);
      const age = (f, now) => part(now - red(), f.at, f.to);

      function lit(now) {
        if (phase === 'go') return now < answered + 0.7 && !missed ? 'g' : missed ? 'r' : 'g';
        if (now >= green) return 'g';
        const r = rounds[i], s = now - red();
        if (active('kirp', now)) return '';
        if (active('mavi', now)) return r.box.lamps.some((l) => l.c === 'b') ? 'b' : 'r';
        return active('sari', now) || (r.yellow && s >= r.yellow) ? 'ry' : 'r';
      }

      function sound(kind) {
        const k = horns[kind % horns.length];
        if (k === 'duut') audio.horn(1.15);
        else if (k === 'vak') { audio.tone(520, { to: 300, dur: 0.16, type: 'sawtooth', gain: 0.16 }); audio.noise({ freq: 1100, dur: 0.12, gain: 0.12, q: 5 }); }
        else if (k === 'kamyon') { audio.horn(0.55); audio.horn(0.56); } else if (k === 'zil') { audio.bell(); audio.tone(2100, { dur: 0.4, gain: 0.08, at: 0.14 }); } else [523, 523, 698, 880].forEach((f, n) => audio.tone(f, { dur: 0.13, type: 'square', gain: 0.09, at: n * 0.085 }));
        return NOISE[k];
      }
      function press(p) {
        honk = p.t;
        fx.ring(180, 474, { r: 96, color: C.yellow, life: 0.35 });
        haptics.tap();
        return sound(i);
      }
      function speak(s, life) { say = s; sayAt = t; sayLife = life || 1.3; audio.babble(Math.min(6, Math.ceil(s.length / 5)), people[i].pitch); }
      function turn(from, to, m) { turnAt = from; turnTo = to; mood = m; }

      function tooEarly(p, why) {
        lastEarly = p.t; early++; penalties++;
        const noise = press(p);
        fx.pop(noise, 262, 432, { size: 26, color: C.yellow });
        fx.pop('+' + fmt.num(CEZA * 1000) + ' ms ceza', 180, 372, { size: 30, color: C.paper, stroke: C.red, life: 1.15, rise: 24 });
        audio.bad(); haptics.bad(); fx.shake(0.35);
        turn(p.t + 0.08, p.t + 1.35, 'angry');
        speak(why ? FOOLED[why] || angry[early % angry.length] : p.t >= green ? 'Falcı mısın sen?' : angry[(i + early) % angry.length]);
      }
      function finish(when, react) {
        missed = react === null;
        const value = missed ? PATIENCE : react + early * CEZA, points = missed ? 0 : M.curve(value, POINTS), q = points / 1000;
        results.push(value); total += points;
        marks.push({ q: q, label: missed ? 'Yok' : fmt.num(value * 1000) });
        phase = 'go'; answered = when; quick = q;
        const key = missed ? 'miss' : early ? 'slow' : react <= 0.235 ? 'perfect' : react <= 0.33 ? 'good' : react <= 0.5 ? 'slow' : 'late';
        const title = early && !missed ? (early > 1 ? early + ' ceza, bir yeşil' : 'Bu sefer yeşil') : words[key][i % words[key].length];
        fx.verdict({ title: title, detail: missed ? 'yeşil ' + fmt.sec(PATIENCE, 1) + ' yandı' : fmt.ms(react) + (early ? ' + ' + fmt.num(early * CEZA * 1000) + ' ceza' : ''), q: q, life: 1.15 });
        turn(when + 0.02, when + 0.62, missed ? 'happy' : 'shock');
        speak(missed ? 'Ben gittim, sen kal' : go[i % go.length], 0.85);
      }

      return {
        get done() { return done; },
        get score() { return total / N; },
        get measure() {
          const a = results.length ? results.reduce((x, y) => x + y, 0) / results.length : 0;
          return 'Ortalama ' + fmt.ms(a) + (penalties ? ', ' + penalties + ' ceza' : '');
        },
        steps: { total: N, marks: marks },

        down(p) {
          if (phase === 'go' || p.t < red()) {                 // between two lights a honk is free
            if (p.t - honk > 0.12) { press(p); fx.pop(NOISE[horns[i % horns.length]], 262, 432, { size: 22, color: C.paper }); }
            return;
          }
          // Counted from the picture, not from the plan: a slow phone paints green later, and that is not the player's fault.
          const react = p.t - clamp(shown, green, green + 0.25);
          if (react < GUESS) {
            if (p.t - lastEarly < 0.25) return;                // one slip of the finger is one honk
            const last = rounds[i].tricks.filter((f) => p.t >= red() + f.at + 0.08 && p.t <= red() + f.to + 0.35).pop();
            const y = rounds[i].yellow;
            tooEarly(p, p.t >= green ? '' : y && p.t > red() + y ? 'sari' : last ? last.id === 'yaya' && last.pick ? '' : last.id : '');
            return;
          }
          const noise = press(p);
          fx.pop(noise, 262, 432, { size: 34, color: C.yellow });
          finish(p.t, react);
          audio.verdict(quick);
          if (react <= 0.235 && !early) {
            haptics.good();
            fx.burst(180, 440, { n: 28, shape: 'strip', colors: [C.yellow, C.paper, ON.g, C.red], speed: 330, spread: 2.2 });
            fx.ring(rounds[i].box.x, rounds[i].box.y, { r: 150, color: ON.g });
          }
          fx.burst(CARX + PIPE[cars[i]], GROUND - 14, { n: 12, colors: ['#e8dfe6', '#cbbcc8', C.paper], speed: 130, gravity: -60, size: 12, life: 0.8, angle: 0.2, spread: 2 });
        },

        update(dt) {
          const before = t;
          t += dt;
          if (done) return;
          const crossed = (when) => before < when && t >= when;
          if (phase === 'wait') {
            rounds[i].tricks.forEach((f) => {
              if (!crossed(red() + f.at) || t >= green) return;
              if (f.id === 'arka') { audio.horn(0.8); fx.pop('Dat daat!', 64, 420, { size: 30, color: C.orange, life: 0.8 }); }
              if (f.id === 'guvercin' || f.id === 'papagan') for (let k = 0; k < 4; k++) audio.noise({ freq: 700, to: 300, dur: 0.06, gain: 0.16, at: k * 0.09 });
              if (f.id === 'papagan') audio.tone(1500, { to: 2300, dur: 0.12, type: 'square', gain: 0.05, at: 0.45 });
              if (f.id === 'tabela') audio.tone(120, { dur: 0.25, type: 'square', gain: 0.04 });
              if (f.id === 'firla') { audio.thud(0.6); audio.noise({ freq: 160, to: 420, dur: 0.35, gain: 0.35, type: 'lowpass' }); fx.burst(CARX + PIPE[cars[i]], GROUND - 14, { n: 8, colors: ['#e8dfe6', C.paper], speed: 90, gravity: -60, size: 10, angle: 0.2, spread: 2 }); }
            });
            // The extra tenth lets a touch arrive that a stuck phone reports late.
            if (t >= green + PATIENCE + 0.1) {
              finish(green + PATIENCE, null);
              audio.horn(0.7); audio.horn(1.1); audio.verdict(0); haptics.bad(); fx.shake(0.6);
              [[52, 420, 'Dat!'], [150, 392, 'Düüt!'], [292, 414, 'Yürüsene!']].forEach((d) => fx.pop(d[2], d[0], d[1], { size: 30, color: C.orange, life: 1.1 }));
            }
          } else if (t >= answered + AWAY) {
            if (i + 1 >= N) { done = true; engine.set(0, 0); return; }
            start = answered + AWAY; i++; phase = 'wait'; early = 0; shown = 0; lastEarly = turnAt = turnTo = -9; missed = false;
            green = red() + rounds[i].green;
          }
          const rolling = this.roll(t) % 1;
          engine.set(0.5, rolling > 0.02 && rolling < 0.98 ? 0.25 + 0.5 * Math.sin(rolling * Math.PI) : 0.12 + (M.calm ? 0 : Math.sin(t * 40) * 0.02));
          puff += dt;
          if (puff > 0.5 && phase === 'wait' && t > red()) { puff = 0; fx.burst(CARX + PIPE[cars[i]], GROUND - 12, { n: 1, colors: ['#e8dfe6'], speed: 40, gravity: -50, size: 7, life: 0.9, angle: 0.3, spread: 0.6 }); }
        },

        /** Lights passed, as a smooth number: the camera of the drive. */
        roll(now) {
          if (phase === 'go') return i + (i + 1 < N ? this.eased(part(now, answered + 0.5, answered + AWAY + ROLL - 0.05)) : 0);
          return i ? i - 1 + this.eased(part(now, start - AWAY + 0.5, start + ROLL - 0.05)) : ease.out(part(now, 0, red() - 0.05)) * 0.5 - 0.5;
        },
        eased: (k) => k * k * (3 - 2 * k),

        /** What a player can see; for the bots. */
        probe() { return { light: i, lit: lit(t), ready: phase === 'wait' && t >= red(), tricks: phase === 'wait' ? trick(t).map((f) => f.id) : [], phase: phase, green: green, shown: shown }; },

        draw(c, now) {
          if (phase === 'wait' && now >= green && shown < green) shown = now;
          const D = this.roll(now), cam = D * 2 + 2;
          street(c, view, cam, now);
          const signs = level === 2 || level === 5, walkers = level === 3 || level === 5;
          for (let j = Math.min(N - 1, i + 1); j >= Math.max(0, i - 1); j--) {
            const z = 1 + (j - D) * 2, mine = j === i;
            if (z < 0.3 || z > 6) continue;
            const gone = mine && phase === 'go' ? now - answered : -1, r = rounds[j];
            if (signs) deep(c, z, () => shopSign(c, mine && !!active('tabela', now), now));
            // the car in front
            if (j >= i) {
              const f = mine && active('firla', now), jump = f ? Math.sin(age(f, now) * Math.PI) * 0.16 : 0;
              const away = gone > 0 ? 1 + 6 * Math.pow(part(gone, 0.14, 1.2), 2.2) : 1;
              const scare = gone >= 0 && !M.calm ? Math.max(0, Math.sin(part(gone, 0, 0.2) * Math.PI)) * 9 : 0, shiver = M.calm ? 0 : Math.sin(now * 37) * 0.7;
              const tk = mine ? Math.min(part(now, turnAt, turnAt + 0.13), 1 - part(now, turnTo, turnTo + 0.13)) : 0;
              const talking = now - sayAt < sayLife * 0.8 ? Math.abs(Math.sin(now * 16)) : 0;
              deep(c, z * away + jump, () => {
                c.fillStyle = C.shadow; c.beginPath(); c.ellipse(CARX + 12, GROUND + 2, 116, 10, 0, 0, 7); c.fill();
                c.save(); c.translate(CARX, GROUND - scare + shiver); c.rotate(jump * -0.12);
                CARS[cars[j]](c, people[j], { turn: tk, brake: gone < 0, t: now, nod: gone < 0 && tk === 0 && !M.calm ? Math.sin(now * 1.3 + j) * 0.05 : 0, face: { mood: mood, look: 0.5, lookY: 0.3, talk: talking } });
                c.restore();
              });
            }
            const on = mine ? lit(now) : j < i ? 'g' : 'r', flash = mine && on === 'g' && !M.calm ? 1 - part(now, green, green + 0.25) : 0;
            deep(c, z, () => { light(c, r.box, on, flash); if (walkers && r.box.post) walkLight(c, mine && !!active('adam', now), now); });
            if (mine) this.tricks(c, now);
          }
          const angryBack = active('arka', now) || (missed && phase === 'go');
          frame(c, view, now, { who: people[7], mood: angryBack ? 'angry' : phase === 'go' && quick > 0.7 ? 'happy' : 'calm', talk: angryBack ? Math.abs(Math.sin(now * 18)) : 0 }, M.calm ? 0 : Math.sin(now * 2.1) * 0.08 + Math.sin(D * 6.28) * 0.25);
          const s = now - sayAt;
          if (say && s >= 0 && s < sayLife) {
            const seat = SEAT[cars[i]], wide = say.length > 16;
            art.bubble(c, say, 74, clamp(GROUND + seat[1] - 104, 66, 150), { size: 21, width: wide ? 118 : 104, tail: [CARX + seat[0] - 4, GROUND + seat[1] - 6], pop: Math.min(part(s, 0, 0.14), 1 - part(s, sayLife - 0.12, sayLife)) });
          }
          const k = now - honk, beat = (D % 1 + 1) % 1;
          cabin(c, view, now, k >= 0 && k < 0.3 ? 1 - part(k, 0.12, 0.3) : 0, M.calm ? 0 : Math.sin(beat * Math.PI * 2) * 0.12, Math.sin(beat * Math.PI));
        },

        tricks(c, now) {
          if (phase !== 'wait') return;
          trick(now).forEach((f) => {
            const k = age(f, now);
            if (f.id === 'balon') balloon(c, lerp(view.x1 > 440 ? 460 : 400, -44, k), 152 + Math.sin(k * 7) * 16, now);
            if (f.id === 'papagan') {
              const top = rounds[i].box.y - rounds[i].box.h / 2 - 20, a = ease.out(part(k, 0, 0.28)), b = ease.in(part(k, 0.72, 1)), flap = M.calm ? 0.4 : Math.sin(now * 38);
              parrot(c, lerp(lerp(60, rounds[i].box.x + 4, a), 420, b), lerp(lerp(-30, top, a), -60, b), k < 0.28 || k > 0.72 ? flap : null, k > 0.66 ? -1 : k < 0.28 ? -1 : 1);
            }
            if (f.id === 'guvercin') pigeon(c, lerp(-60, 430, k), 214 - Math.sin(k * 2.6) * 120, M.calm ? 0.5 : Math.sin(now * 42));
            if (f.id === 'yaya') walker(c, lerp(440, -90, k), people[5 + (i % 2)], f.pick, now);
          });
        }
      };
    }
  });
})();

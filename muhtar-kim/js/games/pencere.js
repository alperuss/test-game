/* Kimin ışığı: windows of a sleeping house light up; tap them back, in their order or all of them.
   One mistake and the slipper comes; only once, in the first two rounds, it is forgiven. Every right tap counts, more in long rounds and when it is quick.
   The rounds are fixed by the seed; the time of a tap is p.t.
   Whoever opens the pause menu gets another pattern of the same length: no notes while the clock stands still. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, lerp = M.lerp, part = M.part, ease = M.ease;

  const TOTAL = 42;                      // seconds until the morning
  const HALF = [405, 392, 345, 300, 340];  // scale of the points, makes the levels about equally hard
  const AFTER = 3;                     // seconds from the first pause to the new pattern; three more after every further one
  const SLEEPY = 7;                      // nobody taps for so long: lights out
  const LIT = '#ffd23f', DARK = '#123b34';
  const WALL = '#f2616b', WALL_SHADE = '#c9414f';
  const HOUSE = { x0: 16, x1: 344, top: 54, bottom: 472 };

  const NOTES = [392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
  const CATS = [{ color: C.orange }, { color: '#8d9aa3' }, { color: '#ffb3a0' }, { color: '#5a3a4c' }];

  // What is asked. show and ask are painted on the board on the roof.
  const KINDS = {
    sira: { show: 'Sırayı izle', ask: 'Aynı sırayla bas', color: C.yellow },
    ters: { show: 'Tersten soracağım', ask: 'Sondan başa bas', color: C.orange },
    hepsi: { show: 'Kimler uyanık?', ask: 'Hepsine bas', color: '#5fe0d5' },
    karanlik: { show: 'Kimler uyuyor?', ask: 'Sönüklere bas', color: '#c9b8f0' },
    kisi: { show: 'Yüzlere bak', ask: 'Aynı kişilere bas', color: '#b8ee6a' }
  };
  const WELL = ['Aferin!', 'Hafıza maşallah!', 'Fil gibisin!', 'Hepsi doğru!', 'Kapıcı bile bilemezdi!', 'Deftere mi yazdın?', 'Yuh, bravo!'];
  const SLOW = ['Doğru, ama düşündün', 'Oldu, acele etmedin'];
  const WAKE = ['Saat kaç, haberin var mı?', 'Ben uyuyordum!', 'Zile basma demedim mi?', 'Çocuk yeni uyumuştu!', 'Yanlış kapı evladım!', 'Işığım bile yanmadı!'];

  /* ---------- the plan ----------------------------------------------------------- */

  /** again: { rounds, five, homes, from } deals the rounds from there on once more. */
  function plan(rng, level, again) {
    const rows = level === 2 || level === 5 ? 4 : 3, cells = [];
    for (let i = 0; i < rows * 3; i++) cells.push({ x: 76 + (i % 3) * 104, y: rows === 4 ? 98 + Math.floor(i / 3) * 95 : 112 + Math.floor(i / 3) * 114 });
    // who lives where: eight neighbours, and cats in the rest
    const cats = rng.shuffle([0, 1, 2, 3]);
    let homes = [], start = 0;
    art.CAST.forEach((p, i) => homes.push({ who: i }));
    while (homes.length < cells.length) homes.push({ cat: cats[homes.length - 8] });
    homes = rng.shuffle(homes);
    if (again) { homes = again.homes.slice(); start = again.from; }

    const rounds = again ? again.rounds.slice(0, start) : [], first = homes.slice();
    const five = again ? again.five : rng.shuffle(['sira', 'hepsi', 'ters', 'karanlik', 'kisi']);
    for (let r = start; r < 14; r++) {
      const list = level === 3 ? ['ters', 'karanlik'] : level === 4 ? ['kisi', 'hepsi'] : level === 5 ? five : ['sira', 'hepsi'];
      const kind = list[r % list.length], step = r * (level === 1 ? 0.7 : level === 5 ? 0.5 : 0.6);
      const no = (level === 2 || level === 5) && kind !== 'karanlik';                         // cats do not count
      let n = Math.floor(3 + step) + (kind === 'hepsi' && r > 0 && level !== 4 ? 1 : 0);
      n = Math.min(n, kind === 'hepsi' || kind === 'karanlik' ? (rows === 4 ? 6 : 5) : 8);
      const all = cells.map((_, i) => i), people = all.filter((i) => homes[i].who !== undefined), stray = all.filter((i) => homes[i].who === undefined);
      let lit = rng.shuffle(no ? people : all).slice(0, n), need, moves = [];
      if (kind === 'karanlik') { need = lit; lit = all.filter((i) => need.indexOf(i) < 0); } else {
        if (kind === 'ters') need = lit.slice().reverse(); else need = lit.slice();
        if (no) rng.shuffle(stray).slice(0, r < 2 ? 1 : rng.int(1, 2)).forEach((i) => lit.splice(rng.int(0, lit.length), 0, i));
      }
      if (kind === 'kisi' || level === 4) {                                               // neighbours change flats
        const left = rng.shuffle(all.filter((i) => need.indexOf(i) < 0)), mine = rng.shuffle(need);
        for (let k = 0; k < Math.min(3, 1 + Math.floor(r / 3)); k++) {
          const a = mine[k % mine.length], b = k % 2 && mine.length > 2 ? mine[(k + 1) % mine.length] : left[k % left.length];
          if (a === b) continue;
          moves.push([a, b]);
          homes = homes.slice(); const x = homes[a]; homes[a] = homes[b]; homes[b] = x;
          swap(need, a, b); swap(mine, a, b); swap(left, a, b);
        }
      }
      const inOrder = kind === 'sira' || kind === 'ters' || (kind === 'kisi' && level === 4);
      const on = inOrder ? Math.max(0.3, 0.46 - r * 0.012) : 0.65 + 0.12 * Math.min(lit.length, 7);
      rounds.push({ kind: kind, lit: lit, need: need, inOrder: inOrder, on: on, step: on + 0.12, moves: moves, cats: no });
    }
    return { cells: cells, homes: first, rounds: rounds, five: five, w: 90, h: rows === 4 ? 72 : 90 };
  }
  // The windows a and b have changed their people: whoever pointed at one points at the other.
  function swap(list, a, b) { for (let i = 0; i < list.length; i++) list[i] = list[i] === a ? b : list[i] === b ? a : list[i]; }

  /* ---------- pictures -------------------------------------------------------------- */

  const CURTAIN = [C.red, C.teal, C.sky, C.pink, C.bottle, C.orange, C.leaf, C.brown];

  function resident(c, home, x, y, h, o) {
    if (home.who !== undefined) art.person(c, x, y, h, art.CAST[home.who], o);
    else art.cat(c, x, y, h * 0.92, { t: o.t, look: o.look, mood: o.mood === 'angry' ? 'shock' : o.mood === 'sleepy' ? 'happy' : o.mood === 'happy' ? 'happy' : 'calm', color: CATS[home.cat].color });
  }

  /** One window; (0, 0) in the middle. lit 0..1 */
  function pane(c, w, h, home, lit, o) {
    const gw = w - 14, gh = h - 14;
    art.box(c, -w / 2 + 4, -h / 2 + 5, w + 2, h + 4, 6, WALL_SHADE);
    art.box(c, -w / 2, -h / 2, w, h, 6, lit > 0.5 ? C.paper : '#e6cdd6');
    c.save(); c.beginPath(); c.rect(-gw / 2, -gh / 2, gw, gh); c.clip();
    c.fillStyle = art.mix(DARK, LIT, lit); c.fillRect(-gw / 2, -gh / 2, gw, gh);
    if (lit > 0.5) { c.fillStyle = '#fff0b0'; art.disc(c, 0, -gh * 0.1, gh * 0.52, '#ffe58a'); }
    if (home) resident(c, home, 0, gh / 2 + (o.duck || 0), h * 0.86, o);
    const color = home && home.who !== undefined ? CURTAIN[home.who] : C.steel;
    [-1, 1].forEach((s) => { c.fillStyle = s < 0 ? color : art.dark(color, 0.2); c.beginPath(); c.moveTo(s * gw / 2, -gh / 2); c.lineTo(s * gw * 0.24, -gh / 2); c.quadraticCurveTo(s * gw * 0.36, gh * 0.02, s * gw * 0.42, gh * 0.12); c.lineTo(s * gw * 0.38, gh / 2); c.lineTo(s * gw / 2, gh / 2); c.fill(); });
    if (lit < 0.98) { c.globalAlpha = 0.74 * (1 - lit); c.fillStyle = DARK; c.fillRect(-gw / 2, -gh / 2, gw, gh); c.globalAlpha = 1; }
    c.restore();
    art.box(c, -w / 2 - 5, h / 2 - 5, w + 10, 9, 3, lit > 0.5 ? C.paper : '#e6cdd6');
  }
  function badge(c, x, y, s, color, k) {
    c.save(); c.translate(x, y); if (k !== undefined) c.scale(k, k);
    art.disc(c, 0, 0, 15, C.ink); art.disc(c, 0, 0, 12.5, color || C.yellow); art.text(c, s, 0, 0.5, { size: 21 });
    c.restore();
  }

  function moon(c, x, y, r, mood, t) {
    art.disc(c, x, y, r + 13, 'rgba(255,229,138,.16)');
    art.solid(c, (p) => p.arc(x, y, r, 0, 7), '#ffe58a', '#f0c04a', -8, -3);
    c.strokeStyle = C.ink; c.lineWidth = 3; c.lineCap = 'round';
    [-0.36, 0.3].forEach((d) => { if (mood === 'shock') { art.disc(c, x + d * r, y - 2, 6, C.paper); art.disc(c, x + d * r, y - 1, 3, C.ink); } else { c.beginPath(); c.arc(x + d * r, y - 3, 6, 0.4, 2.74); c.stroke(); } });
    if (mood === 'shock') art.oval(c, x - 1, y + 14, 5, 7, '#6b1322'); else { c.beginPath(); c.arc(x - 1, y + 9, 5, 0.3, 2.84); c.stroke(); }
    art.solid(c, (p) => { p.moveTo(x - r * 0.92, y - r * 0.42); p.quadraticCurveTo(x - r * 0.1, y - r * 1.5, x + r * 1.05, y - r * 1.12); p.quadraticCurveTo(x + r * 0.62, y - r * 0.95, x + r * 0.86, y - r * 0.5); p.quadraticCurveTo(x, y - r * 0.92, x - r * 0.92, y - r * 0.42); p.closePath(); }, C.teal, art.dark(C.teal, 0.25), -4, -3);
    art.disc(c, x + r * 1.12, y - r * 1.08 + (M.calm ? 0 : Math.sin(t * 1.4) * 2), 6.5, C.orange);
  }

  function night(c, v, t, dawn, mood) {
    const w = v.x1 - v.x0, sky = art.mix(C.bottle, C.sky, dawn), far = art.mix(art.light(C.bottle, 0.1), C.sky, dawn * 0.7), tall = v.y0 < -60, wide = v.x1 > 440;
    c.fillStyle = sky; c.fillRect(v.x0, v.y0, w, v.y1 - v.y0);
    if (dawn < 0.6) { const r = M.rng('yildiz'); c.globalAlpha = 1 - dawn / 0.6; for (let i = 0; i < 46; i++) { const x = v.x0 + r() * w, y = v.y0 + r() * 260, s = 1.2 + r() * 1.9; art.disc(c, x, y, s, '#d8f3dd'); } c.globalAlpha = 1; }
    art.sprite(c, 'pencereSehir' + Math.round(w), (v.x0 + v.x1) / 2, 320, w, 330, (p) => {
      p.translate(-(v.x0 + v.x1) / 2, -320); const r = M.rng('sehir');
      for (let x = v.x0 - 10; x < v.x1; x += 50) { const h = 130 + r() * 150; p.fillStyle = 'rgba(255,255,255,.1)'; p.fillRect(x, 484 - h, 46, h); for (let y = 494 - h; y < 440; y += 26) for (let k = 0; k < 3; k++) if (r() < 0.2) { p.fillStyle = 'rgba(255,210,63,.75)'; p.fillRect(x + 6 + k * 13, y, 8, 11); } }
      if (wide) { [[v.x0 + w * 0.02, 7], [366, 6], [366 + 118, 8]].forEach((b, i) => { const right = i > 0, x = right ? b[0] : Math.min(b[0], -8 - 116); if (x > v.x1 || (x < v.x0 - 60 && !right)) return; art.flat(p, x, 472, 106, b[1], art.mix([C.teal, C.leaf, C.orange][i], C.bottle, 0.62), 'gece' + i); }); if (v.x0 < -250) art.flat(p, -122, 472, 106, 9, art.mix(C.orange, C.bottle, 0.62), 'gece9'); }
    });
    if (dawn > 0.5) { const k = ease.out(part(dawn, 0.5, 1)), x = tall ? 292 : wide ? v.x1 - 70 : 330, y = (tall ? v.y0 + 78 : 60) + 200 * (1 - k); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.2; art.poly(c, [[x + Math.cos(a - 0.09) * 50, y + Math.sin(a - 0.09) * 50], [x + Math.cos(a) * 76, y + Math.sin(a) * 76], [x + Math.cos(a + 0.09) * 50, y + Math.sin(a + 0.09) * 50]], C.yellow); } art.disc(c, x, y, 42, C.yellow); }
    else if (v.y0 < -125) moon(c, 296, Math.max(v.y0 + 84, -56) + dawn * 120, 31, mood, t);
    else if (tall) moon(c, 226, v.y0 + 60 + dawn * 120, 24, mood, t); else if (wide) moon(c, v.x1 - Math.max(78, v.px(48) + 52), v.y0 + 84 + dawn * 120, 31, mood, t);
    // the street
    c.fillStyle = art.mix('#2f7a63', C.leaf, dawn * 0.5); c.fillRect(v.x0, 468, w, v.y1 - 468);
    c.fillStyle = art.mix('#8fb8a4', C.paper, dawn * 0.6); c.fillRect(v.x0, 472, w, 14);
    if (v.y1 > 540) {
      c.fillStyle = '#2b3a3a'; c.fillRect(v.x0, 520, w, v.y1 - 520); c.fillStyle = '#8fb8a4'; c.fillRect(v.x0, 512, w, 9);
      c.fillStyle = C.paper; for (let x = v.x0 + 8; x < v.x1; x += 64) c.fillRect(x, 566, 36, 6);
      cart(c, 92, 556);
      // two bins with a night shift
      [[250, C.teal], [296, C.red]].forEach((b, i) => { art.oval(c, b[0] + 8, 512, 25, 4, C.shadow); if (i) { const up = M.calm ? 0.8 : clamp(Math.sin(t * 0.7) * 3, 0, 1); c.save(); c.beginPath(); c.rect(b[0] - 30, 400, 60, 74); c.clip(); art.cat(c, b[0], 534 - up * 22, 60, { t: t, look: Math.sin(t * 0.9) * 0.9, color: '#fff3e2' }); c.restore(); } art.solid(c, (p) => { p.moveTo(b[0] - 19, 476); p.lineTo(b[0] + 19, 476); p.lineTo(b[0] + 15, 512); p.lineTo(b[0] - 15, 512); p.closePath(); }, art.mix(b[1], C.bottle, 0.25), art.mix(b[1], C.ink, 0.5), -7, 0); art.box(c, b[0] - 22, 472, 44, 7, 3, C.ink); });
    }
  }

  /** The simit seller has gone home, his cart sleeps under a cloth. */
  function cart(c, x, y) {
    art.oval(c, x + 10, y + 2, 74, 6, C.shadow);
    c.strokeStyle = C.ink; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 48, y - 42); c.lineTo(x + 78, y - 52); c.stroke();
    art.solid(c, (p) => art.round(p, x - 56, y - 50, 108, 36, 5), C.red, art.dark(C.red, 0.3), -8, -2);
    art.text(c, 'Taze simit', x - 5, y - 33, { size: 21, max: 90, color: C.yellow });
    art.box(c, x - 52, y - 84, 100, 34, 3, '#2c4a55');
    for (let i = 0; i < 4; i++) art.sprite(c, 'pencereSimit', x - 36 + i * 24, y - 63, 28, 28, (p) => art.simit(p, 0, 0, 13));
    art.awning(c, x - 60, y - 98, 116, 14, C.yellow, C.paper, 9);
    [-30, 30].forEach((d) => { art.disc(c, x + d, y - 12, 14, C.ink); art.disc(c, x + d, y - 12, 8, C.steel); art.disc(c, x + d, y - 12, 3, C.ink); });
  }

  function house(c, v, name) {
    const H = HOUSE, w = H.x1 - H.x0;
    c.fillStyle = C.shadow; c.fillRect(H.x1, H.top + 14, 12, H.bottom - H.top - 14);
    c.fillStyle = WALL; c.fillRect(H.x0, H.top, w, H.bottom - H.top);
    c.fillStyle = WALL_SHADE; c.fillRect(H.x1 - 11, H.top, 11, H.bottom - H.top);
    c.fillStyle = art.light(WALL, 0.12); for (let y = H.top + 118; y < H.bottom - 60; y += 118) c.fillRect(H.x0, y - 16, w - 11, 3);
    c.fillStyle = C.ink; c.fillRect(H.x0 - 7, H.top - 9, w + 14, 11); c.fillStyle = art.light(C.ink, 0.2); c.fillRect(H.x0 - 7, H.top - 9, w + 14, 3);
    // the roof: a chimney, a dish and the water tank that every roof has
    if (v.y0 < -20 || v.x1 > 440) {
      c.fillStyle = C.ink; c.fillRect(24, H.top - 40, 3, 32); c.fillRect(56, H.top - 40, 3, 32);
      art.solid(c, (p) => art.round(p, 18, H.top - 58, 46, 22, 10), C.steel, '#9aa9b1', -4, -3);
      c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(326, H.top - 8); c.lineTo(326, H.top - 32); c.stroke(); art.oval(c, 322, H.top - 36, 17, 11, C.steel, -0.7); art.disc(c, 313, H.top - 45, 3, C.red);
    }
    // the entrance
    const base = H.bottom;
    c.fillStyle = art.dark(WALL, 0.45); c.fillRect(H.x0, base - 42, w, 42); c.fillStyle = art.dark(WALL, 0.55); c.fillRect(H.x1 - 11, base - 42, 11, 42);
    art.box(c, 152, base - 38, 56, 40, 4, C.ink); c.fillStyle = LIT; c.fillRect(158, base - 33, 20, 33); c.fillRect(182, base - 33, 20, 33);
    art.box(c, 24, base - 33, 118, 25, 3, C.paper); art.text(c, name, 83, base - 20, { size: 19, max: 110 });
    [230, 262, 294].forEach((x, i) => { art.box(c, x, base - 26, 24, 18, 3, C.green); [4, 12, 20].forEach((d, k) => art.disc(c, x + d, base - 27, 5, [C.red, C.yellow, C.pink][(i + k) % 3])); });
  }

  function board(c, text, color, n, k, pop, t) {               // on the roof
    const w = 214, y = 26;
    c.fillStyle = C.ink; c.fillRect(108, y + 10, 5, 12); c.fillRect(247, y + 10, 5, 12);
    c.save(); c.translate(180, y); const s = M.calm ? 1 : 1 + 0.12 * Math.sin(pop * Math.PI); c.scale(s, s);
    art.box(c, -w / 2 + 4, -20, w, 44, 7, C.ink); art.box(c, -w / 2, -24, w, 44, 7, color);
    art.text(c, text, 0, n ? -8 : -2, { size: n ? 24 : 27, max: w - 18 });
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * Math.min(18, 190 / n); art.disc(c, x, 11, i < k ? 6 : 4.5, i < k ? C.red : 'rgba(43,19,34,.35)'); if (i < k) art.disc(c, x - 1.5, 9.5, 2, C.paper); }
    c.restore();
  }

  function slipper(c, x, y, s, rot) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    const sole = (p) => { p.moveTo(-15, 40); p.bezierCurveTo(-23, 10, -26, -14, -22, -36); p.bezierCurveTo(-18, -58, 20, -58, 24, -34); p.bezierCurveTo(26, -10, 18, 12, 17, 40); p.bezierCurveTo(15, 56, -12, 56, -15, 40); p.closePath(); };
    c.save(); c.translate(5, 6); c.fillStyle = '#7a1840'; c.beginPath(); sole(c); c.fill(); c.restore();
    art.solid(c, sole, C.pink, '#e0607c', -5, -3);
    c.strokeStyle = '#e0607c'; c.lineWidth = 2.5; [2, 12, 22, 32].forEach((d) => { c.beginPath(); c.moveTo(-10, d); c.lineTo(11, d); c.stroke(); });
    art.solid(c, (p) => { p.moveTo(-29, -8); p.quadraticCurveTo(-27, -40, 0, -42); p.quadraticCurveTo(29, -40, 29, -8); p.quadraticCurveTo(0, -22, -29, -8); p.closePath(); }, C.red, art.dark(C.red, 0.28), -6, 0);
    for (let i = 0; i < 6; i++) art.oval(c, Math.cos(i * 1.047) * 6, -28 + Math.sin(i * 1.047) * 6, 4, 4, C.paper); art.disc(c, 0, -28, 4, C.yellow);
    c.restore();
  }

  function icon(c, t) {
    const T = t ? t % 3 : 2.5, seq = [0, 3, 1], tap = T > 1.4;
    art.box(c, -36, -42, 76, 88, 4, C.shadow);
    c.fillStyle = WALL; c.fillRect(-39, -44, 76, 88); c.fillStyle = WALL_SHADE; c.fillRect(33, -44, 4, 88); c.fillStyle = C.ink; c.fillRect(-42, -48, 82, 6);
    for (let i = 0; i < 4; i++) {
      const k = seq.indexOf(i), a = k * 0.42 + (tap ? 1.6 : 0.1), lit = k >= 0 && T > a && (tap || T < a + 0.4);
      c.save(); c.translate(-20 + (i % 2) * 39, -21 + Math.floor(i / 2) * 41); c.scale(0.38, 0.38);
      pane(c, 90, 90, i === 3 ? { cat: 0 } : { who: [0, 1, 5][i] }, lit ? 1 : 0, { mood: lit ? 'happy' : 'sleepy', look: 0, t: 0, talk: lit ? 0.7 : 0 });
      if (lit) { c.scale(1.7, 1.7); badge(c, -22, -22, String(k + 1)); }
      c.restore();
    }
    if (tap) { const n = clamp(Math.floor((T - 1.5) / 0.42), 0, 2), i = seq[n]; art.hand(c, -14 + (i % 2) * 39, -14 + Math.floor(i / 2) * 41, 19, (T - 1.5) % 0.42 > 0.1 && (T - 1.5) % 0.42 < 0.3 ? 1 : 0); }
  }

  /* ---------- the game ----------------------------------------------------------------- */

  M.game({
    id: 'pencere', name: 'Kimin ışığı', hint: 'Yanan pencereleri aklında tut', skill: 'Hafıza', color: C.bottle, touch: 'tap', space: false,
    levels: ['Bir sırayla, bir hepsi birden', 'Kediler sayılmaz', 'Her şey tersine', 'Komşular yer değiştiriyor', 'Bütün apartman ayakta'],
    lines: {
      low: ['Terliği yedin, iyi geceler.', 'Apartman toplantısında konuşulacaksın.', 'Balık bile seni hatırlıyor.'],
      mid: ['Zilleri karıştırdın ama yüzünden belli olmuyor.', 'Kapıcı yarın seninle konuşacak.', 'Yarısı aklında, yarısı terlikte.'],
      good: ['Kim kaçta yatıyor, biliyorsun artık.', 'Apartman yöneticisi seni soruyor.', 'Hafızan bir kat yukarıda.'],
      high: ['Nermin Teyze bile bu kadarını bilmiyor.', 'Bu binanın kamerası sensin.'],
      top: ['Mahallede kimin ışığı yansa sana soracağız.', 'Bu hafızayla muhtar olunur.']
    },
    outro: 0.3,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const P = plan(rng, level), cells = P.cells, N = cells.length;
      const well = rng.shuffle(WELL), wake = rng.shuffle(WAKE), name = rng.pick(['Huzur Apt.', 'Dostluk Apt.', 'Papatya Apt.', 'Güven Apt.']);
      const homes = P.homes.slice(), marks = [], hush = audio.loop('crowd');

      let rounds = P.rounds, before = { raw: 0, taps: 0 }, breaks = 0;    // before: the points when this round began
      let t = 0, r = 0, start = 0.75, phase = 'bak', done = false;    // bak: watch, sen: your turn, tamam, yanlis, sabah
      let close = TOTAL;                                               // the morning comes earlier when no round fits any more
      let open = 0, last = 0, got = [], raw = 0, taps = 0, best = 0, endAt = 0, slowest = 0;
      let wrong = null, moved = 0, said = null, mercy = true;
      const flash = new Float64Array(N).fill(-9);                      // when a window was last tapped
      const popAt = { v: -9 };

      const round = () => rounds[r];
      const shown = () => start + (round().inOrder ? round().lit.length * round().step : round().on);
      const movesFrom = () => shown() + 0.15, MOVE = 0.6;
      function openTime() { return shown() + (round().moves.length ? 0.15 + round().moves.length * MOVE + 0.05 : 0.12); }
      open = openTime();

      const note = (i, d) => audio.tone(NOTES[i % 12], { dur: d || 0.32, type: 'triangle', gain: 0.2 });
      const cellAt = (p) => cells.findIndex((q) => Math.abs(p.x - q.x) <= 52 && Math.abs(p.y - q.y) <= (N > 9 ? 47.5 : 57));

      function nextRound() {
        r++; got = []; moved = 0; before = { raw: raw, taps: taps }; phase = 'bak'; start = endAt + 0.45; open = openTime();
        if (open + 0.6 > TOTAL) close = Math.min(close, endAt - 0.1);
      }
      function miss(cell, when) {
        phase = 'yanlis'; endAt = when + 2.1;
        const home = homes[cell], cat = home.who === undefined, spare = mercy && r < 2;
        wrong = { cell: cell, at: when, spare: spare, cat: cat && round().cats, late: false, hit: false };
        said = { cell: cell, at: when + 0.08, life: 1.9, text: wrong.cat ? 'Miyav! Ben sayılmam!' : cat ? 'Miyaaav! Yanlış cam!' : wake[r % wake.length] };
        marks.push({ q: 0.05, label: got.length + '/' + round().need.length });
        audio.bad(); haptics.bad(); audio.babble(6, cat ? 1.7 : art.CAST[home.who].pitch); audio.whoosh();
      }
      function idle(when) {
        phase = 'yanlis'; endAt = when + 1.4; wrong = { cell: -1, at: when, late: true, hit: true };
        marks.push({ q: 0.05, label: got.length + '/' + round().need.length });
        fx.verdict({ title: 'Herkes uyudu', detail: 'sen de mi?', q: 0.1, life: 1.4 }); audio.verdict(0);
      }
      const score = () => 1000 * (1 - Math.exp(-raw / HALF[level - 1]));

      return {
        get done() { return done; },
        get score() { return score(); },
        get measure() { return taps + ' pencere' + (best ? ', en uzunu ' + best : ''); },
        steps: { marks: marks },
        get clock() { return { left: phase === 'yanlis' && !wrong.spare ? Math.max(0, TOTAL - wrong.at) : phase === 'sabah' ? 0 : TOTAL - t, total: TOTAL }; },

        down(p) {
          const i = cellAt(p);
          if (phase === 'bak' && p.t < open || phase !== 'sen' && phase !== 'bak') {
            if (i >= 0 && phase === 'bak') { audio.tap(); if (p.t > start) fx.pop('Bekle!', cells[i].x, cells[i].y, { size: 24, life: 0.5 }); }
            return;
          }
          if (i < 0 || p.t >= TOTAL) return;
          const R = round();
          if (got.indexOf(i) >= 0) { audio.tap(); return; }              // already lit
          const right = R.inOrder ? R.need[got.length] === i : R.need.indexOf(i) >= 0;
          flash[i] = p.t;
          if (!right) { miss(i, p.t); return; }
          const wait = p.t - Math.max(last, open), quick = clamp(1.45 - 0.8 * wait, 0.4, 1.35), gain = (7 + 2.4 * R.need.length) * quick;
          raw += gain; taps++; last = p.t; got.push(i); slowest = Math.max(slowest, wait);
          note(i); haptics.tap();
          fx.ring(cells[i].x, cells[i].y, { r: 62, color: LIT, life: 0.3 });
          fx.pop('+' + fmt.num(gain), cells[i].x + 24, cells[i].y - 22, { size: quick > 1.1 ? 27 : 22, color: quick > 1.1 ? C.yellow : C.paper, life: 0.6 });
          if (got.length === R.need.length) {
            const took = p.t - open, q = clamp(1.15 - took / got.length * 0.62, 0.35, 1);
            best = Math.max(best, got.length);
            marks.push({ q: q, label: String(got.length) });
            phase = 'tamam'; endAt = p.t + 0.85;
            fx.verdict({ title: q > 0.55 ? well[r % well.length] : SLOW[r % 2], detail: got.length + ' pencere, ' + fmt.sec(took, 1), q: q, life: 0.85 });
            audio.verdict(Math.max(0.62, q)); haptics.good();
            R.need.forEach((k) => fx.burst(cells[k].x, cells[k].y - 20, { n: 6, shape: 'strip', colors: [C.yellow, C.paper, C.teal], speed: 190 }));
          }
        },

        update(dt) {
          const before = t;
          t += dt;
          if (done) return;
          hush.set(0.35, 0.1);
          const crossed = (when) => before < when && t >= when, R = round();
          if (phase === 'bak') {
            if (crossed(start - 0.42)) popAt.v = t;
            if (R.inOrder) R.lit.forEach((i, k) => { if (crossed(start + k * R.step)) note(i, 0.3); });
            else if (crossed(start)) R.lit.forEach((i, k) => audio.tone(NOTES[i % 12], { dur: 0.35, type: 'triangle', gain: 0.07, at: k * 0.03 }));
            R.moves.forEach((m, k) => {
              if (crossed(movesFrom() + k * MOVE)) audio.whoosh();
              if (moved === k && t >= movesFrom() + (k + 1) * MOVE - 0.02) { const h = homes[m[0]]; homes[m[0]] = homes[m[1]]; homes[m[1]] = h; moved++; audio.thud(0.3); }
            });
            if (t >= open) { phase = 'sen'; last = open; popAt.v = t; audio.tick(true); }
          }
          // A tenth longer for touches that a stuck phone reports late.
          if (phase === 'sen' && t >= last + SLEEPY + 0.1) idle(last + SLEEPY);
          if (phase === 'tamam' && t >= endAt) {
            nextRound();
          }
          if (phase === 'yanlis' && !wrong.late) {
            if (!wrong.hit && t >= wrong.at + 0.72) {
              wrong.hit = true; audio.thud(1.2); audio.slice(); haptics.heavy(); fx.shake(1);
              fx.pop(wrong.cat ? 'Pofff!' : 'Şlaaap!', 180, 222, { size: 58, color: C.yellow, life: 1.1 });
              if (wrong.spare) fx.verdict({ title: 'Bu seferlik affettim', detail: 'bir daha yaparsan biter', q: 0.4, life: 1.4 });
              fx.burst(180, 240, { n: 16, shape: 'square', colors: [C.paper, C.pink, C.yellow], speed: 320 });
            }
          }
          if (phase === 'yanlis' && t >= endAt) {
            if (wrong.spare) { mercy = false; wrong = null; nextRound(); } else { done = true; hush.set(0, 0); }
          }
          if (t >= close + 0.1 && (phase === 'bak' || phase === 'sen' || phase === 'tamam')) {
            if (phase === 'sen') marks.push({ q: got.length ? 0.5 : 0.3, label: got.length + '/' + R.need.length });
            phase = 'sabah'; endAt = close + 1.85;
            fx.verdict({ title: 'Günaydın!', detail: taps ? 'terliksiz ' + taps + ' pencere' : 'sabah oldu', q: 0.95, life: 1.8 }); audio.win(); haptics.good();
          }
          if (phase === 'sabah' && t >= endAt) { done = true; hush.set(0, 0); }
        },

        /** The pause menu was opened: what was seen of this round is worth nothing any more. */
        paused(when) {
          if (done || phase !== 'sen' && !(phase === 'bak' && when >= start)) return;
          const now = homes.slice();
          rounds = plan(M.rng(['mola', env.seed, level, r, ++breaks].join('|')), level, { rounds: rounds, five: P.five, homes: now, from: r }).rounds;
          raw = before.raw * 0.88; taps = before.taps;        // and it costs a little, or the menu would be a way out of every hard round
          got = []; moved = 0; said = null;
          phase = 'bak'; start = when + AFTER + (breaks - 1) * 3; open = openTime();
          if (open + 0.6 > TOTAL) close = Math.min(close, start);
          fx.verdict({ title: 'Işıklar değişti', detail: 'baştan bak', q: 0.4, life: 1.5 });
        },

        /** What a player can see and must remember; for the bots. */
        probe() { const R = round(); return { phase: phase, round: r, open: open, need: R.need, inOrder: R.inOrder, kind: R.kind, cats: R.cats, moves: R.moves.length, at: cells, others: cells.map((_, i) => i).filter((i) => R.need.indexOf(i) < 0) }; },

        draw(c, now) {
          const R = round(), v = view, end = phase === 'sabah', dawn = end ? 0.35 + 0.65 * ease.out(part(now, close, close + 0.7)) : 0.35 * part(now, 26, TOTAL);
          night(c, v, now, dawn, wrong && wrong.hit ? 'shock' : 'calm');
          house(c, v, name);
          const showing = phase === 'bak' && now >= start && now < shown(), moving = phase === 'bak' && now >= movesFrom() && R.moves.length ? R.moves[moved] : null;
          const fade = 0.07;
          cells.forEach((q, i) => {
            let lit = 0, n = 0, mood = 'sleepy', look = 0, talk = 0, duck = 0;
            const k = R.lit.indexOf(i);
            if (phase === 'bak' && k >= 0) {
              const a = R.inOrder ? start + k * R.step : start, b = a + R.on;
              lit = Math.min(part(now, a, a + fade), 1 - part(now, b, b + fade)); if (R.inOrder && lit > 0.3 && !(R.cats && homes[i].who === undefined)) n = R.lit.slice(0, k + 1).filter((j) => !R.cats || homes[j].who !== undefined).length;
            }
            const g = got.indexOf(i);
            if (g >= 0) { lit = 1; if (R.inOrder) n = g + 1; }
            if (end) lit = part(now, close + i * 0.04, close + i * 0.04 + 0.1);
            if (phase === 'yanlis' && wrong.cell === i) { lit = 1; mood = 'angry'; talk = said ? Math.abs(Math.sin(now * 19)) : 0; duck = 0; }
            if (lit > 0.4 && mood !== 'angry') { mood = 'happy'; talk = g >= 0 || end ? 0.5 + 0.5 * Math.abs(Math.sin(now * 9 + i)) : 0; look = Math.sin(now * 1.7 + i * 2) * 0.8; }
            const since = now - flash[i], hop = !M.calm && since >= 0 && since < 0.22 ? Math.sin(since / 0.22 * Math.PI) * 0.09 : 0;
            // In the moving levels everybody can be recognised all the time, in the others only sleepers are seen.
            const dim = level === 4 || R.kind === 'kisi' ? Math.max(lit, phase === 'yanlis' ? 0.3 : 0.38) : lit;
            const away = moving && (moving[0] === i || moving[1] === i);
            c.save(); c.translate(q.x, q.y); if (hop) c.scale(1 + hop, 1 + hop);
            pane(c, P.w, P.h, away ? null : homes[i], dim, { mood: mood, look: look, talk: talk, duck: duck, t: now });
            if (n) badge(c, -P.w / 2 + 6, -P.h / 2 + 6, String(n), KINDS[R.kind].color);
            if (R.cats && lit > 0.5 && homes[i].who === undefined && phase === 'bak') { c.strokeStyle = C.red; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(P.w / 2 - 18, -P.h / 2 - 2); c.lineTo(P.w / 2 + 2, -P.h / 2 + 18); c.moveTo(P.w / 2 + 2, -P.h / 2 - 2); c.lineTo(P.w / 2 - 18, -P.h / 2 + 18); c.stroke(); }
            c.restore();
            // after a mistake: these were the right ones
            if (phase === 'yanlis' && now > wrong.at + 0.3 && got.indexOf(i) < 0) {
              const at = R.inOrder ? (R.need[got.length] === i ? 0 : -1) : R.need.indexOf(i);
              if (at >= 0) { const b = M.calm ? 1 : 0.55 + 0.45 * Math.sin((now - wrong.at) * 14); c.globalAlpha = b; c.strokeStyle = '#4dff9a'; c.lineWidth = 7; c.beginPath(); art.round(c, q.x - P.w / 2 - 3, q.y - P.h / 2 - 3, P.w + 6, P.h + 6, 9); c.stroke(); c.globalAlpha = 1; }
            }
          });
          if (moving) {                                                    // two neighbours climb over the facade
            const k = ease.inOut(part(now, movesFrom() + moved * MOVE, movesFrom() + (moved + 1) * MOVE - 0.04)), a = cells[moving[0]], b = cells[moving[1]];
            [[a, b, homes[moving[0]], 1], [b, a, homes[moving[1]], -1]].forEach((m) => {
              const dx = m[1].x - m[0].x, dy = m[1].y - m[0].y, len = Math.hypot(dx, dy), bow = Math.sin(k * Math.PI) * 30 * m[3];
              const x = lerp(m[0].x, m[1].x, k) - dy / len * bow, y = lerp(m[0].y, m[1].y, k) + dx / len * bow + P.h * 0.42;
              art.oval(c, x + 7, y + 3, 32, 6, C.shadow);
              resident(c, m[2], x, y, P.h * 0.92, { mood: 'shock', look: Math.sign(dx) * 0.8, t: now, talk: 0.4 });
            });
          }

          const K = KINDS[R.kind], ask = phase === 'sen' || phase === 'yanlis' && !end || phase === 'tamam';
          let text = ask ? K.ask : K.show, color = K.color;
          if (R.inOrder && R.kind === 'kisi') text = ask ? 'Aynı kişiler, sırayla' : 'Yüzlere ve sıraya bak';
          if (R.kind === 'hepsi' && R.moves.length) text = ask ? 'Aynı kişilere bas' : 'Yüzlere bak';
          if (end) { text = 'Sabah oldu'; color = C.yellow; }
          board(c, text, color, ask && !end ? R.need.length : 0, got.length, part(now, popAt.v, popAt.v + 0.25), now);
          if (R.cats) { c.save(); c.translate(263, 432); c.rotate(-0.03); art.box(c, -76, -13, 154, 29, 4, C.ink); art.box(c, -79, -16, 154, 29, 4, C.yellow); art.text(c, 'Kediler sayılmaz', -2, -1, { size: 20, max: 146 }); c.restore(); }

          if (said && now >= said.at && now < said.at + said.life) {
            const q = cells[said.cell], up = q.y > 200, s = now - said.at;
            art.bubble(c, said.text, clamp(q.x + (q.x < 130 ? 62 : q.x > 230 ? -62 : 0), 84, 276), up ? q.y - P.h / 2 - 34 : q.y + P.h / 2 + 40, { size: 23, width: 168, tail: [q.x, q.y + (up ? -8 : 14)], pop: Math.min(part(s, 0, 0.12), 1 - part(s, said.life - 0.15, said.life)) });
          }
          if (wrong && !wrong.late) this.flying(c, now - wrong.at);
        },

        /** The slipper (or, from a cat, a ball of wool) comes right into your face. */
        flying(c, s) {
          if (s < 0.24) return;
          const q = cells[wrong.cell], k = part(s, 0.24, 0.72), stick = part(s, 0.72, 1.15), slide = ease.in(part(s, 1.15, 1.75));
          const x = lerp(q.x, 180, k), y = lerp(q.y + 10, 236, k) - Math.sin(k * Math.PI) * 60 + slide * 460, size = lerp(0.3, 2.5, ease.in(k)) * (stick > 0 ? 1 - 0.06 * Math.sin(stick * 9) * (1 - stick) : 1);
          if (wrong.cat) {
            c.save(); c.translate(x, y); c.scale(size, size); c.rotate(s * (stick > 0 ? 0 : 11));
            art.solid(c, (p) => p.arc(0, 0, 34, 0, 7), C.red, art.dark(C.red, 0.28), -7, -4);
            c.strokeStyle = art.light(C.red, 0.35); c.lineWidth = 3; for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(0, 0, 33, 7 + Math.abs(i) * 11, i * 0.5, 0.2, 2.9); c.stroke(); }
            c.restore();
          } else slipper(c, x, y, size, k < 1 ? s * 13 : 0.35);
        }
      };
    }
  });
})();

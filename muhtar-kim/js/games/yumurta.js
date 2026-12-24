/* Rafadan: the egg goes into the water, the clock starts, then the clock is gone. Tap after exactly the asked time.
   The time runs from the splash to the true moment of the touch (p.t). Everything that tries
   to distract is fixed by the seed; nothing on the screen moves in an even beat that could be counted. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, lerp = M.lerp, part = M.part, ease = M.ease;

  const POT = { x: 136, top: 284, water: 312, bottom: 430, r: 92 };
  const NX = 304, NY = 446;              // the neighbour
  const SHELF = 152;
  const REVEAL = 0.42;                   // flight of the egg before it is opened
  const REST = 2.1;                      // from the tap to the next egg

  // Error as a share of the asked time to points. Counting in the head is usually 8 per cent off.
  const POINTS = [[0, 1000], [0.004, 958], [0.012, 885], [0.025, 780], [0.045, 645], [0.07, 505], [0.11, 345], [0.17, 185], [0.26, 65], [0.4, 0]];

  const KIND = [1.12, 1.25, 0.92, 1.25, 0.92];           // makes the five levels about equally hard

  const TALK = {
    komsu: ['Bak ne anlatacağım', 'Dolmuş 14 dakikada geldi', '2 kilo domates aldım', 'Bizim oğlan 5’te geliyor', 'Ocağı kıstın mı?', '9 numaranın kızı evleniyor', 'Yedi buçukta dizi var', 'Sayıyor musun sen?', 'Bir şey soracağım', 'Tuzu 3 kere mi attın?', 'Aaa, kedi!', 'Bana 6 tane, sana 1', 'Saat kaç oldu ki?', 'Çayı da koysana'],
    saat: ['Bu saat doğru mu?', 'Saat geri mi gidiyor?', 'Bana 12 gibi geldi', 'Horoz mu çarptı buna?', 'Saate bakma, bana bak', 'Dün de böyleydi', 'Tamirci 20 lira istedi', 'Bak, 8 oldu bile!', 'Sen içinden say', 'Pili ters mi taktın?']
  };
  const WORDS = {
    altin: ['Altın yumurta!', 'Saat sensin!', 'Horoz istifa etti!'],
    tam: ['Tam rafadan!', 'Kıvam bu işte!', 'Ekmeği banalım!'],
    erken: ['Biraz cıvık', 'Az daha dursaydı', 'Kaşıkla içilir'],
    cig: ['Çiğ kalmış', 'Selam verip çıkmış', 'Daha yüzüyordu'],
    gec: ['Katı olmuş', 'Biraz fazla kaldı', 'Pikniğe gider bu'],
    lastik: ['Lastik gibi!', 'Zıp zıp yumurta', 'Top olmuş bu'],
    komur: ['Kömür oldu', 'Su bitti, sen yoksun']
  };
  const REACT = {
    altin: ['Elini öpeyim!', 'Bunu çerçeveletelim'], tam: ['Ekmek yetiştirin!', 'Bir tane de bana'], erken: ['Bunu pipetle mi içeyim?', 'Az daha kaynasaydı'],
    cig: ['Hâlâ gıdaklıyor bu', 'Tavuk geri istiyor'], gec: ['Boğazıma dizildi', 'Yanına ayran lazım'], lastik: ['Kafama geldi!', 'Torun buna bayılır'], komur: ['İtfaiyeyi arayayım mı?', 'Bu bir taş']
  };
  const HATS = ['bone', 'gozluk', 'snorkel', 'biyik', 'kurdele'];

  /* ---------- the plan ------------------------------------------------------------ */

  function plan(rng, level) {
    const covers = rng.shuffle(['uyku', 'kedi', 'havlu']), hats = rng.shuffle(HATS), chat = rng.shuffle(level === 5 ? TALK.saat : TALK.komsu);
    let targets;
    if (level === 1) targets = rng.shuffle([[4, 6, 8], [5, 7, 6], [4, 7, 8], [5, 6, 8]][rng.int(0, 3)]).map((s) => [s]);
    else if (level === 2) targets = rng.shuffle([rng.range(3.6, 4.7, 0.1), rng.range(5.4, 6.6, 0.1), rng.range(7.2, 8.4, 0.1)]).map((s) => [s % 1 ? s : s + 0.3]);
    else if (level === 4) targets = rng.shuffle([[4, 7], [5, 8], [4, 8], [3, 7], [5, 9]]).slice(0, 2);
    else targets = rng.shuffle([[5, 6, 8], [5, 7, 8], [4, 7, 8], [6, 7, 5]][rng.int(0, 3)]).map((s) => [s]);
    let n = 0;
    return targets.map((list, i) => {
      const last = list[list.length - 1], end = last + Math.max(1.8, last * 0.42);
      const hide = level === 5 ? rng.range(1.1, 1.5) : level === 2 ? rng.range(1.3, 1.7) : level === 1 ? rng.range(1.9, 2.4) : rng.range(1.5, 2);
      const says = [];
      let at = hide + rng.range(0.15, 0.6), number = rng.int(1, 3);
      while (at < end) {
        if (level === 3) {                                     // counts aloud, with full conviction and quite wrong
          says.push({ at: at, life: 0.62, text: String(number), big: true });
          number += rng.chance(0.24) ? rng.int(2, 4) : rng.chance(0.14) ? -1 : 1; if (number < 1) number = 1;
          at += rng.range(0.68, 1.42);
        } else {
          says.push({ at: at, life: 1.5, text: chat[n++ % chat.length] });
          at += 1.5 + (level === 1 ? rng.range(0.9, 2.4) : rng.range(0.15, 1.1));
        }
      }
      // The broken clock of level 5: pieces of time in which it runs at its own pace.
      const lies = [{ at: 0, v: 0, speed: 1 }];
      let s = hide;
      while (s < end + 1) {
        const p = lies[lies.length - 1];
        lies.push({ at: s, v: p.v + (s - p.at) * p.speed, speed: rng.pick([-1.6, 0.35, 2.3, 4.5, -0.6, 1.5]) });
        s += rng.range(0.45, 1.05);
      }
      return {
        eggs: list.map((sec, k) => ({ target: sec, brown: list.length > 1 ? k === 1 : i === 1, hat: hats[(i * list.length + k) % 5], x: list.length > 1 ? POT.x - 42 + k * 84 : POT.x })),
        hide: hide, end: end, cover: covers[i % 3], says: says, lies: lies
      };
    });
  }
  function lie(round, s) {
    let p = round.lies[0];
    for (const q of round.lies) if (q.at <= s) p = q;
    return Math.abs(p.v + (s - p.at) * p.speed);
  }

  /* ---------- pictures: eggs --------------------------------------------------------- */

  function eggPath(p, x, y, r, k) {
    k = k || 1;                                                // k < 1 squashes
    p.moveTo(x, y - r * 1.34 * k);
    p.bezierCurveTo(x + r * 0.62, y - r * 1.34 * k, x + r, y - r * 0.36 * k, x + r, y + r * 0.2 * k);
    p.bezierCurveTo(x + r, y + r * 0.8 * k, x + r * 0.55, y + r * 1.06 * k, x, y + r * 1.06 * k);
    p.bezierCurveTo(x - r * 0.55, y + r * 1.06 * k, x - r, y + r * 0.8 * k, x - r, y + r * 0.2 * k);
    p.bezierCurveTo(x - r, y - r * 0.36 * k, x - r * 0.62, y - r * 1.34 * k, x, y - r * 1.34 * k);
  }
  const shell = (e) => (e.brown ? ['#f0b27a', '#cf8347'] : ['#fff8ee', '#e3cfc4']);
  /** The egg with a face. mood: calm, shock, happy, sleepy. */
  function egg(c, x, y, r, e, o) {
    o = o || {};
    const col = o.coal ? ['#4a3a44', C.ink] : shell(e), k = r / 34, mood = o.mood || 'calm';
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(k, k * (o.squash || 1));
    art.solid(c, (p) => eggPath(p, 0, 0, 34), col[0], col[1], -8, -2);
    const w = mood === 'shock' ? 1.35 : 1;
    if (e.hat !== 'gozluk') [-11, 11].forEach((d) => {
      if (mood === 'happy' || mood === 'sleepy') { c.strokeStyle = C.ink; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(d, mood === 'happy' ? -1 : -5, 5, mood === 'happy' ? 3.5 : 0.4, mood === 'happy' ? 5.9 : 2.7); c.stroke(); return; }
      art.oval(c, d, -4, 6.6 * w, 7.6 * w, C.paper); art.disc(c, d + (o.look || 0) * 3, -3 + (o.lookY || 0) * 3, 3.4, C.ink);
    });
    art.oval(c, -20, 7, 5, 3.2, 'rgba(228,49,43,.32)'); art.oval(c, 20, 7, 5, 3.2, 'rgba(228,49,43,.32)');
    if (mood === 'shock') art.oval(c, 0, 13, 5, 7, '#6b1322');
    else { c.strokeStyle = '#6b1322'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(0, 7, 7, 0.4, 2.74); c.stroke(); }
    if (e.hat === 'bone') {
      art.solid(c, (p) => { p.moveTo(-31, -17); p.bezierCurveTo(-34, -62, 34, -62, 31, -17); p.quadraticCurveTo(0, -27, -31, -17); }, C.sky, art.dark(C.sky, 0.25), -7, 0);
      [[-14, -34], [2, -43], [16, -32], [0, -28]].forEach((d) => art.disc(c, d[0], d[1], 3, C.paper));
      for (let i = -3; i <= 3; i++) art.disc(c, i * 10, -19 - (9 - i * i) * 0.45, 5.4, C.paper);
    } else if (e.hat === 'gozluk') {
      c.fillStyle = C.ink; c.fillRect(-31, -11, 62, 5); c.beginPath(); art.round(c, -26, -12, 22, 17, 7); art.round(c, 4, -12, 22, 17, 7); c.fill();
      art.poly(c, [[-21, -9], [-14, -9], [-20, 0], [-23, 0]], C.paper); art.poly(c, [[9, -9], [16, -9], [10, 0], [7, 0]], C.paper);
    } else if (e.hat === 'snorkel') {
      c.strokeStyle = C.yellow; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(9, 15); c.lineTo(28, 15); c.quadraticCurveTo(39, 13, 39, 0); c.lineTo(39, -56); c.stroke();
      c.strokeStyle = C.red; c.beginPath(); c.moveTo(39, -46); c.lineTo(39, -56); c.stroke();
      c.strokeStyle = C.yellow; c.lineWidth = 4.5; c.beginPath(); art.round(c, -24, -15, 48, 22, 9); c.stroke(); c.fillStyle = 'rgba(127,212,255,.35)'; c.fill();
    } else if (e.hat === 'biyik') {
      c.fillStyle = C.ink; c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(9, 2, 14, 11, 24, 5); c.bezierCurveTo(20, 19, 6, 17, 0, 12); c.bezierCurveTo(-6, 17, -20, 19, -24, 5); c.bezierCurveTo(-14, 11, -9, 2, 0, 6); c.fill();
      art.solid(c, (p) => { p.moveTo(-25, -24); p.bezierCurveTo(-29, -54, 25, -56, 27, -25); p.quadraticCurveTo(0, -34, -25, -24); }, '#6b4a34', '#3f2a1c', -7, 0);
      c.strokeStyle = '#3f2a1c'; c.lineWidth = 5; c.beginPath(); c.moveTo(-32, -21); c.quadraticCurveTo(-4, -35, 26, -25); c.stroke();
    } else if (e.hat === 'kurdele') {
      art.poly(c, [[0, -40], [-22, -54], [-22, -28]], C.pink); art.poly(c, [[0, -40], [22, -54], [22, -28]], art.dark(C.pink, 0.15)); art.disc(c, 0, -40, 6.5, C.red);
    }
    c.restore();
  }

  function cup(c, x, y, r) {                                   // y = top of the cup
    art.oval(c, x + 12, y + r * 0.98, r * 0.86, 7, C.shadow);
    art.solid(c, (p) => { p.moveTo(x - r * 0.8, y); p.lineTo(x + r * 0.8, y); p.bezierCurveTo(x + r * 0.78, y + r * 0.62, x + r * 0.3, y + r * 0.6, x + r * 0.24, y + r * 0.78); p.lineTo(x + r * 0.55, y + r * 0.98); p.lineTo(x - r * 0.55, y + r * 0.98); p.lineTo(x - r * 0.24, y + r * 0.78); p.bezierCurveTo(x - r * 0.3, y + r * 0.6, x - r * 0.78, y + r * 0.62, x - r * 0.8, y); }, C.teal, art.dark(C.teal, 0.28), -9, 0);
    c.fillStyle = C.paper; c.fillRect(x - r * 0.72, y + r * 0.2, r * 1.4, 4);
    for (let i = -3; i <= 3; i++) art.disc(c, x + i * r * 0.19, y + r * 0.36, 2.6, C.yellow);
  }

  /** The opened egg, s seconds after opening. kind: see WORDS. */
  function opened(c, x, y, r, e, kind, s, t) {
    const col = shell(e), pop = M.calm ? 1 : ease.back(part(s, 0, 0.22));
    c.save(); c.translate(x, y); c.scale(0.8 + 0.2 * pop, 0.8 + 0.2 * pop);
    if (kind === 'cig') {                                      // everything runs over the edge
      const run = ease.out(part(s, 0.05, 0.9));
      c.fillStyle = 'rgba(255,255,255,.66)'; c.beginPath();
      c.moveTo(-r * 0.86, r * 0.1); c.bezierCurveTo(-r * 1.1, r * 0.8 * run, -r * 0.95, r * (0.5 + 0.9 * run), -r * 0.62, r * (0.4 + 0.7 * run)); c.bezierCurveTo(-r * 0.4, r * (0.5 + 0.2 * run), -r * 0.36, r * (0.4 + 1.2 * run), 0, r * (0.4 + 1.15 * run));
      c.bezierCurveTo(r * 0.4, r * (0.4 + 0.9 * run), r * 0.42, r * 0.7, r * 0.66, r * (0.4 + 0.5 * run)); c.bezierCurveTo(r * 1.05, r * 0.8 * run, r, r * 0.4, r * 0.86, r * 0.1); c.closePath(); c.fill();
      const by = r * (0.05 + 1.12 * run);
      art.solid(c, (p) => p.ellipse(-r * 0.08, by, r * 0.42, r * (0.42 + 0.1 * Math.sin(run * 3)), 0, 0, 7), '#ffb21a', '#ef8a0e', -5, -3); art.oval(c, -r * 0.22, by - r * 0.16, 6, 4, C.paper, -0.5);
      art.solid(c, (p) => { p.moveTo(-r * 0.98, r * 0.02); for (let i = 0; i <= 8; i++) p.lineTo(-r * 0.98 + i * r * 0.245, i % 2 ? r * 0.16 : -r * 0.04); p.bezierCurveTo(r, r * 0.8, r * 0.55, r * 1.06, 0, r * 1.06); p.bezierCurveTo(-r * 0.55, r * 1.06, -r, r * 0.8, -r * 0.98, r * 0.02); }, col[0], col[1], -7, 0);
    } else {
      const yolk = { altin: ['#ff9a1f', '#ff7a1c'], tam: ['#ff9a1f', '#ff7a1c'], erken: ['#ff8a12', '#f26d0a'], gec: ['#ffe08a', '#f0c65a'] }[kind];
      art.solid(c, (p) => eggPath(p, 0, 0, r), kind === 'altin' ? C.yellow : col[0], kind === 'altin' ? '#d08a12' : col[1], -6, -2);
      c.fillStyle = kind === 'erken' ? '#fffaf0' : C.paper; c.beginPath(); eggPath(c, 0, 0, r * 0.89); c.fill();
      if (kind === 'gec') art.disc(c, 0, r * 0.08, r * 0.56, '#a9b98a');
      art.disc(c, 0, r * 0.08, r * 0.52, yolk[1]); art.disc(c, -3, r * 0.05, r * 0.46, yolk[0]);
      if (kind === 'erken') {                                  // the yolk drips
        const run = part(s, 0.1, 1.2) * r;
        c.fillStyle = yolk[0]; c.beginPath(); c.moveTo(-r * 0.34, r * 0.2); c.lineTo(-r * 0.3, r * 0.6 + run * 0.7); c.arc(-r * 0.17, r * 0.6 + run * 0.7, r * 0.13, Math.PI, 0, true); c.lineTo(0, r * 0.5); c.lineTo(r * 0.04, r * 0.5 + run * 0.35); c.arc(r * 0.13, r * 0.5 + run * 0.35, r * 0.09, Math.PI, 0, true); c.lineTo(r * 0.3, r * 0.2); c.fill();
      }
      if (kind === 'gec') { c.strokeStyle = '#d9ab3c'; c.lineWidth = 3; c.lineCap = 'round'; [[-12, 2, 4, 9], [6, -8, 16, 4], [-4, 20, 8, 16]].forEach((d) => { c.beginPath(); c.moveTo(d[0], d[1]); c.lineTo(d[2], d[3]); c.stroke(); }); }
      else { art.oval(c, -r * 0.2, -r * 0.1, r * 0.13, r * 0.08, C.paper, -0.6); }
      if (kind === 'altin' && !M.calm) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + s * 0.7, d = r * 1.6 + Math.sin(s * 7 + i) * 5; art.poly(c, [[Math.cos(a - 0.06) * d, Math.sin(a - 0.06) * d], [Math.cos(a) * (d + 24), Math.sin(a) * (d + 24)], [Math.cos(a + 0.06) * d, Math.sin(a + 0.06) * d]], C.yellow); }
    }
    c.restore();
  }

  /* ---------- pictures: the kitchen ----------------------------------------------------- */

  /** The rooster clock; (0, 0) between its feet. text: what the screen shows. */
  function rooster(c, text, o) {
    c.save(); if (o.tilt) c.rotate(o.tilt);
    c.strokeStyle = C.orange; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-20, -20); c.lineTo(-22, -3); c.lineTo(-32, -2); c.moveTo(-22, -3); c.lineTo(-14, -2); c.moveTo(22, -20); c.lineTo(20, -3); c.lineTo(10, -2); c.moveTo(20, -3); c.lineTo(29, -2); c.stroke();
    [[C.teal, -96, -118, 0], [C.leaf, -112, -92, 6], [C.yellow, -108, -62, 12]].forEach((f) => { art.solid(c, (p) => { p.moveTo(-40, -50 - f[3]); p.quadraticCurveTo(f[1] + 14, f[2] - 26, f[1], f[2]); p.quadraticCurveTo(f[1] + 34, f[2] + 6, -36, -34 - f[3] * 0.4); p.closePath(); }, f[0], art.dark(f[0], 0.22), -3, -4); });
    // neck and head
    art.solid(c, (p) => { p.moveTo(18, -108); p.quadraticCurveTo(36, -146, 62, -142); p.bezierCurveTo(86, -140, 84, -112, 70, -104); p.lineTo(62, -76); p.closePath(); }, C.paper, '#d9cfe0', -5, 0);
    c.fillStyle = C.orange; c.beginPath(); c.arc(50, -143, 8, 0, 7); c.arc(62, -147, 9, 0, 7); c.arc(73, -139, 7, 0, 7); c.fill();
    art.poly(c, [[80, -128], [101, -119], [79, -113]], C.yellow); art.oval(c, 78, -103, 5, 9, C.orange);
    if (o.mood === 'sleep') { c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(68, -125, 5, 0.3, 2.8); c.stroke(); }
    else if (o.mood === 'mad') { c.strokeStyle = C.ink; c.lineWidth = 2.4; c.beginPath(); for (let a = 0; a < 15; a += 0.5) { const d = a * 0.55; c.lineTo(68 + Math.cos(a + o.t * 9) * d, -125 + Math.sin(a + o.t * 9) * d); } c.stroke(); }
    else { art.disc(c, 68, -125, 6, C.paper); art.disc(c, 69 + (o.look || 0), -125, 4.4, C.ink); art.disc(c, 67, -127, 1.5, C.paper); }
    art.solid(c, (p) => p.arc(0, -73, 63, 0, 7), C.paper, '#d9cfe0', -8, -4);
    art.disc(c, -1, -74, 53, C.bottle); art.disc(c, 0, -73, 51, '#0b2c26');
    const z = o.mood === 'sleep';
    if (text) art.text(c, text, -1, -72, { size: text.length > 4 ? 41 : 49, max: 92, color: o.color || C.yellow });
    if (z) for (let i = 0; i < 3; i++) { const k = M.calm ? i / 3 + 0.2 : (o.t * 0.37 + i / 3 + 0.13 * Math.sin(o.t * 0.71)) % 1; c.globalAlpha = Math.min(1, (1 - k) * 2); art.text(c, 'z', 84 + k * 26, -130 - k * 42, { size: 18 + k * 16, color: C.paper }); c.globalAlpha = 1; }
    c.restore();
  }
  function towel(c, k) {                                       // falls over the clock, k 0..1
    if (k <= 0) return;
    const y = lerp(-420, 0, k);
    c.save(); c.translate(0, y); c.rotate((1 - k) * 0.25);
    const path = (p) => { p.moveTo(-58, -134); p.quadraticCurveTo(0, -164, 60, -136); p.quadraticCurveTo(82, -80, 78, -10); p.quadraticCurveTo(58, -20, 40, -8); p.quadraticCurveTo(16, -18, -6, -6); p.quadraticCurveTo(-32, -18, -52, -7); p.quadraticCurveTo(-66, -14, -78, -10); p.quadraticCurveTo(-82, -80, -58, -134); };
    art.solid(c, path, C.paper, '#d9cfe0', -9, -3);
    c.save(); c.beginPath(); path(c); c.clip(); c.globalAlpha = 0.85; c.fillStyle = C.sky; for (let x = -76; x < 80; x += 30) c.fillRect(x, -170, 9, 180); c.globalAlpha = 0.55; for (let j = -150; j < 0; j += 30) c.fillRect(-90, j, 180, 9); c.restore();
    c.restore();
  }

  function hen(c, x, y, h, o) {                                // the mother
    const t = M.calm ? 0 : o.t;
    c.save(); c.translate(x, y); c.scale(h / 100, h / 100);
    c.strokeStyle = C.orange; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -16); c.lineTo(-10, -1); c.lineTo(-20, 0); c.moveTo(-10, -1); c.lineTo(-2, 0); c.moveTo(12, -16); c.lineTo(12, -1); c.lineTo(3, 0); c.moveTo(12, -1); c.lineTo(21, 0); c.stroke();
    art.solid(c, (p) => { p.moveTo(-46, -62); p.quadraticCurveTo(-52, -10, 0, -12); p.quadraticCurveTo(44, -12, 38, -58); p.quadraticCurveTo(38, -92, 20, -94); p.quadraticCurveTo(4, -94, 0, -60); p.quadraticCurveTo(-24, -40, -46, -62); }, C.paper, '#d9cfe0', -7, -3);
    c.fillStyle = '#d9cfe0'; c.beginPath(); c.moveTo(-24, -40); c.quadraticCurveTo(-8, -52, 12, -40); c.quadraticCurveTo(4, -22, -12, -24); c.closePath(); c.fill();
    c.fillStyle = C.yellow; c.beginPath(); c.arc(13, -96, 6, 0, 7); c.arc(22, -99, 7, 0, 7); c.arc(31, -93, 5.5, 0, 7); c.fill();
    const w = o.mood === 'shock' ? 1.4 : 1;
    [14, 28].forEach((e) => { art.disc(c, e, -80, 6 * w, C.paper); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.stroke(); art.disc(c, e + 1.5 + Math.sin(t * 0.8) * 0.6, -82 - (o.up || 0), 3, C.ink); });
    if (o.mood !== 'happy') { c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(7, -93); c.lineTo(17, -89); c.moveTo(35, -93); c.lineTo(26, -89); c.stroke(); }
    art.poly(c, [[16, -72], [29, -72], [22, -61]], C.orange); art.oval(c, 22, -56, 4, 6, C.yellow);
    c.restore();
  }

  function kitchen(c, v, t, mood) {
    const w = v.x1 - v.x0, h = v.y1 - v.y0, wide = v.x1 > 470;
    c.fillStyle = C.red; c.fillRect(v.x0, v.y0, w, h);
    art.poly(c, [[v.x0, v.y0], [Math.max(v.x0 + 60, 40), v.y0], [420, 440], [190, 440]], art.light(C.red, 0.1));
    // tiles behind the stove
    c.fillStyle = art.dark(C.red, 0.13); const s = 38;
    for (let y = 236, j = 0; y < 440; y += s, j++) for (let x = Math.floor(v.x0 / s) * s; x < v.x1; x += s) if (((Math.round(x / s) + j) & 1) === 0) c.fillRect(x, y, s, s);
    c.fillStyle = C.paper; c.fillRect(v.x0, 230, w, 6);
    // the shelf with everything a kitchen needs
    c.fillStyle = C.shadow; c.fillRect(v.x0, SHELF + 11, w, 8);
    c.fillStyle = C.yellow; c.fillRect(v.x0, SHELF, w, 12); c.fillStyle = '#d08a12'; c.fillRect(v.x0, SHELF + 8, w, 4);
    const jar = (x, color, name, hh) => { art.solid(c, (p) => art.round(p, x - 22, SHELF - hh, 44, hh, 7), color, art.dark(color, 0.22), -8, 0); art.box(c, x - 19, SHELF - hh - 8, 38, 11, 3, C.ink); if (name) { art.box(c, x - 21, SHELF - hh * 0.72, 40, 21, 3, C.paper); art.text(c, name, x - 1, SHELF - hh * 0.72 + 11, { size: 17, max: 37, min: 0 }); } };
    jar(318, C.teal, 'Tuz', 50); if (wide || v.y0 < -60) jar(28, C.sky, 'Şeker', 62);
    if (wide) {
      jar(368, C.leaf, 'Nane', 44); jar(418, C.paper, 'Un', 68);
      const x = v.x0 + 104;                                    // the window, and a jar where it leaves room
      if (x < -126 || x >= -60) jar(-30, C.orange, 'Çay', 52);
      if (x < -60) { art.box(c, x - 60, -4, 120, 138, 5, C.paper); art.box(c, x - 52, 4, 104, 122, 3, C.sky); art.cloud(c, x + 8, 44, 70); c.fillStyle = C.paper; c.fillRect(x - 3, 4, 6, 122);
        art.poly(c, [[x - 66, -10], [x - 10, -10], [x - 50, 90], [x - 66, 96]], C.yellow); art.poly(c, [[x + 66, -10], [x + 10, -10], [x + 50, 90], [x + 66, 96]], '#e8a90f'); }
      if (v.x1 > 520) { const fx = v.x1 - 96;                  // the fridge
        art.solid(c, (p) => art.round(p, fx - 70, 196, 150, 300, 14), C.teal, art.dark(C.teal, 0.25), -13, 0); c.fillStyle = art.dark(C.teal, 0.3); c.fillRect(fx - 70, 276, 138, 5); art.box(c, fx - 56, 222, 9, 40, 4, C.paper); art.box(c, fx - 56, 296, 9, 70, 4, C.paper);
        art.box(c, fx - 20, 216, 46, 40, 2, C.paper); art.solid(c, (p) => eggPath(p, fx + 3, 238, 11), '#f0b27a', '#cf8347', -3, 0); art.disc(c, fx + 3, 216, 5, C.red); art.disc(c, fx + 30, 330, 9, C.yellow); art.disc(c, fx - 6, 350, 7, C.red); }
    }
    if (v.y0 < -60) {                                          // tall screens: pans on hooks
      const y = Math.max(v.y0 + 62, -74);
      c.fillStyle = C.ink; c.fillRect(v.x0, y, w, 5);
      [[52, C.steel, 27], [130, C.yellow, 21], [216, C.steel, 24], [306, C.teal, 28]].forEach((p, i) => { const a = M.calm ? 0 : Math.sin(t * 0.9 + i * 2.1) * 0.03; c.save(); c.translate(p[0], y + 2); c.rotate(a); c.fillStyle = C.ink; c.fillRect(-4, 0, 8, 28); art.solid(c, (q) => q.arc(0, 28 + p[2], p[2], 0, 7), p[1], art.dark(p[1], 0.25), -5, -3); art.disc(c, 0, 28 + p[2], p[2] * 0.66, art.dark(p[1], 0.14)); c.restore(); });
    }
    // the table
    c.fillStyle = C.yellow; c.fillRect(v.x0, 440, w, v.y1 - 440);
    c.fillStyle = art.light(C.yellow, 0.35); c.fillRect(v.x0, 440, w, 7);
    if (v.y1 > 540) {
      c.fillStyle = '#d08a12'; c.fillRect(v.x0, 494, w, 14); c.fillStyle = art.dark(C.red, 0.38); c.fillRect(v.x0, 508, w, v.y1 - 508);
      c.fillStyle = art.dark(C.red, 0.5); c.fillRect(v.x0, 508, w, 12);
      for (let x = Math.floor(v.x0 / 44) * 44; x < v.x1; x += 88) c.fillRect(x, 520, 44, v.y1 - 520);
      hen(c, 292, v.y1 - 10, 98, { t: t, mood: mood, up: 2 });
    }
  }

  function pot(c, t, lively) {
    const x = POT.x, r = POT.r;
    // the little gas stove everybody has somewhere
    art.oval(c, x + 14, 447, 84, 7, C.shadow);
    art.box(c, x - 60, 436, 120, 10, 4, C.ink); [-46, 0, 46].forEach((d) => { c.fillStyle = C.ink; c.fillRect(x + d - 3, 428, 6, 10); });
    for (let i = -3; i <= 3; i++) { const h = 9 + (M.calm ? 0 : Math.random() * 6); art.poly(c, [[x + i * 13 - 5, 437], [x + i * 13, 437 - h], [x + i * 13 + 5, 437]], i & 1 ? C.sky : '#bfe9ff'); }
    c.strokeStyle = C.ink; c.lineWidth = 10; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - r, 318); c.lineTo(x - r - 15, 318); c.moveTo(x + r, 318); c.lineTo(x + r + 15, 318); c.stroke();
    const body = (p) => { p.moveTo(x - r, POT.top); p.lineTo(x + r, POT.top); p.lineTo(x + r - 3, POT.bottom - 22); p.quadraticCurveTo(x + r - 5, POT.bottom, x + r - 28, POT.bottom); p.lineTo(x - r + 28, POT.bottom); p.quadraticCurveTo(x - r + 5, POT.bottom, x - r + 3, POT.bottom - 22); p.closePath(); };
    c.save(); c.beginPath(); body(c); c.clip();
    c.fillStyle = art.light(C.red, 0.35); c.fillRect(x - r, POT.top, r * 2, 200);
    c.fillStyle = '#69c3f2'; c.beginPath(); c.moveTo(x - r, 460);
    for (let i = 0; i <= 14; i++) c.lineTo(x - r + i * r / 7, POT.water + (M.calm ? 0 : Math.sin(i * 1.7 + t * 6.1) * 1.6 * lively + Math.sin(i * 2.9 - t * 4.3) * 1.5 * lively));
    c.lineTo(x + r, 460); c.fill();
    c.fillStyle = '#4fb0e6'; c.fillRect(x + r - 24, POT.water + 4, 24, 200);
    c.restore();
    return body;
  }
  function potFront(c, body) {
    const x = POT.x, r = POT.r;
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); art.round(c, x - r + 12, POT.top + 14, 9, 86, 4); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.beginPath(); body(c); c.stroke();
    art.box(c, x - r - 5, POT.top - 5, r * 2 + 10, 9, 4, C.paper);
  }

  function plate(c, x, y, w, s, sub, o) {                      // painted sign under the shelf
    const a = M.calm ? 0 : Math.sin(o.t * 1.3 + x) * 0.018, on = o.on;
    c.save(); c.translate(x, SHELF + 10); c.rotate(a);
    c.fillStyle = C.ink; c.fillRect(-w * 0.34, 0, 3, y - SHELF - 14); c.fillRect(w * 0.34 - 3, 0, 3, y - SHELF - 14);
    c.translate(0, y - SHELF - 10); const k = o.pop === undefined ? 1 : 0.6 + 0.4 * ease.back(o.pop); c.scale(k, k);
    art.box(c, -w / 2 + 4, -25, w, 56, 6, C.ink); art.box(c, -w / 2, -30, w, 56, 6, on ? C.yellow : '#f3dfe6');
    if (o.egg) { c.save(); c.translate(-w / 2 + 19, -2); art.solid(c, (p) => eggPath(p, 0, 0, 12), shell(o.egg)[0], shell(o.egg)[1], -3, 0); c.restore(); art.text(c, s, 13, -1, { size: 31, max: w - 40 }); }
    else { art.text(c, s, 0, -8, { size: 39, max: w - 16, color: C.red }); art.text(c, sub, 0, 15, { size: 17, max: w - 16 }); }
    c.restore();
  }

  function spoon(c, x, y) {                                    // slotted spoon, the bowl at (x, y)
    c.strokeStyle = C.ink; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 24, y - 8); c.lineTo(x + 190, y - 250); c.stroke();
    art.solid(c, (p) => p.ellipse(x, y, 40, 15, 0, 0, 7), C.steel, '#9aa9b1', -5, -4);
    [-18, -6, 6, 18].forEach((d) => art.oval(c, x + d - 2, y + 2, 3.4, 2.4, C.ink));
  }

  function icon(c, t) {
    const T = t ? t % 2.6 : 1.72, k = part(T, 0.2, 1.6), out = T > 1.6 ? Math.sin(part(T, 1.6, 2.5) * Math.PI) : 0, press = T > 1.55 && T < 2.05 ? 1 : 0;
    c.save(); c.translate(-6, 0);
    art.oval(c, 5, 43, 33, 4, C.shadow);
    c.strokeStyle = C.ink; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-35, 13); c.lineTo(-40, 13); c.moveTo(29, 13); c.lineTo(34, 13); c.stroke();
    const body = (p) => { p.moveTo(-34, 0); p.lineTo(28, 0); p.lineTo(27, 34); p.quadraticCurveTo(26, 42, 18, 42); p.lineTo(-24, 42); p.quadraticCurveTo(-32, 42, -33, 34); p.closePath(); };
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); body(c); c.fill();
    c.save(); c.beginPath(); body(c); c.clip(); c.fillStyle = '#69c3f2'; c.fillRect(-40, 9, 80, 40); c.restore();
    const e = { hat: 'bone' };
    if (!out) egg(c, -3, 25 + (t ? Math.sin(t * 5) : 0), 12, e);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); body(c); c.stroke(); art.box(c, -36, -2, 66, 4, 2, C.paper);
    if (out) egg(c, -3, 25 - out * 34, 12 + out * 3, e, { mood: 'happy' });
    c.restore();
    // the dial: tap when the hand is at the mark
    c.save(); c.translate(-9, -29); const at = 0.86 * Math.PI * 2 - Math.PI / 2;
    art.disc(c, 1.5, 2, 18, C.shadow); art.disc(c, 0, 0, 18, C.paper); art.disc(c, 0, 0, 14.5, '#0b2c26');
    c.fillStyle = C.yellow; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 12.5, -Math.PI / 2, -Math.PI / 2 + 0.86 * Math.PI * 2 * k); c.fill();
    c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.cos(at) * 9, Math.sin(at) * 9); c.lineTo(Math.cos(at) * 20, Math.sin(at) * 20); c.stroke();
    c.restore();
    art.hand(c, 27, -9 + (press ? 0 : 4), 19, press);
  }

  /* ---------- the game ------------------------------------------------------------------------ */

  M.game({
    id: 'yumurta', name: 'Rafadan', hint: 'Süre dolunca bas, içinden say', skill: 'İç saat', color: C.red, touch: 'tap',
    levels: ['Saat birazdan uyur', 'Buçuklu siparişler', 'Yanlış sayan komşu', 'İki yumurta birden', 'Saat kafayı yedi'],
    lines: {
      low: ['Tavuk seni mahkemeye verecek.', 'İçindeki saatin pili bitmiş.', 'Kahvaltı öğlene kaldı.'],
      mid: ['İç saatin var ama yaz saatinde kalmış.', 'Peynirle idare ettik artık.', 'Horoz seninle dalga geçiyor.'],
      good: ['Kahvaltıya seni çağırırız.', 'İç saatin birkaç salise geri.', 'Nermin Teyze tarifini istiyor.'],
      high: ['Mahallenin saatini sana göre kuracağız.', 'Horoz sabahları sana soruyor.'],
      top: ['Saat kulesini yıkıp yerine seni dikeceğiz.', 'Bu iç saatle muhtar olunur.']
    },
    outro: 0.3,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const rounds = plan(rng, level), all = rounds.reduce((a, r) => a.concat(r.eggs), []), N = all.length;
      const crowd = rng.shuffle(art.CAST), words = {}, react = {};
      Object.keys(WORDS).forEach((k) => { words[k] = rng.shuffle(WORDS[k]); react[k] = rng.shuffle(REACT[k]); });
      const marks = [], errors = [], boil = audio.loop('boil');
      let t = 0, i = 0, start = 0, drop = 1.45, done = false, total = 0;
      let bubbles = [], splash = 0, said = null, mood = 'calm', lastTap = -9;

      const round = () => rounds[i], who = () => crowd[i % crowd.length];
      const next = () => round().eggs.find((e) => e.taken === undefined);      // the one that is due first
      const running = (now) => now >= drop && !!next();

      function classify(e) {
        const d = e.taken - e.target, k = Math.abs(d) / e.target;
        return e.lost ? 'komur' : k <= 0.012 ? 'altin' : k <= 0.04 ? 'tam' : d < 0 ? (k < 0.17 ? 'erken' : 'cig') : k < 0.17 ? 'gec' : 'lastik';
      }
      function take(when, lost) {
        const e = next();
        e.taken = when - drop; e.at = when; e.lost = lost;
        const err = e.taken - e.target, points = lost ? 0 : M.curve(Math.abs(err) / e.target * KIND[level - 1], POINTS);
        errors.push(Math.abs(err) / e.target); total += points;            // a share of the asked time, like the points
        e.q = points / 1000; e.kind = classify(e); e.err = err; e.opened = false;
        marks.push({ q: e.q, label: lost ? 'Yok' : (Math.abs(err) < 0.005 ? '' : err > 0 ? '+' : '-') + fmt.num(Math.abs(err), 2) });
      }
      const plateX = () => (view.corners ? Math.min(400, view.x1 - 240) : 180);      // in landscape beside the clock, which tells the truth
      function reveal(e) {
        e.opened = true;
        const k = e.kind, n = marks.length, small = round().eggs.length > 1, x = small ? e.x : POT.x, y = small ? 424 : 408;
        const off = fmt.num(Math.abs(e.err), 2);
        fx.verdict({ title: words[k][n % words[k].length], detail: fmt.sec(e.taken) + (off === '0,00' ? ', tam üstünde' : ', ' + off + (e.err > 0 ? ' geç' : ' erken')), q: e.q, x: plateX(), life: small && next() ? 1.1 : 1.5 });
        audio.verdict(e.q);
        said = { text: react[k][n % react[k].length], at: t, life: 1.35 };
        audio.babble(4, who().pitch);
        mood = k === 'altin' || k === 'tam' ? 'happy' : k === 'lastik' || k === 'komur' || k === 'cig' ? 'shock' : 'calm';
        if (k === 'lastik') { audio.tone(180, { to: 620, dur: 0.22, gain: 0.25 }); audio.tone(180, { to: 520, dur: 0.22, gain: 0.2, at: 0.36 }); } else if (k !== 'komur') audio.crack();
        if (k === 'altin' || k === 'tam') {
          haptics.good();
          fx.burst(x, y - 20, { n: k === 'altin' ? 40 : 22, shape: 'strip', colors: [C.yellow, C.paper, C.teal, C.leaf], speed: 300 });
          fx.ring(x, y, { r: 130, color: C.yellow });
        } else haptics.bad();
        if (k === 'cig') fx.burst(x, y, { n: 10, shape: 'drop', colors: [C.paper, '#ffb21a'], speed: 170, size: 5 });
        if (k === 'komur') { fx.shake(0.5); fx.burst(x, y - 30, { n: 14, colors: [C.ink, '#6d4a60'], speed: 90, gravity: -70, size: 11, life: 1.1 }); }
      }

      return {
        get done() { return done; },
        get score() { return total / N; },
        get measure() { return 'Ortalama ' + fmt.pct(errors.length ? errors.reduce((a, b) => a + b, 0) / errors.length * 100 : 0) + ' sapma'; },
        steps: { total: N, marks: marks },

        down(p) {
          fx.ring(p.x, p.y, { r: 34, color: C.paper, life: 0.25, width: 4 });
          if (!running(p.t) || p.t - lastTap < 0.2) { audio.tap(); return; }
          const s = p.t - drop;
          if (s < 0.6) { fx.pop('Daha yeni girdi!', POT.x, 268, { size: 24 }); audio.tap(); return; }   // a slip of the finger
          if (s > round().end) return;
          lastTap = p.t;
          take(p.t, false);
          audio.whoosh(); audio.plip(0.4); haptics.tap();
          const e = marks.length ? round().eggs.filter((x) => x.taken !== undefined).pop() : null;
          fx.burst(e.x, POT.water, { n: 14, shape: 'drop', colors: ['#bfe9ff', C.paper], speed: 230, size: 5, spread: 1.8 });
        },

        update(dt) {
          const before = t;
          t += dt;
          if (done) return;
          const crossed = (when) => before < when && t >= when, r = round();
          boil.set(running(t) ? 0.7 : 0.45, 0.45);
          if (crossed(drop - 0.3)) audio.whoosh();
          if (crossed(drop)) {
            splash = t; audio.plip(0); audio.thud(0.35); audio.tick(true); haptics.tap();
            r.eggs.forEach((e) => fx.burst(e.x, POT.water, { n: 12, shape: 'drop', colors: ['#bfe9ff', C.paper], speed: 210, size: 5, spread: 1.6 }));
          }
          if (running(t)) {
            if (crossed(drop + r.hide)) { if (r.cover === 'havlu' && level !== 5) audio.noise({ freq: 900, to: 260, dur: 0.22, gain: 0.25 }); else if (r.cover === 'kedi' && level !== 5) audio.tone(700, { to: 980, dur: 0.3, type: 'triangle', gain: 0.14 }); else audio.tone(300, { to: 130, dur: 0.4, type: 'triangle', gain: 0.14 }); if (level === 5) fx.burst(180, SHELF - 90, { n: 12, shape: 'square', colors: [C.steel, C.yellow], speed: 240 }); }
            r.says.forEach((s) => { if (crossed(drop + s.at)) { said = { text: s.text, at: t, life: s.life, big: s.big }; mood = s.big ? 'happy' : 'calm'; audio.babble(s.big ? 2 : Math.min(7, Math.ceil(s.text.length / 4)), who().pitch); } });
            // A tenth longer for touches that a stuck phone reports late.
            if (t >= drop + r.end + 0.1) while (next()) take(drop + r.end, true);
          }
          r.eggs.forEach((e) => { if (e.taken !== undefined && !e.opened && t >= e.at + REVEAL) reveal(e); });
          if (!next()) {
            const last = Math.max.apply(0, r.eggs.map((e) => e.at));
            if (t >= last + REST) {
              if (i + 1 >= rounds.length) { done = true; boil.set(0, 0); return; }
              i++; start = last + REST; drop = start + 0.95; mood = 'calm'; said = null; bubbles = [];
            }
          }
        },

        /** What a player can see; for the bots. clock: the honest time while it is shown. */
        probe() {
          const e = next(), s = t - drop;
          return { round: i, index: marks.length, running: running(t), target: e ? e.target : 0, clock: running(t) && s < round().hide ? s : null, hide: round().hide };
        },

        draw(c, now) {
          const r = round(), s = now - drop, live = running(now), over = !next(), last = over ? Math.max.apply(0, r.eggs.map((e) => e.at)) : 0;
          const shown = r.eggs.filter((e) => e.opened).pop(), happy = shown && over ? shown.kind : '';
          kitchen(c, view, now, happy === 'altin' || happy === 'tam' ? 'happy' : live && !M.calm ? 'calm' : happy ? 'shock' : 'calm');

          if (shown && shown.q < 0.3) {                          // red plate on a red wall: something bright behind it
            const age = now - shown.at - REVEAL, life = r.eggs.length > 1 && next() ? 1.1 : 1.5, k = Math.min(M.calm ? 1 : ease.back(part(age, 0, 0.16)), 1 - part(age, life - 0.2, life - 0.02));
            if (k > 0.02) { const cy = Math.max(view.safe.y0 + 40, -34); c.save(); c.translate(plateX(), cy + 4); c.rotate(-0.05); c.scale(k, k); art.poly(c, Array.from({ length: 28 }, (_, j) => { const a = j * Math.PI / 14, d = j % 2 ? 0.86 : 1.12 + (j % 3) * 0.06; return [Math.cos(a) * 178 * d, Math.sin(a) * 54 * d]; }), C.paper); c.restore(); }
          }

          // the clock and what comes in front of it
          const hidden = live && s >= r.hide, broken = level === 5;
          let text = '0,00', look = 'calm', color = C.yellow, cover = 0;
          if (live && !hidden) text = fmt.num(Math.max(0, s), 2);
          else if (hidden) { text = broken ? fmt.num(lie(r, s), 2) : ''; look = broken ? 'mad' : r.cover === 'uyku' ? 'sleep' : 'calm'; cover = ease.out(part(s - r.hide, 0, 0.3)); }
          const taken = r.eggs.filter((e) => e.taken !== undefined).pop();
          if (taken && (over || now < taken.at + 1.5)) {         // the truth, after a short drum roll
            const roll = now < taken.at + REVEAL;
            text = fmt.num(roll && !M.calm ? taken.target + Math.sin(now * 131) * 2.4 : taken.taken, 2);
            color = roll ? C.paper : art.quality(taken.q); look = 'calm'; cover = over ? 1 - ease.out(part(now - taken.at, 0, 0.25)) : cover;
          }
          const hop = !M.calm && over && now - last > REVEAL && now - last < 1.3 && last ? Math.abs(Math.sin((now - last) * 9)) * 6 : 0;
          c.save(); c.translate(180, SHELF - hop);
          rooster(c, text, { t: now, mood: look, color: color, tilt: broken && hidden && !M.calm ? Math.sin(now * 23) * 0.03 - 0.06 : 0 });
          if (broken && hidden) { c.save(); c.translate(-52, -128); c.rotate(-0.3); art.box(c, -34, -13, 72, 30, 3, C.ink); art.box(c, -37, -16, 72, 30, 3, C.paper); art.text(c, 'Bozuk', -1, 0, { size: 21, color: C.red }); c.restore(); }
          if (!broken && cover > 0 && r.cover === 'havlu') towel(c, cover);
          c.restore();
          if (!broken && cover > 0 && r.cover === 'kedi') art.cat(c, lerp(view.x0 - 60, 176, cover), SHELF + 1, 158, { t: now, look: M.calm ? 0 : Math.sin(now * 0.77) > 0.3 ? 0.9 : -0.5, color: C.orange });

          // somebody who talks
          const sp = said && now >= said.at && now < said.at + said.life ? now - said.at : -1, talk = sp >= 0 && sp < said.life * 0.75 ? Math.abs(Math.sin(now * 17)) : 0;
          const inn = ease.out(part(now, start, start + 0.35)), leave = i + 1 < rounds.length && over ? ease.in(part(now, last + REST - 0.3, last + REST)) : 0;
          const lean = M.calm ? 0 : Math.sin(now * 1.37) * 2 + Math.sin(now * 2.23) * 1.5, ball = shown && shown.kind === 'lastik' && now > shown.at + REVEAL + 0.42 ? Math.max(0, 1 - (now - shown.at - REVEAL - 0.42) * 4) : 0;
          art.person(c, NX + (1 - inn + leave) * 170 + lean, NY + ball * 14, 158, who(), { mood: mood, look: live ? -0.9 : -0.7, lookY: over ? 0.4 : 0.1, talk: talk });
          c.fillStyle = C.yellow; c.fillRect(200, 440, 220, 30); c.fillStyle = art.light(C.yellow, 0.35); c.fillRect(200, 440, 220, 7);

          // pot, water, eggs
          const body = pot(c, now, live ? 1.4 : 1);
          c.save(); c.beginPath(); body(c); c.clip();
          r.eggs.forEach((e) => {
            const under = now >= drop && (e.taken === undefined || now < e.at);
            if (!under) return;
            const sink = ease.out(part(now, drop, drop + 0.3)), bob = M.calm ? 0 : Math.sin(now * 2.11 + e.x) * 2.2 + Math.sin(now * 3.37) * 1.8 + Math.sin(now * 0.83) * 2, tilt = M.calm ? 0 : (Math.sin(now * 1.23 + e.x) + Math.sin(now * 2.77)) * 0.05;
            egg(c, e.x, lerp(POT.water - 20, 384, sink) + bob, r.eggs.length > 1 ? 34 : 41, e, { rot: tilt, mood: s < 0.35 ? 'shock' : 'calm', look: Math.sin(now * 0.61) * 0.8, lookY: -0.3 });
          });
          if (bubbles.length < 24 && Math.random() < 0.35 && !M.calm) bubbles.push({ x: POT.x + (Math.random() - 0.5) * 160, r: 2 + Math.random() * 5, born: now, v: 60 + Math.random() * 60 });
          c.fillStyle = 'rgba(255,255,255,.75)';
          bubbles = bubbles.filter((b) => { const y = 426 - (now - b.born) * b.v; if (y < POT.water + 2 || now < b.born) return false; c.beginPath(); c.arc(b.x + Math.sin(y * 0.09 + b.r) * 3, y, b.r, 0, 7); c.fill(); return true; });
          c.fillStyle = 'rgba(105,195,242,.14)'; c.fillRect(POT.x - POT.r, POT.water + 3, POT.r * 2, 140);
          c.restore();
          potFront(c, body);
          art.steam(c, POT.x - 34, POT.top - 6, 46, now * 0.83);

          // an egg on its way in
          if (now < drop && now > start + 0.15) r.eggs.forEach((e) => {
            const k = part(now, drop - 0.3, drop), wait = ease.out(part(now, start + 0.15, start + 0.45));
            egg(c, e.x, lerp(-80, 252, wait) + (POT.water - 20 - 252) * k * k, r.eggs.length > 1 ? 34 : 41, e, { mood: k > 0 ? 'shock' : 'calm', lookY: 1, rot: k * 0.2 });
          });
          // the order, in front of the egg that comes in: it must be read right now
          const fresh = part(now, start + 0.05, start + 0.3);
          if (r.eggs.length === 1) plate(c, 96, 192, 158, fmt.num(r.eggs[0].target, 2), 'saniye', { t: now, on: true, pop: fresh });
          else r.eggs.forEach((e, k) => plate(c, 58 + k * 100, 190, 92, fmt.num(e.target, 2), '', { t: now, on: e === next(), egg: e, pop: fresh }));
          // and on its way out
          r.eggs.forEach((e) => { if (e.taken !== undefined && now >= e.at) this.served(c, e, now, r.eggs.length > 1); });

          if (sp >= 0) {
            const pop = Math.min(part(sp, 0, 0.13), 1 - part(sp, said.life - 0.12, said.life));
            art.bubble(c, said.text, 274, said.big ? 236 : 222, { size: said.big ? 52 : 20, width: 132, tail: [NX - 4, 372], pop: pop });
          }
        },

        served(c, e, now, small) {
          const s = now - e.at, x = small ? e.x : POT.x, r = small ? 36 : 50, y = small ? 432 : 412, k = part(s, 0, REVEAL);
          const gone = i + 1 < rounds.length && !next() ? ease.in(part(now, Math.max.apply(0, round().eggs.map((q) => q.at)) + REST - 0.28, Math.max.apply(0, round().eggs.map((q) => q.at)) + REST)) * 220 : 0;
          c.save(); c.translate(0, gone);
          cup(c, x, y + r * 0.42 + 140 * (1 - ease.out(part(s, 0, 0.2))), r);
          if (s < REVEAL) {
            const fy = lerp(384, y, k) - Math.sin(k * Math.PI) * 170;
            if (k < 0.55) spoon(c, lerp(e.x, e.x + 30, k), Math.min(fy + 40, 420 - k * 60));
            egg(c, lerp(e.x, x, k), fy, lerp(small ? 34 : 41, r, k), e, { mood: 'shock', rot: M.calm ? 0 : Math.sin(k * 6) * 0.35 });
          } else {
            const o = s - REVEAL;
            if (e.kind === 'lastik') {                           // off the cup, off the neighbour, out of the window
              const a = part(o, 0.1, 0.42), b = part(o, 0.42, 1.5);
              const bx = b > 0 ? lerp(NX - 8, -90, b) : lerp(x, NX - 8, a), by = b > 0 ? lerp(300, 420, b) - Math.abs(Math.sin(b * Math.PI * 1.9)) * 150 : lerp(y, 300, a) - Math.sin(a * Math.PI) * 90;
              egg(c, bx, by, r * 0.94, e, { mood: 'happy', rot: o * 7, squash: a > 0 && a < 1 ? 1 : 0.9 });
            } else if (e.kind === 'komur') { egg(c, x, y, r, e, { coal: true, mood: 'shock' }); art.steam(c, x, y - r * 1.5, 70, now, 'rgba(43,19,34,.6)'); } else opened(c, x, y, r, e, e.kind, o, now);
          }
          c.restore();
        }
      };
    }
  });
})();

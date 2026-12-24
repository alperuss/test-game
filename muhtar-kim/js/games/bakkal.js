/* Bozuk para: Rıza names a price, the player pays exactly out of the wallet below.
   Every customer has only so much patience, and the shop closes after 40 seconds.
   Whoever opens the pause menu loses the customer: nobody may do sums while the clock stands still.
   Level 2 empties pockets of the wallet, 3 adds up, 4 gives change, 5 takes off a discount. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, lerp = M.lerp, part = M.part, ease = M.ease;

  const LIMIT = 40;                      // seconds until the shop closes
  const FIRST = 0.6;                     // seconds until the first price is named
  const NEXT = 0.36, LOST = 0.85, AWAY = 2;   // seconds until the next customer stands there; AWAY after a pause
  const DESK = 206, WALLET = 322;        // y where the counter and the wallet begin
  const MOST = 12;                       // pieces that fit on the counter
  const SLIP = 0.95;                     // seconds until Rıza notices the wrong label
  const GRACE = 0.05;                    // a touch may be reported a moment after it happened
  const KINDS = [1, 5, 10, 20, 50, 100, 200];
  // Middle of every pocket and the size of the field that answers to the finger.
  const POCKETS = {
    200: [61, 361, 120], 100: [180, 361, 120], 50: [299, 361, 120],
    20: [48, 439, 91], 10: [138, 439, 89], 5: [226, 439, 88], 1: [314, 439, 92]
  };
  const ROW = 400;                       // y between the two rows of pockets

  /* ---------- the tasks ------------------------------------------------------- */

  // Least number of pieces for every amount up to 300.
  function fewest(have) {
    const n = [0];
    for (let v = 1; v <= 300; v++) { n[v] = 99; have.forEach((k) => { if (k <= v) n[v] = Math.min(n[v], n[v - k] + 1); }); }
    return n;
  }
  const FULL = fewest(KINDS);
  /** One shortest way to pay, biggest pieces first. */
  function way(sum, have) {
    const n = fewest(have), out = [];
    while (sum > 0) { const k = have.slice().reverse().find((q) => q <= sum && n[sum - q] === n[sum] - 1); out.push(k); sum -= k; }
    return out;
  }
  const range = (a, b) => { const l = []; for (let i = a; i <= b; i++) l.push(i); return l; };

  // How many pieces the customers need, the same for every seed, so that all days are equally hard.
  const RAMP = [1, 2, 2, 3, 2, 3, 4, 3, 4, 3, 5, 4, 3, 5, 4, 2, 5, 4, 6, 3];
  const WITHOUT = [[20, 5], [50, 10], [100, 20], [10, 5], [50, 20], [10], [20], [50, 5], [100, 50], [20, 10]];

  function tasks(level, rng) {
    const list = [];
    let people = [], goods = [], gaps = [], cuts = [], last = 0;
    // Cards are drawn from the end; a new deck never starts with the card that was just seen.
    const deal = (deck, all, seen) => {
      if (deck.length) return deck;
      const d = rng.shuffle(all);
      return d[d.length - 1] === seen ? d.reverse() : d;
    };
    for (let i = 0; i < 46; i++) {
      people = deal(people, ['nermin', 'hasan', 'cemal', 'sevgi', 'efe', 'leyla', 'naci'], i ? list[i - 1].who : '');
      goods = deal(goods, Object.keys(GOODS), i ? list[i - 1].goods[0] : '');
      const task = { who: people.pop(), goods: [goods.pop()], have: KINDS, tilt: rng.range(-1, 1, 0.01) };
      const need = RAMP[i % RAMP.length], top = i < 6 ? 99 : 260;
      const pick = (l) => { let v; do { v = rng.pick(l); } while (l.length > 1 && (v.pay || v) === last); last = v.pay || v; return v; };
      if (level === 1) {
        task.pay = pick(range(3, top).filter((v) => FULL[v] === need));
        if (i === 6 || i === 11 || i === 17) {                    // Rıza looked at the wrong label
          const more = range(1, 5).filter((d) => FULL[task.pay + d] <= 6);
          task.slip = task.pay; task.pay += rng.pick(more.length ? more : [1]);
        }
      } else if (level === 2) {
        gaps = deal(gaps, WITHOUT);
        const out = i === 0 ? [10] : gaps.pop();
        task.have = KINDS.filter((k) => out.indexOf(k) < 0);
        if (task.who === 'efe') task.have = [1, 5, 10];            // he has opened his money box
        const n = fewest(task.have), want = clamp(need + 1, 2, 6);
        const l = range(6, task.who === 'efe' ? 48 : i < 6 ? 99 : 230).filter((v) => n[v] === want && n[v] > FULL[v]);
        task.pay = pick(l.length ? l : range(6, 48).filter((v) => n[v] <= 6 && n[v] > 1));
      } else if (level === 3) {
        const want = Math.min(need, 5), l = [];
        if (i % 3 === 2) [2, 3, 4].forEach((n) => [8, 12, 15, 20, 25, 30, 35, 40, 45].forEach((u) => { if (n * u <= 180 && Math.abs(FULL[n * u] - want) < 2) l.push({ pay: n * u, times: [n, u] }); }));
        else {
          const ones = i > 2 ? [0, 3, 4, 5, 7, 8] : [0, 5];        // the first three are round
          const labels = range(1, 7).reduce((all, k) => all.concat(ones.map((o) => k * 10 + o)), []);
          labels.forEach((p) => labels.forEach((q) => { if (p + q <= (i < 4 ? 60 : 150) && FULL[p + q] === want) l.push({ pay: p + q, plus: [p, q] }); }));
        }
        const t = pick(l);
        task.pay = t.pay; task.plus = t.plus; task.times = t.times;
        task.goods = t.times ? Array(t.times[0]).fill(task.goods[0]) : [task.goods[0], (goods = deal(goods, Object.keys(GOODS))).pop()];
      } else if (level === 4) {
        const want = Math.min(need, 5), l = [];
        [20, 50, 100, 200].forEach((g) => range(Math.ceil(g * 0.3), g - 2).forEach((v) => {
          if ((i > 1 || v % 5 === 0) && FULL[g - v] === want && (g > 20 || i < 4)) l.push({ pay: g - v, given: g, price: v });
        }));
        const t = pick(l);
        task.pay = t.pay; task.given = t.given; task.price = t.price;
      } else {
        cuts = deal(cuts, [50, 25, 20, 10, 50]);
        const c = i === 0 ? 50 : cuts.pop(), l = [];
        range(2, 38).forEach((k) => { const b = k * 5, p = b * (100 - c) / 100; if (p % 1 === 0 && p <= 180 && FULL[p] <= 5 && (c > 20 || b % 10 === 0) && Math.abs(FULL[p] - need) < 3) l.push({ pay: p, price: b, cut: c }); });
        const t = pick(l);
        task.pay = t.pay; task.price = t.price; task.cut = t.cut;
      }
      task.pieces = fewest(task.have)[task.pay];
      // A bit more than twice what a quick person needs: the queue is a threat, but never for the quick.
      task.patience = 2.2 * (THINK[level - 1] + 0.36 * task.pieces) + 0.6;
      list.push(task);
    }
    return list;
  }

  // Seconds that a quick person needs to understand the task, by level.
  const THINK = [0.7, 0.95, 1.5, 1.6, 1.9];
  // Time used against the par time to the share of the speed points.
  const PACE = [[0, 1], [0.3, 0.92], [0.6, 0.78], [0.9, 0.6], [1.4, 0.36], [2.2, 0.16], [3.6, 0]];
  // All customers together to 0..1000.
  const CURVE = [[0, 0], [2, 150], [5, 370], [8, 560], [11, 710], [14, 820], [18, 905], [23, 955], [32, 985], [50, 1000]];
  const KIND = [0.71, 1, 1.04, 1.09, 1.26];

  const SAY = {
    fast: ['Şimşek gibi!', 'Kasa duman attı!', 'Eline sağlık!', 'Hesap makinesi!'],
    good: ['Tam para!', 'Kuruşu kuruşuna!', 'Bereket versin!', 'Tastamam!'],
    slow: ['Oldu en sonunda', 'Çayım soğudu', 'Biraz hızlan'],
    lost: ['Müşteri kaçtı!', 'Karşı bakkala gitti!', 'Sabrı taştı!']
  };
  const NAG = ['Hadi!', 'Kök saldım!', 'Akşam oldu!', 'Of be!', 'Sıra bende!', 'Yaşlandım!'];

  /* ---------- goods: every picture stands on (0, 0) and is about 46 high -------- */

  const GOODS = {
    ekmek(c) { art.solid(c, (p) => { p.moveTo(-34, -4); p.bezierCurveTo(-38, -30, 38, -30, 34, -4); p.quadraticCurveTo(0, 4, -34, -4); }, '#e09a45', '#b96f24', -5, -5); c.strokeStyle = '#ffe3a8'; c.lineWidth = 4; c.lineCap = 'round'; [-16, 0, 16].forEach((x) => { c.beginPath(); c.moveTo(x - 4, -10); c.lineTo(x + 4, -19); c.stroke(); }); },
    sut(c) { art.solid(c, (p) => { p.moveTo(-14, 0); p.lineTo(-14, -34); p.lineTo(-7, -46); p.lineTo(9, -46); p.lineTo(16, -34); p.lineTo(16, 0); p.closePath(); }, C.paper, '#d9cfe0', -7, 0); c.fillStyle = C.sky; c.fillRect(-14, -22, 30, 13); c.fillRect(-7, -46, 16, 5); },
    yumurta(c) { [-20, -7, 7, 20].forEach((x) => art.oval(c, x, -17, 7.5, 10, '#ffe9d2')); art.solid(c, (p) => art.round(p, -30, -16, 60, 16, 4), '#9aa9b1', '#7f8f98', -6, -3); },
    domates(c) { [[-14, -24], [2, -27], [16, -23]].forEach((d) => { art.disc(c, d[0], d[1], 10, C.red); art.poly(c, [[d[0] - 5, d[1] - 9], [d[0] + 5, d[1] - 9], [d[0], d[1] - 4]], C.green); }); art.solid(c, (p) => p.rect(-28, -18, 56, 18), C.wood, C.brown, -6, 0); c.fillStyle = C.brown; c.fillRect(-28, -10, 56, 2.5); },
    gazoz(c) { art.solid(c, (p) => { p.moveTo(-10, 0); p.lineTo(-10, -26); p.quadraticCurveTo(-4, -34, -4, -44); p.lineTo(5, -44); p.quadraticCurveTo(5, -34, 11, -26); p.lineTo(11, 0); p.closePath(); }, C.green, C.bottle, -5, 0); c.fillStyle = C.yellow; c.fillRect(-10, -22, 21, 12); art.box(c, -6, -50, 13, 7, 2, C.red); },
    peynir(c) { art.solid(c, (p) => { p.moveTo(-28, 0); p.lineTo(-28, -14); p.lineTo(24, -36); p.lineTo(30, -14); p.lineTo(30, 0); p.closePath(); }, C.yellow, '#d99a10', -4, -4); [[-12, -9, 4], [8, -14, 5.5], [20, -7, 3]].forEach((d) => art.disc(c, d[0], d[1], d[2], '#d99a10')); },
    deterjan(c) { art.solid(c, (p) => { p.moveTo(-15, 0); p.lineTo(-15, -28); p.quadraticCurveTo(-14, -38, -4, -39); p.lineTo(6, -39); p.quadraticCurveTo(16, -36, 16, -24); p.lineTo(16, 0); p.closePath(); }, C.pink, '#d9607a', -6, 0); art.box(c, -7, -50, 14, 12, 2, C.red); art.disc(c, 0, -16, 8, C.paper); },
    cekirdek(c) { art.solid(c, (p) => { p.moveTo(-15, 0); p.lineTo(-20, -40); p.lineTo(-10, -36); p.lineTo(0, -42); p.lineTo(10, -36); p.lineTo(20, -40); p.lineTo(15, 0); p.closePath(); }, '#f1d3a0', '#cfa766', -7, 0); [[-6, -14], [4, -20], [7, -9], [-3, -26], [-10, -20]].forEach((d, i) => art.oval(c, d[0], d[1], 4.4, 2.3, C.ink, i)); },
    cay(c) { art.solid(c, (p) => art.round(p, -17, -40, 35, 40, 3), C.red, art.dark(C.red), -8, 0); c.fillStyle = C.yellow; c.fillRect(-17, -34, 35, 4); c.fillRect(-17, -8, 35, 4); art.disc(c, -1, -19, 8, C.paper); art.disc(c, -1, -19, 4, C.tea); },
    kagit(c) { [[-14, 0], [14, 0], [0, -22]].forEach((d) => { art.solid(c, (p) => art.round(p, d[0] - 14, d[1] - 22, 28, 22, 5), C.paper, '#d9cfe0', -7, 0); art.oval(c, d[0] - 2, d[1] - 17, 5, 2.6, '#a78f9f'); }); }
  };
  const good = (c, id, x, y, k) => art.sprite(c, 'mal' + id, x, y - 25 * k, 80, 58, (s) => { s.translate(0, 25); GOODS[id](s); }, { scale: k });

  /* ---------- money, our own designs ------------------------------------------- */

  const NOTE = { 10: C.red, 20: C.green, 50: C.orange, 100: C.sky, 200: '#e2589a' };
  const MOTIF = {
    10(c, ink) { art.poly(c, [[-9, -13], [9, -13], [5, -2], [8, 6], [6, 13], [-6, 13], [-8, 6], [-5, -2]], C.paper); art.poly(c, [[-6, -6], [6, -6], [5, -2], [7, 6], [5, 11], [-5, 11], [-7, 6], [-5, -2]], ink); },     // tea
    20(c, ink) { art.poly(c, [[-11, 0], [-11, -14], [-3, -7], [3, -7], [11, -14], [11, 0]], C.paper); art.oval(c, 0, 2, 12, 10, C.paper); art.oval(c, -5, 0, 2, 3.4, ink); art.oval(c, 5, 0, 2, 3.4, ink); art.poly(c, [[-2.4, 5], [2.4, 5], [0, 8]], ink); },   // the cat
    50(c, ink) { c.strokeStyle = C.paper; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) art.disc(c, Math.cos(i * 0.785) * 9, Math.sin(i * 0.785) * 9, 1.5, ink); },          // a simit
    100(c, ink) { art.oval(c, 2, 0, 12, 7.5, C.paper); art.poly(c, [[-8, 0], [-16, -8], [-16, 8]], C.paper); art.disc(c, 8, -2, 1.9, ink); c.fillStyle = ink; c.fillRect(2, -4, 1.8, 8); },                                    // a fish
    200(c) { c.fillStyle = C.paper; c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-16, 2, -11, -10, -10, -14); c.lineTo(-5, -5); c.lineTo(0, -15); c.lineTo(5, -5); c.lineTo(10, -14); c.bezierCurveTo(11, -10, 16, 2, 0, 8); c.fill(); c.fillRect(-1.3, 6, 2.6, 9); }                   // a tulip
  };
  /** A note of 100 x 56 or a coin around (0, 0). */
  function money(c, v) {
    if (v > 5) {
      const a = NOTE[v], b = art.dark(a, 0.2);
      art.solid(c, (p) => art.round(p, -50, -28, 100, 56, 6), a, b, -7, -3);
      c.strokeStyle = art.light(a, 0.45); c.lineWidth = 1.8; c.beginPath(); art.round(c, -45, -23, 87, 44, 3); c.stroke();
      c.save(); c.translate(v > 99 ? 27 : 24, -2); if (v > 99) c.scale(0.72, 0.72); art.disc(c, 0, 0, 18, b); MOTIF[v](c, b); c.restore();
      const x = v > 99 ? -16.5 : -17;
      art.text(c, v, x + 2, 1.5, { size: v > 99 ? 33 : 44, color: art.dark(a, 0.65), min: 0 });
      art.text(c, v, x, -1, { size: v > 99 ? 33 : 44, color: C.paper, min: 0 });
      return;
    }
    const r = v === 5 ? 28 : 23, ring = v === 5 ? C.steel : C.yellow, core = v === 5 ? C.yellow : C.steel;
    art.solid(c, (p) => p.arc(0, 0, r, 0, 7), ring, art.dark(ring, 0.3), -3, -3);
    c.strokeStyle = art.dark(ring, 0.4); c.lineWidth = 1.6;
    c.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; c.moveTo(Math.cos(a) * (r - 1.5) - 1, Math.sin(a) * (r - 1.5) - 1); c.lineTo(Math.cos(a) * (r - 5) - 1, Math.sin(a) * (r - 5) - 1); } c.stroke();
    art.solid(c, (p) => p.arc(-1, -1, r * 0.72, 0, 7), core, art.dark(core, 0.22), -3, -2);
    art.text(c, v, 0, 0, { size: r * 1.42, color: C.ink, min: 0 });
  }
  const piece = (c, v, x, y, o) => art.sprite(c, 'para' + v, x, y, 104, 60, (s) => money(s, v), o);

  /* ---------- the shop ------------------------------------------------------------ */

  /** Tins, jars and boxes on a board from x0 to x1; y = the board. */
  function shelf(c, x0, x1, y, seed) {
    const w = x1 - x0;
    if (w < 20) return;
    art.sprite(c, 'raf' + seed + Math.round(w), (x0 + x1) / 2, y - 24, w, 72, (s) => {
      const r = M.rng('raf' + seed), tone = (k) => art.mix(k, C.orange, 0.22), all = [C.red, C.teal, C.yellow, C.paper, C.green, C.pink, C.sky].map(tone);
      s.translate(-w / 2, 24);
      for (let x = 8 + r() * 8; x < w - 16;) {
        const a = r.pick(all), b = r.pick(all), kind = r.int(0, 3), k = 20 + r() * 8, n = r.int(2, 4);
        for (let j = 0; j < n && x < w - k; j++, x += k + 3) {
          if (kind === 0) { art.box(s, x, -40, k, 40, 3, a); s.fillStyle = b; s.fillRect(x, -29, k, 17); }                               // tin
          else if (kind === 1) { art.box(s, x, -34, k, 34, 7, art.light(b, 0.4)); art.box(s, x + 2, -26, k - 4, 24, 5, b); art.box(s, x + 2, -40, k - 4, 8, 2, a); }   // jar
          else if (kind === 2) { art.box(s, x, -44, k, 44, 2, a); art.disc(s, x + k / 2, -24, k * 0.3, b); s.fillStyle = b; s.fillRect(x, -7, k, 3); }                 // box
          else { art.box(s, x + 3, -32, k - 6, 32, 6, b); art.box(s, x + k / 2 - 3, -46, 6, 18, 2, b); s.fillStyle = a; s.fillRect(x + 3, -22, k - 6, 10); }        // bottle
        }
        x += 7;
      }
      s.fillStyle = art.dark(C.orange, 0.5); s.fillRect(0, 0, w, 7); s.fillStyle = art.dark(C.orange, 0.32); s.fillRect(0, 7, w, 5);
    });
  }

  function shop(c, view, t) {
    const v = view, w = v.x1 - v.x0;
    c.fillStyle = C.orange; c.fillRect(v.x0, v.y0, w, v.y1 - v.y0);
    art.poly(c, [[120, v.y0], [250, v.y0], [470, DESK], [290, DESK]], art.light(C.orange, 0.12));
    if (v.y0 < -40) { shelf(c, v.x0, v.x1, -2, 'a'); if (v.y0 < -100) shelf(c, v.x0, v.x1, -72, 'b'); }
    if (v.x0 < -60) [[58, 'c'], [130, 'd'], [202, 'e']].forEach((d) => shelf(c, v.x0, -28, d[0] - 4, d[1]));
    if (v.x1 > 560) shelf(c, 380, v.x1, 40, 'f');
  }

  /** The counter, and below the wallet the front of it with sacks and the cat. */
  function desk(c, view, t, cat) {
    const v = view, w = v.x1 - v.x0;
    c.fillStyle = '#e9eef0'; c.fillRect(v.x0, DESK, w, WALLET + 6 - DESK);
    c.fillStyle = C.paper; c.fillRect(v.x0, DESK, w, 5);
    c.fillStyle = '#d3dcdf'; for (let x = Math.floor(v.x0 / 150) * 150; x < v.x1; x += 150) art.poly(c, [[x + 20, WALLET], [x + 56, WALLET], [x + 116, DESK + 5], [x + 98, DESK + 5]], '#dfe7ea');
    c.fillStyle = C.bottle; c.fillRect(v.x0, WALLET + 2, w, v.y1 - WALLET);
    c.fillStyle = C.shadow; c.fillRect(v.x0, WALLET + 2, w, 7);
    c.fillStyle = art.dark(C.bottle, 0.25); for (let x = Math.floor(v.x0 / 60) * 60 + 26; x < v.x1; x += 60) c.fillRect(x, WALLET + 9, 4, v.y1);
    if (v.y1 > 540) {
      const y = v.y1 - 8;
      [[52, '#ffe3a8'], [142, '#a5522a']].forEach((d) => {                // sacks of chickpeas and lentils
        art.oval(c, d[0] + 4, y - 40, 32, 12, d[1]);
        for (let i = 0; i < 9; i++) art.disc(c, d[0] - 22 + i * 6, y - 43 - Math.sin(i / 8 * Math.PI) * 9, 4.4, art.light(d[1], i % 2 ? 0.2 : 0));
        art.solid(c, (p) => { p.moveTo(d[0] - 36, y - 40); p.quadraticCurveTo(d[0], y - 28, d[0] + 38, y - 40); p.bezierCurveTo(d[0] + 50, y - 10, d[0] + 44, y, d[0] + 34, y + 4); p.lineTo(d[0] - 32, y + 4); p.bezierCurveTo(d[0] - 48, y, d[0] - 46, y - 14, d[0] - 36, y - 40); }, '#d9b27c', '#b98d52', -12, 0);
      });
      art.cat(c, 280, v.y1 - 8, 84, Object.assign({ t: t }, cat));
    }
  }

  /** What holds the money: a leather wallet, or the drawer of the till in level 4. */
  function purse(c, drawer) {
    const a = drawer ? C.steel : C.brown, b = drawer ? '#9aa9b1' : art.dark(C.brown, 0.34), deep = drawer ? '#56646c' : art.dark(C.brown, 0.42);
    c.fillStyle = C.shadow; c.beginPath(); art.round(c, 2, WALLET + 4, 364, 160, 14); c.fill();
    art.solid(c, (p) => art.round(p, -4, WALLET - 2, 368, 160, 12), a, b, -6, -5);
    [[4, 327, 352, 69], [4, 404, 352, 69]].forEach((r) => art.box(c, r[0], r[1], r[2], r[3], 8, deep));
    if (drawer) { c.fillStyle = a; [120, 239].forEach((x) => c.fillRect(x - 2, 327, 4, 69)); [93, 182, 270].forEach((x) => c.fillRect(x - 2, 404, 4, 69)); }
    else { c.strokeStyle = '#d99a5b'; c.lineWidth = 2; c.setLineDash([7, 5]); c.beginPath(); c.moveTo(8, 400); c.lineTo(352, 400); [120, 239].forEach((x) => { c.moveTo(x, 331); c.lineTo(x, 392); }); [93, 182, 270].forEach((x) => { c.moveTo(x, 408); c.lineTo(x, 469); }); c.stroke(); c.setLineDash([]); }
  }

  function burstStar(c, x, y, r, color) {
    c.fillStyle = color; c.beginPath();
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, q = i % 2 ? r * 0.84 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath(); c.fill();
  }

  function icon(c, t) {
    const T = t ? t % 2.6 : 1.9, parts = [[20, -23, 14, 0.5], [10, 9, 14, 0.95], [5, 33, 15, 1.4]], paid = T > 1.6;
    const pop = paid && t ? 1 + Math.sin(part(T, 1.6, 1.85) * Math.PI) * 0.12 : 1;
    c.save(); c.translate(0, -22); c.scale(pop, pop);
    art.poly(c, [[-26, 12], [-36, 24], [-12, 14]], C.paper);
    art.box(c, -36, -22, 72, 38, 10, paid ? C.good : C.paper);
    art.text(c, 35, 0, -2, { size: 36, color: paid ? C.paper : C.ink, min: 0 });
    c.restore();
    parts.forEach((p, i) => {
      const k = ease.back(part(T, p[3], p[3] + 0.18)); if (T < p[3]) return;
      const v = p[0], s = (v > 5 ? 0.33 : 0.4);
      c.save(); c.translate(p[1], lerp(46, p[2], k)); c.rotate((i - 1) * 0.08); c.scale(s, s); money(c, v); c.restore();
    });
    const at = parts.find((p) => T < p[3] + 0.2) || parts[2], near = T > at[3] - 0.12 && T < at[3] + 0.12;
    art.hand(c, at[1] + 2, 30 - (near ? 2 : 0), 19, near ? 1 : 0);
  }

  /* ---------- the game --------------------------------------------------------------- */

  M.game({
    id: 'bakkal', name: 'Bozuk para', hint: 'Tam parayı ver, acele et', skill: 'Hızlı hesap', color: C.orange, touch: 'tap', space: false,
    levels: ['Fiyatı duy, parayı koy', 'Cüzdanda eksik var', 'Önce topla, sonra öde', 'Para üstünü sen ver', 'İndirimi de sen hesapla'],
    lines: {
      low: ['Kuyruk karşı bakkala taşındı.', 'Rıza seni veresiye defterine yazdı.', 'Bozuk paralar sana küstü.'],
      mid: ['Parmak hızlı, hesap ağır.', 'Rıza bir gözüyle seni izliyor.', 'Kasa az biraz açık verdi.'],
      good: ['Kuyruk erimeye başladı.', 'Rıza çay ısmarlıyor, şekeri senden.', 'Teyzeler seni torununa anlatıyor.'],
      high: ['Rıza hesap makinesini attı.', 'Mahallenin muhasebesi artık sende.'],
      top: ['Rıza kasayı sana bırakıp tatile çıktı.', 'Böyle hesabı ancak muhtar yapar.']
    },
    outro: 0.9,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const list = tasks(level, rng);
      const words = {}; Object.keys(SAY).forEach((k) => { words[k] = rng.shuffle(SAY[k]); });
      const nag = rng.shuffle(NAG), riza = art.cast('riza'), look = Math.random;       // look: for pictures only
      const clockFace = { left: LIMIT, total: LIMIT }, marks = [];

      let steps = 0, clock = 0, done = false;
      let i = 0, task = list[0], begin = FIRST, open = false;      // open: the customer waits for money
      let laid = [], sum = 0, over = false, last = null;           // last: how the previous customer went
      let served = 0, lost = 0, streak = 0, points = 0, total = 0, spent = 0, longest = 0, quickest = 99, lastPaid = 0, named = false, slipped = false, checkSlip = false, nagged = false;
      // pictures only
      let flying = [], hop = {}, moth = null, talk = 0, joy = 0, wrong = 0, catMood = 0, tapped = false, idle = 0;

      const priceNow = (t) => (task.slip && t < begin + SLIP ? task.slip : task.pay);
      /** Where the pieces lie on the counter; also decides which one a finger means. */
      function places() {
        const size = (v) => (v > 5 ? 82 : 48), need = laid.reduce((a, p) => a + size(p.v), 0), k = Math.min(1, 330 / Math.max(1, need));
        let x = 180 - need * k / 2;
        return laid.map((p) => { const s = size(p.v) * k; x += s; return x - s / 2; });
      }
      const spotY = 251;

      function lay(v, t) {
        const p = POCKETS[v];
        tapped = true; idle = 0;
        if (task.have.indexOf(v) < 0) {                             // an empty pocket: a moth lives there
          moth = { x: p[0], y: p[1], t: clock }; hop[v] = clock;
          fx.pop('Yok!', p[0], p[1] + 14, { size: 28, rise: 5, life: 0.6 });
          audio.tone(180, { to: 120, dur: 0.12, type: 'triangle', gain: 0.2 }); haptics.tap();
          return;
        }
        if (over || laid.length >= MOST) {
          wrong = 1; audio.bad(); haptics.bad();
          fx.pop(over ? 'Önce geri al!' : 'Tezgah doldu!', 180, 290, { size: 30, rise: 18, life: 0.7 });
          return;
        }
        hop[v] = clock;
        laid.push({ v: v, born: t, tilt: (look() - 0.5) * 0.24, x: null });
        sum += v;
        if (v > 5) audio.noise({ freq: 2400, to: 900, dur: 0.07, gain: 0.22, q: 0.9 }); else audio.clink(v === 5 ? 0.7 : 0.95);
        audio.tone(300 + 34 * laid.length, { dur: 0.06, type: 'triangle', gain: 0.12 });
        haptics.tap();
        if (sum === priceNow(t)) paid(t);
        else if (sum > task.pay) {
          over = true; wrong = 1; streak = 0;
          audio.bad(); haptics.bad(); fx.shake(0.25); catMood = 0.8;
        }
      }
      function takeBack(j, t) {
        const p = laid[j], from = places()[j], home = POCKETS[p.v];
        laid.splice(j, 1); sum -= p.v; over = sum > task.pay;
        flying.push({ v: p.v, x: from, y: spotY, tx: home[0], ty: home[1], born: t, dur: 0.16, s0: 0.78, s1: 1 });
        audio.pop(); haptics.tap(); idle = 0;
        if (sum === priceNow(t)) paid(t);
      }

      function leaveCounter(t, x, y) {
        const at = places();
        laid.forEach((p, j) => flying.push({ v: p.v, x: p.x === null ? at[j] : p.x, y: spotY, tx: x, ty: y, born: t + j * 0.025, dur: 0.24, s0: 0.78, s1: 0.25, arc: 40 }));
        laid = []; sum = 0; over = false;
      }

      function paid(t) {
        const used = Math.max(0.05, t - begin), par = THINK[level - 1] + 0.36 * task.pieces, q = M.curve(used / par, PACE);
        served++; streak++; spent += used;
        total += 0.55 + 0.45 * q;
        points = M.curve(total * KIND[level - 1], CURVE);
        longest = Math.max(longest, streak); quickest = Math.min(quickest, used);
        last = { ok: true, who: task.who, t: t, q: q }; lastPaid = t;
        leaveCounter(t, level === 4 ? 300 : 66, 176);
        const kind = q >= 0.72 ? 'fast' : q >= 0.28 ? 'good' : 'slow';
        fx.verdict({ title: streak > 0 && streak % 5 === 0 ? streak + ' tane üst üste!' : words[kind][served % words[kind].length], detail: fmt.sec(used, 1), q: 0.35 + 0.75 * q, y: 256, life: 0.62 });
        audio.coin();
        audio.tone(523 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16][Math.min(streak, 8) - 1] / 12), { dur: 0.32, type: 'triangle', gain: 0.2, at: 0.05 });
        audio.bell(); haptics.good();
        fx.burst(180, 250, { n: 9 + Math.min(streak, 8) * 2, colors: [C.yellow, C.steel, C.paper], shape: 'dot', size: 5, speed: 260 });
        if (streak % 5 === 0) { fx.burst(180, 240, { n: 40, shape: 'strip', colors: [C.red, C.yellow, C.paper, C.leaf], speed: 380 }); audio.win(); }
        joy = 1; catMood = -0.8;
        go(t + NEXT);
      }
      function gone(t) {
        lost++; streak = 0;
        last = { ok: false, who: task.who, t: t, q: 0 };
        clear(t);
        fx.verdict({ title: words.lost[lost % 3], detail: fmt.num(task.patience, 0) + ' sn bekledi', q: 0, y: 256, life: 0.95 });
        audio.bad(); audio.babble(4, art.cast(task.who).pitch); haptics.bad(); fx.shake(0.4);
        go(t + LOST);
      }
      /** Everything that lies on the counter flies back into the wallet. */
      function clear(t) {
        laid.slice().forEach((p, j) => { const h = POCKETS[p.v]; flying.push({ v: p.v, x: places()[j], y: spotY, tx: h[0], ty: h[1], born: t + 0.02 * j, dur: 0.2, s0: 0.78, s1: 1 }); });
        laid = []; sum = 0; over = false;
      }
      function go(t) { i++; task = list[i % list.length]; begin = t; open = false; named = slipped = checkSlip = nagged = false; idle = 0; }

      const game = {
        get done() { return done; },
        get score() { return points; },
        get measure() {
          if (!served) return 'Kimseyi uğurlayamadın';
          return served + ' müşteri, ortalama ' + fmt.num(spent / served, 1) + '\u00a0sn';
        },
        steps: { total: 0, marks: marks },
        clock: clockFace,
        get count() { return served + ' müşteri'; },

        down(p) {
          if (done || p.t < begin || p.t >= LIMIT) return;
          if (p.y >= WALLET) {
            const v = p.y < ROW ? (p.x < 120 ? 200 : p.x < 239 ? 100 : 50) : (p.x < 93 ? 20 : p.x < 182 ? 10 : p.x < 270 ? 5 : 1);
            if (p.x > -30 && p.x < 390 && p.y < 520) lay(v, p.t);
          } else if (p.y >= DESK - 6) {
            if (!laid.length) return;
            const at = places(); let j = 0;
            at.forEach((x, k) => { if (Math.abs(x - p.x) <= Math.abs(at[j] - p.x)) j = k; });
            takeBack(j, p.t);
          } else { talk = 0.4; audio.babble(2, p.x < 180 ? 0.7 : art.cast(task.who).pitch); }
        },
        key(p) {
          const n = /^(?:Digit|Numpad)([1-7])$/.exec(p.code);
          if (done || p.t < begin || p.t >= LIMIT) return;
          if (n) lay(KINDS[n[1] - 1], p.t);
          else if ((p.code === 'Backspace' || p.code === 'Delete') && laid.length) takeBack(laid.length - 1, p.t);
        },

        update(dt) {
          steps++; clock = steps * M.DT;
          if (!done) {
            clockFace.left = Math.max(0, LIMIT - clock);
            if (!named && clock >= begin) { named = true; open = true; talk = 0.6; audio.babble(2, 0.7); audio.tick(true); }
            if (task.slip && !slipped && clock >= begin + SLIP) {
              slipped = true; checkSlip = true; talk = 0.7; audio.babble(3, 0.72); audio.tone(880, { to: 440, dur: 0.18, type: 'square', gain: 0.06 });
              fx.pop('Pardon, ' + task.pay + '!', 180, 150, { size: 34, color: C.yellow, rise: 14, life: 0.9 });
            }
            if (checkSlip && clock >= begin + SLIP + GRACE) { checkSlip = false; if (sum === task.pay) paid(begin + SLIP); }
            if (open && !nagged && clock > begin + task.patience * 0.55) { nagged = true; audio.babble(3, art.cast(task.who).pitch); }
            if (open && clock >= begin + task.patience + GRACE) gone(begin + task.patience);
            if (clock >= LIMIT + GRACE) {
              done = true; open = false;
              if (served) {                    // the customer who was too late counts in part: whoever paid the last one earlier was faster
                const cycle = (lastPaid - FIRST) / served + NEXT;
                points = M.curve(total * (1 + clamp((LIMIT - lastPaid) / cycle, 0, 0.95) / served) * KIND[level - 1], CURVE);
              }
              if (served) marks.push({ q: M.curve(quickest, [[0.8, 1], [3, 0.5], [6, 0]]), label: 'En hızlısı ' + fmt.sec(quickest, 1) }, { q: clamp(longest / 12, 0, 1), label: 'Seri ' + longest });
              marks.push({ q: lost ? 0.1 : 1, label: lost ? 'Kaçan ' + lost : 'Kaçan yok' });
              fx.verdict({ title: 'Dükkan kapandı!', detail: served + ' müşteri', q: 0.9, y: 256, life: 1.6 });
              audio.bell(); audio.thud(0.6);
            }
          }
          // looks only
          talk = Math.max(0, talk - dt); joy = Math.max(0, joy - dt * 1.6); wrong = Math.max(0, wrong - dt * 3.2); idle += dt;
          catMood = catMood > 0 ? Math.max(0, catMood - dt) : Math.min(0, catMood + dt);
          const at = places();
          laid.forEach((p, j) => { p.x = p.x === null ? at[j] : p.x + (at[j] - p.x) * Math.min(1, dt * 22); });
          flying = flying.filter((f) => clock < f.born + f.dur);
        },

        /** The pause menu was opened: this customer does not wait for the end of it. */
        paused(t) {
          if (done || t < begin || t >= LIMIT) return;
          streak = 0; last = { ok: false, who: task.who, t: t, q: 0 };
          clear(t);
          fx.verdict({ title: 'Müşteri beklemedi', detail: 'sıradaki geldi', q: 0.4, y: 256, life: 1.5 });
          go(t + AWAY);
        },

        /** What a player can see; for the bots of the tests. */
        probe() { return { index: i, ready: clock >= begin && !done, since: clock - begin, price: priceNow(clock), pay: task.pay, have: task.have, sum: sum, laid: laid.map((p) => p.v), at: places(), pieces: task.pieces, pockets: POCKETS, spotY: spotY, way: way, left: LIMIT - clock }; },
        /** For the unit tests. */
        look: () => ({ list: list, served: served, lost: lost, streak: streak, total: total }),

        draw(c, t, lead) {
          const now = clock + lead, wait = clamp((now - begin) / task.patience, 0, 1), sway = M.calm ? 0 : 1;
          shop(c, view, t);

          // the queue, then whoever stands at the counter
          const come = ease.out(part(now, begin - 0.3, begin + 0.02));
          const many = view.x1 > 420 ? Math.min(4, Math.ceil((view.x1 - 360) / 84)) : 0;
          for (let k = many; k >= 1; k--) {
            const who = art.cast(list[(i + k) % list.length].who), x = 312 + k * 84 + (1 - come) * 84, cross = wait > 0.5;
            art.person(c, x, DESK + 10 + (k % 2) * 4 + Math.sin(t * 2 + k) * sway, 138, who, { mood: cross ? 'angry' : 'calm', look: -0.8, lookY: 0.2 });
          }
          if (last && now < last.t + 0.5) {
            const k = part(now, last.t + (last.ok ? 0.05 : 0.1), last.t + (last.ok ? 0.32 : 0.5)), who = art.cast(last.who);
            if (last.ok) art.person(c, 312, DESK + 6 + ease.in(k) * 170 - Math.sin(Math.min(1, k * 3) * Math.PI) * 12, 150, who, { mood: 'happy', look: -0.4, talk: 0.8 });
            else art.person(c, 312 + ease.in(k) * 260, DESK + 6 - Math.abs(Math.sin(k * 14)) * 8, 150, Object.assign({}, who, { skin: art.mix(who.skin, C.red, 0.55) }), { mood: 'angry', look: 0.9, talk: 0.8 });
          }
          const who = art.cast(task.who), heat = part(wait, 0.45, 1), shake = wait > 0.75 ? Math.sin(t * 50) * 1.6 * sway : 0;
          if (now > begin - 0.3) {
            art.person(c, 312 + (1 - come) * 84 + shake, DESK + 6 - Math.abs(Math.sin(come * 9)) * 4 * (1 - come), 150, heat > 0.02 ? Object.assign({}, who, { skin: art.mix(who.skin, C.red, heat * 0.5) }) : who,
              { mood: wait > 0.5 ? 'angry' : over ? 'shock' : 'calm', look: laid.length ? -0.5 : -0.9, lookY: laid.length ? 0.8 : 0, talk: wait > 0.55 && wait < 0.7 ? Math.abs(Math.sin(t * 15)) : 0 });
            if (wait > 0.7) { art.steam(c, 278, 116, 30, t * 2, C.paper); art.steam(c, 346, 116, 30, t * 2 + 0.5, C.paper); }
          }
          art.person(c, 50, DESK + 8 + (joy > 0 ? -Math.abs(Math.sin(joy * 7)) * 7 * sway : 0), 156, riza, { mood: over ? 'shock' : joy > 0 ? 'happy' : wait > 0.8 ? 'shock' : 'calm', look: laid.length || joy > 0 ? 0.5 : 0.9, lookY: laid.length ? 0.9 : 0, talk: joy > 0 ? 0.8 : talk > 0 ? Math.abs(Math.sin(t * 17)) : 0 });

          // what they buy
          if (now > begin - 0.3) {
            const g = task.goods, k = come;
            g.forEach((id, j) => good(c, id, 180 + (j - (g.length - 1) / 2) * (g.length > 2 ? 34 : 56) + (1 - k) * 60, DESK + 2 - Math.sin(k * Math.PI) * 14, g.length > 2 ? 0.8 : 1.12));
          }
          desk(c, view, t, { mood: catMood > 0 ? 'shock' : catMood < 0 ? 'happy' : 'calm', look: laid.length ? -0.5 : -0.9 });

          if (now >= begin && !done) this.price(c, now, t);
          if (now >= begin && !done) {                                      // patience
            const k = 1 - wait;
            art.box(c, 268, DESK - 3, 88, 13, 6, C.ink);
            if (k > 0.02) art.box(c, 270.5, DESK - 0.5, Math.max(8, 83 * k), 8, 4, k > 0.5 ? C.leaf : k > 0.25 ? C.yellow : C.red);
          }
          if (wait > 0.55 && wait < 0.72 && !done) art.bubble(c, nag[i % nag.length], 318, 20, { size: 22, width: 130, tail: [312, 66], pop: Math.min(part(wait, 0.55, 0.57), 1 - part(wait, 0.7, 0.72)) });

          // the counter with the money
          if (!laid.length && !done && now > begin && i === 0 && !tapped) art.text(c, level === 4 ? 'Üstünü buraya say' : 'Parayı buraya say', 180, 256, { size: 25, color: '#9aa9b1' });
          const wob = wrong > 0 ? Math.sin(wrong * 26) * 5 * wrong * sway : 0;
          laid.forEach((p) => {
            const h = POCKETS[p.v], k = ease.out(part(now, p.born, p.born + 0.13)), x = lerp(h[0], p.x === null ? 180 : p.x, k) + wob, y = lerp(h[1], spotY, k), s = lerp(1, 0.78, k) * (1 + Math.sin(k * Math.PI) * 0.18);
            if (k === 1) piece(c, p.v, x, y, { scale: s, rot: p.tilt }); else piece(c, p.v, x, y, { scale: s, rot: p.tilt * k });
          });
          if (laid.length && !done) this.tally(c, now, t);
          purse(c, level === 4);
          KINDS.forEach((v) => {
            const p = POCKETS[v], has = task.have.indexOf(v) >= 0, d = hop[v] === undefined ? 1 : part(now, hop[v], hop[v] + 0.16), up = Math.sin(d * Math.PI) * 7;
            const s = v > 99 ? 1.02 : v === 50 ? 1.02 : v > 5 ? 0.8 : 1;
            if (!has) {                                                      // nothing in there but an old web
              const x = p[0], y = p[1], cx = x - p[2] / 2 + 9, cy = y - 28, at = (r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
              c.strokeStyle = '#7d4128'; c.lineWidth = 2; c.beginPath();
              [0, 0.52, 1.05, 1.57].forEach((a, k, all) => {
                c.moveTo(cx, cy); c.lineTo.apply(c, at(38, a));
                if (k) [14, 24, 34].forEach((r) => { c.moveTo.apply(c, at(r, all[k - 1])); c.quadraticCurveTo.apply(c, at(r * 0.8, a - 0.26).concat(at(r, a))); });
              });
              c.stroke();
              art.text(c, v, x + 5, y + 2, { size: 32, color: '#8a4b30' }); return;
            }
            piece(c, v, p[0] + 4, p[1] + 4, { scale: s, rot: -0.05 });
            piece(c, v, p[0], p[1] - up, { scale: s * (1 + up * 0.01), rot: 0.012 });
          });
          flying.forEach((f) => {
            const k = part(now, f.born, f.born + f.dur), e = ease.inOut(k);
            piece(c, f.v, lerp(f.x, f.tx, e), lerp(f.y, f.ty, e) - Math.sin(k * Math.PI) * (f.arc || 0), { scale: lerp(f.s0, f.s1, e) });
          });
          if (moth && now < moth.t + 0.9) this.fly(c, now - moth.t);
          if (over && idle > 0.7) art.hand(c, places()[laid.length - 1] + 18, spotY + 4 + Math.sin(t * 9) * 3, 19, Math.sin(t * 9) < 0 ? 1 : 0);
          else if (i === 0 && !tapped && now > begin + 2 && !done) { const p = POCKETS[way(task.pay, task.have)[0]]; art.hand(c, p[0] + 8, p[1] + 6 + Math.sin(t * 7) * 5, 28, Math.sin(t * 7) < 0 ? 1 : 0); }
        },

        /** Rıza's bubble: the number is the biggest thing on the screen. */
        price(c, now, t) {
          const k = M.calm ? 1 : ease.back(part(now, begin, begin + 0.14)), changed = task.slip && now >= begin + SLIP, v = priceNow(now);
          const hit = changed ? Math.sin(part(now, begin + SLIP, begin + SLIP + 0.3) * Math.PI) : 0;
          c.save(); c.translate(180, 70); c.scale(k * (1 + hit * 0.14), k * (1 + hit * 0.14));
          art.poly(c, [[-62, 26], [-104, 64], [-32, 40]], C.paper);
          c.fillStyle = C.shadow; c.beginPath(); art.round(c, -84, -46, 172, 98, 20); c.fill();
          art.box(c, -88, -51, 176, 98, 20, changed && hit > 0 ? C.yellow : C.paper);
          const big = (s, y, max, size) => art.text(c, s, 0, y, { size: size || 88, max: max });
          if (level === 3) {
            const s = task.plus ? task.plus[0] + ' + ' + task.plus[1] : task.times[0] + ' x ' + task.times[1];
            art.text(c, task.times ? 'Tanesi ' + task.times[1] + ' lira' : 'İkisi birden', 0, -32, { size: 21, color: C.red });
            big(s, 10, 158, 62);
          } else if (level === 4) {
            art.text(c, 'Para üstü kaç?', 0, -32, { size: 21, color: C.red });
            const size = task.price > 99 ? 42 : 50, w = art.width(c, task.price, size), full = 66 + 26 + w, x = -full / 2;
            piece(c, task.given, x + 33, 10, { scale: 0.66 });
            c.fillStyle = C.ink; c.fillRect(x + 72, 7, 15, 6);
            art.text(c, task.price, x + 92, 11, { size: size, align: 'left' });
          } else if (level === 5) {
            art.text(c, task.price, -39, 0, { size: 74, max: 86 });
          } else big(v, -8, 150);
          if (level < 3) art.text(c, 'lira', 0, 34, { size: 21, color: C.red });
          c.restore();
          if (level === 5) {
            const s = ease.back(part(now, begin + 0.1, begin + 0.26)) * (1 + Math.sin(t * 6) * 0.02);
            c.save(); c.translate(238, 76); c.rotate(0.1); c.scale(s, s); burstStar(c, 3, 4, 46, C.ink); burstStar(c, 0, 0, 46, C.red);
            art.text(c, '%' + task.cut, 0, -8, { size: 38, color: C.paper }); art.text(c, 'indirim', 0, 17, { size: 20, color: C.yellow }); c.restore();
          }
        },
        /** How much lies on the counter. */
        tally(c, now, t) {
          const s = over ? 'Fazla! Geri al' : sum + ' lira', size = 25, w = art.width(c, s, size) + 26, jump = Math.sin(part(now, laid[laid.length - 1].born, laid[laid.length - 1].born + 0.16) * Math.PI) * 0.14;
          c.save(); c.translate(180, 300); c.scale(1 + jump, 1 + jump);
          art.box(c, -w / 2, -14, w, 29, 14, over ? C.red : C.ink); art.text(c, s, 0, 1, { size: size, color: C.paper }); c.restore();
        },
        /** The moth out of the empty pocket. */
        fly(c, s) {
          const x = 0, y = 0, f = Math.abs(Math.sin(s * 38));
          c.save(); c.translate(moth.x + Math.sin(s * 9) * 22 + s * 30, moth.y - 12 - s * 130); c.scale(1.5, 1.5);
          c.globalAlpha = 1 - part(s, 0.6, 0.9);
          [-1, 1].forEach((d) => { art.oval(c, x + d * 9 * (0.4 + f * 0.6), y - 4, 10 * (0.4 + f * 0.6), 8, '#e9dcc3', d * 0.4); art.oval(c, x + d * 7 * (0.4 + f * 0.6), y + 6, 7 * (0.4 + f * 0.6), 6, '#cdb78f', 0); });
          art.oval(c, x, y, 3, 10, C.ink); art.disc(c, x, y - 10, 3.4, C.ink);
          c.restore();
        }
      };
      return game;
    }
  });
})();

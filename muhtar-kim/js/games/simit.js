/* Simit çevir: one stroke, one circle, and it is baked into a simit just as you drew it.
   The measure is one number: how many per cent of the ring lie where a true circle would be.
   A circle is fitted to the stroke; for every degree around its middle the distance from that
   circle counts in per cent of the radius, a degree without dough counts fully. So size and
   direction do not matter, a gap costs exactly its share, and drawing twice only adds errors.
   Ends that lie beside each other cost a fifth of their distance on top.
   The stroke is smoothed and cut into equal lengths first, so fast phones have no advantage. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, part = M.part, lerp = M.lerp, ease = M.ease;
  const TAU = Math.PI * 2;

  const TX = 180, TY = 205;              // middle of the tray
  const DOUGH = '#fbe6bd', DOUGH_DARK = '#dcb27a', TRAY = '#4d2238';
  const W = 27;                          // width of the dough
  const RIM = 9;                         // the dough must stay this far inside the tray
  const T_BAKE = 0.5, T_WORD = 0.7, T_FLY = 1.52, T_END = 1.92;      // seconds after the stroke
  const STROKE = 3.6;                    // so long the dough stays soft

  /* ---------- measuring ------------------------------------------------------------- */

  /** A smooth curve through the reported points, cut into steps of equal length. */
  function even(raw, step) {
    const p = raw.filter((q, i) => !i || Math.hypot(q[0] - raw[i - 1][0], q[1] - raw[i - 1][1]) > 0.01), n = p.length;
    if (n < 3) return p;
    const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    const tan = (i) => {                                    // slope per unit of length, weighted by the neighbours
      if (!i || i === n - 1) { const a = p[i ? i - 1 : 0], b = p[i ? i : 1], l = len(a, b); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }
      const l0 = len(p[i - 1], p[i]), l1 = len(p[i], p[i + 1]), k = l1 / (l0 + l1);
      return [0, 1].map((d) => (p[i][d] - p[i - 1][d]) / l0 * k + (p[i + 1][d] - p[i][d]) / l1 * (1 - k));
    };
    const fine = [p[0]];
    let ta = tan(0);
    for (let i = 0; i < n - 1; i++) {
      const a = p[i], b = p[i + 1], l = len(a, b), tb = tan(i + 1), m = Math.max(1, Math.ceil(l / 2));
      for (let k = 1; k <= m; k++) {
        const t = k / m, t2 = t * t, t3 = t2 * t;
        fine.push([0, 1].map((d) => (2 * t3 - 3 * t2 + 1) * a[d] + (t3 - 2 * t2 + t) * ta[d] * l + (3 * t2 - 2 * t3) * b[d] + (t3 - t2) * tb[d] * l));
      }
      ta = tb;
    }
    const out = [fine[0]];
    let rest = step;
    for (let i = 1; i < fine.length; i++) {
      let a = fine[i - 1]; const b = fine[i];
      let l = len(a, b);
      while (l >= rest) { const t = rest / l; a = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; out.push(a); l -= rest; rest = step; }
      rest -= l;
    }
    return out;
  }

  /** The circle nearest to the points (least squares of the distances). at: a fixed middle. */
  function fit(p, at) {
    const n = p.length;
    if (at) return { x: at[0], y: at[1], r: p.reduce((s, q) => s + Math.hypot(q[0] - at[0], q[1] - at[1]), 0) / n };
    let mx = 0, my = 0;
    p.forEach((q) => { mx += q[0] / n; my += q[1] / n; });
    let uu = 0, vv = 0, uv = 0, uz = 0, vz = 0, z = 0;
    p.forEach((q) => { const u = q[0] - mx, v = q[1] - my, s = u * u + v * v; uu += u * u; vv += v * v; uv += u * v; uz += u * s; vz += v * s; z += s; });
    const det = uu * vv - uv * uv;
    if (Math.abs(det) < 1e-6 * z * z) return { x: mx, y: my, r: 1e4 };
    let x = (uz * vv - vz * uv) / det / 2, y = (vz * uu - uz * uv) / det / 2, r = Math.sqrt(z / n + x * x + y * y);
    x += mx; y += my;
    for (let k = 0; k < 8; k++) {                           // Gauss and Newton make it exact
      let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, g = 0, h = 0;
      p.forEach((q) => { const dx = q[0] - x, dy = q[1] - y, l = Math.hypot(dx, dy) || 1e-6, u = dx / l, v = dy / l, s = l - r; a += u * u; b += u * v; c += v * v; d += u; e += v; f += u * s; g += v * s; h += s; });
      // [a b d; b c e; d e n] * (x, y, r) = (f, g, h)
      const D = a * (c * n - e * e) - b * (b * n - e * d) + d * (b * e - c * d);
      if (Math.abs(D) < 1e-9) break;
      x += (f * (c * n - e * e) - b * (g * n - e * h) + d * (g * e - c * h)) / D;
      y += (a * (g * n - h * e) - f * (b * n - e * d) + d * (b * h - g * d)) / D;
      r += (a * (c * h - g * e) - b * (b * h - g * d) + f * (b * e - c * d)) / D;
    }
    return { x: x, y: y, r: Math.min(Math.abs(r), 1e4) };
  }

  /** o: { at: fixed middle, bad(x, y): true where the dough does not count } */
  function measure(raw, o) {
    const p = even(raw, 2), c = fit(p, o && o.at), N = 360, dev = new Array(N).fill(-1), signed = new Array(N).fill(0);
    const put = (b, d, s) => { b = ((b % N) + N) % N; if (d > dev[b]) { dev[b] = d; signed[b] = s; } };
    const polar = (q) => [Math.atan2(q[1] - c.y, q[0] - c.x) / TAU * N, Math.hypot(q[0] - c.x, q[1] - c.y) / c.r - 1];
    let last = null;
    p.forEach((q) => {
      const a = polar(q), lost = !!(o && o.bad && o.bad(q[0], q[1])), d = lost ? 1 : Math.min(1, Math.abs(a[1]));
      if (last) {
        let da = a[0] - last[0]; da -= Math.round(da / N) * N;
        const m = Math.min(N, Math.ceil(Math.abs(da)));
        for (let k = 1; k <= m; k++) put(Math.floor(last[0] + da * k / m), lerp(last[2], d, k / m), lerp(last[1], a[1], k / m));
      } else put(Math.floor(a[0]), d, a[1]);
      last = [a[0], a[1], d];
    });
    // the round ends of the dough reach a little further
    const cap = 7 / c.r / TAU * N, ends = p.length > 6 ? [[p[0], p[4]], [p[p.length - 1], p[p.length - 5]]] : [];
    ends.forEach((e) => {
      const a = polar(e[0]), b = polar(e[1]); let da = a[0] - b[0]; da -= Math.round(da / N) * N;
      for (let k = 0; k <= cap; k++) { const i = ((Math.floor(a[0] + Math.sign(da) * k) % N) + N) % N; if (dev[i] < 0) { dev[i] = Math.min(1, Math.abs(a[1])); signed[i] = a[1]; } }
    });
    const missing = dev.map((d) => d < 0);
    let loss = 0, gap = 0;
    dev.forEach((d) => { loss += d < 0 ? 1 : d; if (d < 0) gap++; });
    // what kind of crooked: strength of the 1st to 6th wave around the ring
    const waves = [0];
    for (let k = 1; k <= 6; k++) { let s = 0, t = 0; signed.forEach((v, i) => { s += v * Math.sin(k * i * TAU / N); t += v * Math.cos(k * i * TAU / N); }); waves.push(Math.hypot(s, t) * 2 / N); }
    const first = p.length ? polar(p[0]) : [0, 0], end = p.length ? polar(p[p.length - 1]) : [0, 0];
    const step = Math.min(1, Math.abs(first[1] - end[1]));   // the ends lie beside each other instead of meeting
    return { p: p, x: c.x, y: c.y, r: c.r, round: Math.max(0, 100 - loss * 100 / N - step * 20), gap: gap, waves: waves, step: step, missing: missing };
  }
  function encloses(p, x, y) {
    let k = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) k = !k;
    return k;
  }

  /* ---------- tasks -------------------------------------------------------------------- */

  const TROUBLE = { iz: 'Hamur görünmüyor', kayan: 'Tepsi kayıyor', karanlik: 'Elektrik gitti', donen: 'Tepsi dönüyor', vapur: 'Vapur kalkıyor!' };

  /** All places are measured from the middle of the tray. things: what stands on it; inn: must be inside the ring. */
  function tasks(level, rng) {
    const round = (r, x, y) => ({ x: TX + (x || 0), y: TY + (y || 0), r: r, rot: 0, things: [], rings: 1 });
    const turn = (list) => { const a = rng.range(0, TAU, 0.01), c = Math.cos(a), s = Math.sin(a), f = rng.sign(); return list.map((q) => Object.assign({}, q, { x: (q.x * c - q.y * s) * f, y: q.x * s + q.y * c })); };
    if (level === 2) {
      return rng.shuffle([26, 34, 41, 47, 52]).map((far, i) => {
        const a = rng.range(0, TAU, 0.01), w = rng.range(286, 304, 1), h = rng.range(270, 300, 1);
        return Object.assign(round(0), { w: w, h: h, rot: rng.range(-0.12, 0.12, 0.01), tag: 'Boncuk ortada kalsın', point: [Math.cos(a) * far, Math.sin(a) * far * 0.9] });
      });
    }
    if (level === 3) {
      const set = [
        [{ k: 'cay', x: 42, y: 0, r: 40, inn: true }],
        [{ k: 'cay', x: -45, y: 6, r: 33, inn: true }, { k: 'cay', x: 45, y: -6, r: 33, inn: true }],
        [{ k: 'cay', x: -42, y: 0, r: 38, inn: true }, { k: 'seker', x: 86, y: 12, r: 34 }],
        [{ k: 'demlik', x: -30, y: 0, r: 66, inn: true }, { k: 'zeytin', x: 107, y: 20, r: 24 }],
        [{ k: 'cay', x: -66, y: -22, r: 30, inn: true }, { k: 'cay', x: 2, y: -40, r: 30, inn: true }, { k: 'seker', x: 52, y: 82, r: 34 }]
      ];
      return [set[0]].concat(rng.shuffle(set.slice(1))).map((l) => Object.assign(round(152), { things: turn(l), tag: l.some((q) => q.k === 'seker') ? 'Şeker dışarıda kalsın' : l.some((q) => q.k === 'zeytin') ? 'Zeytin dışarıda kalsın' : l.length > 1 ? 'İkisini de içine al' : 'Bardağı içine al' }));
    }
    if (level === 4) return [2, 2, 3].map((n) => Object.assign(round(152), { rings: n, tag: 'Önce büyük halka' }));
    if (level === 5) {
      return ['iz'].concat(rng.shuffle(['kayan', 'karanlik', 'donen', 'vapur'])).map((k) =>
        Object.assign(round(k === 'kayan' ? 126 : 148), { trouble: k, tag: TROUBLE[k], dir: rng.sign(), turn: rng.sign() * 0.55, mark: k === 'donen' }));
    }
    return [150, 112].concat(rng.shuffle([132, 96, 84])).map((r) => round(r, (150 - r) * rng.range(-0.55, 0.55, 0.01), (150 - r) * rng.range(-0.5, 0.5, 0.01)));
  }

  // Per cent of the ring that are not where they should be.
  const POINTS = [[0, 1000], [0.5, 962], [1.3, 885], [2, 822], [3, 733], [4.5, 612], [6, 503], [9, 315], [13, 150], [20, 45], [35, 0]];
  const KIND = [1, 0.7, 0.85, 0.72, 0.7];

  const SAY = {
    perfect: ['Pergel mi yuttun?', 'Tam simit!', 'Fırıncı ağladı!', 'Çeyizlik simit!'],
    good: ['Satılır bu', 'Eline sağlık', 'Sıcak sıcak!', 'Gevrek olmuş'],
    egg: ['Yumurta gibi', 'Basık olmuş', 'Üstüne mi oturdun?'],
    three: ['Üçgen börek mi?', 'Köşesi var bunun'],
    four: ['Kare simit olmaz', 'Yastık gibi olmuş'],
    shaky: ['Patates olmuş', 'Elin mi titredi?', 'Dalgalı deniz gibi'],
    open: ['Ağzı açık kalmış', 'Uçları küs', 'Bu at nalı'],
    snail: ['Salyangoz oldu', 'Uçlar buluşamadı'],
    half: ['Bu daha ip', 'Yarım simit mi bu?', 'Turu bitirmedin'],
    side: ['Ortayı kaçırdın', 'Bir yana kaymış'],
    burnt: ['Kenarı yandı', 'Tepsiden taştı'],
    small: ['Boncuk kadar', 'Bu yüzük olmuş'],
    none: ['Hamur kurudu', 'Fırın soğudu']
  };
  // What happened to the things on the tray: touched, left outside, taken inside.
  const THING = {
    cay: { spill: 'Çayı döktün!', left: 'Bardak dışarıda kaldı' }, demlik: { spill: 'Demliğe çarptın!', left: 'Demlik dışarıda kaldı' },
    seker: { spill: 'Şekeri devirdin!', into: 'Şekeri de kattın' }, zeytin: { spill: 'Zeytine çarptın!', into: 'Zeytini de kattın' }
  };
  const GULL = { eat: ['Bana olur', 'Afiyetle!', 'Hatalıysa bana ver'], no: ['Bunu ben bile yemem', 'Yok, teşekkürler'], sad: ['Bana düşmedi', 'Ah, yine olmadı'] };

  /* ---------- pictures ------------------------------------------------------------------- */

  const path = (c, p, from, to) => { c.beginPath(); for (let i = from; i < to; i++) if (i > from) c.lineTo(p[i][0], p[i][1]); else c.moveTo(p[i][0], p[i][1]); };

  /** The ring as it was drawn. baked 0..1: how far the oven has come round. */
  function dough(c, ring, w, baked, sesame) {
    const p = ring.p, n = p.length, k = Math.max(2, Math.round(n * baked));
    c.lineCap = c.lineJoin = 'round';
    if (baked < 1) {
      path(c, p, 0, n); c.strokeStyle = DOUGH_DARK; c.lineWidth = w; c.stroke();
      c.save(); c.translate(-1.4, -1.6); path(c, p, 0, n); c.strokeStyle = DOUGH; c.lineWidth = w * 0.8; c.stroke(); c.restore();
    }
    if (baked <= 0) return;
    const W2 = w * 1.22;
    path(c, p, 0, k); c.strokeStyle = C.simitDark; c.lineWidth = W2; c.stroke();
    c.save(); c.translate(-1.6, -2); path(c, p, 0, k); c.strokeStyle = C.simit; c.lineWidth = W2 * 0.84; c.stroke(); c.restore();
    // the twist
    c.strokeStyle = '#e39a4a'; c.lineWidth = W2 * 0.2; c.beginPath();
    const every = Math.max(4, Math.round(W2 * 0.62 / 2));
    for (let i = every; i < k - every; i += every) {
      const a = p[Math.max(0, i - 3)], b = p[Math.min(n - 1, i + 3)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, h = W2 * 0.31, s = W2 * 0.27;
      c.moveTo(p[i][0] - ty * h - tx * s, p[i][1] + tx * h - ty * s); c.quadraticCurveTo(p[i][0] - tx * 2, p[i][1] - ty * 2, p[i][0] + ty * h + tx * s, p[i][1] - tx * h + ty * s);
    }
    c.stroke();
    if (!sesame) return;
    c.fillStyle = C.sesame; c.beginPath();
    for (const s of sesame) {
      const i = Math.floor(s[0] * n); if (i >= k) continue;
      const a = p[Math.max(0, i - 2)], b = p[Math.min(n - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = p[i][0] - (b[1] - a[1]) / l * s[1] * W2 * 0.4, y = p[i][1] + (b[0] - a[0]) / l * s[1] * W2 * 0.4;
      c.moveTo(x, y); c.ellipse(x, y, 3.7, 1.9, s[2], 0, TAU);
    }
    c.fill();
  }
  const seeds = (n) => { const r = M.rng('susam' + n), out = []; for (let i = 0; i < n; i++) out.push([r(), r() * 2 - 1, r() * 3]); return out; };
  const SEEDS = seeds(74);

  function tray(c, k, t) {
    const at = (dx, dy) => { c.save(); c.translate(dx, dy); };
    c.save(); c.translate(k.x, k.y); c.rotate(k.rot);
    if (k.r) {
      at(9, 11); art.disc(c, 0, 0, k.r + 3, C.shadow); c.restore();
      art.disc(c, 0, 0, k.r + 3, '#93a3ab'); art.disc(c, -1.5, -1.5, k.r + 1, C.steel); art.disc(c, 0, 0, k.r - 5, '#38162a'); art.disc(c, 1.5, 2, k.r - 7, TRAY);
    } else {
      const w = k.w, h = k.h;
      at(9, 11); art.box(c, -w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 24, C.shadow); c.restore();
      art.box(c, -w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 24, '#93a3ab'); art.box(c, -w / 2 - 3, -h / 2 - 3, w + 3, h + 3, 23, C.steel);
      art.box(c, -w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 17, '#38162a'); art.box(c, -w / 2 + 7, -h / 2 + 8, w - 12, h - 13, 15, TRAY);
    }
    // a little flour, never round, never in the middle
    c.fillStyle = '#6b3b54'; const s = (k.r || k.w / 2) / 150;
    [[-88, -52, 5], [-74, -66, 3], [92, 44, 4], [70, 84, 6], [84, 74, 3], [-52, 96, 4], [-66, 86, 2.5], [60, -92, 4], [48, -104, 2.5], [-102, 24, 3]].forEach((d) => { c.beginPath(); c.arc(d[0] * s, d[1] * s, d[2], 0, TAU); c.fill(); });
    if (k.mark) { art.poly(c, [[k.r - 6, -13], [k.r + 9, 0], [k.r - 6, 13]], C.red); art.box(c, -k.r - 8, -9, 14, 18, 3, C.yellow); }
    c.restore();
  }

  function bead(c, x, y, s) {
    art.disc(c, x + 2, y + 3, 15 * s, 'rgba(0,0,0,.3)');
    art.disc(c, x, y, 15 * s, '#1557c0'); art.disc(c, x, y, 10 * s, C.paper); art.disc(c, x, y, 6.4 * s, C.sky); art.disc(c, x, y, 3 * s, C.ink);
  }

  /** Something on the tray seen from above. hit 0..1: it was touched. */
  function thing(c, q, hit, t) {
    const r = q.r, wob = hit > 0 ? Math.sin(t * 40) * 3 * hit : 0;
    c.save(); c.translate(q.x + wob, q.y);
    if (hit > 0 && q.k !== 'zeytin') {                      // spilt
      c.fillStyle = q.k === 'seker' ? C.paper : C.tea; c.beginPath();
      for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + 0.3, d = r * (0.9 + (i * 5 % 4) * 0.13) * Math.min(1, 0.6 + hit); c.moveTo(Math.cos(a) * d + 9, Math.sin(a) * d); c.arc(Math.cos(a) * d, Math.sin(a) * d, 5 + (i * 7 % 4) * 2.4, 0, TAU); }
      c.fill();
    }
    art.disc(c, 5, 6, r, 'rgba(0,0,0,.3)');
    if (q.k === 'cay') {
      art.disc(c, 0, 0, r, C.paper); c.fillStyle = C.red;
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12; c.beginPath(); c.arc(Math.cos(a) * r * 0.87, Math.sin(a) * r * 0.87, r * 0.062, 0, TAU); c.fill(); }
      art.disc(c, 2, 2, r * 0.68, '#e3d6e0'); art.disc(c, 0, 0, r * 0.62, '#d9f1f0'); art.disc(c, 0, 0, r * 0.54, C.tea); art.oval(c, -r * 0.16, -r * 0.18, r * 0.2, r * 0.1, '#f08a55', -0.7);
      c.save(); c.rotate(0.7); art.box(c, r * 0.5, -3, r * 0.62, 6, 3, C.steel); art.oval(c, r * 0.62, 0, r * 0.15, r * 0.1, C.steel); c.restore();
    } else if (q.k === 'seker') {
      art.disc(c, 0, 0, r, '#0c8a85'); art.disc(c, -1.5, -1.5, r * 0.94, C.teal); art.disc(c, 0, 0, r * 0.74, '#07615d');
      [[-9, -8, 0.3], [9, -6, -0.4], [-2, 9, 0.9], [11, 10, 0.1], [-13, 6, 1.2]].forEach((s) => { c.save(); c.translate(s[0] * r / 34, s[1] * r / 34); c.rotate(s[2]); art.box(c, -7, -7, 14, 14, 2.5, C.paper); c.fillStyle = '#d9cfe0'; c.fillRect(3, -5, 4, 11); c.restore(); });
    } else if (q.k === 'demlik') {
      c.save(); c.rotate(-0.6);
      art.poly(c, [[r * 0.7, -13], [r * 1.02, -7], [r * 1.02, 7], [r * 0.7, 13]], '#ab1c24'); c.strokeStyle = C.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * 0.7, -16); c.quadraticCurveTo(-r * 1.02, 0, -r * 0.7, 16); c.stroke(); c.restore();
      art.disc(c, 0, 0, r * 0.88, '#ab1c24'); art.disc(c, -3, -3, r * 0.82, C.red); art.disc(c, 0, 0, r * 0.5, '#ab1c24'); art.disc(c, -1.5, -1.5, r * 0.47, C.red); art.disc(c, 1, 2, r * 0.15, 'rgba(0,0,0,.3)'); art.disc(c, 0, 0, r * 0.14, C.ink);
      art.oval(c, -r * 0.48, -r * 0.46, r * 0.17, r * 0.08, '#ff8a84', -0.78);
    } else {
      art.disc(c, 0, 0, r, C.paper); art.disc(c, 0, 0, r * 0.84, '#f1e3c4');
      [[-6, -5], [7, -4], [0, 7]].forEach((o) => { art.oval(c, o[0], o[1], 7, 5.4, '#33213a', o[0]); art.oval(c, o[0] - 2, o[1] - 2, 2, 1.3, '#8a7391'); });
    }
    c.restore();
  }

  /** The gull on her post, looking to the left. x, y = feet, h = height.
      o: { t, look, lookY, open 0..1, wing 0..1, mood: 'calm' | 'angry' | 'happy' } */
  function gull(c, x, y, h, o) {
    c.save(); c.translate(x, y); c.scale(h / 100, h / 100);
    const flap = o.wing ? Math.sin(o.t * 26) * 26 * o.wing : 0, bob = M.calm ? 0 : Math.sin(o.t * 2.2) * 1.4, nod = (o.look || 0) * 3;
    c.strokeStyle = C.orange; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-3, -22); c.lineTo(-5, -1); c.moveTo(11, -21); c.lineTo(11, -1); c.moveTo(-14, 0); c.lineTo(3, 0); c.moveTo(3, 0); c.lineTo(20, 0); c.stroke();
    c.translate(0, bob);
    art.poly(c, [[24, -44], [62, -26], [56, -17], [22, -26]], C.ink);
    if (o.wing) art.poly(c, [[-4, -44], [34, -70 - flap * 1.7], [58, -62 - flap * 2.2], [30, -36]], '#8fa2ad');
    art.solid(c, (p) => { p.moveTo(-26, -66); p.bezierCurveTo(-42, -34, -22, -14, 6, -16); p.bezierCurveTo(28, -18, 42, -28, 44, -36); p.bezierCurveTo(26, -46, 14, -50, 2, -72); p.closePath(); }, C.paper, '#d3dce6', -5, -5);
    if (!o.wing) art.solid(c, (p) => { p.moveTo(-8, -50); p.bezierCurveTo(8, -60, 30, -48, 58, -27); p.bezierCurveTo(34, -22, 2, -18, -8, -50); }, '#a9bac6', '#8397a3', -4, -4);
    else art.solid(c, (p) => { p.moveTo(-14, -48); p.lineTo(12, -84 - flap * 1.4); p.lineTo(40, -88 - flap * 2); p.quadraticCurveTo(30, -46, 14, -30); p.closePath(); }, '#a9bac6', '#8397a3', -4, 0);
    // head
    c.translate(-13 + nod, -78 + (o.lookY || 0) * 2);
    const m = (o.open || 0) * 0.5;
    c.save(); c.translate(-13, 3); c.rotate(-m * 0.5); art.poly(c, [[0, 0], [-27, 3], [-22, 6], [0, 9]], '#e08e00'); c.rotate(m * 1.3); art.poly(c, [[2, -6], [-24, -4], [-31, 5], [-24, 3.4], [2, 3]], C.yellow); art.disc(c, -23, 0, 1.8, C.red); c.restore();
    art.solid(c, (p) => { p.ellipse(0, 0, 18, 16.5, 0, 0, TAU); }, C.paper, '#d3dce6', -4, -3);
    if (o.mood === 'happy') { c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(-5, -1, 4.6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else {
      art.disc(c, -5, -3, 6.4, C.yellow); art.disc(c, -5 + (o.look || 0) * 2, -3 + (o.lookY || 0) * 2, 3.5, C.ink);
      c.strokeStyle = C.ink; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); const a = o.mood === 'angry' ? 4 : 0.6; c.moveTo(-14, -7 + a); c.lineTo(3, -11 - a * 0.4); c.stroke();
    }
    c.restore();
  }

  function ferry(c, x, y, k, t) {
    c.save(); c.translate(x, y); c.scale(k, k); if (!M.calm) c.rotate(Math.sin(t * 1.3) * 0.012);
    art.solid(c, (p) => { p.moveTo(-74, -18); p.lineTo(80, -18); p.lineTo(66, 6); p.lineTo(-64, 6); p.closePath(); }, C.ink, '#170812', -8, 0);
    c.fillStyle = C.paper; c.fillRect(-70, -23, 146, 6);
    art.solid(c, (p) => { p.rect(-58, -40, 118, 18); }, C.paper, '#dfe6ec', -8, 0); art.solid(c, (p) => { p.rect(-44, -56, 82, 17); }, C.paper, '#dfe6ec', -8, 0);
    c.fillStyle = '#176fa8'; for (let i = 0; i < 9; i++) c.fillRect(-52 + i * 12, -35, 7, 8); for (let i = 0; i < 6; i++) c.fillRect(-38 + i * 12, -51, 7, 7);
    art.solid(c, (p) => { p.moveTo(-10, -56); p.lineTo(-6, -84); p.lineTo(14, -84); p.lineTo(16, -56); p.closePath(); }, C.yellow, '#d08a12', -6, 0); c.fillStyle = C.ink; c.fillRect(-7, -84, 22, 7);
    c.restore();
  }

  /** Simits on a stick, seen from the side. */
  function stick(c, x, y, n, drop, deep) {
    c.fillStyle = '#5c2d17'; c.fillRect(x - 17, y, 38, deep); c.fillStyle = '#8a4a25'; c.fillRect(x - 17, y, 27, deep);
    art.box(c, x - 33, y - 9, 70, 13, 4, '#7d3f1c'); art.box(c, x - 36, y - 12, 70, 13, 4, C.wood);
    c.fillStyle = '#7d3f1c'; c.fillRect(x - 3.5, y - 118, 8, 110); c.fillStyle = C.wood; c.fillRect(x - 3.5, y - 118, 5, 110); art.disc(c, x, y - 119, 6, C.red);
    for (let i = 0; i < n; i++) {
      const yy = y - 21 - i * 13.4 - (i === n - 1 ? (drop || 0) * 60 : 0), w = 28 + (i * 7 % 3), xx = x + ((i * 5) % 3 - 1) * 1.6;
      art.box(c, xx - w, yy - 8, w * 2, 16, 8, C.simitDark); art.box(c, xx - w, yy - 8.5, w * 2 - 3, 13.4, 6.7, C.simit);
      c.fillStyle = C.sesame; for (let k = 0; k < 7; k++) { c.beginPath(); c.ellipse(xx - w + 8 + k * (w * 2 - 14) / 6.4, yy - 3 + (k * 3 % 4) - 2, 2.8, 1.5, k, 0, TAU); c.fill(); }
    }
  }

  const SEA = '#0f8f9e';
  function harbour(c, v, t, leave) {
    const w = v.x1 - v.x0 + 24, x0 = v.x0 - 12, sea = 398, k = M.calm ? 0 : t;
    c.fillStyle = C.sky; c.fillRect(x0, v.y0 - 12, w, v.y1 - v.y0 + 24);
    art.disc(c, v.x1 > 500 ? 440 : 318, v.y1 > 520 ? -40 : 40, 38, C.yellow);
    for (let i = 0; i < 4; i++) art.cloud(c, x0 - 60 + ((i * 0.31 + 0.12 + k * 0.006) % 1) * (w + 120), (v.y1 > 520 ? -44 : 40) + (i % 2) * 56 - (i === 2 ? 26 : 0), 84 + (i % 3) * 20, '#ffffff');
    // the other shore
    const far = art.mix(C.sky, C.ink, 0.17);
    c.fillStyle = far; c.beginPath(); c.moveTo(x0, sea); c.lineTo(x0, sea - 40);
    const r = M.rng('kıyı'); for (let x = x0; x < x0 + w; x += 26) { const h = 22 + r() * 34; c.lineTo(x, sea - h); c.lineTo(x + 24, sea - h); }
    c.lineTo(x0 + w, sea); c.fill();
    if (v.x1 > 500) {                                        // a tower on its rock
      const x = 520; art.oval(c, x, sea, 54, 12, art.dark(C.bottle, 0.1)); c.fillStyle = C.paper; c.fillRect(x - 34, sea - 40, 68, 36); c.fillRect(x - 14, sea - 104, 28, 70); c.fillStyle = '#dfe6ec'; c.fillRect(x + 4, sea - 104, 10, 70); c.fillRect(x + 22, sea - 40, 12, 36);
      art.poly(c, [[x - 19, sea - 104], [x + 19, sea - 104], [x, sea - 142]], C.red); c.fillStyle = '#176fa8'; c.fillRect(x - 5, sea - 88, 9, 16); [-26, -8, 10].forEach((d) => c.fillRect(x + d, sea - 28, 8, 12));
    }
    c.fillStyle = SEA; c.fillRect(x0, sea, w, v.y1 - sea + 12);
    const fx = 146 + Math.sin(k * 0.12) * 16;
    ferry(c, fx + (leave || 0) * 520, sea + 9, 0.92, t);
    if (leave > 0) for (let i = 0; i < 4; i++) art.disc(c, fx + leave * 520 + 4 - i * 17 * (0.4 + leave), sea - 74 - i * 9, 8 + i * 4, C.paper);
    c.fillStyle = art.light(SEA, 0.22);
    for (let j = 0; j < 6; j++) for (let i = 0; i * 74 < w + 80; i++) { const y = sea + 17 + j * 17, x = x0 - 60 + i * 74 + (j % 2) * 37 + Math.sin(k * 0.9 + j) * 9; if (y > v.y1 + 8) break; art.box(c, x, y, 30 - j % 3 * 5, 4, 2, c.fillStyle); }
    if (v.y1 > 540) {                                        // tall screens: the quay with its tyres
      const q = v.y1 - 58; c.fillStyle = '#6b4a3a'; c.fillRect(x0, q, w, 80); c.fillStyle = '#e9d9c6'; c.fillRect(x0, q - 9, w, 15); c.fillStyle = C.shadow; c.fillRect(x0, q + 6, w, 5);
      for (let x = Math.floor(x0 / 92) * 92 + 40; x < x0 + w; x += 92) { c.strokeStyle = C.ink; c.lineWidth = 10; c.beginPath(); c.arc(x, q + 34, 15, 0, TAU); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(x, q + 4); c.lineTo(x, q + 14); c.stroke(); }
    }
    if (v.x0 < -170) {                                       // wide screens: the quay on the left, for the cart
      const w0 = -88 - x0; c.fillStyle = '#6b4a3a'; c.fillRect(x0, 452, w0, v.y1 - 440); c.fillStyle = '#e9d9c6'; c.fillRect(x0, 444, w0 + 5, 14); c.fillStyle = C.shadow; c.fillRect(x0, 458, w0, 4);
    }
    if (v.x0 < -170) cart(c, Math.max(v.x0 + 118, -190), 452, t);
    if (v.y0 > -60 && v.x1 > 480) { art.bunting(c, v.x0 - 10, v.y0 + 8, 30, v.y0 + 22, { t: t, sag: 20 }); art.bunting(c, 330, v.y0 + 22, v.x1 + 10, v.y0 + 8, { t: t + 1, sag: 20 }); } else if (v.y0 < -100) art.bunting(c, v.x0 - 10, v.y0 + 62, v.x1 + 10, v.y0 + 62, { t: t, sag: 15, n: 13 });
  }
  /** The red cart with the glass box. */
  function cart(c, x, y, t) {
    c.fillStyle = C.ink; c.fillRect(x - 3, y - 232, 6, 120);
    c.save(); c.translate(x, y - 232); const n = 6, a = 92;
    for (let i = 0; i < n; i++) art.poly(c, [[0, -44], [-a + i * a * 2 / n, 0], [-a + (i + 1) * a * 2 / n, 0]], i % 2 ? C.paper : C.red);
    for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#e4d8e2' : '#b51f22'; c.beginPath(); c.arc(-a + (i + 0.5) * a * 2 / n, 0, a / n, 0, Math.PI); c.fill(); } c.restore();
    art.box(c, x - 78, y - 128, 156, 70, 4, '#d9f1f0'); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x - 70, y - 122, 10, 58);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) art.simit(c, x - 50 + i * 25 + j * 8, y - 76 - j * 24, 15);
    art.solid(c, (p) => { p.rect(x - 84, y - 62, 168, 46); }, C.red, '#a81820', -10, 0); art.text(c, 'Taze simit', x, y - 39, { size: 27, color: C.yellow, max: 150 });
    [-52, 52].forEach((d) => { art.disc(c, x + d, y - 2, 21, C.ink); art.disc(c, x + d, y - 2, 13, C.yellow); art.disc(c, x + d, y - 2, 4, C.ink); });
  }

  const ICON = []; for (let i = 0; i <= 156; i++) { const a = i / 156 * TAU - 2.2, r = 104 + 3 * Math.sin(a * 2) + 2 * Math.sin(a * 3); ICON.push([Math.cos(a) * r, Math.sin(a) * r]); }
  function icon(c, t) {
    const T = t ? t % 2.7 : 2, k = ease.inOut(part(T, 0.25, 1.35)), n = Math.max(2, Math.round(ICON.length * k)), bake = part(T, 1.45, 1.95), last = ICON[Math.min(ICON.length, n) - 1];
    c.save(); c.translate(-3, -3); c.scale(0.31, 0.31);
    tray(c, { x: 0, y: 0, r: 146, rot: 0 }, 0);
    dough(c, { p: ICON.slice(0, n) }, 40, bake, bake >= 1 ? SEEDS : SEEDS.filter((s) => s[0] < bake));
    c.restore();
    art.hand(c, last[0] * 0.31 - 3 + (T > 1.4 ? 3 : 0), last[1] * 0.31 - 3 + (T > 1.4 ? 5 : 0), 21, T > 0.15 && T < 1.4 ? 1 : 0);
  }

  /* ---------- the game ------------------------------------------------------------------------ */

  M.game({
    id: 'simit', name: 'Simit çevir', hint: 'Tek çizgide yuvarlak çiz', skill: 'Sabit el', color: C.sky, space: false,
    levels: ['Tepsinin içinde', 'Boncuk tam ortada kalsın', 'Bardağa değme', 'Halka içinde halka', 'Aksilik üstüne aksilik'],
    lines: {
      low: ['Martılar bayram etti.', 'Bu simitle tespih yapılır, o da zor.', 'Fırıncı sana su taşıma işini verdi.'],
      mid: ['Şekli değişik ama tadı simit.', 'Çırak önlüğünü bugün taktın.', 'Bir tur daha dön, elin açılır.'],
      good: ['Vapurda bunu kapışırlar.', 'Bilek sağlam, uçlar biraz küs.', 'Martı seni takibe aldı.'],
      high: ['Fırıncı tarifi sana sormaya geliyor.', 'Bu simit vitrine konur.'],
      top: ['Pergel seni görünce emekli oldu.', 'Bu bilekle mühür de basılır, muhtar.']
    },
    outro: 0.3,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view, rnd = Math.random;
      const list = tasks(level, rng), count = list.reduce((a, k) => a + k.rings, 0);
      const words = {}; Object.keys(SAY).forEach((k) => { words[k] = rng.shuffle(SAY[k]); });
      const gulls = {}; Object.keys(GULL).forEach((k) => { gulls[k] = rng.shuffle(GULL[k]); });
      const time = level === 4 ? 4.6 : 6.4;                  // seconds for one ring
      const marks = [], rounds = [], hum = audio.loop('pour');
      let i = 0, task, phase = 'in', pt = 0, clock = 0, born = 0, total = 0, done = false, wait = 0;
      let raw = null, startT = 0, length = 0, turned = 0, ticks = 0, dir = 0, speed = 0, rings = [], last = null;
      let hits = [], good = 0, sold = 0, soldT = 9, fate = '', say = null, open = 0, finger = null, warned = false, leave = 0;

      /** The tray at a moment of the game, exact also between two steps. */
      function pose(when) {
        const s = when - born, q = { x: task.x, y: task.y, rot: task.rot, r: task.r, w: task.w, h: task.h, mark: task.mark };
        if (task.trouble === 'kayan') { q.x += Math.sin(s * 1.25) * 34 * task.dir; q.y += Math.sin(s * 1.9) * 13; }
        if (task.trouble === 'donen') q.rot += s * task.turn;
        return q;
      }
      function onTray(x, y, when) { const k = pose(when), c = Math.cos(k.rot), s = Math.sin(k.rot), dx = x - k.x, dy = y - k.y; return [dx * c + dy * s, dy * c - dx * s]; }
      function inWorld(q, when) { const k = pose(when), c = Math.cos(k.rot), s = Math.sin(k.rot); return [k.x + q[0] * c - q[1] * s, k.y + q[0] * s + q[1] * c]; }
      const outside = (x, y) => (task.r ? Math.hypot(x, y) > task.r - RIM : Math.abs(x) > task.w / 2 - RIM || Math.abs(y) > task.h / 2 - RIM);
      const touched = (x, y) => task.things.find((q) => Math.hypot(x - q.x, y - q.y) < q.r + W * 0.38);

      function serve() {
        task = list[i]; phase = 'in'; pt = 0; born = clock; rings = []; raw = null; last = null; wait = 0; hits = task.things.map(() => 0); fate = ''; warned = false; leave = 0;
        audio.whoosh();
        if (task.trouble === 'vapur') { audio.horn(0.42); }
      }
      const limit = () => (task.trouble === 'vapur' ? 1.25 : STROKE);

      function begin(p) {
        raw = [onTray(p.x, p.y, p.t)]; startT = p.t; length = 0; turned = 0; ticks = 0; dir = 0; finger = { x: p.x, y: p.y };
        audio.pop(); haptics.tap();
        fx.burst(p.x, p.y, { n: 9, colors: [C.paper, DOUGH], size: 4, speed: 110, gravity: 120, life: 0.5 });
      }
      function add(x, y, when) {
        const q = onTray(x, y, when), a = raw[raw.length - 1], d = Math.hypot(q[0] - a[0], q[1] - a[1]);
        if (d < 1.2) return;
        raw.push(q); length += d; speed = Math.min(1, speed + d / 90);
        // for the ear only: how far around we are, from the turning of the stroke
        if (raw.length > 4) {
          const b = raw[raw.length - 4], w = Math.atan2(q[1] - b[1], q[0] - b[0]);
          if (raw.length > 5) { let dw = w - dir; dw -= Math.round(dw / TAU) * TAU; turned += dw; }
          dir = w;
          const n = Math.floor(Math.abs(turned) / (TAU / 10));
          if (n > ticks && ticks < 11) { ticks++; audio.tone(330 * Math.pow(2, ticks / 10), { dur: 0.07, type: 'triangle', gain: 0.18 }); }
        }
        task.things.forEach((t, k) => {
          if (Math.hypot(q[0] - t.x, q[1] - t.y) < t.r + W * 0.38 && !hits[k]) {
            hits[k] = 1; const w = inWorld([t.x, t.y], when);
            audio.clink(0.8); audio.crack(); haptics.bad(); fx.shake(0.3);
            fx.burst(w[0], w[1], { n: 12, shape: 'drop', colors: [t.k === 'seker' ? C.paper : t.k === 'zeytin' ? '#33213a' : C.tea], speed: 210, size: 5 });
          }
        });
        if (rnd() < 0.25) fx.burst(x, y, { n: 1, colors: [C.paper], size: 2.6, speed: 60, gravity: 60, life: 0.5 });
      }

      /** The finger is up, or the dough is dry. */
      function finish(when) {
        const stroke = raw; raw = null; hum.set(0, 0); finger = null;
        if (length < 70) { fx.pop('Bir tur at', clamp(TX, 60, 300), 205, { size: 30 }); return; }
        const first = rings.find((q) => q.key !== 'half'), at = task.point || (first ? [first.x, first.y] : null);
        const m = measure(stroke, { at: at, bad: (x, y) => outside(x, y) || !!touched(x, y) });
        let key = '', loss = 100 - m.round;
        const burnt = m.p.some((q) => outside(q[0], q[1])), at_ = m.p.find((q) => touched(q[0], q[1])), hit = at_ && touched(at_[0], at_[1]);
        let who = hit;
        const least = first ? 34 : task.r ? Math.max(46, task.r * 0.5) : 62;
        if (m.r > 900 || m.gap > 100) key = 'half';
        else {
          const out = task.things.find((q) => q.inn && !encloses(m.p, q.x, q.y)), into = task.things.find((q) => !q.inn && encloses(m.p, q.x, q.y));
          who = out || into || hit;
          const cramped = first && rings.some((q) => Math.abs(q.r - m.r) < W * 0.8);
          if (out) { loss += 25; key = 'left'; } else if (into) { loss += 25; key = 'into'; } else if (hit) key = 'spill'; else if (burnt && loss > 3) key = 'burnt';
          if (cramped) { loss += 12; key = key || 'side'; }
          if (m.r < least) { loss += (least - m.r) / least * 45; key = key || 'small'; }
        }
        loss = Math.min(100, loss);
        const e = loss * KIND[level - 1];
        if (!key) key = e <= 1.5 ? 'perfect' : e <= 3.6 ? 'good' : m.gap > 13 ? 'open' : m.step > 0.11 ? 'snail' : m.waves[1] > 0.035 && m.waves[1] > m.waves[2] ? 'side' : m.waves[2] >= Math.max(m.waves[3], m.waves[4]) ? 'egg' : m.waves[3] >= m.waves[4] ? 'three' : m.waves[4] > m.waves[5] ? 'four' : 'shaky';
        const pts = M.curve(e, POINTS), q = pts / 1000, round = 100 - loss;
        total += pts; rounds.push(round); marks.push({ q: q, label: fmt.num(round, 1) });
        last = Object.assign(m, { q: q, shown: round, key: key });
        const own = who && THING[who.k][key], l = own ? [own] : words[key];
        last.title = l[marks.length % l.length];
        rings.push(last);
        const more = rings.length < task.rings;
        phase = more ? 'between' : 'done'; pt = 0; wait = 0;
        audio.thud(0.8); audio.clink(m.gap ? 0.6 : 1.1);
        if (more) {
          fx.verdict({ title: last.title, detail: fmt.pct(round) + ' yuvarlak', q: q, life: 0.8 }); audio.verdict(q);
        }
      }

      function verdict() {
        const q = last.q;
        fx.verdict({ title: last.title, detail: fmt.pct(last.shown) + ' yuvarlak', q: q, life: 1.1 });
        audio.verdict(q);
        const w = inWorld([last.x, last.y], clock);
        if (last.key === 'perfect') { haptics.good(); fx.burst(w[0], w[1], { n: 30, shape: 'strip', colors: [C.yellow, C.paper, C.red, C.sesame], speed: 330 }); fx.ring(w[0], w[1], { r: last.r + 60, color: C.yellow }); } else if (q < 0.3) haptics.bad(); else haptics.tap();
        const mean = rings.reduce((a, r) => a + r.q, 0) / rings.length;
        fate = mean >= 0.42 ? 'sold' : mean >= 0.08 ? 'eaten' : 'refused';
      }
      function late() {
        const n = task.rings - rings.length;
        for (let k = 0; k < n; k++) { marks.push({ q: 0, label: 'Yok' }); rounds.push(0); }
        phase = 'late'; pt = 0; fate = '';
        fx.verdict({ title: words.none[marks.length % 2], detail: 'simit çıkmadı', q: 0 }); audio.verdict(0); haptics.bad();
      }

      serve();

      return {
        get done() { return done; },
        get score() { return total / count; },
        get measure() { return 'Ortalama ' + fmt.pct(rounds.length ? rounds.reduce((a, b) => a + b, 0) / rounds.length : 0) + ' yuvarlak'; },
        steps: { total: count, marks: marks },

        down(p) {
          if (phase === 'between' && pt > 0.1) { phase = 'aim'; pt = 0; wait = 0; }        // no waiting for the picture
          if (phase === 'aim' || (phase === 'in' && pt > 0.2)) begin(p);
        },
        move(p) { if (raw) { finger.x = p.x; finger.y = p.y; if (p.t - startT <= limit()) add(p.x, p.y, p.t); } },
        up(p) {
          if (!raw) return;
          if (p.t - startT <= limit()) add(p.x, p.y, p.t);
          if (p.cancel && length < 160) { raw = null; hum.set(0, 0); finger = null; return; }
          finish(p.t);
        },

        update(dt) {
          clock += dt; pt += dt; soldT += dt;
          if (say && (say.age += dt) > 1.7) say = null;
          speed *= Math.exp(-7 * dt);
          hum.set(raw ? speed * 0.6 : 0, 0.15 + 0.1 * ticks);
          for (let k = 0; k < hits.length; k++) if (hits[k] > 0.4) hits[k] = Math.max(0.4, hits[k] - dt * 1.4);
          if (task.trouble === 'vapur' && phase !== 'in') leave = Math.min(1, leave + dt * (raw ? 0.42 : 0.07));
          if (phase === 'in' && pt >= 0.38) { phase = 'aim'; pt = 0; audio.thud(0.4); }
          else if (phase === 'aim') {
            wait += dt;
            if (task.trouble === 'karanlik' && !warned && wait > 0.7) { warned = true; audio.tick(false); audio.tone(120, { to: 40, dur: 0.4, type: 'sawtooth', gain: 0.1 }); }
            if (raw && (clock - startT >= limit() || wait >= time)) { finish(clock); }
            if (phase === 'aim' && !raw && wait >= time) late();
          } else if (phase === 'between' && pt >= 0.42) { phase = 'aim'; pt = 0; wait = 0; }
          else if (phase === 'done') {
            if (pt >= T_BAKE && pt - dt < T_BAKE) audio.noise({ freq: 2400, to: 5200, dur: 0.4, gain: 0.2, q: 0.7, attack: 0.1 });
            if (pt >= T_WORD && pt - dt < T_WORD) verdict();
            if (pt >= T_FLY && pt - dt < T_FLY) audio.whoosh();
            if (fate === 'eaten' && pt > T_FLY) open = Math.min(1, open + dt * 9);
            if (pt >= T_END) {
              if (fate === 'sold') { sold++; soldT = 0; audio.thud(0.7); if (last.q > 0.9) tell('sad'); }
              if (fate === 'eaten') { audio.crack(); tell('eat'); fx.burst(292, 392, { n: 9, colors: [C.simit, C.sesame], shape: 'square', size: 4, speed: 150 }); }
              if (fate === 'refused') { audio.plip(0.1); audio.noise({ freq: 700, to: 300, dur: 0.25, gain: 0.25, type: 'lowpass' }); tell('no'); fx.burst(236, 446, { n: 14, colors: [C.paper, '#8fe0e8'], shape: 'drop', size: 5, speed: 190, spread: 1.6 }); }
              next();
            }
          } else if (phase === 'late' && pt >= 0.95) next();
          if (phase !== 'done') open = Math.max(0, open - dt * 6);
        },

        /** What a player can see; for the bots of the tests. */
        probe() {
          return { phase: phase, ready: phase === 'aim' && !raw, index: marks.length, wait: wait, trouble: task.trouble, tray: task, point: task.point, first: rings.find((q) => q.key !== 'half') || null, ring: rings.length, things: task.things, limit: limit(), inWorld: inWorld, measure: measure };
        },

        /** The first game of all: a hand goes round once. */
        ghost(c, t) {
          if (phase !== 'aim' || raw) return;
          const T = t % 2.6, k = ease.inOut(part(T, 0.2, 1.8)), r = 78, a = -Math.PI / 2;
          c.strokeStyle = C.paper; c.lineWidth = 7; c.lineCap = 'round'; c.setLineDash([1, 15]);
          c.globalAlpha = 1 - part(T, 1.9, 2.4);
          if (k > 0) { c.beginPath(); c.arc(TX, TY, r, a, a + k * TAU); c.stroke(); }
          c.setLineDash([]); c.globalAlpha = 1;
          art.hand(c, TX + Math.cos(a + k * TAU) * r, TY + Math.sin(a + k * TAU) * r, 46, T > 0.1 && T < 1.8 ? 1 : 0);
        },

        draw(c, t, lead) {
          const now = clock + lead, k = pt + lead, v = view, P = pose(now);
          harbour(c, v, t, ease.in(leave));
          const come = phase === 'in' ? ease.back(part(k, 0, 0.3)) : 1, gone = phase === 'late' ? ease.in(part(k, 0.6, 0.95)) : phase === 'done' ? ease.in(part(k, T_END - 0.16, T_END)) : phase === 'end' ? 1 : 0, s = come * (1 - gone);
          stick(c, 42, 466, sold, 1 - ease.out(part(soldT, 0, 0.16)), view.y1 - 454);
          post(c, t, k);

          if (s > 0.02) {
            c.save(); c.translate(P.x, P.y); c.scale(s, s); c.translate(-P.x, -P.y);
            tray(c, P, t);
            c.save(); c.translate(P.x, P.y); c.rotate(P.rot);
            task.things.forEach((q, j) => thing(c, q, hits[j], now));
            if (task.point && phase !== 'done') bead(c, task.point[0], task.point[1], 1 + (phase === 'aim' && !raw && !M.calm ? Math.sin(t * 5) * 0.08 : 0));
            rings.forEach((r) => { if (phase === 'between' || phase === 'aim') { dough(c, r, W, 0); if (r === last && phase === 'between') ideal(c, r, k, 0.42); } });
            if (raw) live(c, now);
            c.restore(); c.restore();
          }
          if (task.trouble === 'karanlik' && phase === 'aim') dark(c, v, t);
          if (raw && finger && (task.trouble === 'karanlik' || task.trouble === 'iz')) { art.disc(c, finger.x, finger.y, 15, 'rgba(255,255,255,.35)'); art.disc(c, finger.x, finger.y, 9, DOUGH); }
          if (phase === 'done') baked(c, P, k, t);
          if (task.tag && (phase === 'in' || (phase === 'aim' && !(rings.length && fx.busy && pt < 0.4)))) {
            tag(c, 180, 20, rings.length ? (rings.length > 1 ? 'Bir tane daha içine' : 'Şimdi içine bir tane') : task.tag, phase === 'in' ? part(k, 0, 0.2) : rings.length ? part(k, 0.4, 0.6) : 1);
          }
          if (say) art.bubble(c, say.s, 262, 350, { width: 112, size: 18, tail: [296, 398], pop: Math.min(part(say.age, 0, 0.16), 1 - part(say.age, 1.55, 1.7)) });
          const left = Math.min(time - wait, raw ? limit() - (now - startT) : 99);
          if (phase === 'aim' && left < 2) {
            art.box(c, 100, 456, 160, 13, 6, C.ink); art.box(c, 102, 458, Math.max(9, 156 * part(left, 0, 2)), 9, 4.5, left < 0.8 ? C.red : C.yellow);
          }
        }
      };

      function tell(kind) { const l = gulls[kind]; say = { s: l[marks.length % l.length], age: 0 }; audio.tone(1150, { to: 760, dur: 0.16, type: 'sawtooth', gain: 0.05 }); audio.tone(1240, { to: 700, dur: 0.2, type: 'sawtooth', gain: 0.05, at: 0.2 }); }
      function next() { if (++i >= list.length) { i = list.length - 1; done = true; phase = 'end'; pt = 0; } else serve(); }

      /* ---------- drawing what belongs to the round ---------- */

      function live(c, now) {
        const p = raw, n = p.length;
        c.lineCap = c.lineJoin = 'round';
        if (task.trouble === 'karanlik') return;
        if (task.trouble === 'iz') {                          // the dough hides behind the finger
          for (let j = Math.max(1, n - 9); j < n; j++) { c.globalAlpha = (j - n + 10) / 10; path(c, p, j - 1, j + 1); c.strokeStyle = DOUGH; c.lineWidth = W * 0.8; c.stroke(); }
          c.globalAlpha = 1; return;
        }
        if (n < 2) { art.disc(c, p[0][0], p[0][1], W / 2, DOUGH_DARK); art.disc(c, p[0][0] - 1.4, p[0][1] - 1.6, W * 0.4, DOUGH); } else {
          path(c, p, 0, n); c.strokeStyle = DOUGH_DARK; c.lineWidth = W; c.stroke();
          c.save(); c.translate(-1.4, -1.6); path(c, p, 0, n); c.strokeStyle = DOUGH; c.lineWidth = W * 0.8; c.stroke(); c.restore();
        }
        // where it has to come back to
        c.strokeStyle = C.red; c.lineWidth = 3.4; c.beginPath(); c.arc(p[0][0], p[0][1], 6 + (M.calm ? 0 : Math.sin(now * 9) * 1.6), 0, TAU); c.stroke();
      }

      /** The true circle over what was drawn, and the difference. */
      function ideal(c, r, k, until) {
        if (r.r > 900) return;
        c.save(); c.globalAlpha = 1 - part(k, until - 0.12, until + 0.04);
        c.strokeStyle = C.red; c.lineWidth = 2.4; c.lineCap = 'butt'; c.beginPath();
        for (let j = 0; j < r.p.length; j += 2) { const q = r.p[j], dx = q[0] - r.x, dy = q[1] - r.y, l = Math.hypot(dx, dy) || 1; if (Math.abs(l - r.r) < 1.2) continue; c.moveTo(q[0], q[1]); c.lineTo(r.x + dx / l * r.r, r.y + dy / l * r.r); }
        c.stroke();
        c.lineWidth = 7; c.beginPath();
        r.missing.forEach((m, b) => { if (!m) return; const a = b / 360 * TAU; c.moveTo(r.x + Math.cos(a) * r.r, r.y + Math.sin(a) * r.r); c.arc(r.x, r.y, r.r, a, a + TAU / 340); });
        c.stroke();
        const n = Math.round(r.r / 5), grow = part(k, 0, 0.2);
        c.strokeStyle = C.ink; c.lineWidth = 6.5; c.beginPath(); c.arc(r.x, r.y, r.r, -1.6, -1.6 + TAU * grow); c.stroke();
        c.strokeStyle = C.yellow; c.lineWidth = 3.6; c.setLineDash([TAU * r.r / n * 0.62, TAU * r.r / n * 0.38]); c.beginPath(); c.arc(r.x, r.y, r.r, -1.6, -1.6 + TAU * grow); c.stroke(); c.setLineDash([]);
        c.restore();
      }

      function baked(c, P, k, t) {
        const bake = ease.inOut(part(k, T_BAKE, T_BAKE + 0.42)), f = part(k, T_FLY, T_END), puff = 1 + Math.sin(part(k, T_BAKE + 0.3, T_BAKE + 0.52) * Math.PI) * 0.05;
        const main = rings[0], m = inWorld([main.x > 900 || main.r > 900 ? 0 : main.x, main.r > 900 ? 0 : main.y], clock);
        let x = m[0], y = m[1], size = 1, spin = 0, flat = 1;
        if (f > 0) {
          const to = fate === 'sold' ? [42, 446 - sold * 13.4] : fate === 'eaten' ? [292, 392] : [f < 0.6 ? 300 : 236, f < 0.6 ? 392 : 446], e = ease.inOut(f);
          if (fate === 'refused' && f > 0.6) { const g = (f - 0.6) / 0.4; x = lerp(300, 236, g); y = lerp(392, 446, g) - Math.sin(g * Math.PI) * 60; size = 0.24; } else { const g = fate === 'refused' ? ease.inOut(f / 0.6) : e; x = lerp(m[0], to[0], g); y = lerp(m[1], to[1], g) - Math.sin(g * Math.PI) * 50; size = lerp(1, fate === 'sold' ? 30 / Math.max(40, main.r) : 0.24, g); }
          spin = f * (fate === 'sold' ? -2 : 7); if (fate === 'sold') flat = lerp(1, 0.4, f);
        }
        c.save(); c.translate(x, y); c.scale(size * puff, size * puff * flat); c.rotate(P.rot + spin);
        c.translate(-(main.r > 900 ? 0 : main.x), -(main.r > 900 ? 0 : main.y));
        rings.forEach((r) => {
          if (f <= 0) { c.save(); c.translate(5, 7); path(c, r.p, 0, r.p.length); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = W * (1 + bake * 0.2); c.stroke(); c.restore(); }
          dough(c, r, W, bake, bake >= 1 ? SEEDS : SEEDS.filter((q) => q[0] < bake));
        });
        if (task.point && f <= 0) bead(c, task.point[0], task.point[1], 1);
        if (k < T_BAKE + 0.14) ideal(c, last, k, T_BAKE + 0.1);
        c.restore();
        if (f <= 0 && last.r < 900) {                         // the number in the hole
          const n = last.shown * ease.out(part(k, 0.05, 0.5)), w = inWorld([last.x, last.y], clock), clear = !!task.point, yy = w[1] - (clear ? 36 : 0);
          art.text(c, fmt.pct(n), w[0], yy, { size: clamp(last.r * 0.5, 30, 52), color: C.paper, stroke: C.ink, sw: 0.24 });
          if (rings.length > 1) return;
          if (bake >= 1) art.steam(c, w[0], w[1] - last.r + 6, 54, t);
        }
      }

      function post(c, t, k) {
        const x = 318, y = 446;
        c.fillStyle = '#5c2d17'; c.fillRect(x - 15, y, 34, view.y1 - y + 12); c.fillStyle = '#8a4a25'; c.fillRect(x - 15, y, 24, view.y1 - y + 12); art.box(c, x - 20, y - 4, 44, 11, 4, '#a65f33');
        const eat = fate === 'eaten' && phase === 'done' && k > T_FLY, no = fate === 'refused' && phase === 'done' && k > T_FLY, aim = finger || { x: 180, y: 205 };
        const shake = no ? Math.sin(t * 30) : 0;
        gull(c, x, y - 4 - (eat ? Math.sin(part(k, T_FLY, T_END) * Math.PI) * 26 : 0), 86, {
          t: t, look: clamp((aim.x - 300) / 160, -1, 0.6) * 0.9 + shake, lookY: clamp((aim.y - 380) / 160, -1, 1), open: eat ? open : say ? Math.abs(Math.sin(t * 16)) * 0.8 : 0,
          wing: eat ? 1 : 0, mood: say && fate === 'eaten' ? 'happy' : (phase === 'done' && last && last.q > 0.7) || no ? 'angry' : 'calm'
        });
      }

      function dark(c, v, t) {
        const s = wait - 0.7;
        if (s < 0 || (s > 1.1 && s < 1.17) || (s > 1.26 && s < 1.36)) return;
        c.globalAlpha = Math.min(1, s * 8); c.fillStyle = '#1b0a16'; c.fillRect(v.x0 - 12, v.y0 - 12, v.x1 - v.x0 + 24, v.y1 - v.y0 + 24); c.globalAlpha = 1;
        const ex = 300 + clamp(((finger ? finger.x : 180) - 300) / 160, -1, 0.6) * 3;
        art.disc(c, ex, 372, 6, C.yellow); art.disc(c, ex - 1.5, 371, 3.2, C.ink);        // the gull does not sleep
      }

      function tag(c, x, y, s, pop) {
        const w = art.width(c, s, 25) + 28, k = ease.back(pop);
        if (k < 0.02) return;
        c.save(); c.translate(x, y); c.rotate(-0.03); c.scale(k, k);
        art.box(c, -w / 2 + 4, -15, w, 38, 5, C.ink); art.box(c, -w / 2, -20, w, 38, 5, C.yellow); art.text(c, s, 0, -1, { size: 25 });
        c.restore();
      }
    }
  });
})();

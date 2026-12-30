/* Pixels: palette, low resolution picture, small raster painter, pixel font.
   Nothing here knows the game. Canvas paths are smoothed by the browser, so
   every shape is rasterised by hand into colour letters and then turned into
   an image once. */
(function (root) {
  'use strict';

  // One letter per colour, 25 in all, the same letters are used in sprites written as text.
  const PAL = {
    k: '#170f22', // ink
    n: '#10222f', // night, back of the stands
    t: '#1b3d49', // stands
    g: '#2d6a69', // stands in light, green cloth
    m: '#7cc0a0', // mint
    R: '#7a1c38', // dark red
    r: '#cf343f', // red
    o: '#ef7d2f', // orange
    y: '#ffc53c', // yellow
    Y: '#fff0a3', // light yellow
    w: '#fffdf0', // white
    c: '#f5e2bb', // cream
    C: '#d3ad80', // cream in shade
    a: '#e39b3d', // amber, fur in light
    s: '#c48a4b', // sawdust
    S: '#8f5b39', // sawdust in shade
    b: '#653828', // brown
    B: '#3b2029', // dark brown
    p: '#f2a08f', // skin, pink
    P: '#a83f78', // plum
    v: '#4a2e63', // violet
    u: '#3b6cc0', // blue
    U: '#8bbdee', // light blue
    e: '#8b8999', // grey
    l: '#93bf49'  // leaf
  };
  const RGB = {};
  for (const k in PAL) {
    const h = PAL[k];
    RGB[k] = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  }

  const canvas = (w, h) => {
    const c = document.createElement('canvas');
    c.width = Math.max(1, w); c.height = Math.max(1, h);
    return c;
  };

  // ---- painter -------------------------------------------------------------
  // d holds one letter per pixel. at(x, y) moves the zero point, so a figure can be
  // painted around its foot point.
  function Paper(w, h) { if (!(w > 0)) w = 1; if (!(h > 0)) h = 1; /* a frame without a size */ this.w = w; this.h = h; this.ox = 0; this.oy = 0; this.d = new Array(w * h).fill(''); }
  Paper.prototype = {
    at(x, y) { this.ox = x; this.oy = y; return this; },
    get(x, y) { x = Math.floor(x + this.ox); y = Math.floor(y + this.oy); return x < 0 || y < 0 || x >= this.w || y >= this.h ? '' : this.d[y * this.w + x]; },
    set(x, y, c) { x = Math.floor(x + this.ox); y = Math.floor(y + this.oy); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; },
    rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); return this; },
    disc(cx, cy, rx, ry, c) {
      if (ry === undefined || typeof ry === 'string') { c = ry; ry = rx; }
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry;
        if (a * a + b * b <= 1) this.set(x, y, c);
      }
      return this;
    },
    // a round thing with the light from the top left: ramp = [light, plain, shade], cut = where the light ends, where the shade begins
    blob(cx, cy, rx, ry, ramp, cut) {
      const lo = cut ? cut[0] : -0.62, hi = cut ? cut[1] : 0.42;
      for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x + 0.5 - cx) / rx, b = (y + 0.5 - cy) / ry;
        if (a * a + b * b > 1) continue;
        const l = a * 0.38 + b * 0.92; this.set(x, y, l < lo ? ramp[0] : l > hi ? ramp[2] : ramp[1]);
      }
      return this;
    },
    // a stroke with a square pen; thick 1, 2, 3 ...
    line(x0, y0, x1, y1, c, thick) {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 1.5)), t = thick || 1, o = (t - 1) / 2;
      for (let i = 0; i <= n; i++) {
        const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n;
        this.rect(Math.round(x - o), Math.round(y - o), t, t, c);
      }
      return this;
    },
    // arm, leg, tail: a stroke through points [x, y, thickness], darker on the side away from the light
    limb(pts, light, dark) {
      const c = new Paper(this.w, this.h); c.ox = this.ox; c.oy = this.oy;
      for (let k = 0; k + 1 < pts.length; k++) {
        const a = pts[k], b = pts[k + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2));
        for (let i = 0; i <= n; i++) {
          const q = i / n, t = Math.max(1, Math.round((a[2] || 2) + ((b[2] || a[2] || 2) - (a[2] || 2)) * q)), o = (t - 1) / 2;
          c.rect(Math.round(a[0] + (b[0] - a[0]) * q - o), Math.round(a[1] + (b[1] - a[1]) * q - o), t, t, '1');
        }
      }
      for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++) if (c.d[y * c.w + x]) {
        const r = x + 1 < c.w ? c.d[y * c.w + x + 1] : '', u = y + 1 < c.h ? c.d[(y + 1) * c.w + x] : '', l = x ? c.d[y * c.w + x - 1] : '';
        this.d[y * c.w + x] = dark && ((!r && l) || (!u && !l && r === '')) ? dark : light;
      }
      return this;
    },
    poly(pts, c) {
      let y0 = 1e9, y1 = -1e9;
      for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      for (let y = Math.floor(y0); y <= y1; y++) {
        const yy = y + 0.5, xs = [];
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i], b = pts[(i + 1) % pts.length];
          if ((a[1] <= yy) !== (b[1] <= yy)) xs.push(a[0] + (yy - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
        }
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.set(x, y, c);
      }
      return this;
    },
    // rows of letters, '.' or ' ' = nothing
    rows(x, y, rows, map) {
      rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const q = r[i]; if (q !== '.' && q !== ' ') this.set(x + i, y + j, (map && map[q]) || q); } });
      return this;
    },
    // puts another paper on top; both count from their own zero points
    stamp(o, x, y) {
      for (let j = 0; j < o.h; j++) for (let i = 0; i < o.w; i++) { const q = o.d[j * o.w + i]; if (q) this.set(x + i - o.ox, y + j - o.oy, q); }
      return this;
    },
    // dark line around everything painted so far
    outline(c) {
      const add = [], w = this.w, h = this.h, d = this.d;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x; if (d[i]) continue;
        if ((x && d[i - 1]) || (x + 1 < w && d[i + 1]) || (y && d[i - w]) || (y + 1 < h && d[i + w])) add.push(i);
      }
      for (const i of add) d[i] = c || 'k';
      return this;
    },
    // recolour: swaps letters, used for costumes, soot and shadows
    swap(map) { this.d = this.d.map(q => (q && map[q]) || q); return this; },
    double() { // twice the size with the corners kept round, so that turning does not tear lines apart
      const o = new Paper(this.w * 2, this.h * 2), w = this.w, h = this.h, d = this.d; o.ox = this.ox * 2; o.oy = this.oy * 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, P = d[i], A = y ? d[i - w] : '', D = y + 1 < h ? d[i + w] : '', C = x ? d[i - 1] : '', B = x + 1 < w ? d[i + 1] : '', j = y * 4 * w + x * 2;
        o.d[j] = C === A && C !== D && A !== B ? A : P; o.d[j + 1] = A === B && A !== C && B !== D ? B : P;
        o.d[j + w * 2] = D === C && D !== B && C !== A ? C : P; o.d[j + w * 2 + 1] = B === D && B !== A && D !== C ? D : P;
      }
      return o;
    },
    turn(rad, cx, cy) { // turned copy of itself around cx, cy
      const q = Math.round(rad / (Math.PI / 2)) * (Math.PI / 2), plain = Math.abs(q - rad) < 0.01, big = plain ? this : this.double().double(), k = plain ? 1 : 4;
      const out = new Array(this.w * this.h).fill(''), co = Math.cos(rad), si = Math.sin(rad); cx += this.ox; cy += this.oy;
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const a = x + 0.5 - cx, b = y + 0.5 - cy, X = Math.floor((cx + a * co + b * si) * k), Y = Math.floor((cy - a * si + b * co) * k);
        if (X >= 0 && Y >= 0 && X < big.w && Y < big.h) out[y * this.w + x] = big.d[Y * big.w + X];
      }
      this.d = out; return this;
    },
    canvas() {
      const c = canvas(this.w, this.h), g = c.getContext('2d'), im = g.createImageData(this.w, this.h);
      for (let i = 0; i < this.d.length; i++) {
        const q = RGB[this.d[i]];
        if (q) { im.data[i * 4] = q[0]; im.data[i * 4 + 1] = q[1]; im.data[i * 4 + 2] = q[2]; im.data[i * 4 + 3] = 255; }
      }
      g.putImageData(im, 0, 0);
      return c;
    }
  };

  // A sprite: image and the point that is put on (x, y), usually between the feet.
  const sprite = (w, h, ax, ay, fn, map) => {
    const p = new Paper(w, h); fn(p); if (map) p.swap(map);
    return { w, h, ax, ay, img: p.canvas(), flip: null };
  };
  const mirrored = s => {
    if (!s.flip) {
      const c = canvas(s.w, s.h), g = c.getContext('2d');
      g.translate(s.w, 0); g.scale(-1, 1); g.drawImage(s.img, 0, 0);
      s.flip = c;
    }
    return s.flip;
  };
  const put = (g, s, x, y, flip) => {
    if (flip) g.drawImage(mirrored(s), Math.round(x) - (s.w - s.ax), Math.round(y) - s.ay);
    else g.drawImage(s.img, Math.round(x) - s.ax, Math.round(y) - s.ay);
  };

  // ---- font ----------------------------------------------------------------
  // Box of 11 rows: 0-1 marks of capitals, 2-8 capitals, 4-8 small letters, 9-10 below.
  const F = {
    A: '2.xx.|x..x|x..x|xxxx|x..x|x..x|x..x', B: '2xxx.|x..x|x..x|xxx.|x..x|x..x|xxx.',
    C: '2.xx.|x..x|x...|x...|x...|x..x|.xx.', D: '2xxx.|x..x|x..x|x..x|x..x|x..x|xxx.',
    E: '2xxxx|x...|x...|xxx.|x...|x...|xxxx', F: '2xxxx|x...|x...|xxx.|x...|x...|x...',
    G: '2.xx.|x..x|x...|x.xx|x..x|x..x|.xxx', H: '2x..x|x..x|x..x|xxxx|x..x|x..x|x..x',
    I: '2xxx|.x.|.x.|.x.|.x.|.x.|xxx', J: '2...x|...x|...x|...x|...x|x..x|.xx.',
    K: '2x..x|x..x|x.x.|xx..|x.x.|x..x|x..x', L: '2x...|x...|x...|x...|x...|x...|xxxx',
    M: '2x...x|xx.xx|x.x.x|x.x.x|x...x|x...x|x...x', N: '2x..x|xx.x|xx.x|x.xx|x.xx|x..x|x..x',
    O: '2.xx.|x..x|x..x|x..x|x..x|x..x|.xx.', P: '2xxx.|x..x|x..x|xxx.|x...|x...|x...',
    Q: '2.xx.|x..x|x..x|x..x|x..x|x.x.|.x.x', R: '2xxx.|x..x|x..x|xxx.|x.x.|x..x|x..x',
    S: '2.xxx|x...|x...|.xx.|...x|...x|xxx.', T: '2xxxxx|..x..|..x..|..x..|..x..|..x..|..x..',
    U: '2x..x|x..x|x..x|x..x|x..x|x..x|.xx.', V: '2x...x|x...x|x...x|.x.x.|.x.x.|..x..|..x..',
    W: '2x...x|x...x|x...x|x.x.x|x.x.x|xx.xx|x...x', X: '2x..x|x..x|.xx.|.xx.|.xx.|x..x|x..x',
    Y: '2x...x|x...x|.x.x.|..x..|..x..|..x..|..x..', Z: '2xxxx|...x|..x.|.x..|x...|x...|xxxx',
    a: '4.xx.|...x|.xxx|x..x|.xxx', b: '2x...|x...|xxx.|x..x|x..x|x..x|xxx.', c: '4.xxx|x...|x...|x...|.xxx',
    d: '2...x|...x|.xxx|x..x|x..x|x..x|.xxx', e: '4.xx.|x..x|xxxx|x...|.xxx', f: '2.xx|x..|xxx|x..|x..|x..|x..',
    g: '4.xxx|x..x|x..x|x..x|.xxx|...x|.xx.', h: '2x...|x...|xxx.|x..x|x..x|x..x|x..x', i: '2x|.|x|x|x|x|x',
    j: '2.x|..|.x|.x|.x|.x|.x|.x|x.', k: '2x...|x...|x..x|x.x.|xx..|x.x.|x..x', l: '2x.|x.|x.|x.|x.|x.|.x',
    m: '4xxxx.|x.x.x|x.x.x|x.x.x|x.x.x', n: '4xxx.|x..x|x..x|x..x|x..x', o: '4.xx.|x..x|x..x|x..x|.xx.',
    p: '4xxx.|x..x|x..x|x..x|xxx.|x...|x...', q: '4.xxx|x..x|x..x|x..x|.xxx|...x|...x', r: '4x.x|xx.|x..|x..|x..',
    s: '4.xxx|x...|.xx.|...x|xxx.', t: '3.x.|xxx|.x.|.x.|.x.|..x', u: '4x..x|x..x|x..x|x..x|.xxx',
    v: '4x...x|x...x|.x.x.|.x.x.|..x..', w: '4x...x|x.x.x|x.x.x|x.x.x|.x.x.', x: '4x..x|x..x|.xx.|x..x|x..x',
    y: '4x..x|x..x|x..x|x..x|.xxx|...x|.xx.', z: '4xxxx|...x|.xx.|x...|xxxx', 'ı': '4x|x|x|x|x',
    0: '2.xx.|x..x|x..x|x..x|x..x|x..x|.xx.', 1: '2.x.|xx.|.x.|.x.|.x.|.x.|xxx', 2: '2.xx.|x..x|...x|..x.|.x..|x...|xxxx',
    3: '2xxx.|...x|...x|.xx.|...x|...x|xxx.', 4: '2x..x|x..x|x..x|xxxx|...x|...x|...x', 5: '2xxxx|x...|xxx.|...x|...x|x..x|.xx.',
    6: '2.xx.|x...|x...|xxx.|x..x|x..x|.xx.', 7: '2xxxx|...x|...x|..x.|..x.|.x..|.x..', 8: '2.xx.|x..x|x..x|.xx.|x..x|x..x|.xx.',
    9: '2.xx.|x..x|x..x|.xxx|...x|...x|.xx.',
    '.': '8x', ',': '8.x|.x|x.', '!': '2x|x|x|x|x|.|x', '?': '2.xx.|x..x|...x|..x.|.x..|....|.x..', ':': '5x|.|.|x', ';': '5.x|..|..|.x|.x|x.',
    "'": '2x|x', '’': '2.x|.x|x.', '-': '6xxx', '+': '4..x..|..x..|xxxxx|..x..|..x..', '/': '2..x|..x|.x.|.x.|.x.|x..|x..',
    '(': '2.x|x.|x.|x.|x.|x.|.x', ')': '2x.|.x|.x|.x|.x|.x|x.', '%': '2x..x|x..x|..x.|..x.|.x..|x..x|x..x', '×': '4x...x|.x.x.|..x..|.x.x.|x...x',
    '"': '2x.x|x.x', '“': '2x.x|x.x', '”': '2x.x|x.x', '=': '5xxxx|....|xxxx', '*': '3x.x|.x.|x.x', '…': '8x.x.x', '·': '6x', '<': '3..x|.x.|x..|.x.|..x', '>': '3x..|.x.|..x|.x.|x..'
  };
  // letters with marks: [base, mark, row of the mark]
  const MARK = { dots: ['x..x'], dots3: ['x.x'], dot: ['x'], breve: ['x..x', '.xx.'], tail: ['..x.', '.x..'], hat: ['.xx.', 'x..x'] };
  const WITH = {
    'ç': ['c', 'tail', 9], 'Ç': ['C', 'tail', 9], 'ş': ['s', 'tail', 9], 'Ş': ['S', 'tail', 9], 'ğ': ['g', 'breve', 1], 'Ğ': ['G', 'breve', 0],
    'ö': ['o', 'dots', 2], 'Ö': ['O', 'dots', 0], 'ü': ['u', 'dots', 2], 'Ü': ['U', 'dots', 0], 'İ': ['I', 'dot', 0],
    'â': ['a', 'hat', 1], 'î': ['ı', 'dots3', 2], 'û': ['u', 'hat', 1]
  };
  const LIKE = { 'ə': 'e', 'Ə': 'E', 'ø': 'o', 'Ø': 'O', 'ß': 's', 'æ': 'a', 'Æ': 'A', 'œ': 'o', 'Œ': 'O' };
  Object.assign(F, { '_': '9xxxx', '&': '2.xx..|x..x.|.xx..|x.x.x|x..x.|.xx.x', '@': '2.xxx.|x...x|x.xxx|x.x.x|x.xxx|x....|.xxxx', '#': '3.x.x.|xxxxx|.x.x.|xxxxx|.x.x.', '~': '5.x.x|x.x.' });
  const GLYPH = {};
  const glyph = ch => {
    if (GLYPH[ch]) return GLYPH[ch];
    let g;
    if (WITH[ch]) {
      const b = glyph(WITH[ch][0]), m = MARK[WITH[ch][1]], r = WITH[ch][2], dots = b.dots.slice();
      const o = Math.floor((b.w - m[0].length) / 2);
      m.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') dots.push([o + i, r + j]); });
      g = { w: b.w, dots };
    } else {
      const s = F[ch] || F[LIKE[ch]];
      if (ch === ' ') g = { w: 2, dots: [] };
      else if (!s) { // names come from friends: a letter we cannot draw loses its mark, anything else is a small box, never nothing
        const plain = ch.normalize ? ch.normalize('NFD')[0] : ch;
        if (plain !== ch && F[plain]) return (GLYPH[ch] = glyph(plain));
        const r = '3xxxx|x..x|x..x|x..x|x..x|xxxx', dots = []; r.slice(1).split('|').forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') dots.push([i, 3 + j]); }); g = { w: 4, dots };
      }
      else {
        const r0 = +s[0], rows = s.slice(1).split('|'), dots = [];
        rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') dots.push([i, r0 + j]); });
        g = { w: rows[0].length, dots };
      }
    }
    return (GLYPH[ch] = g);
  };
  const width = (text, size) => {
    let w = 0; for (const ch of String(text)) w += glyph(ch).w + 1;
    return Math.max(0, w - 1) * (size || 1);
  };
  // Text is painted once per wording, colour and size and kept (the last 400).
  let words = new Map();
  const word = (text, color, size, edge) => {
    const key = text + '\u0001' + color + size + (edge || '');
    let c = words.get(key);
    if (c) return c;
    if (words.size > 400) words = new Map();
    const W = width(text, 1) + 2, p = new Paper(W, 13);
    let x = 1;
    for (const ch of text) { const g = glyph(ch); for (const d of g.dots) p.set(x + d[0], 1 + d[1], color); x += g.w + 1; }
    if (edge) {
      const q = p.d.slice();
      for (let y = 0; y < 13; y++) for (let i = 0; i < W; i++) if (!q[y * W + i]) {
        let near = false;
        for (let b = -1; b <= 1 && !near; b++) for (let a = -1; a <= 1; a++) { const X = i + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < 13 && q[Y * W + X]) { near = true; break; } }
        if (near) p.d[y * W + i] = edge;
      }
    }
    const small = p.canvas();
    if (size === 1) c = small;
    else { c = canvas(W * size, 13 * size); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, c.width, c.height); }
    words.set(key, c);
    return c;
  };
  // y is the top of the capitals. align: -1 left, 0 centre, 1 right. Returns the width.
  const text = (g, str, x, y, o) => {
    o = o || {}; str = String(str);
    const size = o.size || 1, w = width(str, size), c = word(str, o.color || 'c', size, o.edge);
    const a = o.align === undefined ? -1 : o.align;
    const x0 = a < 0 ? x : a > 0 ? x - w : x - Math.floor(w / 2);
    g.drawImage(c, Math.round(x0) - size, Math.round(y) - 3 * size);
    return w;
  };
  const wrap = (str, max, size) => {
    const out = []; let line = '';
    for (const w of String(str).split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (width(t, size) > max && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    return out;
  };

  // ---- picture on the screen -----------------------------------------------
  // Whole device pixels only: width about 172 upright, height about 192 lying.
  const measure = (cssW, cssH, dpr) => {
    const dw = Math.max(1, Math.round(cssW * dpr)), dh = Math.max(1, Math.round(cssH * dpr));
    const upright = dh >= dw * 0.95;
    let s = Math.max(1, Math.round(upright ? dw / 174 : dh / 194));
    if (upright && dw / s < 158 && s > 1) s--;
    if (upright) while (cssW >= 600 && s > 1 && dh / s < 280) s--; // a tablet is wide, not high: smaller pixels, so that everything finds room
    if (!upright && dh / s < 178 && s > 1) s--;
    return { scale: s, W: Math.ceil(dw / s), H: Math.ceil(dh / s), upright, css: s / dpr };
  };
  const fit = (cv, cssW, cssH) => {
    const m = measure(cssW, cssH, root.devicePixelRatio || 1);
    if (cv.width !== m.W) cv.width = m.W;
    if (cv.height !== m.H) cv.height = m.H;
    cv.style.width = m.W * m.css + 'px'; cv.style.height = m.H * m.css + 'px';
    cv.style.imageRendering = 'pixelated';
    const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    m.g = g;
    return m;
  };

  // 4.250 as it is written in Turkish
  const number = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  root.Pixels = { PAL, Paper, canvas, sprite, put, glyph, width, text, wrap, fit, measure, number };
})(typeof globalThis !== 'undefined' ? globalThis : window);

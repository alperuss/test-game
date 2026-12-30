/* Look: the brush of the menus in the new look (velvet, paper, brass, painted wood). The screens in js/app.js stay the same: same
   units, same places, same buttons; only what is put on the canvas is another. Everything is painted here by code, except the small
   pictures of resim/ that a tool took from the 3D figures (test/pictures.js): resim/figur.webp (table PICS) and the towns.
   Look.on            is the new look to be seen? (choice of the player and a device that can, see js/picture.js)
   Look.fit(cv, w, h) makes the canvas as sharp as the screen and gives {g, W, H, css, upright}, units like Pixels.fit
   text, width, wrap, para: like those of Pixels, in the round typeface (font/). It is never waited for: Look.onChange is called when it, or a picture, has come. */
(function (root) {
  'use strict';
  const X = root.Pixels, doc = document, FONT = '"Baloo Sirk", ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif', PI = Math.PI;
  const base = doc.currentScript && doc.currentScript.src ? doc.currentScript.src.replace(/js\/look\.js.*$/, '') : '';
  const INK = { k: '#2b1220', w: '#fff6e3', r: '#c2182e', b: '#8a4517', Y: '#ffd866', y: '#ffc546', c: '#f8dfb4', C: '#c9ab80', S: '#8d6b52', p: '#ff9fb4', m: '#8ff0c0', o: '#f28a24', g: '#5a2a44' };
  const api = { FONT, INK, onChange: null, get on() { return !!(root.Picture && root.Picture.look); } };
  let g = null, k = 2;

  // ---- the canvas: as sharp as the screen, but never more than about 3.4 million points
  api.fit = (cv, w, h) => {
    const m = X.measure(w, h, root.devicePixelRatio || 1), most = Math.sqrt(3.4e6 / Math.max(1, w * h)), q = Math.min(root.devicePixelRatio || 1, 3, most), a = Math.round(w * q), b = Math.round(h * q); if (cv.width !== a) cv.width = a; if (cv.height !== b) cv.height = b;
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.style.imageRendering = 'auto'; const c = cv.getContext('2d'); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; m.g = c; m.k = k = q * m.css; api.use(c, k); return m;
  };
  api.use = (c, s) => { g = c; if (s) k = s; };
  api.begin = () => { g.setTransform(k, 0, 0, k, 0, 0); };

  // ---- words
  const SIZE = [0, 10.4, 19, 27, 34], px = s => SIZE[s] || 10.4 * s, face = s => (s > 1 ? 800 : 700) + ' ' + px(s) + 'px ' + FONT; let widths = new Map();
  const ruler = doc.createElement('canvas').getContext('2d');
  const width = (t, s) => { s = s || 1; const id = s + String(t); let w = widths.get(id); if (w === undefined) { if (widths.size > 900) widths = new Map(); ruler.font = face(s); w = Math.ceil(ruler.measureText(t).width * 2) / 2; widths.set(id, w); } return w; };
  const wrap = (str, max, s) => { const out = []; let line = ''; for (const w of String(str).split(' ')) { const t = line ? line + ' ' + w : w; if (line && width(t, s) > max) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
  // y is the upper edge of the capitals, as with the pixel letters (7 units high per size)
  const text = (c, t, x, y, o) => { o = o || {}; const s = o.size || 1, f = px(s), by = y + 3.5 * s + f * 0.315; c.font = face(s); c.textAlign = o.align === 1 ? 'right' : o.align === 0 ? 'center' : 'left'; c.textBaseline = 'alphabetic'; if (o.edge) { c.lineJoin = 'round'; c.lineWidth = 1.6 + s; c.strokeStyle = 'rgba(38,8,20,.82)'; c.strokeText(t, x, by + 0.5); } c.fillStyle = INK[o.color] || o.color || INK.w; c.fillText(t, x, by); };
  Object.assign(api, { width, wrap, text, px, face });
  let asked = false; api.load = () => { // the typeface, after the first screen
    if (asked) return; asked = true; if (doc.fonts && doc.fonts.load) for (const w of [700, 800]) doc.fonts.load(w + ' 20px "Baloo Sirk"', 'Şirk').then(l => { if (l.length) { widths = new Map(); changed(); } }, () => {}); // figur.webp waits until somebody wants to see it, or for fetch(): js/uc.js goes first
  };
  const changed = () => { if (api.onChange) api.onChange(); };

  // ---- pictures
  // A picture that did not come (no line) is asked for again when the line is back, and at the next look at it, at the earliest after 5 s
  const files = {}; const picture = name => { const f = files[name]; if (f && !(f.bad && root.performance.now() - f.at > 5000)) return f.ok ? f.img : null; const img = new Image(), q = files[name] = { img, ok: false }; img.onload = () => { q.ok = true; changed(); }; img.onerror = () => { q.bad = true; q.at = root.performance.now(); }; img.src = base + 'resim/' + name + '.webp' + V; return null; };
  root.addEventListener('online', () => { for (const k in files) if (files[k].bad) { files[k].at = -1e9; picture(k); } });
  // the pictures of the pages, quietly, when nothing more important is on its way (js/picture.js calls it when the 3D picture is ready): so everything is there when the line goes away
  let quiet = false; api.fetch = () => { if (quiet || !api.on) return; quiet = true; picture('figur'); for (let i = 0; i < 8; i++) setTimeout(picture, 300 + i * 150, 'sehir-' + i); };
  const V = (/\?v=\d+/.exec(doc.currentScript && doc.currentScript.src || '') || [''])[0];
  /* resim/figur.webp, 1280 x 640: name: [x, y, w, h]. kostum0..7 busts in the eight costumes, bas0..7 the heads for the lives,
     the two men who speak, the signs of the acts, the friends who wait on the pages with a poster */
  const PICS = {}; for (let i = 0; i < 8; i++) PICS['kostum' + i] = [i * 160, 0, 160, 192]; ['mudur0', 'mudur1', 'kasketli0', 'kasketli1'].forEach((n, i) => { PICS[n] = [i * 176, 192, 176, 212]; }); ['lion', 'balls', 'rope', 'horse', 'trapeze'].forEach((n, i) => { PICS[n] = [704 + (i % 3) * 144, 192 + Math.floor(i / 3) * 144, 144, 144]; }); PICS.dostlar = [0, 404, 560, 236]; for (let i = 0; i < 8; i++) PICS['bas' + i] = [560 + i * 88, 496, 88, 88]; Object.defineProperty(PICS, 'high', { value: 640 });
  api.PICS = PICS; api.picture = picture; api.url = name => base + 'resim/' + name + '.webp' + V;
  // a picture of the table into the box, false while it is not there
  const pic = (name, x, y, w, h) => { const q = PICS[name], im = picture('figur'); if (!im || !q) return false; g.drawImage(im, q[0], q[1], q[2], q[3], x, y, w, h); return true; }; api.pic = pic;

  // ---- shapes
  const round = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); } };
  const down = (y, h, ...c) => { const q = g.createLinearGradient(0, y, 0, y + h); c.forEach((s, i) => q.addColorStop(i / (c.length - 1), s)); return q; };
  const shade = (c, b, y) => { g.shadowColor = c; g.shadowBlur = b * k; g.shadowOffsetY = y * k; }, clear = () => { g.shadowColor = 'transparent'; g.shadowBlur = g.shadowOffsetY = 0; };
  const own = {}; // things painted once: name -> canvas. Thrown away when the size changes
  const once = (id, w, h, fn) => { id += '|' + k + '|' + w + '|' + h; let c = own[id]; if (!c) { const keys = Object.keys(own); if (keys.length > 60) for (const q of keys.slice(0, 30)) delete own[q]; c = own[id] = doc.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * k)); c.height = Math.max(1, Math.ceil(h * k)); const was = g; g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); fn(w, h); g = was; } return c; };
  const lay = (c, x, y) => g.drawImage(c, x, y, c.width / k, c.height / k);
  const dust = (w, h, n, c, a, s) => { let r = s || 7; const q = () => { r = (r * 16807) % 2147483647; return r / 2147483647; }; g.fillStyle = c; for (let i = 0; i < n; i++) { g.globalAlpha = a * q(); g.fillRect(q() * w, q() * h, 0.4 + q() * 0.9, 0.4 + q() * 0.5); } g.globalAlpha = 1; };
  Object.assign(api, { round, down, once, lay, shade, clear, get g() { return g; }, get k() { return k; } });

  // ---- velvet: folds that fall straight down, light from above. part: how far it is lit
  const folds = (w, h, wide, dark) => { for (let x = 0; x < w; x += 0.5) { const a = x / wide * 2 * PI, f = Math.sin(a + 0.5 * Math.sin(x * 0.031)), s = Math.sin(a * 2 + 1.3) * 0.35, l = 0.42 + 0.4 * f + 0.16 * s, v = l * l * 1.55 + 0.1; g.fillStyle = `rgb(${Math.round(150 * v + 26)},${Math.round(16 * v + 4)},${Math.round(34 * v + 12)})`; g.fillRect(x, 0, 0.6, h); if (f > 0.86) { g.fillStyle = `rgba(255,150,110,${(f - 0.86) * 1.1})`; g.fillRect(x, 0, 0.6, h); } }
    if (dark) { let q = down(0, h, 'rgba(18,2,12,.42)', 'rgba(18,2,12,0)', 'rgba(18,2,12,.1)', 'rgba(12,2,10,.72)'); g.fillStyle = q; g.fillRect(0, 0, w, h); q = g.createRadialGradient(w / 2, h * 0.42, Math.min(w, h) * 0.2, w / 2, h * 0.45, Math.hypot(w, h) * 0.62); q.addColorStop(0, 'rgba(255,170,90,.14)'); q.addColorStop(0.45, 'rgba(60,4,20,0)'); q.addColorStop(1, 'rgba(10,2,10,.7)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } };
  api.velvet = (W, H) => lay(once('velvet', W, H, (w, h) => folds(w, h, 15, true)), 0, 0);
  // the strip of curtain above a poster: scallops with a golden fringe
  api.valance = (W, h) => lay(once('valance', W, h + 14, w => {
    const n = Math.max(3, Math.round(w / 46)), c = w / n, edge = () => { g.beginPath(); g.moveTo(-2, -2); g.lineTo(w + 2, -2); g.lineTo(w + 2, h - 7); for (let i = n; i > 0; i--) g.quadraticCurveTo((i - 0.5) * c, h + 9, (i - 1) * c, h - 7); g.lineTo(-2, h - 7); g.closePath(); };
    shade('rgba(12,2,10,.75)', 5, 2.5); edge(); g.fillStyle = '#6d0d1c'; g.fill(); clear(); g.save(); edge(); g.clip(); folds(w, h + 8, 11.5); for (let i = 0; i < n; i++) { const q = g.createRadialGradient((i + 0.5) * c, h * 0.2, 2, (i + 0.5) * c, h * 0.35, c * 0.8); q.addColorStop(0, 'rgba(255,150,100,.13)'); q.addColorStop(1, 'rgba(20,2,14,.4)'); g.fillStyle = q; g.fillRect(i * c, -2, c, h + 12); } g.fillStyle = down(0, h * 0.7, 'rgba(14,2,12,.55)', 'rgba(14,2,12,0)'); g.fillRect(0, 0, w, h * 0.7); g.restore();
    for (let i = 0; i < n; i++) for (let x = 0; x < c; x += 1.25) { const t = x / c, y = h - 7 + 32 * t * (1 - t) * 0.5; g.strokeStyle = x % 2.5 ? '#f6c04a' : '#c07f1e'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(i * c + x, y - 0.5); g.lineTo(i * c + x, y + 4.4); g.stroke(); } g.lineWidth = 1.7; g.strokeStyle = '#ffd970'; g.beginPath(); g.moveTo(0, h - 7); for (let i = 0; i < n; i++) g.quadraticCurveTo((i + 0.5) * c, h + 9, (i + 1) * c, h - 7); g.stroke(); g.lineWidth = 0.5; g.strokeStyle = '#8f5512'; g.translate(0, 1); g.stroke();
  }), 0, 0);
  // the evening behind a poster gets darker, so that one reads the poster
  api.dim = (W, H, a) => { g.fillStyle = `rgba(20,5,16,${a})`; g.fillRect(0, 0, W, H); };

  // ---- paper
  api.paper = (x, y, w, h, o) => { o = o || {}; const m = 9; lay(once('paper' + (o.plain ? 1 : 0), w + 2 * m, h + 2 * m, () => {
    shade('rgba(16,2,10,.62)', 5, 2.6); round(m, m, w, h, 6); g.fillStyle = '#f3dcae'; g.fill(); clear(); round(m, m, w, h, 6); g.fillStyle = down(m, h, '#fff8e6', '#fbebc8', '#efd5a2'); g.fill(); g.save(); g.clip(); g.translate(m, m); dust(w, h, Math.round(w * h / 26), '#9a6a30', 0.22, 11); dust(w, h, Math.round(w * h / 60), '#fff', 0.5, 5); const q = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.58); q.addColorStop(0, 'rgba(160,90,30,0)'); q.addColorStop(1, 'rgba(160,90,30,.2)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore(); if (o.plain) return;
    g.translate(m, m); round(3.2, 3.2, w - 6.4, h - 6.4, 3.8); g.strokeStyle = '#c2182e'; g.lineWidth = 1.3; g.stroke(); round(5.2, 5.2, w - 10.4, h - 10.4, 2.4); g.strokeStyle = 'rgba(214,150,52,.9)'; g.lineWidth = 0.55; g.stroke();
    for (const [a, b] of [[3.2, 3.2], [w - 3.2, 3.2], [3.2, h - 3.2], [w - 3.2, h - 3.2]]) { g.fillStyle = '#fbebc8'; g.beginPath(); g.arc(a, b, 3.1, 0, 7); g.fill(); star5(a, b, 2.7, '#c2182e'); }
  }), x - m, y - m); };
  const star5 = (x, y, r, c, inner) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * (inner || 0.46) : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fillStyle = c; g.fill(); };
  // a speech bubble, its tip at (tx, ty) left of it
  api.bubble = (x, y, w, h, tx, ty) => { const path = () => { round(x, y, w, h, 6); }; shade('rgba(30,8,14,.35)', 2.4, 1.2); path(); g.fillStyle = '#fffdf6'; g.fill(); g.beginPath(); g.moveTo(x + 1, ty - 3.4); g.quadraticCurveTo(x - 2, ty - 0.6, tx, ty + 2); g.quadraticCurveTo(x - 1, ty + 2.8, x + 1.4, ty + 3); g.closePath(); g.fill(); clear(); path(); g.fillStyle = down(y, h, '#fffefa', '#fdf1da'); g.fill(); };

  // ---- a star of enamel and one that is still missing
  const big = r => once('star', 2 * r + 6, 2 * r + 6, () => { const c = r + 3, P = f => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * PI * 0.4, b = a + PI / 5, q = r * f; if (i) g.lineTo(c + Math.cos(a) * q * 0.96, c + Math.sin(a) * q * 0.96); else g.moveTo(c + Math.cos(a) * q * 0.96, c + Math.sin(a) * q * 0.96); g.lineTo(c + Math.cos(b) * q * 0.5, c + Math.sin(b) * q * 0.5); } g.closePath(); }; g.lineJoin = 'round';
    shade('rgba(60,20,0,.5)', 1.8, 1.2); P(1); g.strokeStyle = '#a8560c'; g.lineWidth = r * 0.24; g.stroke(); clear(); P(1); g.strokeStyle = '#f2a41e'; g.lineWidth = r * 0.14; g.stroke(); g.fillStyle = down(c - r, 2 * r, '#fff0a0', '#ffc93a', '#f0901a'); g.fill();
    for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * PI * 0.4, b = a - PI / 5; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(a) * r * 0.96, c + Math.sin(a) * r * 0.96); g.lineTo(c + Math.cos(b) * r * 0.5, c + Math.sin(b) * r * 0.5); g.closePath(); g.fillStyle = i === 0 || i === 4 ? 'rgba(255,255,255,.45)' : i === 1 ? 'rgba(255,255,255,.16)' : 'rgba(150,60,0,.16)'; g.fill(); } g.beginPath(); g.ellipse(c - r * 0.2, c - r * 0.42, r * 0.13, r * 0.26, 0.35, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); });
  const none = r => once('star0', 2 * r + 6, 2 * r + 6, () => { const c = r + 3; star5(c, c + 0.7, r, 'rgba(255,255,255,.8)', 0.5); star5(c, c, r, '#dcbf8c', 0.5); star5(c, c + 0.5, r * 0.8, '#e8d0a2', 0.5); });
  api.star = (x, y, full, r, z) => { const c = full ? big(r || 11.5) : none(r || 11.5), s = z || 1, w = c.width / k * s, h = c.height / k * s; g.drawImage(c, x - w / 2, y - h / 2, w, h); };
  api.mini = (x, y, full) => api.star(x, y, full, 3.6);

  // ---- signs on small buttons
  const pen = (c, w) => { g.strokeStyle = g.fillStyle = c; g.lineWidth = w || 1.8; g.lineCap = g.lineJoin = 'round'; }, path = (...p) => { g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); };
  const SIGN = {
    back() { path([1.6, -5], [-3.6, 0], [1.6, 5]); g.lineWidth = 2.6; g.stroke(); }, go() { path([-3, -5], [5, 0], [-3, 5]); g.closePath(); g.fill(); g.stroke(); },
    house() { path([-6.4, -0.4], [0, -6], [6.4, -0.4]); g.stroke(); path([-4.4, 0], [0, -3.8], [4.4, 0], [4.4, 5.4], [1.5, 5.4], [1.5, 1.8], [-1.5, 1.8], [-1.5, 5.4], [-4.4, 5.4]); g.closePath(); g.fill(); g.lineWidth = 0.8; g.stroke(); },
    loud() { path([-6, -1.8], [-3.6, -1.8], [-0.4, -4.8], [-0.4, 4.8], [-3.6, 1.8], [-6, 1.8]); g.closePath(); g.lineWidth = 1.2; g.fill(); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(0.6, 0, 3, -0.85, 0.85); g.stroke(); g.beginPath(); g.arc(0.8, 0, 5.8, -0.85, 0.85); g.stroke(); },
    mute() { g.globalAlpha = 0.75; path([-6, -1.8], [-3.6, -1.8], [-0.4, -4.8], [-0.4, 4.8], [-3.6, 1.8], [-6, 1.8]); g.closePath(); g.lineWidth = 1.2; g.fill(); g.stroke(); g.globalAlpha = 1; g.strokeStyle = '#ff5a50'; g.lineWidth = 1.9; path([2.4, -2.6], [6.6, 2.6]); g.stroke(); path([6.6, -2.6], [2.4, 2.6]); g.stroke(); },
    lock() { g.lineWidth = 1.5; g.strokeStyle = '#8d6b52'; g.beginPath(); g.arc(0, -1.2, 2.5, PI, 0); g.lineTo(2.5, 0.6); g.moveTo(-2.5, -1.2); g.lineTo(-2.5, 0.6); g.stroke(); round(-3.9, 0, 7.8, 6, 1.5); g.fillStyle = down(0, 6, '#ffd35e', '#d98a1c'); g.fill(); g.fillStyle = '#5a2a10'; g.beginPath(); g.arc(0, 2.5, 0.95, 0, 7); g.fill(); g.fillRect(-0.4, 2.6, 0.8, 1.8); }
  };
  api.sign = (name, x, y, c) => { if (!SIGN[name]) return false; g.save(); g.translate(x, y); pen(c || INK.w); SIGN[name](); g.restore(); return true; };

  // ---- buttons: thick, round, pressed they go down. [top, face, foot of the face, side, rim, words, small words]
  const KIND = { main: ['#fff0a8', '#ffcb3e', '#f59a1e', '#a4500e', '#ffe9a0', '#48180c', '#7c3408'], second: ['#ff8a78', '#e02a3c', '#b8142c', '#64081a', '#ffb9a0', '#fff6e3', '#ffdf96'], small: ['#8a5674', '#65304f', '#4c2140', '#250b20', '#b98aa4', '#fff1d6', '#ffd98c'] };
  api.face = kind => KIND[kind] || KIND.small;
  api.key = (x, y, w, h, kind, press) => { const c = KIND[kind] || KIND.small, m = 7, deep = Math.min(4, h * 0.12), r = kind === 'main' || kind === 'second' ? 10 : 7; lay(once('key' + kind + (press ? 1 : 0), w + 2 * m, h + 2 * m + 3, () => {
    g.translate(m, m); const d = press ? deep * 0.75 : 0; shade('rgba(14,2,10,.6)', press ? 1.6 : 3.4, press ? 0.6 : 2); round(0, d, w, h - d, r); g.fillStyle = c[3]; g.fill(); clear(); round(0, d, w, h - d, r); g.fillStyle = down(h - 9, 9, c[3], '#1d0713'); g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1;
    round(0, d, w, h - deep, r); g.fillStyle = down(d, h - deep, c[1], c[1], c[2]); g.fill(); round(0.5, d + 0.5, w - 1, h - deep - 1, r - 0.5); g.strokeStyle = c[4]; g.lineWidth = 0.9; g.globalAlpha = 0.75; g.stroke(); g.globalAlpha = 1;
    g.save(); round(1.6, d + 1.4, w - 3.2, (h - deep) * 0.46, r - 2); const q = down(d + 1.4, (h - deep) * 0.46, c[0], 'rgba(255,255,255,0)'); g.globalAlpha = 0.62; g.fillStyle = q; g.fill(); g.restore();
  }), x - m, y - m); return press ? deep * 0.75 : 0; };

  // ---- the name of the game: letters of painted wood, thick, with a light edge. z: height of a capital in units
  api.logoWidth = (t, z) => { ruler.font = `800 ${z / 0.62}px ${FONT}`; return ruler.measureText(t).width * 1.02; };
  api.logo = (t, cx, y, z) => { const f = z / 0.62, w = api.logoWidth(t, z), m = z * 0.3; lay(once('logo' + t + z + (widths.size > -1 && fontIn()), w + 2 * m, z * 1.9 + m, () => {
    g.font = `800 ${f}px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const L = [...t], at = []; let x = m; L.forEach((ch, i) => { at.push([ch, x, m + z + (i % 2 ? 0.035 : -0.035) * z, (i % 2 ? 1 : -1) * 0.03]); x += g.measureText(ch).width * 1.02; });
    const each = fn => at.forEach(([ch, a, b, r]) => { const h = g.measureText(ch).width / 2; g.save(); g.translate(a + h, b - z / 2); g.rotate(r); fn(ch, -h, z / 2); g.restore(); }), deep = z * 0.15;
    shade('rgba(16,2,10,.75)', z * 0.12, z * 0.06); each((ch, a, b) => { g.strokeStyle = '#3a0713'; g.lineWidth = z * 0.2; g.strokeText(ch, a, b + deep); }); clear(); for (let d = deep; d > 0; d -= 0.5) each((ch, a, b) => { g.strokeStyle = d > deep * 0.5 ? '#6d0d1c' : '#8f1426'; g.lineWidth = z * 0.15; g.strokeText(ch, a, b + d); });
    each((ch, a, b) => { g.strokeStyle = '#fff3d2'; g.lineWidth = z * 0.13; g.strokeText(ch, a, b); }); each((ch, a, b) => { g.strokeStyle = '#c4741a'; g.lineWidth = z * 0.03; g.strokeText(ch, a, b); const q = g.createLinearGradient(0, b - z * 1.05, 0, b + z * 0.2); q.addColorStop(0, '#fff2a6'); q.addColorStop(0.42, '#ffcf3f'); q.addColorStop(0.75, '#f7951d'); q.addColorStop(1, '#e0521c'); g.fillStyle = q; g.fillText(ch, a, b); });
    each((ch, a, b) => { g.save(); g.beginPath(); g.rect(a - z, b - z * 1.4, z * 4, z * 0.72); g.clip(); g.globalAlpha = 0.28; g.fillStyle = '#fff'; g.fillText(ch, a, b - z * 0.035); g.restore(); });
  }), cx - w / 2 - m, y - m); };
  let fontNow = false; const fontIn = () => { if (!fontNow && doc.fonts) fontNow = [...doc.fonts].some(f => /Baloo Sirk/.test(f.family) && f.status === 'loaded'); return fontNow ? 1 : 0; }; api.fontIn = fontIn;

  // ---- small things: a lamp chain, the caravan, a road
  api.lamps = (W, y, t, still) => { const n = Math.round(W / 13); for (let i = 0; i < n; i++) { const x = (i + 0.5) * W / n, on = still || (i + Math.floor(t * 2.4)) % 3, q = once('lamp' + (on ? 1 : 0), 14, 14, () => { const c = g.createRadialGradient(7, 7, 0.4, 7, 7, 6.8); c.addColorStop(0, on ? '#fff6cf' : '#ffd98a'); c.addColorStop(0.24, on ? '#ffd366' : '#c98a34'); c.addColorStop(0.36, on ? 'rgba(255,176,60,.42)' : 'rgba(255,150,40,.14)'); c.addColorStop(1, 'rgba(255,140,30,0)'); g.fillStyle = c; g.fillRect(0, 0, 14, 14); }); lay(q, x - 7, y - 7 + Math.abs((i % 8) - 3.5) * -0.5); } };
  api.van = (x, y, turn, flip) => { g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); shade('rgba(30,8,14,.5)', 1.8, 1); round(-11.5, -17, 20, 12.5, 3); g.fillStyle = '#d22238'; g.fill(); clear(); round(-11.5, -17, 20, 12.5, 3); g.fillStyle = down(-17, 12.5, '#f0485a', '#c91f34', '#9a1024'); g.fill(); round(-12.6, -18.6, 22.2, 3.4, 1.7); g.fillStyle = down(-18.6, 3.4, '#fff0a8', '#f0a52a'); g.fill(); g.fillStyle = '#ffd970'; g.fillRect(-11.5, -6.6, 20, 1); g.strokeStyle = '#6b4a3a'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(8.5, -6); g.lineTo(13.4, -5.4); g.stroke();
    round(-9, -14.4, 9, 6.8, 1.4); g.fillStyle = '#3a1420'; g.fill(); g.save(); g.clip(); g.fillStyle = '#b4531c'; g.beginPath(); g.arc(-4.3, -10.4, 4.2, 0, 7); g.fill(); g.fillStyle = '#efae4a'; g.beginPath(); g.arc(-3.6, -10, 2.7, 0, 7); g.fill(); g.fillStyle = '#2b1220'; for (const e of [-4.7, -2.5]) { g.beginPath(); g.arc(e, -10.7, 0.5, 0, 7); g.fill(); } g.beginPath(); g.ellipse(-3.5, -9.3, 0.8, 0.5, 0, 0, 7); g.fill(); g.restore(); round(2.6, -14.4, 3.8, 9.6, 1); g.fillStyle = '#fbe3b4'; g.fill(); g.fillStyle = '#b4731c'; g.beginPath(); g.arc(5.4, -9.4, 0.5, 0, 7); g.fill();
    for (const a of [-7, 4]) { g.save(); g.translate(a, -3); g.rotate(turn); g.fillStyle = '#4a2418'; g.beginPath(); g.arc(0, 0, 3.4, 0, 7); g.fill(); g.fillStyle = '#ffcf5a'; g.beginPath(); g.arc(0, 0, 2.3, 0, 7); g.fill(); g.strokeStyle = '#8a4a16'; g.lineWidth = 0.7; for (let i = 0; i < 3; i++) { g.rotate(PI / 3); g.beginPath(); g.moveTo(-2.4, 0); g.lineTo(2.4, 0); g.stroke(); } g.restore(); } g.restore(); };
  // a round of sawdust in the light of a lamp, for those who stand before the velvet
  api.sand = (x, y, r) => { g.save(); g.translate(x, y); g.scale(1, 0.15); const q = g.createRadialGradient(0, 0, r * 0.1, 0, 0, r); q.addColorStop(0, '#f0bf78'); q.addColorStop(0.72, '#c98a48'); q.addColorStop(0.94, '#8a5426'); q.addColorStop(1, '#6d0d1c'); g.fillStyle = '#5a0c1a'; g.beginPath(); g.arc(0, r * 0.16, r * 1.03, 0, 7); g.fill(); g.fillStyle = '#ffcf5a'; g.beginPath(); g.arc(0, r * 0.05, r * 1.03, 0, 7); g.fill(); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.restore(); };
  root.Look = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

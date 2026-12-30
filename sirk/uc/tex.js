/* All pictures that lie on things, painted in code. `made` holds them, so that they can be freed. */
import { CanvasTexture, DataTexture, RepeatWrapping, ClampToEdgeWrapping, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, NoColorSpace, RGBAFormat } from './vendor/three.js';

let seed = 7; export const sow = n => { seed = n; }; export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const made = [];
const keep = t => { made.push(t); return t; };
export const drop = t => { if (!t) return; const i = made.indexOf(t); if (i >= 0) made.splice(i, 1); t.dispose(); };
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const fromCanvas = (c, color, rx, ry, aniso) => { const t = new CanvasTexture(c); t.wrapS = rx === false ? ClampToEdgeWrapping : RepeatWrapping; t.wrapT = ry === false ? ClampToEdgeWrapping : RepeatWrapping; t.colorSpace = color ? SRGBColorSpace : NoColorSpace; t.anisotropy = aniso || 1; return keep(t); };
const fromData = (d, n) => { const t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return keep(t); };

// value noise that closes at its edges
const field = (n, cells) => { const g = Array.from({ length: cells * cells }, rnd), s = t => t * t * (3 - 2 * t); return (x, y) => { const u = x / n * cells, v = y / n * cells, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j), q = (p, r) => g[(p % cells) + cells * (r % cells)]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
const cloud = (n, first, octaves) => { const f = []; for (let i = 0; i < octaves; i++) f.push(field(n, first << i)); return (x, y) => { let v = 0, a = 1, s = 0; for (const g of f) { v += g(x, y) * a; s += a; a *= 0.55; } return v / s; }; };

export const noise = () => { // r big clouds, g small ones, b very fine, a other big ones
  const n = 128, d = new Uint8Array(n * n * 4), a = cloud(n, 4, 4), b = cloud(n, 8, 3), c = field(n, 64), e = cloud(n, 4, 3), k = v => Math.max(0, Math.min(255, ((v - 0.5) * 1.7 + 0.5) * 255));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; d[i] = k(a(x, y)); d[i + 1] = k(b(x, y)); d[i + 2] = c(x, y) * 255; d[i + 3] = k(e(x, y)); }
  return fromData(d, n);
};
export const strands = () => { // r how long the hair is here, g how light, b tufts
  const n = 256, d = new Uint8Array(n * n * 4), tuft = cloud(n, 8, 3), step = 4;
  for (let i = 0; i < d.length; i += 4) d[i + 3] = 255;
  for (let j = 0; j < n / step; j++) for (let i = 0; i < n / step; i++) {
    const x = (i + rnd()) * step, y = (j + rnd()) * step, h = 0.35 + 0.65 * rnd(), l = rnd(), R = 1.5 + rnd() * 1.5;
    for (let v = -4; v <= 4; v++) for (let u = -4; u <= 4; u++) { const X = (Math.floor(x) + u + n) % n, Y = (Math.floor(y) + v + n) % n, dx = Math.floor(x) + u - x, dy = Math.floor(y) + v - y, q = 1 - Math.sqrt(dx * dx + dy * dy) / R; if (q <= 0) continue; const k = (Y * n + X) * 4, w = h * Math.min(1, q * 1.7) * 255; if (w > d[k]) { d[k] = w; d[k + 1] = l * 255; } }
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = (y * n + x) * 4, t = tuft(x, y); d[k + 2] = Math.max(0, Math.min(255, ((t - 0.5) * 2 + 0.5) * 255)); d[k] *= 0.72 + 0.4 * Math.min(1, t * 1.1); }
  return fromData(d, n);
};
export const brush = () => { // strokes of a brush and small knocks, for painted wood and metal
  const n = 256, [c, g] = canvas(n, n); g.fillStyle = '#808080'; g.fillRect(0, 0, n, n);
  for (let i = 0; i < 900; i++) { const y = rnd() * n, x = rnd() * n, l = 30 + rnd() * 120, v = rnd() < 0.5 ? 60 : 200; g.strokeStyle = `rgba(${v},${v},${v},${0.05 + rnd() * 0.12})`; g.lineWidth = 0.6 + rnd() * 1.8; for (const o of [0, -n, n]) { g.beginPath(); g.moveTo(x + o, y); g.quadraticCurveTo(x + o + l / 2, y + rnd() * 5 - 2.5, x + o + l, y + rnd() * 3 - 1.5); g.stroke(); } }
  for (let i = 0; i < 160; i++) { const v = rnd() < 0.6 ? 40 : 220; g.fillStyle = `rgba(${v},${v},${v},${0.1 + rnd() * 0.3})`; g.beginPath(); g.ellipse(rnd() * n, rnd() * n, 0.5 + rnd() * 2, 0.5 + rnd(), rnd() * 3, 0, 7); g.fill(); }
  return fromCanvas(c, false, true, true, 2);
};
export const yarn = () => { // a twisted thread
  const n = 64, [c, g] = canvas(n, n); g.fillStyle = '#404040'; g.fillRect(0, 0, n, n);
  for (let k = -2; k < 5; k++) for (let i = 0; i < 9; i++) { const o = k * 32 + i * 3; const v = Math.round(70 + 185 * Math.sin(Math.PI * (i + 0.5) / 9) * (0.75 + 0.25 * rnd())); g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 3; g.beginPath(); g.moveTo(-4, o - 36); g.lineTo(n + 4, o + 36 - 4); g.stroke(); }
  return fromCanvas(c, false, true, true, 2);
};
export const sawdust = () => { // light and dark chips, footprints of many shows
  const n = 512, [c, g] = canvas(n, n), a = cloud(n, 4, 5), im = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = a(x, y), i = (y * n + x) * 4, k = 0.8 + v * 0.4 + (rnd() - 0.5) * 0.1; im.data[i] = 200 * k; im.data[i + 1] = 146 * k; im.data[i + 2] = 84 * k; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0);
  const COL = ['#f0cf95', '#e8bd7c', '#fbe3b4', '#a56f38', '#8a5a2c', '#c98f50', '#70451f'];
  for (let i = 0; i < 5200; i++) { const x = rnd() * n, y = rnd() * n, l = 1.2 + rnd() * rnd() * 6, w = 0.7 + rnd() * 1.3, t = rnd() * 6.3; g.fillStyle = COL[Math.floor(rnd() * COL.length)]; g.globalAlpha = 0.35 + rnd() * 0.5; for (const ox of [0, x > n - 8 ? -n : n]) { g.save(); g.translate(x + ox, y); g.rotate(t); g.fillRect(-l / 2, -w / 2, l, w); g.restore(); } }
  g.globalAlpha = 1; return fromCanvas(c, true, true, true, 4);
};

/* Zıpır's faces: a sheet of 4 x 2, each 256 x 256, painted on the front of a turned wooden ball.
   o: {skin, bird: only eyes, blush} by costume. */
export const FACES = ['calm', 'glad', 'afraid', 'dizzy', 'shut', 'sad', 'proud', 'soot'];
export const faces = (o, old) => {
  const S = 256, [c, g] = old ? [old, old.getContext('2d')] : canvas(S * 4, S * 2); sow(77);
  FACES.forEach((name, n) => {
    g.save(); g.translate((n % 4) * S, Math.floor(n / 4) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip();
    const sooty = name === 'soot', skin = o.skin; g.fillStyle = skin; g.fillRect(0, 0, S, S); g.translate(128, 132); g.scale(1.5, 1.5);
    const oval = (x, y, a, b, f, t) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, t || 0, 0, 7); g.fill(); }, line = (col, w, ...p) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); if (p.length === 6) g.quadraticCurveTo(p[2], p[3], p[4], p[5]); else for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
    const wide = name === 'afraid' || sooty, INK = '#1c1216';
    if (!o.bird) { // white make-up with a soft brushed edge, cheeks
      oval(0, 29, 40, 21, '#fffaf0'); oval(-30, -14, 18, 28, '#fffaf0'); oval(30, -14, 18, 28, '#fffaf0');
      for (const s of [-1, 1]) { const q = g.createRadialGradient(s * 58, 14, 2, s * 58, 14, 21); q.addColorStop(0, 'rgba(240,86,70,.95)'); q.addColorStop(0.6, 'rgba(240,96,80,.75)'); q.addColorStop(1, 'rgba(240,110,90,0)'); g.fillStyle = q; g.fillRect(s * 58 - 24, -10, 48, 48); }
      for (const s of [-1, 1]) { g.fillStyle = '#2b62c9'; g.beginPath(); g.moveTo(s * 30 - 7, -33); g.quadraticCurveTo(s * 30, -60, s * 30 + 7, -33); g.closePath(); g.fill(); g.beginPath(); g.moveTo(s * 30 - 5, 4); g.quadraticCurveTo(s * 30, 23, s * 30 + 5, 4); g.closePath(); g.fill(); }
    }
    if (o.bird) for (const s of [-1, 1]) { const q = g.createRadialGradient(s * 50, 10, 2, s * 50, 10, 18); q.addColorStop(0, 'rgba(250,140,90,.6)'); q.addColorStop(1, 'rgba(250,140,90,0)'); g.fillStyle = q; g.fillRect(s * 50 - 24, -14, 48, 48); }
    // grey smudges of ash, brushed on in streaks: his own face stays visible under them
    if (sooty) { g.fillStyle = 'rgba(96,88,86,.42)'; g.fillRect(-90, -100, 180, 200); for (const [x, y, r, k] of [[-44, 12, 26, 0.8], [38, 24, 24, 0.75], [8, -56, 34, 0.8], [-30, -52, 24, 0.7], [54, -30, 22, 0.7], [-62, -20, 20, 0.75], [4, 58, 26, 0.7], [-14, 24, 13, 0.55]]) { const q = g.createRadialGradient(x, y, r * 0.15, x, y, r); q.addColorStop(0, `rgba(82,78,80,${k})`); q.addColorStop(0.6, `rgba(92,87,88,${k * 0.7})`); q.addColorStop(1, 'rgba(100,95,95,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } g.globalAlpha = 0.4; for (let i = 0; i < 26; i++) { const x = (Math.sin(i * 12.9) * 0.5) * 140, y = (Math.sin(i * 7.7 + 1) * 0.5) * 130; line('#5a5557', 2 + (i % 3), x, y, x + 9 + (i % 5) * 2, y - 5 - (i % 4)); } g.globalAlpha = 1; }
    for (const s of [-1, 1]) {
      const x = s * 30;
      if (name === 'dizzy') { line(INK, 5, x - 9, -23, x + 9, -5); line(INK, 5, x + 9, -23, x - 9, -5); continue; }
      if (name === 'shut') { line(INK, 5, x - 11, -12, x, s * 0 - 22 + 18, x + 11, -12); continue; }
      if (name === 'glad') { line(INK, 6, x - 11, -9, x, -28, x + 11, -9); continue; }
      if (name === 'proud') { oval(x, -11, 10.5, 13, INK); oval(x + 3, -15, 3.4, 4, '#fff'); g.fillStyle = '#fffaf0'; g.fillRect(x - 13, -28, 26, 13); line(INK, 4.5, x - 12, -15, x, -17, x + 12, -14); continue; }
      if (wide) { oval(x, -13, 15, 20, INK); oval(x, -13, 13, 18, '#fffdf6'); oval(x + 1, -10, 5.5, 7, INK); oval(x + 3, -13, 1.8, 2.4, '#fff'); continue; }
      oval(x, -13, 10.5, 17, INK); oval(x + 3, -20, 3.6, 5, '#fff'); oval(x - 3.5, -6, 1.8, 2.4, 'rgba(255,255,255,.7)'); if (name === 'sad') { g.fillStyle = '#fffaf0'; g.beginPath(); g.moveTo(x - 14, -32); g.lineTo(x + 14, -32); g.lineTo(x + 14, s > 0 ? -16 : -26); g.lineTo(x - 14, s > 0 ? -26 : -16); g.fill(); }
    }
    if (!o.bird) for (const s of [-1, 1]) { const up = { afraid: -8, soot: -8, sad: -2, proud: -3, glad: -4 }[name] || 0, tilt = { afraid: -5, soot: -5, sad: -7, proud: 2, dizzy: -3 }[name] || 0; line('#4a2730', 4, s * 20, -46 + up + tilt, s * 31, -52 + up, s * 42, -45 + up - tilt); } // brows
    if (!o.bird) { // mouths
      if (name === 'glad' || name === 'calm' || name === 'proud') {
        const w = name === 'glad' ? 34 : 29, d = name === 'glad' ? 58 : 47; g.fillStyle = '#b3141f'; g.beginPath(); g.moveTo(-w, 22); g.quadraticCurveTo(0, 34, w, 22); g.quadraticCurveTo(w * 0.72, d, 0, d); g.quadraticCurveTo(-w * 0.72, d, -w, 22); g.fill();
        g.save(); g.clip(); g.fillStyle = '#fff6ea'; g.fillRect(-w, 21, w * 2, 12); oval(0, d + 1, 15, 10, '#ef7a76'); g.restore(); line('#7c0f18', 2.5, -w - 3, 19, -w, 23, -w + 4, 24); line('#7c0f18', 2.5, w + 3, 19, w, 23, w - 4, 24);
      }
      if (wide) { oval(0, 37, 15, 17, '#b3141f'); oval(0, 39, 11, 13, '#5c0a12'); oval(0, 47, 8, 5, '#ef7a76'); }
      if (name === 'dizzy') { g.strokeStyle = '#b3141f'; g.lineWidth = 7; g.beginPath(); g.moveTo(-28, 34); g.bezierCurveTo(-16, 22, -10, 46, 0, 34); g.bezierCurveTo(10, 22, 16, 46, 28, 34); g.stroke(); }
      if (name === 'shut') { line('#b3141f', 7, -24, 32, 0, 42, 24, 32); }
      if (name === 'sad') { line('#b3141f', 7, -26, 42, 0, 26, 26, 42); }
    }
    g.restore();
  });
  if (old) return null; return fromCanvas(c, true, false, false, 4);
};

/* Figures for the metre signs: 0 to 9 side by side. */
export const digits = () => { const [c, g] = canvas(512, 64); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#fff'; g.font = '900 58px "Trebuchet MS", "Arial Rounded MT Bold", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 10; i++) g.fillText(i, 25.6 + i * 51.2, 35); return fromCanvas(c, false, false, false, 4); };

/* Heads of the people in front of us, already out of focus. */
export const frontRow = () => {
  const W = 1024, H = 256, [c, g] = canvas(W, H), [b, q] = canvas(W, H);
  const person = (x, y, r, kind, rim) => {
    for (const o of [-W, 0, W]) {
      const X = x + o; if (X < -200 || X > W + 200) continue;
      const draw = (dx, dy, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(X + dx, y + dy, r * 0.82, r, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(X + dx, y + r * 2.25 + dy, r * 1.75, r * 1.45, 0, 0, 7); g.fill();
        if (kind === 1) { g.beginPath(); g.arc(X + dx - r * 1.02, y - r * 0.2 + dy, r * 0.36, 0, 7); g.arc(X + dx + r * 1.02, y - r * 0.2 + dy, r * 0.36, 0, 7); g.fill(); }
        if (kind === 2) { g.beginPath(); g.ellipse(X + dx, y - r * 0.7 + dy, r * 1.35, r * 0.24, 0, 0, 7); g.fill(); g.fillRect(X + dx - r * 0.68, y - r * 1.5 + dy, r * 1.36, r * 0.85); }
        if (kind === 3) { g.beginPath(); g.arc(X + dx, y - r * 1.15 + dy, r * 0.42, 0, 7); g.fill(); }
        if (kind === 4) { g.beginPath(); g.moveTo(X + dx - r * 0.62, y - r * 0.62 + dy); g.lineTo(X + dx + r * 0.1, y - r * 2 + dy); g.lineTo(X + dx + r * 0.66, y - r * 0.62 + dy); g.fill(); } };
      draw(0, 1, '#150a13');
    }
  };
  const L = [[50, 8, 25, 0], [128, 30, 19, 3], [196, 10, 24, 2], [276, 34, 18, 1], [340, 6, 25, 0], [420, 24, 21, 4], [500, 8, 25, 1], [574, 32, 19, 3], [646, 10, 24, 0], [724, 28, 20, 4], [800, 6, 26, 2], [880, 30, 19, 1], [956, 12, 24, 3]];
  for (const p of L) person(p[0], 88 + p[1], p[2], p[3], ['#ff9a4a', '#e07a3c', '#ffae5c', '#c8603c'][p[0] % 4]);
  // soft by many light copies: works in browsers without a blur of their own
  const soft = (from, to, n, R) => { to.globalCompositeOperation = 'lighter'; to.globalAlpha = 1 / n; for (let i = 0; i < n; i++) { const r = R * Math.sqrt((i + 0.5) / n), t = i * 2.39996; for (const o of [-W, 0, W]) to.drawImage(from, o + Math.cos(t) * r, Math.sin(t) * r); } };
  const [m, p2] = canvas(W, H); soft(c, p2, 16, 8); soft(m, q, 16, 7);
  return fromCanvas(b, true, true, false, 1);
};

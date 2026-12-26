/* Everybody who lives here, stands on the pavement or comes by at night. Feet at (0, 0), 100 units high.
   Letters: k child with a ball, s sleeper, f fish, l laundry, c cat, m musician, d dancer, w flowers, o duck, g grandpa,
   h carpets, p parrot, x dog, e baby. Not tenants: z night watchman, y courier, n drummer, j junk dealer, r rooster, u sheep.
   The same arguments always give the same picture: whoever waits is painted once and copied. */
const People = (function () {
'use strict';
const { TAU, INK, RED, clamp, mix, dark, rr, poly, line, arc, solid, glyph } = Draw;
/* A radius or a width below zero would stop the whole picture, and in a very small house one is quickly there. */
const box = (c, x, y, w, h, r, col) => { if (w > 0 && h > 0) Draw.box(c, x, y, w, h, r, col); }, disc = (c, x, y, r, col) => { if (r > 0) Draw.disc(c, x, y, r, col); }, oval = (c, x, y, a, b, col, rot) => { if (a > 0 && b > 0) Draw.oval(c, x, y, a, b, col, rot); };
const LOOKS = {
  k: [{ skin: '#f0b083', hair: '#4a2415', top: '#ff8a2a', legs: '#2f6fb5' }, { skin: '#c98254', hair: '#2b1322', top: '#38b36b', legs: '#7a3f9d' }, { skin: '#f6c39c', hair: '#d9772b', top: '#f2c230', legs: '#a33b3b' }],
  s: [{ skin: '#eaa67b', hair: '#3b2a4a', top: '#7fb4e6' }, { skin: '#d98f5f', hair: '#2b1322', top: '#9fd0a4' }, { skin: '#f6c39c', hair: '#8a5a3a', top: '#e8a3b8' }],
  f: [{ skin: '#eaa67b', hair: '#2b1322', top: '#d8453a', legs: '#3b2a4a' }, { skin: '#d98f5f', hair: '#6b6b78', top: '#2a8f8a', legs: '#3b2a4a' }],
  l: [{ skin: '#f6c39c', hair: '#c4421d', top: '#5cc0b0' }, { skin: '#e9a377', hair: '#5a3a24', top: '#f0a63a' }],
  m: [{ skin: '#d98f5f', hair: '#2b1322', top: '#5b3fa8', legs: '#2e2440' }, { skin: '#f0b083', hair: '#8a3f1b', top: '#2f7f4f', legs: '#2e2440' }],
  d: [{ skin: '#f0b083', hair: '#3b2a24', top: '#e23f6d', scarf: '#ffd34d' }, { skin: '#d98f5f', hair: '#3b2a24', top: '#1f8fc4', scarf: '#ff9a4d' }],
  w: [{ skin: '#f6c39c', hair: '#8a5a3a', top: '#6fae3a' }, { skin: '#e9a377', hair: '#d8d4dc', top: '#b06fd0' }],
  g: [{ skin: '#efb088', hair: '#ffffff', top: '#8a5a3a', legs: '#4a4a5a' }, { skin: '#d98f5f', hair: '#f2f2f2', top: '#4f7a6a', legs: '#4a4a5a' }, { skin: '#f6c39c', hair: '#e8e8ee', top: '#a8453a', legs: '#4a4a5a' }],
  h: [{ skin: '#d98f5f', hair: '#2b1322', top: '#1f9d8a', legs: '#5a3a24' }],
  e: [{ skin: '#f6c39c', hair: '#8a5a3a', top: '#ff9fb8', pram: '#3f8fb8' }, { skin: '#d98f5f', hair: '#2b1322', top: '#ffd34d', pram: '#8d5fc4' }, { skin: '#f0b083', hair: '#d9772b', top: '#9fd0a4', pram: '#d8574a' }],
  z: [{ skin: '#d98f5f', hair: '#2b1322', top: '#35689f', legs: '#26324a' }],
  y: [{ skin: '#eaa67b', hair: '#2b1322', top: '#ffb21a', legs: '#26324a' }],
  n: [{ skin: '#eaa67b', hair: '#2b1322', top: '#b3263a', legs: '#26324a' }],
  j: [{ skin: '#e9a377', hair: '#6b6b78', top: '#7a8a4a', legs: '#5a3a24' }]
};
const VARIED = { f: 2, l: 2, m: 2, d: 2, w: 2, h: 1, p: 1, o: 2 };

/* ---------- what moves in with somebody ------------------------------------------------------------------------- */
/* Half the width of a flat in units; House.layout sets it. The noise comes down at the far left, the smell goes up at the far
   right, so everything stands between -58 and 58, and the wall is free up to about -108. */
let span = 80;
const stages = new Map();
/* Where the furniture of a tenant stands inside its picture: x0, y0, x1, y1. test/furniture.js tells if something is cut off. */
const PICTURE = [-50, -101, 48, -69], PARTS = { any: [[-64, -115, 64, 3]], k: [[-69, -86, 69, 4]], s: [PICTURE, [-60, -49, 60, 2]], S: [PICTURE], l: [[-61, -55, -28, 2]], f: [[-64, -96, -27, 2], [30, -42, 62, 2]], c: [[-62, -73, -27, 2], [29, -17, 61, 2]], m: [[-66, -102, -27, 2], [33, -102, 61, 2]], d: [[-63, -103, -26, 2], [30, -103, 62, 2]], w: [[-72, -102, -23, 2], [30, -102, 65, 2]], h: [[-61, -97, -24, 4], [33, -97, 62, 4]] };
/** Painted once per tenant and size, a little paler than himself, then only copied. */
function furnish(c, t, a) {
  if (t === 's' && a.m === 'sleep' && !a.flat) t = 'S'; const room = a.wide || span, w = Math.max(58, Math.floor(clamp(room, 58, 84) / 4) * 4), slim = Math.min(1, room / 58), T = c.getTransform(), z = Math.pow(2, Math.ceil(Math.log2(Math.max(0.12, Math.hypot(T.a, T.b))) * 2 - 0.2) / 2), v = VARIED[t] ? 0 : (a.v || 0) % 3, key = [t, v, w, z.toFixed(2)].join(); let s = stages.get(key);
  if (!s) {
    if (stages.size > 60) stages.clear(); s = document.createElement('canvas'); s.width = Math.ceil(180 * z); s.height = Math.ceil(124 * z); const k = s.getContext('2d'); k.setTransform(z, 0, 0, z, 90 * z, 116 * z); if (HOME[t]) HOME[t](k, w, v);
    k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(255,240,222,.3)'; k.fillRect(0, 0, s.width, s.height); stages.set(key, s);
  }
  // only the corners where something stands are copied: that is most of what a full house costs. In a very narrow flat everything is pushed together
  (a.whole ? [[-90, -116, 90, 8]] : PARTS[t] || PARTS.any).forEach(([x0, y0, x1, y1]) => { const l = Math.floor((x0 + 90) * z), b = Math.floor((y0 + 116) * z), e = Math.min(s.width, Math.ceil((x1 + 90) * z)), f = Math.min(s.height, Math.ceil((y1 + 116) * z)); c.drawImage(s, l, b, e - l, f - b, (l / z - 90) * slim, b / z - 116, (e - l) / z * slim, (f - b) / z); });
}
const frame = (c, x, y, w, h, bg) => { box(c, x - 2.4, y - 2.4, w + 4.8, h + 4.8, 1.5, '#b0793f'); c.fillStyle = bg; c.fillRect(x, y, w, h); };
const pot = (c, x, y, w, h, col) => { poly(c, [[x - w / 2, y - h], [x + w / 2, y - h], [x + w * 0.36, y], [x - w * 0.36, y]], col || '#c86a3f'); c.fillStyle = dark(col || '#c86a3f', 0.16); c.fillRect(x - w / 2 - 1, y - h, w + 2, 3); };
const leaf = (c, x, y, r, len, col) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.36, -len * 0.5, 0, -len); c.quadraticCurveTo(-len * 0.36, -len * 0.5, 0, 0); c.fill(); c.restore(); };
const HOME = {
  k(c, w) {                                                 // a goal chalked on the wall
    const g = Math.min(w - 10, 64); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1; c.beginPath(); for (let x = -g; x <= g; x += 9) { c.moveTo(x, -82); c.lineTo(x, 0); } for (let y = -73; y < 0; y += 9) { c.moveTo(-g, y); c.lineTo(g, y); } c.stroke(); line(c, [[-g, 0], [-g, -82], [g, -82], [g, 0]], 4, '#fff');
    box(c, -g + 4, -17, 25, 17, 2, '#3f8fb8'); box(c, -g + 2, -20, 29, 5, 2, '#2f6f95'); disc(c, -g + 11, -23, 5, '#ffd34d'); box(c, -g + 18, -29, 9, 10, 1, RED);
  },
  s(c) { HOME.S(c); box(c, -57, -46, 7, 46, 3, '#8a4a24'); box(c, 50, -30, 7, 30, 3, '#8a4a24'); box(c, -52, -18, 104, 9, 2, '#a85f30'); box(c, -51, -28, 102, 12, 5, '#fff'); box(c, -50, -39, 32, 15, 7, '#dfe9f5'); c.fillStyle = '#6f9fd0'; c.beginPath(); c.moveTo(6, -17); c.lineTo(10, -34); c.quadraticCurveTo(30, -46, 38, -33); c.quadraticCurveTo(50, -34, 51, -17); c.fill(); },
  S(c) { frame(c, 12, -96, 32, 23, '#33427e'); disc(c, 24, -84, 6.4, '#ffe9a8'); disc(c, 27, -86, 5.4, '#33427e'); [[36, -90], [39, -80], [17, -78]].forEach((p) => disc(c, p[0], p[1], 1.1, '#fff')); disc(c, -38, -82, 9, '#e2705a'); disc(c, -38, -82, 7, '#fff'); line(c, [[-38, -82], [-38, -87]], 1.4, INK); line(c, [[-38, -82], [-34.6, -80]], 1.4, INK); },
  f(c) {                                                    // the stove stands under his pan
    box(c, 32, -36, 27, 36, 2, '#e8e4ec'); c.fillStyle = '#c9c2d2'; c.fillRect(54, -36, 5, 36); box(c, 36, -25, 16, 17, 2, '#4b3f63'); c.fillStyle = '#f0a92e'; c.fillRect(38, -14, 12, 3.4); [38, 44, 50].forEach((x) => disc(c, x, -31, 1.7, INK)); box(c, 34, -39, 23, 3, 1, INK);
    box(c, -59, -31, 28, 31, 2, '#c08a55'); box(c, -61, -34, 32, 5, 1.5, '#8a5a34'); c.fillStyle = '#a87240'; c.fillRect(-46, -28, 1.6, 27); oval(c, -51, -37, 7, 3.4, '#8fb0c4'); poly(c, [[-45, -37], [-40, -41], [-40, -33]], '#7a9ab0'); disc(c, -36, -37, 3.6, '#ffe14d'); disc(c, -32, -36.6, 3.2, '#f2c830');
    line(c, [[-60, -92], [-30, -92]], 2, '#8a5a34'); line(c, [[-55, -92], [-55, -77]], 1.8, INK); disc(c, -55, -74, 4, INK); line(c, [[-46, -92], [-46, -82]], 1.8, INK); box(c, -49.4, -83, 6.8, 12, 1.4, '#8f9ab0'); [[-37, -88], [-35.4, -83], [-38, -79], [-35.6, -75]].forEach((p) => disc(c, p[0], p[1], 3, '#fff8ea'));
  },
  l(c) { box(c, -59, -37, 29, 37, 3, '#f7f5fb'); c.fillStyle = '#d5d0e0'; c.fillRect(-35, -34, 5, 34); disc(c, -46, -17, 10, '#8f9ab8'); disc(c, -46, -17, 7.4, '#7fc4e6'); oval(c, -46, -13, 6, 3, '#fff'); box(c, -56, -34, 11, 4, 1, '#7a86b0'); box(c, -56, -50, 9, 13, 2, '#7fb4e6'); box(c, -54, -53, 5, 4, 1, RED); box(c, -44, -47, 8, 10, 2, '#ffd34d'); },
  c(c) {                                                    // scratching post and a dish
    box(c, -58, -5, 28, 5, 2, '#a87a4a'); box(c, -49, -64, 10, 60, 2, '#d9b98a'); c.fillStyle = '#b9925e'; for (let y = -60; y < -6; y += 6) c.fillRect(-49, y, 10, 2); box(c, -60, -70, 32, 7, 3.4, '#8d74c4'); line(c, [[-33, -64], [-33, -50]], 1.2, INK); disc(c, -33, -47, 3.6, '#e2705a'); poly(c, [[32, -8], [58, -8], [54, 0], [36, 0]], '#e2705a'); oval(c, 45, -8, 13, 2.6, '#8a4a34'); line(c, [[38, -11], [50, -11]], 1.6, '#fff'); [41, 44.6, 48].forEach((x) => line(c, [[x, -14], [x, -8.6]], 1.4, '#fff'));
  },
  m(c) {                                                    // an old gramophone
    box(c, -58, -24, 28, 3, 1, '#8a5a34'); [-55, -36].forEach((x) => c.fillRect(x, -22, 3, 22)); box(c, -56, -35, 23, 11, 2, '#a85f30'); oval(c, -44, -36, 11, 2.8, INK); c.fillStyle = '#e8b84a'; c.beginPath(); c.moveTo(-45, -38); c.quadraticCurveTo(-47, -56, -38, -60); c.lineTo(-29, -76); c.quadraticCurveTo(-50, -84, -62, -70); c.lineTo(-50, -58); c.quadraticCurveTo(-52, -44, -48, -37); c.fill(); oval(c, -45.6, -74, 17, 6, '#c4902e', -0.24);
    frame(c, 38, -96, 18, 22, '#8d74c4'); glyph(c, 4, 47, -84, 7, '#fff');
  },
  d(c) {                                                    // tea is always ready
    c.fillStyle = '#8a5a34'; c.fillRect(-55, -22, 3, 22); c.fillRect(-35, -22, 3, 22); poly(c, [[-60, -25], [-28, -25], [-28, -14], [-34, -19], [-39, -13], [-44, -19], [-49, -13], [-54, -19], [-60, -14]], '#fff'); oval(c, -49, -31, 8, 6, '#c96a4a'); box(c, -53, -46, 8, 10, 3, '#c96a4a'); box(c, -55, -37, 12, 3, 1, '#a34f34'); line(c, [[-42, -33], [-37, -38]], 2.6, '#c96a4a'); poly(c, [[-37, -35], [-31, -35], [-32.4, -30], [-31.4, -25], [-36.6, -25], [-35.6, -30]], '#c8452e');
    frame(c, 35, -97, 22, 25, '#f7ecd8'); disc(c, 42, -87, 4, '#d98f5f'); disc(c, 50, -86, 4, '#f0b083'); box(c, 37.6, -83, 8, 11, 2, INK); box(c, 46, -82, 8.6, 10, 2, '#fff');
  },
  w(c) {                                                    // she waters the big one beside her
    pot(c, 48, 0, 20, 15); [[-0.9, 20], [-0.35, 26], [0.3, 25], [0.85, 19]].forEach((p) => leaf(c, 48, -14, p[0], p[1], p[0] < 0 ? '#5aa04a' : '#48883c')); disc(c, 40, -34, 4, '#ff8ca3'); disc(c, 56, -33, 4, '#ffd34d');
    pot(c, -46, 0, 22, 18, '#d99a4a'); [[-0.8, 32], [-0.3, 46], [0.2, 50], [0.7, 34]].forEach((p, i) => leaf(c, -46, -17, p[0], p[1], i % 2 ? '#48883c' : '#62a850')); box(c, -58, -80, 26, 3.4, 1, '#8a5a34'); pot(c, -52, -80, 9, 8); pot(c, -39, -80, 9, 8, '#7fa8c8'); [-54, -50].forEach((x) => disc(c, x, -90, 3.4, '#e8574a')); leaf(c, -39, -87, -0.4, 13, '#5aa04a'); leaf(c, -39, -87, 0.4, 13, '#48883c');
  },
  o(c) {                                                    // bathroom tiles, a towel, and a small rubber person for the bath
    c.strokeStyle = 'rgba(120,180,214,.55)'; c.lineWidth = 1.4; c.beginPath(); for (let x = -58; x <= 58; x += 14.5) { c.moveTo(x, -62); c.lineTo(x, 0); } for (let y = -62; y < 0; y += 12.4) { c.moveTo(-58, y); c.lineTo(58, y); } c.stroke(); box(c, -60, -65, 120, 4, 1, '#7fb8d8'); line(c, [[-56, -90], [-34, -90]], 2, '#8f9ab0'); box(c, -54, -90, 17, 26, 2, '#ff9fb8'); c.fillStyle = '#fff'; c.fillRect(-54, -72, 17, 3);
  },
  g(c) {                                                    // his armchair and the radio that never helped
    solid(c, (k) => rr(k, -36, -70, 72, 66, 15), '#b9604a', -6); box(c, -30, -64, 58, 44, 10, '#cf7a5e'); solid(c, (k) => rr(k, -44, -38, 17, 36, 7), '#b9604a', -3); solid(c, (k) => rr(k, 27, -38, 17, 36, 7), '#b9604a', -3); box(c, -30, -26, 60, 15, 5, '#cf7a5e'); [-36, 32].forEach((x) => box(c, x, -4, 5, 4, 1, '#6b3a1a'));
    if (c) { box(c, 36, -74, 24, 3, 1, '#8a5a34'); box(c, 38, -88, 20, 14, 2, '#a85f30'); disc(c, 44, -81, 4.4, '#e8d2a4'); c.fillStyle = '#e8d2a4'; c.fillRect(51, -85, 5, 3); disc(c, 53.4, -78.6, 1.6, '#e8d2a4'); line(c, [[56, -88], [60, -99]], 1.2, INK); }
  },
  h(c) {                                                    // thirty-nine more of them
    [[-52, 78, '#b3263a', '#ffd34d'], [-41, 64, '#2a4f9a', '#fff6e6'], [-31, 50, '#3f8459', '#ffd34d']].forEach((r) => { box(c, r[0] - 5.6, -r[1], 11.2, r[1], 3, r[2]); c.fillStyle = r[3]; [0.16, 0.24, 0.78, 0.86].forEach((k) => c.fillRect(r[0] - 5.6, -r[1] * k - 2, 11.2, 2.4)); oval(c, r[0], -r[1], 5.6, 2.8, '#e8b36a'); arc(c, r[0], -r[1], 2.6, 0, 5, 1.2, r[2]); });
    box(c, 36, -94, 23, 34, 1, '#c8503f'); c.strokeStyle = '#ffd34d'; c.lineWidth = 1.6; c.strokeRect(39, -91, 17, 28); poly(c, [[47.5, -88], [54, -77], [47.5, -66], [41, -77]], '#fff6e6'); poly(c, [[47.5, -83], [51, -77], [47.5, -71], [44, -77]], '#2a4f9a'); for (let x = 37; x < 59; x += 3.4) line(c, [[x, -60], [x, -56]], 1, '#fff6e6');
  },
  p(c) {                                                    // his stage
    [-1, 1].forEach((s) => { c.fillStyle = s < 0 ? '#d8574a' : '#c0483e'; c.beginPath(); c.moveTo(s * 59, -106); c.lineTo(s * 20, -106); c.quadraticCurveTo(s * 32, -66, s * 47, -52); c.quadraticCurveTo(s * 44, -26, s * 48, 0); c.lineTo(s * 59, 0); c.fill(); c.fillStyle = 'rgba(46,26,64,.14)'; [52, 46].forEach((x) => c.fillRect(s * x - 1, -104, 2, x > 50 ? 104 : 46)); box(c, s * 47 - 5, -55, 12, 4.4, 2, '#ffd34d'); }); box(c, -60, -109, 120, 6, 2, '#ffd34d');
    line(c, [[33, -1], [33, -52]], 2, INK); oval(c, 33, -1.4, 8, 2, INK); oval(c, 29, -55, 5, 3.6, '#4b3f63', 0.5);
  },
  x(c) {                                                    // his house in the house
    poly(c, [[-44, -52], [0, -98], [44, -52], [44, 0], [-44, 0]], '#c98a4b'); c.fillStyle = 'rgba(46,26,64,.12)'; for (let y = -46; y < 0; y += 10) c.fillRect(-44, y, 88, 1.6); c.fillStyle = '#6b4a5a'; c.beginPath(); c.moveTo(-28, 0); c.lineTo(-28, -40); c.arc(0, -40, 28, Math.PI, 0); c.lineTo(28, 0); c.fill(); line(c, [[-51, -47], [0, -101], [51, -47]], 9, '#b9473a'); box(c, -9, -84, 18, 5, 2.4, '#fff'); [[-9, -84], [-9, -79], [9, -84], [9, -79]].forEach((p) => disc(c, p[0], p[1], 3.2, '#fff')); poly(c, [[-59, -9], [-39, -9], [-42, 0], [-56, 0]], '#4d8fa0'); oval(c, -49, -9, 10, 2.4, '#8a5a34');
  },
  e(c) {                                                    // a mobile over the pram, bricks and a bear
    line(c, [[-6, -112], [-6, -101]], 1.4, INK); arc(c, -6, -85, 17, Math.PI * 1.15, Math.PI * 1.85, 2.4, '#e2705a'); [[-22, -92, 9], [-6, -101, 11], [10, -92, 8]].forEach((p) => line(c, [[p[0], p[1]], [p[0], p[1] + p[2]]], 1, INK)); disc(c, -22, -79, 4.6, '#ffd34d'); disc(c, -19.6, -80, 3.8, '#fbeee0'); poly(c, [[-6, -92], [-4.4, -88], [0, -88], [-3.4, -85], [-2, -81], [-6, -83.6], [-10, -81], [-8.6, -85], [-12, -88], [-7.6, -88]], '#7fb4e6'); disc(c, 10, -81, 4, '#ff8ca3');
    box(c, -60, -11, 11, 11, 1.5, '#e2705a'); box(c, -49, -11, 11, 11, 1.5, '#5a9fb5'); box(c, -55, -22, 11, 11, 1.5, '#ffd34d'); disc(c, 54, -7, 7, '#a8693f'); disc(c, 54, -18, 5.6, '#b9774a'); disc(c, 50, -23, 2.4, '#a8693f'); disc(c, 58, -23, 2.4, '#a8693f');
  }
};

/* ---------- faces and bodies ------------------------------------------------------------------------------------------ */
/** Face around (0, 0), about 40 units wide. m: calm happy sad mad held sleep shock fear hope */
function face(c, m, t, o) {
  const blink = o.blink !== undefined ? o.blink : Math.sin(t * 0.8 + (o.seed || 0) * 2.1) > 0.985, shut = m === 'sleep' || m === 'happy' || (blink && m === 'calm'), wide = m === 'held' || m === 'shock' || m === 'fear', ly = (o.lookY || 0) * 2.6;
  if (m === 'mad') { c.globalAlpha = 0.34; oval(c, 0, 4, 19, 15, RED); c.globalAlpha = 1; }
  [-1, 1].forEach((s) => {
    const x = s * 8.6, y = -2;
    if (shut) arc(c, x, m === 'sleep' ? y - 2 : y + 2, 4, m === 'sleep' ? 0.25 : Math.PI + 0.25, m === 'sleep' ? Math.PI - 0.25 : TAU - 0.25, 2.6, INK);
    else {
      const big = wide ? 6.8 : m === 'hope' ? 6.2 : 5.4;
      oval(c, x, y, big * 0.92, big, '#ffffff');
      disc(c, x + (o.look || 0) * 2 + (m === 'mad' ? -s * 1.2 : 0), y + (ly || (m === 'sad' ? -1.8 : m === 'held' ? 1.8 : 0.4)), m === 'shock' || m === 'fear' ? 2.1 : m === 'hope' ? 3.5 : 2.8, INK);
      if (m === 'hope') disc(c, x + (o.look || 0) * 2 + 1.2, y + ly - 1.2, 1.2, '#ffffff');
      if (m === 'sad' && o.lid) { c.fillStyle = o.lid; c.beginPath(); c.ellipse(x, y, big, big + 0.4, s * 0.3, Math.PI, 0); c.fill(); arc(c, x, y + 7.4, 3.6, 0.5, Math.PI - 0.5, 1.4, dark(o.lid, 0.34)); }
    }
    if (o.glasses) arc(c, x, y, 7.8, 0, TAU, 1.9, INK);
    const by = y - (wide ? 13 : m === 'mad' ? 7 : m === 'hope' ? 11 : 9.6), tilt = m === 'mad' ? 4 : m === 'sad' || m === 'fear' ? -3.4 : 0;
    if (m !== 'sleep') line(c, [[x + s * 5, by - tilt * 0.5], [x - s * 4.4, by + tilt]], 3, o.brow);
  });
  const y = 13;
  if (m === 'happy') { c.fillStyle = '#6b1322'; c.beginPath(); c.moveTo(-8, y - 3); c.lineTo(8, y - 3); c.quadraticCurveTo(7, y + 6, 0, y + 6); c.quadraticCurveTo(-7, y + 6, -8, y - 3); c.fill(); c.fillStyle = '#fff'; c.fillRect(-6, y - 3, 12, 2.6); }
  else if (m === 'mad') { const k = 5 + Math.sin(t * 17) * 1.6; box(c, -9, y - 3, 18, k + 4, 4, '#6b1322'); c.fillStyle = '#fff'; c.fillRect(-6.6, y - 3, 13.2, 2.4); if (k > 5) { c.fillStyle = '#ff7d95'; c.fillRect(-4, y + k - 2, 8, 2.4); } }
  else if (m === 'held' || m === 'shock') oval(c, 0, y + 1, 4, 5, '#6b1322');
  else if (m === 'fear') { line(c, [[-8, y + 2], [-4, y - 1], [0, y + 2.4], [4, y - 1], [8, y + 2]], 2.7, '#6b1322'); const f = (t * 0.9) % 1; c.globalAlpha = 1 - f; oval(c, 20, -14 + f * 16, 2.6, 4, '#6cb8ee'); c.globalAlpha = 1; }
  else if (m === 'sleep') oval(c, 0, y, 2.6 + Math.sin(t * 2.2) * 1, 3 + Math.sin(t * 2.2) * 1.4, '#6b1322');
  else if (m === 'sad') arc(c, 0, y + 5, 6, Math.PI + 0.5, TAU - 0.5, 2.7, '#6b1322');
  else arc(c, 0, y - 4, 7, 0.5, Math.PI - 0.5, 2.7, '#6b1322');
  if (m === 'happy' || m === 'hope') { disc(c, -15, 7, 3.4, 'rgba(226,65,46,.28)'); disc(c, 15, 7, 3.4, 'rgba(226,65,46,.28)'); }
  if (o.nose !== 0) oval(c, 0.5, 5, 4.4, 4, o.noseColor);
  if (o.beard) { c.fillStyle = o.beard; c.beginPath(); c.moveTo(-20, 4); c.quadraticCurveTo(-19, 32, 0, 33); c.quadraticCurveTo(19, 32, 20, 4); c.quadraticCurveTo(12, 9, 9, 9); c.quadraticCurveTo(0, 5, -9, 9); c.quadraticCurveTo(-12, 9, -20, 4); c.fill(); if (m === 'happy') { c.fillStyle = '#6b1322'; c.beginPath(); c.moveTo(-7, 13); c.lineTo(7, 13); c.quadraticCurveTo(5, 21, 0, 21); c.quadraticCurveTo(-5, 21, -7, 13); c.fill(); } else if (m === 'sad') arc(c, 0, 19.6, 4.4, Math.PI + 0.4, TAU - 0.4, 2.4, '#6b1322'); else oval(c, 0, 16.5, 4.6, m === 'mad' || wide ? 5 : 2.4 + (m === 'sleep' ? Math.sin(t * 2.2) * 1.2 : 0), '#6b1322'); }
  if (o.mustache) { const b = o.mustache, q = m === 'mad' ? Math.sin(t * 17) * 1.2 : 0; c.fillStyle = o.hair; c.beginPath(); c.moveTo(0, 7); c.bezierCurveTo(8 * b, 6, 12 * b, 12, 18 * b, 8 - q); c.bezierCurveTo(15 * b, 17, 4, 16, 0, 12); c.bezierCurveTo(-4, 16, -15 * b, 17, -18 * b, 8 + q); c.bezierCurveTo(-12 * b, 12, -8 * b, 6, 0, 7); c.fill(); }
}
/* Small things that leave somebody: notes, puffs, drops. f runs from 0 to 1. */
const note = (c, x, y, f, col) => { c.globalAlpha = Math.sin(f * Math.PI) * 0.9; glyph(c, 4, x + Math.sin(f * 6) * 4, y - f * 26, 6.4, col); c.globalAlpha = 1; };

/** One person, feet at (0, 0), 100 units high. type: letter of a tenant, or 'z' watchman, 'y' courier, 'n' drummer, 'j' junk dealer, 'r' rooster, 'u' sheep.
    a: { m: mood, t: seconds, v: variant, room: in a flat (with his furniture), wide: half the width of that flat, bare: without furniture, act: does his thing now, swing: how far the legs hang back (-1..1),
         night, look: -1..1, lookY: -1 up .. 1 down, of: what he fears (1 2 4 8), blink: true / false (left out: now and then), sit: on the bench } */
function tenant(c, type, a) {
  const m = a.m, t = a.t, act = a.act, home = a.room && !a.flat, own = home && !a.bare;
  if (own && (HOME[type])) furnish(c, type, a);
  if (type === 's' && m === 'sleep' && home) return bed(c, a);
  if (type === 'c') return cat(c, a);
  if (type === 'o') return duck(c, a);
  if (type === 'p') return parrot(c, a);
  if (type === 'x') return dog(c, a);
  if (type === 'e') return baby(c, a);
  if (type === 'r') return rooster(c, a);
  if (type === 'u') return sheep(c, a);
  const L = LOOKS[type][(a.v || 0) % LOOKS[type].length], skin = L.skin, sw = a.swing || 0, held = m === 'held', mad = m === 'mad', small = type === 'k', chair = type === 'g' && m === 'sleep' && home;
  c.save(); if (small) c.scale(0.84, 0.84);
  const bob = held ? 0 : Math.sin(t * 2.2 + (a.v || 0)) * 0.8, dress = type === 'l' || type === 'd' || type === 'w', doing = act && !a.night, sniff = type === 'l' && m === 'happy' && home ? Math.max(0, Math.sin(t * 1.5)) : 0;
  const dancing = type === 'd' && doing;
  if (dancing) { c.translate(Math.sin(t * 4.5) * 5, -Math.abs(Math.sin(t * 9)) * 7); c.rotate(Math.sin(t * 9) * 0.09); }
  if (chair) c.translate(0, -7); if (mad) c.translate(Math.sin(t * 40) * 1.1, 0); if (m === 'fear') c.translate(Math.sin(t * 31) * 0.8, 1.5); if (a.sit) c.translate(0, 9);
  // things behind the body
  if (type === 'h') { c.save(); c.translate(17, -58); c.rotate(-0.22 + sw * 0.2); box(c, -9, -42, 19, 84, 5, '#b3263a'); c.fillStyle = '#ffd34d'; [-34, -18, 14, 30].forEach((y) => c.fillRect(-9, y, 19, 3.4)); c.fillStyle = '#2a4f9a'; c.fillRect(-9, -8, 19, 14); oval(c, 0.5, -42, 9.5, 4.6, '#e8b36a'); arc(c, 0.5, -42, 4.6, 0, 5, 1.6, '#b3263a'); c.restore(); }
  if (type === 'j') { solid(c, (k) => { k.moveTo(4, -56); k.quadraticCurveTo(42, -62, 40, -26); k.quadraticCurveTo(38, -8, 16, -10); k.closePath(); }, '#c9a063', -5); line(c, [[34, -52], [44, -66]], 3, '#8f9ab0'); oval(c, 45, -68, 6, 4, '#8f9ab0', -0.7); }
  // legs
  const fx = held ? sw * 13 + Math.sin(t * 11) * 2 : 0, leg = dress || small ? skin : (L.legs || L.top), tap = type === 'm' && doing ? Math.max(0, Math.sin(t * 6.5)) * 5 : 0;
  [-8, 8].forEach((x, i) => { const kick = held ? Math.sin(t * 11 + i * 2.4) * 4 : 0, fy = a.sit ? -13 : chair ? 3 : -4, out = chair ? (i ? 5 : -5) : 0; line(c, [[x, -24], [x + fx + kick + out, fy - (i ? tap * 0.4 : 0)]], 9, leg); if (chair) oval(c, x + out, fy, 6, 6.6, INK); else oval(c, x + fx + kick + (i ? 2 : -2), fy + 1.4 - (i ? tap * 0.5 : 0), 7.2, 3.8, INK, i ? -tap * 0.08 : 0); });
  // body
  const w = dress ? 24 : type === 'g' || type === 'f' || type === 'h' ? 21 : 18, body = (k) => { k.moveTo(-13, -52 + bob); k.lineTo(13, -52 + bob); k.quadraticCurveTo(w + 1, -34, w, -17); k.quadraticCurveTo(0, -12, -w, -17); k.quadraticCurveTo(-w - 1, -34, -13, -52 + bob); };
  solid(c, body, L.top);
  if (type === 's') { c.save(); c.beginPath(); body(c); c.clip(); c.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -18; x < 20; x += 9) c.fillRect(x, -56, 3, 44); c.restore(); }
  if (type === 'f') { box(c, -12, -46 + bob, 24, 32, 4, '#fff'); box(c, -7, -30, 14, 8, 2, '#e8e2ea'); }
  if (small) { c.save(); c.beginPath(); body(c); c.clip(); c.fillStyle = L.legs; c.fillRect(-26, -29, 52, 16); c.fillStyle = '#fff'; c.fillRect(-26, -42 + bob, 52, 4); c.restore(); line(c, [[-8, -20], [-8 + fx * 0.3, -15]], 10, L.legs); line(c, [[8, -20], [8 + fx * 0.3, -15]], 10, L.legs); }
  if (type === 'g') { box(c, -6, -51 + bob, 12, 34, 2, '#f7ecd8'); line(c, [[0, -44], [0, -20]], 1.6, L.top); }
  if (type === 'd') { [[-14, -26], [0, -22], [13, -27], [-7, -36], [8, -38]].forEach((p) => { disc(c, p[0], p[1], 2.8, '#fff'); disc(c, p[0], p[1], 1.1, '#ffd34d'); }); }
  if (type === 'w') { box(c, -9, -47 + bob, 18, 28, 4, '#fff6e6'); disc(c, 0, -30, 3.2, '#ff8ca3'); disc(c, 0, -30, 1.2, '#ffd34d'); }
  if (type === 'z' || type === 'y') { line(c, [[0, -48], [0, -18]], 1.8, dark(L.top)); if (type === 'z') { disc(c, 11, -25, 3, '#ffd34d'); line(c, [[11, -22], [11, -16]], 1.8, '#ffd34d'); } }
  if (type === 'm') { box(c, -4.5, -51 + bob, 9, 34, 2, '#f7ecd8'); }
  if (type === 'j') { box(c, -12, -50 + bob, 9, 33, 2, '#5a6636'); box(c, 4, -50 + bob, 9, 33, 2, '#5a6636'); }
  // arms: hands of the two sides
  const fear = m === 'fear', free = held || fear; let l = [-24, -26], r = [24, -26];
  const beat = doing ? Math.sin(t * 13) : 0;
  if (held) { l = [-25, -76 + Math.sin(t * 11) * 3]; r = [25, -76 - Math.sin(t * 11) * 3]; }
  else if (dancing) { l = [-27, -66 + Math.sin(t * 9) * 5]; r = [28, -88 + Math.sin(t * 9 + 1) * 6]; }
  else if (mad) { l = [-27, -60 + Math.sin(t * 24) * 6]; r = [27, -60 - Math.sin(t * 24) * 6]; }
  else if (m === 'happy') { l = [-25, -32]; r = [25, -34]; }
  else if (m === 'sad') { l = [-19, -18]; r = [19, -18]; }
  else if (m === 'hope') { l = [-9, -40]; r = [9, -40]; }
  else if (m === 'shock') { l = [-22, -56]; r = [22, -56]; }
  if (chair) { l = [-12, -28 + bob * 2]; r = [12, -28 + bob * 2]; }
  if (fear) { l = a.of === 8 ? [-14, -99] : [-25, -73]; r = a.of === 8 ? [14, -99] : a.of === 2 ? [24, -58] : [25, -73]; }
  if (type === 'm') { l = [-19, -29]; r = [25, -47]; if (act) l = [-9 + beat * 3, -31 + beat * 5]; }
  if (type === 'f' && !free) r = [24, -40 - Math.abs(beat) * 4];
  if (type === 'w' && !free) r = [25, -38 - (doing ? 5 + Math.sin(t * 2.4) * 2 : 0)];
  if (type === 'l' && !free && !mad) { if (sniff || (m === 'happy' && home)) { l = [-10, -43 - sniff * 12]; r = [10, -43 - sniff * 12]; } else { l = [-16, -29]; r = [16, -29]; } }
  if (type === 'h' && !free) { r = [15, -46]; if (m === 'happy') l = [-27, -42 + Math.sin(t * 2.6) * 4]; }
  if (type === 'k' && !free && !mad) r = a.room ? [23, -38 + beat * 5] : [15, -28];
  if (type === 'n') { l = [-21, -40 + beat * 9]; r = [21, -40 - beat * 9]; }
  const sleeve = dress || small ? skin : L.top;
  const arm = (s, h) => { line(c, [[s * 13, -46 + bob], [(s * 15 + h[0]) / 2 + s * 5, (-46 + h[1]) / 2 + 3], h], 7.4, sleeve); disc(c, h[0], h[1], 4.6, skin); };
  if (type !== 'm') arm(-1, l);
  arm(1, r);
  // things in the hands
  if (type === 'm') {
    c.save(); c.translate(-4, -29); c.rotate(-0.42 + (doing ? Math.sin(t * 3.2) * 0.05 : 0));
    box(c, 6, -3, 46, 5.4, 2, '#6b3a1a'); for (let i = 0; i < 4; i++) box(c, 42 + (i % 2) * 5, i < 2 ? -7 : 2.4, 2.6, 5, 1, INK);
    solid(c, (k) => { k.ellipse(-4, 0, 17, 12.5, 0, 0, TAU); }, '#d98a35', -4); oval(c, -4, 0, 12, 8.5, '#f3c98a'); disc(c, 1, 0, 2.6, INK);
    line(c, [[-13, -1], [48, -1.6 + beat * 0.7]], 0.9, INK); line(c, [[-13, 1], [48, 0.6 - beat * 0.7]], 0.9, INK); c.restore(); arm(-1, l);
    if (doing && home) [0, 0.5].forEach((k) => note(c, 34 + k * 16, -58 - k * 6, (t * 0.7 + k) % 1, '#7b45d6'));
  }
  if (type === 'f') {
    if (doing && own) { const q = 1 + Math.sin(t * 19) * 0.25; [38, 45, 52].forEach((x, i) => oval(c, x, -41, 2.4, 3.6 * (i % 2 ? q : 2 - q), i % 2 ? '#ffd34d' : '#ff8a2a')); }
    c.save(); c.translate(r[0], r[1]); c.rotate(held ? 0.5 : beat * 0.07); box(c, 0, -2, 12, 4, 2, INK); box(c, 10, -4, 27, 7, 3, '#3a3a48'); const u = doing ? (t * 0.75 + (a.v || 0) * 0.4) % 1 : 1, up = u < 0.45 ? Math.sin(u / 0.45 * Math.PI) : 0;       // the fish turns over in the air
    c.translate(24, -6 - up * 30); if (up) c.rotate(u / 0.45 * TAU); oval(c, -2, 0, 9.5, 4, '#9fb4c4'); poly(c, [[6, 0], [13, -5], [13, 5]], '#7f97aa'); disc(c, -8, -1, 1.2, INK); c.restore();
  }
  if (type === 'l') {
    const laundry = (y) => { box(c, -19, y, 38, 17, 4, '#d9a35c'); c.fillStyle = '#b47f3d'; [-14, -6, 2, 10].forEach((x) => c.fillRect(x, y + 2, 4, 13)); disc(c, -8, y - 1, 7, '#fff'); disc(c, 4, y - 3, 8, '#cfe6f7'); disc(c, 12, y, 6, '#fff'); };
    if (m === 'happy' && home) { c.save(); c.translate(39, 0); laundry(-17); c.restore(); } else if (!free && !mad) laundry(-31); else box(c, l[0] - 7, l[1] - 12, 14, 12, 2, '#fff');
  }
  if (type === 'w') { c.save(); c.translate(r[0], r[1]); c.rotate(doing ? 0.42 + Math.sin(t * 2.4) * 0.08 : held ? 0.8 : 0.1); box(c, -1, -5, 17, 14, 3, '#38a3a5'); poly(c, [[14, 3], [28, -7], [31, -4], [15, 9]], '#2b8587'); arc(c, 1, 0, 7, 2, 4.9, 2.4, '#2b8587'); c.restore(); if (doing) for (let i = 0; i < 4; i++) { const f = (t * 1.6 + i / 4) % 1; c.globalAlpha = 1 - f * 0.5; oval(c, r[0] + 28 + i % 2 * 3 + f * 3, r[1] + 8 + f * f * 26, 1.8, 3, '#4fa9ea'); } c.globalAlpha = 1; }
  if (type === 'd' && !held) { c.save(); c.translate(r[0], r[1]); c.rotate(dancing ? Math.sin(t * 9) * 0.7 : 0.2); poly(c, [[0, 0], [13, dancing ? -12 : 5], [17, dancing ? 1 : 17], [4, dancing ? 7 : 15]], '#fff'); c.restore(); }
  if (type === 'g') { const gx = free ? r[0] : chair ? 29 : 25; line(c, [[gx, free ? r[1] : -30], [gx, free ? r[1] + 30 : -1 + (chair ? 7 : 0)]], 3.4, '#6b3a1a'); arc(c, gx - 4, free ? r[1] : -30, 4, Math.PI, TAU, 3.4, '#6b3a1a'); }
  if (type === 'k') {
    const ph = Math.abs(Math.sin(t * 6.5));
    if (a.room && doing) { c.save(); c.translate(27, -9 - ph * 27); if (ph < 0.25) c.scale(1.16 - ph * 0.6, 0.84 + ph * 0.6); football(c, 0, 0, 9, t * 4); c.restore(); if (ph < 0.42) [-1, 1].forEach((s) => line(c, [[27 + s * 12, -3], [27 + s * (17 + ph * 14), -7 - ph * 6]], 2, 'rgba(46,26,64,.55)')); }
    else if (a.lost) ;                                        // somebody else has it
    else if (!a.room || held) football(c, held ? 25 : 18, held ? -86 : -22, 9, 0); else football(c, 30, -9, 9, 0);
  }
  if (type === 's' && !free && !mad && m !== 'sleep') { box(c, -33, -40, 19, 25, 7, '#fff'); box(c, -30, -37, 13, 4, 2, '#dfe9f5'); }
  if (type === 'n') { c.save(); c.translate(0, -28); solid(c, (k) => rr(k, -26, -17, 52, 34, 9), '#ffd34d', -5); box(c, -26, -17, 7, 34, 3, '#fff'); box(c, 19, -17, 7, 34, 3, '#fff'); line(c, [[-17, -14], [-6, 14], [6, -14], [17, 14]], 1.8, '#b3263a'); c.restore(); line(c, [l, [l[0] - 5, l[1] - 15]], 3.4, '#6b3a1a'); line(c, [r, [r[0] + 5, r[1] - 15]], 3.4, '#6b3a1a'); }
  // head
  c.translate(sw * -2, -71 + bob); if (held) c.rotate(-sw * 0.12); if (m === 'sleep') c.rotate(Math.sin(t * 1.1) * 0.03 + (chair ? 0.16 : 0.05)); if (type === 'm' && doing) c.rotate(Math.sin(t * 3.2) * 0.08); if (sniff) c.rotate(sniff * 0.08); if (m === 'sad') c.translate(0, 1.6);
  if (type === 'l') disc(c, 7, -25, 9, L.hair);
  if (type === 'w') { solid(c, (k) => rr(k, -23, -18, 46, 36, 14), L.hair); }
  disc(c, -21, 1, 5, skin); disc(c, 21, 1, 5, dark(skin));
  solid(c, (k) => { k.moveTo(-21, -6); k.bezierCurveTo(-21, -30, 21, -30, 21, -6); k.lineTo(20, 8); k.bezierCurveTo(17, 26, -17, 26, -20, 8); k.closePath(); }, skin);
  c.fillStyle = L.hair;
  if (type === 'k') [[-17, -14, 8], [-9, -22, 9], [3, -24, 10], [14, -18, 9], [20, -9, 6], [-21, -6, 5.5]].forEach((d) => disc(c, d[0], d[1], d[2], L.hair));
  else if (type === 'f' || type === 'h' || type === 'm' || type === 'l' || type === 'n') { c.beginPath(); c.moveTo(-23, 0); c.bezierCurveTo(-27, -38, 27, -38, 23, 0); c.quadraticCurveTo(20, -14, 4, -15); c.quadraticCurveTo(-14, -14, -19, -8); c.fill(); if (type === 'm') { oval(c, 13, -19, 14, 7, L.hair, 0.3); } }
  else if (type === 'g' || type === 'j') { disc(c, -20, -4, 6, L.hair); disc(c, 20, -4, 6, L.hair); solid(c, (k) => { k.moveTo(-23, -12); k.bezierCurveTo(-26, -34, 22, -36, 25, -13); k.quadraticCurveTo(0, -18, -23, -12); }, type === 'j' ? '#8a5a34' : '#6b6b78'); oval(c, -4, -13, 23, 3.6, type === 'j' ? '#6b4226' : '#4f4f5c', -0.05); }
  else if (type === 'w') { [[-21, -5, 6], [-23, 4, 5], [21, -5, 6], [23, 4, 5], [-12, -13, 6], [12, -13, 6]].forEach((d) => disc(c, d[0], d[1], d[2], d[0] > 0 ? dark(L.hair, 0.12) : L.hair)); }
  else if (type === 'd') { c.beginPath(); c.moveTo(-20, 0); c.bezierCurveTo(-22, -30, 22, -30, 20, 0); c.quadraticCurveTo(14, -13, 0, -15); c.quadraticCurveTo(-14, -13, -20, 0); c.fill(); }
  const nose = mix(skin, RED, 0.25);
  face(c, m, t, { brow: type === 'd' || type === 's' ? '#3b2a24' : L.hair === '#ffffff' ? '#cfcfd8' : L.hair, hair: L.hair, noseColor: nose, lid: skin, seed: (a.v || 0) + type.charCodeAt(0), look: a.look, lookY: a.lookY, blink: a.blink, glasses: type === 'l', beard: type === 'g' ? L.hair : 0, mustache: type === 'f' ? 1.05 : type === 'h' || type === 'z' ? 0.7 : type === 'n' ? 1.1 : type === 'j' ? 0.9 : 0 });
  if (type === 'f') { const puff = doing ? Math.sin(t * 13) : 0; box(c, -14, -35 - puff * 0.6, 28, 12 + puff * 0.6, 6, '#fff'); disc(c, -11, -33, 5.4, '#fff'); disc(c, 11, -33, 5.4, '#fff'); disc(c, 0, -34.6, 6, '#fff'); box(c, -14, -27, 28, 7, 2, '#e6dfe0'); }
  if (type === 's') { const sway = held ? sw * 10 : 0; solid(c, (k) => { k.moveTo(-23, -9); k.bezierCurveTo(-22, -32, 4, -38, 20, -34); k.quadraticCurveTo(38 + sway, -26, 36 + sway, -4); k.quadraticCurveTo(28, -18, 22, -9); k.quadraticCurveTo(0, -17, -23, -9); }, mix(L.top, '#2a4f9a', 0.45)); disc(c, 36 + sway, -2, 5.6, '#fff'); box(c, -24, -13, 48, 7, 3.5, '#fff'); if (m === 'calm' || mad) { /* tired eyes */ arc(c, -8.6, 5, 4, 0.5, 2.6, 1.4, dark(skin, 0.4)); arc(c, 8.6, 5, 4, 0.5, 2.6, 1.4, dark(skin, 0.4)); } }
  if (type === 'd') {                                       // a scarf with crocheted flowers along its edge, tied under the chin
    solid(c, (k) => { k.moveTo(-23, 12); k.bezierCurveTo(-30, -38, 30, -38, 23, 12); k.quadraticCurveTo(13, 25, 0, 24); k.quadraticCurveTo(-13, 25, -23, 12); k.closePath(); k.moveTo(18, 3); k.bezierCurveTo(19, -22, -19, -22, -18, 3); k.bezierCurveTo(-16, 17, -8, 20, 0, 20); k.bezierCurveTo(8, 20, 16, 17, 18, 3); }, L.scarf); const fold = dark(L.scarf, 0.14); poly(c, [[-2, 21], [-12, 34], [-3, 33], [1, 25]], fold); poly(c, [[2, 21], [12, 33], [5, 35], [0, 25]], L.scarf); disc(c, 0, 22.6, 3.4, fold);
    [[-14, -24], [0, -28], [14, -24]].forEach((d) => { disc(c, d[0], d[1], 2.5, '#e2574a'); disc(c, d[0], d[1], 1, '#fff'); }); ['#5a9fb5', '#e2574a', '#fff', '#5aa04a'].forEach((k, i) => [-1, 1].forEach((s) => { const g = [[16.6, -8], [10.6, -14], [18, 0], [4, -16.4]][i]; disc(c, s * g[0], g[1], 1.8, k); }));
  }
  if (type === 'w') { oval(c, 0, -15, 33, 6.4, '#e8b84a'); solid(c, (k) => { k.moveTo(-18, -15); k.bezierCurveTo(-18, -38, 18, -38, 18, -15); }, '#f5cc62'); c.fillStyle = RED; c.fillRect(-18, -20, 36, 4); disc(c, 13, -22, 5, '#ff8ca3'); disc(c, 13, -22, 2, '#fff'); }
  if (type === 'z') { solid(c, (k) => { k.moveTo(-24, -11); k.bezierCurveTo(-28, -36, 28, -36, 24, -11); k.quadraticCurveTo(0, -18, -24, -11); }, '#26324a'); oval(c, -3, -12, 25, 4, '#182134', -0.05); disc(c, 0, -24, 3.4, '#ffd34d'); }
  if (type === 'y') { solid(c, (k) => { k.moveTo(-25, 2); k.bezierCurveTo(-31, -40, 31, -40, 25, 2); k.lineTo(20, 0); k.quadraticCurveTo(18, -12, 0, -12); k.quadraticCurveTo(-18, -12, -20, 0); }, RED); }
  if (fear && a.of === 2) { line(c, [[24, 14], [8, 8]], 6, sleeve); disc(c, 3, 7, 5, skin); }
  if (type === 'l' && m === 'happy' && home) { const y = 26 - sniff * 11; box(c, -13, y - 4, 26, 15, 3, '#fff'); c.fillStyle = '#cfe6f7'; c.fillRect(-13, y + 5, 26, 2.6); [-11, 11].forEach((x) => disc(c, x, y + 2, 4.6, skin)); if (sniff > 0.7) [-19, 19].forEach((x) => glyph(c, 2, x, -20 - (sniff - 0.7) * 20, 4.6, '#9fd0e8')); }
  c.restore();
}
function football(c, x, y, r, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); disc(c, 0, 0, r, '#fff'); disc(c, 0, 0, r * 0.36, INK);
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5; line(c, [[Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36], [Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7]], 1.3, INK); disc(c, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.2, INK); }
  c.restore();
}
/** A closed eye: asleep it hangs down, happy it bows up. */
const lid = (c, x, y, r, sleep, w) => arc(c, x, sleep ? y - 2 : y + 2, r, sleep ? 0.2 : Math.PI + 0.2, sleep ? Math.PI - 0.2 : TAU - 0.2, w || 2.6, INK);

/* ---------- animals, and the baby --------------------------------------------------------------------------------------------- */
function cat(c, a) {
  const m = a.m, t = a.t, A = ['#f08a2c', '#8b8797', '#e8d9c0'][(a.v || 0) % 3], B = dark(A, 0.24), sw = a.swing || 0, held = m === 'held', mad = m === 'mad', len = held ? 14 : 0, fear = m === 'fear', wide = held || fear || m === 'shock', ly = (a.lookY || 0) * 2.4;
  c.save();
  if (m === 'sleep' && a.room) {                            // rolled up like a bun, the tail over the nose
    const br = Math.sin(t * 2.2) * 1.4; solid(c, (k) => { k.ellipse(2, -19 - br * 0.5, 38, 20 + br, 0, 0, TAU); }, A); c.strokeStyle = B; c.lineWidth = 3; c.lineCap = 'round'; [6, 15, 24].forEach((x) => { c.beginPath(); c.moveTo(x, -37 - br); c.quadraticCurveTo(x + 5, -31, x + 3, -25); c.stroke(); });
    c.save(); c.translate(-19, -24); c.rotate(-0.12); poly(c, [[-19, -8], [-20, -28], [-4, -16]], A); poly(c, [[17, -8], [18, -28], [2, -16]], B); poly(c, [[-16, -13], [-16.6, -22], [-9, -15]], '#ff9fb0'); solid(c, (k) => { k.ellipse(0, 0, 22, 17, 0, 0, TAU); }, A, -4); oval(c, -4, 7, 6.4, 4.8, '#fff'); oval(c, 4, 7, 6.4, 4.8, '#fff'); [-9, 9].forEach((e) => lid(c, e, -1, 3.8, true)); poly(c, [[-3, 3], [3, 3], [0, 6.4]], '#ff7d95'); c.restore();
    line(c, [[36, -14], [28, -4], [4, -3.4], [-12, -5]], 9, B); disc(c, -13, -5, 4.4, '#fff'); c.restore(); return;
  }
  if (mad || fear) c.translate(Math.sin(t * 40), 0);
  c.scale(0.98, 0.98); if (held) c.translate(0, -18);
  c.strokeStyle = B; c.lineWidth = mad ? 15 : 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(22, -7); c.bezierCurveTo(50, -4, 40 + sw * 12, held ? 26 : m === 'sad' ? -6 : -34, held ? 40 + sw * 18 : 48 + Math.sin(t * 1.9) * 7, held ? 24 : mad ? -64 : m === 'sad' ? -10 : -46); c.stroke();
  solid(c, (k) => { k.moveTo(-26, len); k.bezierCurveTo(-33, -34, -18, -56, 0, -56); k.bezierCurveTo(18, -56, 33, -34, 26, len); k.closePath(); }, A);
  oval(c, -2, -22 + len * 0.4, 12, 19, '#fff'); const lick = m === 'happy' && a.room ? Math.max(0, Math.sin(t * 1.3)) : 0;
  [-10, 10].forEach((x, i) => { if (lick > 0.2 && !i) return; oval(c, x + (held ? sw * 9 + Math.sin(t * 11 + i * 2) * 2 : 0), -3 + len, 8, 5 + len * 0.3, '#fff'); });
  c.translate(0, -66); if (m === 'sleep') { c.translate(0, 8); c.rotate(0.12); } if (lick) c.rotate(-lick * 0.1); if (m === 'hope') c.rotate(Math.sin(t * 2.4) * 0.07); if (m === 'sad') c.translate(0, 3);
  const ear = mad ? 9 : fear || m === 'sad' ? 6 : 0;
  poly(c, [[-25, -2], [-24 - ear, -31 + ear], [-5, -18]], A); poly(c, [[25, -2], [24 + ear, -31 + ear], [5, -18]], B); if (!mad) poly(c, [[-20, -12], [-20 - ear * 0.6, -24 + ear * 0.6], [-11, -17]], '#ff9fb0');
  solid(c, (k) => { k.ellipse(0, 0, 27, 21, 0, 0, TAU); }, A); c.fillStyle = B; [-7, 0, 7].forEach((k) => c.fillRect(k - 1.6, -21, 3.2, k ? 7 : 10)); [[-24, 5], [-25, 10], [24, 5], [25, 10]].forEach((w) => line(c, [[w[0] * 0.7, w[1] + 1], [w[0] * 1.3, w[1]]], 1.2, 'rgba(255,255,255,.8)'));
  oval(c, -5, 9, 8, 6, '#fff'); oval(c, 5, 9, 8, 6, '#fff');
  [-11, 11].forEach((e) => {
    if (m === 'happy' || m === 'sleep') { lid(c, e, -2, 4.6, m === 'sleep'); return; }
    if (a.blink) { line(c, [[e - 5, -2], [e + 5, -2]], 2.4, INK); return; } const big = wide || mad ? 7.6 : m === 'hope' ? 7.4 : 6.2; oval(c, e, -2, big, big, '#ffe05a'); oval(c, e + (a.look || 0) * 2, ly - (m === 'sad' ? 4 : 2), mad || wide ? 1.9 : m === 'hope' ? 5 : 2.8, m === 'hope' ? 5.6 : 4.8, INK); if (m === 'hope') disc(c, e + (a.look || 0) * 2 + 1.6, ly - 4.6, 1.6, '#fff');
    if (mad) line(c, [[e * 1.7, -12], [e * 0.45, -6.5]], 3, B); if (m === 'sad' || fear) line(c, [[e * 1.6, -9], [e * 0.6, -13]], 2.6, B);
  });
  poly(c, [[-3.4, 4], [3.4, 4], [0, 8]], '#ff7d95');
  if (mad || wide) { oval(c, 0, 13, 4, mad ? 5 : 3.6, '#6b1322'); if (mad) poly(c, [[-3, 9.4], [-1, 9.4], [-2, 13]], '#fff'); } else if (m === 'sad') arc(c, 0, 16, 4, Math.PI + 0.5, TAU - 0.5, 2, INK); else { arc(c, -3, 9, 3, 0.2, 2.6, 1.8, INK); arc(c, 3, 9, 3, 0.5, 2.9, 1.8, INK); if (m === 'hope') box(c, -1, 11, 5, 5, 2.4, '#ff7d95'); }
  if (lick > 0.2) { box(c, -3, 10, 6, 7, 3, '#ff7d95'); line(c, [[-14, 40], [-15, 26], [-4, 20 - lick * 2]], 9, A); disc(c, -3, 19 - lick * 2 + Math.sin(t * 9) * 1.6, 5.6, '#fff'); }
  c.restore();
}
function duck(c, a) {
  const m = a.m, t = a.t, Y = ['#ffd23f', '#ffffff'][(a.v || 0) % 2], O = '#f2851e', sw = a.swing || 0, held = m === 'held', wet = m === 'happy', fear = m === 'fear' || m === 'shock', tub = a.room && !a.bare && (wet || m === 'sad' || m === 'sleep'), flap = held ? Math.sin(t * 22) * 0.7 : m === 'mad' ? 0.5 + Math.sin(t * 20) * 0.3 : fear ? 0.7 : wet ? 0.12 + Math.sin(t * 10) * 0.25 : 0;
  c.save();
  if (tub) { oval(c, 0, -23, 45, 7, '#8fa3b8'); oval(c, 0, -22, 41, 5.4, m === 'sad' ? '#6f8298' : '#5ab0ec'); c.save(); c.translate(0, m === 'sad' ? -6 : -13); }          // his zinc tub: full when he is content, dry when he is not
  if (wet) c.translate(0, -Math.abs(Math.sin(t * 5)) * 4); if (m === 'fear' || m === 'mad') c.translate(Math.sin(t * 34), 0);
  if (!tub) [-9, 9].forEach((x, i) => { line(c, [[x, -14], [x + sw * 10, -3]], 4, O); oval(c, x + sw * 10 + (i ? 3 : -1), -2.4, 7.5, 3.2, O); });
  solid(c, (k) => { k.moveTo(-33, -36); k.bezierCurveTo(-24, -26, -20, -44, 2, -44); k.bezierCurveTo(30, -44, 34, -12, 4, -10); k.bezierCurveTo(-20, -9, -32, -20, -33, -36); }, Y);
  c.save(); c.translate(-4, -32); c.rotate(-flap); solid(c, (k) => { k.ellipse(-8, 4, 14, 9, 0.2, 0, TAU); }, dark(Y, 0.1), -3); c.restore();
  c.translate(12, -62); if (m === 'sleep') { c.translate(-8, 12); c.rotate(-0.5); } else if (m === 'sad') { c.translate(1, 4); c.rotate(0.1); } else if (m === 'hope') { c.translate(0, -3); c.rotate(-0.2 + Math.sin(t * 3) * 0.05); }
  solid(c, (k) => { k.ellipse(0, 0, 20, 20, 0, 0, TAU); }, Y); if (fear || held) poly(c, [[-9, -16], [-13, -32], [-3, -23], [0, -35], [5, -23], [12, -31], [9, -15]], Y); else if (m === 'sad') poly(c, [[-3, -18], [-13, -21], [-4, -23], [2, -19]], Y); else poly(c, [[-3, -18], [-8, -28], [2, -24], [5, -30], [6, -19]], Y);
  if (m === 'mad' || held || fear) { oval(c, 19, 2, 13, 4, O, -0.25); oval(c, 18, 9, 11, 4, '#d96c10', 0.35); if (m === 'mad') oval(c, 16, 6, 6, 2.4, '#6b1322', 0.05); }
  else if (m === 'sad') { box(c, 17, 7, 5, 9 + Math.sin(t * 7) * 1.4, 2.4, '#ff7d95'); oval(c, 19, 5, 14, 4, O, 0.22); } else { oval(c, 19, 5, 14, 5.4, O, 0); if (wet) arc(c, 13, 3, 6, 0.3, 1.3, 1.6, '#d96c10'); }
  if (m === 'happy' || m === 'sleep' || a.blink) lid(c, 5, -6, 4, m === 'sleep');
  else { disc(c, 5, -5, fear || held ? 6.6 : 5.6, '#fff'); disc(c, 6 + (a.look || 0) * 1.4, (m === 'sad' ? -7 : -5) + (a.lookY || 0) * 2.4, fear || held ? 1.8 : m === 'hope' ? 3.8 : 2.8, INK); if (m === 'hope') disc(c, 7.6, -7 + (a.lookY || 0) * 2, 1.4, '#fff'); if (m === 'sad') line(c, [[-1, -11], [8, -14]], 2.4, dark(Y, 0.5)); if (m === 'mad') line(c, [[-3, -14], [9, -9]], 3, dark(Y, 0.55)); if (m === 'fear') line(c, [[-2, -13], [8, -16]], 2.4, dark(Y, 0.5)); }
  if (wet || m === 'hope') disc(c, 1, 4, 3.2, 'rgba(226,65,46,.25)'); if (m === 'fear' || m === 'sad') { const f = (t * 0.8) % 1; c.globalAlpha = 1 - f; oval(c, -16, -12 + f * 16, 2.4, 3.8, '#6cb8ee'); c.globalAlpha = 1; }
  if (tub) {
    c.restore(); solid(c, (k) => { k.moveTo(-45, -22); k.quadraticCurveTo(0, -13, 45, -22); k.lineTo(39, -2); k.quadraticCurveTo(0, 3, -39, -2); k.closePath(); }, '#a9bccf', -7); c.fillStyle = 'rgba(46,26,64,.14)'; c.fillRect(-41, -11, 82, 2); [-48, 44].forEach((x) => box(c, x, -21, 5, 8, 2, '#7f93a8'));
    if (m !== 'sad') { [[-33, -21, 5], [-26, -24, 6.4], [-18, -20, 4], [26, -22, 6], [34, -20, 4.4]].forEach((b, i) => disc(c, b[0], b[1] + Math.sin(t * 2 + i) * 1.2, b[2], 'rgba(255,255,255,.9)')); if (wet) [-1, 1].forEach((s) => { const f = (t * 1.5 + (s > 0 ? 0.5 : 0)) % 1; c.globalAlpha = 1 - f; oval(c, s * (20 + f * 20), -28 - Math.sin(f * 3) * 16, 2.4, 3.4, '#4fa9ea'); c.globalAlpha = 1; }); }
  }
  c.restore();
}
/** Paşa has a high opinion of himself: his lids are always half down. */
function parrot(c, a) {
  const m = a.m, t = a.t, sw = a.swing || 0, held = m === 'held', sing = a.act && !a.night, G = '#2fae5a', H = '#e2412e', wide = held || m === 'shock' || m === 'fear', mad = m === 'mad';
  c.save(); if (sing) c.rotate(Math.sin(t * 10) * 0.08); if (mad || m === 'fear') c.translate(Math.sin(t * 36), 0);
  if (!held) { line(c, [[0, -24], [0, -2]], 4, '#8a5a3a'); oval(c, 0, -2.4, 15, 3.4, '#6b3a1a'); line(c, [[-20, -25], [20, -25]], 5, '#8a5a3a'); }
  c.translate(0, -26); if (held) c.rotate(sw * 0.2); if (m === 'happy' && !sing) c.translate(Math.sin(t * 2.6) * 2.4, 0);
  poly(c, [[-7, -6], [7, -6], [4 + sw * 10, 24], [-4 + sw * 10, 22]], '#d8342a'); poly(c, [[1, -6], [8, -6], [8 + sw * 9, 18], [2 + sw * 9, 22]], '#2a6fd0');
  const f = held ? Math.abs(Math.sin(t * 20)) : sing ? 0.4 + Math.sin(t * 10) * 0.3 : m === 'fear' || m === 'shock' ? 0.5 : mad ? 0.34 : 0;
  [-1, 1].forEach((s) => { c.save(); c.translate(s * 15, -34); c.rotate(-s * f * 1.5); solid(c, (k) => { k.ellipse(s * 2, 14, 8, 18, s * 0.12, 0, TAU); }, s < 0 ? '#2a6fd0' : '#235ba8', -3); c.restore(); });
  solid(c, (k) => { k.ellipse(0, -22, mad ? 21 : 18, 24, 0, 0, TAU); }, G); oval(c, 0, -14, 10, 14, '#a9dc5a');
  disc(c, -6, 1, 3, '#6b6b78'); disc(c, 6, 1, 3, '#6b6b78');
  c.translate(0, -52); if (m === 'sleep') { c.translate(3, 5); c.rotate(0.24); } else if (m === 'sad') { c.translate(0, 3); c.rotate(-0.12); } else if (m === 'hope') c.rotate(Math.sin(t * 3) * 0.2); else if (m === 'happy' && !sing) c.rotate(Math.sin(t * 2.6) * 0.12);
  const up = wide || mad ? 5 : m === 'sad' || m === 'sleep' ? -5 : 0; poly(c, [[-4, -17], [-10 - up, -28 - up], [0, -23 - up * 0.4], [6 + up, -30 - up], [7, -17]], '#ffd34d'); solid(c, (k) => { k.ellipse(0, 0, 21, 19, 0, 0, TAU); }, H); poly(c, [[-5, -15], [-8 - up * 0.5, -25 - up], [0, -21 - up * 0.4], [5 + up * 0.4, -27 - up], [6, -15]], '#ffd34d');
  [-9, 9].forEach((e) => {
    const s = Math.sign(e); oval(c, e, -1, 7.6, 7.6, '#fff'); if (m === 'sleep' || a.blink || m === 'happy') { lid(c, e, 0, 3.8, m === 'sleep', 2.4); return; }
    disc(c, e + (a.look || 0) * 2, (mad ? 0.6 : wide ? -1 : 0) + (a.lookY || 0) * 2.6, wide ? 2 : m === 'hope' ? 4 : 3, INK); if (m === 'hope') disc(c, e + 1.6 + (a.look || 0) * 2, -2.6 + (a.lookY || 0) * 2, 1.4, '#fff');
    if (!wide && m !== 'hope') { c.fillStyle = mix(H, INK, 0.16); c.beginPath(); c.ellipse(e, -1.4, 8, 8, mad ? -s * 0.42 : m === 'sad' ? s * 0.4 : 0, Math.PI, 0); c.fill(); }
  });
  if (sing || held || m === 'shock' || mad || m === 'fear') { poly(c, [[-6, 3], [6, 3], [0, 9]], '#4a3a2a'); poly(c, [[-4, 10], [4, 10], [0, 17 + Math.sin(t * 20) * 2]], '#2e2418'); } else poly(c, [[-6, 3], [6, 3], [1, 15]], '#4a3a2a');
  if (sing && a.room) [0, 0.5].forEach((k) => note(c, k ? 26 : -26, -8, (t * 0.8 + k) % 1, '#7b45d6'));
  c.restore();
}
/** A big shaggy dog who sits. First the nose, then the voice: what he smells is announced to everybody. */
function dog(c, a) {
  const m = a.m, t = a.t, sw = a.swing || 0, held = m === 'held', act = a.act && !a.night, cyc = (t * 0.62) % 1, nose = act && cyc < 0.34, bark = act && !nose, A = ['#c98a4b', '#8f8a94', '#4a3a3a'][(a.v || 0) % 3], B = dark(A, 0.3), M = '#fff6e6', beat = bark ? Math.max(0, Math.sin(t * 11)) : 0, mad = m === 'mad';
  const wide = held || m === 'shock' || m === 'fear', len = held ? 12 : 0;
  c.save();
  if (m === 'sleep' && a.room) {                            // flat on the floor, one ear over an eye, running in his dream
    const br = Math.sin(t * 2) * 1.2, run = Math.sin(t * 9) * Math.max(0, Math.sin(t * 0.9)) * 3; line(c, [[36, -9], [50, -7], [55, -14]], 9, B); solid(c, (k) => { k.moveTo(-10, 0); k.bezierCurveTo(-14, -34 - br, 40, -38 - br, 42, 0); k.closePath(); }, A); oval(c, 30 + run, -4, 11, 5, M); oval(c, 6 - run, -4, 10, 5, M);
    c.save(); c.translate(-24, -17); c.rotate(-0.08); solid(c, (k) => { k.ellipse(0, -3, 23, 18, 0, 0, TAU); }, A); oval(c, -3, 7, 15, 9, M); oval(c, -4, 2, 6.4, 4.6, INK); disc(c, -6, 0.6, 1.4, '#fff'); lid(c, -11, -7, 4, true); oval(c, 13, 3, 8, 17, B, -0.5); oval(c, -20, 2, 6, 14, B, 0.3); line(c, [[-10, 12], [-4, 13.6], [2, 12]], 2, INK); c.restore(); line(c, [[-24, 0], [-14, -1]], 6, A); c.restore(); return;
  }
  if (held) c.translate(0, -16); if (bark) c.translate(0, -beat * 3); if (mad || m === 'fear') c.translate(Math.sin(t * 38), 0);
  const wag = m === 'happy' || m === 'hope' || bark ? Math.sin(t * 13) * 12 : 0, down_ = m === 'sad' || m === 'fear';
  line(c, down_ ? [[24, -10], [38, -5], [48, -6]] : [[24, -12], [38, held ? 4 : -20], [44 + wag, held ? 22 + sw * 10 : -40]], 10, B);
  solid(c, (k) => { k.moveTo(-27, len); k.bezierCurveTo(-32, -34, -18, -54, 0, -54); k.bezierCurveTo(18, -54, 34, -34, 28, len); k.closePath(); }, A);
  oval(c, -2, -22 + len * 0.4, 12, 18, M);
  [-11, 11].forEach((x, i) => oval(c, x + (held ? sw * 9 + Math.sin(t * 11 + i * 2) * 2 : 0), -3 + len, 9, 5 + len * 0.3, M));
  box(c, -15, -54, 30, 7, 3.5, RED); disc(c, 0, -45, 4.6, '#ffd34d');
  c.translate(0, -68 + (down_ ? 3 : 0)); c.rotate(nose ? -0.2 : m === 'hope' ? Math.sin(t * 2.2) * 0.2 : -beat * 0.16); if (nose) c.translate(0, -2);
  solid(c, (k) => { k.ellipse(0, -2, 24, 22, 0, 0, TAU); }, A); poly(c, [[-9, -23], [-5, -31], [-1, -25], [4, -32], [8, -22]], A);
  oval(c, 11, -6, 9, 10, dark(A, 0.12)); oval(c, 0, 9, 14, 11, M);
  const flap = beat * 0.5 + (m === 'fear' ? 0.5 : m === 'hope' ? 0.24 : mad ? 0.7 : 0); [-1, 1].forEach((s) => { c.save(); c.translate(s * 19, -15); c.rotate(-s * (0.25 + flap + (held ? 0.5 : 0) - (m === 'sad' ? 0.2 : 0))); oval(c, s * 3, 13, 8, 17, B); c.restore(); });
  [-9, 9].forEach((e) => {
    const s = Math.sign(e); if (m === 'sleep' || nose || (m === 'happy' && !bark) || a.blink) { lid(c, e, -6, 4.2, m === 'sleep' || nose); return; }
    const big = wide ? 6.6 : m === 'hope' ? 6.6 : 5.4; oval(c, e, -6, big, big + 0.4, '#fff'); disc(c, e + (a.look || 0) * 1.6 - (mad ? s : 0), -6 + (a.lookY || 0) * 2.2 - (m === 'sad' ? 1.4 : 0), wide ? 2 : m === 'hope' ? 4 : 3, INK); if (m === 'hope' || m === 'sad') disc(c, e + 1.4 + (a.look || 0) * 1.6, -8 + (a.lookY || 0) * 2, 1.3, '#fff');
    if (mad) line(c, [[e + s * 5, -14], [e - s * 4, -10]], 3, B); else if (m === 'sad' || m === 'fear') line(c, [[e + s * 5, -12.5], [e - s * 4, -16]], 3, B); else if (m === 'hope') line(c, [[e + s * 4, -16.5], [e - s * 3, -17]], 3, B);
  });
  if (bark || mad || wide) { const o = bark ? 3 + beat * 7 : 5; box(c, -7, 11, 14, o + 3, 4, '#6b1322'); if (mad) { c.fillStyle = '#fff'; [-5, -1.6, 1.8].forEach((x) => poly(c, [[x, 11], [x + 3, 11], [x + 1.5, 14.6]], '#fff')); } else if (o > 5) oval(c, 1, 12 + o, 4, 2.6, '#ff7d95'); }
  else if (m === 'sad') arc(c, 0, 16.4, 4.4, Math.PI + 0.5, TAU - 0.5, 2, INK);
  else { arc(c, -4, 10, 4, 0.2, 2.7, 2, INK); arc(c, 4, 10, 4, 0.45, 2.95, 2, INK); if (!nose && m !== 'sleep') box(c, 0, 13, 7, 8 + Math.sin(t * 8), 3.4, '#ff7d95'); }
  const sn = nose ? Math.sin(t * 26) * 0.9 : 0; oval(c, 0, 3 + sn, 6.4 + sn * 0.4, 4.8, INK); disc(c, -2, 1.6 + sn, 1.4, '#fff');
  if (beat > 0.3) [-1, 1].forEach((s) => [33, 42].forEach((d, i) => arc(c, s * 4, 6, d, s > 0 ? -0.45 : Math.PI - 0.45, s > 0 ? 0.45 : Math.PI + 0.45, 3, i ? 'rgba(242,106,27,.45)' : 'rgba(242,106,27,.8)')));
  c.restore();
}
/** The baby lives in a pram, at home and on the pavement. With music it sleeps, without it the whole street knows.
    Being carried through the air is the best thing that ever happened to it. */
function baby(c, a) {
  const m = a.m, t = a.t, L = LOOKS.e[(a.v || 0) % 3], sw = a.swing || 0, cry = m === 'mad' || m === 'sad', fear = m === 'fear', fly = m === 'held', joy = m === 'happy' || fly, skin = L.skin, P = L.pram;
  c.save(); if (cry) c.translate(Math.sin(t * 34) * 1.2, 0); if (m === 'sleep' && !a.night) { c.translate(Math.sin(t * 1.6) * 2, 0); c.rotate(Math.sin(t * 1.6) * 0.035); }
  solid(c, (k) => { k.moveTo(4, -40); k.bezierCurveTo(6, -88, 52, -84, 44, -38); k.closePath(); }, dark(P, 0.14));
  [[18, -40, 34, -72], [28, -40, 42, -62]].forEach((r) => line(c, [[r[0], r[1]], [r[2], r[3]]], 2, dark(P, 0.34))); for (let k = 0; k < 4; k++) disc(c, 9 + k * 1.4 - (k === 3 ? 0 : 1), -48 - k * 9, 3.4, '#fff6e6');
  line(c, [[-38, -40], [-50, -62]], 5, INK); disc(c, -51, -63, 4, INK);
  c.save(); c.translate(-6 + sw * -3, -56 + (cry ? Math.sin(t * 9) * 1.4 : joy ? -Math.abs(Math.sin(t * 6)) * 3 : 0)); if (m === 'sleep') { c.translate(2, 2); c.rotate(0.16); } if (m === 'hope') c.rotate(Math.sin(t * 2.6) * 0.1);
  box(c, -17, 8, 34, 16, 8, L.top); if (!a.night && m !== 'sleep') [-1, 1].forEach((s) => { const up = cry ? -10 + Math.sin(t * 15 + s) * 4 : joy ? -13 + Math.sin(t * 12 + s * 2) * 5 : fear ? 1 : m === 'hope' ? -9 : m === 'shock' ? -4 : 4, x = fear ? 13 : 25; line(c, [[s * 14, 13], [s * x, up]], 7, L.top); disc(c, s * (x + 1), up - 1, 4.4, skin); });
  disc(c, -19, 0, 4.4, skin); disc(c, 19, 0, 4.4, dark(skin)); solid(c, (k) => { k.ellipse(0, -1, 20, 18, 0, 0, TAU); }, skin, -5);
  arc(c, 2, -19, 5, 1.6, 5.6, 3.2, L.hair); line(c, [[-2, -17], [-6, -22]], 3, L.hair);
  if (cry) {
    c.globalAlpha = 0.3; oval(c, 0, 4, 18, 13, RED); c.globalAlpha = 1; [-9, 9].forEach((e) => line(c, [[e - e / 2.4, -5.5], [e, -2.6], [e - e / 2.4, 0]], 2.8, INK));
    oval(c, 0, 9, 8, 6.6 + Math.sin(t * 17), '#6b1322'); oval(c, 0, 12.6, 4.6, 2.6, '#ff7d95'); if (Math.sin(t * 17) > -0.5) c.fillRect(-1, 3.4, 0, 0);
    [-1, 1].forEach((s) => { for (let i = 0; i < 2; i++) { const f = (t * 1.7 + i * 0.5) % 1; c.globalAlpha = 1 - f; oval(c, s * (14 + f * 17), -5 - Math.sin(f * 3) * 9 + f * 10, 2.4, 3.6, '#4fa9ea', s * -0.6); } }); c.globalAlpha = 1;
  } else {
    [-8, 8].forEach((e) => {
      const s = Math.sign(e); if (m === 'sleep' || joy || a.blink) { lid(c, e, -2, 3.8, m === 'sleep', 2.5); return; }
      const big = m === 'shock' || m === 'hope' ? 6.2 : 5.2; oval(c, e, -2, big, big + 0.4, '#fff'); disc(c, e + (a.look || 0) * 1.6, -2 + (a.lookY || 0) * 2, m === 'shock' ? 2 : m === 'hope' ? 4 : 3, INK); if (m === 'hope' || fear) disc(c, e + 1.4 + (a.look || 0) * 1.6, -4 + (a.lookY || 0) * 1.6, 1.3, '#fff'); if (fear) line(c, [[e + s * 4, -9], [e - s * 3.4, -12]], 2.4, L.hair);
    });
    if (joy) { c.fillStyle = '#6b1322'; c.beginPath(); c.moveTo(-7, 6); c.lineTo(7, 6); c.quadraticCurveTo(6, 15, 0, 15); c.quadraticCurveTo(-6, 15, -7, 6); c.fill(); c.fillStyle = '#fff'; c.fillRect(-2, 6, 4, 3); oval(c, 0, 13, 3.4, 1.8, '#ff7d95'); }
    else if (m === 'shock') { oval(c, 0, 9, 3.6, 4.4, '#6b1322'); const f = (t * 0.9) % 1; oval(c, 6 + f * 3, 13 + f * 9, 5, 3.4, '#ffd34d', f); disc(c, 6 + f * 3, 13 + f * 9, 1.7, RED); }
    else if (fear) { c.strokeStyle = '#6b1322'; c.lineWidth = 2.4; c.beginPath(); for (let x = -6; x <= 6; x += 1.5) c.lineTo(x, 9 + Math.sin(x * 1.3 + t * 18) * 1.4); c.stroke(); oval(c, 13, 2, 2, 3.2, '#4fa9ea'); }
    else { const suck = m === 'sleep' ? Math.sin(t * 3) * 0.6 : 0; oval(c, 0, 9, 7 + suck, 4.8, '#ffd34d'); disc(c, 0, 9, 2.4, RED); arc(c, 0, 12.6, 3, 0.2, Math.PI - 0.2, 1.8, RED); }
    disc(c, -14, 6, 3.4, 'rgba(226,65,46,.28)'); disc(c, 14, 6, 3.4, 'rgba(226,65,46,.28)');
  }
  c.restore();
  solid(c, (k) => { k.moveTo(-42, -42); k.lineTo(46, -42); k.quadraticCurveTo(44, -13, 14, -13); k.lineTo(-12, -13); k.quadraticCurveTo(-40, -13, -42, -42); }, P, -7);
  c.fillStyle = '#fff6e6'; c.fillRect(-42, -42, 88, 4.6); c.save(); c.translate(0, -27); c.fillStyle = 'rgba(255,246,230,.75)'; c.beginPath(); for (let k = 0; k < 10; k++) { const g = k * Math.PI / 5 - Math.PI / 2, d = k % 2 ? 2.8 : 6.6; c.lineTo(Math.cos(g) * d, Math.sin(g) * d); } c.fill(); c.restore();
  [-22, 24].forEach((x) => { const wx = x + sw * 4; disc(c, wx, -8, 8.4, INK); disc(c, wx, -8, 4.6, '#fff6e6'); disc(c, wx, -8, 1.8, INK); });
  c.restore();
}
/** Nobody invited him. act: he crows. */
function rooster(c, a) {
  const m = a.m, t = a.t, B = '#c8552f', act = a.act, k = act ? 1 : 0, shut = m === 'sleep' || act || a.blink; c.save(); if (act) c.translate(0, Math.sin(t * 30) * 0.7);
  if (m === 'sleep') c.translate(0, 7); else [-5, 7].forEach((x) => { line(c, [[x, -18], [x, -3]], 3.6, '#e8a13a'); line(c, [[x - 5, -1.6], [x + 7, -1.6]], 3, '#e8a13a'); });
  [[-46, -58, '#1f6f6a'], [-52, -44, '#2a4f9a'], [-48, -31, '#1f6f6a']].forEach((p, i) => { c.fillStyle = p[2]; c.beginPath(); c.moveTo(-12, -34); c.quadraticCurveTo(-26, -66 + i * 14, p[0] + 6, p[1] - 8); c.quadraticCurveTo(p[0] - 9, p[1] + 2, p[0] + 1, p[1] + 14); c.quadraticCurveTo(-34, p[1] + 6, -12, -22); c.fill(); });
  solid(c, (q) => { q.moveTo(-22, -40); q.quadraticCurveTo(-8, -30, 6, -44); q.quadraticCurveTo(27, -40, 22, -24); q.quadraticCurveTo(12, -10, -6, -13); q.quadraticCurveTo(-24, -18, -22, -40); }, B); oval(c, -3, -27, 12, 8, dark(B, 0.24), 0.2);
  c.translate(12, -42); c.rotate(-k * 0.5 + (m === 'sleep' ? 0.5 : 0) + (m === 'calm' ? Math.sin(t * 2) * 0.05 : 0)); poly(c, [[-13, 6], [-8, -22], [10, -22], [13, 6], [7, 2], [2, 8], [-4, 2], [-8, 9]], '#f0a93a');
  c.translate(1, -26); [[-8, -12, 5], [-1, -16, 6], [7, -13, 5]].forEach((p) => disc(c, p[0], p[1], p[2], RED)); solid(c, (q) => { q.ellipse(0, 0, 12, 12, 0, 0, TAU); }, '#f6bb52', -3);
  if (act) { poly(c, [[8, -7], [24, -11], [10, 0]], '#ffd34d'); poly(c, [[8, 3], [21, 8], [9, 8]], '#e8a13a'); } else poly(c, [[9, -4], [23, 1], [9, 5]], '#ffd34d'); oval(c, 9, 11, 3.6, 6, RED);
  if (shut) lid(c, 3, -3, 3.4, m === 'sleep', 2.4); else { disc(c, 3, -3, m === 'shock' ? 5.4 : 4.4, '#fff'); disc(c, 4 + (a.look || 0) * 1.4, -3 + (a.lookY || 0) * 1.4, m === 'shock' ? 1.6 : 2.2, INK); }
  c.restore();
}
/** One that is counted. jump: 0..1 while it is in the air. */
function sheep(c, a) {
  const t = a.t, j = a.jump === undefined ? -1 : a.jump, s = j >= 0 ? Math.sin(j * Math.PI) : 0, W = '#fffaf0'; c.save(); if (j >= 0) c.rotate((j - 0.5) * 0.7);
  [[-15, -s * 8], [-7, -s * 9], [9, s * 9], [17, s * 8]].forEach((p) => line(c, [[p[0], -16], [p[0] + p[1], -2]], 5, INK)); [[-20, -28, 11], [-9, -38, 13], [7, -40, 13], [20, -31, 12], [-13, -21, 11], [2, -20, 12], [15, -21, 11]].forEach((p) => disc(c, p[0], p[1], p[2], p[0] > 12 ? '#e6dfe8' : W)); disc(c, 0, -30, 16, W);
  c.translate(29, -39); c.rotate(0.12); oval(c, -9, -3, 7, 3.4, '#3d2a50', -0.4); oval(c, 1, 0, 10, 12, '#4b3560'); disc(c, -2, -11, 6, W); disc(c, 4, -11, 5, W); [-2, 6].forEach((x) => { disc(c, x, -2, 3, '#fff'); disc(c, x + 0.8, -1.6, 1.5, INK); }); arc(c, 3, 4, 3, 0.3, 2.6, 1.4, '#ff9fb0'); c.restore();
}
/** The sleeper lies down as soon as it is quiet. */
function bed(c, a) {
  const Lk = LOOKS.s[(a.v || 0) % LOOKS.s.length], br = a.still ? 0 : Math.sin(a.t * 2.2) * 1.6;
  box(c, -57, -46, 7, 46, 3, '#8a4a24'); box(c, 50, -30, 7, 30, 3, '#8a4a24'); box(c, -52, -18, 104, 9, 2, '#a85f30'); box(c, -51, -28, 102, 12, 5, '#fff');
  box(c, -50, -39, 32, 15, 7, '#dfe9f5');
  c.save(); c.translate(44, -31); c.rotate(-Math.PI / 2); c.scale(0.92, 0.92); tenant(c, 's', { m: 'sleep', t: a.t, v: a.v, flat: true, night: true }); c.restore();
  c.fillStyle = dark(Lk.top, 0.12); c.beginPath(); c.moveTo(-12, -20); c.quadraticCurveTo(-14, -53 - br, 12, -52 - br); c.quadraticCurveTo(46, -50 - br, 51, -20); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-13, -20); c.quadraticCurveTo(-15, -53 - br, 9, -53 - br); c.lineTo(15, -52 - br); c.quadraticCurveTo(-5, -50, -4, -20); c.fill();
  [[18, -36], [32, -30], [8, -30], [28, -43]].forEach((p) => disc(c, p[0], p[1] - br * 0.6, 2.4, 'rgba(255,255,255,.5)')); [[-22, 0], [-10, 0]].forEach((p) => { oval(c, p[0], -2, 6, 2.6, '#e2705a'); });
}
/** Those who sleep when they are content. Everybody else is simply glad. */
const sleeps = (letter) => letter === 's' || letter === 'g' || letter === 'e';
/** What somebody looks like when nothing is wrong. */
const content = (letter) => (sleeps(letter) ? 'sleep' : 'happy');
/** Head and shoulders in a round window of radius r around (x, y): for buttons and cards. */
function bust(c, letter, x, y, r, a) {
  const s = r / 34, up = { k: 64, c: 62, o: 58, p: 74, x: 64, e: 52, r: 58, u: 34 }[letter] || 74;
  c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.translate(x, y + up * s); c.scale(s, s); tenant(c, letter, Object.assign({ m: 'calm', t: 1.3, v: 0 }, a)); c.restore();
}
return { LOOKS, draw: tenant, furnish, bust, football, face, content, get span() { return span; }, set span(w) { span = w; } };
})();

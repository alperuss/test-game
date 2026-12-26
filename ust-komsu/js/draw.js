/* Primitives and signs: flat shapes without outlines, one hard darker tone on the right.
   What travels has a number everywhere: 1 noise, 2 smell, 4 music, 8 water. */
const Draw = (function () {
'use strict';
const TAU = Math.PI * 2, INK = '#2e1a40', PAPER = '#fff6e6', RED = '#e2412e';
const HUE = { 1: '#f26a1b', 2: '#4c9a2a', 4: '#7b45d6', 8: '#1f86e0' };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const mixed = {};
function mix(a, b, t) {
  t = Math.round(clamp(t, 0, 1) * 40) / 40;
  const key = a + b + t;
  if (!mixed[key]) {
    const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16);
    mixed[key] = '#' + [16, 8, 0].map((s) => Math.round(lerp((p >> s) & 255, (q >> s) & 255, t)).toString(16).padStart(2, '0')).join('');
  }
  return mixed[key];
}
const dark = (c, k) => mix(c, INK, k === undefined ? 0.2 : k);
function rr(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function box(c, x, y, w, h, r, color) { c.fillStyle = color; c.beginPath(); rr(c, x, y, w, h, r); c.fill(); }
function disc(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function oval(c, x, y, rx, ry, color, rot) { c.fillStyle = color; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); c.fill(); }
function poly(c, pts, color) { c.fillStyle = color; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); }
function line(c, pts, w, color) { c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); }
function arc(c, x, y, r, a, b, w, color) { c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, a, b); c.stroke(); }
function solid(c, path, color, dx) {
  c.save(); c.beginPath(); path(c); c.clip(); c.fillStyle = dark(color); c.fill();
  c.translate(dx === undefined ? -6 : dx, 0); c.beginPath(); path(c); c.fillStyle = color; c.fill(); c.restore();
}
function words(c, s, x, y, size, color, o) {
  o = o || {}; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot);
  c.font = (o.weight || 700) + ' ' + size + 'px ' + FONT; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = size * 0.24; c.lineJoin = 'round'; c.strokeText(s, 0, size * 0.05); }
  c.fillStyle = color; c.fillText(s, 0, size * 0.05); c.restore();
}

/* ---------- signs: what travels, and how somebody feels about it ------------------------------ */
function glyph(c, what, x, y, r, color) {
  c.save(); c.translate(x, y); c.scale(r / 10, r / 10); c.fillStyle = c.strokeStyle = color; c.lineCap = c.lineJoin = 'round';
  if (what === 1) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * TAU / 16 - 0.2, d = i % 2 ? 4.2 : 9.4; c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.closePath(); c.fill(); }
  else if (what === 2) { c.lineWidth = 2.7; [-5.4, 0, 5.4].forEach((q) => { c.beginPath(); c.moveTo(q, 7.4); c.bezierCurveTo(q + 5, 3, q - 5, -2, q + 0.6, -7.4); c.stroke(); }); }
  else if (what === 4) { c.beginPath(); c.ellipse(-3.6, 5.4, 3.9, 3, -0.3, 0, TAU); c.fill(); c.beginPath(); c.ellipse(5.6, 3.6, 3.9, 3, -0.3, 0, TAU); c.fill(); c.lineWidth = 2.2; c.beginPath(); c.moveTo(-0.6, 5); c.lineTo(-0.6, -6.4); c.lineTo(8.6, -8.4); c.lineTo(8.6, 3); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(0, -5.4); c.lineTo(8, -7.2); c.stroke(); }
  else { c.beginPath(); c.moveTo(0, -9); c.bezierCurveTo(3, -4, 7, -0.5, 7, 3); c.arc(0, 3, 7, 0, Math.PI); c.bezierCurveTo(-7, -0.5, -3, -4, 0, -9); c.fill(); }
  c.restore();
}
/** kind: 'send' a tile that points where the thing goes, 'hate' crossed out, 'need' in a heart,
    'stop' lands on a carpet, 'hear' listens to it and makes something else of it. */
function sign(c, kind, what, x, y, r) {
  c.save(); c.translate(x, y);
  if (kind === 'send') {
    const q = r * 0.86, k = r * 0.5; c.fillStyle = HUE[what]; c.beginPath();
    if (what === 1 || what === 8) { c.moveTo(-q, -q); c.lineTo(q, -q); c.lineTo(q, q * 0.55); c.lineTo(0, q + k); c.lineTo(-q, q * 0.55); }
    else if (what === 2) { c.moveTo(-q, q); c.lineTo(q, q); c.lineTo(q, -q * 0.55); c.lineTo(0, -q - k); c.lineTo(-q, -q * 0.55); }
    else { c.moveTo(-q * 0.7, -q); c.lineTo(q * 0.7, -q); c.lineTo(q + k * 0.8, 0); c.lineTo(q * 0.7, q); c.lineTo(-q * 0.7, q); c.lineTo(-q - k * 0.8, 0); }
    c.closePath(); c.fill(); glyph(c, what, 0, 0, r * 0.62, '#ffffff');
  } else if (kind === 'need') {
    const h = r * 1.16; c.fillStyle = '#ff6f8b'; c.beginPath(); c.moveTo(0, h);
    c.bezierCurveTo(-h * 1.6, -h * 0.1, -h * 0.85, -h * 1.25, 0, -h * 0.55); c.bezierCurveTo(h * 0.85, -h * 1.25, h * 1.6, -h * 0.1, 0, h); c.fill();
    glyph(c, what, 0, -r * 0.06, r * 0.56, '#ffffff');
  } else if (kind === 'stop') {
    disc(c, 0, 0, r, '#ffffff'); glyph(c, what, 0, -r * 0.3, r * 0.5, HUE[what]);
    box(c, -r * 0.78, r * 0.22, r * 1.56, r * 0.4, 1, '#b3263a'); for (let i = -2; i < 3; i++) { c.fillStyle = '#ffd34d'; c.fillRect(i * r * 0.3 - r * 0.05, r * 0.22, r * 0.1, r * 0.4); }
  } else if (kind === 'hear') {
    disc(c, 0, 0, r, '#ffffff'); glyph(c, what, 0, 0, r * 0.66, HUE[what]);
  } else {
    disc(c, 0, 0, r, '#ffffff'); glyph(c, what, 0, 0, r * 0.6, HUE[what]);
    arc(c, 0, 0, r * 0.9, 0, TAU, r * 0.2, RED); const d = r * 0.64; line(c, [[-d, d], [d, -d]], r * 0.2, RED);
  }
  c.restore();
}
/** The signs of a kind of tenant, in reading order. known: the effects the player has met so far (bits), default all.
    A sign for something that has not appeared yet would only be a riddle, so it is left out. */
function signs(t, known) {
  const w = Rules.WHO[t], out = [], k = known === undefined ? 15 : known; if (!w) return out;
  [1, 2, 4, 8].forEach((b) => { if (w.needs & b) out.push(['need', b]); });
  if (w.stops) out.push(['stop', w.stops]);
  if (w.turns) { if (!(w.needs & w.turns[0])) out.push(['hear', w.turns[0]]); out.push(['send', w.turns[1]]); }
  if (w.sends) out.push(['send', w.sends]);
  [1, 2, 4, 8].forEach((b) => { if (w.hates & b) out.push(['hate', b]); });
  return out.filter((s) => s[1] & k);
}
/* Signs are painted once per kind and size and then only copied: there are many of them and they never change. */
const stamps = new Map(); let sharp = 2;
function stamp(kind, what, r) {
  r = Math.round(r * 2) / 2; const key = kind + what + ':' + r + ':' + sharp; let s = stamps.get(key);
  if (!s) {
    if (stamps.size > 160) stamps.clear();
    s = document.createElement('canvas'); const half = r * 1.5 + 2; s.width = s.height = Math.ceil(half * 2 * sharp); s.half = half;
    const c = s.getContext('2d'); c.setTransform(sharp, 0, 0, sharp, 0, 0); sign(c, kind, what, half, half, r); stamps.set(key, s);
  }
  return s;
}
/** A sign from the stamp box; as cheap as one picture. */
function badge(c, kind, what, x, y, r) { const s = stamp(kind, what, r); c.drawImage(s, x - s.half, y - s.half, s.half * 2, s.half * 2); }
/** All signs of a tenant in a row around x. They are at most rMax in radius and shrink only if width is too small. */
function signRow(c, t, x, y, width, rMax, known) {
  const list = signs(t, known); if (!list.length) return; const r = Math.min(rMax, width / (list.length * 2.2 + 0.1)), step = r * 2.24;
  list.forEach((s, i) => badge(c, s[0], s[1], x + (i - (list.length - 1) / 2) * step, y, r));
}
function heart(c, x, y, h, color) {
  c.fillStyle = color || '#ff6f8b'; c.beginPath(); c.moveTo(x, y + h); c.bezierCurveTo(x - h * 1.6, y - h * 0.1, x - h * 0.85, y - h * 1.25, x, y - h * 0.5);
  c.bezierCurveTo(x + h * 0.85, y - h * 1.25, x + h * 1.6, y - h * 0.1, x, y + h); c.fill();
}
const FONT = 'Fredoka, "Baloo 2", "Trebuchet MS", system-ui, sans-serif';
function measure(c, s, size, weight) { c.save(); c.font = (weight || 700) + ' ' + size + 'px ' + FONT; const w = c.measureText(s).width; c.restore(); return w; }
/** Jumps a little too far and comes back: 0..1 -> 0..1. */
const back = (x) => { x = clamp(x, 0, 1); const s = 1.9; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
/** A word in a bubble. k: seconds since it began. o: { color, ink, left, right: limits, side: the tail goes to the lower left, calm } */
function shout(c, text, x, y, size, k, o) {
  o = o || {}; const f = o.calm ? 1 : back(k / 0.22); if (k <= 0 || f <= 0.02) return;
  let w = measure(c, text, size) + size; if (o.right !== undefined && w > o.right - o.left - 4) { const q = (o.right - o.left - 4) / w; size *= q; w *= q; }
  const h = size * 1.6; if (o.right !== undefined) x = clamp(x, o.left + w / 2 + 2, o.right - w / 2 - 2);
  c.save(); c.translate(x, y); c.scale(f, f); const color = o.color || PAPER;
  poly(c, o.side ? [[-w * 0.4, -h * 0.1], [-w * 0.3, h * 0.42], [-w / 2 - 14, h * 0.62]] : [[-7, h * 0.3], [7, h * 0.3], [-3, h * 0.92]], color);
  box(c, -w / 2, -h / 2, w, h, h * 0.42, color); words(c, text, 0, 0, size, o.ink || INK); c.restore();
}
/** A pointing hand, its tip at (0, 0). */
function finger(c) {
  c.save(); c.rotate(-0.3);
  solid(c, (k) => { k.moveTo(-8, 6); k.arc(0, 6, 8, Math.PI, 0); k.lineTo(8, 24); k.quadraticCurveTo(16, 18, 21, 26); k.quadraticCurveTo(30, 24, 31, 34); k.quadraticCurveTo(38, 34, 36, 44); k.lineTo(31, 62); k.lineTo(-11, 62); k.quadraticCurveTo(-22, 44, -20, 33); k.quadraticCurveTo(-14, 28, -8, 38); k.closePath(); }, '#ffd0a8', -5); c.restore();
}
return { finger, TAU, INK, PAPER, RED, HUE, clamp, lerp, mix, dark, rr, box, disc, oval, poly, line, arc, solid, words, measure, back, shout, heart,
  glyph, sign, badge, signs, signRow, set sharp(v) { sharp = v; }, get sharp() { return sharp; } };
})();

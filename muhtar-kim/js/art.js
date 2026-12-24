/* Muhtar kim? - art.js
   Palette and drawing helpers shared by all games (Muhtar.C and Muhtar.art).
   Style: flat poster shapes, no outlines, one hard shade on the right side,
   sun from the upper left, hard cast shadows to the lower right.
   Everything is drawn in world units. (x, y) is the centre unless noted. */
(function () {
  'use strict';
  const M = Muhtar, view = M.view, clamp = M.clamp, lerp = M.lerp, part = M.part;

  const C = M.C = {
    ink: '#2b1322', paper: '#ffffff', shadow: 'rgba(43,19,34,.28)',
    red: '#e4312b', orange: '#ff7a1c', yellow: '#ffc51f', leaf: '#8fce3c', green: '#1f9d57',
    bottle: '#0d5b4b', teal: '#0aa39d', sky: '#35a7ee', pink: '#ff8ca3', brown: '#8a3f1b',
    simit: '#c96f22', simitDark: '#9d4a14', sesame: '#ffe3a8', tea: '#b8321a', teaLight: '#e2592a',
    skin: '#f0b083', steel: '#cfd8dc', wood: '#b4622d',
    good: '#25b35a', fine: '#b6d62f', meh: '#ffb21a', bad: '#e4312b'
  };

  const art = M.art = {};
  const TAU = Math.PI * 2;

  /* ---------- colour -------------------------------------------------------- */

  const mixed = {};
  function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  /** Mixes two #rrggbb colours; the result is #rrggbb again. */
  art.mix = function (a, b, t) {
    t = Math.round(clamp(t, 0, 1) * 50) / 50;
    const key = a + b + t;
    if (!mixed[key]) {
      const p = rgb(a), q = rgb(b);
      mixed[key] = '#' + p.map((v, i) => Math.round(lerp(v, q[i], t)).toString(16).padStart(2, '0')).join('');
    }
    return mixed[key];
  };
  art.dark = (c, k) => art.mix(c, C.ink, k === undefined ? 0.22 : k);
  art.light = (c, k) => art.mix(c, '#ffffff', k === undefined ? 0.25 : k);
  /** Colour of a quality 0..1. */
  art.quality = (q) => (q >= 0.82 ? C.good : q >= 0.58 ? C.fine : q >= 0.3 ? C.meh : C.bad);

  /* ---------- text ----------------------------------------------------------- */

  let capHalf = 0, widths = new Map(), sprites = new Map();
  art.reset = function () { capHalf = 0; widths.clear(); sprites.clear(); };
  /** The font string for ctx.font at a size in world units. */
  art.font = (size) => (M.fontReady ? '400 ' : '800 ') + size + 'px Lalezar, "Arial Black", "Arial Narrow", system-ui, sans-serif';

  function widthAt100(ctx, s) {
    let w = widths.get(s);
    if (w === undefined) {
      ctx.font = art.font(100);
      w = ctx.measureText(s).width;
      if (widths.size > 400) widths.clear();
      widths.set(s, w);
    }
    return w;
  }
  art.width = (ctx, s, size) => widthAt100(ctx, String(s)) * size / 100;

  /** text(ctx, 'Merhaba', x, y, { size: 24, color, align: 'center', max: width in units,
      stroke: colour, sw: stroke width as a share of the size, rot, base: 'middle' | 'line' })
      Never drawn smaller than 13 real pixels (min: other limit). Returns the size that was used. */
  art.text = function (ctx, s, x, y, o) {
    o = o || {};
    s = String(s);
    let size = o.size || 24;
    if (o.max) size = Math.min(size, o.max / (widthAt100(ctx, s) / 100 || 1));
    size = Math.max(size, (o.min === undefined ? 13 : o.min) / view.scale);
    if (!capHalf) { ctx.font = art.font(100); capHalf = (ctx.measureText('H').actualBoundingBoxAscent || 68) / 200; }
    ctx.save();
    ctx.translate(x, y);
    if (o.rot) ctx.rotate(o.rot);
    ctx.font = art.font(size);
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = 'alphabetic';
    const dy = o.base === 'line' ? 0 : size * capHalf;
    if (o.stroke) {
      ctx.lineJoin = 'round'; ctx.lineWidth = size * (o.sw || 0.2); ctx.strokeStyle = o.stroke;
      ctx.strokeText(s, 0, dy);
    }
    ctx.fillStyle = o.color || C.ink;
    ctx.fillText(s, 0, dy);
    ctx.restore();
    return size;
  };

  /** Breaks a text into lines that fit into a width. */
  art.wrap = function (ctx, s, size, width) {
    size = Math.max(size, 13 / view.scale);
    const out = []; let row = '';
    String(s).split(' ').forEach((w) => {
      const next = row ? row + ' ' + w : w;
      if (row && art.width(ctx, next, size) > width) { out.push(row); row = w; } else row = next;
    });
    out.push(row);
    return out;
  };

  /* ---------- shapes ----------------------------------------------------------- */

  /** Adds a rounded rectangle (x, y = top left) to the current path. */
  art.round = function (ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  art.box = function (ctx, x, y, w, h, r, color) {
    ctx.fillStyle = color; ctx.beginPath(); art.round(ctx, x, y, w, h, r); ctx.fill();
  };
  art.disc = function (ctx, x, y, r, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  };
  art.oval = function (ctx, x, y, rx, ry, color, rot) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); ctx.fill();
  };
  art.poly = function (ctx, points, color) {
    ctx.fillStyle = color; ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath(); ctx.fill();
  };
  /** A flat body with the hard poster shade: path is a function that adds the outline
      to the current path. The shade is the rim that the body leaves when moved by (dx, dy). */
  art.solid = function (ctx, path, color, shade, dx, dy) {
    ctx.save();
    ctx.beginPath(); path(ctx); ctx.clip();
    ctx.fillStyle = shade || art.dark(color); ctx.fill();
    ctx.translate(dx === undefined ? -8 : dx, dy === undefined ? -3 : dy);
    ctx.beginPath(); path(ctx); ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  };

  /** Draws something complicated once and then as a picture. draw(c) paints around (0, 0)
      into a box of w x h units. The key must name everything that changes the look.
      o: rot, scale, sx, fine: so many times sharper, for things shown much larger (needs a key of its own). */
  art.sprite = function (ctx, key, x, y, w, h, draw, o) {
    const k = view.scale * view.dpr * (o && o.fine || 1);
    let s = sprites.get(key);
    if (!s) {
      s = document.createElement('canvas');
      s.width = Math.max(1, Math.ceil(w * k)); s.height = Math.max(1, Math.ceil(h * k));
      const c = s.getContext('2d');
      c.setTransform(k, 0, 0, k, s.width / 2, s.height / 2);
      draw(c);
      if (sprites.size > 80) sprites.clear();
      sprites.set(key, s);
    }
    const bw = s.width / k, bh = s.height / k;
    if (o && (o.rot || o.scale || o.sx)) {
      ctx.save(); ctx.translate(x, y);
      if (o.rot) ctx.rotate(o.rot);
      ctx.scale((o.scale || 1) * (o.sx || 1), o.scale || 1);
      ctx.drawImage(s, -bw / 2, -bh / 2, bw, bh);
      ctx.restore();
    } else ctx.drawImage(s, x - bw / 2, y - bh / 2, bw, bh);
  };

  /* ---------- the world of the street --------------------------------------------- */

  /** Ground colour with flat sun rays, over the whole screen in pixels (intro, result). */
  art.rays = function (ctx, v, color, t) {
    ctx.fillStyle = color; ctx.fillRect(0, 0, v.w, v.h);
    const cx = v.w * (v.wide ? 0.26 : 0.5), cy = v.h * (v.wide ? 0.5 : 0.33), r = v.w + v.h;
    ctx.fillStyle = art.light(color, 0.14);
    const turn = M.calm ? 0 : (t || 0) * 0.06;
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12 + turn;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(a + TAU / 24) * r, cy + Math.sin(a + TAU / 24) * r);
      ctx.fill();
    }
  };

  /** A string of election pennants from one point to another. */
  art.bunting = function (ctx, x0, y0, x1, y1, o) {
    o = o || {};
    const n = o.n || Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 30)), sag = o.sag === undefined ? 26 : o.sag, size = o.size || 24;
    const colors = o.colors || [C.red, C.paper, C.yellow, C.paper, C.green, C.paper], t = M.calm ? 0 : o.t || 0;
    const at = (k) => [lerp(x0, x1, k), lerp(y0, y1, k) + sag * 4 * k * (1 - k)];
    ctx.strokeStyle = o.rope || C.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
    for (let i = 0; i < n; i++) {
      const a = at((i + 0.12) / n), b = at((i + 0.88) / n), sway = Math.sin(t * 2.4 + i * 1.3) * size * 0.16;
      art.poly(ctx, [a, b, [(a[0] + b[0]) / 2 + sway, (a[1] + b[1]) / 2 + size]], colors[i % colors.length]);
    }
  };

  /** Striped shop awning, x, y = top left. */
  art.awning = function (ctx, x, y, w, h, a, b, n) {
    n = n || Math.max(3, Math.round(w / 26));
    const s = w / n;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = i % 2 ? (b || C.paper) : (a || C.red);
      ctx.beginPath(); ctx.moveTo(x + i * s, y); ctx.lineTo(x + (i + 1) * s, y); ctx.lineTo(x + (i + 1) * s, y + h);
      ctx.arc(x + (i + 0.5) * s, y + h, s / 2, 0, Math.PI); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = C.shadow; ctx.fillRect(x, y, w, h * 0.16);
  };

  /** Checked table cloth or tiles, x, y = top left. */
  art.checks = function (ctx, x, y, w, h, size, a, b) {
    ctx.fillStyle = a; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = b;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const i0 = Math.floor(x / size), i1 = Math.ceil((x + w) / size);
    for (let j = 0; j * size < h; j++) for (let i = i0; i < i1; i++) if ((i + j) & 1) ctx.fillRect(i * size, y + j * size, size + 0.3, size + 0.3);
    ctx.restore();
  };

  /** An apartment block, x = left, y = street level. seed changes the details. */
  art.flat = function (ctx, x, y, w, floors, color, seed) {
    const r = M.rng('flat' + seed), fh = 34, h = floors * fh + 12, cols = Math.max(2, Math.round(w / 34)), cw = (w - 10) / cols;
    const shade = art.dark(color, 0.16);
    ctx.fillStyle = color; ctx.fillRect(x, y - h, w, h);
    ctx.fillStyle = shade; ctx.fillRect(x + w - 9, y - h, 9, h);
    ctx.fillStyle = art.dark(color, 0.3); ctx.fillRect(x - 3, y - h - 5, w + 6, 6);
    if (r.chance(0.6)) { ctx.fillStyle = C.ink; ctx.fillRect(x + w * 0.3, y - h - 19, 2, 14); art.oval(ctx, x + w * 0.3 - 4, y - h - 17, 7, 5, C.steel, -0.6); }
    for (let f = 0; f < floors; f++) for (let i = 0; i < cols; i++) {
      const wx = x + 5 + i * cw + cw * 0.18, wy = y - h + 9 + f * fh, ww = cw * 0.64;
      ctx.fillStyle = r.chance(0.25) ? C.yellow : art.dark(color, 0.62); ctx.fillRect(wx, wy, ww, 17);
      ctx.fillStyle = C.paper; ctx.fillRect(wx + ww / 2 - 1, wy, 2, 17);
      const what = r();
      if (what < 0.38) {                                   // balcony with washing
        ctx.fillStyle = shade; ctx.fillRect(wx - 4, wy + 13, ww + 8, 11);
        if (what < 0.2) for (let k = 0; k < 3; k++) { ctx.fillStyle = [C.red, C.paper, C.sky, C.yellow][r.int(0, 3)]; ctx.fillRect(wx - 2 + k * (ww + 4) / 3, wy + 12, (ww + 4) / 3 - 2, 10); }
      } else if (what < 0.5) { ctx.fillStyle = C.steel; ctx.fillRect(wx + ww - 7, wy + 19, 10, 7); } // air conditioner
      else if (what < 0.62) { ctx.fillStyle = C.green; ctx.fillRect(wx, wy + 14, ww, 4); art.disc(ctx, wx + ww * 0.3, wy + 13, 2.6, C.red); art.disc(ctx, wx + ww * 0.7, wy + 13, 2.6, C.pink); }
    }
  };

  /** A shop on the ground floor, x = left, y = pavement. */
  art.shop = function (ctx, x, y, w, name, color, seed) {
    const r = M.rng('dukkan' + seed), h = 58;
    ctx.fillStyle = art.dark(color, 0.3); ctx.fillRect(x, y - h, w, h);
    const door = w > 80 ? 26 : 22, glass = w - door - 18;
    ctx.fillStyle = art.dark(C.teal, 0.5); ctx.fillRect(x + 6, y - 33, glass, 26); ctx.fillRect(x + w - door - 6, y - 33, door, 33);
    ctx.fillStyle = C.paper; ctx.fillRect(x + w - door - 1, y - 27, 4, 9);
    for (let i = 0; i * 9 < glass - 8; i++) art.disc(ctx, x + 12 + i * 9, y - 11, 4.4, [C.red, C.yellow, C.orange, C.leaf][r.int(0, 3)]);
    art.awning(ctx, x + 1, y - 42, w - 2, 8, color === C.red ? C.green : C.red, C.paper, Math.round(w / 13));
    art.box(ctx, x + 4, y - h - 2, w - 8, 17, 3, C.ink);
    art.text(ctx, name, x + w / 2, y - h + 6.5, { size: 15, color: C.yellow, min: 0 });
  };

  art.cloud = function (ctx, x, y, w, color) {
    ctx.fillStyle = color || C.paper; ctx.beginPath();
    ctx.arc(x - w * 0.27, y, w * 0.16, 0, TAU); ctx.arc(x - w * 0.04, y - w * 0.09, w * 0.23, 0, TAU); ctx.arc(x + w * 0.25, y, w * 0.17, 0, TAU);
    ctx.rect(x - w * 0.27, y, w * 0.52, w * 0.16); ctx.fill();
  };

  /** A whole street with blocks, bunting and shops, filling the screen: the home picture.
      o: { sky, base: height of the pavement in world units } */
  art.street = function (ctx, v, t, o) {
    o = o || {};
    const base = o.base === undefined ? v.y1 - 40 : o.base, sky = o.sky || C.sky, w = v.x1 - v.x0, h = v.y1 - v.y0;
    const high = base - v.y0, grow = clamp(high / 420, 0.75, 1.7);      // taller screens get taller houses
    art.sprite(ctx, 'street' + sky + Math.round(base) + '|' + Math.round(w) + 'x' + Math.round(h), (v.x0 + v.x1) / 2, (v.y0 + v.y1) / 2, w, h, (c) => {
      c.translate(-(v.x0 + v.x1) / 2, -(v.y0 + v.y1) / 2);
      c.fillStyle = sky; c.fillRect(v.x0, v.y0, w, h);
      art.disc(c, v.x0 + w * 0.82, v.y0 + high * 0.3, 40, C.yellow);
      const r = M.rng('sokak'), back = art.mix(sky, C.ink, 0.15);
      for (let x = v.x0 - 20; x < v.x1; x += 58) { const k = (190 + r() * 150) * grow; c.fillStyle = back; c.fillRect(x, base - k, 53, k); }
      const wall = [C.pink, C.yellow, C.orange, C.teal, C.leaf, C.red], shops = r.shuffle(['Bakkal', 'Berber', 'Manav', 'Terzi', 'Fırın', 'Kasap', 'Lokanta', 'Saatçi', 'Tuhafiye']);
      let x = v.x0 - 14, i = 0;
      while (x < v.x1) {
        const bw = 84 + r.int(0, 3) * 12, floors = Math.round(r.range(2.6, 5.4) * grow);
        art.flat(c, x, base - 56, bw, floors, wall[i % wall.length], 'k' + i);
        art.shop(c, x, base, bw, shops[i % shops.length], wall[i % wall.length], i);
        x += bw + 3; i++;
      }
      c.fillStyle = art.light(C.steel, 0.3); c.fillRect(v.x0, base, w, 12);
      c.fillStyle = art.mix(C.ink, C.steel, 0.25); c.fillRect(v.x0, base + 12, w, v.y1 - base);
      c.fillStyle = C.paper;
      for (let k = v.x0; k < v.x1; k += 62) c.fillRect(k, base + 42, 34, 6);
    });
    for (let i = 0; i < 3; i++) {
      const cx = v.x0 - 60 + (((i * 0.41 + (M.calm ? 0 : t * 0.008)) % 1) * (w + 120));
      art.cloud(ctx, cx, v.y0 + high * (0.16 + (i % 2) * 0.12) + i * 6, 74 + i * 14);
    }
    const y = Math.max(v.y0 + 30, base - 250 * grow);
    art.bunting(ctx, v.x0 - 10, y, (v.x0 + v.x1) / 2, y + 16, { t: t, sag: 24 });
    art.bunting(ctx, (v.x0 + v.x1) / 2, y + 16, v.x1 + 10, y - 8, { t: t + 2, sag: 24 });
  };

  /* ---------- people ------------------------------------------------------------------ */

  /** The neighbours. Names are first name plus title, so suffixes work with fmt.ek. */
  art.CAST = [
    { id: 'nermin', name: 'Nermin Teyze', scarf: '#e4312b', shirt: '#ffc51f', skin: '#f3b98f', hair: '#5b2c1a', pitch: 1.2 },
    { id: 'hasan', name: 'Hasan Amca', cap: '#6b4a34', shirt: '#1f9d57', skin: '#e9a377', hair: '#d9d3d0', mustache: 'big', pitch: 0.75 },
    { id: 'cemal', name: 'Kapıcı Cemal', shirt: '#35a7ee', skin: '#d98f5f', hair: '#2b1322', mustache: 'thin', bald: true, pitch: 0.85 },
    { id: 'sevgi', name: 'Sevgi Abla', shirt: '#ff8ca3', skin: '#f6c39c', hair: '#c4421d', bun: true, glasses: true, pitch: 1.3 },
    { id: 'riza', name: 'Bakkal Rıza', shirt: '#ffffff', apron: '#0d5b4b', skin: '#eaa67b', hair: '#2b1322', mustache: 'big', pitch: 0.7 },
    { id: 'efe', name: 'Efe', shirt: '#ff7a1c', skin: '#e9a377', hair: '#4a2415', curls: true, small: true, pitch: 1.6 },
    { id: 'leyla', name: 'Leyla', shirt: '#0aa39d', skin: '#c97f52', hair: '#2b1322', long: true, pitch: 1.35 },
    { id: 'naci', name: 'Naci Dede', shirt: '#8a3f1b', skin: '#efb088', hair: '#ffffff', bald: true, glasses: true, mustache: 'big', pitch: 0.6 }
  ];
  art.cast = (id) => art.CAST.find((p) => p.id === id);

  /** A neighbour from the chest up. x, y = middle of the lower edge, h = height in units.
      who: one of art.CAST (or an object like it).
      o: { mood: 'calm' | 'happy' | 'angry' | 'shock' | 'sleepy', look: -1..1, lookY: -1..1, talk: 0..1 (open mouth), flip } */
  art.person = function (ctx, x, y, h, who, o) {
    o = o || {};
    const mood = o.mood || 'calm', look = o.look || 0, lookY = o.lookY || 0, talk = o.talk || 0;
    const skin = who.skin, dark = art.dark(skin, 0.2), k = h / 100 * (who.small ? 0.86 : 1);
    ctx.save();
    ctx.translate(x, y); ctx.scale(k, k);
    if (who.long) art.solid(ctx, (c) => { art.round(c, -27, -92, 54, 72, 24); }, who.hair, art.dark(who.hair, 0.3), -7, 0);
    // body
    art.solid(ctx, (c) => {
      c.moveTo(-44, 1); c.bezierCurveTo(-44, -22, -34, -29, -14, -34); c.lineTo(14, -34);
      c.bezierCurveTo(34, -29, 44, -22, 44, 1); c.closePath();
    }, who.shirt, art.dark(who.shirt, 0.2), -12, 0);
    if (who.apron) { ctx.fillStyle = who.apron; ctx.beginPath(); ctx.moveTo(-22, 1); ctx.lineTo(-19, -20); ctx.lineTo(19, -20); ctx.lineTo(22, 1); ctx.fill(); ctx.fillRect(-18, -33, 5, 15); ctx.fillRect(13, -33, 5, 15); }
    ctx.fillStyle = dark; ctx.beginPath(); art.round(ctx, -10, -48, 20, 22, 9); ctx.fill();
    // head
    const nx = look * 4;
    art.disc(ctx, -21 + look, -64, 5.5, skin); art.disc(ctx, 21 + look, -64, 5.5, dark);
    art.solid(ctx, (c) => {
      c.moveTo(-21, -70); c.bezierCurveTo(-21, -98, 21, -98, 21, -70);
      c.lineTo(20, -56); c.bezierCurveTo(18, -36, -18, -36, -20, -56); c.closePath();
    }, skin, dark, -7, 0);
    // hair and hats
    ctx.fillStyle = who.hair;
    if (who.scarf) {
      art.solid(ctx, (c) => {
        c.moveTo(-25, -40); c.bezierCurveTo(-34, -108, 34, -108, 25, -40); c.quadraticCurveTo(12, -28, 0, -28); c.quadraticCurveTo(-12, -28, -25, -40);
        c.moveTo(16, -66); c.bezierCurveTo(18, -92, -18, -92, -16, -66); c.quadraticCurveTo(-17, -42, 0, -40); c.quadraticCurveTo(17, -42, 16, -66);
      }, who.scarf, art.dark(who.scarf, 0.22), -8, 0);
      [[-18, -82], [-6, -92], [9, -91], [20, -78], [-23, -62], [23, -58], [-20, -46], [18, -42]].forEach((d) => art.disc(ctx, d[0], d[1], 2, C.paper));
    } else if (who.cap) {
      ctx.beginPath(); ctx.arc(-20, -68, 5, 0, TAU); ctx.arc(20, -68, 5, 0, TAU); ctx.fill();
      art.solid(ctx, (c) => { c.moveTo(-25, -78); c.bezierCurveTo(-30, -104, 24, -106, 27, -80); c.quadraticCurveTo(0, -88, -25, -78); }, who.cap, art.dark(who.cap, 0.3), -8, 0);
      ctx.fillStyle = art.dark(who.cap, 0.4); ctx.beginPath(); ctx.moveTo(-28, -76); ctx.quadraticCurveTo(-4 + nx, -90, 24, -79); ctx.quadraticCurveTo(-4, -80, -28, -76); ctx.fill();
    } else if (who.bald) {
      ctx.beginPath(); ctx.arc(-20, -70, 6.5, 0, TAU); ctx.arc(20, -70, 6.5, 0, TAU); ctx.fill();
      art.oval(ctx, -7, -86, 5, 2.4, art.light(skin, 0.45), -0.4);
    } else if (who.curls) {
      [[-18, -80, 9], [-9, -90, 10], [4, -92, 11], [15, -84, 10], [21, -74, 7], [-22, -71, 6]].forEach((d) => art.disc(ctx, d[0], d[1], d[2], who.hair));
    } else {
      ctx.beginPath(); ctx.moveTo(-23, -64); ctx.bezierCurveTo(-28, -104, 28, -104, 23, -64); ctx.quadraticCurveTo(20, -80, 4, -81); ctx.quadraticCurveTo(-14, -80, -19, -72); ctx.fill();
      if (who.bun) { art.disc(ctx, 6, -99, 9, who.hair); art.disc(ctx, 9, -97, 3, C.yellow); }
    }
    // eyes
    const wideEyes = mood === 'shock' ? 1.3 : 1, shut = mood === 'sleepy' ? 0.35 : mood === 'happy' && talk > 0.6 ? 0.2 : 1;
    [-8.5, 8.5].forEach((e, i) => {
      const ex = e + nx * 0.8, ey = -66;
      if (shut < 0.3) { ctx.strokeStyle = C.ink; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey + 2, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else {
        art.oval(ctx, ex, ey, 5.2 * wideEyes, 6 * wideEyes * shut, C.paper);
        art.disc(ctx, ex + look * 2.2, ey + lookY * 2.4, 2.7, C.ink);
      }
      if (who.glasses) { ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 7.6, 0, TAU); ctx.stroke(); }
      const s = i ? 1 : -1, tilt = mood === 'angry' ? 3.6 : mood === 'shock' ? -2 : mood === 'happy' ? -1 : 0, up = mood === 'shock' ? 5 : mood === 'happy' ? 2 : 0;
      ctx.strokeStyle = who.scarf || who.cap ? art.mix(who.hair, C.ink, 0.4) : who.hair; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex + s * 6, -76.5 - up - tilt * 0.4); ctx.lineTo(ex - s * 4.5, -76.5 - up + tilt); ctx.stroke();
    });
    // mouth, then nose and moustache over it
    const my = -48;
    if (mood === 'happy' && talk > 0.08) {                  // a laughing half moon
      ctx.save(); ctx.beginPath(); ctx.moveTo(nx * 0.6 - 10, my - 2); ctx.lineTo(nx * 0.6 + 10, my - 2); ctx.quadraticCurveTo(nx * 0.6 + 8, my + 4 + talk * 6, nx * 0.6, my + 4 + talk * 6); ctx.quadraticCurveTo(nx * 0.6 - 8, my + 4 + talk * 6, nx * 0.6 - 10, my - 2); ctx.closePath();
      ctx.fillStyle = '#6b1322'; ctx.fill(); ctx.clip(); ctx.fillStyle = C.paper; ctx.fillRect(nx * 0.6 - 10, my - 3, 20, 3.6); ctx.restore();
    } else if (talk > 0.08 || mood === 'shock') {
      const open = mood === 'shock' ? 6 : 1.5 + talk * 5.5, wide = mood === 'happy' ? 9 : mood === 'shock' ? 5 : 7;
      art.oval(ctx, nx * 0.6, my + 1, wide, open, '#6b1322');
      if (open > 4) art.oval(ctx, nx * 0.6, my + open * 0.6, wide * 0.6, open * 0.35, C.pink);
    } else {
      ctx.strokeStyle = '#6b1322'; ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.beginPath();
      const bend = mood === 'happy' ? 5 : mood === 'angry' ? -4 : 1;
      ctx.moveTo(nx * 0.6 - 7, my - bend * 0.4); ctx.quadraticCurveTo(nx * 0.6, my + bend, nx * 0.6 + 7, my - bend * 0.4); ctx.stroke();
    }
    if (mood === 'happy' || mood === 'angry') { art.disc(ctx, -14 + nx, -54, 3.6, 'rgba(228,49,43,.28)'); art.disc(ctx, 14 + nx, -54, 3.6, 'rgba(228,49,43,.28)'); }
    ctx.fillStyle = art.mix(skin, C.red, 0.26);
    ctx.beginPath(); ctx.moveTo(nx - 2.5, -67); ctx.bezierCurveTo(nx - 10, -55, nx - 6, -53, nx, -53); ctx.bezierCurveTo(nx + 6, -53, nx + 10, -55, nx + 2.5, -67); ctx.fill();
    if (who.mustache) {
      ctx.fillStyle = who.hair;
      const b = who.mustache === 'big' ? 1 : 0.62, lift = talk * 1.2;
      ctx.beginPath(); ctx.moveTo(nx, -54 - lift);
      ctx.bezierCurveTo(nx + 7 * b, -56 - lift, nx + 12, -50 - lift, nx + 17 * (b + 0.1), -53 - lift);
      ctx.bezierCurveTo(nx + 15 * b, -44 - lift + (1 - b) * 4, nx + 4, -45 - lift, nx, -48 - lift);
      ctx.bezierCurveTo(nx - 4, -45 - lift, nx - 15 * b, -44 - lift + (1 - b) * 4, nx - 17 * (b + 0.1), -53 - lift);
      ctx.bezierCurveTo(nx - 12, -50 - lift, nx - 7 * b, -56 - lift, nx, -54 - lift); ctx.fill();
    }
    ctx.restore();
  };

  /** The street cat, sitting. x, y = middle of the paws, h = height.
      o: { t, look: -1..1, mood: 'calm' | 'shock' | 'happy', color } */
  art.cat = function (ctx, x, y, h, o) {
    o = o || {};
    const t = M.calm ? 0 : o.t || 0, a = o.color || C.orange, b = art.dark(a, 0.24), look = o.look || 0, wide = o.mood === 'shock';
    ctx.save(); ctx.translate(x, y); ctx.scale(h / 100, h / 100);
    ctx.strokeStyle = b; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(24, -7); ctx.bezierCurveTo(58, -4, 52, -34 + Math.sin(t * 1.9) * 7, 62 + Math.sin(t * 1.9) * 8, -46); ctx.stroke();
    art.solid(ctx, (c) => { c.moveTo(-28, 0); c.bezierCurveTo(-36, -34, -20, -58, 0, -58); c.bezierCurveTo(20, -58, 36, -34, 28, 0); c.closePath(); }, a, b, -8, 0);
    art.oval(ctx, -3, -22, 12, 20, C.paper);
    art.oval(ctx, -10, -3, 9, 5, C.paper); art.oval(ctx, 10, -3, 9, 5, C.paper);
    ctx.translate(look * 3, wide ? -3 : 0);
    art.poly(ctx, [[-25, -68], [-23, -99], [-4, -86]], a); art.poly(ctx, [[25, -68], [23, -99], [4, -86]], b);
    art.poly(ctx, [[-20, -78], [-19, -91], [-10, -84]], C.pink);
    art.solid(ctx, (c) => { c.ellipse(0, -68, 27, 22, 0, 0, TAU); }, a, b, -7, 0);
    ctx.fillStyle = b; [-7, 0, 7].forEach((k) => ctx.fillRect(k - 1.7, -90, 3.4, k ? 8 : 11));
    art.oval(ctx, -4, -58, 8, 6, C.paper); art.oval(ctx, 5, -58, 8, 6, C.paper);
    const blink = !wide && Math.sin(t * 0.9) > 0.985;
    [-11, 11].forEach((e) => {
      if (blink || o.mood === 'happy') { ctx.strokeStyle = C.ink; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(e, -68, 4.5, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); return; }
      art.oval(ctx, e, -70, wide ? 7.5 : 6, wide ? 8.5 : 6.5, C.yellow); art.oval(ctx, e + look * 2.4, -70, wide ? 2 : 2.8, wide ? 5 : 5.4, C.ink);
    });
    art.poly(ctx, [[-3.4, -62], [4.4, -62], [0.5, -58]], C.pink);
    ctx.restore();
  };

  /** Speech bubble. x, y = centre of the bubble; tail: [x, y] of the speaker's mouth.
      o: { size: 18, width: 130, color, ink, tail, pop: 0..1 grows it } */
  art.bubble = function (ctx, text, x, y, o) {
    o = o || {};
    const size = Math.max(o.size || 18, 13 / view.scale), rows = art.wrap(ctx, text, size, o.width || 130);
    let w = 0;
    rows.forEach((r) => { w = Math.max(w, art.width(ctx, r, size)); });
    const lh = size * 1.08, bw = w + size * 1.1, bh = rows.length * lh + size * 0.72, k = o.pop === undefined ? 1 : M.ease.back(o.pop);
    x = clamp(x, view.x0 + bw / 2 + 4, view.x1 - bw / 2 - 4);
    if (k <= 0.02) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    const color = o.color || C.paper;
    if (o.tail) {
      const tx = o.tail[0] - x, ty = o.tail[1] - y, a = Math.atan2(ty, tx), len = Math.min(Math.hypot(tx, ty), Math.hypot(bw, bh) / 2 + 26);
      const nx = -Math.sin(a) * 8, ny = Math.cos(a) * 8;
      art.poly(ctx, [[nx, ny], [Math.cos(a) * len, Math.sin(a) * len], [-nx, -ny]], color);
    }
    art.box(ctx, -bw / 2, -bh / 2, bw, bh, size * 0.62, color);
    rows.forEach((r, i) => art.text(ctx, r, 0, (i - (rows.length - 1) / 2) * lh, { size: size, color: o.ink || C.ink }));
    ctx.restore();
  };

  /** A pointing hand for the pictures; the finger tip is at (x, y). press 0..1 bends it down. */
  art.hand = function (ctx, x, y, size, press) {
    const k = (size || 30) / 30, p = press || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.32); ctx.scale(k, k * (1 - p * 0.1));
    art.solid(ctx, (c) => { art.round(c, -10, 30, 30, 26, 4); }, C.red, art.dark(C.red), -6, 0);
    art.solid(ctx, (c) => {
      c.moveTo(-4.5, 5); c.arc(0, 4.5, 4.5, Math.PI, 0); c.lineTo(4.5, 16);
      c.quadraticCurveTo(9, 12, 12, 17); c.quadraticCurveTo(17, 14, 18, 20); c.quadraticCurveTo(22, 19, 21, 25);
      c.lineTo(18, 34); c.lineTo(-7, 34); c.quadraticCurveTo(-13, 24, -12, 18); c.quadraticCurveTo(-8, 15, -4.5, 21); c.closePath();
    }, '#ffd0a8', '#e9a377', -4, 0);
    ctx.restore();
    if (p > 0.5) { ctx.strokeStyle = C.paper; ctx.lineWidth = 2.4 * k; ctx.lineCap = 'round'; [-2.5, -1.57, -0.6].forEach((a) => { ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 9 * k, y + Math.sin(a) * 9 * k); ctx.lineTo(x + Math.cos(a) * 15 * k, y + Math.sin(a) * 15 * k); ctx.stroke(); }); }
  };

  /** A simit from above, r = outer radius. o: { rot, color } About 70 shapes: use art.sprite for many. */
  art.simit = function (ctx, x, y, r, o) {
    o = o || {};
    const color = o.color || C.simit, mid = r * 0.72, w = r * 0.5;
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.lineCap = 'round';
    ctx.strokeStyle = art.dark(color, 0.3); ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, mid, 0, TAU); ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = w * 0.86; ctx.beginPath(); ctx.arc(-r * 0.025, -r * 0.03, mid, 0, TAU); ctx.stroke();
    ctx.strokeStyle = art.light(color, 0.22); ctx.lineWidth = w * 0.26;
    for (let i = 0; i < 9; i++) {
      const a = i * TAU / 9;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * mid * 0.86, Math.sin(a) * mid * 0.86);
      ctx.quadraticCurveTo(Math.cos(a + 0.2) * mid, Math.sin(a + 0.2) * mid, Math.cos(a + 0.46) * mid * 1.14, Math.sin(a + 0.46) * mid * 1.14); ctx.stroke();
    }
    ctx.fillStyle = C.sesame;
    const rand = M.rng('susam');
    for (let i = 0; i < 44; i++) {
      const a = i * TAU / 44 + rand() * 0.1, d = mid + (rand() - 0.5) * w * 0.74;
      ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d, r * 0.048, r * 0.026, rand() * 3, 0, TAU); ctx.fill();
    }
    ctx.restore();
  };

  /** Steam: three slow curls over (x, y). */
  art.steam = function (ctx, x, y, h, t, color) {
    ctx.save(); ctx.strokeStyle = color || 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.lineWidth = h * 0.09;
    if (M.calm) t = 0.4;
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.45 + i / 3) % 1, px = x + (i - 1) * h * 0.3, py = y - k * h * 0.7;
      ctx.globalAlpha = Math.sin(k * Math.PI);
      ctx.beginPath(); ctx.moveTo(px, py);
      ctx.bezierCurveTo(px + h * 0.16, py - h * 0.14, px - h * 0.16, py - h * 0.26, px + h * 0.04, py - h * 0.42); ctx.stroke();
    }
    ctx.restore();
  };

  /* ---------- drawn by the frame ----------------------------------------------------------- */

  /** The painted plate of fx.verdict. */
  art.verdict = function (ctx, v) {
    const y = v.y === undefined ? Math.max(view.safe.y0 + 40, -34) : v.y, x = v.x === undefined ? 180 : v.x;
    const inn = part(v.age, 0, 0.13), out = part(v.age, v.life - 0.18, v.life), s = M.calm ? 1 : 1 + (1 - inn) * 0.7 - Math.sin(inn * Math.PI) * 0.08;
    const color = art.quality(v.q), ink = v.q >= 0.82 || v.q < 0.3 ? C.paper : C.ink, maxW = Math.min(340, (view.x1 - view.x0) - 20);
    let size = 38;
    const tw = art.width(ctx, v.title, size);
    if (tw > maxW - 36) size *= (maxW - 36) / tw;
    const ds = Math.max(21, 14 / view.scale), dw = v.detail ? art.width(ctx, v.detail, ds) : 0;
    const w = Math.max(art.width(ctx, v.title, size), dw) + 36, h = size * 1.12 + (v.detail ? ds * 1.12 : 0) + 6;
    ctx.save();
    ctx.globalAlpha = Math.min(1, inn * 2) * (1 - out);
    ctx.translate(x, y - out * 16); ctx.rotate(-0.05); ctx.scale(s, s);
    art.poly(ctx, [[-w / 2 + 2, -h / 2 + 7], [w / 2 + 9, -h / 2 + 3], [w / 2 + 3, h / 2 + 8], [-w / 2 + 8, h / 2 + 6]], C.ink);
    art.poly(ctx, [[-w / 2 - 4, -h / 2 + 2], [w / 2 + 3, -h / 2 - 4], [w / 2 - 3, h / 2 + 1], [-w / 2 + 2, h / 2]], color);
    const top = v.detail ? -h / 2 + size * 0.6 : 0;
    art.text(ctx, v.title, 0, top, { size: size, color: ink });
    if (v.detail) art.text(ctx, v.detail, 0, h / 2 - ds * 0.62, { size: ds, color: ink });
    ctx.restore();
  };

  /** Rounds, clock and counter of the running game, and the bar of points with its flags, in pixels.
      c: what the frame knows: { bar: points shown, goals, passed, barAt } */
  art.hud = function (ctx, v, g, t, c) {
    const x = v.ins.l + 16, y = v.ins.t + 28, big = v.corners && v.h >= 640 ? 1.45 : 1;      // big screens
    ctx.save(); ctx.scale(big, big);
    let col = 0;                                           // stacked in the corner in landscape
    const row = () => y + (v.corners ? col++ * 36 : 0);
    let right = x;
    if (g.steps && g.steps.total) {
      const n = g.steps.total, done = g.steps.marks.length, gap = Math.min(25, 150 / n), r = Math.min(9, gap * 0.38), py = row();
      art.box(ctx, x - 6, py - r - 6, n * gap + 7, r * 2 + 12, r + 6, C.ink);
      for (let i = 0; i < n; i++) {
        const cx = x + r + i * gap;
        if (i < done) art.disc(ctx, cx, py, r, art.quality(g.steps.marks[i].q));
        else if (i === done) art.disc(ctx, cx, py, r - 1.5 - (M.calm ? 0 : Math.sin(t * 5) * 1.5), C.paper);
        else art.disc(ctx, cx, py, r * 0.62, '#7a5f72');
      }
      right = x + n * gap + 14;
    }
    if (g.clock) {
      const left = Math.max(0, g.clock.left), k = left / g.clock.total, cy = row(), cx = (v.corners ? x : right) + 9, hot = left < 5;
      art.box(ctx, cx - 15, cy - 15, 66, 30, 15, C.ink); ctx.fillStyle = hot ? C.red : C.paper;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 11, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.fill();
      art.text(ctx, Math.ceil(left), cx + 31, cy + 1, { size: 24 + (hot && !M.calm ? (left % 1) * 5 : 0), color: hot ? C.yellow : C.paper, min: 0 });
    }
    if (g.count !== undefined && g.count !== null) {
      const w = art.width(ctx, String(g.count), 24) + 24, cy = row(), cx = v.corners ? x - 6 + w / 2 : v.w / 2;
      art.box(ctx, cx - w / 2, cy - 15, w, 30, 15, C.ink);
      art.text(ctx, g.count, cx, cy + 1, { size: 24, color: C.paper, min: 0 });
    }
    if (c) scoreBar(ctx, v, t, c, x - 6, v.corners ? row() - 6 : y + 23);
    ctx.restore();
  };

  /** Points so far on a line from 0 to 1000. A star for every goal of a level, a letter for every rival. */
  function scoreBar(ctx, v, t, c, x, y) {
    const w = v.corners ? clamp((v.ox - v.ins.l) / (v.h >= 640 ? 1.45 : 1) - 64, 70, 150) : v.w - v.ins.r - x - 106, at = (p) => x + 5 + (w - 10) * p / 1000;
    art.box(ctx, x, y - 5, w, 10, 5, C.ink); art.box(ctx, x + 2, y - 3, w - 4, 6, 3, '#5f4558');
    if (c.bar > 4) art.box(ctx, x + 2, y - 3, Math.max(6, at(c.bar) - x - 2), 6, 3, C.yellow);
    hudText(ctx, Math.round(c.bar), x + w + 6, y + 1, 21, 'left');
    c.goals.forEach((g, i) => {
      const gx = at(g.points), got = i < c.passed, hop = got && i === c.passed - 1 && !M.calm ? Math.sin(part(t - c.barAt, 0, 0.35) * Math.PI) * 5 : 0;
      art.disc(ctx, gx, y - hop, 9, C.ink);
      if (g.star) { ctx.fillStyle = got ? C.yellow : C.paper; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, d = k % 2 ? 3.2 : 7; ctx.lineTo(gx + Math.cos(a) * d, y - hop + Math.sin(a) * d); } ctx.fill(); }
      else { art.disc(ctx, gx, y - hop, 7.2, got ? C.yellow : C.paper); art.text(ctx, Array.from(g.name)[0], gx, y - hop + 0.5, { size: 13, color: C.ink, min: 0 }); }
    });
    // The next flag tells its name at the start and after every flag that was passed.
    const next = c.goals[c.passed], s = t - (c.passed ? c.barAt + 1 : 0.2);
    if (next && s > 0 && s < 3.4) {
      const text = next.name + ' ' + next.points, half = art.width(ctx, text, 17) / 2 + 9, tx = clamp(at(next.points), v.ins.l + half + 6, v.w - v.ins.r - half - 6), ty = y + 24;
      ctx.save(); ctx.globalAlpha = Math.min(part(s, 0, 0.15), 1 - part(s, 3.1, 3.4));
      art.poly(ctx, [[at(next.points) - 5, ty - 11], [at(next.points), ty - 17], [at(next.points) + 5, ty - 11]], C.ink);
      art.box(ctx, tx - half, ty - 12, half * 2, 24, 6, C.ink); art.text(ctx, text, tx, ty + 0.5, { size: 17, color: C.yellow, min: 0 });
      ctx.restore();
    }
  }
  function hudText(ctx, s, x, y, size, align) {
    art.text(ctx, s, x, y, { size: size, color: C.paper, stroke: C.ink, sw: 0.22, align: align, min: 0 });
  }
})();

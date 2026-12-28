/* Sprites: every figure and thing by name and frame.
   Sprites.draw(g, name, frame, x, y, {flip, look})  puts the foot point on (x, y).
   Pictures are painted when they are first needed and kept. Light comes from the
   top left, every figure has a one pixel ink line around it. */
(function (root) {
  'use strict';
  const X = root.Pixels;
  const cache = new Map();
  const make = {};    // name -> function(frame, look) returning a sprite
  const count = {};   // name -> number of different frames
  const pic = (w, h, ax, ay, fn, after) => { // painted around the foot point
    const p = new X.Paper(w, h).at(ax, ay); fn(p); p.at(0, 0); if (after) after(p);
    return { w, h, ax, ay, img: p.canvas(), flip: null };
  };
  const wrap = (f, n) => ((Math.floor(f) % n) + n) % n;

  /* ---- costumes ------------------------------------------------------------
     Zıpır is painted with materials: 1 2 jacket and its shade, 3 4 trousers, 5 6 shoes,
     7 0 sleeves, 8 9 hair, G gloves. A costume says which colours they are and adds
     hats, capes and helmets, so the outline changes too. */
  const hatRows = (all, dx, dy, flat) => (p, x, y, t, low) => { const rows = !low ? all : flat !== undefined ? all.slice(all.length - flat) : all.filter((r, i) => i === 0 || i >= all.length - 4); p.rows(x + dx, y + dy - rows.length + 1, rows.map((r, j) => t ? shift(r, Math.round(t * (rows.length - 1 - j) / 4)) : r)); };
  const shift = (r, n) => n > 0 ? '.'.repeat(n) + r : n < 0 ? (r.slice(-n) + '.'.repeat(-n)) : r;
  const WEAR = {
    klasik: { m: { 1: 'y', 2: 'o', 3: 'u', 4: 'v', 5: 'r', 6: 'R', 7: 'y', 0: 'o', 8: 'P', 9: 'v', G: 'w' }, buttons: 'r', ruff: 1,
      hat: hatRows(['...ww..', '...wc..', '...r...', '..rrr..', '..ccc..', '..rrR..', '.rrrrR.', '.cccccC'], -4, 0), stump: hatRows(['..rrR..', '.rrrrR.', '.cccccC'], -4, 0, 0) },
    kaptan: { m: { 1: 'u', 2: 'v', 3: 'w', 4: 'C', 5: 'v', 6: 'k', 7: 'u', 0: 'v', 8: 'o', 9: 'S', G: 'w' }, buttons: 'y', collar: 'w',
      hat: hatRows(['.wwwwwwww.', 'wwwwwwwwwC', '.wwwywwwC.', '..vvyvvv..', '..uuuuvvkk'], -5, 1, 3) },
    asci: { m: { 1: 'w', 2: 'C', 3: 'r', 4: 'R', 5: 'e', 6: 'v', 7: 'w', 0: 'C', 8: 'b', 9: 'B', G: 'p' }, buttons: 'e', collar: 'r', apron: 1,
      hat: hatRows(['..ww.www..', '.wwwwwwwC.', '.wwwwwwwC.', '..wCwCwC..', '..ccccCC..'], -5, 0, 2) },
    kovboy: { m: { 1: 'r', 2: 'R', 3: 'U', 4: 'u', 5: 'b', 6: 'B', 7: 'c', 0: 'C', 8: 'y', 9: 's', G: 's' }, vest: 1, scarf: 'l',
      hat: hatRows(['...ssassS...', '...assssS...', '...assssS...', '...RRRRRR...', 's..assssS..S', 'sssasssssSSS', '..sSSSSSSS..'], -6, 2, 4) },
    tavuk: { m: { 1: 'w', 2: 'C', 3: 'w', 4: 'C', 5: 'o', 6: 'r', 7: 'w', 0: 'C', 8: 'w', 9: 'C', G: 'w' }, bird: 1, keep: 1,
      hat: hatRows(['...rr.rr.', '..rrrrrrr', '..rRrrRrr', '.wwwwwwww'], -5, 1) },
    sihirbaz: { m: { 1: 'P', 2: 'v', 3: 'e', 4: 'v', 5: 'y', 6: 's', 7: 'P', 0: 'v', 8: 'e', 9: 'v', G: 'w' }, cape: 'r', shirt: 1,
      hat: hatRows(['..PPPPPPv..', '..PpPPPPv..', '..PpPPPPv..', '..yyyyyyo..', '..PPPPPvv..', 'PPPPPPPPPvv'], -5, 1, 3) },
    astronot: { m: { 1: 'w', 2: 'e', 3: 'w', 4: 'e', 5: 'o', 6: 'R', 7: 'w', 0: 'e', 8: 'o', 9: 'R', G: 'o' }, helmet: 1, pack: 1, keep: 1 },
    yildiz: { m: { 1: 'y', 2: 'o', 3: 'P', 4: 'v', 5: 'w', 6: 'C', 7: 'Y', 0: 'y', 8: 'b', 9: 'B', G: 'p' }, afro: 1, glasses: 1, flare: 1, keep: 1, shiny: 1 }
  };
  const COSTUMES = [['klasik', 'Klasik'], ['kaptan', 'Kaptan'], ['asci', 'Aşçı'], ['kovboy', 'Kovboy'], ['tavuk', 'Tavuk'], ['sihirbaz', 'Sihirbaz'], ['astronot', 'Astronot'], ['yildiz', 'Yıldız']].map(c => ({ id: c[0], name: c[1] }));
  const SOOT = { w: 'C', c: 'e', C: 'v', p: 'e', P: 'b', y: 'S', Y: 'S', o: 'b', r: 'b', R: 'B', u: 'v', U: 'e', v: 'B', a: 'S', s: 'b', S: 'b', e: 'v', g: 'B', m: 'e', l: 'S' }; // singed; only the eyes (W) stay white

  // ---- Zıpır ----------------------------------------------------------------
  // The head looks to the right. x, y is the neck.
  const HEAD = ['...wccccc..', '.8wccccccc.', '88wcccccccc', '988ccccccccC'.slice(0, 11), '88ccccccccC', '988cccccCC.', '.9.ccccCC..', '....CCC....'];
  const head = (p, x, y, q, K) => {
    const X0 = x - 5, Y0 = y - 8;
    if (K.afro) { const u = q.low ? 2 : 0; p.blob(x - 0.7, y - 5.6 + u, 7.1, 6.4 - u, ['S', '8', '9'], [-0.7, 0.5]); for (const s of [[-6, -8], [-3, -10.6], [2, -10.6], [5, -8.4], [-6.5, -4]]) p.disc(x + s[0], y + s[1] + u * 1.6, 1.4, 1.4, '8'); } // no higher and wider than a hat: he goes under lamps and through rings with it
    p.rows(X0, Y0, q.back ? HEAD.map(r => r.replace(/[cw]/g, '8').replace(/C/g, '9')) : HEAD);
    if (K.afro) p.rows(X0, Y0 - 1, ['..88888888', '..88888...', '888.......', '88........']);
    if (K.bird) { p.rows(X0, Y0, ['...wwwwww..', '..wwwwwww..', '.wwww......', '.wwww......', '.wwww......', '.CwwwC.....', '..CCwwCCC..', '...CCCCC...']); }
    const ex = X0 + 6, ey = Y0 + 2;
    if (!q.back) {
      const F = q.face || 'n';
      if (F === 'n') { p.rect(ex, ey, 1, 2, 'k').rect(ex + 2, ey, 1, 2, 'k'); p.rows(ex - 1, ey + 3, ['.....', 'RrrR.']); }
      if (F === 'grin') { p.rect(ex, ey, 1, 2, 'k').rect(ex + 2, ey, 1, 2, 'k'); p.rows(ex - 2, ey + 3, ['R...R', '.RwwR', '..RR.']); }
      if (F === 'o') { p.rect(ex - 1, ey - 1, 2, 3, 'W').rect(ex + 2, ey - 1, 2, 3, 'W'); p.set(ex, ey + 1, 'k').set(ex + 2, ey + 1, 'k'); p.rows(ex, ey + 3, ['.RR', '.RR']); }
      if (F === 'x') { p.rows(ex - 2, ey - 1, ['k.k.k.k', '.k...k.', 'k.k.k.k'].map(r => r.slice(0, 6))); p.rows(ex, ey + 3, ['RrR']); }
      if (F === 'shut') { p.rows(ex - 1, ey, ['k.k.k', '.k.k.'].map(r => r.slice(0, 5))); p.rows(ex - 1, ey + 3, ['....', 'RrrR']); }
      if (F === 'sad') { p.rows(ex - 1, ey - 1, ['.k..k.', 'k....k'].map(r => r.slice(0, 5))); p.set(ex, ey + 1, 'k').set(ex + 2, ey + 1, 'k'); p.rows(ex - 1, ey + 3, ['.RRR', 'R...']); }
      if (F === 'soot') { p.rect(ex - 2, ey - 1, 3, 3, 'W').rect(ex + 2, ey - 1, 3, 3, 'W'); p.set(ex - (q.d && q.d[0] > 0 ? 1 : 0), ey, 'k').set(ex + (q.d && q.d[0] > 0 ? 3 : 4), ey, 'k'); p.rect(ex, ey + 4, 2, 1, 'R'); p.rows(ex - 4, ey + 1, ['v.', 'vv', '.v']); p.set(ex + 1, ey - 2, 'v').set(ex - 1, ey - 2, 'v'); }
      else p.set(ex - 2, ey + 2, 'p').set(ex - 1, ey + 2, 'p');
      if (K.glasses && F !== 'x' && F !== 'soot') p.rows(ex - 3, ey - 1, ['kkkkkkkk', '.kwkkkwk', '.kkk.kkk', '..k...k.']);
      if (K.bird) p.rows(ex + 2, ey + 1, ['yyo.', 'yyyo', 'oo..']); else p.rows(ex + 3, ey + 1, ['pr.', 'rrR', '.R.'].slice(0, F === 'n' || F === 'grin' ? 2 : 2));
    }
    if (!q.bare || K.keep) { if (K.hat) K.hat(p, x, Y0, q.hat || 0, q.low); }
    else p.rows(X0 + 2, Y0 - 1, ['8.....', '.wcccc']); // one hair stands up
    if (K.helmet) { // glass ball, the light sits on it
      const cx = x + 0.5, cy = y - 4.5; for (let a = 0; a < 80; a++) { const s = a / 80 * 6.2832; p.set(cx + Math.cos(s) * 7.3, cy + Math.sin(s) * 7, Math.sin(s) + Math.cos(s) < -0.6 ? 'w' : 'U'); }
      p.rows(x - 4, y - 10, ['.ww', 'w..']); p.rect(x - 5, y + 1, 11, 2, 'e'); p.rect(x - 5, y + 1, 9, 1, 'w'); p.rect(x - 4, y - 13, 1, 2, 'e'); p.rect(x - 5, y - 15, 2, 2, 'r');
    }
  };
  /* A pose, all from the foot point, y up is negative:
     h hip, n neck, d head shift, aB aF arms [elbow x, y, hand x, y] from the shoulder,
     lB lF legs [knee x, y, foot x, y, toe] from the hip. toe: 0 flat, 1 heel first, 2 on tiptoe, 3 hanging */
  const SHOE = [['55.55', '55556'], ['...55', '55555', '6655.'], ['55...', '5555.', '.6666'], ['55.', '55.', '556', '.66']];
  const clown = (p, q, K) => {
    const h = q.h || [0, -9], n = q.n || [h[0], h[1] - 7], sh = [n[0], n[1] + 2];
    const leg = (l, back) => {
      const a = back ? '4' : '3', b = '4', kx = h[0] + l[0], ky = h[1] + l[1], fx = h[0] + l[2], fy = h[1] + l[3];
      p.limb([[h[0] + (back ? 1 : -1), h[1], 4], [kx, ky, 3], [fx, fy - 1, K.flare ? 4 : 2]], a, b);
      if (K.bird) p.limb([[kx, ky + 1, 1], [fx, fy - 1, 1]], 'o', 'o');
      const s = SHOE[l[4] || 0]; p.rows(fx - (l[4] === 2 ? 0 : 1), fy - (l[4] === 1 ? 1 : 0), back ? s.map(r => r.replace(/5/g, '6')) : s);
    };
    const arm = (a, back) => {
      const s = [sh[0] + (back ? 1 : -1), sh[1]];
      if (!back) p.limb([[s[0], s[1], 3], [s[0] + a[0], s[1] + a[1], 3], [s[0] + a[2] * 0.8, s[1] + a[3] * 0.8, 3]], '0', '0');
      p.limb([[s[0], s[1], 2], [s[0] + a[0], s[1] + a[1], 2], [s[0] + a[2], s[1] + a[3], 2]], back ? '0' : '7', '0');
      p.rect(Math.round(s[0] + a[2]) - 1, Math.round(s[1] + a[3]) - 1, 2, 2, 'G'); if (!back) p.set(Math.round(s[0] + a[2]) + (a[2] < 0 ? -2 : 1), Math.round(s[1] + a[3]) - 1, 'G');
    };
    const w = q.wind || 0; // wind: how much cloth flies back
    if (K.cape) p.poly([[n[0] - 1, n[1]], [n[0] + 3, n[1] + 1], [h[0] + 1, h[1] + 2], [h[0] - 6 - w * 2, h[1] + 5 - w * 3], [h[0] - 8 - w * 3, h[1] + 3 - w * 4]], K.cape);
    if (K.cape) p.line(h[0] - 7 - w * 3, h[1] + 4 - w * 4, h[0] - 3, h[1] + 4 - w * 1.5, 'R');
    if (K.bird) { p.rows(h[0] - 8, h[1] - 4, ['ww...', '.www.', 'wwwww', '.CCww']); }
    if (K.pack) p.rows(n[0] - 6, n[1] + 1, ['eee', 'eUe', 'eee', 'eee', 'vve']);
    arm(q.aB, true); leg(q.lB, true);
    // jacket
    p.poly([[h[0] - 3, h[1] + 2], [h[0] + 3, h[1] + 2], [n[0] + 3, n[1]], [n[0] - 2, n[1]]], '1');
    p.limb([[h[0] + 2, h[1] + 1, 1], [n[0] + 2, n[1] + 1, 1]], '2', '2'); p.rect(h[0] - 3, h[1] + 1, 6, 1, '2');
    leg(q.lF, false);
    const at = k => [Math.round(n[0] + (h[0] - n[0]) * k), Math.round(n[1] + (h[1] - n[1]) * k)];
    if (K.buttons) { const a = at(0.42), b = at(0.86); p.set(a[0] + 1, a[1], K.buttons).set(b[0] + 1, b[1], K.buttons); }
    if (K.vest) { const a = at(0.6); p.rect(a[0] + 1, a[1] - 2, 1, 4, 'c'); p.rect(h[0] - 3, h[1] + 1, 6, 1, 'y'); }
    if (K.apron) { const a = at(0.6); p.rect(a[0] - 1, a[1], 4, 1, 'e'); p.rect(h[0] - 2, h[1] + 1, 5, 2, 'w'); }
    if (K.shirt) { const a = at(0.3); p.rect(a[0], a[1], 2, 3, 'w'); p.set(a[0], a[1], 'r').set(a[0] + 1, a[1], 'r'); }
    if (K.shiny) { const a = at(0.4), b = at(0.8); p.set(a[0] - 1, a[1], 'w').set(b[0] - 1, b[1], 'Y').set(a[0] + 1, a[1] + 1, 'w'); }
    if (K.pack) { const a = at(0.6); p.rect(a[0], a[1], 2, 1, 'r'); p.set(a[0], a[1] + 1, 'u'); }
    const hd = q.d || [0, 0], hx = n[0] + hd[0] + 1, hy = n[1] + hd[1];
    if (q.armsUp) arm(q.aF, false);
    head(p, hx, hy, q, K);
    if (K.ruff) { p.rows(n[0] - 3, n[1] - 1, ['wwwwwww', '.CwCwC.']); }
    if (K.collar) p.rect(n[0] - 2, n[1], 5, 1, K.collar);
    if (K.scarf) p.rows(n[0] - 2, n[1] - 1, ['lllll', '.lll.', '..l..']);
    if (!q.armsUp) arm(q.aF, false);
  };
  const POSE = {
    ride: [{ h: [-1, -4], n: [0, -11], aB: [2, 3, 5, 3], aF: [2, 4, 6, 4], lB: [3, 1, 4, 5, 3], lF: [3, 2, 3, 7, 3] }, { h: [-1, -5], n: [1, -12], aB: [2, 3, 5, 4], aF: [2, 4, 6, 5], lB: [3, 1, 4, 5, 3], lF: [3, 2, 2, 7, 3], hat: -1 }],
    duck: [{ h: [-5, -4], n: [1, -5], d: [3, 4], aB: [4, 2, 7, 3], aF: [2, 3, 6, 4], lB: [4, 2, 5, 6, 3], lF: [4, 3, 4, 7, 3], face: 'shut', low: 1, hat: 0 }, { h: [-5, -4], n: [1, -5], d: [3, 5], aB: [4, 2, 7, 3], aF: [2, 3, 6, 4], lB: [4, 2, 5, 6, 3], lF: [4, 3, 4, 7, 3], face: 'shut', low: 1, hat: 0 }], // lies flat on the lion, under the ring that hangs
    leap: [{ h: [0, -7], n: [1, -14], aB: [3, -4, 5, -8], aF: [-3, -4, -6, -7], lB: [4, 2, 7, 3, 1], lF: [-3, 3, -6, 4, 2], face: 'o', hat: -2, wind: 2, armsUp: 1 }],
    stand: [{ aB: [3, 3, 4, 6], aF: [-2, 3, -3, 7], lB: [1, 4, 2, 7], lF: [-1, 4, -2, 7] }, { h: [0, -8], n: [0, -15], aB: [3, 3, 4, 6], aF: [-3, 3, -3, 7], lB: [2, 3, 2, 6], lF: [-1, 3, -2, 6] }],
    walk: [
      { h: [0, -8], aB: [-3, 3, -5, 4], aF: [3, 3, 6, 2], lB: [3, 3, 5, 6, 1], lF: [-2, 3, -5, 6, 2] },
      { h: [0, -9], aB: [-2, 3, -3, 5], aF: [2, 4, 4, 4], lB: [1, 4, 1, 7], lF: [2, 3, -1, 5, 2], hat: -1 },
      { h: [0, -8], aB: [3, 3, 6, 2], aF: [-3, 3, -5, 4], lB: [-2, 3, -5, 6, 2], lF: [3, 3, 5, 6, 1] },
      { h: [0, -9], aB: [2, 4, 4, 4], aF: [-2, 3, -3, 5], lB: [2, 3, -1, 5, 2], lF: [1, 4, 1, 7], hat: -1 }],
    run: [
      { h: [0, -9], n: [3, -15], aB: [-4, 1, -6, -2], aF: [4, 2, 6, -1], lB: [4, 2, 7, 5, 1], lF: [-4, 3, -7, 3, 3], hat: -2, wind: 1 },
      { h: [0, -7], n: [2, -14], aB: [-3, 2, -4, 2], aF: [3, 3, 5, 3], lB: [2, 3, 1, 5], lF: [1, 4, -3, 3, 3], hat: -1, wind: 1 },
      { h: [0, -10], n: [3, -16], aB: [2, 3, 4, 2], aF: [-2, 3, -4, 1], lB: [-1, 4, -4, 7, 2], lF: [4, 2, 4, 5, 1], hat: -2, wind: 2 },
      { h: [0, -9], n: [3, -15], aB: [4, 2, 6, -1], aF: [-4, 1, -6, -2], lB: [-4, 3, -7, 3, 3], lF: [4, 2, 7, 5, 1], hat: -2, wind: 1 },
      { h: [0, -7], n: [2, -14], aB: [3, 3, 5, 3], aF: [-3, 2, -4, 2], lB: [1, 4, -3, 3, 3], lF: [2, 3, 1, 5], hat: -1, wind: 1 },
      { h: [0, -10], n: [3, -16], aB: [-2, 3, -4, 1], aF: [2, 3, 4, 2], lB: [4, 2, 4, 5, 1], lF: [-1, 4, -4, 7, 2], hat: -2, wind: 2 }],
    ip: [ // on the rope, toes first, arms like a balance pole
      { h: [0, -8], n: [0, -15], aB: [6, -1, 10, -3], aF: [-5, 0, -9, -1], lB: [2, 3, 3, 6, 0], lF: [-1, 3, -3, 6, 2] },
      { h: [0, -9], n: [-1, -16], aB: [6, 0, 10, 0], aF: [-5, -1, -9, -3], lB: [0, 4, 0, 7, 0], lF: [3, 2, 2, 5, 2], d: [1, 0] },
      { h: [0, -8], n: [0, -15], aB: [6, 0, 10, -1], aF: [-5, -1, -9, -3], lB: [-1, 3, -3, 6, 2], lF: [2, 3, 3, 6, 0] },
      { h: [0, -9], n: [1, -16], aB: [6, -1, 10, -4], aF: [-5, 0, -9, 0], lB: [3, 2, 2, 5, 2], lF: [0, 4, 0, 7, 0], d: [-1, 0] }],
    wobble: [{ h: [1, -9], n: [-4, -14], aB: [3, -5, 5, -9], aF: [-4, -4, -8, -5], lB: [3, 1, 6, 3, 1], lF: [-1, 4, -1, 7, 0], face: 'o', hat: -2, armsUp: 1 }, { h: [-1, -9], n: [5, -14], aB: [4, 2, 8, -1], aF: [-2, -5, -5, -8], lB: [1, 4, 1, 7, 0], lF: [-4, 1, -7, 2, 2], face: 'o', hat: 2 }],
    crouch: [{ h: [-1, -6], n: [1, -11], aB: [-3, 2, -6, 1], aF: [-4, 1, -8, 1], lB: [4, 0, 2, 4], lF: [3, 1, -1, 4], face: 'shut' }],
    up: [{ h: [0, -8], n: [0, -16], aB: [2, -5, 3, -10], aF: [-3, -4, -3, -10], lB: [2, 3, 0, 6, 3], lF: [-1, 4, -2, 7, 3], hat: -1, wind: -1, face: 'grin', armsUp: 1 }],
    mid: [{ h: [0, -9], n: [0, -16], aB: [5, -1, 9, -4], aF: [-5, -1, -9, -4], lB: [5, 0, 8, 2, 1], lF: [-5, 0, -8, 2, 2], face: 'grin', wind: 1 }],
    down: [{ h: [0, -9], n: [0, -16], aB: [4, -4, 6, -9], aF: [-4, -4, -7, -8], lB: [3, 3, 4, 6, 0], lF: [-2, 3, -3, 6, 0], face: 'o', hat: 1, wind: 3, armsUp: 1 }],
    flip: Array.from({ length: 8 }, (_, i) => ({ h: [-2, -9], n: [0, -14], d: [0, 1], aB: [4, 3, 5, 6], aF: [3, 5, 5, 8], lB: [5, -2, 3, 3], lF: [5, -1, 2, 4], face: 'shut', turn: i / 8, bare: 0 })),
    tumble: [0, 1, 2, 3].map(i => ({ h: [0, -10], n: [0, -17], aB: [4, -3, 7, -6], aF: [-4, -2, -8, i % 2 ? 1 : -5], lB: [4, 2, 7, 5, 1], lF: [-3, 3, -6, i % 2 ? 6 : 3, 2], face: i % 2 ? 'x' : 'o', bare: 1, turn: i / 4 })),
    sit: [{ h: [-3, -3], n: [-3, -10], aB: [3, 3, 4, 7], aF: [-3, 3, -4, 7], lB: [4, -1, 8, 0, 1], lF: [4, 0, 9, 1, 1], face: 'x', bare: 1, d: [-1, 0] }, { h: [-3, -3], n: [-3, -10], aB: [3, 3, 4, 7], aF: [-3, 3, -4, 7], lB: [4, -1, 8, 0, 1], lF: [4, 0, 9, 1, 1], face: 'x', bare: 1, d: [1, 1] }],
    cheer: [{ aB: [4, -3, 6, -8], aF: [-4, -3, -6, -8], lB: [1, 4, 3, 7], lF: [-1, 4, -3, 7], face: 'grin', armsUp: 1 }, { h: [0, -11], aB: [4, -4, 5, -9], aF: [-4, -4, -5, -9], lB: [4, 2, 3, 6, 3], lF: [-4, 2, -3, 6, 3], face: 'grin', hat: 0, armsUp: 1, wind: 1 }],
    hang: [{ h: [0, -6], n: [0, -12], aB: [6, -4, 4, -14], aF: [-6, -4, -4, -14], lB: [2, 3, 1, 7, 3], lF: [-1, 4, -1, 8, 3], face: 'o', armsUp: 1 }, { h: [-2, -6], n: [0, -12], aB: [6, -4, 4, -14], aF: [-6, -4, -4, -14], lB: [-2, 3, -6, 5, 2], lF: [2, 3, 5, 6, 1], face: 'o', hat: 1, armsUp: 1 }, { h: [2, -6], n: [0, -12], aB: [6, -4, 4, -14], aF: [-6, -4, -4, -14], lB: [2, 3, 6, 4, 1], lF: [-2, 3, -4, 6, 2], face: 'o', hat: -1, armsUp: 1 }],
    air: [ // cartoon run on nothing
      { h: [0, -10], n: [0, -16], aB: [4, 1, 6, -2], aF: [-4, 1, -6, -2], lB: [5, 0, 7, 4, 1], lF: [-4, 2, -7, 0, 3], face: 'n' }, { h: [0, -10], n: [0, -16], aB: [3, 3, 6, 3], aF: [-3, 3, -6, 3], lB: [2, 4, 0, 7, 2], lF: [2, -1, 5, 2, 1], face: 'n' },
      { h: [0, -10], n: [0, -16], aB: [4, 1, 6, -2], aF: [-4, 1, -6, -2], lB: [-4, 2, -7, 0, 3], lF: [5, 0, 7, 4, 1], face: 'n' }, { h: [0, -10], n: [0, -16], aB: [3, 3, 6, 3], aF: [-3, 3, -6, 3], lB: [2, -1, 5, 2, 1], lF: [2, 4, 0, 7, 2], face: 'n' }],
    wave: [{ aB: [6, -1, 8, -7], aF: [-2, 3, -3, 7], lB: [1, 4, 1, 7, 3], lF: [-1, 4, -2, 7, 3], face: 'sad' }, { aB: [6, 0, 11, -4], aF: [-2, 3, -3, 7], lB: [1, 4, 1, 7, 3], lF: [-1, 4, -2, 7, 3], face: 'sad', hat: 1 }],
    net: [{ h: [-2, -2], n: [-5, -7], aB: [4, -3, 7, -6], aF: [-4, 0, -7, -3], lB: [4, -4, 8, -7, 1], lF: [4, -2, 9, -4, 1], face: 'x', bare: 1 }, { h: [-2, -1], n: [-6, -5], aB: [4, -2, 8, -3], aF: [-4, 1, -8, 0], lB: [4, -4, 7, -9, 1], lF: [5, -2, 9, -6, 1], face: 'x', bare: 1 }],
    bow: [{ h: [-1, -9], n: [4, -13], aB: [3, 4, 2, 7], aF: [-4, -1, -8, -3], lB: [1, 4, 2, 7], lF: [-1, 4, -2, 7], face: 'shut', d: [2, 3] }, { h: [-1, -9], n: [2, -15], aB: [3, 3, 6, 5], aF: [-4, 1, -8, 0], lB: [1, 4, 2, 7], lF: [-1, 4, -2, 7], face: 'grin', d: [1, 1] }],
    sulk: [{ aB: [3, 3, -1, 4], aF: [1, 4, 5, 3], lB: [1, 4, 2, 7], lF: [-1, 4, -2, 7], face: 'sad', d: [0, 1] }, { h: [0, -8], aB: [3, 3, -1, 4], aF: [1, 4, 5, 3], lB: [1, 3, 3, 6, 1], lF: [-1, 3, -2, 6], face: 'sad', d: [0, 1], hat: 1 }],
    slide: [{ h: [-5, -3], n: [2, -3], d: [4, 2], aB: [4, -2, 9, 1], aF: [4, 1, 8, 2], lB: [-5, -1, -9, -4, 3], lF: [-5, 0, -10, 1, 3], face: 'x', bare: 1 }, { h: [-5, -3], n: [2, -3], d: [4, 2], aB: [4, -2, 9, 1], aF: [4, 1, 8, 2], lB: [-5, -2, -8, -6, 3], lF: [-5, -1, -9, -3, 3], face: 'x', bare: 1 }]
  };
  POSE.at = POSE.crouch.length && [ // stands on the horse, knees take the gallop
    { h: [-1, -7], n: [2, -13], aB: [3, 3, 7, 3], aF: [3, 4, 8, 4], lB: [4, 1, 3, 5], lF: [3, 2, -1, 5], hat: -2, wind: 2 }, { h: [-1, -8], n: [2, -14], aB: [3, 3, 7, 4], aF: [3, 4, 8, 5], lB: [4, 2, 3, 6], lF: [2, 3, -1, 6], hat: -2, wind: 3 },
    { h: [-2, -6], n: [2, -12], aB: [4, 2, 8, 2], aF: [4, 3, 9, 3], lB: [5, 0, 4, 4], lF: [4, 1, 0, 4], hat: -1, wind: 2 }];
  const finish = look => p => { const K = WEAR[(look && look.c)] || WEAR.klasik; p.swap(K.m); if (look && look.soot) p.swap(SOOT); p.swap({ W: 'w' }); p.outline('k'); if (look && look.soot) smoke(p, look.puff); };
  // small puffs above something that was too close to the fire
  const smoke = p => { let top = 0; while (top < p.h && !p.d.slice(top * p.w, top * p.w + p.w).some(q => q)) top++; const x = p.d.slice(top * p.w, top * p.w + p.w).findIndex(q => q); p.at(0, 0); p.rows(x, top - 6, ['..ee..', '.ecce.', '..eee.', '......', '.ee...', '.e....']); };
  // look.tip 0 = without the soft tip of the hat. Only for measuring: so test/shapes.js finds it in every pose, also when he turns over
  const wear = look => { const K = WEAR[(look && look.c)] || WEAR.klasik; return look && look.tip === 0 && K.stump ? { ...K, hat: K.stump } : K; };
  for (const name in POSE) {
    count['zipir.' + name] = POSE[name].length;
    make['zipir.' + name] = (f, look) => {
      let q = POSE[name][wrap(f, POSE[name].length)]; const K = wear(look), done = finish(look); if (look && look.soot) q = { ...q, face: 'soot' };
      return pic(48, 52, 23, 43, p => clown(p, q, K), p => { if (q.turn) p.turn(q.turn * 2 * Math.PI, 23, 43 - 15); done(p); });
    };
  }
  // hangs from the bar: the zero point is the bar, the body follows the rope
  count['zipir.trapez'] = 9;
  make['zipir.trapez'] = (f, look) => {
    const k = wrap(f, 9), a = -(k - 4) * 15 * Math.PI / 180, K = wear(look), done = finish(look), lag = [-3, -2, -1, 0, 0, 0, 1, 2, 3][k];
    // body straight below the bar, then turned as a whole; legs trail a little behind
    const q = { h: [-lag * 0.4, 23], n: [0, 16], aB: [6, -6, 4, -17], aF: [-6, -6, -4, -17], lB: [1 - lag * 0.6, 4, 2 - lag * 1.6, 8 - Math.abs(lag) * 0.6, 3], lF: [-1 - lag * 0.6, 4, -1 - lag * 1.6, 9 - Math.abs(lag) * 0.6, 3], face: k < 2 || k > 6 ? 'grin' : 'n', hat: lag / 2, armsUp: 1, wind: Math.abs(lag) / 2 };
    return pic(84, 56, 42, 14, p => clown(p, q, K), p => { if (a) p.turn(a, 42, 14); done(p); });
  };
  // flies: the zero point is the middle of the body
  count['zipir.uc'] = 2;
  make['zipir.uc'] = (f, look) => {
    const K = wear(look), done = finish(look);
    const q = wrap(f, 2) ? { h: [-2, 4], n: [1, -3], aB: [3, -5, 5, -10], aF: [0, -6, 2, -11], lB: [-2, 4, -6, 6, 3], lF: [2, 3, -1, 7, 3], face: 'o', hat: -1, armsUp: 1, wind: 2 }
      : { h: [-4, 1], n: [2, -2], aB: [5, -1, 10, -2], aF: [5, 1, 10, 0], lB: [-5, 1, -10, 1, 3], lF: [-5, 2, -9, 4, 3], face: 'grin', hat: -2, d: [1, 0], wind: 3 };
    return pic(48, 44, 24, 24, p => clown(p, q, K), done);
  };
  // hangs over a barrier like a towel: the zero point is its upper edge
  count['zipir.havlu'] = 2;
  make['zipir.havlu'] = (f, look) => {
    const K = wear(look), done = finish(look), s = wrap(f, 2);
    return pic(40, 36, 20, 12, p => {
      p.limb([[-2, -1, 4], [-5, 5, 3], [-5 - s, 11, 2]], '4', '4'); p.rows(-7 - s, 12, ['66', '66', '6.']);
      p.poly([[-5, 2], [-3, -3], [3, -3], [6, 2], [6, 6], [1, 6], [0, 1]], '1'); p.limb([[3, -2, 1], [5, 3, 1]], '2', '2');
      p.limb([[-3, 0, 4], [-6, 5, 3], [-7 + s, 10, 2]], '3', '4'); p.rows(-9 + s, 11, ['55', '55', '56']);
      const c = new X.Paper(40, 36).at(20, 20); head(c, 0, 0, { face: 'x', bare: 1 }, K); c.at(0, 0).turn(Math.PI * 0.75, 20, 16); c.at(20, 20); p.stamp(c, 6, 6);
      p.limb([[4, 3, 2], [6, 9, 2], [5 + s, 14, 2]], '7', '0'); p.rect(4 + s, 14, 2, 2, 'G');
    }, done);
  };
  // flies behind the horse and holds its tail: the zero point is his hands
  count['zipir.kuyruk'] = 2;
  make['zipir.kuyruk'] = (f, look) => {
    const K = wear(look), done = finish(look), s = wrap(f, 2) ? 1 : -1;
    const q = { h: [-19, 1 + s], n: [-12, 0], aB: [5, -2, 11, -2], aF: [5, 0, 12, -1], lB: [-5, -1 - s, -10, 1 - s * 2, 3], lF: [-5, 1 + s, -10, 1 + s * 2, 3], d: [1, -1], face: 'o', hat: -2, wind: 3 };
    return pic(48, 40, 42, 22, p => clown(p, q, K), done);
  };
  // floats down under a small umbrella
  count['zipir.semsiye'] = 2;
  make['zipir.semsiye'] = (f, look) => {
    const K = wear(look), done = finish(look), s = wrap(f, 2);
    const q = { h: [0, -8], n: [0, -14], aB: [5, -2, 7, -8], aF: [-4, 2, -6, 5], lB: [2 + s, 4, 3 + s * 2, 6, 3], lF: [-1 - s, 4, -2 - s, 7, 3], face: 'grin', wind: 3, hat: -1 };
    return pic(48, 66, 22, 60, p => {
      clown(p, q, K); p.line(8, -21, 8, -38, 'e'); p.rows(-3, -46, ['.........w.............', '......rrrrccccrr.......', '....rrrrrcccccrrrr.....', '...rrrrrccccccrrrrcc...', '..crrrrrccccccrrrrccc..', '.ccrrrrrccccccrrrrcccr.', '.cc..rr...cc...rr...c..'].map(r => r)); p.line(8, -21, 10, -20, 'e');
    }, done);
  };
  // head first in the sawdust, only the legs look out
  count['zipir.stuck'] = 4;
  make['zipir.stuck'] = (f, look) => {
    const K = wear(look), done = finish(look), s = [0, 2, 0, -2][wrap(f, 4)];
    return pic(30, 28, 15, 25, p => {
      p.limb([[1, -8, 4], [4 + s / 2, -13, 3], [4 + s, -18, 2]], '4', '4'); p.rows(3 + s, -21, ['66', '66', '66']);
      p.limb([[-1, -8, 4], [-4 + s / 2, -13, 3], [-3 - s, -18, 2]], '3', '4'); p.rows(-5 - s, -22, ['.55', '555', '56.']);
      p.poly([[-4, 0], [4, 0], [3, -9], [-3, -9]], '1'); p.rect(2, -8, 1, 7, '2'); if (K.buttons) p.set(0, -5, K.buttons);
    }, p => { done(p); p.at(15, 25); p.disc(0, 0, 10, 3, 's'); p.disc(-1, -1, 7, 1.6, 'C'); p.rect(-9, 1, 18, 1, 'S'); });
  };
  // rolled flat by a ball
  count['zipir.flat'] = 2;
  make['zipir.flat'] = (f, look) => pic(48, 20, 23, 17, p => {
    const s = wrap(f, 2);
    p.rows(-20, -9 + s, ['.55', '.55', '.55', '.55'].slice(s)); p.rows(-20, -5, ['555.33333.11111', '5553333333111117', '555333333311111777', '666444444422222000'].map((r, i) => r.padEnd(18, '1').slice(0, 18).replace(/^(.{15}).*/, (m, a) => i ? m : a)));
    p.rows(-5, -8, ['....8.88888.......', '..88wwcccccccccc..', '.888wcccccccccccrr', '9888wcccccccccccrrR', '.988cccccccccccCrR', '..9CCCRRRRCCCCCC..', '....CCCCCCCCCC....']);
    p.rows(3, -7, s ? ['kk...kk', '.......'] : ['k.k.k.k', '.k...k.', 'k.k.k.k']); if (s) p.rows(3, -6, ['WWW.WWW', 'WkW.WkW']);
  }, finish(look));
  // his head alone: the lives
  count['zipir.head'] = 2;
  make['zipir.head'] = (f, look) => {
    const K = wear(look), done = finish(look);
    return pic(20, 24, 9, 21, p => head(p, 0, 0, { low: 1 }, K), p => { done(p); if (f) for (let i = 0; i < p.d.length; i++) if (p.d[i] && p.d[i] !== 'k') p.d[i] = 'v'; });
  };
  count.hat = 1;
  make.hat = (f, look) => { const K = wear(look), h = K.hat ? K : WEAR.klasik; return pic(18, 16, 8, 14, p => h.hat(p, 0, -1, 0), finish(look)); };

  /* ---- Minnoş ----------------------------------------------------------------
     Heavy and in no hurry. The belly comes a moment after the rest of him. */
  // a body made of round pieces: light along the back, cream underneath
  const mass = (p, parts, ramp) => {
    const c = new X.Paper(p.w, p.h).at(p.ox, p.oy); for (const q of parts) c.disc(q[0], q[1], q[2], q[3], '1');
    for (let x = 0; x < p.w; x++) {
      let a = -1, b = -1; for (let y = 0; y < p.h; y++) if (c.d[y * p.w + x]) { if (a < 0) a = y; b = y; }
      if (a < 0) continue;
      for (let y = a; y <= b; y++) if (c.d[y * p.w + x]) { const k = (y - a) / Math.max(6, b - a + 1), left = b - y; p.d[y * p.w + x] = k < 0.17 ? ramp[0] : left < 1 ? ramp[4] : left < (b - a) * 0.3 ? ramp[3] : k > 0.55 ? ramp[2] : ramp[1]; }
    }
  };
  const FUR = { m: { 1: 'y', 2: 'a', 3: 's', 4: 'c', 5: 'C', 6: 'b', 7: 'S', 8: 'o', 9: 'S' } }; // light, plain, shade, belly, belly shade, mane, mane light, mane glow, far legs shade
  const BURNT = { 1: 'S', 2: 'b', 3: 'B', 4: 'C', 5: 'e', 6: 'k', 7: 'B', 8: 'v', 9: 'k' }; // after the fire
  const ROBE = {
    klasik: {}, kaptan: { cap: 1, bow: 'u' }, asci: { bib: 1, toque: 1 }, kovboy: { scarf: 'r', brim: 1 }, tavuk: { egg: 1 }, sihirbaz: { blanket: 1, tall: 1 }, astronot: { ball: 1, belt: 1 },
    yildiz: { curl: 1, shades: 1, m: { ...FUR.m, 6: 'P', 7: 'p', 8: 'p' } }
  };
  const FACE = ['...12222222...', '..1222222222..', '.122222222222.', '.222222222222.', '.2222222222222', '.2222222222666', '.3222222244666', '.3222224444464', '.3222244444644', '..322244446444', '..332244666644', '...33244444455', '.....3555555..'];
  const mane = (p, x, y, K, k) => {
    const locks = 11; p.blob(x, y, 9.6, 9.4, ['7', '6', '6'], [-0.55, 0.5]);
    for (let i = 0; i < locks; i++) { const a = i / locks * 6.2832 + 0.15 + (k || 0) * 0.06, r = 8.6 + (i % 2) * 0.9; p.disc(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.7, 2.7, '6'); }
    for (let i = 0; i < locks; i++) { const a = i / locks * 6.2832 + 0.15 + (k || 0) * 0.06, r = 8.2; if (Math.sin(a) < 0.35) { const u = x + Math.cos(a) * r, v = y + Math.sin(a) * r; p.disc(u - 0.5, v - 0.5, 1.7, 1.7, '7'); if (Math.sin(a) < -0.3 && i % 2) p.set(u - 1, v - 1, '8').set(u, v - 1, '8'); } }
    if (K.curl) for (let i = 0; i < 6; i++) { const a = Math.PI * (1.02 + i * 0.17), u = x + Math.cos(a) * 9.5, v = y + Math.sin(a) * 9; p.rect(Math.round(u) - 2, Math.round(v) - 1, 4, 3, 'U'); p.rect(Math.round(u) - 2, Math.round(v), 4, 1, 'u'); p.set(u, v - 1, 'w'); }
  };
  const lionHead = (p, x, y, q, K) => { // x, y is the middle of the mane
    mane(p, x, y, K, q.wind);
    p.disc(x - 3, y - 8, 2.6, 2.4, '2').disc(x + 6, y - 9, 2.6, 2.4, '2'); p.rect(x - 4, y - 8, 2, 2, 'p').rect(x + 5, y - 9, 2, 2, 'p');
    const u = x - 3, v = y - 7; p.rows(u, v, FACE); p.rect(u + 10, v + 5, 4, 2, 'B'); p.set(u + 10, v + 5, 'P').set(u + 11, v + 5, 'P'); p.rows(u, v + 9, ['..........B...', '......BBBB....']);
    const e = q.eyes || 'half', a = u + 4, b = u + 9, c = v + 3;
    if (e === 'half') { p.rect(a - 1, c, 4, 1, '6').rect(b - 1, c, 3, 1, '6'); p.rect(a, c + 1, 3, 1, 'W').rect(b, c + 1, 2, 1, 'W'); p.set(a + 1, c + 1, 'k').set(b, c + 1, 'k'); p.rect(a, c + 2, 3, 1, '3'); }
    if (e === 'open') { p.rect(a - 1, c - 2, 4, 1, '6').rect(b - 1, c - 2, 3, 1, '6'); p.rect(a, c - 1, 3, 3, 'W').rect(b - 1, c - 1, 3, 3, 'W'); p.rect(a + 1, c, 2, 2, 'k').rect(b, c, 2, 2, 'k'); }
    if (e === 'shut') { p.rows(a - 1, c, ['B..B', '.BB.']); p.rows(b - 1, c, ['B.B', '.B.']); }
    if (e === 'wide') { p.rect(a - 1, c - 3, 4, 5, 'W').rect(b - 1, c - 3, 4, 5, 'W'); p.set(a + 1, c - 1, 'k').set(b + 1, c - 1, 'k'); }
    if (e === 'love') { p.rows(a - 1, c - 1, ['r.r', 'rrr', '.r.']); p.rows(b - 1, c - 1, ['r.r', 'rrr', '.r.']); }
    if (K.shades && (e === 'half' || e === 'open')) p.rows(a - 3, c - 1, ['kkkkkkkkkkk', '..kwkk.kwkk', '..kkkk.kkkk', '...kk...kk.']);
    if (q.mouth === 'open') { p.rect(u + 7, v + 9, 5, 3, 'R'); p.rect(u + 8, v + 11, 3, 1, 'p'); p.set(u + 7, v + 9, 'w').set(u + 11, v + 9, 'w'); }
    if (q.mouth === 'yawn') { p.rect(u + 6, v + 8, 6, 6, 'R'); p.rect(u + 7, v + 12, 4, 2, 'p'); p.rect(u + 6, v + 8, 1, 2, 'w').rect(u + 11, v + 8, 1, 2, 'w'); p.rect(u + 6, v + 14, 6, 1, '5'); }
    if (q.mouth === 'full') { p.disc(u + 6, v + 9, 3, 2.6, '4'); p.disc(u + 11, v + 10, 2.4, 2, '4'); p.rect(u + 7, v + 10, 5, 1, 'B'); }
    if (q.mouth === 'grin') p.rows(u + 5, v + 8, ['B.....B', '.BBBBB.']);
    if (q.mouth === 'tongue') p.rows(u + 8, v + 10, ['BBBB', '.rr.', '.rr.', '.pp.']);
    // costumes
    if (K.cap) p.rows(x - 5, y - 15, ['.wwwwwwwww.', 'wwwwwwwwwwC', '.wwwwywwwC.', '..uuuyuuvv.', '..uuuuuuvvv']);
    if (K.toque) p.rows(x - 5, y - 16, ['..www.www.', '.wwwwwwwwC', '.wwwwwwwC.', '..wCwCwC..']); // the lion's hats stay low: he walks under the hanging ring with them
    if (K.brim) p.rows(x - 9, y - 16, ['.....SssssssB......', '.....sssssssS......', '.....sssssssS......', 's....RRRRRRRR....S.', 'ssssssssssssssssSS.', '..SSSSSSSSSSSSSS...']);
    if (K.egg) { p.rows(x - 5, y - 15, ['...wwwww...', '..wwwwwwwC.', '.wwwwwwwwwC', '.wwwwwwwwCC', 'w.ww.ww.wwC', 'w..w..w..C.']); p.rows(x - 2, y - 16, ['.yyy..', 'yyykoo', 'yyyyo.', '.yyyy.']); } // the chick looks out of it
    if (K.tall) p.rows(x - 4, y - 16, ['.PPPPPPv.', '.PpPPPPv.', '.yyyyyyo.', 'PPPPPPPPv']), p.rect(x - 6, y - 13, 13, 1, 'P');
    if (K.bow) { p.rows(x - 1, y + 7, ['uu...uu', 'uuuyuuv', 'uv...uv']); }
    if (K.scarf) { p.rows(x - 8, y + 6, ['r.............', 'rrwrrrwrrrwrr.', '.rrrwrrrwrrR..', '...rrrrrrR....', '.....rRR......']); }
    if (K.bib) { p.rows(x - 2, y + 7, ['wrwrwrw', 'rwrwrwr', 'wrwrwrw', '.wrwrw.', '..rwr..']); }
    if (K.ball) { for (let i = 0; i < 120; i++) { const s = i / 120 * 6.2832; p.set(x - 0.5 + Math.cos(s) * 12.5, y + Math.sin(s) * 12.5, Math.sin(s) + Math.cos(s) < -0.5 ? 'w' : 'U'); } p.rows(x - 8, y - 9, ['...ww', '..w..', '.w...', '.w...']); p.rect(x - 7, y + 11, 15, 2, 'e').rect(x - 7, y + 11, 11, 1, 'w'); }
  };
  const HIP = [-14, -10], SHO = [9, -10];
  const lion = (p, q, K) => {
    const dy = q.dy || 0, len = q.len || 0, w = q.wob || 0, hx = HIP[0] - len, sx = SHO[0] + len;
    const leg = (x, y, l, far, hind) => {
      const a = far ? '3' : '2', b = far ? '9' : '3', X0 = x + (far ? 4 : 0);
      p.limb([[X0, y, hind ? 7 : 6], [X0 + l[0], y + l[1], 4], [X0 + l[2], l[3] - 2, 4]], a, b);
      const f = X0 + l[2]; p.rows(Math.round(f) - 2, l[3] - 3, l[4] ? [a + a + a + '...', a + a + a + a + '..', '.' + a + a + a + '..'] : ['.' + a + a + a + '..', a + a + a + a + a + '.', (far ? '99999' : '45454') + b]);
    };
    // tail
    const T = q.tail || [[-5, -2], [-8, -8], [-7, -14]], t0 = [hx - 5, -14 + dy];
    if (!K.still) {
      p.limb([[t0[0], t0[1], 2], [t0[0] + T[0][0], t0[1] + T[0][1], 2], [t0[0] + T[1][0], t0[1] + T[1][1], 2], [t0[0] + T[2][0], t0[1] + T[2][1], 2]], '2', '3');
      p.disc(t0[0] + T[2][0], t0[1] + T[2][1] - 1, 2.6, 3, '6'); p.set(t0[0] + T[2][0] - 1, t0[1] + T[2][1] - 2, '7');
    }
    leg(hx, HIP[1] + dy, q.legs[2], true, true); leg(sx, SHO[1] + dy, q.legs[3], true, false);
    const s = q.sq || 0; // flat and wide
    mass(p, [[hx, -13 + dy + s * 0.5, 8 + s * 0.4, 8 - s * 0.5], [sx, -13 + dy + s * 0.5, 8, 8 - s * 0.5], [-3, -13.5 + dy + s * 0.6, 14 + len, 8.4 - s * 0.6], [-3 + (q.sway || 0), -10 + dy + w, 11.5 + len * 0.8 + s * 0.5, 7.6 - s * 0.7]], ['1', '2', '3', '4', '5']);
    if (K.blanket) { p.poly([[hx - 1, -21 + dy + s], [sx - 5, -20 + dy + s], [sx - 3, -11 + dy + w], [hx - 3, -10 + dy + w]], 'u'); for (const k of [[-10, -17], [-4, -14], [1, -17], [-12, -12], [-1, -12]]) p.rows(k[0] - 1, k[1] + dy + s, ['.y.', 'yYy', '.y.']); p.line(hx - 3, -10 + dy + w, sx - 3, -11 + dy + w, 'y'); }
    if (K.belt) { p.rect(-6, -20 + dy + s, 4, 14 + w - s, 'e'); p.rect(-6, -20 + dy + s, 1, 13 + w - s, 'w'); p.rect(-8, -24 + dy + s, 8, 4, 'w'); p.rect(-7, -23 + dy + s, 2, 1, 'r'); p.rect(-4, -23 + dy + s, 2, 1, 'u'); }
    leg(hx, HIP[1] + dy, q.legs[0], false, true); leg(sx, SHO[1] + dy, q.legs[1], false, false);
    lionHead(p, sx + 5 + (q.hx || 0), -18 + dy + (q.hy || 0), q, K);
  };
  // one leg of the trot: phase 0..1, first half on the ground, second half through the air
  const step = (ph, hind, R, L) => { ph = ((ph % 1) + 1) % 1; const g = ph < 0.5, k = g ? 1 - ph * 4 : (ph - 0.5) * 4 - 1, lift = g ? 0 : Math.sin((ph - 0.5) * 2 * Math.PI) * L; const fx = k * R; return [fx * 0.4 + (hind ? 2 : -1) * (g ? 0.4 : 1), 4 - lift * 0.4, fx, -lift, 0]; };
  const trot = (i, n, e) => { const a = i / n, up = Math.abs(Math.sin(a * 2 * Math.PI)); return Object.assign({ legs: [step(a, 1, 6, 3), step(a + 0.5, 0, 7, 3), step(a + 0.5, 1, 6, 3), step(a, 0, 7, 3)], dy: -Math.round(up * 1.6), wob: Math.round(1.3 * Math.sin(a * 4 * Math.PI - 0.6)), hy: Math.round(Math.sin(a * 4 * Math.PI - 1.4)), tail: [[-4, -2 + up], [-7 + up, -7], [-6 - Math.round(2 * Math.sin(a * 2 * Math.PI)), -13]] }, e); };
  const LION = {
    run: [0, 1, 2, 3].map(i => trot(i, 4, {})), awake: [0, 1, 2, 3, 4, 5, 6, 7].map(i => trot(i, 8, { eyes: 'open' })), trot: [0, 1, 2, 3, 4, 5, 6, 7].map(i => trot(i, 8, {})),
    // in the air the body is higher than on foot and everything is tucked up: the belly is the lowest, ring and bowl pass below it
    crouch: [{ legs: [[4, 3, 0, 0], [3, 0, 5, -7, 1], [4, 3, -1, 0], [3, -1, 6, -9, 1]], dy: 1, sq: 2, wob: 0, tail: [[-6, 1], [-11, 0], [-14, -4]], eyes: 'open', hx: 0, hy: -3 }],
    up: [{ legs: [[-1, 5, -5, 1, 1], [4, -2, 7, -10, 1], [-1, 5, -7, 0, 1], [4, -3, 8, -12, 1]], len: 1, dy: -2, wob: 0, tail: [[-4, 2], [-8, 3], [-12, 1]], eyes: 'open', hx: 1, hy: -3 }],
    leap: [{ legs: [[-3, 2, -7, -6, 1], [5, -2, 12, -10, 1], [-6, 1, -11, -8, 1], [5, -3, 13, -12, 1]], len: 1, dy: -2, wob: -1, tail: [[-5, -1], [-10, -3], [-15, -2]], eyes: 'open', mouth: 'open', hx: 2, hy: -1, wind: 2 }], // the hind paws stay close to the body, else a ring touches them long after he is through
    down: [{ legs: [[-3, 0, -6, -9, 1], [2, 5, 5, 0, 0], [-3, -1, -7, -11, 1], [2, 5, 6, -1, 0]], len: 0, dy: -2, wob: -2, tail: [[-3, -4], [-5, -10], [-3, -16]], eyes: 'wide', hx: 1, hy: 1, wind: 3 }],
    land: [{ legs: [[2, 3, -2, 0], [-1, 3, 3, 0], [2, 3, -2, 0], [-1, 3, 3, 0]], dy: 3, sq: 4, wob: 1, len: 0, tail: [[-4, -4], [-6, -9], [-3, -14]], eyes: 'shut', hx: 0, hy: -3 }, // the head stays up, otherwise the landing itself would hit what comes next
      { legs: [[1, 4, 0, 0], [-1, 4, 1, 0], [1, 4, 0, 0], [-1, 4, 1, 0]], dy: 1, wob: 2, sq: 0, len: 0, tail: [[-4, -1], [-8, -6], [-8, -12]], eyes: 'half', hy: 1 }],
    stand: [{ legs: [[1, 4, 0, 0], [-1, 4, 0, 0], [1, 4, 0, 0], [-1, 4, 0, 0]], tail: [[-4, -1], [-6, 4], [-3, 9]] }, { legs: [[1, 4, 0, 0], [-1, 4, 0, 0], [1, 4, 0, 0], [-1, 4, 0, 0]], dy: 0, wob: 1, hy: 1, eyes: 'shut', tail: [[-4, 0], [-8, 4], [-9, 8]] }],
    yawn: [{ legs: [[1, 4, 0, 0], [-1, 4, 0, 0], [1, 4, 0, 0], [-1, 4, 0, 0]], tail: [[-4, -1], [-6, 4], [-3, 9]], eyes: 'shut', mouth: 'open', hy: -1 }, { legs: [[1, 4, 0, 0], [-1, 4, 0, 0], [1, 4, 0, 0], [-1, 4, 0, 0]], tail: [[-5, -1], [-8, -4], [-9, -9]], eyes: 'shut', mouth: 'yawn', hy: -3, hx: -1 }],
    shock: [{ legs: [[3, 3, 4, 0], [3, 3, 6, 0], [3, 3, 4, 0], [3, 3, 6, 0]], dy: 1, sq: 1, len: 0, wob: -1, tail: [[-3, -5], [-3, -11], [-3, -17]], eyes: 'wide', mouth: 'yawn', hx: -2, hy: -1, wind: 4 }, { legs: [[3, 3, 5, 0], [3, 3, 7, 0], [3, 3, 5, 0], [3, 3, 7, 0]], dy: 2, sq: 2, wob: 1, tail: [[-4, -5], [-5, -11], [-4, -17]], eyes: 'wide', mouth: 'yawn', hx: -2, hy: 0, wind: 4 }]
  };
  const robe = look => { const K = ROBE[(look && look.c)] || ROBE.klasik; return look && look.tail === 0 ? { ...K, still: 1 } : K; }; // look.tail 0 = without the tail, for measuring
  const lionDone = look => p => { const K = robe(look); p.swap(look && look.soot ? BURNT : K.m || FUR.m); if (look && look.soot) p.swap({ p: 'e', a: 'b', u: 'v', y: 'e' }); p.swap({ W: 'w' }); p.outline('k'); if (look && look.soot) smoke(p); };
  for (const name in LION) {
    count['minnos.' + name] = LION[name].length;
    make['minnos.' + name] = (f, look) => pic(76, 62, 38, 57, p => lion(p, LION[name][wrap(f, LION[name].length)], robe(look)), lionDone(look));
  }
  const ball = (p, x, y) => { p.blob(x, y, 4, 3.8, ['s', 'S', 'b'], [-0.35, 0.5]); p.set(x - 2, y - 2, 'c').set(x + 1, y, 'b').set(x - 1, y + 1, 's'); };
  // sits: 0 looks at us, 1 blinks, 2 eats a meatball, 3 chews
  const lionSit = q => (f, look) => pic(56, 66, 26, 61, p => {
    const K = robe(look), w = f % 2;
    p.limb([[-12, -4, 2], [-18, -3, 2], [-21, -7 - w * 2, 2]], '2', '3'); p.disc(-21, -9 - w * 2, 2.6, 2.8, '6');
    mass(p, [[-5, -9, 11, 9], [-1, -17, 9, 10], [2, -11, 8, 10]], ['1', '2', '3', '4', '5']);
    p.disc(-6, -6, 6.5, 6, '2'); p.line(-9, -10, -4, -11, '3'); p.line(-3, -10, -1, -6, '3'); p.rows(-9, -3, ['.222222222', '22222222222', '45454545453']);
    p.limb([[5, -14, 6], [7, -8, 5], [7, -2, 4]], '2', '3'); p.rows(5, -3, ['.222..', '22222.', '45454.']);
    if (K.belt) { p.rect(-9, -20, 3, 14, 'e'); } if (K.blanket) { p.poly([[-9, -24], [0, -22], [-4, -6], [-14, -5]], 'u'); for (const k of [[-6, -18], [-9, -11]]) p.rows(k[0] - 1, k[1], ['.y.', 'yYy', '.y.']); }
    lionHead(p, 6, -29 + (q === 3 ? w : 0), [{ eyes: 'wide' }, { eyes: 'shut' }, { eyes: 'love', mouth: 'open' }, { eyes: 'shut', mouth: w ? 'full' : 'grin' }][q === 0 ? f % 2 : q], K);
    if (q === 2) { ball(p, 21, -25); }
  }, lionDone(look));
  count['minnos.sit'] = 2; make['minnos.sit'] = lionSit(0);
  count['minnos.eat'] = 3; make['minnos.eat'] = (f, look) => lionSit(f ? 3 : 2)(f, look);

  /* ---- Karamel ----------------------------------------------------------------
     The back is 25 above the hoofs. Fringe over the eyes, feather on the head. */
  const COAT = { 1: 'a', 2: 's', 3: 'S', 4: 's', 5: 'S', 6: 'b' };
  const HEAD_H = ['.....33.........', '....132.........', '...1222.........', '..122222........', '.1222222w.......', '.12222222.......', '.122222222......', '..322222222.....', '..3332222222....', '...333.22222CC..', '.......3222CCCC.', '........322CCBC.', '.........33CCCC.', '...........CCC..'];
  const horse = (p, q) => {
    const dy = q.dy || 0, hx = -13, sx = 10, by = -19 + dy, n = q.n || [0, 0], R = q.r || 0, F = q.f || 0, at = x => Math.round(R + (F - R) * (x - hx) / (sx - hx)); // in the jump the back leans: R = how much lower the croup is, F the chest
    const leg = (x, l, far) => {
      const a = far ? '3' : '2', b = far ? '6' : '3', X0 = x + (far ? 3 : 0), kx = X0 + l[0], ky = by + 3 + l[1] + at(x), fx = X0 + l[2], fy = l[3];
      p.limb([[X0, by + 1 + at(x), 7], [kx, ky, 4], [fx, fy - 4, 3]], a, b);
      const d = Math.sign(fx - kx) || 1; p.rect(Math.round(fx) - 1, fy - 5, 3, 3, far ? 'C' : 'c'); p.rect(Math.round(fx) - 1, fy - 2, 3, 2, 'B'); p.set(Math.round(fx) + (d > 0 ? 2 : 1), fy - 1, 'B');
    };
    // tail
    const T = q.tail || [[-5, 1], [-10, 5], [-12, 10]];
    if (!q.still) p.limb([[hx - 7, by - 4 + R, 3], [hx - 7 + T[0][0], by - 4 + R + T[0][1], 4], [hx - 7 + T[1][0], by - 4 + R + T[1][1], 4], [hx - 7 + T[2][0], by - 4 + R + T[2][1], 2]], 'c', 'C');
    leg(hx, q.l[1], true); leg(sx, q.l[3], true);
    // neck goes under the body, head over it
    const hX = 15 + n[0], hY = -40 + dy + n[1];
    p.poly([[4, by - 5 + at(4)], [15, by + 3 + F], [hX + 9, hY + 10], [hX + 1, hY + 3]], '2'); p.line(13, by + 2 + F, hX + 8, hY + 10, '3', 2);
    mass(p, [[hx, by + R, 8, 7.6], [sx, by + F, 7.6, 7.4], [-2, by + 0.5 + (R + F) / 2, 14, 6.6]], ['1', '2', '3', '3', '5']);
    p.line(-8, by + 7 + at(-8), 5, by + 7 + at(5), '6');
    leg(hx, q.l[0], false); leg(sx, q.l[2], false);
    // blanket with fringes
    const bl = at(-9), bf = at(3), bm = at(-3); p.poly([[-9, by - 7 + bl], [3, by - 7 + bf], [4, by + 1 + bf], [-10, by + 1 + bl]], 'r'); p.line(-10, by + 1 + bl, 3, by + 1 + bf, 'y'); for (let i = 0; i < 7; i++) p.set(-10 + i * 2, by + 2 + at(-10 + i * 2), 'y'); p.line(-9, by - 7 + bl, 2, by - 7 + bf, 'p'); p.rows(-5, by - 4 + bm, ['.y.', 'yYy', '.y.']);
    if (!q.back) {
      p.rows(hX, hY, HEAD_H);
      p.line(hX + 9, hY + 8, hX + 7, hY + 11, 'r'); p.line(hX + 2, hY + 8, hX + 8, hY + 8, 'r');
      p.rows(hX + 3, hY + 1, ['..cc...', '.ccwc..', 'ccwcc..', 'ccccccC', '.cccccc', '..ccCcc', '...c.cc', '.....c.']);
    }
    const w = q.wind || 0; // mane
    for (let i = 0; i < 5; i++) { const x = hX + 2 - i * 2.4 + (i > 2 ? 1 : 0), y = hY + 2 + i * 4.2; p.limb([[x, y, 3], [x - 3 - w * 1.4, y + 2 - w * 0.6, 3], [x - 5 - w * 2, y + 4 - w * 1.8, 2]], 'c', 'C'); }
    if (q.back) { // looks round at whoever fell off
      p.rows(hX - 8, hY + 1, HEAD_H.map(r => r.padEnd(16, '.').split('').reverse().join('').replace(/w/g, '2'))); p.rows(hX - 1, hY, ['..ccc..', '.ccwccc', 'ccwcccc', 'cccccC.', 'ccccc..', 'cc.c...', 'c......']); p.rows(hX - 3, hY + 5, ['WW', 'kW']);
      p.limb([[hX + 6, hY + 3, 3], [hX + 8, hY + 8, 3], [hX + 6, hY + 13, 3]], 'c', 'C');
    }
    p.limb([[hX + 4, hY, 1], [hX + 3, hY - 4, 2], [hX + 1 - w, hY - 8, 3]], 'r', 'R'); p.set(hX + 1 - w, hY - 9, 'y');
    if (q.whee) p.rows(hX + 8, hY + 10, ['....', '.RR.', '.RR.']);
  };
  // hooves stay between 23 behind the rider and 28 ahead of him: that is what the rules count, and a leg stretched further hits what one thinks one has passed
  const GALLOP = [
    { l: [[4, 5, 9, -6], [6, 5, 12, -5], [5, 6, 0, -7], [7, 4, 1, -9]], dy: -3, n: [0, 0], tail: [[-5, 0], [-9, 2], [-11, 7]], wind: 1 },
    { l: [[4, 7, 9, -2], [2, 8, 5, 0], [8, 3, 8, -8], [8, 2, 10, -10]], dy: -1, n: [-1, 0], tail: [[-4, 2], [-8, 6], [-10, 11]], wind: 0 },
    { l: [[0, 9, 2, 0], [-1, 9, -2, 0], [9, 3, 14, -8], [8, 3, 12, -6]], dy: 0, n: [0, 1], tail: [[-5, 2], [-8, 7], [-11, 11]], wind: 1 },
    { l: [[-5, 6, -7, -3], [-5, 7, -8, 0], [8, 6, 13, -1], [7, 5, 12, -5]], dy: 0, n: [1, 2], tail: [[-5, -1], [-9, 1], [-12, 0]], wind: 2 },
    { l: [[-5, 4, -7, -9], [-5, 5, -9, -6], [2, 9, 3, 0], [5, 8, 8, 0]], dy: 1, n: [2, 3], tail: [[-5, -3], [-9, -3], [-12, 1]], wind: 2 },
    { l: [[-3, 5, -6, -9], [-1, 5, -4, -8], [-3, 8, -7, -2], [0, 9, -3, 0]], dy: 0, n: [1, 1], tail: [[-5, -2], [-9, -1], [-12, 4]], wind: 2 }];
  const STOOD = [[0, 8, 0, 0], [0, 8, 0, 0], [0, 8, 0, 0], [0, 8, 1, 0]];
  const HORSE = {
    run: GALLOP,
    // the leap: push off, rise, over it with all legs tucked up, reach down, front hooves first
    jump: [{ l: [[-1, 6, -4, 0], [1, 6, -2, 0], [8, 1, 6, -16], [8, 0, 8, -17]], dy: -1, r: 3, f: -3, n: [-3, -6], tail: [[-5, 2], [-8, 6], [-11, 8]], wind: 0 },
      { l: [[-4, 4, -7, -7], [-3, 4, -8, -9], [9, 0, 6, -16], [9, -1, 8, -17]], dy: -1, r: 2, f: -2, n: [-1, -4], tail: [[-5, 0], [-9, 1], [-12, 4]], wind: 1 },
      { l: [[3, 3, -3, -14], [4, 3, -2, -15], [9, 1, 5, -14], [9, 0, 7, -15]], dy: -1, r: 0, f: 0, n: [1, 0], tail: [[-5, -2], [-9, -1], [-12, 2]], wind: 2 },
      { l: [[0, 2, -6, -15], [1, 2, -5, -16], [9, 3, 13, -10], [8, 3, 12, -12]], dy: -1, r: -2, f: 2, n: [2, 3], tail: [[-4, -4], [-8, -7], [-12, -7]], wind: 3 },
      { l: [[-2, 1, -7, -16], [-1, 1, -7, -17], [6, 7, 9, -2], [7, 6, 10, -5]], dy: 0, r: -3, f: 2, n: [2, 4], tail: [[-4, -5], [-8, -9], [-12, -11]], wind: 3 }],
    // first strides after a leap: the hind legs come over it and swing under the belly
    land: [{ l: [[0, 1, -6, -15], [1, 1, -5, -16], [2, 8, 3, 0], [4, 8, 7, 0]], dy: 1, r: -2, f: 1, n: [2, 4], tail: [[-4, -4], [-8, -7], [-12, -7]], wind: 3 },
      { l: [[4, 2, 0, -13], [5, 2, 2, -14], [-3, 8, -7, -2], [0, 9, -3, 0]], dy: 0, r: -1, f: 1, n: [1, 2], tail: [[-5, -3], [-9, -3], [-12, 1]], wind: 2 }],
    stand: [{ l: STOOD, dy: 0, n: [0, 0], tail: [[-3, 4], [-4, 9], [-3, 15]] }, { l: STOOD, dy: 0, n: [0, 1], tail: [[-4, 4], [-6, 9], [-7, 14]] }],
    brake: [{ l: [[6, 7, 12, 0], [7, 7, 15, 0], [6, 7, 12, 0], [7, 7, 15, 0]], dy: 2, n: [-4, -2], tail: [[-4, -4], [-5, -9], [-2, -13]], wind: -1, whee: 1 }],
    look: [{ l: STOOD, dy: 0, n: [0, 0], back: 1, tail: [[-3, 4], [-4, 9], [-3, 15]] }, { l: STOOD, dy: 0, n: [0, 1], back: 1, tail: [[-4, 3], [-7, 7], [-9, 12]] }]
  };
  for (const name in HORSE) {
    count['karamel.' + name] = HORSE[name].length;
    make['karamel.' + name] = (f, look) => pic(84, 66, 40, 60, p => { const q = HORSE[name][wrap(f, HORSE[name].length)]; horse(p, look && look.tail === 0 ? { ...q, still: 1 } : q); }, p => { p.swap(COAT); p.swap({ W: 'w' }); p.outline('k'); });
  }

  /* ---- cats ---------------------------------------------------------------------
     The cats of the neighbourhood take the rope because it is shorter. They walk to the
     left. 1 2 3 fur in the light, fur, shade; 4 stripes or patches; 5 6 the two eyes.
     Small and low, because whoever touches them falls. The tail is behind the body and touches nobody:
     look.tail 0..3 waves it, 4 = pulled in when somebody flies over. look.oh = somebody has run into it. */
  const CAT = ['.1.....2.', '.1p...p2.', '.1124222.', '151226223', '151226223', '11wppw223', '.1wwww23.', '..22223..'];
  const COATS = { sarman: { 1: 'y', 2: 'a', 3: 's', 4: 'S', 5: 'k', 6: 'k' }, beyaz: { 1: 'w', 2: 'w', 3: 'C', 4: 'c', 5: 'u', 6: 'o' }, gri: { 1: 'c', 2: 'e', 3: 'v', 4: 'v', 5: 'k', 6: 'k' }, alaca: { 1: 'w', 2: 'c', 3: 'C', 4: 'o', 5: 'k', 6: 'k' } };
  const catHead = (p, x, y, q, look) => { const r = CAT.slice(), oh = look && look.oh; if (q.face === 'shut' && !oh) { r[3] = '111222223'; r[4] = '1kk2kk223'; } if (q.face === 'o' || oh) r[6] = '.1wRRw23.'; p.rows(x - 5, y - 7, r); if (q.cap) p.rows(x - 5, y - 10, ['....r....', '..yyyyo..', '.yyyyyoo.', '.yyyyyyo.', '..oooooo.']); }; // x, y: chin
  const furred = look => p => { p.swap(COATS[look && look.fur] || COATS.sarman); p.outline('k'); };
  const TAIL = [[[3, -2], [4, -6], [3, -9]], [[3, -2], [3, -6], [5, -9]], [[3, -2], [3, -5], [6, -8]], [[3, -1], [5, -5], [5, -9]], [[3, 1], [4, 4], [7, 5]]]; // from the root
  const catTail = (p, x, y, look) => { const T = TAIL[(look && look.tail) || 0]; p.limb([[x, y, 2]].concat(T.map((q, i) => [x + q[0], y + q[1], i === 2 ? 1 : 2])), '2', '3'); };
  const cat = (q, look) => pic(36, 38, 17, 34, p => {
    const y = -4 + (q.dy || 0);
    catTail(p, 5, y - 2, look);
    for (const [x, d, up, far] of q.l) p.limb([[x, y + 1, 2], [x + d, -1 - up, 2]], far ? '3' : '2', '3');
    p.blob(1, y - 1, 4.8, 3, ['1', '2', '3']); p.rect(2, y - 3, 1, 3, '4').rect(4, y - 3, 1, 2, '4'); p.rect(-2, y + 1, 5, 1, 'w');
    catHead(p, -1, y + (q.nod || 0), { face: q.face, cap: look && look.cap }, look); p.rect(-3, y + 1, 5, 1, 'r'); p.set(-2, y + 2, 'y');
  }, furred(look));
  const satCat = (q, look) => pic(36, 38, 17, 34, p => { // on the back of another one
    p.limb([[4, -2, 2], [8, -2, 2], [10, -5 - (q.tail || 0), 2]], '2', '3'); p.blob(0.7, -4, 4.6, 5.4, ['1', '2', '3']); p.rect(2, -8, 2, 1, '4').rect(3, -6, 2, 1, '4').rect(3, -4, 2, 1, '4'); p.rect(-3, -4, 2, 5, '1').rect(0, -4, 2, 5, '2');
    catHead(p, -1, -7 + (q.nod || 0), q, look); p.rect(-3, -6 + (q.nod || 0), 5, 1, 'r'); p.set(-2, -5 + (q.nod || 0), 'y');
  }, furred(look));
  // legs: where they start, how far forward, how high, on the far side
  const CATS = {
    kedi: [{ l: [[-2, 1, 0, 1], [4, -1, 0, 1], [-2, -2, 0], [4, 1, 0]] }, { l: [[-2, 0, 0, 1], [4, 0, 0, 1], [-1, -1, 1], [4, 1, 1]] }, { l: [[-2, -2, 0, 1], [4, 1, 0, 1], [-2, 1, 0], [4, -1, 0]], nod: 1 }, { l: [[-1, -1, 1, 1], [4, 1, 1, 1], [-2, 0, 0], [4, 0, 0]] }],
    'kedi.jump': [{ l: [[-3, -3, 2, 1], [4, 3, 1, 1], [-3, -2, 0], [4, 3, -1]], dy: -1, face: 'o' }]
  };
  for (const name in CATS) { count[name] = CATS[name].length; make[name] = (f, look) => cat(CATS[name][wrap(f, CATS[name].length)], look); }
  const SAT = [{ tail: 0, face: 'shut' }, { tail: 2, face: 'shut', nod: 1 }]; count['kedi.sit'] = 2; make['kedi.sit'] = (f, look) => satCat(SAT[wrap(f, 2)], look);
  count['kedi.teker'] = 4;
  make['kedi.teker'] = (f, look) => pic(40, 40, 19, 37, p => {
    const k = wrap(f, 4), a = -k / 4 * Math.PI * 2;
    const wheel = x => { p.rows(x - 3, -6, ['..www..', '.w...w.', 'w.....w', 'w.....w', 'w.....w', '.w...w.', '..www..']); p.line(x - Math.cos(a) * 2, -3 - Math.sin(a) * 2, x + Math.cos(a) * 2, -3 + Math.sin(a) * 2, 'e'); p.set(x, -3, 'y'); };
    const px = Math.cos(a) * 1.8, py = -4 + Math.sin(a) * 1.8;
    p.limb([[4, -8, 2], [1 - Math.cos(a) * 1.8, -5 - Math.sin(a), 2], [-Math.cos(a) * 1.8, -4 - Math.sin(a) * 1.8, 2]], '3', '3');
    p.line(-7, -3, -5, -11, 'r', 1); p.line(-6, -8, 1, -4, 'r', 1); p.line(1, -4, 4, -9, 'r', 1); p.line(7, -3, 1, -4, 'r', 1); p.line(7, -3, 4, -9, 'r', 1); p.line(-7, -12, -4, -12, 'e', 1); p.rect(2, -10, 5, 2, 'B');
    wheel(-7); wheel(7);
    p.limb([[6, -11, 2], [10, -13, 2], [12, -17 + (k % 2), 2]], '2', '3'); p.blob(3.4, -13, 3.8, 4.2, ['1', '2', '3']); p.rect(5, -15, 1, 3, '4').rect(3, -16, 1, 2, '4');
    p.limb([[4, -9, 3], [2, -7, 2], [px, py, 2]], '2', '3'); p.limb([[2, -14, 2], [-2, -13, 2], [-5, -12, 2]], '2', '3');
    catHead(p, 0, -14 + (k % 2), { face: 'o' }); p.rect(-2, -13 + (k % 2), 5, 1, 'g'); p.rows(4, -15, ['gg..', 'gmmg', '..gg']); // scarf in the wind
  }, furred(look));

  /* ---- people ---------------------------------------------------------------------- */
  // the director: 0 looks at us, 1 speaks through the megaphone
  count.mudur = 2;
  make.mudur = f => pic(38, 46, 17, 42, p => {
    p.poly([[-11, 1], [11, 1], [8, -14], [-8, -14]], 'r'); p.poly([[-11, 1], [-9, 1], [-6, -14], [-8, -14]], 'p'); p.poly([[8, 1], [11, 1], [8, -14], [5, -14]], 'R');
    p.poly([[-3, 1], [4, 1], [3, -14], [-2, -14]], 'w'); p.rect(-10, -14, 6, 2, 'y').rect(5, -14, 6, 2, 'y'); for (let i = 0; i < 3; i++) { p.set(-10 + i * 2, -12, 'o').set(5 + i * 2, -12, 'o'); }
    p.line(-4, -13, -4, 0, 'R'); p.line(4, -13, 4, 0, 'R'); p.rows(-3, -14, ['kk.k.kk', '.kkRkk.', 'kk...kk']); p.rect(0, -9, 1, 1, 'y').rect(0, -5, 1, 1, 'y');
    p.blob(0.5, -20, 7.4, 6.8, ['c', 'p', 'C'], [-0.8, 0.7]); p.rect(-7, -21, 2, 3, 'p').rect(7, -21, 2, 3, 'C');
    p.rows(-4, -24, f ? ['BBB..BBB', '........', '.kk..kk.'] : ['........', 'BBB..BBB', '.kk..kk.']); p.rows(-1, -21, ['.p', 'oo', 'oo']);
p.rows(-8, -19, ['B...............B', 'BB..BBBB.BBBB..BB', '.BBBBBBB.BBBBBBB.', '...BBB.....BBB...']); p.rect(-1, -16, 3, 1, f ? 'k' : 'R'); // the moustache
    p.rows(-5, -36, ['nnnnnnnnnnn', 'nttnnnnnnnn', 'nttnnnnnnnn', 'nttnnnnnnnn', 'nttnnnnnnnn', 'nttnnnnnnnn', 'rrrrrrrrrrr', 'rrrrrrrrrrR']); p.rect(-9, -28, 19, 2, 'n'); p.rect(-9, -28, 12, 1, 't');
    if (f) { p.poly([[4, -16], [10, -18], [17, -23], [17, -8], [10, -13], [4, -14]], 'y'); p.line(17, -23, 17, -9, 'Y', 2); p.line(5, -14, 15, -9, 'o'); p.rect(5, -13, 4, 4, 'w'); p.limb([[8, -3, 5], [7, -9, 4]], 'r', 'R'); }
  }, p => p.outline('k'));
  // the man in the cap who knows better: 0 arms folded, 1 finger in the air
  count.kasketli = 2;
  make.kasketli = f => pic(32, 40, 15, 36, p => {
    p.poly([[-10, 1], [10, 1], [8, -11], [-8, -11]], 'l'); p.poly([[7, 1], [10, 1], [8, -11], [5, -11]], 'g'); p.rect(-2, -11, 5, 12, 'c'); p.line(-3, -11, -3, 0, 'g'); p.line(3, -11, 3, 0, 'g'); for (let i = 0; i < 3; i++) p.set(0, -8 + i * 3, 'S');
    p.blob(0.5, -17, 6.8, 6.8, ['c', 'p', 'C'], [-0.85, 0.7]); p.rect(-7, -18, 2, 3, 'p').rect(7, -18, 2, 3, 'C');
    p.rows(-4, -20, ['BB....BBB', '..........', '.kk..kk.']); p.rows(0, -17, ['pp.', 'ppo', 'poo']); p.rows(-4, -14, ['.BBBBBBB.', 'BBBBBBBBB']); p.rect(-1, -11, 3, 1, f ? 'R' : 'S'); p.rect(-5, -13, 1, 2, 'e').rect(6, -13, 1, 2, 'e');
    p.poly([[-8, -21], [8, -21], [7, -26], [-5, -27]], 'S'); p.rect(-6, -26, 9, 1, 's'); p.rect(-11, -22, 16, 2, 'b'); p.rect(-11, -22, 9, 1, 'S'); p.set(0, -28, 'b').set(1, -28, 'b'); p.rows(-3, -25, ['b.b.b.b', '.......', 'b.b.b.b']);
    if (f) { p.limb([[9, -4, 5], [11, -10, 4]], 'l', 'g'); p.rect(9, -16, 5, 5, 'p'); p.rect(10, -21, 2, 5, 'p'); p.rect(9, -12, 5, 1, 'C'); } else { p.limb([[-8, -4, 4], [5, -2, 4]], 'l', 'g'); p.limb([[8, -4, 4], [-3, -1, 3]], 'l', 'g'); p.rect(-6, -3, 3, 3, 'p'); }
  }, p => p.outline('k'));

  /* ---- fire --------------------------------------------------------------------
     A tongue of fire is a drop that leans a little and changes its length. */
  const tongue = (p, x, y, h, w, lean, hot) => {
    const c = hot === 2 ? ['w', 'Y', 'y', 'o'] : hot ? ['Y', 'y', 'o', 'r'] : ['y', 'o', 'r', 'R'];
    for (let j = 0; j < h; j++) {
      const q = j / h, half = w / 2 * Math.sqrt(1 - q) * (q < 0.15 ? 0.8 : 1), mx = x + lean * q * q * h * 0.35;
      for (let i = Math.floor(mx - half); i <= mx + half; i++) { const e = Math.abs(i + 0.5 - mx) / Math.max(0.6, half), k = q * 1.15 + e * 0.45; p.set(i, y - j, k < 0.42 ? c[0] : k < 0.8 ? c[1] : k < 1.12 ? c[2] : c[3]); }
    }
  };
  /* Burning hoop, seen a little from the side. The left half is behind the lion, the right
     half in front of him, so he really goes through it. The inside stays free of flames.
     look.base: the ring stands close to the ground, its lowest part is bare iron: there one goes over it. */
  count.cember = 4;
  make.cember = (f, look) => {
    const ry = look.ry || 30, rx = look.rx || Math.max(5, Math.round(ry * 0.25)), front = !!look.front, w = rx * 2 + 26, h = ry * 2 + 34, hot = look.lit ? 2 : front ? 1 : 0;
    return pic(w, h, w >> 1, (h >> 1) + 4, p => {
      const n = Math.max(7, Math.round(ry * 2 * 1.25 / 4.4)), side = front ? 1 : -1;
      for (let i = 0; i <= n; i++) { // from the bottom to the top so that upper flames lie behind
        const a = Math.PI / 2 - i / n * Math.PI, c = Math.cos(a) * side, s = Math.sin(a), top = (1 - s) / 2;
        const v = Math.sin(i * 2.4 + f * Math.PI / 2 + (front ? 0 : 1)) * 0.5 + Math.sin(i * 1.3 - f * Math.PI / 2) * 0.5;
        if (look.base && s > 0) { const u = Math.abs(c) * (rx + 1.4); if (u < 6.5) continue; if (s > 0.6) { tongue(p, side * (u + 1.5), s * (ry + 1), 3 + top * 5 + v * 1.4, 3, side * 1.6 + v * 0.5, hot); continue; } } // outward and small, never into the opening
        tongue(p, c * (rx + 1.4), s * (ry + 0.5), 5 + top * 5 + v * (s > 0.7 ? 0.3 : 2.6), /* at the bottom quieter: there one flies closest */ 4 + top, side * 1.3 * Math.abs(c) + v * 0.8, hot);
      }
      for (let i = 0; i < ry * 6; i++) { // the hoop itself, striped
        const a = Math.PI / 2 - i / (ry * 6) * Math.PI, c = Math.cos(a) * side, s = Math.sin(a), band = Math.floor(i / (ry * 6) * n * 0.75) % 2;
        p.set(c * rx - 0.5, s * ry - 0.5, front ? (band ? 'w' : 'r') : band ? 'C' : 'R'); p.set(c * (rx - 1) - 0.5, s * (ry - 1) - 0.5, front ? (band ? 'C' : 'R') : band ? 'S' : 'B');
      }
    });
  };
  // the cart a ring rolls on
  count.araba = 4;
  make.araba = (f, look) => { const h = Math.max(8, look.h || 9); return pic(24, h + 6, 12, h + 3, p => { // as low and narrow as it can be: one goes over it
    if (h > 12) { p.rect(-1, -h, 3, h - 5, 'e'); p.rect(-1, -h, 1, h - 5, 'w'); p.limb([[-1, -h + 7, 1], [-4, -5, 1]], 'e', 'e'); p.limb([[1, -h + 7, 1], [4, -5, 1]], 'v', 'v'); } else { p.rect(-2, -h, 5, h - 5, 'e'); p.rect(-2, -h, 2, h - 5, 'w'); }
    p.rect(-5, -5, 11, 2, 'r'); p.rect(-5, -5, 11, 1, 'y');
    for (const x of [-3, 4]) { p.blob(x, -1.5, 1.9, 2.2, ['c', 'C', 'S']); const a = f * Math.PI / 4; p.line(x - Math.cos(a) * 1.5 - 0.5, -1.5 - Math.sin(a) * 1.5, x + Math.cos(a) * 1.5 - 0.5, -1.5 + Math.sin(a) * 1.5, 'b'); }
  }, p => p.outline('k')); };
  // fire bowl
  count.mangal = 4;
  const FIRE = [3, 4, 5, 4, 6, 7, 7, 5, 4, 5, 3]; // how high it burns in each column. The edge never moves, only the heat in it: what burns is what one sees
  make.mangal = f => pic(20, 26, 10, 22, p => { // narrow and low
    const t = f * Math.PI / 2; FIRE.forEach((h, i) => { for (let j = 0; j < h; j++) { const q = (h - j) + Math.sin(i * 1.9 + j * 0.9 + t) * 0.9 - Math.abs(i - 5) * 0.35; p.set(i - 5, -7 - j, q < 1.3 ? 'r' : q < 2.7 ? 'o' : q < 4.4 ? 'y' : q < 6 ? 'Y' : 'w'); } });
    p.poly([[-5, -6], [6, -6], [4, -3], [2, -2], [-1, -2], [-3, -3]], 'e'); p.rect(-5, -6, 11, 1, 'C'); p.rect(-5, -6, 6, 1, 'w'); p.poly([[3, -5], [5, -5], [4, -3], [2, -2]], 'v'); p.rect(-3, -4, 6, 1, 'r'); for (let i = 0; i < 6; i++) if ((i + f) % 3 === 0) p.set(i - 3, -4, 'y'); // it glows through the holes
    p.rect(-3, -2, 7, 2, 'e'); p.rect(-3, -2, 4, 1, 'C');
  }, p => p.outline('k'));
  const HUE = { r: ['p', 'r', 'R'], u: ['U', 'u', 'v'], y: ['Y', 'y', 'o'], P: ['p', 'P', 'v'], g: ['m', 'g', 't'], l: ['Y', 'l', 'g'], o: ['y', 'o', 'r'] };
  make.balon = (f, look) => pic(16, 32, 8, 29, p => { const q = HUE[look.hue] || HUE.r; p.blob(0.5, -20.5, 5, 6, q, [-0.75, 0.45]); p.rows(-3, -25, ['.w', 'w.', 'w.']); p.rect(-1, -15, 3, 1, q[2]); p.set(0, -14, q[1]); }, p => { p.outline('k'); p.at(8, 29); for (let y = -13; y <= 0; y++) p.set(Math.abs(y) % 6 < 3 ? 0 : -1, y, 'c'); });
  count.kese = 4;
  make.kese = f => pic(22, 24, 11, 12, p => { // bag with coins, a glint runs over it
    p.blob(0.5, 2, 6.4, 6, ['Y', 'y', 'o'], [-0.5, 0.45]); p.rows(-4, -8, ['.y..y..y', '.yyyyyyo', '..rrrrR.', '.yyyyyo.']); p.rows(-2, 0, ['.oo.', 'o...', '.oo.', '...o', 'ooo.'].map(r => r));
    const g = [[-4, -1], [-3, 3], [9, 9], [9, 9]][f]; if (g[0] < 9) p.rows(g[0], g[1], ['ww', 'w.']);
  }, p => p.outline('k'));
  // ---- balls ----
  const BALL = [['r', 'c'], ['u', 'Y'], ['g', 'c'], ['P', 'p'], ['o', 'w']];
  const DIM = { r: 'R', c: 'C', u: 'v', Y: 'y', g: 't', P: 'v', p: 'P', o: 'r', w: 'C', y: 'o', C: 'S' };
  count.top = 12; // one turn in twelve pictures; look: r radius, hue, sq squashed
  make.top = (f, look) => {
    const r = look.r || 12, col = BALL[(look.hue || 0) % BALL.length], w = r * 2 + 12, rot = f / 12 * Math.PI * 2, sq = look.sq || 0, rx = r + sq, ry = r - sq, cy = -ry;
    return pic(w, r * 2 + 6, w >> 1, r * 2 + 3, p => {
      for (let y = -r * 2 - 1; y <= 0; y++) for (let x = -(w >> 1); x < w; x++) {
        const a = (x + 0.5) / rx, b = (y + 0.5 - cy) / ry, d = a * a + b * b; if (d > 1) continue;
        const an = Math.atan2(b, a) - rot, bend = (1 - Math.sqrt(d)) * 0.5, seg = ((Math.floor((an + bend) / (Math.PI / 3)) % 6) + 6) % 6; // seams bend like on a real ball
        let c = d < 0.045 ? 'y' : col[seg % 2 ? 0 : 1]; const l = a * 0.45 + b * 0.89;
        if (l > 0.58) c = DIM[c]; if (l > 0.86) c = DIM[c] || c;
        const u = (a + 0.38) / 0.24, v = (b + 0.55) / 0.15; if (u * u + v * v < 1) c = 'w';
        p.set(x, y, c);
      }
    }, p => p.outline('k'));
  };
  // ---- signs, platform, flag ----
  make.tabela = (f, look) => pic(32, 34, 16, 30, p => {
    p.rect(-1, -12, 3, 13, 'S'); p.rect(-1, -12, 1, 13, 's'); p.rect(-4, 0, 9, 1, 'b');
    p.rect(-12, -26, 25, 14, look.last ? 'y' : 'S'); p.rect(-11, -25, 23, 12, look.last ? 'r' : 'c'); p.rect(-11, -14, 23, 1, look.last ? 'R' : 'C');
    const s = String(look.n === undefined ? 50 : look.n), w = X.width(s, 1); let x = -Math.floor(w / 2) + 1;
    for (const ch of s) { const q = X.glyph(ch); for (const d of q.dots) p.set(x + d[0], -25 + d[1], look.last ? 'w' : 'B'); x += q.w + 1; }
    p.set(-10, -24, 'e').set(10, -24, 'e');
  }, p => p.outline('k'));
  make.kursu = () => pic(80, 30, 10, 27, p => { // the platform at the end
    p.poly([[-4, -11], [59, -11], [62, 0], [-7, 0]], 'r'); for (let i = 0; i < 5; i++) p.poly([[-1 + i * 13, -11], [5.5 + i * 13, -11], [5.5 + i * 13.6, 0], [-2 + i * 13.6, 0]], 'c'); p.rect(-6, -2, 68, 2, 'R');
    for (let i = 0; i < 6; i++) p.rows(i * 10 + 1, -8, ['.y.', 'yYy', '.y.']);
    p.rect(-6, -14, 68, 3, 'y'); p.rect(-6, -14, 60, 1, 'Y'); p.rect(-6, -12, 68, 1, 'o');
  }, p => p.outline('k'));
  count.bayrak = 6;
  make.bayrak = f => pic(26, 44, 4, 40, p => {
    p.rect(-1, -36, 2, 37, 'C'); p.rect(-1, -36, 1, 37, 'c'); p.blob(0, -37, 2, 2, ['Y', 'y', 'o']);
    for (let i = 0; i < 18; i++) { const a = i * 0.55 - f * Math.PI / 3, d = Math.sin(a) * 2.2 * i / 18, hh = 13 - Math.floor(i * 0.62), y = -35 + d + i * 0.3; for (let j = 0; j < hh; j++) p.set(1 + i, y + j, Math.floor(i / 4) % 2 ? (Math.cos(a) < -0.3 ? 'C' : 'c') : Math.cos(a) < -0.3 ? 'R' : 'r'); }
  }, p => p.outline('k'));
  // ---- rope, net, tower ----
  make.sopa = () => pic(30, 9, 15, 3, p => { p.rect(-12, -1, 25, 3, 'y'); p.rect(-12, -1, 25, 1, 'Y'); p.rect(-12, 1, 25, 1, 'o'); p.rect(-12, -1, 4, 3, 'r').rect(9, -1, 4, 3, 'r'); p.rect(-12, -1, 4, 1, 'p').rect(9, -1, 4, 1, 'p'); }, p => p.outline('k'));
  make.ag = () => pic(16, 22, 0, 2, p => { for (let i = 0; i < 16; i++) { p.set(i, 3 + i, 'e'); p.set(15 - i, 3 + i, 'e'); p.set(i, 3 + (i + 8) % 16, 'e'); p.set(15 - i, 3 + (i + 8) % 16, 'e'); } p.rect(0, 0, 16, 1, 'k'); p.rect(0, 1, 16, 1, 'w'); p.rect(0, 2, 16, 1, 'C'); p.rect(0, 3, 16, 1, 'k'); });
  make.kule = (f, look) => { const h = Math.round(look.h || 80); return pic(46, h + 10, 23, 5, p => {
    for (const x of [-11, 9]) { p.rect(x, 5, 3, h, 'C'); p.rect(x, 5, 1, h, 'w'); p.rect(x + 2, 5, 1, h, 'S'); }
    for (let y = 12; y < h - 2; y += 8) { p.rect(-8, y, 17, 2, 'C'); p.rect(-8, y + 1, 17, 1, 'S'); }
    p.rect(-18, 0, 36, 5, 'r'); p.rect(-18, 0, 36, 1, 'Y'); p.rect(-18, 1, 36, 1, 'y'); for (let i = 0; i < 6; i++) p.poly([[-17 + i * 6, 5], [-11 + i * 6, 5], [-14 + i * 6, 8]], i % 2 ? 'c' : 'r'); p.rect(-18, 4, 36, 1, 'R');
  }, p => p.outline('k')); };
  count.lamba = 2; // a board that says how low it hangs, lamps below it, every other one is bright
  make.lamba = f => pic(48, 28, 24, 24, p => {
    p.rect(-20, -21, 41, 12, 'y'); p.rect(-19, -20, 39, 10, 'r'); p.rect(-19, -20, 39, 1, 'p'); p.rect(-20, -10, 41, 1, 'o');
    const s = 'ALÇAK'; let x = 1 - Math.floor(X.width(s, 1) / 2); for (const ch of s) { const q = X.glyph(ch); for (const d of q.dots) p.set(x + d[0], -19 + d[1], 'w'); x += q.w + 1; }
    for (let i = 0; i < 5; i++) { const cx = -16 + i * 8, on = (i + f) % 2; p.rect(cx - 1, -9, 3, 2, 'S'); p.blob(cx, -4, 3.4, 3.6, [on ? 'w' : 'Y', on ? 'Y' : 'y', on ? 'y' : 'o']); }
  }, p => p.outline('k'));
  // ---- things for the horse ----
  // Barriers stand across the track, one sees them from the narrow side: the far post, rails that run away from us, the near post. The high one is blue
  const fence = (p, h) => {
    const A = h > 17 ? 'u' : 'r', B = h > 17 ? 'v' : 'R';
    p.rect(2, -h + 2, 2, h - 2, 'C'); p.rect(3, -h + 2, 1, h - 2, 's'); p.rect(2, -h, 2, 2, 'y'); p.set(2, -h, 'Y');
    for (let r = -h + 4; r < -2; r += 5) for (let i = -3; i < 3; i++) { const y = r - ((i + 3) >> 1), hue = (i + 3) >> 1 === 1; p.set(i, y, hue ? 'w' : A).set(i, y + 1, hue ? 'w' : A).set(i, y + 2, hue ? 'C' : B); }
    p.rect(-4, -h + 4, 2, h - 4, 'w'); p.rect(-3, -h + 4, 1, h - 4, 'C'); p.rect(-4, -h + 2, 2, 2, 'y'); p.set(-4, -h + 2, 'Y');
  };
  make.engel = (f, look) => { const h = Math.max(11, Math.round(look.h || 15)); return pic(22, h + 8, 11, h + 5, p => fence(p, h - 1), p => p.outline('k')); };
  count['engel.yikik'] = 4; // somebody ran into it: tips over, lies there
  make['engel.yikik'] = (f, look) => { const h = Math.max(11, Math.round(look.h || 15)); return pic(64, 44, 26, 40, p => fence(p, h - 1), p => { if (f) { p.turn([0, 0.5, 1.05, 1.5][f], 29, 40); } p.outline('k'); }); };
  const hay = p => { p.poly([[-6, -9], [-3, -11], [6, -11], [6, -3], [4, 0], [-6, 0]], 'y'); p.poly([[-6, -9], [-3, -11], [6, -11], [4, -9]], 'Y'); p.rect(4, -9, 2, 7, 'o'); p.rect(4, -2, 1, 2, 'o'); p.rect(-6, -2, 10, 2, 's'); p.rect(-3, -9, 1, 9, 'r').rect(1, -9, 1, 9, 'r'); p.line(-3, -9, -1, -11, 'p').line(1, -9, 3, -11, 'p'); p.set(-5, -7, 'Y').set(-1, -5, 's').set(3, -6, 'Y').set(-5, -4, 's').set(0, -7, 'Y').set(3, -4, 's'); };
  make.saman = () => pic(22, 20, 11, 17, hay, p => p.outline('k'));
  count['saman.yikik'] = 4; // Karamel came down on it: it rolls over
  make['saman.yikik'] = f => pic(48, 34, 16, 29, hay, p => { if (f) p.turn([0, 0.5, 1.05, 1.57][f], 22, 28); p.outline('k'); });
  count.trambolin = 3; // look.at: where he stands on the mat, there it goes down
  const sunk = (x, at) => { at = Math.max(-11, Math.min(11, at || 0)); const u = x < at ? (at - x) / (at + 14) : (x - at) / (14 - at); return 1 - u * u; };
  make.trambolin = (f, look) => look.low ? pic(48, 24, 24, 20, p => { // for the horse: low enough to gallop onto
    const d = [0, 4, -4][f];
    for (const x of [-14, -5, 5, 14]) p.limb([[x, -5, 2], [x * 0.92, 0, 2]], 'e', 'v');
    for (let x = -14; x <= 14; x++) { const y = -7 + d * sunk(x, look.at), c = Math.abs(x) < 5; p.rect(x, y, 1, 3, c ? 'Y' : 'u'); p.set(x, y, c ? 'w' : 'U'); p.set(x, y + 2, c ? 'y' : 'v'); }
    for (const x of [-18, 14]) { p.rect(x, -8, 5, 4, 'r'); p.rect(x, -8, 5, 1, 'p'); }
  }, p => p.outline('k')) : pic(48, 24, 24, 20, p => {
    const d = [0, 5, -3][f];
    p.limb([[-15, -10, 2], [-11, 0, 2]], 'e', 'v'); p.limb([[15, -10, 2], [11, 0, 2]], 'e', 'v'); p.limb([[-6, -9, 1], [-5, 0, 1]], 'v', 'v'); p.limb([[6, -9, 1], [5, 0, 1]], 'v', 'v');
    for (let x = -14; x <= 14; x++) { const y = -11 + d * sunk(x, look.at); p.rect(x, y, 1, 3, Math.abs(x) < 5 ? 'Y' : 'u'); p.set(x, y, Math.abs(x) < 5 ? 'w' : 'U'); p.set(x, y + 2, Math.abs(x) < 5 ? 'y' : 'v'); }
    for (const x of [-19, 15]) { p.rect(x, -12, 5, 4, 'r'); p.rect(x, -12, 5, 1, 'p'); }
  }, p => p.outline('k'));
  count.havuz = 2;
  make.havuz = f => pic(58, 26, 29, 22, p => { // small paddling pool with a duck, one looks into it from above
    p.poly([[-20, -4], [20, -4], [18, 0], [-18, 0]], 'u'); for (let i = 0; i < 6; i++) p.disc(-15 + i * 6, -2, 1.2, 1.2, i % 2 ? 'Y' : 'U'); p.rect(-18, -1, 36, 1, 'v');
    p.disc(0, -5, 21, 2.8, 'U'); p.disc(0, -5, 18.5, 1.8, 'v'); p.rect(-15, -5, 30, 1, 'u'); p.rect(-17, -7, 21, 1, 'w'); for (let i = 0; i < 4; i++) p.rect(-14 + i * 7 + f * 2, -5 + i % 2, 3, 1, 'w');
    p.rows(3, -11 + f, ['..yy..', '..ykoo', 'y.yy..', 'yyyyy.', '.yyo..']);
  }, p => p.outline('k'));
  make.flama = (f, look) => { const h = Math.round(look.h || 90); return pic(42, h + 14, 21, h + 10, p => { // pennants hang low over the track
    for (const x of [-16, 15]) { p.rect(x, -h - 7, 2, h + 7, 'C'); p.rect(x, -h - 7, 1, h + 7, 'w'); p.blob(x + 1, -h - 8, 2, 2, ['Y', 'y', 'o']); }
    p.rect(-15, -h - 7, 31, 1, 'c'); for (let i = 0; i < 4; i++) p.poly([[-13 + i * 7, -h - 6], [-7 + i * 7, -h - 6], [-10 + i * 7, -h]], 'ruyP'[i]); for (let i = 0; i < 4; i++) p.poly([[-9 + i * 7, -h - 6], [-7 + i * 7, -h - 6], [-10 + i * 7, -h]], 'RvoB'[i]);
  }, p => p.outline('k')); };
  // ---- small things ----
  count.gul = 2; make.gul = f => pic(12, 16, 6, 8, p => { p.line(0, 0, f ? 2 : -1, 6, 'l'); p.rows(0, 2, ['.l', 'll']); p.blob(0, -2, 3.2, 3, ['p', 'r', 'R']); p.set(0, -2, 'R').set(-1, -3, 'R'); }, p => p.outline('k'));
  count.terlik = 4; make.terlik = f => pic(18, 18, 9, 9, p => { p.rows(-6, -2, ['.....rrr....', '..aaarrraaa.', 'aaaaarrraaaa', '.SSSSSSSSSS.']); }, p => { if (f) p.turn(f * Math.PI / 2, 9, 9); p.outline('k'); });
  make.uyari = () => pic(9, 17, 4, 15, p => { p.rect(-1, -13, 3, 8, 'y'); p.rect(-1, -13, 1, 8, 'Y'); p.rect(-1, -3, 3, 3, 'y'); }, p => p.outline('k'));
  count.el = 2; // the finger of the first evening
  make.el = f => pic(24, 28, 8, 5, p => { const d = f * 2; p.rows(-1, d, ['ww......', 'ww......', 'ww......', 'wwww....', 'wwcwww..', 'wwcwwcww', 'wwwwwcww', 'wwwwwwww', '.wwwwwww', '.wwwwwwC', '..wwwwwC', '..rrrrrr', '..rrrrrR']); p.rows(-4, 5 + d, ['ww.', 'www', '.ww']); if (!f) p.rows(-3, -3, ['Y.Y.Y', '.....', 'Y...Y'].slice(0, 1)); }, p => p.outline('k'));

  const get = (name, frame, look) => {
    const n = count[name] || 1, f = n > 1 ? wrap(frame || 0, n) : 0;
    const key = name + '|' + f + '|' + (look ? JSON.stringify(look) : '');
    let s = cache.get(key);
    if (!s) {
      if (!make[name]) throw new Error('Sprites: ' + name);
      s = make[name](f, look || {});
      cache.set(key, s);
    }
    return s;
  };
  const draw = (g, name, frame, x, y, o) => {
    const s = get(name, frame, o && o.look);
    X.put(g, s, x, y, o && o.flip);
    return s;
  };
  // costume id -> what draw() needs as look for the hero and the lion
  const look = (who, id, extra) => (id && id !== 'klasik') || extra ? Object.assign(id && id !== 'klasik' ? { c: id } : {}, extra) : undefined;
  root.Sprites = { get, draw, look, COSTUMES, frames: name => count[name] || 1, names: () => Object.keys(make), make };
})(typeof globalThis !== 'undefined' ? globalThis : window);

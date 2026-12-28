/* Touch: what one sees is what counts. Every pose of a figure and every thing has an outline
   (js/shapes.js, measured from the pictures with test/shapes.js), kept as columns: for each x the
   lowest and the highest solid pixel above its foot point. Acts ask here whether two of them meet.
   Danger hurts when the outlines really overlap, but not for a few pixels (MERCY): nobody dies of a hair.
   Help (trampoline, saddle, bag) already works when it is only close: Touch.close.
   No clock, no DOM: runs the same in node and on a phone. */
(function (root) {
  'use strict';
  const MERCY = 5; // so many common pixels are forgiven, one does not see them
  const shape = (name, frame) => { const list = root.Shapes.DATA[name]; if (!list) throw new Error('Touch: no outline of ' + name); return list[((Math.floor(frame || 0) % list.length) + list.length) % list.length]; };
  // common pixels of a at (ax, ay) and b at (bx, by); y = height of the foot point, up. Stops counting at `enough`
  const area = (a, ax, ay, b, bx, by, enough) => {
    const d = Math.round(bx - ax), h = Math.round(by - ay), from = Math.max(a.x, b.x + d), to = Math.min(a.x + a.lo.length, b.x + d + b.lo.length); let n = 0;
    for (let x = from; x < to; x++) { const i = x - a.x, j = x - d - b.x, q = Math.min(a.hi[i], b.hi[j] + h) - Math.max(a.lo[i], b.lo[j] + h) + 1; if (q > 0 && (n += q) >= enough) return n; }
    return n;
  };
  const hits = (a, ax, ay, b, bx, by) => area(a, ax, ay, b, bx, by, MERCY) >= MERCY;
  // are they within r pixels of each other? For everything that helps
  const close = (a, ax, ay, b, bx, by, r) => {
    const d = Math.round(bx - ax), h = Math.round(by - ay), from = Math.max(a.x, b.x + d - r), to = Math.min(a.x + a.lo.length, b.x + d + b.lo.length + r);
    for (let x = from; x < to; x++) for (let k = Math.max(b.x, x - d - r); k <= Math.min(b.x + b.lo.length - 1, x - d + r); k++) { const i = x - a.x, j = k - b.x; if (Math.min(a.hi[i], b.hi[j] + h) - Math.max(a.lo[i], b.lo[j] + h) >= -r) return true; }
    return false;
  };
  // the smallest height between them where they are above each other; 99 = they are not, 0 or less = they meet. For close shaves
  const air = (a, ax, ay, b, bx, by) => {
    const d = Math.round(bx - ax), h = Math.round(by - ay), from = Math.max(a.x, b.x + d), to = Math.min(a.x + a.lo.length, b.x + d + b.lo.length); let m = 99;
    for (let x = from; x < to; x++) { const i = x - a.x, j = x - d - b.x; m = Math.min(m, Math.max(a.lo[i] - b.hi[j] - h, b.lo[j] + h - a.hi[i]) - 1); }
    return m;
  };
  // a plain block as an outline, for things whose size the rules decide: columns x0..x1, heights lo..hi
  const block = (x0, x1, lo, hi) => { const n = x1 - x0 + 1; return { x: x0, lo: new Array(n).fill(lo), hi: new Array(n).fill(hi) }; };
  // several figures as one, each {s, x, y}: the lion and who sits on him
  const join = list => { const x = Math.min(...list.map(q => q.s.x + q.x)), n = Math.max(...list.map(q => q.s.x + q.x + q.s.lo.length)) - x, o = { x, lo: new Array(n).fill(999), hi: new Array(n).fill(-999) }; for (const q of list) q.s.lo.forEach((v, i) => { const k = q.s.x + q.x + i - x; o.lo[k] = Math.min(o.lo[k], v + q.y); o.hi[k] = Math.max(o.hi[k], q.s.hi[i] + q.y); }); return o; };
  /* A bag hangs from a balloon, both count, and nearly touching is enough. (bx, by) = middle of the bag, only = without its
     balloon. The tip of his hat and the tail of his mount (a.tip) are not in the outline, because danger may touch them. But a bag they take. */
  const bag = (a, ax, ay, bx, by, only) => { const k = shape('kese'), b = shape('balon'); return close(a, ax, ay, k, bx, by, 3) || (!only && close(a, ax, ay, b, bx, by + 7, 3)) || (a.tip !== null && a.tip !== undefined && (close(a.tip, ax, ay, k, bx, by, 3) || (!only && close(a.tip, ax, ay, b, bx, by + 7, 3)))); };
  /* The jump of somebody heavy: the same curve as Hand.J, exactly as high, only k times as long.
     Hand.move(h, input, dt, { jump: Touch.slow(1.3) }) */
  const slow = k => { const J = root.Hand.J; return Object.assign({}, J, { v0: J.v0 / k, hold: J.hold / k / k, cut: J.cut / k / k, fall: J.fall / k / k, least: J.least * k }); };
  root.Touch = { MERCY, shape, area, hits, close, air, block, join, bag, slow };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Touch;
})(typeof globalThis !== 'undefined' ? globalThis : window);

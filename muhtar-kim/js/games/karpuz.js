/* Ortadan yar: one straight swipe cuts a thing into the asked shares.
   A thing is a closed outline in its own coordinates. The cut is the straight line from
   where the finger came down to where it was lifted, prolonged through the whole thing,
   and the shares are the exact areas of the outline on both sides. Only these two points
   count, so a phone that reports the finger more often has no advantage. */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, clamp = M.clamp, part = M.part, lerp = M.lerp, ease = M.ease;
  const TAU = Math.PI * 2;

  const MID = { x: 180, y: 180 };        // middle of the plate
  const PLATE = 138;
  const PAN = { l: 104, r: 256, y: 416 };
  const HALF = 0.5;                      // size of a piece on the scales
  const T_APART = 0.07, T_FLY = 0.42, T_LAND = 0.8, T_EAT = 1.72, T_END = 1.98;   // seconds after the cut

  /* ---------- geometry -------------------------------------------------------- */

  function area(p) {
    let s = 0;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1];
    return s / 2;
  }
  function middle(p) {
    let x = 0, y = 0, s = 0;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const k = p[j][0] * p[i][1] - p[i][0] * p[j][1];
      s += k; x += (p[j][0] + p[i][0]) * k; y += (p[j][1] + p[i][1]) * k;
    }
    return Math.abs(s) < 1e-9 ? [0, 0] : [x / (3 * s), y / (3 * s)];
  }
  /** The part of p on one side of the line n·x = d (side 1: n·x > d). Right for hollow shapes
      too: the doubled edges along the line enclose nothing. */
  function sideOf(p, nx, ny, d, side) {
    const out = [];
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const a = (p[j][0] * nx + p[j][1] * ny - d) * side, b = (p[i][0] * nx + p[i][1] * ny - d) * side;
      if ((a > 0) !== (b > 0)) { const t = a / (a - b); out.push([lerp(p[j][0], p[i][0], t), lerp(p[j][1], p[i][1], t)]); }
      if (b > 0) out.push(p[i]);
    }
    return out;
  }
  const share = (p, nx, ny, d) => Math.abs(area(sideOf(p, nx, ny, d, 1)) / area(p));
  /** The parallel cut that would have given exactly this share on side 1. */
  function perfect(p, nx, ny, want) {
    let lo = Infinity, hi = -Infinity;
    p.forEach((q) => { const v = q[0] * nx + q[1] * ny; lo = Math.min(lo, v); hi = Math.max(hi, v); });
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (share(p, nx, ny, m) > want) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /** Closed outline through points: [x, y] smooth, [x, y, 1] a corner. */
  function outline(pts) {
    const n = pts.length, at = (i) => pts[(i + n) % n], out = [];
    for (let i = 0; i < n; i++) {
      const a = at(i), b = at(i + 1), z = at(i - 1), e = at(i + 2);
      const ta = a[2] ? [b[0] - a[0], b[1] - a[1]] : [(b[0] - z[0]) / 2, (b[1] - z[1]) / 2];
      const tb = b[2] ? [b[0] - a[0], b[1] - a[1]] : [(e[0] - a[0]) / 2, (e[1] - a[1]) / 2];
      const steps = a[2] && b[2] ? 1 : 9;
      for (let k = 0; k < steps; k++) {
        const t = k / steps, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((d) => (2 * t3 - 3 * t2 + 1) * a[d] + (t3 - 2 * t2 + t) * ta[d] + (3 * t2 - 2 * t3) * b[d] + (t3 - t2) * tb[d]));
      }
    }
    return out;
  }
  function ring(f) { const out = []; for (let i = 0; i < 120; i++) { const a = i * TAU / 120, r = f(a); out.push([Math.cos(a) * r[0], Math.sin(a) * r[1]]); } return out; }
  function turned(p, rot, x, y, k) {
    const c = Math.cos(rot) * k, s = Math.sin(rot) * k;
    return p.map((q) => [x + q[0] * c - q[1] * s, y + q[0] * s + q[1] * c]);
  }
  const trace = (c, p) => { for (let i = 0; i < p.length; i++) if (i) c.lineTo(p[i][0], p[i][1]); else c.moveTo(p[i][0], p[i][1]); c.closePath(); };

  /* ---------- the things -------------------------------------------------------- */

  // skin(c): what is painted inside the outline. face: the cut surface that turns to us [rind, pith, flesh].
  // Nothing may be painted outside the outline: what you see is what is weighed.
  const dots = (c, list, r, color) => { c.fillStyle = color; c.beginPath(); list.forEach((d) => { c.moveTo(d[0] + r, d[1]); c.arc(d[0], d[1], r, 0, TAU); }); c.fill(); };
  const line = (c, w, color, f) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); f(c); c.stroke(); };
  function shine(c, x, y, rx, ry, rot, a) { c.fillStyle = 'rgba(255,255,255,' + (a || 0.5) + ')'; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill(); }

  const THINGS = {
    karpuz: {
      name: 'Karpuz', pts: ring(() => [110, 103]), color: '#6fc043', juice: [C.red, '#ff7a6b', '#c81d23'], wet: true,
      face: ['#2c8a3d', '#eaf7cf', C.red], seeds: C.ink,
      skin(c) {
        c.fillStyle = C.bottle;
        [-0.86, -0.5, -0.12, 0.28, 0.66, 0.95].forEach((k, n) => {
          const l = [], r = [];
          for (let i = 0; i <= 14; i++) {
            const y = -103 + i * 206 / 14, w = Math.sqrt(Math.max(0, 1 - y * y / 10609)), x = k * w * 110 + (i % 2 ? 6 : -6) * w, h = (9 + (n % 2) * 3) * w;
            l.push([x - h, y]); r.unshift([x + h, y]);
          }
          c.beginPath(); trace(c, l.concat(r)); c.fill();
        });
        shine(c, -54, -56, 30, 13, -0.72, 0.42);
      }
    },
    limon: {
      name: 'Limon', color: '#ffd92e', shade: '#e8ac12', juice: ['#fff3a0', '#ffd92e'], wet: true,
      pts: outline([[-116, 0], [-98, -13], [-80, -40], [-42, -65], [0, -73], [44, -65], [82, -38], [99, -14], [118, 0], [99, 14], [82, 38], [44, 65], [0, 73], [-42, 65], [-80, 40], [-98, 13]]),
      face: ['#ffd92e', '#fffbe0', '#ffe873'], spokes: '#fffbe0',
      skin(c) {
        dots(c, [[-60, 10], [-32, 36], [-12, -8], [20, 28], [46, -14], [70, 12], [8, 54], [-40, -20], [34, -44], [58, 34], [-8, 22]], 2.6, '#e8ac12');
        shine(c, -40, -36, 26, 9, -0.42, 0.7);
      }
    },
    sogan: {
      name: 'Soğan', color: '#c2436b', shade: '#8f2850', juice: ['#ffffff', '#f3c9d8'], wet: true,
      pts: outline([[0, -122, 1], [11, -94], [42, -68], [86, -32], [101, 18], [80, 64], [32, 88], [0, 92], [-32, 88], [-80, 64], [-101, 18], [-86, -32], [-42, -68], [-11, -94]]),
      face: ['#c2436b', '#ffffff', '#f7e4ec'], rings: '#c2436b',
      skin(c) {
        [-0.78, -0.42, 0, 0.42, 0.78].forEach((k) => line(c, 4, '#e27a9b', (p) => { p.moveTo(k * 8, -104); p.bezierCurveTo(k * 60, -72, k * 128, -34, k * 112, 22); p.quadraticCurveTo(k * 92, 70, k * 20, 90); }));
        line(c, 5, '#f7e4ec', (p) => { p.moveTo(-6, 88); p.lineTo(-9, 74); p.moveTo(3, 88); p.lineTo(3, 70); p.moveTo(12, 87); p.lineTo(15, 76); });
        shine(c, -50, -14, 9, 26, 0.5, 0.45);
      }
    },
    top: {
      name: 'Top', color: C.red, shade: '#a81820', juice: [C.paper, C.red], hiss: true,
      pts: ring(() => [104, 104]), face: [C.red, '#7a1118', '#4a0c18'],
      skin(c) {
        const five = (x, y, r, a) => { c.beginPath(); for (let i = 0; i < 5; i++) { const w = a + i * TAU / 5; c.lineTo(x + Math.cos(w) * r, y + Math.sin(w) * r); } c.closePath(); c.fill(); };
        c.save(); c.translate(-10, -8);                      // seen a little from the side: its middle is not the middle
        c.fillStyle = C.paper; five(0, 0, 35, -Math.PI / 2);
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + i * TAU / 5, b = a + TAU / 10;
          line(c, 6, C.paper, (p) => { p.moveTo(Math.cos(a) * 34, Math.sin(a) * 34); p.lineTo(Math.cos(a) * 66, Math.sin(a) * 66); p.moveTo(Math.cos(a) * 66, Math.sin(a) * 66); p.lineTo(Math.cos(b) * 82, Math.sin(b) * 82); p.lineTo(Math.cos(a + TAU / 5) * 66, Math.sin(a + TAU / 5) * 66); p.moveTo(Math.cos(b) * 82, Math.sin(b) * 82); p.lineTo(Math.cos(b) * 96, Math.sin(b) * 96); });
          c.fillStyle = C.paper; five(Math.cos(b) * 108, Math.sin(b) * 108, 30, b + Math.PI);
        }
        c.restore();
        shine(c, -50, -52, 24, 10, -0.75, 0.55);
      }
    },
    ekmek: {
      name: 'Ekmek', color: '#e09a45', shade: '#b86f25', juice: ['#ffe9c2', '#e09a45', '#b86f25'], crumbs: true,
      pts: outline([[-124, 0], [-111, -37], [-72, -57], [0, -64], [72, -57], [111, -37], [124, 0], [111, 37], [72, 57], [0, 64], [-72, 57], [-111, 37]]),
      face: ['#b86f25', '#e09a45', '#fff0cf'], holes: '#ecd09c',
      skin(c) {
        [-66, -8, 50].forEach((x) => { c.save(); c.translate(x, 2); c.rotate(0.42); art.oval(c, 0, 0, 13, 40, '#ffe0a6'); art.oval(c, 5, 3, 8, 33, '#f3c47c'); c.restore(); });
        dots(c, [[-98, 14], [-94, -14], [-34, 34], [-32, -30], [26, 36], [22, -38], [88, 8], [84, -24], [96, 24]], 3, '#fbe3b5');
      }
    },
    domates: {
      name: 'Domates', color: '#ee3b2f', shade: '#b81d22', juice: ['#ff8a5c', C.red, '#ffd0a0'], wet: true,
      pts: ring((a) => { const r = 104 + 2.6 * Math.cos(5 * a) + 1.4 * Math.cos(3 * a + 1); return [r * 1.05, r * 0.95]; }),
      face: ['#c81d23', '#ff9b7a', '#ee3b2f'], rooms: '#ffc39a',
      skin(c) {
        line(c, 5, '#b81d22', (p) => { p.moveTo(-12, -30); p.quadraticCurveTo(-60, -10, -84, 34); p.moveTo(-12, -30); p.quadraticCurveTo(6, 30, -6, 84); p.moveTo(-12, -30); p.quadraticCurveTo(54, -6, 80, 40); });
        c.save(); c.translate(-14, -34); c.fillStyle = C.green; c.beginPath();
        for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - 0.3, r = i % 2 ? 11 : 39; c.lineTo(Math.cos(a) * r * 1.1, Math.sin(a) * r * 0.86); }
        c.fill(); art.disc(c, 0, 0, 7, C.bottle); c.restore();
        shine(c, -64, -34, 10, 22, 0.6, 0.5);
      }
    },
    lahmacun: {
      name: 'Lahmacun', color: '#eab062', shade: '#c4812f', juice: ['#c4532a', C.leaf, '#eab062'], crumbs: true,
      pts: ring((a) => { const r = 109 + 3.5 * Math.cos(3 * a + 1) + 2.5 * Math.sin(5 * a); return [r, r * 0.97]; }),
      skin(c) {
        c.fillStyle = '#c4532a'; c.beginPath(); trace(c, ring((a) => { const r = 89 + 4 * Math.cos(4 * a) + 3 * Math.sin(7 * a); return [r, r * 0.97]; })); c.fill();
        dots(c, [[-50, -30], [-20, -58], [30, -52], [58, -8], [44, 40], [-4, 60], [-52, 34], [-14, 8], [18, 12], [-66, 4], [8, -26]], 7, '#a33d1c');
        dots(c, [[-36, -46], [8, -64], [52, -30], [66, 20], [22, 56], [-30, 52], [-66, 20], [0, 34], [-34, -8], [34, 4]], 4.5, C.leaf);
        c.save(); c.translate(38, -22); c.rotate(0.5);       // a slice of lemon, far from the middle
        art.disc(c, 0, 0, 25, '#ffd92e'); art.disc(c, 0, 0, 20, '#fff6b8');
        line(c, 3, '#ffd92e', (p) => { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; p.moveTo(Math.cos(a) * 18, Math.sin(a) * 18); p.lineTo(-Math.cos(a) * 18, -Math.sin(a) * 18); } });
        c.restore();
      }
    },
    armut: {
      name: 'Armut', color: '#b3d334', shade: '#7fa81c', juice: ['#fbffd8', '#d9ec8a'], wet: true,
      pts: outline([[-16, -116], [10, -120], [31, -99], [38, -58], [58, -18], [86, 24], [84, 72], [47, 105], [-6, 110], [-60, 95], [-86, 52], [-78, 4], [-50, -32], [-42, -74], [-33, -103]]),
      face: ['#7fa81c', '#f7ffd2', '#fbfbe2'], seeds: '#6b3a1a', few: true,
      skin(c) {
        art.oval(c, 58, 58, 44, 46, 'rgba(255,122,28,.38)', 0.4);
        dots(c, [[-50, 26], [-34, 60], [-8, 30], [-20, -8], [12, 66], [-10, -56], [14, -30], [40, 12], [-58, 58], [16, 4], [4, -84]], 2.8, '#7fa81c');
        art.oval(c, -3, -108, 9, 5, '#6b3a1a', 0.1);
        shine(c, -52, 14, 10, 26, 0.35, 0.5);
      }
    },
    patlican: {
      name: 'Patlıcan', color: '#66307a', shade: '#451b57', juice: ['#f4edc4', '#d9cf93'], wet: true,
      pts: outline([[-124, -52], [-104, -78], [-68, -75], [-30, -54], [14, -46], [64, -41], [108, -12], [123, 36], [102, 78], [54, 92], [4, 76], [-36, 34], [-68, 0], [-100, -17], [-121, -32]]),
      face: ['#451b57', '#f9f5da', '#f0e8bb'], seeds: '#b9a75d',
      skin(c) {
        c.fillStyle = C.green; c.beginPath(); trace(c, [[-140, -100], [-60, -100], [-52, -62], [-72, -52], [-58, -34], [-84, -30], [-82, -4], [-140, 0]]); c.fill();
        c.fillStyle = C.bottle; c.beginPath(); trace(c, [[-84, -30], [-82, -4], [-140, 0], [-124, -34]]); c.fill();
        line(c, 11, 'rgba(255,255,255,.4)', (p) => { p.moveTo(-22, -30); p.bezierCurveTo(16, -24, 58, -26, 84, -4); });
      }
    },
    dilim: {
      name: 'Dilim', color: '#ffc845', shade: '#e09a22', juice: ['#ffc845', '#fff0b0', C.red], crumbs: true,
      pts: outline([[-106, -78, 1], [-64, -104], [14, -112], [80, -96], [118, -54, 1], [8, 122, 1]]),
      skin(c) {
        c.save(); c.translate(0, 27); c.fillStyle = '#e0562c'; c.beginPath(); trace(c, this.pts); c.fill(); c.restore();
        c.save(); c.translate(0, 34); c.fillStyle = '#ffc845'; c.beginPath(); trace(c, this.pts); c.fill(); c.restore();
        [[-46, -26, 21], [48, -18, 22], [2, 26, 19], [8, -46, 13], [20, 74, 11]].forEach((d) => { art.disc(c, d[0], d[1], d[2], '#b3221f'); art.disc(c, d[0] - 2, d[1] - 2, d[2] - 4, '#d8372c'); dots(c, [[d[0] - 6, d[1] - 4], [d[0] + 5, d[1] + 3], [d[0] - 2, d[1] + 6]], 2, '#ffb59a'); });
        line(c, 7, C.green, (p) => { p.moveTo(-14, -14); p.quadraticCurveTo(-4, -26, 10, -18); p.moveTo(28, 28); p.quadraticCurveTo(40, 22, 44, 12); p.moveTo(-34, 14); p.quadraticCurveTo(-24, 20, -22, 32); });
      },
      crust: '#cf8238'
    },
    kedi: {
      name: 'Kedi kurabiyesi', color: '#c4702d', shade: '#94501a', juice: ['#c4702d', '#ffd9a0', C.paper], crumbs: true,
      pts: outline([[-66, -116, 1], [-44, -88], [-14, -112, 1], [-1, -72], [6, -40], [42, -14], [68, 30], [80, 54], [104, 42], [106, 0], [98, -34], [112, -46], [128, -30], [134, 10], [126, 60], [98, 90], [60, 100], [0, 102], [-58, 102], [-68, 88], [-44, 74], [-46, 32], [-54, -2], [-74, -24], [-100, -42], [-102, -62], [-84, -86]]),
      skin(c) {
        line(c, 6, C.paper, (p) => { p.moveTo(-56, -4); p.quadraticCurveTo(-34, 10, -8, -2); p.moveTo(20, 86); p.quadraticCurveTo(14, 40, 48, 26); p.moveTo(112, 58); p.quadraticCurveTo(120, 20, 112, -16); p.moveTo(-20, 88); p.lineTo(-20, 72); p.moveTo(-34, 88); p.lineTo(-34, 74); });
        art.disc(c, -64, -62, 7.5, C.paper); art.disc(c, -66, -62, 4, C.ink);
        line(c, 4, C.ink, (p) => { p.moveTo(-98, -44); p.quadraticCurveTo(-84, -36, -76, -44); });
        dots(c, [[-98, -56]], 5, C.pink);
        dots(c, [[-28, 22]], 7, C.red); dots(c, [[-24, 46]], 7, C.yellow);
        line(c, 4, '#94501a', (p) => { p.moveTo(6, -18); p.lineTo(-2, 0); p.moveTo(24, -10); p.lineTo(16, 10); p.moveTo(40, 6); p.lineTo(30, 24); });
      }
    },
    tepsi: {
      name: 'Baklava', color: C.steel, shade: '#93a3ab', juice: ['#e8a02c', C.leaf, '#ffd98a'], crumbs: true,
      pts: outline([[-122, -58, 1], [70, -104, 1], [122, 40, 1], [-66, 100, 1]]),
      skin(c) {
        c.save(); c.scale(0.87, 0.87); c.beginPath(); trace(c, this.pts); c.clip();
        c.fillStyle = '#b86a14'; c.fillRect(-140, -140, 280, 280);
        const a = [-0.243, 0.0], r = -0.236;
        c.rotate(r);
        for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) {
          const x = i * 44 + (j % 2 ? 22 : 0) + a[1], y = j * 25;
          art.poly(c, [[x - 20, y], [x, y - 22.5], [x + 20, y], [x, y + 22.5]], '#eaa232');
          art.poly(c, [[x - 20, y], [x, y - 22.5], [x + 2, y - 8], [x - 8, y + 1]], '#ffcf70');
          art.disc(c, x + 1, y + 2, 5.4, C.leaf);
        }
        c.restore();
      }
    },
    corek: {
      name: 'Ay çöreği', color: '#d98a34', shade: '#a65f18', juice: ['#d98a34', '#ffe0a6', '#a65f18'], crumbs: true,
      pts: outline([[-112, 58], [-122, 0], [-96, -62], [-36, -102], [36, -100], [94, -62], [122, 4], [114, 62], [92, 98], [70, 92], [70, 52], [60, 14], [34, -18], [-2, -30], [-40, -16], [-64, 18], [-72, 52], [-88, 70]]),
      skin(c) {
        [[-122, 34, -70, 40], [-116, -26, -58, 2], [-80, -84, -34, -20], [-8, -108, 0, -28], [70, -86, 38, -16], [118, -18, 64, 22], [122, 40, 70, 56]].forEach((l, i) => line(c, 6, '#a65f18', (p) => { p.moveTo(l[0], l[1]); p.quadraticCurveTo((l[0] + l[2]) / 2 + 9, (l[1] + l[3]) / 2 + 9, l[2], l[3]); }));
        dots(c, [[-98, 16], [-92, -14], [-88, -40], [-58, -50], [-46, -72], [-24, -60], [12, -78], [24, -48], [48, -60], [74, -34], [88, -8], [92, 22], [96, 48], [-98, 44], [84, 70], [-6, -50]], 3.6, C.sesame);
      }
    },
    corap: {
      name: 'Çorap', color: C.teal, shade: '#077a75', juice: [C.teal, C.paper, C.yellow], crumbs: true,
      pts: outline([[-60, -114, 1], [30, -106, 1], [33, -44], [42, 4], [84, 28], [122, 52], [124, 88], [92, 106], [22, 102], [-40, 86], [-64, 42], [-62, -30]]),
      skin(c) {
        c.fillStyle = C.paper; [-62, -30, 2].forEach((y) => { c.beginPath(); trace(c, [[-90, y - 2], [90, y + 4], [90, y + 18], [-90, y + 12]]); c.fill(); });
        c.fillStyle = C.yellow; c.beginPath(); trace(c, [[88, 0], [160, 0], [160, 130], [72, 130]]); c.fill();       // toe
        c.beginPath(); c.ellipse(-52, 78, 44, 36, 0.5, 0, TAU); c.fill();                                            // heel
        c.fillStyle = art.dark(C.teal, 0.25); c.beginPath(); trace(c, [[-80, -130], [60, -130], [60, -86], [-80, -94]]); c.fill();
        art.disc(c, 104, 66, 11, '#4a2a3e'); line(c, 2.5, '#c98a00', (p) => { for (let i = 0; i < 7; i++) { const a = i * TAU / 7; p.moveTo(104 + Math.cos(a) * 10, 66 + Math.sin(a) * 10); p.lineTo(104 + Math.cos(a) * 15, 66 + Math.sin(a) * 15); } });
      }
    }
  };
  // Middle of the area to (0, 0), and about the same size for all.
  Object.keys(THINGS).forEach((id) => {
    const g = THINGS[id], m = middle(g.pts), far = Math.max.apply(0, g.pts.map((p) => Math.hypot(p[0] - m[0], p[1] - m[1])));
    g.id = id; g.off = m;
    g.k = Math.min(1.06, 119 / far, Math.sqrt(36500 / Math.abs(area(g.pts))));
    g.shape = g.pts.map((p) => [(p[0] - m[0]) * g.k, (p[1] - m[1]) * g.k]);
  });

  /** The thing around (0, 0) in its own coordinates. */
  function paint(c, g) {
    c.save(); c.scale(g.k, g.k); c.translate(-g.off[0], -g.off[1]);
    const body = (p) => trace(p, g.pts);
    art.solid(c, body, g.color, g.shade || art.dark(g.color, 0.24), -11, -5);
    c.save(); c.beginPath(); body(c); c.clip();
    if (g.crust) { c.fillStyle = g.crust; c.fillRect(-150, -150, 300, 300); }
    g.skin(c);
    if (g.wet || g.hiss || g.id === 'ekmek') {            // the hard shade on the right again, over the details
      c.fillStyle = 'rgba(43,19,34,.2)'; c.beginPath(); c.rect(-200, -200, 400, 400);
      const p = g.pts.slice().reverse(); c.save(); c.translate(-13, -7); if (area(g.pts) < 0) trace(c, g.pts); else trace(c, p); c.restore();
      c.fill();
    }
    c.restore();
    c.restore();
  }
  const sprite = (c, g, x, y, rot, k) => art.sprite(c, 'kz-' + g.id, x, y, 252, 252, (s) => paint(s, g), { rot: rot || 0.0001, scale: k || 1 });

  /** The cut surface that turns towards us: an ellipse of half length L and half height h around (0, 0). */
  function face(c, g, L, h) {
    if (h < 0.6 || !g.face) return;
    const f = g.face, rim = Math.min(6, h * 0.3), oval = (k, color) => art.oval(c, 0, 0, Math.max(0, L - k), Math.max(0, h - k * h / (h + 8)), color);
    oval(0, f[0]); oval(rim, f[1]); oval(rim * 2, f[2]);
    const sq = h / L;
    if (g.seeds) { const n = g.few ? 2 : 9; for (let i = 0; i < n; i++) { const a = i * TAU / n + (g.few ? 0 : 0.35), r = g.few ? 0.12 : 0.62; art.oval(c, Math.cos(a) * L * r, Math.sin(a) * h * r, 5, Math.min(3, h * 0.18), g.seeds, a * 0.2); } }
    if (g.spokes) line(c, 3, g.spokes, (p) => { for (let i = 0; i < 5; i++) { const a = i * Math.PI / 5 + 0.2; p.moveTo(Math.cos(a) * (L - 14), Math.sin(a) * (h * 0.76)); p.lineTo(-Math.cos(a) * (L - 14), -Math.sin(a) * h * 0.76); } });
    if (g.rings) { c.strokeStyle = g.rings; c.lineWidth = 2.4; [0.72, 0.5, 0.28].forEach((k) => { c.beginPath(); c.ellipse(0, 0, L * k, h * k, 0, 0, TAU); c.stroke(); }); }
    if (g.rooms) for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + 0.3; art.oval(c, Math.cos(a) * L * 0.55, Math.sin(a) * h * 0.52, L * 0.17, h * 0.24, g.rooms); }
    if (g.holes) for (let i = 0; i < 9; i++) art.oval(c, (i - 4) * L * 0.17, ((i * 7) % 5 - 2) * h * 0.2, 5 + (i % 3) * 2, 6 * sq + 1.2, g.holes);
  }

  /* ---------- tasks ---------------------------------------------------------------- */

  const SHARES = {
    3: { v: 1 / 3, name: 'Üçte biri' }, 4: { v: 1 / 4, name: 'Dörtte biri' }, 5: { v: 1 / 5, name: 'Beşte biri' }, 25: { v: 2 / 5, name: 'Beşte ikisi' }
  };
  const TROUBLE = { dner: 'Tabak dönüyor', yuvar: 'Karpuz kaçıyor', gazete: 'Gazete kapattı', karanlik: 'Elektrik gitti', kedi: 'Kedi oturdu' };

  function tasks(level, rng) {
    // Clearly beside the middle of the plate: a blind stroke through the middle must not be worth anything.
    const one = (id, more) => Object.assign({ things: [{ g: THINGS[id], rot: rng.range(0, TAU, 0.01), k: 1, dx: rng.sign() * rng.range(12, 30, 1), dy: rng.sign() * rng.range(8, 24, 1) }], want: 0.5 }, more);
    if (level === 2) {
      const rest = rng.shuffle(['armut', 'patlican', 'dilim', 'kedi', 'tepsi', 'corek']).slice(0, 4);
      rest.splice(rng.int(1, 4), 0, 'corap');
      return rest.map((id) => { const t = one(id); if (id === 'kedi' || id === 'corap') t.things[0].rot = rng.range(-0.6, 0.6, 0.01); return t; });
    }
    if (level === 3) {
      const ids = rng.shuffle(['karpuz', 'ekmek', 'lahmacun', 'domates', 'limon', 'tepsi']);
      return [3].concat(rng.shuffle([4, 3, 5, 25])).map((s, i) => one(ids[i], { want: SHARES[s].v, tag: SHARES[s].name }));
    }
    if (level === 4) {
      const what = {
        dner: ['armut', 'dilim', 'patlican'], yuvar: ['karpuz'], gazete: ['lahmacun', 'ekmek', 'corek'],
        karanlik: ['limon', 'domates', 'sogan'], kedi: ['tepsi', 'ekmek', 'lahmacun']
      };
      const used = {};
      return rng.shuffle(Object.keys(what)).map((k) => {
        const id = rng.pick(what[k].filter((x) => !used[x])); used[id] = 1;
        return one(id, { trouble: k, tag: TROUBLE[k], spin: rng.sign() * rng.range(0.75, 0.95, 0.01), roll: rng.range(1.35, 1.6, 0.01), side: rng.sign() });
      });
    }
    if (level === 5) {
      const a = rng.shuffle(['karpuz', 'limon', 'domates', 'ekmek']), b = rng.shuffle(['armut', 'patlican', 'corek', 'tepsi', 'dilim']);
      return [0, 1, 2, 3].map((i) => {
        const w = rng.range(-0.75, 0.75, 0.01) + (i % 2 ? Math.PI / 2 : 0), dx = Math.cos(w) * 84, dy = Math.sin(w) * 78;
        const ids = i === 0 ? ['karpuz', a[0] === 'karpuz' ? a[1] : a[0]] : [a[i], b[i]];
        return { want: 0.5, tag: 'İkisi birden', things: ids.map((id, j) => ({ g: THINGS[id], rot: rng.range(0, TAU, 0.01), k: 0.6, dx: j ? dx : -dx, dy: j ? dy : -dy })) };
      });
    }
    const rest = rng.shuffle(['limon', 'sogan', 'ekmek', 'domates', 'lahmacun']).slice(0, 3);
    rest.splice(rng.int(1, 3), 0, 'top');
    return ['karpuz'].concat(rest).map((id) => one(id));
  }

  // Points of the share that went to the wrong side.
  const POINTS = [[0, 1000], [0.2, 965], [1, 870], [2, 755], [3.5, 610], [5, 500], [8, 320], [12, 170], [20, 50], [35, 0]];
  const KIND = [1.15, 0.9, 1, 0.84, 0.73];                // makes the five levels about equally hard

  const ASK = ['Yarısı benim', 'Hakkımı yemesin', 'Gözüm terazide', 'Kardeş payı olsun', 'Büyüğü bana mı?', 'Eşit kes, küserim', 'Kabuğunu da say'];
  const ASK_OF = {
    top: 'Topumu kesme teyze!', corap: 'Eşi kayıp, ikiye böl', kedi: 'Kedime dikkat!', sogan: 'Şimdiden gözüm yandı', tepsi: 'Tepsi zaten yamuk', limon: 'Suyu gözüme gelmesin'
  };
  const LESS = ['Bana bu mu kaldı?', 'Doymam ben bununla', 'Kediye mi verdin?', 'Muhtara söylerim!'];
  const SAY = {
    perfect: ['Jilet gibi!', 'Kuyumcu terazisi!', 'Kardeş payı!', 'Kılı kırk yardın!'],
    good: ['Kavga çıkmaz', 'Adil sayılır', 'Göz var, izan var', 'Yakın kestin'],
    off: ['Biri küstü', 'Terazi somurttu', 'Hak geçti', 'Biraz torpilli'],
    bad: ['Aslan payı!', 'Bu bölmek değil', 'Kapanın elinde kaldı', 'Bıçak yoldan çıktı'],
    none: ['Beklerken bayatladı', 'Kimse yiyemedi']
  };

  /* ---------- scenery --------------------------------------------------------------- */

  function crate(c, x, y, w, what) {
    const h = 44, r = 13;
    for (let row = 0; row < 2; row++) for (let i = 0; i < Math.floor((w - 8) / (r * 1.9)) - row; i++) {
      const fx = x + 17 + i * r * 1.9 + row * r, fy = y - h - 1 - row * 15;
      art.disc(c, fx, fy, r, what[1]); art.disc(c, fx - 2, fy - 2, r - 2.6, what[0]);
    }
    c.fillStyle = art.dark(C.wood, 0.3); c.fillRect(x, y - h, w, h);
    c.fillStyle = C.wood; for (let k = 0; k < 3; k++) c.fillRect(x, y - h + k * 15.5, w, 12.5);
    c.fillStyle = art.light(C.wood, 0.18); c.fillRect(x, y - h, 9, h); c.fillRect(x + w - 9, y - h, 9, h);
  }
  const FRUIT = [['#ee3b2f', '#b81d22'], ['#ffd92e', '#e8ac12'], ['#6fc043', C.bottle], [C.orange, '#d8560a'], ['#66307a', '#451b57'], ['#b3d334', '#7fa81c']];

  function market(c, v, t) {
    const w = v.x1 - v.x0, short = v.y0 > -60;
    c.fillStyle = C.yellow; c.fillRect(v.x0, v.y0 - 12, w, v.y1 - v.y0 + 12);
    c.fillStyle = art.light(C.yellow, 0.3);                // the sun behind the plate
    const turn = M.calm ? 0.1 : t * 0.05, far = w + v.y1 - v.y0;
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12 + turn;
      c.beginPath(); c.moveTo(MID.x, MID.y); c.lineTo(MID.x + Math.cos(a) * far, MID.y + Math.sin(a) * far); c.lineTo(MID.x + Math.cos(a + 0.26) * far, MID.y + Math.sin(a + 0.26) * far); c.fill();
    }
    if (!short) art.awning(c, v.x0, v.y0 - 12, w, Math.min(78, -v.y0 - 22), C.green, C.paper, Math.round(w / 80) * 2 + 1);
    if (v.x1 > 480) {                                      // wide screens: the stall goes on
      still(c, 'yan', v.x0, 270, w, 172, (b) => {
        for (let s = 0; s < 2; s++) {
          const from = s ? 376 : -16, dir = s ? 1 : -1;
          for (let i = 0; i * 116 < (s ? v.x1 - from : from - v.x0); i++) {
            const x = s ? from + i * 116 : from - (i + 1) * 116;
            crate(b, x + 4, 440, 106, FRUIT[(i * 2 + s) % 6]); crate(b, x + 12 * dir, 360, 100, FRUIT[(i * 2 + 3 + s) % 6]);
          }
        }
      });
      art.bunting(c, v.x0 - 10, v.y0 + 8, 40, v.y0 + 24, { t: t, sag: 20 }); art.bunting(c, 320, v.y0 + 24, v.x1 + 10, v.y0 + 8, { t: t + 1, sag: 20 });
      sign(c, v.x0 + Math.max(110, (0 - v.x0) * 0.42), 190); if (v.x1 > 620) sign(c, 360 + (v.x1 - 360) * 0.58, 190, 'Manav');
    }
  }
  const wide_ = {};
  /** The screen and a little more, so that a shaking picture has no edges. */
  function wider(v) { wide_.x0 = v.x0 - 12; wide_.y0 = v.y0; wide_.x1 = v.x1 + 12; wide_.y1 = v.y1 + 12; return wide_; }
  function sign(c, x, y, s) {
    s = s || 'Kesmece!';
    c.save(); c.translate(x, y); c.rotate(-0.05);
    const w = art.width(c, s, 36) + 34;
    art.box(c, -w / 2 + 5, -22, w, 52, 4, C.ink); art.box(c, -w / 2, -27, w, 52, 4, C.red);
    art.text(c, s, 0, 0, { size: 36, color: C.paper });
    c.restore();
  }
  /** What does not move is painted once: a picture with x, y as its upper left corner. */
  function still(c, key, x, y, w, h, draw) {
    art.sprite(c, 'kz-' + key + Math.round(w) + 'x' + Math.round(h), x + w / 2, y + h / 2, w, h, (b) => { b.translate(-x - w / 2, -y - h / 2); draw(b); });
  }
  const counter = (c, v) => still(c, 'tezgah', v.x0, 440, v.x1 - v.x0, v.y1 - 440, (b) => paintCounter(b, v));
  function paintCounter(c, v) {
    const w = v.x1 - v.x0, y = 440;
    c.fillStyle = C.bottle; c.fillRect(v.x0, y, w, v.y1 - y);
    c.fillStyle = C.green; c.fillRect(v.x0, y, w, 12);
    c.fillStyle = C.shadow; c.fillRect(v.x0, y + 12, w, 5);
    if (v.y1 > 530) {                                      // tall screens: crates in front
      const n = Math.ceil(w / 130), cw = w / n, top = Math.max(566, Math.min(v.y1 - 8, 582));
      for (let i = 0; i < n; i++) crate(c, v.x0 + i * cw + 3, top, cw - 6, FRUIT[(i * 2 + 1) % 6]);
      c.fillStyle = art.dark(C.bottle, 0.4); c.fillRect(v.x0, top, w, v.y1 - top);
    }
  }
  function plate(c, x, y, r, rot) {
    art.disc(c, x + 9, y + 11, r, C.shadow);
    art.disc(c, x, y, r, C.paper);
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.fillStyle = C.red;
    const n = Math.round(r / 6);
    for (let i = 0; i < n; i++) { const a = i * TAU / n; c.beginPath(); c.arc(Math.cos(a) * r * 0.905, Math.sin(a) * r * 0.905, r * 0.034, 0, TAU); c.fill(); }
    if (rot) art.oval(c, r * 0.905, 0, r * 0.07, r * 0.07, C.sky);
    c.restore();
    c.strokeStyle = '#e8dce6'; c.lineWidth = r * 0.03; c.beginPath(); c.arc(x, y, r * 0.8, 0, TAU); c.stroke();
  }

  /** The balance of the greengrocer. tilt -1..1 (1: right side down). */
  function balance(c, tilt, weight) {
    const y = PAN.y, d = tilt * 17;
    art.solid(c, (p) => { p.moveTo(132, 446); p.lineTo(148, 418); p.lineTo(212, 418); p.lineTo(228, 446); p.closePath(); }, C.red, '#a81820', -9, 0);
    c.save(); c.translate(180, 428);
    c.strokeStyle = C.ink; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-76, 3 - d); c.lineTo(76, 3 + d); c.stroke();
    art.disc(c, 0, 1, 14, C.paper); c.save(); c.rotate(tilt * 0.75); art.poly(c, [[-3, 4], [0, -12], [3, 4]], C.red); c.restore(); art.disc(c, 0, 3, 3, C.ink);
    c.restore();
    [[PAN.l, y - d], [PAN.r, y + d]].forEach((p, i) => {
      c.fillStyle = C.ink; c.fillRect(p[0] - 4, p[1] + 4, 8, 18);
      art.solid(c, (q) => { q.moveTo(p[0] - 58, p[1] - 5); q.lineTo(p[0] + 58, p[1] - 5); q.quadraticCurveTo(p[0] + 40, p[1] + 13, p[0] + 16, p[1] + 13); q.lineTo(p[0] - 16, p[1] + 13); q.quadraticCurveTo(p[0] - 40, p[1] + 13, p[0] - 58, p[1] - 5); }, '#f0a92a', '#b9730c', -14, -3);
      art.box(c, p[0] - 60, p[1] - 8, 120, 6, 3, '#ffd670');
      if (weight && !i) {                                  // what is missing to one half, in brass
        const s = 0.7 + weight * 0.9, x = p[0] - 40, b = p[1] - 8;
        c.save(); c.translate(x, b); c.scale(s, s);
        art.solid(c, (q) => { q.moveTo(-15, 0); q.lineTo(-15, -20); q.quadraticCurveTo(-15, -26, -8, -26); q.lineTo(8, -26); q.quadraticCurveTo(15, -26, 15, -20); q.lineTo(15, 0); q.closePath(); }, C.ink, '#170812', -5, 0);
        art.disc(c, 0, -31, 6, C.ink); art.disc(c, 0, -13, 5, C.yellow);
        c.restore();
      }
    });
  }
  function tagPercent(c, x, s, color) {
    art.box(c, x - 41, 453, 86, 28, 4, C.ink); art.box(c, x - 44, 450, 86, 28, 4, color);
    art.text(c, s, x - 1, 465, { size: 24, color: C.ink });
  }
  /** Board with the task: text, and a small pie for a share. */
  function board(c, x, y, s, pie, pop) {
    const size = 25, tw = art.width(c, s, size), w = tw + 26 + (pie ? 36 : 0), k = pop === undefined ? 1 : ease.back(pop);
    if (k < 0.02) return;
    c.save(); c.translate(x, y); c.rotate(-0.03); c.scale(k, k);
    art.box(c, -w / 2 + 4, -15, w, 38, 5, C.ink); art.box(c, -w / 2, -20, w, 38, 5, C.paper);
    if (pie) {
      const px = -w / 2 + 25;
      art.disc(c, px, -1, 14, '#dfd3dc'); c.fillStyle = C.red; c.beginPath(); c.moveTo(px, -1); c.arc(px, -1, 14, -Math.PI / 2, -Math.PI / 2 + TAU * pie); c.fill();
    }
    art.text(c, s, pie ? 17 : 0, -1, { size: size });
    c.restore();
  }

  function newspaper(c) {
    art.box(c, -140, -112, 292, 238, 2, C.shadow);
    art.box(c, -146, -119, 292, 238, 2, '#f4efe4');
    art.text(c, 'Mahalle Postası', 0, -92, { size: 35, max: 262 });
    c.fillStyle = C.ink; c.fillRect(-130, -70, 260, 3);
    art.text(c, 'Bu işte bir haber var', 0, -52, { size: 23, max: 250, color: C.red });
    c.save(); c.beginPath(); c.rect(-130, -34, 118, 92); c.clip(); c.fillStyle = '#cfc6bd'; c.fillRect(-130, -34, 118, 92); art.cat(c, -72, 60, 88, { t: 0, color: '#8d8288', look: 0.5 }); c.restore();
    c.fillStyle = '#b9aeb2';
    for (let i = 0; i < 10; i++) c.fillRect(2, -32 + i * 14, i % 4 === 3 ? 84 : 128, 6);
    for (let i = 0; i < 3; i++) c.fillRect(-130, 68 + i * 14, i === 2 ? 80 : 118, 6);
  }

  /** The knife stroke from a to b, thin at the start, broad at the finger. */
  function stroke(c, a, b, width, color) {
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l * width, ny = dx / l * width;
    art.poly(c, [[a.x, a.y], [b.x + nx - dx / l * 16, b.y + ny - dy / l * 16], [b.x, b.y], [b.x - nx - dx / l * 16, b.y - ny - dy / l * 16]], color);
  }

  function icon(c, t) {
    const T = t ? t % 2.2 : 1.25, cut = part(T, 0.55, 0.8), apart = ease.out(part(T, 0.8, 1.15)) * (1 - part(T, 1.95, 2.2)), g = THINGS.karpuz;
    const nx = 0.8, ny = -0.6;                              // the cut runs from upper left to lower right
    c.save(); c.translate(-5, 2);
    art.disc(c, 3, 4, 44, C.shadow); art.disc(c, 0, 0, 44, C.paper); c.fillStyle = C.red;
    for (let i = 0; i < 20; i++) { const a = i * TAU / 20; c.beginPath(); c.arc(Math.cos(a) * 40, Math.sin(a) * 40, 1.6, 0, TAU); c.fill(); }
    [1, -1].forEach((s) => {
      c.save(); c.translate(nx * s * 9 * apart, ny * s * 9 * apart); c.rotate(s * 0.07 * apart);
      c.save(); c.beginPath(); c.moveTo(-60, -80); c.lineTo(60, 80); c.lineTo(60 + nx * s * 200, 80 + ny * s * 200); c.lineTo(-60 + nx * s * 200, -80 + ny * s * 200); c.closePath(); c.clip();
      c.scale(0.31, 0.31); paint(c, g); c.restore();
      c.save(); c.rotate(0.9273); c.scale(0.31, 0.31); face(c, g, 105, 30 * apart); c.restore();
      c.restore();
    });
    const a = { x: -31, y: -44 }, b = { x: lerp(-31, 35, cut), y: lerp(-44, 44, cut) };
    if (T > 0.55 && T < 1) stroke(c, a, b, 2.4, C.paper);
    c.restore();
    const hx = T < 0.8 ? lerp(-36, 30, cut) : 30, hy = T < 0.8 ? lerp(-42, 26, cut) : 26;
    art.hand(c, hx, hy, 21, T > 0.45 && T < 0.85 ? 1 : 0);
  }

  /* ---------- the game ------------------------------------------------------------------ */

  M.game({
    id: 'karpuz', name: 'Ortadan yar', hint: 'Parmağını kaydır, tam böl', skill: 'Göz kararı', color: C.yellow, space: false,
    levels: ['Yarı yarıya', 'Eğri büğrü işler', 'Üçte biri, dörtte biri', 'Her şey ters gidiyor', 'Tek kesişte iki tane'],
    lines: {
      low: ['Manav bıçağı elinden nazikçe aldı.', 'Bu paylaşımdan küslük çıktı.', 'Teraziyi tamire yolladık.'],
      mid: ['Göz var, ölçü bugün izinli.', 'Mahalle barıştı ama zor barıştı.', 'Bir karpuz daha kes, alışırsın.'],
      good: ['Kavga çıkmadan herkes doydu.', 'Manav seni işe almayı düşünüyor.', 'Terazi seni sevmeye başladı.'],
      high: ['Miras paylaştırmaya seni çağıracaklar.', 'Cetveli evde unutan sensin demek.'],
      top: ['Bu göz varken teraziye ne gerek var?', 'Adaletin bu kadarı muhtarlık ister.']
    },
    outro: 0.3,
    icon: icon,

    create(env) {
      const rng = env.rng, level = env.level, fx = env.fx, audio = env.audio, haptics = env.haptics, view = env.view;
      const list = tasks(level, rng);
      const crowd = rng.shuffle(art.CAST), asks = rng.shuffle(ASK), less = rng.shuffle(LESS);
      const words = {}; Object.keys(SAY).forEach((k) => { words[k] = rng.shuffle(SAY[k]); });
      const patience = level === 5 ? 7.5 : 6.4;
      const marks = [], errors = [];
      let i = 0, task, phase, pt = 0, clock = 0, born = 0, total = 0, done = false;
      let from = null, to = null;                          // the finger
      let cut = null, left, right, moodL = 'calm', moodR = 'calm', say = null;
      let tilt = 0, tiltV = 0, want = 0, missed = 0, warned = false, tears = 0;

      /** Where the things are at a moment of the game: exact, also between two steps. */
      function pose(th, when) {
        const s = when - born;
        let x = MID.x + th.dx, y = MID.y + th.dy, rot = th.rot;
        if (task.trouble === 'dner') { const a = task.spin * s; x = MID.x + th.dx * Math.cos(a) - th.dy * Math.sin(a); y = MID.y + th.dx * Math.sin(a) + th.dy * Math.cos(a); rot += a; }
        if (task.trouble === 'yuvar') { const d = Math.sin(s * task.roll) * 56 * task.side; x = MID.x + d; rot += d / 105; }
        return { x: x, y: y, rot: rot, k: th.k };
      }
      const world = (th, when) => { const p = pose(th, when); return turned(th.g.shape, p.rot, p.x, p.y, p.k); };
      const hidden = () => (phase === 'aim' && (task.trouble === 'gazete' || task.trouble === 'karanlik' || task.trouble === 'kedi') ? part(pt, 1.15, 1.35) : 0);

      function serve() {
        task = list[i]; phase = 'in'; pt = 0; born = clock; cut = null; from = to = null; moodL = moodR = 'calm'; want = 0; missed = 0; warned = false; tears = 0;
        left = crowd[(i * 2) % 8]; right = crowd[(i * 2 + 1) % 8];
        const id = task.things[0].g.id, efe = art.cast('efe');
        if (id === 'top') { if (right === efe) right = left; left = efe; }
        speak(level < 3 && ASK_OF[id] ? ASK_OF[id] : level === 3 ? 'Bana ' + task.tag.toLocaleLowerCase('tr') : asks[i % asks.length], id === 'top' || level === 3 ? 0 : i % 2);
        audio.whoosh();
      }
      function speak(s, side) { say = { s: s, side: side, age: 0 }; audio.babble(Math.min(6, Math.ceil(s.length / 5)), (side ? right : left).pitch); }

      /** The line through both points as normal and distance. */
      function lineOf(a, b) {
        const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy);
        return { nx: -dy / l, ny: dx / l, d: (-dy * a.x + dx * a.y) / l, l: l };
      }

      function slash(a, b, when) {
        const l = lineOf(a, b);
        if (l.l < 34) { if (l.l > 6) fx.pop('Daha uzun', a.x, clamp(a.y - 30, 30, 430), { size: 24 }); return; }
        const parts = task.things.map((th) => {
          const p = world(th, when), s = share(p, l.nx, l.ny, l.d);
          return { th: th, p: p, s: s, pose: pose(th, when) };
        });
        if (parts.every((q) => q.s < 0.004 || q.s > 0.996)) {
          audio.whoosh();
          fx.pop(missed++ ? 'Yine hava' : 'Havayı kestin', clamp((a.x + b.x) / 2, 90, 270), clamp((a.y + b.y) / 2, 60, 420), { size: 27 });
          return;
        }
        let sum = 0;
        parts.forEach((q) => {
          const small = Math.min(q.s, 1 - q.s), side = q.s <= 0.5 ? 1 : -1;       // side of the smaller piece
          q.err = Math.min(50, Math.abs(small - task.want) * 100); q.small = small; sum += q.err;
          const wantS = task.want === 0.5 ? 0.5 : side > 0 ? task.want : 1 - task.want;
          q.ideal = q.err > 0.15 ? perfect(q.p, l.nx, l.ny, wantS) : null;
          q.pieces = [1, -1].map((sd) => {
            const poly = sideOf(q.p, l.nx, l.ny, l.d, sd), m = poly.length > 2 ? middle(poly) : [q.pose.x, q.pose.y];
            const along = [];                              // where the knife enters and leaves
            for (let k = 0; k < poly.length; k++) if (Math.abs(poly[k][0] * l.nx + poly[k][1] * l.ny - l.d) < 1e-6) along.push(poly[k][0] * -l.ny + poly[k][1] * l.nx);
            let low = 0; poly.forEach((v) => { low = Math.max(low, v[1] - m[1]); });
            return { side: sd, m: m, low: low, area: sd > 0 ? q.s : 1 - q.s, a0: along.length ? Math.min.apply(0, along) : 0, a1: along.length ? Math.max.apply(0, along) : 0 };
          });
          // the smaller share to the left when shares are asked or two things are cut; else each to its own side
          const p0 = q.pieces[0], p1 = q.pieces[1];
          let first = p0.m[0] - p1.m[0] + (p0.m[1] - p1.m[1]) * 0.01 < 0 ? p0 : p1;
          if (task.want !== 0.5 || parts.length > 1) first = p0.area <= p1.area ? p0 : p1;
          q.pieces.forEach((pc) => { pc.left = pc === first; });
          q.l = first.area;
        });
        const err = sum / parts.length;
        cut = { l: l, a: a, b: b, parts: parts, err: err, when: when, left: parts.reduce((x, q) => x + q.l, 0) / parts.length };
        errors.push(err);
        const pts = M.curve(err * KIND[level - 1], POINTS);
        total += pts;
        cut.q = pts / 1000;
        phase = 'cut'; pt = 0; from = to = null;
        // the bang
        const g = parts[0].th.g, angle = Math.atan2(l.nx, -l.ny);
        audio.slice(); haptics.tap(); fx.shake(0.28);
        parts.forEach((q) => {
          const w = q.th.g;
          if (q.s < 0.004 || q.s > 0.996) return;
          if (w.wet) { audio.noise({ freq: 900, to: 180, dur: 0.16, gain: 0.34, type: 'lowpass', at: 0.05 }); audio.plip(0.1); }
          if (w.crumbs) audio.crack();
          if (w.hiss) { audio.crack(); audio.tone(1500, { to: 240, dur: 1.1, type: 'sawtooth', gain: 0.05, at: 0.1 }); audio.noise({ freq: 4200, to: 900, dur: 1, gain: 0.22, at: 0.06 }); }
          const c0 = q.pieces[0], t0 = (c0.a0 + c0.a1) / 2, x = l.nx * l.d - l.ny * t0, y = l.ny * l.d + l.nx * t0;
          [0, 1].forEach((k) => fx.burst(x, y, { n: w.wet ? 15 : 10, colors: w.juice, shape: w.wet ? 'drop' : 'square', size: w.wet ? 6 : 4, speed: 300, angle: angle + Math.PI / 2 + k * Math.PI, spread: 1.5, life: 0.75 }));
        });
        if (g.id === 'sogan') tears = 1;
      }

      /** Nobody cut in time. */
      function late() {
        cut = null; errors.push(50); phase = 'late'; pt = 0; from = to = null;
        marks.push({ q: 0, label: 'Yok' });
        fx.verdict({ title: words.none[marks.length % 2], detail: 'kesen olmadı', q: 0 });
        audio.verdict(0); haptics.bad(); moodL = moodR = 'angry';
      }

      function land() {
        const e = cut.err, key = e <= 0.7 ? 'perfect' : e <= 2.8 ? 'good' : e <= 9 ? 'off' : 'bad', q = cut.q;
        marks.push({ q: q, label: fmt.num(e, 1) });
        let detail = e < 0.05 ? 'tam yerinden' : fmt.pct(e) + ' sapma';
        if (cut.parts.length > 1) detail = cut.parts.map((p) => fmt.pct(p.err)).join(' ve ') + ' sapma';
        else if (task.want !== 0.5 && e >= 0.05) detail = fmt.pct(task.want * 100) + ' lazımdı, ' + fmt.pct(cut.parts[0].small * 100) + ' oldu';
        fx.verdict({ title: words[key][marks.length % words[key].length], detail: detail, q: q, life: 1.15 });
        audio.verdict(q); audio.thud(0.8); audio.clink(0.7);
        // who got less is cross, who got more grins
        const d = cut.left - task.want;
        want = clamp(-d * 9, -1, 1); if (Math.abs(d) > 0.004) want += Math.sign(-d) * 0.12;
        tiltV += want * 9;
        if (key === 'perfect') {
          moodL = moodR = 'happy'; haptics.good();
          fx.burst(180, 330, { n: 30, shape: 'strip', colors: [C.red, C.paper, C.green, C.orange], speed: 330 });
          fx.ring(180, 350, { r: 150, color: C.paper });
        } else if (key === 'good') moodL = moodR = 'happy';
        else {
          moodL = d < 0 ? 'angry' : 'happy'; moodR = d < 0 ? 'happy' : 'angry';
          if (key === 'bad') haptics.bad(); else haptics.tap();
          speak(less[marks.length % less.length], d < 0 ? 0 : 1);
        }
        const id = task.things[0].g.id;
        if (id === 'top') { moodL = 'shock'; speak(key === 'perfect' ? 'İki topum oldu!' : 'Topum gitti!', 0); }
        if (id === 'corap' && key !== 'bad') speak('Al sana bir çift!', 1);
      }

      serve();

      return {
        get done() { return done; },
        get score() { return total / list.length; },
        get measure() { return 'Ortalama ' + fmt.pct(errors.length ? errors.reduce((a, b) => a + b, 0) / errors.length : 50) + ' sapma'; },
        steps: { total: list.length, marks: marks },

        down(p) { if (phase === 'aim' || (phase === 'in' && pt > 0.15)) { from = { x: p.x, y: p.y }; to = { x: p.x, y: p.y }; audio.tone(900, { to: 1500, dur: 0.05, gain: 0.05 }); } },
        move(p) { if (from) { to.x = p.x; to.y = p.y; } },
        up(p) {
          if (!from) return;
          const a = from, b = { x: p.x, y: p.y };
          from = to = null;
          if (!p.cancel && phase !== 'cut') slash(a, b, p.t);
        },

        update(dt) {
          clock += dt; pt += dt;
          if (say && (say.age += dt) > 1.9) say = null;
          tiltV += ((want - tilt) * 210 - tiltV * 9) * dt; tilt += tiltV * dt;
          if (tears > 0 && phase === 'cut' && pt > T_LAND) tears = 2;
          if (phase === 'in') {
            if (pt >= 0.26 && pt - dt < 0.26) { audio.thud(0.6); tiltV += 1.2; }
            if (pt >= 0.45) { phase = 'aim'; pt = 0; }
          } else if (phase === 'aim') {
            if (task.trouble && !warned && pt >= 1.15) {
              warned = true;
              if (task.trouble === 'karanlik') { audio.tick(false); audio.tone(120, { to: 40, dur: 0.4, type: 'sawtooth', gain: 0.1 }); speak('Yine mi elektrik?', 1); }
              if (task.trouble === 'gazete') { audio.whoosh(); audio.noise({ freq: 3000, to: 900, dur: 0.25, gain: 0.2 }); }
              if (task.trouble === 'kedi') { audio.tone(620, { to: 880, dur: 0.16, type: 'sawtooth', gain: 0.06 }); audio.tone(860, { to: 520, dur: 0.26, type: 'sawtooth', gain: 0.06, at: 0.15 }); }
            }
            if (pt >= patience) {
              if (from && Math.hypot(to.x - from.x, to.y - from.y) >= 34) slash(from, { x: to.x, y: to.y }, clock);
              if (phase === 'aim') late();
            }
          } else if (phase === 'cut') {
            if (pt >= T_LAND && pt - dt < T_LAND) land();
            if (pt >= T_EAT && pt - dt < T_EAT) { audio.pop(); want = 0; }
            if (pt >= T_END) next();
          } else if (phase === 'late' && pt >= 1) next();
        },

        /** What a player can see; for the bots of the tests. */
        probe() {
          return {
            phase: phase, index: marks.length, pt: pt, want: task.want, trouble: task.trouble, hidden: hidden() > 0.5, dragging: !!from,
            things: phase === 'aim' ? (when) => task.things.map((th) => ({ id: th.g.id, p: world(th, when) })) : null, share: share, perfect: perfect
          };
        },

        /** The first game of all: a hand shows the swipe, well beside the right place. */
        ghost(c, t) {
          if (phase !== 'aim' || from) return;
          const T = t % 1.7, k = ease.inOut(part(T, 0.3, 1)), x = lerp(112, 312, k), y = lerp(48, 248, k);
          if (T > 0.3 && T < 1.35) { c.globalAlpha = 1 - part(T, 1, 1.35); c.strokeStyle = C.paper; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(112, 48); c.lineTo(x, y); c.stroke(); c.globalAlpha = 1; }
          art.hand(c, x, y, 46, T > 0.2 && T < 1 ? 1 : 0);
        },

        draw(c, t, lead) {
          const now = clock + lead, k = pt + lead, v = wider(view), focus = to || (cut && { x: 180, y: 260 }) || { x: 180, y: 180 };
          market(c, v, t);
          person(c, 34, left, moodL, 0, focus, t); person(c, 326, right, moodR, 1, focus, t);

          // plates
          const come = phase === 'in' ? ease.back(part(k, 0, 0.3)) : 1, gone = phase === 'late' ? ease.in(part(k, 0.65, 1)) : 0;
          if (task.things.length > 1) task.things.forEach((th) => plate(c, MID.x + th.dx, MID.y + th.dy, 80, 0));
          else plate(c, MID.x, MID.y, PLATE, task.trouble === 'dner' ? (cut ? cut.when - born : now - born) * task.spin : 0);

          counter(c, v);
          balance(c, tilt, task.want === 0.5 ? 0 : 1 - 2 * task.want);

          if (phase === 'in' || phase === 'aim' || phase === 'late') {
            task.things.forEach((th) => {
              const p = pose(th, now), s = p.k * come * (1 - gone);
              if (s < 0.02) return;
              const lift = phase === 'in' ? (1 - part(k, 0, 0.26)) * 90 : 0;
              shadow(c, th.g, p.x + 8, p.y + 10, p.rot, s);
              sprite(c, th.g, p.x, p.y - lift, p.rot, s);
              if (phase === 'late') { c.save(); c.globalAlpha = part(k, 0, 0.5) * 0.5; c.translate(p.x, p.y); c.rotate(p.rot); c.scale(s, s); c.fillStyle = '#5a4a2a'; c.beginPath(); trace(c, th.g.shape); c.fill(); c.restore(); }
            });
          } else if (phase === 'cut') pieces(c, k, t);

          const cover = hidden();
          if (task.trouble === 'gazete') paper(c, k, cover);
          if (phase === 'aim' && task.trouble === 'karanlik' && cover > 0) dark(c, v, k, cover, focus);
          if (from && to) knife(c);
          if (task.trouble === 'kedi') sitting(c, k, t, cover);
          if (phase === 'cut' && k < 0.16) {                  // the flash of the blade
            const l = cut.l, m = l.d, f = part(k, 0, 0.16), q = cut.parts[0].pieces[0], mid = (q.a0 + q.a1) / 2, half = 190 * ease.out(f * 1.6 + 0.3), w = 9 * (1 - f);
            const at = (u, o) => [l.nx * (m + o) - l.ny * u, l.ny * (m + o) + l.nx * u];
            art.poly(c, [at(mid - half, 0), at(mid, w), at(mid + half, 0), at(mid, -w)], C.paper);
          }
          if (task.tag && phase !== 'cut' && phase !== 'late') board(c, 180, 21, task.tag, task.want !== 0.5 ? task.want : 0, task.trouble ? (task.trouble === 'dner' || task.trouble === 'yuvar' ? 1 : part(k, 1.15, 1.35) * (phase === 'aim' ? 1 : 0)) : 1);
          if (phase === 'cut' && k > T_LAND) percent(c, k);
          if (say && say.age < 1.9) {
            const x = say.side ? 304 : 56, low = !!task.trouble && task.trouble === 'kedi';
            art.bubble(c, say.s, x, low ? 292 : 284, { width: 100, size: 19, tail: [say.side ? 330 : 30, 372], pop: Math.min(part(say.age, 0, 0.16), 1 - part(say.age, 1.75, 1.9)) });
          }
          if (phase === 'aim' && k > patience - 2.6) {        // patience runs out
            const left_ = part(patience - k, 0, 2.6);
            art.box(c, 100, 456, 160, 13, 6, C.ink); art.box(c, 102, 458, Math.max(9, 156 * left_), 9, 4.5, C.yellow);
          }
        }
      };

      function next() {
        if (++i >= list.length) { i = list.length - 1; done = true; phase = 'end'; pt = 0; cut = null; } else serve();
      }

      /* ---------- drawing what belongs to the round ---------- */

      function person(c, x, who, mood, side, focus, t) {
        const eat = phase === 'cut' && pt > T_EAT, jump = mood === 'angry' ? Math.sin(t * 24) * 1.6 : mood === 'happy' && phase === 'cut' ? -Math.abs(Math.sin(t * 9)) * 6 : 0;
        const talk = say && say.side === side && say.age < 1 ? Math.abs(Math.sin(t * 17)) : eat ? Math.abs(Math.sin(t * 26)) : 0;
        const cry = tears === 2;
        art.person(c, x, 446 + (M.calm ? 0 : jump), 152, who, { mood: cry ? 'sleepy' : mood, look: clamp((focus.x - x) / 130, -1, 1), lookY: clamp((focus.y - 345) / 200, -1, 0.6), talk: cry ? 0.5 : talk });
        if (cry) for (let j = 0; j < 4; j++) { const f = (t * 1.3 + j * 0.27) % 1; art.oval(c, x + (j % 2 ? 13 : -13) * (1 + f * 0.7), 352 + f * 46, 3.4, 5.4, '#8fd6ff'); }
      }
      function shadow(c, g, x, y, rot, s) {
        c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
        c.fillStyle = C.shadow; c.beginPath(); trace(c, g.shape); c.fill(); c.restore();
      }

      /** Everything on one side of the cut, moved with it. */
      function halfplane(c, l, side) {
        const f = 700, ax = l.nx * l.d, ay = l.ny * l.d, tx = -l.ny * f, ty = l.nx * f, ox = l.nx * side * f, oy = l.ny * side * f;
        c.beginPath(); c.moveTo(ax - tx, ay - ty); c.lineTo(ax + tx, ay + ty); c.lineTo(ax + tx + ox, ay + ty + oy); c.lineTo(ax - tx + ox, ay - ty + oy); c.closePath(); c.clip();
      }
      function pieces(c, k, t) {
        const l = cut.l, apart = ease.out(part(k, T_APART, T_FLY)), fly = ease.inOut(part(k, T_FLY, T_LAND)), eat = ease.in(part(k, T_EAT, T_END)), n = cut.parts.length;
        const angle = Math.atan2(l.nx, -l.ny);
        cut.parts.forEach((q, qi) => {
          const g = q.th.g, pz = q.pose;
          q.pieces.forEach((pc) => {
            if (pc.area < 0.004) return;
            const gap = 13 * apart * pc.side, x0 = pc.m[0] + l.nx * gap, y0 = pc.m[1] + l.ny * gap;
            const flat = g.hiss ? 1 - 0.45 * part(k, 0.25, 1.2) : 1;
            const s = lerp(1, HALF, fly) * (n > 1 ? lerp(1, 1.25, fly) : 1), px = pc.left ? PAN.l : PAN.r, pan = PAN.y - 8 + (pc.left ? -1 : 1) * tilt * 17;
            let x = lerp(x0, px + (n > 1 ? (qi ? 26 : -26) : pc.left && task.want !== 0.5 ? 14 : 0), fly), y = lerp(y0, pan - pc.low * s * flat, fly) - Math.sin(fly * Math.PI) * 34;
            let size = s;
            if (eat > 0) { x = lerp(x, pc.left ? 34 : 326, eat); y = lerp(y, 372, eat); size = s * (1 - eat); }
            if (size < 0.03) return;
            const tip = pc.side * 0.05 * apart * (1 - fly);
            const put = () => { c.translate(x, y); c.rotate(tip); c.scale(size, size * flat); c.translate(-pc.m[0], -pc.m[1]); };
            if (fly < 0.5) { c.save(); c.translate(9, 11); put(); halfplane(c, l, pc.side); shadow(c, g, pz.x, pz.y, pz.rot, pz.k); c.restore(); }
            c.save(); put();
            c.save(); halfplane(c, l, pc.side); sprite(c, g, pz.x, pz.y, pz.rot, pz.k); c.restore();
            if (g.face && pc.a1 > pc.a0) {
              const L = (pc.a1 - pc.a0) / 2, m = (pc.a0 + pc.a1) / 2;
              c.translate(l.nx * l.d - l.ny * m, l.ny * l.d + l.nx * m); c.rotate(angle);
              face(c, g, L, Math.min(30, L * 0.3) * apart);
            }
            c.restore();
          });
          // where the knife should have gone
          if (q.ideal !== null && k > T_APART && k < T_FLY + 0.24) {
            const r = 128 * pz.k, mx = pz.x * -l.ny + pz.y * l.nx, at = (u) => [l.nx * q.ideal - l.ny * (mx + u), l.ny * q.ideal + l.nx * (mx + u)];
            c.globalAlpha = 1 - part(k, T_FLY + 0.1, T_FLY + 0.24);
            line(c, 7, C.ink, (p) => { p.moveTo.apply(p, at(-r)); p.lineTo.apply(p, at(r)); });
            c.setLineDash([11, 9]); line(c, 4, C.yellow, (p) => { p.moveTo.apply(p, at(-r)); p.lineTo.apply(p, at(r)); }); c.setLineDash([]);
            c.globalAlpha = 1;
          }
        });
      }
      function percent(c, k) {
        const f = ease.out(part(k, T_LAND, T_LAND + 0.3)), a = cut.left * 100, good = art.quality(cut.q);
        const col = cut.q >= 0.3 && cut.q < 0.82 ? good : cut.q >= 0.82 ? C.leaf : C.pink;
        tagPercent(c, PAN.l, fmt.pct(lerp(50, a, f)), col); tagPercent(c, PAN.r, fmt.pct(lerp(50, 100 - a, f)), col);
      }

      function knife(c) {
        const l = Math.hypot(to.x - from.x, to.y - from.y);
        art.disc(c, from.x, from.y, 6, C.ink); art.disc(c, from.x, from.y, 3.6, C.paper);
        if (l < 14) return;
        const ux = (to.x - from.x) / l, uy = (to.y - from.y) / l;
        c.save(); c.globalAlpha = part(l, 14, 34);
        // the whole line that will be cut, thin
        c.setLineDash([7, 8]);
        line(c, 5, C.ink, (p) => { p.moveTo(from.x - ux * 420, from.y - uy * 420); p.lineTo(to.x + ux * 420, to.y + uy * 420); });
        line(c, 2.6, C.paper, (p) => { p.moveTo(from.x - ux * 420, from.y - uy * 420); p.lineTo(to.x + ux * 420, to.y + uy * 420); });
        c.setLineDash([]); c.restore();
        stroke(c, from, to, 9, C.ink); stroke(c, from, { x: to.x - ux * 3, y: to.y - uy * 3 }, 6, C.paper);
      }

      /* the troubles of level 4 */
      function paper(c, k, cover) {
        if (phase === 'aim' && cover > 0) {
          const f = ease.out(cover);
          c.save(); c.translate(MID.x, MID.y - (1 - f) * 330); c.rotate((1 - f) * 0.5 - 0.04 * task.side); newspaper(c); c.restore();
        } else if (phase === 'cut' && k < 0.6) {
          const f = ease.out(part(k, 0.02, 0.6));
          [1, -1].forEach((s) => {
            c.save(); c.translate(cut.l.nx * s * f * 260, cut.l.ny * s * f * 260 - f * 30); c.globalAlpha = 1 - part(k, 0.35, 0.6);
            halfplane(c, cut.l, s); c.translate(MID.x, MID.y); c.rotate(-0.04 * task.side); newspaper(c); c.restore();
          });
        }
      }
      function dark(c, v, k, cover, focus) {
        const s = k - 1.15, glimpse = s > 1.6 && s < 1.68 || s > 1.78 && s < 1.9 || s > 3.5 && s < 3.6;       // the bulb tries again
        if (glimpse) return;
        c.globalAlpha = Math.min(1, cover * 1.4); c.fillStyle = '#1b0a16'; c.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0); c.globalAlpha = 1;
        [34, 326].forEach((x) => [-13, 13].forEach((e) => {
          const lx = clamp((focus.x - x) / 130, -1, 1);
          art.oval(c, x + e + lx * 5, 346, 8, Math.abs(Math.sin(k * 1.7 + x)) > 0.04 ? 9.5 : 1, C.paper); art.disc(c, x + e + lx * 8.4, 346 + clamp((focus.y - 345) / 200, -1, 0.6) * 4, 4, C.ink);
        }));
      }
      function sitting(c, k, t, cover) {
        const x = MID.x + 30 * task.side;
        if (phase === 'aim' && k > 0.95) {
          const f = part(k, 0.95, 1.3), y = lerp(520, 282, ease.out(f)) - Math.sin(f * Math.PI) * 60;
          art.cat(c, x, y, 172, { t: t, look: to ? clamp((to.x - x) / 90, -1, 1) : Math.sin(t * 0.8) * 0.6, mood: from ? 'shock' : 'calm' });
        } else if (phase === 'cut' && k < 0.75) {
          const f = part(k, 0, 0.75);                         // off she goes, all nine lives left
          art.cat(c, x + task.side * f * 250, 282 - Math.sin(f * 2.6) * 200 + f * 260, 172, { t: t, look: task.side, mood: 'shock' });
        }
      }
    }
  });
})();

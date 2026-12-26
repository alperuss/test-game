/* Rules of the house. Pure: no drawing, no clock. The game, the hints and the tools all read this one file. */
const Rules = (function () {
  'use strict';
  const N = 1, S = 2, M = 4, W = 8;                  // noise (down), smell (up), music (sideways), water (one floor down)
  // sends: always; hates / needs: what must not / must reach the flat; turns: [what arrives, what goes out]; stops: ends here
  const WHO = {
    k: { sends: N, hates: S }, f: { sends: S, hates: W }, m: { sends: M, hates: N }, w: { sends: W },
    s: { hates: N | M }, l: { hates: S | W }, c: { needs: S, hates: W }, o: { needs: W }, g: { needs: N },
    d: { needs: M, turns: [M, N] }, p: { turns: [N, M] }, h: { stops: N, hates: W },
    x: { turns: [S, N] }, e: { needs: M, hates: N }
  };
  /** Level text -> board. rows: '.' flat, '#' no flat, a letter: a flat with a tenant who never moves out.
      slabs / walls: [row, column] of the flat above the thick floor / left of the thick wall.
      lift / shaft: column left of the lift / of the air shaft. spare: so many may stay on the pavement. */
  function board(level) {
    const R = level.rows.length, C = level.rows[0].length, n = R * C;
    const b = { R, C, n, open: [], fixed: [], slab: [], wall: [], cells: [], shaft: level.shaft === undefined ? -1 : level.shaft, spare: level.spare || 0 };
    for (let i = 0; i < n; i++) {
      const ch = level.rows[Math.floor(i / C)][i % C];
      b.open[i] = ch !== '#'; b.fixed[i] = WHO[ch] ? ch : ''; b.slab[i] = b.wall[i] = false;
      if (b.open[i]) b.cells.push(i);
    }
    (level.slabs || []).forEach((p) => { b.slab[p[0] * C + p[1]] = true; });
    (level.walls || []).forEach((p) => { b.wall[p[0] * C + p[1]] = true; });
    [level.lift, level.shaft].forEach((c) => { if (c !== undefined) for (let r = 0; r < R; r++) b.wall[r * C + c] = true; });
    return b;
  }
  /** Is flat i beside the air shaft? */
  const beside = (b, i) => b.shaft >= 0 && (i % b.C === b.shaft || i % b.C === b.shaft + 1);
  /** Where one thing goes from flat i. see(j, steps, byShaft) once for every flat it reaches. at: letter per flat ('' empty).
      What leaves a flat beside the shaft also comes out beside it on every floor further on; floors and carpets do not stop that. */
  function spread(b, at, i, what, see) {
    const C = b.C, down = what === N;
    if (down || what === S) {
      const step = down ? C : -C, met = [];
      for (let j = i, k = 0; ;) {
        const to = j + step;
        if (to < 0 || to >= b.n || !b.open[to] || (down ? at[j] === 'h' || b.slab[j] : b.slab[to])) break;
        j = to; met[j] = true; see(j, ++k, false);
      }
      if (beside(b, i)) {
        for (let r = Math.floor(i / C) + (down ? 1 : -1), k = 1; r >= 0 && r < b.R; r += down ? 1 : -1, k++) {
          for (let c = b.shaft; c <= b.shaft + 1; c++) if (b.open[r * C + c] && !met[r * C + c]) see(r * C + c, k, true);
        }
      }
    } else if (what === W) {
      if (!b.slab[i] && i + C < b.n && b.open[i + C]) see(i + C, 1, false);
    } else {
      for (let j = i, k = 0; j % C < C - 1 && !b.wall[j] && b.open[j + 1];) { j++; see(j, ++k, false); }
      for (let j = i, k = 0; j % C > 0 && !b.wall[j - 1] && b.open[j - 1];) { j--; see(j, ++k, false); }
    }
  }
  /** Lets everything travel. Returns got[i] (bits that reach flat i) and, if asked, the waves in order.
      A wave: { from, what, t, path: [[flat, steps, byShaft], ...] }. */
  function run(b, at, waves) {
    const got = new Array(b.n).fill(0), sent = new Array(b.n).fill(0), todo = [];
    const send = (i, what, t) => { if (!(sent[i] & what)) { sent[i] |= what; todo.push([i, what, t]); } };
    for (let i = 0; i < b.n; i++) { const w = at[i] && WHO[at[i]]; if (w && w.sends) send(i, w.sends, 0); }
    while (todo.length) {
      if (waves) todo.sort((x, y) => x[2] - y[2]);
      const [i, what, t] = todo.shift(), path = [];
      spread(b, at, i, what, (j, k, byShaft) => {
        path.push([j, k, byShaft]); got[j] |= what;
        const w = at[j] && WHO[at[j]];
        if (w && w.turns && w.turns[0] === what) send(j, w.turns[1], t + k + 1);
      });
      if (waves) waves.push({ from: i, what, t, path });
    }
    return got;
  }
  /** 0 content, 1 something is missing, 2 something disturbs. */
  function mood(letter, got) { const w = WHO[letter]; return (w.hates & got) ? 2 : (w.needs && (w.needs & got) !== w.needs) ? 1 : 0; }
  /** total: all tenants of the house, old ones included. With spare rooms missing, so many of them may still stand outside. */
  function solved(b, at, total) {
    let n = 0;
    const got = run(b, at);
    for (let i = 0; i < b.n; i++) if (at[i]) { n++; if (mood(at[i], got[i])) return false; }
    return n <= total && n >= total - b.spare;
  }
  return { N, S, M, W, WHO, board, beside, spread, run, mood, solved };
})();

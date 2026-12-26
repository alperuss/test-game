/* The night watchman's head: finds every way to fill a house, thinks like a person (who can live where, and why not),
   and says one short true sentence about the next step. Pure: no drawing, no clock. Needs rules.js. */
const Hint = (function () {
  'use strict';
  const N = Rules.N, S = Rules.S, M = Rules.M, W = Rules.W, KINDS = [''].concat(Object.keys(Rules.WHO)), K = KINDS.length;
  const code = (t) => KINDS.indexOf(t);

  /* ---------- the habits of all kinds as numbers; off(letter, habit) lets the tools switch one off ---------------- */
  function habits(who) {
    const T = { sendN: [], sendS: [], sendM: [], sendW: [], hate: [], need: [], stop: [], mToN: [], sToN: [], nToM: [] };
    KINDS.forEach((t, i) => {
      const w = (t && who[t]) || {}, s = w.sends || 0, u = w.turns || [0, 0];
      T.sendN[i] = !!(s & N); T.sendS[i] = !!(s & S); T.sendM[i] = !!(s & M); T.sendW[i] = !!(s & W);
      T.hate[i] = w.hates || 0; T.need[i] = w.needs || 0; T.stop[i] = !!w.stops;
      T.mToN[i] = u[0] === M && u[1] === N; T.sToN[i] = u[0] === S && u[1] === N; T.nToM[i] = u[0] === N && u[1] === M;
    });
    return T;
  }
  const HABITS = habits(Rules.WHO);
  /** The shape of a house as lists of flats, so that the search does not have to think about floors and shafts. */
  function shape(b) {
    const G = { up: [], smellTo: [], row: [], left: [], shaftUp: [] };
    for (let i = 0; i < b.n; i++) {
      const u = i - b.C;
      G.up[i] = u >= 0 && b.open[u] && !b.slab[u] ? u : -1;
      G.left[i] = i % b.C > 0 && b.open[i - 1] && !b.wall[i - 1] ? i - 1 : -1;
      G.smellTo[i] = []; G.shaftUp[i] = [];
      if (b.open[i]) Rules.spread(b, [], i, S, (j) => G.smellTo[i].push(j));
      if (b.open[i] && Rules.beside(b, i)) for (let r = 0; r < Math.floor(i / b.C); r++) for (let c = b.shaft; c <= b.shaft + 1; c++) if (b.open[r * b.C + c]) G.shaftUp[i].push(r * b.C + c);
    }
    G.smellFrom = G.smellTo.map((x, i) => b.cells.filter((j) => G.smellTo[j].includes(i)));
    return G;
  }

  /* ---------- all ways to make everybody content ------------------------------------------------------------------- */
  /** Goes through the house from the roof down: noise, music and water are then known floor by floor. Only smell comes from
      below, so a dog is tried barking and silent and the truth is checked at the end. see(codes) may return false to stop. */
  function search(level, see, traits) {
    const b = Rules.board(level), G = shape(b), T = traits || HABITS, cells = b.cells, n = cells.length;
    const a = new Int8Array(b.n), left = new Int8Array(K), noise = new Uint8Array(b.n), loud = new Uint8Array(b.n), music = new Uint8Array(b.n), bark = new Int8Array(b.n);
    let free = 0, go = true;
    cells.forEach((i) => { if (!b.fixed[i]) free++; });
    for (const t of level.who) left[code(t)]++;
    if (level.who.length - b.spare > free) return;                                          // too many people
    left[0] = Math.max(0, free - level.who.length + b.spare);
    const ban = level.ban ? [level.ban[0], code(level.ban[1])] : [-1, -1];                          // this flat, but not for him
    const rowOf = cells.map((i) => Math.floor(i / b.C));
    const smells = (i) => { for (const j of G.smellFrom[i]) if (T.sendS[a[j]]) return true; return false; };
    function floorDone(from, to) {                   // music on one floor, then who gets loud by it
      for (let k = from; k < to; k++) {
        const i = cells[k], t = a[i];
        let m = 0;
        for (let j = i; (j = G.left[j]) >= 0 && !m;) if (T.sendM[a[j]] || (T.nToM[a[j]] && noise[j])) m = 1;
        for (let j = i + 1; !m && j % b.C && G.left[j] === j - 1; j++) if (T.sendM[a[j]] || (T.nToM[a[j]] && noise[j])) m = 1;
        if (m ? T.hate[t] & M : T.need[t] & M) return false;
        music[i] = m; loud[i] = T.sendN[t] || (T.mToN[t] && m) || (T.sToN[t] && bark[i] === 1) ? 1 : 0;
      }
      return true;
    }
    function put(k, floorAt) {
      if (k === n || rowOf[k] !== rowOf[floorAt]) {
        if (!floorDone(floorAt, k)) return;
        if (k === n) {
          for (const i of cells) if ((T.need[a[i]] & S && !smells(i)) || (T.sToN[a[i]] && (bark[i] === 1) !== smells(i))) return;
          if (see(a, b) === false) go = false;
          return;
        }
        floorAt = k;
      }
      const i = cells[k], u = G.up[i];
      let loudHere = u >= 0 && !T.stop[a[u]] && (noise[u] || loud[u]) ? 1 : 0;
      for (let q = 0; !loudHere && q < G.shaftUp[i].length; q++) if (loud[G.shaftUp[i][q]]) loudHere = 1;
      const wet = u >= 0 && T.sendW[a[u]], got = (loudHere ? N : 0) | (wet ? W : 0);
      noise[i] = loudHere;
      const lo = b.fixed[i] ? code(b.fixed[i]) : 0, hi = b.fixed[i] ? lo : K - 1;
      for (let t = lo; t <= hi && go; t++) {
        if ((lo !== hi && !left[t]) || (i === ban[0] && t === ban[1])) continue;
        if (T.hate[t] & got || T.need[t] & (N | W) & ~got || (T.need[t] & S && !G.smellFrom[i].length)) continue;
        if (T.sendS[t]) { let bad = false; for (const j of G.smellTo[i]) if (T.hate[a[j]] & S || (T.sToN[a[j]] && bark[j] === 2)) { bad = true; break; } if (bad) continue; }
        a[i] = t; if (lo !== hi) left[t]--;
        if (T.sToN[t]) { bark[i] = 2; put(k + 1, floorAt); if (go && G.smellFrom[i].length) { bark[i] = 1; put(k + 1, floorAt); } bark[i] = 0; }
        else put(k + 1, floorAt);
        a[i] = 0; if (lo !== hi) left[t]++;
      }
    }
    put(0, 0);
  }
  const spell = (a) => Array.from(a, (t) => KINDS[t] || '.').join('');
  /** Letters per flat, row by row, '.' for empty: every way that makes everybody content, at most max of them. */
  function solutions(level, max, traits) {
    const list = [];
    search(level, (a) => { list.push(spell(a)); return !(max && list.length >= max); }, traits);
    return list;
  }

  /* ---------- thinking like a person: which tenants are still possible in which flat ------------------------------- */
  const mask = (list) => list.reduce((m, yes, i) => (yes && i ? m | (1 << i) : m), 0), one = (d) => d && !(d & (d - 1));
  const bitOf = (t) => 1 << code(t);
  /** Everything about one house that does not change while thinking. */
  function mind(level, traits) {
    const b = Rules.board(level), T = traits || HABITS, G = shape(b), free = b.cells.filter((i) => !b.fixed[i]), count = new Array(K).fill(0), Q = {};
    ['sendN', 'sendS', 'sendM', 'sendW', 'stop', 'mToN', 'sToN', 'nToM'].forEach((h) => { Q[h] = mask(T[h]); });
    Q.hate = {}; Q.need = {}; [N, S, M, W].forEach((x) => { Q.hate[x] = mask(T.hate.map((h) => h & x)); Q.need[x] = mask(T.need.map((h) => h & x)); });
    for (const t of level.who) count[code(t)]++;
    b.cells.forEach((i) => { if (b.fixed[i]) count[code(b.fixed[i])]++; });
    const spareRooms = free.length - level.who.length, X = { b, G, Q, T, free, count, spare: b.spare, minEmpty: Math.max(0, spareRooms), maxEmpty: Math.max(0, spareRooms + b.spare) };
    X.sideways = b.cells.reduce((all, i) => { const l = []; for (let j = i; (j = G.left[j]) >= 0;) l.push(j); for (let j = i + 1; j % b.C && G.left[j] === j - 1; j++) l.push(j); all[i] = l; return all; }, []);
    return X;
  }
  function begin(X, at) {
    let any = X.maxEmpty ? 1 : 0;
    X.count.forEach((n, t) => { if (t && n) any |= 1 << t; });
    const dom = new Array(X.b.n).fill(0);
    X.b.cells.forEach((i) => { dom[i] = X.b.fixed[i] ? bitOf(X.b.fixed[i]) : at && at[i] ? bitOf(at[i]) : any; });
    return dom;
  }
  /** What surely arrives in every flat, and what may arrive at best, as long as so much is open. */
  function arrivals(X, dom) {
    const { b, G, Q } = X, n = b.n, sure = new Uint8Array(n), may = new Uint8Array(n), outN = new Uint8Array(n), outM = new Uint8Array(n);   // out: 1 may, 3 surely
    const all = (d, m) => d && !(d & ~m);
    for (const i of b.cells) {
      for (const j of G.smellFrom[i]) { if (dom[j] & Q.sendS) may[i] |= S; if (all(dom[j], Q.sendS)) sure[i] |= S; }
      const u = G.up[i]; if (u >= 0) { if (dom[u] & Q.sendW) may[i] |= W; if (all(dom[u], Q.sendW)) sure[i] |= W; }
    }
    for (let more = true; more;) {
      more = false;
      for (const i of b.cells) {
        const u = G.up[i], d = dom[i]; let s = 0, m = 0;
        if (u >= 0) {
          if (outN[u] || (may[u] & N && dom[u] & ~Q.stop)) m |= N;
          if (outN[u] === 3 || (sure[u] & N && !(dom[u] & Q.stop))) s |= N;
        }
        for (const j of G.shaftUp[i]) { if (outN[j]) m |= N; if (outN[j] === 3) s |= N; }
        for (const j of X.sideways[i]) { if (outM[j]) m |= M; if (outM[j] === 3) s |= M; }
        if (s & ~sure[i] || m & ~may[i]) { sure[i] |= s; may[i] |= m; more = true; }
        const nn = (all(d, Q.sendN | (sure[i] & M ? Q.mToN : 0) | (sure[i] & S ? Q.sToN : 0)) ? 3 : 0) | (d & (Q.sendN | (may[i] & M ? Q.mToN : 0) | (may[i] & S ? Q.sToN : 0)) ? 1 : 0);
        const mm = (all(d, Q.sendM | (sure[i] & N ? Q.nToM : 0)) ? 3 : 0) | (d & (Q.sendM | (may[i] & N ? Q.nToM : 0)) ? 1 : 0);
        if (nn !== outN[i] || mm !== outM[i]) { outN[i] = nn; outM[i] = mm; more = true; }
      }
    }
    return { sure, may };
  }
  /** One look around: strikes out who gets what he hates or cannot get what he needs. Returns a contradiction or null. */
  function look(X, dom, log) {
    const { b, Q } = X, f = arrivals(X, dom); let changed = false;
    for (const i of b.cells) {
      const was = dom[i]; let d = was;
      for (const x of [N, S, M, W]) {
        if (f.sure[i] & x) d &= ~Q.hate[x];
        if (!(f.may[i] & x)) d &= ~Q.need[x];
      }
      if (d === was) continue;
      if (log) for (let t = 1; t < K; t++) if ((was & ~d) >> t & 1) { const h = X.T.hate[t] & f.sure[i], w = X.T.need[t] & ~f.may[i]; log.push({ cell: i, t: KINDS[t], how: h ? 'gets' : 'lacks', what: h ? h & -h : w & -w }); }
      dom[i] = d; changed = true;
      if (!d) { const t = 31 - Math.clz32(was), h = X.T.hate[t] & f.sure[i], w = X.T.need[t] & ~f.may[i]; return { fail: { cell: i, t: KINDS[t], how: h ? 'gets' : 'lacks', what: h ? h & -h : w & -w, open: !one(was) } }; }
    }
    return { fail: null, changed };
  }
  /** Counting: somebody with one flat left has to go there; whoever is housed already is struck out elsewhere. */
  function count(X, dom) {
    const { b, spare } = X; let changed = false, missing = 0; const can = new Array(K).fill(0), has = new Array(K).fill(0);
    for (const i of b.cells) { const d = dom[i]; for (let t = 0; t < K; t++) if (d >> t & 1) can[t]++; if (one(d)) has[31 - Math.clz32(d)]++; }
    for (let t = 1; t < K; t++) {
      if (has[t] > X.count[t]) return { fail: { how: 'many', t: KINDS[t] } };
      if (can[t] < X.count[t]) { missing += X.count[t] - can[t]; if (missing > spare) return { fail: { how: 'homeless', t: KINDS[t] } }; }
    }
    if (can[0] < X.minEmpty || has[0] > X.maxEmpty) return { fail: { how: 'empty' } };
    for (let t = 0; t < K; t++) {
      const most = t ? X.count[t] : X.maxEmpty, all = t ? X.count[t] && can[t] <= X.count[t] && missing + 1 > spare : X.minEmpty && can[0] === X.minEmpty;
      if (!most && !can[t]) continue;
      for (const i of b.cells) {
        if (one(dom[i]) || !(dom[i] >> t & 1)) continue;
        if (all) { dom[i] = 1 << t; changed = true; } else if (has[t] === most) { dom[i] &= ~(1 << t); changed = true; }
      }
    }
    return { fail: null, changed };
  }
  /** Goes on until nothing new follows. steps: how many looks it took. */
  function follow(X, dom, log) {
    for (let steps = 1; ; steps++) {
      const a = look(X, dom, log); if (a.fail) return { fail: a.fail, steps };
      const c = count(X, dom); if (c.fail) return { fail: c.fail, steps };
      if (!a.changed && !c.changed) return { fail: null, steps };
    }
  }

  /* ---------- drags ------------------------------------------------------------------------------------------------ */
  /** Fewest drags from one state to another (letters per flat, anything else is empty). Whoever is in neither stands outside.
      A drag into a full flat swaps the two, so every drag brings at least one to his place. waiting: letters outside at the start. */
  function drags(from, to, waiting) {
    const who = (t) => (Rules.WHO[t] ? t : ''), a = Array.from(from, who), z = Array.from(to, who), out = {}; let best = 99;
    for (const t of waiting) out[t] = (out[t] || 0) + 1;
    (function go(n) {
      if (n >= best) return;
      const i = z.findIndex((t, k) => t && a[k] !== t);
      if (i < 0) { best = Math.min(best, n + a.filter((t, k) => t && !z[k]).length); return; }
      const t = z[i], was = a[i];
      for (let j = 0; j < a.length; j++) if (a[j] === t && z[j] !== t) { a[i] = t; a[j] = was; go(n + 1); a[j] = t; a[i] = was; }
      if (out[t] > 0) { out[t]--; if (was) out[was] = (out[was] || 0) + 1; a[i] = t; go(n + 1); a[i] = was; if (was) out[was]--; out[t]++; }
    })(0);
    return best;
  }
  const without = (who, used) => { let w = who; for (const t of used) if (t) w = w.replace(t, ''); return w; };
  /** The fewest drags that make everybody content; 0 if there is no way. */
  function par(level) {
    if (!level.start && !level.spare) return level.who.length;
    const b = Rules.board(level), start = level.start || '', at = Array.from({ length: b.n }, (x, i) => b.fixed[i] || (Rules.WHO[start[i]] ? start[i] : ''));
    const outside = without(level.who, at.filter((t, i) => t && !b.fixed[i])), list = solutions(level, 400);
    return list.length ? Math.min(...list.map((s) => drags(at, s, outside))) : 0;
  }

  /* ---------- what the watchman says --------------------------------------------------------------------------------
     name(letter, how) gives a name with its ending: 'i' whom, 'e' to whom, 'in' whose, 'de' where. */
  const THING = { k: 'top sesi', d: 'ayak sesi', x: 'havlaması', f: 'balık kokusu', m: 'sazı', p: 'şarkısı', w: 'suyu' };
  const ARRIVES = { [N]: 'iniyor', [S]: 'çıkıyor', [M]: 'geliyor', [W]: 'damlıyor' };
  const NEVER = { [N]: 'Bu daireye hiç gürültü gelmez.', [S]: 'Bu daireye hiç koku gelmez.', [M]: 'Bu daireye hiç müzik gelmez.', [W]: 'Bu daireye hiç su gelmez.' };
  const WISH = { [N]: 'gürültü', [S]: 'balık kokusu', [M]: 'müzik', [W]: 'su' };
  const CANNOT = { [N]: ' gürültüye dayanamaz. ', [S]: ' kokuya dayanamaz. ', [M]: ' müzikle uyuyamaz. ', [W]: ' ıslanmak istemez. ' };
  const ONLY_HERE = { [N]: 'burası sessiz.', [S]: 'burası kokusuz.', [M]: 'burada müzik yok.', [W]: 'burası kuru.' };
  const ONLY_THERE = { [N]: 'buralar sessiz.', [S]: 'buralar kokusuz.', [M]: 'buralarda müzik yok.', [W]: 'buralar kuru.' };
  const TROUBLE = { ['gets' + N]: 'gürültü duyar', ['gets' + S]: 'koku alır', ['gets' + M]: 'müzik duyar', ['gets' + W]: 'ıslanır', ['lacks' + N]: 'gürültüsüz kalır', ['lacks' + S]: 'kokusuz kalır', ['lacks' + M]: 'müziksiz kalır', ['lacks' + W]: 'susuz kalır', harm: 'birini kızdırır', rob: 'birini üzer' };
  const MAKES = { k: 'top sesi aşağı iner.', d: 'oyunu alt katları sallar.', x: 'havlaması aşağı iner.', f: 'balık kokusu yukarı çıkar.', m: 'sazı bütün kata yayılır.', p: 'şarkısı bütün kata yayılır.', w: 'suyu alt kata damlar.' };
  const COMES_HERE = { [N]: 'Buraya gürültü iniyor. ', [S]: 'Buraya balık kokusu çıkıyor. ', [M]: 'Bu katta müzik var. ', [W]: 'Buraya su damlıyor. ' };
  const MANY = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], ALL_OF = ['', '', 'ikisi de', 'üçü de', 'dördü de', 'beşi de', 'altısı da', 'yedisi de', 'sekizi de', 'dokuzu da'];
  const cap = (s) => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1), living = (t) => (Rules.WHO[t] ? t : '');
  /** "ya bu", "ya bu ya şu", one word alone without "ya". */
  const either = (list) => (list.length === 1 ? list[0] : list.map((x) => 'ya ' + x).join(' '));
  /** Which of several ways to say it: always the same for the same state, different from state to state.
      '~' marks the short way, for when long names would make the others too long for a small phone. */
  function vary(at, list) {
    const fits = list.filter((s) => s.length <= 63 && s[0] !== '~'), l = fits.length ? fits : [list.slice().sort((x, y) => x.length - y.length)[0].replace('~', '')];
    return l[at.reduce((h, t, i) => (h * 7 + (t ? code(t) + i : 1)) % 9973, 5) % l.length];
  }

  /** The same house with some tenants nailed down; everybody else waits. ban: [flat, letter] that is not allowed. */
  function nailed(level, b, keep, ban) {
    const rows = []; let used = '';
    for (let r = 0; r < b.R; r++) { let s = ''; for (let c = 0; c < b.C; c++) { const i = r * b.C + c; s += b.open[i] ? b.fixed[i] || keep[i] || '.' : '#'; if (!b.fixed[i] && keep[i]) used += keep[i]; } rows.push(s); }
    return Object.assign({}, level, { rows, who: without(level.who, used), start: undefined, ban });
  }
  /** The solution for which the fewest tenants have to move again, and who that is. */
  function nearest(level, b, at) {
    const housed = b.cells.filter((i) => !b.fixed[i] && at[i]), few = solutions(level, 2);
    if (few.length === 1) return { sol: few[0], wrong: housed.filter((i) => few[0][i] !== at[i]), only: true };
    const outside = without(level.who, housed.map((i) => at[i]));
    for (let k = 0; k <= housed.length; k++) {
      let best = null;
      (function pick(from, off) {
        if (off.length === k) {
          solutions(nailed(level, b, at.map((t, i) => (off.includes(i) ? '' : t))), 12).forEach((sol) => { const d = drags(at, sol, outside); if (!best || d < best.d) best = { sol, wrong: off.slice(), d }; });
          return;
        }
        for (let q = from; q < housed.length; q++) pick(q + 1, off.concat(housed[q]));
      })(0, []);
      if (best) return best;
    }
    return null;
  }
  /** Where does the thing that reaches flat j come from? */
  function sources(b, at, j, what) {
    const waves = [], out = []; Rules.run(b, at, waves);
    waves.forEach((w) => { if (w.what === what) w.path.forEach((p) => { if (p[0] === j) out.push({ from: w.from, shaft: !!p[2] }); }); });
    return out;
  }
  function reaches(b, at, from, what, to) { let hit = false; Rules.spread(b, at, from, what, (j) => { if (j === to) hit = true; }); return hit; }

  let last = null;                                                          // the second tap asks for the same state again
  /** The next step from here, see API: { text, cells, who, place, wrong }, or null when nothing is left to do. */
  function next(b, level, state, name) {
    const at = b.open.map((x, i) => b.fixed[i] || living(state[i])), key = JSON.stringify([level.rows, level.who, level.lift, level.shaft, level.slabs, level.walls, level.spare, at]);
    if (last && last.key === key && last.name === name) return last.hint;
    const total = level.who.length + b.cells.filter((i) => b.fixed[i]).length, goal = Rules.solved(b, at, total) ? null : nearest(level, b, at);
    const found = !goal ? [] : goal.wrong.length ? moveOut(b, level, at, name, goal) : moveIn(b, level, at, name, goal);
    found.sort((x, y) => x.cost - y.cost || x.place - y.place);
    last = { key, name, hint: found[0] || null }; return last.hint;
  }

  /* ---- somebody sits in the wrong flat: who, and why he cannot stay ---- */
  function moveOut(b, level, at, name, goal) {
    const { sol, wrong } = goal, got = Rules.run(b, at), X = mind(level), right = at.map((t, i) => (wrong.includes(i) ? '' : t)), found = [];
    wrong.forEach((i) => {
      const t = at[i], w = Rules.WHO[t], n = name(t);
      // his place in the solution, best if whoever lives there now belongs here
      const rate = (j) => (!at[j] ? 1 : living(sol[i]) === at[j] ? 2 : 0), place = b.cells.filter((j) => sol[j] === t && at[j] !== t).sort((x, y) => rate(y) - rate(x))[0];
      const bonus = place !== undefined && at[place] && rate(place) === 2 ? -0.4 : 0;
      const add = (cost, texts, cells, why) => found.push({ cost: cost + bonus, text: vary(at, texts), cells: [i].concat(cells.filter((c) => c !== i)), who: t, place: place === undefined ? -1 : place, wrong: i, why });
      const pair = (x, from, to, shaft) => name(at[from], 'in') + ' ' + THING[at[from]] + (shaft ? ' aydınlıktan ' : ' ') + name(at[to], 'e') + ' ' + (shaft ? 'geliyor' : ARRIVES[x]) + '.';
      [N, S, M, W].forEach((x) => {
        // he suffers from somebody, or somebody suffers from him
        if (w.hates & got[i] & x) sources(b, at, i, x).forEach((s) => add(right[s.from] ? 1 : 2.2, s.shaft ? [pair(x, s.from, i, true)] : [pair(x, s.from, i), n + ' burada rahat edemez. ' + name(at[s.from], 'in') + ' ' + THING[at[s.from]] + ' ' + ARRIVES[x] + '.'], [s.from], { say: 'hears', to: i, from: s.from, what: x }));
        b.cells.forEach((j) => { if (j !== i && at[j] && Rules.WHO[at[j]].hates & got[j] & x) sources(b, at, j, x).forEach((s) => { if (s.from === i) add(right[j] ? 1.4 : 2.4, ['~' + pair(x, i, j, s.shaft), pair(x, i, j, s.shaft) + ' Onu taşıyalım.', n + ' burada durmasın. ' + cap(THING[t]) + ' ' + name(at[j], 'e') + ' ' + (s.shaft ? 'geliyor' : ARRIVES[x]) + '.'], [j], { say: 'hears', to: j, from: i, what: x }); }); });
      });
      // what he needs can never come here, as long as the others who sit right stay
      const d = begin(X, right); d[i] = bitOf(t); const may = arrivals(X, d).may[i];
      [N, S, M, W].forEach((x) => { if (w.needs & x & ~may) add(2, [n + ' ' + WISH[x] + ' ister. ' + NEVER[x], name(t, 'e') + ' ' + WISH[x] + ' lazım. ' + NEVER[x]], [], { say: 'never', who: i, what: x }); });
      // thinking a little further: somebody else would pay for it
      const r = follow(X, d), q = r.fail, far = 2.5 + r.steps * 0.3;
      if (q && q.how === 'homeless') add(far, q.t === t ? [n + ' burada kalırsa öbür ' + name(t, 'e') + ' yer kalmaz.'] : [n + ' burada kalırsa ' + name(q.t, 'e') + ' yer kalmaz.', name(q.t, 'e') + ' yer lazım. ' + n + ' burada kalırsa bulamaz.'], [], { say: 'then', who: i });
      else if (q && !q.open && q.cell !== undefined) {
        if (q.cell === i) add(far, [n + ' burada rahat edemez. ' + cap(WISH[q.what]) + (q.how === 'gets' ? ' er geç gelir.' : ' gelmez.')], [], { say: 'then', who: i });
        else add(far, [n + ' burada kalırsa ' + (q.t === t ? 'öbür ' : '') + name(q.t, 'e') + ' ' + WISH[q.what] + (q.how === 'gets' ? ' gider.' : ' gelmez.')], [q.cell], { say: 'then', who: i });
      }
      // too far to explain in one sentence
      if (place === undefined) add(5, ['Birinin dışarıda kalması lazım. Bence ' + n + ' beklesin.', n + ' bu gece dışarıda kalsın. Ötekiler rahat eder.'], [], { say: 'then', who: i });
      else if (goal.only) add(living(sol[i]) ? 6 : 5.5, living(sol[i]) ? ['Bu daire ' + name(sol[i], 'e') + ' lazım. ' + n + ' başka yere geçsin.'] : ['Bu daire boş kalmalı. ' + n + ' başka yere geçsin.'], [], { say: 'then', who: i });
      else add(6, ['Bana sorarsan ' + n + ' burada durmasın.'], [], { say: 'better', who: i });
    });
    return found;
  }

  /* ---- everybody inside sits right: who comes next, and why there ---- */
  function moveIn(b, level, at, name, goal) {
    const sol = b.open.map((x, i) => living(goal.sol[i])), X = mind(level), base = begin(X, at), got = Rules.run(b, at), full = at.map((t, i) => t || sol[i]), found = [];
    const empty = b.cells.filter((i) => !at[i]), seats = empty.filter((i) => sol[i]), left = without(level.who, b.cells.filter((i) => !b.fixed[i]).map((i) => at[i])), kinds = [...new Set(left)];
    const add = (cost, texts, cells, place, why) => found.push({ cost, text: vary(at, texts), cells, who: sol[place], place, wrong: -1, why });

    const harmless = (t, n) => [name(t, 'in') + ' ' + MAKES[t] + ' Burada kimse kızmaz.', '~' + n + ' burada kimseyi kızdırmaz.'];

    // 1. somebody inside still waits for something: who could bring it?
    const missing = (j, x) => { const w = Rules.WHO[at[j]]; if (got[j] & x) return 0; if (w.needs & x) return 1; return w.turns && w.turns[0] === x && b.cells.some((q) => full[q] && Rules.WHO[full[q]].needs & w.turns[1] && sources(b, full, q, w.turns[1]).some((s) => s.from === j)) ? 2 : 0; };
    b.cells.forEach((j) => { if (at[j]) [N, S, M, W].forEach((x) => {
      const how = missing(j, x), s = how ? sources(b, full, j, x).filter((q) => !at[q.from])[0] : null; if (!s) return;
      const bring = kinds.filter((t) => Rules.WHO[t].sends & x || (Rules.WHO[t].turns && Rules.WHO[t].turns[1] === x)), cells = [j].concat(empty.filter((q) => q === s.from || (bring.length && reaches(b, at, q, x, j)))), n = name(at[j]);
      if (how === 2) add(1.4, [n + ({ [N]: ' susuyor. Gürültü duysa söyler.', [M]: ' duruyor. Müzik olsa oynar.', [S]: ' susuyor. Balık kokusu alsa havlar.' })[x]], cells, s.from, { say: 'wants', who: j, what: x, from: s.from });
      else add(1, [n + (s.shaft ? ({ [N]: ' gürültüsüz uyuyamaz. Aydınlıktan kim duyulur?', [S]: ' balık kokusu bekliyor. Aydınlıktan da gelir.' })[x] : ({ [N]: ' gürültüsüz uyuyamaz. Tepesine kim lazım?', [S]: ' balık kokusu bekliyor. Altına kim lazım?', [M]: (at[j] === 'e' ? ' müziksiz uyuyamaz.' : ' müziksiz duramaz.') + ' Bu katta kim çalabilir?', [W]: ' su bekliyor. Tepesine kim lazım?' })[x])], cells, s.from, { say: 'wants', who: j, what: x, from: s.from });
    }); });

    // 2. why can letter t not live in flat c? level 1: plain to see. level 2: it only shows when one thinks on.
    const memo = {}, verdict = (t, c) => {
      const k = t + c; if (memo[k] !== undefined) return memo[k];
      const d = base.slice(); d[c] = bitOf(t); const f = look(X, d.slice()).fail;
      if (f && !f.open) return (memo[k] = { level: 1, kind: f.cell === c ? f.how + f.what : f.how === 'gets' ? 'harm' : 'rob', end: ending(t, c, f) });
      const r = follow(X, d); return (memo[k] = r.fail ? { level: 2, steps: r.steps, end: ending(t, c, r.fail) } : null);
    };
    // what goes wrong in the end when t lives in flat c: { text, t, how, what }, or null when it takes more than one name to say it
    const ending = (t, c, f) => {
      if (f.how === 'homeless') return { text: (f.t === t ? 'öbür ' : '') + name(f.t, 'e') + ' yer kalmaz', t: f.t, how: 'room', what: 0 };
      if (f.open || f.cell === undefined || !f.t) return null;
      return { text: f.cell === c ? TROUBLE[f.how + f.what] : (f.t === t ? 'öbür ' : '') + name(f.t, 'e') + ' ' + WISH[f.what] + (f.how === 'gets' ? ' gider' : ' gelmez'), t: f.t, how: f.how, what: f.what };
    };
    // with several solutions only what holds in all of them may be said as a fact
    const surely = (c) => goal.only || !solutions(nailed(level, b, at, [c, sol[c]]), 1).length;
    seats.filter(surely).forEach((c) => {
      const t = sol[c], T = Rules.WHO[t], n = name(t), mine = seats.filter((q) => sol[q] === t), one1 = mine.length === 1, all = [...left].filter((q) => q === t).length === mine.length;
      const other = empty.filter((q) => !mine.includes(q)).map((q) => ({ q, v: verdict(t, q) })), plain = other.filter((o) => o.v && o.v.level === 1), rest = other.filter((o) => !o.v || o.v.level > 1), why = { say: 'only', who: t, places: mine };
      // what he needs is here already
      if (T.needs && (got[c] & T.needs) === T.needs && (!all || rest.length)) add(1.9, [COMES_HERE[T.needs] + n + ' tam bunu ister.', name(t, 'e') + ' ' + WISH[T.needs] + ' lazım. Burada var.'], [c], c, { say: 'fits', place: c });
      if (all && !rest.length) {
        const k = [...new Set(plain.map((o) => o.v.kind))], x = +k.join('').replace(/\D/g, ''), here = one1 ? 'burada' : 'buralarda';
        if (!other.length) add(1.6, one1 && left.length === 1 ? ['Geriye tek kişi, tek daire kaldı.', 'Tek kişi, tek kapı. ' + n + ' buyursun.'] : [one1 ? 'Tek daire kaldı. O da ' + name(t, 'e') + ' lazım.' : 'Geriye ' + MANY[mine.length] + ' daire kaldı, ' + ALL_OF[mine.length] + ' ' + n + ' için.'], mine, c, why);
        else if (k.length === 1 && k[0].startsWith('lacks')) add(1.1, [n + ' ' + WISH[x] + ' ister. ' + (one1 ? 'Yalnız buraya gelir.' : 'Yalnız buralara gelir.'), name(t, 'e') + ' ' + WISH[x] + ' lazım. ' + (one1 ? 'Başka yere gelmez.' : 'Yalnız buralara gelir.')], mine, c, why);
        else if (k.length === 1 && k[0].startsWith('gets')) add(1.2, [n + CANNOT[x] + 'Yalnız ' + (one1 ? ONLY_HERE : ONLY_THERE)[x]], mine, c, why);
        else if (k.length === 1 && k[0] === 'harm' && MAKES[t]) add(1.3, [name(t, 'in') + ' ' + MAKES[t] + ' Yalnız ' + here + ' kimse kızmaz.', '~' + n + ' yalnız ' + here + ' kimseyi kızdırmaz.'], mine, c, why);
        else if (k.length <= 3) add(1.4 + k.length * 0.3, [n + ' başka yere girerse ' + either(k.map((q) => TROUBLE[q])) + '.', '~' + n + ' başka yere girerse hep bir dert çıkar.'], mine, c, why);
        else add(2.6, [n + ' başka yere girerse hep bir dert çıkar.'], mine, c, why);
      } else if (all && rest.every((o) => o.v)) {
        // everywhere else somebody would suffer in the end
        const steps = Math.max(...rest.map((o) => o.v.steps)), cost = 2.3 + rest.length * 0.25 + steps * 0.2, ends = [...new Set(other.map((o) => (o.v.end ? o.v.end.text : '')))];
        if (!ends.includes('') && ends.length < 3) add(cost, [n + ' başka yere girerse ' + either(ends) + '.', '~' + n + ' başka yere girerse biri rahat edemez.'], mine, c, Object.assign({ ends: other.map((o) => Object.assign({ q: o.q }, o.v.end)) }, why));
        else if (MAKES[t]) add(cost, harmless(t, n), [c], c, { say: 'fits', place: c });
        else add(cost, [n + ' başka yere girerse biri rahat edemez.'], mine, c, why);
      } else if (all && one1 && rest.length < 3) add(3.4 + rest.length, [name(t, 'e') + ' ' + MANY[rest.length + 1] + ' daire kalıyor. Yalnız birinde herkes rahat eder.', '~' + name(t, 'e') + ' ' + MANY[rest.length + 1] + ' daire kalıyor. Biri doğru.'], [c].concat(rest.map((o) => o.q)).sort((x, y) => x - y), c, { say: 'oneOf', who: t, place: c });
      // the flat asks: who can live here?
      const rivals = kinds.filter((q) => q !== t).map((q) => ({ q, v: verdict(q, c) })), k = [...new Set(rivals.map((o) => (o.v && o.v.level === 1 ? o.v.kind : 'free')))];
      if (rivals.length && !k.includes('free') && !X.maxEmpty) {
        const x = k.length === 1 && k[0].startsWith('gets') ? +k[0].slice(4) : 0, them = rivals.length > 1 ? 'Ötekiler ' : name(rivals[0].q) + ' ', anger = k.filter((q) => q === 'harm' || q === 'rob').length, w = { say: 'nobodyElse', who: t, place: c };
        if (x && got[c] & x) add(1.5, [COMES_HERE[x] + (T.needs & x ? 'Bunu kim ister?' : 'Buna kim aldırmaz?')], [c], c, w);
        else add(1.8 + k.length * 0.15, ['Burada ancak ' + n + ' oturabilir. ' + them + (anger === k.length ? 'birini kızdırır.' : anger ? 'ya kızar ya kızdırır.' : 'rahat edemez.'), '~Burada ancak ' + n + ' oturabilir.'], [c], c, w);
      }
    });
    // 3. nothing to prove, or too far to explain: a friendly word that is still true
    seats.forEach((c) => add((surely(c) ? 6 : 5) + (Rules.WHO[sol[c]].needs ? 0.5 : 0), MAKES[sol[c]] ? harmless(sol[c], name(sol[c])) : ['Sıra ' + name(sol[c], 'de') + '. Burada herkes rahat eder.', name(sol[c], 'i') + ' buraya alalım. Komşular ses etmez.'], [c], c, { say: 'fits', place: c }));
    return found;
  }

  return { KINDS, HABITS, habits, search, solutions, mind, begin, look, count, follow, one, code, shape, drags, par, nearest, next };
})();

/* One house, from the pavement to the night. Play.open(level, o) and Play.close(), see API.md.
   Time for the picture is counted in seconds of performance.now(); no button ever waits for the picture. */
const Play = (function () {
'use strict';
const { INK, PAPER, RED, HUE, clamp, lerp, mix, rr, disc, oval, poly, line, arc, solid, words, heart, glyph, sign, badge, signRow } = Draw;
const { rect, floorOf } = House;
const now = () => performance.now() / 1000;
const HOP = 0.11;                                       // seconds a thing needs for one flat
const REST = 40;                                        // after so long without a finger the house stands still and costs nothing
const media = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const reach_ = 26;                                      // how far beside a flat a finger still means that flat

/* ---------- how well somebody did --------------------------------------------------------------------------- */
/** Windows that burn: solved; at most twice the fewest drags; the fewest drags and no word from the bekçi. */
const windows = (moves, par, hints) => (moves <= par && !hints ? 3 : moves <= par * 2 ? 2 : 1);
const knownUpTo = [];
/** The effects that have appeared up to house nr, as bits. Without nr: all of them. */
function known(nr) {
  if (!nr) return 15;
  if (!knownUpTo.length) { let m = 0; LEVELS.forEach((l, i) => { for (const ch of l.rows.join('') + l.who) { const w = Rules.WHO[ch]; if (w) m |= (w.sends || 0) | (w.turns ? w.turns[1] : 0); } knownUpTo[i + 1] = m; }); }
  return knownUpTo[Math.min(nr, knownUpTo.length - 1)] || 15;
}

/** The effects somebody in this house can really cause. A sign for anything else would only send the player looking for it. What somebody
    needs stays even if nobody here can give it: that is how one finds out who has to sleep outside. */
function possible(lv) {
  const all = [...lv.who, ...lv.rows.join('')].map((x) => Rules.WHO[x]).filter(Boolean); let m = 0, old = -1; all.forEach((w) => { m |= w.sends || 0; });
  while (m !== old) { old = m; all.forEach((w) => { if (w.turns && m & w.turns[0]) m |= w.turns[1]; }); } all.forEach((w) => { m |= w.needs || 0; }); return m;
}

/* ---------- state --------------------------------------------------------------------------------------------- */
let root = null, el = {}, canvas = null, ctx = null, bg = null, W = 0, H = 0, dpr = 1, calm = false;
let on = false, raf = 0, last = 0, drawn = 0, idleFrom = 0;
let level = null, o = {}, b = null, G = null, Q = null, signsKnown = 15, st = null, par = 0;
let people = [], hits = [], stops = [], runs = [], history = [], stash = null, moves = 0, hints = 0, helped = 0, tries = 1, opened = 0, order = [], before = '';
let mode = 'play', settleAt = 0, scene = null, sceneOf = null, sceneS = 0, speed = 1, fresh = false, shownAt = 0, jokeOn = false, leaving = '', leaveTimer = 0, guardTo = 0, guardMax = 0, hushTo = 0, byHint = false, result = null;
let sharpest = 2.5, slowness = 0, slowN = 0;               // a phone that cannot keep up gets fewer points instead of fewer pictures
let skipTo = false, night = 0, enter = 0, held = null, pointer = null, preview = null, bits = [], shakes = {}, hush = 0, due = 0, spoken = {}, hint = null, sayKey = '', flash = null, off = {};

/* ---------- its own piece of page -------------------------------------------------------------------------------- */
const ICON = {
  back: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 6l-8 8 8 8"/></svg>',
  mute: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11v6h5l6 5V6l-6 5z" fill="currentColor"/><path class="on" d="M19 10q3 4 0 8M22 7q6 7 0 14"/><path class="off" d="M20 11l6 6M26 11l-6 6"/></svg>'
};
function build() {
  if (root) return;
  root = document.getElementById('play'); if (!root) { root = document.createElement('div'); root.id = 'play'; root.hidden = true; document.body.appendChild(root); }
  const T = Texts.WORDS;
  root.innerHTML = '<canvas class="pic"></canvas><div class="ui"><header><button class="ic" data-do="back" aria-label="' + T.back + '">' + ICON.back + '</button><b class="nr"></b><div class="ttl"><span></span><small></small></div>' +
    '<div class="moves" role="img"><i></i><i></i><i></i></div><button class="ic" data-do="mute" aria-label="' + T.mute + '">' + ICON.mute + '</button></header><div class="stage"></div><div class="bench"><div class="score" hidden><i></i><i></i><i></i><span></span></div></div>' +
    '<div class="card" aria-live="polite"><canvas class="who"></canvas><p></p><canvas class="does"></canvas></div><div class="foot"><button data-do="undo">' + T.undo + '</button><button data-do="again">' + T.again + '</button><button data-do="help" class="help" aria-label="' + T.help + '">?</button><button data-do="hint" class="hint"><canvas></canvas><span></span></button></div><div class="foot end" hidden></div></div>';
  const q = (s) => root.querySelector(s);
  el = { nr: q('.nr'), t1: q('.ttl span'), t2: q('.ttl small'), moves: q('.moves'), stage: q('.stage'), bench: q('.bench'), score: q('.score'), card: q('.card'), who: q('.who'), text: q('.card p'), does: q('.does'), foot: q('.foot'), end: q('.end'), hint: q('.hint'), undo: q('[data-do=undo]'), again: q('[data-do=again]'), mute: q('[data-do=mute]') };
  canvas = q('.pic'); ctx = canvas.getContext('2d'); bg = document.createElement('canvas');
  root.addEventListener('click', (e) => {
    const k = e.target.closest('button'); if (!k) return; Sound.wake(); idleFrom = now(); kick();
    if (k.dataset.go !== undefined) return leave(k.dataset.go, k);
    const act = { back: () => goAway('back'), mute, undo, again, help: () => { cancel(); pointer = null; ask(o.onHelp); }, hint: askBekci }[k.dataset.do]; if (act) act();
  });
  canvas.addEventListener('pointerdown', (e) => { if (held && !e.isPrimary) return; e.preventDefault(); if (pointer !== null) up(); pointer = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* gone already */ } down(e.clientX, e.clientY); });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerId === pointer) move(e.clientX, e.clientY); });
  canvas.addEventListener('pointerup', (e) => { if (e.pointerId === pointer) { pointer = null; up(); } });
  const gone = (e) => { if (e.pointerId === pointer) { pointer = null; cancel(); } }; canvas.addEventListener('pointercancel', gone); canvas.addEventListener('lostpointercapture', gone);
  canvas.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  window.addEventListener('blur', () => { if (on && pointer !== null) { pointer = null; cancel(); } });
  window.addEventListener('resize', () => { if (on) { layout(); kick(); } });
  window.addEventListener('keydown', (e) => { if (!on) return; if (e.key === 'Escape') goAway('back'); else if (e.key === 'z') { undo(); kick(); } else if (e.key === 'Enter' && document.activeElement === document.body && mode === 'end') { const k = el.end.querySelector('.big'); if (k) k.click(); } });
  document.addEventListener('visibilitychange', () => { if (on && !document.hidden) { last = 0; kick(); } });
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { if (on) { paint(); fitCard(); kick(); } });
}

/* ---------- opening and closing ------------------------------------------------------------------------------------ */
function open(lv, options) {
  build(); level = lv; o = options || {}; st = House.style(o.style); calm = !!media.matches; signsKnown = known(o.nr || lv.nr) & possible(lv); due = 0;
  clearTimeout(leaveTimer); on = true; root.hidden = false; document.body.classList.add('playing');
  tries = o.tries || 1; helped = o.helped ? 1 : 0; stash = null; opened = performance.now(); spoken = {};
  el.nr.textContent = o.nr || ''; el.nr.hidden = !o.nr; el.t1.textContent = o.title || st.name; el.t2.textContent = o.sub || ''; el.t2.hidden = !o.sub;
  el.mute.setAttribute('aria-pressed', Sound.muted); fillHouse(); if (o.path) takeUp(o.path, o.moves); enter = calm ? 0 : 1;
  const c = level.card; flash = c && c.length > 1 ? { what: c, from: now() + 0.5 } : null; people.forEach((p) => { p.fresh = !!c && c === p.t && !p.fixed; });
  idleFrom = now(); kick();
}
function close() { on = false; cancel(); pointer = null; clearTimeout(leaveTimer); if (raf) cancelAnimationFrame(raf); raf = 0; if (root) { root.hidden = true; root.classList.remove('night'); } document.body.classList.remove('playing'); dusk = null; poses.clear(); }
/** Everybody back to where he was at the beginning. */
function fillHouse() {
  b = Rules.board(level); people = []; history = []; hits = []; stops = []; runs = []; bits = []; shakes = {}; held = null; preview = null; hint = null; result = null; scene = null; sceneOf = null; mode = 'play'; night = 0; moves = 0; hints = helped; leaving = ''; skipTo = false; jokeOn = false; off = {};
  const count = {}, add = (t, cell, fixed) => { const v = count[t] = (count[t] === undefined ? -1 : count[t]) + 1, p = { id: people.length, t, v, cell, fixed, seat: -1, slot: -1, x: 0, y: 0, h: 60, sq: 0, sqv: 0, ang: 0, av: 0, ox: 0, oy: 0, mood: '', moodAt: 0, shake: -9, fall: null }; people.push(p); return p; };
  b.cells.forEach((i) => { if (b.fixed[i]) add(b.fixed[i], i, true); });
  let slot = b.spare; [...level.who].forEach((t) => { add(t, -1, false).slot = slot++; });
  [...(level.start || '')].forEach((t, i) => { const p = people.find((q) => q.t === t && q.cell < 0 && !q.fixed); if (p && b.open[i] && !b.fixed[i]) p.cell = i; });
  par = level.par || Math.max(1, people.filter((p) => !p.fixed && (p.cell < 0 || (level.sol && level.sol[p.cell] !== p.t))).length - b.spare);
  root.classList.remove('night', 'won'); el.end.hidden = true; el.foot.hidden = false; el.score.hidden = true; sayKey = '';
  before = spell(snapshot()); layout(); place(true); welcome(); change(0); buttons();
}
function welcome() {
  const c = level.card, t = c && c.length === 1 ? c : 'z';
  card('say', (o.guest ? '<small>' + safe(o.guest) + '</small>' : '') + safe(level.say || Texts.WORDS.say), [t, 0, 'calm'], t === 'z' ? '' : t);
}
const safe = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function mute() { Sound.muted = !Sound.muted; el.mute.setAttribute('aria-pressed', Sound.muted); Sound.play('glad'); }

/* ---------- layout ----------------------------------------------------------------------------------------------------- */
function layout() {
  W = root.clientWidth || window.innerWidth; H = root.clientHeight || window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, sharpest); Draw.sharp = dpr;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); poses.clear();
  const n = Math.max(1, people.filter((p) => !p.fixed).length + b.spare), wide = W / H >= 1.15;
  // the queue: as many rows as make the people largest, but never so many in a row that their signs get too small
  const fit = (bw, bh) => { let best = null; const roomy = wide && H > 640; for (let rows = 1; rows <= 4; rows++) { const cols = Math.ceil(n / rows), sw = Math.min(roomy ? 128 : 104, (bw - (wide ? 14 : 4)) / cols), r = clamp((sw - 3) / 4.5, 10, 14), signs = r * 2 + 10, h = Math.min(roomy ? 118 : 92, sw * 1.12, bh / rows - signs - 5); if (!best || best.sw < (b.R > 4 && H < 640 ? 36 : 48) || h > best.h + 3) best = { rows, cols, sw, h, r, signs }; if (sw >= 100) break; } best.h = Math.max(best.h, 30); best.gap = Math.min(bh / best.rows, best.h + 66); best.top = (bh - best.gap * best.rows) / 2; return best; };
  if (!wide) { const f = fit(W - 20, H * (H < 640 ? (b.R > 4 ? 0.16 : 0.29) : 0.27)); el.bench.style.height = Math.round(f.rows * (f.h + f.signs + 5)) + 'px'; } else el.bench.style.height = '';
  const R0 = root.getBoundingClientRect(), box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left - R0.left, y: r.top - R0.top, w: r.width, h: r.height }; }, S = box(el.stage), B = box(el.bench), f = fit(B.w, B.h);
  G = House.layout(level, b, { x: S.x, y: S.y, w: S.w, h: S.h, top: H < 640 && !wide ? 42 : 46, foot: wide ? Math.max(26, S.h * 0.07) : 15, side: wide ? 20 : 10, most: wide && H > 640 ? 205 : b.R < 3 ? 190 : 168, broad: H < 640 ? 1.8 : 1.42 });
  G.tight = G.ch < 78 && G.cw > G.hc * 1.15; Q = { S, B, f, wide, n }; G.moon = moonPlace(); if (sceneOf) Object.assign(sceneOf, { G, W, H, wide: Q.wide }); place(false); paint();
}
/** The moon stands where no roof hides it: beside the house, else in the free place of the bar (on a wide screen over the empty pavement). */
function moonPlace() {
  const S = Q.S, y = S.y + 32, roofs = b.cells.filter((i) => i < b.C || !b.open[i - b.C]).map((i) => rect(G, i)), high = Math.min(...roofs.map((q) => q.y)), hidden = (x) => roofs.some((q) => x > q.x - 36 && x < q.x + q.w + 36 && y + 21 > q.y - (q.y === high ? 72 : 36));
  const side = Q.wide ? [S.x + S.w * 0.12, S.x + S.w * 0.9] : [W * 0.86, W * 0.14], x = side.find((v) => !hidden(v)); G.sun = [side[0], y, 21]; if (x !== undefined) return [x, y, 21];
  if (Q.wide) return [Q.B.x + Q.B.w * 0.5, Q.B.y + Math.min(60, Q.B.h * 0.3), 24]; const R0 = root.getBoundingClientRect(), m = el.moves.getBoundingClientRect(); return [m.left - R0.left + m.width / 2, m.top - R0.top + m.height / 2, 15];
}
function place(jump) { people.forEach((p) => { if (p === held) return; const q = spot(p); if (jump || !p.fall) { p.x = q.x; p.y = q.y; p.h = q.h; } }); }
/** A place in the queue. The first ones are the seats of the bench, if there is one. */
function slotAt(k) { const f = Q.f, r = Math.floor(k / f.cols), inRow = r < f.rows - 1 ? f.cols : Q.n - r * f.cols, c = k % f.cols; return { x: Q.B.x + Q.B.w / 2 + (c - (inRow - 1) / 2) * f.sw, y: Q.B.y + f.top + (r + 1) * f.gap - f.signs - Math.max(0, f.gap - f.h - f.signs - 5) / 2, h: f.h }; }
/** Where somebody stands: feet and height. */
function spot(p) {
  if (p.cell >= 0) { const q = rect(G, p.cell); return { x: q.x + q.w * (G.tight && mode !== 'end' ? 0.35 : 0.5), y: floorOf(G, p.cell), h: G.hc }; }      // in low flats he steps aside for his signs
  if (p.seat >= 0) { const s = slotAt(p.seat); return { x: s.x, y: s.y - s.h * 0.1, h: s.h }; }
  return slotAt(p.slot);
}
function cellAt(x, y) {
  let best = -1, dist = reach_;
  b.cells.forEach((i) => { const q = rect(G, i), d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h)); if (d < dist) { dist = d; best = i; } });
  return best;
}
function paint() {
  dusk = null; bg.width = canvas.width; bg.height = canvas.height; const c = bg.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const seed = level.name.length + (o.nr || 0); House.street(c, G, { W, H, seed, wide: Q.wide, bench: Q.B });
  House.paint(c, G, { style: o.style, seed, name: level.name, left: Q.S.x + 2, right: Q.S.x + Q.S.w - 2 });
}

/* ---------- the rules at work --------------------------------------------------------------------------------------------- */
const letters = () => { const at = new Array(b.n).fill(''); people.forEach((p) => { if (p.cell >= 0) at[p.cell] = p.t; }); return at; };
const inFlat = (i) => people.find((p) => p.cell === i);
/** Everything travels anew. What was there already stays, what is new sets out after wait seconds. */
function change(wait) {
  due = 0;
  const at = letters(), waves = [], t = now() + (wait || 0), old = new Map(hits.map((h) => [h.key, h])); let end = t; Rules.run(b, at, waves); hits = []; stops = []; runs = [];
  waves.forEach((w) => {
    let far = null, begun = 0;
    w.path.forEach((s) => {
      const key = w.what + ':' + w.from + ':' + s[0], was = old.get(key), when = was ? was.when : t + (w.t + s[1]) * HOP; hits.push({ key, what: w.what, from: w.from, j: s[0], k: s[1], air: !!s[2], when, done: !!was && was.done }); end = Math.max(end, when);
      if (b.shaft >= 0 && (w.what === 1 || w.what === 2) && s[2]) { far = Math.floor(s[0] / b.C); begun = begun || when; }
    });
    if (far !== null) runs.push({ what: w.what, r0: Math.floor(w.from / b.C), r1: far, when: begun });
    const straight = w.path.filter((s) => !s[2]), ends = w.what === 4 ? [straight.filter((s) => s[0] > w.from).pop(), straight.filter((s) => s[0] < w.from).pop()] : [straight[straight.length - 1]];
    ends.forEach((e, side) => {
      const j = e ? e[0] : w.from, C = b.C; let kind = '';
      if (w.what === 1) kind = at[j] === 'h' ? 'rug' : b.slab[j] ? 'slab' : '';
      else if (w.what === 8 && !e) kind = b.slab[j] ? 'slab' : '';
      else if (w.what === 2) kind = j - C >= 0 && b.slab[j - C] ? 'ceil' : '';
      else if (w.what === 4) kind = side === 0 ? (j % C < C - 1 && b.wall[j] ? 'right' : '') : (j % C > 0 && b.wall[j - 1] ? 'left' : '');
      if (kind) stops.push({ what: w.what, j, kind, when: t + (w.t + (e ? e[1] : 0) + 0.6) * HOP });
    });
  });
  hint = null; root.classList.remove('hinted');
  if (mode === 'play' && Rules.solved(b, at, people.length)) win(end);
  buttons(); return end;
}
function arrived(j, t) { let m = 0; for (const h of hits) if (h.j === j && h.when <= t) m |= h.what; return m; }
/** Who really causes it: the nearest of those whose noise (smell, music, water) reaches flat j. */
function culprit(j, what) { const l = hits.filter((h) => h.j === j && h.what === what).sort((x, y) => x.k - y.k)[0], p = l && inFlat(l.from); return p || null; }
const wants = (p) => Rules.WHO[p.t];

/* ---------- moving somebody --------------------------------------------------------------------------------------------------- */
const snapshot = () => people.map((p) => [p.cell, p.seat]);
function restore(s) { people.forEach((p, i) => { p.cell = s[i][0]; p.seat = s[i][1]; p.fall = null; }); }
const spell = (s) => { const a = new Array(b.n).fill('.'); s.forEach(([cell], i) => { if (cell >= 0) a[cell] = people[i].t; }); return a.join(''); };
/** Asks the pages around the house. If they stumble, the night falls all the same, and the mistake is reported by itself. */
function ask(f, x) { try { return f && f(x); } catch (e) { setTimeout(() => { throw e; }); return null; } }
/** Every step is reported at once: a phone may throw the page away in the middle of a house. */
function tell() { if (mode === 'play') ask(o.onStep, { path: history.map(spell).concat(spell(snapshot())), moves, tries, helped }); }
/** Goes on where the page was thrown away: the same steps once more, without the finger. */
function takeUp(path, n) {
  path.forEach((s, k) => {
    if (k) history.push(snapshot()); const free = people.filter((p) => !p.fixed), stay = free.filter((p) => p.cell >= 0 && s[p.cell] === p.t), taken = new Set(stay.map((p) => p.cell)); free.forEach((p) => { if (!stay.includes(p)) p.cell = -1; });
    b.cells.forEach((i) => { if (b.fixed[i] || taken.has(i)) return; const p = free.find((q) => q.cell < 0 && q.t === s[i]); if (p) p.cell = i; });
  });
  moves = n; place(true); change(0); buttons(); welcome();
}
/** p moves into flat i (or back to the pavement with -1). Whoever lives there takes his place. from: where he drops from. */
function put(p, i, drop) {
  hush = 0; history.push(snapshot()); moves++; stash = null; people.forEach((q) => { q.fresh = false; });
  const there = i >= 0 ? people.find((q) => q.cell === i && q !== p) : null; if (there) { there.cell = p.cell; there.seat = -1; there.sqv = 7; if (p.cell < 0) there.av += 2; }
  p.cell = i; p.seat = -1; let wait = 0;
  if (i >= 0) { const q = spot(p), high = q.y - p.y; if (drop && high > 4 && !calm) { wait = clamp(Math.sqrt(high / 1500), 0.05, 0.3); p.fall = { t0: now(), len: wait, x: p.x, y: p.y }; Sound.play('fall'); } else land(p); }
  else { Sound.play('back'); p.sqv = -4; }
  due = change(wait) + 0.45; tell();
}
/** Everybody has a flat and still it is not over: whoever is unhappy says why, or it would look as if nothing were wrong. */
function whyNot() {
  due = 0; if (held || hint || mode !== 'play' || people.filter((p) => p.cell < 0).length > b.spare) return; const sad = people.filter((p) => p.mood === 'mad' || p.mood === 'sad');
  if (sad.length && !sad.some((p) => sayKey.startsWith('grumble') && sayKey.endsWith(':' + p.id))) grumble(sad.find((p) => p.mood === 'mad') || sad[0]);
}
function land(p) { p.fall = null; p.sqv = -12; Sound.play('drop'); Sound.buzz(14); const q = spot(p); if (p.cell >= 0) shake(p.cell); dust(q.x, q.y, 9); }
function shake(i, len) { const t = now(); if (!shakes[i] || t - shakes[i] > (len || 0)) { shakes[i] = t; } }
function undo() {
  if (mode !== 'play') return;
  if (history.length) { restore(history.pop()); if (!history.length && moves && spell(snapshot()) === before) { moves = 0; tries++; } Sound.play('back'); change(0); welcome(); }      // all the way back is the same as "start again"
  else if (stash) { const s = stash; stash = null; restore(s.seats); history = s.history; moves = s.moves; hints = s.hints; tries--; Sound.play('back'); change(0); }   // "start again" by accident
  tell();
}
function again() {
  if (mode !== 'play' || (!history.length && !moves)) return; const s = { seats: snapshot(), history, moves, hints }; Sound.play('back'); const old = people; tries++; fillHouse(); stash = s; people.forEach((p, i) => { p.x = old[i].x; p.y = old[i].y; p.h = old[i].h; }); buttons(); tell();
}
/** The bekçi looks out of his button. */
function faceOnButton() { const c = el.hint.children[0], w = c.clientWidth; if (!w) return; c.width = c.height = w * dpr; const k = c.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0); disc(k, w / 2, w / 2, w / 2, '#8fb8d8'); People.bust(k, 'z', w / 2, w / 2, w / 2, { m: hint ? 'happy' : 'calm', look: 0.4 }); }
function buttons() {
  el.undo.disabled = !history.length && !stash; el.again.disabled = !history.length && !moves;
  const n = windows(moves + Math.max(0, people.filter((p) => p.cell < 0).length - b.spare), par, hints); [...el.moves.children].forEach((x, i) => x.classList.toggle('lit', i < n)); el.moves.setAttribute('aria-label', moves + ' hamle, en azı ' + par);
  const two = !!hint; el.hint.classList.toggle('two', two); el.hint.children[1].textContent = two ? Texts.WORDS.place : Texts.WORDS.watch; faceOnButton();
}

/* ---------- the bekçi ------------------------------------------------------------------------------------------------------------- */
function plainHint() {                                   // without the thinking part: he simply knows the solution
  const at = letters(), sol = level.sol || '', todo = b.cells.filter((x) => Rules.WHO[sol[x]] && at[x] !== sol[x]), fits = (x) => people.filter((q) => !q.fixed && q.t === sol[x] && (q.cell < 0 || sol[q.cell] !== q.t));
  let i = -1, p = null; for (const x of todo) { const q = fits(x).find((q) => q.cell >= 0 && at[x] && sol[q.cell] === at[x]); if (q) { i = x; p = q; break; } }       // first the swaps that bring two people home
  if (!p) for (const x of todo) if ((p = fits(x)[0])) { i = x; break; }
  if (!p) return null;
  return { text: Texts.name(p.t) + ' şurada rahat eder.', cells: [i], who: p.t, place: i, wrong: p.cell };
}
function askBekci() {
  if (mode !== 'play') return; Sound.play('hint');
  if (hint) { const h = hint, p = people.find((q) => !q.fixed && q.t === h.who && (h.wrong >= 0 ? q.cell === h.wrong : q.cell < 0)); hint = null; root.classList.remove('hinted'); hints++; if (p) { p.sqv = 6; byHint = true; put(p, h.place, false); byHint = false; } buttons(); return; }
  let h = null; try { h = typeof Hint !== 'undefined' && Hint.next ? Hint.next(b, level, letters(), Texts.name) : plainHint(); } catch (e) { h = null; } if (!h) h = plainHint(); if (!h) { card('lost', Texts.WORDS.lost, ['z', 0, 'sad'], ''); return; }
  hints++; helped = 1; hint = Object.assign({ cells: [], wrong: -1, place: -1 }, h); hint.from = now(); root.classList.add('hinted'); card('hint' + h.text, safe(h.text), ['z', 0, 'calm'], ''); buttons(); tell();
}

/* ---------- the card ---------------------------------------------------------------------------------------------------------------- */
function card(key, html, face, signsOf, tone) {
  if (key === sayKey) return; sayKey = key; el.card.className = 'card' + (tone ? ' ' + tone : ''); el.text.innerHTML = html;
  const paintIn = (c, f) => { const w = c.clientWidth, h = c.clientHeight; if (!w) return; c.width = w * dpr; c.height = h * dpr; const k = c.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0); f(k, w, h); };
  paintIn(el.who, (k, w, h) => { const r = Math.min(w, h) / 2; disc(k, w / 2, h / 2, r, tone === 'joke' ? '#f5bd2e' : '#f0dfc4'); People.bust(k, face[0], w / 2, h / 2, r, { v: face[1], m: face[2] || 'calm', act: false }); });
  const n = signsOf ? Draw.signs(signsOf, signsKnown).length : 0; el.does.style.display = n ? '' : 'none'; if (n) { el.does.style.width = n * 32 + 'px'; paintIn(el.does, (k, w, h) => signRow(k, signsOf, w / 2, h / 2, w, 14, signsKnown)); }
  fitCard();
}
/** Long names must not be cut: the letters get smaller until everything fits. Before they get too small the signs give up their room: they
    stand under his feet as well. */
function fitCard() { const p = el.text, does = el.does.style; p.style.fontSize = ''; let s = parseFloat(getComputedStyle(p).fontSize); const room = el.card.clientHeight - 6; while (s > 11 && (p.scrollHeight > room || p.scrollWidth > p.clientWidth + 1)) { s -= 0.5; p.style.fontSize = s + 'px'; if (s < 14 && does.display !== 'none') { does.display = 'none'; fitCard(); return; } } }
/** Who that is. An old tenant has one sentence more. */
function talk(p) { if (!p) { welcome(); return; } const f = Texts.FOLK[p.t]; card(p.t + p.v + p.fixed, '<b>' + f.name + '.</b> ' + Texts.tell(p.t, signsKnown) + (p.fixed ? ' ' + Texts.WORDS.old : ''), [p.t, p.v, 'calm'], p.t); }
/** Somebody complains. The cause is looked up, never guessed. */
function grumble(p) {
  const w = wants(p), g = arrived(p.cell, now()), bad = (w.hates & g) || (w.needs & ~g), what = [1, 2, 4, 8].find((x) => bad & x); if (!what) return;
  const by = w.hates & what && g & what ? culprit(p.cell, what) : null, from = by ? by.t : '', key = p.t + what + from, n = spoken[key] = (spoken[key] === undefined ? -1 : spoken[key]) + 1;
  card('grumble' + key + n + ':' + p.id, '<b>' + Texts.name(p.t) + ':</b> ' + Texts.grumble(p.t, what, from, n) + '<small class="why">' + Texts.reason(what, from, !p.fixed || !!(by && !by.fixed)) + '</small>', [p.t, p.v, p.mood], '');
}

/* ---------- the finger ---------------------------------------------------------------------------------------------------------------- */
function find(x, y) {
  let best = null, dist = 1e9;
  people.forEach((p) => {
    if (p.cell >= 0) { const q = rect(G, p.cell); if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) { best = p; dist = 0; } }
    else { const s = spot(p), dx = Math.abs(x - s.x), dy = y - s.y; if (dx < Q.f.sw / 2 + 5 && dy < 38 && dy > -s.h - 12 && dx < dist) { best = p; dist = dx; } }
  });
  return best;
}
function down(x, y) {
  idleFrom = now(); kick(); Sound.wake(); if (mode !== 'play') { faster(); return; }
  if (hint) { hint = null; root.classList.remove('hinted'); buttons(); }
  const p = find(x, y); if (!p) { talk(); return; } talk(p);
  if (p.fixed) { p.shake = now(); Sound.play('no'); ping(p); if (p.mood === 'mad' || p.mood === 'sad') grumble(p); return; }
  held = p; p.fall = null; p.ox = p.x - x; p.oy = p.y - (y + 8); p.fx = p.sx = x; p.fy = p.sy = y; p.over = -1; p.moved = false; p.since = now(); p.av += 1.5; Sound.play('lift'); Sound.buzz(6); look();
}
function move(x, y) {
  if (!held) return; const p = held; idleFrom = now(); kick(); p.av += clamp((x - p.fx) * 0.05, -2.4, 2.4); p.fx = x; p.fy = y; if (Math.hypot(x - p.sx, y - p.sy) > 9 && !p.moved) { p.moved = true; look(); }
  const i = p.moved ? cellAt(x, y - 16) : -1; if (i !== p.over) { p.over = i; look(); if (i >= 0) Sound.play('tick'); }
}
function up() {
  Sound.wake();                                          // some phones allow sound only when the finger leaves
  if (!held) return; const p = held, i = p.over; held = null; preview = null; idleFrom = now(); kick();
  if (!p.moved) { ping(p); p.sqv = -5; Sound.play('tick'); if (p.cell >= 0 && (p.mood === 'mad' || p.mood === 'sad')) grumble(p); return; }   // only a tap: show what he does, or let him say what is wrong
  const there = i >= 0 ? people.find((q) => q.cell === i && q !== p) : null; if (there && there.fixed) { there.shake = now(); Sound.play('no'); talk(there); return; }
  if (i < 0 && p.cell < 0) { sitDown(p); Sound.play('back'); p.sqv = -6; return; }
  if (i === p.cell) { Sound.play('drop'); p.sqv = -8; return; }
  put(p, i, true); if (i < 0) sitDown(p);
}
/** Whoever is let go over the bench sits down there. It changes nothing but the view: only a full house counts. */
function sitDown(p) { if (!b.spare) return; for (let k = 0; k < b.spare; k++) { const s = slotAt(k); if (Math.abs(p.fx - s.x) < Q.f.sw * 0.6 && Math.abs(p.fy - s.y + s.h * 0.4) < s.h && !people.some((q) => q !== p && q.cell < 0 && q.seat === k)) { p.seat = k; return; } } p.seat = -1; }
function cancel() { const p = held; held = null; preview = null; if (p) { idleFrom = now(); kick(); } }
/** His things set out once more. */
function ping(p) { const t = now(); hush = t + 1.6; hits.forEach((h) => { if (h.from === p.cell && p.cell >= 0) { h.when = t + h.k * HOP; h.done = false; } }); }
/** What would happen if he were let go here: only his own things, not the whole chain. That much is for the player to think out. */
function look() {
  const p = held; preview = null; if (!p) return; const over = p.moved ? p.over : p.cell; if (over < 0) return; const fixed = !!b.fixed[over], at = letters(); preview = { over, fixed, reach: [], effect: {} }; if (fixed) return;
  if (p.cell !== over) { const there = at[over]; if (p.cell >= 0) at[p.cell] = there; at[over] = p.t; }
  const w = wants(p), what = w.sends || (w.turns && w.turns[1]); if (!what) return; const sure = !!w.sends || !!(Rules.run(b, at)[over] & w.turns[0]); preview.what = what; preview.sure = sure;
  Rules.spread(b, at, over, what, (j, k, air) => {
    const n = at[j] && Rules.WHO[at[j]], e = !n || !sure ? '' : n.hates & what ? 'fear' : (n.needs & what) || (n.turns && n.turns[0] === what) ? 'hope' : ''; preview.reach.push({ j, k, air: !!air, e });
    if (e) preview.effect[j] = { m: e, of: what, look: what === 4 ? Math.sign(over - j) : air ? (j % b.C <= b.shaft ? 1 : -1) : 0, lookY: what === 4 ? 0 : what === 2 ? 1 : -1 };
  });
}

/* ---------- small things that fly -------------------------------------------------------------------------------------------------------- */
function bit(x) { if (bits.length < 90) bits.push(Object.assign({ vx: 0, vy: 0, g: 0, born: now(), life: 0.7, r: 4 }, x)); }
function dust(x, y, n) { if (!calm) for (let i = 0; i < n; i++) { const d = i - (n - 1) / 2; bit({ kind: 'dust', x: x + d * 6, y: y - 2, vx: d * 17, vy: -14 - Math.random() * 20, g: 60, r: 2.5 + Math.random() * 3.5, life: 0.5 }); } }

/* ---------- the end: saved first, then the night -------------------------------------------------------------------------------------------- */
const jokeStart = () => 0.45 + order.length * 0.085;
function win(lastHit) {
  mode = 'settle'; settleAt = lastHit + 0.42; order = b.cells.slice().sort((x, y) => (y % 7) * 1.7 % 3 - (x % 7) * 1.7 % 3 || x - y); hint = null;
  const at = letters(); result = { moves, par, windows: windows(moves, par, hints), hints, tries, seconds: Math.round((performance.now() - opened) / 1000), solution: at.map((x, i) => (b.open[i] ? x || '.' : '#')).join(''), looks: at.map((x, i) => { const p = people.find((q) => q.cell === i); return p ? p.v : '.'; }).join('') };
  let seat = 0; people.forEach((p) => { if (p.cell < 0 && p.seat < 0) { while (people.some((q) => q.cell < 0 && q.seat === seat)) seat++; p.seat = seat; } });
  ask(o.onDone, Object.assign({}, result));
  guardTo = performance.now() + 450; guardMax = byHint ? guardTo + 2200 : 0; hushTo = guardTo + 550; speed = 1; sceneS = 0; jokeOn = false; leaving = '';
  let list = ask(o.buttons, Object.assign({}, result)); if (!list || !list.length) list = [{ id: 'next', label: Texts.WORDS.next }];
  el.end.innerHTML = list.map((x, i) => '<button data-go="' + safe(x.id) + '" class="' + (i ? '' : 'big') + '">' + safe(x.label) + '</button>').join(''); el.end.dataset.n = list.length; el.foot.hidden = true; el.end.hidden = false; root.classList.add('won');
}
function nightFalls(t) {
  mode = 'end'; sceneS = 0; Sound.play('win'); root.classList.add('night'); people.forEach((p) => { p.sqv = -9; const q = spot(p); if (!calm) bit({ kind: 'heart', x: q.x, y: q.y - q.h, vy: -46, r: 7, life: 0.9 }); });
  const s = { level, b, G, at: letters(), people, outside: people.filter((p) => p.cell < 0), calm, W, H, wide: Q.wide, get left() { return Q.S.x; }, get right() { return Q.S.x + Q.S.w; }, get street() { return doorstep(); }, shake: (i, len) => shake(i, len), redraw: (i) => patch(i, 0) };
  let seen = {}; try { seen = Store.get('scenes', {}); } catch (e) { /* fine without */ } if (!seen || typeof seen !== 'object' || Array.isArray(seen)) seen = {}; sceneOf = s; scene = Jokes.pick(s, seen); fresh = !seen[scene.id]; seen[scene.id] = (seen[scene.id] || 0) + 1; try { Store.set('scenes', seen); } catch (e) { /* fine without */ }
}
/** Where a stranger stands at night: x, feet, height. */
function doorstep() { const free = Q.B.y + Q.B.h - (el.score.hidden ? 0 : 46) - G.y1; return Q.wide ? [Math.max(Q.S.x + 30, G.x0 - 34), G.y1 + 16, clamp(G.hc * 1.05, 56, 120)] : [W * (b.spare ? 0.55 : 0.4), G.y1 + clamp(free * 0.86, 40, 130), clamp(free * 0.68, 46, 112)]; }
/** A tap during the ending: everything runs faster. */
function faster() { if (mode === 'settle') { const t = now(); hits.forEach((h) => { h.when = Math.min(h.when, t); h.done = true; }); settleAt = Math.min(settleAt, t + 0.05); speed = 3.5; } else speed = jokeOn ? 1.8 : 4; }
/** One of the buttons at the end. A stray finger in the first moment does not count; after that it always works. Whoever has never
    seen this joke gets 1.2 seconds of it first, and the button shows that it is on its way. */
function leave(id, button) {
  const t = performance.now(); if (leaving || t < guardTo) return;
  if (guardMax && !button.classList.contains('big') && t < hushTo) { hushTo = Math.min(guardMax, t + 1000); return; }      // the bekçi solved it: the finger still taps where he stood
  const left = jokeOn ? 1200 - (t - shownAt) : 1200;
  if ((fresh || !scene) && left > 0) { leaving = id; button.classList.add('going'); faster(); if (mode === 'settle') { settleAt = 0; } sceneS = Math.max(sceneS, mode === 'end' ? jokeStart() : 0); skipTo = true; speed = 1; leaveTimer = setTimeout(() => goAway(id), left + 60); return; }
  goAway(id);
}
function goAway(id) { clearTimeout(leaveTimer); leaving = ''; if (on && o.onLeave) o.onLeave(id); }
function showJoke() {
  jokeOn = true; shownAt = performance.now(); card('joke', safe(scene.scene.text(scene.d, sceneOf)), scene.scene.face(scene.d, sceneOf), '', 'joke');
  [...el.score.children].forEach((x, i) => { if (i < 3) { x.className = i < result.windows ? 'lit' : ''; x.style.animationDelay = i * 0.16 + 's'; if (i < result.windows) setTimeout(() => { if (on && mode === 'end') Sound.play('window', i, 0); }, 120 + i * 160); } });
  const line = ask(o.verdict, Object.assign({}, result)) || '';
  el.score.lastChild.textContent = line || Texts.WORDS.done + ' ' + moves + ' hamle' + (result.windows === 3 ? (tries > 1 ? ', ' + tries + '. denemede.' : '.') : moves > par ? ', en azı ' + par + '.' : ', bekçiyle.'); el.score.hidden = false;
}

/* ---------- a frame --------------------------------------------------------------------------------------------------------------------------- */
function kick() { if (on && !raf) { el.hint.classList.remove('nudge'); last = 0; raf = requestAnimationFrame(frame); } }
function frame(ms) {
  raf = 0; if (!on) return; const t = now(); if (!last) last = t - 0.016;
  const lively = !!held || !!due || mode !== 'play' || enter > 0 || bits.length > 0 || hits.some((h) => !h.done) || people.some((p) => p.fall || Math.abs(p.sqv) > 0.05 || Math.abs(p.av) > 0.02 || Math.abs(p.ang) > 0.004 || !p.still);
  const rest = calm ? ((o.first || o.nr <= 3) && !moves && mode === 'play' ? handAfter() + 0.1 : 0.4) : mode === 'end' ? 20 : REST, tired = mode === 'end' ? jokeOn && performance.now() - shownAt > (calm ? 4 : rest) * 1000 && t - idleFrom > rest : !lively && t - idleFrom > rest;
  if (tired) { drawAll(t, 0); if (mode === 'play' && !calm) el.hint.classList.add('nudge'); return; }                                                                                         // nothing moves any more: no loop
  raf = requestAnimationFrame(frame); if (!lively && t - drawn < 0.031) return;                                                    // only breathing: half the frames are enough
  const gap = t - last, dt = Math.min(0.05, gap); last = t; if (lively && gap < 0.5) { slowness += (gap - slowness) * 0.1; slowN++; if (slowN > 25 && slowness > 0.036 && sharpest > 1.5 && !held) { sharpest = 1.5; layout(); } } else slowN = 0; drawn = t; step(t, dt); drawAll(t, dt);
}
function step(t, dt) {
  if (mode === 'settle' && t >= settleAt) nightFalls(t);
  if (mode === 'end') { sceneS += dt * speed; if (skipTo) { sceneS = Math.max(sceneS, jokeStart()); skipTo = false; } if (!jokeOn && sceneS >= jokeStart()) { sceneS = jokeStart(); speed = 1; showJoke(); } }
  night += ((mode === 'end' ? 1 : 0) - night) * (1 - Math.exp(-dt * (mode === 'end' ? 7 : 12))); enter *= Math.exp(-dt * 11); if (enter < 0.004) enter = 0;
  if (due && t > due) whyNot();
  hits.forEach((h) => { if (!h.done && t >= h.when) { h.done = true; const p = inFlat(h.from); if (mode !== 'end') Sound.play(h.what === 1 && p && p.t === 'x' ? 'bark' : h.what, h.k, 0.055); if (h.what === 1) shake(h.j); if (h.what === 8 && !calm) { const q = rect(G, h.j); for (let i = 0; i < 5; i++) bit({ kind: 'drop', x: q.x + q.w * 0.31, y: floorOf(G, h.j) - 4, vx: (i - 2) * 26, vy: -60, g: 260, r: 2.4, life: 0.4 }); } } });
  people.forEach((p) => {
    p.still = true;
    if (p === held && p.moved) { p.ox *= Math.exp(-dt * 28); p.oy *= Math.exp(-dt * 28); p.x = p.fx + p.ox; p.y = p.fy + 8 + p.oy; const big = Math.max(G.hc, Q.f.h) * 1.12; p.h += (big - p.h) * (1 - Math.exp(-dt * 20)); p.still = false; }
    else if (p.fall) { const q = spot(p), f = (t - p.fall.t0) / p.fall.len; if (f >= 1) { p.x = q.x; p.y = q.y; land(p); } else { p.x = lerp(p.fall.x, q.x, Math.min(1, f * 1.5)); p.y = lerp(p.fall.y, q.y, f * f); p.h += (q.h - p.h) * (1 - Math.exp(-dt * 20)); } p.still = false; }
    else { const q = spot(p), k = calm ? 1 : 1 - Math.exp(-dt * 17); if (Math.abs(q.x - p.x) + Math.abs(q.y - p.y) + Math.abs(q.h - p.h) > 0.3) { p.x += (q.x - p.x) * k; p.y += (q.y - p.y) * k; p.h += (q.h - p.h) * k; p.still = false; } else { p.x = q.x; p.y = q.y; p.h = q.h; } }
    p.av += (-p.ang * 130 - p.av * 7) * dt; p.ang = clamp(p.ang + p.av * dt, -1.1, 1.1); p.sqv += (-p.sq * 420 - p.sqv * 17) * dt; p.sq += p.sqv * dt; if (calm) p.sq = p.ang = p.sqv = p.av = 0;
    if (mode !== 'end') feel(p, t);
  });
}
function moodOf(p, t) {
  if (p === held && p.moved) return 'held'; if (p.cell < 0) return 'calm';
  const m = p.fall ? 0 : Rules.mood(p.t, arrived(p.cell, t)); return m === 2 ? 'mad' : m === 1 ? 'sad' : People.content(p.t);
}
/** Notices when somebody becomes unhappy or content again, and lets him say so. */
function feel(p, t) {
  const m = moodOf(p, t); if (m === p.mood) return; const old = p.mood; p.mood = m; p.moodAt = t; if (p.cell < 0 || p === held) return; const talkative = !held && t > hush && history.length > 0 && mode === 'play';
  if (m === 'mad') { Sound.play(p.t === 'e' ? 'cry' : 'mad', 0, 0.16); p.sqv = 5; if (talkative) grumble(p); }
  else if (m === 'sad') { Sound.play(p.t === 'e' ? 'cry' : 'sad', 0, 0.16); if (talkative && !people.some((x) => x.mood === 'mad' && t - x.moodAt < 0.6)) grumble(p); }
  else if (old === 'mad' || old === 'sad') { Sound.play('glad', 0, 0.12); if (!calm) bit({ kind: 'heart', x: p.x, y: p.y - p.h, vy: -40, r: 6, life: 0.8 }); }
}

/* ---------- the picture ------------------------------------------------------------------------------------------------------------------------ */
/** The same picture by night, made once. Only what is painted gets dark, so that moon and stars shine behind it. */
let dusk = null;
function darkened() { if (dusk) return dusk; dusk = document.createElement('canvas'); dusk.width = bg.width; dusk.height = bg.height; const k = dusk.getContext('2d'); k.drawImage(bg, 0, 0); k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(28,16,66,.62)'; k.fillRect(0, 0, dusk.width, dusk.height); return dusk; }
/** The painted picture of one flat once more, moved by dy: over the tint of the night, or while it trembles. */
function patch(i, dy) { const q = rect(G, i), e = G.sl; ctx.drawImage(bg, (q.x + e * 0.5) * dpr, (q.y + e * 0.5) * dpr, (q.w - e) * dpr, (q.h - e) * dpr, q.x + e * 0.5, q.y + e * 0.5 + dy, q.w - e, q.h - e); }
function lightOf(i, J) {
  if (mode !== 'end') return 1; if (sceneS < 0.42 + order.indexOf(i) * 0.085) return 1; if (!off[i]) { off[i] = 1; if (J < 0) Sound.play('click', 0, 0.03); }
  return J >= 0 && scene.scene.light(i, J, sceneOf, scene.d) ? 1 : 0;
}
function drawAll(t) {
  const c = ctx, J = mode === 'end' ? sceneS - jokeStart() : -1, sky = mix(st.sky, '#251848', night), S = Q.S; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  const [mx, my, mr] = G.moon, same = G.sun[0] === mx && G.sun[1] === my; if (same) disc(c, mx, my, mr, mix('#ffd98a', '#fff3cf', night)); else { if (night < 0.99) { c.globalAlpha = 1 - night; disc(c, ...G.sun, '#ffd98a'); } c.globalAlpha = night; disc(c, mx, my, mr, '#fff3cf'); c.globalAlpha = 1; }
  if (night > 0.05) { disc(c, mx - mr * 0.43 * night, my - mr * 0.24 * night, mr * 0.91, sky); c.fillStyle = 'rgba(255,246,230,' + night * 0.8 + ')'; for (let i = 1; i < 30; i++) { const z = i % 6 ? 2 : 3; c.fillRect((i * 0.7549 % 1) * W, lerp(56, G.y1 * 0.8, i * 0.5698 % 1), z, z); } }      // these two steps spread points evenly at any size
  c.save(); c.translate(calm ? 0 : enter * W * 0.5, 0); c.drawImage(bg, 0, 0, W, H); if (night > 0.01) { c.globalAlpha = night; c.drawImage(darkened(), 0, 0, W, H); c.globalAlpha = 1; }
  if (level.lift !== undefined) { const joke = scene && scene.id === 'lift' && J > 0; House.cabin(c, G, joke ? Jokes.liftFloor(J, G.R) : calm ? 0 : (Math.sin(t * 0.35) + 1) / 2 * (G.R - 1), joke ? 0 : night * 0.5); }
  const over = held && held.moved ? held.over : -1, lit = b.cells.map((i) => [i, lightOf(i, J)]), dayish = mode !== 'end' || night < 0.4;
  if (dayish) { c.globalAlpha = 1 - night; runs.forEach((r) => { if (t > r.when) House.shaftStream(c, G, r.what, r.r0, r.r1, t, { age: t - r.when, calm }); }); c.globalAlpha = 1; }
  lit.forEach(([i]) => {
    const q = rect(G, i), since = shakes[i] ? t - shakes[i] : 9, sh = since < 0.3 && !calm ? Math.sin(since * 60) * 2.4 * (1 - since / 0.3) : 0; if (night > 0.01 || sh) patch(i, sh);
    const p = people.find((x) => x.cell === i && !(x === held && x.moved)), y = floorOf(G, i); if (p && p.t === 'h') House.rug(c, G, q, y); if (p && p.t === 'l') House.wash(c, G, q, t, calm);
    if (held && held.moved && !b.fixed[i]) { const hot = i === over; poly(c, [[q.x + q.w * 0.42, q.y + G.sl], [q.x + q.w * 0.58, q.y + G.sl], [q.x + q.w * 0.94, y], [q.x + q.w * 0.06, y]], hot ? 'rgba(255,226,120,.62)' : 'rgba(255,240,170,.28)'); }
    if (dayish) streams(i, p, t);
  });
  if (mode !== 'end') { stops.forEach((x) => { if (t >= x.when) House.stopMark(c, G, x, t, calm); }); b.cells.forEach((i) => { if (i >= G.C && b.open[i - G.C]) return; const p = inFlat(i); if (arrived(i, t) & 2 || (p && p !== held && p.t === 'f')) House.smoke(c, G, i, t, calm); }); }
  lit.forEach(([i, light]) => home(i, light, t, J)); if (hint) hintLight(t);
  if (preview) reach(t); if (mode !== 'end') { plates(t); people.forEach((p) => { if (p.cell >= 0 && !(p === held && p.moved) && !p.fall && (p.mood === 'mad' || p.mood === 'sad') && !(preview && preview.effect[p.cell])) complain(p, t); }); }
  pavement(t, J); if (flash) flashThing(t); if (J > 0) scene.scene.draw(c, J, t, sceneOf, scene.d); c.restore();
  bits = bits.filter((k) => t - k.born < k.life); bits.forEach((k) => { const a = t - k.born, x = k.x + k.vx * a, y = k.y + k.vy * a + k.g * a * a / 2; c.globalAlpha = 1 - a / k.life; if (k.kind === 'heart') heart(c, x, y, k.r); else disc(c, x, y, k.r, k.kind === 'drop' ? HUE[8] : 'rgba(255,246,230,.85)'); }); c.globalAlpha = 1;
  if (held && held.moved) hook(held, t); if (handDue(t)) hand(t);
}
/** Noise, smell, music and water in one flat. */
function streams(i, p, t) {
  const w = p && Rules.WHO[p.t], first = {}; for (const h of hits) if (h.j === i && h.when <= t && (!first[h.what] || (first[h.what].air && !h.air) || (first[h.what].air === h.air && h.when < first[h.what].when))) first[h.what] = h;
  for (const x of [1, 2, 4, 8]) { const h = first[x]; if (h) House.stream(ctx, G, x, i, t, { bad: !!(w && w.hates & x), age: t - h.when, calm, side: x === 4 ? (h.from > i ? 1 : -1) : h.air ? (i % b.C <= b.shaft ? 1 : -1) : 0 }); }
}
/** Who lives in flat i, with the light that burns there at night. */
function home(i, light, t, J) {
  const c = ctx, p = people.find((x) => x.cell === i && !(x === held && x.moved)), q = rect(G, i), e = G.sl;
  if (p) {
    let m = p.mood || 'calm', a = {}; const f = preview && preview.effect[i];
    if (mode === 'end') m = sceneS < 0.4 ? People.content(p.t) : J > 0 && light > 0.5 ? (scene.scene.mood ? scene.scene.mood(p, J, sceneOf, scene.d) : 'shock') : 'sleep'; else if (f && !(m === 'mad' && f.m === 'hope')) { m = f.m; a = f; }
    const flying = Math.abs(p.y - floorOf(G, i)) > 6; c.save(); if (!flying) { c.beginPath(); if (mode === 'end') c.rect(q.x + e * 0.5, q.y + e * 0.5, q.w - e, q.h - e); else c.rect(q.x - 3, q.y + 2, q.w + 6, q.h); c.clip(); } person(p, t, m, a); c.restore(); if (m === 'sleep' && (mode !== 'end' || light < 0.5)) zzz(p, t);
  }
  if (night > 0.01) { c.fillStyle = 'rgba(24,14,58,' + night * 0.78 * (1 - light) + ')'; c.fillRect(q.x + e * 0.5, q.y + e * 0.5, q.w - e, q.h - e); if (light > 0.02) { c.fillStyle = 'rgba(255,205,90,' + 0.2 * light * night + ')'; c.fillRect(q.x, q.y, q.w, q.h); } }
}
function person(p, t, m, a) {
  const c = ctx, k = p.h / 100, g = p.cell >= 0 ? arrived(p.cell, t) : 0, dim = mode === 'end', w = wants(p), since = t - p.shake, sh = since < 0.4 ? Math.sin(since * 50) * 5 * (1 - since / 0.4) : 0, sq = clamp(p.sq, -0.32, 0.32);
  let lx = Math.sin(t * 0.5 + p.id) > 0.3 ? 0.7 : -0.4, ly = 0, aside = 0;
  if (preview && held && held.moved && preview.over === p.cell && p !== held && !preview.fixed) { aside = (held.x > p.x ? -1 : 1) * G.cw * 0.24; m = 'shock'; a = { m, look: -Math.sign(aside), lookY: -1 }; }      // somebody comes in from above: he makes room
  p.aside = calm ? aside : (p.aside || 0) + (aside - (p.aside || 0)) * 0.3;
  if (a.m) { lx = a.look || 0; ly = a.lookY || 0; } else if (held && held.moved && m !== 'sleep') { lx = clamp((held.x - p.x) / 90, -1, 1); ly = clamp((held.y - held.h * 0.5 - p.y + p.h * 0.7) / 110, -1, 1); }
  c.save(); c.translate(p.x + sh + p.aside, p.y); if (p.fall && !calm) c.rotate(p.ang * 0.5); c.scale(k * (1 - sq * 0.7), k * (1 + sq));
  People.draw(c, p.t, { m, t: calm ? 1.3 : t + p.id * 0.7, v: p.v, room: p.cell >= 0, act: !calm && !dim && p.cell >= 0 && !p.fall && (!!w.sends || !!(w.turns && g & w.turns[0])), night: dim, look: lx, lookY: ly, of: a.of, sit: p.seat >= 0 && p.cell < 0 }); c.restore();
}
function zzz(p, t) {
  const c = ctx, col = mode === 'end' ? '#fff' : INK; if (calm) { words(c, 'z', p.x + p.h * 0.1, p.y - p.h * 0.86, p.h * 0.2, col); return; }
  const head = p.t === 's' ? -0.32 : 0.24; for (let i = 0; i < 3; i++) { const f = (t * 0.42 + i / 3 + p.id * 0.17) % 1; c.globalAlpha = Math.sin(f * Math.PI); words(c, 'z', p.x + p.h * (head + f * 0.2), p.y - p.h * (0.6 + f * 0.4), p.h * (0.13 + f * 0.12), col); } c.globalAlpha = 1;
}
/* The small plates under everybody's feet: what he sends, wants and cannot stand. They grow while somebody is held. */
let grow = 0;
function plates(t) {
  const want = held ? 1 : 0; grow = calm ? want : grow + (want - grow) * 0.3; const small = 10, big = clamp(Math.min(G.ch * 0.14, G.cw * 0.13), 10, 14), r = lerp(small, big, grow);
  people.forEach((p) => { if (p.cell < 0 || (p === held && p.moved) || p.fall) return; const q = rect(G, p.cell), f = preview && preview.effect[p.cell], pop = f && !calm ? 1.12 + Math.sin(t * 9) * 0.07 : 1; const two = Draw.signs(p.t, signsKnown).length > 1; if (G.tight) signRow(ctx, p.t, q.x + q.w - (two ? r * 2.15 : r * 1.3), floorOf(G, p.cell) - r * 0.72, r * 4.4, r * pop, signsKnown); else signRow(ctx, p.t, q.x + q.w / 2, floorOf(G, p.cell) + (b.slab[p.cell] ? G.sl * 1.5 : G.sl * 0.5), Math.max(q.w, 46), r * pop, signsKnown); });
}
/** The complaint: a sign of the very thing, over the head. */
function complain(p, t) {
  const m = p.mood, w = wants(p), g = arrived(p.cell, t), bad = m === 'mad' ? w.hates & g : w.needs & ~g, list = [1, 2, 4, 8].filter((x) => bad & x), q = rect(G, p.cell), r = clamp(q.h * 0.15, 10, 21), since = t - p.moodAt, pop = calm ? 1 : clamp(since / 0.16, 0, 1) * (1 + Math.max(0, 0.3 - since) * 0.9), wob = calm ? 0 : m === 'mad' ? Math.sin(t * 16) * 0.1 : Math.sin(t * 2.4) * 0.05, c = ctx;
  list.forEach((x, i) => {
    const bx = p.x + Math.max(p.h * 0.36, r * 1.9) + i * r * 2.3 - (list.length - 1) * r * 0.6, by = p.y - p.h * 0.98; c.save(); c.translate(G.tight && G.ch < 52 ? q.x + r * 1.3 + i * 4 : Math.min(bx, q.x + q.w - r * 1.1 + i * 2), Math.max(by, q.y + r * 1.15)); c.scale(pop, pop); c.rotate(wob);
    if (m === 'mad') { c.fillStyle = RED; c.beginPath(); for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10, d = r * (k % 2 ? 1.12 : 1.42); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.fill(); disc(c, 0, 0, r, '#fff'); glyph(c, x, 0, 0, r * 0.72, HUE[x]); }
    else { disc(c, 0, 0, r * 1.2, '#fff'); disc(c, -r * 0.95, r * 1.1, r * 0.24, '#fff'); sign(c, 'need', x, 0, 0, r * 0.84); }
    c.restore();
  });
}
/** Where he would land, his shadow there, and the way his things would take from there. */
function reach(t) {
  const c = ctx, v = preview, q = rect(G, v.over); if (!held.moved && t - held.since < 0.12) return;
  const frameOf = (z, color, w, d) => { c.strokeStyle = color; c.lineWidth = w; c.beginPath(); rr(c, z.x + d, z.y + d, z.w - d * 2, z.h - d * 2, 5); c.stroke(); };
  if (held.moved) { const y = floorOf(G, v.over), k = clamp(1.15 - Math.abs(y - held.y) / (G.ch * 1.3), 0.35, 1); if (!v.fixed) oval(c, q.x + q.w * (G.tight ? 0.35 : 0.5), y - 1, held.h * 0.34 * k, held.h * 0.065 * k, 'rgba(46,26,64,' + 0.42 * k + ')'); }
  frameOf(q, v.fixed ? RED : PAPER, 4, 2); frameOf(q, INK, 1.5, 2); if (v.fixed || !v.what) return;
  v.reach.forEach((x) => {
    const z = rect(G, x.j), a = calm ? 0.9 : 0.62 + 0.38 * Math.sin(t * 8 - x.k * 1.1), col = x.e === 'fear' ? RED : HUE[v.what]; c.save(); c.globalAlpha = (v.sure ? 0.2 : 0.09) * a; c.fillStyle = col; c.fillRect(z.x + G.sl / 2, z.y + G.sl / 2, z.w - G.sl, z.h - G.sl);
    c.globalAlpha = v.sure ? a : a * 0.55; if (!v.sure) c.setLineDash([7, 6]); frameOf(z, col, 4, 4); c.setLineDash([]); c.globalAlpha = v.sure ? 1 : 0.6;
    const side = x.air ? (x.j % b.C <= b.shaft ? 0.84 : 0.16) : v.what === 4 ? (x.j > v.over ? 0.14 : 0.86) : v.what === 2 ? 0.84 : 0.16, slide = calm ? 0 : ((t * 1.4 - x.k * 0.18) % 1 + 1) % 1 * 7, down_ = v.what === 1 || v.what === 8; badge(c, 'send', v.what, z.x + z.w * side + (v.what === 4 ? (x.j > v.over ? slide : -slide) : 0), z.y + z.h * (v.what === 2 ? 0.62 : v.what === 4 ? 0.2 : 0.24) + (v.what === 4 ? 0 : down_ ? slide : -slide), clamp(z.h * 0.13, 10, 15)); c.restore();
  });
}
const TOP = { k: 91, c: 100, o: 92, x: 95, e: 84 };                              // how tall they are; the hook holds them there
function hook(p, t) {
  const c = ctx, k = p.h / 100, top = TOP[p.t] || 104, hx = p.x - p.ang * 26, hy = p.y - k * (top + 2), tx = lerp(hx, p.x - p.ang * 60, 0.3), ty = Math.max(-20, hy - 95), g = c.createLinearGradient(hx, hy - 9, tx, ty); c.save(); g.addColorStop(0, INK); g.addColorStop(0.35, INK); g.addColorStop(1, 'rgba(46,26,64,0)'); line(c, [[tx, ty], [hx, hy - 9]], 3, g); arc(c, hx, hy - 3, 5.5, -1.7, 2.4, 3.4, INK);
  c.translate(hx, hy); c.rotate(p.ang * 0.55); c.scale(k, k); c.translate(0, top); People.draw(c, p.t, { m: 'held', t: calm ? 0 : t, v: p.v, swing: calm ? 0 : clamp(-p.ang * 1.3, -1.2, 1.2) }); c.restore();
}
/* Whoever only stands and waits is a picture that is copied, not drawn: a queue of nine costs nothing. */
const poses = new Map();
function pose(p, look_, ly, blink, sit) {
  const key = [p.t, p.v, look_, ly, blink, sit, Math.round(p.h)].join(), h = p.h; let s = poses.get(key); if (s) return s; if (poses.size > 90) poses.clear();
  s = document.createElement('canvas'); s.width = Math.ceil(h * 1.36 * dpr); s.height = Math.ceil(h * 1.42 * dpr); const c = s.getContext('2d'); c.setTransform(dpr * h / 100, 0, 0, dpr * h / 100, 0.64 * h * dpr, 1.28 * h * dpr); if (!sit) oval(c, 0, 1, 27, 4.5, 'rgba(46,26,64,.22)');
  People.draw(c, p.t, { m: 'calm', t: 1.3, v: p.v, look: look_, lookY: ly, blink, sit }); s.h = h; poses.set(key, s); return s;
}
function pavement(t, J) {
  if (Q.wide) { const B = Q.B, stay = b.spare ? 0.4 : 0, a = 1 - night * (1 - stay); if (a > 0.01) { ctx.globalAlpha = a; Draw.box(ctx, B.x - 6, B.y + 4, B.w + 12, B.h - 2, 16, '#a87a9a'); ctx.globalAlpha = 1; } }
  if (J > -0.6 && !scene.scene.street) House.watch(ctx, G, { t: calm ? 0 : t, a: clamp(J * 1.6 + 1, 0, 1), wide: Q.wide, W, still: calm, at: doorstep(), from: b.spare ? slotAt(b.spare - 1).x + Q.f.sw * 0.9 : 0 });
  const c = ctx, f = Q.f, out = people.filter((p) => p.cell < 0);
  if (b.spare) { const a = slotAt(0), z = slotAt(b.spare - 1), taken = people.filter((p) => p.cell < 0 && p.seat >= 0 && p !== held).length; House.bench(c, (a.x + z.x) / 2, a.y, z.x - a.x + f.sw * 0.86, a.h, b.spare, taken); if (night > 0.01) { c.fillStyle = 'rgba(28,16,66,' + night * 0.4 + ')'; c.fillRect(a.x - f.sw * 0.45, a.y - a.h * 0.64, z.x - a.x + f.sw * 0.9, a.h * 0.66); } }
  if (mode !== 'end') people.forEach((p) => { if (p.fixed) return; const z = slotAt(p.slot); if (p.cell >= 0 || p === held && p.moved || p.seat >= 0) oval(c, z.x, z.y, f.sw * 0.27, 4, 'rgba(46,26,64,.16)'); if (p.cell < 0 && !(p === held && p.moved)) { const y = p.seat >= 0 ? slotAt(p.seat) : z; signRow(c, p.t, y.x, y.y + f.r + 5, f.sw, f.r, signsKnown); } });
  out.forEach((p) => {
    if (p === held && p.moved) return; const sit = p.seat >= 0;
    if (mode === 'end') { person(p, t, J > 0 && scene.id === 'bench' ? 'happy' : 'sleep', {}); if (!(J > 0 && scene.id === 'bench')) zzz(p, t); return; }
    let lx = Math.sin(t * 0.5 + p.id * 1.7) > 0.3 ? 0.7 : -0.4, ly = 0; if (held && held !== p) { lx = clamp(Math.round((held.x - p.x) / 60), -1, 1); ly = -0.5; }
    const blink = !calm && Math.sin(t * 0.8 + p.id * 2.1) > 0.985, s = pose(p, lx, ly, blink, sit), k = p.h / s.h, hop = p.fresh && !calm ? Math.max(0, Math.sin((t * 1.9 + p.id * 0.2) % 4 * 1.57)) * ((t * 1.9 + p.id * 0.2) % 4 < 2 ? 9 : 0) : 0, sq = clamp(p.sq + (calm ? 0 : Math.sin(t * 2.2 + p.id) * 0.008), -0.32, 0.32), since = t - p.shake, sh = since < 0.4 ? Math.sin(since * 50) * 5 : 0;
    const w = s.width / dpr * k * (1 - sq * 0.7), h = s.height / dpr * k; c.drawImage(s, p.x + sh - w * 0.4706, p.y - hop - h * 0.9014 * (1 + sq), w, h * (1 + sq));
  });
}
/** The bekçi's lamp: the flats he means stay bright. */
function hintLight(t) {
  const c = ctx, a = calm ? 1 : clamp((t - hint.from) / 0.25, 0, 1), beat = calm ? 1 : 0.7 + Math.sin(t * 5) * 0.3, bright = new Set(hint.cells); if (hint.wrong >= 0) bright.add(hint.wrong);
  b.cells.forEach((i) => { const q = rect(G, i); if (!bright.has(i)) { c.fillStyle = 'rgba(46,26,64,' + 0.42 * a + ')'; c.fillRect(q.x + G.sl / 2, q.y + G.sl / 2, q.w - G.sl, q.h - G.sl); } else { c.save(); c.globalAlpha = a * beat; c.strokeStyle = i === hint.wrong ? RED : '#ffd34d'; c.lineWidth = 5; c.beginPath(); rr(c, q.x + 3, q.y + 3, q.w - 6, q.h - 6, 6); c.stroke(); c.restore(); } });
  const p = hint.wrong < 0 && people.find((x) => !x.fixed && x.cell < 0 && x.t === hint.who); if (p) { c.save(); c.globalAlpha = a * beat; c.strokeStyle = '#ffd34d'; c.lineWidth = 4; c.beginPath(); rr(c, p.x - Q.f.sw * 0.44, p.y - p.h * 1.1, Q.f.sw * 0.88, p.h * 1.1 + 36, 10); c.stroke(); c.restore(); }
}
/** Something new in the building is pointed out for a moment: lift, thick floor, air shaft, bench, padlock. */
function flashThing(t) {
  const f = t - flash.from; if (f < 0) return; if (f > 3 || moves) { flash = null; return; } const c = ctx, L = [], w = flash.what, col = w === 'lift' ? level.lift : level.shaft;
  if ((w === 'lift' || w === 'shaft') && col !== undefined) L.push([House.colX(G, col) + G.cw, G.y0 - 4, G.gaps[col], G.y1 - G.y0 + 2]);
  if (w === 'slab') b.cells.forEach((i) => { if (b.slab[i]) { const q = rect(G, i); L.push([q.x - 4, floorOf(G, i) - 3, q.w + 8, G.sl * 3 + 6]); } });
  if (w === 'old') b.cells.forEach((i) => { if (b.fixed[i]) { const q = rect(G, i); L.push([q.x + 3, q.y + 3, q.w - 6, q.h - 6]); } });
  if (w === 'spare' && b.spare) { const a = slotAt(0), z = slotAt(b.spare - 1); L.push([a.x - Q.f.sw * 0.48, a.y - a.h * 1.1, z.x - a.x + Q.f.sw * 0.96, a.h * 1.16]); }
  c.save(); c.globalAlpha = calm ? 0.9 : Math.abs(Math.sin(f * 3.6)) * Math.min(1, (3 - f) * 3); c.strokeStyle = '#ffd34d'; c.lineWidth = 5; L.forEach((r) => { c.beginPath(); rr(c, r[0], r[1], r[2], r[3], 5); c.stroke(); }); c.restore();
}
/** In the first house a hand shows how it is done: somebody, and where he belongs. In the next two only if nothing happens for a long time. */
const handAfter = () => (o.nr === 1 ? 1.1 : o.first ? 2.5 : 9), handDue = (t) => (o.first || (o.nr && o.nr <= 3)) && mode === 'play' && !held && !moves && !root.inert && t - idleFrom > handAfter();
function hand(t) {
  const h = plainHint(); if (!h) return; const p = people.find((q) => !q.fixed && q.t === h.who && q.cell === h.wrong); if (!p) return; const z = rect(G, h.place), f = calm ? 0.5 : (t % 2.4) / 1.6, e = f > 1 ? 1 : f * f * (3 - 2 * f), c = ctx;
  c.save(); c.globalAlpha = f > 1 ? Math.max(0, 1 - (f - 1) * 3) : Math.min(1, f * 6); c.translate(lerp(p.x + p.h * 0.1, z.x + z.w * 0.56, e), lerp(p.y - p.h * 0.45, z.y + z.h * 0.6, e)); Draw.finger(c); c.restore();
}

/* ---------- for the tests: the same way a finger goes ------------------------------------------------------------------------------------------------ */
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
let solving = 0;
async function solve() {
  if (!on || mode !== 'play') return false; const me = ++solving;
  for (let guard = 0; guard < 60 && me === solving && mode === 'play'; guard++) {
    const h = plainHint(); let p, i; if (h) { p = people.find((q) => !q.fixed && q.t === h.who && q.cell === h.wrong); i = h.place; } else { p = people.find((q) => q.cell >= 0 && !q.fixed && !Rules.WHO[level.sol[q.cell]]); i = -1; } if (!p) break;
    const s = spot(p), x0 = s.x, y0 = s.y - s.h * 0.4, q = i >= 0 ? rect(G, i) : null, x1 = q ? q.x + q.w / 2 : W * 0.5, y1 = q ? q.y + q.h / 2 + 16 : Q.B.y + Q.B.h * 0.6; down(x0, y0);
    for (let k = 1; k <= 8; k++) { const f = k / 8, e = f * f * (3 - 2 * f); move(lerp(x0, x1, e), lerp(y0, y1, e)); await pause(16); } up(); await pause(90);
  }
  return mode !== 'play';
}
function state() {
  if (!b) return { open: false, people: [], rooms: [], buttons: [] };      // no house has been opened yet
  const at = b ? letters() : [], R0 = root.getBoundingClientRect(), middle = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  return { open: on, nr: o.nr || 0, name: level.name, mode, won: mode !== 'play', flats: at.map((x, i) => (b.open[i] ? x || '.' : '#')).join('').match(new RegExp('.{' + b.C + '}', 'g')), waiting: people.filter((p) => p.cell < 0).map((p) => p.t).join(''),
    unhappy: people.filter((p) => p.cell >= 0 && ['mad', 'sad'].includes(p.mood)).map((p) => p.t), moves, par, hints, tries, result, joke: jokeOn ? scene.id : '', hand: handDue(now()), fresh, card: el.text.textContent, looping: !!raf,
    people: people.map((p) => { const s = spot(p); return { t: p.t, fixed: p.fixed, cell: p.cell, x: Math.round(R0.left + s.x), y: Math.round(R0.top + s.y - s.h * 0.4) }; }), rooms: b.cells.map((i) => { const q = rect(G, i); return { i, row: q.r, col: q.c, x: Math.round(R0.left + q.x + q.w / 2), y: Math.round(R0.top + q.y + q.h / 2 + 12) }; }),
    buttons: [...root.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => Object.assign({ id: x.dataset.go || x.dataset.do, end: x.dataset.go !== undefined }, middle(x))) };
}
/** What one frame costs in milliseconds, for a look at slow phones. */
function cost(n) { const a = performance.now(); for (let i = 0; i < (n || 60); i++) drawAll(now() + i / 60); return (performance.now() - a) / (n || 60); }
window.__game = { levels: LEVELS, state, solve, cost, open: (nr) => { if (typeof App !== 'undefined' && App.open) App.open(nr); else open(LEVELS[nr - 1], { nr }); return state(); } };
return { open, close, known, possible, windows, state, solve };
})();

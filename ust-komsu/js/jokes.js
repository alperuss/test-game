/* What happens at night. Every scene grows out of the solution: fits(s) looks who really lives where and returns the
   people it is about, or null. Nothing is claimed that the picture does not show.

   A scene: needs   when it fits, in words
            street  true: a stranger stands in the street, so the bekçi does not make his round there
            rank    4 a big full house, 3 it is about who lives above, below or beside whom, 2 about one tenant, 1 always possible
            cock    true: the rooster has a part in it, so he is nowhere else tonight
            fits(s) -> d (anything, handed to all the others) or null
            text(d, s)  the line on the card, 60 letters at most          face(d, s) -> [letter, variant, mood]
            light(i, J, s, d) -> does the light burn in flat i, J seconds after the joke began
            mood(p, J, s, d)  -> face of somebody whose light burns (default 'shock')
            draw(c, J, t, s, d)  the point is made after about two seconds; what goes on after that is only an echo
   s: { level, b, G, at, people: [{ t, v, cell, x, y, h }], outside: those on the bench, calm, W, H, wide, street: [x, feet y, height],
        left, right: limits for bubbles, shake(flat), redraw(flat), times: how often this scene has been seen (set by pick) }
   A new scene needs a house in test/scenes.js; node test/nights.js tells whether it ever comes. */
const Jokes = (function () {
'use strict';
const { TAU, INK, RED, clamp, lerp, poly, line, arc, words, shout, glyph, heart } = Draw;
/* A radius or a width below zero would stop the whole picture, and in a very small house one is quickly there. */
const box = (c, x, y, w, h, r, col) => { if (w > 0 && h > 0) Draw.box(c, x, y, w, h, r, col); }, disc = (c, x, y, r, col) => { if (r > 0) Draw.disc(c, x, y, r, col); }, oval = (c, x, y, a, b, col, rot) => { if (a > 0 && b > 0) Draw.oval(c, x, y, a, b, col, rot); };
const { rect, colX, floorOf } = House, name = Texts.name;

/* ---------- questions about the house ---------------------------------------------------------------------- */
const all = (s, t) => s.people.filter((p) => p.t === t && p.cell >= 0), one = (s, t) => all(s, t)[0], inside = (s) => s.people.filter((p) => p.cell >= 0);
const at = (s, i) => s.people.find((p) => p.cell === i), human = (p) => !'copxe'.includes(p.t);
const above = (s, p) => (p.cell >= s.G.C ? at(s, p.cell - s.G.C) : undefined), below = (s, p) => at(s, p.cell + s.G.C);
/** Left and right neighbours through one wall. */
const beside = (s, p) => [-1, 1].map((d) => (Math.floor((p.cell + d) / s.G.C) === Math.floor(p.cell / s.G.C) && p.cell + d >= 0 ? at(s, p.cell + d) : undefined)).filter(Boolean);
/** The tenants whom noise (1), smell (2), music (4) or water (8) from p would reach, nearest first. */
function reached(s, p, what) { const out = []; Rules.spread(s.b, s.at, p.cell, what, (j, k) => { const q = s.people.find((x) => x.cell === j); if (q) out.push([k, q]); }); return out.sort((x, y) => x[0] - y[0]).map((x) => x[1]); }
const same = (i, p) => !!p && p.cell === i, tops = (s) => s.b.cells.filter((i) => i < s.G.C || !s.b.open[i - s.G.C]);
const late = (i, J, from) => J > (from === undefined ? 0.35 : from) + ((i * 7) % 5) * 0.09;
const size = (s) => clamp(s.G.ch * 0.2, 15, 28);
const soft = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };

/* ---------- tools for the picture ------------------------------------------------------------------------------ */
const say = (c, s, text, x, y, z, k, color, ink, side) => shout(c, text, x, Math.max(y, s.G.box.y + z), z, k, { color, ink, side, left: s.left, right: s.right, calm: s.calm });
/** Over somebody's head. */
const over = (c, s, p, text, z, k, color, ink) => say(c, s, text, p.x, p.y - p.h * 1.13 - z * 0.45, z, k, color, ink);
/** Where a stranger stands: never taller than the free street. */
const door = (s) => { const [x, y, h] = s.street; return [x, y, House.small(s.G, y, h, s.wide)]; };
/** To the right of a mouth at (x, y); the bubble never lies on the face it belongs to. */
const rightOf = (c, s, text, x, y, z, k, color) => say(c, s, text, x + 12 + (Draw.measure(c, text, z) + z) / 2, y, z, k, color || '#ffd34d', INK, true);
/** Somebody in the street calls: beside his head on a tall screen, above it on a wide one. x: where he ends on the right. */
const callOut = (c, s, text, x, y, h, z, k) => { if (s.wide) say(c, s, text, x - h * 0.3, y - h * 1.3, z, k, '#ffd34d'); else say(c, s, text, x + 16 + (Draw.measure(c, text, z) + z) / 2, y - h * 0.8, z, k, '#ffd34d', INK, true); };
/** A roof with room for somebody of height h, and how tall he may be there: the bar at the top must not hide him. */
function perch(s, h, wide) { const up = tops(s).map((i) => rect(s.G, i)).sort((a, b) => a.y - b.y || a.x - b.x), q = up.find((r) => r.y - s.G.box.y > h + 10) || up[up.length - 1], free = q.y - 8 - s.G.box.y, row = up.filter((r) => r.y === q.y); return { q, y: q.y - 8, h: clamp(h, 30, Math.max(30, free * 0.96)), a: row[0].x, b: wide ? row[row.length - 1].x + q.w : q.x + q.w }; }
/** Sound once when the joke passes a moment, or again every round (three times at most). */
let cues = {}, cueOf = null;
function cue(s, J, when, sound, k, round) {
  if (cueOf !== s) { cues = {}; cueOf = s; } const n = round ? Math.floor((J - when) / round) : 0, key = sound + when + ':' + n;
  if (J >= when && n < 3 && !cues[key]) { cues[key] = 1; if (J - when - n * (round || 0) < 0.4) { Sound.play(sound, k, 0); } }
}
const inFlat = (c, s, i, f) => { const q = rect(s.G, i), e = s.G.sl; c.save(); c.beginPath(); c.rect(q.x + e / 2, q.y + e / 2, q.w - e, q.h - e); c.clip(); f(q); c.restore(); };
const person = (c, p, a, x, y, k) => { c.save(); c.translate(x === undefined ? p.x : x, y === undefined ? p.y : y); const z = p.h / 100 * (k || 1); c.scale(z, z); People.draw(c, p.t, Object.assign({ v: p.v, room: true }, a)); c.restore(); };
const stranger = (c, s, letter, x, y, h, a) => { c.save(); c.translate(x, y); c.scale(h / 100, h / 100); People.draw(c, letter, Object.assign({ v: 0, t: s.calm ? 1 : 0 }, a)); c.restore(); };
const furniture = (c, s, p, q, m) => { if (p.t === 'h') House.rug(c, s.G, q, floorOf(s.G, p.cell)); if (p.t === 'l') House.wash(c, s.G, q, 0, true); c.save(); c.translate(p.x, p.y); c.scale(p.h / 100, p.h / 100); People.furnish(c, p.t, { m: m || 'calm' }); c.restore(); };
/** Paints one flat anew, with its furniture, and lets f(q) put people into it. dark: no light burns there. */
function redo(c, s, p, f, dark, m) {
  s.redraw(p.cell); inFlat(c, s, p.cell, (q) => { furniture(c, s, p, q, m); if (f) f(q); c.fillStyle = dark ? 'rgba(24,14,58,.78)' : 'rgba(255,205,90,.18)'; c.fillRect(q.x, q.y, q.w, q.h); });
}
/** He is not at home. */
const away = (c, s, p) => redo(c, s, p, null, true, 'calm');
const rooster = (c, s, x, y, h, a) => stranger(c, s, 'r', x, y, h, a);
const moonAt = (s) => s.G.moon || (s.wide ? [s.left + (s.right - s.left) * 0.12, s.G.box.y + 32, 21] : [s.W * 0.86, s.G.box.y + 32, 21]);
const zzz = (c, s, x, y, h, t) => { for (let i = 0; i < 3; i++) { const f = s.calm ? (i + 1) / 4 : (t * 0.42 + i / 3) % 1; c.globalAlpha = Math.sin(f * Math.PI); words(c, 'z', x + h * (0.1 + f * 0.24), y - h * f * 0.45, h * (0.15 + f * 0.13), '#fff'); } c.globalAlpha = 1; };
const liftFloor = (J, R) => { const n = Math.max(1, R - 1), f = (J * 1.1) % (2 * n), e = f > n ? 2 * n - f : f, a = Math.floor(e), k = clamp((e - a) * 1.6 - 0.3, 0, 1); return a + k * k * (3 - 2 * k); };
/** A word that falls from one flat into the next, letter by letter. f: seconds of this round. */
const letters = (c, s, text, x0, y0, x1, y1, f) => { const z = size(s) * 1.15; text.split('').forEach((ch, i) => { const k = clamp(f / 0.85 - i * 0.07, 0, 1), e = k * k; if (k > 0.02 && k < 1) words(c, ch, lerp(x0, x1, e) + (i - text.length / 2) * z * 0.62, lerp(y0, y1, e) - Math.sin(k * Math.PI) * z * 0.6, z * (0.75 + k * 0.5), '#ffd34d', { rot: Math.sin(i * 3 + k * 4) * 0.3, stroke: '#251848' }); }); };
const flash = (c, text, x, y, z, k) => { if (k > 0 && k < 0.5) words(c, text, x, y - k * 18, z, '#ffd34d', { stroke: '#251848', rot: -0.08 }); };
/** A broom that knocks at the ceiling. */
function broom(c, s, p, q, J) {
  const hit = s.calm ? 1 : Math.abs(Math.sin(J * 7.5)), top = q.y + s.G.sl + 2 + (1 - hit) * q.h * 0.2, x = p.x + p.h * 0.36, u = p.h / 100; line(c, [[x, p.y - p.h * 0.1], [x, top + 11 * u]], 3.4 * u + 0.6, '#a87240'); poly(c, [[x - 4 * u, top + 15 * u], [x + 4 * u, top + 15 * u], [x + 11 * u, top], [x - 11 * u, top]], '#e8b84a'); c.fillStyle = '#b3263a'; c.fillRect(x - 5 * u, top + 11 * u, 10 * u, 3 * u); disc(c, x, p.y - p.h * 0.42, 4.6 * u, People.LOOKS[p.t] ? People.LOOKS[p.t][p.v % People.LOOKS[p.t].length].skin : '#eaa67b');
}

const SCENES = {
  /* ---- the first ones ---- */
  snore: { needs: 'Nuri Bey (or a grandpa) lives above somebody who does not sleep to noise', rank: 3,
    fits(s) { for (const a of [...all(s, 's'), ...all(s, 'g')]) { const low = reached(s, a, 1).filter((p) => p.t !== 'g' && p.t !== 'o'), v = low.find((p) => p.t === 'k') || low[0]; if (v) return { a, v }; } return null; },
    text: (d) => name(d.a.t) + ' horluyor. Şimdi de ' + name(d.v.t) + ' uyuyamıyor.', face: (d) => [d.v.t, d.v.v, 'mad'],
    light: (i, J, s, d) => same(i, d.v) && J > 0.75, mood: () => 'mad',
    draw(c, J, t, s, d) { cue(s, J, 0, 'snore', 0, 1.7); cue(s, J, 0.78, 'mad'); letters(c, s, 'Horrr', d.a.x, d.a.y - d.a.h * 0.55, d.v.x - d.v.h * 0.1, d.v.y - d.v.h * 0.95, s.calm ? 0.5 : J); if (J > 1.2) over(c, s, d.v, 'Yine mi!', size(s) * 0.95, J - 1.2); } },
  ball: { needs: 'Can', rank: 2, fits: (s) => { const p = one(s, 'k'); return p && { p }; },
    text: (d) => name(d.p.t, 'in') + ' topu gece gezmesine çıktı.', face: () => ['k', 0, 'shock'],
    light: (i, J, s) => (!!s.at[i] && i % s.G.C === s.G.C - 1 && J > 0.55) || (Math.floor(i / s.G.C) === s.G.R - 1 && !!s.at[i] && J > 0.95),
    draw(c, J, t, s) {
      const G = s.G, x0 = G.x0 + G.hw + 4, dx = Math.min(30, s.right - x0 - 8), ground = G.y1 - 8, hops = [0.5, 0.95, 1.3, 1.55]; hops.forEach((h, i) => cue(s, J, h, 'boing', 3 - i)); let x = x0, y = ground;
      if (J < 0.5) { const k = J / 0.5; x = x0 + k * dx * 0.5; y = lerp(G.y0 + G.ch * 1.3, ground, k * k); } else for (let i = 0; i < 3; i++) if (J >= hops[i] && J < hops[i + 1]) { const k = (J - hops[i]) / (hops[i + 1] - hops[i]); x = x0 + dx * (0.5 + (i + k) * 0.16); y = ground - Math.sin(k * Math.PI) * (52 - i * 17); }
      if (J >= 1.55) x = x0 + dx * 0.98; People.football(c, x, y, 9, J < 1.55 ? J * 7 : 9);
      hops.slice(0, 3).forEach((h, i) => { const k = J - h; if (k > 0 && k < 0.3) words(c, 'Pat', Math.min(x0 - 6 + i * 6, s.right - 18), G.y1 - 34 - i * 8 - k * 18, 17, '#ffd34d', { stroke: '#251848' }); });
    } },
  cats: { needs: 'Fikret Usta', rank: 2, fits: (s) => { const p = one(s, 'f'); return p && { p }; },
    text: () => 'Balık kokusu yayıldı. Mahallenin bütün kedileri geldi.', face: () => ['c', 1, 'happy'], light: (i, J, s, d) => same(i, d.p) && J > 0.9,
    draw(c, J, t, s) {
      const G = s.G, up = tops(s), n = 7;
      for (let i = 0; i < n; i++) {
        const k = J - i * 0.13; if (k < 0) continue; if (i < 4) cue(s, J, i * 0.26, 'meow', i);
        const q = rect(G, up[i % up.length]), m = Math.ceil(n / up.length), x = q.x + q.w * ((Math.floor(i / up.length) + 0.5) / m), y = q.y - 12 - (s.calm ? 0 : Math.max(0, Math.sin(Math.min(k / 0.3, 1) * Math.PI)) * 12), z = Math.min(1, k / 0.12) * clamp(G.ch / 100, 0.7, 1) * 0.36, D = '#130b2c';
        c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = D; c.beginPath(); c.moveTo(-28, 2); c.bezierCurveTo(-34, -40, -16, -58, 0, -58); c.bezierCurveTo(16, -58, 34, -40, 28, 2); c.fill(); oval(c, 0, -70, 27, 22, D); poly(c, [[-26, -70], [-24, -102], [-4, -86]], D); poly(c, [[26, -70], [24, -102], [4, -86]], D); line(c, [[24, -5], [48, -14], [46 + Math.sin(t * 3 + i) * 7, -46]], 9, D);
        const shut = Math.sin(t * 1.3 + i * 1.7) > 0.94; [-11, 11].forEach((e) => (shut ? line(c, [[e - 5, -70], [e + 5, -70]], 3, '#ffe05a') : oval(c, e, -71, 6.6, 7.4, '#ffe05a'))); if (!shut) [-11, 11].forEach((e) => oval(c, e, -71, 1.8, 6, D)); c.restore();
      }
    } },
  bone: { needs: 'Fikret Usta with Tekir above him', rank: 3, fits(s) { const f = all(s, 'f').find((p) => reached(s, p, 2).some((q) => q.t === 'c')); return f ? { f, c: reached(s, f, 2).find((q) => q.t === 'c') } : null; },
    text: () => 'Sabaha balık kalacaktı. Kılçık kaldı.', face: () => ['f', 0, 'shock'], light: (i, J, s, d) => same(i, d.f) && J > 0.95,
    draw(c, J, t, s, d) {
      const G = s.G, q = rect(G, d.c.cell), x = q.x - 14 > s.left + 6 ? q.x - 16 : q.x + q.w + 16, y0 = q.y + q.h * 0.5, k = clamp((J - 0.15) / 0.65, 0, 1), y = lerp(y0, G.y1 - 6, k * k); cue(s, J, 0.05, 'meow', 2); cue(s, J, 0.8, 'boing', 4); cue(s, J, 1, 'no');
      if (J > 0.15) { c.save(); c.translate(x, y); c.rotate(k < 1 ? J * 8 : 0.1); const u = 0.5 + G.ch / 300; c.scale(u, u); line(c, [[-14, 0], [14, 0]], 2.6, '#fff'); [-7, 0, 7].forEach((e) => line(c, [[e, -6], [e + 2, 0], [e, 6]], 2.2, '#fff')); poly(c, [[14, 0], [22, -7], [22, 7]], '#fff'); disc(c, -17, 0, 6, '#fff'); disc(c, -18, -1, 1.6, INK); c.restore(); }
      if (J > 0.95) over(c, s, d.f, 'Balığım!', size(s) * 0.85, J - 0.95);
    } },
  goal: { needs: 'Can', rank: 2, fits: (s) => { const p = one(s, 'k'); return p && { p }; }, text: () => 'Can rüyasında son dakikada gol attı.', face: () => ['k', 0, 'happy'],
    light: (i, J) => late(i, J), mood: (p) => (p.t === 'k' ? 'happy' : 'shock'),
    draw(c, J, t, s, d) { cue(s, J, 0.02, 'cheer'); cue(s, J, 0.5, 'mad'); over(c, s, d.p, 'Goool!', size(s) * 1.2, J, '#ffd34d'); [0.2, 0.38, 0.62, 0.8].forEach((f, i) => { const k = s.calm ? 0.6 : (J * 0.9 + i * 0.27) % 1, q = rect(s.G, d.p.cell); c.globalAlpha = Math.sin(k * Math.PI); poly(c, [[0, 0], [9, 3], [0, 8]].map((v) => [q.x + q.w * f + v[0], q.y + q.h * (0.35 + k * 0.4) + v[1]]), ['#ff6f8b', '#ffd34d', '#5ad1c8', '#a97bff'][i]); }); c.globalAlpha = 1; } },
  string: { needs: 'Selim with somebody on his floor', rank: 3, fits(s) { const p = all(s, 'm').find((x) => reached(s, x, 4).length); return p ? { p, row: Math.floor(p.cell / s.G.C), hear: reached(s, p, 4) } : null; },
    text: () => 'Selim’in sazının teli koptu. Duyan bir daha uyuyamadı.', face: () => ['m', 0, 'shock'], light: (i, J, s, d) => (same(i, d.p) || d.hear.some((p) => p.cell === i)) && J > 0.1, mood: (p) => (p.t === 'm' ? 'shock' : 'mad'),
    draw(c, J, t, s, d) { const p = d.p; cue(s, J, 0, 'twang'); cue(s, J, 0.35, 'mad'); over(c, s, p, 'Dınnn', size(s) * 1.1, J, '#7b45d6', '#fff'); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.5; c.lineTo(p.x + p.h * 0.3 + Math.cos(a) * i * 0.32, p.y - p.h * 0.6 - i * 0.6 + Math.sin(a) * i * 0.32 + (s.calm ? 0 : Math.sin(J * 30) * 2 * Math.exp(-J * 2))); } c.stroke(); } },
  lift: { needs: 'a house with a lift', rank: 2, fits: (s) => (s.level.lift !== undefined ? {} : null), text: () => 'Asansör uyuyamadı. Kat kat geziyor.', face: () => ['z', 0, 'shock'],
    light: (i, J, s) => !!s.at[i] && Math.abs(liftFloor(J, s.G.R) - Math.floor(i / s.G.C)) < 0.3,
    draw(c, J, t, s) { cue(s, J, 0.05, 'ding', 0, 0.91); const G = s.G, col = s.level.lift, f = (J % 0.91) / 0.91; say(c, s, 'Ding', colX(G, col) + G.cw + G.gaps[col] / 2, G.y0 + (liftFloor(J, G.R) + 0.3) * G.ch, size(s) * 0.8, f < 0.6 ? f : 0.6 - (f - 0.6) * 2.4); } },
  dance: { needs: 'Şükran Teyze with somebody below', rank: 3, fits(s) { const p = all(s, 'd').find((x) => reached(s, x, 1).length); return p ? { p, low: reached(s, p, 1) } : null; },
    text: () => 'Şükran Teyze uykusunda halay çekiyor. Hem de başta.', face: () => ['d', 0, 'happy'], light: (i, J, s, d) => same(i, d.p) || (J > 0.5 && d.low.some((p) => p.cell === i)), mood: (p) => (p.t === 'd' ? 'happy' : p.t === 'g' ? 'sleep' : 'mad'),
    draw(c, J, t, s, d) {
      const p = d.p, cols = ['#ff6f8b', '#ffd34d', '#5ad1c8', '#a97bff']; [0, 1, 2, 3].forEach((i) => cue(s, J, i * 0.35, i % 2 ? 1 : 4, i));
      redo(c, s, p, (q) => { const x = q.x + q.w / 2, y = q.y + q.h * 0.12; disc(c, x, y, q.h * 0.09, '#fff'); for (let i = 0; i < 6; i++) { const a = 0.4 + i * 0.47 + (s.calm ? 0 : Math.sin(t * 2) * 0.3); c.globalAlpha = 0.4; poly(c, [[x, y], [x + Math.cos(a) * 300, y + Math.sin(a) * 300], [x + Math.cos(a + 0.24) * 300, y + Math.sin(a + 0.24) * 300]], cols[i % 4]); } c.globalAlpha = 1; person(c, p, { m: 'sleep', t: s.calm ? 1 : t, act: !s.calm }); });
      if (!s.calm) d.low.forEach((x) => s.shake(x.cell, 0.35));
    } },
  quiet: { needs: 'Hüsnü Dede', rank: 3, fits: (s) => { const p = one(s, 'g'); return p && { p }; }, text: () => 'Gürültü kesildi. Hüsnü Dede uyandı.', face: () => ['g', 0, 'shock'], light: (i, J, s, d) => same(i, d.p) && J > 0.2,
    draw(c, J, t, s, d) { const p = d.p, z = size(s); cue(s, J, 0.2, 'no'); if (J < 1.2) over(c, s, p, 'Çok sessiz!', z * 0.95, J - 0.2); else over(c, s, p, 'Biri zıplasın.', z * 0.9, J - 1.2, '#ffd34d'); } },
  flood: { needs: 'Vakvak under Nermin Hanım', rank: 3, fits(s) { const w = all(s, 'w').find((p) => reached(s, p, 8).some((q) => q.t === 'o')); return w ? { p: reached(s, w, 8).find((q) => q.t === 'o') } : null; },
    text: () => 'Nermin Hanım musluğu açık unuttu. Vakvak’a havuz çıktı.', face: () => ['o', 0, 'happy'], light: (i, J, s, d) => same(i, d.p), mood: () => 'happy',
    draw(c, J, t, s, d) {
      const p = d.p, k = clamp(J / 1.1, 0, 1); cue(s, J, 0, 'pour'); cue(s, J, 0.6, 'pour'); cue(s, J, 1.1, 'glad'); s.redraw(p.cell);
      inFlat(c, s, p.cell, (q) => {
        const y = q.y + q.h - s.G.sl / 2 - q.h * 0.4 * k; c.save(); c.translate(p.x + (s.calm ? 0 : Math.sin(t * 0.9) * q.w * 0.16), y + p.h * 0.24 + (s.calm ? 0 : Math.sin(t * 3) * 2)); c.rotate(s.calm ? 0 : Math.sin(t * 3) * 0.06); c.scale(p.h / 100, p.h / 100); People.draw(c, 'o', { m: J > 0.8 ? 'happy' : 'calm', t: 1, v: p.v }); if (J > 1.1) { line(c, [[-6, -69], [30, -70]], 3, INK); box(c, 8, -74, 17, 11, 4, INK); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(11, -72, 5, 3); } c.restore();
        c.globalAlpha = 0.82; c.fillStyle = '#3f9fe8'; c.beginPath(); c.moveTo(q.x, q.y + q.h); for (let x = 0; x <= q.w; x += 6) c.lineTo(q.x + x, y + (s.calm ? 0 : Math.sin(x * 0.12 + t * 4) * 2)); c.lineTo(q.x + q.w, q.y + q.h); c.fill(); c.globalAlpha = 1;
      }); if (J > 1.1) say(c, s, 'Vak!', p.x, rect(s.G, p.cell).y, size(s), J - 1.1, '#ffd34d');
    } },
  courier: { needs: 'nothing', rank: 1, street: true, fits: () => ({}), text: () => 'Kurye geldi. Doğru zili bulamadı, hepsine bastı.', face: () => ['y', 0, 'calm'], light: (i, J) => late(i, J),
    draw(c, J, t, s) {
      const [x, y, h] = door(s), k = clamp(J / 0.3, 0, 1); [0.3, 0.9].forEach((w) => cue(s, J, w, 'bell')); c.save(); c.translate(lerp(-60, x, k), y); c.scale(h / 100, h / 100); People.draw(c, 'y', { m: 'happy', t: s.calm ? 1 : t, v: 0 }); box(c, 16, -44, 30, 26, 3, '#d9a35c'); c.fillStyle = RED; c.fillRect(28, -44, 6, 26); c.restore();
      callOut(c, s, 'Zırrr!', x + 0.42 * h, y, h, size(s) * 1.05, J - 0.3);
    } },
  dust: { needs: 'Halıcı Bekir with somebody below', rank: 3, fits(s) { const p = all(s, 'h').find((x) => s.people.some((q) => q.cell > x.cell && q.cell % s.G.C === x.cell % s.G.C)); return p ? { p, low: s.people.filter((q) => q.cell > p.cell && q.cell % s.G.C === p.cell % s.G.C) } : null; },
    text: () => 'Bekir halıyı gece silkeledi. Aşağısı hapşırıyor.', face: () => ['h', 0, 'happy'], light: (i, J, s, d) => same(i, d.p) || (J > 0.7 && d.low.some((p) => p.cell === i)), mood: (p) => (p.t === 'h' ? 'happy' : 'shock'),
    draw(c, J, t, s, d) {
      const q = rect(s.G, d.p.cell); cue(s, J, 0, 'pour'); cue(s, J, 0.75, 'sneeze'); cue(s, J, 1.35, 'sneeze');
      for (let i = 0; i < 26; i++) { const f = s.calm ? (i % 9) / 9 : (J * 0.6 + i * 0.137) % 1; if (J * 0.9 < f) continue; c.globalAlpha = 0.75 * (1 - f); disc(c, q.x + q.w * (0.08 + ((i * 37) % 84) / 100), lerp(q.y + q.h, s.G.y1 - 6, f), 3 + (i % 4) * 1.6, '#e8d8c0'); } c.globalAlpha = 1;
      d.low.forEach((x, i) => over(c, s, x, 'Hapşu!', size(s) * 0.9, J - 0.75 - i * 0.5));
    } },
  parrot: { needs: 'Paşa and a grandpa', rank: 3, fits(s) { const p = one(s, 'p'), g = all(s, 'g'); return p && g.length ? { p, g, hear: reached(s, p, 4) } : null; },
    text: (d) => (d.g.length > 1 ? 'Dedeler' : 'Dede') + ' horladı, Paşa öğrendi. Artık her gece tekrar var.', face: () => ['p', 0, 'calm'], light: (i, J, s, d) => (same(i, d.p) && J > 0.5) || (J > 0.9 && d.hear.some((p) => p.cell === i)), mood: (p) => (p.t === 'p' ? 'calm' : 'shock'),
    draw(c, J, t, s, d) { cue(s, J, 0, 'snore'); cue(s, J, 0.75, 'snore'); cue(s, J, 1.5, 'glad'); if (J < 0.8) d.g.forEach((x, i) => say(c, s, 'Hor', x.x, x.y - x.h, size(s) * 0.7, Math.min(J - i * 0.12, 0.8 - J), '#c9c2e6')); over(c, s, d.p, 'Horrr! Horrr!', size(s), J - 0.65, '#ffd34d'); } },
  ghost: { needs: 'Sevgi Hanım or Selim', rank: 2, fits: (s) => { const p = one(s, 'l') || one(s, 'm'); return p && { p }; }, text: (d) => name(d.p.t, 'in') + ' çarşafı uçtu. Mahalle hayalet sandı.', face: (d) => [d.p.t, d.p.v, 'shock'], light: (i, J) => late(i, J, 0.7) && i % 3 !== 1,
    draw(c, J, t, s) {
      const G = s.G; cue(s, J, 0.05, 'hoo'); cue(s, J, 0.8, 'mad'); const f = s.calm ? 0.55 : clamp(J / 1.5, 0, 1), x = lerp(G.x0 + G.hw * 0.2, s.right - 44, f), y = lerp(G.y0 + G.ch * 0.5, G.y0 - 4, f) + (s.calm ? 0 : Math.sin(t * 3.4) * 9), u = clamp(G.ch / 100, 0.75, 1.3);
      c.save(); c.translate(x, y); c.scale(u, u); c.rotate(s.calm ? 0 : Math.sin(t * 2.2) * 0.12); c.fillStyle = '#f4f1ff'; c.beginPath(); c.moveTo(-26, 34); c.bezierCurveTo(-34, -44, 34, -44, 26, 34); for (let i = 1; i <= 4; i++) c.quadraticCurveTo(26 - (i - 0.5) * 13, i % 2 ? 22 : 44, 26 - i * 13, 34); c.fill(); c.fillStyle = '#d8d2f0'; c.fillRect(12, -10, 4, 40); oval(c, -9, -6, 4.4, 6.4, INK); oval(c, 9, -6, 4.4, 6.4, INK); oval(c, 0, 9, 4, 5.4, INK); [-17, 17].forEach((e) => box(c, e - 2, -26, 4, 11, 1, '#ff8a2a')); c.restore();
    } },
  drum: { needs: 'no flat left empty', rank: 1, street: true, fits: (s) => (s.b.cells.every((i) => s.at[i]) ? {} : null), text: () => 'Boş daire kalmadı. Kapıdaki yeni kiracı davulcu.', face: () => ['n', 0, 'happy'], light: (i, J) => late(i, J, 0.5),
    draw(c, J, t, s) {
      const [x, y, h] = door(s), k = clamp(J / 0.4, 0, 1); [0.45, 0.85, 1.25, 1.45, 1.65].forEach((w) => cue(s, J, w, 'drum')); c.save(); c.translate(lerp(-70, x, k), y); c.scale(h / 100, h / 100); People.draw(c, 'n', { m: 'happy', t: s.calm ? 1 : t, v: 0, act: !s.calm }); c.restore();
      if (J > 0.45) { const f = s.calm ? 0.3 : (J - 0.45) % 0.4; callOut(c, s, 'Güm güm!', x + 0.32 * h, y, h, size(s) * 1.05, 0.3 - f * 0.1); if (!s.calm) s.b.cells.forEach((i) => s.shake(i, 0.4)); }
    } },
  howl: { needs: 'Karabaş', rank: 2, fits: (s) => { const p = one(s, 'x'); return p && { p }; }, text: () => 'Karabaş aya bir kez havladı. Bütün sokak cevap verdi.', face: () => ['x', 0, 'calm'], light: (i, J, s, d) => (same(i, d.p) ? J > 0.05 : late(i, J, 1)),
    mood: (p) => (p.t === 'x' ? 'happy' : 'shock'),
    draw(c, J, t, s, d) {
      const G = s.G, z = size(s); redo(c, s, d.p, () => person(c, d.p, { m: 'happy', act: true, t: s.calm ? 0.75 : 0.7 + J % 0.85 })); cue(s, J, 0.1, 'bark', 0); [0.8, 1.1, 1.45, 1.7].forEach((w, i) => cue(s, J, w, 'bark', i * 2 + 2)); over(c, s, d.p, 'Hav!', z * 1.15, J - 0.1, '#ffd34d');
      [[0.12, 0.62], [0.88, 0.3], [0.2, 0.12], [0.84, 0.72]].forEach((k, i) => { const w = J - 0.8 - i * 0.3; const x = lerp(s.left, s.right, k[0]), y = lerp(G.y0 - 20, G.y1, k[1]), near = Math.abs(x - d.p.x) < z * 4 && Math.abs(y - d.p.y + d.p.h * 1.15) < z * 3;      // an answer never sits on his own bark
        if (w > 0 && !near) say(c, s, 'Hav!', x, y, z * (0.62 + (i % 2) * 0.12), w, '#c9c2e6'); });
    } },
  lullaby: { needs: 'Defne', rank: 3, fits: (s) => { const p = one(s, 'e'); return p && { p }; }, text: () => 'Müzik bitti, Defne uyandı. Şimdi bütün bina ninni söylüyor.', face: () => ['e', 0, 'mad'], light: (i, J, s, d) => (same(i, d.p) ? J > 0.05 : late(i, J, 0.9)),
    mood: (p, J) => (p.t === 'e' ? (J < 2.6 ? 'mad' : 'sleep') : 'happy'),
    draw(c, J, t, s, d) {
      const p = d.p, z = size(s); cue(s, J, 0.05, 'cry'); [1, 1.35, 1.7, 2.05].forEach((w, i) => cue(s, J, w, 4, 3 - i)); if (J < 1.3) over(c, s, p, 'Ingaaa!', z * 1.1, Math.min(J - 0.05, 1.3 - J), '#ffd34d');
      if (J > 1) s.people.forEach((q, i) => { if (q === p || q.cell < 0) return; const f = s.calm ? 0.4 : (J * 0.55 + i * 0.23) % 1; c.globalAlpha = Math.sin(f * Math.PI); if (i % 2) words(c, 'Eee', q.x + q.h * 0.2, q.y - q.h * (0.85 + f * 0.35), z * 0.72, '#fff'); else glyph(c, 4, q.x + q.h * 0.26, q.y - q.h * (0.85 + f * 0.35), z * 0.42, '#ffd34d'); c.globalAlpha = 1; });
    } },
  bench: { needs: 'somebody stayed on the bench', rank: 3, fits: (s) => (s.outside.length ? { p: s.outside[0] } : null), text: (d) => name(d.p.t) + ' bankta kaldı. En sessiz yer orasıymış.', face: (d) => [d.p.t, d.p.v, 'happy'], light: (i, J) => late(i, J, 0.8) && i % 2 === 0,
    mood: () => 'mad', draw(c, J, t, s, d) { const z = size(s); cue(s, J, 0.2, 'snore', 0, 1.8); cue(s, J, 0.9, 'mad'); { const w = (Draw.measure(c, 'Oh be!', z) + z) / 2; shout(c, 'Oh be!', d.p.x + (s.wide ? d.p.h * 0.3 + 12 + w : 0), d.p.y - d.p.h * (s.wide ? 0.85 : 1.2), z, J - 0.2, { color: '#ffd34d', side: s.wide, left: 0, right: s.W, calm: s.calm }); } if (J > 0.9 && s.people.some((p) => p.cell >= 0)) { const p = s.people.filter((q) => q.cell >= 0 && q.cell % 2 === 0)[0]; if (p) over(c, s, p, 'Şşşt!', z * 0.85, J - 0.95); } } },
  sneeze: { needs: 'a house with an air shaft and two people beside it', rank: 3, fits(s) { if (s.level.shaft === undefined) return null; const l = inside(s).filter((p) => Rules.beside(s.b, p.cell) && human(p)); return l.length > 1 ? { p: l[l.length - 1], rest: l.slice(0, -1) } : null; },
    text: (d) => name(d.p.t) + ' aydınlığa hapşırdı. Her kat “Çok yaşa!” dedi.', face: (d) => [d.p.t, d.p.v, 'shock'], light: (i, J, s, d) => same(i, d.p) || (J > 0.7 && d.rest.some((p) => p.cell === i)), mood: (p, J, s, d) => (p === d.p ? 'shock' : 'happy'),
    draw(c, J, t, s, d) { const z = size(s); cue(s, J, 0.05, 'sneeze'); cue(s, J, 0.8, 'glad'); over(c, s, d.p, 'Hapşu!', z * 1.1, J - 0.05, '#ffd34d'); d.rest.forEach((p, i) => over(c, s, p, 'Çok yaşa!', z * 0.78, J - 0.8 - i * 0.28)); } },
  /* ---- who lives above, below and beside whom ---- */
  broom: { needs: 'two people one above the other', rank: 3,
    fits(s) { const l = inside(s).filter((p) => human(p) && above(s, p) && human(above(s, p)) && !s.b.slab[p.cell - s.G.C] && p.t !== 'h'), p = l.find((q) => q.t === 's') || l[0]; return p ? { p, up: above(s, p) } : null; },
    text: (d) => name(d.p.t) + ' tavana vurdu. Üst komşu “Girin!” dedi.', face: (d) => [d.up.t, d.up.v, 'happy'], light: (i, J, s, d) => same(i, d.p) || (same(i, d.up) && J > 0.85), mood: (p, J, s, d) => (p === d.p ? 'mad' : 'happy'),
    draw(c, J, t, s, d) { [0.1, 0.5].forEach((w) => cue(s, J, w, 1)); redo(c, s, d.p, (q) => { broom(c, s, d.p, q, J); person(c, d.p, { m: J > 1.5 ? 'shock' : 'mad', t: s.calm ? 1 : t, lookY: -1 }); }, false, 'calm'); if (!s.calm && J < 1) s.shake(d.up.cell, 0.2); const y = rect(s.G, d.p.cell).y; if (J < 1) say(c, s, 'Tık tık!', d.p.x - d.p.h * 0.2, y + s.G.ch * 0.16, size(s) * 0.8, J - 0.1, '#ffd34d'); cue(s, J, 0.95, 'glad'); over(c, s, d.up, 'Girin!', size(s) * 1.1, J - 0.95); } },
  beton: { needs: 'somebody under a thick floor, with a neighbour above it', rank: 3, fits(s) { const p = inside(s).find((q) => human(q) && s.b.slab[q.cell - s.G.C] && above(s, q)); return p ? { p, up: above(s, p) } : null; },
    text: (d) => name(d.p.t) + ' tavana vurdu. Beton kazandı.', face: (d) => [d.p.t, d.p.v, 'shock'], light: (i, J, s, d) => same(i, d.p), mood: (p, J) => (J < 1.1 ? 'mad' : 'shock'),
    draw(c, J, t, s, d) {
      const p = d.p, u = p.h / 100; [0.1, 0.5, 0.85].forEach((w) => cue(s, J, w, 'drop')); cue(s, J, 1.15, 'no');
      redo(c, s, p, (q) => {
        if (J < 1.1) broom(c, s, p, q, J); else { const f = clamp((J - 1.1) / 0.35, 0, 1), x = p.x + p.h * 0.36; line(c, [[x, p.y - p.h * 0.1], [x, p.y - p.h * 0.72]], 3.4 * u + 0.6, '#a87240'); c.save(); c.translate(lerp(x, p.x + 1, f), lerp(q.y + 14, p.y - p.h * 1.04, f * f)); c.rotate(f * TAU + 0.08); poly(c, [[-5 * u, -8 * u], [5 * u, -8 * u], [16 * u, 8 * u], [-16 * u, 8 * u]], '#e8b84a'); c.fillStyle = '#b3263a'; c.fillRect(-6 * u, -11 * u, 12 * u, 4 * u); c.restore(); }
        person(c, p, { m: J < 1.1 ? 'mad' : 'shock', t: s.calm ? 1 : t, lookY: -1 }); for (let i = 0; i < 9; i++) { const f = s.calm ? i / 9 : (J * 1.4 + i * 0.137) % 1; c.globalAlpha = 0.8 * (1 - f); disc(c, p.x + p.h * (0.36 + ((i * 37) % 50 - 25) / 100), q.y + 8 + f * q.h * 0.7, 1.4 + i % 3, '#cfc6d2'); } c.globalAlpha = 1;
      }, false, 'calm'); if (J < 1) flash(c, 'Tak!', p.x - p.h * 0.3, rect(s.G, p.cell).y + s.G.ch * 0.25, size(s) * 0.9, (J * 1.15) % 0.42); over(c, s, p, 'Kırıldı.', size(s) * 0.85, J - 1.7);
    } },
  umbrella: { needs: 'somebody directly under Nermin Hanım', rank: 3, fits(s) { for (const w of all(s, 'w')) { const p = below(s, w); if (p && p.t !== 'o' && p.t !== 'w' && p.t !== 'e' && !s.b.slab[w.cell]) return { w, p }; } return null; },
    text: (d) => 'Nermin Hanım çiçek suladı. ' + name(d.p.t) + ' şemsiyeyle uyuyor.', face: (d) => [d.p.t, d.p.v, 'sleep'], light: (i, J, s, d) => same(i, d.p) || (same(i, d.w) && J > 0.15), mood: (p, J, s, d) => (p === d.p ? 'sleep' : 'happy'),
    draw(c, J, t, s, d) {
      const p = d.p, u = p.h / 100, k = Draw.back((J - 0.55) / 0.3), up = p.t === 's' ? 74 : p.t === 'c' || p.t === 'x' ? 54 : 104; [0.1, 0.35, 0.9, 1.3].forEach((w) => cue(s, J, w, 8)); cue(s, J, 0.6, 'back');
      redo(c, s, p, (q) => {
        const top = p.y - up * u - 12 * u, x = p.x - (p.t === 's' ? 22 * u : 0); for (let i = 0; i < 8; i++) { const f = s.calm ? (i + 1) / 9 : (J * 1.5 + i * 0.381) % 1, dx = ((i * 37) % 80 - 40) / 100 * q.w * 0.9, dry = J > 0.6 && Math.abs(q.x + q.w / 2 + dx - x) < 44 * u; oval(c, q.x + q.w / 2 + dx, lerp(q.y + 8, dry ? top + 4 * u : p.y - 4, f), 2.2, 4, '#4fa9ea'); }
        if (J > 0.55) line(c, [[x + 3 * u, top], [x + (p.t === 's' ? 14 : 27) * u, p.y - 34 * u]], 3 * u, INK); person(c, p, { m: 'sleep', t: s.calm ? 1 : t, bare: true }); if (J > 0.55) { disc(c, x + (p.t === 's' ? 14 : 27) * u, p.y - 34 * u, 5 * u, (People.LOOKS[p.t][p.v % People.LOOKS[p.t].length] || {}).skin || '#eaa67b'); c.save(); c.translate(x, top + 14 * u); c.scale(k, k); const cols = ['#7b45d6', '#ffd34d', '#7b45d6', '#ffd34d', '#7b45d6']; cols.forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, -26 * u); c.quadraticCurveTo((-46 + i * 18.4) * u * 0.9, -22 * u, (-46 + i * 18.4) * u, 0); c.quadraticCurveTo((-36.8 + i * 18.4) * u, -6 * u, (-27.6 + i * 18.4) * u, 0); c.quadraticCurveTo((-27.6 + i * 18.4) * u * 0.9, -22 * u, 0, -26 * u); c.fill(); }); disc(c, 0, -27 * u, 3 * u, INK); c.restore(); }
      }, false, 'sleep');
    } },
  halay: { needs: 'Şükran Teyze and two more side by side on her floor', rank: 3,
    fits(s) { for (const d of all(s, 'd')) { const l = [d], cut = (i) => i % s.G.C === s.level.lift || i % s.G.C === s.level.shaft; for (let i = d.cell; (i + 1) % s.G.C && !cut(i) && at(s, i + 1); i++) l.push(at(s, i + 1)); for (let i = d.cell; i % s.G.C && !cut(i - 1) && at(s, i - 1); i--) l.unshift(at(s, i - 1)); if (l.length > 2) return { d, l }; } return null; },
    text: () => 'Şükran Teyze rüyasında bütün katı halaya kaldırdı.', face: () => ['d', 0, 'happy'], light: (i, J, s, d) => { const n = d.l.findIndex((p) => p.cell === i); return n >= 0 && J > 0.08 + Math.abs(n - d.l.indexOf(d.d)) * 0.35; }, mood: () => 'happy',
    draw(c, J, t, s, d) {
      const on = d.l.filter((p) => d.l.indexOf(p) >= 0 && J > 0.08 + Math.abs(d.l.indexOf(p) - d.l.indexOf(d.d)) * 0.35), b = s.calm ? 0.6 : J * 5.2, dx = Math.sin(b) * s.G.cw * 0.07, hop = Math.abs(Math.sin(b)) * s.G.ch * 0.05; [0, 0.3, 0.6, 0.9, 1.2, 1.5].forEach((w, i) => cue(s, J, w, i % 3 ? 4 : 1, i));
      on.forEach((p) => redo(c, s, p, () => person(c, p, { m: p.t === 's' ? 'happy' : 'happy', t: s.calm ? 1 : t, bare: true }, p.x + dx, p.y - hop)));
      on.forEach((p, i) => { const q = on[i + 1]; if (!q) return; const y = p.y - Math.min(p.h, q.h) * 0.36 - hop; c.save(); c.translate(dx, 0); line(c, [[p.x + p.h * 0.24, y], [(p.x + q.x) / 2, y - s.G.ch * 0.1], [q.x - q.h * 0.24, y]], 5, '#eaa67b'); disc(c, (p.x + q.x) / 2, y - s.G.ch * 0.1, 5.4, '#c98a5b'); c.restore(); });
      over(c, s, d.d, 'Hop!', size(s) * 1.1, s.calm ? 1 : (J % 1.2) - 0.05, '#ffd34d'); if (!s.calm) d.l.forEach((p) => { const q = below(s, p); if (q) s.shake(q.cell, 0.25); });
    } },
  tavla: { needs: 'two grandpas', rank: 3, fits: (s) => { const g = all(s, 'g'); return g.length > 1 ? { a: g[0], b: g[1] } : null; }, text: () => 'İki dede tavlaya oturdu. Zar sesi bile uyutamadı.', face: () => ['g', 0, 'happy'],
    light: (i, J, s, d) => same(i, d.a) || (same(i, d.b) && J > 0.2), mood: (p, J, s, d) => (J > 1.05 ? (p === d.a ? 'happy' : 'mad') : 'calm'),
    draw(c, J, t, s, d) {
      const f = clamp((J - 0.3) / 0.65, 0, 1), z = clamp(s.G.ch * 0.13, 11, 19); cue(s, J, 0.3, 'tick'); cue(s, J, 0.62, 'tick', 1); cue(s, J, 0.95, 'boing', 3); cue(s, J, 1.05, 'glad');
      [d.a, d.b].forEach((p) => { const u = p.h / 100; c.save(); c.translate(p.x, p.y); c.scale(u, u); box(c, -30, -26, 60, 5, 2, '#7a4522'); [-24, 20].forEach((x) => c.fillRect(x, -22, 4, 22)); box(c, -25, -34, 50, 9, 2, '#a85f30'); for (let i = 0; i < 6; i++) poly(c, [[-22 + i * 8, -26], [-16 + i * 8, -26], [-19 + i * 8, -33]], i % 2 ? '#fff6e6' : '#3a1c08'); c.restore(); });
      [0, 1].forEach((i) => { const x = lerp(d.a.x, d.b.x + (i ? 1 : -1) * z * 0.75, f), y = lerp(d.a.y, d.b.y, f) - d.a.h * 0.38 - Math.sin(f * Math.PI) * s.G.ch * 0.55; c.save(); c.translate(x, y); c.rotate(f < 1 ? J * 9 + i : 0.12 - i * 0.24); box(c, -z / 2, -z / 2, z, z, z * 0.22, '#fff'); [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]].forEach((q) => disc(c, q[0] * z * 0.24, q[1] * z * 0.26, z * 0.1, RED)); c.restore(); });
      over(c, s, d.a, 'Düşeş!', size(s) * 1.1, J - 1.05, '#ffd34d'); over(c, s, d.b, 'Yine mi!', size(s) * 0.85, J - 1.4);
    } },
  duet: { needs: 'two who snore, on different floors or side by side', rank: 3, fits(s) { const l = s.people.filter((p) => p.cell >= 0 && (p.t === 's' || p.t === 'g')); return l.length > 1 ? { a: l[0], b: l[l.length - 1] } : null; },
    text: () => 'Biri sordu, öteki cevap verdi. İkisi de horluyor.', face: (d) => [d.a.t, d.a.v, 'sleep'], light: (i, J, s, d) => same(i, d.a) || (same(i, d.b) && J > 0.75), mood: () => 'sleep',
    draw(c, J, t, s, d) { const r = s.calm ? 9 : J % 2.6, z = size(s); cue(s, J, 0, 'snore', 0, 2.6); cue(s, J, 0.8, 'snore', 0, 2.6); over(c, s, d.a, 'Horrr?', z * 1.15, r); over(c, s, d.b, 'Horrr.', z * 1.15, r - 0.8, '#ffd34d'); } },
  lap: { needs: 'Tekir next to Nuri Bey', rank: 3, fits(s) { for (const p of all(s, 's')) { const q = [above(s, p), below(s, p), ...beside(s, p)].find((x) => x && x.t === 'c'); if (q) return { p, q }; } return null; },
    text: () => 'Tekir yumuşak bir yatak buldu. Adı Nuri Bey.', face: (d) => ['c', d.q.v, 'sleep'], light: (i, J, s, d) => same(i, d.p), mood: (p, J) => (J > 0.75 && J < 1.5 ? 'shock' : 'sleep'),
    draw(c, J, t, s, d) {
      const f = clamp(J / 0.7, 0, 1), p = d.p, u = p.h / 100, x1 = p.x + 14 * u, y1 = p.y - 51 * u; away(c, s, d.q); cue(s, J, 0.7, 'drop'); cue(s, J, 1.6, 'meow', -4);
      inFlat(c, s, p.cell, () => { if (J < 0.75 || J > 1.5) return; furniture(c, s, p, rect(s.G, p.cell), 'sleep'); }); c.save(); if (f < 1) { c.translate(lerp(d.q.x, x1, f), lerp(d.q.y - 20, y1, f) - Math.sin(f * Math.PI) * s.G.ch * 0.3); c.scale(u * 0.72, u * 0.72); People.draw(c, 'c', { m: 'held', t, v: d.q.v }); }
      else { const sq = s.calm ? 0 : Math.exp(-(J - 0.7) * 6) * Math.cos((J - 0.7) * 22) * 0.25; c.translate(x1, y1 + 3); c.scale(u * 0.8 * (1 + sq), u * 0.8 * (1 - sq)); People.draw(c, 'c', { m: 'sleep', room: true, bare: true, t: s.calm ? 1 : t, v: d.q.v }); } c.restore(); if (J > 0.75) over(c, s, { x: p.x - p.h * 0.1, y: p.y, h: p.h * 0.92 }, J < 1.5 ? 'Uf!' : 'Mırrr', size(s) * 0.95, J < 1.5 ? J - 0.75 : J - 1.5, J < 1.5 ? '' : '#ffd34d');
    } },
  dribble: { needs: 'Can above a grandpa', rank: 3, fits(s) { const k = all(s, 'k').find((p) => reached(s, p, 1).some((q) => q.t === 'g')); return k ? { k, g: reached(s, k, 1).find((q) => q.t === 'g') } : null; },
    text: () => 'Can uykusunda top sektiriyor. Dede ninni sanıyor.', face: () => ['g', 0, 'sleep'], light: (i, J, s, d) => same(i, d.k) || (same(i, d.g) && J > 0.4), mood: () => 'sleep',
    draw(c, J, t, s, d) {
      const k = d.k, n = s.calm ? 0.3 : (J * 1.9) % 1, hit = J * 1.9 % 1; [0.26, 0.79, 1.31, 1.84].forEach((w) => cue(s, J, w, 1)); redo(c, s, k, () => { const y = Math.abs(n * 2 - 1); person(c, k, { m: 'sleep', t: s.calm ? 1 : t, bare: true, lost: true }); People.football(c, k.x + k.h * 0.36, k.y - 7 - y * k.h * 0.36, k.h * 0.1, J * 6); });
      if (!s.calm) flash(c, 'Pat', k.x + k.h * 0.1, k.y - k.h * 0.12, size(s) * 0.7, (hit + 0.5) % 1 * 0.5); if (!s.calm) s.shake(d.g.cell, 0.14); for (let i = 0; i < 3; i++) { const f = s.calm ? 0.3 + i * 0.2 : (J * 0.7 + i / 3) % 1; if (J < 0.5) continue; c.globalAlpha = Math.sin(f * Math.PI); heart(c, d.g.x + d.g.h * (0.3 + Math.sin(f * 5 + i) * 0.07), d.g.y - d.g.h * (0.75 + f * 0.35), size(s) * 0.26); } c.globalAlpha = 1;
    } },
  bury: { needs: 'Karabaş and Halıcı Bekir', rank: 3, fits: (s) => { const x = one(s, 'x'), h = one(s, 'h'); return x && h ? { x, h } : null; }, text: () => 'Karabaş kemiğini kırk halının altına gömdü. Bulamıyor.', face: () => ['x', 0, 'hope'], light: (i, J, s, d) => same(i, d.h), mood: () => 'shock',
    draw(c, J, t, s, d) {
      const p = d.h, u = p.h / 100, dig = s.calm ? 0.3 : Math.sin(J * 22); away(c, s, d.x); [0.1, 0.5, 0.9].forEach((w) => cue(s, J, w, 2)); cue(s, J, 1.4, 'bark'); const cols = ['#b3263a', '#2a4f9a', '#1f9d8b', '#e8a13a'];
      redo(c, s, p, (q) => {
        person(c, p, { m: 'shock', t: s.calm ? 1 : t, look: 1, bare: true }, q.x + q.w * 0.24); const x = q.x + q.w * 0.66; for (let i = 0; i < 4; i++) box(c, x - (30 - i * 2) * u + (i % 2 ? 4 : -3) * u, p.y - (8 + i * 6) * u, (60 - i * 4) * u, 7 * u, 2, cols[i]);
        c.save(); c.translate(x, p.y - 22 * u); c.rotate(0.42 + dig * 0.05); c.scale(u * 0.72, u * 0.72); People.draw(c, 'x', { m: J > 1.4 ? 'sad' : 'happy', t: s.calm ? 1 : t, v: d.x.v }); c.restore(); box(c, x - 31 * u, p.y - 28 * u, 62 * u, 9 * u, 3, '#c43a4c');
        for (let i = 0; i < 4; i++) { const f = s.calm ? 0.35 + i * 0.12 : (J * 1.1 + i * 0.25) % 1; if (J < i * 0.2) continue; c.save(); c.translate(x - (10 + f * 70) * u * (i % 2 ? 1 : 0.6), p.y - (30 + Math.sin(f * Math.PI) * 55) * u); c.rotate(f * 5 + i); box(c, -13 * u, -4 * u, 26 * u, 9 * u, 2, cols[i]); c.fillStyle = '#ffd34d'; c.fillRect(-9 * u, -1 * u, 18 * u, 2 * u); c.restore(); }
      }); over(c, s, { x: p.x + p.h * 0.1, y: p.y, h: p.h * 0.95 }, J > 1.4 ? 'Hav?' : 'Halılarım!', size(s) * 0.85, J > 1.4 ? J - 1.4 : J - 0.4, J > 1.4 ? '#ffd34d' : '');
    } },
  truce: { needs: 'Karabaş and Tekir', rank: 3, fits: (s) => { const x = one(s, 'x'), q = one(s, 'c'); return x && q ? { x, q } : null; }, text: () => 'Karabaş ile Tekir barıştı. Sabah yine kavga var.', face: () => ['c', 0, 'sleep'], light: (i, J, s, d) => same(i, d.x) || (same(i, d.q) && J < 0.25), mood: () => 'sleep',
    draw(c, J, t, s, d) { const p = d.x, u = p.h / 100, f = soft((J - 0.2) / 0.6), T = s.calm ? 1 : t; cue(s, J, 0.25, 'meow', -2); cue(s, J, 1, 'glad'); if (J > 0.25) away(c, s, d.q); if (J > 0.2) { const x = lerp(d.q.x, p.x + 16 * u, f), y = lerp(d.q.y, p.y - 28 * u, f) - Math.sin(f * Math.PI) * s.G.ch * 0.4; c.save(); c.translate(x, y); c.scale(u * 0.7, u * 0.7); People.draw(c, 'c', f < 1 ? { m: 'held', t: T, v: d.q.v } : { m: 'sleep', room: true, bare: true, t: T, v: d.q.v }); c.restore(); } if (J > 1) for (let i = 0; i < 2; i++) { const g = s.calm ? 0.4 + i * 0.2 : (J * 0.6 + i / 2) % 1; c.globalAlpha = Math.sin(g * Math.PI); heart(c, p.x + p.h * (0.2 - i * 0.3), p.y - p.h * (0.6 + g * 0.45), size(s) * 0.34); } c.globalAlpha = 1; } },
  echo: { needs: 'Paşa and Can', rank: 3, fits: (s) => { const p = one(s, 'p'), k = one(s, 'k'); return p && k ? { p, k } : null; }, text: () => 'Paşa “Gol!” diye bağırdı. Can yataktan fırladı.', face: () => ['p', 0, 'calm'],
    light: (i, J, s, d) => same(i, d.p) || (same(i, d.k) && J > 0.7), mood: (p) => (p.t === 'p' ? 'shock' : 'happy'),
    draw(c, J, t, s, d) { const k = d.k, y = s.calm ? 0 : Math.abs(Math.sin(J * 6)) * s.G.ch * 0.12; cue(s, J, 0.05, 'cheer'); cue(s, J, 0.75, 'boing', 3); over(c, s, d.p, 'Goool!', size(s) * 1.25, J - 0.05, '#ffd34d'); if (J > 0.7) { redo(c, s, k, () => { person(c, k, { m: 'shock', of: 0, t: s.calm ? 1 : t }, k.x, k.y - y); }); over(c, s, k, 'Nerede?', size(s) * 0.95, J - 0.95); } } },
  gift: { needs: 'Can and Defne', rank: 3, fits: (s) => { const k = one(s, 'k'), e = one(s, 'e'); return k && e ? { k, e } : null; }, text: () => 'Can’ın topu Defne’ye kaçtı. Defne geri vermiyor.', face: () => ['e', 0, 'happy'],
    light: (i, J, s, d) => same(i, d.k) || (same(i, d.e) && J > 0.6), mood: (p, J) => (p.t === 'e' ? 'happy' : J < 0.3 ? 'happy' : 'sad'),
    draw(c, J, t, s, d) { const f = soft((J - 0.15) / 0.65), e = d.e, y1 = e.y - e.h * 0.98 - (s.calm || J < 0.8 ? 0 : Math.abs(Math.sin(J * 7)) * e.h * 0.16); cue(s, J, 0.15, 'boing', 4); cue(s, J, 0.8, 'boing', 6); cue(s, J, 0.9, 'glad'); redo(c, s, d.k, () => person(c, d.k, { m: J < 0.3 ? 'happy' : 'sad', t: s.calm ? 1 : t, lost: true })); People.football(c, lerp(d.k.x + d.k.h * 0.35, e.x - e.h * 0.06, f), J < 0.8 ? lerp(d.k.y - 8, e.y - e.h * 0.98, f) - Math.sin(f * Math.PI) * s.G.ch * 0.6 : y1, e.h * 0.12, J * 6); over(c, s, d.k, 'Topum!', size(s) * 0.9, J - 0.5); if (J > 1.15) say(c, s, 'Agu!', e.x + e.h * 0.3, e.y - e.h * 1.25, size(s), J - 1.15, '#ffd34d'); } },
  hush: { needs: 'Paşa and Defne', rank: 3, fits: (s) => { const p = one(s, 'p'), e = one(s, 'e'); return p && e ? { p, e } : null; }, text: () => 'Paşa ninni söyledi. Önce kendisi uyudu.', face: () => ['p', 0, 'sleep'], light: (i, J, s, d) => same(i, d.p) || same(i, d.e),
    mood: (p, J) => (p.t === 'e' ? (J > 1.5 ? 'hope' : 'calm') : J < 1.15 ? 'happy' : 'sleep'),
    draw(c, J, t, s, d) { const p = d.p; [0.05, 0.35, 0.65].forEach((w, i) => cue(s, J, w, 4, 2 - i)); cue(s, J, 1.25, 'snore'); if (J < 1.15) { redo(c, s, p, () => person(c, p, { m: 'happy', act: true, t: s.calm ? 1 : t })); over(c, s, p, 'Eee eee', size(s) * 0.95, J - 0.05, '#ffd34d'); } else { over(c, s, p, 'Horrr', size(s) * 1.05, J - 1.2); over(c, s, d.e, 'Agu?', size(s) * 0.9, J - 1.6, '#ffd34d'); } } },
  basket: { needs: 'somebody above Fikret Usta whom the smell reaches', rank: 3, fits(s) { for (const f of all(s, 'f')) { const u = reached(s, f, 2).find((q) => q.cell % s.G.C === f.cell % s.G.C && (human(q) || q.t === 'c')); if (u) return { f, u }; } return null; },
    text: (d) => (d.u.t === 'c' ? 'Tekir merdiveni beklemedi. Sepetle balığa iniyor.' : name(d.u.t) + ' sepet sarkıttı. Gece yarısı balık var.'), face: (d) => [d.u.t, d.u.v, 'happy'], light: (i, J, s, d) => same(i, d.u) || (same(i, d.f) && J > 0.6), mood: (p, J, s, d) => (p === d.u ? (J > 1.6 ? 'happy' : 'hope') : J > 1.2 ? 'happy' : 'calm'),
    draw(c, J, t, s, d) {
      const q0 = rect(s.G, d.u.cell), q1 = rect(s.G, d.f.cell), cat = d.u.t === 'c', x = q0.x + q0.w * 0.74, z = clamp(s.G.ch * 0.2, 15, 30), y0 = q0.y + q0.h * 0.44, y1 = q1.y + q1.h * 0.72, k = cat ? soft((J - 0.15) / 1.1) : soft((J - 0.1) / 0.7) - soft((J - 1.1) / 0.8), y = lerp(y0 + z, y1, k), sw = s.calm ? 0 : Math.sin(J * 5) * 3 * k; cue(s, J, 0.1, 'lift'); cue(s, J, cat ? 1.25 : 0.95, 'drop'); cue(s, J, 1.7, cat ? 'meow' : 'glad', 3); if (cat) away(c, s, d.u);
      line(c, [[x, q0.y + q0.h * 0.3], [x + sw, y - z * 0.9]], 2, '#fff1cf'); c.save(); c.translate(x + sw, y); c.rotate(sw * 0.02); arc(c, 0, -z * 0.1, z * 0.78, Math.PI, TAU, 2.6, '#c98a4b');
      if (cat) { c.save(); c.translate(0, z * 0.35); c.scale(z / 42, z / 42); People.draw(c, 'c', { m: J > 1.3 ? 'happy' : 'hope', t: s.calm ? 1 : t, v: d.u.v, lookY: 1 }); c.restore(); } else if (J > 1) { [-0.24, 0.24].forEach((r) => { c.save(); c.translate(r * z, -z * 0.12); c.rotate(-1.2 + r); oval(c, 0, 0, z * 0.5, z * 0.2, '#9fc3d8'); poly(c, [[-z * 0.42, 0], [-z * 0.7, -z * 0.2], [-z * 0.7, z * 0.2]], '#6f9ab5'); disc(c, z * 0.3, -z * 0.03, z * 0.06, INK); c.restore(); }); }
      poly(c, [[-z * 0.86, -z * 0.12], [z * 0.86, -z * 0.12], [z * 0.62, z * 0.72], [-z * 0.62, z * 0.72]], '#c98a4b'); c.fillStyle = '#a56d33'; c.fillRect(-z * 0.8, z * 0.14, z * 1.6, z * 0.12); c.fillRect(-z * 0.72, z * 0.42, z * 1.44, z * 0.12); c.restore(); if (J > 1.25 && cat) over(c, s, d.f, 'Buyur Tekir!', size(s) * 0.85, J - 1.35);
    } },
  whisper: { needs: 'a house with an air shaft and neighbours beside it on two floors', rank: 3, fits(s) { if (s.level.shaft === undefined) return null; const l = inside(s).filter((p) => human(p) && Rules.beside(s.b, p.cell)).sort((a, b) => b.cell - a.cell), rows = []; l.forEach((p) => { const r = Math.floor(p.cell / s.G.C); if (!rows.some((q) => Math.floor(q.cell / s.G.C) === r)) rows.push(p); }); return rows.length > 1 ? { l: rows } : null; },
    text: () => 'Aydınlıktan tuz istendi. Üst kata kaz olarak vardı.', face: (d) => [d.l[d.l.length - 1].t, d.l[d.l.length - 1].v, 'shock'], light: (i, J, s, d) => { const n = d.l.findIndex((p) => p.cell === i); return n >= 0 && J > n * 0.6; }, mood: (p, J, s, d) => (p === d.l[d.l.length - 1] ? 'shock' : 'calm'),
    draw(c, J, t, s, d) { const n = d.l.length, W = n > 2 ? ['Tuz var mı?', 'Toz var mı?', 'Kaz mı var?', 'Kaz mı varmış?'] : ['Tuz var mı?', 'Kaz mı var?']; d.l.forEach((p, i) => { cue(s, J, 0.05 + i * 0.6, i === n - 1 ? 'glad' : 'tick'); over(c, s, p, W[i], size(s) * (i === n - 1 ? 1 : 0.8), J - 0.05 - i * 0.6, i === n - 1 ? '#ffd34d' : ''); }); } },
  pillows: { needs: 'two boys', rank: 3, fits: (s) => { const k = all(s, 'k'); return k.length > 1 ? { a: k[0], b: k[1] } : null; }, text: () => 'İki Can yastık savaşı yaptı. Yastıklar kaybetti.', face: () => ['k', 1, 'happy'], light: (i, J, s, d) => same(i, d.a) || same(i, d.b), mood: (p, J, s, d) => (Math.floor(J / 0.55) % 2 === (p === d.a ? 0 : 1) ? 'happy' : 'shock'),
    draw(c, J, t, s, d) {
      const R = 0.55, n = Math.floor(J / R), f = s.calm ? 0.5 : (J % R) / R, [a, b] = n % 2 ? [d.b, d.a] : [d.a, d.b], z = s.G.hc * 0.3; [0, 1, 2, 3].forEach((i) => cue(s, J, (i + 1) * R, 'drop')); const x = lerp(a.x, b.x, f), y = lerp(a.y, b.y, f) - a.h * 0.6 - Math.sin(f * Math.PI) * s.G.ch * 0.4;
      c.save(); c.translate(x, y); c.rotate(J * 9); box(c, -z / 2, -z * 0.34, z, z * 0.68, z * 0.24, '#fff'); [[-1, -1], [1, 1], [-1, 1], [1, -1]].forEach((q) => disc(c, q[0] * z * 0.44, q[1] * z * 0.28, z * 0.09, '#dfe9f5')); c.restore();
      for (let i = 0; i < 22; i++) { const w = J - R * (1 + i % 3); if (w < 0) continue; const p = i % 2 ? d.a : d.b, g = Math.min(1, w / 1.6), side = ((i * 53) % 100 - 50) / 50; c.save(); c.translate(p.x + side * s.G.cw * 0.42 * Math.min(1, w * 3), p.y - p.h * 0.9 + g * p.h * 0.85 + Math.sin(w * 5 + i) * 3); c.rotate(i + (s.calm ? 0 : Math.sin(w * 4 + i))); oval(c, 0, 0, 5.4, 1.9, '#fff'); c.restore(); }
    } },
  clap: { needs: 'Selim with a neighbour behind the wall', rank: 3, fits(s) { for (const m of all(s, 'm')) { const p = reached(s, m, 4).filter(human)[0]; if (p && p.t !== 'm') return { m, p }; } return null; }, text: (d) => 'Selim uykusunda çaldı. ' + name(d.p.t) + ' uykusunda alkışladı.', face: (d) => [d.p.t, d.p.v, 'sleep'],
    light: (i, J, s, d) => same(i, d.m) || (same(i, d.p) && J > 0.8), mood: () => 'sleep',
    draw(c, J, t, s, d) {
      const m = d.m, p = d.p, z = size(s); [0.05, 0.28, 0.5].forEach((w, i) => cue(s, J, w, 4, i)); [1, 1.25, 1.5].forEach((w) => cue(s, J, w, 'tick', 0)); redo(c, s, m, () => person(c, m, { m: 'sleep', act: true, t: s.calm ? 1 : t }), false, 'calm'); for (let i = 0; i < 3; i++) { const f = s.calm ? 0.3 + i * 0.2 : (J * 0.9 + i / 3) % 1; c.globalAlpha = Math.sin(f * Math.PI); glyph(c, 4, lerp(m.x, p.x, f * 0.8), m.y - m.h * (0.95 + Math.sin(f * 6 + i) * 0.1), z * 0.42, '#ffd34d'); } c.globalAlpha = 1;
      if (J > 0.8) { const g = s.calm ? 0.5 : Math.abs(Math.sin(J * 9)), u = p.h / 100, skin = (People.LOOKS[p.t][p.v % People.LOOKS[p.t].length] || {}).skin || '#eaa67b'; [-1, 1].forEach((q) => { c.save(); c.translate(p.x + q * (4 + g * 10) * u, p.y - 40 * u); c.rotate(q * 0.3); oval(c, 0, 0, 6 * u, 10 * u, q < 0 ? skin : Draw.dark(skin, 0.18)); c.restore(); }); over(c, s, p, 'Şak şak!', z * 0.95, J - 0.95, '#ffd34d'); }
    } },
  /* ---- about one of them ---- */
  sock: { needs: 'Sevgi Hanım', rank: 2, street: true, fits: (s) => { const p = one(s, 'l'); return p && { p }; }, text: () => 'Sevgi Hanım’ın çorabı uçtu. Bekçiye yeni şapka oldu.', face: () => ['z', 0, 'shock'], light: (i, J, s, d) => same(i, d.p) && J < 1.7, mood: (p, J) => (J > 0.4 ? 'shock' : 'calm'),
    draw(c, J, t, s, d) {
      const [x, y, h] = door(s), q = rect(s.G, d.p.cell), f = clamp((J - 0.1) / 1.15, 0, 1), sw = s.calm ? 0 : Math.sin(J * 5) * 16 * (1 - f), hx = x, hy = y - h * 1.05, u = h / 100 * 1.15; cue(s, J, 0.1, 2); cue(s, J, 1.25, 'boing', 5);
      stranger(c, s, 'z', x, y, h, { m: J < 1.25 ? 'calm' : J < 1.7 ? 'shock' : 'happy', lookY: J < 1.5 ? -1 : 0, t: s.calm ? 1 : t }); c.save(); c.translate(lerp(q.x + q.w * 0.5, hx, soft(f)) + sw, lerp(q.y + q.h * 0.35, hy, f)); c.rotate(f < 1 ? sw * 0.05 : 0); c.scale(u, u);
      c.strokeStyle = '#ff6f8b'; c.lineWidth = 17; c.lineCap = 'butt'; c.lineJoin = 'round'; c.beginPath(); if (f < 1) { c.moveTo(0, -24); c.lineTo(0, 6); c.lineTo(17, 13); } else { c.moveTo(0, 14); c.lineTo(0, -16); c.lineTo(19, -24); } c.stroke(); disc(c, f < 1 ? 17 : 19, f < 1 ? 13 : -24, 8.4, '#ff6f8b'); c.fillStyle = '#fff6e6'; (f < 1 ? [-20, -10] : [10, 0]).forEach((v) => c.fillRect(-8.5, v - 2, 17, 4.6)); c.restore();
      if (J > 1.5) { if (s.wide) say(c, s, 'Sıcacık.', x, y - h * 1.5, size(s) * 0.85, J - 1.5, '#ffd34d'); else say(c, s, 'Sıcacık.', x + h * 0.95, y - h * 0.8, size(s) * 0.85, J - 1.5, '#ffd34d', INK, true); }
    } },
  sheep: { needs: 'Nuri Bey', rank: 2, cock: true, fits: (s) => { const p = one(s, 's'); return p && { p }; }, text: () => 'Nuri Bey koyun sayıyor. Dördüncüsü biraz farklı.', face: () => ['r', 0, 'calm'], light: (i, J, s, d) => same(i, d.p), mood: (p, J) => (J > 1.5 ? 'shock' : 'calm'),
    draw(c, J, t, s, d) {
      const G = s.G, h = clamp(G.hc * 0.62, 30, 64), x0 = Math.max(s.left - h * 0.4, G.x0 - h * 1.1), x1 = Math.min(s.right + h * 0.4, G.x0 + G.hw + h * 1.1), L = 1.7, best = tops(s).map((i) => rect(G, i)), yAt = (x) => { const q = best.find((r) => x >= r.x && x < r.x + r.w); return q ? q.y - 9 : undefined; };
      for (let i = 0; i < 4; i++) {
        const f = s.calm ? 0.2 + (3 - i) * 0.2 : (J - i * 0.42) / L; if (f < 0 || f > 1) continue; cue(s, J, i * 0.42 + 0.35, i < 3 ? 'baa' : 'crow'); const x = lerp(x0, x1, f), n = 4, hop = (f * n) % 1, a = yAt(lerp(x0, x1, Math.floor(f * n) / n)), b = yAt(lerp(x0, x1, Math.min(1, (Math.floor(f * n) + 1) / n))), low = G.y0 + G.ch * 0.4, y = lerp(a === undefined ? low : a, b === undefined ? low : b, hop) - Math.sin(hop * Math.PI) * h * 0.55;
        c.save(); c.globalAlpha = Math.min(1, f * 6, (1 - f) * 6); c.translate(x, y); c.scale(h / 78, h / 78); if (i < 3) People.draw(c, 'u', { t, m: 'calm', jump: hop }); else { c.scale(0.86, 0.86); People.draw(c, 'r', { t, m: 'calm', look: -1 }); } c.restore();
      }
      const n = s.calm ? 3 : Math.min(3, Math.floor((J - 0.3) / 0.42)); if (n >= 0) over(c, s, d.p, ['1', '2', '3', 'Dört?'][n], size(s) * (n === 3 ? 1.1 : 1.2), s.calm ? 1 : J - 0.3 - n * 0.42, n === 3 ? '#ffd34d' : '');
    } },
  hoover: { needs: 'Sevgi Hanım with neighbours', rank: 2, fits: (s) => { const p = one(s, 'l'), n = p && [below(s, p), above(s, p), ...beside(s, p)].filter(Boolean); return p && n.length ? { p, n } : null; }, text: () => 'Sevgi Hanım’ın uykusu kaçtı. Komşularınki de.', face: () => ['l', 0, 'happy'], light: (i, J, s, d) => same(i, d.p) || (J > 0.65 && d.n.some((p) => p.cell === i)), mood: (p, J, s, d) => (p === d.p ? 'happy' : 'mad'),
    draw(c, J, t, s, d) {
      const p = d.p, u = p.h / 100, sw = s.calm ? 0 : Math.sin(J * 4.4); [0, 0.5, 1, 1.5].forEach((w) => cue(s, J, w, 'hoover'));
      redo(c, s, p, (q) => { const x = p.x - q.w * 0.14 + sw * q.w * 0.12, nx = x + (46 + sw * 6) * u; c.save(); c.translate(x - 36 * u, p.y); c.scale(u, u); box(c, -17, -25, 36, 21, 9, '#e2412e'); box(c, -8, -29, 16, 6, 3, '#b3263a'); disc(c, -9, -5, 5, INK); disc(c, 11, -5, 5, INK); c.restore(); c.strokeStyle = '#6b6b78'; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(x - 30 * u, p.y - 26 * u); c.quadraticCurveTo(x - 6 * u, p.y - 70 * u, x + 20 * u, p.y - 44 * u); c.stroke(); person(c, p, { m: 'happy', t: s.calm ? 1 : t, bare: true, room: false }, x); line(c, [[x + 18 * u, p.y - 46 * u], [nx, p.y - 7 * u]], 4 * u, '#6b6b78'); box(c, nx - 6 * u, p.y - 9 * u, 24 * u, 8 * u, 3, INK); for (let i = 0; i < 4; i++) { const f = s.calm ? 0.3 : (J * 3 + i / 4) % 1; disc(c, nx + (26 - f * 14) * u + i * 2, p.y - (3 + i * 3) * u, 1.6, 'rgba(120,90,60,' + (1 - f) + ')'); } });
      over(c, s, p, 'Vııın!', size(s) * 1.1, J - 0.1, '#ffd34d'); if (!s.calm) s.shake(p.cell, 0.2);
    } },
  chimney: { needs: 'Fikret Usta', rank: 2, fits: (s) => { const p = one(s, 'f'); return p && { p }; }, text: () => 'Balık bacadan kaçtı. Fikret Usta el sallıyor.', face: () => ['f', 0, 'sad'], light: (i, J, s, d) => same(i, d.p), mood: () => 'sad',
    draw(c, J, t, s, d) {
      const G = s.G, col = d.p.cell % G.C, top = rect(G, tops(s).find((i) => i % G.C === col)), x0 = top.x + top.w * 0.87, y0 = top.y - 18, f = soft(J / 2), x = lerp(x0, clamp(x0 - top.w * 1.2, s.left + 50, s.right - 60), f), z = clamp(G.ch / 90, 0.7, 1.3) * (0.5 + f * 0.7), y = Math.max(G.box.y + 25 * z, y0 - f * 52), wag = s.calm ? 0 : Math.sin(J * 9); cue(s, J, 0, 2); cue(s, J, 0.5, 2, 1); cue(s, J, 1, 2, 2);
      for (let i = 0; i < 9; i++) { const g = i / 9; disc(c, lerp(x0, x + 20 * z, g) + Math.sin(g * 9 + J * 3) * 4, lerp(y0 + 10, y, g), 3 + g * 5, 'rgba(230,222,250,' + 0.5 * (1 - g * 0.3) * (1 - f * 0.6) + ')'); }
      c.save(); c.translate(x, y); c.scale(z, z); c.rotate(wag * 0.05); const S = '#ece6ff'; c.save(); c.translate(28, 0); c.rotate(wag * 0.3); poly(c, [[0, 0], [22, -17], [17, 0], [22, 17]], S); c.restore(); oval(c, 0, 0, 34, 17, S); poly(c, [[-6, -14], [10, -27], [14, -12]], S); oval(c, 6, 5, 9, 5, '#cfc4f0', 0.4 + wag * 0.3); disc(c, -19, -4, 4, INK); disc(c, -20.4, -5.4, 1.4, '#fff'); arc(c, -25, 3, 5, 0.1, 1.5, 2, INK); c.restore(); over(c, s, d.p, 'Güle güle!', size(s) * 0.85, J - 0.75);
    } },
  rug: { needs: 'Halıcı Bekir', rank: 2, fits: (s) => { const p = one(s, 'h'); return p && { p }; }, text: () => 'Bekir’in halısı uçtu. Bekir hâlâ uyuyor.', face: () => ['h', 0, 'sleep'], light: (i, J) => late(i, J, 1.1) && i % 2 === 0,
    draw(c, J, t, s, d) {
      const G = s.G, p = d.p, f = soft(J / 1.9), u = clamp(G.hc, 44, 80) / 100, xe = clamp(G.x0 + G.hw * (p.cell % G.C < G.C / 2 ? 0.78 : 0.22), s.left + 60, s.right - 60), x = lerp(p.x, xe, f), y = lerp(p.y - p.h * 0.2, G.y0 - 8, f) + (s.calm ? 0 : Math.sin(t * 3) * 4); away(c, s, p); cue(s, J, 0.1, 'hoo'); cue(s, J, 1.2, 'mad');
      c.save(); c.translate(x, y); c.scale(u, u); c.rotate(s.calm ? 0 : Math.sin(t * 2.2) * 0.07); c.save(); c.translate(38, -15); c.rotate(-Math.PI / 2); People.draw(c, 'h', { m: 'sleep', t: 1, v: p.v, night: true, flat: true }); c.restore(); const wv = (x_) => (s.calm ? 0 : Math.sin(x_ * 0.07 + t * 7) * 5); c.fillStyle = '#b3263a'; c.beginPath(); for (let q = -70; q <= 70; q += 7) c.lineTo(q, -6 + wv(q)); for (let q = 70; q >= -70; q -= 7) c.lineTo(q, 5 + wv(q)); c.fill(); for (let q = -56; q < 60; q += 22) poly(c, [[q, wv(q)], [q + 7, -4 + wv(q)], [q + 14, wv(q)], [q + 7, 4 + wv(q)]], '#ffd34d'); [-1, 1].forEach((k) => [-5, 0, 5].forEach((v) => line(c, [[k * 70, v + wv(k * 70)], [k * 78, v + wv(k * 70) + 1]], 2, '#ffd34d'))); c.restore(); zzz(c, s, x - 30 * u, y - 30 * u, 90 * u, t);
    } },
  lock: { needs: 'an old tenant', rank: 2, fits: (s) => { const p = inside(s).find((q) => s.b.fixed[q.cell] && human(q)); return p && { p }; }, text: (d) => 'Kilit açıldı. ' + name(d.p.t) + ' yine de çıkmıyor.', face: (d) => [d.p.t, d.p.v, 'happy'], light: (i, J, s, d) => same(i, d.p), mood: (p, J) => (J < 0.9 ? 'shock' : 'happy'),
    draw(c, J, t, s, d) {
      const p = d.p, u = p.h / 100, f = clamp((J - 0.35) / 0.35, 0, 1), open = soft((J - 0.6) / 0.35); cue(s, J, 0.3, 'click'); cue(s, J, 0.7, 'drop'); cue(s, J, 1.2, 'glad');
      inFlat(c, s, p.cell, (q) => { const x = q.x + q.w * 0.95, w = q.w * 0.24, h = q.h * 0.68; if (J > 0.55) { c.fillStyle = '#3a2a6a'; c.fillRect(x - w, p.y - h, w, h); disc(c, x - w * 0.4, p.y - h * 0.75, 2, '#fff'); poly(c, [[x - w, p.y - h], [x - w - w * 0.55 * open, p.y - h * 0.94], [x - w - w * 0.55 * open, p.y + 3], [x - w, p.y]], '#a85f30'); disc(c, x - w - w * 0.42 * open, p.y - h * 0.45, 2.6, '#ffd34d'); } const z = clamp(q.h * 0.16, 12, 24), ly = lerp(q.y + q.h * 0.42, p.y - z * 0.5, f * f); c.save(); c.translate(x - w * 0.8, ly); c.rotate(f * 0.5); c.save(); c.translate(-z * 0.4, -z * 0.3); c.rotate(J > 0.3 ? -0.7 : 0); arc(c, z * 0.4, 0, z * 0.4, Math.PI, TAU, z * 0.2, '#8b8797'); c.restore(); box(c, -z * 0.65, -z * 0.35, z * 1.3, z, 3, '#ffd34d'); disc(c, 0, z * 0.1, z * 0.16, INK); c.restore(); });
      over(c, s, { x: p.x - p.h * 0.1, y: p.y, h: p.h }, J < 1.15 ? 'Aa!' : 'Burası iyi.', size(s) * 0.95, J < 1.15 ? J - 0.6 : J - 1.15, J < 1.15 ? '#ffd34d' : '');
    } },
  serenade: { needs: 'Tekir', rank: 2, fits: (s) => { const p = one(s, 'c'); return p && inside(s).filter(human).length ? { p, l: inside(s).filter(human).slice(0, 4) } : null; }, text: () => 'Tekir aya türkü söyledi. Bina alkış yerine terlik attı.', face: (d) => ['c', d.p.v, 'shock'], light: (i, J, s, d) => { const n = d.l.findIndex((p) => p.cell === i); return n >= 0 && J > 0.55 + n * 0.16; }, mood: () => 'mad',
    draw(c, J, t, s, d) {
      const { q: up, y, h } = perch(s, clamp(s.G.hc * 0.75, 40, 80)), x = up.x + up.w * 0.5, duck_ = J > 1.05 ? 1 : 0; away(c, s, d.p); [0, 0.5].forEach((w) => cue(s, J, w, 'meow', 3 + w * 4)); [1.05, 1.25, 1.45].forEach((w, i) => cue(s, J, w, 'boing', i)); c.save(); c.translate(x, y); c.scale(h / 100, h / 100 * (duck_ ? 0.86 : 1)); People.draw(c, 'c', { m: duck_ ? 'fear' : 'happy', t: s.calm ? 1 : t, v: d.p.v, lookY: duck_ }); c.restore();
      if (J < 1.05) say(c, s, 'Miyaaav!', x, y - h * 1.15, size(s) * 1.05, J, '#ffd34d'); d.l.forEach((p, i) => { const f = s.calm ? 0.8 : (J - 0.75 - i * 0.16) / 0.5; if (f < 0) return; const last = i === 0 && f >= 1, tx = x + (i - 1.5) * h * 0.55, e = Math.min(f, 1), X = last ? x - 2 : lerp(p.x, tx, f), Y = last ? y - h * 0.98 : lerp(p.y - p.h * 0.6, y - h * 0.5, e) - Math.sin(Math.min(f, 1) * Math.PI) * 30 + (f > 1 ? (f - 1) * (f - 1) * 240 : 0); if (!last && f > 2.4) return; c.save(); c.translate(X, Y); c.rotate(last ? 0.06 : f * 7 + i); const col = ['#e2412e', '#2a6fd0', '#2fae5a', '#7b45d6'][i % 4]; oval(c, 0, 0, 13, 5.4, Draw.dark(col, 0.2)); oval(c, 4.6, -2.6, 8, 5.4, col); disc(c, 8, -6.4, 2.6, '#fff'); c.restore(); });
    } },
  parade: { needs: 'Vakvak', rank: 2, street: true, fits: (s) => { const p = one(s, 'o'); return p && { p }; }, text: () => 'Vakvak bekçiyle devriyeye çıktı. Vak vak, her yer tamam.', face: () => ['o', 0, 'happy'], light: () => false,
    draw(c, J, t, s, d) {
      const [x, y, h] = door(s), f = s.calm ? 1 : clamp(J / 1.8, 0, 1), X = s.wide ? x : lerp(s.W * 0.16, s.W * 0.56, f), step = s.calm ? 0 : Math.abs(Math.sin(J * 8)) * 3; away(c, s, d.p); [0.15, 0.55, 0.95, 1.35].forEach((w) => cue(s, J, w, 'tick', 0)); cue(s, J, 1.5, 'glad'); poly(c, [[X + h * 0.3, y - h * 0.34], [X + h * 1.3, y - 6], [X + h * 1.3, y + 6], [X + h * 0.3, y + 2]], 'rgba(255,226,120,.24)'); stranger(c, s, 'z', X, y - step, h, { m: 'happy', look: 1, t: s.calm ? 1 : t });
      box(c, X + h * 0.22, y - h * 0.36, h * 0.12, h * 0.14, 3, '#ffe27a'); const ox = X - h * 0.72, oh = h * 0.72; stranger(c, s, 'o', ox, y - (s.calm ? 0 : Math.abs(Math.cos(J * 8)) * 3), oh, { m: 'calm', v: d.p.v, look: 1, t: s.calm ? 1 : t }); c.save(); c.translate(ox + oh * 0.12, y - oh * 0.8); c.rotate(0.05); c.scale(oh / 100, oh / 100); box(c, -21, -12, 42, 13, 6, '#22314d'); box(c, -6, -3, 32, 6, 3, '#15203a'); disc(c, 0, -5, 3.4, '#ffd34d'); c.restore(); if (J > 0.5) say(c, s, 'Vak!', ox - oh * 0.1, y - oh * 1.55, size(s) * 0.75, s.calm ? 1 : (J - 0.5) % 0.95, '#ffd34d');
    } },
  curtain: { needs: 'Nuri Bey', rank: 2, fits: (s) => { const p = one(s, 's'); return p && { p }; }, text: () => 'Ay çok parlaktı. Nuri Bey ona da perde taktı.', face: () => ['s', 0, 'happy'], light: (i, J, s, d) => same(i, d.p) && J < 1.7, mood: (p, J) => (J < 1 ? 'mad' : 'happy'),
    draw(c, J, t, s, d) {
      const [mx, my, r] = moonAt(s), k = soft((J - 0.55) / 0.6), w = r * 3.1, h = r * 2.9, x = mx > s.right - w / 2 ? mx : clamp(mx, s.left + w / 2 + 4, s.right - w / 2 - 4), y = Math.max(5, my - r * 1.45), sw = s.calm ? 0 : Math.sin(J * 6) * 2 * (1 - k); cue(s, J, 0.1, 'mad'); cue(s, J, 0.6, 2); cue(s, J, 1.2, 'click'); if (J > 0.4) { line(c, [[x - w * 0.56, y], [x + w * 0.56, y]], 4, '#e8a13a'); disc(c, x - w * 0.58, y, 4.4, '#e8a13a'); disc(c, x + w * 0.58, y, 4.4, '#e8a13a'); [-1, 1].forEach((q) => { const e = lerp(w * 0.16, w * 0.52, k); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#4f7fd0' : '#6d9be6'; const a = x + q * (w * 0.52 - e * (i + 1) / 4), b = e / 4 + 0.6; c.beginPath(); c.moveTo(a - (q > 0 ? 0 : b), y); c.lineTo(a + (q > 0 ? b : 0), y); c.lineTo(a + (q > 0 ? b : 0) + sw, y + h); c.lineTo(a - (q > 0 ? 0 : b) + sw, y + h); c.fill(); } }); [[-0.3, 0.3], [0.28, 0.5], [-0.14, 0.72], [0.36, 0.18]].forEach((q) => { if (k > 0.9) disc(c, x + q[0] * w, y + q[1] * h, 2.2, '#fff'); }); }
      over(c, s, d.p, J < 1.1 ? 'Söndür şunu!' : 'Oh.', size(s) * 0.9, J < 1.1 ? J - 0.1 : J - 1.1);
    } },
  jungle: { needs: 'Nermin Hanım', rank: 2, fits: (s) => { const p = one(s, 'w'); return p && { p }; }, text: () => 'Nermin Hanım çiçekleri fazla suladı. Ev orman oldu.', face: () => ['w', 0, 'happy'], light: (i, J, s, d) => same(i, d.p) || (J > 1.35 && [d.p.cell - 1, d.p.cell + 1, d.p.cell - s.G.C].includes(i) && !!s.at[i]), mood: (p) => (p.t === 'w' ? 'happy' : 'shock'),
    draw(c, J, t, s, d) {
      const q = rect(s.G, d.p.cell), k = soft(J / 1.6), W = s.G.cw, H = s.G.ch, base = d.p.y - 2; [0.1, 0.5, 0.9, 1.3].forEach((w, i) => cue(s, J, w, 'boing', i + 2)); const V = [[0.06, -0.55, -0.5, -0.35], [0.1, -0.15, -1.1, 0.2], [0.94, 1.5, -0.55, 0.3], [0.9, 1.15, -1.15, -0.2], [0.5, 0.55, -1.3, 0.35], [0.04, -0.3, 0.3, 0.2]];
      V.forEach((v, n) => { const x0 = q.x + q.w * v[0], x1 = clamp(q.x + W * v[1], s.left + 10, s.right - 10), y1 = Math.max(s.G.box.y + 16, base + H * v[2]), P = (f) => { const g = 1 - f; return [g * g * x0 + 2 * g * f * (x0 + W * v[3]) + f * f * x1, g * g * base + 2 * g * f * lerp(base, y1, 0.75) + f * f * y1]; }; c.strokeStyle = '#3d8b3d'; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); const e = clamp(k * 1.25 - n * 0.05, 0, 1); for (let f = 0; f <= e + 0.001; f += 0.06) c.lineTo(...P(f)); c.stroke(); for (let i = 1; i < 7; i++) { const f = i / 7; if (f > e) break; const [x, y] = P(f), z = Math.min(1, (e - f) * 5) * clamp(H * 0.12, 8, 15), side = i % 2 ? 1 : -1; c.save(); c.translate(x, y); c.rotate(side * 0.8 + (s.calm ? 0 : Math.sin(t * 2 + i + n) * 0.1)); oval(c, side * z * 0.8, 0, z, z * 0.5, i % 2 ? '#5cb84f' : '#459c45'); c.restore(); } if (e > 0.96) { const [x, y] = P(1), z = clamp(H * 0.09, 6, 11) * Draw.back((k - 0.75) * 4), col = ['#ff6f8b', '#ffd34d', '#fff', '#ff8a3a', '#c98bff', '#ff6f8b'][n]; for (let a = 0; a < 5; a++) disc(c, x + Math.cos(a * 1.257) * z * 0.8, y + Math.sin(a * 1.257) * z * 0.8, z * 0.62, col); disc(c, x, y, z * 0.5, n === 1 ? '#f2851e' : '#ffd34d'); } });
    } },
  walker: { needs: 'Nuri Bey', rank: 2, fits: (s) => { const p = one(s, 's'); return p && { p }; }, text: () => 'Nuri Bey uykusunda geziyor. Bu gece çatı turu var.', face: () => ['s', 0, 'sleep'], light: () => false,
    draw(c, J, t, s, d) {
      const { a: a0, b: b0, y, h } = perch(s, clamp(s.G.hc * 0.85, 42, 92), true), a = a0 + 12, b = b0 - 12, f = s.calm ? 0.6 : clamp(J / 2.4, 0, 1), x = lerp(a + 8, b + h * 0.12, f), u = h / 100, edge = !s.calm && f > 0.93; away(c, s, d.p); [0.2, 0.6, 1, 1.4, 1.8].forEach((w) => cue(s, J, w, 'tick', 0)); cue(s, J, 2.25, 'boing', 6);
      c.save(); c.translate(x, y); c.scale(u, u); c.rotate(s.calm ? 0 : edge ? 0.16 + Math.sin(J * 12) * 0.08 : Math.sin(J * 8) * 0.06); c.translate(0, s.calm ? 0 : -Math.abs(Math.sin(J * 8)) * 4); People.draw(c, 's', { m: 'sleep', t: s.calm ? 1 : t, v: d.p.v, night: true, flat: true }); const top = People.LOOKS.s[d.p.v % People.LOOKS.s.length]; [[-46, 44], [-39, 50]].forEach((r, i) => { line(c, [[6, r[0]], [r[1], r[0] - 5]], 11, i ? top.top : Draw.dark(top.top, 0.16)); disc(c, r[1] + 5, r[0] - 5, 6, top.skin); }); c.restore(); zzz(c, s, x - h * 0.1, y - h, h, t);
    } },
  /* ---- fits every house ---- */
  party: { needs: 'at least seven tenants', rank: 4, fits: (s) => { const l = inside(s); return l.length > 6 ? { l } : null; }, text: () => 'Bütün bina çatıda. Bekçiyi çağıran olmamış.', face: () => ['z', 0, 'sad'], light: (i, J, s, d) => J < 0.35, mood: () => 'happy',
    draw(c, J, t, s, d) {
      const G = s.G, up = tops(s).map((i) => rect(G, i)), n = d.l.length, T = s.calm ? 1 : t; if (J > 0.35) d.l.forEach((p) => away(c, s, p)); [0.4, 0.7, 1, 1.3, 1.6].forEach((w, i) => cue(s, J, w, i % 2 ? 1 : 4, i)); const xa = Math.max(s.left + 6, G.x0 - 6), xb = Math.min(s.right - 6, G.x0 + G.hw + 6), hi = Math.min(...up.map((q) => q.y)), h = Math.min(clamp(G.hc * 0.74, 34, 66), Math.max(30, (hi - G.box.y) * 0.88)), total = up.reduce((a, q) => a + q.w, 0);
      const ly = Math.max(G.box.y + 2, hi - h * 1.45), P = (f) => [lerp(xa, xb, f), ly + Math.sin(f * Math.PI) * 13]; c.strokeStyle = '#cbbdf0'; c.lineWidth = 1.6; c.beginPath(); for (let f = 0; f <= 1.01; f += 0.1) c.lineTo(...P(Math.min(f, 1))); c.stroke(); for (let i = 0; i < 9; i++) { const [x, y] = P((i + 0.5) / 9), on = s.calm || Math.sin(J * 6 + i * 2) > -0.5; disc(c, x, y + 5, on ? 9 : 5, on ? 'rgba(255,216,120,.25)' : 'rgba(255,216,120,.1)'); disc(c, x, y + 5, 3.8, ['#ff6f8b', '#ffd34d', '#5ad1c8', '#a97bff'][i % 4]); }
      d.l.forEach((p, i) => { let w = (i + 0.5) / n * total, q = up[0]; for (const r of up) { q = r; if (w <= r.w) break; w -= r.w; } const k = Draw.back((J - 0.35 - i * 0.05) / 0.3); if (J < 0.35 + i * 0.05) return; const hop = s.calm ? 0 : Math.abs(Math.sin(J * 5.5 + (i % 2) * 1.57)) * h * 0.1; c.save(); c.translate(q.x + w, q.y - 8 - hop); c.scale(h / 100 * k, h / 100 * k); People.draw(c, p.t, { m: 'happy', t: T + i, v: p.v }); c.restore(); });
    } },
  fuse: { needs: 'nothing', rank: 1, fits: (s) => (inside(s).length > 1 ? {} : null), text: () => 'Sigorta attı. Bütün bina aynı anda “Aaa!” dedi.', face: () => ['k', 0, 'shock'], light: (i, J, s) => !!s.at[i] && J < 0.7, mood: (p) => (p.t === 's' || p.t === 'g' || p.t === 'e' ? 'calm' : 'happy'),
    draw(c, J, t, s) {
      const G = s.G; cue(s, J, 0.05, 'click'); cue(s, J, 0.68, 'twang'); cue(s, J, 0.95, 'sad'); if (J < 0.7) return; const UP = { c: 0.68, o: 0.67, p: 0.79, x: 0.74, e: 0.58, s: 0.72, g: 0.76 };
      inside(s).forEach((p, i) => { const q = rect(G, p.cell); inFlat(c, s, p.cell, () => { c.fillStyle = '#150b33'; c.fillRect(q.x, q.y, q.w, q.h); const y = p.y - p.h * (UP[p.t] || 0.74), r = p.h * 0.095, shut = !s.calm && Math.sin(t * 1.7 + i * 2.3) > 0.9, lx = s.calm ? 0 : Math.sin(J * 2.2 + i) * r * 0.35; [-1, 1].forEach((e) => { const x = p.x + e * p.h * 0.115; if (shut) line(c, [[x - r, y], [x + r, y]], 2.4, '#fff'); else { disc(c, x, y, r, p.t === 'c' ? '#ffe05a' : '#fff'); disc(c, x + lx, y, r * 0.42, INK); } }); }); });
      if (J < 0.85) { const q = G; c.globalAlpha = (0.85 - J) * 4; line(c, [[q.x0 + q.hw * 0.5, q.y0 - 14], [q.x0 + q.hw * 0.44, q.y0 + 8], [q.x0 + q.hw * 0.56, q.y0 + 4], [q.x0 + q.hw * 0.5, q.y0 + 30]], 5, '#ffe05a'); c.globalAlpha = 1; } say(c, s, 'Aaa!', G.x0 + G.hw / 2, G.y0 + G.ch * 0.5 * Math.min(2, G.R) * 0.98, size(s) * 1.8, J - 0.95, '#ffd34d');
    } },
  junk: { needs: 'nothing', rank: 1, street: true, fits: (s) => { const l = inside(s).filter(human); return l.length ? { p: l[Math.floor(l.length / 2)] } : null; }, text: () => 'Eskici saati şaşırdı. Atılan terliği de aldı.', face: () => ['j', 0, 'happy'], light: (i, J) => late(i, J, 0.5), mood: () => 'mad',
    draw(c, J, t, s, d) {
      const [x, y, h] = door(s), k = soft(J / 0.4), X = lerp(-h, x - h * 0.1, k), cx = X + h * 0.78, u = h / 100, T = s.calm ? 1 : t; [0.4, 0.62].forEach((w) => cue(s, J, w, 'bell')); cue(s, J, 1.7, 'boing', 4); cue(s, J, 1.8, 'glad'); stranger(c, s, 'j', X, y, h, { m: J > 1.7 ? 'happy' : 'calm', t: T, look: 1 });
      c.save(); c.translate(cx, y); c.scale(u, u); line(c, [[-52, -44], [-26, -30]], 4, '#6b3a1a'); box(c, 4, -62, 18, 24, 3, '#8b8797'); poly(c, [[-22, -36], [-14, -56], [-4, -36]], '#ff9fb0'); line(c, [[-13, -38], [-13, -54]], 2, INK); arc(c, 32, -42, 10, Math.PI, TAU, 4, '#d99a2b'); box(c, -30, -38, 74, 22, 3, '#2a8f9b'); c.fillStyle = '#1f7480'; c.fillRect(30, -38, 14, 22); c.fillStyle = '#ffd34d'; c.fillRect(-24, -30, 50, 4); [-16, 30].forEach((w) => { disc(c, w, -10, 10, INK); disc(c, w, -10, 5, '#d99a2b'); disc(c, w, -10, 1.8, INK); }); c.restore();
      const f = s.calm ? 1 : clamp((J - 1.1) / 0.6, 0, 1); if (J > 1.1) { c.save(); c.translate(lerp(d.p.x, cx - 2 * u, f), lerp(d.p.y - d.p.h * 0.5, y - 48 * u, f * f)); c.rotate(f < 1 ? f * 11 : 0.5); c.scale(u * 1.3, u * 1.3); oval(c, 0, 0, 13, 5.4, '#b3263a'); oval(c, 4.6, -2.6, 8, 5.4, '#e2412e'); disc(c, 8, -6.4, 2.6, '#fff'); c.restore(); } if (J < 1.75) { if (s.wide) say(c, s, 'Eskiciii!', x, y - h * 1.3, size(s), J - 0.4, '#ffd34d'); else rightOf(c, s, 'Eskiciii!', X + h * 0.24, y - h * 1.08, size(s) * 0.95, J - 0.4); } else { if (s.wide) say(c, s, 'Sağ olun!', x, y - h * 1.3, size(s) * 0.95, J - 1.75, '#fff'); else rightOf(c, s, 'Sağ olun!', X + h * 0.24, y - h * 1.08, size(s) * 0.95, J - 1.75, '#fff'); }
    } },
  alarm: { needs: 'three people', rank: 1, street: true, fits: (s) => { const l = inside(s).filter(human); return l.length > 2 ? { p: l.find((p) => p.t === 's') || l[l.length - 1] } : null; }, text: () => 'Alarm çaldı, herkes kalktı. Araba sahibi uyuyor.', face: (d) => [d.p.t, d.p.v, 'sleep'], light: (i, J, s, d) => !same(i, d.p) && late(i, J, 0.35), mood: () => 'mad',
    draw(c, J, t, s, d) {
      const [x, y, h0] = door(s), h = h0 * 1.05, X = s.wide ? Math.max(x + 10, s.left + h * 0.7) : x, on = s.calm || Math.sin(J * 16) > 0, u = h / 100, j = s.calm ? 0 : Math.sin(J * 32) * 1.6; [0.05, 0.5, 0.95, 1.4].forEach((w) => cue(s, J, w, 'horn')); c.save(); c.translate(X, y); c.scale(u, u); oval(c, 0, 1, 72, 6, 'rgba(20,10,40,.35)'); c.translate(j, 0); if (on) [[-66, -30], [66, -30]].forEach((q) => { disc(c, q[0], q[1], 24, 'rgba(255,170,50,.28)'); });
      c.fillStyle = '#5ad1c8'; c.beginPath(); c.moveTo(-68, -14); c.lineTo(-68, -34); c.quadraticCurveTo(-66, -42, -46, -43); c.quadraticCurveTo(-34, -68, -10, -69); c.quadraticCurveTo(26, -69, 38, -44); c.quadraticCurveTo(66, -42, 68, -30); c.lineTo(68, -14); c.fill(); poly(c, [[-36, -44], [-26, -61], [-6, -62], [-6, -44]], '#dff1fb'); poly(c, [[0, -44], [0, -62], [14, -61], [29, -44]], '#bcd9ea'); c.fillStyle = '#3faea6'; c.fillRect(-68, -24, 136, 10); c.fillStyle = '#fff6e6'; c.fillRect(-70, -20, 140, 4); [-40, 40].forEach((w) => { disc(c, w, -12, 14, INK); disc(c, w, -12, 6, '#fff6e6'); }); [-65, 65].forEach((q) => oval(c, q, -31, 5, 6, on ? '#ffb13b' : '#fff')); c.restore();
      if (on || s.calm) say(c, s, 'Vıuu vıuu!', X, y - h * 1.02, size(s) * 1.05, 0.3, '#ffd34d'); if (J > 1.1) over(c, s, d.p, 'Horrr', size(s) * 0.9, J - 1.1);
    } },
  mosquito: { needs: 'three people', rank: 1, fits: (s) => { const l = inside(s).filter(human), out = l.filter((p, i) => i % Math.max(1, Math.floor(l.length / 4)) === 0).slice(0, 4); return out.length > 2 ? { l: out } : null; }, text: () => 'Sivrisinek kat kat geziyor. Herkes kendini tokatlıyor.', face: (d) => [d.l[0].t, d.l[0].v, 'mad'], light: (i, J, s, d) => { const n = d.l.findIndex((p) => p.cell === i); return n >= 0 && J > 0.05 + n * 0.5; }, mood: () => 'mad',
    draw(c, J, t, s, d) {
      const n = d.l.length, a = J / 0.5, i = Math.min(n - 1, Math.floor(a)), f = Math.min(1, a - i), p = d.l[i], q = d.l[Math.min(n - 1, i + 1)], spot = (o) => [o.x + o.h * 0.4, o.y - o.h * 0.8], [x0, y0] = spot(p), [x1, y1] = i === n - 1 ? [x0, y0] : spot(q), g = soft((f - 0.45) / 0.55), jx = s.calm ? 0 : Math.sin(J * 21) * 5, jy = s.calm ? 0 : Math.cos(J * 17) * 5, x = lerp(x0, x1, g) + jx, y = lerp(y0, y1, g) + jy, z = clamp(s.G.ch * 0.013, 0.9, 1.6); d.l.forEach((o, k) => { cue(s, J, 0.12 + k * 0.5, 'buzz'); cue(s, J, 0.25 + k * 0.5, 1); const w = J - 0.22 - k * 0.5; if (w > 0) { say(c, s, 'Şap!', o.x - o.h * 0.15, o.y - o.h * 1.12, size(s) * 0.95, w, k % 2 ? '#fff' : '#ffd34d'); oval(c, o.x + o.h * 0.2, o.y - o.h * 0.6, 5, 6.5, 'rgba(226,65,46,.75)'); } });
      for (let k = 1; k < 9; k++) { const e = J - k * 0.045; if (e < 0) break; const A = e / 0.5, I = Math.min(n - 1, Math.floor(A)), F = Math.min(1, A - I), [u0, v0] = spot(d.l[I]), [u1, v1] = I === n - 1 ? [u0, v0] : spot(d.l[I + 1]), G2 = soft((F - 0.45) / 0.55); c.globalAlpha = 0.8 - k * 0.08; disc(c, lerp(u0, u1, G2) + Math.sin(e * 21) * 5, lerp(v0, v1, G2) + Math.cos(e * 17) * 5, 1.4, '#fff'); } c.globalAlpha = 1;
      c.save(); c.translate(x, y); c.scale(z, z); const fl = s.calm ? 0.4 : Math.sin(J * 70) * 0.5; [-1, 1].forEach((e) => { c.save(); c.rotate(e * (0.7 + fl)); oval(c, 0, -11, 3.6, 9, 'rgba(255,255,255,.85)'); c.restore(); }); oval(c, 0, 1, 7.5, 4.4, INK); disc(c, -8, -1, 4.4, INK); line(c, [[-11, 0], [-19, 5]], 1.8, INK); disc(c, -9.4, -2, 1.7, '#fff'); [-3, 1, 5].forEach((e) => line(c, [[e, 4], [e + 3, 11]], 1.3, INK)); c.restore();
    } },
  /* ---- the guest nobody invited ---- */
  crow: { needs: 'nothing', rank: 1, cock: true, fits: (s) => (inside(s).length ? {} : null), text: () => 'Horoz öttü. Bu binada horoz yoktu.', face: () => ['r', 0, 'calm'], light: (i, J) => late(i, J, 0.75),
    draw(c, J, t, s) { const { q, y, h } = perch(s, clamp(s.G.hc * 0.9, 46, 90)), x = q.x + q.w * 0.42; cue(s, J, 0.25, 'crow', 0); cue(s, J, 0.95, 'mad'); const act = J > 0.2 && J < 1.7; rooster(c, s, x, y, h * Math.min(1, J / 0.12), { m: J > 1.7 ? 'happy' : 'calm', act, t: s.calm ? 1 : t, look: 0.6 }); if (act) rightOf(c, s, 'Ü ürü üüü!', x + h * 0.34, y - h * 1.02, size(s) * 0.95, J - 0.25); } },
  lodger: { needs: 'an empty flat', rank: 2, cock: true, fits: (s) => { const i = s.b.cells.filter((x) => !s.at[x]); return i.length ? { i: i[i.length - 1] } : null; }, text: () => 'Boş dairede ışık yandı. Kira vermeyen biri varmış.', face: () => ['r', 0, 'shock'], light: (i, J, s, d) => i === d.i && J > 0.25,
    draw(c, J, t, s, d) { if (J < 0.25) return; const q = rect(s.G, d.i), y = floorOf(s.G, d.i), h = Math.min(s.G.hc, q.w * 0.9), T = s.calm ? 1 : t, u = h / 100, x = q.x + q.w * 0.46; cue(s, J, 0.25, 'click'); cue(s, J, 0.9, 'crow'); inFlat(c, s, d.i, () => { c.save(); c.translate(x, y); c.scale(u, u); box(c, -44, -34, 78, 34, 9, '#a85f30'); box(c, -54, -46, 20, 46, 8, '#8a4a24'); box(c, 28, -46, 18, 46, 8, '#8a4a24'); c.restore(); rooster(c, s, x - 2 * u, y - 14 * u, h * 0.92, { m: J > 0.9 ? 'shock' : 'calm', t: T, look: J > 0.9 ? 1 : -1 }); c.save(); c.translate(x + 4 * u, y - 24 * u); c.scale(u, u); c.rotate(-0.08); if (J < 0.95) { box(c, -26, -18, 54, 28, 2, '#fff6e6'); [-12, -7, -2, 3].forEach((v) => { c.fillStyle = '#b9a9b9'; c.fillRect(-21, v, 20, 2); c.fillRect(4, v, 19, 2); }); } c.restore(); }); if (J > 0.95) say(c, s, 'Gıt?', x + h * 0.1, q.y + s.G.ch * 0.13, size(s), J - 0.95, '#ffd34d'); } },
  lifter: { needs: 'a house with a lift', rank: 2, cock: true, fits: (s) => (s.level.lift !== undefined ? {} : null), text: () => 'Asansörden bir horoz indi. Kimse çağırmamıştı.', face: () => ['r', 0, 'calm'], light: (i, J, s) => Math.floor(i / s.G.C) === s.G.R - 1 && !!s.at[i] && J > 1.1,
    draw(c, J, t, s) {
      const G = s.G, col = s.level.lift, x = colX(G, col) + G.cw + G.sl * 0.8, w = G.gaps[col] - G.sl * 1.6, R = G.R - 1, f = R * soft(J / 0.8), h = G.ch * 0.62, y = G.y0 + f * G.ch + G.ch - G.sl - h, open = soft((J - 0.9) / 0.25) * (w / 2 - 2); cue(s, J, 0, 'lift'); cue(s, J, 0.85, 'ding'); cue(s, J, 1.3, 'crow'); c.fillStyle = '#241446'; c.fillRect(x, G.y0 + G.sl, w, G.y1 - G.y0 - G.sl * 1.5); c.fillStyle = '#4b3a7a'; c.fillRect(x + w / 2 - 1, G.y0 + G.sl, 2, Math.max(0, y - G.y0 - G.sl)); House.cabin(c, G, f);
      if (J > 0.9) { c.fillStyle = '#fff1c4'; c.fillRect(x + w / 2 - open, y + 3, open * 2, h - 6); const k = soft((J - 1.1) / 0.5), H = Math.min(s.G.hc * 0.8, 70); c.save(); if (k < 0.05) { c.beginPath(); c.rect(x + w / 2 - open, y, open * 2, h); c.clip(); } const z = lerp(Math.min(h * 0.95, w * 1.1), H, k); rooster(c, s, x + w / 2, lerp(y + h - 3, G.y1 + (s.wide ? 6 : H * 0.55), k), z, { m: 'calm', act: J > 1.3 && J < 2.1, t: s.calm ? 1 : t }); c.restore(); if (J > 1.3) say(c, s, 'Ding!', x + w / 2, y - size(s) * 1.1, size(s) * 0.95, J < 1.9 ? J - 0.9 : 2.4 - J); } else if (J > 0.85) say(c, s, 'Ding!', x + w / 2, y - size(s) * 1.1, size(s) * 0.95, J - 0.85);
    } },
  blanket: { needs: 'somebody stayed on the bench', rank: 3, street: true, fits: (s) => (s.outside.length ? { p: s.outside[0] } : null), text: (d) => name(d.p.t) + ' bankta uyudu. Bekçi üstünü örttü.', face: () => ['z', 0, 'happy'], light: () => false,
    draw(c, J, t, s, d) {
      const p = d.p, u = p.h / 100, f = soft(J / 0.8), T = s.calm ? 1 : t, side = p.x < s.W * 0.55 ? 1 : -1, X = lerp(side > 0 ? s.W + p.h : -p.h, p.x + side * p.h * 0.92, f), k = soft((J - 0.85) / 0.4), z = p.h * 1.12; [0.2, 0.5].forEach((w) => cue(s, J, w, 'tick', 0)); cue(s, J, 0.9, 2); cue(s, J, 1.4, 'glad');
      if (J > 0.85) { c.save(); c.translate(p.x, p.y); c.scale(u, u); const y = lerp(-120, -40, k); c.fillStyle = '#c43a4c'; c.beginPath(); c.moveTo(-32, y); c.quadraticCurveTo(0, y - 9, 32, y); c.lineTo(37, y + 44); c.quadraticCurveTo(18, y + 38, 0, y + 45); c.quadraticCurveTo(-18, y + 38, -37, y + 44); c.fill(); [-1, 0, 1].forEach((i) => [0, 1].forEach((j) => box(c, i * 21 - 7, y + 5 + j * 17, 14, 12, 2, (i + j) % 2 ? '#ffd34d' : '#5ad1c8'))); c.restore(); }
      stranger(c, s, 'z', X, p.y, z, { m: J > 1.2 ? 'happy' : 'calm', look: -side, t: T }); if (J > 1.4) { for (let i = 0; i < 2; i++) { const g = s.calm ? 0.4 + i * 0.2 : (J * 0.6 + i / 2) % 1; c.globalAlpha = Math.sin(g * Math.PI); heart(c, p.x - side * p.h * (0.1 + i * 0.14), p.y - p.h * (1.05 + g * 0.35), p.h * 0.1); } c.globalAlpha = 1; } if (J > 0.95) shout(c, 'Şşşt', X + (s.wide ? z * 0.3 + size(s) * 2 : 0), p.y - z * (s.wide ? 0.85 : 1.2), size(s) * 0.85, J - 0.95, { side: s.wide, left: 2, right: s.W - 2, calm: s.calm });
    } }
};

/* ---------- which one tonight ------------------------------------------------------------------------------------- */
function find(id, s) { const j = SCENES[id]; if (!j) return null; const d = j.fits(s); return d ? { id, d, scene: j } : null; }
/** Every fourth night or so the rooster sits somewhere in the picture. Nobody says a word about it. */
const CORNERS = {
  roof(s) { const q = tops(s).map((i) => rect(s.G, i)); const r = q[q.length - 1]; return [r.x + r.w * 0.24, r.y - 8, 34]; },
  moon(s) { const [x, y, r] = moonAt(s); return [x + r * 0.3, y + r * 0.9, 33]; },
  lamp(s, w) { if (s.wide || w.street) return null; const l = House.lamp(s.G, s.street[1]); return [s.W * 0.86, s.street[1] - l.p - 20 * l.z, 30]; },
  empty(s) { const i = s.b.cells.filter((x) => !s.at[x]); if (!i.length) return null; const q = rect(s.G, i[0]); return [q.x + q.w * 0.5, floorOf(s.G, i[0]), Math.min(q.h * 0.6, 60)]; },
  street(s) { return s.wide ? null : [s.left + 26, s.street[1] - 2, 36]; }
};
function guest(s, x) {
  if (x.scene.cock || !s.times || s.times % 4 !== 3) return x; const ids = Object.keys(CORNERS), n = Math.floor(s.times / 4); let spot = null; for (let i = 0; i < ids.length && !spot; i++) spot = ids[(n + i) % ids.length]; for (let i = 0; i < ids.length; i++) if (CORNERS[ids[(n + i) % ids.length]](s, x.scene)) { spot = ids[(n + i) % ids.length]; break; }
  const scene = Object.create(x.scene); scene.draw = (c, J, t, s2, d) => { x.scene.draw(c, J, t, s2, d); if (J < 0.7) return; const p = CORNERS[spot](s2, x.scene); if (!p) return; const k = Draw.back((J - 0.7) / 0.3), z = s2.calm ? 1 : k; rooster(c, s2, p[0], p[1], p[2] * z, { m: 'calm', t: s2.calm ? 1 : t, look: Math.sin(J * 1.4) > 0 ? 0.8 : -0.8, blink: !s2.calm && Math.sin(J * 3) > 0.96 }); };
  return { id: x.id, d: x.d, scene, guest: spot };
}
/** seen: { id: how often }. The scene named in the level if it fits and has not come up much more often than the others; otherwise the
    best one among those seen least. */
let latest = '';
function pick(s, seen) {
  seen = seen || {}; const many = (id) => +seen[id] || 0; s.times = Object.keys(seen).reduce((a, id) => a + many(id), 0);
  const luck = (x) => { let h = 7; for (const ch of x.id + s.level.name + s.at.join('')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % 97; };
  /* A bird in the hand: what fits this very house comes first, the jokes for every house fill the gaps. */
  let list = Object.keys(SCENES).map((id) => find(id, s)).filter(Boolean); if (list.length > 1) list = list.filter((x) => x.id !== latest); const cost = (x) => many(x.id) * 3 - x.scene.rank;
  const best = list.sort((a, b) => cost(a) - cost(b) || luck(a) - luck(b))[0], wish = list.find((x) => x.id === s.level.joke); const got = wish && cost(wish) < cost(best) + 5 ? wish : best; latest = got.id; return guest(s, got);
}
return { SCENES, pick, find, liftFloor };
})();

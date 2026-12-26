/* Build a house yourself: choose a shape, drag people into the flats until everybody is content, send it as a link.
   That everybody was content once proves that the friend can solve it too. The feel and the reactions are those of play.js;
   here people come out of a row that never gets empty, there is no end and nothing is counted.

   A plan (what Share calls a built target, without the names): { shape, style, flats }, flats as in share.js. */
const Builder = (function () {
  'use strict';
  const { INK, PAPER, RED, HUE, clamp, lerp, rr, disc, oval, poly, line, arc, words, heart, glyph, sign, badge, signRow } = Draw;
  const { rect, floorOf } = House;
  /* The place in this list is part of the links: only add at the end, at most 32. At most 9 flats. */
  const SHAPES = [
    { rows: ['..', '..', '..'], label: 'Üç katlı' },
    { rows: ['.#', '..', '..'], label: 'Çatı katlı' },
    { rows: ['..', '..', '..', '..'], label: 'Dört katlı' },
    { rows: ['...', '...'], lift: 0, label: 'Asansörlü' },
    { rows: ['..', '.#', '..', '..'], label: 'Boşluklu' },
    { rows: ['..', '..', '..'], slabs: [[0, 1]], label: 'Betonlu' },
    { rows: ['..', '..', '..'], shaft: 0, label: 'Aydınlıklı' },
    { rows: ['...', '...', '...'], label: 'Koca bina' }
  ];
  const FOLK = 'ksflcmdgwohpxe', LEAST = 3;                // who can move in, in the order the streets bring them; so many have to be left to find
  const calmMedia = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const now = () => performance.now() / 1000;

  /* ---------- plans and levels ------------------------------------------------------------------------------------- */
  const boardOf = (shape) => Rules.board({ rows: SHAPES[shape].rows, lift: SHAPES[shape].lift, shaft: SHAPES[shape].shaft, slabs: SHAPES[shape].slabs });
  const small = (s) => s.toLowerCase(), isLock = (ch) => ch !== small(ch);
  /** Can this be sent and solved? Used for everything that comes in from a link or from the memory. */
  function fits(t) {
    const p = SHAPES[t.shape]; if (!p || typeof t.flats !== 'string') return false; const plan = p.rows.join(''); if (plan.length !== t.flats.length) return false;
    const at = []; let n = 0, free = 0;
    for (let i = 0; i < plan.length; i++) { const ch = t.flats[i]; if ((plan[i] === '#') !== (ch === '#')) return false; const who = ch === '#' || ch === '.' ? '' : small(ch); if (who && !Rules.WHO[who]) return false; at[i] = who; if (who) { n++; if (!isLock(ch)) free++; } }
    return free >= LEAST && Rules.solved(boardOf(t.shape), at, n);
  }
  /** The house as the friend finds it: the old tenants inside, everybody else on the pavement in mixed order. */
  function level(t) {
    const p = SHAPES[t.shape], C = p.rows[0].length, cells = [...t.flats], rows = p.rows.map((r, y) => [...r].map((ch, x) => { const f = t.flats[y * C + x]; return ch === '#' ? '#' : f !== '.' && isLock(f) ? small(f) : '.'; }).join(''));
    const who = cells.filter((ch) => /[a-z]/.test(ch)), plain = who.join(''), kinds = new Set(who).size; let h = Share.hash(t.flats + t.name) || 1;
    for (let k = 0; k < 9; k++) { for (let i = who.length - 1; i > 0; i--) { h = (h * 48271) % 2147483647; const j = h % (i + 1); [who[i], who[j]] = [who[j], who[i]]; } if (kinds < 2 || who.join('') !== plain) break; }      // the order must not give the answer away
    const v = { name: t.name || '', rows, who: who.join(''), sol: cells.map((ch) => (ch === '#' ? '.' : small(ch))).join(''), par: who.length, say: 'Kiracılar kapıda. Herkes rahat etsin, kimse küsmesin.' };
    if (p.lift !== undefined) v.lift = p.lift; if (p.shaft !== undefined) v.shaft = p.shaft; if (p.slabs) v.slabs = p.slabs; return v;
  }
  /** How hard it is, in a word: somebody who always makes the swap that looks best plays the house again and again.
      Counts his swaps; stops after ms milliseconds whatever happens. The words were set by the 60 houses of the streets. */
  function hard(lv, ms) {
    const b = Rules.board(lv), free = b.cells.filter((i) => !b.fixed[i]), end = performance.now() + (ms || 90); let seed = 7, runs = 0, sum = 0; const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
    const upset = (at) => { const got = Rules.run(b, at); let u = 0; for (const i of b.cells) if (at[i] && Rules.mood(at[i], got[i])) u++; return u; };
    while (runs < 40 && (runs < 2 || performance.now() < end)) {
      const at = b.fixed.slice(), bag = [...lv.who]; while (bag.length < free.length) bag.push(''); for (let i = bag.length - 1; i > 0; i--) { const j = rnd(i + 1); [bag[i], bag[j]] = [bag[j], bag[i]]; } free.forEach((c, i) => { at[c] = bag[i]; });
      let u = upset(at), moves = 0; const swap = (x, y) => { const k = at[x]; at[x] = at[y]; at[y] = k; };
      while (u && moves < 60 && performance.now() < end + 60) {
        let best = 99, list = [];
        for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) { const x = free[i], y = free[j]; if (at[x] === at[y]) continue; swap(x, y); const v = upset(at); swap(x, y); if (v < best) { best = v; list = [[x, y]]; } else if (v === best) list.push([x, y]); }
        if (!list.length) break; if (best < u) { const m = list[rnd(list.length)]; swap(m[0], m[1]); moves++; u = best; } else { for (let k = 0; k < 2; k++) { swap(free[rnd(free.length)], free[rnd(free.length)]); moves++; } u = upset(at); }
      }
      runs++; sum += moves;
    }
    const avg = sum / runs; let ways = 0; try { ways = Hint.solutions(lv, 9).length; } catch (e) { /* only for a word */ }
    return { avg, ways, word: avg < 0.8 ? 'çocuk oyuncağı' : avg < 5 ? 'kolay' : avg < 13 ? 'orta' : avg < 28 ? 'zor' : 'çok zor' };
  }

  /* ---------- state -------------------------------------------------------------------------------------------------- */
  let root = null, el = {}, canvas = null, ctx = null, bg = null, W = 0, H = 0, dpr = 1, calm = false, on = false, raf = 0, last = 0, drawn = 0, idleFrom = 0;
  let o = {}, plan = null, b = null, G = null, Q = null, people = [], held = null, pointer = null, preview = null, history = [], hits = [], stops = [], runs = [], shakes = {}, bits = [], hush = 0, spoken = {}, chosen = null, ready = false, sayKey = '', judge = 0, grow = 0, enter = 0;
  const poses = new Map();
  const ICON = {
    back: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 6l-8 8 8 8"/></svg>',
    paint: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h15v7H5z" fill="currentColor"/><path d="M20 8h4v8h-9v3"/><path d="M15 20v5" stroke-width="4.4"/></svg>',
    lock: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M9 13V9.5a5 5 0 0 1 10 0V13"/><path d="M7 13h14v10H7z" fill="currentColor" stroke-linejoin="round"/></svg>'
  };
  function make() {
    if (root) return; root = App.el('div', { id: 'build', hidden: true }); document.body.append(root);
    root.innerHTML = '<canvas class="pic"></canvas><div class="ui"><header><button class="ic" data-do="back" aria-label="Geri">' + ICON.back + '</button><h1>Apartman kur</h1><button class="ic" data-do="paint" aria-label="Binayı boya">' + ICON.paint + '</button><span class="mute"></span></header>' +
      '<div class="stage"></div><div class="tray"></div><div class="card" aria-live="polite"><canvas class="who"></canvas><p></p><button class="lock" data-do="lock" hidden>' + ICON.lock + '<span></span></button></div>' +
      '<div class="foot"><button data-do="undo">Geri al</button><button data-do="clear">Boşalt</button><button data-do="send" class="go">Yolla</button></div></div>';
    const q = (s) => root.querySelector(s); el = { stage: q('.stage'), tray: q('.tray'), card: q('.card'), who: q('.who'), text: q('.card p'), lock: q('.lock'), undo: q('[data-do=undo]'), clear: q('[data-do=clear]'), send: q('[data-do=send]') };
    q('.mute').replaceWith(App.soundButton()); canvas = q('.pic'); ctx = canvas.getContext('2d'); bg = document.createElement('canvas');
    root.addEventListener('click', (e) => { const k = e.target.closest('button[data-do]'); if (!k || k.disabled) return; Sound.wake(); awake(); const act = { back: () => o.onLeave && o.onLeave(), paint: paintIt, undo, clear, send: () => { if (ready && o.onDone) o.onDone(current()); }, lock: toggleLock }[k.dataset.do]; if (act) act(); });
    canvas.addEventListener('pointerdown', (e) => { if (held && !e.isPrimary) return; e.preventDefault(); if (pointer !== null) up(); pointer = e.pointerId; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* gone already */ } down(e.clientX, e.clientY); });
    canvas.addEventListener('pointermove', (e) => { if (e.pointerId === pointer) move(e.clientX, e.clientY); });
    canvas.addEventListener('pointerup', (e) => { if (e.pointerId === pointer) { pointer = null; up(); } });
    const gone = (e) => { if (e.pointerId === pointer) { pointer = null; cancel(); } }; canvas.addEventListener('pointercancel', gone); canvas.addEventListener('lostpointercapture', gone);
    canvas.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false }); window.addEventListener('blur', () => { if (on && pointer !== null) { pointer = null; cancel(); } });
    window.addEventListener('resize', () => { if (on) { layout(); awake(); } }); document.addEventListener('visibilitychange', () => { if (on && !document.hidden) awake(); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { if (on) { paint(); awake(); } });
  }
  /** p: { shape, style, flats? }. o: { onLeave(), onDone(plan) with a plan that is solved, onChange(plan) after every step }. */
  function open(p, options) {
    make(); o = options || {}; plan = { shape: SHAPES[p.shape] ? p.shape : 0, style: p.style || 0 }; calm = !!calmMedia.matches; b = boardOf(plan.shape);
    people = []; history = []; hits = []; stops = []; runs = []; shakes = {}; bits = []; held = null; pointer = null; preview = null; spoken = {}; chosen = null; sayKey = ''; poses.clear();
    if (p.flats && p.flats.length === b.n) b.cells.forEach((i) => { const t = small(p.flats[i]); if (Rules.WHO[t]) add(t, i).lock = isLock(p.flats[i]); });
    on = true; root.hidden = false; document.body.classList.add('playing'); layout(); enter = calm ? 0 : 1; change(0); intro(); awake();
  }
  function close() { on = false; pointer = null; held = null; preview = null; clearTimeout(judge); if (raf) cancelAnimationFrame(raf); raf = 0; if (root) root.hidden = true; document.body.classList.remove('playing'); poses.clear(); }
  /** Everybody gets the first look that is still free, so that two boys are not the same boy. */
  function add(t, cell) { let v = 0; while (people.some((q) => q.t === t && q.v === v)) v++; const p = { t, v, cell, lock: false, x: 0, y: 0, h: 60, sq: 0, sqv: 0, ang: 0, av: 0, mood: '', moodAt: 0, fall: null }; people.push(p); if (G && cell >= 0) { const q = spot(p); p.x = q.x; p.y = q.y; p.h = q.h; } return p; }
  const at = () => { const a = new Array(b.n).fill(''); people.forEach((p) => { if (p.cell >= 0) a[p.cell] = p.t; }); return a; };
  const inFlat = (i) => people.find((p) => p.cell === i);
  const current = () => ({ shape: plan.shape, style: plan.style, flats: b.open.map((x, i) => { const p = inFlat(i); return !x ? '#' : !p ? '.' : p.lock ? p.t.toUpperCase() : p.t; }).join('') });

  /* ---------- layout --------------------------------------------------------------------------------------------------- */
  function layout() {
    W = root.clientWidth || window.innerWidth; H = root.clientHeight || window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 2.5); Draw.sharp = dpr; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); poses.clear();
    const n = FOLK.length, wide = W / H >= 1.15, room = (bw, bh) => { let best = null; for (let rows = 1; rows <= 4; rows++) { const cols = Math.ceil(n / rows), sw = Math.min(104, bw / cols), r = clamp((sw - 3) / 4.5, 9, 14), signs = r * 2 + 8, h = Math.min(92, sw * 1.05, bh / rows - signs - 4); if (!best || h > best.h + 2 || best.sw < 41) best = { rows, cols, sw, h, r, signs }; } best.h = Math.max(best.h, 24); best.gap = Math.min(bh / best.rows, best.h + best.signs + 14); best.top = (bh - best.gap * best.rows) / 2; return best; };
    if (!wide) { const f = room(W - 16, H * (H < 640 ? 0.36 : 0.27)); el.tray.style.height = Math.round(f.rows * (f.h + f.signs + 4)) + 'px'; } else el.tray.style.height = '';
    const R0 = root.getBoundingClientRect(), box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left - R0.left, y: r.top - R0.top, w: r.width, h: r.height }; }, S = box(el.stage), B = box(el.tray);
    Q = { S, B, f: room(B.w, B.h), wide }; G = House.layout(SHAPES[plan.shape], b, { x: S.x, y: S.y, w: S.w, h: S.h, top: H < 640 && !wide ? 42 : 46, foot: wide ? Math.max(26, S.h * 0.07) : 15, side: wide ? 20 : 10, most: wide && H > 640 ? 190 : 150, broad: H < 640 ? 1.8 : 1.42 });
    people.forEach((p) => { if (p !== held && p.cell >= 0) { const q = spot(p); p.x = q.x; p.y = q.y; p.h = q.h; p.fall = null; } }); paint();
  }
  /** Old tenants get their padlock from the house itself, so it is painted anew when a lock changes. */
  function paint() {
    bg.width = canvas.width; bg.height = canvas.height; const c = bg.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); House.street(c, G, { W, H, seed: plan.shape + 3, wide: Q.wide, bench: Q.B });
    b.fixed = b.open.map((x, i) => { const p = inFlat(i); return p && p.lock && p !== held ? p.t : ''; }); House.paint(c, G, { style: plan.style, seed: plan.shape, name: 'Kiralık', left: Q.S.x + 2, right: Q.S.x + Q.S.w - 2 }); b.fixed = b.open.map(() => '');
  }
  const seat = (k) => { const f = Q.f, r = Math.floor(k / f.cols), inRow = Math.min(f.cols, FOLK.length - r * f.cols), c = k % f.cols; return { x: Q.B.x + Q.B.w / 2 + (c - (inRow - 1) / 2) * f.sw, y: Q.B.y + f.top + (r + 1) * f.gap - f.signs - 2, h: f.h }; };
  const spot = (p) => { const q = rect(G, p.cell); return { x: q.x + q.w / 2, y: floorOf(G, p.cell), h: G.hc }; };
  function cellAt(x, y) { let best = -1, dist = 26; b.cells.forEach((i) => { const q = rect(G, i), d = Math.hypot(Math.max(q.x - x, 0, x - q.x - q.w), Math.max(q.y - y, 0, y - q.y - q.h)); if (d < dist) { dist = d; best = i; } }); return best; }

  /* ---------- the rules at work ----------------------------------------------------------------------------------------- */
  const HOP = 0.11;
  function change(wait) {
    const a = at(), waves = [], t = now() + (wait || 0), old = new Map(hits.map((h) => [h.key, h])); let end = t; Rules.run(b, a, waves); hits = []; stops = []; runs = [];
    waves.forEach((w) => {
      let far = null, begun = 0;
      w.path.forEach((s) => { const key = w.what + ':' + w.from + ':' + s[0], was = old.get(key), when = was ? was.when : t + (w.t + s[1]) * HOP; hits.push({ key, what: w.what, from: w.from, j: s[0], k: s[1], air: !!s[2], when, done: !!was && was.done }); end = Math.max(end, when); if (b.shaft >= 0 && w.what < 4 && s[2]) { far = Math.floor(s[0] / b.C); begun = begun || when; } });
      if (far !== null) runs.push({ what: w.what, r0: Math.floor(w.from / b.C), r1: far, when: begun });
      const straight = w.path.filter((s) => !s[2]), ends = w.what === 4 ? [straight.filter((s) => s[0] > w.from).pop(), straight.filter((s) => s[0] < w.from).pop()] : [straight[straight.length - 1]];
      ends.forEach((e, side) => {
        const j = e ? e[0] : w.from, C = b.C; let kind = '';
        if (w.what === 1) kind = a[j] === 'h' ? 'rug' : b.slab[j] ? 'slab' : ''; else if (w.what === 8 && !e) kind = b.slab[j] ? 'slab' : ''; else if (w.what === 2) kind = j - C >= 0 && b.slab[j - C] ? 'ceil' : ''; else if (w.what === 4) kind = side === 0 ? (j % C < C - 1 && b.wall[j] ? 'right' : '') : (j % C > 0 && b.wall[j - 1] ? 'left' : '');
        if (kind) stops.push({ what: w.what, j, kind, when: t + (w.t + (e ? e[1] : 0) + 0.6) * HOP });
      });
    });
    const p = current(); ready = fits(p); if (o.onChange) o.onChange(p); buttons(); clearTimeout(judge); judge = setTimeout(verdict, (end - now()) * 1000 + 420);
  }
  /** Once everything has arrived: is it ready to be sent, and how hard is it? */
  function verdict() {
    if (!on || held) return; const n = people.length, got = Rules.run(b, at()), sad = people.some((p) => p.cell >= 0 && Rules.mood(p.t, got[p.cell])); if (!n) { intro(); return; } if (sad) return;
    if (!ready) { const free = people.filter((p) => !p.lock).length; card('few' + n + free, n >= LEAST && free < LEAST ? 'Arkadaşına da iş kalsın. En az üç kişi kilitsiz olsun.' : 'Şimdilik herkes memnun. En az üç kişi olsun.', 'z'); return; }
    const p = current(), h = hard(level(p)); Sound.play('glad'); people.forEach((q) => { if (!calm) bit({ kind: 'heart', x: q.x, y: q.y - q.h, vy: -40, r: 6, life: 0.8 }); });
    card('ok' + p.flats, '<b>Herkes memnun.</b> Zorluk: ' + h.word + '. ' + (h.ways === 1 ? 'Tek çözümü var.' : h.ways > 8 ? 'Çok çözümü var.' : h.ways > 1 ? h.ways + ' çözümü var.' : ''), 'z', 'good'); awake();
  }
  const arrived = (j, t) => { let m = 0; for (const h of hits) if (h.j === j && h.when <= t) m |= h.what; return m; };
  function culprit(j, what) { const l = hits.filter((h) => h.j === j && h.what === what).sort((x, y) => x.k - y.k)[0], p = l && inFlat(l.from); return p ? p.t : ''; }

  /* ---------- the card ----------------------------------------------------------------------------------------------------- */
  function intro() { chosen = null; card('intro', people.length ? 'Kaldığın yerden devam. Kimse küsmesin.' : 'Birini tut, bir daireye bırak. Aynı kişiyi iki kere de koyabilirsin.', 'z'); }
  function card(key, html, face, tone) {
    el.lock.hidden = !(chosen && chosen.cell >= 0 && people.includes(chosen)); if (!el.lock.hidden) { el.lock.classList.toggle('shut', chosen.lock); el.lock.lastChild.textContent = chosen.lock ? 'Kilidi aç' : 'Kilitle'; }
    if (key === sayKey) return; sayKey = key; el.card.className = 'card' + (tone ? ' ' + tone : ''); el.text.innerHTML = html;
    const w = el.who.clientWidth; if (w) { el.who.width = el.who.height = w * dpr; const k = el.who.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0); disc(k, w / 2, w / 2, w / 2, tone === 'good' ? '#f5bd2e' : '#f0dfc4'); People.bust(k, face, w / 2, w / 2, w / 2, { v: chosen ? chosen.v : 0, m: 'calm', act: false }); }
    el.text.style.fontSize = ''; let s = parseFloat(getComputedStyle(el.text).fontSize); while (s > 11 && el.text.scrollHeight > el.card.clientHeight - 6) { s -= 0.5; el.text.style.fontSize = s + 'px'; }
  }
  function talk(p) { chosen = p; card('talk' + p.t + p.v + p.lock, '<b>' + Texts.name(p.t) + '.</b> ' + (p.lock ? 'Eski kiracı. Arkadaşın onu yerinden oynatamaz.' : Texts.FOLK[p.t].line), p.t); }
  function grumble(p) {
    const w = Rules.WHO[p.t], g = arrived(p.cell, now()), bad = (w.hates & g) || (w.needs & ~g), what = [1, 2, 4, 8].find((x) => bad & x); if (!what) return; const from = w.hates & what && g & what ? culprit(p.cell, what) : '', key = p.t + what + from, n = spoken[key] = (spoken[key] === undefined ? -1 : spoken[key]) + 1;
    chosen = p; card('grumble' + key + n + p.v, '<b>' + Texts.name(p.t) + ':</b> ' + Texts.grumble(p.t, what, from, n), p.t);
  }
  function buttons() { el.undo.disabled = !history.length; el.clear.disabled = !people.length; el.send.disabled = !ready; el.send.classList.toggle('lit', ready); }

  /* ---------- steps ----------------------------------------------------------------------------------------------------------- */
  const remember = () => { history.push(people.filter((p) => p.cell >= 0 || p === held).map((p) => [p.t, p.v, p === held ? held.home : p.cell, p.lock]).filter((x) => x[2] >= 0)); if (history.length > 60) history.shift(); };
  function undo() { if (!history.length) return; people = []; history.pop().forEach((x) => { const p = add(x[0], x[2]); p.v = x[1]; p.lock = x[3]; }); Sound.play('back'); sayKey = ''; paint(); change(0); intro(); }
  function clear() { if (!people.length) return; remember(); people = []; Sound.play('back'); paint(); change(0); intro(); }
  function paintIt() { plan.style = (plan.style + 1) % 6; Sound.play('tick'); paint(); const p = current(); if (o.onChange) o.onChange(p); }
  function toggleLock() { const p = chosen; if (!p || !people.includes(p)) return; remember(); p.lock = !p.lock; Sound.play(p.lock ? 'click' : 'tick'); paint(); change(0); talk(p); }
  function land(p) { p.fall = null; p.sqv = -12; Sound.play('drop'); Sound.buzz(14); shakes[p.cell] = now(); const q = spot(p); if (!calm) for (let i = -4; i < 5; i++) bit({ kind: 'dust', x: q.x + i * 6, y: q.y - 2, vx: i * 17, vy: -14 - Math.random() * 20, g: 60, r: 2.5 + Math.random() * 3.5, life: 0.5 }); }
  const bit = (x) => { if (bits.length < 90) bits.push(Object.assign({ vx: 0, vy: 0, g: 0, born: now(), life: 0.7, r: 4 }, x)); };

  /* ---------- the finger --------------------------------------------------------------------------------------------------------- */
  function down(x, y) {
    awake(); Sound.wake(); let p = null, fresh = false;
    b.cells.forEach((i) => { const q = rect(G, i); if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) p = inFlat(i) || p; });
    if (!p) { let dist = 1e9, k = -1; for (let i = 0; i < FOLK.length; i++) { const s = seat(i), d = Math.abs(x - s.x), dy = y - s.y; if (d < Q.f.sw / 2 + 4 && dy < Q.f.signs + 4 && dy > -s.h - 10 && d + Math.abs(dy) * 0.1 < dist) { dist = d + Math.abs(dy) * 0.1; k = i; } } if (k >= 0) { const s = seat(k); p = add(FOLK[k], -1); p.x = s.x; p.y = s.y; p.h = s.h; fresh = true; } }
    if (!p) { sayKey = ''; if (people.length) verdict(); else intro(); return; }
    held = p; p.home = p.cell; p.fresh = fresh; p.fall = null; p.ox = p.x - x; p.oy = p.y - (y + 8); p.fx = p.sx = x; p.fy = p.sy = y; p.over = -1; p.moved = false; p.since = now(); p.av += 1.5; Sound.play('lift'); Sound.buzz(6); talk(p); look();
  }
  function move(x, y) {
    const p = held; if (!p) return; awake(); p.av += clamp((x - p.fx) * 0.05, -2.4, 2.4); p.fx = x; p.fy = y; if (!p.moved && Math.hypot(x - p.sx, y - p.sy) > 9) { p.moved = true; if (p.lock) paint(); look(); }
    const i = p.moved ? cellAt(x, y - 16) : -1; if (i !== p.over) { p.over = i; look(); if (i >= 0) Sound.play('tick'); }
  }
  function up() {
    Sound.wake(); const p = held; if (!p) return; const i = p.over, gone = () => { people = people.filter((q) => q !== p); }; awake();
    if (!p.moved) { held = null; preview = null; Sound.play('tick'); if (p.fresh) gone(); else { p.sqv = -5; ping(p); if (p.mood === 'mad' || p.mood === 'sad') grumble(p); } return; }
    if (i < 0) { if (p.fresh) { held = null; preview = null; gone(); Sound.play('back'); return; } remember(); held = null; preview = null; gone(); if (chosen === p) chosen = null; Sound.play('back'); paint(); change(0); sayKey = ''; if (!people.length) intro(); return; }
    if (i === p.home) { held = null; preview = null; Sound.play('drop'); p.sqv = -8; if (p.lock) paint(); return; }
    remember(); const there = people.find((q) => q.cell === i && q !== p); held = null; preview = null; if (there) { if (p.home >= 0) { there.cell = p.home; there.sqv = 7; } else people = people.filter((q) => q !== there); }
    p.cell = i; const q = spot(p), high = q.y - p.y; let wait = 0; if (high > 4 && !calm) { wait = clamp(Math.sqrt(high / 1500), 0.05, 0.3); p.fall = { t0: now(), len: wait, x: p.x, y: p.y }; Sound.play('fall'); } else land(p);
    paint(); change(wait);
  }
  function cancel() { const p = held; held = null; preview = null; if (p) { if (p.fresh) people = people.filter((q) => q !== p); paint(); awake(); } }
  /** His things set out once more. */
  function ping(p) { const t = now(); hush = t + 1.6; hits.forEach((h) => { if (h.from === p.cell) { h.when = t + h.k * HOP; h.done = false; } }); }
  /** What would happen if he were let go here: only his own things, not the whole chain. */
  function look() {
    const p = held; preview = null; if (!p) return; const over = p.moved ? p.over : p.cell; if (over < 0) return; const a = at(); preview = { over, reach: [], effect: {} };
    if (p.cell !== over) { const there = a[over]; if (p.cell >= 0) a[p.cell] = there; a[over] = p.t; }
    const w = Rules.WHO[p.t], what = w.sends || (w.turns && w.turns[1]); if (!what) return; const sure = !!w.sends || !!(Rules.run(b, a)[over] & w.turns[0]); preview.what = what; preview.sure = sure;
    Rules.spread(b, a, over, what, (j, k, air) => {
      const n = a[j] && Rules.WHO[a[j]], e = !n || !sure ? '' : n.hates & what ? 'fear' : (n.needs & what) || (n.turns && n.turns[0] === what) ? 'hope' : ''; preview.reach.push({ j, k, air: !!air, e });
      if (e) preview.effect[j] = { m: e, of: what, look: what === 4 ? Math.sign(over - j) : air ? (j % b.C <= b.shaft ? 1 : -1) : 0, lookY: what === 4 ? 0 : what === 2 ? 1 : -1 };
    });
  }

  /* ---------- a frame --------------------------------------------------------------------------------------------------------------- */
  function awake() { idleFrom = now(); if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function frame() {
    raf = 0; if (!on) return; const t = now(); if (!last) last = t - 0.016;
    const lively = !!held || enter > 0 || bits.length > 0 || hits.some((h) => !h.done) || people.some((p) => p.fall || !p.still || Math.abs(p.sqv) > 0.05 || Math.abs(p.av) > 0.02); if (!lively && t - idleFrom > (calm ? 0.4 : 40)) { draw(t); return; }      // nothing moves any more: no loop
    raf = requestAnimationFrame(frame); if (!lively && t - drawn < 0.031) return; const dt = Math.min(0.05, t - last); last = t; drawn = t; step(t, dt); draw(t);
  }
  function step(t, dt) {
    enter *= Math.exp(-dt * 11); if (enter < 0.004) enter = 0;
    hits.forEach((h) => { if (!h.done && t >= h.when) { h.done = true; const p = inFlat(h.from); Sound.play(h.what === 1 && p && p.t === 'x' ? 'bark' : h.what, h.k, 0.055); if (h.what === 1) shakes[h.j] = t; if (h.what === 8 && !calm) { const q = rect(G, h.j); for (let i = 0; i < 5; i++) bit({ kind: 'drop', x: q.x + q.w * 0.31, y: floorOf(G, h.j) - 4, vx: (i - 2) * 26, vy: -60, g: 260, r: 2.4, life: 0.4 }); } } });
    people.forEach((p) => {
      p.still = true;
      if (p === held && p.moved) { p.ox *= Math.exp(-dt * 28); p.oy *= Math.exp(-dt * 28); p.x = p.fx + p.ox; p.y = p.fy + 8 + p.oy; p.h += (Math.max(G.hc, Q.f.h) * 1.12 - p.h) * (1 - Math.exp(-dt * 20)); p.still = false; }
      else if (p.fall) { const q = spot(p), f = (t - p.fall.t0) / p.fall.len; if (f >= 1) { p.x = q.x; p.y = q.y; land(p); } else { p.x = lerp(p.fall.x, q.x, Math.min(1, f * 1.5)); p.y = lerp(p.fall.y, q.y, f * f); p.h += (q.h - p.h) * (1 - Math.exp(-dt * 20)); } p.still = false; }
      else if (p.cell >= 0) { const q = spot(p), k = calm ? 1 : 1 - Math.exp(-dt * 17); if (Math.abs(q.x - p.x) + Math.abs(q.y - p.y) + Math.abs(q.h - p.h) > 0.3) { p.x += (q.x - p.x) * k; p.y += (q.y - p.y) * k; p.h += (q.h - p.h) * k; p.still = false; } else { p.x = q.x; p.y = q.y; p.h = q.h; } }
      p.av += (-p.ang * 130 - p.av * 7) * dt; p.ang = clamp(p.ang + p.av * dt, -1.1, 1.1); p.sqv += (-p.sq * 420 - p.sqv * 17) * dt; p.sq += p.sqv * dt; if (calm) p.sq = p.ang = p.sqv = p.av = 0; feel(p, t);
    });
  }
  function feel(p, t) {
    const m = (p === held && p.moved) || p.cell < 0 ? 'held' : (() => { const x = p.fall ? 0 : Rules.mood(p.t, arrived(p.cell, t)); return x === 2 ? 'mad' : x === 1 ? 'sad' : People.content(p.t); })(); if (m === p.mood) return; const old = p.mood; p.mood = m; p.moodAt = t; if (m === 'held') return; const talkative = !held && t > hush && history.length > 0;
    if (m === 'mad') { Sound.play(p.t === 'e' ? 'cry' : 'mad', 0, 0.16); p.sqv = 5; if (talkative) grumble(p); } else if (m === 'sad') { Sound.play(p.t === 'e' ? 'cry' : 'sad', 0, 0.16); if (talkative && !people.some((x) => x.mood === 'mad' && t - x.moodAt < 0.6)) grumble(p); }
    else if (old === 'mad' || old === 'sad') { Sound.play('glad', 0, 0.12); if (!calm) bit({ kind: 'heart', x: p.x, y: p.y - p.h, vy: -40, r: 6, life: 0.8 }); }
  }

  /* ---------- the picture --------------------------------------------------------------------------------------------------------------- */
  function draw(t) {
    const c = ctx, sky = House.style(plan.style).sky, S = Q.S; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = sky; c.fillRect(0, 0, W, H); disc(c, Q.wide ? S.x + S.w * 0.12 : W * 0.86, S.y + 32, 21, '#ffd98a');
    c.save(); c.translate(enter * W * 0.5, 0); c.drawImage(bg, 0, 0, W, H); if (G.level.lift !== undefined) House.cabin(c, G, calm ? 0 : (Math.sin(t * 0.35) + 1) / 2 * (G.R - 1), 0);
    runs.forEach((r) => { if (t > r.when) House.shaftStream(c, G, r.what, r.r0, r.r1, t, { age: t - r.when, calm }); }); const over = held && held.moved ? held.over : -1;
    b.cells.forEach((i) => {
      const q = rect(G, i), since = shakes[i] ? t - shakes[i] : 9, p = people.find((x) => x.cell === i && !(x === held && x.moved)), y = floorOf(G, i), e = G.sl; if (since < 0.3 && !calm) { const sh = Math.sin(since * 60) * 2.4 * (1 - since / 0.3); c.drawImage(bg, (q.x + e * 0.5) * dpr, (q.y + e * 0.5) * dpr, (q.w - e) * dpr, (q.h - e) * dpr, q.x + e * 0.5, q.y + e * 0.5 + sh, q.w - e, q.h - e); }
      if (p && p.t === 'h') House.rug(c, G, q, y); if (p && p.t === 'l') House.wash(c, G, q, t, calm); if (held && held.moved) poly(c, [[q.x + q.w * 0.42, q.y + e], [q.x + q.w * 0.58, q.y + e], [q.x + q.w * 0.94, y], [q.x + q.w * 0.06, y]], i === over ? 'rgba(255,226,120,.62)' : 'rgba(255,240,170,.28)'); streams(i, p, t);
    });
    stops.forEach((x) => { if (t >= x.when) House.stopMark(c, G, x, t, calm); }); b.cells.forEach((i) => { if (i >= G.C && b.open[i - G.C]) return; const p = inFlat(i); if (arrived(i, t) & 2 || (p && p !== held && p.t === 'f')) House.smoke(c, G, i, t, calm); });
    people.forEach((p) => { if (p.cell >= 0 && !(p === held && p.moved)) home(p, t); }); if (preview) reach(t); plates(t);
    people.forEach((p) => { if (p.cell >= 0 && !(p === held && p.moved) && !p.fall && (p.mood === 'mad' || p.mood === 'sad') && !(preview && preview.effect[p.cell])) complain(p, t); }); tray(t); c.restore();
    bits = bits.filter((k) => t - k.born < k.life); bits.forEach((k) => { const a = t - k.born, x = k.x + k.vx * a, y = k.y + k.vy * a + k.g * a * a / 2; c.globalAlpha = 1 - a / k.life; if (k.kind === 'heart') heart(c, x, y, k.r); else disc(c, x, y, k.r, k.kind === 'drop' ? HUE[8] : 'rgba(255,246,230,.85)'); }); c.globalAlpha = 1; if (held && held.moved) hook(held, t);
  }
  function streams(i, p, t) {
    const w = p && Rules.WHO[p.t], first = {}; for (const h of hits) if (h.j === i && h.when <= t && (!first[h.what] || (first[h.what].air && !h.air) || (first[h.what].air === h.air && h.when < first[h.what].when))) first[h.what] = h;
    for (const x of [1, 2, 4, 8]) { const h = first[x]; if (h) House.stream(ctx, G, x, i, t, { bad: !!(w && w.hates & x), age: t - h.when, calm, side: x === 4 ? (h.from > i ? 1 : -1) : h.air ? (i % b.C <= b.shaft ? 1 : -1) : 0 }); }
  }
  function home(p, t) {
    const c = ctx, q = rect(G, p.cell), f = preview && preview.effect[p.cell], w = Rules.WHO[p.t]; let m = p.mood === 'held' ? 'calm' : p.mood || 'calm', a = {}, aside = 0; if (f && !(m === 'mad' && f.m === 'hope')) { m = f.m; a = f; }
    let lx = Math.sin(t * 0.5 + p.cell) > 0.3 ? 0.7 : -0.4, ly = 0; if (preview && held && held.moved && preview.over === p.cell && p !== held) { aside = (held.x > p.x ? -1 : 1) * G.cw * 0.24; m = 'shock'; a = { m, look: -Math.sign(aside), lookY: -1 }; }
    p.aside = calm ? aside : (p.aside || 0) + (aside - (p.aside || 0)) * 0.3; if (a.m) { lx = a.look || 0; ly = a.lookY || 0; } else if (held && held.moved && m !== 'sleep') { lx = clamp((held.x - p.x) / 90, -1, 1); ly = clamp((held.y - held.h * 0.5 - p.y + p.h * 0.7) / 110, -1, 1); }
    const k = p.h / 100, sq = clamp(p.sq, -0.32, 0.32), g = arrived(p.cell, t); c.save(); if (Math.abs(p.y - floorOf(G, p.cell)) <= 6) { c.beginPath(); c.rect(q.x - 3, q.y + 2, q.w + 6, q.h); c.clip(); } c.translate(p.x + p.aside, p.y); c.scale(k * (1 - sq * 0.7), k * (1 + sq));
    People.draw(c, p.t, { m, t: calm ? 1.3 : t + p.cell * 0.7, v: p.v, room: true, act: !calm && !p.fall && (!!w.sends || !!(w.turns && g & w.turns[0])), look: lx, lookY: ly, of: a.of }); c.restore();
    if (m === 'sleep') { const head = p.t === 's' ? -0.32 : 0.24; for (let i = 0; i < 3; i++) { const z = calm ? 0.5 : (t * 0.42 + i / 3 + p.cell * 0.17) % 1; c.globalAlpha = Math.sin(z * Math.PI); words(c, 'z', p.x + p.h * (head + z * 0.2), p.y - p.h * (0.6 + z * 0.4), p.h * (0.13 + z * 0.12), INK); } c.globalAlpha = 1; }
  }
  function plates(t) {
    const want = held ? 1 : 0; grow = calm ? want : grow + (want - grow) * 0.3; const r = lerp(10, clamp(Math.min(G.ch * 0.14, G.cw * 0.13), 10, 14), grow);
    people.forEach((p) => { if (p.cell < 0 || (p === held && p.moved) || p.fall) return; const q = rect(G, p.cell), f = preview && preview.effect[p.cell]; signRow(ctx, p.t, q.x + q.w / 2, floorOf(G, p.cell) + (b.slab[p.cell] ? G.sl * 1.5 : G.sl * 0.5), Math.max(q.w, 46), r * (f && !calm ? 1.12 + Math.sin(t * 9) * 0.07 : 1)); });
  }
  function complain(p, t) {
    const m = p.mood, w = Rules.WHO[p.t], g = arrived(p.cell, t), bad = m === 'mad' ? w.hates & g : w.needs & ~g, list = [1, 2, 4, 8].filter((x) => bad & x), q = rect(G, p.cell), r = clamp(q.h * 0.15, 10, 21), since = t - p.moodAt, pop = calm ? 1 : clamp(since / 0.16, 0, 1) * (1 + Math.max(0, 0.3 - since) * 0.9), c = ctx;
    list.forEach((x, i) => {
      const bx = p.x + Math.max(p.h * 0.36, r * 1.9) + i * r * 2.3 - (list.length - 1) * r * 0.6, by = p.y - p.h * 0.98; c.save(); c.translate(Math.min(bx, q.x + q.w - r * 1.1 + i * 2), Math.max(by, q.y + r * 1.15)); c.scale(pop, pop); c.rotate(calm ? 0 : m === 'mad' ? Math.sin(t * 16) * 0.1 : Math.sin(t * 2.4) * 0.05);
      if (m === 'mad') { c.fillStyle = RED; c.beginPath(); for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10, d = r * (k % 2 ? 1.12 : 1.42); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.fill(); disc(c, 0, 0, r, '#fff'); glyph(c, x, 0, 0, r * 0.72, HUE[x]); } else { disc(c, 0, 0, r * 1.2, '#fff'); disc(c, -r * 0.95, r * 1.1, r * 0.24, '#fff'); sign(c, 'need', x, 0, 0, r * 0.84); } c.restore();
    });
  }
  /** Where he would land, and the way his things would take from there. */
  function reach(t) {
    const c = ctx, v = preview, q = rect(G, v.over); if (!held.moved && t - held.since < 0.12) return; const frameOf = (z, color, w, d) => { c.strokeStyle = color; c.lineWidth = w; c.beginPath(); rr(c, z.x + d, z.y + d, z.w - d * 2, z.h - d * 2, 5); c.stroke(); };
    if (held.moved) { const y = floorOf(G, v.over), k = clamp(1.15 - Math.abs(y - held.y) / (G.ch * 1.3), 0.35, 1); oval(c, q.x + q.w / 2, y - 1, held.h * 0.34 * k, held.h * 0.065 * k, 'rgba(46,26,64,' + 0.42 * k + ')'); } frameOf(q, PAPER, 4, 2); frameOf(q, INK, 1.5, 2); if (!v.what) return;
    v.reach.forEach((x) => {
      const z = rect(G, x.j), a = calm ? 0.9 : 0.62 + 0.38 * Math.sin(t * 8 - x.k * 1.1), col = x.e === 'fear' ? RED : HUE[v.what]; c.save(); c.globalAlpha = (v.sure ? 0.2 : 0.09) * a; c.fillStyle = col; c.fillRect(z.x + G.sl / 2, z.y + G.sl / 2, z.w - G.sl, z.h - G.sl); c.globalAlpha = v.sure ? a : a * 0.55; if (!v.sure) c.setLineDash([7, 6]); frameOf(z, col, 4, 4); c.setLineDash([]); c.globalAlpha = v.sure ? 1 : 0.6;
      const right = x.j > v.over, side = x.air ? (x.j % b.C <= b.shaft ? 0.84 : 0.16) : v.what === 4 ? (right ? 0.14 : 0.86) : v.what === 2 ? 0.84 : 0.16, slide = calm ? 0 : ((t * 1.4 - x.k * 0.18) % 1 + 1) % 1 * 7; badge(c, 'send', v.what, z.x + z.w * side + (v.what === 4 ? (right ? slide : -slide) : 0), z.y + z.h * (v.what === 2 ? 0.62 : v.what === 4 ? 0.2 : 0.24) + (v.what === 4 ? 0 : v.what === 2 ? -slide : slide), clamp(z.h * 0.13, 10, 15)); c.restore();
    });
  }
  const TOP = { k: 91, c: 100, o: 92, x: 95, e: 84 };     // how tall they are; the hook holds them there
  function hook(p, t) {
    const c = ctx, k = p.h / 100, top = TOP[p.t] || 104, hx = p.x - p.ang * 26, hy = p.y - k * (top + 2), tx = lerp(hx, p.x - p.ang * 60, 0.3), ty = Math.max(-20, hy - 95), g = c.createLinearGradient(hx, hy - 9, tx, ty); c.save(); g.addColorStop(0, INK); g.addColorStop(0.35, INK); g.addColorStop(1, 'rgba(46,26,64,0)'); line(c, [[tx, ty], [hx, hy - 9]], 3, g); arc(c, hx, hy - 3, 5.5, -1.7, 2.4, 3.4, INK);
    c.translate(hx, hy); c.rotate(p.ang * 0.55); c.scale(k, k); c.translate(0, top); People.draw(c, p.t, { m: 'held', t: calm ? 0 : t, v: p.v, swing: calm ? 0 : clamp(-p.ang * 1.3, -1.2, 1.2) }); c.restore();
  }
  /** The row that never gets empty: pictures that are painted once and copied. */
  function tray(t) {
    const c = ctx, f = Q.f; if (Q.wide) Draw.box(c, Q.B.x - 6, Q.B.y + 2, Q.B.w + 12, Q.B.h - 2, 16, '#a87a9a');
    [...FOLK].forEach((x, i) => {
      const z = seat(i), up_ = held && held.fresh && held.moved && held.t === x, key = x + Math.round(z.h); let s = poses.get(key);
      if (!s) { s = document.createElement('canvas'); const h = z.h; s.width = Math.ceil(h * 1.36 * dpr); s.height = Math.ceil(h * 1.42 * dpr); const k = s.getContext('2d'); k.setTransform(dpr * h / 100, 0, 0, dpr * h / 100, 0.64 * h * dpr, 1.28 * h * dpr); oval(k, 0, 1, 27, 4.5, 'rgba(46,26,64,.22)'); People.draw(k, x, { m: 'calm', t: 1.3, v: 0, look: 0.4 }); poses.set(key, s); }
      const w = s.width / dpr, h = s.height / dpr, sq = calm ? 0 : Math.sin(t * 2.2 + i) * 0.008; if (up_) c.globalAlpha = 0.45; c.drawImage(s, z.x - w * 0.4706, z.y - h * 0.9014 * (1 + sq), w, h * (1 + sq)); c.globalAlpha = 1; signRow(c, x, z.x, z.y + f.r + 5, f.sw - 2, f.r);
    });
  }

  /** For the tests. */
  function state() {
    if (!on) return { open: false }; const R0 = root.getBoundingClientRect(), mid = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    return { open: true, flats: current().flats, plan: current(), ready, looping: !!raf, card: el.text.textContent, unhappy: people.filter((p) => ['mad', 'sad'].includes(p.mood)).map((p) => p.t), seats: [...FOLK].map((t, i) => { const s = seat(i); return { t, x: R0.left + s.x, y: R0.top + s.y - s.h * 0.4 }; }), rooms: b.cells.map((i) => { const q = rect(G, i); return { i, x: R0.left + q.x + q.w / 2, y: R0.top + q.y + q.h / 2 + 12 }; }),
      buttons: [...root.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => Object.assign({ id: x.dataset.do || 'mute', off: x.disabled }, mid(x))) };
  }
  return { SHAPES, FOLK, fits, level, hard, open, close, state, get running() { return on; } };
})();

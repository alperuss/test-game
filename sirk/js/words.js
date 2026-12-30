/* Words: what stands over the 3D picture of an act: points, best, lives, metres, chain, words that jump up at a figure, the bubble, the
   hand, the name of the act on the curtain. All of it elements of the page: sharp on every screen, and the phone moves them by itself.
   js/show.js asks for it only while the 3D picture is on, the pixels have their own (hud, words, talk). An element is touched only when
   what it says has changed, so a picture normally costs nothing here.
   Words lie on nothing that counts: the display is one row at the upper edge (lying down it is above the highest flame; on the trapeze, where everything hangs up there, it is on the sand), words at a
   figure look for free air (Uc.gap), the hand and, on the trapeze and on a phone lying down, the bubble are on the sand before the ring. */
(function (root) {
  'use strict';
  const doc = root.document, X = root.Pixels, L = root.Look, api = {}; let el = null, box = null, on = false, U = 0, T = 0 /* points for a unit of the picture, for a unit of the writing: never too small to read */, upright = null; const E = {}, last = {}, slots = [], signs = [];
  const make = (cls, to, tag) => { const e = doc.createElement(tag || 'div'); e.className = cls; (to || box).appendChild(e); return e; };
  const say = (k, t) => { if (last[k] !== t) { last[k] = t; E[k].textContent = t; } }, mark = (k, cls, v) => { const id = k + cls; v = !!v; if (last[id] !== v) { last[id] = v; E[k].classList.toggle(cls, v); } }, see = (k, v) => { const id = k + '?'; v = !!v; if (last[id] !== v) { last[id] = v; E[k].hidden = !v; } };
  const build = to => {
    el = to; box = make('soz', el); box.setAttribute('aria-hidden', 'true'); box.hidden = true;
    E.drape = make('perde'); E.name = make('ad'); E.over = make('ust', E.name); E.act = make('isim', E.name);
    E.bar = make('sira'); E.points = make('puan', E.bar); E.chain = make('seri', E.bar); E.best = make('iyi', E.bar); E.lives = make('canlar', E.bar); E.way = make('metre');
    E.tip = make('ipucu'); E.note = make('haber'); E.touch = make('dokun'); E.hand = make('el', E.touch, 'span'); E.touchText = make('soyle', E.touch, 'span'); E.ready = make('hazir'); E.more = make('devam');
    E.talk = make('balon'); E.face = make('yuz', E.talk, 'canvas'); E.said = make('laf', E.talk);
    for (let i = 0; i < 8; i++) { const e = make('pat'), t = make('yazi', e, 'span'); e.hidden = true; slots.push({ e, t, p: null, x: 0, w: 0, h: 0, to: 0, born: 0, seen: 0, done: 0, gone: false, big: false }); } for (let i = 0; i < 4; i++) { const e = make('yol'); e.hidden = true; signs.push({ e, t: '', x: -1e3, y: 0 }); }
    for (const k of ['over', 'chain', 'best', 'tip', 'note', 'touch', 'ready', 'more', 'talk', 'name', 'drape']) { E[k].hidden = true; last[k + '?'] = false; }
  };
  const hearts = (n, most, costume) => { // little heads, the lost ones grey
    const id = n + '/' + most + costume; if (last.lives === id && last.pics === !!L.picture('figur')) return; last.lives = id; last.pics = !!L.picture('figur'); while (E.lives.children.length < most) make('can', E.lives, 'i'); while (E.lives.children.length > most) E.lives.lastChild.remove();
    const c = Math.max(0, root.Sprites.COSTUMES.findIndex(q => q.id === costume)), q = L.PICS['bas' + c]; [...E.lives.children].forEach((e, i) => { e.className = 'can' + (i < n ? '' : ' yok') + (last.pics ? ' resim' : ''); e.style.backgroundImage = last.pics ? `url(${L.url('figur')})` : ''; if (last.pics) { e.style.backgroundSize = 1280 / q[2] * 100 + '% auto'; e.style.backgroundPosition = `${q[0] / (1280 - q[2]) * 100}% ${q[1] / (L.PICS.high - q[3]) * 100}%`; } });
  };
  const COLOR = { Y: 'altin', y: 'altin', p: 'pembe', m: 'nane', w: '', c: '' };
  /* Words at a figure. All words of one moment are one block, the last one lowest. Where it goes:
     1. above him, in free air. Older words make room upwards, one after the other, and when there is no more room the oldest goes.
     2. Lying down the strip with lives, points and chain is taken, and so are the metre, the note, the sentence and the words that are there already. When he
        is so high that nothing fits between him and that strip, the block stands right of the strip or beside him, whichever is nearer.
     js/show.js says how high and how wide he is just now (low, head, x0, x1). */
  let count = 0; const fresh = [], taken = [], spans = [], board = [0, 0, 0, 0]; // board: the note (Yeni rekor!), it stands longer than words do
  const live = s => s.p && !s.gone, meet = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.to < b.to + b.h - 0.6 && a.to + a.h > b.to + 0.6;
  const move = s => { s.e.style.transform = `translate3d(${(s.x * U).toFixed(1)}px,${(s.to * U).toFixed(1)}px,0)`; };
  const drop = s => { if (!s.gone) { s.gone = true; s.e.style.opacity = 0; } };
  const area = (e, r, right) => { let x = 0, y = 0; for (let o = e; o && o !== box; o = o.offsetParent) { x += o.offsetLeft; y += o.offsetTop; } r[0] = x / U - 2; r[1] = y / U - 1; r[2] = (x + e.offsetWidth) / U + 2 + (right || 0); r[3] = (y + e.offsetHeight) / U + 1; return r; }; // without its animation
  const settle = q => { // the note, measured once. Lying down it stands in the line of the points: right of them if there is room up to the metre, else one line lower
    const st = E.note.style; st.left = st.right = st.top = ''; area(E.note, board); if (upright || q.act.airy) return; const a = area(E.bar, [], E.chain.hidden ? 26 * T / U : 0), x = a[2] + 13 /* the points grow by a digit while it stands */; if (board[0] >= x) return;
    if (x + board[2] - board[0] < E.way.offsetLeft / U - 4) { st.left = (x + 2) * U + 'px'; st.right = 'auto'; } else st.top = (a[3] + 1) * U + 'px'; area(E.note, board); };
  const roof = (s, q) => { const v = q.view; if (upright) return v.top + 41 * T / U; const r = taken[0]; return !q.act.airy && r && s.x < r[2] && s.x + s.w > r[0] ? r[3] : v.top + 2; };
  const lift = (s, to, q) => { // up it goes, and so does whoever stands there
    if (last.noted && s.x < board[2] && s.x + s.w > board[0] && to < board[3] && to + s.h > board[1]) to = board[1] - s.h;
    s.to = to; if (to < roof(s, q)) return drop(s); move(s); for (const k of slots) if (k !== s && live(k) && meet(k, s)) lift(k, s.to - k.h, q);
  };
  // what lies over the picture between x and x + w, as heights above the ground
  const between = (x, w, v, words) => { spans.length = 0; for (const r of taken) if (x < r[2] && x + w > r[0]) spans.push(v.ground - r[3], v.ground - r[1]); if (words) for (const s of slots) if (live(s) && s.born !== count && x < s.x + s.w && x + w > s.x) spans.push(v.ground - s.to - s.h, v.ground - s.to); return spans; };
  const place = q => {
    const v = q.view, k = T / U, n = fresh.length, high = n * fresh[0].h, hx = v.hero + v.lean; let l = 1e9, r = -1e9, want = 1e9;
    for (const s of fresh) { const m = 2 + s.w * 0.06; /* it comes in a little too large */ s.x = Math.max(m, Math.min(v.W - s.w - m, hx + s.p.dx - s.w / 2)); l = Math.min(l, s.x); r = Math.max(r, s.x + s.w); want = Math.min(want, s.p.y - 4); }
    const w = r - l, top = v.ground - v.top - (upright ? 46 : 3) * k, floor = v.ground - v.H + (upright ? 90 : q.act.airy ? 44 : 4) * k, run = q.speed * 0.8, left = v.x - v.hero - 0.5;
    taken.length = 0; if (!upright) taken.push(area(E.bar, [], E.chain.hidden ? 26 * k : 0)); if (!E.way.hidden) taken.push(area(E.way, [])); if (!E.note.hidden) taken.push(area(E.note, [])); if (!E.tip.hidden) taken.push(area(E.tip, [])); if (!E.talk.hidden) taken.push(area(E.talk, []));
    if (!upright) taken.push([v.W - 60 / U, 0, v.W, v.top + 52 / U]); // the pause
    const own = x => x < hx + q.x1 + 3 && x + w > hx + q.x0 - 3, gap = root.Uc && root.Uc.gap, rise = upright || q.act.airy ? q.head + 6 : Math.max(q.head, q.head - q.low + 44) + 3; // lying down there must be room for his next leap too
    let bx = NaN, by = NaN, best = 1e9; const attempt = (x, bare) => { x = Math.max(2, Math.min(v.W - w - 2, x)); const o = own(x), y = gap ? gap(left + x - 2, left + x + w + 2 + run, want, high, floor, top, o ? q.low : -1e9, o ? rise : -1e9, between(x, w, v, !upright), bare) : NaN, c = Math.abs(x - l) * 0.7 + Math.abs(y - want); if (c < best) { best = c; bx = x; by = y; } };
    for (let bare = 0; bare < 2 && !(by === by); bare++) { attempt(l, bare); if (!upright) { const a = taken[0][2] + 3; if (!q.act.airy) attempt(a, bare); attempt(hx + q.x1 + 5, bare); for (let x = 30; x < 150 && a + x + w < v.W; x += 24) attempt((q.act.airy ? hx : a) + x, bare); } }
    if (!(by === by)) { bx = upright || q.act.airy ? l : Math.min(v.W - w - 2, taken[0][2] + 3); by = upright ? Math.min(top - high, Math.max(want, q.head + 8)) : top - high; for (const s of slots) if (live(s) && s.born !== count && !upright) drop(s); }
    fresh.forEach((s, i) => { s.x += bx - l; if (bx !== l) s.x = bx + (w - s.w) / 2; s.to = v.ground - by - high + i * s.h; s.e.style.transition = 'none'; move(s); void s.e.offsetWidth; s.e.style.transition = ''; /* it does not fly in from where it was used last */ }); for (const s of fresh) for (const o of slots) if (live(o) && o.born !== count && meet(o, s)) lift(o, fresh[0].to - o.h, q); // above the whole block
  };
  const pops = q => {
    count++; fresh.length = 0;
    for (const p of q.pops) { if (p.fixed) continue; let s = p.slot; if (s && s.p !== p) continue; // its place went to a newer one
      if (!s) { for (const k of slots) if (k.seen !== count && (!s || !k.p && s.p || (k.p && s.p && k.seen < s.seen))) s = k; if (!s) continue; s.p = p; p.slot = s; s.t.textContent = p.text; s.big = p.color === 'Y' || p.text.length < 8; s.e.className = 'pat ' + (COLOR[p.color] || '') + (s.big ? ' buyuk' : ''); s.h = 15 * T / U; s.e.hidden = false; s.e.style.opacity = ''; s.gone = false; s.t.style.animation = 'none'; s.w = s.t.offsetWidth / U + 1; s.t.style.animation = ''; s.born = count; fresh.push(s); }
      s.seen = count; }
    if (fresh.length) place(q);
    // he leaps up into his own words: they ride on his hat, and where there is no more room above they go
    let base = q.head + 5; const v = q.view, a = v.hero + v.lean + q.x0, b = v.hero + v.lean + q.x1; for (let n = 0; n < slots.length; n++) { let s = null; for (const k of slots) if (live(k) && k.seen === count && k.done !== count && (!s || k.to > s.to)) s = k; if (!s) break; s.done = count; const low = v.ground - s.to - s.h; if (s.x > b || s.x + s.w < a || low >= base - 2 || low + s.h < q.low) continue; lift(s, v.ground - base - s.h, q); base += s.h; }
    for (const s of slots) if (s.p && s.seen !== count) { s.p = null; s.e.hidden = true; }
  };
  const hints = (list, q) => { for (let i = 0; i < signs.length; i++) { const s = signs[i], h = list && list[i]; if (!h) { if (s.t) { s.t = ''; s.e.hidden = true; } continue; } if (s.t !== h[0]) { s.t = h[0]; s.e.textContent = h[0]; s.e.hidden = false; } if (s.x !== h[1] || s.y !== h[2]) { s.x = h[1]; s.y = h[2]; s.e.style.transform = `translate3d(${(h[1] * U).toFixed(1)}px,${(h[2] * U).toFixed(1)}px,0) translateX(-50%)`; } } void q; };
  const face = (who, f) => { const id = who + f; if (last.face === id) return; const im = L.picture('figur'), c = E.face, r = L.PICS[id]; if (im && r) { last.face = id; c.width = r[2]; c.height = r[3]; c.getContext('2d').drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]); return; } const a = root.Picture.portrait({ who, frame: f }); if (a) { last.face = id; c.width = a.width; c.height = a.height; c.getContext('2d').drawImage(a, 0, 0); } };

  /* One picture. q: view, act, st, points, best, beaten, lives, most, chain, left, pops, note, bubble, waiting (null or seconds to hold), title, tip,
     phase, ready, over, paused, ended, speed, low, head, x0, x1, words. q is the same object every time */
  api.paint = q => {
    const v = q.view; if (!box) build(q.el); if (!on) { on = true; box.hidden = false; L.load(); } if (U !== v.unit || upright !== v.upright || last.top !== v.top || last.left0 !== v.left0 || last.H !== v.H) { U = v.unit; T = Math.max(U, Math.min(v.wide, v.high) / (v.upright ? 215 : 205)); upright = v.upright; last.top = v.top; last.left0 = v.left0; last.H = v.H; const s = box.style; s.setProperty('--u', T + 'px'); s.setProperty('--ust', v.top * U + 'px'); s.setProperty('--sol', v.left0 * U + 'px'); s.setProperty('--yer', v.sky * U + 'px'); box.classList.toggle('dik', upright); box.classList.toggle('yatik', !upright); box.classList.toggle('dar', v.wide / T < 180); } if (last.airy !== q.act.airy) { last.airy = q.act.airy; box.classList.toggle('havada', !!q.act.airy); }
    if (last.still !== !!q.paused) { last.still = !!q.paused; box.classList.toggle('dur', last.still); }
    say('points', X.number(q.points)); see('best', q.best > 0); if (q.best) { say('best', q.beaten ? 'Yeni rekor' : 'En iyi ' + X.number(q.best)); mark('best', 'yeni', q.beaten); } hearts(q.lives, q.most, v.costume);
    const c = q.chain > 1 && !q.ended; see('chain', c); if (c && last.chainN !== q.chain) { last.chainN = q.chain; E.chain.textContent = 'x' + Math.min(5, q.chain); E.chain.style.animation = 'none'; void E.chain.offsetWidth; E.chain.style.animation = ''; } if (!c) last.chainN = 0;
    const run = q.phase !== 'intro' && q.phase !== 'close'; see('way', run); if (run) { say('way', q.left + ' m'); mark('way', 'az', q.left <= 10 && q.left > 0); }
    const n = q.phase === 'intro' && q.act.name; see('name', n); if (n) { say('act', q.act.name); see('over', q.title); if (q.title) say('over', q.title); } see('drape', q.wait); if (q.wait) velvet(v); mark('name', 'acik', !q.wait && v.curtain < 0.86);
    see('tip', q.tip && !q.bubble); if (last.lesson !== !!q.tip) { last.lesson = !!q.tip; box.classList.toggle('lehre', last.lesson); } if (q.tip && !q.bubble) say('tip', q.tip); const at = n && q.tip && !q.bubble ? q.tip + U + v.wide : ''; if (last.nameAt !== at) { last.nameAt = at; /* the name of the act stands below the last line of the sentence */ E.name.style.top = at ? `max(32%, ${E.tip.offsetTop + E.tip.offsetHeight + 12}px)` : ''; } see('note', q.note); if (q.note) { say('note', q.note.text); mark('note', 'nane', q.note.color === 'm'); if (last.noted !== q.note) { last.noted = q.note; settle(q); } } else last.noted = null;
    const w = q.waiting !== null && !(q.ready && !q.paused); see('touch', w); if (w) say('touchText', q.waiting > 0.2 ? 'Dokun, basılı tut!' : 'Şimdi dokun!'); see('ready', q.ready); if (q.ready) { say('ready', q.ready); mark('ready', 'durdu', q.ready === 'Durdu'); } see('more', q.more); if (q.more) say('more', q.more);
    const b = (w || q.ready && !q.paused) && upright && q.act.airy ? null /* the sand is taken by the hand */ : q.bubble; see('talk', b); if (last.talks !== !!b) { last.talks = !!b; doc.documentElement.classList.toggle('konus', !!b); } /* the board of the friend steps aside, see menus.css */ if (b) { if (last.said !== b) { last.said = b; E.said.textContent = b.text; last.face = ''; E.talk.style.animation = 'none'; void E.talk.offsetWidth; E.talk.style.animation = ''; } mark('talk', 'alt', !upright); face(b.who, (b.t >> 4) % 2 && b.t < 200 ? 1 : 0); } else last.said = null;
    pops(q); hints(q.words, q);
  };
  // while the 3D picture is still being made: velvet of the menus, so that nobody sees a hole
  const velvet = v => { const id = v.wide + 'x' + v.high; if (last.velvet === id) return; last.velvet = id; let c = E.drape.firstChild; if (!c) c = make('kadife', E.drape, 'canvas'); const m = L.fit(c, v.wide, v.high); L.begin(); L.velvet(m.W, m.H); };
  api.hide = () => { if (!on) return; on = false; box.hidden = true; last.talks = false; doc.documentElement.classList.remove('konus'); for (const s of slots) { s.p = null; s.e.hidden = true; } };
  Object.defineProperty(api, 'on', { get: () => on });
  root.Words = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);

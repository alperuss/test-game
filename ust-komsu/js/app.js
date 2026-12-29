/* Everything around the houses: the street that is the home screen, the house of the day, houses from friends, the way into the
   builder, links and the back button. Talks to the game only through Play.open and Play.close.
   App.open(nr) opens a house of the streets; Store 'done' keeps the finished ones: { nr: { solution, windows, moves, ... } }. */
const App = (function () {
  'use strict';
  const { clamp, disc, oval, line, words } = Draw;
  const home = document.getElementById('home'), PER = 10, STREETS = Math.ceil(LEVELS.length / PER), AHEAD = 2;      // so many houses beyond the first unsolved one are open
  const media = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }, calm = () => !!media.matches;
  const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, now = () => performance.now();
  const WEEKDAYS = ['pazartesi', 'salı', 'çarşamba', 'perşembe', 'cuma', 'cumartesi', 'pazar'], WEEK = ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];

  /* ---------- what is kept ------------------------------------------------------------------------------------------- */
  /** Finished houses, checked: a damaged or outdated entry must not break the street. */
  function done() {
    const all = Store.get('done', {}), out = {}; if (!all || typeof all !== 'object') return out;
    LEVELS.forEach((lv, i) => { const r = all[i + 1]; if (r && isInt(r.windows, 1, 3)) out[i + 1] = Object.assign({}, r, { solution: fine(lv, r.solution) ? r.solution : lv.sol }); }); return out;
  }
  const checked = {};
  function fine(lv, sol) {
    if (typeof sol !== 'string') return false; const k = lv.name + sol; if (checked[k] !== undefined) return checked[k];
    const b = Rules.board(lv), at = [...sol].map((x) => (Rules.WHO[x] ? x : '')), total = lv.who.length + b.cells.filter((i) => b.fixed[i]).length;
    return (checked[k] = sol.length === b.n && b.cells.every((i) => !b.fixed[i] || at[i] === b.fixed[i]) && Rules.solved(b, at, total));
  }
  const firstOpen = (d) => { let n = 1; while (d[n]) n++; return n; };                          // the first unsolved one, LEVELS.length + 1 when there is none
  const isOpen = (d, nr) => !!d[nr] || nr <= firstOpen(d) + AHEAD;
  /** Where "Devam" leads: on from the house solved last, back to the ones left out when it goes no further. 0: everything is solved. */
  function nextHouse(d) {
    const first = firstOpen(d), last = Store.get('last', 0); if (first > LEVELS.length) return 0;
    if (isInt(last, 1, LEVELS.length)) for (let n = last + 1; n <= Math.min(LEVELS.length, first + AHEAD); n++) if (!d[n]) return n;
    return first;
  }
  const reached = () => Math.max(0, ...Object.keys(done()).map(Number));
  function keep(nr, r) {
    const all = Store.get('done', {}), d = all && typeof all === 'object' && !Array.isArray(all) ? all : {}, old = d[nr];
    if (!old || !isInt(old.windows, 1, 3) || !(old.windows > r.windows || (old.windows === r.windows && old.moves <= r.moves))) d[nr] = { solution: r.solution, looks: r.looks, windows: r.windows, moves: r.moves, tries: r.tries, hints: r.hints ? 1 : 0, seconds: r.seconds };
    Store.set('done', d); Store.set('last', nr);
  }
  /* Days in a row: { last: day, n, top }. A day counts if its house was opened on that very day. */
  const chain = {
    get() { const c = Store.get('chain', {}) || {}, day = Daily.today(), ok = isInt(c.last, 0, day + 1) && isInt(c.n, 1, 99999);      // no day from the future: the clock of the phone may have been wrong
       return { n: ok && c.last >= day - 1 ? c.n : 0, raw: ok ? c.n : 0, last: ok ? c.last : -9, top: isInt(c.top, 0, 99999) ? c.top : 0 }; },
    mark(day) { const c = chain.get(); if (c.last >= day) return; const n = c.last === day - 1 ? c.raw + 1 : 1; Store.set('chain', { last: day, n, top: Math.max(n, c.top) }); }
  };

  /* The house that is just being played: { k: key, t: target, path: every step, m: drags, n: which try it is, h: the bekçi was asked, d: day of the
     opening }. Only for a page the phone has thrown away and loads again; whoever leaves by himself starts anew. */
  const half = {
    get(t) { const h = Store.get('half', null); return h && Share.valid(h.t) && Share.key(h.t) === h.k && (!t || Share.key(t) === h.k) && isInt(h.m, 0, 9999) && isInt(h.n, 1, 9999) && Array.isArray(h.path) && h.path.length && h.path.every((s) => typeof s === 'string') ? h : null; },
    put(t, x, d) { if (x.moves || x.helped) Store.set('half', { k: Share.key(t), t, path: x.path, m: x.moves, n: x.tries, h: x.helped, d }); else half.drop(); },
    drop() { Store.remove('half'); }
  };

  /* ---------- small helpers ---------------------------------------------------------------------------------------------- */
  function el(tag, o, ...kids) {
    const e = document.createElement(tag);
    Object.entries(o || {}).forEach(([k, v]) => { if (v === null || v === undefined || v === false) return; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k === 'style') Object.entries(v).forEach(([a, b]) => e.style.setProperty(a, b)); else e.setAttribute(k, v === true ? '' : v); });
    kids.flat().forEach((k) => { if (k !== null && k !== undefined && k !== false) e.append(k); }); return e;
  }
  const btn = (label, cls, fn, more) => el('button', Object.assign({ type: 'button', class: 'btn ' + (cls || ''), onclick: () => { Sound.wake(); Sound.play('tick'); fn(); } }, more), label);
  const SVG = {
    house: '<path d="M4.5 13.5L14 5l9.5 8.5M7.5 12v10.5h13V12" stroke-width="3.2"/>',
    back: '<path d="M17 6l-8 8 8 8" stroke-width="3.4"/>', left: '<path d="M17 6l-8 8 8 8" stroke-width="3.4"/>', right: '<path d="M11 6l8 8-8 8" stroke-width="3.4"/>',
    mute: '<path d="M4 11v6h5l6 5V6l-6 5z" fill="currentColor"/><path class="on" d="M19 10q3 4 0 8M22 7q6 7 0 14"/><path class="off" d="M20 11l6 6M26 11l-6 6"/>'
  };
  function icon(name) { const s = el('span', { class: 'svg', 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + SVG[name] + '</svg>'; return s; }
  const round = (name, label, fn, cls) => el('button', { type: 'button', class: 'ic ' + (cls || ''), 'aria-label': label, onclick: () => { Sound.wake(); Sound.play('tick'); fn(); } }, icon(name));
  function syncSound() { document.querySelectorAll('.ic.snd').forEach((k) => k.setAttribute('aria-pressed', !!Sound.muted)); }
  function soundButton() { const k = el('button', { type: 'button', class: 'ic snd', 'aria-label': 'Sesi kapat', 'aria-pressed': String(!!Sound.muted), onclick: () => { Sound.wake(); Sound.muted = !Sound.muted; syncSound(); Sound.play('glad'); } }, icon('mute')); return k; }
  /** A canvas that knows how to paint itself; draw(ctx, w, h) in CSS pixels. Painted when it is in the page. */
  function pic(draw, o) {
    const cv = el('canvas', Object.assign({ 'aria-hidden': 'true' }, o));
    cv.paint = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2.5); if (!w || !h) return; cv.width = Math.round(w * d); cv.height = Math.round(h * d); const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); try { draw(c, w, h); } catch (e) { setTimeout(() => { throw e; }); } };
    return cv;
  }
  const paintAll = (root) => root.querySelectorAll('canvas').forEach((cv) => { if (cv.paint && !cv.lazy) cv.paint(); });

  /* A finger that goes on tapping must not press what has just appeared under it. Counted on the clock that never stops. It is over
     after a third of a second without a tap, and after a second and a half in any case, so no button can stay dead. */
  let calmTo = 0, calmMax = 0; const settle = () => { calmTo = now() + 350; calmMax = now() + 1500; };
  document.addEventListener('click', (e) => { const t = now(); if (t < calmTo && e.isTrusted && e.target.closest && e.target.closest('#home, .veil, #build, #play .hint')) { calmTo = Math.min(calmMax, t + 350); e.stopPropagation(); e.preventDefault(); } }, true);

  let toastTimer = 0, toastBox = null;
  function toast(text) {
    if (!toastBox) { toastBox = el('div', { class: 'toast', role: 'status' }); document.body.append(toastBox); }
    toastBox.textContent = text; toastBox.classList.toggle('high', !playing && screen.name === 'street'); toastBox.classList.add('up'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastBox.classList.remove('up'), 2600);
  }
  /* One dialog at a time. buttons: [{ id, label, check }]; check(button) returning false keeps it open. Resolves with the id, '' when it is closed. */
  let closeDialog = null;
  function ask(o) {
    if (closeDialog) closeDialog('');
    return new Promise((resolve) => {
      const before = document.activeElement, others = [home, document.getElementById('play'), document.getElementById('build')].filter(Boolean);
      const finish = (id) => { if (closeDialog !== finish) return; closeDialog = null; veil.remove(); others.forEach((x) => { x.inert = false; }); if (before && before.isConnected && before.focus) before.focus({ preventScroll: true }); settle(); guard(); resolve(id); };
      const press = (b) => { if (!b.check || b.check(row[o.buttons.indexOf(b)], row) !== false) finish(b.id); }, first = o.buttons[0];
      const row = o.buttons.map((b, i) => btn(b.label, i || o.quiet ? 'plain' : 'main', () => press(b), { 'data-id': b.id || 'close' }));
      const veil = el('div', { class: 'veil', onclick: (e) => { if (e.target === veil) finish(''); } }, el('div', { class: 'sheet ' + (o.cls || ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': o.title, onkeydown: (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !e.isComposing) { e.preventDefault(); press(first); } } }, el('h2', {}, o.title), o.text ? el('p', {}, o.text) : null, o.body || null, el('div', { class: 'ways' }, row)));
      closeDialog = finish; others.forEach((x) => { x.inert = true; }); document.body.append(veil); settle(); guard(); const f = o.focus || row[0]; f.focus({ preventScroll: true }); if (f.select) f.select();
    });
  }

  /* How to play. The pictures come by themselves once, with the first house somebody opens; after that they wait behind the question mark. */
  const kit = { el, pic, calm };
  function howTo(known) {
    Store.set('helped', 1); const g = Help.intro(kit, known === undefined ? Play.known(Math.min(LEVELS.length, reached() + 1)) : known), turn = (k, row) => { if (!g.step()) return; if (g.last()) { k.textContent = 'Anladım'; row[1].hidden = true; } return false; };
    const closed = ask({ title: 'Nasıl oynanır?', cls: 'help', body: g.node, buttons: [{ id: 'ok', label: 'Devam', check: turn }, { id: '', label: 'Geç' }] }); g.start(); return closed;
  }
  /** Who lives in this very house and what they need. */
  function whoIsWho(lv, known) {
    const node = Help.folk(kit, lv, known), closed = ask({ title: 'Kim ne ister?', cls: 'help', body: node, buttons: [{ id: '', label: 'Tamam' }, { id: 'how', label: 'Nasıl oynanır?' }] }); paintAll(node); node.setAttribute('tabindex', '-1');
    closed.then((id) => { if (id === 'how') howTo(known); });
  }
  const howLink = () => el('button', { type: 'button', class: 'how', 'data-go': 'how', onclick: (e) => { e.stopPropagation(); Sound.wake(); Sound.play('tick'); howTo(); } }, 'Nasıl oynanır?');

  /* ---------- screens ---------------------------------------------------------------------------------------------------------- */
  let screen = { name: '', arg: null, up: null, day: 0 }, playing = null;
  const SCREENS = {};
  function show(name, arg) {
    if (pending) { const p = pending; pending = null; openCode(p); return; }      // a friend's link that came in the middle of a house
    const first = !screen.name; if (closeDialog) closeDialog(''); stopCover(); if (playing) { playing = null; Play.close(); } if (Builder.running) Builder.close();
    const s = SCREENS[name](arg); screen = { name, arg, up: s.up || null, day: Daily.today(), place: s.place || null };
    home.hidden = false; home.className = s.cls || ''; home.replaceChildren(s.node); home.scrollTop = 0; ground(s.sky || '#f0a29b'); if (s.place) s.place(true); else paintAll(home); if (s.after) s.after();
    document.title = (s.title ? s.title + ' - ' : '') + 'Üst komşu'; guard(); if (!first) settle();      // the very first tap always counts
    if (!first) { const h = home.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }
  const refresh = () => { if (screen.name) { const y = home.scrollTop; show(screen.name, screen.arg); home.scrollTop = y; } };
  function ground(color) { document.body.style.backgroundColor = color; document.documentElement.style.backgroundColor = color; const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', color); }
  const goHome = (arg) => show('street', arg);
  const bar = (title) => el('header', { class: 'bar' }, round('back', 'Geri', goBack), el('h1', {}, title), soundButton());

  /* ---------- pictures ------------------------------------------------------------------------------------------------------------ */
  const chance = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
  function skyline(c, w, base, high, seed, color) { c.fillStyle = color; for (let x = -12, i = seed * 31; x < w; i++) { const bw = 34 + chance(i) * 34, h = high * (0.4 + chance(i + 40) * 0.6); c.fillRect(x, base - h, bw - 3, h); if (chance(i + 9) > 0.55) c.fillRect(x + bw * 0.3, base - h - 9, 3, 9); x += bw; } }
  function moon(c, x, y, r, sky) { disc(c, x, y, r, '#fff3cf'); disc(c, x - r * 0.45, y - r * 0.26, r * 0.92, sky); }
  /** Stars from y to y2, never behind the words above. The two steps spread points evenly at any size. */
  function stars(c, w, y, y2) { const n = clamp(w * (y2 - y) / 4200, 8, 60); c.fillStyle = 'rgba(255,246,230,.75)'; for (let i = 1; i < n; i++) { const s = i % 5 ? 2 : 3; c.fillRect((i * 0.7549 % 1) * w, y + (i * 0.5698 % 1) * (y2 - y), s, s); } }
  const NIGHT = '#251848';
  /* House.mini counts a flat as 100 units. How much it keeps free beside, above and below the flats is asked, not copied, because
     the look of the houses may still change: one and two flats on top of each other tell it. */
  const EDGE = (() => { const a = House.miniHeight({ rows: ['.'] }, 1), z = House.miniHeight({ rows: ['.', '.'] }, 1), side = (100 / (z - a) - 100) / 2, more = a * (100 + side * 2) - 100; return { side, more, foot: Math.max(0, more - 46) }; })();
  const unitsWide = (lv) => lv.rows[0].length * 100 + (lv.lift === undefined ? 0 : 40) + (lv.shaft === undefined ? 0 : 46) + EDGE.side * 2;
  /** A house nobody has begun yet: only its dark shape. */
  function shade(c, lv, w, h, color) { const d = c.getTransform().a, cv = document.createElement('canvas'); cv.width = Math.round(w * d); cv.height = Math.round(h * d); const x = cv.getContext('2d'); x.scale(d, d); House.mini(x, 0, 0, w, lv, '', {}); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, cv.width, cv.height); c.drawImage(cv, 0, 0, w, h); }
  /** Poles and planks around the house that comes next. */
  function scaffold(c, lv, w, h) {
    const k = w / unitsWide(lv), R = lv.rows.length, C = lv.rows[0].length, W = w / k, base = h / k - EDGE.foot, per = (W - EDGE.side * 2) / C, pole = '#d98f2b', plank = '#f6c04a', edge = '#a9641c', topOf = (col) => { let r = 0; while (lv.rows[r][col] === '#') r++; return base - (R - r) * 100 - 14; };
    c.save(); c.scale(k, k); line(c, [[6, topOf(0)], [6, h / k - 4]], 9, pole); line(c, [[W - 6, topOf(C - 1)], [W - 6, h / k - 4]], 9, edge);
    lv.rows.forEach((r, y) => { const a = r.search(/[^#]/), z = r.length - [...r].reverse().join('').search(/[^#]/), x0 = a ? EDGE.side + a * per : 0, x1 = z < C ? EDGE.side + z * per : W, yy = base - (R - y - 1) * 100 - 9; c.fillStyle = plank; c.fillRect(x0, yy, x1 - x0, 10); c.fillStyle = edge; c.fillRect(x0, yy + 10, x1 - x0, 4); if (y % 2) line(c, [[x0 + 10, yy], [x1 - 10, yy - 86]], 5, 'rgba(217,143,43,.8)'); });
    c.restore();
  }

  /* ---------- the street: home screen ------------------------------------------------------------------------------------------------ */
  let looking = -1;                                        // the street on the screen; -1: where "Devam" leads
  const windowsOf = (d, s) => { let n = 0; for (let i = 1; i <= PER; i++) n += d[s * PER + i] ? d[s * PER + i].windows : 0; return n; };
  const solvedOf = (d, s) => { let n = 0; for (let i = 1; i <= PER; i++) if (d[s * PER + i]) n++; return n; };
  /** How many houses have to be solved before the first house of street s opens. */
  function missing(d, s) { const nr = s * PER + 1; if (isOpen(d, nr)) return 0; let n = 0; for (let i = 1; i < nr - AHEAD; i++) if (!d[i]) n++; return n; }

  /** Puts houses of different width on one, two or three pavements so that they get as large as possible. */
  function arrange(list, w, h, band) {
    const gap = 7, wide = list.map(unitsWide), tall = list.map((lv) => lv.rows.length * 100 + EDGE.more); let best = null;
    for (let rows = 1; rows <= Math.min(3, list.length); rows++) {
      // the split that leaves the fullest row as empty as possible
      const memo = {}, split = (from, left) => { const key = from + ':' + left; if (memo[key]) return memo[key]; let r = null; if (left === 1) { const s = wide.slice(from).reduce((a, x) => a + x, 0) + (wide.length - from) * 12; r = { most: s, cuts: [wide.length] }; } else { let s = 0; for (let i = from; i < wide.length - left + 1; i++) { s += wide[i] + 12; const rest = split(i + 1, left - 1), most = Math.max(s, rest.most); if (!r || most < r.most) r = { most, cuts: [i + 1].concat(rest.cuts) }; } } return (memo[key] = r); };
      const cuts = split(0, rows).cuts, lines = cuts.map((z, i) => [i ? cuts[i - 1] : 0, z]), k = Math.min(0.92, ...lines.map(([a, z]) => (w - gap * (z - a + 1)) / wide.slice(a, z).reduce((s, x) => s + x, 0)), (h - rows * band) / lines.reduce((s, [a, z]) => s + Math.max(...tall.slice(a, z)), 0));
      if (!best || k > best.k * 1.02) best = { k, lines };
    }
    return best;
  }
  function house(d, nr, next) {
    const lv = LEVELS[nr - 1], r = d[nr], open = isOpen(d, nr), s = Math.floor((nr - 1) / PER), slept = solvedOf(d, s) === PER;
    const cv = pic((c, w, h) => { if (r) House.mini(c, 0, 0, w, lv, r.solution, { style: s, looks: r.looks, windows: r.windows, night: slept ? 1 : 0 }); else if (open) { House.mini(c, 0, 0, w, lv, '', { style: s }); if (nr === next) scaffold(c, lv, w, h); } else shade(c, lv, w, h, 'rgba(62,28,78,.62)'); }); cv.lazy = true; cv.lv = lv;
    return el('button', { type: 'button', class: 'house' + (r ? ' done' : open ? ' open' : ' shut') + (nr === next ? ' next' : ''), 'data-nr': nr, 'aria-label': nr + '. ev, ' + (open ? lv.name + (r ? ', ' + r.windows + ' pencere yanıyor' : ', boş') : 'kapalı'), onclick: () => { Sound.wake(); if (open) { Sound.play('tick'); App.open(nr); } else { Sound.play('no'); toast('Burası daha kapalı. Önce ' + firstOpen(d) + '. evi çöz.'); } } }, cv, el('i', {}, String(nr)));
  }
  SCREENS.street = function (arg) {
    const d = done(), count = Object.keys(d).length; if (!count) return cover();
    const next = nextHouse(d), fresh = arg && arg.fresh, at = arg && arg.at !== undefined ? arg.at : looking >= 0 ? looking : Math.floor(((next || 1) - 1) / PER); looking = at; let here = -1;
    const streets = House.STYLES.slice(0, STREETS).map((st, s) => {
      const slept = solvedOf(d, s) === PER, more = missing(d, s), sky = slept ? NIGHT : st.sky;
      const back = pic((c, w, h) => { const g = sec.geo; if (!g) return; if (slept) { stars(c, w, w > h * 1.15 ? 42 : 98, h * 0.7); moon(c, g.sun[0], g.sun[1], 17, sky); } else disc(c, g.sun[0], g.sun[1], 17, more ? 'rgba(255,217,138,.45)' : '#ffd98a'); g.bases.forEach((y, i) => { skyline(c, w, y, g.high[i], s * 3 + i, slept ? 'rgba(120,80,170,.24)' : 'rgba(140,60,96,.2)'); c.fillStyle = slept ? '#4a3360' : '#a87a9a'; c.fillRect(0, y - 3, w, 27); c.fillStyle = slept ? '#3b2950' : '#8f5f86'; c.fillRect(0, y + 24, w, i === g.bases.length - 1 ? h : 4); }); }, { class: 'back' }); back.lazy = true;
      const list = []; for (let n = s * PER + 1; n <= (s + 1) * PER; n++) list.push(house(d, n, next));
      const sec = el('section', { class: 'street' + (slept ? ' slept' : ''), 'aria-label': st.name, style: { '--sky': sky } }, back, el('div', { class: 'rows' }), more ? el('p', { class: 'chained' }, el('b', {}, String(more)), ' ev daha çöz, bu sokak açılsın.') : null); sec.list = list; sec.slept = slept; return sec;
    });
    const strip = el('div', { class: 'strip', onscroll: () => { const i = clamp(Math.round(strip.scrollLeft / Math.max(1, strip.clientWidth)), 0, STREETS - 1); if (i !== here) turn(i); } }, streets);
    const t1 = el('b', {}), t2 = el('small', {}), prev = round('left', 'Önceki sokak', () => go(here - 1)), after = round('right', 'Sonraki sokak', () => go(here + 1));
    const go = (i) => { i = clamp(i, 0, STREETS - 1); turn(i); strip.scrollTo({ left: i * strip.clientWidth, behavior: calm() ? 'auto' : 'smooth' }); };
    /** Another street comes into view: its name, its sky, and its pictures if they are not painted yet. */
    function turn(i) {
      here = looking = i; const st = House.STYLES[i], n = solvedOf(d, i); t1.textContent = st.name; t2.textContent = i + 1 + '. sokak, ' + (missing(d, i) ? 'kapalı' : n === PER ? windowsOf(d, i) + '/30 pencere' : n + '/10 ev'); prev.classList.toggle('none', !i); after.classList.toggle('none', i === STREETS - 1);
      node.classList.toggle('night', streets[i].slept); ground(streets[i].slept ? NIGHT : st.sky); paintStreet(i); clearTimeout(soon); soon = setTimeout(() => { if (node.isConnected) { paintStreet(i + 1); paintStreet(i - 1); } }, 260);
    }
    let soon = 0; const paintStreet = (i) => { const s = streets[i]; if (!s || s.painted || !s.geo) return; s.painted = true; s.querySelectorAll('canvas').forEach((c) => c.paint()); };
    const dim = !next && LEVELS.findIndex((l, i) => d[i + 1].windows < 3) + 1, name = (n) => LEVELS[n - 1].name;
    const big = next ? [next, 'Devam', name(next), () => App.open(next)] : dim ? [dim, 'Karanlık pencere', name(dim), () => App.open(dim)] : ['60', 'Herkes uyudu', 'Bugünün evi seni bekler', () => showDay()];
    const main = el('button', { type: 'button', class: 'go', 'data-go': 'next', onclick: () => { Sound.wake(); Sound.play('tick'); big[3](); } }, el('i', {}, String(big[0])), el('span', {}, el('b', {}, big[1]), el('small', {}, big[2])), icon('right'));
    const foot = el('div', { class: 'foot' }, main, tiles(), el('p', { class: 'fine' }, forgetful(), howLink(), others()));
    const head = el('header', { class: 'top' }, el('h1', {}, 'Üst komşu'), soundButton()), pager = el('nav', { class: 'pager', 'aria-label': 'Sokaklar' }, prev, el('div', { class: 'where' }, t1, t2), after), node = el('div', { class: 'town' }, strip, head, pager, foot);
    /** Everything is measured, then the houses are put on the pavements. */
    function place(first) {
      const w = node.clientWidth, h = node.clientHeight, wide = w / h >= 1.15, R0 = node.getBoundingClientRect(), a = pager.getBoundingClientRect(), z = foot.getBoundingClientRect(), y0 = a.bottom - R0.top + 6, y1 = wide ? h - Math.max(22, h * 0.05) : z.top - R0.top - 8, x0 = wide ? Math.max(0, a.left - R0.left - 6) : 0, w1 = (wide ? z.left - R0.left - 14 : w) - x0, band = 26;
      streets.forEach((s) => {
        const plan = arrange(s.list.map((k) => LEVELS[k.dataset.nr - 1]), w1 - 8, y1 - y0, band), rows = s.querySelector('.rows'), geo = { x: x0, y: y0, w: w1, bases: [], high: [], sun: wide ? [x0 + w1 * 0.8, 28] : [w * 0.74, head.offsetTop + head.offsetHeight / 2] }; rows.replaceChildren(); Object.assign(rows.style, { left: x0 + 'px', width: w1 + 'px', top: y0 + 'px', height: y1 - y0 + 'px' });
        let used = 0; const heights = plan.lines.map(([p, q]) => Math.max(...s.list.slice(p, q).map((k) => { const lv = LEVELS[k.dataset.nr - 1]; return House.miniHeight(lv, unitsWide(lv) * plan.k); }))), free = Math.max(0, y1 - y0 - heights.reduce((m, x) => m + x + band, 0)); let y = y0 + free * (heights.length > 1 ? 0.45 : 0.7);
        plan.lines.forEach(([p, q], i) => {
          const row = el('div', { class: 'row', style: { height: heights[i] + band + 'px' } }); if (i) y += free * 0.4 / (heights.length - 1); row.style.top = y - y0 + 'px'; y += heights[i] + band; geo.bases.push(y - band); geo.high.push(Math.min(heights[i] * 0.8, 190)); used += heights[i];
          s.list.slice(p, q).forEach((k) => { const cv = k.firstChild, lv = LEVELS[k.dataset.nr - 1], cw = unitsWide(lv) * plan.k; cv.style.width = cw + 'px'; cv.style.height = House.miniHeight(lv, cw) + 'px'; k.style.minWidth = Math.max(40, cw) + 'px'; row.append(k); }); rows.append(row);
        });
        s.geo = geo; s.painted = false; const p = s.querySelector('.chained'); if (p) Object.assign(p.style, { left: x0 + w1 / 2 + 'px', top: (y0 + y1) / 2 + 'px' });
      });
      strip.scrollLeft = (here < 0 ? at : here) * strip.clientWidth; turn(here < 0 ? at : here); if (first && fresh) arrive(fresh);
    }
    /** The house just finished is set down in the street. */
    function arrive(nr) {
      const k = node.querySelector('[data-nr="' + nr + '"]'), s = Math.floor((nr - 1) / PER); if (!k || s !== here) return; const all = solvedOf(d, s) === PER;
      if (!calm()) { k.classList.add('fresh'); setTimeout(() => { if (node.isConnected) Sound.play('drop'); }, 330); }
      if (all && arg.first) setTimeout(() => { if (node.isConnected && !playing) { toast(count === LEVELS.length ? 'Altmış ev, altı sokak. Bekçi ilk defa oturdu.' : House.STYLES[s].name + ' sokağı uyudu. Sıra öbür sokakta.'); Sound.play('win'); } }, 700);
    }
    return { node, cls: 'at-street', sky: streets[at].slept ? NIGHT : House.STYLES[at].sky, place };
  };
  const forgetful = () => (Store.lasting ? null : el('span', { class: 'lost' }, Store.full ? 'Kayıt alanı dolu, yeni çözdüğün evler saklanmıyor.' : 'Bu tarayıcı kayıt tutmuyor, sayfa kapanınca sokak boşalır.'));
  const others = () => { let framed = true; try { framed = window.top !== window; } catch (e) { /* framed by somebody else */ } return framed ? null : el('a', { class: 'others', href: '../' }, icon('house'), 'Bütün oyunlar'); };
  function tiles() {
    const day = Daily.today(), ok = Daily.count > 0 && day >= 0, mine = ok && Share.of({ kind: 'day', day }).mine, c = chain.get(), date = Share.dateOf(day);
    const leaf = el('i', { class: 'leaf' + (mine ? ' lit' : '') }, String(date.getUTCDate()));
    return el('div', { class: 'tiles' },
      ok ? el('button', { type: 'button', class: 'tile', 'data-go': 'day', onclick: () => { Sound.wake(); Sound.play('tick'); showDay(); } }, leaf, el('span', {}, el('b', {}, 'Günün apartmanı'), el('small', {}, mine ? (c.n > 1 ? c.n + ' günlük zincir' : 'Çözdün, ' + mine.m + ' hamle') : c.n ? c.n + ' günlük zincir bekliyor' : 'Bugünkü ev hazır'))) : null,
      el('button', { type: 'button', class: 'tile', 'data-go': 'build', onclick: () => { Sound.wake(); Sound.play('tick'); show('shapes'); } }, el('i', { class: 'brick', 'aria-hidden': 'true' }), el('span', {}, el('b', {}, 'Apartman kur'), el('small', {}, waiting('built') ? 'Bir ev seni bekliyor' : 'Arkadaşına yolla'))));
  }

  /** The newest house of a friend that nobody has opened yet. */
  const waiting = (kind) => Object.values(Share.book()).filter((r) => !r.own && !r.mine && (kind ? r.t.kind === kind : r.f.length || r.t.kind === 'built')).sort((a, b) => b.at - a.at)[0];

  /* The very first screen: the whole story in one picture, and every tap leads into the first house. */
  let coverRaf = 0; const stopCover = () => { if (coverRaf) cancelAnimationFrame(coverRaf); coverRaf = 0; };
  function cover() {
    const lv = LEVELS[0], b = Rules.board(lv), start = () => { Sound.wake(); App.open(1); }; let G = null, bg = null, W = 0, H = 0, dpr = 1, from = now(), last = 0;
    const cv = el('canvas', { class: 'back', 'aria-hidden': 'true' }), h1 = el('h1', {}, 'Üst komşu'), go = el('button', { type: 'button', class: 'go', 'data-go': 'next', onclick: (e) => { e.stopPropagation(); start(); } }, el('b', {}, 'Başla'));
    const friend = waiting(), foot = el('div', { class: 'foot' }, go, friend ? btn('Arkadaşının evi', 'plain', () => show('target', friend.t), { 'data-go': 'guest' }) : null, el('p', { class: 'fine' }, forgetful(), howLink(), others())), node = el('div', { class: 'town cover', onclick: (e) => { if (!e.target.closest('button, a')) start(); } }, cv, el('header', { class: 'top' }, h1, soundButton()), foot);
    function place() {
      W = node.clientWidth; H = node.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, 2.5); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); const wide = W / H >= 1.15, R0 = node.getBoundingClientRect(), a = h1.getBoundingClientRect(), z = foot.getBoundingClientRect(), y0 = wide ? 10 : a.bottom - R0.top + 6, y1 = wide ? H * 0.9 : z.top - R0.top - 26;
      const w = wide ? W * 0.52 : W; G = House.layout(lv, b, { x: 0, y: y0, w, h: y1 - y0, top: 62, foot: 6, side: 30, most: 250, broad: 1.3 }); bg = document.createElement('canvas'); bg.width = cv.width; bg.height = cv.height; const c = bg.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); House.street(c, G, { W, H, seed: 5, wide: true }); House.paint(c, G, { style: 0, seed: 7 }); stopCover(); from = now(); frame();
    }
    function frame() {
      coverRaf = 0; if (!node.isConnected || home.hidden) return; const ms = now(), t = calm() ? 1.3 : (ms - from) / 1000; if (!calm() && ms - from < 60000) coverRaf = requestAnimationFrame(frame); if (ms - last < 30 && last && coverRaf) return; last = ms;
      const c = cv.getContext('2d'), q = House.rect(G, 1), put = (letter, i, o) => { c.save(); c.translate(q.x + q.w / 2, House.floorOf(G, i)); c.scale(G.hc / 100, G.hc / 100); People.draw(c, letter, Object.assign({ t, room: true }, o)); c.restore(); }; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); disc(c, W * 0.86, H * (W / H >= 1.15 ? 0.3 : 0.2), 24, '#ffd98a'); c.drawImage(bg, 0, 0, W, H);
      const beat = calm() ? 0.5 : (t * 1.15) % 1, sh = beat < 0.2 && !calm() ? Math.sin(beat * 80) * 2 : 0; put('k', 0, { m: 'happy', act: !calm() }); House.stream(c, G, 1, 1, t, { bad: true, age: calm() ? 9 : t, calm: calm(), side: 0 }); c.save(); c.translate(sh, 0); put('s', 1, { m: 'mad' }); c.restore();
      const say = ['Yine mi top?', 'Tam dalmıştım!', 'Kim oturuyor üstümde?'], n = Math.floor(t / 3.2) % say.length; if (calm() || t % 3.2 < 2.3) Draw.shout(c, say[n], q.x + q.w * 0.62, q.y + q.h * 0.06, clamp(G.hc * 0.17, 14, 22), calm() ? 1 : t % 3.2, { left: 6, right: W / H >= 1.15 ? W * 0.56 : W - 6 });
    }
    return { node, cls: 'at-street', sky: House.STYLES[0].sky, place };
  }

  /* ---------- a house of the streets ----------------------------------------------------------------------------------------------------- */
  /** guest: the house of a friend that waits while a newcomer learns in house 1 how it is done. */
  function open(nr, guest) {
    const lv = LEVELS[nr - 1], s = Math.floor((nr - 1) / PER), t = { kind: 'ev', nr }; if (!lv) return; if (!pending) door(''); const known = Share.book()[Share.key(t)]; let first = false;
    const last = nr === LEVELS.length || nr % PER === 0;
    play(t, lv, {
      nr, style: s, title: House.style(s).name, sub: s + 1 + '. sokak', guest: known && known.f.length ? Share.guestText(t) : '',
      // a street that has just been finished is worth a look first
      buttons: () => { if (guest) return [{ id: 'guest', label: guest.kind === 'day' ? 'Günün apartmanı' : 'Arkadaşının evi' }, { id: 'next', label: 'Sonraki ev' }]; const home = { id: 'home', label: first && last ? 'Sokağa bak' : 'Sokak' }, send = { id: 'send', label: 'Yolla' }; return first && last ? [home, send] : nr === LEVELS.length && !nextHouse(done()) ? [send, home] : [{ id: 'next', label: 'Sonraki ev' }, send, home]; },
      onDone: (r) => { first = !done()[nr]; keep(nr, r); if (known) Share.note(t, r); looking = s; },
      onLeave: (id, r) => { if (id === 'next') { const d = done(); App.open(nr < LEVELS.length && !d[nr + 1] ? nr + 1 : nextHouse(d) || Math.min(nr + 1, LEVELS.length)); } else if (id === 'send') { Share.note(t, r); Share.send(t); } else if (guest) show('target', guest); else goHome({ at: s, fresh: r ? nr : 0, first }); }
    });
  }
  /** Opens any house. o as for Play.open; onLeave gets the result as well. Whoever goes away in the middle is asked first. */
  function play(t, lv, o) {
    if (closeDialog) closeDialog(''); stopCover(); if (Builder.running) Builder.close(); home.hidden = true; let result = null; const me = playing = { t, back: () => leave('back') };
    const leave = (id) => {
      if (playing !== me) return; const st = id === 'back' && !result ? Play.state() : null;
      if (st && st.moves > 0) { if (closeDialog) return; ask({ title: 'Evi yarım mı bırakıyorsun?', text: 'Kiracılar kaldırıma geri döner.', buttons: [{ id: '', label: 'Devam et' }, { id: 'go', label: 'Bırak' }] }).then((r) => { if (r === 'go' && playing === me) { half.drop(); o.onLeave('back', null); } }); return; }
      if (id === 'back' && result) id = 'home'; half.drop(); if (pending && result && id !== 'send') show(); else o.onLeave(id, result);
    };
    const old = half.get(t), since = old && isInt(old.d, 0, 99999) ? old.d : Daily.today();
    const known = Play.known(o.nr || lv.nr); Play.open(lv, Object.assign({}, o, { onHelp: () => { if (!closeDialog) whoIsWho(lv, known & Play.possible(lv)); } }, old ? { path: old.path, moves: old.m, tries: old.n, helped: old.h } : null, { onStep: (x) => { half.put(t, x, since); if (o.onStep) o.onStep(x); }, onDone: (r) => { result = r; if (o.onDone) o.onDone(r, since); half.drop(); }, onLeave: leave })); document.title = (lv.name ? lv.name + ' - ' : '') + 'Üst komşu'; settle(); guard(); if (!Store.get('helped', 0)) howTo(known); else if (old && old.m) toast('Kaldığın yerden devam.');
  }

  /* ---------- one house for many: the day, a house of a friend, a result from the streets ----------------------------------------------------- */
  const showDay = (day) => show('target', { kind: 'day', day: day === undefined ? Daily.today() : day });
  const midnight = () => { const d = new Date(), m = Math.max(1, Math.ceil((new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - d) / 60000)), h = Math.floor(m / 60); return m > 170 ? Math.round(m / 60) + ' saat sonra' : (h ? h + ' saat ' : '') + (m % 60 || !h ? (m % 60 || 1) + ' dakika ' : '') + 'sonra'; };
  function week(day) {
    const today = Daily.today(), first = day - Daily.weekday(day), book = Share.book();
    return el('div', { class: 'week' }, WEEK.map((x, i) => { const d = first + i, r = book['d' + d], lit = !!(r && r.mine), late = d > today || d < 0; return el('button', { type: 'button', class: (lit ? 'lit' : '') + (d === today ? ' today' : '') + (d === day ? ' here' : ''), disabled: late, 'aria-label': Share.dateText(d) + ', ' + WEEKDAYS[i] + (lit ? ', çözüldü' : ''), onclick: () => { Sound.play('tick'); showDay(d); } }, el('i', {}), el('span', {}, x)); }));
  }
  const PLACE = (p, par) => (p.h ? 'bekçiyle' : p.t > 1 ? (p.t > 3 ? 'epey uğraşınca' : p.t + '. denemede') : p.m <= par ? 'tek seferde' : 'ilk denemede');
  function tableOf(t, par) { return el('ol', { class: 'table' }, Share.table(t).map((p) => el('li', { class: p.me ? 'me' : '' }, el('i', {}, p.place + '.'), el('div', {}, el('b', {}, p.n), ' ', el('small', {}, PLACE(p, par))), el('span', {}, p.m + ' hamle')))); }
  SCREENS.target = function (t) {
    const today = Daily.today(), isDay = t.kind === 'day', lv = Share.levelOf(t), rec = Share.of(t), mine = rec.mine, shown = !!mine || rec.own, style = Share.styleOf(t), night = !!mine, friends = rec.f.length, best = rec.f[0], c = chain.get(), newcomer = !reached();
    const sol = (mine && fine(lv, mine.sol) && mine.sol) || lv.sol, who = [...lv.who], queue = who.filter((x, i) => who.indexOf(x) === i).slice(0, 5);
    /* The picture lies behind the whole page, so that the pavement runs through under the card; the house stands where .spot is. */
    const spot = el('div', { class: 'spot' }), view = pic((x, w, h) => {
      const R0 = view.getBoundingClientRect(), S = spot.getBoundingClientRect(), left = S.left - R0.left, top = S.top - R0.top, low = S.bottom - R0.top, mid = left + S.width / 2, wait = shown ? 0 : clamp(S.height * 0.2, 40, 74), base = low - (shown ? 18 : wait * 0.62 + 14), sun = [left + S.width - 36, top + 26];
      if (night) { stars(x, w, top - 4, base - 12); moon(x, sun[0], sun[1], 19, NIGHT); } else disc(x, sun[0], sun[1], 19, '#ffd98a'); skyline(x, w, base, (base - top) * 0.6, style + 2, night ? 'rgba(120,80,170,.24)' : 'rgba(140,60,96,.2)');
      x.fillStyle = night ? '#4a3360' : '#a87a9a'; x.fillRect(0, base - 3, w, low - base + 6); x.fillStyle = night ? '#3b2950' : '#8f5f86'; x.fillRect(0, base - 3, w, 4); x.fillRect(0, low, w, h);
      const hw = Math.min(S.width * 0.74, 360, (base - top - 4) / House.miniHeight(lv, 1)), hh = House.miniHeight(lv, hw); House.mini(x, mid - hw / 2, base - hh, hw, lv, shown ? sol : '', { style, looks: mine && sol === mine.sol ? mine.v : '', windows: mine ? mine.w : undefined, night: night ? 1 : 0 });
      if (!shown) { const step = Math.min(wait * 0.95, (S.width - 20) / queue.length); queue.forEach((q, i) => { const px = mid + (i - (queue.length - 1) / 2) * step, k = wait / 100; oval(x, px, low - 9, wait * 0.27, wait * 0.05, 'rgba(46,26,64,.25)'); x.save(); x.translate(px, low - 9); x.scale(k, k); People.draw(x, q, { m: 'calm', t: 1.3, v: 0, look: i % 2 ? -0.5 : 0.5, lookY: -0.5 }); x.restore(); }); }
    }, { class: 'view' }); if (!shown) { spot.addEventListener('click', () => start()); spot.classList.add('hot'); }
    const start = () => { Sound.wake(); playTarget(t); };
    const wd = isDay ? Daily.weekday(t.day) : 0, head = isDay ? 'Günün apartmanı' : t.kind === 'ev' ? t.nr + '. ev' : rec.own ? 'Senin apartmanın' : 'Arkadaş apartmanı', title = isDay ? Share.dateText(t.day) + ', ' + WEEKDAYS[wd] : lv.name;
    const word = t.kind === 'built' ? Builder.hard(lv).word : '', sub = isDay ? lv.name : t.kind === 'ev' ? House.style(style).name : (mine && !rec.own ? t.by + ' yaptı. ' : '') + 'Zorluk: ' + word;
    let talk; if (mine) talk = friends ? Share.duelText(mine, best) : mine.h ? 'Bekçiyle birlikte ' + mine.m + ' hamlede uyuttunuz.' : mine.w === 3 && mine.t === 1 ? 'Tek seferde! ' + mine.m + ' hamle, herkes yerini buldu.' : 'Herkesi ' + mine.m + ' hamlede uyuttun.'; else if (rec.own) talk = friends ? (friends === 1 ? best.n + ' evini çözdü.' : friends + ' kişi evini çözdü.') : 'Evin hazır. Anahtarı arkadaşına yolla.'; else talk = Share.guestText(t) || (isDay && t.day < today ? 'Bu evin günü geçti ama kapısı açık.' : isDay && c.n && c.last < t.day ? (c.n > 1 ? c.n + ' gündür aksatmadın.' : 'Dün uyuttun.') + ' Bugün de uyut.' : 'Kiracılar kapıda. Kimi nereye koyacaksın?');
    const sendIt = () => Share.send(t).then((sent) => { if (sent) refresh(); }), keys = [];
    if (!shown) { keys.push(btn('Kapıyı aç', 'main', start, { 'data-id': 'play' })); if (newcomer) keys.push(btn('Nasıl oynanır?', 'plain', () => App.open(1, t), { 'data-id': 'teach' })); } else { keys.push(btn(friends && !rec.own ? 'Karşılık ver' : 'Arkadaşına yolla', 'main', sendIt, { 'data-id': 'send' })); if (newcomer && !rec.own) keys.push(btn('Sen de başla', 'plain', () => App.open(1), { 'data-id': 'begin' })); else if (t.kind === 'built' && !rec.own) keys.push(btn('Sen de kur', 'plain', () => show('shapes'), { 'data-id': 'build' })); if (!newcomer || rec.own) keys.push(btn(rec.own ? 'Dene' : 'Yeniden oyna', 'plain', start, { 'data-id': 'play' })); }
    const soon = () => 'Yarın ' + WEEKDAYS[(wd + 1) % 7] + (wd === 5 ? ', haftanın en zoru' : '') + ': ' + Daily.level(t.day + 1).name + '. ' + midnight().replace(/ /g, '\u00a0') + '.';
    const clock = isDay && t.day === today && mine ? el('p', { class: 'later' }, soon()) : null;
    const node = el('div', { class: 'page' + (night ? ' night' : '') + (friends && (shown || friends > 1) ? ' listed' : '') }, view, bar(head), el('div', { class: 'cols' },
      el('div', { class: 'scene' }, el('div', { class: 'when' }, el('div', {}, el('h2', {}, title), sub ? el('p', {}, sub) : null), isDay && c.n > 1 ? el('span', { class: 'chain' }, el('b', {}, String(c.n)), 'günlük zincir') : null), isDay ? week(t.day) : null, spot),
      el('div', { class: 'paper' }, el('p', { class: 'talk' }, talk), friends && (shown || friends > 1) ? tableOf(t, lv.par) : null, el('div', { class: 'ways' }, keys), clock, shown && !rec.own && t.kind !== 'ev' ? el('p', { class: 'small' }, 'Tabloda ilk sonucun sayılır.') : null)));
    if (clock) { const id = setInterval(() => { if (!clock.isConnected) clearInterval(id); else clock.textContent = soon(); }, 20000); }
    return { node, title: head, cls: 'at-page', sky: night ? NIGHT : House.style(style).sky, up: () => (t.kind === 'built' && reached() ? show('shapes') : goHome()) };
  };
  function playTarget(t) {
    if (t.kind === 'ev') { App.open(t.nr); return; } const isDay = t.kind === 'day', lv = isDay ? Daily.level(t.day, reached(), Share.met(t.day, reached())) : Share.levelOf(t), rec = Share.of(t), again = !!rec.mine, best = rec.f[0], wd = isDay ? Daily.weekday(t.day) : 0;
    const was = !rec.mine && rec.q, first = !reached();
    play(t, first ? Object.assign({}, lv, { card: '', say: 'Kiracıyı tut, bir daireye bırak. Kimse küsmesin.' }) : lv, {
      first, tries: was ? Math.min(9, was[0] + 1) : 1, helped: was ? was[1] : 0, onStep: (x) => { if ((x.moves || x.helped) && !rec.own && !rec.mine) Share.tried(t, x); },
      style: Share.styleOf(t), title: isDay ? 'Günün apartmanı' : rec.own ? 'Senin apartmanın' : t.by + ' yaptı', sub: isDay ? Share.dateText(t.day) + ', ' + WEEKDAYS[wd] : 'Zorluk: ' + Builder.hard(lv, 40).word, guest: best && !again ? best.n + ' ' + best.m + ' hamlede bitirdi.' : '',
      buttons: () => (rec.own ? [{ id: 'page', label: 'Tamam' }] : again ? [{ id: 'page', label: 'Sonuca bak' }] : best ? [{ id: 'page', label: 'Kim kazandı?' }, { id: 'send', label: 'Karşılık ver' }] : [{ id: 'send', label: 'Arkadaşına yolla' }, { id: 'page', label: 'Sonuç' }]),
      verdict: (r) => (again ? 'İlk sonucun ' + rec.mine.m + ' hamle' : best ? best.n + ' ' + best.m + ', sen ' + r.moves + ' hamle' : ''),
      onDone: (r, since) => { if (rec.own) return; Share.note(t, r); if (isDay && since === t.day) chain.mark(t.day); },
      onLeave: (id) => { if (id === 'send') Share.send(t).then((sent) => { if (sent && playing && playing.t === t) show('target', t); }); else show('target', t); }
    });
  }

  /* ---------- building ------------------------------------------------------------------------------------------------------------------------ */
  const plan = () => { const p = Store.get('draft', null); return p && isInt(p.shape, 0, Builder.SHAPES.length - 1) && isInt(p.style, 0, 5) && typeof p.flats === 'string' && p.flats.length === Builder.SHAPES[p.shape].rows.join('').length && [...p.flats].every((ch) => ch === '.' || ch === '#' || Rules.WHO[ch.toLowerCase()]) && /[a-z]/i.test(p.flats) ? p : null; };
  SCREENS.shapes = function () {
    const old = plan(), book = Object.values(Share.book()).filter((r) => r.t.kind === 'built').sort((a, b) => b.at - a.at), list = Builder.SHAPES.map((s) => Object.assign({ name: '' }, s));
    const cells = list.map((s, i) => { const cv = pic((c, w) => { House.mini(c, 0, 0, w, s, '', { style: i % 6 }); }); return el('button', { type: 'button', class: 'house shape', 'data-shape': i, onclick: () => { Sound.wake(); Sound.play('tick'); build({ shape: i, style: i % 6 }); } }, cv, el('i', {}, s.label)); });
    const town = el('div', { class: 'plots' }), row = (r) => { const lv = Builder.level(r.t), n = r.f.length, what = r.own ? (n ? n + ' kişi çözdü' : 'Daha çözen yok') : r.t.by + ' yaptı' + (r.mine ? ', ' + r.mine.m + ' hamlede çözdün' : ', seni bekliyor'); return el('button', { type: 'button', class: 'built', 'data-key': Share.key(r.t), onclick: () => { Sound.play('tick'); show('target', r.t); } }, pic((c, w, h) => { const hh = House.miniHeight(lv, 1), mw = Math.min(w, h / hh); House.mini(c, (w - mw) / 2, h - mw * hh, mw, lv, r.own || r.mine ? lv.sol : '', { style: r.t.style, night: r.mine ? 1 : 0 }); }), el('span', {}, el('b', {}, lv.name), el('small', {}, what))); };
    const node = el('div', { class: 'page' }, bar('Apartman kur'), el('div', { class: 'cols one' }, el('p', { class: 'lead' }, 'Bir bina seç, içini doldur. Herkes memnun olunca arkadaşına yollarsın, o da aynı evi çözer.'), old ? btn('Yarım kalan evine dön', 'main', () => build(old), { 'data-id': 'draft' }) : null, town, book.length ? el('h2', {}, 'Senin ve arkadaşlarının evleri') : null, book.length ? el('div', { class: 'list' }, book.slice(0, 30).map(row)) : null));
    /** The shapes stand on the pavement like the houses of a street, as large as the page allows. */
    function place() {
      const pad = parseFloat(getComputedStyle(node).paddingLeft) || 10, w = town.clientWidth - pad * 2 + 8, h = Math.max(w > 620 ? 210 : 330, home.clientHeight - (old || book.length ? 260 : 170)), best = arrange(list, w, h, 30), k = Math.min(best.k, 0.85); town.replaceChildren(...best.lines.map(([p, q]) => el('div', { class: 'row' }, cells.slice(p, q)))); cells.forEach((b, i) => { const cv = b.firstChild, cw = unitsWide(list[i]) * k; cv.style.width = cw + 'px'; cv.style.height = House.miniHeight(list[i], cw) + 'px'; }); paintAll(home);
    }
    return { node, title: 'Apartman kur', cls: 'at-page', sky: '#f3ab9a', up: () => goHome(), place };
  };
  function build(p) {
    if (closeDialog) closeDialog(''); stopCover(); home.hidden = true; screen = { name: 'build', arg: p, up: () => show('shapes'), day: Daily.today(), place: null }; ground(House.style(p.style).sky);
    Builder.open(p, { onLeave: () => show('shapes'), onChange: (q) => { screen.arg = q; if (/[a-z]/i.test(q.flats)) Store.set('draft', q); else Store.remove('draft'); ground(House.style(q.style).sky); }, onDone: finishBuild }); syncSound(); document.title = 'Apartman kur - Üst komşu'; settle(); guard();
  }
  const PALACES = ['Huzur Palas', 'Pamuk Palas', 'Dertsiz Apartmanı', 'Çat Kapı Apartmanı', 'Uykucu Apartmanı', 'Çıt Yok Apartmanı', 'Dar Kapı Apartmanı'];
  async function finishBuild(p) {
    const idea = PALACES[Share.hash(p.flats) % PALACES.length], input = el('input', { type: 'text', maxlength: Share.HOUSE_MAX, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done', value: idea, 'aria-label': 'Evin adı' }), wrong = el('p', { class: 'wrong', role: 'alert' }); let name = '';
    const check = () => { name = Share.niceName(input.value, Share.HOUSE_MAX); wrong.textContent = name ? '' : 'Tabelaya bir ad yaz.'; if (!name) { input.focus(); return false; } return true; };
    if ((await ask({ title: 'Evin adı ne olsun?', text: 'Çatıdaki tabelaya yazılacak.', body: [input, wrong], focus: input, buttons: [{ id: 'ok', label: 'Tabelayı as', check }, { id: '', label: 'Vazgeç' }] })) !== 'ok') return;
    const by = await Share.askName(); if (!by) return; const t = { kind: 'built', shape: p.shape, style: p.style, flats: p.flats, name, by }; if (!Share.valid(t)) { toast('Bu ev yollanamadı. Bir kiracıyı yerinden oynatıp yeniden dene.'); return; }
    const rec = Share.of(t); rec.own = true; Share.save(rec); Store.remove('draft'); show('target', t); Sound.play('win'); Share.send(t);
  }

  /* ---------- a link that cannot be read ----------------------------------------------------------------------------------------------------------- */
  const BAD = { none: ['Bu adreste ev yok', 'Linkin içinden bir ev çıkmadı. Mesajdaki linke yeniden dokunmayı dene.'], broken: ['Link yolda dökülmüş', 'Bir parçası eksik ya da değişmiş. Arkadaşından yeniden iste.'], newer: ['Bu ev daha yeni', 'Arkadaşının oyunu seninkinden yeni. Sayfayı yenileyip bir daha dene.'], early: ['Bu ev daha yapılmadı', 'O günün kapısı günü gelince açılır.'] };
  SCREENS.bad = function (why) {
    const b = BAD[why] || BAD.broken, spot = el('div', { class: 'spot' }), view = pic((c, w, h) => { const R0 = view.getBoundingClientRect(), S = spot.getBoundingClientRect(), y = S.bottom - R0.top, x = S.left - R0.left + S.width / 2; skyline(c, w, y - 30, S.height * 0.55, 4, 'rgba(140,60,96,.2)'); c.fillStyle = '#a87a9a'; c.fillRect(0, y - 33, w, 36); c.fillStyle = '#8f5f86'; c.fillRect(0, y - 33, w, 4); c.fillRect(0, y, w, h); const k = Math.min(S.height * 0.62, 190) / 100; oval(c, x, y - 14, 30 * k, 5 * k, 'rgba(46,26,64,.25)'); c.save(); c.translate(x, y - 14); c.scale(k, k); People.draw(c, 'y', { m: 'sad', t: 1.3, v: 0 }); c.restore(); }, { class: 'view' });
    return { node: el('div', { class: 'page' }, view, bar('Üst komşu'), el('div', { class: 'cols' }, el('div', { class: 'scene' }, spot), el('div', { class: 'paper' }, el('h2', {}, b[0]), el('p', {}, b[1]), el('div', { class: 'ways' }, btn('Sokağa dön', 'main', () => goHome(), { 'data-id': 'home' }), Daily.count > 0 ? btn('Bugünün evi', 'plain', () => showDay(), { 'data-id': 'day' }) : null)))), title: b[0], cls: 'at-page', sky: '#f0a29b', up: () => goHome() };
  };

  /* ---------- back, history and links ------------------------------------------------------------------------------------------------------------------ */
  /** One step up: the arrow, Escape and the back button of the phone. */
  function goBack() { if (closeDialog) closeDialog(''); else if (playing) playing.back(); else if (screen.up) screen.up(); }
  /* Away from the street there is one entry of ours in the history of the browser. When the back button has used it up, we go one step up
     ourselves and step forward again. So the page is only left from the street, and nothing is lost by a stray swipe. */
  let armed = false, skip = 0, stepping = false; try { armed = !!(history.state && history.state.komsu); } catch (e) { /* no history */ }
  const deep = () => !!closeDialog || !!playing || (screen.name !== 'street' && !!screen.name);
  function guard() { if (stepping) return; const on = deep(); try { if (on && !armed) { history.pushState({ komsu: 1 }, ''); armed = true; } else if (!on && armed) { armed = false; skip++; history.back(); } } catch (e) { /* no history in this frame: the arrows still work */ } }
  const hashNow = () => { try { return location.hash.slice(1); } catch (e) { return ''; } }; let usedHash = null, pending = null;
  window.addEventListener('popstate', (e) => {
    if (hashNow() && hashNow() !== usedHash) return;       // a new link, see hashchange
    if (e.state && e.state.komsu) { armed = true; if (!deep()) guard(); return; } if (skip > 0) { skip--; if (!deep()) door(''); return; } if (!armed) return; armed = false; if (!deep()) return;
    stepping = true; goBack(); stepping = false; if (!deep()) door(''); else { armed = true; try { history.go(1); } catch (err) { armed = false; } }
  });
  function readHash() {
    const h = hashNow(); if (!h || h === usedHash || !/^(%23|#)*u\d/i.test(h)) return ''; usedHash = h;
    try { history.replaceState(history.state, '', location.pathname + location.search); usedHash = null; } catch (e) { try { history.replaceState(history.state, '', '#'); usedHash = null; } catch (err) { /* it stays there and is ignored */ } } return h;      // clean again: a reload starts in the street
  }
  window.addEventListener('hashchange', () => {
    const h = readHash(); if (!h) return; try { armed = !!(history.state && history.state.komsu); } catch (e) { armed = false; }
    if (playing) { const st = Play.state(); if (st.moves > 0 && !st.won) { pending = h; door(h); toast('Arkadaşından yeni bir ev geldi. Bu bitince açılır.'); return; } } openCode(h);
  });
  /** The phone may throw the page away and load it again: the link waits in the entry of the browser, not in the memory, so that a fresh visit
      starts in the street. */
  function door(code) { try { history.replaceState(Object.assign({}, history.state, { door: String(code).slice(0, 700) }), ''); } catch (e) { /* no history in this frame */ } }
  function openCode(text) {
    const r = Share.decode(text); if (r.error) { show('bad', r.error); return; } const t = r.target; if (t.kind === 'day' && t.day > Daily.today() + 1) { show('bad', 'early'); return; }
    Share.meet(t, r.rows); show('target', t); door(text);
  }
  window.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (closeDialog) { e.stopImmediatePropagation(); e.preventDefault(); closeDialog(''); } else if (!playing && screen.name !== 'street') goBack(); }, true);

  /* ---------- time and size ------------------------------------------------------------------------------------------------------------------------------- */
  /** A new day begins while the page lies open. */
  function newDay() { if (document.hidden || playing || closeDialog || !screen.name || screen.day === Daily.today()) return; if (screen.name === 'street') refresh(); else if (screen.name === 'target' && screen.arg.kind === 'day' && screen.arg.day === screen.day) { showDay(); toast('Gün döndü, yeni ev geldi.'); } else screen.day = Daily.today(); }
  setInterval(newDay, 5000); document.addEventListener('visibilitychange', newDay);
  let sizeTimer = 0; const again = () => { clearTimeout(sizeTimer); sizeTimer = setTimeout(() => { if (home.hidden || playing) return; if (screen.place) screen.place(false); else paintAll(home); }, 90); };
  window.addEventListener('resize', again); if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', again);

  function start() {
    let old = {}; try { old = history.state || {}; } catch (e) { /* no history */ } const h = readHash(), was = !h && old.komsu && half.get();
    if (was) { playTarget(was.t); if (old.door) door(old.door); } else if (h || old.door) openCode(h || String(old.door)); else show('street');
  }
  return { open, show, start, reached, el, btn, ask, toast, soundButton, chain, get screen() { return playing ? 'house' : screen.name; } };
})();
App.start();

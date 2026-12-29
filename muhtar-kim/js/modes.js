/* Muhtar kim? - modes.js
   Everything around the games: start screen, level path, daily cup, one phone for
   many, challenge links, statistics. Talks to the games only through Muhtar.play.

   Order of this file:
     1 settings and tables   2 days and the daily cup   3 codes for links   4 saved data
     5 small helpers         6 pictures                 7 screens, back and history
     8 playing               9 the screens              10 start */
(function () {
  'use strict';
  const M = Muhtar, C = M.C, art = M.art, fmt = M.fmt, S = M.store;
  const ui = document.getElementById('ui'), frame = document.getElementById('frame');

  /* ==================== 1 settings and tables ==================== */

  /** Public address of the game, for links that friends open ("https://.../muhtar/").
      On a github.io address the page uses its own address instead. While this is empty and the
      page does not run on a normal web address, only the code is sent; it is pasted by hand. */
  const SHARE_URL = 'https://alperuss.github.io/test-game/muhtar-kim/';

  const TRIES = 3;                // tries per game in the cup and per challenge
  const NAME_MAX = 12;            // letters in a name
  const ROWS_MAX = 8;             // people in one link

  /** The order is part of the link format: only add at the end, at most 8. */
  const GAME_IDS = ['cay', 'karpuz', 'simit', 'korna', 'yumurta', 'pencere', 'bakkal', 'kule'];

  /** The path. One line per level: game, difficulty 1..5, seed, points for one, two and three stars.
      vote: three games in a row, stars for the sum (out of 3000).
      Eight games times five difficulties: every pair appears, and every level except the
      elections 10 and 20 brings one that was not there before. The points were set from 80 games of four kinds
      of test players with these seeds: up to level 10 a first-time player gets one star nearly always
      within two tries, at the end only somebody who has practised; three stars are for the good ones.
      `node test/levels.js` prints how often they reach the stars. */
  const LEVELS = [
    { game: 'cay', level: 1, seed: 101, stars: [360, 570, 770] },
    { game: 'simit', level: 1, seed: 102, stars: [380, 630, 760] },
    { game: 'korna', level: 1, seed: 103, stars: [350, 620, 790] },
    { game: 'karpuz', level: 1, seed: 104, stars: [410, 650, 800] },
    { game: 'kule', level: 1, seed: 105, stars: [350, 620, 790] },
    { game: 'yumurta', level: 1, seed: 106, stars: [360, 610, 810] },
    { game: 'pencere', level: 1, seed: 107, stars: [320, 590, 790] },
    { game: 'bakkal', level: 1, seed: 108, stars: [490, 680, 800] },
    { game: 'korna', level: 2, seed: 109, stars: [420, 650, 800] },
    { vote: [['cay', 1], ['karpuz', 1], ['kule', 1]], seed: 110, stars: [1400, 2000, 2400] },

    { game: 'simit', level: 2, seed: 111, stars: [470, 700, 810] },
    { game: 'pencere', level: 2, seed: 112, stars: [380, 610, 780] },
    { game: 'cay', level: 2, seed: 113, stars: [460, 680, 810] },
    { game: 'yumurta', level: 2, seed: 114, stars: [430, 660, 790] },
    { game: 'bakkal', level: 2, seed: 115, stars: [480, 680, 800] },
    { game: 'kule', level: 2, seed: 116, stars: [430, 650, 830] },
    { game: 'karpuz', level: 2, seed: 117, stars: [450, 660, 800] },
    { game: 'korna', level: 3, seed: 118, stars: [440, 650, 810] },
    { game: 'simit', level: 3, seed: 119, stars: [510, 690, 790] },
    { vote: [['bakkal', 2], ['korna', 2], ['pencere', 2]], seed: 120, stars: [1400, 2000, 2400] },

    { game: 'cay', level: 3, seed: 121, stars: [500, 650, 760] },
    { game: 'kule', level: 3, seed: 122, stars: [480, 690, 840] },
    { game: 'yumurta', level: 3, seed: 123, stars: [480, 710, 810] },
    { game: 'karpuz', level: 3, seed: 124, stars: [510, 720, 840] },
    { game: 'pencere', level: 3, seed: 125, stars: [400, 720, 820] },
    { game: 'bakkal', level: 3, seed: 126, stars: [530, 710, 820] },
    { game: 'simit', level: 4, seed: 127, stars: [540, 730, 830] },
    { game: 'korna', level: 4, seed: 128, stars: [520, 710, 830] },
    { game: 'cay', level: 4, seed: 129, stars: [530, 710, 830] },
    { vote: [['yumurta', 4], ['karpuz', 3], ['simit', 3]], seed: 130, stars: [1650, 2150, 2450] },

    { game: 'kule', level: 4, seed: 131, stars: [530, 720, 820] },
    { game: 'pencere', level: 4, seed: 132, stars: [550, 740, 830] },
    { game: 'karpuz', level: 4, seed: 133, stars: [570, 720, 830] },
    { game: 'bakkal', level: 4, seed: 134, stars: [550, 710, 810] },
    { game: 'yumurta', level: 5, seed: 135, stars: [550, 730, 840] },
    { game: 'korna', level: 5, seed: 136, stars: [520, 700, 830] },
    { game: 'cay', level: 5, seed: 137, stars: [600, 740, 840] },
    { game: 'kule', level: 5, seed: 138, stars: [560, 750, 840] },
    { game: 'simit', level: 5, seed: 139, stars: [580, 740, 840] },
    { vote: [['pencere', 5], ['bakkal', 5], ['karpuz', 5]], seed: 140, stars: [1650, 2150, 2500] }
  ];
  const STREETS = [                        // ten levels each
    { name: 'Çıkmaz sokak', color: C.leaf },
    { name: 'Çarşı içi', color: C.yellow },
    { name: 'Dik yokuş', color: C.pink },
    { name: 'Tepe mahallesi', color: C.sky }
  ];
  const TITLES = ['Yeni komşu', 'Sokağın sözcüsü', 'Çarşının gözdesi', 'Azalardan biri', 'Muhtar'];   // after 0..4 elections

  /** One game per round. Rounds get harder. */
  const PARTY_LEVELS = { 3: [1, 2, 3], 5: [1, 2, 2, 3, 4] };

  const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const DAYS = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];
  const WEEKDAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

  const el = M.el, clamp = M.clamp;
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

  /* ==================== 2 days and the daily cup ==================== */

  const EPOCH = Date.UTC(2026, 0, 1) / 864e5;
  /** Days since 1 January 2026 on the calendar of this phone. */
  function today() {
    const d = new Date();
    return clamp(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - EPOCH, 0, 16382);
  }
  function dateText(day, withWeekday) {
    const d = new Date((day + EPOCH) * 864e5);
    return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + (withWeekday ? ' ' + WEEKDAYS[d.getUTCDay()] : '');
  }

  /** The three games of a day. Eight days bring every game three times, never twice on one day. */
  function cupTasks(day) {
    const cycle = Math.floor(day / 8), at = (day % 8) * 3, r = M.rng('kupa|' + cycle);
    let row = [];
    for (let k = 0; k < 3; k++) {
      let part;
      do part = r.shuffle(GAME_IDS); while (part.slice(0, 2).some((id) => row.slice(-2).indexOf(id) >= 0));
      row = row.concat(part);
    }
    const g = M.rng('zorluk|' + day), levels = [g.int(1, 2), g.int(2, 3), g.int(3, 5)];
    return row.slice(at, at + 3).map((id, i) => ({ id: id, level: levels[i], seed: M.hash('kupa|' + day + '|' + i) & 0xFFFFF }));
  }

  /* ==================== 3 codes for links ====================
     #m1-<base 62>   The number after m is the version: raise it whenever the same seed no longer
     gives the same task, or when the bits below change.
     Bits: 20 checksum, 2 kind, then
       0 one game    3 game, 3 level, 20 seed
       1 daily cup   14 day
       2 three games 3 x (3 game, 3 level), 20 seed
     4 number of people, each: name, 2 tries (0 = first try .. 3 = more than three; not in the cup),
     10 points for each game. The first person is the sender.
     Everything that comes in is checked again here and only ever shown as text. */

  const VERSION = 1;
  const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const LETTERS = 'abcçdefgğhıijklmnoöprsştuüvyz';       // 29 letters in 5 bits, then:
  const SPACE = 29, SHIFT = 30, OTHER = 31;
  const SIGNS = '0123456789qwx.-_\'’&!?+*()/:@#=~âîûéèáàäëñßøåæœčćšž';   // 6 bits after OTHER

  // By hand, so that every phone agrees about i and ı.
  const lower = (s) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
  const upper = (s) => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
  const cased = (l) => upper(l) !== l && upper(l).length === l.length;

  /** What is left of a name when everything invisible, stacked or too long is taken out. Nothing to see: ''. */
  function cleanName(s) {
    s = String(s === undefined || s === null ? '' : s).slice(0, 200);
    if (s.normalize) s = s.normalize('NFC');
    s = s.replace(/[\u0000-\u0020\u007f-\u00a0\u00ad\u0300-\u036f\u061c\u115f\u1160\u1680\u17b4\u17b5\u180b-\u180e\u2000-\u200f\u2028-\u202f\u205f-\u206f\u20d0-\u20ff\u3000\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\uffff]+/g, ' ');
    s = s.replace(/[\u2800\u{E0000}-\u{E0FFF}\u{1D173}-\u{1D17A}]+/gu, ' ').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim();
    s = Array.from(s).filter((ch) => ch.length === 2 || !/[\ud800-\udfff]/.test(ch)).slice(0, NAME_MAX).join('').trim();
    return /[\p{L}\p{N}\p{P}\p{S}]/u.test(s) ? s : '';
  }
  /** As typed, but every word begins with a capital. */
  const niceName = (s) => cleanName(s).split(' ').map((w) => { const a = Array.from(w); return (cased(lower(a[0] || '')) ? upper(a[0]) : a[0] || '') + a.slice(1).join(''); }).join(' ');
  const sameName = (a, b) => lower(a) === lower(b);

  function writer() {
    const bits = [];
    return { bits: bits, put(v, n) { for (let i = n - 1; i >= 0; i--) bits.push(Math.floor(v / Math.pow(2, i)) & 1); } };
  }
  function reader(bits) {
    let i = 0;
    return { take(n) { if (i + n > bits.length) throw new Error('kısa'); let v = 0; while (n--) v = v * 2 + bits[i++]; return v; }, get left() { return bits.length - i; } };
  }
  function putName(w, name) {
    const list = Array.from(name);
    let first = true;                                      // the start of a word is a capital unless told otherwise
    w.put(list.length, 4);
    list.forEach((ch) => {
      if (ch === ' ') { w.put(SPACE, 5); first = true; return; }
      const l = lower(ch), at = LETTERS.indexOf(l), sign = at < 0 && l.length === 1 ? SIGNS.indexOf(l) : -1;
      if ((at >= 0 || sign >= 0) && cased(l) && (ch !== l) !== first) w.put(SHIFT, 5);
      if (at >= 0) w.put(at, 5);
      else { w.put(OTHER, 5); if (sign >= 0) w.put(sign, 7); else { w.put(1, 1); w.put(ch.codePointAt(0), 21); } }
      first = false;
    });
  }
  function takeName(r) {
    let n = r.take(4), s = '', first = true, flip = false;
    if (n < 1 || n > NAME_MAX) throw new Error('isim');
    while (n > 0) {
      const v = r.take(5);
      if (v === SHIFT) { if (flip) throw new Error('isim'); flip = true; continue; }
      let ch;
      if (v === SPACE) ch = ' ';
      else if (v < 29) ch = LETTERS[v];
      else if (r.take(1)) { const code = r.take(21); if (code > 0x10FFFF) throw new Error('isim'); s += String.fromCodePoint(code); n--; first = flip = false; continue; } else ch = SIGNS[r.take(6)];
      if (!ch) throw new Error('isim');
      s += ch !== ' ' && cased(ch) && first !== flip ? upper(ch) : ch;
      first = ch === ' '; flip = false; n--;
    }
    if (cleanName(s) !== s) throw new Error('isim');
    return s;
  }
  const checksum = (bits) => M.hash('mahalle' + VERSION + '|' + bits.join('')) >>> 12;

  /** o: { kind: 'one' | 'cup' | 'three', tasks: [{id, level}], seed, day, rows: [{ n, s: [points], t: tries }] } */
  function encode(o) {
    const w = writer(), kind = { one: 0, cup: 1, three: 2 }[o.kind];
    w.put(kind, 2);
    if (kind === 1) w.put(o.day, 14);
    else { o.tasks.forEach((t) => { w.put(GAME_IDS.indexOf(t.id), 3); w.put(t.level - 1, 3); }); w.put(o.seed, 20); }
    const rows = o.rows.slice(0, ROWS_MAX);
    w.put(rows.length, 4);
    rows.forEach((p) => {
      putName(w, p.n);
      if (kind !== 1) w.put(clamp((p.t || 1) - 1, 0, 3), 2);
      p.s.forEach((v) => w.put(v, 10));
    });
    const sumBits = writer();
    sumBits.put(checksum(w.bits), 20);
    let out = [0];                                         // base 62, lowest digit first
    [1].concat(sumBits.bits, w.bits).forEach((bit) => {    // the leading 1 keeps the zeros
      let carry = bit;
      for (let i = 0; i < out.length; i++) { const v = out[i] * 2 + carry; out[i] = v % 62; carry = v >= 62 ? 1 : 0; }
      if (carry) out.push(carry);
    });
    return 'm' + VERSION + '-' + out.reverse().map((d) => DIGITS[d]).join('');
  }

  /** Finds a code in any text (a link, a whole message). Returns { data } or { error: 'none' | 'broken' | 'newer' }. */
  function decode(text) {
    text = String(text || '').slice(0, 4000);
    try { text = decodeURIComponent(text); } catch (e) { /* a lone % sign: take it as it is */ }
    const m = /(?:^|[^0-9A-Za-z])m(\d{1,3})-([0-9A-Za-z]*)/.exec(text);
    if (!m) return { error: 'none' };
    if (Number(m[1]) > VERSION) return { error: 'newer' };
    if (Number(m[1]) !== VERSION || m[2].length < 8 || m[2].length > 400) return { error: 'broken' };
    try {
      const low = [0];                                     // bits, lowest first
      for (const ch of m[2]) {
        let carry = DIGITS.indexOf(ch);
        for (let i = 0; i < low.length; i++) { const v = low[i] * 62 + carry; low[i] = v & 1; carry = v >> 1; }
        while (carry) { low.push(carry & 1); carry >>= 1; }
      }
      const bits = low.reverse();
      while (bits.length && !bits[0]) bits.shift();
      bits.shift();
      const check = reader(bits.splice(0, 20)).take(20);
      if (check !== checksum(bits)) return { error: 'broken' };
      const r = reader(bits), kind = ['one', 'cup', 'three'][r.take(2)], o = { kind: kind, rows: [] };
      if (!kind) return { error: 'broken' };
      if (kind === 'cup') o.day = r.take(14);
      else {
        o.tasks = [];
        for (let i = kind === 'one' ? 1 : 3; i > 0; i--) o.tasks.push({ id: GAME_IDS[r.take(3)], level: r.take(3) + 1 });
        o.seed = r.take(20);
        if (o.tasks.some((t) => !t.id || t.level > 5)) return { error: 'broken' };
      }
      const n = r.take(4);
      if (n < 1 || n > ROWS_MAX) return { error: 'broken' };
      for (let i = 0; i < n; i++) {
        const p = { n: takeName(r), t: kind === 'cup' ? 1 : r.take(2) + 1, s: [] };
        for (let k = kind === 'one' ? 1 : 3; k > 0; k--) p.s.push(r.take(10));
        if (p.s.some((v) => v > 1000) || o.rows.some((q) => sameName(q.n, p.n))) return { error: 'broken' };
        o.rows.push(p);
      }
      return r.left ? { error: 'broken' } : { data: o };
    } catch (e) { return { error: 'broken' }; }
  }

  /** The address that friends should open, or '' when there is none. */
  function shareBase() {
    const web = /^https?:$/.test(location.protocol), own = location.origin + location.pathname;
    if (web && /(^|\.)github\.io$/i.test(location.hostname)) return own;
    if (SHARE_URL) return SHARE_URL.split('#')[0];
    let framed = true;
    try { framed = window.top !== window; } catch (e) { /* framed by somebody else */ }
    return web && !framed ? own : '';
  }

  /* ==================== 4 saved data ====================
     Always read fresh, changed and written at once: two open tabs then share the same tries.
     Everything read is checked, because anything may be in there. */

  const me = () => cleanName(S.get('name', ''));
  const points = (v) => (isInt(v, 0, 1000) ? v : 0);

  /* --- best results per game: { cay: { s, m, l, n } } --- */
  function noteBest(r) {
    const all = S.get('best', {}), old = all[r.id], b = old && typeof old === 'object' ? old : { s: -1, n: 0 };
    b.n = (Number(b.n) || 0) + 1;
    if (r.score > (Number(b.s) || 0) || !b.m) { b.s = r.score; b.m = String(r.measure).slice(0, 60); b.l = r.level; }
    all[r.id] = b;
    S.set('best', all);
  }

  /* --- the path: { "7": { s: best sum, p: [points of that run], st: stars, n: tries } } --- */
  const path = {
    all: () => S.get('path', {}),
    of(n) {
      const r = path.all()[n] || {}, l = LEVELS[n - 1], s = isInt(r.s, 0, 3000) ? r.s : 0;
      const p = Array.isArray(r.p) && r.p.length === (l.vote ? 3 : 1) ? r.p.map(points) : l.vote ? [0, 0, 0] : [0];
      return { s: s, p: p, st: isInt(r.st, 0, 3) ? Math.max(r.st, path.stars(n, s)) : 0, n: isInt(r.n, 0, 1e6) ? r.n : 0 };
    },
    save(n, rec) { const a = path.all(); a[n] = rec; S.set('path', a); },
    stars: (n, score) => LEVELS[n - 1].stars.filter((s) => score >= s).length,
    open: (n) => n === 1 || path.of(n - 1).st > 0,
    /** The first open level without a star, or 0 when all are done. */
    next() { for (let n = 1; n <= LEVELS.length; n++) if (!path.of(n).st) return n; return 0; },
    total: () => LEVELS.reduce((a, l, i) => a + path.of(i + 1).st, 0),
    title: () => TITLES[[10, 20, 30, 40].filter((n) => path.of(n).st > 0).length]
  };
  const levelTasks = (n) => { const l = LEVELS[n - 1]; return l.vote ? l.vote.map((v, i) => ({ id: v[0], level: v[1], seed: threeSeed(l.seed, i) })) : [{ id: l.game, level: l.level, seed: l.seed }]; };
  /** Three games of one seed: every game gets its own. */
  const threeSeed = (seed, i) => (seed + i * 7919) % 1048576;
  /** The n-th try is another draw of the same difficulty, and the same draw for all friends: nobody can
      use his first try to write the task down. The first try is the task itself. */
  const trySeed = (seed, nth) => (seed + (nth - 1) * 104729) % 1048576;
  const levelName = (n) => (LEVELS[n - 1].vote ? 'Seçim' : gameName(LEVELS[n - 1].game));

  /* --- the cup: { "358": { t: [[tries], [tries], [tries]], f: [{ n, s }] } }; a try is -1 from its start to its end --- */
  const cup = {
    of(day) {
      const d = S.get('cup', {})[day] || {}, t = Array.isArray(d.t) ? d.t : [];
      return {
        t: [0, 1, 2].map((i) => (Array.isArray(t[i]) ? t[i].slice(0, TRIES).map((v) => (isInt(v, -1, 1000) ? v : 0)) : [])),
        f: (Array.isArray(d.f) ? d.f : []).filter((p) => p && cleanName(p.n) && Array.isArray(p.s) && p.s.length === 3).map((p) => ({ n: cleanName(p.n), s: p.s.map(points) }))
      };
    },
    save(day, d) {
      const all = S.get('cup', {});
      all[day] = d;
      Object.keys(all).sort((a, b) => b - a).slice(40).forEach((k) => delete all[k]);
      S.set('cup', all);
    },
    change(day, fn) { const d = cup.of(day); fn(d); cup.save(day, d); return d; },
    best: (d) => d.t.map((l) => Math.max(0, Math.max.apply(0, l.concat(0)))),
    played: (d) => d.t.some((l) => l.length > 0),
    left: (d) => sum(d.t.map((l) => TRIES - l.length)),
    /** Friends and me, best first. */
    rows(d) {
      const list = d.f.slice();
      if (cup.played(d)) list.push({ n: me() || 'Sen', s: cup.best(d), me: true });
      return rank(list);
    }
  };
  /* --- days in a row: { last, n, top } --- */
  const chain = {
    get() {
      const c = S.get('chain', {}), day = today();
      const ok = isInt(c.last, 0, 16382) && isInt(c.n, 1, 16382);
      return { n: ok && c.last >= day - 1 ? c.n : 0, last: ok ? c.last : -9, top: isInt(c.top, 0, 16382) ? c.top : 0, raw: ok ? c.n : 0 };
    },
    mark(day) {
      const c = chain.get();
      if (c.last >= day) return;                           // today already counted, or the clock was set back
      const n = c.last === day - 1 ? c.raw + 1 : 1;
      S.set('chain', { last: day, n: n, top: Math.max(n, c.top) });
    }
  };

  /* --- challenges, newest first: [{ k, kind, tasks, seed, from, rows, mine: { n, s, p }, at }]
     p: how often the task was already played on the path before the first try here --- */
  const duels = {
    key: (o) => o.tasks.map((t) => t.id + t.level).join('.') + '.' + o.seed,
    all() {
      return S.get('duels', []).filter((d) => d && Array.isArray(d.tasks) && (d.tasks.length === 1 || d.tasks.length === 3) && isInt(d.seed, 0, 1048575) &&
        d.tasks.every((t) => t && GAME_IDS.indexOf(t.id) >= 0 && isInt(t.level, 1, 5)) && Array.isArray(d.rows)).map((d) => {
        const size = d.tasks.length, scores = (s) => (Array.isArray(s) && s.length === size ? s.map(points) : null), m = d.mine || {};
        return {
          k: duels.key(d), kind: size === 1 ? 'one' : 'three', tasks: d.tasks.map((t) => ({ id: t.id, level: t.level })), seed: d.seed, from: cleanName(d.from), at: Number(d.at) || 0,
          rows: d.rows.filter((p) => p && cleanName(p.n) && scores(p.s)).map((p) => ({ n: cleanName(p.n), s: scores(p.s), t: isInt(p.t, 1, 4) ? p.t : 1 })),
          mine: { n: isInt(m.n, 0, 4) ? m.n : 0, p: isInt(m.p, 0, 4) ? m.p : 0, s: scores(m.s) || d.tasks.map(() => 0) }
        };
      });
    },
    of: (k) => duels.all().find((d) => d.k === k) || null,
    save(d) { S.set('duels', [d].concat(duels.all().filter((x) => x.k !== d.k)).sort((a, b) => b.at - a.at).slice(0, 24)); },
    change(k, fn) { const d = duels.of(k); if (d) { fn(d); duels.save(d); } return d; },
    /** The challenge for these tasks, made when it does not exist yet. */
    open(o) {
      const d = duels.of(duels.key(o)) || { k: duels.key(o), kind: o.tasks.length === 1 ? 'one' : 'three', tasks: o.tasks, seed: o.seed, from: '', rows: [], mine: { n: 0, p: 0, s: o.tasks.map(() => 0) } };
      d.at = Date.now();
      return d;
    },
    left: (d) => Math.max(0, TRIES - d.mine.n),
    /** On the path everybody may practise as often as he likes; the table says so. */
    practice(d) { const n = LEVELS.findIndex((l, i) => l.seed === d.seed && duels.key({ tasks: levelTasks(i + 1), seed: l.seed }) === d.k) + 1; return n ? Math.min(4, path.of(n).n) : 0; },
    rows(d) {
      const list = d.rows.slice();
      if (d.mine.n) list.push({ n: me() || 'Sen', s: d.mine.s, t: Math.min(4, d.mine.n + d.mine.p), me: true });
      return rank(list);
    }
  };

  /** Sorts people by the sum of their points and gives equal sums the same place. */
  function rank(list) {
    list = list.map((p) => Object.assign({ sum: sum(p.s) }, p)).sort((a, b) => b.sum - a.sum || (b.me ? 1 : 0) - (a.me ? 1 : 0));
    list.forEach((p, i) => { p.place = i && list[i - 1].sum === p.sum ? list[i - 1].place : i + 1; });
    return list;
  }

  /** Adds people from a link. Points only ever go up. mine: what I have myself in the same task. */
  function mergeRows(have, got, mine, perGame) {
    got.forEach((g) => {
      let name = g.n;
      if (me() && sameName(name, me())) {
        const known = perGame ? g.s.every((v, i) => v <= mine[i]) : sum(g.s) <= sum(mine);
        if (known) return;                                 // that is me, seen by a friend some time ago
        name = cleanName(Array.from(name).slice(0, NAME_MAX - 2).join('') + ' 2');      // a namesake
      }
      const h = have.find((p) => sameName(p.n, name));
      if (!h) have.push({ n: name, s: g.s, t: g.t || 1 });
      else if (perGame) h.s = h.s.map((v, i) => Math.max(v, g.s[i]));
      else if (sum(g.s) > sum(h.s)) { h.s = g.s; h.t = g.t; }
    });
    const best = rank(have).slice(0, 20).map((p) => p.n);
    return have.filter((p) => best.indexOf(p.n) >= 0);
  }

  /* --- one phone: { names, rounds, tasks, scores[player][round], r, k, on } ; -1 = started --- */
  const party = {
    get() {
      const p = S.get('party', {});
      const ok = p.on && Array.isArray(p.names) && p.names.length >= 2 && p.names.length <= 6 && (p.rounds === 3 || p.rounds === 5) &&
        Array.isArray(p.tasks) && p.tasks.length === p.rounds && p.tasks.every((t) => t && M.get(t.id) && isInt(t.level, 1, 5) && isInt(t.seed, 0, 1048575)) &&
        Array.isArray(p.scores) && p.scores.length === p.names.length && p.scores.every((l) => Array.isArray(l) && l.length === p.rounds && l.every((v) => v === null || isInt(v, -1, 1000))) &&
        isInt(p.r, 0, p.rounds - 1) && isInt(p.k, 0, p.names.length);
      if (!ok) return null;
      p.names = p.names.map((n, i) => cleanName(n) || (i + 1) + '. oyuncu');
      return p;
    },
    save(p) { S.set('party', p); },
    /** Everybody starts a round once before anybody does so twice. */
    player: (p, k) => (p.r + k) % p.names.length,
    rows: (p) => rank(p.names.map((n, i) => ({ n: n, i: i, s: p.scores[i].map((v) => Math.max(0, v || 0)), got: p.scores[i] })))
  };

  /* ==================== 5 small helpers ==================== */

  const gameName = (id) => (M.get(id) || { name: 'Oyun' }).name;
  const gameColor = (id) => (M.get(id) || { color: C.teal }).color;
  const levelText = (t) => { const g = M.get(t.id); return g ? g.levels[t.level - 1] : ''; };
  /** Suffix for a name; a name without any letter or digit stays as it is. */
  const nameEk = (n, k) => (/[a-zçğıöşüâîûéèáàäëñßøåæ0-9]/i.test(n) ? fmt.ek(n, k) : n);
  const num = (v) => fmt.num(v);

  function btn(label, cls, fn, attrs) {
    return el('button', Object.assign({ type: 'button', class: 'btn ' + (cls || ''), onclick: () => { M.audio.tap(); fn(); } }, attrs), label);
  }
  /** Inline pictures for buttons. Constant strings only. */
  const SVG = {
    back: '<path d="M15 4l-8 8 8 8"/>',
    on: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.4a8 8 0 0 1 0 11.2"/>',
    off: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    house: '<path d="M3.5 11.5L12 4l8.5 7.5M6 10.5V20h12v-9.5"/>'
  };
  function svg(name) {
    const s = el('i', { class: 'glyph', 'aria-hidden': 'true' });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + SVG[name] + '</svg>';
    return s;
  }
  function soundButton() {
    const b = el('button', { class: 'round', type: 'button', onclick: () => { M.audio.muted = !M.audio.muted; M.audio.tap(); paint(); M.toast(M.audio.muted ? 'Ses kapalı' : 'Ses açık'); } });
    const paint = () => { b.replaceChildren(svg(M.audio.muted ? 'off' : 'on')); b.setAttribute('aria-label', M.audio.muted ? 'Sesi aç' : 'Sesi kapat'); };
    paint();
    return b;
  }
  /** The page with all games is one folder up. Inside a frame there is no such page. */
  const GAMES = (() => { try { return window.top === window ? '../' : ''; } catch (e) { return ''; } })();
  const stars = (n, size) => el('span', { class: 'stars', 'data-n': n, role: 'img', 'aria-label': n ? '3 yıldızdan ' + n : 'Yıldız yok', style: size ? { '--s': size + 'px' } : null });
  /** Little tea glasses for the tries that are left. */
  const glasses = (left) => el('span', { class: 'glasses', 'data-n': left, role: 'img', 'aria-label': left ? left + ' hakkın var' : 'Hakkın bitti' });

  /** Enter in a text field. Not a <form>: sandboxed frames may swallow the submit event. */
  const onEnter = (fn) => (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !e.isComposing) { e.preventDefault(); fn(); } };

  /* --- dialogs: one at a time, over screens and over results --- */
  let closeDialog = null;
  /** buttons: [{ id, label, check }]; check() returning false keeps the dialog open. Resolves with the id or null. */
  function dialog(o) {
    if (closeDialog) closeDialog(null);
    return new Promise((resolve) => {
      const before = document.activeElement;
      const done = (id) => {
        if (closeDialog !== done) return;
        closeDialog = null;
        veil.remove(); ui.inert = false; frame.inert = false;
        if (before && before.isConnected && before.focus) before.focus({ preventScroll: true });
        resolve(id);
      };
      const press = (b) => { if (!b.check || b.check() !== false) { M.audio.tap(); done(b.id); } };
      const buttons = o.buttons.map((b, i) => el('button', { type: 'button', class: 'btn ' + (i ? 'btn-plain' : 'btn-main'), onclick: () => press(b) }, b.label));
      const veil = el('div', { class: 'veil', onclick: (e) => { if (e.target === veil) done(null); } },
        el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.title, onkeydown: onEnter(() => press(o.buttons[0])) },
          el('h2', {}, o.title), o.text ? el('p', {}, o.text) : null, o.body || null, el('div', { class: 'sheet-buttons' }, buttons)));
      closeDialog = done;
      ui.inert = true; frame.inert = true;
      document.body.append(veil);
      paintAll(veil);
      (o.focus || buttons[0]).focus({ preventScroll: true });
    });
  }

  /** The name of the player, asked only when it is needed for the first time. Resolves with the name or null.
      taken: names of the table in question that belong to others. */
  async function needName(taken, force) {
    if (me() && !force) return me();
    const input = el('input', { type: 'text', maxlength: NAME_MAX, autocomplete: 'given-name', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Mahalledeki adın', value: me() });
    const wrong = el('span', { class: 'error', role: 'alert' });
    const check = () => {
      const n = niceName(input.value);
      const clash = (taken || []).find((t) => sameName(t, n));
      wrong.textContent = !n ? 'Bir ad yaz, lakap da olur.' : clash ? 'Tabloda bir ' + clash + ' daha var. Bir harf ekle.' : '';
      if (wrong.textContent) { input.focus(); return false; }
      return true;
    };
    const r = await dialog({
      title: 'Adın ne?', text: 'Arkadaşların tabloda bu adı görecek.',
      body: el('label', { class: 'field' }, el('span', { class: 'hidden' }, 'Adın'), input, wrong), focus: input,
      buttons: [{ id: 'ok', label: 'Tamam', check: check }, { id: 'no', label: 'Vazgeç' }]
    });
    if (r !== 'ok') return null;
    S.set('name', niceName(input.value));
    return me();
  }

  /* ==================== 6 pictures ==================== */

  /** A canvas that is painted when it is in the page. draw(ctx, width, height, seconds) in CSS pixels.
      o: { cls, live: true (moves), lazy: true (only near the screen) } */
  function pic(draw, o) {
    o = o || {};
    const cv = el('canvas', { 'aria-hidden': 'true', class: o.cls || null });
    cv.paint = function (t) {
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, o.live ? 2 : 2.5);
      if (!w || !h) return;
      const pw = Math.round(w * d), ph = Math.round(h * d);
      if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
      const c = cv.getContext('2d');
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      c.save(); draw(c, w, h, t || 0); c.restore();
    };
    cv.live = !!o.live; cv.lazy = !!o.lazy;
    return cv;
  }
  /** The picture of a game; 100 units fit into the smaller side. */
  const gamePic = (id, o) => pic((c, w, h, t) => {
    const g = M.get(id), k = Math.min(w, h) / 100;
    if (!g) return;
    c.translate(w / 2, h / 2); c.scale(k, k);
    g.icon(c, o && o.live ? t + 0.001 : 0, (o && o.level) || 1);
  }, o);

  let watcher = null;
  if (window.IntersectionObserver) {
    watcher = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { watcher.unobserve(e.target); paintOne(e.target, 0); } }), { rootMargin: '400px' });
  }
  function paintOne(cv, t) {
    try { cv.paint(t); } catch (e) { console.error(e); }
  }
  let live = [], ticking = false, liveStart = 0, livePast = 0;
  function paintAll(root) {
    root.querySelectorAll('canvas').forEach((cv) => {
      if (!cv.paint) return;
      if (cv.lazy && watcher) { watcher.unobserve(cv); watcher.observe(cv); } else paintOne(cv, 0);
      if (cv.live && live.indexOf(cv) < 0) live.push(cv);
    });
    if (live.length && !ticking && !M.calm) { ticking = true; liveStart = 0; requestAnimationFrame(tick); }
  }
  function tick(now) {
    live = live.filter((cv) => cv.isConnected);
    if (!live.length) { ticking = false; return; }
    requestAnimationFrame(tick);
    if (!liveStart) liveStart = now;
    if (now - livePast < 31 || ui.hidden) return;          // 30 pictures a second are enough here
    livePast = now;
    live.forEach((cv) => paintOne(cv, (now - liveStart) / 1000));
  }

  /* --- the players are the cats of the street: no guessing from a name how somebody looks --- */
  const FUR = [C.orange, '#8f8796', '#4a3846', '#f3ebf1', '#8a3f1b', '#e0b23c'];
  const furOf = (name) => FUR[M.hash('kedi' + lower(name)) % FUR.length];
  const partyFur = (i) => FUR[i % FUR.length];

  function catHead(color, mood) {
    return pic((c, w, h) => art.cat(c, w / 2, h * 0.05 + h * 1.42, h * 1.42, { color: color, mood: mood || 'calm' }), { cls: 'cat' });
  }
  /** The sash of the muhtar, in the units of art.cat (height 100, paws at 0,0). */
  function sash(c, x, y, h) {
    const k = h / 100;
    c.save(); c.translate(x, y); c.scale(k, k);
    c.save();
    c.beginPath(); c.moveTo(-29, 0); c.bezierCurveTo(-37, -34, -21, -59, 0, -59); c.bezierCurveTo(21, -59, 37, -34, 29, 0); c.closePath(); c.clip();
    c.beginPath(); c.rect(-40, -46, 80, 50); c.clip();
    art.poly(c, [[-38, -48], [-20, -54], [34, -8], [30, 6], [12, 4]], C.paper);
    art.poly(c, [[-37, -44], [-24, -51], [32, -5], [26, 6], [15, 3]], C.red);
    c.restore();
    art.disc(c, 24, -8, 9, C.yellow); art.disc(c, 24, -8, 5.6, C.red);
    c.restore();
  }
  const CONFETTI = Array.from({ length: 46 }, (_, i) => { const r = M.rng('konfeti' + i); return { x: r(), v: 0.12 + r() * 0.16, p: r(), w: 5 + r() * 5, s: r() * 6, c: [C.yellow, C.paper, C.red, C.sky, C.green][i % 5] }; });
  function confetti(c, w, h, t) {
    if (M.calm) t = 1.7;
    CONFETTI.forEach((b) => {
      const y = ((b.p + t * b.v) % 1) * (h + 30) - 15, x = b.x * w + Math.sin(t * 1.6 + b.s) * 10;
      c.save(); c.translate(x, y); c.rotate(b.s + t * 2); c.fillStyle = b.c;
      c.fillRect(-b.w, -2, b.w * 2, 4 * Math.abs(Math.sin(t * 3 + b.s)) + 1); c.restore();
    });
  }
  /** Up to three cats on blocks. list: [{ color, place }] best first. */
  function podium(list, o) {
    o = o || {};
    return pic((c, w, h, t) => {
      if (o.confetti !== false) confetti(c, w, h, t);
      const n = Math.min(3, list.length), bw = Math.min(w / (n + 0.2), 130), order = n === 1 ? [0] : n === 2 ? [0, 1] : [1, 0, 2], base = h, high = [h * 0.4, h * 0.27, h * 0.17];
      art.oval(c, w / 2, base + 4, n * bw * 0.62, 14, C.shadow);
      order.forEach((i, at) => {
        const p = list[i], x = w / 2 + (at - (n - 1) / 2) * bw, top = base - high[p.place - 1 > 2 ? 2 : p.place - 1], cat = Math.min(bw * 1.05, (h - high[0]) * 0.86) * (p.place === 1 ? 1 : 0.86);
        art.solid(c, (q) => q.rect(x - bw / 2 + 2, top, bw - 4, base - top + 4), p.place === 1 ? C.yellow : C.paper, art.dark(p.place === 1 ? C.yellow : '#e6dbe4', 0.16), -10, 0);
        art.text(c, String(p.place), x - 4, top + (base - top) / 2 + 2, { size: Math.min(46, (base - top) * 0.74), color: C.ink, min: 0 });
        const hop = p.place === 1 && !M.calm ? Math.abs(Math.sin(t * 4)) * 7 : 0;
        art.cat(c, x, top - hop, cat, { color: p.color, t: t, mood: p.place === 1 ? 'happy' : 'calm', look: x < w / 2 - 5 ? 1 : x > w / 2 + 5 ? -1 : 0 });
        if (p.sash) sash(c, x, top - hop, cat);
      });
    }, { cls: 'podium', live: true });
  }

  /* --- the four posters of the start screen, 100 units high --- */
  const POSTER = {
    path(c) {
      c.lineCap = 'round'; c.lineJoin = 'round';
      const road = () => { c.beginPath(); c.moveTo(18, 104); c.bezierCurveTo(60, 92, 96, 88, 84, 68); c.bezierCurveTo(74, 52, 20, 62, 30, 42); c.bezierCurveTo(36, 30, 62, 34, 74, 22); };
      c.strokeStyle = art.dark(C.yellow, 0.72); c.lineWidth = 17; road(); c.stroke();
      c.strokeStyle = C.paper; c.lineWidth = 2.6; c.setLineDash([6, 8]); road(); c.stroke(); c.setLineDash([]);
      house(c, 26, 92, 26, C.teal); house(c, 101, 74, 26, C.pink); house(c, 20, 52, 24, C.red);
      house(c, 82, 32, 30, C.paper);
      c.fillStyle = C.ink; c.fillRect(81, -10, 2.6, 16); art.poly(c, [[83, -10], [104, -4], [83, 2]], C.red);
    },
    cup(c) {
      art.oval(c, 50, 95, 34, 6, C.shadow);
      c.strokeStyle = C.yellow; c.lineWidth = 8; c.beginPath(); c.arc(27, 36, 14, 1.2, 5.1); c.stroke();
      c.strokeStyle = art.dark(C.yellow); c.beginPath(); c.arc(73, 36, 14, -1.9, 2); c.stroke();
      const glass = (q) => { q.moveTo(26, 8); q.bezierCurveTo(30, 30, 40, 38, 36, 52); q.bezierCurveTo(33, 62, 34, 70, 42, 74); q.lineTo(58, 74); q.bezierCurveTo(66, 70, 67, 62, 64, 52); q.bezierCurveTo(60, 38, 70, 30, 74, 8); q.closePath(); };
      art.solid(c, glass, '#bfe9ea', '#8fcfd2', -7, 0);
      c.save(); c.beginPath(); glass(c); c.clip(); c.fillStyle = C.tea; c.fillRect(20, 22, 60, 60); c.fillStyle = art.dark(C.tea); c.fillRect(58, 22, 20, 60); c.fillStyle = C.teaLight; c.fillRect(20, 22, 60, 5); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(33, 10, 4, 24); c.restore();
      art.solid(c, (q) => { art.round(q, 32, 76, 36, 9, 3); }, C.yellow, art.dark(C.yellow), -7, 0);
      art.solid(c, (q) => { art.round(q, 25, 85, 50, 11, 2); }, C.ink, '#170810', -8, 0);
      star(c, 50, 48, 13, C.yellow);
    },
    party(c) {
      art.cat(c, 24, 101, 62, { color: FUR[1], look: 1, mood: 'happy' }); art.cat(c, 80, 101, 62, { color: FUR[0], look: -1 });
      c.save(); c.translate(52, 34); c.rotate(0.16);
      art.solid(c, (q) => { art.round(q, -19, -31, 38, 62, 6); }, C.ink, '#170810', -5, 0);
      c.fillStyle = C.teal; c.fillRect(-15, -24, 28, 45); star(c, -1, -2, 11, C.yellow);
      c.restore();
    },
    duel(c) {
      art.cat(c, 25, 101, 74, { color: FUR[2], look: 1 }); art.cat(c, 79, 101, 74, { color: FUR[4], look: -1, mood: 'shock' });
      art.poly(c, [[56, -2], [38, 30], [50, 30], [42, 56], [68, 22], [55, 22], [66, -2]], C.yellow);
    }
  };
  function star(c, x, y, r, color) {
    c.fillStyle = color; c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * 0.46 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
    c.closePath(); c.fill();
  }
  function house(c, x, y, w, color) {
    const h = w * 0.72;
    art.solid(c, (q) => q.rect(x - w / 2, y - h, w, h), color, art.dark(color), -w * 0.18, 0);
    art.poly(c, [[x - w * 0.62, y - h], [x - w * 0.3, y - h - w * 0.42], [x + w * 0.3, y - h - w * 0.42], [x + w * 0.62, y - h]], C.ink);
    c.fillStyle = C.ink; c.fillRect(x - w * 0.12, y - h * 0.55, w * 0.24, h * 0.55);
  }
  const poster = (kind) => pic((c, w, h) => { const k = h / 100; c.translate(w - 108 * k, 0); c.scale(k, k); POSTER[kind](c); }, { cls: 'poster-pic' });

  /* --- things beside the path --- */
  const ROADSIDE = [
    (c) => { art.solid(c, (q) => { q.arc(50, 38, 27, 0, 7); }, C.green, art.dark(C.green), -9, -3); c.fillStyle = C.brown; c.fillRect(46, 62, 8, 34); art.disc(c, 38, 32, 4, C.red); art.disc(c, 56, 46, 4, C.red); art.disc(c, 58, 26, 4, C.red); },
    (c) => art.cat(c, 48, 96, 70, { color: FUR[1], look: 0.6 }),
    (c) => { art.flat(c, 14, 98, 72, 2, C.orange, 'yol'); },
    (c) => art.person(c, 50, 98, 84, Object.assign({}, art.cast('nermin'), { shirt: C.teal }), { mood: 'happy', look: -0.6, talk: 0.5 }),
    (c) => { c.fillStyle = C.ink; c.fillRect(47, 20, 6, 78); c.fillRect(34, 18, 32, 5); art.disc(c, 36, 28, 8, C.paper); art.disc(c, 64, 28, 8, C.paper); },
    (c) => { art.solid(c, (q) => { art.round(q, 14, 48, 72, 34, 4); }, C.red, art.dark(C.red), -8, 0); art.awning(c, 8, 18, 84, 14, C.yellow, C.paper); c.fillStyle = C.ink; c.fillRect(16, 30, 4, 20); c.fillRect(80, 30, 4, 20); art.simit(c, 34, 44, 13); art.simit(c, 60, 44, 13); art.disc(c, 30, 88, 10, C.ink); art.disc(c, 70, 88, 10, C.ink); art.disc(c, 30, 88, 4, C.steel); art.disc(c, 70, 88, 4, C.steel); },
    (c) => art.person(c, 50, 98, 84, art.cast('naci'), { mood: 'calm', look: 0.7 }),
    (c) => art.cat(c, 48, 96, 66, { color: FUR[0], look: -0.6, mood: 'happy' }),
    (c) => { art.flat(c, 10, 98, 78, 2, C.teal, 'yol2'); },
    (c) => art.person(c, 50, 98, 84, art.cast('efe'), { mood: 'happy', look: -0.6, talk: 0.9 })
  ];
  const roadside = (i) => pic((c, w, h) => { const k = Math.min(w, h) / 100; c.translate(0, h - 100 * k); c.scale(k, k); ROADSIDE[i % ROADSIDE.length](c); }, { cls: 'beside', lazy: true });
  /** Houses left and right of the road, for wide screens. */
  const bank = (i) => pic((c, w, h) => {
    const r = M.rng('kenar' + i), walls = r.shuffle([C.red, C.teal, C.orange, C.paper, C.green]), names = r.shuffle(['Bakkal', 'Berber', 'Manav', 'Terzi', 'Fırın', 'Kasap', 'Lokanta', 'Saatçi']);
    const base = h - 16;
    c.fillStyle = C.shadow; c.fillRect(0, base, w, 9);
    for (let x = 10, k = 0; x < w - 90; k++) {
      const bw = 92 + r.int(0, 3) * 14;
      if (x + bw > w - 6) break;
      if (r.chance(0.8)) { const wall = walls[k % walls.length] === C.paper ? '#f4e7ef' : walls[k % walls.length]; art.flat(c, x, base - 56, bw, r.int(2, Math.max(2, Math.floor((h - 120) / 34))), wall, 'kenar' + i + k); art.shop(c, x, base, bw, names[k % names.length], wall, i * 9 + k); } else { c.save(); c.translate(x, base - 100); ROADSIDE[[0, 1, 4, 5, 7][r.int(0, 4)]](c); c.restore(); }
      x += bw + r.int(6, 26);
    }
  }, { cls: 'bank', lazy: true });
  /** The town hall of an election: a ballot box in a doorway. */
  const townHall = (shut) => pic((c, w, h) => {
    const k = Math.min(w / 150, h / 84);
    c.translate((w - 150 * k) / 2, 0); c.scale(k, k);
    const a = shut ? '#f1e9f0' : C.paper, b = shut ? '#a392a0' : C.red;
    c.fillStyle = shut ? '#a392a0' : C.ink; c.fillRect(0, 78, 150, 6);
    [14, 44, 98, 128].forEach((x) => art.solid(c, (q) => q.rect(x - 5, 26, 14, 52), a, art.dark(a, 0.16), -4, 0));
    art.solid(c, (q) => q.rect(58, 44, 34, 34), shut ? '#a392a0' : C.ink, shut ? '#8d7a89' : '#170810', -8, 0);
    c.fillStyle = a; c.fillRect(66, 50, 18, 3.4);
    if (!shut) { c.save(); c.translate(75, 38); c.rotate(-0.12); c.fillStyle = C.paper; c.fillRect(-9, -9, 18, 20); c.strokeStyle = C.red; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 5, 0, 7); c.stroke(); c.restore(); c.fillStyle = C.ink; c.fillRect(58, 48, 34, 12); c.fillStyle = C.paper; c.fillRect(66, 50, 18, 3); }
  }, { cls: 'hall', lazy: true });

  /* --- the picture behind the start screen --- */
  const CHAT = ['Bu sene ben varım', 'Çaylar benden', 'Oyum en iyi oynayana', 'Simidi yuvarlak olan kazansın', 'Kornaya erken basma', 'Mühür bende dursun'];
  let stand = null;                                        // where the neighbours stand: { x0, x1, y } in px
  function homeScene(c, t, v) {
    const y = stand ? (stand.y - v.oy) / v.scale : v.y1 - 40, x0 = stand ? (stand.x0 - v.ox) / v.scale : v.x0, x1 = stand ? (stand.x1 - v.ox) / v.scale : v.x1;
    const room = stand ? (stand.y - stand.top) / v.scale : 150, h = clamp(room * 0.86, 70, 190), w = x1 - x0;
    art.street(c, v, t, { base: Math.min(v.y1 - 14, y + 6) });
    const n = w / (h * 0.72) >= 5 ? 5 : 3, mid = (n - 1) / 2, gap = w / n, turn = Math.floor(t / 3.4), who = ['hasan', 'leyla', 'nermin', 'efe', 'riza', 'sevgi', 'naci'];
    const speaker = [mid - 1, mid + 1][turn % 2], phase = t / 3.4 - turn;
    for (let i = 0; i < n; i++) {
      if (i === mid) continue;
      const talk = i === speaker && phase < 0.5 ? Math.abs(Math.sin(t * 13)) : 0;
      art.person(c, x0 + gap * (i + 0.5), y + 2, h * (Math.abs(i - mid) === 1 ? 0.92 : 0.84), art.cast(who[(i + 6 - mid) % 7]), { mood: 'happy', look: i < mid ? 1 : -1, talk: talk });
    }
    // Nobody knows yet who it is: a dark figure with the sash of the muhtar.
    const cx = (x0 + x1) / 2, k = h * 1.08 / 100, dark = '#3b2032';
    art.person(c, cx, y + 2, h * 1.08, { shirt: C.ink, skin: dark, hair: C.ink, cap: C.ink }, {});
    c.save(); c.translate(cx, y + 2); c.scale(k, k);
    art.solid(c, (q) => { q.moveTo(-21, -70); q.bezierCurveTo(-21, -86, 21, -86, 21, -72); q.lineTo(20, -56); q.bezierCurveTo(18, -36, -18, -36, -20, -56); q.closePath(); }, dark, C.ink, -7, 0);
    c.save(); c.beginPath(); c.moveTo(-44, 1); c.bezierCurveTo(-44, -22, -34, -29, -14, -34); c.lineTo(14, -34); c.bezierCurveTo(34, -29, 44, -22, 44, 1); c.closePath(); c.clip();
    art.poly(c, [[-40, -36], [-20, -40], [30, 4], [6, 4]], C.paper); art.poly(c, [[-36, -36], [-24, -39], [25, 4], [11, 4]], C.red); c.restore();
    art.text(c, '?', 0, -58, { size: 40, color: C.yellow, min: 0 });
    c.restore();
    if (room > 100 && phase < 0.72) art.bubble(c, CHAT[turn % CHAT.length], x0 + gap * (speaker + 0.5), y - h - 16, { size: 17, width: 130, tail: [x0 + gap * (speaker + 0.5), y - h * 0.88], pop: M.part(phase, 0, 0.06) });
  }

  /* ==================== 7 screens, back and history ==================== */

  /** Name of the visible screen, how to leave it, and the day it was painted for. */
  let now = { name: '', arg: undefined, up: null, day: -1 };
  let pending = null;                                      // a link that arrived during a game
  const SCREENS = {};

  /** Shows a screen. SCREENS[name](arg) returns { node, ground, title, up, scene, after }. */
  function show(name, arg, keepScroll) {
    if (pending && name !== 'bad') { const p = pending; pending = null; if (openCode(p)) return; }
    if (closeDialog) closeDialog(null);
    const s = SCREENS[name](arg), y = window.scrollY, first = !now.name;
    now = { name: name, arg: arg, up: s.up || (() => show('home')), day: today() };
    stand = null;
    M.theme(s.ground);
    M.scene(s.scene || null, { fps: 24 });
    ui.replaceChildren(s.node);
    ui.dataset.screen = name;
    window.scrollTo(0, keepScroll ? y : 0);
    paintAll(ui);
    if (s.after) s.after();
    document.title = (s.title ? s.title + ' - ' : '') + 'Muhtar kim?';
    guard(name !== 'home');
    // For screen readers and the keyboard. Not on arrival: nobody has touched the page yet.
    if (!first) ui.querySelector('h1').focus({ preventScroll: true });
  }
  const refresh = () => show(now.name, now.arg, true);

  /** A page with a bar on top: back, title, something, sound. */
  function screen(title, body, o) {
    o = o || {};
    return el('div', { class: 'screen ' + (o.cls || '') },
      el('header', { class: 'bar' },
        el('button', { class: 'round', type: 'button', 'aria-label': 'Geri', onclick: () => { M.audio.tap(); goBack(); } }, svg('back')),
        el('h1', { class: 'bar-title', tabindex: '-1' }, title), o.extra || null, soundButton()),
      body);
  }

  /** One level up. Used by the back button, Escape and the back gesture. */
  function goBack() {
    if (closeDialog) { closeDialog(null); return; }
    const g = M.current();
    if (!g) { if (now.up) now.up(); return; }
    if (g.phase === 'result') {
      if (!playing.mid) { M.stop(); return; }
      dialog({ title: 'Bırakıyor musun?', text: playing.kept ? 'Oynamadığın oyunlar sıfır sayılır.' : 'Üç oyunluk tur yarım kalır, topladığın puan yanar.', buttons: [{ id: 'stay', label: 'Devam et' }, { id: 'go', label: 'Bırak, yansın' }] }).then((r) => { if (r === 'go') { playing.broken = true; M.stop(); } });
    } else if (g.phase === 'intro') {
      if (playing.mid && playing.begun) playing.pauseFirst = true; else M.stop();                          // nothing has started: nothing is lost
    } else if (g.paused) M.toast(playing.counts ? 'Bırakırsan hakkın yanar. Düğmeye bas.' : 'Çıkmak için düğmeye bas.');
    else if (g.phase === 'run') window.dispatchEvent(new Event('blur'));                  // the core pauses and asks
  }

  /* The browser's own back. Away from the start screen there is one entry of ours in the history;
     when it is used up we show the screen above and step forward again. */
  let armed = false, skip = 0;
  try { armed = !!(history.state && history.state.muhtar); } catch (e) { /* no history */ }      // the page was reloaded away from the start screen
  function guard(on) {
    try {
      if (on && !armed) { history.pushState({ muhtar: 1 }, ''); armed = true; } else if (!on && armed) { armed = false; skip++; history.back(); }
    } catch (e) { /* no history in this frame: the buttons on the page still work */ }
  }
  const hashNow = () => { try { return location.hash.slice(1); } catch (e) { return ''; } };
  window.addEventListener('popstate', (e) => {
    if (hashNow() && hashNow() !== usedHash) return;       // a new link, see hashchange
    if (e.state && e.state.muhtar) { armed = true; if (now.name === 'home' && !M.current()) guard(false); return; }
    if (skip > 0) { skip--; return; }
    if (!armed) return;
    armed = false;
    if (closeDialog || M.current() || now.name !== 'home') {
      goBack();
      if (M.current() || now.name !== 'home') { armed = true; try { history.go(1); } catch (err) { armed = false; } }
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape') return;
    if (closeDialog) { e.stopImmediatePropagation(); closeDialog(null); return; }
    const g = M.current();
    if (!g || g.phase === 'result' || g.phase === 'intro') { e.stopImmediatePropagation(); if (g || now.name !== 'home') goBack(); }
  }, true);
  window.addEventListener('beforeunload', (e) => {
    const g = M.current();
    if (g && (playing.counts && !g.over && (g.phase === 'run' || g.phase === 'count') || playing.mid && (playing.begun || g.phase === 'result'))) { e.preventDefault(); e.returnValue = ''; }
  });

  /* A new day begins while the page is open. */
  function checkDay() {
    if (document.hidden || M.current() || closeDialog || now.day === today()) return;
    if (now.name === 'cup') { show('cup'); M.toast('Gün döndü, yeni kupa geldi.'); } else if (now.name === 'home') refresh();
  }
  window.setInterval(checkDay, 5000);
  document.addEventListener('visibilitychange', checkDay);

  /* --- links --- */
  let usedHash = null;
  function readHash() {
    const h = hashNow();
    if (!h || h === usedHash) return false;
    if (!/^(%23|#)*m\d/i.test(h)) return false;            // not one of ours
    usedHash = h;
    try {                                                  // the address becomes clean again, so that a reload starts at the start screen
      history.replaceState(history.state, '', location.pathname + location.search);
      usedHash = null;
    } catch (e) {
      try { history.replaceState(history.state, '', '#'); usedHash = null; } catch (err) { /* it stays there and is ignored */ }
    }
    return h;
  }
  window.addEventListener('hashchange', () => {
    const h = readHash();
    if (!h) return;
    armed = !!(history.state && history.state.muhtar);     // the link made a new entry in the history
    const g = M.current();
    if (g && (playing.mid && (playing.begun || g.phase !== 'intro') || g.phase !== 'intro' && g.phase !== 'result')) {
      pending = h;
      if (g.phase === 'run') window.dispatchEvent(new Event('blur'));
      M.toast('Yeni bir meydan okuma geldi. Oyun bitince açılacak.');
      return;
    }
    if (g) { playing.broken = true; M.stop(); }
    openCode(h);
  });

  /** Opens a code from a link or from the paste field. Returns false when there is none in it. */
  function openCode(text) {
    const r = decode(text);
    if (r.error) { show('bad', r.error); return true; }
    const o = r.data;
    if (o.kind === 'cup') {
      const day = today();
      if (o.day > day + 1) { show('bad', 'future'); return true; }
      cup.change(o.day, (d) => { d.f = mergeRows(d.f, o.rows, cup.best(d), true); });
      if (o.day === day) show('cup', { from: o.rows[0].n }); else show('oldcup', { day: o.day, from: o.rows[0].n });
      return true;
    }
    if (o.tasks.some((t) => !M.get(t.id))) { show('bad', 'newer'); return true; }
    const d = duels.open(o);
    d.rows = mergeRows(d.rows, o.rows, d.mine.s, false);
    if (!(me() && sameName(o.rows[0].n, me()) && !d.rows.length)) d.from = o.rows[0].n;
    duels.save(d);
    show('duel', d.k);
    return true;
  }

  /* ==================== 8 playing ==================== */

  /** counts: a try is used up; mid: the game is part of a row of three, begun: not its first; broken: that row was given up. */
  let playing = {};

  /** One game. hooks: start() when the try begins to count, result(r) returning what the ballot shows besides.
      Resolves with { done, score, action, error }. Everything that must be kept is saved inside the
      hooks, never afterwards: the page may be gone by then. */
  function play(task, label, hooks) {
    if (!M.get(task.id)) { M.toast('Bu oyun yüklenemedi. Sayfayı yenile.'); return Promise.resolve({ done: false, error: true, score: 0, action: null }); }
    const p = playing = { counts: !!hooks.counts, mid: !!hooks.mid, begun: !!hooks.begun, kept: !!hooks.kept, broken: false, pauseFirst: false };
    let last = null, started = false;
    return M.play({
      id: task.id, level: task.level, seed: task.seed, label: label, handover: !!hooks.handover,
      goals: hooks.goals, dare: hooks.dare, restart: hooks.restart, leave: hooks.leave,
      games: hooks.counts || hooks.mid ? '' : GAMES,        // where leaving costs a try, only the button that says so leads out
      onStart() { started = true; if (hooks.start) hooks.start(); if (p.pauseFirst) window.setTimeout(() => window.dispatchEvent(new Event('blur')), 0); },
      onResult(r) { last = r; const show = hooks.result(r); try { noteBest(r); } catch (e) { console.error(e); } return show; }      // the try first, the statistics after it
    }).then((r) => {
      playing = {};
      if (closeDialog) closeDialog(null);
      if (r.error && !last && started && hooks.undo) hooks.undo();
      if (r.error) M.toast('Bir aksilik oldu, bu el sayılmadı.');
      if (pending) { const h = pending; pending = null; if (!p.broken || !last) { openCode(h); return new Promise(() => {}); } }
      return { done: !!last && !p.broken, score: last ? last.score : 0, action: r.quit && r.action !== 'again' ? null : r.action, error: !!r.error, started: started };
    }).catch((e) => { console.error(e); return { done: false, error: true, score: 0, action: null }; });
  }

  /** Flags on the bar of points for the best results of others: list [{ n, v }]. mine: what I have already,
      whoever is below that needs no flag. dare: one line for the banner. */
  function rivals(list, mine) {
    const all = list.filter((p) => p.v > 0 && p.v >= mine).sort((a, b) => a.v - b.v), some = all.length > 4 ? all.slice(0, 3).concat(all[all.length - 1]) : all, next = all[0];
    const goals = some.map((p) => ({ points: p.v, name: p.n, beat: true, done: nameEk(p.n, 'i') + ' geçtin!' }));
    if (mine > 0) goals.push({ points: mine, name: 'En iyin', beat: true, done: 'Kendini geçtin!' });
    return { goals: goals, dare: next ? nameEk(next.n, 'in') + ' puanı ' + num(next.v) : mine > 0 ? 'En iyin ' + num(mine) + ' puan' : null };
  }
  const starGoals = (list, less) => list.map((s, i) => ({ points: s - (less || 0), star: true, name: i ? (i + 1) + '. yıldız' : 'Hedef', done: ['Hedef tamam!', 'İki yıldız!', 'Üç yıldız!'][i] }));

  /** Three games in a row with one sum. hooks: start(), undo(), finished([points]) at the last ballot, and optionally
      soFar([points]) after every game, goals(i, [points]) the flags of the game i. Resolves with the points or null. */
  async function playThree(tasks, name, hooks) {
    const got = [];
    for (let i = 0; i < tasks.length; i++) {
      const last = i === tasks.length - 1;
      const r = await play(tasks[i], name + ' ' + (i + 1) + '/' + tasks.length, {
        counts: true, mid: true, begun: i > 0, kept: !!hooks.soFar, goals: hooks.goals && hooks.goals(i, got), leave: 'Bırak, tur yansın',
        start: i ? null : hooks.start, undo: i ? null : hooks.undo,
        result(x) {
          got.push(x.score);
          if (hooks.soFar) hooks.soFar(got.concat(0, 0).slice(0, tasks.length));      // whoever is thrown out now keeps what he has
          if (last) { playing.mid = false; hooks.finished(got); }
          return { note: 'Toplam ' + num(sum(got)) + ' puan', buttons: [{ id: 'next', label: last ? 'Sandığı aç' : 'Sıradaki: ' + gameName(tasks[i + 1].id) }] };
        }
      });
      if (!r.done) return null;
    }
    return got;
  }

  /* --- path --- */
  async function playLevel(n) {
    for (;;) {
      if (!LEVELS[n - 1] || !path.open(n)) break;
      const l = LEVELS[n - 1], used = () => { const r = path.of(n); r.n++; path.save(n, r); }, back = () => { const r = path.of(n); r.n = Math.max(0, r.n - 1); path.save(n, r); };
      let before = null;
      const keep = (list) => {
        const r = path.of(n), total = sum(list), st = path.stars(n, total);
        before = { s: r.s, st: r.st, title: path.title() };
        if (total > r.s) { r.s = total; r.p = list; }
        r.st = Math.max(r.st, st);
        path.save(n, r);
        return st;
      };
      if (l.vote) {
        const got = await playThree(levelTasks(n), n + '. seviye,', { start: used, undo: back, finished: keep, goals: (i, got) => (i === 2 ? starGoals(l.stars, sum(got)) : null) });
        if (!got) break;
        show('votes', { n: n, got: got, before: before });
        return;
      }
      const r = await play(levelTasks(n)[0], n + '. seviye, hedef ' + l.stars[0], {
        start: used, undo: back, goals: starGoals(l.stars), restart: true, leave: 'Sokağa dön',
        result(x) {
          const st = keep([x.score]), passed = path.of(n).st > 0, more = LEVELS[n];
          const go = more ? { id: 'next', label: more.vote ? 'Seçime gir' : 'Sonraki seviye' } : { id: 'path', label: 'Sokağa dön' }, again = { id: 'again', label: 'Bir daha' }, duel = { id: 'duel', label: 'Meydan oku' }, home = { id: 'path', label: 'Sokak' };
          return {
            badge: stars(st, 38),
            note: st === 0 ? (passed ? 'Bu sefer yıldız yok, eskisi duruyor.' : 'Geçmek için ' + num(l.stars[0] - x.score) + ' puan daha lazım.') : st < 3 ? (st + 1) + '. yıldız ' + l.stars[st] + ' puanda.' : before.s && x.score > before.s ? 'Yeni en iyin. Üç yıldız tamam.' : 'Üç yıldız tamam.',
            buttons: st ? [go, again, duel, home] : passed ? [again, go, duel, home] : [{ id: 'again', label: 'Bir daha dene' }, duel, home]
          };
        }
      });
      if (r.action === 'next') { n++; continue; }
      if (r.action === 'again') continue;
      if (r.action === 'duel') { shareLevel(n); return; }
      break;
    }
    show('path', { at: Math.min(n, LEVELS.length) });
  }

  /** My best result of a level becomes a challenge. */
  function levelDuel(n) {
    const rec = path.of(n), t = levelTasks(n), d = duels.open({ tasks: t.map((x) => ({ id: x.id, level: x.level })), seed: LEVELS[n - 1].seed });
    if (sum(rec.p) >= sum(d.mine.s)) d.mine.s = rec.p;
    d.mine.n = clamp(Math.max(d.mine.n, rec.n), 1, 4);
    duels.save(d);
    return d;
  }
  async function shareLevel(n) {
    const d = levelDuel(n), up = () => show('path', { at: n });
    if (now.name !== 'path') show('path', { at: n });
    if (await needName(d.rows.map((p) => p.n))) show('share', { duel: d.k, up: up }); else up();
  }

  /* --- cup --- */
  async function playCup(i) {
    const day = today();
    for (;;) {
      if (today() !== day) { show('cup'); M.toast('Gün döndü, yeni kupa geldi.'); return; }
      const tasks = cupTasks(day), d0 = cup.of(day), nth = d0.t[i].length + 1;
      if (nth > TRIES) { show('cup'); return; }
      const before = cup.best(d0)[i], against = rivals(d0.f.map((p) => ({ n: p.n, v: p.s[i] })), before);
      const r = await play(Object.assign({}, tasks[i], { seed: trySeed(tasks[i].seed, nth) }), 'Günün kupası, ' + nth + '. hak', {
        counts: true, goals: against.goals, dare: against.dare,
        start() { cup.change(day, (d) => { d.t[i].push(-1); }); chain.mark(day); },
        undo() { cup.change(day, (d) => { d.t[i].pop(); }); },
        result(x) {
          const d = cup.change(day, (c) => { const at = c.t[i].lastIndexOf(-1); if (at >= 0) c.t[i][at] = x.score; }), left = TRIES - d.t[i].length;
          const more = [0, 1, 2].find((k) => !d.t[k].length), fresh = more !== undefined || left ? more : [0, 1, 2].find((k) => d.t[k].length < TRIES), over = today() !== day, up = x.score > before && nth > 1;
          const next = fresh === undefined ? null : { id: 'next' + fresh, label: 'Sıradaki: ' + gameName(tasks[fresh].id) }, again = left ? { id: 'again', label: 'Bir daha, ' + left + ' hak' } : null, all = { id: 'cup', label: over ? 'Bugünün kupası' : 'Kupaya dön' };
          return {
            badge: up ? 'Yeni en iyin' : null,
            note: over ? 'Gece yarısı geçti, bu puan dünkü kupaya yazıldı.' : !up && nth > 1 ? 'En iyin ' + num(before) + ' puan, o sayılıyor.' : 'Kupa toplamın ' + num(sum(cup.best(d))) + ' puan.',
            buttons: over ? [all] : [next, again, all].filter(Boolean)
          };
        }
      });
      if (r.action === 'again') continue;
      if (r.action && r.action.indexOf('next') === 0) { i = Number(r.action.slice(4)); continue; }
      show('cup');
      return;
    }
  }
  async function shareCup() {
    const day = today();
    if (await needName(cup.of(day).f.map((p) => p.n))) show('share', { day: day, up: () => show('cup') });
  }

  /* --- challenges --- */
  async function playDuel(k) {
    for (;;) {
      const d = duels.of(k);
      if (!d || !duels.left(d)) break;
      const nth = d.mine.n + 1, seed = trySeed(d.seed, nth), used = () => duels.change(k, (x) => { if (!x.mine.n) x.mine.p = duels.practice(x); x.mine.n++; x.at = Date.now(); }), undo = () => duels.change(k, (x) => { x.mine.n = Math.max(0, x.mine.n - 1); });
      const keep = (list) => duels.change(k, (x) => { if (sum(list) > sum(x.mine.s)) x.mine.s = list; });
      const label = d.from ? nameEk(d.from, 'e') + ' karşı' + (d.from.length > 8 ? '' : ', ' + nth + '. hak') : 'Meydan okuma, ' + nth + '. hak';
      if (d.kind === 'three') {
        const got = await playThree(d.tasks.map((t, i) => ({ id: t.id, level: t.level, seed: threeSeed(seed, i) })), d.from ? nameEk(d.from, 'e') + ' karşı' : 'Meydan okuma',
          { start: used, undo: undo, soFar: keep, finished: keep, goals: (i) => rivals(d.rows.map((p) => ({ n: p.n, v: p.s[i] })), 0).goals });
        if (got) M.audio.win();
        break;
      }
      const against = rivals(d.rows.map((p) => ({ n: p.n, v: sum(p.s) })), sum(d.mine.s));
      const r = await play({ id: d.tasks[0].id, level: d.tasks[0].level, seed: seed }, label, {
        counts: true, goals: against.goals, dare: against.dare, start: used, undo: undo,
        result(x) {
          const n = keep([x.score]), left = duels.left(n), talk = duelTalk(n), behind = n.rows.some((p) => sum(p.s) >= sum(n.mine.s));
          const again = left ? { id: 'again', label: 'Bir daha, ' + left + ' hak' } : null, send = { id: 'share', label: d.from ? 'Karşılık ver' : 'Meydan oku' }, table = { id: 'table', label: 'Tablo' };
          return { note: talk, buttons: (behind && again ? [again, send, table] : [send, again, table]).filter(Boolean) };
        }
      });
      if (r.action === 'again') continue;
      if (r.action === 'share') { show('duel', k); shareDuel(k); return; }
      break;
    }
    show('duel', k);
  }
  async function shareDuel(k) {
    const d = duels.of(k);
    if (d && await needName(d.rows.map((p) => p.n))) show('share', { duel: k, up: () => show('duel', k) });
  }
  /** One sentence about the state of a challenge. */
  function duelTalk(d) {
    const mine = sum(d.mine.s), others = rank(d.rows), top = others[0], from = others.find((p) => d.from && sameName(p.n, d.from)) || top;
    if (!top) return d.mine.n ? 'Sen ' + num(mine) + ' puan yaptın. Şimdi sıra arkadaşlarında.' : 'Önce sen oyna, sonra gönder.';
    if (!d.mine.n) return from.n + ' ' + num(from.sum) + ' puan yaptı. Geçebilir misin?';
    if (mine > top.sum) return others.length === 1 ? nameEk(top.n, 'i') + ' ' + num(mine - top.sum) + ' puanla geçtin.' : 'Hepsini geçtin. En yakını ' + top.n + '.';
    if (mine === top.sum) return top.n + ' ile berabere. Bu böyle kalmaz.';
    if (from !== top && mine > from.sum) return nameEk(from.n, 'i') + ' geçtin, ' + top.n + ' hâlâ önde.';
    return top.n + ' ' + num(top.sum - mine) + ' puan önde.' + (duels.left(d) ? ' Hakkın duruyor.' : ' Rövanş iste.');
  }

  /* --- one phone --- */
  function newParty(names, rounds) {
    // Games that were not played for the longest time come first, so evenings do not repeat themselves.
    const past = S.get('partyPast', []).filter((id) => GAME_IDS.indexOf(id) >= 0), r = M.rng(Math.random());
    const ids = r.shuffle(GAME_IDS.filter((id) => M.get(id))).sort((a, b) => past.lastIndexOf(a) - past.lastIndexOf(b)).slice(0, rounds);
    S.set('partyPast', past.concat(ids).slice(-16));
    const p = {
      on: true, names: names, rounds: rounds, r: 0, k: 0, scores: names.map(() => Array(rounds).fill(null)),
      tasks: ids.map((id, i) => ({ id: id, level: PARTY_LEVELS[rounds][i], seed: Math.floor(Math.random() * 1048576) }))
    };
    party.save(p);
    return p;
  }
  function partyNext() {
    const p = party.get();
    if (!p) { show('party'); return; }
    if (p.k < p.names.length && p.scores[party.player(p, p.k)][p.r] !== null) {      // the page was closed in the middle of this turn
      const i = party.player(p, p.k);
      p.scores[i][p.r] = Math.max(0, p.scores[i][p.r]); p.k++; party.save(p);
      partyNext(); return;
    }
    show(p.k < p.names.length ? 'turn' : p.r === p.rounds - 1 ? 'podium' : 'round');
  }
  /** round, k: the turn that the button on the screen was made for. */
  async function playTurn(round, k) {
    const p = party.get();
    if (!p || p.r !== round || p.k !== k) { partyNext(); return; }                         // played on in another tab
    const i = party.player(p, p.k), name = p.names[i], against = rivals(p.names.map((n, j) => ({ n: n, v: p.scores[j][p.r] || 0 })).filter((o) => o.n !== name), 0);
    // The same game and difficulty for all, but everybody gets a draw of his own: the others have been looking on.
    const task = Object.assign({}, p.tasks[p.r], { seed: (p.tasks[p.r].seed + i * 7919) % 1048576 });
    const set = (v, step) => { const q = party.get(); if (q) { q.scores[i][q.r] = v; if (step) q.k++; party.save(q); } };
    const r = await play(task, name + ', ' + (p.r + 1) + '. tur', {
      counts: true, handover: true, goals: against.goals, dare: against.dare, start: () => set(-1, false), undo: () => set(null, false),
      result(x) {
        set(x.score, true);
        const others = p.names.map((n, j) => ({ n: n, v: p.scores[j][p.r] })).filter((o) => o.v !== null && o.n !== name).sort((a, b) => b.v - a.v), top = others[0];
        const last = p.k === p.names.length - 1;
        return {
          note: !top ? 'Turun ilk puanı. Bakalım kim geçecek.' : x.score > top.v ? 'Turun birincisi şimdilik ' + name + '.' : x.score === top.v ? top.n + ' ile başa baş.' : top.n + ' ' + num(top.v - x.score) + ' puan önde.',
          buttons: [{ id: 'next', label: last ? 'Puan durumu' : 'Sıradaki oyuncu' }]
        };
      }
    });
    if (!r.done && !r.error && r.started) set(0, true);                                   // gave up: no points, no second go
    partyNext();
  }

  /* ==================== 9 the screens ==================== */

  /** The table of names and points. o.sub(row) small line, o.fur(row) colour of the cat. */
  function table(rows, o) {
    o = o || {};
    return el('ol', { class: 'players' }, rows.map((p) => el('li', { class: p.me ? 'me' : null },
      el('b', {}, el('span', { class: 'hidden' }, 'Sıra '), String(p.place)),
      catHead(o.fur ? o.fur(p) : furOf(p.n), p.place === 1 ? 'happy' : 'calm'),
      el('span', {}, p.n, p.me && me() ? el('span', { class: 'hidden' }, ' (sen)') : null, o.sub ? el('small', {}, o.sub(p)) : null),
      el('em', {}, num(p.sum)))));
  }
  const TRY_TEXT = ['', 'ilk denemede', '2 denemede', '3 denemede', 'çok denemede'];

  /* --- start --- */
  SCREENS.home = function () {
    const n = path.next(), d = cup.of(today()), left = cup.left(d), running = party.get(), days = chain.get().n;
    const item = (kind, title, text, fn, wide) => el('button', { class: 'poster poster-' + kind + (wide ? ' wide' : ''), type: 'button', onclick: () => { M.audio.tap(); fn(); } },
      poster(kind), el('span', {}, el('strong', {}, title), el('small', {}, text)));
    const hero = el('div', { class: 'hero' });
    const node = el('div', { class: 'home' },
      el('div', { class: 'home-top' }, el('h1', { class: 'sign', tabindex: '-1' }, 'Muhtar kim?', el('small', {}, 'En iyi olan muhtar olur')), hero),
      el('nav', { class: 'home-menu', 'aria-label': 'Oyun çeşitleri' },
        item('path', 'Muhtarlık yolu', n === 1 && !path.of(1).n ? 'Buradan başla' : n ? n + '. seviye, ' + levelName(n) : '40 seviyenin hepsi tamam', () => { show('path'); if (n === 1 && !path.of(1).n) playLevel(1); }, true),    // a newcomer is one tap away from the first game
        item('cup', 'Günün kupası', !cup.played(d) ? (days ? days + ' günlük zinciri kırma' : '3 oyun, herkese aynı') : left ? num(sum(cup.best(d))) + ' puan, ' + left + ' hakkın var' : 'Bugün ' + num(sum(cup.best(d))) + ' puan', () => show('cup'), true),
        item('party', 'Aynı telefonda', running ? 'Yarım kalan oyun var' : '2 ile 6 kişi', () => show('party')),
        item('duel', 'Meydan oku', (shareBase() ? 'Link' : 'Kod') + ' at, kapışın', () => show('duels')),
        S.lasting ? null : el('p', { class: 'home-note' }, 'Bu pencerede kayıt tutulmuyor. Sayfa kapanınca her şey sıfırlanır.'),
        el('div', { class: 'home-foot' }, btn('Karnem', 'btn-small', () => show('card')), GAMES ? el('a', { class: 'btn btn-small all-games', href: GAMES }, svg('house'), 'Bütün oyunlar') : null, soundButton())));
    return {
      node: node, ground: C.sky, up: null, scene: homeScene,
      after() {
        const place = () => { const r = hero.getBoundingClientRect(); if (r.width) stand = { x0: r.left, x1: r.right, y: r.bottom, top: r.top }; };
        place();
        node.place = place;
      }
    };
  };

  /* --- path --- */
  const STEP = 112;                                        // height of one level in px, see .street li
  const bend = (i) => Math.sin(i * 0.82) * 27;             // sideways, in per cent of the column
  SCREENS.path = function (arg) {
    const next = path.next(), at = (arg && arg.at) || next || LEVELS.length, total = path.total();
    const items = LEVELS.map((l, i) => {
      const n = i + 1, rec = path.of(n), open = path.open(n), tasks = levelTasks(n), first = n % 10 === 1, x = l.vote ? 0 : bend(i);
      const face = l.vote ? townHall(!open) : open ? gamePic(l.game, { lazy: true, level: l.level }) : null;
      const label = n + '. seviye, ' + (l.vote ? 'seçim: ' + tasks.map((t) => gameName(t.id)).join(', ') : gameName(l.game)) + (open ? rec.st ? ', ' + rec.st + ' yıldız' : ', sıradaki' : ', kapalı');
      return el('li', { class: (l.vote ? 'vote ' : '') + (n === next ? 'now ' : '') + (open ? '' : 'shut'), id: 'seviye' + n, style: { '--x': x, '--c': l.vote ? C.paper : gameColor(l.game) } },
        first ? el('span', { class: 'street-name', style: { '--side': bend(i) > 0 ? -1 : 1 }, 'aria-hidden': 'true' }, STREETS[i / 10].name) : l.vote ? null : el('span', { class: 'side', style: { '--side': bend(i) > 0 ? -1 : 1 } }, roadside(i)),
        el('button', { type: 'button', disabled: !open, 'aria-label': label, onclick: () => { M.audio.tap(); if (n === next) playLevel(n); else levelSheet(n); } },
          face, el('b', {}, String(n)), open && (rec.st || n !== next) ? stars(rec.st, 20) : null));
    });
    // The road, from the bottom to the top. x in per cent, y in px.
    const y = (i) => (LEVELS.length - i) * STEP - STEP / 2, X = (i) => 50 + (LEVELS[i].vote ? 0 : bend(i));
    let road = 'M' + X(0) + ' ' + (y(0) + STEP);
    LEVELS.forEach((l, i) => { const px = i ? X(i - 1) : X(0), py = y(i) + STEP; road += ' C' + px + ' ' + (py - STEP * 0.5) + ' ' + X(i) + ' ' + (y(i) + STEP * 0.5) + ' ' + X(i) + ' ' + y(i); });
    const map = el('i', { class: 'road', 'aria-hidden': 'true' });
    map.innerHTML = '<svg viewBox="0 0 100 ' + LEVELS.length * STEP + '" preserveAspectRatio="none" fill="none"><path class="road-shade" d="' + road + '"/><path class="road-body" d="' + road + '"/><path class="road-line" d="' + road + '"/></svg>';
    const bands = el('div', { class: 'bands', 'aria-hidden': 'true' }, STREETS.map((s) => el('i', { style: { background: s.color } })));
    const node = screen('Muhtarlık yolu', el('main', { class: 'street-page' }, bands,
      [0, 1].map((side) => el('div', { class: 'banks', 'aria-hidden': 'true', style: { '--side': side } }, Array.from({ length: 12 }, (x, i) => bank(i * 2 + side)))),
      el('div', { class: 'street-column' }, map, el('ol', { class: 'street' }, items))),
    { cls: 'path-screen', extra: el('span', { class: 'chip chip-yellow total', role: 'img', 'aria-label': total + ' yıldız, en çok 120' }, stars(3, 17), String(total)) });
    node.append(el('div', { class: 'dock' }, next
      ? btn([el('span', {}, 'Oyna: ' + next + '. ' + levelName(next))], 'btn-main', () => playLevel(next))
      : el('p', {}, 'Bütün sokaklar senin, muhtarım.')));
    return {
      node: node, ground: C.sky, title: 'Muhtarlık yolu',
      after() {
        const li = document.getElementById('seviye' + at), r = li.getBoundingClientRect();
        window.scrollTo(0, Math.max(0, r.top + window.scrollY - window.innerHeight * 0.5 + r.height / 2));
      }
    };
  };
  /** A level that was already played, or a star to win back. */
  async function levelSheet(n) {
    const l = LEVELS[n - 1], rec = path.of(n), tasks = levelTasks(n);
    const body = el('div', { class: 'level-sheet' },
      el('div', { class: 'level-pics' }, tasks.map((t) => el('span', { style: { '--c': gameColor(t.id) } }, gamePic(t.id, { level: t.level })))),
      el('p', {}, l.vote ? tasks.map((t) => gameName(t.id)).join(', ') + '. Üçü üst üste, tek toplam.' : gameName(l.game) + ': ' + levelText(tasks[0])),
      el('ol', { class: 'goals' }, l.stars.map((s, i) => el('li', { class: rec.s >= s ? 'got' : null }, stars(i + 1, 18), el('span', {}, num(s))))),
      el('p', {}, rec.s ? 'En iyin ' + num(rec.s) + ' puan.' : 'Henüz puanın yok.'));
    const r = await dialog({ title: n + '. seviye', body: body, buttons: [{ id: 'play', label: rec.n ? 'Bir daha oyna' : 'Oyna' }].concat(rec.s ? [{ id: 'duel', label: 'Meydan oku' }] : []) });
    if (r === 'play') playLevel(n); else if (r === 'duel') shareLevel(n);
  }

  /* --- an election is counted --- */
  SCREENS.votes = function (o) {
    const l = LEVELS[o.n - 1], tasks = levelTasks(o.n), total = sum(o.got), st = path.stars(o.n, total), passed = path.of(o.n).st > 0, more = LEVELS[o.n];
    const title = path.title(), up = st > 0 && o.before && o.before.title !== title, all = o.n === LEVELS.length && st > 0;
    const color = me() ? furOf(me()) : C.orange;
    const again = btn('Bir daha dene', st ? '' : 'btn-main', () => playLevel(o.n)), next = passed && more ? btn('Sonraki sokak', st ? 'btn-main' : '', () => playLevel(o.n + 1)) : null;
    if (st) window.setTimeout(() => M.audio.win(), 250);
    return {
      ground: st ? C.red : C.brown, title: 'Seçim', up: () => show('path', { at: o.n }),
      node: screen('Sandık açıldı', el('main', { class: 'page cols' },
        el('div', { class: 'col' },
          st ? podium([{ color: color, place: 1, sash: all || up }]) : null,
          el('div', { class: 'paper votes' },
            up ? el('p', { class: 'votes-title' }, all ? 'Hayırlı olsun, muhtar sensin!' : 'Artık unvanın: ' + title) : el('p', { class: 'votes-title' }, st ? 'Seçimi kazandın' : 'Bu sefer olmadı'),
            stars(st, 44),
            el('ol', { class: 'sums' }, tasks.map((t, i) => el('li', {}, el('span', {}, gameName(t.id)), el('em', {}, num(o.got[i])))), el('li', { class: 'sum' }, el('span', {}, 'Toplam'), el('em', {}, num(total)))),
            el('p', {}, st === 0 ? 'Geçmek için ' + num(l.stars[0] - total) + ' puan daha lazım.' : st < 3 ? (st + 1) + '. yıldız ' + num(l.stars[st]) + ' puanda.' : 'Üç yıldız, sandık patladı.'))),
        el('div', { class: 'col buttons' }, (st ? [next, again] : [again, next]).filter(Boolean), btn('Meydan oku', '', () => shareLevel(o.n)))), { cls: 'rays' })
    };
  };

  /* --- the daily cup --- */
  SCREENS.cup = function (arg) {
    const day = today(), d = cup.of(day), tasks = cupTasks(day), best = cup.best(d), total = sum(best), rows = cup.rows(d), left = cup.left(d), played = cup.played(d), c = chain.get();
    const from = arg && arg.from && d.f.find((p) => sameName(p.n, arg.from));
    const talk = from && (!played ? from.n + ' bugün ' + num(sum(from.s)) + ' puan yaptı. Geçebilir misin?' : sum(from.s) >= total ? from.n + ' ' + num(sum(from.s) - total) + ' puan önde.' : nameEk(from.n, 'i') + ' ' + num(total - sum(from.s)) + ' puanla geçiyorsun.');
    const next = tasks.findIndex((t, i) => !d.t[i].length);
    const games = el('ol', { class: 'tickets' }, tasks.map((t, i) => {
      const n = d.t[i].length, can = n < TRIES, half = d.t[i].indexOf(-1) >= 0;
      return el('li', {}, el('button', { class: 'ticket', type: 'button', disabled: !can, style: { '--c': gameColor(t.id) }, onclick: () => { M.audio.tap(); playCup(i); } },
        gamePic(t.id, { level: t.level }),
        el('span', { class: 'ticket-text' }, el('strong', {}, gameName(t.id)), el('small', {}, half ? 'Yarım kalan hak yandı' : levelText(t)), glasses(TRIES - n)),
        n ? el('em', {}, num(best[i]), can ? el('small', {}, 'Bir daha') : null) : el('span', { class: 'go' + (i === next ? ' go-now' : '') }, 'Oyna')));
    }));
    const week = el('div', { class: 'week', role: 'img', 'aria-label': c.n ? c.n + ' gün üst üste oynadın' : 'Henüz zincirin yok' }, [6, 5, 4, 3, 2, 1, 0].map((k) => {
      const on = c.last >= 0 && day - k <= c.last && day - k > c.last - c.raw && c.n > 0, w = DAYS[new Date((day - k + EPOCH) * 864e5).getUTCDay()];
      return el('span', { class: (on ? 'on' : '') + (k ? '' : ' today') }, el('i'), w);
    }));
    const yesterday = day > 0 ? cup.of(day - 1) : null, tomorrow = cupTasks(day + 1);
    const node = screen('Günün kupası', el('main', { class: 'page cols' },
      el('div', { class: 'col' },
        el('p', { class: 'lead' }, talk || dateText(day, true) + '. Üç oyun, herkese aynı. Her birine 3 hak, en iyisi sayılır.'),
        games,
        el('p', { class: 'total-line' }, el('span', {}, 'Toplam'), el('em', {}, num(total)), el('small', {}, '/ 3.000'))),
      el('div', { class: 'col' },
        el('section', { class: 'paper stack' }, el('h2', {}, 'Mahalle sıralaması'),
          rows.length ? table(rows, { sub: (p) => p.s.map(num).join(' + ') }) : el('p', {}, 'Oyna, sonra gruba gönder. Açan herkes aynı üç oyunu oynar, tablo büyür.'),
          played ? btn('Gruba gönder', 'btn-red btn-wide', shareCup) : null),
        el('section', { class: 'paper stack' }, el('h2', {}, c.n ? c.n + ' gün üst üste' : 'Zincire başla'), week,
          el('p', {}, played ? (left ? left + ' hakkın daha var.' : 'Bugünlük bitti.') + (c.top > 1 ? ' En uzun zincirin ' + c.top + ' gün.' : '') : c.n ? 'Bugün oynarsan ' + (c.n + 1) + ' gün olur.' : 'Bugün oyna, yarın yine gel.'),
          yesterday && cup.played(yesterday) ? el('p', {}, 'Dünkü kupada ' + num(sum(cup.best(yesterday))) + ' puan yaptın.') : null),
        el('section', { class: 'tomorrow' }, el('h2', {}, 'Yarın ne var?'), el('ul', {}, tomorrow.map((t) => el('li', { style: { '--c': gameColor(t.id) } }, gamePic(t.id, { level: t.level }), el('span', {}, gameName(t.id)))))))),
    { cls: 'rays' });
    return { node: node, ground: C.teal, title: 'Günün kupası' };
  };
  SCREENS.oldcup = function (o) {
    const early = o.day > today(), d = cup.of(o.day), rows = cup.rows(d);
    return {
      ground: C.teal, title: 'Günün kupası',
      node: screen(dateText(o.day) + ' kupası', el('main', { class: 'page cols' },
        el('div', { class: 'col' }, el('p', { class: 'lead' }, early ? 'Bu kupa sende yarın açılıyor. ' + nameEk(o.from, 'in') + ' puanı tabloda seni bekliyor.' : 'Bu kupa kapandı, oyunları artık değişti. Tablo burada dursun.'), table(rows, { sub: (p) => p.s.map(num).join(' + ') })),
        el('div', { class: 'col buttons' }, btn('Bugünün kupasına gel', 'btn-main btn-wide', () => show('cup')))), { cls: 'rays' })
    };
  };

  /* --- one phone: names and rounds --- */
  SCREENS.party = function () {
    const saved = S.get('partyNames', []).map(cleanName).filter(Boolean).slice(0, 6), running = party.get();
    let names = saved.length ? saved : [me(), ''], rounds = S.get('partyRounds', 3) === 5 ? 5 : 3;
    while (names.length < 2) names.push('');
    const list = el('ol', { class: 'names' }), wrong = el('p', { class: 'error', role: 'alert' });
    const more = btn('Bir kişi daha', 'btn-small btn-ink', () => { names.push(''); fill(); list.lastChild.querySelector('input').focus(); });
    function fill() {
      list.replaceChildren.apply(list, names.map((n, i) => {
        const input = el('input', { type: 'text', value: n, maxlength: NAME_MAX, 'aria-label': (i + 1) + '. oyuncunun adı', placeholder: (i + 1) + '. oyuncu', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'next',
          oninput: () => { names[i] = input.value; wrong.textContent = ''; },
          onkeydown: (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const all = Array.from(list.querySelectorAll('input')); if (all[i + 1]) all[i + 1].focus(); else input.blur(); } });
        return el('li', {}, catHead(partyFur(i), 'calm'), input, names.length > 2 ? el('button', { class: 'round small', type: 'button', 'aria-label': (n || (i + 1) + '. oyuncu') + ' çıksın', onclick: () => { names.splice(i, 1); fill(); } }, svg('close')) : null);
      }));
      more.hidden = names.length >= 6;
      paintAll(list);
    }
    const choice = el('div', { class: 'choice', role: 'radiogroup', 'aria-label': 'Kaç tur' });
    const choose = () => choice.replaceChildren.apply(choice, [3, 5].map((n) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(n === rounds), onclick: () => { rounds = n; M.audio.tap(); choose(); choice.children[n === 3 ? 0 : 1].focus(); } }, n + ' tur')));
    choose();
    const start = () => {
      const clean = names.map(niceName), empty = clean.indexOf(''), twin = clean.findIndex((n, i) => clean.findIndex((m) => sameName(m, n)) !== i);
      if (empty >= 0) { wrong.textContent = (empty + 1) + '. oyuncunun adı boş kalmış.'; list.children[empty].querySelector('input').focus(); return; }
      if (twin >= 0) { wrong.textContent = 'İki ' + clean[twin] + ' olmaz, birine lakap bul.'; list.children[twin].querySelector('input').focus(); return; }
      S.set('partyNames', clean); S.set('partyRounds', rounds);
      newParty(clean, rounds);
      partyNext();
    };
    return {
      ground: C.pink, title: 'Aynı telefonda',
      node: screen('Aynı telefonda', el('main', { class: 'page cols' },
        el('div', { class: 'col' },
          el('p', { class: 'lead ink' }, 'Telefon elden ele gezer, herkes aynı oyunu oynar.'),
          running ? el('div', { class: 'paper stack' }, el('p', {}, 'Yarım kalan oyun: ' + running.names.join(', ')), btn('Kaldığınız yerden', 'btn-main btn-wide', partyNext)) : null,
          list, more),
        el('div', { class: 'col' }, choice, wrong, btn('Başlayalım', (running ? '' : 'btn-main') + ' btn-big btn-wide', start))), { cls: 'rays' }),
      after: fill
    };
  };
  const leaveParty = () => dialog({ title: 'Mola mı?', text: 'Oyun burada bekler, sonra kaldığınız yerden sürer.', buttons: [{ id: 'stay', label: 'Oyuna devam' }, { id: 'go', label: 'Mahalleye dön' }] }).then((r) => { if (r === 'go') show('home'); });

  SCREENS.turn = function () {
    const p = party.get(), i = party.player(p, p.k), name = p.names[i], task = p.tasks[p.r], born = performance.now();     // born: the second tap of the player before must not start this turn
    const done = p.names.map((n, j) => ({ n: n, v: p.scores[j][p.r] })).filter((o) => o.v !== null).sort((a, b) => b.v - a.v), ek = nameEk(name, 'e');
    return {
      ground: gameColor(task.id), title: 'Sıra: ' + name, up: leaveParty,
      node: screen((p.r + 1) + '. tur', el('main', { class: 'page turn' },
        pic((c, w, h, t) => {
          const k = Math.min(w / 260, h / 220);
          c.translate(w / 2, h); c.scale(k, k);
          art.oval(c, 0, -3, 92, 9, C.shadow);
          art.cat(c, -26, -4, 176, { color: partyFur(i), t: t, look: 0.8, mood: 'happy' });
          c.save(); c.translate(66 + (M.calm ? 0 : Math.sin(t * 3) * 5), -72); c.rotate(0.14 + (M.calm ? 0 : Math.sin(t * 3) * 0.06));
          art.solid(c, (q) => { art.round(q, -31, -54, 62, 108, 10); }, C.ink, '#170810', -7, 0);
          c.fillStyle = art.light(gameColor(task.id), 0.2); c.fillRect(-26, -43, 49, 82);
          c.translate(-1, -2); c.scale(0.48, 0.48); M.get(task.id).icon(c, 0, task.level);
          c.restore();
        }, { cls: 'turn-pic', live: true }),
        el('p', { class: 'handover' }, ek === name ? 'Sıra şimdi ' + name + ' oyuncusunda' : ['Telefonu ', el('strong', {}, ek), ' ver']),
        el('p', { class: 'handover-note' }, gameName(task.id) + '. ' + (done.length ? nameEk(done[0].n, 'in') + ' ' + num(done[0].v) + ' puanını geç.' : 'İlk sen oynuyorsun.')),
        btn(name + ' hazır', 'btn-main btn-big', () => { if (performance.now() - born > 600) playTurn(p.r, p.k); })), { cls: 'rays', extra: el('span', { class: 'chip' }, (p.k + 1) + '. oyuncu') })
    };
  };
  SCREENS.round = function () {
    const p = party.get(), rows = party.rows(p), task = p.tasks[p.r + 1];
    const next = () => { const q = party.get(); if (q && q.k >= q.names.length && q.r < q.rounds - 1) { q.r++; q.k = 0; party.save(q); } partyNext(); };
    return {
      ground: C.sky, title: 'Puan durumu', up: leaveParty,
      node: screen((p.r + 1) + '. tur bitti', el('main', { class: 'page cols' },
        el('div', { class: 'col' }, table(rows, { fur: (r) => partyFur(r.i), sub: (r) => 'Bu tur ' + num(Math.max(0, r.got[p.r] || 0)) })),
        el('div', { class: 'col' }, el('div', { class: 'coming', style: { '--c': gameColor(task.id) } }, gamePic(task.id, { level: task.level }), el('p', {}, el('small', {}, 'Sıradaki oyun'), gameName(task.id), el('small', {}, levelText(task)))),
          btn((p.r + 2) + '. tura geç', 'btn-main btn-big btn-wide', next))), { cls: 'rays' })
    };
  };
  SCREENS.podium = function () {
    const p = party.get(), rows = party.rows(p), winners = rows.filter((r) => r.place === 1), one = winners.length === 1;
    window.setTimeout(() => M.audio.win(), 300);
    const finish = () => { const q = party.get(); if (q) { q.on = false; party.save(q); } };
    const again = () => { newParty(p.names, p.rounds); partyNext(); };
    return {
      ground: C.sky, title: one ? 'Muhtar: ' + winners[0].n : 'Berabere', up: () => { finish(); show('home'); },
      node: screen('Sandık açıldı', el('main', { class: 'page cols' },
        el('div', { class: 'col crowned' },
          podium(rows.slice(0, 3).map((r) => ({ color: partyFur(r.i), place: r.place, sash: one && r.place === 1 }))),
          el('div', { class: 'paper winner' }, el('p', { class: 'votes-title' }, one ? winners[0].n : winners.map((w) => w.n).join(' ve '), one ? el('span', { class: 'stamp down' }, 'Muhtar') : null), el('p', {}, one ? 'Yeni muhtarımız hayırlı olsun.' : 'Berabere kaldı. İki muhtar olmaz, rövanş şart.'))),
        el('div', { class: 'col' }, table(rows, { fur: (r) => partyFur(r.i), sub: (r) => r.s.map(num).join(' + ') }),
          btn('Rövanş', 'btn-main btn-big btn-wide first-here', again), btn('Bitirelim', 'btn-wide', () => { finish(); show('home'); }))), { cls: 'rays' })
    };
  };

  /* --- challenges --- */
  SCREENS.duels = function () {
    const list = duels.all();
    let hard = S.get('duelHard', 1); if (!isInt(hard, 0, 2)) hard = 1;
    const choice = el('div', { class: 'choice', role: 'radiogroup', 'aria-label': 'Zorluk' });
    const choose = () => choice.replaceChildren.apply(choice, ['Kolay', 'Orta', 'Zor'].map((n, i) => el('button', { type: 'button', role: 'radio', 'aria-checked': String(i === hard), onclick: () => { hard = i; S.set('duelHard', i); M.audio.tap(); choose(); choice.children[i].focus(); } }, n)));
    choose();
    const fresh = (id) => {
      const level = [[1, 2], [2, 3], [4, 5]][hard][Math.random() < 0.5 ? 0 : 1], d = duels.open({ tasks: [{ id: id, level: level }], seed: Math.floor(Math.random() * 1048576) });
      duels.save(d); playDuel(d.k);
    };
    return {
      ground: C.green, title: 'Meydan oku',
      node: screen('Meydan oku', el('main', { class: 'page cols' },
        el('div', { class: 'col' },
          el('p', { class: 'lead' }, 'Bir oyun seç, oyna, ' + (shareBase() ? 'linkini gruba at. Açan' : 'kodunu gruba at. Giren') + ' aynı görevi oynar.'),
          choice,
          el('div', { class: 'tiles' }, M.games.filter((g) => GAME_IDS.indexOf(g.id) >= 0).map((g) => el('button', { class: 'tile', type: 'button', style: { '--c': g.color }, onclick: () => { M.audio.tap(); fresh(g.id); } }, gamePic(g.id), el('span', {}, g.name))))),
        el('div', { class: 'col' }, pasteBox(),
          list.length ? el('section', { class: 'paper stack' }, el('h2', {}, 'Son kapışmalar'), el('ol', { class: 'recent' }, list.slice(0, 8).map((d) => el('li', {},
            el('button', { type: 'button', style: { '--c': gameColor(d.tasks[0].id) }, onclick: () => { M.audio.tap(); show('duel', d.k); } }, gamePic(d.tasks[0].id), el('span', {}, el('strong', {}, d.kind === 'three' ? 'Üçlü seçim' : gameName(d.tasks[0].id)), el('small', {}, duelTalk(d)))))))) : null)), { cls: 'rays' })
    };
  };
  function pasteBox() {
    const input = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'go', placeholder: 'Link ya da kod', maxlength: 4000 }), wrong = el('span', { class: 'error', role: 'alert' });
    const open = () => {
      const r = decode(input.value);
      if (r.error) { wrong.textContent = !input.value.trim() ? 'Önce arkadaşından gelen linki yapıştır.' : BAD[r.error].text; input.focus(); return; }
      openCode(input.value);
    };
    return el('div', { class: 'paper stack paste', onkeydown: onEnter(open) },
      el('label', { class: 'field' }, el('span', { class: 'field-title' }, 'Kod yapıştır'), input, wrong), btn('Aç', 'btn-ink', open));
  }

  SCREENS.duel = function (k) {
    const d = duels.of(k);
    if (!d) return SCREENS.duels();
    const rows = duels.rows(d), left = duels.left(d), mine = d.mine.n > 0, others = rank(d.rows), rival = others.find((p) => sameName(p.n, d.from)) || others[0], t = d.tasks[0], three = d.kind === 'three';
    const ahead = mine && rival && sum(d.mine.s) > rival.sum, color = three ? C.red : gameColor(t.id);
    const face = (p, side) => el('div', { class: 'side-' + side }, el('strong', {}, p ? p.n : '?'), el('em', {}, p ? num(p.sum) : '?'));
    const versus = el('div', { class: 'versus' },
      pic((c, w, h, time) => {
        art.poly(c, [[0, 0], [w * 0.57, 0], [w * 0.43, h], [0, h]], C.ink);
        art.poly(c, [[w * 0.57, 0], [w, 0], [w, h], [w * 0.43, h]], C.yellow);
        const flat = h < 180, size = flat ? h * 0.64 : Math.min(h - 92, w * 0.44), at = flat ? 0.385 : 0.22;      // beside the points when there is no room below
        art.cat(c, w * at, h + size * 0.1, size, { color: rival ? furOf(rival.n) : FUR[1], look: 1, t: time, mood: mine && ahead ? 'shock' : rival ? 'happy' : 'calm' });
        art.cat(c, w * (1 - at), h + size * 0.1, size, { color: me() ? furOf(me()) : C.orange, look: -1, t: time + 2, mood: mine && rival && !ahead ? 'shock' : mine ? 'happy' : 'calm' });
        art.poly(c, [[w * 0.525, h * 0.3], [w * 0.44, h * 0.56], [w * 0.495, h * 0.56], [w * 0.47, h * 0.76], [w * 0.56, h * 0.48], [w * 0.505, h * 0.48], [w * 0.56, h * 0.3]], C.red);
      }, { live: true }),
      face(rival, 'them'), face(mine ? { n: me() || 'Sen', sum: sum(d.mine.s) } : { n: me() || 'Sen', sum: NaN }, 'me'));
    if (!mine) versus.querySelector('.side-me em').textContent = '?';
    const playIt = left ? btn(mine ? 'Bir daha oyna' : 'Oyna', mine && (ahead || !rival) ? '' : 'btn-main btn-big', () => playDuel(k)) : null;
    const send = mine ? btn(rival ? 'Karşılık ver' : 'Gruba gönder', ahead || !rival || !left ? 'btn-main btn-big' : '', () => shareDuel(k)) : null;
    return {
      ground: color, title: 'Meydan oku', up: () => show('duels'),
      node: screen(three ? 'Üçlü seçim' : gameName(t.id), el('main', { class: 'page cols duel' },
        el('div', { class: 'col' }, versus,
          el('p', { class: 'duel-talk' }, duelTalk(d)),
          el('div', { class: 'col buttons' }, (ahead || !left ? [send, playIt] : [playIt, send]).filter(Boolean)),
          el('p', { class: 'duel-info' }, glasses(left), el('span', {}, left ? left + ' hakkın var, en iyisi sayılır.' : 'Hakkın bitti.'))),
        el('div', { class: 'col' },
          el('div', { class: 'coming', style: { '--c': art.dark(color, 0.12) } }, gamePic(t.id, { level: t.level }), el('p', {}, three ? d.tasks.map((x) => gameName(x.id)).join(', ') : [gameName(t.id), el('small', {}, levelText(t))], el('small', {}, 'Herkese aynı görev'))),
          rows.length ? table(rows, { sub: (p) => (three ? p.s.map(num).join(' + ') : TRY_TEXT[p.t]) }) : null)), { cls: 'rays' })
    };
  };

  /* --- sending --- */
  /** Names, points and text for a link. o: { day } or { duel: key } */
  function message(o) {
    let code, text;
    if (o.day !== undefined) {
      const d = cup.of(o.day), rows = cup.rows(d), mine = rows.find((p) => p.me);
      code = encode({ kind: 'cup', day: o.day, rows: [mine].concat(rows.filter((p) => !p.me)) });
      text = 'Muhtar kim? ' + dateText(o.day) + ' kupasında ' + num(mine.sum) + ' puan yaptım. Geçebilir misin?';
    } else {
      const d = duels.of(o.duel), rows = duels.rows(d), mine = rows.find((p) => p.me);
      code = encode({ kind: d.kind, tasks: d.tasks, seed: d.seed, rows: [mine].concat(rows.filter((p) => !p.me)) });
      text = 'Muhtar kim? ' + (d.kind === 'three' ? 'Üçlü seçim' : gameName(d.tasks[0].id)) + ': ' + num(mine.sum) + ' puan yaptım. Geçebilir misin?';
    }
    const base = shareBase();
    return { code: code, link: base ? base + '#' + code : '', text: text + '\n' + (base ? base + '#' + code : 'Oyunu aç, Meydan oku bölümüne şu kodu yapıştır: ' + code) };
  }
  SCREENS.share = function (o) {
    const m = message(o), field = el('textarea', { readonly: true, rows: 4, 'aria-label': 'Gönderilecek mesaj', onfocus: () => field.select() });
    field.value = m.text;
    const copied = () => { M.toast('Kopyalandı, gruba yapıştır.'); M.audio.good(); };
    const select = () => { field.focus({ preventScroll: true }); field.select(); field.setSelectionRange(0, field.value.length); };
    const copy = async () => {
      select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { /* not allowed here */ }
      if (!ok) { try { await navigator.clipboard.writeText(m.text); ok = true; } catch (e) { /* not allowed either */ } }
      if (ok) copied(); else { select(); M.toast('Metin seçili. Uzun basıp kopyala.'); }
    };
    const copyButton = btn('Kopyala', '', copy);
    let framed = true;
    try { framed = window.top !== window; } catch (e) { /* framed */ }
    let canShare = !framed && typeof navigator.share === 'function';
    try { if (canShare && navigator.canShare) canShare = navigator.canShare({ text: m.text }); } catch (e) { canShare = false; }
    const sendButton = canShare ? btn('Gönder', 'btn-main btn-big', async () => {
      try { await navigator.share({ text: m.text }); } catch (e) {
        if (e && e.name === 'AbortError') return;          // the player changed his mind
        sendButton.remove(); copyButton.classList.add('btn-main', 'btn-big'); copy();
      }
    }) : null;
    if (!canShare) copyButton.classList.add('btn-main', 'btn-big');
    const rows = o.day !== undefined ? cup.rows(cup.of(o.day)) : duels.rows(duels.of(o.duel));
    return {
      ground: C.green, title: 'Gönder', up: o.up,
      node: screen('Gruba gönder', el('main', { class: 'page cols' },
        el('div', { class: 'col' },
          el('p', { class: 'lead' }, (m.link ? 'Linki açan' : 'Kodu giren') + ' aynı görevi oynar, sonra sana karşılık yollar.'),
          el('div', { class: 'paper stack' }, field, el('div', { class: 'col buttons' }, sendButton, copyButton),
            el('p', { class: 'small-print' }, 'Adlar ve puanlar ' + (m.link ? 'linkin' : 'kodun') + ' içinde gider, başka bir yere yazılmaz.'))),
        el('div', { class: 'col' }, table(rows.slice(0, ROWS_MAX)), btn('Tamam', 'btn-wide', () => o.up()))), { cls: 'rays' }),
      after() { field.style.height = 'auto'; field.style.height = field.scrollHeight + 4 + 'px'; }
    };
  };

  /* --- a code that cannot be read --- */
  const BAD = {
    none: { title: 'Kod bulunamadı', text: 'Burada bir oyun kodu göremedim. Mesajın tamamını yapıştırmayı dene.' },
    broken: { title: 'Link yolda dökülmüş', text: 'Kodun bir kısmı eksik ya da değişmiş. Arkadaşından linki yeniden iste.' },
    newer: { title: 'Bu link daha yeni', text: 'Arkadaşın oyunun yeni halini oynuyor. Sayfayı yenileyip tekrar aç.' },
    future: { title: 'Bu kupa daha gelmedi', text: 'Link ileri bir tarihten. Telefonların saatine bir bakın.' }
  };
  SCREENS.bad = function (why) {
    const b = BAD[why] || BAD.broken;
    return {
      ground: C.brown, title: b.title,
      node: screen('Meydan oku', el('main', { class: 'page cols' },
        el('div', { class: 'col' }, pic((c, w, h) => { art.oval(c, w / 2, h - 5, h * 0.4, 7, C.shadow); art.cat(c, w / 2 - 10, h - 6, h * 0.92, { color: C.orange, mood: 'shock' }); }, { cls: 'bad-pic' }),
          el('div', { class: 'paper stack' }, el('h2', {}, b.title), el('p', {}, b.text), btn('Oyuna dön', 'btn-main btn-wide', () => show('home')))),
        el('div', { class: 'col' }, pasteBox())), { cls: 'rays' })
    };
  };

  /* --- my card --- */
  SCREENS.card = function () {
    const best = S.get('best', {}), done = LEVELS.filter((l, i) => path.of(i + 1).st > 0).length, c = chain.get();
    const list = M.games.filter((g) => GAME_IDS.indexOf(g.id) >= 0).map((g) => {
      const b = best[g.id], s = b ? points(b.s) : 0;
      return el('li', { style: { '--c': g.color } }, gamePic(g.id),
        el('span', {}, el('strong', {}, g.skill), el('small', {}, b && b.n ? g.name + '. ' + String(b.m || '') : g.name + ', henüz oynamadın'), el('i', { class: 'meter' }, el('i', { style: { width: s / 10 + '%' } }))),
        el('em', {}, b && b.n ? num(s) : '0'));
    });
    const fact = (v, text) => el('li', {}, el('b', {}, String(v)), el('span', {}, text));
    return {
      ground: C.yellow, title: 'Karnem',
      node: screen('Karnem', el('main', { class: 'page cols' },
        el('div', { class: 'col' },
          el('div', { class: 'paper card' }, catHead(me() ? furOf(me()) : C.orange, 'happy'), el('p', {}, el('strong', {}, me() || 'Adsız komşu'), el('small', {}, path.title())), btn(me() ? 'Değiştir' : 'Ad yaz', 'btn-small btn-ink', async () => { if (await needName([], true)) refresh(); })),
          el('ul', { class: 'facts' }, fact(done + '/40', 'seviye'), fact(path.total(), 'yıldız'), fact(c.n, 'gün üst üste'), fact(c.top, 'en uzun zincir'))),
        el('div', { class: 'col' }, el('h2', { class: 'ink-title' }, 'En iyi puanlar'), el('ol', { class: 'skills' }, list))), { cls: 'rays' })
    };
  };

  /* ==================== 10 start ==================== */

  window.addEventListener('resize', () => {
    window.clearTimeout(window.repaint);
    window.repaint = window.setTimeout(() => {
      const home = ui.querySelector('.home');
      if (home && home.place) home.place();
      paintAll(ui);
    }, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const home = ui.querySelector('.home'); if (home && home.place) home.place(); paintAll(ui); });

  /** For the tests and for tuning. */
  M.modes = { LEVELS: LEVELS, GAME_IDS: GAME_IDS, encode: encode, decode: decode, cleanName: cleanName, niceName: niceName, cupTasks: cupTasks, today: today, dateText: dateText, levelTasks: levelTasks, message: message, show: show, get screen() { return now.name; } };

  const link = readHash();
  if (!link || !openCode(link)) show('home');
})();

/* Share: results that travel in a link, the book in which the results of friends stand, and what is
   said about them. No server: whoever gets a link has everything in it.
   A row: { n: name, p: points, d: act of the last fall 0..4 or -1, a: acts passed }.
   Nothing here draws; the screens are in app.js. */
(function (root) {
  'use strict';
  // Where friends open the game when this page itself does not live on github.io.
  const SHARE_URL = 'https://alperuss.github.io/test-game/sirk/';
  const NAME_MAX = 12, ROWS_MAX = 8, BOOK_MAX = 60, POINTS_MAX = 10485750;
  const ACTS = ['lion', 'balls', 'rope', 'horse', 'trapeze']; // part of the format: only add at the end, at most 7
  const Store = root.Store;
  const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

  // ---- days: the programme of an evening is its day ---------------------------
  const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const EPOCH = Date.UTC(2026, 0, 1) / 864e5;
  const today = () => { const d = new Date(); return Math.max(0, Math.min(16382, Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 - EPOCH)); };
  const dateText = day => { const d = new Date((day + EPOCH) * 864e5); return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; };

  // ---- names --------------------------------------------------------------------
  const LETTERS = 'abcçdefgğhıijklmnoöprsştuüvyz'; // 29 letters in 5 bits, then:
  const SPACE = 29, SHIFT = 30, OTHER = 31;
  const SIGNS = '0123456789qwx.-_\'’&!?+*()/:@#=~âîûéèáàäëñßøåæœčćšž'; // 6 bits after OTHER
  // By hand, so that every phone agrees about i and ı.
  const lower = s => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
  const upper = s => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
  const cased = l => upper(l) !== l && upper(l).length === l.length;
  // What is left when everything invisible, stacked or too long is taken out. Nothing to see: ''.
  const cleanName = s => {
    s = String(s === undefined || s === null ? '' : s).slice(0, 200);
    if (s.normalize) s = s.normalize('NFC');
    s = s.replace(/[\u0000-\u0020\u007f-\u00a0\u00ad\u0300-\u036f\u061c\u115f\u1160\u1680\u17b4\u17b5\u180b-\u180e\u2000-\u200f\u2028-\u202f\u205f-\u206f\u20d0-\u20ff\u3000\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\uffff]+/g, ' ');
    s = s.replace(/[\u2800\u{E0000}-\u{E0FFF}\u{1D173}-\u{1D17A}]+/gu, ' ').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim();
    s = Array.from(s).filter(ch => ch.length === 2 || !/[\ud800-\udfff]/.test(ch)).slice(0, NAME_MAX).join('').trim();
    return /[\p{L}\p{N}\p{P}\p{S}]/u.test(s) ? s : '';
  };
  // As typed, but every word begins with a capital.
  const niceName = s => cleanName(s).split(' ').map(w => { const a = Array.from(w); return (a.length && cased(lower(a[0])) ? upper(a[0]) : a[0] || '') + a.slice(1).join(''); }).join(' ');
  const sameName = (a, b) => lower(a) === lower(b);
  const me = () => cleanName(Store.get('name', ''));

  /* ---- codes: #s1-<base 62> -------------------------------------------------------
     The number after s is the version of the bits below. Bits: 20 checksum, 4 version of the
     programme, 14 day, 4 number of people, each: name, 20 points / 10, 3 act of the fall + 1,
     8 acts passed. The first one is the sender.
     Everything that comes in is checked again and only ever shown as text. */
  const VERSION = 1;
  const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
  const programme = () => (root.Tour && isInt(root.Tour.VERSION, 1, 15) ? root.Tour.VERSION : 1);
  const writer = () => { const bits = []; return { bits, put(v, n) { for (let i = n - 1; i >= 0; i--) bits.push(Math.floor(v / Math.pow(2, i)) & 1); } }; };
  const reader = bits => { let i = 0; return { take(n) { if (i + n > bits.length) throw new Error('short'); let v = 0; while (n--) v = v * 2 + bits[i++]; return v; }, get left() { return bits.length - i; } }; };
  const putName = (w, name) => {
    const list = Array.from(name); let first = true; // the start of a word is a capital unless told otherwise
    w.put(list.length, 4);
    list.forEach(ch => {
      if (ch === ' ') { w.put(SPACE, 5); first = true; return; }
      const l = lower(ch), at = LETTERS.indexOf(l), s = at < 0 && l.length === 1 ? SIGNS.indexOf(l) : -1;
      if ((at >= 0 || s >= 0) && cased(l) && (ch !== l) !== first) w.put(SHIFT, 5);
      if (at >= 0) w.put(at, 5); else { w.put(OTHER, 5); if (s >= 0) w.put(s, 7); else { w.put(1, 1); w.put(ch.codePointAt(0), 21); } }
      first = false;
    });
  };
  const takeName = r => {
    let n = r.take(4), s = '', first = true, flip = false; if (n < 1 || n > NAME_MAX) throw new Error('name');
    while (n > 0) {
      const v = r.take(5); if (v === SHIFT) { if (flip) throw new Error('name'); flip = true; continue; }
      let ch;
      if (v === SPACE) ch = ' '; else if (v < 29) ch = LETTERS[v];
      else if (r.take(1)) { const c = r.take(21); if (c > 0x10FFFF) throw new Error('name'); s += String.fromCodePoint(c); n--; first = flip = false; continue; } else ch = SIGNS[r.take(6)];
      if (!ch) throw new Error('name');
      s += ch !== ' ' && cased(ch) && first !== flip ? upper(ch) : ch; first = ch === ' '; flip = false; n--;
    }
    if (cleanName(s) !== s) throw new Error('name'); return s;
  };
  const checksum = bits => hash('sirk' + VERSION + '|' + bits.join('')) >>> 12;

  const encode = (day, rows) => {
    const w = writer(); w.put(programme(), 4); w.put(day, 14);
    const list = rows.slice(0, ROWS_MAX); w.put(list.length, 4);
    list.forEach(p => { putName(w, p.n); w.put(Math.min(POINTS_MAX, p.p) / 10, 20); w.put(p.d + 1, 3); w.put(Math.min(255, p.a), 8); });
    const sum = writer(); sum.put(checksum(w.bits), 20);
    const out = [0]; // base 62, lowest digit first
    [1].concat(sum.bits, w.bits).forEach(bit => { // the leading 1 keeps the zeros
      let carry = bit; for (let i = 0; i < out.length; i++) { const v = out[i] * 2 + carry; out[i] = v % 62; carry = v >= 62 ? 1 : 0; } if (carry) out.push(carry);
    });
    return 's' + VERSION + '-' + out.reverse().map(d => DIGITS[d]).join('');
  };
  // Finds a code in any text. Returns {day, rows} or {error: 'none' | 'broken' | 'newer' | 'older' | 'early'}.
  const decode = text => {
    text = String(text || '').slice(0, 4000); try { text = decodeURIComponent(text); } catch (e) { /* a lone % sign: take it as it is */ }
    const found = /(?:^|[^0-9A-Za-z])s(\d{1,3})-([0-9A-Za-z]*)/.exec(text); if (!found) return { error: 'none' };
    if (Number(found[1]) > VERSION) return { error: 'newer' };
    if (Number(found[1]) !== VERSION || found[2].length < 6 || found[2].length > 500) return { error: 'broken' };
    try {
      const low = [0]; // bits, lowest first
      for (const ch of found[2]) { let carry = DIGITS.indexOf(ch); for (let i = 0; i < low.length; i++) { const v = low[i] * 62 + carry; low[i] = v & 1; carry = v >> 1; } while (carry) { low.push(carry & 1); carry >>= 1; } }
      const bits = low.reverse(); while (bits.length && !bits[0]) bits.shift(); bits.shift();
      if (reader(bits.splice(0, 20)).take(20) !== checksum(bits)) return { error: 'broken' };
      const r = reader(bits), v = r.take(4), day = r.take(14);
      if (v !== programme()) return { error: v > programme() ? 'newer' : 'older' };
      const n = r.take(4), rows = []; if (n < 1 || n > ROWS_MAX) return { error: 'broken' };
      for (let i = 0; i < n; i++) {
        const p = { n: takeName(r), p: r.take(20) * 10, d: r.take(3) - 1, a: r.take(8) };
        if (p.d >= ACTS.length || rows.some(q => sameName(q.n, p.n))) return { error: 'broken' };
        rows.push(p);
      }
      if (r.left) return { error: 'broken' };
      // One day ahead is somebody further east; more is a clock that is wrong.
      return day > today() + 1 ? { error: 'early' } : { day, rows };
    } catch (e) { return { error: 'broken' }; }
  };

  /* ---- the book ---------------------------------------------------------------------
     Store 'book': { d359: { at, v, mine: {p, d, a} or null, f: [rows of friends] } }
     Read fresh and checked every time, because anything may be in there. v = version of the programme:
     points from another programme are not comparable and are left out. */
  const goodRow = p => !!p && typeof p.n === 'string' && !!p.n && cleanName(p.n) === p.n && good(p);
  const good = p => !!p && isInt(p.p, 0, POINTS_MAX) && p.p % 10 === 0 && isInt(p.d, -1, ACTS.length - 1) && isInt(p.a, 0, 255);
  const rowOf = p => ({ n: p.n, p: p.p, d: p.d, a: p.a });
  const best = (a, b) => b.p - a.p;
  const book = () => {
    const all = Store.get('book', {}), out = {}; if (!all || typeof all !== 'object' || Array.isArray(all)) return out;
    Object.keys(all).forEach(k => {
      const r = all[k], day = /^d\d{1,5}$/.test(k) ? +k.slice(1) : -1; if (!r || !isInt(day, 0, 16383) || (r.v || 1) !== programme()) return;
      out[k] = { at: Number(r.at) || 0, v: programme(), day, mine: good(r.mine) ? { p: r.mine.p, d: r.mine.d, a: r.mine.a } : null, f: (Array.isArray(r.f) ? r.f : []).filter(goodRow).map(rowOf).sort(best).slice(0, 20) };
    });
    return out;
  };
  const of = day => book()['d' + day] || { at: 0, v: programme(), day, mine: null, f: [] };
  const save = rec => {
    const all = book(); rec.at = Date.now(); all['d' + rec.day] = rec;
    Object.keys(all).sort((a, b) => all[b].at - all[a].at).slice(BOOK_MAX).forEach(k => delete all[k]);
    Store.set('book', all); return rec;
  };
  // My own result of an evening: the best one counts.
  const note = (day, r) => {
    const rec = of(day), m = { p: Math.min(POINTS_MAX, Math.round(r.points / 10) * 10), d: ACTS.indexOf(r.diedIn), a: Math.min(255, r.acts || 0) };
    if (rec.mine && rec.mine.p >= m.p) return false; rec.mine = m; save(rec); return true;
  };
  // Friends from a link. Points only ever go up.
  const meet = (day, rows) => {
    const rec = of(day);
    rows.forEach(g => {
      let name = g.n;
      if (me() && sameName(name, me())) { if (rec.mine && g.p <= rec.mine.p) return; name = cleanName(Array.from(name).slice(0, NAME_MAX - 2).join('') + ' 2'); } // me, as a friend saw me; or a namesake
      const h = rec.f.find(p => sameName(p.n, name)), row = rowOf(Object.assign({}, g, { n: name }));
      if (!h) rec.f.push(row); else if (g.p > h.p) Object.assign(h, row, { n: h.n });
    });
    rec.f = rec.f.sort(best).slice(0, 20); return save(rec);
  };
  // Everybody, best first; equal ones share a place.
  const table = day => {
    const rec = of(day), list = rec.f.slice(); if (rec.mine) list.push(Object.assign({ n: me() || 'Sen', me: true }, rec.mine));
    list.sort((a, b) => best(a, b) || (b.me ? 1 : 0) - (a.me ? 1 : 0)); list.forEach((p, i) => { p.place = i && list[i - 1].p === p.p ? list[i - 1].place : i + 1; }); return list;
  };
  // The evening with friends that was touched last, not older than a week.
  const latest = () => Object.values(book()).filter(r => r.f.length && r.day > today() - 8).sort((a, b) => b.at - a.at)[0] || null;

  // ---- words --------------------------------------------------------------------------
  const num = n => root.Pixels.number(n);
  const FELL_I = ['ateşe yakalandım', 'topta düştüm', 'ipten düştüm', 'attan düştüm', 'trapezden düştüm'];
  const FELL_HE = ['ateşe yakalandı', 'topta düştü', 'ipten düştü', 'attan düştü', 'trapezden düştü'];
  const FELL_YOU = ['ateşe yakalandın', 'topta düştün', 'ipten düştün', 'attan düştün', 'trapezden düştün'];
  const about = r => r.n + ' ' + num(r.p) + ' yaptı' + (r.d >= 0 ? ', ' + FELL_HE[r.d] : '') + '.';
  const duelText = (mine, r) => mine.p === r.p ? 'İkiniz de ' + num(r.p) + ' yaptınız. Berabere.' : mine.p > r.p ? r.n + ' ' + num(r.p) + ', sen ' + num(mine.p) + '. Öndesin.' : r.n + ' ' + num(r.p) + ', sen ' + num(mine.p) + '. Arada ' + num(r.p - mine.p) + ' puan var.';
  // This page if it lives on github.io, else the public address.
  const address = () => { try { if (/^https?:$/.test(root.location.protocol) && /(^|\.)github\.io$/i.test(root.location.hostname)) return root.location.origin + root.location.pathname; } catch (e) { /* no address of our own */ } return SHARE_URL; };
  const message = day => {
    const rec = of(day), mine = rec.mine || { p: 0, d: -1, a: 0 }, name = me() || 'Zıpır';
    const code = encode(day, [Object.assign({ n: name }, mine)].concat(rec.f.filter(p => !sameName(p.n, name)).slice(0, ROWS_MAX - 1)));
    let text;
    if (rec.f.length === 1) {
      const r = rec.f[0];
      text = mine.p > r.p ? 'Seni geçtim: ben ' + num(mine.p) + ', sen ' + num(r.p) + '. Sıra sende.' : mine.p < r.p ? 'Ben ' + num(mine.p) + ' yaptım, sen ' + num(r.p) + '. Şimdilik öndesin.' : 'İkimiz de ' + num(mine.p) + ' yaptık. Böyle olmaz, sıra sende.';
    } else text = 'Bitmeyen gösteride ' + num(mine.p) + ' yaptım' + (mine.d >= 0 ? ', ' + FELL_I[mine.d] : '') + '. Sen?';
    const link = address() + '#' + code; return { code, link, text, all: 'Sirk geldi: ' + text + '\n' + link };
  };

  root.Share = { NAME_MAX, ACTS, FELL_YOU, today, dateText, cleanName, niceName, sameName, me, encode, decode, book, of, note, meet, table, latest, about, duelText, address, message };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Share;
})(typeof globalThis !== 'undefined' ? globalThis : window);

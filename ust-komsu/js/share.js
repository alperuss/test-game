/* Links that carry a day, a house or a house somebody built after the #, the book in which the results of friends stand,
   and the sheet that sends them. No server: whoever gets a link has everything in it.

   A target says which house is meant:
     { kind: 'day', day }   { kind: 'ev', nr }   { kind: 'built', shape, style, flats, name, by }
   flats: one letter per flat as it was solved by the builder, capitals for old tenants who stay, '.' empty, '#' no flat.
   A result of somebody: { n: name, m: drags, t: tries 1..4 (4 = four or more), h: 1 if the bekçi helped }. */
const SHARE_URL = 'https://alperuss.github.io/test-game/ust-komsu/';      // for friends, when the page itself does not live on github.io

const Share = (function () {
  'use strict';
  const NAME_MAX = 12, HOUSE_MAX = 20, ROWS_MAX = 8, BOOK_MAX = 120;
  const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const dateOf = (day) => new Date(Date.UTC(2026, 0, 1) + day * 864e5);
  const dateText = (day) => { const d = dateOf(day); return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; };

  /* ---------- names -------------------------------------------------------------------------------------------- */
  const LETTERS = 'abcçdefgğhıijklmnoöprsştuüvyz';       // 29 letters in 5 bits, then:
  const SPACE = 29, SHIFT = 30, OTHER = 31;
  const SIGNS = '0123456789qwx.-_\'’&!?+*()/:@#=~âîûéèáàäëñßøåæœčćšž';   // 6 bits after OTHER
  // By hand, so that every phone agrees about i and ı.
  const lower = (s) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
  const upper = (s) => s.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase();
  const cased = (l) => upper(l) !== l && upper(l).length === l.length;
  /** What is left of a name when everything invisible, stacked or too long is taken out. Nothing to see: ''. */
  function cleanName(s, max) {
    s = String(s === undefined || s === null ? '' : s).slice(0, 200);
    if (s.normalize) s = s.normalize('NFC');
    s = s.replace(/[\u0000-\u0020\u007f-\u00a0\u00ad\u0300-\u036f\u061c\u115f\u1160\u1680\u17b4\u17b5\u180b-\u180e\u2000-\u200f\u2028-\u202f\u205f-\u206f\u20d0-\u20ff\u3000\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\uffff]+/g, ' ');
    s = s.replace(/[\u2800\u{E0000}-\u{E0FFF}\u{1D173}-\u{1D17A}]+/gu, ' ').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim();
    s = Array.from(s).filter((ch) => ch.length === 2 || !/[\ud800-\udfff]/.test(ch)).slice(0, max || NAME_MAX).join('').trim();
    return /[\p{L}\p{N}\p{P}\p{S}]/u.test(s) ? s : '';
  }
  /** As typed, but it begins with a capital; all: every word does. */
  function niceName(s, max, all) {
    return cleanName(s, max).split(' ').map((w, i) => { const a = Array.from(w); return (a.length && (all || !i) && cased(lower(a[0])) ? upper(a[0]) : a[0] || '') + a.slice(1).join(''); }).join(' ');
  }
  const sameName = (a, b) => lower(a) === lower(b);
  const me = () => cleanName(Store.get('name', ''));

  /* ---------- codes: #u1-<base 62> --------------------------------------------------------------------------------
     The number after u is the version: raise it when the bits below change.
     Bits: 20 checksum, 2 kind, then
       0 day     14 day
       1 built   5 shape, 3 style, for every flat 4 (0 empty, else the place in TENANTS + 1) and, if somebody lives there, 1 old tenant;
                 name of the house, name of the builder
       2 street  6 number of the house - 1
     4 number of people, each: name, 7 drags, 2 tries - 1, 1 helped. The first one is the sender; a new built house has none.
     Everything that comes in is checked again and only ever shown as text. */
  const VERSION = 1, KINDS = ['day', 'built', 'ev'];
  const TENANTS = 'ksflcmdgwohpxe';                       // part of the format: only add at the end
  const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; }
  function writer() { const bits = []; return { bits, put(v, n) { for (let i = n - 1; i >= 0; i--) bits.push(Math.floor(v / Math.pow(2, i)) & 1); } }; }
  function reader(bits) { let i = 0; return { take(n) { if (i + n > bits.length) throw new Error('short'); let v = 0; while (n--) v = v * 2 + bits[i++]; return v; }, get left() { return bits.length - i; } }; }
  function putName(w, name) {
    const list = Array.from(name); let first = true;       // the start of a word is a capital unless told otherwise
    w.put(list.length, 5);
    list.forEach((ch) => {
      if (ch === ' ') { w.put(SPACE, 5); first = true; return; }
      const l = lower(ch), at = LETTERS.indexOf(l), s = at < 0 && l.length === 1 ? SIGNS.indexOf(l) : -1;
      if ((at >= 0 || s >= 0) && cased(l) && (ch !== l) !== first) w.put(SHIFT, 5);
      if (at >= 0) w.put(at, 5); else { w.put(OTHER, 5); if (s >= 0) w.put(s, 7); else { w.put(1, 1); w.put(ch.codePointAt(0), 21); } }
      first = false;
    });
  }
  function takeName(r, max) {
    let n = r.take(5), s = '', first = true, flip = false; if (n < 1 || n > max) throw new Error('name');
    while (n > 0) {
      const v = r.take(5); if (v === SHIFT) { if (flip) throw new Error('name'); flip = true; continue; }
      let ch;
      if (v === SPACE) ch = ' '; else if (v < 29) ch = LETTERS[v];
      else if (r.take(1)) { const c = r.take(21); if (c > 0x10FFFF) throw new Error('name'); s += String.fromCodePoint(c); n--; first = flip = false; continue; } else ch = SIGNS[r.take(6)];
      if (!ch) throw new Error('name');
      s += ch !== ' ' && cased(ch) && first !== flip ? upper(ch) : ch; first = ch === ' '; flip = false; n--;
    }
    if (cleanName(s, max) !== s) throw new Error('name'); return s;
  }
  const checksum = (bits) => hash('apartman' + VERSION + '|' + bits.join('')) >>> 12;

  function encode(t, rows) {
    const w = writer(); w.put(KINDS.indexOf(t.kind), 2);
    if (t.kind === 'day') w.put(t.day, 14);
    else if (t.kind === 'ev') w.put(t.nr - 1, 6);
    else {
      w.put(t.shape, 5); w.put(t.style, 3);
      [...t.flats].forEach((ch) => { if (ch === '#') return; const i = TENANTS.indexOf(ch.toLowerCase()); w.put(i + 1, 4); if (i >= 0) w.put(ch !== ch.toLowerCase() ? 1 : 0, 1); });
      putName(w, t.name); putName(w, t.by);
    }
    const list = (rows || []).slice(0, ROWS_MAX); w.put(list.length, 4);
    list.forEach((p) => { putName(w, p.n); w.put(Math.min(127, p.m), 7); w.put(Math.min(4, p.t) - 1, 2); w.put(p.h ? 1 : 0, 1); });
    const sum = writer(); sum.put(checksum(w.bits), 20);
    const out = [0];                                       // base 62, lowest digit first
    [1].concat(sum.bits, w.bits).forEach((bit) => {        // the leading 1 keeps the zeros
      let carry = bit; for (let i = 0; i < out.length; i++) { const v = out[i] * 2 + carry; out[i] = v % 62; carry = v >= 62 ? 1 : 0; } if (carry) out.push(carry);
    });
    return 'u' + VERSION + '-' + out.reverse().map((d) => DIGITS[d]).join('');
  }
  /** Finds a code in any text (a link, a whole message). Returns { target, rows } or { error: 'none' | 'broken' | 'newer' }. */
  function decode(text) {
    text = String(text || '').slice(0, 4000); try { text = decodeURIComponent(text); } catch (e) { /* a lone % sign: take it as it is */ }
    const found = /(?:^|[^0-9A-Za-z])u(\d{1,3})-([0-9A-Za-z]*)/.exec(text); if (!found) return { error: 'none' };
    if (Number(found[1]) > VERSION) return { error: 'newer' };
    if (Number(found[1]) !== VERSION || found[2].length < 6 || found[2].length > 500) return { error: 'broken' };
    try {
      const low = [0];                                     // bits, lowest first
      for (const ch of found[2]) { let carry = DIGITS.indexOf(ch); for (let i = 0; i < low.length; i++) { const v = low[i] * 62 + carry; low[i] = v & 1; carry = v >> 1; } while (carry) { low.push(carry & 1); carry >>= 1; } }
      const bits = low.reverse(); while (bits.length && !bits[0]) bits.shift(); bits.shift();
      if (reader(bits.splice(0, 20)).take(20) !== checksum(bits)) return { error: 'broken' };
      const r = reader(bits), kind = KINDS[r.take(2)], t = { kind }; if (!kind) return { error: 'broken' };
      if (kind === 'day') t.day = r.take(14);
      else if (kind === 'ev') t.nr = r.take(6) + 1;
      else {
        t.shape = r.take(5); t.style = r.take(3); const plan = Builder.SHAPES[t.shape]; if (!plan) return { error: 'broken' };
        t.flats = [...plan.rows.join('')].map((ch) => { if (ch === '#') return '#'; const v = r.take(4); if (!v) return '.'; const x = TENANTS[v - 1]; if (!x) throw new Error('tenant'); return r.take(1) ? x.toUpperCase() : x; }).join('');
        t.name = takeName(r, HOUSE_MAX); t.by = takeName(r, NAME_MAX);
      }
      if (!valid(t)) return { error: 'broken' };
      const n = r.take(4), rows = [], par = levelOf(t).par; if (n > ROWS_MAX || (!n && kind !== 'built')) return { error: 'broken' };
      for (let i = 0; i < n; i++) {
        const p = { n: takeName(r, NAME_MAX), m: r.take(7), t: r.take(2) + 1, h: r.take(1) };
        if (p.m < par || rows.some((q) => sameName(q.n, p.n))) return { error: 'broken' };      // nobody can be better than the fewest drags
        rows.push(p);
      }
      return r.left ? { error: 'broken' } : { target: t, rows };
    } catch (e) { return { error: 'broken' }; }
  }

  /* ---------- which house is it ------------------------------------------------------------------------------------- */
  function valid(t) {
    if (!t) return false;
    if (t.kind === 'day') return isInt(t.day, 0, 16383) && Daily.count > 0;
    if (t.kind === 'ev') return isInt(t.nr, 1, LEVELS.length);
    return t.kind === 'built' && isInt(t.style, 0, 5) && cleanName(t.name, HOUSE_MAX) === t.name && !!t.name && cleanName(t.by) === t.by && !!t.by && Builder.fits(t);
  }
  const key = (t) => (t.kind === 'day' ? 'd' + t.day : t.kind === 'ev' ? 'e' + t.nr : 'b' + hash([t.shape, t.style, t.flats, t.name, t.by].join('|')).toString(36));
  /** What the houses of earlier days have introduced to somebody who has come to house `reached` in the streets. */
  function met(day, reached) {
    const seen = []; Object.values(book()).filter((r) => r.t.kind === 'day' && r.mine && r.t.day < day).sort((a, b) => a.t.day - b.t.day).forEach((r) => { const c = Daily.level(r.t.day, reached, seen).card; if (c) seen.push(c); }); return seen;
  }
  const levelOf = (t) => (t.kind === 'day' ? Daily.level(t.day) : t.kind === 'ev' ? LEVELS[t.nr - 1] : Builder.level(t));
  const styleOf = (t) => (t.kind === 'day' ? t.day % 6 : t.kind === 'ev' ? Math.floor((t.nr - 1) / 10) : t.style);
  const nameOf = (t) => (t.kind === 'day' ? dateText(t.day) : t.kind === 'ev' ? t.nr + '. ev' : t.name);

  /* ---------- the book ------------------------------------------------------------------------------------------------
     Store 'book': { key: { at, t: target, own: built by me, mine: { m, t, h, w: windows, sol, v: looks },
       q: [tries, bekçi asked] as long as there is no result, f: [results of friends] } }
     Read fresh and checked every time, because anything may be in there. */
  const goodRow = (p) => !!p && cleanName(p.n) === p.n && !!p.n && isInt(p.m, 1, 127) && isInt(p.t, 1, 4);
  function rowOf(p) { return { n: p.n, m: p.m, t: p.t, h: p.h ? 1 : 0 }; }
  function book() {
    const all = Store.get('book', {}), out = {}; if (!all || typeof all !== 'object' || Array.isArray(all)) return out;
    Object.keys(all).forEach((k) => {
      const r = all[k]; if (!r || !valid(r.t) || key(r.t) !== k) return; const m = r.mine;
      out[k] = { at: Number(r.at) || 0, t: r.t, own: !!r.own, f: (Array.isArray(r.f) ? r.f : []).filter(goodRow).map(rowOf).slice(0, 20),
        mine: m && isInt(m.m, 1, 9999) && isInt(m.t, 1, 4) ? { m: m.m, t: m.t, h: m.h ? 1 : 0, w: isInt(m.w, 1, 3) ? m.w : 1, sol: typeof m.sol === 'string' ? m.sol : '', v: typeof m.v === 'string' && /^[0-9.]*$/.test(m.v) ? m.v : '' } : null };
      if (!m && Array.isArray(r.q) && isInt(r.q[0], 1, 9)) out[k].q = [r.q[0], r.q[1] ? 1 : 0];
    });
    return out;
  }
  const of = (t) => book()[key(t)] || { at: 0, t, own: false, mine: null, f: [] };
  function save(rec) {
    const all = book(); rec.at = Date.now(); all[key(rec.t)] = rec;
    Object.keys(all).sort((a, b) => (all[b].own ? 1e14 : 0) + all[b].at - (all[a].own ? 1e14 : 0) - all[a].at).slice(BOOK_MAX).forEach((k) => delete all[k]);
    Store.set('book', all); return rec;
  }
  /** Who was better: without the bekçi, then fewer drags, then fewer tries. */
  const order = (a, b) => (a.h - b.h) || (a.m - b.m) || (a.t - b.t);
  /** My own result. The first one counts, or the table would only show who had more patience; in the streets the best one does. */
  function note(t, r) {
    const rec = of(t); if (rec.own) return rec; const m = { m: r.moves, t: Math.min(4, Math.max(1, r.tries || 1)), h: r.hints ? 1 : 0, w: r.windows, sol: r.solution, v: r.looks };
    if (!rec.mine || (t.kind === 'ev' && order(m, rec.mine) < 0)) rec.mine = m; return save(rec);
  }
  /** Somebody has begun, or asked the bekçi: it still counts when he goes away and comes back. */
  function tried(t, x) { const rec = of(t), q = [Math.min(9, x.tries), x.helped]; if (String(rec.q) === String(q)) return; rec.q = q; save(rec); }
  /** Friends from a link. */
  function meet(t, rows) {
    const rec = of(t), mine = rec.mine;
    rows.forEach((g) => {
      let name = g.n;
      if (me() && sameName(name, me())) { if (mine && order(g, mine) >= 0) return; name = cleanName(Array.from(name).slice(0, NAME_MAX - 2).join('') + ' 2'); }      // that is me, seen by a friend; or a namesake
      const h = rec.f.find((p) => sameName(p.n, name)), row = { n: name, m: g.m, t: g.t, h: g.h };
      if (!h) rec.f.push(row); else if (order(row, h) < 0) Object.assign(h, row);
    });
    rec.f = rec.f.sort(order).slice(0, 20); return save(rec);
  }
  /** Everybody, best first; equal ones share a place. */
  function table(t) {
    const rec = of(t), list = rec.f.slice(); if (rec.mine) list.push({ n: me() || 'Sen', m: rec.mine.m, t: rec.mine.t, h: rec.mine.h, me: true });
    list.sort((a, b) => order(a, b) || (b.me ? 1 : 0) - (a.me ? 1 : 0)); list.forEach((p, i) => { p.place = i && !order(list[i - 1], p) ? list[i - 1].place : i + 1; }); return list;
  }

  /* ---------- what is said about it ------------------------------------------------------------------------------------- */
  /** Me against one friend, in one or two short sentences. */
  function duelText(mine, r) {
    const o = order(mine, r);
    if (!o) return 'İkiniz de ' + mine.m + ' hamle. Berabere, duvara vurmak yok.';
    if (mine.h !== r.h) return o < 0 ? r.n + ' bekçiye sormuş, sen sormadın. Üst kat senin.' : 'Sen bekçiye sordun, ' + r.n + ' sormadı. Üst kat onun.';
    if (mine.m === r.m) return o < 0 ? 'İkiniz de ' + mine.m + ' hamle, ama sen daha az denedin. Üst kat senin.' : 'İkiniz de ' + mine.m + ' hamle, ama ' + r.n + ' daha az denedi. Üst kat onun.';
    return r.n + ' ' + r.m + ', sen ' + mine.m + ' hamle. ' + (o < 0 ? 'Üst kat senin.' : 'Üst katta artık o oturuyor.');
  }
  /** One line about the friends before the house is tried. */
  function guestText(t) {
    const rec = of(t), best = rec.f.slice().sort(order)[0]; if (!best) return t.kind === 'built' && !rec.own ? t.by + ' yaptı. Bakalım çözebilecek misin?' : '';
    return best.n + ' herkesi ' + best.m + ' hamlede uyuttu. Sen kaçta?';
  }
  function message(t) {
    const rec = of(t), mine = rec.mine, code = encode(t, mine ? [Object.assign({ n: me() || 'Komşu' }, mine)].concat(rec.f.filter((p) => !sameName(p.n, me() || 'Komşu')).slice(0, ROWS_MAX - 1)) : rec.f), head = 'Üst komşu, ' + nameOf(t) + ': '; let text;
    if (rec.own || !mine) text = 'Üst komşu: sana bir apartman yaptım, adı ' + nameOf(t) + '. Kiracılar kapıda bekliyor. Herkesi uyutabilir misin?';
    else if (rec.f.length === 1) {
      const r = rec.f[0], o = order(mine, r); text = head + r.n + ', ' + (!o ? 'ikimiz de ' + mine.m + ' hamlede uyuttuk. Duvara vurma, berabere.' : mine.h !== r.h ? (o < 0 ? 'sen bekçiye sormuşsun, ben sormadım. Üst kat benim.' : 'ben bekçiye sordum, sen sormadın. Üst kat senin olsun.')
        : mine.m === r.m ? 'ikimiz de ' + mine.m + ' hamlede uyuttuk, ama ' + (o < 0 ? 'ben daha az denedim. Üst kat benim.' : 'sen daha az denedin. Üst kat senin olsun.') : 'sen ' + r.m + ' hamlede uyuttun, ben ' + mine.m + ' hamlede. ' + (o < 0 ? 'Üst kat benim.' : 'Üst kat şimdilik senin.'));
    } else text = head + (mine.h ? 'bekçiyle birlikte herkesi ' + mine.m + ' hamlede uyuttuk. Sen kaçta?' : mine.w === 3 && mine.t === 1 ? 'herkesi tek seferde uyuttum, ' + mine.m + ' hamle. Sen kaçta?' : 'herkesi ' + mine.m + ' hamlede uyuttum. Sen kaçta?');
    const link = address() + '#' + code; return { code, link, text, all: text + '\n' + link };
  }
  /** The address friends should open: this page if it lives on github.io, else the public one. */
  function address() { try { if (/^https?:$/.test(location.protocol) && /(^|\.)github\.io$/i.test(location.hostname)) return location.origin + location.pathname; } catch (e) { /* no address of our own */ } return SHARE_URL; }

  /* ---------- a picture of the night ---------------------------------------------------------------------------------------- */
  function picture(t) {
    const { INK, PAPER, disc, box, words, measure } = Draw, rec = of(t), level = levelOf(t), sol = (rec.mine && rec.mine.sol) || level.sol, W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    c.fillStyle = '#251848'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,246,230,.8)'; for (let i = 0; i < 60; i++) c.fillRect((i * 197.3 + 31) % W, 240 + (i * 113.7 + 17) % (H * 0.52), 5, 5);
    disc(c, 930, 130, 62, '#fff3cf'); disc(c, 902, 114, 56, '#251848');
    const ground = 1130, top = 250; let w = 720, h = House.miniHeight(level, w); if (h > ground - top) { w *= (ground - top) / h; h = ground - top; }
    c.fillStyle = 'rgba(120,80,170,.22)'; for (let x = -20, i = 0; x < W; i++) { const bw = 110 + (i * 61) % 90, bh = 220 + (i * 137) % 330; c.fillRect(x, ground - bh, bw - 10, bh); x += bw; }
    c.fillStyle = '#4a3360'; c.fillRect(0, ground - 6, W, H); c.fillStyle = '#3b2950'; c.fillRect(0, ground - 6, W, 12);
    House.mini(c, (W - w) / 2, ground - h, w, level, sol, { style: styleOf(t), night: 1, looks: rec.mine ? rec.mine.v : '', windows: rec.mine ? rec.mine.w : 3 });
    const fit = (s, x, y, size, color, max, align) => { while (size > 20 && measure(c, s, size) > max) size -= 2; words(c, s, x, y, size, color, { align }); };
    fit('Üst komşu', 70, 120, 92, PAPER, 700, 'left'); fit(t.kind === 'day' ? dateText(t.day) + ', ' + level.name : t.kind === 'ev' ? t.nr + '. ev, ' + level.name : level.name, 70, 204, 46, '#ffd34d', 760, 'left');
    box(c, 70, 1195, W - 140, 104, 26, PAPER); fit(rec.mine ? (rec.mine.h ? 'Bekçiyle birlikte ' + rec.mine.m + ' hamlede uyuttuk.' : 'Herkesi ' + rec.mine.m + ' hamlede uyuttum. Sen kaçta?') : 'Herkesi uyutabilir misin?', W / 2, 1247, 54, INK, W - 200);
    return cv;
  }
  /** Can this phone hand over pictures at all? Asked before the sheet opens, so that no button appears later under a finger. */
  function canPicture() { try { return typeof File === 'function' && !!navigator.share && !!navigator.canShare && navigator.canShare({ files: [new File([new Uint8Array(1)], 'ust-komsu.png', { type: 'image/png' })] }); } catch (e) { return false; } }
  /** The picture as a file, or null. */
  function pictureFile(t) {
    return new Promise((done) => {
      try {
        picture(t).toBlob((b) => done(b ? new File([b], 'ust-komsu.png', { type: 'image/png' }) : null), 'image/png');
      } catch (e) { done(null); }
    });
  }

  /* ---------- sending ---------------------------------------------------------------------------------------------------------- */
  /** The name of the player, asked when it is needed for the first time. Resolves with the name or null. */
  async function askName(t) {
    if (me()) return me(); const others = t ? of(t).f.map((p) => p.n) : [];
    const input = App.el('input', { type: 'text', maxlength: NAME_MAX, autocomplete: 'given-name', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'Adın ya da lakabın', 'aria-label': 'Adın' }), wrong = App.el('p', { class: 'wrong', role: 'alert' });
    const check = () => { const n = niceName(input.value, NAME_MAX, true), twin = others.find((x) => sameName(x, n)); wrong.textContent = !n ? 'Bir ad yaz, lakap da olur.' : twin ? 'Listede bir ' + twin + ' daha var. Bir harf ekle.' : ''; if (wrong.textContent) { input.focus(); return false; } Store.set('name', n); return true; };
    const r = await App.ask({ title: 'Zilde ne yazsın?', text: 'Arkadaşların bu adı görecek.', body: [input, wrong], focus: input, buttons: [{ id: 'ok', label: 'Tamam', check }, { id: '', label: 'Vazgeç' }] });
    return r === 'ok' ? me() : null;
  }
  /** Copies the text. Where that is not allowed, it is at least selected. */
  async function copy(field) {
    const mark = () => { field.focus({ preventScroll: true }); field.select(); try { field.setSelectionRange(0, field.value.length); } catch (e) { /* selected anyway */ } };
    mark(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* not allowed here */ }
    if (!ok) { try { await navigator.clipboard.writeText(field.value); ok = true; } catch (e) { /* not allowed either */ } }
    if (ok) { App.toast('Kopyalandı. Arkadaşına yapıştır.'); Sound.play('glad'); } else { mark(); App.toast('Yazı seçili. Uzun basıp kopyala.'); }
  }
  /** The sheet: what is sent, and the ways the phone offers. */
  async function send(t) {
    if (!(await askName(t))) return false; const { el, btn } = App, m = message(t), field = el('textarea', { readonly: true, rows: 4, 'aria-label': 'Gidecek mesaj' }); field.value = m.all;
    let framed = true; try { framed = window.top !== window; } catch (e) { /* in somebody else's frame */ }
    let can = !framed && typeof navigator.share === 'function'; try { if (can && navigator.canShare) can = navigator.canShare({ text: m.all }); } catch (e) { can = false; }
    const share = async (what) => { try { await navigator.share(what); } catch (e) { if (!e || e.name !== 'AbortError') copy(field); } };      // he may simply have changed his mind
    const list = el('div', { class: 'ways' }), copyIt = btn('Kopyala', can ? 'plain' : 'main', () => copy(field), { 'data-id': 'copy' });
    if (can) list.append(btn('Gönder', 'main', () => share({ text: m.all }), { 'data-id': 'share' }), copyIt); else list.append(copyIt);
    if (!framed && canPicture()) { let file = null; const b = btn('Gece resmini gönder', 'plain wide', () => { if (file) share({ files: [file], text: m.all }); }, { 'data-id': 'picture', disabled: true }); list.append(b); setTimeout(() => pictureFile(t).then((f) => { file = f; b.disabled = !f; }), 60); }
    requestAnimationFrame(() => { if (field.isConnected) field.style.height = Math.min(field.scrollHeight, Math.max(96, window.innerHeight * 0.3)) + 'px'; });
    await App.ask({ title: of(t).own ? 'Anahtarı yolla' : 'Arkadaşına yolla', text: 'Linki açan aynı evi çözer, sonra sana karşılık verir.', body: [field, list], buttons: [{ id: '', label: 'Kapat' }], quiet: true }); return true;
  }

  return { HOUSE_MAX, cleanName, niceName, sameName, me, askName, dateOf, dateText, hash, encode, decode, valid, key, levelOf, met, styleOf, book, of, save, note, tried, meet, table, order, duelText, guestText, message, address, picture, send };
})();

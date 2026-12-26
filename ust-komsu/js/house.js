/* The house: where every flat lies, the picture that never moves, and what travels through it.
   Nothing here knows about the finger or the clock of the game: everything gets what it needs as an argument.
   What belongs to a tenant (stove, bath tub, armchair) is not here but in people.js: it moves in with him. */
const House = (function () {
'use strict';
const { TAU, INK, PAPER, RED, HUE, clamp, lerp, mix, dark, rr, poly, line, arc, words, measure, glyph } = Draw;
/* A radius or a width below zero would stop the whole picture, and in a very small house one is quickly there. */
const box = (c, x, y, w, h, r, col) => { if (w > 0 && h > 0) Draw.box(c, x, y, w, h, r, col); }, disc = (c, x, y, r, col) => { if (r > 0) Draw.disc(c, x, y, r, col); }, oval = (c, x, y, a, b, col, rot) => { if (a > 0 && b > 0) Draw.oval(c, x, y, a, b, col, rot); };

/* ---------- the six streets --------------------------------------------------------------------------- */
/* sky and haze by day; far and near: what stands behind; wall, edge (its shady side), seam (its grain), trim; roof, roof2;
   base: the plinth; pave: where people wait; road: below that. By night everything gets the same violet, made by the game. */
const STYLES = [
  { name: 'Ahşap ev', sky: '#f4aa9a', haze: '#fbd0ae', far: '#dc9490', near: '#c67a80', wall: '#b9674a', edge: '#873f35', seam: '#a45740', trim: '#fbe6c4', roof: '#7d3543', roof2: '#5f2538', base: '#a7938c', pave: '#b08a88', road: '#8c5f6b',
    papers: [['#f8e3c0', '#efd2a2'], ['#dfe6d2', '#cbd8ba'], ['#f5d6c6', '#ecc2ae'], ['#e6dcec', '#d5c6de'], ['#f5e7b6', '#ead593'], ['#d3e3e2', '#bcd3d2']], curtains: ['#c8503f', '#4d8fa0', '#d99a2b', '#7d68b0'] },
  { name: 'Sarı apartman', sky: '#f3a78c', haze: '#fbcb98', far: '#dd8f84', near: '#c97a7e', wall: '#fcd25c', edge: '#d3942f', seam: '#f1bb42', trim: '#fff6e6', roof: '#c8553d', roof2: '#a03c2c', base: '#b9a3a4', pave: '#a87a9a', road: '#8f5f86',
    papers: [['#fbe3bf', '#f3d19c'], ['#d6e6e0', '#bfd8cf'], ['#f6d3cb', '#eebfb4'], ['#dcdcf0', '#c8c8e4'], ['#f4eab8', '#e9da94'], ['#d9e8c8', '#c5daad']], curtains: ['#5a9fb5', '#e2705a', '#6fae6a', '#8d74c4'] },
  { name: 'Bahçeli blok', sky: '#f7bc9b', haze: '#fde0ae', far: '#c9b57e', near: '#94ad62', wall: '#fff6e6', edge: '#cbbf96', seam: '#ece0c4', trim: '#4c8a5a', roof: '#4c8a5a', roof2: '#33664a', base: '#8bb161', pave: '#b89a88', road: '#8b7068',
    papers: [['#e7efd2', '#d3e2b4'], ['#fbe6d0', '#f3d2b0'], ['#dcebe8', '#c3dcd8'], ['#fbeec2', '#f1de9c'], ['#f8dcd6', '#efc6bc'], ['#e6e4f2', '#d2cfe6']], curtains: ['#fff6e6', '#f2b84a', '#f08a78', '#8cc4d0'] },
  { name: 'Köşe apartman', sky: '#f0a3a6', haze: '#f8cdbd', far: '#c98a9c', near: '#8fa6b8', wall: '#8fcdc4', edge: '#549089', seam: '#78b9af', trim: '#fff6e6', roof: '#2f5f86', roof2: '#214867', base: '#8b93a8', pave: '#9b88aa', road: '#775f8c',
    papers: [['#fbe3bf', '#f0c98e'], ['#d8e4f0', '#b9cde0'], ['#f6d3cb', '#e8ad9f'], ['#e2ecd0', '#c4d8a6'], ['#efe0f0', '#d8bfdc'], ['#f8efc4', '#e8d48a']], curtains: ['#e2705a', '#d99a2b', '#8d74c4', '#35689f'] },
  { name: 'Eski han', sky: '#f2b07e', haze: '#fbd79a', far: '#d69a72', near: '#bd8064', wall: '#dcc39a', edge: '#a38257', seam: '#bfa274', trim: '#f5e4c2', roof: '#8d97a8', roof2: '#6b7488', base: '#a99070', pave: '#b99a82', road: '#93715f',
    papers: [['#f3e2c2', '#e6cfa6'], ['#cfe0dc', '#b4cdc8'], ['#f0cfb4', '#e4b996'], ['#dcd6ea', '#c7bfdc'], ['#ece6bc', '#dcd397'], ['#e8d2ce', '#d8bab4']], curtains: ['#a8453a', '#4f7a6a', '#d99a2b', '#5b3fa8'] },
  { name: 'Yeni site', sky: '#eba2bd', haze: '#f9cbd2', far: '#d9a3c6', near: '#c08fbc', wall: '#f7f8ff', edge: '#a9b4da', seam: '#dfe5f6', trim: '#38d0e0', roof: '#4f5688', roof2: '#383d68', base: '#6d74a8', pave: '#ab9ec4', road: '#7f6ea0',
    papers: [['#eef1fb', '#dde4f6'], ['#e2f3f1', '#cce8e5'], ['#fbe9ee', '#f5d6df'], ['#f1ecfa', '#e1d8f3'], ['#fbf3dc', '#f3e6bd'], ['#e4effa', '#cfe2f4']], curtains: ['#5f86c8', '#e2705a', '#2a9d8f', '#d99a2b'] }
];
const style = (n) => STYLES[((n || 0) % STYLES.length + STYLES.length) % STYLES.length];
const chance = (n, seed) => { const v = Math.sin(n * 127.1 + (seed || 0) * 3.7) * 43758.5; return v - Math.floor(v); };

/* ---------- the notice at the entrance ------------------------------------------------------------------ */
const NOTICE = {
  'Zıp zıp': 'Topu keseriz', 'İkişer ikişer': 'Kapıyı çarpma, ev eski', 'Balık kokusu': 'Bugün yine balık var', 'Eski kiracı': 'Kırk yıldır aynı kira', 'Kedi nereye?': 'Dikkat kedi var',
  'Kedi merdiveni': 'Merdivende öncelik kedinin', 'Geçit': 'Burası yol değil, ev', 'Boş daire': 'Az kullanılmış, az gıcırtılı', 'Gündüz uykusu': 'Zile basma, yan komşuya bas', 'Üç kedi, iki tava': 'Kediye borç mama verilmez',
  'Konser katı': 'İstek parça alınmaz', 'İki saz': 'Nakarata herkes katılır', 'Asansör': 'Asansör 4 kişilik, 5 kediliktir', 'Duvarın öte yanı': 'Duvara vurma, duyuyoruz', 'Oynak zemin': 'Sallanan avize satılıktır',
  'Halay başı': 'Halaya giren aidat öder', 'Ters ninni': 'Lütfen gürültü yapınız', 'Gürültülü ninni': 'Fısıldamak yasaktır', 'Çatıda top yok': 'Çatıya kaçan top çatınındır', 'Üst kat konseri': 'Konser beleş, aidat değil',
  'Damlaya damlaya': 'Şemsiyesiz girmeyin', 'Ördek evi': 'Ördek de aidat öder', 'Ördek şemsiye': 'Yüzme bilen zile bassın', 'Kalın beton': 'Matkaplı komşu kendini bilir', 'Betonlu ninni': 'Beton sağlam, sinirler değil',
  'Kızgın yağ': 'Sıçrayan yağ, akan su yasak', 'Kırk halı': 'Ayakkabını çıkar da gel', 'Bekir’in tavanı': 'Tavan akar, komşuluk kalır', 'Vurdumduymaz': 'Duyan duymayana söylesin', 'Halılar kuru kalsın': 'Islak ayakla halıya basılmaz',
  'Sazsız düğün': 'Veresiye yok, dedikodu var', 'Paşa sussun': 'Papağana kötü söz öğretmeyin', 'Merdiven havası': 'Sepeti sarkıt, ekmek gelsin', 'Eski kiracılar': 'Eski kiracı, eski kira', 'Düğün evi': 'Bu köşede düğün bitmez',
  'Üç papağan': 'Papağanın dediği fiyat geçmez', 'Üç Can': 'Top bizde, camı getir', 'Bir çocuk üç dede': 'Dedelere bağırarak söyleyin', 'Çatıdaki halı': 'Halı çatıda, sebebini sorma', 'Köşe bucak': 'Köşeyi dönen ekmek alsın',
  'Hav hav': 'Köpek ısırmaz, sadece anlatır', 'Köpekli ninni': 'Kemik bırakan geri alamaz', 'Balıktan ninniye': 'Han eski, çay taze', 'Aydınlık': 'Aydınlığa konuşma, yayılır', 'Karşı daire': 'Karşı komşu her şeyi görür',
  'Kokunun yolu': 'Kokuyu takip et, tava orada', 'Beton para etmez': 'Dedikodu aydınlıktan geçer', 'Can mı, köpek mi?': 'Havlayan bizden değil', 'Kuyu gibi': 'Anahtarı düşüren aşağı insin', 'Hanın köpekleri': 'Deve park edilmez',
  'Beşik': 'Zile basan ninni söyler', 'İki beşik': 'Bebek arabası çekilir', 'Dede ile bebek': 'Kural 48: Kuralları oku', 'Biri dışarıda': 'Misafir otoparkı doludur', 'Tek çiçekçi': 'Çimlere basan sular',
  'Köpekli beşik': 'Köpeğe selam vermeden geçme', 'Teyze mi bebek mi': 'Ağlayan da oynayan da bizden', 'Yedi ayrı dert': 'Şikâyetler cuma günü unutulur', 'Nöbetçi': 'Güvenlik uyuyor, sessiz geçin', 'Son daire': 'Yer kalmadı ama çay var'
};
/* For houses without a line of their own: first what fits somebody who lives there, then what fits every house. */
const NOTICES = { k: ['Topu keseriz', 'Top bizde, camı getir'], s: ['Zile basma, yan komşuya bas', 'Gündüz uyuyanı uyandırma'], f: ['Bugün yine balık var', 'Tava bizim, koku sizin'], l: ['İpteki çorabı alan geri getirsin', 'Mandal emanettir'], c: ['Dikkat kedi var', 'Kediye borç mama verilmez'],
  m: ['İstek parça alınmaz', 'Nakarata herkes katılır'], d: ['Halaya giren aidat öder', 'Sallanan avize satılıktır'], w: ['Çimlere basan sular', 'Şemsiyesiz girmeyin'], o: ['Ördek de aidat öder', 'Yüzme bilen zile bassın'], g: ['Dedeye el sallayıp geçin', 'Lütfen gürültü yapınız'],
  h: ['Ayakkabını çıkar da gel'], p: ['Papağana kötü söz öğretmeyin', 'Papağanın dediği doğru değil'], x: ['Köpek ısırmaz, sadece anlatır', 'Kemik bırakan geri alamaz'], e: ['Zile basan ninni söyler', 'Bebek arabası çekilir'],
  any: ['Zil bozuk, bağır', 'Reklam atma, börek at', 'Aidatını öde, selamını al', 'Paspasın altında anahtar yok', 'Ödünç merdiven geri gelsin', 'Yönetici evde yok, hiç olmadı', 'Park eden çaya kalır', 'Veresiye yok, dedikodu var', 'Duyan duymayana söylesin'] };
function notice(level) {
  if (level.notice !== undefined) return level.notice; if (NOTICE[level.name]) return NOTICE[level.name];
  let h = 5; const cast = [...new Set((level.rows.join('') + (level.who || '')).replace(/[^a-z]/g, ''))].filter((x) => NOTICES[x]); for (const ch of level.name + level.rows.join() + level.who) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const list = h % 3 && cast.length ? NOTICES[cast[(h >>> 3) % cast.length]] : NOTICES.any; return list[(h >>> 7) % list.length];
}

/* ---------- where everything is ------------------------------------------------------------------------ */
/** Fits a house into q = { x, y, w, h, top, foot, side, most }: top / foot are kept free for the roof and the ground,
    side at the left and right, most is the greatest height of a flat. The plinth with its notice grows if the flats can spare it. */
function layout(level, b, q) {
  const R = b.R, C = b.C, gaps = new Array(C).fill(0), side = Math.max(q.side === undefined ? 12 : q.side, q.w > 340 ? 17 : 14);
  if (level.lift !== undefined) gaps[level.lift] = 0.4;
  if (level.shaft !== undefined) gaps[level.shaft] = 0.46;
  const extra = gaps.reduce((s, x) => s + x, 0), foot = Math.max(q.foot, Math.min(32, q.foot + Math.max(0, (q.h - q.top - q.foot) / R - 80) * 0.7));
  let ch = Math.min((q.h - q.top - foot) / R, q.most || 168); const cw = Math.min((q.w - side * 2) / (C + extra), ch * (q.broad || 1.42)); ch = Math.min(ch, cw * 1.2);
  const hw = cw * (C + extra), left = [0]; for (let c = 0; c < C; c++) { gaps[c] *= cw; left.push(left[c] + cw + gaps[c]); }
  const y1 = q.y + q.h - foot, hc = Math.min(ch * 0.7, cw * 0.86); People.span = (cw - Math.max(4, ch * 0.075) * 1.1) / hc * 50;                   // how much wall there is beside a tenant, for his furniture
  return { level, b, R, C, cw, ch, hw, gaps, left, x0: q.x + (q.w - hw) / 2, y1, y0: y1 - R * ch, foot, sl: Math.max(4, ch * 0.075), hc, box: q };
}
const colX = (G, c) => G.x0 + G.left[c];
function rect(G, i) { const r = Math.floor(i / G.C), c = i % G.C; return { x: colX(G, c), y: G.y0 + r * G.ch, w: G.cw, h: G.ch, r, c }; }
/** The height where feet stand. */
function floorOf(G, i) { const q = rect(G, i); return q.y + q.h - (G.b.slab[i] ? G.sl * 1.5 : G.sl * 0.5); }
const isOpen = (G, r, c) => r >= 0 && r < G.R && c >= 0 && c < G.C && G.b.open[r * G.C + c];

/* ---------- the street behind and in front ------------------------------------------------------------------ */
/** o: { W, H, style, seed, bench: rectangle where people wait, wide }. Without a style it waits until paint() knows one. */
function street(c, G, o) { if (o.style === undefined) G.street = o; else scenery(c, G, o, style(o.style)); }
function tree(c, x, y, h, tone) { c.fillStyle = dark(tone, 0.3); c.fillRect(x - h * 0.035, y - h * 0.4, h * 0.07, h * 0.4); disc(c, x, y - h * 0.62, h * 0.3, tone); disc(c, x - h * 0.2, y - h * 0.46, h * 0.2, tone); disc(c, x + h * 0.21, y - h * 0.48, h * 0.21, dark(tone, 0.09)); }
function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,246,230,.5)'; c.beginPath(); rr(c, x - s, y - s * 0.16, s * 2, s * 0.34, s * 0.17); rr(c, x - s * 0.55, y - s * 0.4, s, s * 0.5, s * 0.25); c.fill(); }
function scenery(c, G, o, st) {
  const n = STYLES.indexOf(st), W = o.W, yg = G.y1 + G.foot, tall = G.y1 - G.y0, seed = o.seed || 0, luck = (i) => chance(i, seed + 5), u = clamp(tall / 380, 0.55, 1.25);
  c.globalAlpha = 0.55; oval(c, W * 0.42, yg, W * 0.95, tall * 0.62 + 40, st.haze); c.globalAlpha = 1;
  cloud(c, W * (0.08 + luck(1) * 0.2), G.y0 - 8 + luck(2) * tall * 0.3, 34 * u); cloud(c, W * (0.62 + luck(3) * 0.14), G.y0 + tall * (0.12 + luck(4) * 0.2), 27 * u);
  const row = (from, step, f) => { for (let x = from, i = 0; x < W + 40; i++) x += f(x, i) || step; };
  if (n === 0) {                                            // an old quarter climbing a hill
    row(-20, 0, (x, i) => { const w = (42 + luck(i) * 26) * u, h = tall * (0.34 + luck(i + 30) * 0.3) + 30, y = yg - h, k = i % 2 ? st.far : mix(st.far, st.near, 0.45); c.fillStyle = k; c.fillRect(x, y, w, h); poly(c, [[x - 5, y + 1], [x + w * 0.5, y - w * 0.36], [x + w + 5, y + 1]], dark(k, 0.14)); c.fillStyle = mix(k, '#ffffff', 0.22); for (let r = 0; r < 3; r++) [0.2, 0.6].forEach((e) => c.fillRect(x + w * e, y + 14 + r * 26 * u, w * 0.18, 11 * u)); return w + 3; });
    [0.05, 0.5, 0.95].forEach((k, i) => { const h = tall * (0.5 + luck(i + 60) * 0.2) + 40; oval(c, W * k, yg - h * 0.5, 11 * u, h * 0.5, mix(st.near, '#7a7a62', 0.35)); });
  } else if (n === 1) {                                     // the city with its tanks and aerials
    row(-10, 0, (x, i) => { const w = (46 + luck(i) * 40) * u, h = tall * (0.35 + luck(i + 40) * 0.42) + 30, y = yg - h; c.fillStyle = i % 2 ? st.far : mix(st.far, st.near, 0.5); c.fillRect(x, y, w - 4, h); if (luck(i + 9) > 0.5) { c.fillRect(x + w * 0.3, y - 16, 2.4, 16); c.fillRect(x + w * 0.3 - 7, y - 14, 16, 2); c.fillRect(x + w * 0.3 - 5, y - 9, 12, 2); } else { c.fillRect(x + w * 0.42, y - 8, 2, 8); c.fillRect(x + w * 0.68, y - 8, 2, 8); box(c, x + w * 0.38, y - 18, w * 0.4, 12, 3, c.fillStyle); } c.fillStyle = 'rgba(255,240,200,.3)'; for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) if (luck(i * 31 + r * 5 + k) > 0.42) c.fillRect(x + w * (0.14 + k * 0.27), y + 12 + r * 19 * u, w * 0.14, 8 * u); return w; });
  } else if (n === 2) {                                     // hills and big trees
    oval(c, W * 0.15, yg + 20, W * 0.55, tall * 0.5 + 20, st.far); oval(c, W * 0.95, yg + 30, W * 0.6, tall * 0.64 + 20, mix(st.far, st.near, 0.4));
    row(-6, 0, (x, i) => { tree(c, x, yg, (tall * (0.42 + luck(i) * 0.34) + 40), i % 3 ? st.near : mix(st.near, '#4c8a5a', 0.4)); return (46 + luck(i + 7) * 34) * u; });
  } else if (n === 3) {                                     // the sea at the end of the street, with a ferry
    const sea = yg - tall * 0.42; oval(c, W * 0.22, sea + 4, W * 0.36, tall * 0.13, st.far); oval(c, W * 0.8, sea + 4, W * 0.4, tall * 0.18, mix(st.far, st.near, 0.3)); c.fillStyle = st.near; c.fillRect(0, sea, W, yg - sea); c.fillStyle = 'rgba(255,246,230,.35)'; for (let i = 0; i < 22; i++) c.fillRect(luck(i) * W, sea + 8 + luck(i + 50) * (yg - sea) * 0.8, 10 + luck(i + 9) * 16, 1.8);
    [[W * 0.05, 1], [W * 0.93, 0.8]].forEach(([x, k]) => { const s = u * k; poly(c, [[x - 32 * s, sea + 6], [x + 34 * s, sea + 6], [x + 26 * s, sea + 18 * s], [x - 27 * s, sea + 18 * s]], '#3f5b80'); box(c, x - 24 * s, sea - 7 * s, 46 * s, 13 * s, 2, PAPER); box(c, x - 14 * s, sea - 15 * s, 22 * s, 9 * s, 2, PAPER); box(c, x + 2 * s, sea - 27 * s, 7 * s, 13 * s, 1, '#ffd34d'); });
    line(c, [[-5, G.y0 + tall * 0.1], [W * 0.5, G.y0 + tall * 0.17], [W + 5, G.y0 + tall * 0.08]], 1.2, 'rgba(46,26,64,.3)');
  } else if (n === 4) {                                     // an aqueduct
    const h = tall * 0.56 + 30, w = 58 * u, y = yg - h; c.fillStyle = st.far; c.beginPath(); c.rect(-5, y, W + 10, h); for (let x = -20; x < W + 20; x += w) { c.moveTo(x + 9, yg); c.lineTo(x + w - 9, yg); c.lineTo(x + w - 9, y + h * 0.62); c.arc(x + w / 2, y + h * 0.62, w / 2 - 9, 0, Math.PI, true); c.closePath(); c.moveTo(x + 11, y + h * 0.4); c.lineTo(x + w - 11, y + h * 0.4); c.lineTo(x + w - 11, y + h * 0.24); c.arc(x + w / 2, y + h * 0.24, w / 2 - 11, 0, Math.PI, true); c.closePath(); } c.fill('evenodd');
    c.fillStyle = dark(st.far, 0.12); c.fillRect(-5, y - 4, W + 10, 5); [0.03, 0.97].forEach((k, i) => { const t = tall * (0.62 + i * 0.12); oval(c, W * k, yg - t * 0.5, 15 * u, t * 0.52, '#b09a66'); oval(c, W * k + 4 * u, yg - t * 0.48, 10 * u, t * 0.44, '#a08c5c'); });
  } else {                                                  // one tower like the other, and the crane is still there
    row(-26, 0, (x, i) => { const w = 54 * u, h = tall * (i % 2 ? 0.86 : 0.7) + 20, y = yg - h; c.fillStyle = mix(st.far, '#ffffff', 0.3); c.fillRect(x, y, w, h); c.fillStyle = st.far; c.fillRect(x + w * 0.78, y, w * 0.22, h); c.fillStyle = st.near; for (let r = 0; r < 14; r++) c.fillRect(x + w * 0.1, y + 10 + r * 20 * u, w * 0.6, 7 * u); return w + 14 * u; });
    const x = W * 0.9, y = G.y0 + tall * 0.05; c.strokeStyle = '#e8a13a'; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(x, yg); c.lineTo(x, y - 12); c.moveTo(x + 22 * u, y); c.lineTo(x - 78 * u, y); c.moveTo(x + 20 * u, y); c.lineTo(x, y - 12); c.lineTo(x - 60 * u, y); c.moveTo(x - 62 * u, y); c.lineTo(x - 62 * u, y + 22); c.stroke(); box(c, x + 13 * u, y, 11 * u, 13 * u, 1, '#b9772a');
  }
  // the ground
  c.fillStyle = st.road; c.fillRect(0, yg - 1, W, o.H); if (o.wide) { c.fillStyle = dark(st.road, 0.14); c.fillRect(0, yg - 1, W, 5); return; }
  const h = o.bench.y + o.bench.h - yg + 6; c.fillStyle = st.pave; c.fillRect(0, yg - 1, W, h); c.fillStyle = dark(st.pave, 0.16); c.fillRect(0, yg - 1, W, 3); c.fillRect(0, yg + h - 6, W, 5); c.fillStyle = 'rgba(46,26,64,.09)';
  if (n === 0) for (let r = 0; r * 15 < h - 8; r++) for (let x = (r % 2) * 12 - 6; x < W; x += 24) { c.beginPath(); c.arc(x, yg + 12 + r * 15, 10.5, Math.PI * 1.08, TAU * 0.96); c.arc(x, yg + 12 + r * 15, 9, TAU * 0.96, Math.PI * 1.08, true); c.fill(); }
  else if (n === 1) for (let x = 10; x < W; x += 58) c.fillRect(x, yg, 2, h - 6);
  else if (n === 2) { for (let i = 0; i < 34; i++) { const x = luck(i) * W, y = yg + 14 + luck(i + 70) * (h - 34); c.beginPath(); c.ellipse(x, y, 13 + luck(i + 3) * 9, 5 + luck(i + 5) * 3, 0, 0, TAU); c.fill(); } c.fillStyle = '#7fa65a'; for (let x = 0; x < W; x += 9) { const g = 5 + chance(x, seed) * 5; c.beginPath(); c.moveTo(x - 6, yg + 4); c.lineTo(x + 1, yg + 4 - g); c.lineTo(x + 8, yg + 4); c.fill(); } }
  else if (n === 3) for (let r = 0; r * 20 < h - 8; r++) { c.fillRect(0, yg + r * 20 + 2, W, 1.6); for (let x = (r % 2) * 20 - 8; x < W; x += 40) c.fillRect(x, yg + r * 20 + 2, 1.6, 20); }
  else if (n === 4) for (let r = 0, y = yg + 3; y < yg + h - 8; r++) { const d = 22 + chance(r, seed) * 10; for (let x = -chance(r + 9, seed) * 50; x < W;) { const w = 46 + chance(r * 7 + x, seed) * 46; box(c, x + 2, y + 2, w - 4, d - 4, 6, 'rgba(46,26,64,.055)'); x += w; } y += d; }
  else { for (let x = -40; x < W + 40; x += 74) poly(c, [[x, yg], [x + 2, yg], [x - 26, yg + h - 6], [x - 29, yg + h - 6]], 'rgba(46,26,64,.09)'); poly(c, [[W * 0.62, yg], [W * 0.74, yg], [W * 0.6, yg + h - 6], [W * 0.46, yg + h - 6]], 'rgba(255,255,255,.16)'); }
}

/* ---------- the picture that never moves ------------------------------------------------------------------ */
/** The whole house without people. o: { style, name: painted on the roof, seed, left, right: limits for the name } */
function paint(c, G, o) {
  o = o || {}; const st = style(o.style), seed = o.seed || 0; if (G.street) scenery(c, G, G.street, st);
  shell(c, G, st, seed); G.b.cells.forEach((i) => flat(c, G, i, st, seed)); awning(c, G, st); roofs(c, G, st, seed); base(c, G, st, notice(G.level)); if (o.name) nameSign(c, G, o);
}
/** Every free outer wall: f(rectangle of the flat, -1 left / 1 right, x of the wall). Not beside a lift or an air shaft. */
function sides(G, f) { G.b.cells.forEach((i) => { const q = rect(G, i); if (!isOpen(G, q.r, q.c - 1) && !(q.c && G.gaps[q.c - 1])) f(q, -1, q.x - 7); if (!isOpen(G, q.r, q.c + 1) && !(q.c < G.C - 1 && G.gaps[q.c])) f(q, 1, q.x + q.w + 7); }); }
function shell(c, G, st, seed) {
  const b = G.b, sl = G.sl, n = STYLES.indexOf(st), each = (f) => b.cells.forEach((i) => f(rect(G, i), i)), u = clamp(G.ch / 110, 0.5, 1.5);
  c.fillStyle = 'rgba(46,26,64,.18)'; c.beginPath(); each((q) => c.rect(q.x + 4, q.y, q.w + 12, q.h + 12)); c.fill();       // one shape: no darker spots where flats meet
  each((q) => { c.fillStyle = st.edge; c.fillRect(q.x - 7, q.y - 7, q.w + 14, q.h + 14); });
  each((q) => { c.fillStyle = st.wall; c.fillRect(q.x - 7, q.y - 7, q.w + 11, q.h + 14); });
  // the grain of the wall between the flats: boards, plaster, ivy, tiles, stones, panels
  c.fillStyle = st.seam;
  each((q, i) => {
    const x2 = q.x + q.w;
    if (n === 0) for (let y = q.y - 4; y < q.y + q.h + 4; y += 6) { c.fillRect(q.x - 7, y, 7 + sl, 1.5); c.fillRect(x2 - sl, y, sl + 4, 1.5); }
    else if (n === 1) { c.fillRect(q.x - 7, q.y - 1.5, q.w + 11, 1.6); }
    else if (n === 3) { for (let y = q.y - 7, k = 0; y < q.y + q.h; y += 9, k++) { c.fillRect(q.x - 7, y, 7 + sl, 1.4); c.fillRect(x2 - sl, y, sl + 4, 1.4); } }
    else if (n === 4) for (let y = q.y - 7, k = 0; y < q.y + q.h + 6; y += 12, k++) { c.fillRect(q.x - 7, y, 7 + sl, 1.6); c.fillRect(x2 - sl, y, sl + 4, 1.6); c.fillRect(q.x - (k % 2 ? 4 : 1), y, 1.6, 12); c.fillRect(x2 + (k % 2 ? 0 : -3), y, 1.6, 12); for (let x = q.x + (k % 2) * 14; k < 1 && x < x2; x += 28) c.fillRect(x, q.y - 7, 1.6, 7 + sl); }
    else if (n === 5) { c.fillRect(q.x - 7, q.y - 7, q.w + 11, 2); c.fillStyle = st.trim; c.fillRect(q.x + sl * 0.5, q.y + sl * 0.5 - 3, q.w - sl, 2); c.fillStyle = st.seam; }
  });
  if (n === 0) each((q) => { c.fillStyle = st.trim; for (let k = 0, m = Math.round(q.w / 13); k < m; k++) c.fillRect(q.x + (k + 0.32) * q.w / m, q.y - Math.min(3, sl * 0.4), q.w / m * 0.36, Math.min(6, sl * 0.8)); });      // ends of the beams
  // what hangs on the outer walls
  sides(G, (q, s, x) => {
    const y = q.y, h = q.h, at = (d) => x + s * d, bar = (d, w, y0, h0, col, r) => box(c, s < 0 ? x - d - w : x + d, y0, w, h0, r || 0, col), odd = (q.r + q.c + seed) % 2;
    if (n === 0) {
      const hang = q.r < G.R - 1, d = hang ? 8 * Math.min(u, 1.1) : 0;
      if (hang) { bar(-3, d + 3, y + h * 0.08, h * 0.8, s < 0 ? st.wall : st.edge); bar(d - 1, 2.6, y + h * 0.05, h * 0.86, st.trim, 1); bar(-2, d + 3.6, y + h * 0.05, 3.4, st.trim, 1); bar(-2, d + 3.6, y + h * 0.88, 3.4, st.trim, 1); bar(1.4, d - 4.4, y + h * 0.2, h * 0.36, '#a9d8ea', 1); c.fillStyle = st.trim; for (let k = 0; k < 4 && d > 5; k++) c.fillRect(Math.min(at(1.4), at(d - 3)), y + h * (0.29 + k * 0.08), d - 4.4, 1.3); poly(c, [[at(0), y + h * 0.92], [at(d), y + h * 0.92], [at(0), y + h * 1.06]], st.edge); }
      else bar(-3, 3.4, y - 2, h + 4, st.trim);
    } else if (n === 1) {
      if (odd && h > 46) { const z = 10 * Math.min(u, 1.1), ay = y + h * 0.28; bar(-1, z, ay, z * 1.5, s < 0 ? '#f2f0f6' : '#d9d6e4', 2); disc(c, at(z * 0.42), ay + z * 0.75, z * 0.34, '#8d88a4'); line(c, [[at(2), ay + z * 1.5], [at(2), ay + z * 2.6]], 1.4, '#8d88a4'); }
      else if (h > 46) { const z = 8.4 * Math.min(u, 1.1), dy = y + h * 0.3; line(c, [[at(-1), dy + z * 0.9], [at(3), dy + 2]], 2, '#6f6a86'); oval(c, at(3.6), dy, z * 0.55, z, s < 0 ? '#ffffff' : '#dcd9e8', s * 0.5); disc(c, at(6.4), dy - 1, 1.6, INK); }
    } else if (n === 2) {
      if (odd) { const d = 9 * Math.min(u, 1.1), by = y + h * 0.9; bar(-1, d + 1, by, 4 * u, st.edge, 1); for (let k = 0; k < 3; k++) bar(1 + k * (d - 2) / 2, 1.5, by - h * 0.2, h * 0.2, st.roof2); bar(0, d + 0.6, by - h * 0.21, 2.2, st.roof2); disc(c, at(d * 0.3), by - h * 0.235, 3.4 * u, '#e8574a'); disc(c, at(d * 0.75), by - h * 0.23, 3 * u, '#ff8ca3'); disc(c, at(d * 0.5), by - h * 0.2, 2.6 * u, '#5a9a4a'); }
      else for (let k = 0; k < 9; k++) { const w = k % 2; disc(c, at(-2 + w * 4 - (k % 3)), y + h * (k + 0.4) / 9, (4.4 - (k % 3) * 0.6) * Math.min(u, 1.15), w ? '#86b862' : '#6ba350'); if (k % 4 === 1) disc(c, at(2), y + h * (k + 0.7) / 9, 1.9, '#ff8ca3'); }
    } else if (n === 3) {
      if (q.r === G.R - 1) { if (s > 0) { const z = 9 * Math.min(u, 1.2); line(c, [[at(-2), y + h * 0.5], [at(z), y + h * 0.5]], 1.8, INK); disc(c, at(z * 0.55), y + h * 0.5 + z * 0.9, z * 0.72, RED); disc(c, at(z * 0.55), y + h * 0.5 + z * 0.9, z * 0.4, PAPER); } }
      else { bar(-4, 6, y + h * 0.02, h * 0.96, s < 0 ? st.trim : '#dccfc4', 2); bar(-5, 9, y + h * 0.02, 4, st.trim, 1); bar(-5, 9, y + h * 0.93, 4, st.trim, 1); }
    } else if (n === 4) { for (let k = 0, m = Math.max(3, Math.round(h / 13)); k < m; k++) bar(k % 2 ? -5 : -7, k % 2 ? 5 : 10, y + k * h / m + 1, h / m - 2, s < 0 ? mix(st.wall, '#ffffff', 0.16) : st.edge, 2); if (odd && q.r === G.R - 1) { line(c, [[at(0), y + h * 0.3], [at(8), y + h * 0.3], [at(8), y + h * 0.36]], 2, INK); bar(4.4, 7, y + h * 0.36, 11 * u, '#ffcf5a', 2); } }
    else { const d = 9 * Math.min(u, 1.1), by = y + h * 0.92; bar(-1, d + 1, by, 3, st.edge); c.globalAlpha = 0.75; bar(0, d, by - h * 0.3, h * 0.3, '#a5ecf4', 1); c.globalAlpha = 1; bar(0, d, by - h * 0.31, 1.8, '#ffffff'); }
  });
  if (G.level.lift !== undefined) well(c, G, st, G.level.lift, false);
  if (G.level.shaft !== undefined) well(c, G, st, G.level.shaft, true);
}
/** The lift shaft, or the air shaft that is open at the top. */
function well(c, G, st, col, air) {
  const sl = G.sl, w = G.gaps[col], x = colX(G, col) + G.cw;
  for (let r = 0; r < G.R; r++) {
    if (!isOpen(G, r, col) && !isOpen(G, r, col + 1)) continue;
    const y = G.y0 + r * G.ch, last = r === G.R - 1, top = r === 0 || (!isOpen(G, r - 1, col) && !isOpen(G, r - 1, col + 1));
    c.fillStyle = st.wall; c.fillRect(x, y - 7, w, G.ch + 14);
    const iy = y - (top ? (air ? 7 : 0) : sl), ih = G.ch + (y - iy) - (last ? sl * 0.5 : 0);
    if (!air) {
      box(c, x + sl * 0.5, iy, w - sl, ih, 0, '#4b3f63');
      c.strokeStyle = '#6b5d86'; c.lineWidth = 1.6; [0.3, 0.7].forEach((k) => { c.beginPath(); c.moveTo(x + w * k, iy); c.lineTo(x + w * k, y + G.ch); c.stroke(); });
    } else {
      box(c, x + sl * 0.5, iy, w - sl, ih, 0, '#8d86b4'); c.fillStyle = '#7a72a4'; c.fillRect(x + w - sl * 0.5 - w * 0.2, iy, w * 0.2, ih);
      c.fillStyle = '#6f6797'; c.fillRect(x + w * 0.47, iy, 3, ih); c.fillRect(x + w * 0.47 - 2, y + G.ch * 0.86, 7, 3);
      [-1, 1].forEach((s) => { if (!isOpen(G, r, s < 0 ? col : col + 1)) return; const wx = s < 0 ? x - sl * 0.5 : x + w - sl * 0.5, h = G.ch * 0.26, wy = y + G.ch * 0.36; c.fillStyle = PAPER; c.fillRect(wx - 1, wy - 3, sl + 2, h + 6); c.fillStyle = '#cfe8f2'; c.fillRect(wx, wy, sl, h); });
      if (r % 2 === 0 && G.R > 1) { const ly = y + G.ch * 0.2; line(c, [[x + sl * 0.5, ly], [x + w - sl * 0.5, ly]], 1, INK); c.fillStyle = PAPER; c.fillRect(x + w * 0.24, ly, w * 0.16, G.ch * 0.13); c.fillStyle = '#ff8ca3'; c.fillRect(x + w * 0.6, ly, w * 0.14, G.ch * 0.1); }
    }
  }
}
/* One flat: wallpaper, the window of its street, a lamp. Quiet on purpose, the signs and the people have to win. */
function flat(c, G, i, st, seed) {
  const b = G.b, sl = G.sl, q = rect(G, i), n = STYLES.indexOf(st), x = q.x + sl * 0.5, y = q.y + (q.r && b.slab[i - G.C] ? sl * 1.5 : sl * 0.5), w = q.w - sl, h = floorOf(G, i) - y, pap = st.papers[(q.r * 2 + q.c * 3 + seed) % 6], shop = n === 3 && q.r === G.R - 1 && G.R > 1;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = pap[0]; c.fillRect(x, y, w, h); c.fillStyle = pap[1];
  const g = Math.max(12, h * 0.17), kind = (q.r + q.c * 2 + seed) % 3, grid = (dx, dy, f) => { c.beginPath(); for (let k = 0; k * dx < w + dx; k++) for (let m = 0; m * dy < h + dy; m++) f(x + (k + (m % 2) / 2) * dx, y + m * dy); c.fill(); }, stripes = () => { for (let k = 0; k * g < w; k += 2) c.fillRect(x + k * g, y, g, h); }, dots = () => grid(g * 1.3, g, (px, py) => { c.moveTo(px + g * 0.16, py); c.arc(px, py, g * 0.16, 0, TAU); }), gems = () => grid(g * 1.4, g * 0.9, (px, py) => { c.moveTo(px, py - g * 0.24); c.lineTo(px + g * 0.2, py); c.lineTo(px, py + g * 0.24); c.lineTo(px - g * 0.2, py); c.closePath(); });
  if (G.small) c.fillRect(x, y + h * 0.66, w, h * 0.34);
  else if (n === 0) { if (kind) dots(); else stripes(); c.fillStyle = pap[1]; c.fillRect(x, y + h * 0.66, w, h * 0.34); c.fillStyle = mix(pap[1], '#8a5a3a', 0.24); c.fillRect(x, y + h * 0.65, w, Math.max(2, h * 0.022)); for (let k = 1; k * 11 < w; k++) c.fillRect(x + k * 11, y + h * 0.67, 1.3, h * 0.33); }       // wainscot
  else if (n === 1) (kind === 0 ? stripes : kind === 1 ? dots : gems)();
  else if (n === 2) { if (kind === 1) stripes(); else grid(g * 1.7, g * 1.15, (px, py) => { c.moveTo(px, py); c.quadraticCurveTo(px + g * 0.3, py - g * 0.32, px + g * 0.1, py - g * 0.6); c.quadraticCurveTo(px - g * 0.16, py - g * 0.3, px, py); c.moveTo(px, py); c.quadraticCurveTo(px + g * 0.44, py - g * 0.06, px + g * 0.5, py - g * 0.3); c.quadraticCurveTo(px + g * 0.16, py - g * 0.28, px, py); }); }      // leaves
  else if (n === 3) { if (!shop) { if (kind === 1) stripes(); else if (kind === 2) dots(); c.fillStyle = pap[1]; c.fillRect(x, y + h * 0.6, w, h * 0.4); c.fillStyle = mix(pap[1], INK, 0.16); c.fillRect(x, y + h * 0.59, w, 1.8); } }     // oil paint up to the shoulder
  else if (n === 4) { for (let k = 0; k < 7; k++) { const px = x + chance(i * 9 + k, seed) * w, py = y + (0.1 + chance(i * 5 + k * 3, seed) * 0.75) * h; c.fillRect(px, py, g * 0.9, g * 0.34); c.fillRect(px + g * 0.4, py + g * 0.42, g * 0.8, g * 0.34); } }      // bricks under old plaster
  else { c.fillRect(x + w * (kind ? 0.62 : 0), y, w * 0.38, h); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x, y + sl * 0.1, w, Math.max(2, h * 0.025)); }
  const right = q.c % 2 === 1, cur = st.curtains[(i + seed) % 4];
  if (shop) shelves(c, x, y, w, h, i + seed, pap[1]);
  else if (n === 0) {                                       // the bay: three narrow sashes, lattice below, a cushioned bench
    const ww = Math.min(w * 0.42, h * 0.62), wx = right ? x + w * 0.96 - ww : x + w * 0.04, wy = y + h * 0.15, wh = h * 0.4, s = ww / 3; box(c, wx - 3, wy - 3, ww + 6, wh + 6, 2, st.trim); for (let k = 0; k < 3; k++) { box(c, wx + k * s + 1.5, wy + 1, s - 3, wh - 2, 1, '#a9d8ea'); c.fillStyle = '#d9a878'; c.fillRect(wx + k * s + 1.5, wy + wh * 0.52, s - 3, wh * 0.48 - 1); }
    if (!G.small) { c.save(); c.beginPath(); c.rect(wx, wy + wh * 0.52, ww, wh * 0.48); c.clip(); c.strokeStyle = 'rgba(122,70,44,.55)'; c.lineWidth = 1; c.beginPath(); for (let k = -8; k < 22; k++) { c.moveTo(wx + k * 5, wy + wh * 0.5); c.lineTo(wx + k * 5 + wh * 0.5, wy + wh); c.moveTo(wx + k * 5 + wh * 0.5, wy + wh * 0.5); c.lineTo(wx + k * 5, wy + wh); } c.stroke(); c.restore(); }
    c.fillStyle = cur; c.fillRect(wx - 4, wy - 5, ww + 8, Math.max(4, h * 0.05)); const sy = y + h * 0.7; box(c, wx - 2, sy, ww + 4, h * 0.1, 3, mix(cur, pap[0], 0.35)); c.fillStyle = mix('#8a5a3a', pap[1], 0.35); c.fillRect(wx, sy + h * 0.1, ww, h * 0.2);
  } else if (n === 2) {                                     // the door to the balcony, with the tree in front of it
    const ww = Math.min(w * 0.32, h * 0.42), wx = right ? x + w * 0.93 - ww : x + w * 0.07, wy = y + h * 0.17, wh = h - h * 0.17; box(c, wx - 3, wy - 3, ww + 6, wh + 6, 2, '#ffffff'); c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip(); c.fillStyle = '#bfe3ea'; c.fillRect(wx, wy, ww, wh); disc(c, wx + ww * 0.72, wy + wh * 0.32, ww * 0.5, '#9cc67c'); disc(c, wx + ww * 0.2, wy + wh * 0.5, ww * 0.38, '#8bba6c');
    c.fillStyle = st.roof2; c.fillRect(wx, wy + wh * 0.56, ww, 2); for (let k = 0; k < 6; k++) c.fillRect(wx + (k + 0.4) * ww / 6, wy + wh * 0.56, 1.4, wh * 0.44); [0.2, 0.55, 0.84].forEach((k, z) => disc(c, wx + ww * k, wy + wh * 0.55, ww * 0.1, z % 2 ? '#ffd34d' : '#f0625a')); c.restore(); c.fillStyle = '#ffffff'; c.fillRect(wx + ww / 2 - 1.2, wy, 2.4, wh); c.fillRect(wx, wy + wh * 0.24, ww, 2);
    poly(c, [[wx - 6, wy - 5], [wx + ww * 0.2, wy - 5], [wx + ww * 0.08, wy + wh * 0.5], [wx - 5, wy + wh]], cur); poly(c, [[wx + ww + 6, wy - 5], [wx + ww * 0.84, wy - 5], [wx + ww * 0.95, wy + wh * 0.5], [wx + ww + 5, wy + wh]], dark(cur, 0.1));
  } else if (n === 5) {                                     // glass from wall to wall
    const wx = x + w * 0.07, ww = w * 0.86, wy = y + h * 0.13, wh = h * 0.52; box(c, wx - 3, wy - 3, ww + 6, wh + 6, 2, '#8f9ac6'); c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip(); c.fillStyle = '#c4e6f4'; c.fillRect(wx, wy, ww, wh); c.fillStyle = '#b2d8ec'; [0.08, 0.36, 0.7].forEach((k, z) => c.fillRect(wx + ww * k, wy + wh * (0.34 + z * 0.1), ww * 0.15, wh)); poly(c, [[wx + ww * 0.18, wy + wh], [wx + ww * 0.34, wy], [wx + ww * 0.46, wy], [wx + ww * 0.3, wy + wh]], 'rgba(255,255,255,.55)'); poly(c, [[wx + ww * 0.36, wy + wh], [wx + ww * 0.52, wy], [wx + ww * 0.55, wy], [wx + ww * 0.39, wy + wh]], 'rgba(255,255,255,.55)');
    c.fillStyle = mix(cur, '#ffffff', 0.45); for (let k = 0; k < 4; k++) c.fillRect(right ? wx + ww * 0.62 : wx, wy + k * wh * 0.09, ww * 0.38, wh * 0.06); c.restore(); c.fillStyle = '#8f9ac6'; c.fillRect(wx + ww * 0.33, wy, 1.8, wh); c.fillRect(wx + ww * 0.66, wy, 1.8, wh);
  } else {
    const ww = n === 4 ? Math.min(w * 0.3, h * 0.38) : Math.min(w * 0.34, h * 0.42), wx = x + w * (right ? 0.57 : 0.1), wy = y + h * (n === 4 ? 0.26 : 0.2), wh = n === 3 ? h * 0.52 : n === 4 ? h * 0.42 : ww * 0.95;
    if (n === 4) { const arch = (d, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(wx - d, wy + wh + d); c.lineTo(wx - d, wy + ww * 0.42); c.quadraticCurveTo(wx - d, wy - d, wx + ww / 2, wy - d * 1.6 - ww * 0.12); c.quadraticCurveTo(wx + ww + d, wy - d, wx + ww + d, wy + ww * 0.42); c.lineTo(wx + ww + d, wy + wh + d); c.fill(); }; arch(4, st.edge); arch(1.6, st.trim); arch(-1, '#a9d8ea'); c.strokeStyle = '#7a5a3a'; c.lineWidth = 1.3; c.beginPath(); for (let k = 1; k < 4; k++) { c.moveTo(wx + ww * k / 4, wy + (k === 2 ? -1 : ww * 0.08)); c.lineTo(wx + ww * k / 4, wy + wh); } for (let k = 1; k < 4; k++) { c.moveTo(wx, wy + wh * (0.2 + k * 0.2)); c.lineTo(wx + ww, wy + wh * (0.2 + k * 0.2)); } c.stroke(); box(c, wx - 5, wy + wh + 1, ww + 10, Math.max(3, h * 0.035), 1, st.trim); }
    else {
      box(c, wx - 3, wy - 3, ww + 6, wh + 6, 3, '#fff'); box(c, wx, wy, ww, wh, 1, '#a9d8ea'); if (n === 3) { c.fillStyle = '#8fc6d8'; c.fillRect(wx, wy + wh * 0.62, ww, wh * 0.38); } c.fillStyle = '#fff'; c.fillRect(wx + ww / 2 - 1.2, wy, 2.4, wh); if (n === 3) c.fillRect(wx, wy + wh * 0.26, ww, 2.2);
      poly(c, [[wx - 5, wy - 5], [wx + ww * 0.32, wy - 5], [wx - 1, wy + ww]], cur); poly(c, [[wx + ww + 5, wy - 5], [wx + ww * 0.68, wy - 5], [wx + ww + 1, wy + ww]], dark(cur, 0.12));
      if (n === 3) { c.fillStyle = INK; c.globalAlpha = 0.55; c.fillRect(wx - 5, wy + wh * 0.7, ww + 10, 1.8); for (let k = 0; k < 8; k++) c.fillRect(wx - 3 + k * (ww + 5) / 7, wy + wh * 0.7, 1.2, wh * 0.32); c.fillRect(wx - 5, wy + wh, ww + 10, 2); c.globalAlpha = 1; }
      else if (!G.small && h > 60) { const ry = y + h * 0.7, rw = ww * 0.9; for (let k = 0; k < 6; k++) box(c, wx + ww * 0.05 + k * rw / 6, ry, rw / 6 - 1.4, h * 0.17, 1.6, mix('#ffffff', pap[1], 0.25)); }         // radiator
    }
  }
  if (!G.small && n !== 0 && n !== 5) { const lx = x + w * 0.5, lh = h * 0.07; c.fillStyle = 'rgba(46,26,64,.5)'; c.fillRect(lx - 0.6, y, 1.2, lh); if (n === 4) { box(c, lx - h * 0.028, y + lh, h * 0.056, h * 0.07, 2, '#ffcf5a'); c.fillStyle = 'rgba(46,26,64,.6)'; c.fillRect(lx - h * 0.034, y + lh, h * 0.068, 2); } else if (n === 2) { oval(c, lx, y + lh + h * 0.03, h * 0.075, h * 0.036, '#e8b96a'); } else { poly(c, [[lx - h * 0.025, y + lh], [lx + h * 0.025, y + lh], [lx + h * 0.065, y + lh + h * 0.05], [lx - h * 0.065, y + lh + h * 0.05]], mix(cur, pap[0], 0.25)); } }
  // skirting, shade of the ceiling and of the right wall
  c.fillStyle = n === 5 ? '#b9a9c8' : n === 4 ? '#b08a5c' : n === 0 ? '#a8693f' : '#c98f5a'; c.fillRect(x, y + h - Math.max(4, h * 0.05), w, h * 0.06); c.fillStyle = 'rgba(46,26,64,.12)'; c.fillRect(x, y, w, h * 0.045); c.fillRect(x + w - w * 0.035, y, w * 0.035, h);
  if (n === 4) {                                            // the arch of the old han
    const k = Math.min(h * 0.27, w * 0.22), arch = (d) => { c.beginPath(); c.rect(x - 1, y - 1, w + 2, h + 2); c.moveTo(x + d, y + h + 2); c.lineTo(x + d, y + k + d); c.quadraticCurveTo(x + d, y + d, x + w / 2, y + d * 0.6); c.quadraticCurveTo(x + w - d, y + d, x + w - d, y + k + d); c.lineTo(x + w - d, y + h + 2); c.closePath(); c.fill('evenodd'); };
    c.fillStyle = st.trim; arch(Math.max(3, h * 0.035) + 2.4); c.fillStyle = st.wall; arch(Math.max(3, h * 0.035)); c.fillStyle = st.seam; [[0.08, 0.06], [0.03, 0.17], [0.92, 0.06], [0.97, 0.17]].forEach((s) => c.fillRect(x + w * s[0] - w * 0.03, y + h * s[1], w * 0.06, 1.5));
  }
  c.restore();
  if (b.wall[i] && q.c < G.C - 1 && !G.gaps[q.c]) { const z = rect(G, i); c.fillStyle = '#8c8a96'; c.fillRect(z.x + z.w - sl, z.y, sl * 2, z.h); c.fillStyle = '#77758a'; c.fillRect(z.x + z.w + sl * 0.4, z.y, sl * 0.6, z.h); }
  if (b.slab[i]) {                                          // thick floor: raw concrete with iron
    const fy = floorOf(G, i), fh = sl * 3; c.fillStyle = '#8c8a96'; c.fillRect(q.x - 2, fy, q.w + 4, fh); c.fillStyle = '#77758a'; c.fillRect(q.x - 2, fy + fh - 4, q.w + 4, 4); c.fillStyle = '#a5a3b0'; c.fillRect(q.x - 2, fy, q.w + 4, 3);
    for (let k = 0; k < 9; k++) disc(c, q.x + (k + 0.5) * q.w / 9, fy + fh / 2, sl * 0.3, k % 2 ? '#c8553d' : '#6b697a');
  }
  if (b.fixed[i]) { const k = Math.max(8, h * 0.085), px = x + w - k * (n === 4 ? 1.9 : 1.35), py = y + h * 0.5; box(c, px - k * 0.8, py - k * 0.2, k * 1.6, k * 1.35, 2.5, '#d99a2b'); arc(c, px, py - k * 0.2, k * 0.5, Math.PI, TAU, k * 0.28, '#6b6b78'); disc(c, px, py + k * 0.35, k * 0.22, INK); }
}
/** The ground floor of the corner house was a shop once: its shelves are still there. */
function shelves(c, x, y, w, h, seed, tone) {
  const jars = ['#d98a7a', '#e8c26a', '#8fb98a', '#8fb0cc', '#c79ac0', '#e8dcc4']; c.fillStyle = mix(tone, '#8a5a3a', 0.12); c.fillRect(x, y, w, h * 0.72);
  [0.3, 0.5, 0.7].forEach((k, r) => { const by = y + h * k; for (let j = 0, px = x + 4; px < x + w - 8; j++) { const v = chance(j * 3 + r * 17, seed), jw = h * (0.055 + v * 0.05), jh = h * (0.08 + chance(j + r * 7, seed) * 0.055); if (v < 0.86) { box(c, px, by - jh, jw, jh, 2, mix(jars[Math.floor(v * 37) % 6], tone, 0.42)); if (v < 0.4) { c.fillStyle = mix('#8a5a3a', tone, 0.4); c.fillRect(px, by - jh, jw, 2.4); } } px += jw + 2.4; } c.fillStyle = mix('#8a5a3a', tone, 0.35); c.fillRect(x, by, w, Math.max(2, h * 0.022)); });
}
/** Striped awning over the ground floor of the corner house. */
function awning(c, G, st, night) {
  if (st !== STYLES[3] || G.R < 2) return; const by = (col) => (night ? mix(col, '#1c1042', night * 0.55) : col); const r = G.R - 1, y = G.y0 + r * G.ch - G.sl * 0.4, h = Math.min(18, G.ch * 0.14);
  roofRuns(G, r).forEach(([a, z]) => { const x = colX(G, a) - 12, w = colX(G, z) + G.cw + 12 - x, m = Math.max(4, Math.round(w / 15)), s = w / m; c.fillStyle = 'rgba(46,26,64,.14)'; c.fillRect(x + 8, y + h, w - 14, h * 0.6); for (let k = 0; k < m; k++) { c.fillStyle = by(k % 2 ? '#fff6e6' : '#e2574a'); c.beginPath(); c.rect(x + k * s, y - 3, s + 0.3, h); c.arc(x + (k + 0.5) * s, y - 3 + h, s / 2, 0, Math.PI); c.fill(); } c.fillStyle = 'rgba(46,26,64,.16)'; c.fillRect(x, y - 3, w, 2.4); });
}
/** Without row: the free stretches of roof, [row, first column, last column]. With row: the stretches of flats in it, [first, last]. */
function roofRuns(G, row) {
  const runs = [];
  if (row !== undefined) { for (let k = 0; k < G.C; k++) if (isOpen(G, row, k)) { const l = runs[runs.length - 1]; if (l && l[1] === k - 1) l[1] = k; else runs.push([k, k]); } return runs; }
  for (let r = 0; r < G.R; r++) for (let k = 0; k < G.C; k++) if (isOpen(G, r, k) && !isOpen(G, r - 1, k)) { const last = runs[runs.length - 1]; if (last && last[0] === r && last[2] === k - 1) last[2] = k; else runs.push([r, k, k]); }
  return runs;
}
/** A star of light: the new estate is a little too clean. */
function glint(c, x, y, r) { c.fillStyle = '#ffffff'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * TAU / 8, d = k % 2 ? r * 0.22 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.closePath(); c.fill(); }
/** Every street has its own way to end at the top. Chimneys stand where the smell leaves the house (87 % of a flat). */
function roofs(c, G, st, seed) {
  const n = STYLES.indexOf(st), u = clamp(G.ch / 110, 0.6, 1.3);
  roofRuns(G).forEach(([r, a, z], run) => {
    const y = G.y0 + r * G.ch, hole = G.level.shaft, pieces = [];                       // the air shaft stays open above
    let from = colX(G, a) - 10; for (let k = a; k <= z; k++) if (k === hole && k < z) { pieces.push([from, colX(G, k) + G.cw + 4]); from = colX(G, k + 1) - 4; }
    pieces.push([from, colX(G, z) + G.cw + 10 + (z === G.level.lift && isOpen(G, r, z + 1) ? G.gaps[z] : 0)]);
    const chimney = () => { for (let k = a; k <= z; k++) { const px = colX(G, k) + G.cw * 0.87, cw = 11 * u, h = (n === 0 ? 27 : 17) * u; if (n === 0 || n === 3) { box(c, px - cw / 2, y - 5 - h, cw, h + 2, 1, n ? '#b9574a' : '#c98a6a'); c.fillStyle = n ? '#96423a' : '#a96c50'; c.fillRect(px + cw * 0.14, y - 5 - h, cw * 0.36, h); c.fillStyle = PAPER; c.fillRect(px - cw * 0.66, y - 7 - h, cw * 1.32, 3.4); }
      else if (n === 1) { c.fillStyle = '#8d88a4'; c.fillRect(px - 3 * u, y - 5 - h, 6 * u, h); poly(c, [[px - 7 * u, y - 5 - h], [px, y - 11 * u - h], [px + 7 * u, y - 5 - h]], '#6f6a86'); }
      else if (n === 2) { box(c, px - cw / 2, y - 5 - h, cw, h + 2, 1, '#fff6e6'); c.fillStyle = '#d9cfae'; c.fillRect(px + cw * 0.16, y - 5 - h, cw * 0.34, h); poly(c, [[px - cw * 0.8, y - 4 - h], [px, y - 10 - h], [px + cw * 0.8, y - 4 - h]], st.roof2); }
      else if (n === 4) { box(c, px - cw * 0.4, y - 5 - h, cw * 0.8, h + 2, 1, st.wall); c.fillStyle = st.edge; c.fillRect(px + cw * 0.1, y - 5 - h, cw * 0.3, h); disc(c, px, y - 5 - h, cw * 0.46, st.roof); c.fillStyle = INK; c.fillRect(px - 2, y - h, 1.6, 4); c.fillRect(px + 1.4, y - h, 1.6, 4); }
      else { box(c, px - 4 * u, y - 4 - h, 8 * u, h + 2, 2, '#c8cfe6'); box(c, px - 6.4 * u, y - 7 - h, 12.8 * u, 5, 2, '#8f9ac6'); } } };
    if (n < 4) chimney();
    pieces.forEach(([x, x2], piece) => {
      const w = x2 - x, top = !run && !piece, midX = (x + x2) / 2;
      if (n === 0) {                                        // steep tiles and a wooden lace under the eaves
        const e = 5, h = clamp(w * 0.13, 15, 27) * Math.min(1, u + 0.15), slope = h * 1.5; poly(c, [[x - e, y - 3], [x + slope, y - h - 3], [x2 - slope, y - h - 3], [x2 + e, y - 3]], st.roof); poly(c, [[x2 - slope, y - h - 3], [x2 - slope - 9, y - h - 3], [x2 - 14, y - 3], [x2 + e, y - 3]], st.roof2);
        c.fillStyle = 'rgba(46,26,64,.18)'; for (let k = 1; k < 4; k++) { const f = k / 4; c.fillRect(x - e + (slope + e) * (1 - f), y - 3 - h * (1 - f), w + 2 * e - 2 * (slope + e) * (1 - f), 1.4); } box(c, x + slope - 3, y - h - 5.4, w - slope * 2 + 6, 4, 2, st.roof2);
        c.fillStyle = st.trim; c.fillRect(x - e, y - 5, w + e * 2, 3); c.beginPath(); for (let k = 0, m = Math.round((w + e * 2) / 8); k < m; k++) { const px = x - e + (k + 0.5) * (w + e * 2) / m; c.moveTo(px + 3.4, y - 2); c.arc(px, y - 2, 3.4, 0, Math.PI); } c.fill();
      } else if (n === 4) {                                 // low lead domes, one over every flat
        c.fillStyle = st.edge; c.fillRect(x, y - 7, w, 5); c.fillStyle = st.trim; c.fillRect(x, y - 9, w, 3); for (let k = a; k <= z; k++) { const px = colX(G, k) + G.cw * 0.44, rx = Math.min(G.cw * 0.36, 40 * u), ry = Math.min(rx * 0.62, 22); if (px < x || px > x2) continue; c.save(); c.beginPath(); c.rect(px - rx - 2, y - 40, rx * 2 + 4, 31); c.clip(); oval(c, px, y - 9, rx, ry, st.roof2); oval(c, px - 3, y - 9, rx - 3, ry, st.roof); c.strokeStyle = 'rgba(46,26,64,.16)'; c.lineWidth = 1.2; [0.35, 0.72].forEach((f) => { c.beginPath(); c.ellipse(px, y - 9, rx * f, ry, 0, 0, TAU); c.stroke(); }); c.restore(); disc(c, px, y - 10 - ry, 2.6, '#e8b84a'); }
      } else if (n === 5) {                                 // steel, sun panels and a red light
        c.fillStyle = st.roof; c.fillRect(x, y - 8, w, 6); c.fillStyle = st.trim; c.fillRect(x, y - 3.4, w, 2); c.fillStyle = st.edge; const m = Math.max(2, Math.floor(w / 15)); for (let k = 0; k <= m; k++) c.fillRect(x + 1 + k * (w - 4) / m, y - 17, 1.8, 9); c.fillStyle = '#ffffff'; c.fillRect(x, y - 18, w, 2.2);
        for (let k = 0; k < Math.min(3, Math.floor(w / 90)); k++) { const px = x + 18 + k * 34 * u; poly(c, [[px, y - 9], [px + 24 * u, y - 9], [px + 31 * u, y - 24 * u], [px + 7 * u, y - 24 * u]], '#3a5fa8'); line(c, [[px + 3.4 * u, y - 16 * u], [px + 27.4 * u, y - 16 * u]], 1, '#9fc4f0'); line(c, [[px + 12 * u, y - 9], [px + 19 * u, y - 24 * u]], 1, '#9fc4f0'); }
        if (top) { c.fillStyle = st.roof2; c.fillRect(x2 - 12, y - 38 * u, 2, 32 * u); disc(c, x2 - 11, y - 39 * u, 3.2, RED); }
      } else {
        c.fillStyle = st.roof; c.fillRect(x, y - 12, w, 9); c.fillStyle = st.roof2; c.fillRect(x, y - 5, w, 3);
        if (n === 1) {                                      // water tank, dish and aerial
          const tx = x + 16; if (w > 70) { c.fillStyle = '#6f6a86'; c.fillRect(tx + 3, y - 18, 2, 7); c.fillRect(tx + 26 * u, y - 18, 2, 7); box(c, tx, y - 17 - 17 * u, 30 * u, 17 * u, 4, '#7fb4d8'); c.fillStyle = '#6499c0'; c.fillRect(tx + 22 * u, y - 17 - 17 * u + 2, 7 * u, 17 * u - 4); c.fillStyle = '#ffffff'; c.fillRect(tx + 4 * u, y - 13 - 17 * u, 14 * u, 2); }
          const dx = x2 - G.cw * 0.13 - 40 * u; if (w > 130 * u) { line(c, [[dx, y - 12], [dx, y - 22 * u]], 2.2, '#6f6a86'); oval(c, dx - 3, y - 24 * u, 5 * u, 9 * u, '#ffffff', -0.6); disc(c, dx - 8 * u, y - 27 * u, 1.8, INK); }
          if (top) { const ax = x + w * 0.3; line(c, [[ax, y - 12], [ax, y - 41 * u]], 1.8, '#6f6a86'); [[38, 11], [32, 8], [27, 6]].forEach((k) => line(c, [[ax - k[1] * u, y - k[0] * u], [ax + k[1] * u, y - k[0] * u]], 1.6, '#6f6a86')); }
        } else if (n === 2) {                               // a roof garden with a sunshade
          for (let k = 0; k < Math.floor(w / 24); k++) { const px = x + 12 + k * (w - 20) / Math.floor(w / 24); disc(c, px, y - 13, 6, '#6ba350'); disc(c, px + 7, y - 13, 5, '#8cbf66'); if (k % 2) { disc(c, px + 2, y - 17, 2.2, '#ff8ca3'); disc(c, px + 8, y - 15, 1.8, '#ffd34d'); } }
          if (w > 90) { const px = x + 24 * u + 8, h = 26 * u; c.fillStyle = PAPER; c.fillRect(px - 1, y - 12 - h, 2, h); for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#fff6e6' : '#f08a50'; c.beginPath(); c.moveTo(px, y - 14 - h); c.lineTo(px - 19 * u + k * 9.5 * u, y - 3 - h * 0.86); c.lineTo(px - 9.5 * u + k * 9.5 * u, y - 3 - h * 0.86); c.fill(); } }
        } else {                                            // a cornice, and a little tower on the corner
          c.fillStyle = st.trim; c.fillRect(x, y - 14, w, 3); for (let k = 0, m = Math.round(w / 11); k < m; k++) c.fillRect(x + (k + 0.3) * w / m, y - 5, w / m * 0.36, 4);
          if (top) { const px = x + 18 * u, tw = 15 * u; box(c, px - tw, y - 14 - 12 * u, tw * 2, 13 * u, 1, st.wall); c.fillStyle = st.edge; c.fillRect(px + tw * 0.5, y - 14 - 12 * u, tw * 0.5, 12 * u); [-0.6, -0.05, 0.5].forEach((k) => box(c, px + tw * k - 1, y - 12 - 10 * u, tw * 0.34, 9 * u, 2, '#ffe9a8')); c.save(); c.beginPath(); c.rect(px - tw - 4, y - 50 * u, tw * 2 + 8, 37 * u - 13); c.clip(); oval(c, px, y - 14 - 12 * u, tw + 2, 17 * u, st.roof2); oval(c, px - 2.4, y - 14 - 12 * u, tw - 1, 17 * u, st.roof); c.restore(); line(c, [[px, y - 14 - 29 * u], [px, y - 16 - 33 * u]], 2, '#e8b84a'); }
        }
      }
      if (n === 5) glint(c, x + w * 0.86, y - 13, 9 * u);
      if (n === 5 && w > 150) glint(c, midX - w * 0.22, y + G.ch * 0.1, 6 * u);
    });
    if (n > 3) chimney();
  });
}
/** The plinth: what the house stands on, and the notice somebody has put up beside the door. */
function base(c, G, st, text) {
  const n = STYLES.indexOf(st), x = G.x0 - 11, w = G.hw + 22, y = G.y1 - 1, h = G.foot, luck = (i) => chance(i, Math.round(G.hw)); c.fillStyle = 'rgba(46,26,64,.16)'; c.fillRect(x + 8, y + h - 2, w, 6);
  box(c, x, y, w, h, 0, st.base); c.fillStyle = dark(st.base, 0.16); c.fillRect(x + w - 6, y, 6, h); c.fillStyle = mix(st.base, '#ffffff', 0.24); c.fillRect(x - 2, y, w + 4, 3);
  if (h > 16) {
    const cellar = (px, cw) => { box(c, px, y + h * 0.36, cw, h * 0.42, 2, '#4b3f63'); c.fillStyle = st.base; for (let k = 1; k < 5; k++) c.fillRect(px + k * cw / 5 - 0.8, y + h * 0.36, 1.6, h * 0.42); };
    if (n === 0 || n === 4) { c.fillStyle = 'rgba(46,26,64,.13)'; for (let r = 0; r < 2; r++) for (let px = x - r * 13; px < x + w; px += 27 + luck(px) * 6) { const p0 = Math.max(x, px); c.fillRect(p0, y + 4 + r * (h - 4) / 2, 1.6, (h - 4) / 2); } c.fillRect(x, y + 3 + (h - 4) / 2, w, 1.6); }
    if (n === 1) [0.1, 0.36, 0.64, 0.9].forEach((k) => cellar(x + w * k - 11, 22));
    if (n === 2) { for (let px = x + 4; px < x + w - 4; px += 10) { box(c, px, y + 5, 6.4, h - 5, 2, '#fff6e6'); } c.fillStyle = '#e4d8b8'; c.fillRect(x, y + h * 0.42, w, 2.6); c.fillRect(x, y + h * 0.78, w, 2.6); for (let k = 0; k < w / 26; k++) { const px = x + 9 + k * 26 + luck(k) * 8, f = k % 3; line(c, [[px, y + h], [px, y + 8]], 2, '#4c8a4a'); disc(c, px, y + 7, 5, f === 0 ? '#ffd34d' : f === 1 ? '#ff8ca3' : '#f0625a'); disc(c, px, y + 7, 2, f ? '#ffd34d' : '#8a5a3a'); } }
    if (n === 3) for (let k = 0, m = Math.floor(w / 46); k < m; k++) { if (Math.abs(k - (m - 1) / 2) < m * 0.24 && text) continue; const px = x + 8 + k * (w - 16) / m, col = ['#f0852a', '#d8453a', '#7fb35c', '#ffd34d'][k % 4]; for (let j = 0; j < 5; j++) disc(c, px + 4.5 + j * 7, y + h * 0.42 - (j % 2) * 2, 4.6, col); box(c, px, y + h * 0.46, 37, h * 0.5, 2, '#c99a62'); c.fillStyle = '#a87a45'; c.fillRect(px, y + h * 0.64, 37, 2); c.fillRect(px + 30, y + h * 0.46, 7, h * 0.5); }
    if (n === 5) { poly(c, [[x + w * 0.1, y + 3], [x + w * 0.2, y + 3], [x + w * 0.17, y + h], [x + w * 0.07, y + h]], 'rgba(255,255,255,.22)'); poly(c, [[x + w * 0.8, y + 3], [x + w * 0.84, y + 3], [x + w * 0.81, y + h], [x + w * 0.77, y + h]], 'rgba(255,255,255,.22)'); c.fillStyle = st.trim; c.fillRect(x, y + h - 3, w, 2); [0.045, 0.955].forEach((k) => { const px = x + w * k; box(c, px - 8, y + h * 0.56, 16, h * 0.42, 2, '#ffffff'); disc(c, px, y + h * 0.36, 8.4, '#5aa86a'); disc(c, px + 3, y + h * 0.38, 5.4, '#46905a'); }); }
  }
  if (!text || h < 21) return;                              // no room for something that can be read
  let size = clamp(h * 0.43, 10.5, 19); const room = w - 40, tw = measure(c, text, size, 600); if (tw > room) size *= room / tw; const pw = Math.min(tw, room) + size * 1.5, ph = size * 1.5, px = x + w / 2, py = y + h - ph / 2 - 1;
  c.save(); c.translate(px, py); if (n < 2) c.rotate(-0.012);
  const plate = (bg, ink, r) => { box(c, -pw / 2 + 2, -ph / 2 + 2, pw, ph, r, 'rgba(46,26,64,.3)'); box(c, -pw / 2, -ph / 2, pw, ph, r, bg); words(c, text, 0, 0, size, ink, { weight: 600 }); }, pin = (col) => [-1, 1].forEach((s) => disc(c, s * (pw / 2 - size * 0.36), 0, 1.7, col));
  if (n === 0) { plate('#fbe6c4', '#5f2538', 2); pin('#873f35'); } else if (n === 1) { plate('#ffffff', INK, 1); c.fillStyle = 'rgba(255,211,77,.9)'; c.fillRect(-pw / 2 - 4, -ph / 2 - 2, 12, 6); c.fillRect(pw / 2 - 8, -ph / 2 - 2, 12, 6); } else if (n === 2) plate('#33664a', '#fff6e6', 7); else if (n === 3) { plate('#2e3a44', '#fff6e6', 2); c.strokeStyle = '#c99a62'; c.lineWidth = 2; c.strokeRect(-pw / 2, -ph / 2, pw, ph); } else if (n === 4) { plate('#c98a45', '#3a1f14', 2); pin('#7a4a1e'); } else plate('#241c40', '#6ff0ff', 3);
  c.restore();
}
/** Middle of the highest roof. */
function topMiddle(G) { const t = []; for (let k = 0; k < G.C; k++) if (isOpen(G, 0, k)) t.push(k); return t.length ? (colX(G, t[0]) + colX(G, t[t.length - 1]) + G.cw) / 2 : G.x0 + G.hw / 2; }
function nameSign(c, G, o) {
  let size = 17; const room = o.right - o.left - 26; let w = measure(c, o.name, size); if (w > room) { size *= room / w; w = room; }
  w += 26; const x = clamp(topMiddle(G), o.left + w / 2, o.right - w / 2), y = G.y0;
  c.fillStyle = INK; c.fillRect(x - w * 0.32, y - 20, 4, 10); c.fillRect(x + w * 0.32 - 4, y - 20, 4, 10); box(c, x - w / 2, y - 42, w, 26, 6, INK); words(c, o.name, x, y - 29, size, '#ffd34d');
}

/* ---------- a finished house, small --------------------------------------------------------------------------- */
const MINI = { cell: 100, top: 46, foot: 26, side: 20 };
function miniLayout(level) {
  const b = Rules.board(level), wide = b.C + (level.lift === undefined ? 0 : 0.4) + (level.shaft === undefined ? 0 : 0.46), w = MINI.cell * wide + MINI.side * 2, h = MINI.cell * b.R + MINI.top + MINI.foot, span = People.span;
  const G = layout(level, b, { x: 0, y: 0, w, h, top: MINI.top, foot: MINI.foot, side: MINI.side, most: MINI.cell }); People.span = span;             // the house on the big screen keeps its own measure
  return { G, w, h };
}
const miniHeight = (level, w) => { const m = miniLayout(level); return m.h * w / m.w; };
/** Upper left corner at x, y; w wide with roof and plinth. See API.md. */
function mini(ctx, x, y, w, level, solution, o) {
  o = o || {}; const m = miniLayout(level), G = m.G, b = G.b, k = w / m.w, night = clamp(o.night || 0, 0, 1), still = o.t === undefined, t = still ? 1.3 : o.t, seed = o.seed || level.name.length, st = style(o.style), tiny = k < 0.42;
  const at = b.cells.reduce((a, i) => { const ch = (solution || '')[i]; a[i] = b.fixed[i] || (Rules.WHO[ch] ? ch : ''); return a; }, new Array(b.n).fill('')), got = Rules.run(b, at), count = {}, size = tiny ? Math.min(G.ch * 0.86, G.cw * 0.95) : G.hc, dress = {};
  [true, false].forEach((old) => b.cells.forEach((i) => { const w0 = at[i], n = +(o.looks || '')[i]; if (w0 && !!b.fixed[i] === old) { count[w0] = (count[w0] === undefined ? -1 : count[w0]) + 1; dress[i] = n >= 0 ? n : count[w0]; } }));   // as in the game: old tenants first
  G.small = tiny;                                           // no patterns and no furniture where nobody could see them, but bigger people
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const front = (c) => { shell(c, G, st, seed); base(c, G, st, ''); roofs(c, G, st, seed); };
  if (night > 0) {                                          // tinted on a sheet of its own, so that the sky beside the house stays as it is
    const T = ctx.getTransform(), z = Math.max(0.2, Math.hypot(T.a, T.b)), cv = document.createElement('canvas'), c = cv.getContext('2d'), H = m.h + 10; cv.width = Math.ceil(m.w * z); cv.height = Math.ceil(H * z); c.scale(cv.width / m.w, cv.height / H); front(c); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(28,16,66,' + night * 0.58 + ')'; c.fillRect(0, 0, m.w, H); ctx.drawImage(cv, 0, 0, m.w, H);
  } else front(ctx);
  b.cells.forEach((i) => {
    const q = rect(G, i), who = at[i]; flat(ctx, G, i, st, seed);
    if (who) {
      const v = dress[i], w4 = Rules.WHO[who], act = !!w4.sends || !!(w4.turns && got[i] & w4.turns[0]);
      if (who === 'h') rug(ctx, G, q, floorOf(G, i)); if (who === 'l') wash(ctx, G, q, t, still);
      ctx.save(); ctx.beginPath(); ctx.rect(q.x + 2, q.y + 2, q.w - 4, q.h); ctx.clip(); ctx.translate(q.x + q.w / 2, floorOf(G, i)); ctx.scale(size / 100, size / 100); People.draw(ctx, who, { m: People.content(who), t: t + i, v, room: true, act, wide: G.cw / size * 50, bare: tiny }); ctx.restore();
    }
    if (night > 0) { ctx.fillStyle = who ? 'rgba(255,196,70,' + 0.24 * night + ')' : 'rgba(24,14,58,' + 0.72 * night + ')'; ctx.fillRect(q.x + G.sl / 2, q.y + G.sl / 2, q.w - G.sl, q.h - G.sl); }
    else if (!solution && !who) { ctx.fillStyle = 'rgba(46,26,64,.34)'; ctx.fillRect(q.x + G.sl / 2, q.y + G.sl / 2, q.w - G.sl, q.h - G.sl); }
  });
  awning(ctx, G, st, night); if (level.lift !== undefined) cabin(ctx, G, still ? (seed * 7) % G.R : (Math.sin(t * 0.35) + 1) / 2 * (G.R - 1), night * 0.4);
  if (o.windows !== undefined) attic(ctx, topMiddle(G), G.y0 - 9, o.windows, st);
  ctx.restore(); return m.h * k;
}
/** Three small windows under the roof ridge; n of them burn. */
function attic(c, x, y, n, st) {
  const k = STYLES.indexOf(st);
  if (k === 0) poly(c, [[x - 66, y + 2], [x - 52, y - 34], [x + 52, y - 34], [x + 66, y + 2]], st.roof); else box(c, x - 58, y - 33, 116, 35, k === 5 ? 2 : 5, k === 4 ? st.edge : st.roof);
  c.fillStyle = k === 4 ? dark(st.edge) : st.roof2; if (k) c.fillRect(x + 50, y - 29, 8, 30); if (k !== 5) c.fillRect(x - 56, y - 35, 112, 3.4);
  for (let i = 0; i < 3; i++) { const on = i < n, wx = x - 47 + i * 34; c.fillStyle = on ? '#ffe27a' : '#3b2a55'; c.beginPath(); if (k === 4) { c.moveTo(wx, y - 3); c.lineTo(wx, y - 16); c.arc(wx + 12, y - 16, 12, Math.PI, 0); c.lineTo(wx + 24, y - 3); } else rr(c, wx, y - 27, 24, 24, 3); c.fill(); c.fillStyle = on ? '#f0a92e' : '#55417a'; c.fillRect(wx + 11, y - 27, 2.6, 24); }
}
/* ---------- things that move in the picture, one frame each ------------------------------------------------------ */
/** One flat's piece of a stream. o: { bad: it disturbs somebody here, age: seconds since it arrived, calm,
    side: for music, -1 / 1 where it comes from; for noise and smell, -1 / 1 if it comes in from the air shaft on that side } */
function stream(c, G, what, j, t, o) {
  const q = rect(G, j), a = clamp(o.age / 0.12, 0, 1), tt = o.calm ? 0 : t, u = Math.min(q.h, q.w) / 100, color = HUE[what], glow = o.bad ? 0.3 + (o.calm ? 0 : Math.sin(t * 9) * 0.1) : 0.2;
  c.save(); c.globalAlpha = a;
  if ((what === 1 || what === 2) && o.side) {               // through the window of the air shaft
    const x = o.side < 0 ? q.x + G.sl * 0.5 : q.x + q.w - G.sl * 0.5, y = q.y + q.h * 0.49, d = -o.side, len = q.w * 0.3; c.beginPath(); c.rect(q.x, q.y, q.w, q.h); c.clip();
    c.fillStyle = o.bad ? RED : color; c.globalAlpha = a * glow; poly(c, [[x, y - 9 * u], [x + d * len, y - 20 * u], [x + d * len, y + 20 * u], [x, y + 9 * u]], c.fillStyle); c.globalAlpha = a;
    for (let k = 0; k < 3; k++) { const f = ((o.calm ? 0.15 : t * 1.1) + k / 3) % 1, px = x + d * f * len, s = (6 + f * 9) * u; c.globalAlpha = a * (1 - f * 0.7); if (what === 1) line(c, [[px - d * s * 0.5, y - s], [px, y], [px - d * s * 0.5, y + s]], 4 * u + 0.8, color); else disc(c, px, y - f * 14 * u, s * 0.6, color); }
  } else if (what === 1 || what === 2) {
    const x = q.x + q.w * (what === 1 ? 0.13 : 0.87), y0 = q.y - G.sl * 0.5, y1 = floorOf(G, j), w = Math.max(6, 11 * u), gap = 24 * u;
    c.beginPath(); c.rect(x - w * 1.8, y0, w * 3.6, y1 - y0); c.clip();
    c.fillStyle = o.bad ? RED : color; c.globalAlpha = a * glow; c.fillRect(x - w * 1.25, y0, w * 2.5, y1 - y0); c.globalAlpha = a;
    if (what === 1) chevrons(c, x, y0, y1, w, gap, G.y0 + (tt * 95 * u) % gap, 4.6 * u + 0.8, color);
    else { c.strokeStyle = color; c.lineWidth = 3.6 * u + 1; c.lineCap = 'round'; [-0.55, 0.55].forEach((k) => { c.beginPath(); for (let y = y1; y >= y0 - 5; y -= 5) { const px = x + k * w + Math.sin(y * 0.11 / u + tt * 5 + k * 2) * w * 0.4; if (y === y1) c.moveTo(px, y); else c.lineTo(px, y); } c.setLineDash([17 * u, 8 * u]); c.lineDashOffset = -tt * 46 * u; c.stroke(); }); c.setLineDash([]); }
  } else if (what === 4) {
    const dir = o.side > 0 ? -1 : 1, y = q.y + q.h * 0.17, h = Math.max(6, 10 * u), gap = 40 * u;
    c.beginPath(); c.rect(q.x - 1, y - h * 2, q.w + 2, h * 4); c.clip(); c.fillStyle = o.bad ? RED : color; c.globalAlpha = a * (o.bad ? glow : 0.17); c.fillRect(q.x, y - h * 1.2, q.w, h * 2.4); c.globalAlpha = a;
    const off = ((tt * 60 * u * dir) % gap + gap) % gap; for (let x = q.x - gap + off; x < q.x + q.w + gap; x += gap) glyph(c, 4, x, y + Math.sin(x * 0.09 / u) * h * 0.35, h * 0.95, color);
  } else {
    const x = q.x + q.w * 0.31, y0 = q.y - G.sl * 0.5, y1 = floorOf(G, j); if (o.bad) { c.fillStyle = RED; c.globalAlpha = a * glow; c.fillRect(x - 9 * u, y0, 18 * u, y1 - y0); c.globalAlpha = a; }
    for (let k = 0; k < 3; k++) { const f = ((o.calm ? 0.2 : t * 1.05) + k / 3) % 1; glyph(c, 8, x + (k - 1) * 5 * u, lerp(y0, y1, f * f), 8.4 * u + 1, color); }
    oval(c, x, y1 - 2, 17 * u, 3.4 * u, 'rgba(31,134,224,.55)'); if (!o.calm) { const f = (t * 3.15) % 1; c.globalAlpha = a * (1 - f); c.strokeStyle = color; c.lineWidth = 1.8; c.beginPath(); c.ellipse(x, y1 - 2, 20 * u * f + 4, 5 * u * f + 1, 0, 0, TAU); c.stroke(); }
  }
  c.restore();
}
function chevrons(c, x, y0, y1, w, gap, from, thick, color) { c.strokeStyle = color; c.lineWidth = thick; c.lineCap = c.lineJoin = 'round'; c.beginPath(); for (let y = from - Math.ceil((from - y0) / gap) * gap - gap; y < y1 + gap; y += gap) { c.moveTo(x - w * 0.8, y - w * 0.55); c.lineTo(x, y + w * 0.3); c.lineTo(x + w * 0.8, y - w * 0.55); } c.stroke(); }
/** What runs in the air shaft itself, from row r0 to row r1 (noise down, smell up). */
function shaftStream(c, G, what, r0, r1, t, o) {
  const col = G.level.shaft, w = G.gaps[col], x = colX(G, col) + G.cw + w * (what === 1 ? 0.32 : 0.7), a = clamp(o.age / 0.12, 0, 1), tt = o.calm ? 0 : t, u = G.ch / 100;
  const y0 = G.y0 + (Math.min(r0, r1) + 0.4) * G.ch, y1 = G.y0 + (Math.max(r0, r1) + 0.55) * G.ch, s = w * 0.17;
  c.save(); c.globalAlpha = a; c.beginPath(); c.rect(x - w * 0.3, y0, w * 0.6, y1 - y0); c.clip();
  if (what === 1) chevrons(c, x, y0, y1, s, 24 * u, G.y0 + (tt * 95 * u) % (24 * u), 3.8 * u + 0.8, '#ff9a4d');
  else for (let y = y1 - (tt * 46 * u) % (18 * u); y > y0 - 10; y -= 18 * u) disc(c, x + Math.sin(y * 0.12 + tt * 3) * s * 0.5, y, 5.4 * u, '#8fd06a');
  c.restore();
}
/** Where something is held back: it hits and spreads flat. s: { what, j, kind: slab rug ceil left right } */
function stopMark(c, G, s, t, calm) {
  const q = rect(G, s.j), u = Math.min(q.h, q.w) / 100, f = calm ? 0.5 : (t * 1.7) % 1, col = HUE[s.what], w = 3.6 * u + 0.6; c.save(); c.globalAlpha = 1 - f * 0.8;
  if (s.kind === 'slab' || s.kind === 'rug') { const x = q.x + q.w * (s.what === 8 ? 0.31 : 0.13), y = floorOf(G, s.j) - 3; [-1, 1].forEach((d) => line(c, [[x + d * (5 + f * 11) * u, y], [x + d * (12 + f * 17) * u, y - (5 + f * 7) * u]], w, col)); }
  else if (s.kind === 'ceil') { const x = q.x + q.w * 0.87, y = q.y + G.sl * 1.6; [-1, 1].forEach((d) => line(c, [[x + d * 4 * u, y], [x + d * (10 + f * 15) * u, y + (4 + f * 6) * u]], w, col)); }
  else { const d = s.kind === 'right' ? 1 : -1, x = d > 0 ? q.x + q.w - 5 : q.x + 5, y = q.y + q.h * 0.17; [-1, 1].forEach((k) => line(c, [[x, y + k * 4 * u], [x - d * (4 + f * 8) * u, y + k * (9 + f * 15) * u]], w, col)); }
  c.restore();
}
/** The smell leaves over the roof. */
function smoke(c, G, i, t, calm) { const q = rect(G, i), x = q.x + q.w * 0.87; for (let k = 0; k < 3; k++) { const f = ((calm ? 0.3 : t * 0.5) + k / 3) % 1; c.globalAlpha = (1 - f) * 0.7; disc(c, x + Math.sin(f * 5 + k) * 6, q.y - 16 - f * 24, 3 + f * 6, '#a9c98f'); } c.globalAlpha = 1; }
/** The lift, f: floor counted from the top, may be between two. */
function cabin(c, G, f, shade) {
  const col = G.level.lift, x = colX(G, col) + G.cw + G.sl * 0.8, w = G.gaps[col] - G.sl * 1.6, h = G.ch * 0.62, y = G.y0 + f * G.ch + G.ch - G.sl - h;
  box(c, x, y, w, h, 2, '#ffd34d'); c.fillStyle = INK; c.fillRect(x + w / 2 - 0.8, y + 3, 1.6, h - 6); box(c, x + w * 0.16, y + h * 0.16, w * 0.26, h * 0.32, 1, PAPER); box(c, x + w * 0.58, y + h * 0.16, w * 0.26, h * 0.32, 1, PAPER);
  if (shade) { c.fillStyle = 'rgba(28,16,66,' + shade + ')'; c.fillRect(x, y, w, h); }
}
function rug(c, G, q, y) { const h = Math.max(6, q.h * 0.085); box(c, q.x + 5, y - h, q.w - 10, h, 2, '#b3263a'); for (let x = q.x + 12; x < q.x + q.w - 14; x += 14) poly(c, [[x, y - h / 2], [x + 4, y - h + 1.5], [x + 8, y - h / 2], [x + 4, y - 1.5]], '#ffd34d'); c.fillStyle = '#2a4f9a'; c.fillRect(q.x + 5, y - h, 4, h); c.fillRect(q.x + q.w - 9, y - h, 4, h); }
function wash(c, G, q, t, calm) { const y = q.y + q.h * 0.25, sw = calm ? 0 : Math.sin(t * 1.7) * 2; line(c, [[q.x + G.sl, y], [q.x + q.w - G.sl, y]], 1.6, INK); [['#fff', 0.2], ['#ffd34d', 0.36], ['#7fb4e6', 0.68], ['#fff', 0.84]].forEach((k, i) => { const x = q.x + q.w * k[1], w = q.w * 0.11, h = q.h * (i % 2 ? 0.22 : 0.3); poly(c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 + sw, y + h], [x - w / 2 + sw, y + h]], k[0]); }); }
/** The bench by the door for those who may stay outside. x, y: middle of its feet; seats: how many. The seat is 0.24 h high. */
function bench(c, x, y, w, h, seats, taken) {
  const s = h * 0.24, x0 = x - w / 2; oval(c, x, y + 1, w * 0.5, 4, 'rgba(46,26,64,.22)');
  [0.08, 0.92].forEach((k) => { c.fillStyle = '#4a3a4f'; c.fillRect(x0 + w * k - 2.5, y - h * 0.62, 5, h * 0.62); });
  box(c, x0, y - h * 0.62, w, h * 0.13, 3, '#4c9a6a'); box(c, x0, y - h * 0.44, w, h * 0.12, 3, '#3f8459'); box(c, x0 - 2, y - s, w + 4, h * 0.1, 3, '#5bb07c');
  if (taken) return;
  const r = Math.max(10, h * 0.15), by = y - h * 0.62 - r * 1.2; c.fillStyle = INK; c.fillRect(x - 1.5, by, 3, r * 1.4); box(c, x - r * 1.9, by - r, r * 3.8, r * 2, 5, INK);
  disc(c, x - r * 0.75, by - r * 0.34, r * 0.3, '#ffd34d'); box(c, x - r * 1.22, by, r * 0.94, r * 0.62, r * 0.28, '#ffd34d'); words(c, String(seats), x + r * 0.8, by, r * 1.5, '#ffd34d');
}
/** How high the street lamp is, and its size: it never reaches over the ground floor. y: feet of whoever stands in the street. */
function lamp(G, y) { const p = clamp(y - G.y1 - G.foot + 14, 58, 168); return { p, z: clamp(p / 130, 0.55, 1.1) }; }
/** How tall somebody in the street may be: on a tall screen no taller than the free street, on a wide one no wider than the free side. y: his feet, h: at most */
const small = (G, y, h, wide) => Math.min(h, wide ? Math.max(46, (G.x0 - G.box.x) * 1.7) : Math.max(44, y - G.y1 - G.foot + 8));
/** At night the bekçi makes his round under the street lamp. Both stay below the ground floor: the joke is up there.
    at: [x, feet, height] of a person in the street, from: free from here on. */
function watch(c, G, o) {
  const [x0, y, h0] = o.at, h = small(G, y, h0, o.wide), k = h / 100, span = o.wide ? 0 : (o.W - o.from) * 0.5 - h * 0.5, mid = o.wide ? x0 : o.from + (o.W - o.from) * 0.5, f = o.still ? 0.2 : Math.sin(o.t * 0.32), x = mid + f * span, way = o.still ? 1 : Math.cos(o.t * 0.32) < 0 ? -1 : 1, lx = o.W * 0.86;
  c.save(); c.globalAlpha = o.a;
  if (!o.wide) {
    const { p, z } = lamp(G, y); oval(c, lx, y + 2, 74 * z, 11 * z, 'rgba(255,216,120,.22)'); poly(c, [[lx - 9 * z, y - p], [lx + 9 * z, y - p], [lx + 70 * z, y + 2], [lx - 70 * z, y + 2]], 'rgba(255,216,120,.13)');
    c.fillStyle = '#1a1030'; c.fillRect(lx - 2.4 * z, y - p + 6, 4.8 * z, p - 4); box(c, lx - 10 * z, y - 4 * z, 20 * z, 7 * z, 2, '#1a1030'); box(c, lx - 9 * z, y - p - 9 * z, 18 * z, 20 * z, 4, '#ffe27a'); poly(c, [[lx - 13 * z, y - p - 7 * z], [lx, y - p - 21 * z], [lx + 13 * z, y - p - 7 * z]], '#1a1030');
  }
  c.translate(x, y); c.scale(k, k); const step = o.still || o.wide ? 0 : Math.abs(Math.sin(o.t * 3.4)) * 2.4; c.translate(0, -step);
  poly(c, [[way * 26, -34], [way * 92, -8 + step], [way * 92, 4 + step], [way * 30, 2 + step]], 'rgba(255,226,120,.2)'); People.draw(c, 'z', { m: 'calm', t: o.t, v: 0, look: way, night: true }); box(c, way * 26 - 6, -34, 12, 14, 3, '#ffe27a'); arc(c, way * 26, -34, 5, Math.PI, TAU, 2, INK);
  c.restore();
}
return { STYLES, watch, lamp, small, style, layout, rect, floorOf, colX, isOpen, street, paint, flat, mini, miniHeight, stream, shaftStream, stopMark, smoke, cabin, rug, wash, bench };
})();

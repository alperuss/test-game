/* App: title, map of the tour, results, endless show, costumes, links from friends.
   Every screen is painted into one low resolution picture; the buttons on it are real ones
   (keyboard, screen readers) that lie invisibly on their painted places.

   Two brushes paint the same screens: pixels, and the new look (js/look.js, `rich`) when the acts are shown in 3D. Behind the title
   and the costumes there is then a living scene (uc/title.js), see `scene`.

   Order: 1 what is remembered   2 what Müdür says   3 pencil   4 screens and buttons
          5 running a show       6 the screens       7 back, keys, links, size   8 start */
(function (root) {
  'use strict';
  const X = root.Pixels, S = root.Sprites, Stage = root.Stage, Sound = root.Sound, Show = root.Show, Store = root.Store, Share = root.Share, Tour = root.Tour, Acts = root.Acts, P = X.PAL, L = root.Look, Pic = root.Picture;
  const doc = document, home = doc.getElementById('home'), num = X.number;
  const now = () => root.performance.now();
  const calm = () => !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const isInt = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  const play = (n, d) => Sound.play(n, d);

  // ==== 1 what is remembered =========================================================
  const PER = 5, COUNT = Tour.acts.length;
  const have = ['lion', 'balls', 'rope', 'horse', 'trapeze'].filter(a => Acts[a]);
  const TOWNS = Tour.towns;
  const actOf = n => Tour.acts[n];
  // Links carry the day; the seed of the evening is made from it here and nowhere else.
  const evening = day => { const d = new Date((day + Date.UTC(2026, 0, 1) / 864e5) * 864e5); return Tour.endless(Tour.today(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12))); };
  const actName = n => actOf(n).name || Acts[actOf(n).act].name;
  const townOf = n => Math.floor(n / PER);
  const place3 = n => TOWNS[townOf(n)].name + ', ' + (n % PER + 1) + '. perde'; // one name with a place, short enough for a button

  /* 'tour': { n: [bits, points] }, bits 1 finished, 2 without a fall, 4 enough bonus. The three
     stars are collected one by one, they need not come from the same round. */
  const tour = () => { const t = Store.get('tour', {}); return t && typeof t === 'object' ? t : {}; };
  const actRec = n => { const r = tour()[n]; return Array.isArray(r) && isInt(r[0], 0, 7) && isInt(r[1], 0, 1e8) ? r : [0, 0]; };
  const count = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);
  const starsOf = n => count(actRec(n)[0]);
  const solved = n => !!(actRec(n)[0] & 1);
  const first = () => { for (let n = 0; n < COUNT; n++) if (!solved(n)) return n; return COUNT; };
  const isOpen = n => n >= 0 && n < COUNT && n <= first() + 2;
  const nextOf = n => (n + 1 < COUNT && isOpen(n + 1) ? n + 1 : goOn());
  const goOn = () => { const f = first(); if (f < COUNT) return f; for (let n = 0; n < COUNT; n++) if (starsOf(n) < 3) return n; return COUNT - 1; };
  const allStars = () => { let s = 0; for (let n = 0; n < COUNT; n++) s += starsOf(n); return s; };
  const amount = (key) => { const v = Store.get(key, 0); return isInt(v, 0, 1e12) ? v : 0; };

  const COSTUMES = S.COSTUMES || [{ id: 'klasik', name: 'Klasik' }];
  const NEED = [0, 5000, 15000, 35000, 70000, 130000, 220000, 350000]; // points ever earned
  const ownedAt = p => NEED.filter((v, i) => i < COSTUMES.length && p >= v).length;
  const costume = () => { const id = Store.get('costume', 'klasik'), i = COSTUMES.findIndex(c => c.id === id); return i >= 0 && i < ownedAt(amount('total')) ? id : COSTUMES[0].id; };
  const nextCostume = () => { const i = ownedAt(amount('total')); return i < COSTUMES.length ? { i, name: COSTUMES[i].name, left: NEED[i] - amount('total'), part: (amount('total') - NEED[i - 1]) / (NEED[i] - NEED[i - 1]) } : null; };
  const seen = () => { const s = Store.get('seen', {}); return s && typeof s === 'object' ? s : {}; };

  // ==== 2 what Müdür says =============================================================
  // Dry, short, never nasty. By act and by the cause of the fall, `any` fits every cause.
  const SAYS = {
    lion: {
      cember: ['Ortası boştu. Oradan geçiliyor.', 'Yangın tüpü solda. Bilgin olsun.', 'İtfaiyeyi aramadım. Alıştılar.', 'Çemberin bir içi var, bir dışı var.', 'Kaşların yerinde. Baktım, biri yerinde.'],
      kucuk: ['O çember kese içindi, senin için değil.', 'Altından geçmek bedavaydı.', 'Kese kaldı, sen de kaldın.'],
      mangal: ['Mangal dün de oradaydı.', 'Mangalın üstünden atlanır, içinden geçilmez.', 'Paçan tütüyor. Söyleyeyim dedim.', 'Köfteler olmuş. Sen de olmuşsun.'],
      any: ['Minnoş köftesini artık peşin istiyor.', 'Minnoş yoruldu. Daha doğrusu sıkıldı.', 'Aslanın suçu yok. O sadece koştu.']
    },
    balls: {
      talas: ['Talaşı bu sabah serdik. İyi geldi mi?', 'Toplar gitti, sen kaldın.', 'Bastığın yer top değildi. Küçük bir ayrıntı.', 'Talaş burundan bir haftada çıkar.', 'İki topun arasında bir şey yok. Kontrol ettik.'],
      carpma: ['Toplar anlaşamadı, sen arada kaldın.', 'Tok. Duydun mu? Herkes duydu.', 'Toplar çarpışınca atlanır. Bir yere yaz.'],
      sonuk: ['O topu şişirecektik. Bugün, yarın derken.', 'Sönük topta fazla durulmaz. Öğrendik.', 'Pompa bozuk. Top da bozuk. Sen sağlamsın.'],
      any: ['Topların suçu yok. Hep yuvarlaktılar.', 'Aşağıdan güzel görünüyordun.', 'Top tepesinde yaşamak kolay değil.']
    },
    rope: {
      kedi: ['Kediye selam ver, üstünden atla.', 'Kedinin mama saati gelmişti. Acelesi vardı.', 'İp dar. İki kişi yan yana sığmıyor.'],
      kule: ['Üst üste çıkmışlardı. Uzun basmak lazımdı.', 'Kedi üstünde kedi. Bir atlayış yetmedi.'],
      bisiklet: ['Bisikletin freni yokmuş. Yeni öğrendik.', 'Kedinin bisikleti var, senin yok.'],
      lamba: ['Lambanın altından kısa dokunuşla geçilir.', 'Lambaya bir şey olmadı. Sorarsan.'],
      birdirbir: ['Sarı bereli senin üstünden atlayacaktı.', 'İkiniz aynı anda havadaydınız. Dar geldi.'],
      any: ['İp inceydi, kabul ediyorum.', 'Ağ bugün de mesaiye kaldı.', 'İp sallanır. İşi bu.', 'Yukarısı serin, aşağısı ağ.', 'Ağ seni adınla çağırıyor artık.']
    },
    horse: {
      engel: ['Engelin üstü boştu.', 'Engeli kırmızıya boyadık. Yetmedi.', 'Karamel perçeminden görmüyor. Sen niye görmedin?'],
      su: ['Ördek uyuyordu. Uyandırdın.', 'Su soğuktu, değil mi? Öyle bıraktık.'],
      flama: ['Flamalar alçaktı. Asanı bulacağım.', 'Kısa bir hop yeterdi. Uzun olanı seçtin.'],
      sirt: ['Karamel gitti. Haberi bile yok.', 'Eyer hâlâ sıcak. Buyur.', 'Şemsiye vardı. Açmak serbest.', 'İnmek için durmasını bekleseydin.'],
      any: ['At koşuyor, sen oturuyorsun. Ters oldu.', 'Karamel turu bitirdi, seni soruyor.', 'Yerdeki iz sana çok benziyor.', 'Karamel arkasına baktı. Bir kere.']
    },
    trapeze: {
      ag: ['Sopa oradaydı, sen buradaydın.', 'Bırakmak kolay. Tutmak ayrı konu.', 'Sopa geri gelirdi. Hep gelir.', 'El sallaman hoştu. Tutman gerekirdi.'],
      cember: ['Havada da çember var. Afişte yazıyor.', 'Uçarken yanmak ayrı bir dal.'],
      any: ['Havada durulmuyor. Ben de denedim.', 'Uçtun, kabul. İnişi konuşalım.', 'Ağ bu akşam çok doldu.', 'Kanat takmayı düşünmedik değil.']
    },
    early: ['Seyirci daha çekirdek paketini açmamıştı.', 'Işıkçı seni bulana kadar bitti.', 'Kısa oldu ama başı güzeldi.', 'Perde yeni açılmıştı. Kapatmadık bile.'],
    almost: ['Platform seni görmüştü.', 'Bitişi gördün mü? Güzel yer.', 'Az kalmıştı. Keşke saymasaydım.', 'Bu kadar yaklaşıp düşmek de ustalık.'],
    clean: ['Hiç düşmedin. Konuşacak bir şey bırakmadın.', 'Düşmedin. Yanlış sirke mi geldim?', 'Fena değil. Bunu herkese söylemem.', 'Sigortacı da alkışladı.', 'Gösteri dediğin bu. Bunu bir kere söylerim.', 'Seyirci çekirdeği bıraktı, seni izledi.'],
    fell: ['Düştün, kalktın, bitirdin. Sirk budur.', 'Seyirci düşüşü numara sandı. Bozma.', 'Vardın ya, gerisini ben anlatmam.', 'Yamuk yumuk ama bitti.', 'Üstün başın dağınık, alkış cebinde.', 'Düşmesen de olurdu ama eğlencesi kaçardı.'],
    done: { lion: ['Minnoş iki köfte hak etti. Sen bir.', 'Çemberler sağlam. Sen de öyle sayılırsın.'], balls: ['Toplar seni sevdi. Toplar herkesi sever.', 'Topları topladık. Sen de toparlan.'], rope: ['Karşıya köprü de var, bilgin olsun.', 'Kediler evine vardı. Sen de vardın.'], horse: ['Karamel bütün işi yaptı. Eğilmen güzeldi.', 'Karamel durdu. Sen de durabilirsin.'], trapeze: ['Her seferinde bir sopa çıktı. Şans işte.', 'Ayağın yere bastı. Fotoğrafını çekelim.'] },
    record: ['Rekoru duvara yazdım. Kurşun kalemle.', 'Yeni rekor. Eskisi biraz alındı.', 'Afişe adını büyük yazacağım. Yer kalırsa.', 'Rekor senin, süpürge de senin.'],
    close: ['Rekor korktu. Gördüm.', 'Bir numara daha yapsan tamamdı.', 'Rekorun ensesindeydin.', 'Bu kadar az farkla kaçırmak insanı yorar.'],
    endless: ['Gösteri bitmez. Zıpır biter.', 'Bitmeyen gösteriydi, sen bitirdin.', 'Yarın başka program var. Bugün bu.', 'Seyirci gitmedi. Bir daha çıkacak mısın?', 'Mola verdik diyelim.']
  };
  let said = []; // the last ones, so that nothing comes back soon and never twice in a row
  const say = lists => {
    const last = Store.get('said', ''), pool = [].concat.apply([], lists.filter(Boolean));
    let q = pool.filter(t => t !== last && said.indexOf(t) < 0); if (!q.length) q = pool.filter(t => t !== last); if (!q.length) q = pool;
    const t = q[Math.floor(Math.random() * q.length)]; said.push(t); if (said.length > 24) said.shift(); Store.set('said', t); return t;
  };
  const lostLine = (act, by, way, left) => {
    if (left <= 10 && Math.random() < 0.7) return say([SAYS.almost]);
    if (way < 15 && Math.random() < 0.4) return say([SAYS.early]);
    const a = SAYS[act] || SAYS.balls; return say([a[by], a[by] && Math.random() < 0.7 ? null : a.any]);
  };

  // ==== 3 pencil ========================================================================
  let g = null, W = 0, H = 0, css = 1, upright = true, top = 0, bot = 0, lef = 0, rig = 0, rich = false, sharp = 1;
  const wid = (t, s) => (rich ? L.width(t, s) : X.width(t, s)), wrap = (t, m, s) => (rich ? L.wrap(t, m, s) : X.wrap(t, m, s)), LINE = s => (rich ? (s > 1 ? 21 : 12.4) : s > 1 ? 18 : 11);
  const cv = doc.createElement('canvas'), fill = (c, x, y, w, h) => { g.fillStyle = P[c]; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  // a box with its corners taken off, `edge` around it
  const box = (x, y, w, h, c, edge) => { if (rich) { L.round(x, y, w, h, 3.5); g.fillStyle = L.INK[c] || P[c]; g.fill(); if (edge) { g.lineWidth = 0.7; g.strokeStyle = 'rgba(70,24,20,.55)'; g.stroke(); } return; } x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (edge) { fill(edge, x + 1, y, w - 2, h); fill(edge, x, y + 1, w, h - 2); x++; y++; w -= 2; h -= 2; } fill(c, x + 1, y, w - 2, h); fill(c, x, y + 1, w, h - 2); };
  const write = (t, x, y, o) => (rich ? L.text(g, t, x, y, o) : X.text(g, t, x, y, o));
  const para = (lines, x, y, o) => lines.forEach((l, i) => write(l, x, y + i * LINE(1), o));
  const dither = (c, x, y, w, h) => { let q = dither[c]; if (!q) { const k = X.canvas(64, 64), d = k.getContext('2d'); d.fillStyle = P[c]; for (let j = 0; j < 64; j++) for (let i = j & 1; i < 64; i += 2) d.fillRect(i, j, 1, 1); q = dither[c] = k; } g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let j = y - y % 64; j < y + h; j += 64) for (let i = x - x % 64; i < x + w; i += 64) g.drawImage(q, i, j); g.restore(); };
  const poster = (x, y, w, h) => { if (rich) { L.paper(x, y, w, h); return; } box(x + 1, y + 2, w, h, 'k'); box(x, y, w, h, 'c', 'k'); fill('r', x + 3, y + 3, w - 6, 1); fill('r', x + 3, y + h - 4, w - 6, 1); fill('r', x + 3, y + 3, 1, h - 6); fill('r', x + w - 4, y + 3, 1, h - 6); };

  const own = {}, sprite = (name, w, h, ax, ay, fn) => { own[name] = () => (own['$' + name] = own['$' + name] || X.sprite(w, h, ax, ay, fn)); };
  const ACTS = { lion: 1, balls: 1, rope: 1, horse: 1, trapeze: 1 };
  const put = (name, x, y, flip) => { if (rich) { if (name === 'mini' || name === 'mini0') { L.mini(x + 0.5, y + 0.5, name === 'mini'); return null; } if (name === 'star' || name === 'star0') { L.star(x, y, name === 'star'); return null; } if (ACTS[name] && L.pic(name, x - 10.5, y - 10.5, 21, 21)) return null; if (L.sign(name, x, y)) return null; } const s = own[name](); X.put(g, s, x, y, flip); return s; };
  const starShape = (p, cx, cy, r, c) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.47 : r; pts.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } p.poly(pts, c); };
  sprite('star', 25, 25, 12, 12, p => { starShape(p, 12.5, 13, 11.4, 'y'); starShape(p, 11.6, 11.6, 6.5, 'Y'); for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) if (p.get(x, y) === 'y' && (x + y > 29 || y > 18)) p.set(x, y, 'o'); p.outline('k'); });
  sprite('star0', 25, 25, 12, 12, p => { starShape(p, 12.5, 13, 11.4, 'C'); p.outline('S'); });
  sprite('mini', 7, 7, 3, 3, p => p.rows(0, 0, ['...y...', '...y...', 'yyyYyyy', '.yYyyy.', '..yyy..', '.oy.yo.', '.o...o.']));
  sprite('mini0', 7, 7, 3, 3, p => p.rows(0, 0, ['...C...', '...C...', 'CCCCCCC', '.CCCCC.', '..CCC..', '.CC.CC.', '.C...C.']));
  // the five acts, 17 x 17
  sprite('lion', 19, 19, 9, 9, p => { for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, x = 9.5 + Math.cos(a) * 5.4, y = 10.5 + Math.sin(a) * 6.4; p.rect(Math.round(x - 1), Math.round(y - 1), 2, 2, i % 9 < 4 ? 'o' : 'y'); } for (const q of [[4, 4], [9, 2], [14, 4], [2, 9], [16, 9]]) { p.set(q[0], q[1], 'r'); p.set(q[0], q[1] - 1, 'r'); } p.outline('k'); });
  sprite('balls', 19, 19, 9, 9, p => { for (let y = 0; y < 19; y++) for (let x = 0; x < 19; x++) { const a = x - 9, b = y - 9; if (a * a + b * b < 58) p.set(x, y, Math.floor(Math.atan2(b, a) / 1.0472 + 6.3) % 2 ? 'r' : 'w'); } p.disc(9.5, 9.5, 1.8, 1.8, 'y'); p.outline('k'); });
  sprite('rope', 19, 19, 9, 9, p => { p.disc(9.5, 4.5, 2.6, 2.6, 'c'); p.rect(8, 7, 4, 4, 'y'); p.rect(8, 11, 1, 3, 'P').rect(11, 11, 1, 3, 'P'); p.rect(8, 1, 3, 2, 'u'); p.outline('k'); p.rect(1, 8, 17, 1, 'r'); p.rect(0, 9, 2, 1, 'r').rect(17, 9, 2, 1, 'r'); for (let x = 0; x < 19; x++) { const y = 14 + Math.round(1.6 * Math.sin(x / 18 * Math.PI)); p.set(x, y, 'S'); p.set(x, y + 1, 'k'); } });
  sprite('horse', 19, 19, 9, 9, p => { p.poly([[2, 18], [11, 18], [11, 11], [15, 12], [18, 9], [16, 6], [11, 3], [7, 4]], 's'); p.poly([[2, 18], [2, 14], [6, 4], [10, 2], [11, 5], [8, 8], [6, 18]], 'c'); p.rect(9, 0, 2, 3, 's'); p.disc(12, 5, 2.2, 1.6, 'c'); p.set(12, 7, 'k').set(12, 8, 'k'); p.set(16, 9, 'b'); p.line(9, 12, 14, 8, 'r', 1); p.outline('k'); });
  sprite('trapeze', 19, 19, 9, 9, p => { p.rect(6, 7, 6, 4, 'y'); p.disc(9.5, 14, 2.6, 2.6, 'c'); p.rect(6, 3, 1, 5, 'P').rect(11, 3, 1, 5, 'P'); p.rect(5, 11, 1, 4, 'o').rect(13, 11, 1, 4, 'o'); p.outline('k'); p.line(2, 0, 2, 2, 'S', 1).line(16, 0, 16, 2, 'S', 1); p.rect(1, 2, 17, 2, 'r'); p.rect(1, 2, 3, 2, 'y').rect(15, 2, 3, 2, 'y'); });
  sprite('lock', 11, 12, 5, 6, p => { p.rect(3, 1, 5, 5, 'e').rect(4, 2, 3, 4, ''); p.rect(2, 5, 7, 6, 'y'); p.rect(2, 9, 7, 2, 'o'); p.rect(5, 7, 1, 2, 'k'); p.outline('k'); });
  sprite('back', 13, 13, 6, 6, p => { p.poly([[1, 6.5], [7, 1], [7, 12]], 'w'); p.rect(6, 5, 6, 3, 'w'); });
  sprite('go', 13, 13, 6, 6, p => { p.poly([[2, 0], [12, 6.5], [2, 13]], 'w'); });
  sprite('house', 15, 14, 7, 7, p => { p.poly([[1, 7], [7.5, 1], [14, 7]], 'w'); p.rect(3, 7, 9, 6, 'w'); p.rect(6, 9, 3, 4, 't'); });
  sprite('loud', 15, 13, 7, 6, p => { p.rect(1, 4, 3, 5, 'w'); p.poly([[3, 4], [8, 0], [8, 13], [3, 9]], 'w'); p.rect(10, 4, 1, 5, 'w'); p.rect(12, 2, 1, 9, 'w'); });
  sprite('mute', 15, 13, 7, 6, p => { p.rect(1, 4, 3, 5, 'c'); p.poly([[3, 4], [8, 0], [8, 13], [3, 9]], 'c'); p.line(1, 12, 13, 0, 'r', 2); });
  const TENT = 'ruPoglyR'; // one colour for every town
  for (let i = 0; i < 9; i++) sprite('tent' + i, 21, 18, 10, 17, p => {
    const c = i < 8 ? TENT[i] : 'C';
    p.poly([[10.5, 3], [19, 9], [2, 9]], c); p.rect(3, 9, 15, 8, c); for (const x of [6, 12]) { p.rect(x, 9, 3, 8, 'c'); p.line(x + 1, 8, 10, 4, 'c', 1); } p.rect(9, 11, 3, 6, i < 8 ? 'k' : 'S'); p.rect(2, 9, 17, 1, i < 8 ? 'y' : 'S'); p.rect(10, 0, 1, 4, 'b'); if (i < 8) p.rect(11, 0, 4, 2, 'y'); p.outline(i < 8 ? 'k' : 'S');
  });
  for (let f = 0; f < 2; f++) sprite('van' + f, 27, 20, 13, 19, p => { // the caravan with Minnoş at the window
    p.rect(2, 4, 19, 11, 'r'); p.rect(2, 4, 19, 2, 'y'); p.rect(2, 13, 19, 2, 'R'); p.rect(21, 12, 5, 1, 'e'); p.rect(5, 7, 9, 6, 'k'); p.disc(9.5, 10, 3.8, 3.4, 'b'); p.disc(10.2, 10.4, 2.2, 2, 'o'); p.set(10, 10, 'k').set(12, 10, 'k'); p.rect(16, 7, 3, 8, 'c');
    for (const x of [6, 16]) { p.disc(x + 0.5, 16, 2.8, 2.8, 'C'); p.set(x + (f ? 1 : -1), 16, 'B').set(x, 16 + (f ? -1 : 1), 'B'); } p.outline('k');
  });

  // The name of the game in fat letters of its own; each letter hangs a little differently.
  const FAT = {
    S: [0, '..xxxxxxx|.xxxxxxxx|xxxx.....|xxx......|xxxxxx...|.xxxxxxx.|...xxxxxx|......xxx|.....xxxx|xxxxxxxxx|xxxxxxxx.|xxxxxxx..'], i: [0, '.xx|xxx|...|xxx|xxx|xxx|xxx|xxx|xxx|xxx|xxx|xxx'], r: [3, 'xxx.xx|xxxxxx|xxxxxx|xxxx..|xxx...|xxx...|xxx...|xxx...|xxx...'],
    k: [0, 'xxx.....|xxx.....|xxx.....|xxx..xxx|xxx.xxx.|xxxxxx..|xxxxx...|xxxxxx..|xxxxxxx.|xxx.xxxx|xxx..xxx|xxx..xxx'], g: [3, '.xxxxxxx|xxxxxxxx|xxx..xxx|xxx..xxx|xxx..xxx|xxxxxxxx|.xxxxxxx|.....xxx|.....xxx|xxxxxxxx|xxxxxxx.'],
    e: [3, '.xxxxxx.|xxxxxxxx|xxx..xxx|xxx..xxx|xxxxxxxx|xxxxxxxx|xxx.....|xxxxxxxx|.xxxxxxx'], l: [0, 'xxx.|xxx.|xxx.|xxx.|xxx.|xxx.|xxx.|xxx.|xxx.|xxx.|xxxx|.xxx'], d: [0, '.....xxx|.....xxx|.....xxx|.xxxxxxx|xxxxxxxx|xxx..xxx|xxx..xxx|xxx..xxx|xxx..xxx|xxx..xxx|xxxxxxxx|.xxxxxxx']
  };
  const LOGO = {}, fatW = text => [...text].reduce((s, ch) => s + (ch === ' ' ? 4 : FAT[ch][1].indexOf('|') + 1), -1);
  const logo = (text, cx, y, z, t) => {
    let x = Math.round(cx - fatW(text) * z / 2);
    [...text].forEach((ch, i) => {
      if (ch === ' ') { x += 4 * z; return; }
      const rows = FAT[ch][1].split('|'), w = rows[0].length, key = ch + z; let c = LOGO[key];
      if (!c) {
        const p = new X.Paper(w * z + 6, 16 * z + 6);
        for (let j = 0; j < rows.length; j++) for (let k = 0; k < w; k++) if (rows[j][k] === 'x') { p.rect(3 + k * z, 3 + (j + FAT[ch][0]) * z, z, z, 'w'); }
        for (let j = 0; j < p.h; j++) for (let k = 0; k < p.w; k++) if (p.get(k, j)) { // light from above, from light yellow to red, a bright edge on top
          const q = (j - 3) / (12 * z) + ((k + j) % 2) * 0.07, up = !p.get(k, j - 1); p.set(k, j, up ? 'w' : q < 0.2 ? 'Y' : q < 0.55 ? 'y' : q < 0.82 ? 'o' : 'r'); }
        p.outline('k'); p.outline('k'); for (let j = p.h - 1; j > 0; j--) for (let k = 0; k < p.w; k++) if (!p.get(k, j) && p.get(k, j - 1)) p.set(k, j, 'k'); c = LOGO[key] = p.canvas();
      }
      const dy = Math.round((i % 2 ? 0.4 : -0.4) * z - (calm() ? 0 : Math.max(0, Math.sin(t * 2.2 - i * 0.55) - 0.6) * z * 2));
      g.drawImage(c, x - 3, Math.round(y - 3 + dy)); x += (w + 1) * z;
    });
  };

  // ==== 4 screens and buttons ==============================================================
  /* A screen is a function that returns { title, say, over, place() -> buttons, paint(t), up(), any, tune }.
     place() is asked again when the size changes. A button: { id, label, sub, name, kind, x, y, w, h, act, after,
     icon, href, draw }. `after`: seconds until it works; until then it is still on its way in and looks so. */
  let cur = null, els = new Map(), raf = 0, painted = 0, insets = null, live = null, head = null, note = null, keyed = false;
  const GUARD = 0.24;
  const age = () => (now() - cur.t0) / 1000;
  let dirty = true; const wait = b => (b.after === undefined ? GUARD : b.after);
  const build = () => {
    home.textContent = ''; home.style.cssText = ''; home.setAttribute('role', 'main');
    head = doc.createElement('h1'); head.className = 'sr'; live = doc.createElement('p'); live.className = 'sr'; live.setAttribute('aria-live', 'polite');
    insets = doc.createElement('div'); insets.id = 'insets'; home.append(cv, head, live, insets); cv.setAttribute('aria-hidden', 'true');
  };
  let blank = false; // a frame that is hidden or has no size yet: nothing is painted, everything is laid out for a small phone until the size comes (sized)
  const measure = () => {
    let w0 = home.clientWidth || root.innerWidth, h0 = home.clientHeight || root.innerHeight; const was = blank; blank = !(w0 > 1 && h0 > 1); if (blank) { w0 = 320; h0 = 568; } else if (was && cur) { cur.born = now(); dirty = true; }
    rich = !!(L && L.on); doc.documentElement.classList.toggle('rich', rich); if (rich) L.load(); if (!rich && scene) curtainDown();
    const m = (rich ? L : X).fit(cv, w0, h0); sharp = m.k || 1; const q = root.getComputedStyle(insets), px = k => Math.ceil((parseFloat(q['padding' + k]) || 0) / m.css);
    g = m.g; W = m.W; H = m.H; css = m.css; upright = m.upright; top = px('Top'); bot = px('Bottom'); lef = px('Left'); rig = px('Right');
  };
  // The big button has the same place on every screen, the second one is above it, small ones below.
  const slot = k => {
    const w = upright ? W - 12 : 148, x = upright ? 6 : W - rig - w - 6, y = H - Math.max(4, bot);
    return k === 'A' ? { x, y: y - 71, w, h: 36 } : k === 'B' ? { x, y: y - 111, w, h: 36 } : { x, y: y - 29, w, h: 26 };
  };
  const row = list => { const c = slot('C'), n = list.length, w = Math.floor((c.w - (n - 1) * 4) / n); return list.map((b, i) => Object.assign({ x: c.x + i * (w + 4), y: c.y, w, h: c.h, kind: 'small' }, b)); };
  const corner = (side, b) => Object.assign({ x: side < 0 ? lef + 4 : W - rig - 28, y: top + 4, w: 24, h: 22, kind: 'icon' }, b);
  // the page with all games is one folder up; inside a frame there is no such page
  const framed = (() => { try { return root.top !== root; } catch (e) { return true; } })(), gamesButton = () => corner(-1, { id: 'games', name: 'Bütün oyunlar', icon: 'house', href: '../' });
  const soundButton = more => corner(1, Object.assign({ id: 'sound', name: Sound.muted ? 'Sesi aç' : 'Sesi kapat', icon: Sound.muted ? 'mute' : 'loud', act: () => { Sound.muted = !Sound.muted; Store.set('mute', !!Sound.muted); if (!Sound.muted) { Sound.wake(true); music(); play('tik'); } refresh(); } }, more));
  const backButton = (icon, name) => corner(-1, { id: 'back', name: name || 'Geri', icon: icon || 'back', act: () => goBack() });

  const show = (name, arg) => {
    if (pending && (name === 'title' || name === 'map')) { name = 'duel'; arg = pending; pending = null; } // the invitation that came during a show
    leave(); measure(); home.hidden = false;
    const def = SCREENS[name](arg); cur = Object.assign({ name, arg, t0: now(), timers: [] }, def); painted = 0;
    home.className = def.over ? 'over' : ''; for (const e of els.values()) e.remove(); els.clear();
    head.textContent = def.title; doc.title = name === 'title' || def.over ? 'Sirk geldi' : def.title + ', Sirk geldi'; live.textContent = '';
    if (!def.over) { if (Show.peek().phase !== 'off') Show.close(); } else if (name !== 'pause' && Show.peek().paused && !doc.hidden) Show.resume();
    place(); const me = cur; cur.timers.push(root.setTimeout(() => { if (cur === me) live.textContent = def.say || ''; }, 60));
    if (def.start) def.start(me); music(); guard(); if (keyed) focusMain();
    if (name === 'title' || name === 'map' || (name === 'done' && arg.next !== undefined)) later(800, () => { const a = actOf(name === 'done' ? arg.next : goOn()); if (a) Show.prepare({ act: a.act, level: a.level, seed: a.seed }); }); // the next act is ready before it is asked for
    if (name === 'duel') later(300, () => { const a = evening(arg.day).next(0); if (a) Show.prepare({ act: a.act, level: a.level, seed: a.seed }); });
    if (def.over && Pic && Pic.tired) toast('Görüntü yavaştı, piksele geçtik. Kostümler sayfasında değişir.', 3.8);
    if (!raf) raf = root.requestAnimationFrame(frame); paint(); me.born = now();
  };
  const leave = () => { if (cur) { cur.timers.forEach(root.clearTimeout); if (cur.end) cur.end(); } cur = null; if (scene) curtainDown(); };
  const later = (ms, fn) => { const me = cur; me.timers.push(root.setTimeout(() => { if (cur === me) fn(); }, ms)); };
  const hide = () => { leave(); if (g) g.setTransform(1, 0, 0, 1, 0, 0); for (const e of els.values()) e.remove(); els.clear(); home.className = 'play'; live.textContent = ''; if (g) g.clearRect(0, 0, cv.width, cv.height); };
  const refresh = () => { if (cur) { place(); paint(); } };
  const relook = () => { if (!cur) return; measure(); refresh(); }; // the other brush, on the spot
  if (L) L.onChange = () => { if (rich && cur) refresh(); };
  const focusMain = () => { const e = els.get('main'); if (e) e.focus({ preventScroll: true }); };
  const music = () => { const t = cur && cur.tune; if (t && music.on !== t) { music.on = t; Sound.tune(t, { rate: 1 }); } };

  const place = () => {
    cur.buttons = cur.place(); const keep = new Set();
    for (const b of cur.buttons) {
      keep.add(b.id); let e = els.get(b.id);
      if (!e) { e = b.field ? field(b) : b.href ? doc.createElement('a') : doc.createElement('button'); if (!b.field) wire(e, b); els.set(b.id, e); home.appendChild(e); }
      e.b = b; if (!b.field) { e.setAttribute('aria-label', b.name || b.label + (b.sub ? ', ' + b.sub : '')); if (b.off) e.setAttribute('aria-disabled', 'true'); else e.removeAttribute('aria-disabled'); if (b.on !== undefined) e.setAttribute('aria-pressed', String(!!b.on)); if (b.href) e.href = b.href; e.dataset.id = b.id; }
      const q = e.style; q.left = b.x * css + 'px'; q.top = b.y * css + 'px'; q.width = b.w * css + 'px'; q.height = b.h * css + 'px'; if (b.field) q.fontSize = Math.max(16, Math.round(7.6 * css)) + 'px';
    }
    for (const [id, e] of els) if (!keep.has(id)) { e.remove(); els.delete(id); }
  };
  // Who still hammers when the result comes up did not choose to leave it: in its first seconds only a touch after a short rest counts.
  let beatAt = -1e9, beatGap = 1e9; const rash = b => cur.over && cur.name !== 'pause' && (b.id !== 'main' || cur.name === 'done') && age() < 3 && beatGap < 450;
  const came = ev => { const t = now(), late = t - ev.timeStamp; return late > 0 && late < 1200 ? ev.timeStamp : t; }; // when the finger really came down: a busy phone tells it late
  root.addEventListener('pointerdown', ev => { const t = came(ev); beatGap = t - beatAt; beatAt = t; }, true);
  const wire = (e, b) => {
    e.className = 'hit'; if (!b.href) e.type = 'button'; const mine = cur, early = (b, t) => (t - Math.max(mine.t0, mine.born || 0)) / 1000 < wait(b); let at = 0; // born: when the page was painted
    let id = null, did = -1e9, up = -1e9; // did: when it was done, up: when the finger was lifted (a busy phone brings the click of the same touch late)
    e.addEventListener('pointerdown', ev => { if (ev.pointerType === 'mouse' && ev.button) return; at = came(ev); e.down = dirty = true; id = ev.pointerId; });
    for (const n of ['pointercancel', 'pointerleave']) e.addEventListener(n, () => { e.down = false; dirty = true; });
    // A phone makes no click while another finger rests on the glass or when the thumb slips a little:
    // the lifted finger counts. What needs a real click (links, share sheet, clipboard) keeps it.
    e.addEventListener('pointerup', ev => {
      const was = e.down; e.down = false; dirty = true; if (!was || ev.pointerType === 'mouse' || ev.pointerId !== id || e.b.href || e.b.click) return;
      const r = e.getBoundingClientRect(); if (ev.clientX < r.left - 10 || ev.clientX > r.right + 10 || ev.clientY < r.top - 10 || ev.clientY > r.bottom + 10) return;
      did = now(); up = ev.timeStamp; fire(at);
    });
    const fire = t => { const b = e.b; if (cur !== mine || early(b, t) || rash(b)) return; Sound.wake(true); if (!b.quiet) play('tik'); b.act(); };
    e.addEventListener('click', ev => {
      const b = e.b, t = ev.detail === 0 ? now() : at || ev.timeStamp; /* on a busy phone the click of a touch on the page before may land here: it is as old as that touch */ e.down = false; dirty = true; if (ev.detail && (now() - did < 700 || Math.abs(ev.timeStamp - up) < 300)) { ev.preventDefault(); return; } // done already when the finger was lifted
      // a finger that came down before the button was there did not mean it
      if (cur !== mine || early(b, t) || (ev.detail && rash(b))) { ev.preventDefault(); return; }
      if (b.href) return; Sound.wake(true); if (!b.quiet) play('tik'); b.act();
    });
  };
  const field = b => {
    const e = doc.createElement(b.field === 'line' ? 'input' : 'textarea'); e.className = 'field'; e.setAttribute('aria-label', b.name); e.dataset.id = b.id;
    if (b.field === 'line') Object.assign(e, { type: 'text', maxLength: Share.NAME_MAX, autocomplete: 'given-name', autocapitalize: 'words', spellcheck: false, enterKeyHint: 'done', placeholder: b.hint || '' }); else { e.readOnly = true; }
    e.value = b.value || ''; return e;
  };

  // ---- painting
  const frame = t => {
    raf = root.requestAnimationFrame(frame); if (!cur) { if (sign.on && sign.t > 0) paintSign(); else { root.cancelAnimationFrame(raf); raf = 0; } return; }
    if (blank) return; if (L && rich !== L.on) relook(); if (rich) scenery(t); if (t - painted < 30) return;
    if (rich && !dirty && !note && age() > (cur.alive || 1.9) && age() - drawnAt < 60) return; // nothing moves any more: the canvas stays as it is
    painted = t; paint();
  };
  const paint = () => {
    if (!cur || blank) return; const t = age(); dirty = false; drawnAt = t; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); if (rich) { L.use(g, sharp); L.begin(); }
    cur.paint(t); for (const b of cur.buttons) if (!b.field) button(b, els.get(b.id), t);
    if (note) { const q = (now() - note.t0) / 1000; if (q > note.len) note = null; else { const l = wrap(note.text, W - 40), w = Math.max.apply(null, l.map(s => wid(s))) + 14, y = top + 30 - Math.round(Math.max(0, 0.12 - q) * 200); if (rich) L.key((W - w) / 2, y, w, l.length * LINE(1) + 11, 'main'); else box((W - w) / 2, y, w, l.length * 11 + 9, 'y', 'k'); para(l, W / 2, y + 6, { color: 'k', align: 0 }); } }
    if (!cur.over && !rich && !calm() && t < 0.26) iris(t / 0.26);
  };
  const iris = q => { const r = q * q * Math.hypot(W, H) * 0.6, cy = H * 0.45; g.fillStyle = P.k; for (let y = 0; y < H; y++) { const d = y - cy, h = r * r - d * d, x = h > 0 ? Math.floor(Math.sqrt(h)) : -1; if (x < 0) g.fillRect(0, y, W, 1); else { g.fillRect(0, y, W / 2 - x, 1); g.fillRect(W / 2 + x, y, W, 1); } } };
  let drawnAt = 0;
  const LOOK = { main: ['y', 'Y', 'o', 'k', 'B'], second: ['r', 'p', 'R', 'w', 'Y'], small: ['g', 'm', 't', 'w', 'c'], icon: ['g', 'm', 't', 'w', 'c'] };
  const button = (b, e, t) => {
    if (b.draw) { b.draw(b, e, t); return; } if (rich) { richButton(b, e, t); return; }
    const k = LOOK[b.kind || 'small'], late = b.after === undefined ? 0 : Math.max(0, 1 - t / Math.max(0.01, wait(b))), y = b.y + Math.round(late * late * (H - b.y + 4)), dn = e && e.down && !late ? 2 : 0;
    if (y >= H) return;
    box(b.x, y + 2, b.w, b.h, 'k'); box(b.x, y + dn, b.w, b.h - 1, k[0], 'k'); fill(k[1], b.x + 2, y + dn + 1, b.w - 4, 1); fill(k[2], b.x + 1, y + dn + b.h - 5, b.w - 2, 3); fill(k[2], b.x + 2, y + dn + b.h - 2 - 1, b.w - 4, 1);
    const cx = b.x + b.w / 2, my = y + dn;
    if (b.icon) { put(b.icon, cx, my + (b.h - 4) / 2); return; }
    const big = b.kind !== 'small' && b.h > 32 && wid(b.label, 2) <= b.w - 6 ? 2 : 1, h = 7 * big + (b.sub ? 9 + big * 2 : 0), ty = my + Math.floor((b.h - 3 - h) / 2);
    if (b.stars && b.w > 64) { const q = String(b.stars), w = wid(b.label) + 14 + wid(q), x = Math.round(cx - w / 2); write(b.label, x, ty, { color: k[3] }); put('mini', x + wid(b.label) + 8, ty + 3); write(q, x + w, ty, { color: k[4], align: 1 }); return; }
    write(b.label, cx, ty, { color: k[3], size: big, align: 0 });
    if (b.sub) write(b.sub, cx, ty + 7 * big + 2 + big * 2, { color: k[4], align: 0 });
  };
  const richButton = (b, e, t) => {
    const kind = b.kind || 'small', late = b.after === undefined ? 0 : Math.max(0, 1 - t / Math.max(0.01, wait(b))), y = b.y + late * late * (H - b.y + 8); if (y >= H + 4) return; const c = L.face(kind), my = y + L.key(b.x, y, b.w, b.h, kind, e && e.down && !late), cx = b.x + b.w / 2, h = b.h - Math.min(4, b.h * 0.12), at = (text, k, s, col, x, al) => write(text, x === undefined ? cx : x, my + h * k - 3.5 * s, { color: col, size: s, align: al || 0 });
    if (b.icon) { L.sign(b.icon, cx, my + h / 2, c[5]); return; }
    if (b.stars && b.w > 64) { const q = String(b.stars), w = wid(b.label) + 13 + wid(q), x = cx - w / 2; write(b.label, x, my + h / 2 - 3.5, { color: c[5] }); L.mini(x + wid(b.label) + 7, my + h / 2, true); write(q, x + w, my + h / 2 - 3.5, { color: c[6], align: 1 }); return; }
    if (kind === 'small' && b.h < 28 || b.h <= 25) { at(b.label, 0.5, wid(b.label) > b.w - 6 ? 0.86 : 1, c[5]); return; }
    let s = b.sub ? Math.min(1.6, b.h * 0.05) : 1.9; while (s > 1 && wid(b.label, s) > b.w - 16) s -= 0.1; at(b.label, b.sub ? 0.37 : 0.52, s, c[5]); if (b.sub) at(b.sub, b.h < 30 ? 0.78 : 0.76, Math.min(b.h < 30 ? 0.92 : 1, (b.w - 12) / wid(b.sub)), c[6]);
  };
  // the setting: three dimensions or pixels, at once, wherever one is
  const pictureButton = () => Object.assign({ id: 'picture', kind: rich ? 'small' : 'second', label: 'Görüntü: ' + (Pic.mode === '3b' ? '3 boyutlu' : 'Piksel'), act: () => { Pic.mode = Pic.mode === '3b' ? 'piksel' : '3b'; relook(); } });

  // ---- the living scene behind the title and the costumes (3D only). A screen says scene: { id, state, view, set(v), costume() }
  let scene = null; const stage = { x: 0, lean: 0, shake: 0, ahead: 0, blink: false, curtain: 1, left: 0 };
  const soft = q => (q <= 0 ? 0 : q >= 1 ? 1 : q * q * (3 - 2 * q));
  const curtainDown = () => { scene = null; if (Pic) { Pic.hurry = false; if (Show.peek().phase === 'off') Pic.end(); } };
  const scenery = () => {
    const q = cur.scene; if (!q) return; if (Show.peek().phase !== 'off' || !home.clientWidth) { scene = null; return; } /* a show that somebody opened past the menus */ if (scene && scene.lost) return; const v = stage;
    if (!scene) { if (!Pic.can(q.id)) { if (!q.asked) { q.asked = true; Pic.want(q.id); Pic.hurry = true; } return; } Pic.hurry = false; q.set(v); v.phase = 'title'; v.act = q.id; v.calm = calm(); v.wide = home.clientWidth; v.high = home.clientHeight; Pic.attach(home); scene = { t0: now(), state: { x: 0, speed: 0, goal: 1e6, metre: 20 } }; if (!Pic.begin(q.id, scene.state, { town: q.town, costume: v.costume, view: v })) { scene.lost = true; return; } }
    const t = (now() - scene.t0) / 1000; q.set(v); v.calm = calm(); v.wide = home.clientWidth; v.high = home.clientHeight; v.t = t; v.t0 = Math.max(0, t - 0.3); v.curtain = 1 - soft((t - 0.12) / (v.calm ? 0.3 : 0.9)); v.beat = Sound.beat ? Sound.beat() : undefined; if (q.cues) q.cues(v.t0);
    const seen = Pic.draw(scene.state, v); if (!!scene.seen !== !!seen) { scene.seen = seen; dirty = true; }
  };
  const toast = (text, len) => { note = { text, t0: now(), len: len || 2.6 }; live.textContent = text; };

  // ==== 5 running a show ========================================================================
  let run = null, pending = null;
  const sign = { on: false, t: 0 };
  const startTour = (n, quick) => {
    const a = actOf(n), isNew = !seen()[a.act];
    launch({ kind: 'tour', n, act: a.act }, { act: a.act, level: a.level, seed: a.seed, town: a.town, title: actName(n), line: a.line, best: actRec(n)[1], teach: isNew ? a.teach || 2 : 0, tips: isNew, quick });
  };
  const startEndless = (day, quick) => {
    const prog = evening(day), a = prog.next(0).act, f = Share.of(day).f, s = seen();
    launch({ kind: 'endless', day, before: amount('best') }, { programme: prog, best: amount('best'), teach: s[a] ? 0 : 2, tips: have.some(q => !s[q]), quick, title: f.length ? f[0].n + ' ' + num(f[0].p) : 'Bitmeyen gösteri' });
  };
  const launch = (r, o) => {
    hide(); run = r; r.banked = 0; r.over = false; r.owned = ownedAt(amount('total')); music.on = null;
    if (Show.peek().paused) Show.resume(); // left while paused: its button and the sound must wake up too
    Show.open(Object.assign({ costume: costume(), ownPause: true, onEvent: (n, d) => { if (run === r) heard(r, n, d); }, onEnd: res => { if (run === r) ended(r, res); } }, o));
    if (doc.activeElement && doc.activeElement !== doc.body) doc.activeElement.blur();
    rivals(r); guard();
  };
  const heard = (r, name) => {
    if (name === 'pause') { bank(r, Show.peek().result); if (!r.over) show('pause', r); return; }
    if (name === 'resume') { if (cur && cur.name === 'pause') hide(); rivals(r); return; }
    if (name === 'finish' && r.kind === 'endless') { bank(r, Show.peek().result); const s = seen(), a = Show.peek().act; if (!s[a]) { s[a] = 1; Store.set('seen', s); } }
    if (r.kind === 'endless') rivals(r);
  };
  // Points are written down the moment they are safe, not after the last picture.
  const bank = (r, res) => {
    const more = res.points - r.banked; if (more > 0) { r.banked = res.points; Store.set('total', amount('total') + more); }
    if (r.kind !== 'endless') return;
    if (res.points > amount('best')) Store.set('best', res.points); if (res.points > 0) Share.note(r.day, res);
  };
  const ended = (r, res) => {
    r.over = true; r.res = res; bank(r, res); Store.set('played', 1); root.results = (root.results || []).concat(res);
    const s = seen(); if (!s[r.act || res.diedIn] && (res.done || res.metres > 30)) { s[r.act || res.diedIn] = 1; Store.set('seen', s); }
    const own1 = ownedAt(amount('total')); r.fresh = own1 > r.owned ? COSTUMES[own1 - 1] : null; if (r.fresh) Store.set('fresh', r.fresh.id);
    if (r.kind === 'tour') {
      const old = actRec(r.n), bits = res.done ? 1 | (res.falls ? 0 : 2) | (res.bonus >= res.need ? 4 : 0) : 0, t = tour(); r.old = old[0]; r.bits = bits; r.solved0 = first();
      t[r.n] = [old[0] | bits, Math.max(old[1], res.points)]; Store.set('tour', t); r.next = nextOf(r.n);
    }
    r.left = Show.peek().view.left; r.line = res.done ? say(res.falls ? [SAYS.fell, SAYS.done[r.act]] : [SAYS.clean, SAYS.done[r.act]]) : r.kind === 'tour' ? lostLine(r.act, res.diedBy, res.metres, r.left)
      : res.points > r.before && r.before ? say([SAYS.record]) : r.before && res.points > r.before * 0.85 ? say([SAYS.close]) : Math.random() < 0.6 ? lostLine(res.diedIn, res.diedBy, 99, 99) : say([SAYS.endless]);
    r.timer = root.setTimeout(() => { if (run === r && !cur) show(r.kind === 'endless' ? 'end' : res.done ? 'done' : 'lost', r); }, res.done ? 420 : r.kind === 'endless' ? 380 : 120);
  };
  const quit = () => { const r = run; run = null; sign.on = false; if (plate) plate.hidden = true; if (r) root.clearTimeout(r.timer); return r; };

  // The friend one is chasing, on a small board under the metres.
  const rivals = r => {
    if (plate && (r.kind !== 'endless' || !rich)) plate.hidden = true; if (r.kind !== 'endless') { sign.on = false; return; }
    const list = r.list || (r.list = Share.of(r.day).f.slice().reverse()), p = Show.peek().points || 0; if (!list.length) return;
    const i = list.findIndex(q => q.p > p), k = i < 0 ? list.length : i;
    if (k !== r.passed) { sign.gone = r.passed !== undefined && k > r.passed ? list[k - 1].n : ''; sign.t = sign.gone ? 1.6 : 0; sign.t0 = now(); if (sign.gone) play('trick'); r.passed = k; }
    sign.on = true; sign.who = i < 0 ? null : list[i]; measure(); paintSign(); if (!raf && sign.t > 0) raf = root.requestAnimationFrame(frame);
  };
  let plate = null; // in the new look the board is an element of its own, so that no canvas lies over the act
  const richSign = past => { if (!plate) { plate = doc.createElement('div'); plate.className = 'rival'; plate.setAttribute('aria-hidden', 'true'); home.appendChild(plate); } const t = past ? sign.gone + ' geçildi!' : sign.who ? sign.who.n + ' ' + num(sign.who.p) : 'Önünde kimse yok'; if (plate.textContent !== t) plate.textContent = t; plate.classList.toggle('past', past);
    const q = Show.peek(), w = home.clientWidth, h = home.clientHeight, m = Math.max(q.view ? q.view.unit : 0, Math.min(w, h) / (w < h ? 215 : 205)); plate.style.setProperty('--u', m + 'px'); plate.classList.toggle('dik', w < h); plate.classList.toggle('dar', w < h && w / m < 180); plate.classList.toggle('havada', w >= h && !!(root.Acts[q.act] || {}).airy); plate.hidden = false; };
  const paintSign = () => {
    if (cur) return; if (rich) { const p = (now() - sign.t0) / 1000 < sign.t; if (!p) sign.t = 0; richSign(p); return; } const past = (now() - sign.t0) / 1000 < sign.t; if (!past) sign.t = 0; g.clearRect(0, 0, W, H);
    const text = past ? sign.gone + ' geçildi!' : sign.who ? sign.who.n + ' ' + num(sign.who.p) : 'Önünde kimse yok', w = wid(text) + 10, x = W - rig - w - 4, y = top + (upright ? 40 : 30);
    fill('b', x + 5, y - 6, 1, 6); fill('b', x + w - 6, y - 6, 1, 6); box(x, y, w, 14, past ? 'y' : 'S', 'k'); fill(past ? 'Y' : 's', x + 2, y + 1, w - 4, 1); write(text, x + 5, y + 4, { color: past ? 'k' : 'w' });
  };

  // ==== 6 the screens ==============================================================================
  // Parts of a poster. size(w) gives the height, draw(x, y, w, t); the ones with the highest rank go first when it is tight.
  const part = {
    text: (str, o) => { o = o || {}; let l = [], z = o.size; return { rank: o.rank || 0, col: o.col, size: w => { l = wrap(str, w, o.size); z = o.size; if (rich && l.length > 1) { /* a little smaller on one line, else lines of about the same length */ const one = wid(str, o.size), m = w - (o.size > 1 ? 7 : 0); if (one * 0.8 <= m) { l = [str]; z = (o.size || 1) * m / one; } else for (let m = w - 5, q; m > w * 0.55 && (q = wrap(str, m, o.size)).length === l.length; m -= 5) l = q; } return l.length * LINE(o.size) - 3; }, draw: (x, y, w) => l.forEach((s, i) => write(s, x + w / 2, y + i * LINE(o.size), { color: o.color || 'k', size: z, align: 0 })) }; },
    points: (p, size) => ({ rank: 0, size: () => 7 * size, draw: (x, y, w, t) => write(num(calm() ? p : Math.round(p * Math.min(1, t / 0.4) / 10) * 10), x + w / 2, y, { color: 'r', size, align: 0 }) }),
    stars: (had, got) => ({ rank: 0, size: () => 25, draw: (x, y, w, t) => [1, 2, 4].forEach((bit, i) => {
      const cx = Math.round(x + w / 2 + (i - 1) * 32), cy = y + 12 + (i === 1 ? -1 : 1), q = calm() ? 1 : clamp((t - 0.12 - i * 0.15) / 0.16, 0, 1); put('star0', cx, cy);
      if (rich) { const r = i === 1 ? 13 : 11.5; if (got & bit) { const u = calm() ? 1 : clamp((t - 0.12 - i * 0.15) / 0.34, 0, 1); if (u > 0) { L.star(cx, cy, true, r, u < 1 ? 1 + (1 - u) * 1.6 * Math.cos(u * 4.4) : 1); const d = t - 0.3 - i * 0.15; if (d > 0 && d < 0.5 && !calm()) for (let k = 0; k < 9; k++) { const a = k * 0.698 + 0.3, e = 12 + d * 34; L.star(cx + Math.cos(a) * e, cy + Math.sin(a) * e, true, 3.6, 0.9 * (1 - d * 2)); } } } else if (had & bit) L.star(cx, cy, true, r); return; }
      if (got & bit) { if (q > 0) { put('star', cx, Math.round(cy - (1 - q * q) * 34)); if (q >= 1 && t < 0.75 + i * 0.15 && !calm()) for (let k = 0; k < 8; k++) { const a = k * 0.785 + 0.4, d = 11 + (t - 0.28 - i * 0.15) * 42; if (d < 24) fill(k & 1 ? 'o' : 'y', cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2, 2); } } } else if (had & bit) put('star', cx, cy);
    }) }),
    boss: (str, who) => { let l = []; return { rank: 1, col: 1, size: w => { l = wrap(str, w - 44); return rich ? Math.max(37, l.length * 12.4 + 11) : Math.max(33, l.length * 11 + 8); }, draw: (x, y, w, t) => {
      if (rich) { const h = l.length * 12.4 + 9, H1 = Math.max(37, h + 2), bw = Math.max.apply(null, l.map(s => wid(s))) + 14, f = t < 1.6 && Math.floor(t * 7) % 2 ? 1 : 0, b1 = y + (H1 - h) / 2 - 1; if (!L.pic((who || 'mudur') + f, x - 1, y + H1 - 37, 31, 37.3)) { g.imageSmoothingEnabled = false; S.draw(g, who || 'mudur', f, x + 12, Math.round(y + H1)); g.imageSmoothingEnabled = true; } L.bubble(x + 32, b1, bw, h, x + 27, b1 + h * 0.5); l.forEach((s, i) => write(s, x + 39, b1 + 5.4 + i * 12.4, { color: 'k' })); return; }
      const h = l.length * 11 + 7, H0 = Math.max(33, h + 1), bw = Math.max.apply(null, l.map(s => wid(s))) + 12; S.draw(g, who || 'mudur', t < 1.6 && Math.floor(t * 7) % 2 ? 1 : 0, x + 12, y + H0); const by = y + Math.max(0, Math.floor((H0 - h) / 2) - 2);
      box(x + 29, by, bw, h, 'w', 'k'); fill('k', x + 26, by + h - 9, 4, 1); fill('k', x + 27, by + h - 6, 3, 1); fill('w', x + 27, by + h - 8, 4, 2); para(l, x + 35, by + 5, { color: 'k' }); } }; },
    bar: (q, mark) => ({ rank: 2, size: () => 7, draw: (x, y, w, t) => { if (rich) { const m = w * 0.08, v = clamp(q, 0, 1) * (calm() ? 1 : Math.min(1, t / 0.5)); L.round(x + m, y, w - 2 * m, 7, 3.5); g.fillStyle = '#cda872'; g.fill(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 0.6; g.stroke(); if (v > 0.02) { L.round(x + m + 0.9, y + 0.9, Math.max(5.2, (w - 2 * m - 1.8) * v), 5.2, 2.6); g.fillStyle = L.down(y, 7, '#ffe98c', q >= 1 ? '#8fce3a' : '#ffb52e', q >= 1 ? '#4a9a24' : '#e2641a'); g.fill(); } if (mark) L.star(x + w - m, y + 3.5, true, 6.4); return; } const m = Math.round(w * 0.08), full = w - 2 * m, v = clamp(q, 0, 1) * (calm() ? 1 : Math.min(1, t / 0.5)); box(x + m, y, full, 7, 'C', 'k'); fill(q >= 1 ? 'l' : 'o', x + m + 1, y + 1, (full - 2) * v, 5); fill('y', x + m + 1, y + 1, (full - 2) * v, 1); if (mark) fill('k', x + m + full - 2, y - 2, 2, 11); } }),
    icons: (list, at) => ({ rank: 2.5, size: () => 20, draw: (x, y, w) => { const n = list.length, gap = Math.min(24, Math.floor(w / n)), x0 = Math.round(x + w / 2 - gap * (n - 1) / 2); list.forEach((a, i) => { const cx = x0 + i * gap; if (rich) g.globalAlpha = i > at ? 0.34 : 1; put(a, cx, y + 10); if (rich) { g.globalAlpha = 1; if (i === at) { L.round(cx - 7, y + 20.5, 14, 1.8, 0.9); g.fillStyle = L.INK.r; g.fill(); } return; } if (i > at) dither('c', cx - 10, y, 20, 20); if (i === at) { fill('r', cx - 8, y + 19, 17, 2); } }); } }),
    table: (rows, max) => { let l = rows; const me = rows.findIndex(r => r.me), from = rows.length <= max ? 0 : clamp(me - Math.floor(max / 2), 0, rows.length - max); l = rows.slice(from, from + max); if (from) l = [rows[0]].concat(l.slice(1)); return { rank: 0, size: () => l.length * 12, draw: (x, y, w) => l.forEach((r, i) => { const y0 = y + i * 12; if (r.me) box(x, y0 - 2, w, 12, 'y'); write(r.place + '.', x + 5, y0, { color: 'S' }); let n = r.n; const room = w - 30 - wid(num(r.p)), z = rich ? clamp(room / wid(n), 0.8, 1) : 1; while (wid(n) * z > room + 0.01) n = Array.from(n).slice(0, -1).join(''); write(n, x + 18, y0, z < 1 ? { color: 'k', size: z } : { color: 'k' }); write(num(r.p), x + w - 4, y0, { color: 'r', align: 1 }); }) }; }
  };
  // Lays the parts into a poster no taller than `a.h`; two columns when there is room. Returns a painter.
  const compose = (a, parts) => {
    parts = parts.filter(Boolean); const two = a.w > 215 && parts.some(p => p.col), pad = 8, cw = two ? Math.floor((a.w - 2 * pad - 8) / 2) : a.w - 2 * pad; let cols, hs, tall;
    for (;;) {
      cols = two ? [parts.filter(p => !p.col), parts.filter(p => p.col)] : [parts];
      hs = cols.map(c => c.map(p => p.size(cw))); tall = Math.max.apply(null, hs.map(h => h.reduce((s, v) => s + v, 0) + 3 * Math.max(0, h.length - 1)));
      if (tall + 2 * pad <= a.h) break; let worst = null; for (const p of parts) if (p.rank && (!worst || p.rank >= worst.rank)) worst = p; if (!worst) break; parts = parts.filter(p => p !== worst);
    }
    const spare = Math.max(0, a.h - 2 * pad - tall), most = Math.max.apply(null, cols.map(c => c.length)), gap = 3 + Math.min(7, Math.floor(spare / Math.max(1, most))), h = Math.min(a.h, tall + 2 * pad + (gap - 3) * (most - 1)), put0 = [];
    const y0 = a.y + Math.floor((a.h - h) * (a.mid ? 0.4 : 0));
    cols.forEach((c, k) => { const sum = hs[k].reduce((s, v) => s + v, 0) + gap * (c.length - 1); let y = y0 + Math.max(pad, two ? Math.floor((h - sum) / 2) : pad); c.forEach((p, i) => { p.at = { x: a.x + pad + k * (cw + 8), y, w: cw, h: hs[k][i] }; put0.push(p); y += hs[k][i] + gap; }); });
    return { x: a.x, y: y0, w: a.w, h, draw: t => { if (rich && !calm() && t < 0.22) { g.save(); const u = 1 - t / 0.22; g.translate(0, -u * u * 16); poster(a.x, y0, a.w, h); for (const p of put0) p.draw(p.at.x, p.at.y, p.at.w, t); g.restore(); return; } poster(a.x, y0, a.w, h); for (const p of put0) p.draw(p.at.x, p.at.y, p.at.w, t); } };
  };
  const groundY = () => (upright ? H - Math.max(66, Math.round(H * 0.25)) : H - 30);
  const area = tall => { const y = top + (upright ? 30 : 5), a = slot(tall === 'B' ? 'B' : 'A'), x = lef + (upright ? 6 : 32); return { x, y, w: upright ? W - 12 : tall ? a.x - x - 8 : W - rig - 34 - x, h: (upright ? (tall ? a.y - 5 : groundY() - 58) : tall ? H - Math.max(5, bot) : groundY() - 58) - y }; };
  // A strip of curtain covers what the show had written up there; the poster hangs from it.
  const plain = () => { if (rich) { L.velvet(W, H); return; } fill('n', 0, 0, W, H); for (let x = -8; x < W; x += 20) fill('t', x, 0, 10, H); dither('n', 0, 0, W, H); };
  const behind = () => { if (Show.peek().phase === 'off') plain(); if (rich) { L.dim(W, H, 0.34); L.valance(W, top + (upright ? 25 : 17)); return; } const h = top + 55; for (let x = 0; x < W; x++) { const k = x % 12, e = h - Math.round(3.4 * Math.abs(Math.sin((x + 6) / 12 * Math.PI))); g.fillStyle = P[k < 2 ? 'R' : k < 8 ? 'r' : k < 10 ? 'R' : 'B']; g.fillRect(x, 0, 1, e); g.fillStyle = P.y; g.fillRect(x, e, 1, 2); g.fillStyle = P.k; g.fillRect(x, e + 2, 1, 1); } };
  const costumePart = r => {
    if (r.fresh) return { rank: 0, size: () => 27, draw: () => {} , id: 'fresh' };
    const c = nextCostume(); if (!c) return null; const line = c.name + ' kostümüne ' + num(c.left) + ' puan kaldı', a = part.text(line, { color: 'b' }), b = part.bar(c.part);
    return { rank: 3, col: 1, size: w => { a.h = a.size(w); return a.h + 11; }, draw: (x, y, w, t) => { a.draw(x, y, w); b.draw(x, y + a.h + 4, w, t); } };
  };
  // A new costume lies on the poster as a button: one touch and he wears it.
  const freshButton = (r, box0) => ({ id: 'fresh', kind: 'second', label: r.worn ? 'Giydin: ' + r.fresh.name : 'Yeni kostüm: ' + r.fresh.name, sub: r.worn ? 'Gelecek perdede görürsün' : 'Dokun, giy', x: box0.x, y: box0.y, w: box0.w, h: box0.h + 2, after: 0.7, act: () => { Store.set('costume', r.fresh.id); Store.remove('fresh'); r.worn = true; play('kostum'); refresh(); } });
  const gains = q => [q.bags && q.bags + ' kese', q.perfect && q.perfect + ' tam isabet', q.near && q.near + ' kıl payı'].filter(Boolean).join(', ');
  const wish = (bits, q) => !(bits & 1) ? '' : !(bits & 4) ? 'Yıldız için ' + Math.max(1, q.need - q.bonus) + ' kese ya da tam isabet daha lazım.' : !(bits & 2) ? 'Yıldız için düşmeden bitir.' : 'Üç yıldız da senin.';
  const again = r => (r.kind === 'tour' ? startTour(r.n, true) : startEndless(r.day, true)); // the curtain only twitches

  // ---- the title: an evening in the ring that plays by itself
  const LOOP = 17;
  const actors = (v, cx, t) => { // everything follows from the clock, nothing is remembered
    const gy = v.ground, Z = S.look('zipir', v.costume), L = S.look('minnos', v.costume), z = (n, f, x, y, flip) => S.draw(g, 'zipir.' + n, f, x, gy - y, { look: Z, flip });
    const q = t % LOOP, arc = (a, b, h, s) => a + (b - a) * s + 4 * h * s * (1 - s), left = Math.min(cx - 20, 90), out = -30; let lion = ['stand', Math.floor(t * 1.2) % 5 === 4 ? 1 : 0], lx = cx + 4, front = null;
    if (q > 2.5 && q < 3.3) lion = ['shock', 0]; else if (q > 7.6 && q < 7.9) lion = ['land', 0]; else if (q > 9.7 && q < 11.1) lion = ['yawn', 0]; else if (q >= 11.1 && q < 15.4) lion = ['sit', Math.floor(t * 0.8) % 3 === 0 ? 1 : 0];
    const ball = x => S.draw(g, 'top', ((Math.floor(x / 5.2) % 12) + 12) % 12, x, gy, { look: { r: 10, hue: 0 } });
    if (q < 2.3) { const x = out + (cx - left * 0.55 - out) * (q / 2.3); ball(x); front = () => z('walk', Math.floor(q * 9), x, 21); }
    else if (q < 3.4) { const s = clamp((q - 2.45) / 0.85, 0, 1), x0 = cx - left * 0.55; ball(x0 - Math.max(0, q - 2.45) * 40); if (s <= 0) front = () => z('crouch', 0, x0, 20); else front = () => z(s < 0.12 ? 'up' : s < 0.8 ? 'flip' : 'down', Math.floor((s - 0.12) * 11), x0 + (cx + left * 0.55 - x0) * s, arc(20, 0, 52, s)); }
    else if (q < 5.4) { if (q < 5.2) ball(cx - left * 0.55 - (q - 2.45) * 40); front = () => z(q < 3.55 ? 'crouch' : q < 4.6 ? 'bow' : 'cheer', Math.floor(q * 5), cx + left * 0.55, 0); }
    else if (q < 6.6) { const x = cx + left * 0.55 + (q - 5.4) * 26; front = () => z('run', Math.floor(q * 10), x, 0); }
    else if (q < 7.6) { const x1 = cx + left * 0.55 + 31, s = clamp((q - 6.9) / 0.7, 0, 1), x = x1 - (q < 6.9 ? (q - 6.6) * 60 : 18) - (x1 - 18 - cx) * s; front = () => z(s <= 0 ? 'run' : s < 0.5 ? 'up' : 'down', Math.floor(q * 11), x, arc(0, 14, 34, s), true); }
    else if (q < 9.7) front = () => z('cheer', Math.floor(q * 5), cx, 13);
    else if (q < 11.1) front = () => z('ride', 0, cx, 13);
    else if (q < 11.5) { const s = (q - 11.1) / 0.4; front = () => z('tumble', Math.floor(s * 4), cx - 26 * s, arc(15, 0, 8, s)); }
    else if (q < 13.3) front = () => z('sit', Math.floor(q * 3), cx - 27, 0);
    else if (q < 14.4) front = () => z('sulk', Math.floor(q * 3), cx - 27, 0);
    else { const x = cx - 27 - (q - 14.4) * Math.max(52, (cx - 27 - out) / 2.5); front = () => z('run', Math.floor(q * 11), x, 0, true); }
    S.draw(g, 'minnos.' + lion[0], lion[1], lx, gy, { look: L }); front();
  };
  const CUES = [[2.2, 'danger'], [3.45, 'perfect'], [7.65, 'near'], [8.4, 'perfect'], [11.5, 'fall']];

  const SCREENS = {
    title: () => {
      const fresh = !Store.get('played', 0), v = { phase: 'title', x: 0, ahead: 0, left: 0, blink: false, state: { x: 0, speed: 0, goal: 1000, metre: 20, things: [], events: [] } }; let cue = -1, n = goOn(), day = Share.today(), duel = Share.latest();
      const rec = Share.of(day), best = amount('best'), rival = rec.f.filter(p => !rec.mine || p.p > rec.mine.p).pop();
      const setup = () => { Object.assign(v, { g, W, H, top, upright, scale: css * (root.devicePixelRatio || 1), costume: costume(), calm: calm(), t: 0 }); v.ground = upright ? slot(fresh ? 'A' : 'B').y - (H > 330 ? 26 : 12) : H - 30; v.sky = v.ground; v.cx = Math.round((upright ? W : slot('A').x) / 2); v.hero = v.cx; if (!rich) Stage.setup({ act: 'baslik', town: townOf(Math.min(COUNT - 1, n)), level: 1 }); if (!rich) Stage.resize(v); }; let told = -1;
      return {
        // the same evening in 3D: closer than in an act, always from the side
        scene: { id: 'baslik', town: townOf(Math.min(COUNT - 1, n)), set: q => { const f = upright ? clamp(W / 116, 1.2, 2.4) : clamp(H / 150, 1.2, 1.7); q.unit = css * f; q.W = W / f; q.H = H / f; q.top = top / f; q.upright = upright; q.hero = v.cx / f; q.ground = q.sky = v.ground / f; q.costume = v.costume; },
          cues: t => { const q = t % LOOP, k = CUES.filter(c => c[0] <= q).length - 1; if (k !== told) { told = k; if (k >= 0) Pic.event(CUES[k][1], { x: k === 1 ? 44 : 0, y: k === 1 ? 6 : 24, chain: 1, lives: 1 }); } } }, alive: 0.4,
        title: 'Sirk geldi', tune: 'acilis', any: fresh ? 'click' : '', day,
        say: fresh ? 'Tek dokunuşla oynanan sirk oyunu. Başlamak için dokun.' : 'Turnede ' + allStars() + ' yıldız. Rekor ' + num(best) + '.',
        place: () => {
          setup(); const a = slot('A'), out = [soundButton()];
          if (!framed) out.push(gamesButton());
          if (fresh) return [Object.assign(a, { id: 'main', kind: 'main', label: 'Başla', act: () => startTour(0) })].concat(out);
          const small = [{ id: 'map', label: 'Harita', name: 'Turne haritası, ' + allStars() + ' yıldız', stars: allStars(), act: () => show('map') }, { id: 'costumes', label: Store.get('fresh', '') ? 'Kostüm!' : 'Kostüm', name: 'Kostümler', kind: 'small', act: () => show('costumes') }]; if (duel) small.push({ id: 'table', label: 'Tablo', name: 'Arkadaş tablosu', act: () => show('duel', { day: duel.day }) });
          return [Object.assign(slot('B'), { id: 'endless', kind: 'second', label: 'Bitmeyen gösteri', sub: rival ? rival.n + ' ' + num(rival.p) + (rec.mine ? ', sen ' + num(rec.mine.p) : '') : best ? 'Rekor ' + num(best) + (rec.mine ? '   Bugün ' + num(rec.mine.p) : '') : 'Düşene kadar', act: () => startEndless(Share.today()) }),
            Object.assign(a, { id: 'main', kind: 'main', label: allStars() >= COUNT * 3 ? 'Turne' : 'Devam', sub: place3(n), act: () => startTour(n) })].concat(row(small), out);
        },
        paint: t => {
          if (rich) {
            if (!scene || !scene.seen) L.velvet(W, H); const two = upright && H > 330, room = upright ? W - 18 : slot('A').x - lef - 44, y = top + (upright ? 34 : 20); let z = two ? 38 : 26; while (z > 8 && L.logoWidth(two ? 'geldi' : 'Sirk geldi', z) > room) z -= 1; // never without an end: a frame may be a few points wide
            const cx = upright ? v.cx : Math.max(v.cx, lef + 32 + L.logoWidth('Sirk geldi', z) / 2); if (two) { L.logo('Sirk', cx - 4, y, z); L.logo('geldi', cx + 4, y + z * 1.36, z); } else L.logo('Sirk geldi', cx, y, z);
            if (!Store.lasting) para(wrap('Bu tarayıcı kayıt tutmuyor. Sayfa kapanınca puanlar silinir.', v.cx * 2 - 16), v.cx, y + z * (two ? 3 : 1.6), { color: 'w', align: 0, edge: 'k' }); return;
          }
          v.t = t; const q = t % LOOP, k = CUES.filter(c => c[0] <= q).length - 1; if (k !== cue) { cue = k; if (k >= 0) Stage.event(CUES[k][1], { act: 'baslik', by: 'talas' }); }
          Stage.draw(g, v); actors(v, v.cx, t); Stage.front(g, v);
          const two = upright && H > 330, y = top + (upright ? 36 : 14);
          if (two) { logo('Sirk', v.cx, y, 4, t); logo('geldi', v.cx, y + 56, 4, t); } else logo('Sirk geldi', upright ? v.cx : Math.max(v.cx, lef + 134), y, upright ? 2 : 3, t);
          if (!Store.lasting) { const l = wrap('Bu tarayıcı kayıt tutmuyor. Sayfa kapanınca puanlar silinir.', v.cx * 2 - 16); para(l, v.cx, y + (two ? 124 : upright ? 36 : 52), { color: 'w', align: 0, edge: 'k' }); }
        },
        end: () => { Stage.event('again', {}); }
      };
    },

    // ---- the way through eight towns
    map: () => {
      const goal = [...Array(COUNT).keys()].filter(solved).length / PER, from = clamp(Number(Store.get('van', 0)) || 0, 0, goal), n = goOn(); let sel = townOf(n), pos = [], paper = null, side = null, short = false, tiny = false; Store.set('van', goal);
      const stars = i => { let s = 0; for (let k = 0; k < PER; k++) s += starsOf(i * PER + k); return s; }, open = i => isOpen(i * PER);
      const pictures = rich0 => rich0 && TOWNS.forEach((q, i) => L.picture('sehir-' + i)); const cards = {}; const card = i => cards[i] || (cards[i] = Stage.postcard(i));
      const at = u => { const i = clamp(Math.floor(u), 0, 6), a = pos[i], b = pos[i + 1], q = clamp(u - i, 0, 1); return a.c === b.c ? { x: a.x + (a.side ? 1 : -1) * Math.min(1, Math.sin(q * Math.PI) * 1.7) * Math.min(30, a.cell.w / 2 - 9), y: a.y + (b.y - a.y) * q } : { x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q, flip: b.x < a.x }; };
      const spot = u => Math.min(6.77, Math.floor(u) + 0.27 + 0.5 * (u - Math.floor(u))); // beside a tent, never on it
      const setup = () => {
        short = upright && H < 330; tiny = upright && H - top < 274; const cols = upright ? 2 : 4, rows = 8 / cols, a = slot('A'), y0 = top + 30; paper = upright ? { x: 4, y: y0, w: W - 8, h: a.y - (short ? 4 : 6) - y0 } : { x: lef + 4, y: y0, w: a.x - lef - 12, h: H - Math.max(5, bot) - y0 };
        side = upright ? { x: paper.x + 6, y: paper.y + 6, w: paper.w - 12 } : { x: a.x, y: top + 30, w: a.w };
        const gx = paper.x + 4, gw = paper.w - 8, gy = upright ? side.y + (tiny ? 13 : short ? 51 : 56) : paper.y + 4, gh = upright ? paper.h - (tiny ? 19 : short ? 57 : 100) : paper.h - 8; pos = TOWNS.slice(0, 8).map((q, i) => { const r = Math.floor(i / cols), c = r % 2 ? cols - 1 - i % cols : i % cols; return { c, side: c > 0, x: Math.round(gx + gw * (c + 0.5) / cols), y: Math.round(gy + gh * (r + 0.5) / rows) - (gh / rows > 38 ? 3 : 1) + (upright ? 0 : i % 2 ? 9 : -9), cell: { x: Math.round(gx + gw * c / cols), y: Math.round(gy + gh * r / rows), w: Math.floor(gw / cols), h: Math.floor(gh / rows) } }; });
      };
      // ---- the same map in the new look: eight postcards on a sheet of paper, the caravan drives along them
      const cell = i => { const c = pos[i].cell, m = c.h > 38 ? 3 : 1.5; return { x: c.x + 3, y: c.y + m, w: c.w - 6, h: c.h - 2 * m }; };
      const card3 = (i, x, y, w, h, r) => { // a picture of the town, cut to size
        const im = L.picture('sehir-' + i), ok = open(i); L.round(x, y, w, h, r); g.fillStyle = L.down(y, h, '#2a5a8c', '#d99a5a'); g.fill(); g.save(); g.clip(); if (im) { const k = Math.max(w / im.width, h / im.height), a = im.width * k, b = im.height * k; g.drawImage(im, x + (w - a) / 2, y + (h - b) * 0.4, a, b); } if (!ok) { g.fillStyle = 'rgba(66,38,52,.72)'; g.fillRect(x, y, w, h); } g.restore(); };
      const richAct = (b, e, m, ok, me) => {
        const dn = ok && e && e.down ? 1.6 : 0; L.shade('rgba(20,4,12,.5)', 2.2, 1.4); L.round(b.x, b.y + dn, b.w, b.h, 5); g.fillStyle = me ? '#a4500e' : '#7a4a30'; g.fill(); L.clear(); L.round(b.x, b.y + dn, b.w, b.h - 2, 5); g.fillStyle = me ? L.down(b.y, b.h, '#ffe07a', '#ffb52e') : ok ? L.down(b.y, b.h, '#fff8e6', '#f0d6a4') : L.down(b.y, b.h, '#cdb491', '#b49872'); g.fill(); g.strokeStyle = me ? '#fff3c4' : 'rgba(255,255,255,.55)'; g.lineWidth = 0.7; g.stroke();
        if (!ok) g.globalAlpha = 0.32; put(actOf(m).act, b.x + b.w / 2, b.y + 11 + dn); g.globalAlpha = 1; if (!ok) L.sign('lock', b.x + b.w / 2, b.y + 20 + dn); else for (let s = 0; s < 3; s++) L.star(b.x + b.w / 2 + (s - 1) * 8, b.y + 24.4 + dn, s < starsOf(m), 3.5); };
      const richMap = t => {
        pictures(true); L.velvet(W, H); write('Turne', W / 2, top + 7, { color: 'Y', size: 1.9, align: 0, edge: 'k' }); L.paper(paper.x, paper.y, paper.w, paper.h, { plain: true });
        const P0 = i => { const c = cell(i); return [c.x + c.w / 2, c.y + c.h - 7]; }; g.lineCap = 'round'; for (const [from0, to0, col, wide] of [[0, 7, '#b98f5c', 2.6], [0, goal, '#c2182e', 2.6]]) { g.beginPath(); for (let u = from0; u <= Math.min(7, to0) + 0.001; u += 0.05) { const i = Math.min(6, Math.floor(u)), a = P0(i), b = P0(i + 1), q = u - i; g.lineTo(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); } g.strokeStyle = col; g.lineWidth = wide; g.setLineDash([0.1, 4.6]); g.stroke(); g.setLineDash([]); }
        pos.forEach((p, i) => { const c = cell(i), me = i === sel, ok = open(i); L.shade(me ? 'rgba(200,60,10,.8)' : 'rgba(60,24,10,.5)', me ? 4 : 2.4, me ? 0 : 1.2); L.round(c.x, c.y, c.w, c.h, 5); g.fillStyle = me ? '#ffcb3e' : '#fffaf0'; g.fill(); L.clear(); card3(i, c.x + 1.5, c.y + 1.5, c.w - 3, c.h - 3, 3.8);
          L.round(c.x + 1.5, c.y + c.h - 13.5, c.w - 3, 12, 3.8); g.fillStyle = 'rgba(40,10,24,.66)'; g.fill(); const nm = TOWNS[i].name, two = c.w > 62 && ok, s = two ? Math.min(1, (c.w - 32) / wid(nm)) : Math.min(0.88, (c.w - 5) / wid(nm)); write(nm, two ? c.x + 5 : c.x + c.w / 2, c.y + c.h - 11, { color: ok ? 'w' : 'C', align: two ? -1 : 0, size: s }); if (two) { L.mini(c.x + c.w - 6.4, c.y + c.h - 7.6, true); write(String(stars(i)), c.x + c.w - 11.4, c.y + c.h - 11, { color: 'Y', align: 1 }); } if (!ok) L.sign('lock', c.x + c.w / 2, c.y + (c.h - 13) / 2 - 1); });
        // the caravan drives on the upper edge of the strip with the name, from card to card
        const q = calm() ? 1 : clamp((t - 0.35) / 1.1, 0, 1), u = Math.min(7.9, from + (goal - from) * soft(q)), stop = (i, f) => { const c = cell(i), back = upright && (i >> 1) % 2 ? 1 : !upright && i > 3; return [c.x + c.w * (back ? 0.84 - 0.62 * f : 0.16 + 0.62 * f), c.y + c.h - 13.5 + (c.h > 32 ? 0 : 1), back]; };
        const i = Math.floor(u), f = Math.min(1, (u - i) / 0.86), w = i < 7 ? soft((u - i - 0.86) / 0.14) : 0, A = stop(i, f), B = stop(Math.min(7, i + 1), 0), vx = A[0] + (B[0] - A[0]) * w, vy = A[1] + (B[1] - A[1]) * w, small = cell(0).h < 32 ? 0.66 : 0.84; g.save(); g.translate(vx, vy); g.scale(small, small); g.translate(-vx, -vy); L.van(vx, vy, q > 0 && q < 1 && from < goal ? t * 9 : 0.3, A[2]); g.restore();
        const T = TOWNS[sel], x = side.x, y = side.y, cw = upright && !short ? 64 : 40, tx = x + cw + 7; if (!upright) L.paper(x - 2, y - 4, side.w + 4, 58, { plain: true });
        if (!tiny) { L.shade('rgba(60,24,10,.5)', 2.4, 1.2); L.round(x, y - 1, cw, 43, 5); g.fillStyle = '#fffaf0'; g.fill(); L.clear(); card3(sel, x + 1.5, y + 0.5, cw - 3, 40, 3.8); } const nx = tiny ? x + 2 : tx; write(T.name, nx, y + 1, { color: 'r', size: Math.min(1.15, (x + side.w - 16 - wid('15/15') - nx) / wid(T.name)) }); if (open(sel)) { L.mini(x + side.w - 7, y + 4.4, true); write(stars(sel) + '/15', x + side.w - 12.5, y + 1, { color: 'b', align: 1 }); }
        const snug = (s, w, n, x, y, o) => { let z = 1; while (z > 0.74 && wrap(s, w, z).length > n) z -= 0.04; o.size = z; para(wrap(s, w, z), x, y, o); }; // nothing is cut off: a long sentence is written a little smaller
        if (!tiny) snug(T.line || '', side.w - cw - 9, 3, tx, y + 14, { color: 'k' }); if (!short) snug(open(sel) ? T.news || '' : 'Buraya henüz varmadık.', slot('C').w, 2, slot('C').x + slot('C').w / 2, slot('C').y + (upright ? 1 : 0), { color: 'c', align: 0, edge: 'k' });
      };
      return {
        title: 'Turne haritası', alive: 1.6, tune: 'acilis', say: allStars() + ' yıldız topladın. Sırada ' + place3(n) + ', ' + actName(n) + '. ' + (TOWNS[townOf(n)].line || ''), up: () => show('title'),
        place: () => {
          setup(); const list = [backButton(), soundButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: first() ? 'Devam' : 'Başla', sub: place3(n), act: () => startTour(n) })];
          pos.forEach((p, i) => list.push(Object.assign({}, p.cell, { id: 'town' + i, on: sel === i, name: TOWNS[i].name + ', ' + (open(i) ? stars(i) + ' yıldız' : 'henüz kapalı'), act: () => { sel = i; refresh(); live.textContent = TOWNS[i].line || ''; }, draw: () => {} })));
          const tw = Math.floor((side.w - 8) / PER), ty = short ? slot('C').y - 1 : upright ? paper.y + paper.h - 36 : slot('A').y - 36;
          for (let k = 0; k < PER; k++) { const m = sel * PER + k, ok = isOpen(m); list.push({ id: 'act' + k, x: side.x + k * (tw + 2), y: ty, w: tw, h: 31, off: !ok, quiet: !ok, name: (k + 1) + '. perde, ' + actName(m) + ', ' + (ok ? starsOf(m) + ' yıldız' : 'henüz kapalı'), act: () => { if (ok) startTour(m); else toast('Önce sıradaki perdeyi bitir.'); }, draw: (b, e) => {
            if (rich) { richAct(b, e, m, ok, m === n); return; }
            const dn = ok && e && e.down ? 1 : 0; box(b.x, b.y + 1, b.w, b.h, 'k'); box(b.x, b.y + dn, b.w, b.h, ok ? (m === n ? 'y' : 'w') : 'C', 'k'); if (ok && m === n) fill('w', b.x + 1, b.y + 20 + dn, b.w - 2, 9); put(actOf(m).act, b.x + b.w / 2, b.y + 10 + dn); if (!ok) { dither('C', b.x + 2, b.y + 2, b.w - 4, 18); put('lock', b.x + b.w / 2, b.y + 22); } else for (let s = 0; s < 3; s++) put(s < starsOf(m) ? 'mini' : 'mini0', b.x + b.w / 2 + (s - 1) * 8, b.y + 24 + dn); } }); }
          return list;
        },
        paint: t => {
          if (rich) { richMap(t); return; }
          fill('n', 0, 0, W, H); for (let x = 0; x < W; x += 12) { fill('t', x, 0, 6, H); } dither('n', 0, 0, W, H);
          write('Turne', W / 2, top + 6, { color: 'Y', size: 2, align: 0, edge: 'k' });
          box(paper.x + 1, paper.y + 2, paper.w, paper.h, 'k'); box(paper.x, paper.y, paper.w, paper.h, 'c', 'k');
          for (let i = 0; i < 46; i++) fill('C', paper.x + 3 + (i * 53) % (paper.w - 8), paper.y + 3 + (i * 37) % (paper.h - 6), 2, 1);
          const c0 = pos[sel].cell; box(c0.x + 1, c0.y, c0.w - 2, c0.h, 'Y', 'o');
          for (let u = 0; u < TOWNS.length - 1; u += 0.07) { const p = at(u); fill(u < goal ? 'r' : 'S', p.x - 1, p.y - 1, 2, 2); }
          pos.forEach((p, i) => { put('tent' + (open(i) ? i : 8), p.x, p.y + 2); const s = TOWNS[i].name, sum = stars(i); if (!upright) { const w = wid(s); fill(i === sel ? 'Y' : 'c', p.x - w / 2, p.y + 7, w, 8); } write(s, p.x + (short ? (p.side ? -5 : 5) : 0), p.y + 6, { color: open(i) ? 'k' : 'S', align: 0 }); if (upright && p.cell.h > 38 && open(i)) { write(sum + '/15', p.x + 5, p.y + 17, { color: 'b', align: 0 }); put('mini', p.x - 14, p.y + 20); } });
          const q = calm() ? 1 : clamp((t - 0.35) / 1, 0, 1), u = spot(from) + (spot(goal) - spot(from)) * q, v = at(u); const lift = upright ? 0 : 17; // lying down there is no room beside a tent: the caravan is a pin above the road
          if (lift) for (let i = 0; i < 4; i++) fill('k', v.x - 3 + i, v.y - lift + 4 + i, 7 - 2 * i, 1);
          put('van' + (q < 1 && from < goal ? Math.floor(t * 9) % 2 : 0), v.x, v.y + 2 - lift, v.flip);
          const T = TOWNS[sel], x = side.x, y = side.y, cw = upright && !short ? 64 : 44, tx = x + cw + 6; if (!upright) box(x - 2, y - 3, side.w + 4, 56, 'c', 'k');
          if (!tiny) { box(x - 1, y - 1, cw + 2, 42, 'k'); g.drawImage(card(sel), 64 - cw, 0, cw, 40, x, y, cw, 40); } write(T.name, tiny ? x + 2 : tx, y, { color: 'r' }); if (open(sel)) { const k = stars(sel) + '/15'; put('mini', x + side.w - 6, y + 3); write(k, x + side.w - 11, y, { color: 'b', align: 1 }); }
          if (!tiny) para(wrap(T.line || '', side.w - cw - 8).slice(0, 4), tx, y + 11, { color: 'k' });
          if (!short) para(wrap(open(sel) ? T.news || '' : 'Buraya henüz varmadık.', slot('C').w).slice(0, 3), slot('C').x + slot('C').w / 2, slot('C').y - 1, { color: 'c', align: 0, edge: 'k' });
        }
      };
    },

    // ---- after an act
    done: r => {
      const q = r.res, bits = r.old | r.bits, gain = gains(q), town = r.n % PER === PER - 1 && !(r.old & 1); let sheet = null; const last = r.solved0 < COUNT && first() === COUNT;
      return {
        over: true, title: 'Perde bitti', tune: 'sonuc', up: () => { quit(); show('map'); },
        say: count(bits) + ' yıldız, ' + num(q.points) + ' puan. ' + (gain ? gain + '. ' : '') + wish(bits, q) + ' Müdür: ' + r.line,
        place: () => {
          const c = costumePart(r); sheet = compose(area(false), [part.text(last ? 'Turne tamam' : actName(r.n), { color: 'b', rank: 4 }), part.stars(r.old, r.bits), part.points(q.points, 2), part.text(gain || 'Keseler puan getirir.', { rank: 2 }), part.text(wish(bits, q), { color: 'b' }), part.boss(r.line), c]);
          const list = [corner(-1, { id: 'back', name: 'Haritaya dön', icon: 'back', act: () => goBack(), after: 0.3 }), soundButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', after: 0.55, label: town ? 'Yola çık' : 'Sıradaki', sub: town ? TOWNS[townOf(r.next)].name : (r.next % PER + 1) + '. perde: ' + actName(r.next), act: () => { quit(); if (town) show('map'); else startTour(r.next); } })];
          if (r.fresh) list.push(freshButton(r, c.at)); return list.concat(row([{ id: 'again', label: 'Bir daha', after: 0.55, act: () => again(r) }, { id: 'map', label: 'Harita', after: 0.55, act: () => goBack() }]));
        },
        start: () => { [1, 2, 4].filter(b => r.bits & b).forEach((b, i) => later(280 + [1, 2, 4].indexOf(b) * 150, () => play('yildiz', { n: i + 1 }))); if (r.fresh) later(800, () => play('kostum')); },
        paint: t => { behind(); sheet.draw(t); }
      };
    },
    // The whole screen starts again: the finger is already there.
    lost: r => {
      const q = r.res, gain = gains(q); let sheet = null;
      return {
        over: true, title: 'Canlar bitti', any: 'down', up: () => { quit(); show('map'); }, say: 'Canlar bitti, bitişe ' + r.left + ' metre kalmıştı. Müdür: ' + r.line,
        place: () => {
          const c = costumePart(r); sheet = compose(area(false), [part.text('Bitişe ' + r.left + ' metre kalmıştı', { color: 'b' }), part.bar(1 - r.left / Math.max(1, r.left + q.metres), true), part.points(q.points, 2), part.text(gain || (solved(r.n) ? 'Bu perdede rekorun ' + num(actRec(r.n)[1]) + '.' : 'Bitirirsen ilk yıldız senin.'), { rank: 2 }), part.boss(r.line), c]);
          const list = [corner(-1, { id: 'back', name: 'Haritaya dön', icon: 'back', act: () => goBack() }), soundButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', after: 0.26, quiet: true, label: 'Bir daha', act: () => again(r) })];
          if (r.fresh) list.push(freshButton(r, c.at)); return list.concat(row([{ id: 'map', label: 'Harita', after: 0.3, act: () => goBack() }]));
        },
        start: () => { if (r.fresh) later(500, () => play('kostum')); },
        paint: t => { behind(); sheet.draw(t); }
      };
    },

    // ---- the endless show is over
    end: r => {
      const q = r.res, best = r.before, isRec = q.points > best && q.points > 0, rows = Share.table(r.day), friends = rows.some(p => !p.me); let sheet = null; const slow = r.shown ? undefined : 0.5; r.shown = true;
      const prog = evening(r.day), list0 = []; const from = Math.max(0, q.acts - 3); for (let i = from; i < from + 6; i++) list0.push(prog.next(i).act);
      const fell = Share.FELL_YOU[Share.ACTS.indexOf(q.diedIn)] || 'düştün', how = q.acts ? q.acts + ' perde geçtin, ' + fell + '.' : fell[0].toLocaleUpperCase('tr') + fell.slice(1) + '.';
      const recText = isRec ? (best ? 'Yeni rekor! Eskisi ' + num(best) : 'İlk rekorun!') : q.points === best ? 'Rekorla aynı!' : 'Rekor ' + num(best) + ', ' + num(best - q.points) + ' kaldı';
      return {
        over: true, title: 'Gösteri bitti', tune: 'sonuc', up: () => { quit(); show('title'); }, say: num(q.points) + ' puan. ' + recText.replace(/[^!?.]$/, '$&.') + ' ' + how + ' Müdür: ' + r.line,
        place: () => {
          const c = costumePart(r), day = r.day === Share.today() ? 'Bugünün gösterisi' : Share.dateText(r.day) + ' gösterisi';
          sheet = compose(area('B'), [part.text(day, { color: 'b', rank: 4 }), part.points(q.points, 3), part.text(recText, { color: isRec ? 'r' : 'k' }), isRec ? null : part.bar(best ? q.points / best : 1, true), part.text(how, { rank: 2 }), q.chain > 1 ? part.text('En uzun seri x' + q.chain, { rank: 4, color: 'b' }) : null, friends ? Object.assign(part.table(rows, upright && H < 330 ? 3 : 4), { col: 1 }) : Object.assign(part.icons(list0, q.acts - from), { col: 1 }), part.boss(r.line), c]);
          const list = [corner(-1, { id: 'back', name: 'Ana ekrana dön', icon: 'back', act: () => goBack() }), soundButton(), Object.assign(slot('B'), { id: 'send', kind: 'second', after: slow, label: 'Arkadaşına yolla', sub: friends ? 'Karşılık ver' : 'Aynı gösteride yarışın', act: () => openSend(r.day, () => show('end', r)) }), Object.assign(slot('A'), { id: 'main', kind: 'main', after: slow, label: 'Bir daha', act: () => again(r) })];
          if (r.fresh) list.push(freshButton(r, c.at)); return list.concat(row([{ id: 'home', label: 'Ana ekran', after: slow, act: () => goBack() }].concat(friends ? [{ id: 'table', label: 'Tablo', name: 'Arkadaş tablosu', after: slow, act: () => { quit(); show('duel', { day: r.day }); } }] : [])));
        },
        start: () => { if (slow === undefined) return; if (isRec && best) later(300, () => play('record')); if (r.fresh) later(900, () => play('kostum')); },
        paint: t => { behind(); sheet.draw(t); }
      };
    },

    pause: r => {
      const q = Show.peek(), picture = root.Picture && root.Picture.possible ? root.Picture : null; let sheet = null; // no choice where the device cannot show it
      return {
        over: true, title: 'Ara', up: () => { bank(r, q.result); quit(); show(r.kind === 'tour' ? 'map' : 'title'); }, say: 'Oyun durdu. ' + num(q.points || 0) + ' puan.',
        place: () => {
          sheet = compose(area(!!picture && !upright), [part.text('Ara', { size: 2, color: 'r' }), part.text(r.kind === 'tour' ? place3(r.n) + ': ' + actName(r.n) : 'Bitmeyen gösteri', { color: 'b' }), part.points(q.points || 0, 2), part.text(r.kind === 'tour' ? 'Bitişe ' + q.view.left + ' metre' : amount('best') > (q.points || 0) ? 'Rekora ' + num(amount('best') - q.points) + ' puan' : 'Rekor sende', { rank: 1 })]);
          return [Object.assign(slot('A'), { id: 'main', kind: 'main', after: 0.12, label: 'Devam', act: () => Show.resume() }), corner(1, { id: 'go', name: 'Devam et', icon: 'go', after: 0.12, act: () => Show.resume() })].concat(picture ? [Object.assign(slot('B'), pictureButton(), { after: 0.12 })] : []).concat(framed ? [] : [Object.assign(gamesButton(), { after: 0.12 })])
            .concat(row([(b => { const q = Object.assign({}, b); for (const k of ['x', 'y', 'w', 'h']) delete q[k]; return q; })(soundButton()), { id: 'again', label: 'Baştan', act: () => { bank(r, q.result); again(r); } }, { id: 'quit', label: 'Çık', act: () => goBack() }]));
        },
        paint: t => { if (!rich) dither('k', 0, 0, W, H); behind(); sheet.draw(t); }
      };
    },

    // ---- eight costumes
    costumes: () => {
      let sel = COSTUMES.findIndex(c => c.id === costume()), v = null; const picture = Pic && Pic.possible ? Pic : null; const total = amount('total'), own2 = ownedAt(total); Store.remove('fresh');
      const setup = () => { const a = slot('A'), y = top + 30; v = upright ? { x: 6, y, w: W - 12, h: a.y - 8 - y, gx: 6, gw: W - 12 } : { x: lef + 32, y: top + 8, w: a.x - lef - 40, h: H - Math.max(5, bot) - top - 10 }; v.ch = upright ? clamp(Math.floor((v.h - 92) / 2), 40, 62) : 42; v.gy = v.y + v.h - 2 * v.ch - 2; if (!rich) return;
        // new look: the turning platform has the room above the tiles, lying down it stands over the large button
        if (upright) { v.cx = W / 2; v.base = v.gy - (H > 330 ? 37 : 31); v.f = clamp(Math.min((v.base - top - 38) / 64, W / 98), 0.8, 2.2); } else { v.x = lef + 6; v.w = a.x - lef - 18; v.y = top + 34; v.ch = Math.floor((H - Math.max(5, bot) - v.y - 3) / 2); v.gy = v.y; v.cx = a.x + a.w / 2; v.base = a.y - 37; v.f = clamp(Math.min((v.base - top - 28) / 60, a.w / 92), 0.8, 2.2); } };
      const status = () => (sel < own2 ? (COSTUMES[sel].id === costume() ? 'Üstünde bu var' : '') : num(NEED[sel] - total) + ' puan sonra açılır');
      const richPaint = t => {
        if (!scene || !scene.seen) L.velvet(W, H); else { const y0 = upright ? v.gy - 14 : v.base - 6, d = g.createLinearGradient(0, y0, 0, y0 + 60); d.addColorStop(0, 'rgba(30,6,18,0)'); d.addColorStop(1, 'rgba(30,6,18,.86)'); g.fillStyle = d; g.fillRect(0, y0, W, H - y0); } const own0 = sel < own2, name = COSTUMES[sel].name, st = status(), w = Math.max(wid(name, 1.3), st ? wid(st) : 0) + 22, h = st ? 27 : 16; write('Kostümler', upright ? W / 2 : lef + 36, top + 7, { color: 'Y', size: 1.9, align: upright ? 0 : -1, edge: 'k' }); write('Toplam ' + num(total) + ' puan', upright ? W / 2 : v.cx, top + (upright ? 24 : 12), { color: 'c', align: 0, edge: 'k' });
        const y = v.base + (upright && H <= 330 ? 6 : 10); L.key(v.cx - w / 2, y - 3, w, h, own0 ? 'main' : 'small'); write(name, v.cx, y + 0.6, { color: own0 ? '#48180c' : 'w', align: 0, size: 1.3 }); if (st) write(st, v.cx, y + 12.4, { color: own0 ? '#7c3408' : 'Y', align: 0, size: 0.94 });
      };
      return {
        scene: { id: 'kostum', town: townOf(Math.min(COUNT - 1, goOn())), set: q => { q.unit = css * v.f; q.W = W / v.f; q.H = H / v.f; q.top = top / v.f; q.upright = upright; q.hero = v.cx / v.f; q.ground = q.sky = v.base / v.f; q.costume = COSTUMES[sel].id; q.closed = sel >= own2; q.all = COSTUMES.map(c => c.id).filter(id => id !== q.costume); } }, alive: 0.5,
        title: 'Kostümler', tune: 'acilis', up: () => show('title'), say: 'Toplam ' + num(total) + ' puan. ' + own2 + ' kostüm açık.',
        place: () => {
          setup(); const cw = Math.floor((v.w - 6) / 4);
          return [backButton(), soundButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: 'Tamam', act: () => goBack() })].concat(picture ? [Object.assign(slot('C'), pictureButton(), { kind: 'small' })] : []).concat(COSTUMES.map((c, i) => ({ id: 'c' + i, x: v.x + (i % 4) * (cw + 2), y: v.gy + Math.floor(i / 4) * (v.ch + 2), w: cw, h: v.ch, on: sel === i, off: i >= own2, name: c.name + (i < own2 ? '' : ', ' + num(NEED[i] - total) + ' puan sonra açılır'), act: () => { sel = i; if (i < own2) { Store.set('costume', c.id); play('kostum'); } cur.jump = age(); refresh(); live.textContent = c.name + (status() ? ', ' + status() : ''); }, draw: (b, e) => {
            const has = i < own2, dn = e && e.down ? 1 : 0; if (rich) {
              const me = sel === i, d = dn * 1.4, lab = b.h > 48; L.shade('rgba(16,2,10,.55)', 2.4, 1.4); L.round(b.x, b.y + d, b.w, b.h - 1, 6); g.fillStyle = me ? '#c2182e' : '#5a2a3c'; g.fill(); L.clear(); L.round(b.x + (me ? 1.6 : 0.7), b.y + d + (me ? 1.6 : 0.7), b.w - (me ? 3.2 : 1.4), b.h - (me ? 5 : 3.6), 4.8); g.fillStyle = has ? (me ? L.down(b.y, b.h, '#fff3b8', '#ffc040') : L.down(b.y, b.h, '#fff8e6', '#efd3a0')) : L.down(b.y, b.h, '#a98d8a', '#7f6268'); g.fill(); g.save(); g.clip();
              const ih = b.h - (lab ? 17 : 5), iw = ih * 160 / 192; if (!has) g.globalAlpha = 0.5; if (!L.pic('kostum' + i, b.x + b.w / 2 - iw / 2, b.y + d + 1.5, iw, ih)) { g.imageSmoothingEnabled = false; S.draw(g, 'zipir.stand', 0, b.x + b.w / 2, b.y + 36 + d, { look: S.look('zipir', c.id) }); g.imageSmoothingEnabled = true; } g.globalAlpha = 1; if (!has) L.sign('lock', b.x + b.w / 2, b.y + d + ih * 0.55); if (lab) write(c.name, b.x + b.w / 2, b.y + b.h - 14.4 + d, { color: has ? 'k' : 'w', align: 0, size: Math.min(0.96, (b.w - 5) / wid(c.name)) }); g.restore(); return; } box(b.x, b.y + 2, b.w, b.h - 1, 'k'); box(b.x, b.y + dn, b.w, b.h - 1, sel === i ? 'Y' : has ? 'c' : 'C', sel === i ? 'r' : 'k');
            g.save(); g.beginPath(); g.rect(b.x + 2, b.y + 2 + dn, b.w - 4, b.h - 5); g.clip(); S.draw(g, 'zipir.stand', 0, b.x + b.w / 2, b.y + 33 + dn, { look: S.look('zipir', c.id) }); if (!has) { dither('C', b.x + 2, b.y + 2, b.w - 4, 32); put('lock', b.x + b.w / 2, b.y + (v.ch > 52 ? 38 : b.h - 11)); } if (v.ch > 52) write(c.name, b.x + b.w / 2, b.y + b.h - 14 + dn, { color: has ? 'k' : 'b', align: 0 }); g.restore();
          } })));
        },
        paint: t => {
          if (rich) { richPaint(t); return; }
          fill('R', 0, 0, W, H); for (let x = 0; x < W; x += 16) { fill('r', x, 0, 9, H); fill('k', x + 15, 0, 1, H); } dither('R', 0, 0, W, H);
          if (upright) write('Kostümler', W / 2, top + 6, { color: 'Y', size: 2, align: 0, edge: 'k' });
          const base = v.gy - 30, q = cur.jump === undefined ? 9 : t - cur.jump, y = q < 0.45 && !calm() ? Math.round(Math.sin(q / 0.45 * Math.PI) * 16) : 0, cx = v.x + v.w / 2, id = COSTUMES[sel].id;
          fill('s', v.x, base - 2, v.w, 26); fill('C', v.x, base - 2, v.w, 1); fill('S', v.x, base + 23, v.w, 1); if (upright) for (let y = v.y + 14; y < base - 2; y++) { const h = 26 + (y - v.y) * 0.32; g.fillStyle = P.o; for (let x = Math.ceil(cx - h) + ((y + Math.ceil(cx - h)) & 1); x < cx + h; x += 2) g.fillRect(x, y, 1, 1); }
          S.draw(g, sel < own2 ? 'minnos.sit' : 'minnos.stand', q < 0.45 ? 0 : 1, cx + 24, base + 6, { look: S.look('minnos', id), flip: false }); S.draw(g, sel < own2 ? (q < 1.4 ? 'zipir.cheer' : 'zipir.stand') : 'zipir.sulk', Math.floor(t * 4), cx - 20, base + 6 - y, { look: S.look('zipir', id) });
          write(COSTUMES[sel].name, cx, base + 11, { color: 'k', align: 0 }); const s = status(); if (s) write(s, cx, v.gy - (upright ? 84 : 74), { color: 'w', align: 0, edge: 'k' });
          if (upright) write('Toplam ' + num(total) + ' puan', W / 2, picture ? top + 23 : slot('C').y + 8, { color: 'c', align: 0, edge: 'k' });
        }
      };
    },

    // ---- friends
    duel: q => {
      const rec = Share.of(q.day), rows = Share.table(q.day), rival = (q.from && rec.f.find(p => Share.sameName(p.n, q.from))) || rec.f[0], day = q.day === Share.today() ? 'Bugünün gösterisi' : Share.dateText(q.day) + ' gösterisi'; let sheet = null;
      const line = !rival ? 'Bu gösteride henüz kimse yok.' : rec.mine ? Share.duelText(rec.mine, rival) : Share.about(rival) + ' Geçebilir misin?';
      return {
        title: 'Arkadaş tablosu', tune: 'acilis', up: () => show('title'), say: line,
        place: () => {
          sheet = compose(area(rec.mine ? 'B' : 'A'), [part.text(day, { color: 'b' }), part.text(line, { size: 1, color: 'k' }), part.table(rows, upright && H > 330 ? 8 : 5), part.boss(rec.mine ? (rec.mine.p > (rival ? rival.p : 0) ? 'Tabloyu düz astım. Bozmayın.' : 'Tabloda üst sıra hâlâ dolu.') : 'Aynı program, aynı toplar. Bahane yok.')]);
          const list = [backButton(), soundButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: rec.mine ? 'Bir daha' : 'Başla', sub: 'Aynı program', act: () => startEndless(q.day) })];
          if (rec.mine) list.push(Object.assign(slot('B'), { id: 'send', kind: 'second', label: 'Karşılık yolla', act: () => openSend(q.day, () => show('duel', q)) })); return list.concat(row([{ id: 'home', label: 'Ana ekran', act: () => goBack() }]));
        },
        paint: t => { wall(sheet); sheet.draw(t); }
      };
    },
    name: q => {
      let sheet = null, hole = null, wrong = ''; const others = Share.of(q.day).f.map(p => p.n);
      const ok = () => { const e = els.get('field'), n = Share.niceName(e.value), twin = others.find(x => Share.sameName(x, n)); wrong = !n ? 'Bir ad yaz, lakap da olur.' : twin ? 'Tabloda zaten bir ' + twin + ' var. Bir harf ekle.' : ''; if (wrong) { live.textContent = wrong; refresh(); e.focus(); return; } Store.set('name', n); show('send', q); };
      return {
        title: 'Adın', up: q.back, enter: ok, say: 'Arkadaşın bu adı görecek.',
        place: () => {
          sheet = compose(Object.assign(area('B'), { h: 92 }), [part.text('Afişe ne yazalım?', { color: 'r' }), hole = { rank: 0, size: () => 22, draw: () => {} }, part.text(wrong || 'Arkadaşın bu adı görecek.', { color: wrong ? 'r' : 'k' })]);
          return [backButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: 'Tamam', act: ok }), { id: 'field', field: 'line', name: 'Adın', hint: 'Adın ya da lakabın', value: Share.me(), x: hole.at.x, y: hole.at.y, w: hole.at.w, h: 22 }];
        },
        start: () => later(120, () => { const e = els.get('field'); if (e) e.focus({ preventScroll: true }); }), paint: t => { wall(sheet); sheet.draw(t); }
      };
    },
    send: q => {
      const m = Share.message(q.day), framed = (() => { try { return root.top !== root; } catch (e) { return true; } })(); let sheet = null, hole = null, can = !framed && typeof root.navigator.share === 'function'; try { if (can && root.navigator.canShare) can = root.navigator.canShare({ text: m.all }); } catch (e) { can = false; }
      const share = async () => { try { await root.navigator.share({ text: m.all }); } catch (e) { if (!e || e.name !== 'AbortError') copy(els.get('field')); } };
      return {
        title: 'Arkadaşına yolla', up: q.back, say: 'Mesaj hazır. ' + m.text,
        place: () => {
          sheet = compose(area('B'), [part.text('Arkadaşına yolla', { color: 'r' }), part.text('Linki açan aynı gösteriye çıkar, sonra sana karşılık verir.', { rank: 1 }), hole = { rank: 0, size: () => (upright ? 88 : 74), draw: () => {} }]);
          return [backButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: can ? 'Gönder' : 'Kopyala', click: true, act: () => (can ? share() : copy(els.get('field'))) }), { id: 'field', field: 'text', name: 'Gidecek mesaj', value: m.all, x: hole.at.x, y: hole.at.y, w: hole.at.w, h: hole.at.h }].concat(can ? [Object.assign(slot('B'), { id: 'copy', kind: 'second', label: 'Kopyala', click: true, act: () => copy(els.get('field')) })] : []);
        },
        paint: t => { wall(sheet); sheet.draw(t); }
      };
    },
    bad: why => {
      const text = { broken: 'Bu link yarım kalmış ya da bozulmuş. Arkadaşından bir daha göndermesini iste.', newer: 'Bu link oyunun daha yeni bir sürümünden. Sayfayı yenile, olmazsa biraz bekle.', older: 'Bu link eski programdan. Numaraları yeniledik, o gösteri artık oynanmıyor. Bugünkü duruyor, arkadaşını da çağır.', early: 'Bu gösterinin günü daha gelmedi. Telefonunun tarihi doğru mu?' }[why]; let sheet = null;
      return { title: 'Link açılmadı', up: () => show('title'), say: text, place: () => { sheet = compose(area('B'), [part.text('Bilet geçmedi', { color: 'r', size: 2 }), part.text(text), part.boss(why === 'older' ? 'Bu bileti hatırladım. Güzel akşamdı.' : 'Gişe bende. Ben de okuyamadım.')]); return [backButton(), Object.assign(slot('A'), { id: 'main', kind: 'main', label: 'Ana ekran', act: () => goBack() })]; }, paint: t => { wall(sheet); sheet.draw(t); } };
    }
  };
  const wall = sheet => { plain(); if (rich) {
      L.lamps(W, top + 2.5, age(), calm()); const y = upright ? (els.has('send') || els.has('copy') ? slot('B').y : slot('A').y) - 8 : H - 6, w = upright ? W : slot('A').x, room = y - sheet.y - sheet.h - 6, k = Math.min(1, room / 92, (w - 12) / 184); if (room >= 46) L.sand(w / 2, y - 3 * k, 96 * k), L.pic('dostlar', w / 2 - 92 * k, y - 77.5 * k, 184 * k, 77.5 * k); return; } for (let i = 0; i < W / 14; i++) { fill((i + Math.floor(calm() ? 0 : age() * 3)) % 3 ? 'y' : 'o', i * 14 + 5, top + 1 + (i % 2), 2, 3); }
    const y = upright ? (els.has('send') || els.has('copy') ? slot('B').y : slot('A').y) - 12 : H - 14, w = upright ? W : slot('A').x; if (y - sheet.y - sheet.h < 52) return; // who has nothing to do sits here and listens
    fill('s', 0, y - 2, W, H); fill('C', 0, y - 2, W, 1); fill('S', 0, y + 12, W, H); const id = costume(), t = age(); S.draw(g, 'karamel.stand', Math.floor(t * 1.5), w * 0.72, y + 3, { flip: true }); S.draw(g, 'minnos.sit', t % 4 > 3.6 ? 1 : 0, w * 0.3, y + 5, { look: S.look('minnos', id) }); S.draw(g, 'zipir.' + (t < 1.2 ? 'cheer' : 'stand'), Math.floor(t * 5), w * 0.49, y + 6, { look: S.look('zipir', id) }); };
  const openSend = (day, back) => { quit(); const q = { day, back: () => { run = null; back(); } }; show(Share.me() ? 'send' : 'name', q); };
  const copy = async f => {
    const mark = () => { f.focus({ preventScroll: true }); f.select(); try { f.setSelectionRange(0, f.value.length); } catch (e) { /* selected anyway */ } };
    mark(); let ok = false; try { ok = doc.execCommand('copy'); } catch (e) { /* not allowed here */ }
    if (!ok) { try { await root.navigator.clipboard.writeText(f.value); ok = true; } catch (e) { /* not allowed either */ } }
    if (ok) toast('Kopyalandı. Arkadaşına yolla.'); else { mark(); toast('Yazı seçili. Uzun basıp kopyala.', 4); }
  };

  // ==== 7 back, keys, links, size =======================================================================
  const goBack = () => { if (!cur) { if (run && !run.over) Show.pause('back'); else if (run) { const r = quit(); show(r.kind === 'tour' ? 'map' : 'title'); } } else if (cur.up) cur.up(); };
  /* Away from the title there is one entry of ours in the history of the browser. When the back button has
     used it up, we go one step up ourselves and step forward again: nothing is lost by a stray swipe. */
  let armed = false, skip = 0, stepping = false; try { armed = !!(root.history.state && root.history.state.sirk); } catch (e) { /* no history */ }
  const deep = () => !cur || cur.name !== 'title';
  const guard = () => { if (stepping) return; const on = deep(); try { if (on && !armed) { root.history.pushState({ sirk: 1 }, ''); armed = true; } else if (!on && armed) { armed = false; skip++; root.history.back(); } } catch (e) { /* no history in this frame: the arrows still work */ } };
  const hashNow = () => { try { return root.location.hash.slice(1); } catch (e) { return ''; } }; let usedHash = null;
  root.addEventListener('popstate', e => {
    if (hashNow() && hashNow() !== usedHash) return; // a new link, see hashchange
    if (e.state && e.state.sirk) { armed = true; if (!deep()) guard(); return; }
    if (skip > 0) { skip--; return; } if (!armed) return; armed = false; if (!deep()) return;
    stepping = true; goBack(); stepping = false; if (deep()) { armed = true; try { root.history.go(1); } catch (err) { armed = false; } }
  });
  const readHash = () => {
    const h = hashNow(); if (!h || h === usedHash || !/^(%23|#)*s\d/i.test(h)) return ''; usedHash = h; // clean again, so that a reload starts at the title
    try { root.history.replaceState(root.history.state, '', root.location.pathname + root.location.search); usedHash = null; } catch (e) { try { root.history.replaceState(root.history.state, '', '#'); usedHash = null; } catch (err) { /* it stays there and is ignored */ } } return h;
  };
  const openCode = h => {
    const r = Share.decode(h); if (r.error) { show('bad', r.error === 'none' ? 'broken' : r.error); return; }
    Share.meet(r.day, r.rows); const q = { day: r.day, from: r.rows[0].n };
    if (run && !run.over) { pending = q; if (cur) toast('Arkadaşından davet geldi. Çıkınca açılır.', 4); else { Show.pause('link'); toast('Arkadaşından davet geldi. Çıkınca açılır.', 4); } return; }
    quit(); show('duel', q);
  };
  root.addEventListener('hashchange', () => { const h = readHash(); if (!h) return; try { armed = !!(root.history.state && root.history.state.sirk); } catch (e) { armed = false; } openCode(h); });

  root.addEventListener('keydown', e => {
    keyed = true; if (!cur || e.ctrlKey || e.metaKey || e.altKey) return; const el = e.target, onField = el && el.classList && el.classList.contains('field'), onHit = el && el.classList && el.classList.contains('hit');
    if (e.key === 'Escape' || (e.code === 'KeyP' && cur.name === 'pause' && !onField)) { e.stopImmediatePropagation(); e.preventDefault(); if (e.repeat) return; if (cur.name === 'pause') Show.resume(); else goBack(); return; }
    if (onField) { e.stopImmediatePropagation(); if (e.key === 'Enter' && cur.enter) { e.preventDefault(); cur.enter(); } return; }
    if (e.key === 'Enter' || e.key === ' ') { e.stopImmediatePropagation(); if (onHit) { if (e.repeat) e.preventDefault(); return; } e.preventDefault(); if (!e.repeat) mainAction(now()); return; }
    if (/^Arrow/.test(e.key)) { e.stopImmediatePropagation(); e.preventDefault(); move(e.key.slice(5)); }
  }, true);
  const mainAction = at => { const b = cur && cur.buttons.find(q => q.id === 'main'); if (b && (at - cur.t0) / 1000 >= wait(b)) { Sound.wake(true); if (!b.quiet) play('tik'); b.act(); } };
  const move = dir => { // to the nearest button in that direction
    const from = [...els.values()].find(e => e === doc.activeElement); if (!from) { focusMain(); return; } const a = from.b, ax = a.x + a.w / 2, ay = a.y + a.h / 2; let best = null, far = 1e9;
    for (const e of els.values()) { if (e === from) continue; const dx = e.b.x + e.b.w / 2 - ax, dy = e.b.y + e.b.h / 2 - ay, f = dir === 'Left' ? -dx : dir === 'Right' ? dx : dir === 'Up' ? -dy : dy, s = dir === 'Left' || dir === 'Right' ? Math.abs(dy) : Math.abs(dx); if (f > 2 && f + s * 2 < far) { far = f + s * 2; best = e; } }
    if (best) best.focus({ preventScroll: true });
  };
  root.addEventListener('pointerdown', e => {
    keyed = false; Sound.wake(true); if (!cur || (e.pointerType === 'mouse' && e.button)) return; const hit = e.target && e.target.closest && e.target.closest('.hit, .field');
    if (cur.any === 'down' && (!hit || (hit.b && (hit.b.id === 'main' || age() < wait(hit.b) || rash(hit.b))))) { e.preventDefault(); mainAction(now()); } else if (!hit) downAt = now();
  }, true);
  let downAt = 0;
  root.addEventListener('pointerup', () => { Sound.wake(true); if (cur) music(); }, true);
  home.addEventListener('click', e => { if (cur && cur.any === 'click' && !(e.target.closest && e.target.closest('.hit, .field'))) mainAction(downAt || now()); });
  home.addEventListener('contextmenu', e => { if (!(e.target.classList && e.target.classList.contains('field'))) e.preventDefault(); });
  let sizeTimer = 0, wide = 0; const typing = () => { const e = doc.activeElement; return !!(e && e.classList && e.classList.contains('field')); };
  // the keyboard takes away height on some phones: then nothing moves, else a small phone would count as lying on its side
  const sized = () => { root.clearTimeout(sizeTimer); sizeTimer = root.setTimeout(() => { const w = home.clientWidth; if (typing() && w === wide) return; wide = w; measure(); if (cur) refresh(); else if (run && !run.over) rivals(run); }, 40); };
  root.addEventListener('resize', sized); home.addEventListener('focusout', sized); if (root.ResizeObserver) new root.ResizeObserver(sized).observe(home);
  doc.addEventListener('visibilitychange', () => {
    if (doc.hidden) { if (cur && Sound.pause) Sound.pause(true); return; }
    if ((cur && cur.name !== 'pause') || (!cur && run && run.over)) { if (Show.peek().paused) Show.resume(); Sound.pause(false); newDay(); }
  });
  // A new day begins while the title lies open.
  const newDay = () => { if (!doc.hidden && cur && cur.name === 'title' && cur.day !== Share.today()) show('title'); }; root.setInterval(newDay, 20000);

  // ==== 8 start ==========================================================================================
  const start = () => {
    build(); Sound.muted = !!Store.get('mute', false);
    const d = hashNow().split(','), h = readHash();
    if (h) { openCode(h); return; }
    if (have.includes(d[0]) || d[0] === 'endless') { trial(d); return; }
    show('title');
  };
  // For trying things out: #lion,3,7 (act, level, seed), #lion,1,7,teach, #endless,5
  const trial = d => { root.start(d[0], +d[1] || 1, +(d[0] === 'endless' ? d[1] : d[2]) || 7, d[3] === 'teach' ? { teach: 2 } : {}); };
  root.start = (act, level, seed, more) => { hide(); run = null; Show.open(Object.assign({ seed, costume: costume(), again: true, best: amount('best'), onEnd: r => { root.lastResult = r; root.results = (root.results || []).concat(r); } }, act === 'endless' ? { programme: Tour.endless(seed) } : { act, level }, more)); };
  // for the pictures outside the game: the title on any canvas
  const paintLogo = (to, text, x, y, size) => { const was = g; g = to; logo(text, x, y, size, 0); g = was; };
  root.App = { show, own, evening, logo: paintLogo, get screen() { return cur ? cur.name : run && !run.over ? 'play' : ''; }, get run() { return run; }, SAYS, NEED };
  start();
})(window);

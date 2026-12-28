/* Tour: the eight towns with their 40 acts, and the endless show of the day.
   No clock, no DOM, no Math.random: the same number gives the same evening on every
   phone. If the programme of a day changes, raise VERSION, links carry it. */
(function (root) {
  'use strict';
  const Hand = root.Hand, VERSION = 2; // 2: what one sees is what counts, all courses are new

  // [id, name, line, what is new here]
  const TOWNS = [
    ['izmir', 'İzmir', 'Çekirdeğe burada çiğdem diyorlar. Seyirci çitlemeye başladı bile.', 'İlk gösteriler. Herkes biraz heyecanlı.'],
    ['antalya', 'Antalya', 'Hava çok sıcak. Seyircinin yarısı havluyla geldi.', 'Yolda havuz var. Toplar çift geziyor, lambalar alçak.'],
    ['kapadokya', 'Kapadokya', 'Gökyüzü balon dolu. Zıpır, hepsi kendisi için geldi sandı.', 'Trapezin altına trambolin kondu. Bir kedi bisiklet bulmuş.'],
    ['mardin', 'Mardin', 'Merdiven çok. Minnoş her basamakta mola verdi.', 'İki çemberin arasına basmak gerek. Kediler sıraya girmiş.'],
    ['van', 'Van', 'Kahvaltı uzun sürdü, gösteri ona göre başlıyor.', 'İkiz toplar seni havaya fırlatır. Basılı tut, daha yükseğe.'],
    ['trabzon', 'Trabzon', 'Yağmur ne zaman diner diye sorduk. Güldüler.', 'Çember inip çıkıyor. Sarı bereli kedi birdirbir oynuyor.'],
    ['ankara', 'Ankara', 'Deniz yok ama simit var. Kimse şikâyetçi değil.', 'Süsler alçak asılmış. Bir top da hava kaçırıyor.'],
    ['istanbul', 'İstanbul', 'Trafikte üç saat bekledik. Karamel yürüse daha erken gelirdi.', 'Trapezin yolunda ateşten çember var. Kediler üst üste çıkmış.']
  ].map((t, i) => ({ i, id: t[0], name: t[1], line: t[2], news: t[3] }));

  /* [act, level, seed, name, line]. Seeds are chosen with test/pick.js: the new
     things of the town really come, nothing repeats too often, and the difficulty
     follows the curve. After a hard act comes an easier one. */
  const A = [
    ['lion', 1, 3, 'İlk çember', 'Minnoş uyandı sayılır.'],
    ['balls', 1, 1, 'Top meydanı', 'Toplar yuvarlak. Gerisi sende.'],
    ['rope', 1, 3, 'Kordon ipi', 'Mahallenin kedileri eve dönüyor, yol tek.'],
    ['horse', 1, 1, 'Sahilde dört nala', 'Karamel önünü görmüyor ama yolu biliyor.'],
    ['trapeze', 1, 1, 'Körfez uçuşu', 'Müdür ağı iki kere kontrol etti.'],

    ['horse', 3, 42, 'Havuz başı', 'Havuzu buraya kim koydu, belli değil.'],
    ['lion', 2.6, 6, 'Güneş yanığı', 'Çember sıcak, hava daha sıcak.'],
    ['balls', 2.2, 10, 'Plaj topu', 'Toplar artık çift geziyor.'],
    ['rope', 2.8, 7, 'Palmiye arası', 'Lambalar alçak. Kısa dokun, altından geç.'],
    ['trapeze', 2.8, 8, 'Falez uçuşu', 'Aşağıda deniz yok, ağ var. Daha iyi.'],

    ['lion', 3.4, 13, 'Peri bacası', 'Minnoş sırtını bacalardan birine sürttü.'],
    ['rope', 4, 29, 'Balon yolu', 'Bisikletli olan zili çok seviyor.'],
    ['horse', 4.8, 56, 'Güzel atlar', 'Buraya güzel atlar ülkesi demişler. Karamel üstüne alındı.'],
    ['balls', 3.2, 61, 'Taş top', 'Toplar taş değil. Baktık.'],
    ['trapeze', 3.8, 90, 'Sabah uçuşu', 'Trambolin geldi. Balonsuz da yükseliyoruz.'],

    ['balls', 4, 56, 'Damdan dama', 'Topu kaçırma, dönüşte çok merdiven var.'],
    ['lion', 5, 357, 'Taş sokak', 'İki çember, arada bir adımlık yer.'],
    ['horse', 5.6, 378, 'Dar sokak', 'Karamel sığar mıyız diye baktı. Sığdık.'],
    ['rope', 6, 16, 'Uçurtma ipi', 'Kediler sıra olmuş, uçurtma kuyruğu gibi.'],
    ['trapeze', 4, 2, 'Ova manzarası', 'Manzara güzel. Sen yine de aşağı bakma.'],

    ['horse', 7, 96, 'Göl kıyısı', 'Karamel gölü görünce durup bakıyor.'],
    ['balls', 4.8, 14, 'İkiz toplar', 'Bu toplar ikiz, ayrılmak istemiyor.'],
    ['rope', 6.6, 15, 'Kedi yürüyüşü', 'Van’ın kedileri beyaz, gözleri iki renk.'],
    ['lion', 6.2, 1, 'Kahvaltıdan sonra', 'Minnoş bugün biraz ağır.'],
    ['trapeze', 5.6, 58, 'Kısa trapez', 'Kısa olan acele eder, uzun olan etmez.'],

    ['rope', 8.4, 60, 'Yayla ipi', 'Sarı bereli üstünden atlar. Bırak atlasın.'],
    ['lion', 7.2, 60, 'Horon çemberi', 'Çember bir aşağı bir yukarı, yerinde duramıyor.'],
    ['balls', 5.8, 12, 'Yokuş topu', 'Yokuşta top durmaz. Burada her yer yokuş.'],
    ['horse', 10.4, 51, 'Yağmurda dört nala', 'Şemsiye sonunda işe yaradı.'],
    ['trapeze', 5.8, 57, 'Sisli uçuş', 'Sis var ama Müdür her şeyi görüyor.'],

    ['balls', 6.8, 38, 'Sönen top', 'Üstünde fazla durma, hava kaçırıyor.'],
    ['horse', 11, 24, 'Bayram yolu', 'Süsleri asarken merdiven bulamamışlar.'],
    ['lion', 8, 83, 'Ayaz çemberi', 'Bu ayazda çemberin başı kalabalık.'],
    ['rope', 11, 16, 'Mesai çıkışı', 'Saat beş. Kedilerin hepsi aynı anda çıktı.'],
    ['trapeze', 6.6, 16, 'Kale uçuşu', 'Kaleden bile alkış geldi.'],

    ['rope', 13, 86, 'Karşıya geçiş', 'Köprü doluydu, ipten gidiyoruz.'],
    ['balls', 7.2, 83, 'Vapur iskelesi', 'Toplar da vapura yetişmeye çalışıyor.'],
    ['horse', 13.8, 171, 'Köprü trafiği', 'Karamel ilk defa herkesten hızlı.'],
    ['lion', 9.2, 60, 'Boğazda çember', 'Minnoş balık kokusu aldı, köfteye sadık kaldı.'],
    ['trapeze', 7.8, 12, 'Büyük final', 'Müdür bu akşam ağlamayacağını söyledi.']
  ];
  // what is known from which town on
  const FROM = { lion: { low: 2, pair: 3, swing: 5 }, balls: { pair: 1, twin: 4, leak: 6 }, rope: { lamba: 1, bisiklet: 2, sira: 3, birdirbir: 5, kule: 7 }, horse: { trambolin: 0, su: 1, flama: 6 }, trapeze: { trambolin: 2, kisa: 4, cember: 7 } };
  const acts = A.map((a, i) => {
    const town = Math.floor(i / 5), known = FROM[a[0]] || {}, list = Object.keys(known).filter(k => known[k] <= town);
    const level = { n: a[1], with: list, metres: 100, fresh: list.filter(k => known[k] === town && town > 0) }; if (town === 0 && a[0] === 'trapeze') level.dots = true;
    return { i, town, nr: i % 5 + 1, act: a[0], level, seed: a[2], name: a[3], line: a[4], teach: town === 0 ? (a[0] === 'trapeze' ? 1 : 2) : 0 };
  });
  // options for Show.open, the menus add costume, lives, best, onEnd ...
  const open = i => { const a = acts[i]; return { act: a.act, level: a.level, seed: a.seed, town: a.town, title: a.name, line: a.line, teach: a.teach }; };

  /* The endless show. The evening starts with lion or balls, then every act comes once
     before one comes again, never the same twice in a row. The level climbs quickly at first,
     then slower and slower; the acts get longer without end, so lives become rarer. */
  const NAMES = ['lion', 'balls', 'rope', 'horse', 'trapeze'], EASE = { lion: 0.8, balls: -2.8, rope: 1.6, horse: 2.4, trapeze: -0.6 };
  const order = (seed, i) => { // act number i of this evening
    let last = null, bag = [];
    for (let k = 0, block = 0; k <= i; block++) {
      const r = Hand.random('sira' + seed + ':' + block); bag = NAMES.slice(); for (let j = bag.length; j-- > 1;) { const q = Math.floor(r() * (j + 1)), t = bag[j]; bag[j] = bag[q]; bag[q] = t; }
      if (!block) { const j = bag.findIndex(a => a === 'lion' || a === 'balls'), t = bag[0]; bag[0] = bag[j]; bag[j] = t; } else if (bag[0] === last) { bag[0] = bag[1]; bag[1] = last; }
      if (i < k + bag.length) return bag[i - k]; k += bag.length; last = bag[bag.length - 1];
    }
  };
  const rise = i => 1.2 + 11.5 * (1 - Math.exp(-i / 5)) + 0.22 * i;
  // A life comes back after act 3, 8, 14, 21 ...: always a little later.
  const life = n => { let k = 3, gap = 5; while (k < n) k += gap++; return k === n; };
  const metres = i => 60 + 10 * Math.floor(Math.max(0, i - 2) * 0.9);
  const endless = seed => ({
    seed, next: i => {
      const r = Hand.random('gosteri' + seed + ':' + i), act = order(seed, i);
      const n = Math.max(1, rise(i) + EASE[act] * Math.min(1, i / (EASE[act] > 0 ? 7 : 3))); // what is easier than the rest gets harder only later: the first acts stay kind
      return { act, level: { n: Math.round(n * 100) / 100, metres: metres(i) + (act === 'horse' ? 10 * Math.min(4, i >> 1) : 0) }, // the horse cannot get any faster, so it runs further
        seed: Math.floor(r() * 4294967296), town: (Math.floor(Hand.random('sehir' + seed)() * 8) + i) % 8 };
    }
  });
  // number of the day as a seed: 20270115
  const today = date => { const d = date; return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };

  root.Tour = { VERSION, towns: TOWNS, acts, open, endless, today, order, rise, metres, life };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Tour;
})(typeof globalThis !== 'undefined' ? globalThis : window);

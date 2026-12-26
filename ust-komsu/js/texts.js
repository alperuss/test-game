/* Names, what people do, where they want to live, and what they shout. */
const Texts = (function () {
  'use strict';
  const FOLK = {
    k: { name: 'Can' }, s: { name: 'Nuri Bey' }, f: { name: 'Fikret Usta' }, l: { name: 'Sevgi Hanım' }, c: { name: 'Tekir' }, m: { name: 'Selim' }, d: { name: 'Şükran Teyze' }, w: { name: 'Nermin Hanım' },
    o: { name: 'Vakvak' }, g: { name: 'Hüsnü Dede' }, h: { name: 'Halıcı Bekir' }, p: { name: 'Paşa' }, x: { name: 'Karabaş' }, e: { name: 'Defne' }, z: { name: 'Bekçi' }
  };
  /* What somebody does. The second sentence is the short one for the card, where the wish must fit in as well. */
  const DOES = {
    k: ['Top oynar, gürültüsü en alta kadar iner.', 'Topunun gürültüsü aşağı iner.'], f: ['Balık kızartır, kokusu en üste kadar çıkar.', 'Balığının kokusu yukarı çıkar.'], m: ['Saz çalar, bütün kat duyar.', 'Çalınca bütün kat duyar.'],
    w: ['Çiçek sular, suyu hemen alttaki daireye damlar.', 'Suyu hemen alttaki daireye damlar.'], d: ['Müziği duyunca oynar, gürültüsü en alta kadar iner.', 'Oynayınca gürültüsü aşağı iner.'],
    p: ['Gürültü duyunca şarkı söyler, bütün kat duyar.'], x: ['Balık kokusu alınca havlar, gürültüsü aşağı iner.'], h: ['Halıları gürültüyü keser, altına geçirmez.', 'Gürültüyü altına geçirmez.']
  };
  /* What must not reach somebody, and what must, said as a place in the house. */
  const NOT = { 1: 'Üstünde gürültü yapan olmasın.', 2: 'Altında balık pişmesin.', 4: 'Katında müzik çalmasın.', 8: 'Hemen üstünde çiçek sulanmasın.' };
  const YES = { 1: 'Üstünde gürültü yapan biri olsun.', 2: 'Altında balık pişsin.', 4: 'Katında müzik çalsın.', 8: 'Hemen üstünde çiçek sulansın.' };
  const EASY = 'Bu evde her daireye razı.';
  const bits = (m) => [1, 2, 4, 8].filter((x) => m & x);
  /** Everything about somebody, line by line: [{ signs: [[kind, what]], text }]. known: the effects met so far (bits); the others are left out like their signs. */
  function facts(letter, known) {
    const w = Rules.WHO[letter], k = known === undefined ? 15 : known, out = [], does = Draw.signs(letter, k).filter((s) => s[0] === 'send' || s[0] === 'hear' || s[0] === 'stop');
    if (does.length && DOES[letter]) out.push({ signs: does, text: DOES[letter][0] });
    bits(w.needs & k).forEach((x) => out.push({ signs: [['need', x]], text: YES[x] })); bits(w.hates & k).forEach((x) => out.push({ signs: [['hate', x]], text: NOT[x] })); return out.length ? out : [{ signs: [], text: EASY }];
  }
  /** The same in one breath, for the card. */
  function tell(letter, known) {
    const w = Rules.WHO[letter], k = known === undefined ? 15 : known, does = DOES[letter] && Draw.signs(letter, k).some((s) => s[0] !== 'need' && s[0] !== 'hate') ? DOES[letter][DOES[letter].length - 1] : '';
    const want = bits(w.needs & k).map((x) => YES[x]).concat(bits(w.hates & k).map((x) => NOT[x])); return (w.turns && w.needs ? want.concat(does) : [does].concat(want)).filter(Boolean).join(' ') || EASY;
  }
  /** Why somebody is angry, without the joke. source: letter of the one it comes from, '' if something is missing. free: one of the two can be moved. */
  function reason(what, source, free) {
    if (!source) return { 1: 'Üstünde gürültü yapan biri lazım.', 2: 'Altında balık pişmesi lazım.', 4: 'Katında müzik lazım.', 8: 'Hemen üstünde çiçek sulanması lazım.' }[what];
    return name(source, 'in') + { 1: ' gürültüsü geliyor.', 2: ' balığı kokuyor.', 4: ' müziği geliyor.', 8: ' suyu damlıyor.' }[what] + (free ? ' Birini taşı.' : '');
  }
  /* What they shout. Key: who, what reaches him (1 noise, 2 smell, 4 music, 8 water), who it really comes from.
     Without a third letter: it is missing. Nobody says "upstairs" here: it may come through the air shaft. */
  const GRUMBLE = {
    s1k: ['Tam dalmıştım, yine top!', 'Rüyamda bile gol yedim.', 'Bu top hiç patlamaz mı?'],
    s1d: ['Avize sallanıyor, uykum kaçıyor.', 'Düğün mü var bu binada?'],
    s1x: ['Koyun sayıyordum, köpek hepsini kaçırdı!', 'Bu köpek kime havlıyor?'],
    s4m: ['Güzel çalıyor. Ama ben uyuyorum!', 'Bu türkünün sonu yok mu?'],
    s4p: ['Papağan yine konserde!', 'Bu kuşun düğmesi nerede?'],
    k2f: ['Iyy! Topum bile balık koktu.', 'Kim balık kızartıyor ya?'],
    f8w: ['Yağ patladı! Kim suluyor?', 'Balık yeniden yüzmeye başladı!'],
    l2f: ['Çarşaflarım balık koktu!', 'Üçüncü kez yıkıyorum!'],
    l8w: ['Tam kurumuştu!', 'Evin içine yağmur mu yağıyor?'],
    c8w: ['Tısss! Islandım!', 'Islak kedi, küs kedi.'],
    c2: ['Miyav? Hani balık?', 'Kokusuz evde oturmam.'],
    m1k: ['Top sesi ritmimi bozuyor!', 'Davulcu çağırmadım ki!'],
    m1d: ['Ayak sesi sazımı bastırdı!', 'Ben çalıyorum, bina tepiniyor!'],
    m1x: ['Köpek türküye karışıyor!', 'Bu havlama hangi makamdan?'],
    h8w: ['Halı yüzme bilmez!', 'Kırk halım birden ıslandı!'],
    d4: ['Mendilim hazır. Müzik nerede?', 'Bu katta çalan yok mu?'],
    o8: ['Vak. Kupkuru burası.', 'Vak vak. Su?'],
    g1: ['Çok sessiz. Gözüme uyku girmiyor.', 'Biri tepinse de uyusam.'],
    e1k: ['Ingaa! Top! Ingaa!'], e1d: ['Ingaa! Tepinen var! Ingaa!'], e1x: ['Ingaa! Hav hav! Ingaa!'],
    e4: ['Ingaa! Ninni yok! Ingaa!', 'Ingaa! Müzik! Ingaa!'],
    1: ['Bu ne gürültü!'], 2: ['Bu koku da ne?'], 4: ['Biraz sessizlik!'], 8: ['Tavan damlıyor!'], 0: ['Burada bir şey eksik.']
  };
  /** letter: who complains, what: 1 2 4 8, source: letter of the one who causes it, '' if something is missing. n: the how manyth time. */
  function grumble(letter, what, source, n) {
    const list = GRUMBLE[letter + what + (source || '')] || (source ? GRUMBLE[what] : GRUMBLE[0]);
    return list[(n || 0) % list.length];
  }
  /** Turkish endings after a name: '' | 'i' whom, 'e' to whom, 'in' whose, 'de' where, 'den' from where, 'le' with whom. */
  function ending(name, how) {
    const low = name.toLocaleLowerCase('tr'), vowels = low.match(/[aeıioöuüâîû]/g), v = vowels ? vowels[vowels.length - 1] : 'e';
    const open = /[aeıioöuüâîû]$/.test(low), hard = /[fstkçşhp]$/.test(low);
    const A = 'aıouâû'.includes(v) ? 'a' : 'e', I = 'aıâ'.includes(v) ? 'ı' : 'ouû'.includes(v) ? 'u' : 'öü'.includes(v) ? 'ü' : 'i', D = hard ? 't' : 'd';
    switch (how) {
      case 'i': return (open ? 'y' : '') + I;
      case 'e': return (open ? 'y' : '') + A;
      case 'in': return (open ? 'n' : '') + I + 'n';
      case 'de': return D + A;
      case 'den': return D + A + 'n';
      case 'le': return (open ? 'y' : '') + 'l' + A;
    }
    return '';
  }
  const withEnding = (name, how) => (how ? name + '’' + ending(name, how) : name);
  const name = (letter, how) => withEnding(FOLK[letter] ? FOLK[letter].name : '', how);
  const WORDS = {
    undo: 'Geri al', again: 'Baştan', watch: 'Bekçi', place: 'Göster', help: 'Nasıl oynanır?', back: 'Geri', mute: 'Ses', old: 'Buradan çıkmaz.', next: 'Devam',
    say: 'Herkesi yerleştir, kimse küsmesin.', lost: 'Bu evin içinden ben de çıkamadım.', done: 'Ev tamam!'
  };
  return { FOLK, WORDS, facts, tell, reason, grumble, name };
})();

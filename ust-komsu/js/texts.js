/* Names and what people say. line: what somebody does and where it goes, for whoever comes back after a week. */
const Texts = (function () {
  'use strict';
  const FOLK = {
    k: { name: 'Can', line: 'Evde top oynar, alt katlar duyar.' },
    s: { name: 'Nuri Bey', line: 'Uykusu hafif. Çıt çıksa uyanır.' },
    f: { name: 'Fikret Usta', line: 'Balık kızartır, kokusu yukarı çıkar.' },
    l: { name: 'Sevgi Hanım', line: 'Çamaşırları mis gibi koksun ister.' },
    c: { name: 'Tekir', line: 'Balık nerede, o orada.' },
    m: { name: 'Selim', line: 'Saz çalar, bütün kat dinler.' },
    d: { name: 'Şükran Teyze', line: 'Müzik duyunca oynar, alt katlar duyar.' },
    w: { name: 'Nermin Hanım', line: 'Çiçekleri çok sular, bir alt kata damlar.' },
    o: { name: 'Vakvak', line: 'Tepesine su damlasın ister.' },
    g: { name: 'Hüsnü Dede', line: 'Gürültü olmadan uyuyamaz.' },
    h: { name: 'Halıcı Bekir', line: 'Halıları gürültüyü yutar. Islanmak istemez.' },
    p: { name: 'Paşa', line: 'Gürültü duyunca şarkı söyler, bütün kat dinler.' },
    x: { name: 'Karabaş', line: 'Balık kokusu alınca havlar, alt katlar duyar.' },
    e: { name: 'Defne', line: 'Müzikle uyur, gürültüye ağlar.' },
    z: { name: 'Bekçi', line: '' }
  };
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
    undo: 'Geri al', again: 'Baştan', watch: 'Bekçi', place: 'Göster', back: 'Geri', mute: 'Ses', old: 'Buradan çıkmaz.', next: 'Devam',
    say: 'Herkesi yerleştir, kimse küsmesin.', lost: 'Bu evin içinden ben de çıkamadım.', once: 'Tek seferde!'
  };
  return { FOLK, WORDS, grumble, name };
})();

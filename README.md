# Mahallenin oyunları

Tarayıcıda oynanan dört küçük oyun. Kurmak yok, üyelik yok: https://alperuss.github.io/test-game/

## Sirk geldi

Eski salon oyunlarının havasında, tek dokunuşla oynanan 3 boyutlu bir sirk. Sahneye tam yandan bakılır. Dokununca zıplarsın, basılı tutunca daha yükseğe zıplarsın.

- **Beş gösteri:** Aslan Minnoş'la alevli çember, toptan topa atlama, ipte kediler, dört nala at, trapez.
- **Turne:** 8 şehir, 40 perde, üçer yıldız. Üç canın var, düşünce son tabeladan devam edersin.
- **Bitmeyen gösteri:** Düşene kadar sürer, gittikçe hızlanır. Program her gün yenidir ve herkese aynıdır.
- **Arkadaşına yolla:** Puanını linkle gönder, o da aynı gösteriye çıksın. Adlar ve puanlar linkin içindedir, bir sunucuya yazılmaz.
- **Kostümler:** Bütün puanların birikir ve yeni kostümler açar.
- **Görüntü:** 3 boyutlu ya da piksel, ayarı durdurma ekranında. 3 boyutu açamayan telefonda oyun kendiliğinden pikselle oynanır. Kurallar ikisinde de aynıdır.

## Üst komşu

Bir bulmaca. Kapıda bekleyen kiracıları parmağınla dairelere yerleştir, kimse şikâyet etmesin. Gürültü en alta kadar iner, balık kokusu çatıya kadar çıkar, müzik bütün kata yayılır, su bir alt kata damlar. Herkes memnun olunca gece olur ve bir şaka çıkar.

- **Nasıl oynanır:** İlk evde üç sayfalık resimli anlatım açılır. Her evdeki ? düğmesi, o evde kimin ne istediğini tek tek yazar.
- **60 ev, altı sokak:** Yeni kiracılar yavaş yavaş gelir. Ne kadar az hamle yaparsan o kadar çok pencere yanar, en fazla üç.
- **Bekçi:** Takılınca ipucu verir. Bir daha basarsan birini yerine koyar.
- **Günün apartmanı:** Her gün yeni bir ev, herkese aynı. Pazar günü haftanın en zoru gelir.
- **Apartman kur:** Kendi bulmacanı yap, linkle arkadaşına yolla. Ev ve sonuçlar linkin içindedir, bir sunucuya yazılmaz.

## Muhtar kim?

En fazla 45 saniyelik sekiz beceri oyunu. Çay koy, karpuzu ortadan kes, simit çevir, yeşil yanınca kornaya bas, yumurtayı tam vaktinde çıkar, yanan pencereleri hatırla, parayı denkleştir, simit kulesi kur. Her oyun 0 ile 1000 arası puan verir.

- **Muhtarlık yolu:** 40 seviye, yıldızlı.
- **Günün kupası:** Her gün üç oyun, herkese aynı görev, üçer hak.
- **Aynı telefonda:** 2 ile 6 kişi sırayla oynar.
- **Meydan oku:** Puanını linkle gönder, arkadaşın aynı görevi oynasın. Adlar ve puanlar linkin içindedir, bir sunucuya yazılmaz.

## Dayı uyuyor

Tek dokunuşla oynanan bir refleks oyunu. Gece saat üç, dayı horluyor, sen de başının etrafında dönen sivrisineksin.

- **Dokun** (ya da Boşluk / tıkla): uçuş yönün tersine döner. Başka tuş yok.
- Üç canın var. Bant dolunca el iner. Tam inmeden altından sıyrılırsan "kıl payı" bonusu alırsın.
- Kan damlalarını topla. Damla kurudukça değeri düşer: 3, 2, 1. Üst üste taze damla toplarsan +6'ya kadar çıkar.
- Gece saat saat ilerler, her saat yeni bir bela getirir. Saatin sonunda dayı derin uykuya dalar ve kan ziyafeti başlar. Ziyafetten sonra bir canın geri gelir.
- Bütün puanların birikir ve sekiz kıyafet açar. Köşedeki düğmeyle değiştirirsin.
- `M` sesi açıp kapatır. Rekorun, birikmiş puanın ve kıyafetlerin tarayıcında saklanır.

## Dosyalar

- `index.html`: dört oyundan birini seçtiren açılış sayfası
- `sirk/`: Sirk geldi (her gösteri `js/acts/` içinde ayrı bir dosya, turne `js/tour.js` içinde, 3 boyutlu görüntünün kaynağı `uc/` içinde)
- `ust-komsu/`: Üst komşu (kurallar `js/rules.js`, evler `js/levels.js` ve `js/daily.js` içinde)
- `muhtar-kim/`: Muhtar kim? (her mini oyun `js/games/` içinde ayrı bir dosya)
- `dayi/`: Dayı uyuyor
- `resim/`: açılış sayfasının ve link önizlemelerinin resimleri

Üst komşu'nun linkleri evlerin yalnızca numarasını taşır. Bu yüzden `levels.js` ve `daily.js` içindeki evlerin yeri değişmemeli, yoksa eski linkler başka evi açar.

Sirk geldi'nin linkleri yalnızca günü taşır. Gösterilerin kuralları ya da programı değişirse `sirk/js/tour.js` içindeki `Tour.VERSION` bir artırılmalı, o zaman eski linkler bunu nazikçe söyler.

Sirk geldi'de çarpışmalar resimlerin kendi dış çizgisine bakar: `sirk/js/shapes.js` resimlerden ölçülmüştür, elle değiştirilmez. `sirk/js/sprites.js` içindeki bir resim değişirse bu dosya da yeniden ölçülmelidir.

Sirk geldi'nin 3 boyutlu görüntüsü `sirk/js/uc.js` dosyasıdır ve `sirk/uc/` içindeki kaynaklardan `sh sirk/uc/build.sh` ile üretilir (esbuild gerekir, yolunu `ESBUILD` ile ver). İçinde [three.js](https://threejs.org) vardır (MIT lisansı, `sirk/uc/vendor/LICENSE-three.txt`). Yazı tipi Baloo 2'dir (SIL Open Font License, `sirk/font/OFL.txt`).

Başka derleme yok. Bilgisayarda denemek için `index.html` dosyasını tarayıcıda açman yeter.

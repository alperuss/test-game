# Mahallenin oyunları

Tarayıcıda oynanan iki küçük oyun. Kurmak yok, üyelik yok: https://alperuss.github.io/test-game/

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

- `index.html`: iki oyundan birini seçtiren açılış sayfası
- `muhtar-kim/`: Muhtar kim? (her mini oyun `js/games/` içinde ayrı bir dosya)
- `dayi/`: Dayı uyuyor
- `resim/`: açılış sayfasının ve link önizlemelerinin resimleri

Derleme yok. Bilgisayarda denemek için `index.html` dosyasını tarayıcıda açman yeter.

# 03 — Ana sayfa tasarım dili uygulama planı

> **Durum** Uygulandı. Mobil, tablet ve masaüstünde yerel Chromium ile doğrulandı.
>
> **Superpowers görevi** Onaydan sonra `superpowers:executing-plans` ile görevleri sırayla uygula. İlk görünümü, yeni görünümü ve kabul kontrollerini karşılaştır.
>
> **Ponytail görevi** Mevcut React Bootstrap bileşenlerini ve görselleri kullan. Ana sayfanın JSX ve CSS dosyalarında gerekli en küçük değişikliği yap.

**Amaç** Yolda kalan bir sürücünün ilk ekrandan Gaziantep’te hangi hizmeti alabileceğini anlaması ve tek dokunuşla arayabilmesi.

**Tasarım kararı** Antrasit `#191C20` açılış, kehribar `#F5B942` arama düğmesi ve kırık beyaz `#F7F5EF` içerik zemini. Açılış metni fotoğrafın yanında ayrı bir zeminde durur. Başlıklarda mevcut yazı tipinin kalın ağırlığını kullan, gövde metninde rahat okumayı sağlayan boşluk ve satır yüksekliğini koru. [İletişim akışı referansı](https://www.theaa.com/breakdown-cover/advice/broken-down-get-help), [Yerel hizmet örneği](https://gaziantepcekicihizmeti.com/iletisim/)

**Teknoloji** React 18, React Bootstrap ve mevcut CSS.

## Kapsam

- `src/Pages/App.jsx` açılış, gezinme, hizmet kartları ve iletişim bloklarının düzenini belirler. `src/Pages/App.css` renk, boşluk, tipografi ve ekran boyutlarına göre yerleşimi belirler.
- Mevcut `#home`, `#services`, `#about`, `#contact` bağlantılarını ve `tel:+905432071130` hedefini koru. Mevcut üç hizmeti `src/Pages/services.js` üzerinden göster.
- 01 ve 02 planları, rota ve yayın ayarları, sitemap ve meta etiketleri bu görevin kapsamı dışında. Yeni bağımlılık, hizmet rotası veya iletişim entegrasyonu ekleme.
- Mevcut çekici fotoğrafını kullan. İşletme kendi filo fotoğrafını sağlarsa onu kullan. WhatsApp kanalı, ilçe listesi ve fiyat bilgisi ancak işletme doğruladıysa gösterilir.

## Görev 1 — Açılış, menü ve arama düğmesi

- [x] Mevcut ana sayfayı 390 ve 1280 piksel genişliklerinde aç. Telefonun ilk ekrandaki konumunu, üst menüyü ve görselin kırpılmasını kaydet.
- [x] `App.jsx` içinde açılış başlığını **Gaziantep’te 7/24 Çekici ve Yol Yardım** yap. Görünür **Hemen Ara · 0543 207 11 30** bağlantısını başlığın yakınına yerleştir. Marka ve mevcut bölüm bağlantıları üst menüden erişilebilir kalsın.
- [x] `App.css` içinde masaüstünde solda metin ve sağda tek çekici fotoğrafı kullan. Mobilde başlık ve arama bağlantısı fotoğrafın üstünde yer alsın. Mobildeki sabit **Ara** çubuğuna sayfa sonunda yeterli boşluk bırak.
- [x] 360, 390 ve 1280 pikselde başlığın okunabildiğini, arama düğmesinin kaydırmadan erişilebilir olduğunu, yatay taşma bulunmadığını ve düğme ile menünün klavyeden kullanılabildiğini doğrula.

## Görev 2 — Hizmetler ve güven veren bilgiler

- [x] Kırık beyaz zeminde sırayla **Hizmetler**, **Hizmet bölgeleri**, **Yardım nasıl çağrılır?** ve **Sık sorulanlar** bölümlerini düzenle. Hakkımızda ve iletişim bilgilerini koru.
- [x] Oto Kurtarma, Yol Yardım ve Kaza Kurtarma kartlarını kısa, taranabilir açıklamalarla göster. Yardım talebinde konum ve araç bilgisi gibi paylaşılacak bilgileri açıkla. SSS’yi mevcut hizmetler ve doğrulanmış bilgilerle oluştur.
- [x] Mobil menüde bölüm bağlantılarına dokunarak hedeflerini kontrol et. Sabit arama çubuğunun son içerik ve iletişim bağlantılarını örtmediğini doğrula. 404 ekranını ve `/absproxy/5173/` altındaki önizlemeyi açarak ana sayfaya dönüşü kontrol et.
- [x] `npm run lint` ve `npm run build` çalıştır. Doğrulama sonuçlarını bu plana işle.

Yerel Chromium kontrolleri 360, 390, 768 ve 1280 pikselde geçti. Mobil menü klavyeyle açıldı ve bölüm seçildiğinde kapandı. Arama bağlantısı kaydırmadan erişilebildi, SSS açıldı ve geliştirme önizlemesinde 404 ekranından ana sayfaya dönüldü. Lint ve üretim derlemesi geçti. Hizmet alanı için mevcut Gaziantep ve çevresi bilgisi kullanıldı.

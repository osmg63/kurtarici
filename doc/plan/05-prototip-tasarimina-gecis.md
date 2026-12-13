# 05 — Prototip tasarımına geçiş

> **Durum** İki aşama da uygulandı ve doğrulandı.
>
> **Superpowers görevi** Onaydan sonra `superpowers:executing-plans` ile önce ana sayfayı, ardından alt sayfaları uygula. Başlangıç ve bitiş görünümlerini karşılaştır ve her aşamanın sonuçlarını bu dosyaya kaydet.
>
> **Ponytail görevi** Paylaşılan HTML’yi görsel referans olarak kullan. Mevcut React, CSS, yönlendirme ve JSON tabanlı statik derleme üzerinden ilerle. Tasarımın kullanılmayan varyantlarını ve prototip metinlerini taşıma.

**Amaç** Gümüş Oto Kurtarma sitesine gönderilen prototipteki koyu ve kehribar görsel dili, hizmet ağı diyagramını, bölge kartlarını ve teklif akışını kazandırmak. Sonra aynı dili hizmet, bölge ve rehber sayfalarına yaymak.

## Referansın analizi

| Referansta görünen | Projeye aktarım kararı |
| --- | --- |
| Koyu açılış, sarı telefon düğmesi, sağda dairesel hizmet ağı | Masaüstünde diyagramı ve hizmet seçimini göster. Mobilde prototipteki gibi diyagramı gizle, arama ve iletişim düğmelerini ilk ekranda tut. Hizmet kartları tüm genişliklerde erişilebilir olsun. |
| Hizmet göstergeleri, dört kart, ilçe bağlantıları, galeri ve çok kolonlu alt bilgi | Mevcut hizmet verileriyle başla. Sayıları veya kapsamı doğrulanmış içerikten üret. Depodaki çekici fotoğraflarını kullan. |
| WhatsApp’a açılan teklif formu | Prototipte verilen WhatsApp numarasıyla alınacak ve teslim konumunu, araç tipini ve hizmeti önceden dolduran bir sohbet bağlantısı üret. Gönderime kullanıcı WhatsApp’ta karar verir. |
| Hizmet, bölge, güzergâh ve yazı için ayrı görünümler | Prototipte görünen başlık düzenlerini ortak sayfa bileşenlerine taşı. Prototipin `#/` adresleri ve JavaScript ile üretilen örnek metinleri yerine gerçek sayfa yolları, JSON verisi ve hazır üretim HTML’si kullan. |

Referansta dört hizmet ve dokuz örnek bölge var. Proje Gaziantep hizmet bölgesini ve mevcut Nizip rehberini kullanıyor. Araç taşıma sayfası Gaziantep dışındaki güzergâhları iletişim sırasında teyit etmeye yönlendiriyor.

## Görev 1 — Ana sayfa

**Dosyalar** `src/Pages/App.jsx`, `src/Pages/App.css`, `src/Pages/services.js` ve mevcut `public/Pictures/` görselleri. Diyagram veya teklif formu ayrı bileşene alınırsa sadece ilgili JSX ve stilleri ayır.

- [x] Mevcut ana sayfayı 390 ve 1280 pikselde kaydet. Menü, `#services`, `#about`, `#contact`, Yol Rehberi ve `tel:+905432071130` bağlantılarının çalıştığını doğrula.
- [x] Prototipteki başlık, marka düzeni ve koyu açılışı uygula. Masaüstüne hizmet ağı diyagramını ekle. Düğümler klavyeyle seçilebilsin ve seçili hizmet anlaşılır olsun. Otomatik geçiş durdurulabilsin ve azaltılmış hareket tercihinde başlamasın. Mobilde diyagram gizlensin.
- [x] Açık zeminde hizmet kartları, hizmet bölgeleri, dört yardım adımı, fotoğraflı Hakkımızda bölümü, Yol Rehberi çağrısı ve alt bilgiyi düzenle. Mevcut bölüm bağlantıları çalışsın. Hazır alt sayfası bulunan kartlar gerçek rotaya gitsin, diğer kartlar çalışır bir bölüm bağlantısı veya iletişim seçeneği sunsun.
- [x] Prototipte verilen WhatsApp numarasıyla teklif formunu ekle. Alınacak ve teslim konumları zorunlu olsun. Mesajdaki Türkçe karakterler ve kullanıcı girdileri URL’ye doğru kodlansın. Tarayıcı doğrulamasında bağlantının hedefini kontrol et, gerçek mesaj gönderme.
- [x] 360, 390 ve 1280 pikselde hamburger menüyü, arama düğmesini, klavye kullanımını, yatay taşmayı ve sabit mobil çubuğun içeriği örtmediğini kontrol et. Önce ana sayfanın code-server önizlemesini tamamla.

## Görev 2 — Alt sayfalar

**Dosyalar** `src/main.jsx`, `src/Pages/RoadGuidePages.jsx`, `src/Pages/RoadGuidePages.css`, mevcut `src/data/yol-rehberleri.json` ve `scripts/build-road-guides.mjs`. Yeni hizmet veya bölge içeriğini React bileşenlerine gömmek yerine aynı türdeki sayfaların paylaştığı bir veri kaynağına koy.

- [x] Ana sayfanın ardından iç sayfalara aynı üst menü ve alt bilgi dilini taşı. Prototipteki sayfa başlığı, üst gezinme yolu ve eylem düğmelerini ortaklaştır. Hizmet sayfalarında koyu başlık, bölge listesi ve detaylarında açık kehribar başlık, güzergâh ve yazılarda tek kolonlu okuma düzeni kullan.
- [x] Hizmet detayları için `/hizmetler/:slug/`, bölge listesi için `/hizmet-bolgeleri/`, içeriği doğrulanmış bölge detayları için `/hizmet-bolgeleri/:slug/` ve işletme tanıtımı için `/hakkimizda/` yollarını kullan. Mevcut `/yol-rehberi/` ve `/yol-rehberi/gaziantep-nizip/` yollarını koru. Güzergâh rehberlerini mevcut `/yol-rehberi/:slug/` altında yayınla. İlk rehber olarak Nizip’in doğrulanmış içeriğini koru.
- [x] Yönetilebilir sayfaların başlık, meta açıklama, kanonik adres, içerik ve bağlantılarını aynı üretim akışından üret. Sitemap’e tamamlanmış ve HTML çıktısı olan adresleri ekle. İçi boş örnek blog, bölge veya hizmet detaylarını yayın listesine alma. Bilinmeyen adres mevcut 404 ekranına gitsin.
- [x] Geliştirmede `/absproxy/5173/`, üretimde `/` taban yolunda doğrudan açma, yenileme ve ana sayfaya dönüşü kontrol et. Liste ve detay sayfalarının ilk HTML yanıtında görünen içerik, özgün title, description ve canonical doğrula. `npm run lint` ve `npm run build` çalıştır ve sonuçları kaydet.

## Uygulama ve doğrulama

- Ana sayfada açılış, hizmet diyagramı, dört hizmet kartı, mobil menü, WhatsApp teklif formu ve alt bilgi tamamlandı. Önceki görünüm 390 ve 1280 pikselde kaydedildi. Yeni görünüm 360, 390 ve 1280 pikselde Chromium ile kontrol edildi.
- Hizmet listesi, dört hizmet detayı, bölge listesi, Gaziantep bölge sayfası, Hakkımızda, Yol Rehberi ve Nizip rehberi üretimde statik HTML olarak oluşturuluyor. On alt sayfanın JavaScript kapalıyken açılması ve yenilenmesi, geliştirme adresleri, özgün meta verileri, kanonik adresler, sitemap ve 404 ekranından dönüş doğrulandı.
- `npm run lint`, `npm run build` ve `git diff --check` geçti. Formun doğru WhatsApp numarasına Türkçe karakterleri koruyan bir mesaj hazırladığı doğrulandı. Mesaj gönderilmedi ve hattın aktifliği kontrol edilmedi.

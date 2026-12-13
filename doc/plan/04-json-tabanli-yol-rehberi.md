# 04 — JSON tabanlı Yol Rehberi uygulama planı

> **Durum** Uygulandı ve yerelde doğrulandı.
>
> **Superpowers görevi** Onaydan sonra `superpowers:executing-plans` ile veri, rota ve derleme kontrollerini sırayla uygula. Başlangıç durumunu ve doğrulama sonuçlarını bu dosyaya kaydet.
>
> **Ponytail görevi** Tek JSON kaynağı ve ortak rehber görünümü kullan. React Router, Vite ve mevcut tasarım bileşenleriyle çalış. Veri erişimi için ayrı API sunucusu veya yeni bağımlılık ekleme.

## Amaç ve kapsam

`/yol-rehberi/` sayfası yayıma hazır rehberleri listeler. `/yol-rehberi/gaziantep-nizip/` ilk rehber olarak mesafeyi, yol seçeneklerini, doğrulanmış sağlık noktalarını ve çekici çağırırken paylaşılacak bilgileri gösterir. JSON, mock API’nin veri kaynağıdır. Aynı veri hem geliştirme rotalarını hem üretim HTML’sini besler.

Yavuzeli, Oğuzeli ve Şanlıurfa sonraki rehber adaylarıdır. Bu görevde menü ve sitemap’e yalnızca içeriği tamamlanan sayfalar girer. 01, 02 ve 03 plan kayıtları korunur.

## Görev 1 — JSON verisi ve mock veri erişimi

- [x] `src/data/yol-rehberleri.json` içinde bir rehber dizisi oluştur. İlk girdinin `slug` değeri `gaziantep-nizip` olsun. Alanlar `slug`, `title`, `metaTitle`, `metaDescription`, `summary`, `distance`, `roads`, `healthStops`, `assistance`, `sources` ve `verifiedOn` olsun. Yol ve sağlık noktalarında ilgili kaynak bağlantısını sakla. Tarih alanına bilgilerin gerçekten kontrol edildiği günü yaz.
- [x] Nizip örneğinde yaklaşık **44–45 km**, **D400** ve **O-52/Nizip Kavşağı (K17)**, **Nizip İlçe Devlet Hastanesi** ve çekici çağırırken paylaşılacak konum, yön ve araç bilgilerini kullan. Yol çalışmaları için güncel KGM sayfasına bağlantı ver. Hastaneyi her konum için “en yakın” ilan etme. İşletmenin bu hatta hizmet verdiği doğrulanana kadar iletişim metni hizmet uygunluğunu sormaya yönlendirsin. [Mesafe](https://www.nizip.bel.tr/icerik/ulasim), [Yol bilgileri](https://www.turkiye.gov.tr/karayollari-calisma-yapilan-yol-sorgulama), [Hastane adresi](https://nizipdh.saglik.gov.tr/TR,421432/iletisim.html), [Acil servis saatleri](https://nizipdh.saglik.gov.tr/TR-594019/muayene-saatleri.html)
- [x] `src/data/yol-rehberleri.js` içinde `listGuides()` ve `getGuide(slug)` işlevlerini JSON üzerinden sun. React Router yükleyicileri bu işlevleri kullansın. Bilinmeyen slug mevcut 404 ekranına gitsin. Mock katmanı yerel veriyle çalışır ve gecikme simülasyonu eklemez.

## Görev 2 — Liste, detay ve bağlantılar

- [x] `src/Pages/RoadGuidePages.jsx` içinde liste ve detay görünümlerini oluştur. Rehber listesi başlık, mesafe ve detay bağlantısını JSON’dan alır. Detay görünümü aynı kayıttan mesafe, yollar, sağlık noktaları ve yardım bölümlerini sırayla gösterir.
- [x] `src/main.jsx` içinde `/yol-rehberi/` ve `/yol-rehberi/:slug/` rotalarını ekle. `src/Pages/App.jsx` içindeki Hizmet Bölgeleri bölümünden listeye bağlantı ver. Rehber bağlantıları geliştirmede `/absproxy/5173/` önekini, üretimde `/` kökünü kullansın. Mevcut antrasit, kehribar ve kırık beyaz tasarım dilini kullan.
- [x] Liste ve Nizip rehberini mobilde ve masaüstünde kontrol et. Bir bağlantının doğrudan açılması, sayfanın yenilenmesi, bilinmeyen slug ve ana sayfaya dönüş senaryolarını doğrula.

## Görev 3 — Statik HTML ve SEO doğrulaması

- [x] `npm run build` sırasında derleme sonrası bir adımla `dist/yol-rehberi/index.html` ve `dist/yol-rehberi/gaziantep-nizip/index.html` üret. Derleme adımı ortak React görünümlerini ve aynı JSON kaynağını kullansın. Her belgedeki içerik, özgün `<title>`, meta description ve canonical ilk HTML yanıtında yer alsın. Üretim dosyalarının adresleri `/` taban yolunu kullansın.
- [x] Mevcut sitemap’e üretilen liste ve Nizip adreslerini ekle. Sitemap ve canonical için aynı üretim alan adını kullan. Canlı yayından önce bu alan adının HTTPS üzerinden erişilebilir olduğunu doğrula.
- [x] JavaScript kapalıyken üretim HTML’sinde rehberin başlığının, mesafesinin ve kaynaklarının okunabildiğini doğrula. JavaScript açıkken her iki URL’yi doğrudan aç ve yenile. Üretim çıktısında her canonical’ın kendi sayfasını gösterdiğini, sitemap’in yalnızca tamamlanan sayfaları içerdiğini ve 404 çıktısının mevcut olduğunu kontrol et.
- [x] `npm run lint` ve `npm run build` çalıştır. Yeni bir rehber eklemek için gerekli içerik değişikliğinin JSON’da tek kayıt olduğunu doğrula.

## Sonuç

Lint ve üretim derlemesi geçti. Chromium’da geliştirme ve üretim bağlantıları, 390 ve 1280 pikselde doğrudan açma ve yenileme, bilinmeyen slug ve JavaScript kapalı üretim sayfası kontrol edildi. Üretim sitemap’i derlemede JSON kayıtlarından güncelleniyor. Mevcut kanonik alan adı DNS’te çözülemedi. Canlı yayın yapılmadı.

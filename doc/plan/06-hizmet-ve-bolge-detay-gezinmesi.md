# 06 — Hizmet ve bölge sayfalarında doğrudan gezinme

> **Superpowers** Plan incelendikten sonra `superpowers:executing-plans` ile aşağıdaki adımları uygula.
>
> **Ponytail** Mevcut React Router, veri kaynakları ve statik HTML derlemesini kullan. Hizmet ve bölge detayları için tek bir ortak yan menü yeterli.
>
> **Durum** Uygulandı. Geliştirme ve yerel üretim önizlemesinde doğrulandı.

**Amaç** Menüden doğrudan bir hizmete veya bölge rehberine gitmek ve aynı gruptaki diğer sayfaları sol yan menüden açmak.

**Kullanıcı arayüzü** Menüde ve ana sayfa çağrısında birleşik alanın adı **Hizmet Bölgeleri** olacak. Bu alan güzergâh rehberlerini içerir. İlk açılan sayfa **Gaziantep–Nizip Yol Rehberi** olacak. Mevcut rehber detay adresleri `/yol-rehberi/:slug/` biçiminde kalacak. Bu plan, kullanıcının 06 için tarif ettiği gezinmeyi ve mevcut adresleri esas alır.

| Giriş | Doğrudan açılan sayfa |
| --- | --- |
| Üst menü ve mobil menüde **Hizmetler** | `/hizmetler/oto-kurtarma/` · Ana sayfadaki en soldaki hizmet |
| Üst menü ve mobil menüde **Hizmet Bölgeleri** | `/yol-rehberi/gaziantep-nizip/` |
| Ana sayfadaki bir hizmet kartı | Kartın kendi hizmet detayı |
| Yan menüdeki bir hizmet veya rehber | Seçilen başlığın kendi detay adresi |
| Önceden paylaşılmış `/hizmetler/` | `/hizmetler/oto-kurtarma/` |
| Önceden paylaşılmış `/yol-rehberi/`, `/hizmet-bolgeleri/` ve `/hizmet-bolgeleri/gaziantep/` | `/yol-rehberi/gaziantep-nizip/` |

## 1. Varsayılan sayfalar ve ana sayfa bağlantıları

**Dosyalar** `src/data/site.js`, `src/data/yol-rehberleri.js`, `src/Pages/App.jsx`, `src/Pages/SiteChrome.jsx`, `src/Pages/InteriorPages.jsx`.

- [x] Hizmet varsayılanını ana sayfa kart sırasındaki ilk hizmetten üret. Rehber varsayılanını mevcut JSON içindeki `gaziantep-nizip` kaydına bağla. Yeni rehber eklemek varsayılanı değiştirmesin.
- [x] Masaüstü ve hamburger menüyü, alt bilgi bağlantılarını, sayfa yolu bağlantılarını ve Hakkımızda sayfasındaki hizmet bağlantısını doğrudan detay adreslerine bağla. Ana sayfanın hizmet kartları kendi detaylarını açsın.
- [x] Ana sayfadaki Hizmet bölgeleri ve Yol Rehberi bloklarını **Hizmet Bölgeleri** adlı tek bölümde birleştir. Gaziantep ve çevresi için geçerli kapsam bilgisini burada değerlendir. `#bolgeler` bağlantısı birleşik bölüme ulaşsın.
- [x] Menüdeki iki bağlantıya tıklandığında ilk HTTP isteğinin doğru detay adresine gittiğini ve ana sayfadaki kartların kendi detaylarını açtığını doğrula.

## 2. Sol yan menü

**Dosyalar** `src/Pages/InteriorPages.jsx`, `src/Pages/RoadGuidePages.jsx`, `src/Pages/RoadGuidePages.css`.

- [x] Detaylarda başlıkların altında iki kolon kullan. Sol kolonda başlıkları alt alta göster. Masaüstünde sol menü kaydırırken görünür kalsın ve uzun listeler kendi içinde kaydırılabilsin. Mobilde liste içeriğin üstünde normal akışta görünsün.
- [x] Hizmetleri mevcut kart sırasıyla, rehberleri mevcut JSON sırasıyla listele. Açık sayfanın bağlantısını görünür biçimde vurgula ve `aria-current="page"` kullan. Tek kayıt varken Gaziantep–Nizip seçili olarak görünsün. JSON’a yeni bir rehber eklendiğinde aynı listeye otomatik girsin.
- [x] Hizmet detayındaki tekrar eden **Diğer hizmetler** kartlarını kaldır. Yan menü bağlantılarını normal `href` ile üret ve code-server taban yolunu koru.
- [x] 1280 pikselde menünün kaydırırken konumunu koruduğunu, 390 pikselde listenin ve içeriğin taşmadığını doğrula. Geçici ikinci rehber verisiyle iki bağlantının görünmesini ve seçili durumun detay değiştikçe güncellenmesini kontrol et.

## 3. Ara sayfaları kaldır ve eski adresleri yönlendir

**Dosyalar** `src/main.jsx`, `src/Pages/RoadGuideRoutes.jsx`, `src/data/site-pages.js`, `scripts/build-road-guides.mjs`.

- [x] Hizmet listesi, rehber listesi, hizmet bölgeleri listesi ve ayrı Gaziantep bölge sayfasının içerik şablonlarını kaldır. Eski yollar için tablodaki hedeflere tek adımda yönlendirme kullan. Geliştirmede React Router, GitHub Pages üretiminde anında yönlenen statik HTML ve bir takip bağlantısı kullan. Site içindeki menüler doğrudan detaylara bağlansın.
- [x] Üretim sitemap’ine içerik sunan sayfaları ekle. Yönlendirme adreslerini sitemap dışında tut. Mevcut hizmet ve rehber detaylarının sayfa başlığını, meta açıklamasını, canonical adresini ve ilk HTML yanıtındaki içeriği koru.
- [x] `npm run lint` ve `npm run build` çalıştır. Code-server `/absproxy/5173/` tabanı ve üretim `/` tabanında eski adreslerden tek adımlı geçişi, detayların doğrudan açılmasını ve bilinmeyen detay adreslerinin 404 davranışını kontrol et. Üretim detayında JavaScript kapalıyken de yan menü bağlantıları çalışsın.

## Sonuç

- Chromium’da 390 ve 1280 pikselde menülerin doğrudan hedefe gittiği ve açık sayfanın yan menüde vurgulandığı doğrulandı. Masaüstünde yan menü kaydırırken görünür kaldı. Geçici ikinci rehberle otomatik listeleme ve Nizip’in varsayılan kalması doğrulandı.
- Geliştirme ve üretim önizlemesinde dört eski adres doğru detaya geçti. GitHub Pages çıktısı bu geçişler için anında HTML yönlendirmesi üretiyor. JavaScript kapalıyken de yan menü bağlantıları çalıştı.
- `npm run lint`, `npm run build` ve `git diff --check` geçti. Üretim site haritası ana sayfayı ve altı içerik sayfasını içeriyor.

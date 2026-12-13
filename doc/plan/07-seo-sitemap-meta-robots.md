# 07 — SEO, site haritası ve tarama ayarları

> **Superpowers** Plan onaylandığında `superpowers:executing-plans` ile adımları sırayla uygula ve doğrulama sonuçlarını kaydet.
>
> **Ponytail** React, Vite ve mevcut statik HTML üretimini kullan. Site haritasını aynı derlemede üretilen içerik sayfalarından oluştur. Üretimdeki başlık ve açıklamaları doğrudan HTML’de doğrula.
>
> **Durum** Uygulandı ve yerel üretim çıktısında doğrulandı.

**Amaç** Her içerik sayfasına anlamlı ve benzersiz bir `<title>` ve `meta description` vermek. Site haritasını kanonik adreslerle, `robots.txt` dosyasını da üretim site haritasıyla uyumlu tutmak.

**Başlangıç durumu** Üretim çıktısındaki yedi içerik sayfasının başlığı ve açıklaması var. Dört hizmet detayının açıklamaları kısa. Hakkımızda başlığında marka adı iki kez geçiyor. Kaynaktaki site haritası ana sayfayı içeriyor, derleme kalan sayfaları ekliyor. Mevcut `robots.txt` üretim alan adındaki site haritasını gösteriyor.

## 1. Sayfa başlıkları ve açıklamalar

**Dosyalar** `index.html`, `src/Pages/services.js`, `src/data/site-pages.js`, `src/data/site.js`, `src/data/yol-rehberleri.json`, `scripts/build-road-guides.mjs`.

- [x] Dört hizmet için görünür kart metninden ayrı `metaTitle` ve `metaDescription` değerleri tanımla. Üretim HTML’si bu değerleri kullansın. Başlıkta hizmeti ve Gaziantep’i belirt. Açıklamada sayfanın kapsadığı hizmeti ve ziyaretçinin hangi durumda arayabileceğini yaz.
- [x] Hakkımızda başlığını **Hakkımızda | Gümüş Oto Kurtarma** olarak düzenle. Ana sayfa, Hakkımızda ve Gaziantep–Nizip açıklamalarını güncel sayfa içerikleriyle karşılaştır. Gerekli düzeltmelerde mevcut hizmet kapsamını ve ziyaretçinin sayfada bulacağı bilgiyi esas al.
- [x] Üretim HTML’sinde bugünkü yedi içerik adresinin her biri için tek, dolu ve benzersiz bir `<title>` ile `meta name="description"` olduğunu doğrula. Aynı sayfanın HTML’sinde kanonik adres ve mevcut içerik de bulunmalı.

## 2. Otomatik site haritası

**Dosyalar** `scripts/build-road-guides.mjs`, `public/sitemap.xml`.

- [x] `dist/sitemap.xml` dosyasını her çalıştırmada ana sayfanın kanonik adresi ve derlemenin içerik sayfaları üzerinden baştan üret. Mevcut statik başlangıç dosyası gereksiz kalırsa kaldır. Yeni rehber veya hizmet aynı üretim akışına girdiğinde site haritasına otomatik eklensin.
- [x] Bugünkü çıktıda ana sayfa, dört hizmet detayı, Hakkımızda ve Gaziantep–Nizip olmak üzere yedi benzersiz URL bekle. Dört eski yönlendirme adresi ve 404 ekranı kapsam dışında kalsın. Listelenen her URL’nin HTML’sindeki `canonical`, site haritasındaki URL ile birebir eşleşsin.
- [x] `npm run build` sonrasında statik üretim komutunu bir kez daha çalıştır. İkinci çalıştırmanın site haritasına yinelenen URL eklemediğini kontrol et.

## 3. robots.txt ve son kontrol

**Dosyalar** `public/robots.txt`, `404.html` ve üretim çıktısı.

- [x] `dist/robots.txt` dosyasında site haritası adresinin `https://www.kurtaricigaziantep.com/sitemap.xml` olduğunu ve içerik yollarını engelleyen bir kural bulunmadığını doğrula. Mevcut dosya bu koşulları karşılıyorsa düzenleme yapma. Site haritası ve kanonik adreslerdeki alan adını da aynı kontrolle karşılaştır.
- [x] 404 ekranındaki `noindex` etiketini ve dört eski adresin yönlendirme hedefini doğrula. Code-server taban yolunu geliştirme önizlemesinde kontrol et. Üretim site haritasında ve kanonik adreslerde `/absproxy/5173/` yer almasın.
- [x] `npm run lint` ve `npm run build` çalıştır. Üretim önizlemesinde `/robots.txt`, `/sitemap.xml` ve yedi içerik URL’sini aç. Başlık, açıklama ve kanonik adresleri her sayfanın ilk HTML yanıtından kontrol et.

## Sonuç

- Dört hizmetin SEO başlığı ve açıklaması güncellendi. Ana sayfanın meta metni ve Hakkımızda başlığı düzenlendi. Gaziantep–Nizip ve Hakkımızda açıklamaları sayfa içeriğiyle uyumluydu.
- Statik üretim komutunun ikinci çalıştırması eski akışta 13 kayıt üretiyordu. Yeni akışta iki çalıştırmanın çıktısı aynı kaldı ve yedi benzersiz URL içerdi. Yerel üretim sunucusunun ilk HTML yanıtlarında yedi benzersiz başlık ve açıklama, yedi kanonik adres, dört yönlendirme ve 404 sayfasındaki `noindex` doğrulandı.
- Mevcut `robots.txt` üretim site haritasını gösteriyor ve içerik yollarını engelleyen kural içermiyor. Ana sayfanın meta etiketleri ilk HTML yanıtında, gövde içeriği React tarafından oluşturuluyor. Altı içerik sayfası gövdesiyle birlikte statik HTML olarak üretiliyor.
- `npm run lint`, `npm run build` ve `git diff --check` geçti. Code-server taban yolunda mobil ve masaüstü gezinmesi doğrulandı.

# İlk düzeltmelerin uygulama planı

**Durum** Uygulandı ve yerelde doğrulandı.

**Amaç** Lint denetimini tekrar çalışır hale getirmek ve site haritası, 404 ekranı, ana görsel için doğru yayın çıktısını üretmek.

**Yaklaşım** React, Vite ve Bootstrap ile mevcut yapıyı kullan. GitHub Pages için Vite'ın ikinci HTML girişini mevcut React Router'a bağla. [İlk inceleme bulguları](../problem/ilk-inceleme.md)

## Uygulama ve doğrulama

- [x] `src/Pages/App.jsx` ve `src/Pages/NotFoundPage.jsx` dosyalarındaki kullanılmayan importları kaldır. `Feature` kartlarını hizmet kartlarında olduğu gibi yerel bir liste üzerinden üret. Kesme işaretinin JSX gösterimini düzelt. `npm run lint` sıfır hata ile tamamlanmalı.
- [x] `public/sitemap.xml` içine `index.html` içindeki kanonik ana sayfa adresini ekle. Yayın çıktısındaki XML dosyası ayrıştırılabilmeli ve listelenen tek adres kanonik adresle eşleşmeli.
- [x] `404.html` dosyasını `vite.config.js` içinde ikinci derleme girişi olarak ekle. `src/Pages/NotFoundPage.jsx` dosyasında Bootstrap sınıflarını kullan. Ana sayfaya dönüşte normal bir HTML bağlantısı ile etkin taban yolunu yeniden yükle. Derleme sonunda `dist/404.html` oluşmalı ve kökten yüklenen JS ve CSS bağlantıları geçerli olmalı.
- [x] `src/Pages/App.css` içinde ana görseli `/Pictures/foto3.jpg` yoluyla kullan. Derleme sonrası CSS bu yola başvurmalı ve çıktı dizininde görselin tek kopyası bulunmalı.
- [x] Son durumda `npm run lint`, `npm run build` ve çıktı kontrollerini yeniden çalıştır.

Chromium’da 390 ve 1280 piksel genişliklerinde özel 404 ekranı, ana sayfaya dönüş ve ana görsel kontrol edildi. Geliştirme ortamında 404 bağlantısı `/absproxy/5173/` altındaki ana sayfaya döndü. Sitemap kaynakta kayıtlı kanonik adresi kullanıyor. Bu adres önceki DNS incelemesinde `NXDOMAIN` döndürmüştü.

# Proje rehberi

Bu depo, Gaziantep'teki oto kurtarma ve yol yardım hizmetlerini tanıtan Türkçe bir React 18 ve Vite 5 sitesidir.

## Geliştirme komutları

| Komut | İşlev |
| --- | --- |
| `npm ci` | Bağımlılıkları `package-lock.json` üzerinden kurar. |
| `npm run dev` | Vite geliştirme sunucusunu başlatır. |
| `npm run lint` | JavaScript ve JSX dosyalarını ESLint ile denetler. |
| `npm run build` | Üretim çıktısını `dist/` dizinine yazar. |
| `npm run preview` | Üretim çıktısını yerelde önizler. |
| `npm run deploy` | Önce derleme yapar, ardından `dist/` dizinini GitHub Pages'e yayımlar. |

## Proje yapısı

- `src/main.jsx` uygulamanın giriş noktasıdır. React Router ile `/` ana sayfasını ve eşleşmeyen adresler için `src/Pages/NotFoundPage.jsx` bileşenini yükler.
- `src/Pages/App.jsx` ana sayfayı ve gezinme menüsünü içerir. Sayfa React Bootstrap kullanır ve stilleri `src/Pages/App.css` dosyasından alır.
- `src/Pages/services.js` ana sayfadaki hizmet kartlarının içeriğini tutar.
- `public/Pictures/` site görsellerini içerir. `index.html` sayfa meta etiketlerini ve kanonik adresi, `public/robots.txt` ve `public/sitemap.xml` ise tarama ayarlarını ve site haritasını içerir.
- `vite.config.js` özel alan adı için `base: '/'` kullanır.

## Değişiklikleri doğrulama

- Uygulama kodunu değiştirdikten sonra `npm run lint` ve `npm run build` komutlarını çalıştır.
- Arayüz değişikliklerinde ilgili bölümleri mobil ve masaüstü genişliklerinde kontrol et. Gezinme veya iletişim değişikliklerinde ilgili bölüm bağlantılarını ve `tel:` bağlantılarını da kontrol et.
- Alan adı veya herkese açık adresler değiştiğinde Vite ayarını, kanonik adresi, `robots.txt` ve `sitemap.xml` dosyalarını birlikte kontrol et.

# İlk incelemede tespit edilen problemler

İnceleme tarihi 6 Aralık 2026. İlk `npm run build` tamamlandı. Aşağıdaki bulgular kaynak dosyalar, lint çıktısı ve `dist/` içeriği üzerinden doğrulandı.

| No | Öncelik | Bulgu | Kanıt ve etkisi |
| --- | --- | --- | --- |
| 1 | Yüksek | Lint yedi hata ile duruyor. | `App.jsx` ve `NotFoundPage.jsx` dosyalarında kullanılmayan importlar var. `App.jsx` içinde ayrıca `Feature` özelliklerinin doğrulaması eksik ve JSX metninde kaçış gerektiren kesme işareti var. `npm run lint` başarısız oluyor. |
| 2 | Yüksek | Site haritası boş. | `public/robots.txt`, `sitemap.xml` adresini ilan ediyor. `public/sitemap.xml` sıfır bayt ve XML ayrıştırıcısı dosyayı reddediyor. |
| 3 | Orta | Özel 404 ekranı yayın çıktısında bulunmuyor. | React Router'ın `*` rotası, uygulama yüklendiğinde çalışıyor. İlk derlemede `dist/404.html` üretilmedi. Ayrıca `NotFoundPage.jsx` projede tanımlanmayan Tailwind sınıfları kullanıyor. [GitHub Pages özel 404 belgesi](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site) |
| 4 | Orta | Ana görsel yayın çıktısında iki kopya. | `App.css` içindeki `/public/Pictures/foto3.jpg` başvurusu yüzünden Vite, `dist/Pictures/foto3.jpg` dosyasına ek olarak `dist/assets/` içine aynı 546.178 baytlık görseli yazıyor. |

Uygulama adımları ve doğrulamalar [ilk düzeltme planında](../plan/01-ilk-duzeltmeler.md) yer alıyor.

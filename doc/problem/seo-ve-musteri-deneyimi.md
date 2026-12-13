# SEO ve müşteri deneyimi problemleri

## Yardım talebi ve hizmet bilgileri

| Problem | Ziyaretçiye etkisi ve değerlendirilecek ekleme |
| --- | --- |
| WhatsApp üzerinden yardım isteme ve konum paylaşma seçeneği yok. | Mobildeki **Hemen Ara** düğmesine ek olarak, işletme WhatsApp’tan talep alıyorsa konum, araç tipi, arıza durumu ve varsa varış adresini isteyen hazır bir mesaj kullanılabilir. |
| Hizmet bölgeleri tek yerde listelenmiyor. | Ziyaretçi bulunduğu ilçenin veya güzergâhın kapsama girip girmediğini hızlıca göremiyor. Gerçek hizmet bölgeleri ve varsa şehir dışı taşıma kapsamı ayrı bir bölümde gösterilebilir. |
| Hizmet açıklamaları ana sayfadaki kısa kartlarla sınırlı. | Oto Kurtarma, Yol Yardım ve Kaza Kurtarma için araç kapsamı, hizmet süreci ve ücretin nasıl belirlendiği açıklanabilir. Her hizmet için yeterli özgün içerik olduğunda ayrı sayfa değerlendirilebilir. |
| Ücret ve yardım süreci hakkında sık sorulan sorular bölümü yok. | Ücretin nasıl hesaplandığı, aracın istenen servise götürülüp götürülemeyeceği ve talep açarken hangi bilgilerin gerektiği açıklanabilir. |
| Filo, ekipman ve müşteri yorumları için ayrı bir bölüm yok. | Mevcut fotoğrafın yanında filoyu ve ekipmanı gösteren güncel fotoğraflar sergilenebilir. İşletmenin Google yorum sayfasına bağlantı verilebilir. |

## SEO ve sosyal paylaşım

| Problem | Kanıt ve etkisi |
| --- | --- |
| Site haritası boş. | `public/robots.txt` site haritası adresini doğru biçimde ilan ediyor. `public/sitemap.xml` sıfır bayt. Mevcut rotalar arasında site haritasına girecek tek URL `https://www.kurtaricigaziantep.com/`. Menü bağlantıları aynı sayfanın bölümlerine gidiyor. |
| Sosyal paylaşım görseli eksik. | `index.html` içinde `twitter:card` değeri `summary_large_image`. `twitter:image` ve `og:image` tanımlanmadığı için paylaşım kartına özel bir görsel adresi verilmiyor. |
| Arama sonucu başlığı işletme adını içermiyor. | Ana sayfanın başlığı şehri ve hizmeti açıklıyor. Sayfada kullanılan Gümüş Oto Kurtarma adı başlıkta yer almıyor. Ana meta açıklaması mevcut. Sosyal açıklamalardaki ilçe adları hizmet kapsamıyla karşılaştırılmalı. |
| HTML’de gizli anahtar kelime listesi bulunuyor. | `index.html` içinde `display: none` ile gizlenen bir terim listesi ve ayrı bir `meta keywords` etiketi bulunuyor. Bölge ve hizmet bilgileri ziyaretçinin okuyabildiği içerikte anlatılabilir. |
| İşletme bilgileri yapılandırılmış veri olarak işaretlenmemiş. | Kaynakta `LocalBusiness` işaretlemesi yok. İşletme adı, telefon ve çalışma saatleri sayfada metin olarak bulunuyor. |

Mevcut teknik bulgular [ilk inceleme kaydında](ilk-inceleme.md) yer alıyor.

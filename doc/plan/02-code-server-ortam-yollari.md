# Code-server geliştirme ve üretim yolları için uygulama planı

> **Durum** Kullanıcının onayıyla uygulandı. Geliştirme ve üretim için HTTP ve rota kontrolleri yapıldı. Tarayıcıda görsel kontrol bekliyor.
>
> **Superpowers görevi** Onaydan sonra `superpowers:executing-plans` ile adımları sırayla uygula. İlk ve son kontrollerin sonuçlarını kaydet.
>
> **Ponytail görevi** Vite ve React Router’ın mevcut ayarlarını kullanarak gerekli en küçük değişikliği yap. Nginx, code-server yapılandırması ve bağımlılıklar bu görevin kapsamı dışında.

## Amaç

Geliştirme ortamı code-server üzerinden `/absproxy/5173/` altında açılsın. Üretim derlemesi mevcut `/` yolu üzerinden çalışsın.

| Ortam | Oluşturulacak dosya | İçerik | Beklenen yol |
| --- | --- | --- | --- |
| Geliştirme | `.env.development` | `VITE_BASE_PATH=/absproxy/5173/` | `https://dev.kurtaricigaziantep.com.tr/absproxy/5173/` |
| Üretim | `.env.production` | `VITE_BASE_PATH=/` | Alan adının kökü `/` |

## Uygulama görevi

- [x] Başlangıç durumunu doğrula. Geliştirme HTML’sinde giriş modülünün `<base href="/">` nedeniyle `/src/main.jsx` adresine çözüldüğünü ve React Router’ın `/absproxy/5173/` adresini `*` rotasına gönderdiğini gözle. Mevcut lint sonucunu kaydet.
- [x] Tablodaki iki ortam dosyasını oluştur. `vite.config.js` içinde `defineConfig(({ mode }) => ...)` ve Vite’ın `loadEnv` işleviyle `VITE_BASE_PATH` değerini oku ve `base` ayarına bağla. Varsayılan taban yolunu `/` olarak tut.
- [x] `index.html` içindeki sabit `<base href="/">` etiketini kaldır. Giriş modülünü `src="/src/main.jsx"` olarak tanımla. Vite, giriş modülünün adresini etkin taban yoluyla oluşturabilsin.
- [x] `src/main.jsx` içinde `createBrowserRouter` seçeneklerine `basename: import.meta.env.BASE_URL` ekle. Ana sayfanın `/` ve bilinmeyen adreslerin `*` rota tanımını kullanmaya devam et.

## Kabul kontrolleri

- [x] Yerel HTTP testinde `/absproxy/5173/` altındaki ana sayfa HTML’sini, Vite istemcisini, giriş modülünü ve iki görseli doğrula. 5173 portundaki mevcut süreç de güncel önizleme HTML’sini döndürdü.
- [x] React Router’ın önizleme kökünü `/` rotasına, `/absproxy/5173/bilinmeyen-bir-adres` adresini `*` rotasına eşlediğini doğrula.
- [x] `npm run build` çalıştır. Yerel üretim önizlemesinde HTML, JS, CSS ve iki görselin `/` taban yolundan döndüğünü doğrula.
- [x] `npm run lint` sonucunu başlangıçla karşılaştır. Sonuç `App.jsx` ve `NotFoundPage.jsx` dosyalarındaki mevcut yedi hatayla eşleşiyor.
- [ ] Oturum açılmış code-server tarayıcısında bölüm bağlantılarını, sayfayı yenilemeyi, 404 ekranından geri dönüşü ve konsolu görsel olarak kontrol et.

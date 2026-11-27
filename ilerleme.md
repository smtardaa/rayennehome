# Rayenne Home — İlerleme

_Son güncelleme: 27.11.2026_

Tek sayfalık, statik (HTML + CSS + JS) tanıtım sitesi: perde, döşemelik kumaş, halı ve duvar kağıdı.
Build adımı, framework veya npm bağımlılığı yoktur. Orijinal dosyaların yedeği: `../Rayenne Home yedek 20261127/`.

## Çalıştırma

```powershell
python -m http.server 5173
```

Ardından tarayıcıda `http://localhost:5173` adresini açın. `index.html` dosyasını doğrudan açmak da çalışır.

## Tamamlananlar

### Hatalar
- Slider: 4 slayt / 3 nokta uyuşmazlığı, iki tane `active` slayt, kopya slayt hilesi ve durdurulamayan `setInterval` giderildi. Slider yeniden yazıldı: geçiş efekti, önceki/sonraki, noktalar, durdur/başlat, ok tuşları, kaydırma (swipe), fare/odak gelince durma, sekme gizliyken durma.
- Menüdeki ve butonlardaki tüm `href="#"` / `href=""` bağlantılar çalışan bölüm bağlantılarına çevrildi.
- Mobil menü: `div` yerine erişilebilir `button` (aria-expanded), Esc ve dışarı tıklayınca kapanma, bağlantıya tıklayınca kapanma, arka plan karartma.
- Font Awesome iki farklı sürümle iki kez yükleniyordu (biri `body` içinde) → kaldırıldı, yerine satır içi SVG simgeler kondu.
- Rakip sitelerden sıcak bağlantıyla (hotlink) çekilen, lisansı belirsiz slider görselleri kaldırıldı.
- `lang="en"` → `lang="tr"`; `<img ... src="..."alt="">` yazım hatası ve boş alt metinler giderildi.
- Mobilde harita alanının yatay taşmaya yol açması giderildi (doğrulamada bulundu).
- Kullanılmayan `.overlay`, `.title`, `.contact-info`, `.contact-map` CSS kuralları ve tekrar eden bloklar temizlendi.

### Tasarım / UX
- Tek tasarım sistemi: CSS değişkenleriyle renk, tipografi, boşluk ve köşe yarıçapı (koyu zemin + pirinç vurgu; eski rastgele pembe buton kaldırıldı).
- Yeni header (yarı saydam, kaydırınca netleşen, aktif bölüm vurgulu), tutarlı buton / kart / form bileşenleri, hover-focus-aktif-devre dışı durumları.
- Bölümler: Hero slider → Ürünlerimiz (4 grup) → Perde Modellerimiz (6 model) → Nasıl ilerliyoruz (4 adım) → Hakkımızda → İletişim (bilgiler + form + harita) → Footer.
- Her "Bilgi al" butonu formdaki ürün seçimini otomatik doldurur ve ad alanına odaklanır.
- Bilgi talep formu: alan bazlı doğrulama ve anlaşılır Türkçe hata mesajları, karakter sayacı. Form verileri sunucuya gönderilmez; mesaj WhatsApp için hazırlanır.
  - **WhatsApp numarası örnek olduğu sürece form mesajı göndermez**; kullanıcıya bunu açıkça söyler ve hazırlanan metni kopyalama imkânı verir.
- Hafif görünürlük animasyonları; `prefers-reduced-motion` açıkken tüm animasyonlar ve otomatik geçiş kapalıdır.

### İçerik ve görseller
- Yer tutucu "Başlık 1", "Ürün 1…9", "Örnek" görselleri yerine gerçek ürün grupları (logodaki: Perde, Döşemelik Kumaş, Halı, Duvar Kağıdı) ve perde modelleri için açıklamalar yazıldı.
- Kullanıcının mevcut Hakkımızda ve footer metinleri korundu.
- 14 adet CC0 fotoğraf (StockSnap) yerel olarak eklendi, 960/560 px WebP'ye optimize edildi (toplam ~0,9 MB, `srcset` ile). Kaynak listesi: `assets/images/KAYNAKLAR.md`.
- Kullanılmayan `Örnek.png` ve `Örnek (1).png` yer tutucuları silindi (yedekte duruyor).

### Erişilebilirlik, SEO, performans
- Semantik yapı (header/nav/main/section/footer), tek `h1`, mantıklı başlık hiyerarşisi, "İçeriğe geç" bağlantısı, görünür odak çizgileri, en az 44 px dokunma alanları.
- Form etiketleri, `aria-invalid` / `aria-describedby` hata bağlantıları, canlı durum bölgesi.
- Tüm görsellere anlamlı Türkçe alt metin; `width/height` + `aspect-ratio` ile düzen kayması önlendi; ilk slayt görseli öncelikli yükleniyor, diğerleri `lazy`.
- Başlık, meta açıklama, Open Graph etiketleri, favicon, `robots.txt`.
- Google Fonts isteği sadeleştirildi (yalnızca kullanılan ağırlıklar).

## İşletmenin sağlaması gerekenler

Tüm iletişim bilgileri **tek dosyadan** düzenlenir: `assets/js/site-config.js`.
Doğrulanmamış alanların yanında sitede "Örnek" etiketi görünür; gerçek bilgiyi girip alanı `ornek` listesinden silin.

| Bilgi | Mevcut değer | Durum |
|---|---|---|
| Telefon | +90 555 555 55 55 | Örnek numara — gerçeği gerekli |
| WhatsApp | +90 555 555 55 55 | Örnek — girilene kadar form mesaj göndermez |
| E-posta | info@rayenna.com | Doğrulanmadı ("Rayenne" ↔ "rayenna" yazımı farklı) |
| Instagram | @rayenna | Doğrulanmadı |
| Adres | Ankara, Türkiye | Mevcut bilgi korundu; tam adres ve harita sorgusu girilmeli |
| Çalışma saatleri | Hafta içi 09:00 - 18:00 | Mevcut bilgi korundu |

Ayrıca:
- **Gerçek ürün fotoğrafları**: şu an CC0 stok fotoğraflar kullanılıyor; mağazanın kendi ürün/uygulama fotoğrafları eklenirse daha güvenilir olur (aynı dosya adlarıyla değiştirilebilir).
- **Alan adı**: bilinmediği için `canonical`, `og:url`, `og:image` ve `sitemap.xml` eklenmedi. Alan adı belli olunca eklenmeli.
- **Hizmet kapsamı**: ölçü alma, montaj, teslimat bölgesi gibi bilgiler mevcut dosyalarda yoktu, bu yüzden siteye iddia olarak yazılmadı. Sunuluyorsa eklenebilir.
- **KVKK**: form şu an veri saklamıyor. İleride sunucuya kayıt yapan bir form eklenirse aydınlatma metni gerekir.
- "Hakkımızda" metni genel ifadeler içeriyor; kuruluş yılı, ekip gibi gerçek bilgilerle zenginleştirilebilir.

## Doğrulama (27.11.2026)

Araçlar: yerel `python -m http.server` + uygulama içi tarayıcı.
Projede build, lint veya test altyapısı yok; `node --check` ile JS sözdizimi kontrol edildi (geçti).

- [x] Masaüstü 1024 ve 1440 px, tablet 768 px, mobil 375 px: yatay taşma yok (`scrollWidth == clientWidth`).
- [x] Konsol hatası yok; tüm yerel istekler 200/304; bozuk görsel yok; alt metni eksik görsel yok; tek `h1`.
- [x] Mobil menü: açılma/kapanma, bağlantıya tıklayınca kapanıp ilgili bölüme kayma, aria-expanded.
- [x] Slider: sonraki butonu, ok tuşu, nokta durumu ve `inert` gizli slaytlar.
- [x] "Bilgi al" → ürün seçimi doluyor, ad alanına odaklanıyor.
- [x] Form: boş gönderim, hatalı telefon ve e-posta mesajları; geçerli gönderimde "örnek numara" bilgilendirmesi ve hazır metin.
- [x] Gerçek numara senaryosu konsolda simüle edildi: doğru `wa.me` bağlantısı oluşuyor (gerçek WhatsApp açılışı test edilmedi).
- [ ] Gerçek iOS/Android cihazda test edilmedi.
- [x] Google Haritalar gömmesi yükleniyor (mobil ekran görüntüsünde Ankara haritası göründü).
- [ ] Lighthouse ölçümü yapılmadı.

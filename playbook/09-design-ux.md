# 09 · Tasarım ve UX

> **1 numaralı öncelik.** Buradaki her karardan önce UX gelir.
> **Ajan: bunu oku** herhangi bir ekran, akış veya animasyon geliştirirken. Önce aşağıdaki tablodan bu ürün tipine uygun referans uygulamaları seç, `docs/brief.md` dosyasına yaz ve akışlarını incele.

## Referans uygulamalar

Ürününe uyan 2–3 tanesini seç.

| Ürün | İncele | Kopyala |
|---|---|---|
| **Çek / tara → sonuç** | Cal AI, Yuka, PictureThis, Photomath | Anında kamera; ~1 sn sonuç; büyük puan; renk kodlu sonuçlar |
| **Günlük alışkanlık / öğrenme** | Duolingo, Finch, Speak | Seriler, karakter, kutlama, ses, kısa oturum, sıradaki ders hazır |
| **Plan / koçluk** | Ladder, Cal AI'ın plan ekranı, Flo | Plan açılışı, "bugün" ana ekranı, ilerleme halkaları, check-in'ler |
| **YZ sohbeti / arkadaş** | [EcoGPT](https://ecogpt.com), ChatGPT, Speak | Streaming metin, anında gezinme, önerilen prompt'lar, ses |
| **Fotoğraf / yaratıcılık** | Remini, Lensa, CapCut | Önce/sonra kaydırıcısı, ilerlemeli kısa bekleme, tek dokunuşla paylaş ve kaydet |
| **İnanç / farkındalık** | Hallow, Headspace, Calm | Sakin palet, önce ses, günlük ritüel, nazik hatırlatıcılar |
| **Odak / üretkenlik** | Opal, Structured, Things | Görsel zaman çizelgesi, tatmin edici tamamlama, widget'lar |
| **Pazaryeri / işler** | SideShift, Airbnb, Depop | Kaydırılabilir kartlar, güven sinyalleri, tek dokunuşla başvur veya satın al |
| **Para** | Cleo, Copilot Money | Metinde kişilik, net grafikler, haftalık özetler |
| **Görünüm / stil** | Umax, cilt tarayıcıları | Selfie akışı, puan dökümü, rutin planı, nazik dil |

Ekranlar: **[Mobbin](https://mobbin.com)**, **[Screens Design](https://screensdesign.com)**. Paywall'lar: **[Superwall galerisi](https://superwall.com/applications)**.

## Kopyalanacak arayüzü bulma (ajan adımları)

1. **Liderleri listele** Apple'ın Search API'siyle (anahtar gerekmez):
   ```bash
   curl "https://itunes.apple.com/search?term=calorie+tracker&entity=software&country=us&limit=25"
   ```
   `userRatingCount` ve `averageUserRating` değerlerine göre sırala. Sonuçlarda `screenshotUrls`, `description`, `trackViewUrl` bulunur.
2. **Ekran görüntülerini kaydet**: `docs/references/<app>/`.
3. **Tam akışları al** (onboarding, paywall, ana ekran, ayarlar): [Mobbin](https://mobbin.com), [Screens Design](https://screensdesign.com) ve [Superwall galerisi](https://superwall.com/applications). İnsan ayrıca `docs/references/` klasörüne ekran kaydı bırakabilir.
4. **TikTok ve Instagram'da kontrol et**: "[uygulama adı]" ve "[kategori] app" aramalarıyla içerik üreticilerinin hangi anları çektiğini gör.
5. **Her referans için inceleme yaz** (`docs/references/<app>.md`): akış, düzen, görsel (tipografi, boşluk, köşe yarıçapı, palet, açık/koyu), hareket, metin.
6. **Ekran başına bir referans seç**, uygulama başına değil.
7. **Kendi tasarım sisteminde yeniden kur** ve yan yana karşılaştır (SwiftUI preview'ları veya telefon genişliğinde tarayıcı), eşleşene kadar.

Desenleri kopyala, varlıkları değil: logo, illüstrasyon, ikon, karakter, telifli metin veya marka adı yok.

## İlkeler

1. Hızlı: iyimser UI, iskelet ekranlar, streaming metin, 100 ms altı dokunma tepkisi.
2. Ekran başına tek birincil eylem.
3. Değer kayıttan önce ([04](04-auth.md)).
4. Yay animasyonları; önemli dokunuşlarda haptik.
5. İlerlemeyi kutla: seriler, halkalar, "başardın".
6. Platform başına yerel alışkanlıklar.
7. Erişilebilir: Dynamic Type, kontrast, VoiceOver etiketleri, 44 pt dokunma hedefleri.
8. Dürüst: gerçek denemeler, kolay iptal, sahte aciliyet yok.

## Onboarding (Cal AI / Duolingo deseni)

1. Kanca: tek vaat, tek buton.
2. İlerleme çubuklu 5–15 kişisel soru.
3. Ortada sosyal kanıt.
4. Animasyonlu adımlarla "Planın hazırlanıyor…".
5. Kişiselleştirilmiş sonuç ("aha" anı).
6. Gerekirse hesap (tek dokunuşla Apple).
7. Paywall: ücretsiz deneme, yıllık plan vurgulu.
8. 60 saniye içinde ilk başarı.

Her adımı takip et ([08](08-analytics-observability.md)).

## Tasarım sistemi

- Token'lar: renk (açık ve koyu), tipografi ölçeği, 4/8 pt boşluk, köşe yarıçapı, gölgeler, hareket süreleri.
- Kit: Button, Card, Sheet, ListRow, Input, Paywall, EmptyState, Toast.
- SwiftUI, Compose ve CSS değişkenlerinde aynı token'lar.
- Uygulama ikonu ve ilk 3 ekran görüntüsü mağaza dönüşümünün çoğunu belirler.

## Kaynaklar

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) · [Material 3](https://m3.material.io) · [Laws of UX](https://lawsofux.com)
- [Mobbin](https://mobbin.com) · [Screens Design](https://screensdesign.com) · [Superwall paywall galerisi](https://superwall.com/applications)
- [SF Symbols](https://developer.apple.com/sf-symbols/) · [Rive](https://rive.app) (etkileşimli animasyon)

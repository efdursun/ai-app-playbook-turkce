# 07 · Ödemeler ve fiyatlandırma

> **Varsayılan:** iOS/Android'de **Superwall**, web'de **Stripe**, D1'de **tek bir entitlements tablosu**. Ücretsiz denemeli, yıllık yaklaşık **$30**.
> **Ajan: bunu oku** paywall, satın alma, webhook veya "bu kullanıcı Pro mu?" kontrolü geliştirirken.

## Huni (kıyas tahminleri, hedef değil)

```
indirmeler ──%30──▶ ücretsiz deneme başlat ──%30──▶ yıllık $30 öde
              ≈ indirmelerin %9'u ücretli aboneye dönüşür ≈ indirme başına $2,70
```

Kendi rakamlarını ölç ([12](12-costs.md)).

## Altyapı ve ücretler (Ekim 2026)

| Platform | Ne kullan | Ücretler |
|---|---|---|
| iOS / Android | **[Superwall](https://superwall.com)**: uzaktan paywall ve A/B testleri | Aylık $10k paywall gelirine kadar ücretsiz, sonra %1\* |
| Web | **[Stripe](https://stripe.com)**: Checkout + Billing + Customer Portal | %2,9 + 30¢, Billing için +%0,7 |
| iOS web checkout | **[Superwall web checkout](https://superwall.com/docs/web-checkout)** (Stripe) | Yukarıdaki gibi |
| **Apple** | Abonelikler | [Small Business Program](https://developer.apple.com/app-store/small-business-program/) kapsamında **%15** (yıllık ≤ $1M). Aksi halde ilk yıl %30, sonra %15 |
| **Google Play** | Abonelikler | ABD, AEA ve Birleşik Krallık'ta **%10 + %5 faturalama** (30 Haziran 2026'dan beri). Diğer yerlerde %15 |

\*Superwall'un fiyat sayfaları birbiriyle çelişiyordu. [superwall.com/pricing](https://superwall.com/pricing) adresinden doğrula.

- **[HUMAN] İlk günden Apple'ın Small Business Program'ına kaydol.**
- ABD mağaza vitrinindeki uygulamalar web checkout'a bağlantı verebilir. Apple'ın bu satışlardaki komisyonu hâlâ mahkemede (Ekim 2026). Test et.

## Fiyatlandırma

1. Yıllık planı öne çıkar, yaklaşık $30/yıl, haftalık gösterilerek ("haftada $0,58").
2. En fazla bir kısa seçenek (haftalık veya aylık).
3. Her zaman ücretsiz deneme (3 veya 7 gün) ve bitmeden önce hatırlatıcı.
4. "Aha" anından sonra sert paywall: onboarding → kişiselleştirilmiş sonuç → paywall. Ücretsiz katman varsa günlük sınırlıdır.
5. Tek bir vazgeçirme teklifi: indirimli yıllık, bir kez gösterilir.
6. Fiyatları mağaza vitrinine göre yerelleştir.
7. Fiyatı, deneme uzunluğunu ve tasarımı Superwall'da test et.

## Yetkiler (entitlements)

`entitlements` tablosu ([03](03-database.md)) **sadece** doğrulanmış webhook'lar tarafından yazılır:
- `POST /webhooks/stripe`: `stripe.webhooks.constructEventAsync` ile doğrula.
- `POST /webhooks/superwall`: Superwall üzerinden App Store ve Play olayları. İmzayı doğrula.

Yazımlar idempotenttir (olay kimliğine göre). Tüm istemciler `GET /me/entitlements` çağırır; böylece herhangi bir platformdaki satın alma hepsini açar.

## Paywall kontrol listesi (App Store incelemesi)

- [ ] Fiyat, dönem, deneme süresi, "iptal edilene kadar otomatik yenilenir" yazıyor
- [ ] Kullanım Şartları (EULA) ve Gizlilik bağlantıları
- [ ] **Restore Purchases**
- [ ] Görünür kapatma butonu, karanlık desen yok
- [ ] Deneme bitiş hatırlatıcısı zamanlandı
- [ ] `paywall_viewed`, `trial_started`, `subscription_started` varyant kimliğiyle tetikleniyor

## Türkiye notu

- **Stripe:** Stripe'ın Türkiye'de yerleşik şirketler için genel erişime açık olup olmadığını başlamadan önce güncel olarak kontrol et. Erişim yoksa web ödemeleri için iyzico, PayTR gibi yerel sağlayıcılara ya da Superwall web checkout'un desteklediği ülkelere yönel.
- **Mobil gelirler:** App Store ve Google Play ödemelerini Türkiye'de almak için şahıs şirketi, limited şirket veya anonim şirket yapısı gerekir. Vergi, KDV ve gelir vergisi yükümlülükleri için bir mali müşavire danış.
- **Fiyat yerelleştirme:** Türkiye mağaza vitrininde Apple ve Google fiyatları TL'ye çevirir; alım gücüne uygun bir TL fiyat aralığı seçmek için mağaza fiyat matrislerini kullan.

## Kaynaklar

- [Superwall dokümanları](https://superwall.com/docs) · [Superwall paywall galerisi](https://superwall.com/applications) · [Superwall blog](https://superwall.com/blog)
- [Stripe Billing](https://docs.stripe.com/billing) · [Stripe webhook'ları](https://docs.stripe.com/webhooks)
- [App Store abonelikleri](https://developer.apple.com/app-store/subscriptions/)

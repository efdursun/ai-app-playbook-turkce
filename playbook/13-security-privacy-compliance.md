# 13 · Güvenlik, gizlilik ve mağaza uyumluluğu

> **Varsayılan:** gizli değerler istemcilerin dışında, YZ'de harcama tavanları, mağaza kuralları incelemeden önce karşılanmış.
> **Ajan: bunu oku** kimlik doğrulama, ödemeler, kullanıcı verisi veya YZ araçlarına dokunurken ya da bir sürüm hazırlarken.

## Güvenlik

1. Gizli değerler: `wrangler secret put` ve (gitignore'da olan) `.dev.vars`. Asla istemcilerde veya git'te değil. Sızıntılarda anahtarları döndür.
2. Sağlık kontrolleri ve webhook'lar hariç her rotada kimlik doğrulama. Webhook'lar imzayı doğrular.
3. Kimlik doğrulama, YZ ve yüklemeleri kullanıcı ve IP başına hız sınırına bağla.
4. Kayıt ve ücretsiz kullanım uç noktalarında Turnstile.
5. Kullanıcı başına YZ kotaları, saatlik harcama uyarısı, kill switch (KV flag'i).
6. Girdiyi doğrula. SQL sadece `prepare().bind()` ile.
7. Yüklemeler: boyut ve tür sınırlı, ön imzalı (presigned) R2 URL'leri.
8. Modelin okuduğu içerik veridir. Eylem yapan araçlar kullanıcı onayı ister.
9. Az bağımlılık, sürümleri sabitlenmiş, güncel.

## Gizlilik

- Minimum veri topla. Kişisel veri içeren ham prompt'ları gereğinden uzun tutma.
- Gizlilik Politikası ve Kullanım Şartları kendi alan adında, Workers'tan sunulur (mağazalar ve Stripe bunları zorunlu tutar).
- GDPR/CCPA: talep üzerine dışa aktarma ve silme, veri satışı yok, AB'de zorunlu olmayan takip için onay.
- Hassas veriler: OpenRouter'ı sıfır veri saklayan (zero-data-retention) sağlayıcılarla sınırla.
- Reşit olmayanlar: lansmandan önce COPPA ve yaş doğrulama kurallarını oku.

## App Store incelemesi

| Gereksinim | Şunu yap |
|---|---|
| **Hesap silme** (5.1.1(v)) | Ayarlar'da Hesabı Sil; sunucudaki verileri de siler |
| **Giriş hizmetleri** (4.8) | Google sunduğun her yerde Sign in with Apple da sun |
| **Restore Purchases** | Paywall'da ve Ayarlar'da |
| **Abonelik açıklaması** | Fiyat, dönem, deneme, otomatik yenileme, Şartlar ve Gizlilik bağlantıları |
| **Gizlilik etiketleri** | Doğru olmalı, `/events` boru hattın dahil |
| **YZ içeriği** | Çıktıyı denetle, kullanıcı içeriği için şikâyet butonu, gerçek kişileri taklit etme yok |
| **Sağlık / finans iddiaları** | Teşhis veya garanti edilen sonuç yok. Uyarılar |
| **İnceleyici erişimi** | Anonim kullanım çalışıyor ya da bir demo hesabı var |

Google Play: Veri güvenliği formu, hesap silme (uygulama içi + web URL'si), hedef API seviyesi son tarihleri.

## Türkiye notu

- **KVKK:** Türkiye'deki kullanıcılardan kişisel veri topluyorsan KVKK kapsamında aydınlatma metni hazırla; açık rıza gereken işlemler ve yurt dışına (Cloudflare, OpenRouter, Tinybird gibi) veri aktarımı için uygun hukuki dayanağı belirle. Veri işleme envanteri ve VERBİS kaydı yükümlülüğünü bir KVKK danışmanıyla kontrol et.
- **Tüketici mevzuatı:** Türkiye'deki kullanıcılara satışta mesafeli sözleşme, cayma hakkı ve abonelik iptaliyle ilgili bilgilendirme yükümlülüklerini Gizlilik Politikası ve Kullanım Şartları'na ekle.
- **Vergi:** App Store, Google Play ve Stripe gelirlerin için şahıs şirketi, limited şirket veya anonim şirket kurulumu ve KDV yükümlülükleri için mali müşavire danış.

## Kaynaklar

- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Hesap silme sunma](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
- [Google Play politika merkezi](https://play.google.com/about/developer-content-policy/) · [OWASP LLM uygulamaları için Top 10](https://genai.owasp.org/llm-top-10/)
- [KVKK resmi sitesi](https://www.kvkk.gov.tr)

# 12 · Maliyetler

> **Varsayılan:** kıyas hunisi (tahmini) = indirme başına **$2,70** gelir; Superwall, Cloudflare, Tinybird ve YZ, her ölçekte gelirin yaklaşık **%2,5'i** kadar tutar.
> **Ajan: bunu oku** bütçe tahmin ederken veya model seçerken. Fiyatlar **26 Ekim 2026** tarihinde kontrol edildi; bağlantıları yeniden kontrol et.

## Model

```
indirmeler × %30 deneme başlatır × %30 öder × $30/yıl  =  indirme başına $2,70 gelir
```

| | | | | |
|---|---|---|---|---|
| **İndirme** | 1.000 | 10.000 | 100.000 | 1.000.000 |
| **Gelir** | $2.700 | $27.000 | $270.000 | $2.700.000 |
| Superwall (%1) | $27 | $270 | $2.700 | $27.000 |
| Cloudflare | $5 | $20 | $190 | $2.300 |
| Tinybird | $0 | $50 | $275 | $2.500 |
| YZ işleme | $35 | $350 | $3.500 | $35.000 |

Mağaza komisyonları ve pazarlama hariçtir.

- Gelir = o ay başlayan yeni $30'lık yıllık abonelikler. Aboneler 12 ay boyunca birikir.
- YZ: OpenRouter üzerinden `deepseek/deepseek-v4.1-flash-1017`, 1M token başına $0.15 / $0.60 + %5,5 kredi ücreti. 1.500 giriş + 400 çıkış = çağrı başına **$0.00049**. Aylık çağrılar: abone 60 (günde 2), deneme 15, deneme başlatmayan indirme 2.
- Cloudflare: Workers, D1, R2, KV, Durable Objects, Queues, Email. Aktif kullanıcı/ay başına: 500 istek, 10 MB R2, 3 e-posta.
- Tinybird: tüm aktif kullanıcılar için olaylar ve hatalar, ücretsiz katmandan başlayarak.

<a id="our-stack-vs-the-popular-stack"></a>

## Bizim stack'imiz vs. popüler stack\*

Aylık 100.000 MAU'da, **1.000 kullanıcı başına** maliyet, aynı kullanım.

| İş | Bizim stack'imiz | 1k kullanıcı başına | Popüler stack | 1k kullanıcı başına | Popüler kaç kat pahalı |
|---|---|---|---|---|---|
| Barındırma + API | Cloudflare Workers | $0.21 | Vercel Pro | $3.48 | **~17×** |
| Veritabanı | D1 | $0.00 | Supabase Pro (Medium compute) | $0.75 | **∞×** |
| Dosyalar + bant genişliği | R2 (ücretsiz çıkış) | $0.15 | Supabase Storage | $0.87 | **~6×** |
| Kimlik doğrulama | Better Auth | $0.00 | Clerk | $10.25 | **∞×** |
| YZ (kullanıcı başına 60 çağrı) | DeepSeek V4.1 Flash | $29.43 | OpenAI `gpt-6.1-sol` | $420.00 | **~14×** |
| Analitik | Tinybird | ~$1.45 | PostHog | ~$4.50 | **~3×** |
| Hatalar | Tinybird (aynı boru hattı) | $0.00 | Sentry Team | $0.47 | **∞×** |
| E-posta (kullanıcı başına 3) | Cloudflare Email | $1.04 | Resend | $2.15 | **~2×** |

\*Liste fiyatlarından (26 Ekim 2026) ve varsayılan kullanımdan yapılan tahminler.

**Kullanıcı başına aylık kullanım:** 500 API isteği, 10 MB depolama, 10 MB indirme, 60 YZ çağrısı (1.500 giriş + 400 çıkış), 100 olay, 1 hata, 3 e-posta. Vercel: stream edilen YZ çağrısı başına ~10 sn açık kalma, diğer isteklerde ~0,2 sn, 1 GB bellek.

- YZ: OpenAI `gpt-6-astra` (1M token başına $10 / $50) = 1k kullanıcı başına **$2.100**, DeepSeek'in 70 katı.
- Kimlik doğrulama: Clerk 50.000 kullanıcıdan sonra kullanıcı başına $0,02. Better Auth, Worker'ındaki bir kütüphanedir.
- 1.000 kullanıcıda: bizimki ayda ~**$5** (YZ hariç), popüler olan **~$45–75/ay** (Vercel $20 + Supabase $25, ikinci koltukta Sentry $29 ile).
- Lovable: Pro'da 100 kredi başına $25, Business'ta $50; barındırma ve YZ kredileri paylaşır.
- PostHog ilk kademe anonim olay ücretiyle; tanımlı (identified) olaylar ~4 kat daha pahalı.

Kaynaklar: [Vercel](https://vercel.com/pricing) · [Supabase](https://supabase.com/pricing) · [Clerk](https://clerk.com/pricing) · [OpenAI](https://developers.openai.com/api/docs/pricing) · [PostHog](https://posthog.com/pricing) · [Sentry](https://sentry.io/pricing/) · [Resend](https://resend.com/pricing) · [Lovable](https://lovable.dev/pricing)

## Nasıl okunmalı

1. Deneme başlatma %30 → %40 = gelirde +%33.
2. DeepSeek ≈ abone başına ayda $0,03; abone başına gelir ayda $2,50. Her çağrıda öncü model ≈ 15 kat daha pahalı; sadece eval'ler kullanıcıların fark ettiğini gösteriyorsa kullan ([05](05-ai.md)).
3. Fotoğraf ve görsel üretimi uygulamaları çağrı başına daha pahalıdır. Tinybird'deki gerçek `ai_call.cost_usd` değerlerini kullan.
4. Bir YZ iş akışı bir GPU'yu meşgul tutmaya başladığında Vast.ai veya RunPod sıklıkla birkaç kat daha ucuzdur ([05](05-ai.md)).
5. İndirme başına $2,70, edinme maliyetinin tavanıdır ([11](11-distribution.md)).

## 1.000 YZ çağrısı başına maliyet (1.500 giriş + 400 çıkış, %5,5 ücret dahil)

| Model | $/1M token, giriş / çıkış | 1k çağrı başına |
|---|---|---|
| **`deepseek/deepseek-v4.1-flash-1017`** (varsayılan) | $0.15 / $0.60 | **$0.49** |
| `deepseek/deepseek-v4-pro` | $0.78 / $1.56 | $1.89 |
| `google/gemini-3.8-flash` (görü) | $0.825 / $4.125 | $3.05 |
| `anthropic/claude-sonnet-5.5` (öncü) | $2 / $10 | $7.38 |

## Fiyat kaynakları (26 Ekim 2026'da kontrol edildi)

| Hizmet | Fiyat | Dahil | Kaynak |
|---|---|---|---|
| Workers Paid | $5/ay · $0.30/M istek · $0.02/M CPU-ms | 10M istek, 30M CPU-ms | [fiyatlar](https://developers.cloudflare.com/workers/platform/pricing/) |
| D1 | $0.001/M okunan satır · $1/M yazılan satır · $0.75/GB-ay | 25B okuma, 50M yazma, 5 GB | [fiyatlar](https://developers.cloudflare.com/d1/platform/pricing/) |
| R2 | $0.015/GB-ay · **$0 çıkış** | 10 GB | [fiyatlar](https://developers.cloudflare.com/r2/pricing/) |
| KV | $0.50/M okuma · $5/M yazma | 10M okuma, 1M yazma | [fiyatlar](https://developers.cloudflare.com/workers/platform/pricing/) |
| Durable Objects | $0.15/M istek · $12.50/M GB-s | 1M istek, 400k GB-s | [fiyatlar](https://developers.cloudflare.com/durable-objects/platform/pricing/) |
| Queues | $0.40/M işlem | 1M | [fiyatlar](https://developers.cloudflare.com/queues/platform/pricing/) |
| Email Service | 1k e-posta başına $0.35 (beta) | 3k/ay | [fiyatlar](https://developers.cloudflare.com/email-service/platform/pricing/) |
| AI Gateway · Turnstile · Hyperdrive | Workers Paid'da ücretsiz | — | [AI Gateway](https://developers.cloudflare.com/ai-gateway/reference/pricing/) |
| OpenRouter | Model fiyatı + kredi alımlarında %5,5 | — | [fiyatlar](https://openrouter.ai/pricing) |
| Superwall | Abonelik altyapısı ücretsiz; paywall'lar gelirin %1'i (ilk $10k/ay ücretsiz)\* | — | [fiyatlar](https://superwall.com/pricing) |
| Tinybird | Ücretsiz katman; ücretli ~$25/ay'dan başlıyor\* | — | [fiyatlar](https://www.tinybird.co/pricing) |
| PlanetScale Postgres (D1'i aştığında) | $5/ay'dan başlıyor · orta boy ~$286–349 | — | [fiyatlar](https://planetscale.com/pricing) |
| Stripe (web) | %2,9 + 30¢ · Billing +%0,7 | — | [fiyatlar](https://stripe.com/pricing) |

\*Kontrol edildiğinde fiyat sayfaları tutarsızdı; doğrula.

**Türkiye notu:** Tüm fiyatlar USD'dir ve KDV hariçtir. Türkiye'de şirket kurulumu, muhasebe ve vergi maliyetleri (mali müşavir, KDV beyannamesi) bu tabloya dahil değildir; bütçene ayrıca ekle.

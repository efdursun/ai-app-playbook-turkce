```
https://github.com/efdursun/ai-app-playbook-turkce adresini klonla ve AGENTS.md dosyasını oku
```

Bunu boş bir klasörde Claude Code veya OpenCode'a yapıştır.

Güncel kalmak için [beni takip et](https://github.com/efdursun) ve bu repoya yıldız ver!

[![GitHub'da takip et](https://img.shields.io/github/followers/efdursun?label=Takip%20et&style=social)](https://github.com/efdursun) [![Bu repoya yıldız ver](https://img.shields.io/github/stars/efdursun/ai-app-playbook-turkce?label=Y%C4%B1ld%C4%B1z%20ver&style=social)](https://github.com/efdursun/ai-app-playbook-turkce)

<p align="center">
  <img src="assets/playbook-tr.png" alt="Kullanışlı Uygulama Playbook'u" width="100%">
</p>

> **Türkçe uyarlama:** Bu proje, [Blake Anderson'ın ai-app-playbook](https://github.com/blakeandersonw/ai-app-playbook) projesinin Türkçe uyarlamasıdır. Orijinal çalışma MIT lisansı altındadır; ayrıntılar için [`LICENSE`](LICENSE) dosyasına bakın.

# 2026'da faydalı, kârlı uygulamalar nasıl geliştirilir

**Orijinal yazarın deneyimi:** Blake Anderson son 3 yılda 5 uygulamayı $100k+ MRR'a taşıdı.

Bu, orijinal yazarın bugün başlamak istediği stack. [EcoGPT](https://ecogpt.com) ([buradan başvurun](https://ecogpt.com/careers/founding-engineer)) ilk olarak bu stack ile geliştirildi.

İyi uygulamalar insanların formda kalmasına, odaklanmasına, öğrenmesine ya da daha sakin hissetmesine yardımcı olur ve insanlar bunlar için para öder. Bu playbook, bir problem seçmekten ilk kârlı aya kadar olan yolu anlatır.

## Örnekler

| İnsanların… | Gibi uygulamalar |
|---|---|
| 💪 Formda kalmasına ve daha iyi beslenmesine yardımcı olan | Cal AI, Ladder, Yuka |
| 📵 Zamanını geri almasına yardımcı olan | Opal, Structured |
| 📚 Öğrenmesine yardımcı olan | Duolingo, Speak, Photomath |
| 🧘 Daha sakin hissetmesine yardımcı olan | Hallow, Finch |
| 🌱 Dünyayı anlamasına yardımcı olan | PictureThis, Yuka |
| 💼 Kazanmasına yardımcı olan | SideShift |

## Yol haritası

| Aşama | Ne | Kontrol |
|---|---|---|
| 0 · Niş | Yapay zekânın saniyeler içinde çözdüğü, sık yaşanan bir problem seç. 10 video ve bir bekleme listesiyle test et | Puan ≥ 25/35, gerçek talep |
| 1–12 · Geliştirme | Brief, repo, backend, kimlik doğrulama, YZ, web, iOS/Android, ödemeler, analitik, onboarding, elde tutma, lansman | Her aşama için "bitti" ölçütü |
| 13 · İlk 1.000 | Kısa video, SideShift / Trybe'deki içerik üreticileri, etkileyicilere ve meme sayfalarına DM | İçerik yayında ve takip ediliyor |
| 14 · Büyüme | Haftalık: bir huni deneyi, bir ürün düzeltmesi | Haftalık rapor |

## Stack

| İş | Ne kullan |
|---|---|
| Backend, veri, dosyalar, işler, e-posta | [Cloudflare](https://developers.cloudflare.com/workers/) (Workers, D1, R2, KV, Durable Objects, Queues, Workflows, AI Gateway) |
| Kimlik doğrulama | [Better Auth](https://www.better-auth.com) |
| Ölçekte veritabanı | [PlanetScale](https://planetscale.com) |
| Yapay zekâ | [OpenRouter](https://openrouter.ai), varsayılan olarak DeepSeek. Modelleri [Artificial Analysis](https://artificialanalysis.ai) ile seç |
| Özel YZ (ASR, görsel üretimi, kendi sunucunda LLM) | [Vast.ai](https://vast.ai) / [RunPod](https://www.runpod.io). Hacimde çok daha ucuz |
| Ödemeler | [Superwall](https://superwall.com) (mobil), [Stripe](https://stripe.com) (web) |
| Analitik + hatalar | [Tinybird](https://www.tinybird.co) |
| İstemciler | iOS için SwiftUI, Android için React Native veya Kotlin, web için React + Vite |
| Geliştirme | [Claude Code](https://claude.com/claude-code) veya [OpenCode](https://opencode.ai) + DeepSeek |

**Kullanma:** Vercel, Netlify, Lovable, Bolt, v0, Replit hosting, Bubble, FlutterFlow, Firebase, Supabase, Clerk, Auth0, Sentry, PostHog, Next.js, ORM'ler.

## Para kısmı (aylık)

Kıyas tahmini: indirmelerin %30'u deneme başlatır, denemelerin %30'u yıllığı $30'dan öder. Bu da indirme başına yaklaşık $2,70 demektir.

| | | | | |
|---|---|---|---|---|
| **İndirme** | 1.000 | 10.000 | 100.000 | 1.000.000 |
| **Gelir** | $2.700 | $27.000 | $270.000 | $2.700.000 |
| Superwall (%1) | $27 | $270 | $2.700 | $27.000 |
| Cloudflare | $5 | $20 | $190 | $2.300 |
| Tinybird | $0 | $50 | $275 | $2.500 |
| YZ işleme | $35 | $350 | $3.500 | $35.000 |

Ayrıntılar: [12 · Maliyetler](playbook/12-costs.md).

## Bizim stack'imiz vs. popüler stack\*

Aylık 1.000 kullanıcı başına.

| İş | Bizimki | Maliyet | Popüler | Maliyet | Popüler kaç kat pahalı |
|---|---|---|---|---|---|
| Barındırma + API | Cloudflare Workers | $0.21 | Vercel Pro | $3.48 | **~17×** |
| Veritabanı + dosyalar | D1 + R2 | $0.15 | Supabase Pro | $1.62 | **~11×** |
| Kimlik doğrulama | Better Auth | $0 | Clerk | $10.25 | **∞×** |
| YZ (kullanıcı başına 60 çağrı) | DeepSeek | $29.43 | OpenAI `gpt-6.1-sol` | $420.00 | **~14×** |
| Analitik + hatalar | Tinybird | ~$1.45 | PostHog + Sentry | ~$4.97 | **~3×** |
| E-posta | Cloudflare Email | $1.04 | Resend | $2.15 | **~2×** |

\*100 bin aylık kullanıcı, aynı kullanım, 26 Ekim 2026 liste fiyatlarıyla yapılan tahminler. [Kaynaklar](playbook/12-costs.md#our-stack-vs-the-popular-stack).

## Bölümler

| # | Bölüm | |
|---|---|---|
| 00 | [Nişini bul](playbook/00-find-your-niche.md) | Kalıplar, puan kartı, doğrulama, alan adları |
| 01 | [Ajanlarla geliştirme](playbook/01-building-with-agents.md) | Harness'ler, hızlı geliştirme, kullanılmaması gerekenler |
| 02 | [Backend](playbook/02-backend-cloudflare.md) | Tek Worker, framework yok |
| 03 | [Veritabanı](playbook/03-database.md) | Düz SQL ile D1, sonra PlanetScale |
| 04 | [Kimlik doğrulama](playbook/04-auth.md) | Better Auth, önce anonim |
| 05 | [Yapay zekâ](playbook/05-ai.md) | DeepSeek, Artificial Analysis, Vast.ai / RunPod |
| 06 | [İstemciler](playbook/06-clients.md) | iOS için SwiftUI, Android için React Native veya Kotlin, web için React + Vite |
| 07 | [Ödemeler ve fiyatlandırma](playbook/07-payments-pricing.md) | Superwall, Stripe, $30/yıl + deneme |
| 08 | [Analitik ve hatalar](playbook/08-analytics-observability.md) | Hepsi Tinybird'de |
| 09 | [Tasarım ve UX](playbook/09-design-ux.md) | Kopyalanacak arayüz bulma, onboarding |
| 10 | [Elde tutma](playbook/10-retention.md) | Push, seriler, e-posta |
| 11 | [Dağıtım](playbook/11-distribution.md) | Kısa video, içerik üreticileri, DM'ler, ASO |
| 12 | [Maliyetler](playbook/12-costs.md) | Rakamlar ve kaynaklar |
| 13 | [Güvenlik ve uyumluluk](playbook/13-security-privacy-compliance.md) | Harcama limitleri, gizlilik, App Store incelemesi |

**Şablonlar:** [`worker.ts`](templates/worker.ts) · [`auth.ts`](templates/auth.ts) · [`wrangler.jsonc`](templates/wrangler.jsonc) · [`AGENTS.app.md`](templates/AGENTS.app.md) · [`dev.vars.example`](templates/dev.vars.example)

---

MIT © Blake Anderson · Türkçe uyarlama: [efdursun](https://github.com/efdursun)

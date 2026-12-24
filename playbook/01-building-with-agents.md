# 01 · Kodlama ajanlarıyla geliştirme

> **Varsayılan:** zor işler için Claude Code (abonelik). Hacim için OpenCode + DeepSeek.
> **Ajan: bunu oku** repoyu, geliştirme döngüsünü veya paralel çalışmayı kurarken.

## Harness

| İş | Harness |
|---|---|
| Mimari, zor hatalar, yeni özellikler, riskli işler | Max planında **[Claude Code](https://claude.com/claude-code)** |
| Refactor'lar, testler, migration'lar, metin, çeviriler | **[OpenCode](https://opencode.ai)** + **DeepSeek** |

## Stack

| İş | Ne kullan |
|---|---|
| Sunucu | **Cloudflare**: Workers, D1, R2, KV, Durable Objects, Queues, Workflows, AI Gateway, Email |
| Kimlik doğrulama | **Better Auth** (Worker'ındaki kütüphane) |
| Ölçekte veritabanı | **PlanetScale** |
| Yapay zekâ | **OpenRouter** (varsayılan DeepSeek), modeller **Artificial Analysis** ile seçilir |
| Hacimde GPU iş akışları | **Vast.ai** / **RunPod** |
| Ödemeler | **Superwall** (mobil) · **Stripe** (web) |
| Analitik + hatalar | **Tinybird** |
| İstemciler | iOS için **SwiftUI** · Android için **React Native** veya **Kotlin** · Web için **React + Vite** |

Düz platform API'leri: Workers `fetch` handler, SQL, CSS değişkenleri. Router framework, ORM veya UI kit yok.

## Kullanma

**Vercel · Netlify · Lovable · Bolt · v0 · Replit (hosting) · Bubble · FlutterFlow · Firebase · Supabase · Heroku · Render · Railway · AWS Amplify · Clerk · Auth0 · Sentry · PostHog · Next.js · Hono · Drizzle / Prisma**

Bunu stack ile çöz. İmkânsızsa insana sor.

## Repo kurulumu

1. Kökte `AGENTS.md`: stack, komutlar, kurallar, "asla" listesi. `CLAUDE.md` içinde `@AGENTS.md` olur. [`templates/AGENTS.app.md`](../templates/AGENTS.app.md) dosyasından başla.
2. Tek komutluk döngüler: `bun dev`, `bun test`, `bun run check`, `bun run deploy:staging`.
3. `docs/decisions/`: her karar için kısa bir dosya.
4. Adları açık, küçük dosyalar: `auth.ts`, `billing.ts`, `ai.ts`, `events.ts`.

## Hızlı geliştir

1. 1. gün: çekirdek döngü (tek girdi → tek sonuç), gerçek bir telefonda uçtan uca.
2. Ekranlar doğru olana kadar YZ yanıtını, kullanıcıyı ve paywall'u sahte veriyle doldur.
3. Akışları bir referanstan kopyala ([09](09-design-ux.md)).
4. [`templates/`](../templates/) klasöründen başla.
5. Hızlı döngüler: SwiftUI preview'lar, `wrangler dev` + Vite hot reload, `curl`.
6. Paralel ajanlar farklı parçalarda (API, iOS, metin), her biri kendi worktree'sinde.
7. Her gün TestFlight'a gönder. Uygulamayı her akşam kullan.
8. Lansmana girmeyen fikirleri `docs/later.md` dosyasına park et.
9. Üçüncü kopyaya kadar soyutlama yok.
10. Süre sınırı:
    - 1. hafta: çekirdek döngü ve backend.
    - 2. hafta: onboarding, paywall, analitik.
    - 3. hafta: cila ve mağaza görselleri.
    - 4. hafta: lansman.

## Geliştirme döngüsü

- Saniyeler içinde typecheck artı testler.
- Uygulamayı çalıştır ve değiştirdiğin ekrana bak.
- Görev başına bir branch. PR, nasıl doğrulandığını söyler.

## Paralel ajanlar

- Ajan başına bir görev, bir branch, bir git worktree (`git worktree add ../wt/feature-x -b feature-x`).
- İki ajan aynı dosyalarda çalışmaz.
- İnsan inceler ve merge eder.

## Prompt yazma

- Hedef artı "bitti sayılır": "Kullanıcılar iOS'ta satın alımlarını geri yükleyebilsin. Restore butonu sandbox'ta çalıştığında ve `entitlements` güncellendiğinde bitti."
- Dosyaları ve dokümanları işaret et; içlerine yapıştırma.
- Kısıtları adlandır: "yeni bağımlılık yok", "sadece Cloudflare", "mevcut token'ları kullan".

## Kaynaklar

- [Claude Code dokümanları](https://docs.claude.com/en/docs/claude-code/overview) · [Claude Code en iyi uygulamaları](https://www.anthropic.com/engineering/claude-code-best-practices)
- [OpenCode dokümanları](https://opencode.ai/docs) · [agents.md](https://agents.md)
- [Cloudflare'in ajanlar için doküman dizini (llms.txt)](https://developers.cloudflare.com/llms.txt)

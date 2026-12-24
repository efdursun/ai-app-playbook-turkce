# 02 · Backend: baştan sona Cloudflare

> **Varsayılan:** API, veri, dosyalar, işler, e-posta, YZ yönlendirmesi ve web için tek Cloudflare hesabı. Workers `fetch` handler, framework yok.
> **Ajan: bunu oku** sunucu tarafında herhangi bir şey oluştururken veya değiştirirken.

Tek hesap, tek CLI ([Wrangler](https://developers.cloudflare.com/workers/wrangler/)), tek fatura. Aylık $5 gerçek bir uygulamaya yeter; R2'de çıkış ücreti yoktur ([12 · Maliyetler](12-costs.md)).

## Yapı taşları

| İhtiyaç | Ne kullan |
|---|---|
| HTTP API | **[Workers](https://developers.cloudflare.com/workers/)**, tek `fetch` handler ([`templates/worker.ts`](../templates/worker.ts)) |
| İlişkisel veri | **[D1](https://developers.cloudflare.com/d1/)**, sonra PlanetScale ([03](03-database.md)) |
| Kullanıcı/sohbet başına durum, gerçek zamanlı | **[Durable Objects](https://developers.cloudflare.com/durable-objects/)** (SQLite) |
| Çok adımlı YZ iş akışları | **[Workflows](https://developers.cloudflare.com/workflows/)** |
| Arka plan işleri | **[Queues](https://developers.cloudflare.com/queues/)** |
| Zamanlanmış görevler | **[Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)** |
| Dosyalar, fotoğraflar, ses | **[R2](https://developers.cloudflare.com/r2/)** |
| Flag'ler, yapılandırma, önbellek | **[KV](https://developers.cloudflare.com/kv/)** |
| Embedding'ler / bellek | **[Vectorize](https://developers.cloudflare.com/vectorize/)** |
| YZ yönlendirme, önbellekleme, loglar | **[AI Gateway](https://developers.cloudflare.com/ai-gateway/)** → OpenRouter ([05](05-ai.md)) |
| Kimlik doğrulama | Worker içinde **Better Auth** ([04](04-auth.md)) |
| E-posta | **[Email Service](https://developers.cloudflare.com/email-service/)** |
| Bot koruması | **[Turnstile](https://developers.cloudflare.com/turnstile/)** |
| Hız sınırları | **[Rate Limiting binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)** |
| Web barındırma | **[Workers static assets](https://developers.cloudflare.com/workers/static-assets/)** |

## Repo düzeni

```
apps/
  api/        Worker: src/index.ts (rotalar), auth.ts, ai.ts, billing.ts, events.ts; migrations/*.sql
  web/        React + Vite, statik varlık olarak deploy edilir
  ios/        SwiftUI
  android/    Kotlin/Compose veya React Native
docs/         brief.md, progress.md, decisions/
```

[`templates/worker.ts`](../templates/worker.ts) ve [`templates/wrangler.jsonc`](../templates/wrangler.jsonc) dosyalarından başla.

## Yönlendirme

```ts
const route = `${request.method} ${url.pathname}`;
switch (route) {
  case "GET /health": return Response.json({ ok: true });
  case "POST /ai/scan": return scan(request, env, user);
}
```

`/items/:id` gibi yol parametreleri için [`URLPattern`](https://developer.mozilla.org/docs/Web/API/URLPattern) kullan.

## Kurallar

1. Her YZ yanıtını stream et (SSE veya WebSocket).
2. Workers durumsuzdur. Durum D1, Durable Objects, KV veya R2'de yaşar.
3. `env.staging` ve `env.production` ayrı olsun; her birinin kendi kaynakları ve gizli değerleri olsun.
4. Gizli değerler `wrangler secret put` ile; yerel olanlar gitignore'daki `.dev.vars` içinde.
5. Her promise'i await et ya da `ctx.waitUntil()` kullan.
6. Her webhook imzasını doğrula (Stripe, Superwall/App Store).
7. İşleri idempotent yap; Queues ve Workflows yeniden dener.
8. Tüm sunucu mantığı Cloudflare'de çalışır. Yan sunucu yok.
9. Ağır CPU işleri istekte değil, Workflows veya Queues içinde.
10. KV sonunda tutarlıdır. Sayaçlar, krediler, kotalar için Durable Objects veya D1 kullan.
11. D1 yazmaları veritabanı başına tek bölgeye gider. Bunu aşmak taşınma sinyalidir ([03](03-database.md)).

## Kaynaklar

- [Workers dokümanları](https://developers.cloudflare.com/workers/) · [Workers en iyi uygulamaları](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/) · [Wrangler yapılandırması](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Durable Objects](https://developers.cloudflare.com/durable-objects/) · [Workflows](https://developers.cloudflare.com/workflows/) · [Agents SDK](https://developers.cloudflare.com/agents/)
- [Workers fiyatlandırması](https://developers.cloudflare.com/workers/platform/pricing/)

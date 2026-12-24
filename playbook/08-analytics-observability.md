# 08 · Analitik ve hatalar: hepsi Tinybird'de

> **Varsayılan:** olaylar, gelir, YZ maliyeti ve hatalar için **[Tinybird](https://www.tinybird.co)**. Ham sunucu logları için Workers Observability. Ayrı hata izleyici veya analitik aracı yok.
> **Ajan: bunu oku** özellik eklerken (her özelliğe bir olay) veya üretimi hata ayıklarken.

## Boru hattı

```
iOS / Android / Web ──▶ POST /events (Worker) ──▶ Queue ──▶ Tinybird Events API ──▶ SQL pipe'ları ──▶ panolar + uyarılar
Worker hataları ─────────────────────────────────┘
```

- İstemciler olayları ve hataları Worker'ına gönderir: tek şema, sunucu tarafı zenginleştirme (kullanıcı kimliği, plan, ülke, uygulama sürümü), reklam engelleyici kaybı yok.
- Worker **Queues** üzerinden gruplar ve salt yazma token'ıyla [Events API](https://www.tinybird.co/docs/get-data-in/ingest-apis/events-api) adresine NDJSON gönderir.
- Kendi sunucunda barındırma seçeneği: aynı boru hattını [ClickHouse](https://clickhouse.com/docs) adresine yönlendir.

## Olaylar

```
app_opened              {platform, app_version}
onboarding_step         {step, index}
onboarding_completed
paywall_viewed          {placement, variant}
trial_started           {product_id, price}
subscription_started    {product_id, price, store}
subscription_renewed / subscription_cancelled / refunded
core_action             {feature}            ← uygulamanın var oluş sebebi
ai_call                 {feature, model, tokens_in, tokens_out, latency_ms, cost_usd, ok}
share_tapped / referral_sent / review_prompted
error                   {source: api|ios|android|web, message, stack, route, app_version}
```

`snake_case`, her yerde aynı adlar. Kullanıcının gördüğü her özellik kendi olayıyla çıkar.

## Hatalar

- **Worker:** `fetch` etrafında `try/catch`; `ctx.waitUntil()` ile bir `error` olayı gönder ([`templates/worker.ts`](../templates/worker.ts)).
- **İstemciler:** global handler `/events` adresine gönderir, gruplanmış olarak; çevrimdışıysa bir sonraki açılışta yeniden dener. App Store Connect ve Play Console'da çökme raporlarını aç.
- **Uyarılar:** bir Cron Trigger birkaç dakikada bir Tinybird'ü sorgular (hata oranı, webhook hataları, saatlik YZ harcaması) ve eşik aşılınca e-posta atar.

## Günlük panolar

1. Huni: indirme → onboarding tamamlandı → paywall görüntülendi → deneme başladı → ücretli.
2. Gelir: yeni, iadeler, yenilemeler, paywall varyantına göre.
3. Elde tutma: kurulum kohortuna göre D1 / D7 / D30.
4. YZ: abone başına maliyet, özellik başına maliyet, p95 gecikme, modele göre hatalar.
5. Sağlık: kaynağa ve uygulama sürümüne göre hata oranı.

## Kaynaklar

- [Tinybird dokümanları](https://www.tinybird.co/docs) · [Events API](https://www.tinybird.co/docs/get-data-in/ingest-apis/events-api) · [ClickHouse dokümanları](https://clickhouse.com/docs)
- [Workers Observability](https://developers.cloudflare.com/workers/observability/) · [Queues](https://developers.cloudflare.com/queues/)

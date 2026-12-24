# 03 · Veritabanı: D1 → PlanetScale

> **Varsayılan:** D1, düz SQL, Wrangler migration'ları. **Ölçek yolu:** Hyperdrive üzerinden PlanetScale Postgres. ORM yok.
> **Ajan: bunu oku** tablo eklerken, migration yazarken veya taşınıp taşınmayacağına karar verirken.

## Veri nereye gider

| Veri | Depo |
|---|---|
| Kullanıcılar, abonelikler, uygulama kayıtları | **D1** |
| Tek sohbet / oda / kullanıcının canlı durumu | **Durable Object** (SQLite) |
| Yapılandırma, flag'ler, önbellekli okumalar | **KV** |
| Fotoğraflar, ses, medya | **R2** (anahtar D1'de) |
| Embedding'ler | **Vectorize** |

## Düz SQL

```ts
const meals = await env.DB
  .prepare("SELECT id, calories, created_at FROM meals WHERE user_id = ? ORDER BY created_at DESC LIMIT 50")
  .bind(user.id)
  .all();
```

- Her zaman `prepare().bind()`. String ile kurulan SQL yok.
- Çok ifadeli yazmalar için `env.DB.batch([...])`.
- Sorgular özelliğin yanında yaşar (`meals.ts`), her biri tek tipli fonksiyon.

## Migration'lar

```bash
wrangler d1 migrations create DB add_meals           # migrations/000N_add_meals.sql oluşturur
wrangler d1 migrations apply DB --local               # yerel geliştirme
wrangler d1 migrations apply DB --env staging --remote
wrangler d1 migrations apply DB --env production --remote   # sadece insanlar
```

Her şema değişikliği git'te bir migration'dır. Üretimi asla elle düzenleme.

## Başlangıç tabloları

```sql
-- Better Auth şunları oluşturur: user, session, account, verification (bkz. 04 · Kimlik doğrulama)
CREATE TABLE entitlements (
  user_id TEXT NOT NULL, entitlement TEXT NOT NULL,         -- 'pro'
  source TEXT NOT NULL,                                     -- 'app_store' | 'play' | 'stripe'
  product_id TEXT, status TEXT NOT NULL,                    -- trialing | active | grace | expired | refunded
  current_period_end INTEGER, original_transaction_id TEXT,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, entitlement)
);
CREATE TABLE usage_ledger (                                 -- sadece ekleme: YZ çağrıları, krediler
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL, feature TEXT NOT NULL,
  units INTEGER NOT NULL, cost_micros INTEGER NOT NULL, created_at INTEGER NOT NULL
);
CREATE INDEX usage_user_day ON usage_ledger (user_id, created_at);
```

Kimlikler için ULID veya UUIDv7. Auto-increment kimlikleri asla açığa çıkarma.

## PlanetScale'e ne zaman taşın

- D1 boyut sınırına yaklaştığında veya yazmalar kuyruğa girdiğinde.
- Postgres özelliklerine ihtiyaç duyduğunda: zengin join'ler, JSONB, `pgvector`, ağır analitik.
- Büyük tablolarda kesintisiz şema değişikliği veya PR başına branch gerektiğinde.

Aksi halde D1'de kal.

## Nasıl taşınır

1. **[HUMAN]** Bir [PlanetScale Postgres](https://planetscale.com/docs/postgres) veritabanı oluştur.
2. Önüne **[Hyperdrive](https://developers.cloudflare.com/hyperdrive/)** koy.
3. `env.HYPERDRIVE.connectionString` üzerinden [`postgres`](https://github.com/porsager/postgres) ile düz SQL sorgula.
4. Migration'ları Postgres'e taşı; staging için PlanetScale branch'lerini kullan.
5. Çift yaz, geriye doldur, tablo başına eşitliği doğrula, geçişi yap. Eşitlik kanıtlanana kadar D1'i tut.

## Kaynaklar

- [D1 dokümanları](https://developers.cloudflare.com/d1/) · [D1 migration'ları](https://developers.cloudflare.com/d1/reference/migrations/) · [D1 limitleri](https://developers.cloudflare.com/d1/platform/limits/)
- [PlanetScale dokümanları](https://planetscale.com/docs) · [Hyperdrive + Postgres](https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/)

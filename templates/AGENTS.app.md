# <Uygulama adı>: ajan rehberi

> Uygulama reposunun köküne `AGENTS.md` olarak kopyala, içinde `@AGENTS.md` olan bir `CLAUDE.md` ekle, her `<…>` yer tutucusunu doldur.

## Uygulama

<Tek cümle: [kim] için, [uygulama] [girdi] bilgisini [saniye] içinde [sonuç] haline getirir.>
UX referansları: <playbook/09'dan 2–3 tane>. Alan adı riskleri: <playbook/00'dan>.
$<30>/yıl, <3> günlük ücretsiz deneme. Kıyaslar (tahmini): ~%30 deneme başlatma, ~%30 deneme → ücretli.

## Stack (başka hiçbir şey)

- API: tek Cloudflare Worker (`apps/api/src/index.ts`), router framework yok
- Veri: D1 düz SQL (`apps/api/migrations/*.sql`) · R2 · KV flag'leri · Durable Objects · Queues/Workflows
- Kimlik doğrulama: Better Auth (`apps/api/src/auth.ts`), önce anonim, sonra Apple, Google, e-posta
- YZ: AI Gateway arkasında OpenRouter üzerinden DeepSeek (`apps/api/src/ai.ts`), prompt'lar `apps/api/prompts/` içinde
- Ödemeler: Superwall (mobil), Stripe (web); tek doğruluk kaynağı `entitlements` tablosu
- Analitik ve hatalar: `POST /events` üzerinden Tinybird
- iOS: SwiftUI (`apps/ios`) · Android: <React Native | Kotlin> (`apps/android`) · Web: Workers static assets üzerinde React + Vite (`apps/web`)

## Komutlar

| Ne yapılacak | Çalıştır |
|---|---|
| Kurulum | `bun install` |
| Geliştirme (API + web) | `bun dev` |
| Typecheck + lint | `bun run check` |
| Testler | `bun test` |
| Yeni migration | `wrangler d1 migrations create DB <name>` |
| Migration'ları uygula (staging) | `wrangler d1 migrations apply DB --env staging --remote` |
| Staging'e deploy | `bun run deploy:staging` |
| Production'a deploy | `bun run deploy:production` (**sadece insanlar**) |

## Kurallar

1. Bitirmeden önce `bun run check && bun test` çalıştır. UI değişikliklerinde: uygulamayı çalıştır ve bak.
2. Bağımlılık veya satıcı eklemeden önce sor. Asla Vercel, Netlify, Lovable, Bolt, v0, Replit, Firebase, Supabase, Clerk, Auth0, Sentry, PostHog, Next.js, Hono veya bir ORM kullanma.
3. Tüm sunucu mantığı Cloudflare'de.
4. YZ'yi stream et. Her YZ çağrısını maliyetiyle logla (`ai_call`).
5. Mevcut tasarım token'larını ve bileşenlerini kullan (`<path>`).
6. Kullanıcının gördüğü her özellik bir olay yayar.
7. Şema değişiklikleri SQL migration'dır, önce staging.
8. Üretim verisine asla dokunma, production'a deploy etme veya gizli değer commit'leme.
9. Kararlar `docs/decisions/NNNN-title.md` dosyasına gider.

## Bitti sayılır

Çalışan uygulamada çalışıyor, kontroller ve testler geçiyor, olaylar tetikleniyor, PR nasıl doğrulandığını söylüyor.

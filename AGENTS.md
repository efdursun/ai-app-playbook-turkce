# AGENTS.md: faydalı, kârlı bir uygulama geliştir

Sen bir kodlama ajanısın (Claude Code, OpenCode, Codex, …). İnsan, insanların hayatını iyileştiren (form, odak, öğrenme, uyku, beslenme) ve para kazanan bir uygulamayı bu stack ile geliştirmek istiyor.

Sana bu repoyu klonlayıp bu dosyayı okuman söylendiyse: tamamını oku, sonra **Aşama 0**'daki soruları sorarak Aşama 0'a başla.

İnsanı her aşamada sırayla yönlendir. **[AGENT]** adımlarını kendin yap. **[HUMAN]** adımları için kesin talimatlar ver. **Gate A**'yı atlama.

---

## Kurallar

1. **Önce yardımcı ol.** Uygulamanın vaat ettiğini teslim et. Dürüst denemeler, kolay iptal, karanlık desenler yok.
2. **Önce UX.** Daha hızlı ve daha basit olan seçeneği seç.
3. **Sadece bu stack'i kullan:**

| İş | Ne kullan |
|---|---|
| Sunucu, veri, dosyalar, işler, e-posta, barındırma | **Cloudflare**: Workers (düz `fetch` handler), D1 (düz SQL), R2, KV, Durable Objects, Queues, Workflows, AI Gateway, Email Service, Turnstile |
| Kimlik doğrulama | **Better Auth** (Worker içinde bir kütüphane) |
| Ölçekte veritabanı | Hyperdrive üzerinden **PlanetScale** |
| Yapay zekâ | **OpenRouter**, varsayılan olarak **DeepSeek**. Modelleri **Artificial Analysis** ve kendi eval'lerinle seç |
| Hacimde özel YZ iş akışları | **Vast.ai** / **RunPod** GPU'ları (ASR, görsel üretimi, kendi sunucunda LLM'ler). Sadece modeller; kontrol Cloudflare'de kalır |
| Ödemeler | **Superwall** (iOS/Android) · **Stripe** (web) |
| Analitik + hatalar | **Tinybird** |
| İstemciler | iOS için **SwiftUI** · Android için **React Native** veya **Kotlin** · Web için **React + Vite** |
| Kodlama | **Claude Code** (en yüksek performans) · **OpenCode + DeepSeek** (verimlilik) |

4. **Kullanma:** Vercel, Netlify, Lovable, Bolt, v0, Replit (hosting), Bubble, FlutterFlow, Firebase, Supabase, Heroku, Render, Railway, AWS Amplify, Clerk, Auth0, Sentry, PostHog, Next.js, Hono, Drizzle, Prisma. Stack bir şeyi yapamıyorsa dur ve sor.
5. Bağımlılık eklemeden önce sor. Platform API'lerini tercih et (fetch, SQL, CSS değişkenleri, SwiftUI).
6. Tüm sunucu mantığı Cloudflare'de çalışır. Anahtarlar asla istemcilere gitmez.
7. Önce staging. Üretim verisine asla dokunma, üretim deploy'u veya migration'ı çalıştırma.
8. Bitti demeden önce: kontrolleri ve testleri çalıştır ve çalışan uygulamaya bak.
9. Hızlı geliştir (bölüm 01): 1. günde çekirdek döngüyü uçtan uca kur, henüz yapılmayanı sahte veriyle doldur, akışları referanslardan kopyala, her gün TestFlight'a gönder, diğer fikirleri `docs/later.md` dosyasına park et.

## Aşamalara göre bölümler

| Aşama | Oku |
|---|---|
| 0 Niş | [00 · Nişini bul](playbook/00-find-your-niche.md), [12 · Maliyetler](playbook/12-costs.md) |
| 1 Brief | [09 · Tasarım ve UX](playbook/09-design-ux.md), [11 · Dağıtım](playbook/11-distribution.md) |
| 2 Repo | [01 · Ajanlarla geliştirme](playbook/01-building-with-agents.md) |
| 3 Backend | [02 · Backend](playbook/02-backend-cloudflare.md), [03 · Veritabanı](playbook/03-database.md) |
| 4 Kimlik doğrulama | [04 · Kimlik doğrulama](playbook/04-auth.md) |
| 5 Yapay zekâ | [05 · Yapay zekâ](playbook/05-ai.md) |
| 6–7 İstemciler | [06 · İstemciler](playbook/06-clients.md) |
| 8 Ödemeler | [07 · Ödemeler ve fiyatlandırma](playbook/07-payments-pricing.md) |
| 9 Analitik | [08 · Analitik ve hatalar](playbook/08-analytics-observability.md) |
| 11 Elde tutma | [10 · Elde tutma](playbook/10-retention.md) |
| 12 Lansman | [13 · Güvenlik ve uyumluluk](playbook/13-security-privacy-compliance.md) |
| 13–14 Büyüme | [11 · Dağıtım](playbook/11-distribution.md), [12 · Maliyetler](playbook/12-costs.md) |

Şablonlar [`templates/`](templates/) klasöründe: `AGENTS.app.md`, `worker.ts`, `auth.ts`, `wrangler.jsonc`, `dev.vars.example`. Hafızana değil, bağlantılı dokümanlara güven. Cloudflare'in ajan dizini: <https://developers.cloudflare.com/llms.txt>.

---

## Kontrol listesi

Uygulamanın `docs/progress.md` dosyasına kopyala. Her aşamadan sonra güncelle ve göster.

### Aşama 0: Nişi bul ve doğrula (1–7 gün) · GATE A

- [ ] **[AGENT]** Tek bir mesajda sor: Kimleri tanıyorsun ya da hangi gruplara dahilsin? ChatGPT'ye ne yapıştırıyorlar? Neyden şikâyet ediyorlar? Hangi uygulamalara para ödüyorlar?
- [ ] **[AGENT]** 3 niş öner (bölüm 00): tek cümlelik tanım, 2–3 referans uygulama, alan adı riskleri, puan kartı (7 kriter, her biri 1–5).
- [ ] **[AGENT]** En iyi aday için: rakiplerin 1–3★ App Store yorumlarını oku, 10 kısa video kancası yaz, bir bekleme listesi sitesi taslağı hazırla (Worker + D1).
- [ ] **[HUMAN]** Videoları ve bekleme listesini bir hafta boyunca yayınla.
- [ ] **[AGENT]** Bölüm 12'deki birim ekonomiyi insanın fiyatıyla hesapla.
- **Gate A, sadece şu koşullarda geliştir:** puan kartı ≥ 25/35 ve hiç 1 yok · talep sinyali (kaydetmeler, paylaşımlar, "bu hangi uygulama?", ziyaretçilerin ≥ %10'u bekleme listesine katılıyor) · indirme başına gelir (bölüm 12) indirme başına maliyetin çok üzerinde.

### Aşama 1: Brief

- [ ] **[AGENT]** Referans arayüz (bölüm 09): App Store Search API ile kategorinin liderleri, ekran görüntüleri `docs/references/` klasörüne, Mobbin ve Screens Design'dan akışlar, her biri için bir inceleme (teardown). Her ekran için bir referans.
- [ ] **[AGENT]** `docs/brief.md`: tek cümlelik tanım, çekirdek eylem, "aha" anı, onboarding taslağı, paywall yeri, fiyat (varsayılan **$30/yıl, 3 günlük deneme**), 2–3 referans uygulama, alan adı riskleri, dağıtım planı (bölüm 11), maliyet tahmini (bölüm 12).
- **Bitti sayılır:** insan brief'i onayladığında.

### Aşama 2: Hesaplar ve repo

- [ ] **[HUMAN]** Hesapları oluştur (sadece gerekenleri gönder):
  [Cloudflare](https://dash.cloudflare.com/sign-up) (Workers Paid + alan adı) · [GitHub](https://github.com) · [OpenRouter](https://openrouter.ai) (kredi + anahtar) · [Apple Developer](https://developer.apple.com/programs/enroll/) (önce başlat; günler sürer) + [Small Business Program](https://developer.apple.com/app-store/small-business-program/) · [Google Play Console](https://play.google.com/console/signup) · [Superwall](https://superwall.com) · [Stripe](https://dashboard.stripe.com/register) · [Tinybird](https://www.tinybird.co)
- [ ] **[HUMAN]** `npx wrangler login` ve `gh auth login` komutlarını çalıştır.
- [ ] **[AGENT]** İskeleti kur: `apps/api` (`templates/worker.ts` + `templates/wrangler.jsonc` tabanlı), `apps/web` (`npm create cloudflare@latest -- apps/web --framework=react`), `apps/ios`, `apps/android`, `docs/decisions`. `templates/AGENTS.app.md` dosyasını `AGENTS.md` olarak kopyala ve doldur; içinde `@AGENTS.md` olan bir `CLAUDE.md` ekle. Kök script'ler: `dev`, `check`, `test`, `deploy:staging`, `deploy:production`. Gitignore: `.dev.vars*`, `.wrangler`, `node_modules`, `DerivedData`.
- **Bitti sayılır:** `bun run check && bun test` geçtiğinde ve ilk commit push edildiğinde.

### Aşama 3: Backend + veritabanı

- [ ] **[AGENT]** Staging ve production için D1, KV, R2; kimlikler `wrangler.jsonc` içinde.
- [ ] **[AGENT]** Migration'lar (düz SQL, bölüm 03): Better Auth tabloları, `entitlements`, `usage_ledger`, çekirdek tablolar.
- [ ] **[AGENT]** `GET /health`, Tinybird'e `error` olayı gönderen JSON hataları, `WEB_ORIGIN` için CORS. Staging'e deploy et.
- **Bitti sayılır:** `curl https://api-staging.<domain>/health` 200 döndüğünde ve migration'lar staging'de uygulandığında.

### Aşama 4: Kimlik doğrulama

- [ ] **[AGENT]** Şablondan `auth.ts`: anonim, Apple (yerel idToken), Google, sihirli bağlantı, bearer.
- [ ] **[HUMAN]** Apple Services ID + anahtarı ve Google OAuth istemcisini oluştur; gizli değerleri `wrangler secret put` ile ayarla (ajan komutları verir).
- [ ] **[AGENT]** Uygulama içinden hesap silme, `/api/auth/*` için hız sınırı, e-posta kaydında Turnstile.
- **Bitti sayılır:** staging'de: anonim giriş, Apple veya Google bağlama, web'de çerezler, yerelde bearer, hesap silme çalıştığında.

### Aşama 5: Yapay zekâ

- [ ] **[HUMAN]** Bir AI Gateway oluştur; `OPENROUTER_API_KEY` değerini `wrangler secret put` ile ayarla.
- [ ] **[AGENT]** `ai.ts`: AI Gateway üzerinden DeepSeek, streaming, zaman aşımı + yedek model, maliyetli `ai_call` olayı, sunucu tarafı kotalar (deneme vs. abone).
- [ ] **[AGENT]** Modelleri Artificial Analysis ile seç (bölüm 05): her görev için (metin, görsel, video, konuşma) listenin üst sıralarına yakın en ucuzu, sonra eval.
- [ ] **[AGENT]** `evals/`: 20+ gerçek girdi ve bir puanlama script'i. Daha pahalı bir modeli sadece DeepSeek eval'lerde başarısız olursa kullan.
- **Bitti sayılır:** çekirdek özellik staging'de stream ettiğinde, `ai_call` olayları maliyeti gösterdiğinde ve kota limit aşan çağrıları engellediğinde.

### Aşama 6: Web uygulaması

- [ ] **[AGENT]** Önce tasarım token'ları (bölüm 09), sonra açılış sayfası, çekirdek özellik, ayarlar (hesap silme dahil), **test modunda** Stripe checkout.
- **Bitti sayılır:** staging'i ziyaret eden biri telefon genişliğinde sayfaya gelebildiğinde, çekirdek eylemi deneyebildiğinde, giriş yapabildiğinde ve checkout'a ulaşabildiğinde.

### Aşama 7: iOS (sonra Android)

- [ ] **[AGENT]** SwiftUI: onboarding, çekirdek özellik, ayarlar, Sign in with Apple → Better Auth, API istemcisi, Superwall yerleşimleri (`onboarding_end`, `feature_gate`, `settings_upgrade`).
- [ ] **[HUMAN]** App Store Connect'te uygulamayı ve **ücretsiz denemeli $29,99/yıl aboneliği** oluştur; Superwall'u bağla; Xcode'a giriş yap.
- [ ] **[AGENT]** Android (Kotlin veya React Native), aynı akışlar.
- **Bitti sayılır:** Simulator staging'e bağlanıp çalıştığında, onboarding tamamlandığında, paywall göründüğünde ve bir **sandbox** denemesi `entitlements` tablosuna yazıldığında.

### Aşama 8: Ödemeler ve yetkiler (entitlements)

- [ ] **[AGENT]** `/webhooks/stripe` ve `/webhooks/superwall`: doğrulanan imzalar, idempotent yazımlar. Tek Pro kontrolü `GET /me/entitlements`.
- [ ] **[AGENT]** Paywall açıklamaları, Restore Purchases, deneme bitiş hatırlatıcısı.
- **Bitti sayılır:** web'de test satın alımı ve iOS sandbox satın alımı, aynı kullanıcı için iki platformda da Pro'yu açtığında.

### Aşama 9: Analitik ve hatalar

- [ ] **[AGENT]** `POST /events` → Queue → Tinybird; bölüm 08'deki olaylar her istemciden gelsin, `error` dahil.
- [ ] **[AGENT]** Tinybird pipe'ları ve panoları: huni (deneme başlatma %, deneme → ücretli %), gelir, D1/D7/D30 elde tutma, abone başına YZ maliyeti, hata oranı. Hata ve harcama artışlarında Cron uyarısı.
- **Bitti sayılır:** staging'de baştan sona bir denemede tüm olaylar göründüğünde ve bilerek atılan bir test hatası Tinybird'e düştüğünde.

### Aşama 10: Onboarding, paywall ve cila

- [ ] **[AGENT]** Eksiksiz onboarding hunisi (bölüm 09), brief'teki referans uygulamalar örnek alınarak.
- [ ] **[AGENT]** Yükleniyor, boş ve hata durumları, haptikler, animasyon, karanlık mod, Dynamic Type, VoiceOver.
- [ ] **[HUMAN]** Gerçek bir telefonda kullan. Zevk kararı insanın.
- **Bitti sayılır:** insan cihazda onay verdiğinde.

### Aşama 11: Elde tutma

- [ ] **[AGENT]** İlk başarıdan sonra push (doğrudan APNs/FCM), seriler, uygunsa widget, yaşam döngüsü e-postası (hoş geldin, deneme bitiyor, geri kazanma), başarıdan sonra yorum istemi.
- **Bitti sayılır:** staging kullanıcısına hoş geldin e-postası ve test push'u gittiğinde ve deneme hatırlatıcısı zamanlandığında.

### Aşama 12: Lansman

- [ ] **[AGENT]** Bölüm 13 uyumluluk tablosu, mağaza sayfası (bölüm 11 ASO kontrol listesi), gizlilik etiketleri.
- [ ] **[HUMAN]** Gizlilik Politikası ve Kullanım Şartları'nı yayınla, ekran görüntülerini yükle, incelemeye gönder, üretim deploy'unu çalıştır (ajan komutları ve geri alma planını hazırlar).
- **Bitti sayılır:** uygulama onaylandığında ve üretim sağlık kontrolü yeşil olduğunda.

### Aşama 13: İlk 1.000 indirme

- [ ] **[AGENT]** Paylaşım kartları, davetler, universal link'ler, 30 günlük içerik planı (5 format × günlük paylaşım), içerik üretici brief'i, lansman paylaşımları (X, LinkedIn).
- [ ] **[AGENT]** Ulaşım listesi (bölüm 11): [SideShift](https://apps.apple.com/us/app/sideshift-earn-money/id6481115809) ve [Trybe](https://apps.apple.com/us/app/trybe-creators/id6759299465) üzerindeki içerik üreticileri, ayrıca Instagram ve TikTok'taki niş etkileyiciler ve meme sayfaları. DM ve brief taslakları hazırla, her birine bir takip bağlantısı.
- [ ] **[HUMAN]** Her gün paylaş, DM'leri gönder, 10+ içerik üreticisiyle anlaş, lansmanı yap.
- **Bitti sayılır:** içerik yayında ve takip bağlantıları indirme gösterdiğinde. Sonra deneme ve ücretli dönüşüm oranlarını %30 / %30 kıyasıyla karşılaştır.

### Aşama 14: Kâra büyüme (haftalık)

- [ ] **[AGENT]** Haftalık rapor: indirmeler, deneme başlatma %, deneme → ücretli %, gelir, abone başına YZ maliyeti, D7/D30 elde tutma, en sık hatalar, en iyi ve en kötü içerik.
- [ ] **[AGENT]** Yorumlardan ve destekten yola çıkarak bir onboarding veya paywall deneyi ve bir ürün iyileştirmesi öner.
- [ ] **[AGENT]** Bir YZ iş akışının faturası (LLM, ASR, görsel üretimi) büyük ve istikrarlı hale geldiğinde, maliyet hesabı ve otomatik API yedeğiyle **Vast.ai / RunPod** GPU'larına taşımayı öner (bölüm 05).
- [ ] **[HUMAN]** İşleyeni ölçekle: daha fazla içerik üreticisi ve sayfa, sonra ücretli reklamlar.

---

## Rapor formatı (her aşamanın sonunda)

```
Aşama N: <ad>: ✅ bitti | ⚠️ kısmen bitti | ⛔ engellendi
Yapılan: <ne değişti>
Doğrulanan: <çalıştırdığın tam kontroller ve sonuçları>
Sıra sende: <bağlantılarla numaralı insan adımları> ya da "yok, Aşama N+1'e geçiyorum"
Para: <yeni yinelenen maliyet> · <huni sayıları, Aşama 13'ten itibaren>
```

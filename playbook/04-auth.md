# 04 · Kimlik doğrulama: Cloudflare'de Better Auth

> **Varsayılan:** [Better Auth](https://www.better-auth.com), Worker'ındaki bir kütüphane; kullanıcıları D1'de saklar (`database: env.DB`). Önce anonim, sonra Apple, Google veya e-posta bağlantısı.
> **Ajan: bunu oku** giriş, oturumlar, hesap bağlama veya hesap silme geliştirirken.

## Eklentiler

| Özellik | Ne kullan |
|---|---|
| [`anonymous`](https://www.better-auth.com/docs/plugins/anonymous) | Kayıt olmadan uygulamayı kullan; bağlanınca veriler taşınır |
| [Apple](https://www.better-auth.com/docs/authentication/apple) yerel `idToken` | iOS'ta tek dokunuşla Sign in with Apple |
| [Google](https://www.better-auth.com/docs/authentication/google) `idToken` | Android ve web |
| [`magicLink`](https://www.better-auth.com/docs/plugins/magic-link) | Cloudflare Email Service ile şifresiz e-posta |
| [`bearer`](https://www.better-auth.com/docs/plugins/bearer) | Yerel uygulamalar için token oturumları (web çerez kullanır) |
| `user.deleteUser` | Uygulama içinden hesap silme (Apple bunu zorunlu tutar) |

## Kurulum

1. `bun add better-auth`
2. [`templates/auth.ts`](../templates/auth.ts) dosyasını `apps/api/src/auth.ts` olarak kopyala.
3. Auth tablolarını D1 migration'ı olarak ekle: geçici bir yerel SQLite yapılandırmasına karşı `npx @better-auth/cli generate` çalıştırıp `user`, `session`, `account`, `verification` için SQL al; `migrations/0001_auth.sql` olarak kaydet; `wrangler d1 migrations apply` ile uygula. Ya da korumalı bir staging rotasından bir kez `better-auth/db/migration` içindeki `getMigrations` fonksiyonunu çağır. ([dokümanlar](https://www.better-auth.com/docs/concepts/database))
4. Rotaya bağla:
   ```ts
   if (url.pathname.startsWith("/api/auth/")) return auth.handler(request);
   const session = await auth.api.getSession({ headers: request.headers });
   ```
5. Gizli değerler: `wrangler secret put BETTER_AUTH_SECRET` (`openssl rand -base64 32`), ayrıca Apple ve Google istemci gizli değerleri.
6. `nodejs_compat` özelliğini aç (`AsyncLocalStorage` için); 2026-08-04 veya sonrası bir uyumluluk tarihiyle varsayılan olarak açıktır.

## Akışlar

**Web:** `better-auth/react` içindeki `createAuthClient` ile çerez oturumları.

**iOS, Sign in with Apple:**
```
1. İlk açılış → POST /api/auth/sign-in/anonymous → `set-auth-token` başlığını Keychain'e kaydet
2. "Sign in with Apple" (AuthenticationServices) → identityToken + ham nonce
3. POST /api/auth/sign-in/social   (Authorization: Bearer <anonim token>)
   { "provider": "apple", "idToken": { "token": "<identityToken>", "nonce": "<rawNonce>" } }
4. Yeni `set-auth-token` değerini kaydet ve her istekte `Authorization: Bearer <token>` gönder
```
Apple yapılandırmasında `appBundleIdentifier` değerini ayarla; yoksa yerel token'lar `aud` kontrolünden geçmez.

**Android:** Credential Manager → Google ID token → `signIn.social({ provider: "google", idToken })`, ardından bearer.

## Kurallar

1. Önce anonim. Hesabı paywall'da veya senkronizasyon için iste. Veriyi `onLinkAccount` içinde taşı.
2. iOS'ta Google sunduğun her yerde Sign in with Apple da sun (kılavuz 4.8).
3. Uygulama içinden hesap silme (kılavuz 5.1.1(v)). `beforeDelete`, D1 satırlarını ve R2 dosyalarını siler ve Apple token'larını iptal eder.
4. Token'lar Keychain veya Keystore'da; asla UserDefaults veya SharedPreferences'ta değil.
5. `/api/auth/*` için hız sınırı koy. E-posta kaydında Turnstile kullan.
6. Yetkiler (entitlements) `user.id` üzerinden belirlenir; anonim kullanıcı hesabını bağlayınca satın alımlar taşınır.
7. Özel kripto veya oturum kodu yok. Barındırılan kimlik doğrulama sağlayıcısı yok (Clerk, Auth0, Firebase, Supabase).

## Kaynaklar

- [Better Auth dokümanları](https://www.better-auth.com/docs) · [Veritabanı (D1)](https://www.better-auth.com/docs/concepts/database) · [Apple](https://www.better-auth.com/docs/authentication/apple) · [Anonymous](https://www.better-auth.com/docs/plugins/anonymous) · [Bearer](https://www.better-auth.com/docs/plugins/bearer)
- [Sign in with Apple](https://developer.apple.com/sign-in-with-apple/) · [Android Credential Manager](https://developer.android.com/identity/sign-in/credential-manager-siwg)

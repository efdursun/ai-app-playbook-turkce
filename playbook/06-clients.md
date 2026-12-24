# 06 · İstemciler: iOS, Android, Web

> **Varsayılan:** iOS için SwiftUI, Android için React Native veya Kotlin, web için React + Vite.
> **Ajan: bunu oku** herhangi bir istemciyi geliştirirken veya değiştirirken.

## Sıra

- Tüketici YZ uygulamaları (kamera, alışkanlıklar, koçluk, inanç, öğrenme): önce iOS.
- Google üzerinden bulunan araçlar: önce web.
- Android ikinci sırada; pazarın çoğunlukla Android değilse.

## iOS: SwiftUI

- SwiftUI, `@Observable`, `async/await`. Üçüncü taraf UI kütüphanesi yok.
- SF Pro, haptikler (`sensoryFeedback`), yay animasyonları, detent'li sheet'ler, geri kaydırma.
- Widget'lar, Live Activities, App Intents, Sign in with Apple.
- Ödemeler: Superwall SDK ([07](07-payments-pricing.md)).
- Ağ iletişimi: `URLSession` + `Codable` ile tek bir `API` tipi, Keychain'den bearer token.
- Her build için TestFlight.

[SwiftUI eğitimleri](https://developer.apple.com/tutorials/swiftui) · [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) · [WWDC videoları](https://developer.apple.com/videos/) · [Hacking with Swift](https://www.hackingwithswift.com)

## Android

| Şunu seç | Ne zaman |
|---|---|
| **React Native** | Hızlı yayınlamak veya web ile kod paylaşmak istediğinde |
| **Kotlin + Jetpack Compose** | Yerel kalite istediğinde |

Play Billing için Superwall; Google girişi için Credential Manager.

[Compose dokümanları](https://developer.android.com/compose) · [Material 3](https://m3.material.io) · [React Native dokümanları](https://reactnative.dev)

## Web: Cloudflare'de React + Vite

- [Cloudflare Vite eklentisi](https://developers.cloudflare.com/workers/vite-plugin/) ile [Workers üzerinde statik varlıklar](https://developers.cloudflare.com/workers/static-assets/). API ve site tek deploy'da çıkar.
- Token'ları CSS değişkeni olarak tutan düz CSS, `fetch`, History API veya tek bir küçük router. Problemi adlandırana kadar UI kit veya state kütüphanesi yok.
- Açılış ve SEO sayfalarını statik HTML olarak prerender et.
- Next.js yok, Vercel yok ([01](01-building-with-agents.md)).

## Tüm istemciler

1. Tek API: aynı Worker.
2. Tek yetki kontrolü: `GET /me/entitlements`. Pro durumuna asla istemciler karar vermez.
3. Tek tasarım sistemi ([09](09-design-ux.md)).
4. Tek olay şeması, `POST /events` adresine gönderilir ([08](08-analytics-observability.md)).
5. Uygulama ikililerinde API anahtarı yok.
6. App Store incelemesi olmadan özellik kapatmak için uzaktan flag'ler (KV).
7. API, eski build'leri güncellemeye zorlamak için minimum desteklenen uygulama sürümünü döndürür.

# 10 · Elde tutma (retention)

> **Varsayılan:** yıllık aboneler ancak uygulama bir alışkanlık olursa yeniler.
> **Ajan: bunu oku** bildirim, seri, widget, e-posta veya geri kazanma geliştirirken.

**Alışkanlık döngüsü:** tetikleyici (her zamanki saatte push, widget, risk altındaki seri) → küçük bir eylem → ödül (ilerleme, içgörü) → yatırım (geçmiş, seriler, plan).

| Araç | Nasıl |
|---|---|
| **Push** | Worker'dan APNs ve FCM. **İlk başarıdan sonra** iste, asla açılışta değil |
| **Akıllı zamanlama** | Cron Triggers + D1'de kullanıcı başına program, kullanıcının her zamanki saatinde |
| **Seriler** | Bir seri dondurma (streak freeze) dahil et |
| **Widget'lar / Live Activities** | Ana ekranda günlük ilerleme |
| **Yaşam döngüsü e-postası** | Queues üzerinden Cloudflare Email Service: hoş geldin, 3. gün ipucu, **deneme bitiyor**, geri kazanma |
| **Yorum istemi** | Bir başarıdan sonra `SKStoreReviewController` / Play In-App Review |
| **Geri kazanma** | Superwall kampanyaları ve App Store win-back teklifleri |
| **Haftalık özet** | "Bu hafta sen…", ayrıca paylaşım kartı |

**Kurallar:** her push faydalı olsun · saat dilimlerine ve sessiz saatlere saygı göster · kullanıcı sıklığı kontrol etsin · katılımı ve push → açılma oranını ölç, metni test et · **deneme bitiş hatırlatıcısını her zaman gönder**.

## Kaynaklar

- [User Notifications (APNs)](https://developer.apple.com/documentation/usernotifications) · [WidgetKit](https://developer.apple.com/documentation/widgetkit) · [ActivityKit](https://developer.apple.com/documentation/activitykit)
- [Firebase Cloud Messaging HTTP v1](https://firebase.google.com/docs/cloud-messaging/send/v1-api) (sadece FCM, Firebase'den başka hiçbir şey değil)

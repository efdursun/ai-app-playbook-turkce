// apps/api/src/auth.ts: Worker içinde Better Auth, kullanıcıları D1'de saklar (ORM yok).
// Tablolar: playbook/04-auth.md adım 3'e bak (migrations/0001_auth.sql).
import { betterAuth } from "better-auth";
import { anonymous, bearer, magicLink } from "better-auth/plugins";
import { env } from "cloudflare:workers";
import { sendEmail } from "./email";
import { deleteUserData, moveUserData } from "./users";

export const auth = betterAuth({
  database: env.DB, // doğrudan kullanılan D1 binding'i
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  trustedOrigins: [env.WEB_ORIGIN, "https://appleid.apple.com"],

  socialProviders: {
    apple: {
      clientId: env.APPLE_CLIENT_ID,
      clientSecret: env.APPLE_CLIENT_SECRET,
      // Yerel iOS idToken girişi için gerekli (token'ın `aud` değeri bundle id'dir).
      appBundleIdentifier: env.APPLE_APP_BUNDLE_IDENTIFIER,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },

  user: {
    // App Store 5.1.1(v): hesap silme uygulama içinde bulunmalı.
    deleteUser: {
      enabled: true,
      beforeDelete: async (user) => {
        await deleteUserData(user.id); // D1 satırları, R2 dosyaları
      },
    },
  },

  plugins: [
    // Kayıt olmadan dene; hesap bağlanınca veri gerçek hesaba taşınır.
    anonymous({
      onLinkAccount: async ({ anonymousUser, newUser }) => {
        await moveUserData(anonymousUser.user.id, newUser.user.id);
      },
    }),
    // Yerel istemciler `set-auth-token` değerini okur ve `Authorization: Bearer <token>` gönderir.
    bearer(),
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await sendEmail({ to: email, subject: "Giriş bağlantınız", text: `Giriş yapmak için dokunun: ${url}` });
      },
    }),
  ],
});

# Satranç Bullet — BSM447 Dönem Ödevi

- **Öğrenci No:** B241210302
- **Konu:** K16 Satranç Liderleri (Chess.com)
- **Varyant:** c — Bullet (`https://api.chess.com/pub/leaderboards` adresindeki `live_bullet` dizisi)
- **Ek kural:** 8 — Son 5 arama: arama kutusunun altında son 5 arama çip olarak gösterilir, dokununca aynı arama tekrar yapılır.
- **Kalıcı veri yöntemi:** AsyncStorage (`@react-native-async-storage/async-storage`). Kaydedilen oyuncular `kaydedilenler`, son aramalar `sonAramalar` anahtarında JSON dizi olarak saklanır.

## Ekranlar

1. **Liste:** Bullet liderleri (sıra, kullanıcı adı, puan, avatar), büyük/küçük harf duyarsız arama, son 5 arama çipleri.
2. **Detay:** Ad, unvan, ülke (bayrak + kod), trend (↑ / ↓ / —), puan, sıra, "Profili aç" ve "Kaydet / Kaydedilenlerden çıkar" düğmesi.
3. **Kaydedilenler:** Kaydedilen oyuncular; boşken "Henüz kayıt yok".

Navigasyon: React Navigation — Bottom Tab (Liste, Kaydedilenler) + Stack (Detay) + Drawer (sol üstteki hamburger menü).

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler | Hamburger menü |
|---|---|---|---|
| <img src="screenshots/liste.jpg" width="200"> | <img src="screenshots/detay.jpg" width="200"> | <img src="screenshots/kaydedilenler.jpg" width="200"> | <img src="screenshots/menu.jpg" width="200"> |

## Bağlantılar

- **APK:** https://expo.dev/artifacts/eas/YmQ55oowFql-6QVxOKEDvvvFxrELUIWY8qxjpbftxY4.apk
- **Ekran kaydı (≤ 1 dk):** https://youtube.com/shorts/rMQxDGvFCug

## Çalıştırma

```
npm install
npm start
```

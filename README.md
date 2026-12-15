# Satranç Bullet (BSM447 Dönem Ödevi)

- **Öğrenci No:** B241210302
- **Konu:** K16 Satranç Liderleri (Chess.com API)
- **Varyant:** c - Bullet (`live_bullet`)
- **Ek Kural:** 8 - Son 5 arama (arama kutusunun altında çip olarak görünür, tıklayınca tekrar aranır)
- **Kalıcı Veri:** AsyncStorage (`kaydedilenler` ve `sonAramalar` anahtarları)

## Ekranlar

- **Liste:** Chess.com Bullet lider tablosu (sıra, kullanıcı adı, puan, avatar), büyük/küçük harf duyarsız arama ve son 5 arama çipleri.
- **Detay:** Oyuncunun adı, unvanı, ülke bayrağı ve kodu, puan trendi (↑ / ↓), puanı, sırası, profil linki ve kaydet/çıkar butonu.
- **Kaydedilenler:** Kaydedilen oyuncuların listesi (uygulama kapanıp açılınca korunur).

Navigasyon için React Navigation (Bottom Tab + Stack + sol üst menü) kullanıldı.

## Ekran Görüntüleri

| Liste | Detay | Kaydedilenler | Menü |
|---|---|---|---|
| <img src="screenshots/liste.jpg" width="200"> | <img src="screenshots/detay.jpg" width="200"> | <img src="screenshots/kaydedilenler.jpg" width="200"> | <img src="screenshots/menu.jpg" width="200"> |

## Bağlantılar

- **APK:** https://expo.dev/artifacts/eas/YmQ55oowFql-6QVxOKEDvvvFxrELUIWY8qxjpbftxY4.apk
- **Ekran Kaydı:** https://youtube.com/shorts/rMQxDGvFCug

## Kurulum ve Çalıştırma

```bash
npm install
npm start
```

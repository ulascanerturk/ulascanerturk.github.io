---
# kaynak: ulascanerturk.md §6 "Lockbox"; lockbox-mobile/docs/00-genel-bakis.md (kamuya uygun kısımlar).
# Lead onayı: 2026-10-17.
title: 'Lockbox — Çevrimdışı Parola Kasası'
summary: 'Parolaları yalnızca cihazda, uçtan uca şifreli saklayan iOS ve Android uygulaması; sunucu, hesap ve telemetri yok.'
kind: product
status: active
role: 'Tasarım ve geliştirme (bireysel proje)'
period:
  start: 2026
tech:
  - Expo
  - React Native
  - TypeScript
  - Expo Router
  - Argon2id
  - iOS Keychain
  - Android Keystore
links:
  - label: 'App Store'
    url: 'https://apps.apple.com/tr/app/lockbox-password-vault/id6823560331'
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=com.ulascanerturk.lockbox'
featured: true
order: 1
disclaimer: 'Güvenlik mimarisi burada yalnızca yüksek seviyede anlatılmıştır; uygulamanın kaynak kodu kamuya açık değildir.'
---

## Problem

Parolaları bir bulut hizmetine veya kullanıcı hesabına bağlanmadan, yalnızca kendi cihazında ve
güvenle saklama ihtiyacı.

## Çözüm

Lockbox; çevrimdışı çalışan, cihaza bağlı ve uçtan uca şifreli bir parola kasası. Sunucusu,
kullanıcı hesabı ya da telemetrisi yok; ağ isteği yapmıyor ve parolalar cihazdan hiçbir zaman
şifresiz çıkmıyor.

- Ayarlanabilir uzunluk ve karakter sınıflarıyla parola üretme, kaydetme ve kopyalama
- Ana parola ve isteğe bağlı Face ID / Touch ID / parmak izi ile kilit açma
- Arka plana geçişte ve hareketsizlikte otomatik kilit
- Kopyalanan parolanın panodan otomatik temizlenmesi
- Şifreli yedek dışa ve içe aktarma
- Açık ve koyu tema, Türkçe ve İngilizce arayüz; telefon ve tablet desteği

## Teknolojiler

Expo, React Native ve TypeScript ile geliştiriyorum; ekranlar Expo Router ile yapılandırılıyor.
Kasa, Argon2id ile ana paroladan türetilen anahtarlar ve AEAD şifrelemeyle korunuyor; cihaza bağlı
sır iOS Keychain ve Android Keystore'da tutuluyor.

## Rolüm

Ürün kapsamını, güvenlik mimarisini, arayüzü ve mağaza hazırlığını bireysel bir proje olarak
tasarlayıp geliştiriyorum.

## Durum

App Store ve Google Play'de yayında.

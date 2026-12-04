---
# kaynak: ulascanerturk.md §6 "Button Trick"; button-trick-vault design/project-overview.md,
# store/store-shared-listing.md (kamuya uygun kısımlar). Lead onayı: 2026-11-29
title: 'Button Trick — Tek Butonlu Refleks Oyunu'
summary: 'Tek büyük butonla oynanan, yönergelerin oyuncuyu kandırmaya çalıştığı refleks ve dikkat oyunu; iOS ve Android, hesap yok.'
kind: product
status: active
role: 'Tasarım ve geliştirme (bireysel proje)'
period:
  start: 2026
tech:
  - Expo
  - React Native
  - TypeScript
  - Laravel
  - MySQL
  - React
  - Vite
cover: ../../assets/projects/button-trick.png
coverAlt: 'Button Trick logosu ve "Tek buton, bir sürü tuzak" sloganı; yanında büyük pembe bir buton ve üstünde "BASMA… …ŞAKA, BAS!" yönergesi.'
links:
  - label: 'App Store'
    url: 'https://apps.apple.com/tr/app/button-trick/id6840703309'
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=com.ulascanerturk.buttontrick'
featured: true
order: 3
disclaimer: 'Uygulamanın kaynak kodu kamuya açık değildir.'
---

## Problem

Saniyeler içinde öğrenilen ama hızlı olmanın yetmediği bir mobil oyun fikri: oyuncunun yönergeyi
gerçekten okuyup okumadığını, tek bir butonla ölçmek.

## Çözüm

Button Trick, tek bir büyük butonla oynanan bir refleks ve dikkat oyunu. Ekranda kısa bir yönerge
belirir ve oyuncu doğru anda doğru şeyi yapmalıdır; yönergeler ise onu kandırmak için yazılmıştır
("BASMA… şaka, BAS!").

- Bas, basma, basılı tut, say, bekle ve bırak yönergeleri
- Kelime, sayı, renk, ritim ve hafıza tuzakları; yer değiştiren ve sahte butonlar
- Bölge bölge zorlaşan seviye yolu, seviye başına üç yıldız
- Hesap gerekmez, internetsiz oynanır
- Renk körlüğü desenleri, azaltılmış hareket, ses ve titreşim ayarları
- Türkçe ve İngilizce arayüz

## Teknolojiler

Mobil uygulamayı Expo, React Native ve TypeScript ile tek bir kod tabanı olarak geliştiriyorum.
Oyunun merkezinde saf ve deterministik bir TypeScript motoru var: seviyeleri cihazda üretiyor,
dokunuşları yönergenin ekranda göründüğü anı esas alarak değerlendiriyor ve her seviyenin
geçilebilir olduğunu bir çözücüyle kontrol ediyor. Sıralama panoları, isteğe bağlı anonim
analitik ve ilerleme yedeği için Laravel ve MySQL üzerinde bir API ile React ve Vite ile bir
yönetim paneli geliştiriyorum; bu özellikler ilk sürümde kapalı. Gelir modeli Google AdMob ile
uygulama içi reklam: ilk 10 seviye reklamsız, ödüllü reklam ise isteğe bağlı.

## Rolüm

Oyun tasarımını, oyun motorunu, mobil uygulamayı, backend'i, yönetim panelini ve mağaza
hazırlığını bireysel bir proje olarak tasarlayıp geliştiriyorum.

## Durum

App Store ve Google Play'de yayında.

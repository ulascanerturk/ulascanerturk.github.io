---
# kaynak: Kovan deposu (github.com/ulascanerturk/kovan) README ve tasarım belgeleri; metin lead
# tarafından onaylandı: 2026-12-10
title: 'Kovan — Yapay Zekâ Ajanları için Terminal'
summary: 'Birden fazla yapay zekâ kodlama ajanını farklı hesap ve modellerle yan yana çalıştırmak için yerel macOS terminali; açık kaynak.'
kind: open-source
status: active
role: 'Tasarım ve geliştirme (bireysel proje)'
period:
  start: 2026
tech:
  - Swift
  - SwiftUI
  - AppKit
  - SwiftTerm
  - SQLite (GRDB)
  - Sparkle
cover: ../../assets/projects/kovan.png
coverAlt: 'Kovan uygulama simgesi: koyu petek hücrelerinin ortasında terminal istemi taşıyan bal rengi bir altıgen; çevresinde pembe, yeşil ve mor küçük altıgenler.'
links:
  - label: 'GitHub'
    url: 'https://github.com/ulascanerturk/kovan'
  - label: 'İndir'
    url: 'https://github.com/ulascanerturk/kovan/releases'
featured: true
order: 4
---

## Problem

Claude Code ve Codex CLI gibi kodlama ajanlarını birden fazla hesap ve modelle aynı anda
çalıştırınca hangi terminalde hangi ajanın, hangi hesapla ne yaptığını ve hangisinin onay
beklediğini izlemek zorlaşıyor.

## Çözüm

Kovan, ajanların kendi komut satırı araçlarını çalıştıran yerel bir macOS terminali.

- Terminaller klasör mantığında bir sekme grupları ağacında
- Her oturumun sağlayıcısı, modeli ve hesabı her zaman görünür
- Durum (çalışıyor, onay bekliyor, tamamlandı) sekmede, grup başlığında ve bildirimlerde
- Oturumun amacı otomatik algılanıp sekme ikonuna yansıyor
- ⌘K ile terminal, model ve hesap arasında geçiş
- Hesap profilleri ajanların ayarlarını birbirinden ayırıyor
- Sağ panelde oturum bilgileri ve terminalin klasörü için bir dosya gezgini (ssh bağlantılarında da)

Kovan kendisi model çağırmaz; durumu ajanların resmî hook'larından okur.

## Teknolojiler

Kovan'ı Swift 6 ile geliştiriyorum; arayüz SwiftUI ve AppKit, terminal motoru SwiftTerm, kalıcılık
SQLite (GRDB), güncellemeler Sparkle. Developer ID ile imzalı ve Apple tarafından notarize edilmiş
olarak dağıtılıyor; kaynak kodu Apache 2.0 lisansıyla GitHub'da.

## Rolüm

Ürün tasarımını ve geliştirmesini bireysel bir proje olarak yürütüyorum.

## Durum

1.0 öncesi açık beta; macOS 14 ve Apple Silicon gerektiriyor. Sürümler GitHub Releases'tan
indirilebilir.

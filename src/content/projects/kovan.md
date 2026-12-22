---
# kaynak: Kovan deposu (github.com/ulascanerturk/kovan) README ve tasarım belgeleri; konumlandırma ve
# görseller Kovan'ın konumlandırma notundan; metin lead tarafından onaylandı: 2026-12-10, konumlandırma
# güncellemesi 2026-12-13, denetimli otomasyon paragrafı 2026-12-23
title: 'Kovan — macOS için Yapay Zekâ Kodlama Terminali'
summary: 'Claude Code ve Codex CLI oturumlarını farklı proje, hesap ve modellerle yöneten açık kaynak macOS terminali.'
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
coverAlt: 'Kovan paylaşım görseli: solda Kovan logosu ve "Ajanların için bir kovan." sloganı, altında "macOS 14+ · Apple Silicon · Açık beta"; sağda hesaba göre süzme rozetleri ve kargo-takip, odeme-gecidi sekme gruplarıyla uygulama penceresi.'
links:
  - label: 'GitHub'
    url: 'https://github.com/ulascanerturk/kovan'
  - label: 'İndir'
    url: 'https://github.com/ulascanerturk/kovan/releases/latest'
featured: true
order: 4
disclaimer: 'Kovan, desteklediği kodlama ajanlarının sağlayıcılarıyla bağlantılı resmî bir ürün değildir.'
---

**Kodlama ajanların, hesapların ve projelerin tek terminalde.**

## Problem

Bir projede iş hesabını, diğerinde kişisel hesabını kullanıyorsun. Claude Code testleri
çalıştırırken Codex bir hatayı düzeltiyor. Sıradan terminal sekmelerinde hangi oturumun hangi
hesapla ne yaptığını takip etmek zorlaşıyor. Kovan bu bilgileri terminalin kendi arayüzünde bir
araya getiriyor.

## Çözüm

Kovan, Claude Code ve Codex CLI oturumlarını farklı proje, hesap ve modellerle çalıştırdığın yerel
bir macOS terminali. Oturumlarını düzenler, durumlarını görünür kılar; kendi komut satırı
araçlarınla ve kendi hesaplarınla çalışırsın.

- **Ayrı hesap profilleri:** aynı CLI için birbirinden ayrı ayar dizinleri; her hesabın renkli
  rozeti, her oturumda model ve hesap görünür
- **Proje bazlı terminal grupları:** klasör mantığında sekme grupları ağacı; hesaba göre süzme
- **Canlı oturum durumu:** çalışıyor, onay bekliyor, tamamlandı — sekmede, grup başlığında ve
  bildirimlerde
- **Klavye odaklı gezinme:** ⌘K ile terminal, hesap, model ve açık dosyalar arasında geçiş
- **Yan yana oturumlar:** terminali bölmelere ayır; terminal ile düzenleyiciyi ya da çalışma
  dizininin git farkını gösteren Değişiklikler bölmesini birlikte gör
- **İhtiyacın olduğunda bağlam:** oturum bilgileri, dosya gezgini (ssh bağlantılarında da),
  Markdown önizlemesi ve kendi hesabı ve modeliyle çalışan ayrı bir yan asistan

Ollama ya da LM Studio ile yerel model profilleri deneysel olarak destekleniyor. Terminalin içindeki
betikler ve ajanlar `kovan` komutuyla yeni sekme ya da bölme açıp bildirim gönderebiliyor.

**Denetimli otomasyon (deneysel).** Yan asistana bir talimat verip otopilotu açtığında asistan
ajanlarını izler, sıradaki istemi yazar ve yalnızca sekme grubunun kurallarının izin verdiği
onayları verir; gerisi seni bekler. Varsayılan olarak kapalıdır ve sen kural seçene dek hiçbir şeyi
onaylamaz. Bir grup için duraklatabilir ya da tümünü bir kerede durdurabilirsin. Açıkken
terminallerindeki metin, asistan için seçtiğin hesabın sağlayıcısına gider.

![Kovan ana penceresi: solda hesaba göre süzme rozetleri ve proje sekme grupları; ortada Claude Code oturumunda bir hata düzeltmesi ve git push için bekleyen onay kartı; sağda model, hesap, bağlam penceresi ve otomatik algılanan amaç.](../../assets/projects/kovan-uygulama-ekrani.png)

![Kovan'da yan yana iki bölme: solda bir ajan oturumunun yazdığı geçiş rehberi, sağda aynı dosyanın Markdown önizlemesi; sağ panelde projenin dosya gezgini.](../../assets/projects/kovan-bolunmus-ekran.png)

## Kurulum

macOS 14 ve Apple Silicon gerekiyor; Claude Code ya da Codex CLI'ı ayrıca kurman gerekiyor.
Homebrew ile: `brew install --cask ulascanerturk/kovan/kovan`. Ya da son sürümün imzalı ve
notarize edilmiş DMG'sini GitHub Releases'tan indir.

## Gizlilik ve denetim

Kovan kendi model servisini işletmez. Kurulu ajan CLI'larını çalıştırır ve oturum durumunu
göstermek için bu araçların olaylarını kullanır. Hesap gizli bilgileri macOS Keychain'de saklanır.
Hook değişiklikleri onayına bağlıdır ve kaldırma adımları belgelenir. Kullandığın ajan sağlayıcısı,
istemleri ve bağlamı kendi politikaları kapsamında işleyebilir.

## Teknolojiler

Kovan'ı Swift 6 ile geliştiriyorum; arayüz SwiftUI ve AppKit, terminal motoru SwiftTerm, kalıcılık
SQLite (GRDB), güncellemeler Sparkle. Developer ID ile imzalı ve Apple tarafından notarize edilmiş
olarak dağıtılıyor; kaynak kodu Apache 2.0 lisansıyla GitHub'da.

## Rolüm

Ürün tasarımını ve geliştirmesini bireysel bir proje olarak yürütüyorum.

## Durum

1.0 öncesi açık beta; macOS 14 ve Apple Silicon gerektiriyor. Sürümler GitHub Releases'tan ve
Homebrew ile indirilebilir; uygulama kendini Sparkle ile güncelliyor.

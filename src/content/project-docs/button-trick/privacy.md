---
# Kaynak: button-trick-vault store/store-privacy-declarations.md (veri envanteri 1.0),
# domains/domain-privacy.md, architecture.md §17, adr/0020 ve 0021; button-trick app
# src/services/{ads,consent,scores}, src/ui/devMenu.ts, src/i18n/tr.ts (menü adları) —
# 2026-11-29'da koddan doğrulandı. Lead onayı: 2026-11-29 (ADR-014 2. ek; kapsam yalnız 1.0,
# dinamik zorluk açıklanır). Bu sayfa değişirse App Privacy ve Data safety beyanları da güncellenir.
title: 'Gizlilik Politikası — Button Trick'
description: 'iOS ve Android için Button Trick gizlilik politikası: hesap yok, ilerleme cihazda kalır; reklamlar, rıza, uygulama güncellemeleri ve haklarınız.'
updated: '2026-11-29'
---

Bu politika, iOS, iPadOS ve Android için **Button Trick** uygulamasının ("uygulama") bilgilerinizi
nasıl ele aldığını açıklar. Uygulama **Ulaşcan Ertürk** ("biz") tarafından geliştirilir ve
yayımlanır; bu politika kapsamındaki kişisel verilerin sorumlusu Ulaşcan Ertürk'tür.

## Özet

- Button Trick'te hesap veya üyelik yoktur; adınızı, e-posta adresinizi veya telefon numaranızı
  istemeyiz.
- Oyun ilerlemeniz ve ayarlarınız yalnızca cihazınızda saklanır. Uygulama bu sürümde kendi
  sunucumuza veri göndermez.
- Reklamlar **Google AdMob** tarafından sunulur. Kişiselleştirilmiş reklam yalnızca Google'ın
  rıza formunda izin verdiğinizde istenir; izni istediğiniz zaman değiştirebilirsiniz.
- Uygulama, güncellemeleri denetlemek için **Expo**'nun güncelleme hizmetine bağlanır.
- Kişisel verilerinizi satmayız.

Uygulama kendisi kişisel veri toplamasa da, aşağıda anlatılan Google ve Expo yazılımları cihaz ve
reklam verisi işler. Bu yüzden "hiç veri işlenmez" demiyoruz.

## Cihazınızda saklanan bilgiler

Aşağıdaki bilgiler yalnızca cihazınızda, uygulamanın kendi deposunda tutulur ve cihazdan çıkmaz:

- **İlerleme:** açtığınız seviyeler ve kazandığınız yıldızlar.
- **Ayarlar:** ses, titreşim, renk körlüğü desenleri, azaltılmış hareket ve dil tercihi.
- **Oyun ve reklam geçmişi sayaçları:** üst üste hatasız geçtiğiniz seviyeler, size sunulan ve
  izlediğiniz reklamların sayısı ve zamanları.

Uygulama, seviyelerin zorluğunu ve reklam tekliflerinin zamanlamasını bu oyun ve reklam geçmişine
göre cihazınızda ayarlayabilir. Bu ayar için cihaz modeliniz, ülkeniz, reklam kimliğiniz veya
ayarlarınız kullanılmaz; kayıt cihazdan çıkmaz ve kimseyle paylaşılmaz.

Bu bilgiler uygulamayı kaldırdığınızda silinir.

## Reklamlar (Google AdMob)

Reklamlar Google'ın reklam hizmeti **Google AdMob** tarafından sunulur. İlk 10 seviyede reklam
gösterilmez; sonrasında bazı seviyelerin arasında reklam gösterilir. Hata yaptığınızda isterseniz
bir ödüllü reklam izleyerek kaldığınız yerden devam edebilirsiniz; bu tamamen isteğe bağlıdır.
Yönerge ekrandayken reklam gösterilmez.

Reklam göstermek, ölçmek ve kötüye kullanımı önlemek için Google şunları işleyebilir: IP adresi ve
ondan çıkarılan yaklaşık konum; reklam kimliği (iOS'ta IDFA — yalnızca izin verirseniz; Android'de
reklam kimliği) ve uygulamaya özel cihaz tanımlayıcıları; uygulamanın açılması, dokunma ve video
izleme gibi etkileşimler; gösterilen reklamlar; çökme kayıtları ve performans gibi tanılama
verileri. Bu veriler, uygulama içindeki Google yazılımı tarafından şifreli bağlantıyla doğrudan
Google'a gönderilir ve [Google'ın gizlilik politikasına](https://policies.google.com/privacy) tabidir;
ayrıntılar için bkz.
[Google'ın iş ortağı sitelerindeki verileri nasıl kullandığı](https://policies.google.com/technologies/partner-sites).

- **Rıza:** Uygulama ilk açılışta, Google'ın rıza formuyla kişiselleştirilmiş reklam için
  izninizi ister. Formu yanıtlamadıysanız veya izin vermediyseniz yalnızca kişiselleştirilmemiş
  reklam istenir. Kişiselleştirilmemiş reklamlarda da Google, reklamı göstermek, ölçmek ve kötüye
  kullanımı önlemek için yukarıdaki teknik verileri işleyebilir.
- **Rızayı değiştirme:** **Ayarlar → Gizlilik seçenekleri** ile rıza formunu yeniden açabilir ve
  tercihinizi istediğiniz zaman değiştirebilirsiniz. Rıza tercihiniz Google'ın rıza yazılımı
  tarafından cihazınızda saklanır.
- **iOS:** rıza formunun ardından Apple'ın Uygulama İzleme Şeffaflığı (ATT) izni istenir. İzin
  vermezseniz reklam kimliğiniz kullanılmaz. Bu izni **iOS Ayarlar → Gizlilik ve Güvenlik →
  İzleme** bölümünden değiştirebilirsiniz.
- **Android:** reklam kimliğinizi **Android Ayarlar → Gizlilik → Reklamlar** bölümünden
  sıfırlayabilir veya silebilirsiniz (menü adı cihaza göre değişebilir).
- Reklamlar 13 yaş ve üzeri için uygun içerikle sınırlandırılır; kumar ve flört gibi hassas
  kategoriler engellenir.

## Uygulama güncellemeleri (Expo)

Uygulama, uyumlu bir güncelleme olup olmadığını denetlemek ve varsa indirmek için Expo'nun
güncelleme hizmetine bağlanır. Bu istekte IP adresiniz, cihaz platformu, uygulamanın çalışma
sürümü, güncelleme kanalı ve her kurulum için rastgele üretilen bir tanımlayıcı gönderilir. Bu
tanımlayıcı adınızla, reklam kimliğinizle veya başka bir hesapla ilişkilendirilmez. Veriler
[Expo'nun gizlilik politikasına](https://expo.dev/privacy) tabidir.

## İzinler ve cihaz özellikleri

- Button Trick mikrofon, kamera, konum, kişiler veya fotoğraflar için izin istemez.
- **Titreşim:** dokunsal geri bildirim içindir; Ayarlar'dan kapatılabilir.
- **İnternet:** reklamlar, rıza formu ve güncelleme denetimi için kullanılır. Oyunun kendisi
  internetsiz oynanır.
- **İzleme izni (yalnızca iOS):** yukarıdaki Reklamlar bölümüne bakın.
- Uygulamadaki **Gizlilik politikası**, **Kullanım koşulları**, **Destek** ve **Web sitesi**
  bağlantıları cihazınızın tarayıcısında bu web sitesini açar.

## Verileri işleme amaçları ve hukuki sebepler

6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve AB Genel Veri Koruma Tüzüğü (GDPR)
kapsamında veriler şu amaçlar ve hukuki sebeplerle işlenir:

- **Oyunun çalışması** (cihazdaki ilerleme, ayarlar ve oyun geçmişi): uygulamanın size sunulması
  için zorunlu olması. Bu veriler cihazınızdan çıkmaz.
- **Kişiselleştirilmiş reklam:** açık rızanız. Rızanızı istediğiniz zaman Ayarlar'dan geri
  alabilirsiniz; bu, geri almadan önceki işlemeyi etkilemez.
- **Kişiselleştirilmemiş reklam ve reklam ölçümü:** meşru menfaatimiz (uygulamanın ücretsiz
  sunulması).
- **Güncelleme denetimi:** meşru menfaatimiz (uygulamanın güncel ve hatasız sürümünün sunulması).

## Saklama süreleri

- **Cihazdaki veriler:** uygulamayı kaldırana kadar cihazınızda kalır. Bu sürümde bizim
  sunucumuzda sizinle ilgili veri saklanmaz.
- **Google ve Expo:** bu hizmetlerin işlediği veriler için kendi saklama süreleri geçerlidir.

## Paylaşım ve yurt dışına aktarım

Kişisel verilerinizi satmayız ve kendimiz kimseyle paylaşmayız. Veriler yalnızca şu taraflarca
işlenir:

- **Google (AdMob ve rıza yazılımı):** yukarıdaki Reklamlar bölümünde anlatılan veriler.
- **Expo:** yukarıdaki Uygulama güncellemeleri bölümünde anlatılan veriler.
- **Apple ve Google:** uygulamayı App Store ve Google Play üzerinden dağıtırlar; bu mağazaların
  topladığı veriler (ör. indirme ve çökme istatistikleri) onların politikalarına tabidir.
- **Yetkili kurumlar:** yalnızca yasal bir yükümlülük gerektirdiğinde.

Bu hizmet sağlayıcıların sunucuları Türkiye dışında bulunabilir. Yurt dışına aktarım, KVKK ve
GDPR'ın öngördüğü güvencelere ve gereken hâllerde açık rızanıza dayanır.

## Veri silme

- **Cihazdaki veriler:** uygulamayı kaldırdığınızda ilerlemeniz, ayarlarınız ve oyun geçmişi
  sayaçlarınız silinir.
- **Reklam verileri:** reklam kimliğinizi yukarıda anlatıldığı gibi sıfırlayabilir veya
  silebilir, kişiselleştirilmiş reklam iznini **Ayarlar → Gizlilik seçenekleri** ile geri
  alabilirsiniz. Google'daki verileriniz için Google'ın araçlarını kullanabilirsiniz.
- **E-posta ile:** sorularınız için aşağıdaki **İletişim** bölümündeki adrese yazın.

Button Trick'te hesap olmadığı ve bu sürümde sunucumuzda veri tutulmadığı için ayrıca silinecek
bir hesap veya sunucu kaydı yoktur.

## Haklarınız

KVKK'nın 11. maddesi ve GDPR kapsamında verilerinizin işlenip işlenmediğini öğrenme, bilgi
isteme, düzeltme, silme, işlemeye itiraz etme, rızayı geri alma ve (uygulanabildiği ölçüde)
taşınabilirlik haklarına sahipsiniz. Taleplerinizi aşağıdaki **İletişim** bölümündeki adrese
iletebilirsiniz; en geç 30 gün içinde yanıtlarız. Ayrıca Kişisel Verileri Koruma Kurulu'na veya
bulunduğunuz ülkedeki veri koruma otoritesine şikâyette bulunabilirsiniz.

## Çocuklar

Button Trick 13 yaş ve üzeri için tasarlanmıştır; 13 yaşından küçük çocuklara yönelik değildir ve
onlardan bilerek veri toplamaz. 13 yaşından küçük bir çocuğun veri paylaştığını düşünüyorsanız
bize yazın.

## Güvenlik

Uygulamanın reklam ve güncelleme hizmetleriyle bağlantıları HTTPS ile şifrelenir. Cihazdaki
veriler kişisel bilgi içermez. Hiçbir saklama veya aktarım yöntemi kusursuz değildir; bir güvenlik
sorunu fark ederseniz aşağıdaki **İletişim** bölümündeki adrese yazın.

## Bu web sitesi

Bu sayfa, GitHub Pages üzerinde barındırılan kişisel web sitemizde yayımlanır. Site çerez,
analitik veya izleme kullanmaz; yalnızca seçtiğiniz açık / koyu tema tercihi tarayıcınızın yerel
deposunda hatırlanır ve hiçbir yere gönderilmez. GitHub, siteyi sunmak için IP adresi gibi teknik
verileri işleyebilir; bkz.
[GitHub Gizlilik Bildirimi](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Politikadaki değişiklikler

Uygulamanın bilgileri ele alış biçimi değişirse — örneğin sıralama panoları, isteğe bağlı analitik
veya ilerleme yedeği gibi çevrimiçi özellikler açılmadan önce — bu sayfayı ve yürürlük tarihini
güncelleriz.

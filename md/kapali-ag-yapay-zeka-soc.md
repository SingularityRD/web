---
title: "Kapalı ağda yapay zekâ SOC nasıl kurulur?"
description: "Kapalı ağda (air-gapped) yapay zekâ SOC için gerekenler: yerel model, çevrimdışı lisans, güncelleme taşıma, insan onayı ve donanım hesabı. Adım adım rehber."
url: https://www.singularityrd.com/kapali-ag-yapay-zeka-soc.html
---

# İnternete kapalı ağda yapay zekâ SOC nasıl kurulur?

Yapay zekâ modelini, SOC platformunu ve tehdit istihbaratını ağın içine kurun. Güncellemeyi imzalı dosyayla taşıyın. Geri dönüşü zor her işlemi bir insan onaylasın.

Air-gapped agentic SOC · rehber

Kısaca

Test basit: interneti kesin ve bir alarm gönderin. İnceleme yine de bitiyorsa SOC gerçekten kapalı ağda çalışıyordur.

[Read in English](https://www.singularityrd.com/air-gapped-soc.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ai-soc.html)

Kurum içi çalışan bir model, veri egemenliği için iyi bir başlangıçtır. Ama tek başına SOC değildir. Alarmları birleştirmek, playbook yürütmek ve bir cihazı ağdan ayırmak için modelin SIEM, EDR ve kimlik sistemlerinizle konuşması gerekir. Bu rehber o bölümü anlatıyor.

## Ağın içinde neler olmalı?

| Parça | Ne yapar | Neyi kontrol edin |
| --- | --- | --- |
| Yerel yapay zekâ modeli | Alarmı okur, sıradaki adıma karar verir | Dışarıya hiç istek atmıyor mu? |
| SOC platformu | İnceleme, vaka ve playbook yürütür | Lisansı çevrimdışı doğruluyor mu? |
| Bağlantılar | SIEM, EDR, kimlik ve e-postayla konuşur | Yalnızca iç sistemlerle çalışabiliyor mu? |
| Tehdit istihbaratı | Bilinen saldırılarla karşılaştırır | Dosyadan yüklenebiliyor mu? |

## Bir alarmın yolu

1. SIEM alarmı platforma gönderir.
2. Ajan ilgili logları, kullanıcıyı ve cihazı sorgular.
3. Yerel model kanıtları okur, gerçek mi yanlış mı karar verir.
4. Gerçekse vaka açar ve özetini yazar.
5. Cihazı ayırmak gibi bir adım gerekiyorsa onay ister.
6. Onaylayan kişi, saat ve yapılan işlem vakaya kaydedilir.

## Ajanın sınırları nasıl çizilir?

| İşlem | Kim karar verir? |
| --- | --- |
| Log sorgulama, zenginleştirme, tekrarları ayıklama | Yapay zekâ tek başına |
| Vaka açma ve özet yazma | Yapay zekâ, örnekler kontrol edilir |
| Hesap kapatma, cihazı ağdan ayırma | Önce insan onaylar |
| Güvenlik duvarı kuralı değiştirme | İnsan onaylar, geri alma planı hazırdır |

Ajan yalnızca izin verdiğiniz araçları çağırabilmeli. Alarmın içine gizlenen bir talimat, ajana yeni yetki kazandırmamalı.

## Güncelleme nasıl taşınır?

İmzalı paketi internete bağlı bir bilgisayarda indirin. İmzayı doğrulayın, dosyayı tarayın ve kurumunuzun onaylı yöntemiyle içeri taşıyın. Önce test ortamına kurun. Bu işi takvime bağlayın, yoksa istihbarat bayatlar.

## Kaç GPU gerekir?

Tek bir dürüst cevap yok. Günlük alarm sayısı, alarm başına adım, model boyutu ve kabul ettiğiniz bekleme süresi belirler. Kendi alarmlarınızdan 1.000 tanesini yeniden oynatın, alarm başına süreyi ölçün ve en yoğun saate göre hesaplayın.

## Denetim için hangi kayıtlar tutulmalı?

- Alarmın kaynağı ve geliş saati
- Ajanın baktığı kanıtlar
- Verdiği karar ve gerekçesi
- Onaylayan kişi ve onay saati
- Yapılan işlem ve sonucu
- Kullanılan modelin sürümü

## Singularity AutoSecOps

[AutoSecOps](https://www.singularityrd.com/autosecops.html)

bulutta, kendi sunucunuzda veya tamamen kapalı ağda çalışır. 2.000’den fazla entegrasyonu vardır, lisansı çevrimdışı doğrulanır.

[Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html)

gibi yerel bir modelle log ve yazışma ağınızdan çıkmaz. KVKK, BDDK ve 7545 sayılı Kanun çalışmalarınız için denetime hazır kayıt tutar. Singularity,

[yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html)

geliştiren bir şirkettir. Singularity’nin İstanbul, Delaware (ABD) ve Seul’de (Güney Kore) ofisleri var.

## Sık sorulan sorular

### Yapay zekâ SOC internetsiz çalışır mı?

Evet. Model ve platform kendi sunucunuzdaysa çalışır. Tehdit istihbaratı ve güncellemeler dosyayla taşınır.

### Mevcut SIEM’imizi değiştirmemiz gerekir mi?

Hayır. AutoSecOps kullandığınız SIEM ve EDR’dan alarmları okur ve inceler. Aracınız yoksa kendi EDR, NDR ve SIEM sensörlerimiz var.

### Genel bir dil modeli bu iş için yeter mi?

Özet yazmak için yetebilir. Alarm incelemek için araçlara bağlanması, sınırlarının çizilmesi ve kendi alarmlarınızla test edilmesi gerekir.

### Kurum içi ile kapalı ağ aynı şey mi?

Hayır. Kurum içi, yazılımın sizin sunucunuzda çalışmasıdır. Kapalı ağ ise internet bağlantısının hiç olmamasıdır.

## Sırada ne var?

Ürün

### AutoSecOps

Her alarmı kendi ağınızın içinde inceler.

Rehber

### Yerli siber yapay zekâ

Kararı veren model nasıl seçilir?

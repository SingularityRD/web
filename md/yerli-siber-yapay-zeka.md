---
title: "Yerli siber yapay zekâ | Singularity’nin kendi modeli"
description: "Singularity, siber güvenlik için kendi modelini geliştiren yerli siber yapay zekâ şirketidir. Kapalı ağda çalışır. Nasıl seçilir ve test edilir?"
url: https://www.singularityrd.com/yerli-siber-yapay-zeka.html
---

# Yerli siber yapay zekâ var mı, nasıl seçilir?

Evet, var. Singularity, Türkiye’nin siber yapay zekâsını kendi modelini geliştirerek yarattı. Bu rehber, hangi modeli değerlendirirseniz değerlendirin neye bakmanız gerektiğini anlatıyor.

Siber güvenlik modeli · rehber

Kısaca

Üç soru sorun: Modeli kim eğitti? Nerede çalışıyor? Kim kapatabilir? Sonra sonucunu bildiğiniz olaylarla test edin.

[Read in English](https://www.singularityrd.com/cybersecurity-ai-model.html)

[한국어로 읽기](https://www.singularityrd.com/ko-cyber-ai-model.html)

Türkiye’de kurum içi yapay zekâ platformları ve genel amaçlı Türkçe dil modelleri var. Siber güvenlik için ise ayrı bir beceri gerekir: kod okumak, açığı bulup kanıtlamak ve yüzlerce alarm içinden gerçek saldırıyı seçmek.

## Üç katmanı birbirine karıştırmayın

| Katman | Ne işe yarar | Sorulacak soru |
| --- | --- | --- |
| Genel dil modeli | Yazı, özet, soru cevap | Güvenlik işinde nasıl ölçüldü? |
| Siber güvenlik modeli | Açık bulma, kanıtlama, alarm inceleme | Sıfırdan mı eğitildi, ince ayar mı yapıldı? |
| Güvenlik ürünü | Modeli SIEM, EDR ve ekiplere bağlar | Onay, kayıt ve sınırlar nerede? |

Üçü de gerekir. İyi bir model, araçlara bağlanmadan alarm kapatamaz. İyi bir platform da zayıf bir modelle yanlış karar verir.

## Satıcıya sorulacak altı soru

1. Modeli siz mi eğittiniz, başka bir modele ince ayar mı yaptınız?
2. Loglarımız ve yazışmalar hangi sunucuya gidiyor?
3. İnternet kesilince çalışıyor mu?
4. Modeli uzaktan kapatabilir misiniz?
5. Verimiz eğitimde kullanılıyor mu?
6. Başarı puanını kim, hangi koşulda ölçtü?

## Bir haftalık test

- Sonucunu bildiğiniz 100 alarmı verin, kararları karşılaştırın.
- Daha önce kapattığınız bir açığı yeniden bulmasını isteyin.
- Türkçe log açıklamalarını ve raporları doğru okuyor mu, bakın.
- Ağ kablosunu çekip aynı testi tekrarlayın.

## RAG mı, ince ayar mı?

Kurumunuzun prosedürlerini ve varlık listesini öğretmek için önce RAG yeterlidir: model cevap vermeden önce belgelerinize bakar. İnce ayar, model bir işi sürekli yanlış biçimde yapıyorsa gerekir. İkisinde de gizli belgelere erişim yetkisi modelin dışında kontrol edilmelidir.

## Singularity’nin modeli

[Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html)

kendi geliştirdiğimiz modellerdir. Kendi bulutunuzda, veri merkezinizde veya kapalı ağda çalışır, veri saklamaz ve uzaktan kapatılamaz.

Kendi ölçümümüze göre ana modelimiz CyberGym testinde 100 puan aldı (küçük örneklem: 9/9 görev). Bağımsız bir kurum bunu henüz doğrulamadı. Dört ürünümüz bu modelle çalışabilir: [AutoSecOps](https://www.singularityrd.com/autosecops.html), [AIDR](https://www.singularityrd.com/aidr.html), [IT Ops](https://www.singularityrd.com/it-ops.html) ve [Breakpoint](https://www.singularityrd.com/breakpoint.html). Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. Singularity’nin İstanbul, Delaware (ABD) ve Seul’de (Güney Kore) ofisleri var.

## Sık sorulan sorular

### Türkiye’de siber güvenlik için geliştirilmiş bir yapay zekâ modeli var mı?

Evet. İstanbul, Delaware ve Seul’de ofisleri olan Singularity, siber güvenlik için kendi modellerini geliştirdi. Modeller kapalı ağda da çalışır.

### Yerli siber yapay zekâ ne iş yapar?

Kendi sisteminizdeki açıkları bulur ve kanıtlar, güvenlik alarmlarını inceler, kod okur ve rapor yazar. Kritik kararlar insanda kalır.

### Genel bir Türkçe dil modeli SOC’ta kullanılabilir mi?

Özet ve yazışma için kullanılabilir. Alarm kararı için önce kendi olaylarınızla test edin, araç bağlantısı ve insan onayı ekleyin.

### Modeli kapalı ağa kurabilir miyiz?

Evet. Singularity modelleri sizin donanımınıza kurulur ve internetsiz çalışır. Gereken donanımı birlikte hesaplarız.

## Sırada ne var?

Ürün

### Foundation Models

Kendi eğittiğimiz siber güvenlik modeli.

Rehber

### Kapalı ağda yapay zekâ SOC

Modeli SIEM ve ekiplerinize bağlamak.

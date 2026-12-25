---
title: "AIOps nedir? Yapay zekâ ile BT operasyonları"
description: "AIOps, BT alarmlarını birleştiren, kök nedeni bulan ve düzeltmeyi öneren yapay zekâdır. Nasıl çalışır, üretimde nasıl güvenli olur, nereden başlanır?"
url: https://www.singularityrd.com/yapay-zeka-it-operasyonlari.html
---

# AIOps nedir, yapay zekâ BT arızasını nasıl çözer?

AIOps, dağınık BT alarmlarını tek olayda toplayan, kök nedeni kanıtıyla bulan ve onayınızla düzelten yapay zekâ destekli BT operasyonudur.

AIOps · rehber

Kısaca

Yapay zekâya üretimin anahtarını vermeyin. Araştırmayı o yapsın, düzeltmeyi sizin onayladığınız listeden seçsin, büyük adımda insan beklesin.

[한국어로 읽기](https://www.singularityrd.com/ko-aiops.html)

Gece üçte veritabanı yavaşlar. Beş ayrı araçtan elli alarm gelir. Nöbetçi mühendis önce hangisinin asıl sorun olduğunu bulmaya çalışır. Çoğu zaman bulmak, düzeltmekten uzun sürer.

## AIOps ne yapar?

1. **Toplar.** Aynı sorundan gelen alarmları tek olayda birleştirir.
2. **Araştırır.** Log, metrik ve son değişikliklere bakar.
3. **Nedenini yazar.** Her iddiayı bir kanıta bağlar, kanıtlayamadığını söyler.
4. **Düzeltme önerir.** Önce deneme çalıştırması gösterir.
5. **Doğrular.** Servis gerçekten düzeldi mi, ölçer. Düzelmediyse geri alır.

## İzleme, betik ve AIOps farkı

|   | İzleme aracı | Hazır betik | AIOps |
| --- | --- | --- | --- |
| Ne der | “Bir şey bozuk” | Hiçbir şey, çalışır | “Şu yüzden bozuk, şöyle düzelir” |
| Yeni bir sorunda | Alarm verir | İşe yaramaz | Araştırır |
| Riskli adımda | Karışmaz | Sormadan yapar | İnsana sorar |

## Üretimde yapay zekâ nasıl güvenli olur?

- Yapay zekâ kendi komutunu yazmasın, onaylı listeden seçsin.
- Listede olmayan sunucuya dokunamasın.
- Büyük etkili adım her zaman bir insanı beklesin.
- İsteyen kişi kendi isteğini onaylayamasın.
- Tek düğmeyle bütün otomasyon durabilsin.
- Log satırına gizlenmiş bir talimat komut sayılmasın.

## Nereden başlanır?

Önce yalnızca izletin: yapay zekâ nedeni yazsın, ekibiniz haklı mı baksın. Güven oluşunca öneri moduna, sonra test ortamında uygulamaya, en son da küçük ve geri alınabilir işlerde otomatiğe geçin.

## Singularity bunu nasıl yapıyor?

[IT Ops](https://www.singularityrd.com/it-ops.html)

, yapay zekâ nöbetçi mühendisidir. Zabbix, Datadog, Grafana ve Splunk gibi elinizdeki araçları okur, alarmları tek olayda toplar, kök nedeni kanıtıyla yazar. Düzeltmeyi yalnızca onayladığınız katalogdan seçer ve her adımı değiştirilmesi belli olan bir kayda yazar.

Bulutta, kendi sunucunuzda veya internetsiz ağda, yerel bir modelle çalışır. Arayüzü Türkçe ve İngilizcedir. Baştan rakam sözü vermeyiz, kazancı denemede sizin olaylarınızla birlikte ölçeriz. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### AIOps sistem yöneticisinin yerini alır mı?

Hayır. Alarm ayıklama ve araştırma yükünü alır. Riskli kararları, kuralları ve onaylı düzeltme listesini insanlar belirler.

### Yapay zekâ üretimde yanlış bir komut çalıştırabilir mi?

IT Ops komut yazamaz. Yalnızca onaylı katalogdan seçer, listede olmayan sisteme dokunamaz ve büyük etkili işlemlerde insan onayı bekler.

### Mevcut izleme araçlarımızı değiştirmemiz gerekir mi?

Hayır. IT Ops elinizdeki izleme araçlarını okur, Jira veya ServiceNow’da kayıt açar ve onayı Teams veya Slack’ten ister.

### Loglardaki kişisel veri yapay zekâya gider mi?

IT Ops şifreleri, adları ve adresleri metin yapay zekâya ulaşmadan maskeler. Yerel modelle kurulursa hiçbir şey ağınızdan çıkmaz.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### IT Ops

Gece nöbetini tutan yapay zekâ mühendisi.

Rehber

### Agentic SOC rehberi

Aynı fikrin güvenlik alarmlarındaki hali.

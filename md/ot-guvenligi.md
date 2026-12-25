---
title: "OT güvenliği nedir? Fabrika ve SCADA güvenliği"
description: "OT güvenliği; fabrika, enerji ve su tesislerindeki PLC ve SCADA sistemlerini korur. BT’den farkı, pasif izleme, 7545 ve ilk 30 gün için adımlar."
url: https://www.singularityrd.com/ot-guvenligi.html
---

# OT güvenliği nedir, üretimi durdurmadan nasıl sağlanır?

OT güvenliği, makineleri çalıştıran PLC, SCADA ve endüstriyel ağları, üretimi durdurmadan siber saldırıya karşı korumaktır.

Endüstriyel siber güvenlik · rehber

Kısaca

Önce görün, sonra bölün, en son engelleyin. Makineye tek paket göndermeyen pasif izleme, üretimi riske atmadan başlamanın yoludur.

[Read in English](https://www.singularityrd.com/ot-security.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ot-security.html)

OT, operasyonel teknoloji demektir: dolum hattını, trafo merkezini veya su pompasını çalıştıran sistemler. Buradaki bir saldırı veri çalmakla kalmaz, üretimi durdurur. 2025’te bir siber saldırı Jaguar Land Rover fabrikalarını yaklaşık beş hafta durdurdu.

## BT güvenliği ile OT güvenliğinin farkı

|   | BT (ofis) | OT (fabrika) |
| --- | --- | --- |
| Öncelik | Gizlilik | Süreklilik ve can güvenliği |
| Cihaz ömrü | Birkaç yıl | On yıllar |
| Güncelleme | Her ay | Planlı duruşta |
| Aktif tarama | Olağan | Cihazı durdurabilir |
| Dil | HTTP, DNS | Modbus, S7comm, DNP3, PROFINET |

## Neden pasif izleme?

Eski bir PLC, beklemediği bir paket yüzünden durabilir. Pasif izleme, ağ anahtarının yansıtma (SPAN) portundan veya bir TAP cihazından sadece dinler. Makineye hiçbir şey göndermediği için üretime yük bindirmez.

## İlk 30 gün

1. **Dinlemeye başlayın.** En kritik hatta bir sensör bağlayın.
2. **Envanteri çıkarın.** Kaç PLC var, kim kiminle konuşuyor?
3. **Geçişleri bulun.** Ofis ağından veya internetten sahaya gelen trafik var mı?
4. **Uzaktan erişimi listeleyin.** Hangi bakım firması, ne zaman bağlanıyor?
5. **PLC’ye program yüklenince haber alın.** En önemli tek alarm budur.
6. **Olay planı yazın.** Hattı durdurma kararını kim verir?

## 7545 sayılı kanun ve kayıt

7545 sayılı Siber Güvenlik Kanunu siber olayların gecikmeden bildirilmesini ister. Bildirebilmek için ne olduğunu bilmek gerekir. Ham paket kaydı, “hangi cihaz, hangi komutu, ne zaman gönderdi?” sorusunun cevabıdır. Hukuki yorum için danışmanınıza başvurun.

## Singularity bunu nasıl yapıyor?

[Sonar](https://www.singularityrd.com/sonar.html)

fabrika ağının güvenlik kamerasıdır. Cihazları trafikten tanır, Modbus, S7comm, DNP3, PROFINET, OPC UA ve daha fazla endüstriyel dili okur, her komutu hedef adresine kadar kaydeder. Her olaya 0 ile 100 arasında önem puanı verir.

Merkezi bulutta veya kendi sunucunuzda çalışır. Kurum içi kurulum internetsiz çalışır ve veriniz sahada kalır. Sonar trafiği engellemez, kararı ekibiniz verir. Seri protokolleri ve şifreli trafiğin içini okumaz. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### OT, ICS ve SCADA aynı şey mi?

Hayır. OT makineleri çalıştıran bütün teknolojidir. ICS bunun kontrol sistemleri kısmıdır. SCADA ise geniş sahaları uzaktan izleyen ve yöneten bir ICS türüdür.

### OT izleme üretimi yavaşlatır mı?

Pasif izleme yavaşlatmaz. Sonar yalnızca dinler, PLC’ye, HMI’ye veya başka bir makineye tek bir paket göndermez.

### Güvenlik duvarımız var, yetmez mi?

Güvenlik duvarı trafiğin geçtiğini görür ama hangi cihazın hangi komutu gönderdiğini kaydetmez. Bir olaydan sonra sorulan soru budur.

### İnternetsiz bir tesiste çalışır mı?

Evet. Sonar kendi sunucunuzda çalışır. Kapalı tesislerde tehdit bilgisi ve kurallar dosyadan yüklenir.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### Sonar

Fabrika ağınızı makineye dokunmadan dinler.

Rehber

### Robot güvenliği

Sahadaki robotu kimin yönettiğini bilin.

---
title: "Yapay zekâ ile sızma testi (AI pentest) rehberi"
description: "Yapay zekâ ile sızma testi, izinli bir saldırganın işini her sürümde tekrarlar. Klasik pentest ve tarayıcıdan farkı, sınırları ve satıcıya sorulacak sorular."
url: https://www.singularityrd.com/yapay-zeka-sizma-testi.html
---

# Yapay zekâ ile sızma testi nedir, nasıl çalışır?

Yapay zekâ ile sızma testi, yazılı izninizle sisteminize gerçek bir saldırgan gibi saldıran, bulduğu açığı kanıtlayan ve düzeltme öneren yapay zekâ testidir.

AI pentest · rehber

Kısaca

Yılda bir yapılan testin arasındaki aylar boş kalır. Yapay zekâ o boşluğu doldurur. Kural basit: kanıtı olmayan bulgu, bulgu değildir.

[Read in English](https://www.singularityrd.com/ai-penetration-testing.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ai-pentest.html)

Sızma testi, sisteminize sizin izninizle yapılan kontrollü bir saldırıdır. Sorun şu: test yılda bir yapılır, kod ise her hafta değişir. Testten bir gün sonra yayına alınan açık, bir sonraki teste kadar orada durur.

## Zafiyet taraması, klasik sızma testi ve yapay zekâ ile test

|   | Zafiyet taraması | Klasik sızma testi | Yapay zekâ ile sızma testi |
| --- | --- | --- | --- |
| Ne sıklıkta | Sürekli | Yılda bir veya iki | Her sürümde |
| Ne verir | Uzun bir ihtimal listesi | Kanıtlı rapor | Kanıtlı bulgu ve düzeltme önerisi |
| Açıkları zincirler mi | Hayır | Evet | Evet |
| İş mantığını anlar mı | Hayır | En iyisi | Kısmen |
| Resmî denetime yeter mi | Hayır | Yetkili firma yaptıysa evet | Destekler, yerine geçmez |

## Nasıl çalışır?

1. **Kapsam yazılır.** Hangi adreslere saldırılacağını siz imzalarsınız.
2. **Keşif yapılır.** Kod ve çalışan uygulama birlikte okunur.
3. **Saldırı denenir.** Yapay zekâ bir açığı bulunca gerçekten sömürmeyi dener.
4. **Kanıt toplanır.** İstek, cevap ve adımlar kaydedilir.
5. **Düzeltme önerilir.** Küçük bir yama yazılır, ekibiniz inceler.
6. **Yeniden saldırılır.** Aynı saldırı artık çalışmıyorsa bulgu kapanır.

## Güvenli mi?

Doğru kurulduğunda evet. Yazılı kapsam dışına çıkamamalı, adım ve harcama sınırı olmalı, araçlar yalıtılmış bir ortamda çalışmalı ve her adım kayda geçmeli. İzinsiz test Türkiye’de suçtur. Bu yüzden ilk adım her zaman yazılı izindir.

## Yapay zekâ uygulamalarına da sızma testi gerekir

Sohbet botları ve ajanlar yeni bir saldırı yüzeyidir. Klasik test çoğu zaman bunlara bakmaz. Gizli talimatla kandırma, sır sızdırma ve ajana yasak bir aracı çağırtma ayrıca denenmelidir.

## Satıcıya sorulacak sekiz soru

1. Bulguyu kanıtlıyor mu, yoksa sadece tahmin mi ediyor?
2. Kapsam dışına çıkmasını ne engelliyor?
3. Kodum ve bulgularım nereye gidiyor?
4. İnternetsiz ağda çalışabiliyor mu?
5. Düzeltmeyi aynı saldırıyla tekrar test ediyor mu?
6. Canlı sistemi yavaşlatır mı, sınırı var mı?
7. Sohbet botu ve MCP sunucusu test edebiliyor mu?
8. Raporu denetçiye verebilir miyim?

## Singularity bunu nasıl yapıyor?

[Breakpoint](https://www.singularityrd.com/breakpoint.html)

, kodunuza, web uygulamanıza, API’lerinize ve yapay zekâ uygulamalarınıza her sürümde saldıran yapay zekâ sızma test uzmanıdır. Bir açığı ancak yeniden üretebildiğinde bulgu sayar. Düzeltmeyi önerir ve aynı saldırıyla tekrar dener.

Bulutta veya kendi Linux ya da Apple Silicon makinenizde çalışır. Kendi modelinizle, internete hiç bağlanmadan da kurulabilir. Kapsam dışındaki adresleri reddeder ve ekibiniz onaylamadan hiçbir kodu birleştirmez.

Breakpoint, mevzuatın istediği yetkili sızma testinin yerine geçmez. O testi kısaltır ve iki test arasındaki süreyi kapatır. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### Yapay zekâ sızma test uzmanlarının yerini alır mı?

Hayır. Tekrar eden işi üstlenir ve her sürümü dener. İş mantığı hataları, sosyal mühendislik ve resmî denetim için uzman gerekir.

### Yapay zekâ ile sızma testi yasal mı?

Sistemin sahibinden yazılı izin varsa evet. İzinsiz yapılan test suçtur. Breakpoint yalnızca yazılı kapsamdaki hedefleri test eder, diğer adresleri reddeder.

### Bulgular yanlış alarm olabilir mi?

Breakpoint, yeniden üretilemeyen bir şüpheyi bulgu saymaz. Ekibinize gelen her bulgunun isteği, cevabı ve kanıtı vardır.

### Sızma testi kurumun içinde, internetsiz yapılabilir mi?

Evet. Breakpoint kendi sunucunuzda, yerel bir modelle ve dışarıya hiç bağlanmadan çalışabilir.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### Breakpoint

Saldırır, kanıtlar, düzeltir, yeniden saldırır.

Rehber

### Kod güvenliği taraması

Açığı daha yazılırken yakalayın.

---
title: "Kriptografik envanter ve CBOM nasıl hazırlanır?"
description: "Kriptografik envanter, yazılımınızda hangi şifrelemenin nerede kullanıldığının listesidir. CBOM nedir, beş adımda nasıl hazırlanır ve önce ne değişmeli?"
url: https://www.singularityrd.com/kriptografik-envanter.html
---

# Kriptografik envanter nasıl çıkarılır?

Kodunuzda ve ayarlarınızda RSA, eliptik eğri gibi kuantuma dayanıksız şifrelemeyi tarayın, sonucu CBOM olarak kaydedin ve verinin ne kadar gizli kalması gerektiğine göre sıralayın.

Kuantum sonrası güvenlik · rehber

Kısaca

CBOM, kriptografi malzeme listesidir. Hangi algoritma, hangi dosyada, ne için kullanılıyor sorusunu cevaplar.

[Read in English](https://www.singularityrd.com/crypto-inventory-cbom.html)

[한국어로 읽기](https://www.singularityrd.com/ko-crypto-inventory.html)

Güçlü bir kuantum bilgisayar, bugün kullanılan açık anahtarlı şifrelemeyi kırabilir. Saldırgan şifreli veriyi bugün saklayıp ileride açabilir. Verinizin on yıl gizli kalması gerekiyorsa işe şimdi başlamalısınız.

## Beş adımda envanter

1. **Kapsam.** İnternete açık sistemlerden ve uzun ömürlü veriden başlayın.
2. **Tarama.** Kaynak kodda ve ayarlarda şifrelemeyi bulun.
3. **Kayıt.** Sonucu CycloneDX biçiminde CBOM olarak saklayın.
4. **Sıralama.** Veri ömrüne ve açıklığa göre öncelik verin.
5. **Tekrar.** Her yeni kodda yeniden kontrol edin.

## Ne değişmeli?

| Bugün kullanılan | Kuantum riski | Yön |
| --- | --- | --- |
| RSA, DSA, Diffie-Hellman | Yüksek | ML-KEM, ML-DSA veya hibrit |
| Eliptik eğri | Yüksek | ML-KEM, ML-DSA veya hibrit |
| AES-256 | Düşük | Kalabilir |

## Kod taramasının görmediği

Kod taraması kendi yazdığınız yazılımı görür. Satın alınan cihazlar, sertifikalar ve donanım güvenlik modülleri ayrıca incelenmelidir. Tedarikçilerinizden de CBOM isteyin.

## Yönetime nasıl anlatılır?

Tek cümle yeter: “Şifrelememizin yüzde kaçı kuantuma hazır ve en hassas verimiz hangi grupta?” Bu iki rakam olmadan bütçe ve takvim konuşmak tahmin yürütmektir.

## Singularity Fennec

[Fennec](https://www.singularityrd.com/fennec.html)

kuantuma dayanıksız şifrelemeyi bulur, hazırlık puanı verir ve CycloneDX CBOM üretir. Aynı taramada kod açıklarını, sızmış anahtarları ve riskli kütüphaneleri de bulur. Bulutta veya kurum içinde çalışır. Kurum içi kurulumda kodunuz dışarı çıkmaz. Singularity,

[yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html)

geliştiren bir şirkettir. Singularity’nin İstanbul, Delaware (ABD) ve Seul’de (Güney Kore) ofisleri var.

## Sık sorulan sorular

### CBOM nedir?

Cryptography bill of materials, yani kriptografi malzeme listesidir. Yazılımdaki şifreleme algoritmalarını ve yerlerini gösterir.

### SBOM ile farkı nedir?

SBOM yazılım bileşenlerini, CBOM ise bu yazılımda kullanılan şifrelemeyi listeler. İkisi de CycloneDX biçiminde olabilir.

### Kodu dışarı göndermeden tarama yapılabilir mi?

Evet. Fennec’in kod, sır ve kripto taraması kendi makinenizde internetsiz çalışır. Yalnızca kütüphane kontrolü açık OSV veritabanına bakar.

### AES değişmeli mi?

AES-256 bilinen kuantum saldırılarına karşı güvenli kabul edilir. Önce RSA ve eliptik eğri gibi açık anahtarlı yöntemleri değiştirin.

## Sırada ne var?

Ürün

### Fennec

Kod, sır, kütüphane ve kripto tek taramada.

Rehber

### Kod güvenliği taraması

Yazılımdaki açıkları yayına çıkmadan bulmak.

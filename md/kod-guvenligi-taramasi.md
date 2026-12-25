---
title: "Kod güvenliği taraması (SAST) nedir? Rehber"
description: "Kaynak kod analizi; güvenlik açığını, sızan şifreyi ve riskli kütüphaneyi yayına çıkmadan bulur. SAST ve SCA farkı, kuantum hazırlığı, seçim listesi."
url: https://www.singularityrd.com/kod-guvenligi-taramasi.html
---

# Kod güvenliği taraması nedir, nasıl seçilir?

Kod güvenliği taraması, kaynak kodu çalıştırmadan okuyup güvenlik açıklarını, unutulan şifreleri ve riskli kütüphaneleri yayından önce bulan testtir.

SAST · rehber

Kısaca

İyi bir tarayıcı saniyeler sürer, sadece yeni eklenen sorunu gösterir ve kodunuzu dışarı göndermez. Yavaş olan kapatılır, kapatılan işe yaramaz.

Bir açığı düzeltmenin en ucuz anı, onu yazdığınız andır. Yayına çıktıktan sonra aynı hata bir olay, bir toplantı ve bazen bir ceza demektir.

## SAST, SCA, sır taraması: hangisi neyi bulur?

| Tarama | Neye bakar | Örnek |
| --- | --- | --- |
| SAST (statik kod analizi) | Sizin yazdığınız kod | SQL injection, güvensiz dosya yolu |
| SCA (bağımlılık taraması) | Kullandığınız açık kaynak kütüphaneler | Bilinen açığı olan bir paket |
| Sır taraması | Koda düşmüş şifre ve anahtar | Unutulan bir bulut anahtarı |
| Yapılandırma taraması | Docker, Terraform, Nginx dosyaları | Herkese açık bir servis |
| Kripto taraması | Kullanılan şifreleme | Kuantum bilgisayarın kırabileceği RSA |

## Kuantum hazırlığı neden şimdi?

RSA ve eliptik eğri şifrelemesinin, güçlü bir kuantum bilgisayar karşısında kırılması bekleniyor. Saldırganlar bugün şifreli veriyi toplayıp ileride açmayı planlayabilir. İlk adım, kodunuzda hangi şifrelemenin nerede kullanıldığını bilmektir. Buna kriptografi envanteri (CBOM) denir.

## Yapay zekânın yazdığı kod da taranmalı

Kod yazan yapay zekâ araçları hızlıdır, ama eski ve hatalı örnekleri de tekrarlar. Yazan kim olursa olsun, her değişiklik aynı kapıdan geçmeli.

## Tarayıcı seçerken yedi soru

1. Bir değişikliği kaç saniyede tarıyor?
2. Yalnızca yeni eklenen sorunları gösterebiliyor mu?
3. Kodum makinemden çıkıyor mu?
4. İnternetsiz ağda çalışıyor mu?
5. Yanlış alarm oranını benim kodumda ölçebilir miyiz?
6. Mevcut kurallarımı kullanabiliyor mu?
7. Kripto envanteri çıkarıyor mu?

## Singularity bunu nasıl yapıyor?

[Fennec](https://www.singularityrd.com/fennec.html)

kodu, sırları, bağımlılıkları, yapılandırmayı ve kuantuma dayanıksız şifrelemeyi tek seferde, saniyeler içinde tarar. Komut satırında, VS Code’da, pull request’lerde ve her CI hattında çalışır. Kuantum hazırlık puanı ve CycloneDX biçiminde kripto envanteri verir.

Bulutta veya kurum içinde çalışır. Kurum içi kurulumda kodunuz makinenizden çıkmaz. Kod, sır ve kripto taraması tamamen internetsiz çalışır. Yalnızca bağımlılık kontrolü, herkese açık OSV açık veritabanına bakar. Bazı kurallar tahmine dayanır, bu yüzden sıfır yanlış alarm sözü vermeyiz. Doğruluğu denemede sizin kodunuzda ölçeriz. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### SAST ile DAST arasındaki fark nedir?

SAST kodu çalıştırmadan okur. DAST çalışan uygulamaya dışarıdan saldırır. İkisi farklı hatalar bulur ve birlikte kullanılmalıdır.

### Kod taraması geliştiriciyi yavaşlatır mı?

Yavaş bir tarayıcı yavaşlatır. Fennec saniyeler içinde tarar ve yalnızca değişikliğin eklediği sorunları gösterir.

### Kaynak kodumuz dışarı gönderiliyor mu?

Fennec’i kurum içinde kurarsanız hayır. Tarama kendi makinenizde yapılır. Yalnızca bağımlılık kontrolü herkese açık OSV veritabanına sorgu yapar.

### Kriptografi envanteri (CBOM) nedir?

Yazılımda hangi şifrelemenin nerede kullanıldığını gösteren listedir. Kuantuma dayanıklı şifrelemeye geçişin ilk adımıdır.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### Fennec

Saniyeler içinde kod, sır ve kripto taraması.

Rehber

### Yapay zekâ ile sızma testi

Kod çalışırken de saldırıyla deneyin.

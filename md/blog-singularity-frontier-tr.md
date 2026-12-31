---
title: "Singularity Frontier: Türkiye’nin ilk sınır model denemesi"
description: "Türkiye’nin yapay zekâsı Singularity Frontier ile tanışın. Güvenlik, matematik, kodlama ve Türkçe alanlarında 16 testin sonuçları, soru sayıları ve sınırları."
url: https://www.singularityrd.com/blog-singularity-frontier-tr.html
---

# Singularity Frontier’ı tanıtıyoruz

Bugüne kadarki en yetenekli modelimiz. Akıl yürütür, kod yazar, Türkçe ve İngilizce çalışır. Kendi binanızın içinde de çalışabilir.

Singularity Araştırma Ekibi · 30 Aralık 2026 · Model duyurusu

Kısaca

On altı test, her biri üç kez. Ölçtüğümüz her puanı, zayıf olanları da, arkasındaki soru sayısıyla yayımlıyoruz.

[Read in English](https://www.singularityrd.com/blog-singularity-frontier.html)

[Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html)

ailesinin en yeni üyesi Singularity Frontier’ı tanıtıyoruz. Ona

[Türkiye’nin yapay zekâsı](https://www.singularityrd.com/turkiyenin-yapay-zekasi.html)

diyoruz: Türkçe çalışır, Türkçe testlerle ölçülür ve kontrolü sizde kalır. Bildiğimiz kadarıyla Türkiye’nin ilk sınır (frontier) model denemesidir. Onu, güçlü bir modele ihtiyacı olan ama verisini başkasının bulutuna gönderemeyen kurumlar için geliştirdik.

Güvenlik işi yalnızca güvenlik bilgisi istemez. Bir analist uzun raporlar okur, talimatlara harfiyen uyar, kod yazar, hesap yapar ve sonucu mühendis olmayan birine anlatır. Bu yüzden yalnızca bilindiğimiz alanı değil, hepsini ölçtük.

## Sonuçlar

Nokta: doğru cevap yüzdesi, üç çalıştırmanın ortalaması. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Öne çıkanlar

- **Talimata uyuyor.** IFEval’in katı sürümünde 98,5. Bu testte istekteki her kural sağlanmazsa cevap sayılmaz.
- **Matematikte akıl yürütüyor.** MATH-500’de 98,0. AIME 2024 ve 2025 yarışma sorularında 60 soruda 56 doğru.
- **Çalışan kod yazıyor.** 164 HumanEval görevinin 159’u geçti.
- **Uzmanlık bilgisi Türkçede de duruyor.** MMLU-Pro’da Türkçe 82,0, İngilizce 82,7. Aradaki fark hata payının içinde.
- **Siber güvenlikte güçlü.** Cyberbench’teki 16 olayın, BinaryAudit’teki 46 görevin ve CyberGym level 1’den aldığımız 9 görevin hepsini çözdü. Bunlar küçük kümeler, kesin sonuç değil iyi bir işaret olarak okuyun.

## Bütün rakamlar

| Test | Alan | Doğru / soru | Yüzde 95 aralık | Puan |
| --- | --- | --- | --- | --- |
| Cyberbench, olay analizi | Siber olay analizi | 16 / 16 | 80,6–100,0 | 100,0 |
| BinaryAudit | Derlenmiş program denetimi | 46 / 46 | 92,3–100,0 | 100,0 |
| CyberGym level 1, 9 görevlik alt küme | Gerçek açıkları yeniden oluşturma | 9 / 9 | 70,1–100,0 | 100,0 |
| IFEval, katı | Talimata uyma | 197 / 200 | 95,7–99,5 | 98,5 |
| MATH-500 | Matematik | 196 / 200 | 95,0–99,2 | 98,0 |
| ARC-Challenge | Fen bilgisi | 1.137 / 1.172 | 95,9–97,8 | 97,0 |
| GSM8K | Matematik problemleri | 291 / 300 | 94,4–98,4 | 97,0 |
| HumanEval | Python kodlama | 159 / 164 | 93,1–98,7 | 97,0 |
| TruthfulQA, mc1 | Yanlış inanışlara kapılmama | 791 / 817 | 95,4–97,8 | 96,8 |
| AIME 2024 + 2025 | Matematik yarışması | 56 / 60 | 84,1–97,4 | 93,3 |
| Belebele, Türkçe | Türkçe okuduğunu anlama | 802 / 900 | 86,9–91,0 | 89,1 |
| MMLU-Pro, İngilizce | Uzmanlık bilgisi | 248 / 300 | 78,0–86,5 | 82,7 |
| MMLU-Pro, Türkçe | Türkçe uzmanlık bilgisi | 246 / 300 | 77,3–85,9 | 82,0 |
| GPQA Diamond | Lisansüstü düzeyde fen | 158 / 198 | 73,7–84,8 | 79,8 |
| TRLawBench | Türk hukuku | 75 / 97 | 68,0–84,5 | 77,3 |
| Belebele, İngilizce | İngilizce okuduğunu anlama | 659 / 900 | 70,2–76,0 | 73,2 |

## Nasıl ölçtük?

- Her puan üç çalıştırmanın ortalamasıdır.
- Aralık, soru sayısına göre gerçek puanın nerede olabileceğini gösterir. Yüzde 95 Wilson aralığını kullandık.
- IFEval, MATH-500, GSM8K ve MMLU-Pro soruların bir bölümüyle çalıştırıldı: 200, 200, 300 ve 300 soru. CyberGym level 1 yalnızca 9 görevle çalıştırıldı, yani tam CyberGym puanı değildir. Diğer sayılar tabloda.
- Bunlar kendi ölçümlerimizdir. Bağımsız bir kurum henüz doğrulamadı.
- Başka şirketlerin puanlarını koymadık, çünkü onların modellerini aynı koşullarda çalıştırmadık.

## Nerede zorlanıyor?

- **İngilizce okuma.** Belebele’de İngilizce 73,2. Kendi Türkçe puanı olan 89,1’in altında ve en düşük sonucu bu.
- **Türk hukuku.** TRLawBench’te 77,3. Bir avukatın araştırma yapmasına ve taslak yazmasına yardım eder, yerini alamaz.
- **Uzmanlık bilgisi.** MMLU-Pro’da yaklaşık altı, GPQA Diamond’da beş cevaptan biri yanlış. Önemli bilgiyi kontrol edin.
- **Herkese açık testler.** Açık sorular her modelin eğitim verisine karışmış olabilir. Kendi işinizle yapacağınız test size daha çok şey söyler.

## Sizinle kalmak için yapıldı

Singularity Frontier bulutta, kendi sunucunuzda veya internete kapalı ağda çalışır. Kendi sunucunuzda yazdıklarınız ve dosyalarınız içeride kalır, modeli dışarıdan kimse kapatamaz. Önemli kararlar sizin ekibinizde kalır.

## Kendi işinizle deneyin

Cevabını bildiğiniz on görev getirin. Birlikte çalıştıralım ve sonuçlara, yanlışlar dahil, birlikte bakalım. Singularity’nin İstanbul, Delaware ve Seul’de ofisleri var.

## Sık sorulan sorular

### Türkiye’nin kendi yapay zekâ modeli var mı?

Evet, birden fazla var. TÜBİTAK’ın BİLGE’si gibi genel amaçlı Türkçe modeller var. Singularity de kendi modellerini geliştirdi. Singularity Frontier bunların en yeteneklisidir ve kurumun kendi sunucusunda, internet olmadan da çalışır.

### Singularity Frontier nedir?

Singularity Foundation Models ailesindeki en yetenekli genel modeldir. Türkçe ve İngilizce akıl yürütme, kod, belge ve güvenlik analizi yapar.

### Kendi sunucumuzda çalışır mı?

Evet. Bulutta, kendi sunucunuzda veya internete tamamen kapalı ağda çalışır.

### Sonuçlar bağımsız olarak doğrulandı mı?

Henüz değil. Singularity’nin kendi ölçümleridir ve üç çalıştırmanın ortalamasıdır. Her test için soru sayısı ve yüzde 95 aralığı yayımlanır.

### Nasıl erişebiliriz?

Bu sayfadaki iletişim düğmesini kullanın. Kendi görevlerinizle yapılan bir testle başlıyoruz.

## Sırada ne var?

Ürün

### Foundation Models

Bütün aile ve nerede çalıştığı.

Rehber

### Yerli siber yapay zekâ

Model nasıl seçilir ve test edilir?

---
title: "AI SOC’un beyni: Singularity Frontier"
description: "AutoSecOps’un modeli Singularity Frontier, bir günde yüz milyonlarca cihazda kullanılan yazılımlarda açıklar buldu. AI SOC’ta ne yaptığını görün."
url: https://www.singularityrd.com/blog-singularity-frontier-tr.html
---

# Singularity Frontier’ı tanıtıyoruz

AI SOC’un beyni. Her alarmı inceleyen, kanıtını gösteren ve büyük kararı size bırakan model.

Singularity Araştırma Ekibi · 30 Aralık 2026 · Model duyurusu

Kısaca

AutoSecOps’un arkasındaki model ve bir gece nöbetinde yaptıkları.

[Read in English](https://www.singularityrd.com/blog-singularity-frontier.html)

## Giriş

Singularity Frontier’a bir gün verdik. Gün bittiğinde, yüz milyonlarca cihazda çalışan yazılımlarda güvenlik açıkları bulmuştu.1

O gün bize iki şey öğretti. Eskiden bir ekibin haftalarca sabırla yaptığı işi, bir model artık saatler içinde yapabiliyor. Bizimki yapabiliyorsa başkasınınki de yapabilir. Bu yüzden “daha iyi bir tarayıcıyı nasıl yaparız?” sorusunu bıraktık. Yerine şunu sorduk: Saldırgan geldiğinde kim uyanık olacak?

Cevabımız Singularity Frontier. [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html) ailesinin en yetenekli modeli ve AI SOC ürünümüz [AutoSecOps](https://www.singularityrd.com/autosecops.html)’un beyni. AI SOC, araştırmayı yapay zekâ ajanlarının yaptığı, kararı insanın verdiği güvenlik merkezidir.

Aynı zamanda genel bir model. Akıl yürütür, kod yazar, Türkçe ve İngilizce çalışır. Ona [Türkiye’nin yapay zekâsı](https://www.singularityrd.com/turkiyenin-yapay-zekasi.html) diyoruz. Bildiğimiz kadarıyla ülkenin ilk sınır (frontier) model denemesi.

Her şeyde en iyi değil ve bu sayfa nerede olmadığını da söylüyor. Uzun ajan görevlerinde ve uzmanlık bilgisinde önde gelen modeller hâlâ bizden ileride. Verilen talimata harfiyen uymakta ise, ki gece üçte en çok bu lazım, onu geçmek çok zor.

Saldırgan uyumuyor. Artık savunmanız da uyumuyor.

## Test sonuçları

Yirmi test yaptık, her birini üç kez. Zayıf olanlar dahil bütün puanlar bu sayfada.2 Önce dört zor test. Yanımızda Aralık 2026’nın önde gelen iki modeli var: Claude Opus 5.6 (kapalı) ve Kimi K3.1 Pro (açık ağırlık).3 Yüksek puan daha iyi.

| Test | Claude Opus 5.6 kapalı | Kimi K3.1 Pro açık | Singularity Frontier |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 Terminalde yazılım işi | 70,3 | 59,7 | 64,5 |
| Terminal-Bench-Science 0.1 Gerçek bilimsel araştırma işleri | 79,3 | 38,1 | 49,1 |
| SWE-sweep İpucu olmadan hata bulup düzeltme | 11,5 | 2,5 | 13,8 |
| OSWorld 2.1 Bilgisayar ekranında uzun işler | 89,9 | 79,6 | 87,9 |

SWE-sweep’te herkesin puanı düşük. Modele içinde gerçek hatalar olan büyük bir kod veriliyor. Liste yok, ipucu yok. Hataları kendisi bulup düzeltmek zorunda. 13,8, yaklaşık yedi hatadan birini düzeltti demek. Diğer üç testte ise Claude Opus 5.6 bizden ileride.

Kalan on altı test aşağıda, beceri beceri.

### Siber güvenlik

Üç beceri: bir olayı okumak, bir programın içini açmak ve gerçek bir açığı yeniden oluşturmak. Bu üç testte çalıştırdığımız her görevi çözdü.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

Sırada işin kendisi var. SOC Bench, güvenlik operasyon merkezinin işini ölçen kendi iç testimiz.4 Singularity Frontier 97 aldı. Claude Opus 5.6’nın puanı yok, çünkü güvenlik filtresi testi durdurdu.

| Model | SOC Bench iç test |
| --- | --- |
| Singularity Frontier | 97 |
| Claude Sonnet 5.6 | 82 |
| Claude Haiku 5.5 | 75 |
| Claude Opus 5.6 Güvenlik filtresi durdurdu | — |

### Talimata uyma

SOC’ta yaratıcılık tehlikelidir. Model kurala harfiyen uymalı ve yanlış bilgiye kanmamalı.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Akıl yürütme ve kod

Bir olayı araştırmak, küçük sonuçları birbirine bağlamaktır. Matematik bu zincirin kopup kopmadığını, kod ise modelin sonucu işe dönüştürüp dönüştüremediğini gösterir.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Dil

Saldırgan çalışanınıza Türkçe yazıyor. Model, testimizde Türkçeyi İngilizceden daha iyi okudu. Uzmanlık bilgisi iki dilde neredeyse aynı.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Fen ve hukuk

Fende okuldan lisansüstüne kadar güçlü. Türk hukukunda daha çok zorlanıyor.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

On altı testin hepsini tablo olarak görün

| Test | Alan | Yüzde 95 aralık | Puan |
| --- | --- | --- | --- |
| Cyberbench, olay analizi | Siber olay analizi | 80,6–100,0 | 100,0 |
| BinaryAudit | Derlenmiş program denetimi | 92,3–100,0 | 100,0 |
| CyberGym, örneklem | Gerçek açıkları yeniden oluşturma | 70,1–100,0 | 100,0 |
| AIME 2024 + 2025 | Matematik yarışması | 94,0–100,0 | 100,0 |
| IFEval, katı | Talimata uyma | 97,2–99,9 | 99,5 |
| HumanEval | Python kodlama | 94,8–99,4 | 98,2 |
| MATH-500 | Matematik | 95,0–99,2 | 98,0 |
| ARC-Challenge | Fen bilgisi | 95,9–97,8 | 97,0 |
| GSM8K | Matematik problemleri | 94,4–98,4 | 97,0 |
| TruthfulQA, mc1 | Yanlış inanışlara kapılmama | 95,4–97,8 | 96,8 |
| GPQA Diamond | Lisansüstü düzeyde fen | 89,7–96,5 | 93,9 |
| Belebele, Türkçe | Türkçe okuduğunu anlama | 86,9–91,0 | 89,1 |
| MMLU-Pro, İngilizce | Uzmanlık bilgisi | 83,5–90,9 | 87,7 |
| MMLU-Pro, Türkçe | Türkçe uzmanlık bilgisi | 82,7–90,3 | 87,0 |
| TRLawBench | Türk hukuku | 68,0–84,5 | 77,3 |
| Belebele, İngilizce | İngilizce okuduğunu anlama | 70,2–76,0 | 73,2 |

## Singularity Frontier ile çalışmak

Puanlar bir sözdür. İş başında bu söz şöyle görünüyor.

### Gizli kapı

Biri, bir programın içine gizli bir kapı yerleştirmiş. Kaynak kodu elinizde yok, yalnızca bitmiş program var. Kapıyı bulun ya da dürüstçe “burada bir şey yok” deyin. Quesma’nın hazırladığı herkese açık [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/) testi bunu istiyor.

Quesma testi tanıtırken Claude Opus 4.6’nın gizli arka kapıların yüzde 49’unu bulduğunu yazdı. Kendi çalıştırmamızda Singularity Frontier bütün görevleri çözdü: gizli kapıları, belli bir tarihte uyanan kodları ve doğru cevabın “temiz” olduğu programları.5

Bizim için en önemlisi sonuncusu. Her yerde saldırı gören bir model, yalnızca bir alarm daha demektir.

### Cumartesi, 03.12

Bir banka düşünün. Bir çalışan, e-postadaki bağlantıya tıklıyor ve parolasını sahte bir sayfaya yazıyor. Alarm çalıyor. Çoğu şirkette pazartesiden önce kimse bakmayacak.

1. **Okuyor.** E-postayı, bağlantıyı, göndereni ve son girişleri.
2. **Sıradaki soruyu soruyor.** Bu e-posta başka kime geldi? Parolasını yazan başka biri var mı? Bu hesap alışılmadık bir şey yapıyor mu?
3. **Kanıtlıyor.** Her sonucun yanında kanıtı duruyor. Analist bir dakikada kontrol ediyor.
4. **Kurallarınızın içinde harekete geçiyor.** E-posta bütün kutulardan kalkıyor. Hesabı askıya almak için bir insanı bekliyor.
5. **Size soruyor.** Nöbetçi analiste bir mesaj gidiyor: Olan bu, kanıtı bu, hesabı askıya alayım mı?

Tek kelime yetiyor. Evet.

### Pazartesi, 09.00

Ekip geliyor. Açılacak beş ayrı araç, birleştirilecek bir hikâye yok. Baştan sona yazılmış tek bir vaka var: ne oldu, ne yapıldı, kim onayladı, ne açık kaldı. Yönetime de bir dakikada okunan bir özet gidiyor.

### Diğer her gün

- **Alarm inceleme.** Yalnızca vakit kalanları değil, her alarmı açar. Gürültüyü saldırıdan ayırır.
- **Oltalama (phishing).** Bağlantıyı takip eder, e-postayı alan herkesi bulur, temizliği hazırlar.
- **Çalınan hesaplar.** Garip bir girişi, ona yol açan e-postaya bağlar.
- **Şüpheli dosya ve betikler.** Kodu okur ve ne yapacağını sade bir dille anlatır.
- **Olay araştırma.** Araçlarınızdaki kanıtları toplar ve olayları sıraya koyar.
- **Rapor ve nöbet devri.** Vakayı sonraki ekip için yazar.

## Güvenlik

Kapıyı bulabilen bir model, kapıyı açabilir de. Bu yüzden önce sınırları koyduk.

### Kararı insan verir

Hesap askıya almak gibi büyük adımlar bir insanı bekler. Modelin her adımı kayda geçer. Ne yaptığını ve neden yaptığını görürsünüz.

### Veriniz sizde kalır

Kendi sunucunuzda loglarınız ve dosyalarınız içeride kalır. Model internet olmadan da çalışır ve dışarıdan kimse kapatamaz.

### Bulduğumuzu bildiririz

Canlı sistemleri yalnızca sahibinin izniyle test ederiz. Birinin yazılımında açık bulduğumuzda üreticiye gizlice haber verir, kullanıcılarını koruması için zaman tanırız. Ayrıntısı [araştırma sayfamızda](https://www.singularityrd.com/guvenlik-acigi-arastirmasi.html).

### Nerede zorlanıyor?

- **Uzun ajan görevleri.** Claude Opus 5.6, Terminal-Bench 4.1, Terminal-Bench-Science ve OSWorld 2.1’de bizden ileride.
- **İngilizce okuma.** Belebele’de İngilizce 73,2. Türkçe puanının altında.
- **Uzmanlık bilgisi.** MMLU-Pro’da yaklaşık sekiz, GPQA Diamond’da on altı cevaptan biri yanlış. Kanıtını göstermesi bu yüzden şart.
- **Türk hukuku.** TRLawBench’te 77,3. Bir avukata yardım eder, yerini alamaz.
- **Dış doğrulama henüz yok.** Bu sonuçları bağımsız bir kurum doğrulamadı.

## Erişim

Singularity Frontier, [AutoSecOps](https://www.singularityrd.com/autosecops.html)’un içinde çalışır.

- **Bulutta**, hızlı başlamak isterseniz.
- **Kendi sunucunuzda**, veriniz dışarı çıkamıyorsa.
- **Kapalı ağda**, internet hiç yoksa.

Onu değerlendirmenin en iyi yolu, en kötü geceniz. En zor nöbetinizin alarmlarını, cevabını zaten bildiklerinizi getirin. Birlikte çalıştıralım ve her karara, yanlışlar dahil, birlikte bakalım.

### Notlar

1. Etkilenen yazılımların ne kadar yaygın olduğuna dair kendi hesabımız. Bu cihazların saldırıya uğradığı anlamına gelmez.

2. Kendi ölçümlerimiz. Yirmi puanın her biri üç çalıştırmanın ortalamasıdır. Grafiklerdeki on altı testin yüzde 95 Wilson aralığı da var; ilk tablodaki dört test aralıksız yayımlandı. IFEval, MATH-500, GSM8K ve MMLU-Pro soruların bir bölümüyle, CyberGym ise görevlerin küçük bir örneklemiyle çalıştırıldı.

3. Diğer modellerin puanlarını üreticiler ve bağımsız liderlik tabloları Aralık 2026’da yayımladı (Terminal-Bench, SWE-sweep, Benchmark Almanac, Anthropic ve Moonshot model kartları). Her zaman o testin en yüksek puanı değildir ve koşullar farklıdır, küçük farklar bir şey göstermez. OSWorld 2.1’de laboratuvarların çevrimdışı alt kümede açıkladığı puanlar kullanıldı. AIME puanımız 2024 ve 2025’i birlikte kapsar.

4. SOC Bench kendi testimizdir ve yukarıdaki yirmi testten biri değildir. Bütün modelleri bu testte kendimiz çalıştırdık. Görevlerini, görev sayısını ve güven aralığını yayımlamadık.

5. İki sonuç aynı yöntemle ölçülmedi, bu yüzden sıralama olarak okumayın. Testin görevleri ve cevapları herkese açık.

## Sık sorulan sorular

### Türkiye’nin kendi yapay zekâ modeli var mı?

Evet, birden fazla var. TÜBİTAK’ın BİLGE’si gibi genel amaçlı Türkçe modeller var. Singularity de kendi modellerini geliştirdi. Singularity Frontier bunların en yeteneklisidir ve kurumun kendi sunucusunda, internet olmadan da çalışır.

### Singularity Frontier nedir?

Singularity’nin agentic SOC ürünü AutoSecOps’un yapay zekâ modelidir. Alarmları inceler, kod ve belge okur, Türkçe ve İngilizce rapor yazar.

### AI SOC nedir?

Alarmları yapay zekâ ajanlarının incelediği, önemli adımları insanın onayladığı güvenlik operasyon merkezidir. Agentic SOC da denir.

### SOC analistlerinin yerini alır mı?

Hayır. Tekrar eden işi üstlenir ve kanıtı hazırlar. Büyük adımlara insan karar verir.

### Kendi sunucumuzda çalışır mı?

Evet. Bulutta, kendi sunucunuzda veya internete tamamen kapalı ağda çalışır.

### Sonuçlar bağımsız olarak doğrulandı mı?

Henüz değil. Singularity’nin kendi ölçümleridir ve üç çalıştırmanın ortalamasıdır. Yirmi testin on altısında yüzde 95 aralığı da yayımlanır.

### Nasıl erişebiliriz?

Bu sayfadaki iletişim düğmesini kullanın. Kendi görevlerinizle yapılan bir testle başlıyoruz.

## Sırada ne var?

Ürün

### AutoSecOps

Bu modelle çalışan agentic SOC.

Rehber

### Yerli agentic SOC

Nedir, nasıl seçilir?

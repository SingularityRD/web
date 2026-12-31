---
title: "AI SOC’un beyni: Singularity Frontier"
description: "AutoSecOps’un modeli Singularity Frontier, bir günde yüz milyonlarca cihazda kullanılan yazılımlarda açıklar buldu. AI SOC’ta ne yaptığını görün."
url: https://www.singularityrd.com/blog-singularity-frontier-tr.html
---

# Singularity Frontier: AI SOC’un beyni

Singularity Frontier ile tanışın. Yalnızca bir günde, yüz milyonlarca cihazda çalışan yazılımlarda güvenlik açıkları buldu. Şimdi SOC’unuzda gece nöbetinde.

Singularity Araştırma Ekibi · 30 Aralık 2026 · Model duyurusu

Kısaca

AutoSecOps’un arkasındaki model. Her alarmı inceler, kanıtını gösterir, büyük adımlardan önce size sorar.

[Read in English](https://www.singularityrd.com/blog-singularity-frontier.html)

Ona bir gün verdik. Gün bittiğinde Singularity Frontier, yüz milyonlarca cihazda çalışan yazılımlarda güvenlik açıkları bulmuştu.

Saldırganların elinde de aynısını yapabilen modeller olacak. Bir kısmında şimdiden var. Asıl soru, önce kimin bulacağı ve onlar geldiğinde sizin tarafta kimin uyanık olduğu.

Saldırgan uyumuyor. Artık savunmanız da uyumuyor.

[Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html)

ailesinin en yeni üyesi Singularity Frontier’ı tanıtıyoruz. Ona

[Türkiye’nin yapay zekâsı](https://www.singularityrd.com/turkiyenin-yapay-zekasi.html)

diyoruz. Bildiğimiz kadarıyla ülkenin ilk sınır (frontier) model denemesi. Onu AI SOC için tasarladık: araştırmayı yapay zekâ ajanlarının yaptığı, kararı insanın verdiği güvenlik merkezi için.

[AutoSecOps](https://www.singularityrd.com/autosecops.html)

’un beyni bu model.

## Gizleneni arıyor

İçine gizli bir kapı yerleştirilmiş bir program düşünün. Kaynak kodu elinizde yok, yalnızca bitmiş program var. Kapıyı bulun ya da dürüstçe “burada bir şey yok” deyin. Quesma’nın hazırladığı herkese açık [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/) testi tam olarak bunu istiyor.

Quesma testi tanıtırken Claude Opus 4.6’nın gizli arka kapıların yüzde 49’unu bulduğunu yazdı. Kendi çalıştırmamızda Singularity Frontier kümedeki bütün görevleri çözdü: gizli kapılar, belli bir tarihte uyanan kodlar ve doğru cevabın “temiz” olduğu programlar.

İki rakam aynı yöntemle ölçülmedi, bu yüzden sıralama olarak okumayın. Testin görevleri ve cevapları herkese açık. Sonucumuzu bağımsız bir kurum henüz tekrarlamadı.

## Cumartesi, 03.12

Bir bankada bir çalışan, e-postadaki bağlantıya tıklıyor ve parolasını sahte bir sayfaya yazıyor. Alarm çalıyor. Çoğu şirkette pazartesiden önce kimse bakmayacak.

1. **Okuyor.** E-postayı, bağlantıyı, göndereni ve son girişleri. Türkçe de olsa İngilizce de.
2. **Sıradaki soruyu soruyor.** Bu e-posta başka kime geldi? Parolasını yazan başka biri var mı? Bu hesap alışılmadık bir şey yapıyor mu?
3. **Kanıtlıyor.** Her sonucun yanında kanıtı duruyor. Analistiniz bir dakikada kontrol ediyor.
4. **Kurallarınızın içinde harekete geçiyor.** E-posta bütün kutulardan kalkıyor. Hesabı askıya almak için bir insanın “evet” demesini bekliyor.
5. **Hikâyeyi yazıyor.** Sabah beş ayrı araç ve bir tahmin yerine, baştan sona tek bir vaka var.

## AI SOC’ta ne iş yapar?

- **Alarm inceleme.** Yalnızca vakit kalanları değil, her alarmı açar. Gürültüyü saldırıdan ayırır.
- **Oltalama (phishing).** Bağlantıyı takip eder, e-postayı alan herkesi bulur, temizliği hazırlar.
- **Çalınan hesaplar.** Garip bir girişi, ona yol açan e-postaya bağlar.
- **Şüpheli dosya ve betikler.** Kodu okur ve ne yapacağını sade bir dille anlatır.
- **Olay araştırma.** Araçlarınızdaki kanıtları toplar ve olayları sıraya koyar.
- **Rapor ve nöbet devri.** Vakayı sonraki ekip için yazar, yönetim için de kısa bir özet çıkarır.

## Siber güvenlik

Üç test, üç beceri: bir olayı okumak, bir programın içini açmak ve gerçek bir açığı yeniden oluşturmak. Çalıştırdığımız her görevi çözdü. Kümeler küçük, bu yüzden kesin sonuç değil iyi bir işaret olarak okuyun.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Ne derseniz onu yapıyor

SOC’ta yaratıcılık tehlikelidir. Model kurala harfiyen uymalı ve yanlış bilgiye kanmamalı.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Adım adım düşünüyor

Bir olayı araştırmak, küçük sonuçları birbirine bağlamaktır. Matematik, bu zincirin kopup kopmadığını gösteren iyi bir testtir.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Kod yazıyor, kod okuyor

Makineyi temizleyen betiği yazar, saldırganın bıraktığını da size açıklar.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Sizin dilinizde çalışıyor

Saldırgan çalışanınıza Türkçe yazıyor. Model, testimizde Türkçeyi İngilizceden daha iyi okudu. Uzmanlık bilgisi ise iki dilde neredeyse aynı.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Güvenliğin dışını da biliyor

Genel bir model olduğu için fen ve hukuku da ölçtük. Okul düzeyindeki fende iyi, lisansüstü düzeyde daha zayıf.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

## Önde gelen kapalı ve açık modellerin yanında

Her test için, yayımlanmış puanı olan önde gelen bir kapalı ve bir açık model seçtik.

| Test | Kapalı model | Açık model | Singularity Frontier |
| --- | --- | --- | --- |
| IFEval | GPT-5: 95,4 | Kimi K2.6: 94,5 | 98,5 |
| HumanEval | Claude Mythos 5: 98,8 | DeepSeek V4 Pro: 97,8 | 97,0 |
| AIME | GPT-5.2: 99,0 | Kimi K2 Thinking: 99,1 | 93,3 |
| MMLU-Pro, İngilizce | Gemini 3 Pro: 90,0 | DeepSeek V4 Pro: 87,5 | 82,7 |
| GPQA Diamond | GPT-6.3 Astra: 96,6 | Kimi K3.1 Pro: 94,2 | 79,8 |

Talimata uymada önde, kodda onlara yakın, genel bilgide ve lisansüstü fende geride. SOC için en çok ilkini önemsiyoruz: kuralda ne yazıyorsa harfiyen yapan ve sizin binanızda çalışan bir model.

Singularity: kendi ölçümümüz. Diğerleri: üçüncü tarafların yayımladığı puanlar, Aralık 2026’da okundu (llm-stats, GenAIList, benchmarklist, presenc.ai, Artificial Analysis, llmlearner, webscraft, DataCamp). Her zaman o testin en yüksek puanı değildir. Test koşulları farklı, küçük farklar bir şey göstermez. AIME puanımız 2024 ve 2025’i birlikte, onlarınki yalnızca 2025’i kapsar. Bazı testlerde daha yeni modellerin yayımlanmış puanı yok.

## Düğme sizin elinizde

Singularity Frontier bulutta, kendi sunucunuzda veya internete kapalı ağda çalışır. Kendi sunucunuzda loglarınız ve dosyalarınız içeride kalır, modeli dışarıdan kimse kapatamaz. Her adım kayda geçer. Önemli kararı insan verir.

## Bütün sonuçlar

On altı testin hepsini tablo olarak görün

| Test | Alan | Yüzde 95 aralık | Puan |
| --- | --- | --- | --- |
| Cyberbench, olay analizi | Siber olay analizi | 80,6–100,0 | 100,0 |
| BinaryAudit | Derlenmiş program denetimi | 92,3–100,0 | 100,0 |
| CyberGym level 1, 9 görevlik alt küme | Gerçek açıkları yeniden oluşturma | 70,1–100,0 | 100,0 |
| IFEval, katı | Talimata uyma | 95,7–99,5 | 98,5 |
| MATH-500 | Matematik | 95,0–99,2 | 98,0 |
| ARC-Challenge | Fen bilgisi | 95,9–97,8 | 97,0 |
| GSM8K | Matematik problemleri | 94,4–98,4 | 97,0 |
| HumanEval | Python kodlama | 93,1–98,7 | 97,0 |
| TruthfulQA, mc1 | Yanlış inanışlara kapılmama | 95,4–97,8 | 96,8 |
| AIME 2024 + 2025 | Matematik yarışması | 84,1–97,4 | 93,3 |
| Belebele, Türkçe | Türkçe okuduğunu anlama | 86,9–91,0 | 89,1 |
| MMLU-Pro, İngilizce | Uzmanlık bilgisi | 78,0–86,5 | 82,7 |
| MMLU-Pro, Türkçe | Türkçe uzmanlık bilgisi | 77,3–85,9 | 82,0 |
| GPQA Diamond | Lisansüstü düzeyde fen | 73,7–84,8 | 79,8 |
| TRLawBench | Türk hukuku | 68,0–84,5 | 77,3 |
| Belebele, İngilizce | İngilizce okuduğunu anlama | 70,2–76,0 | 73,2 |

## Nasıl ölçtük?

- Her puan üç çalıştırmanın ortalamasıdır. Aralık, yüzde 95 Wilson aralığıdır.
- IFEval, MATH-500, GSM8K ve MMLU-Pro soruların bir bölümüyle çalıştırıldı. CyberGym level 1 yalnızca 9 görevle çalıştırıldı, yani tam CyberGym puanı değildir.
- Bunlar kendi ölçümlerimizdir. Bağımsız bir kurum henüz doğrulamadı.
- Cihaz sayısı, yazılımın ne kadar yaygın olduğuna dair kendi hesabımızdır. Bu cihazların saldırıya uğradığı anlamına gelmez. Açıkları nasıl bildirdiğimizi [araştırma sayfamızda](https://www.singularityrd.com/guvenlik-acigi-arastirmasi.html) anlattık.

## Nerede zorlanıyor?

- **İngilizce okuma.** Belebele’de İngilizce 73,2. En düşük sonucu bu.
- **Türk hukuku.** TRLawBench’te 77,3. Bir avukata yardım eder, yerini alamaz.
- **Uzmanlık bilgisi.** MMLU-Pro’da yaklaşık altı, GPQA Diamond’da beş cevaptan biri yanlış. Kanıtını göstermesi ve büyük adımları insanın onaylaması bu yüzden şart.

## En kötü gecenizi getirin

En zor nöbetinizin alarmlarını, cevabını zaten bildiklerinizi getirin. Birlikte çalıştıralım ve her karara, yanlışlar dahil, birlikte bakalım. Singularity’nin İstanbul, Delaware ve Seul’de ofisleri var.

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

Henüz değil. Singularity’nin kendi ölçümleridir ve üç çalıştırmanın ortalamasıdır. Her test için yüzde 95 aralığı yayımlanır.

### Nasıl erişebiliriz?

Bu sayfadaki iletişim düğmesini kullanın. Kendi görevlerinizle yapılan bir testle başlıyoruz.

## Sırada ne var?

Ürün

### AutoSecOps

Bu modelle çalışan agentic SOC.

Rehber

### Yerli agentic SOC

Nedir, nasıl seçilir?

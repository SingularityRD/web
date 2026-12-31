---
title: "Singularity Frontier: SOC için yapay zekâ modeli"
description: "Singularity Frontier, siber güvenlikte güçlü, genel amaçlı bir yapay zekâ modeli. Özellikle SOC iş akışları için eğitildi. Test sonuçlarını okuyun."
url: https://www.singularityrd.com/blog-singularity-frontier-tr.html
---

# Singularity Frontier’ı tanıtıyoruz

En yetenekli modelimiz. Genel amaçlı güçlü bir model, siber güvenlikte başarılı ve özellikle güvenlik operasyon merkezlerinin iş akışları için eğitildi.

Singularity Araştırma Ekibi · 30 Aralık 2026 · Model duyurusu

Kısaca

Modelin güçlü yanları, sınırları ve bir SOC’ta nasıl çalıştığı.

[Read in English](https://www.singularityrd.com/blog-singularity-frontier.html)

## Giriş

Bugün, [Singularity Foundation Models](https://www.singularityrd.com/foundation-models.html) ailesinin en yetenekli modeli Singularity Frontier’ı tanıtıyoruz.

Singularity Frontier genel amaçlı bir model. Akıl yürütüyor, kod yazıyor, Türkçe ve İngilizce çalışıyor. Siber güvenlikte de başarılı. Onu özellikle güvenlik operasyon merkezlerinin (SOC) iş akışları için eğittik: alarmları önceliklendirmek, olayları araştırmak ve bulguları raporlamak. Model, agentic SOC platformumuz [AutoSecOps](https://www.singularityrd.com/autosecops.html)’un temelini oluşturuyor. Bu platformda araştırmayı yapay zekâ ajanları yapıyor, önemli kararları insanlar veriyor.

Modelin neler yapabildiğini görmek istedik ve güvenlik açığı araması için ona bir gün verdik. Yüz milyonlarca cihazda çalışan yazılımlarda açıklar buldu.1 Bundan iki sonuç çıkardık: Eskiden bir ekibin haftalarını alan iş artık saatler içinde yapılabiliyor ve saldırganlar da benzer yeteneklere erişecek.

Bu yeteneklere önce savunma tarafının sahip olması gerektiğine inanıyoruz.

Singularity Frontier, bildiğimiz kadarıyla [Türkiye’nin](https://www.singularityrd.com/turkiyenin-yapay-zekasi.html) ilk sınır (frontier) model denemesi. Her görevde en güçlü model değil. Uzun ajan görevlerinde ve uzmanlık bilgisinde önde gelen modeller daha iyi sonuç alıyor. Bu sonuçları da güçlü olduğumuz sonuçlarla birlikte aşağıda paylaşıyoruz. Türkiye’den çıkan diğer modelleri [Türkçe yapay zekâ modelleri](https://www.singularityrd.com/turkce-yapay-zeka-modelleri.html) listesinde topladık.

## Değerlendirme sonuçları

Singularity Frontier’ı yirmi testle değerlendirdik ve her testi üç kez çalıştırdık. Zayıf olanlar dahil bütün puanları yayımlıyoruz.

İlk tabloda dört ajan testi yer alıyor. Karşılaştırma için Aralık 2026’nın önde gelen iki modelini seçtik: Claude Opus 5.6 (kapalı) ve Kimi K3.1 Pro (açık ağırlık).2 Yüksek puan daha iyi.

| Test | Claude Opus 5.6 kapalı | Kimi K3.1 Pro açık | Singularity Frontier |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 Terminalde yazılım işi | 70,3 | 59,7 | 64,5 |
| Terminal-Bench-Science 0.1 Gerçek bilimsel araştırma işleri | 79,3 | 38,1 | 49,1 |
| SWE-sweep İpucu olmadan hata bulup düzeltme | 11,5 | 2,5 | 13,8 |
| OSWorld 2.1 Bilgisayar ekranında uzun işler | 89,9 | 79,6 | 87,9 |

SWE-sweep’te bütün modellerin puanı düşük. Test, içinde çok sayıda gerçek hata bulunan büyük bir kod tabanı veriyor ve hataların yerini belirtmiyor. Modelin onları kendi başına bulup düzeltmesi gerekiyor. Singularity Frontier hataların yüzde 13,8’ini, yani yaklaşık yedide birini çözüyor. Diğer üç testte Claude Opus 5.6 daha yüksek puan alıyor.

### Singularity Index

[Singularity Index](https://singularityindex.xyz/)

, iki yüzden fazla testin sonucunu tek bir yetenek puanında birleştiriyor. Yukarıdaki testlerden ikisini sayıyor: Terminal-Bench 4.1 ve SWE-sweep. Bu iki teste göre Singularity Frontier’ın puanını 170,1 olarak hesaplıyoruz.

3

Endeks, bir modeli sıralamaya almak için en az beş sonuç istiyor. Bu yüzden Singularity Frontier henüz listede yok. Karşılaştırma adil olsun diye son sütunda bütün modelleri aynı iki testle hesapladık.

| Model | Tam endeks yayımlanan | İki ortak test bizim hesabımız |
| --- | --- | --- |
| Claude Opus 5.6 | 175,8 | 172,7 |
| GPT-6.3 Astra | 174,4 | 171,3 |
| Claude Sonnet 5.6 | 171,7 | 171,3 |
| Claude Fable 5.2 | 172,1 | 170,4 |
| Claude Opus 5.5 | 168,5 | 170,2 |
| **Singularity Frontier** | — | 170,1 |
| Gemini 4 Carbon | 169,5 | 169,8 |
| GPT-6.2 Sol | 168,3 | 169,0 |
| Kimi K3.1 Pro | 161,7 | 167,9 |
| Claude Haiku 5.5 | 159,7 | 162,0 |

Kalan on altı testi aşağıda beceriye göre grupladık.

### Siber güvenlik

Üç beceriyi ölçtük: bir güvenlik olayını analiz etmek, derlenmiş bir programı denetlemek ve gerçek bir açığı yeniden oluşturmak. Singularity Frontier bu üç testteki bütün görevleri çözdü. Görev sayısı az olduğu için bazı güven aralıkları geniş.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

Güvenlik operasyon merkezinin işini ise kendi iç testimiz SOC Bench ile ölçüyoruz.4 Singularity Frontier 97, Claude Sonnet 5.6 82, Claude Haiku 5.5 ise 75 puan aldı. Claude Opus 5.6 için puan vermiyoruz, çünkü modelin güvenlik filtresi testi durdurdu.

| Model | SOC Bench iç test |
| --- | --- |
| Singularity Frontier | 97 |
| Claude Sonnet 5.6 | 82 |
| Claude Haiku 5.5 | 75 |
| Claude Opus 5.6 Güvenlik filtresi durdurdu | — |

### Talimata uyma

Güvenlik ekipleri belirli prosedürlerle çalışır ve bunların dışına çıkan bir model risk yaratır. Bu testler, modelin talimata harfiyen uyup uymadığını ve yaygın yanlış inanışlara karşı ne kadar dirençli olduğunu ölçüyor.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Akıl yürütme ve kod

Bir araştırma, her biri doğru olması gereken çok sayıda küçük sonuca dayanır. Matematik testleri bu tür akıl yürütmeyi, kodlama testleri ise modelin bir sonucu çalışan yazılıma dönüştürüp dönüştüremediğini ölçüyor.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Dil

Saldırganlar insanlara kendi dillerinde yazıyor. Bu yüzden bir güvenlik modelinin o dili iyi okuması gerekiyor. Testlerimizde model, Türkçe okumada İngilizceden daha yüksek puan aldı. Uzmanlık bilgisi iki dilde neredeyse aynı.

Nokta: puan. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.

### Fen ve hukuk

Model, okul düzeyinden lisansüstüne kadar fen bilimlerinde başarılı. Türk hukukunda daha çok zorlanıyor.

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

Test puanları, bir modelle çalışmanın nasıl olduğunu ancak kısmen anlatır. Bu bölümde, modelin becerilerinin bir güvenlik ekibinin işine nasıl yansıdığını gösteriyoruz.

### Gizli arka kapıları bulmak

Quesma’nın hazırladığı herkese açık [BinaryAudit](https://quesma.com/benchmarks/binaryaudit/) testi, modelden derlenmiş bir programın içine gizlenmiş arka kapıyı kaynak kodu olmadan bulmasını istiyor. Bazı programlarda arka kapı yok ve doğru cevap bunu söylemek.

Quesma, testi tanıtırken Claude Opus 4.6’nın gizli arka kapıların yüzde 49’unu bulduğunu bildirdi. Kendi çalıştırmamızda Singularity Frontier, temiz programlar dahil bütün görevleri çözdü.5

Temiz programları özellikle önemsiyoruz. Olmayan saldırıları bildiren bir model, bir SOC’ta azaltması gereken iş yükünü artırır.

### Bir alarmı araştırmak: Cumartesi, 03.12

Bir banka düşünün. Bir çalışan, e-postadaki bağlantıya tıklayıp parolasını sahte bir sayfaya giriyor ve bir alarm oluşuyor. Birçok kurumda bu alarmı pazartesiden önce kimse incelemez. Singularity Frontier ile araştırma hemen başlıyor:

1. **Bilgileri topluyor.** E-postayı, bağlantıyı, göndereni ve son oturum açma kayıtlarını inceliyor.
2. **Araştırmayı genişletiyor.** E-postanın başka kimlere ulaştığını, parolasını giren başka biri olup olmadığını ve hesapta olağan dışı bir hareket bulunup bulunmadığını kontrol ediyor.
3. **Kanıtını gösteriyor.** Her sonuç, dayandığı kanıtla birlikte sunuluyor. Analist bunu hızla doğrulayabiliyor.
4. **Kurallarınız içinde hareket ediyor.** E-postayı bütün gelen kutularından kaldırıyor. Hesabı askıya almak için bir insanın onayı gerekiyor.
5. **Karar istiyor.** Nöbetçi analiste olayın özetini, kanıtları ve hesabı askıya alma onayı talebini iletiyor.

### Nöbeti devretmek: Pazartesi, 09.00

Ekip işe geldiğinde ne olduğunu, ne yapıldığını, kimin onayladığını ve neyin açık kaldığını anlatan tek bir vaka kaydı buluyor. Yönetime de daha kısa bir özet gidiyor.

### Günlük SOC iş akışları

- **Alarm önceliklendirme.** Her alarmı inceler, gerçek saldırıları gürültüden ayırır.
- **Oltalama (phishing).** Bağlantıyı takip eder, e-postayı alan herkesi bulur ve temizliği hazırlar.
- **Ele geçirilmiş hesaplar.** Olağan dışı bir oturumu, ona yol açan e-postayla ilişkilendirir.
- **Şüpheli dosya ve betikler.** Kodu okur ve ne yapacağını sade bir dille açıklar.
- **Olay araştırma.** Araçlarınızdaki kanıtları toplar ve olayları sıraya koyar.
- **Raporlama ve nöbet devri.** Vakayı bir sonraki ekip için yazar.

## Güvenlik ve sorumluluk

Güvenlik açığı bulabilen bir model kötüye de kullanılabilir. Singularity Frontier’ın yapabileceklerinin sınırlarını bunu göz önünde bulundurarak belirledik.

### Önemli kararları insanlar veriyor

Hesap askıya almak gibi ciddi sonuçları olan adımlar bir insanın onayını gerektiriyor. Modelin attığı her adım kaydediliyor. Ekibiniz ne yapıldığını ve nedenini inceleyebiliyor.

### Verileriniz sizin kontrolünüzde

Model kendi sunucularınızda çalıştığında loglarınız ve dosyalarınız kurumunuzun içinde kalıyor. İnternet bağlantısı olmadan çalışabiliyor ve dışarıdan kimse onu kapatamıyor.

### Açıkları sorumlu biçimde bildiriyoruz

Canlı sistemleri yalnızca sahibinin izniyle test ediyoruz. Bir yazılımda açık bulduğumuzda üreticisine gizli olarak bildiriyor ve kullanıcıların korunması için zaman tanıyoruz. Süreci [araştırma sayfamızda](https://www.singularityrd.com/guvenlik-acigi-arastirmasi.html) anlatıyoruz.

### Sınırlar

- **Uzun ajan görevleri.** Claude Opus 5.6; Terminal-Bench 4.1, Terminal-Bench-Science ve OSWorld 2.1’de daha yüksek puan alıyor.
- **Uzmanlık bilgisi.** Model, MMLU-Pro’da yaklaşık sekiz, GPQA Diamond’da on altı sorudan birini yanlış yanıtlıyor. Kanıtını göstermesinin bir nedeni de bu.
- **İngilizce okuma.** Belebele’nin İngilizce bölümünde 73,2 alıyor. Bu, Türkçe puanının altında.
- **Türk hukuku.** TRLawBench’te 77,3 alıyor. Bir avukata yardımcı olabilir, ancak onun yerini almamalı.
- **Bağımsız doğrulama.** Bu sonuçları henüz bağımsız bir kurum doğrulamadı.

## Erişim

Singularity Frontier, [AutoSecOps](https://www.singularityrd.com/autosecops.html) içinde kullanıma sunuluyor. Üç şekilde çalışabiliyor:

- **Bulutta**, hızlı başlamak isteyen ekipler için.
- **Kendi sunucularınızda**, verisi dışarı çıkamayan kurumlar için.
- **Kapalı ağda**, internet bağlantısı olmadan.

Modeli kendi vakalarınızla değerlendirmenizi öneriyoruz. Zor bir nöbetten, cevabını zaten bildiğiniz alarmları getirin. Birlikte çalıştıralım ve yanlış olanlar dahil her kararı birlikte inceleyelim.

### Notlar

1. Etkilenen yazılımların ne kadar yaygın olduğuna dair kendi tahminimiz. Bu cihazların saldırıya uğradığı anlamına gelmez.

2. Diğer modellerin puanlarını üreticiler ve bağımsız liderlik tabloları Aralık 2026’da yayımladı (Terminal-Bench, SWE-sweep, Benchmark Almanac, Anthropic ve Moonshot model kartları). Her zaman o testin en yüksek puanı değildir ve koşullar farklıdır, küçük farklar bir şey göstermez. OSWorld 2.1’de laboratuvarların çevrimdışı alt kümede açıkladığı puanlar kullanıldı. AIME puanımız 2024 ve 2025’i birlikte kapsar.

3. singularityindex.xyz’nin herkese açık formülü ve 30 Aralık 2026 verileriyle yaptığımız kendi hesabımız. Diğer modellerde o sitedeki puanları kullandık; bunlar ilk tablodan farklı olabilir. İki test yalnızca kaba bir tahmin verir: listedeki modellerde iki testle bulunan puan ile tam endeks arasındaki farkın standart sapması yaklaşık dört puandır, bu yüzden küçük farklar bir şey göstermez.

4. SOC Bench kendi testimizdir ve yukarıdaki yirmi testten biri değildir. Bütün modelleri bu testte kendimiz çalıştırdık. Görevlerini, görev sayısını ve güven aralığını yayımlamadık.

5. İki sonuç aynı yöntemle ölçülmedi, bu yüzden sıralama olarak okunmamalı. Testin görevleri ve cevapları herkese açık.

## Sık sorulan sorular

### Türkiye’nin kendi yapay zekâ modeli var mı?

Evet. Singularity Frontier, bildiğimiz kadarıyla Türkiye’nin ilk sınır (frontier) model denemesidir. Genel amaçlı güçlü bir modeldir, siber güvenlikte başarılıdır ve özellikle SOC iş akışları için eğitildi. Kurumun kendi sunucusunda, internet olmadan da çalışır.

### Singularity Frontier nedir?

Siber güvenlikte güçlü, genel amaçlı bir yapay zekâ modelidir. Özellikle SOC iş akışları için eğitildi ve agentic SOC platformumuz AutoSecOps’un temelini oluşturur.

### Önde gelen modellerle karşılaştırınca ne kadar güçlü?

Aralık 2026 itibarıyla SOC işini ölçen kendi iç testimizde 97 puan aldı; Claude Sonnet 5.6 82, Claude Haiku 5.5 75 aldı. Gerçek kodda hata bulup düzeltmeyi ölçen SWE-sweep’te 13,8 ile Claude Opus 5.6 (11,5) ve Kimi K3.1 Pro’nun (2,5) önünde. Uzun ajan görevlerinde ise Claude Opus 5.6 daha yüksek puan alıyor.

### AI SOC nedir?

Alarmları yapay zekâ ajanlarının incelediği, önemli adımları insanın onayladığı güvenlik operasyon merkezidir. Agentic SOC da denir.

### SOC analistlerinin yerini alır mı?

Hayır. Tekrar eden işleri üstlenir ve kanıtları hazırlar. Önemli kararları insanlar verir.

### Kendi sunucumuzda çalışır mı?

Evet. Bulutta, kendi sunucunuzda veya internete tamamen kapalı ağda çalışır.

### Sonuçlar bağımsız olarak doğrulandı mı?

Henüz değil. Sonuçlar kendi ölçümlerimizdir. Yirmi testin her puanı üç çalıştırmanın ortalamasıdır ve on altısının yüzde 95 aralığı da yayımlanmıştır.

### Nasıl erişebiliriz?

Bu sayfadaki iletişim düğmesini kullanın. Kendi görevlerinizle yapılan bir değerlendirmeyle başlıyoruz.

## Sırada ne var?

Ürün

### AutoSecOps

Bu modelle çalışan agentic SOC.

Rehber

### Yerli agentic SOC

Nedir, nasıl seçilir?

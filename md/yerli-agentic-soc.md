---
title: "Yerli agentic SOC: yapay zekâ destekli SOC rehberi"
description: "Agentic SOC’ta her alarmı yapay zekâ ajanları inceler, kritik kararı insan verir. Yerli ve internetsiz SOC seçerken sorulacak sorular ve karşılaştırma."
url: https://www.singularityrd.com/yerli-agentic-soc.html
---

# Yerli agentic SOC nedir, nasıl seçilir?

Agentic SOC, her alarmı yapay zekâ ajanlarının incelediği, kritik kararı insanın verdiği güvenlik operasyon merkezidir. Yerli olması, kontrolün de sizde kalması demektir.

Agentic SecOps · rehber

Kısaca

Ajanlar her alarmı açar ve vakayı yazar. Geri alınması zor adımları insan onaylar. Yapay zekâ modeli de kendi ağınızın içinde çalışır.

[Read in English](https://www.singularityrd.com/agentic-soc.html)

Çoğu güvenlik ekibine, okuyabileceğinden fazla alarm gelir. Agentic SOC, ilk incelemeyi yapanı değiştirir. Yapay zekâ ajanları her alarmı açar, mevcut araçlarınızdan kanıt toplar, gerçek olup olmadığına karar verir ve nedenini yazar. Önemli bir adım gerektiğinde bir insan devreye girer.

**Agentic SecOps** aynı fikrin bütün güvenlik operasyonlarına uygulanmış halidir: tehdit avı, müdahale, raporlama ve bunların etrafındaki iş akışları.

## Agentic SOC nasıl çalışır?

1. **Bağlanır.** Elinizdeki SIEM, uç nokta, e-posta, kimlik ve bulut araçlarını okur.
2. **İnceler.** Tekrar eden alarmları birleştirir, göstergeleri araştırır, izi araçlar arasında sürer.
3. **Karar yazar.** Her alarm için sonuç, önem derecesi ve kanıtlı bir vaka hazırlar.
4. **Sorar.** Hesap kapatmak veya bilgisayarı ağdan ayırmak için bir insanı bekler.
5. **Kaydeder.** Kim önerdi, kim onayladı, ne zaman; denetim için saklar.

## Klasik SOAR, yapay zekâ asistanı ve agentic SOC farkı

|   | Klasik SOAR | Yapay zekâ asistanı | Agentic SOC |
| --- | --- | --- | --- |
| İşi kim başlatır | Kural veya senaryo | Analist sorar | Ajan, her alarmda |
| Durum yeniyse | Durur ya da insana gider | Sorulara cevap verir | Akıl yürütür, kanıt toplar |
| Elinize ne geçer | Çalışmış bir senaryo | Bir öneri | Kararı ve kanıtı yazılmış bir vaka |
| Riskli adımı kim atar | Senaryoda ne yazıyorsa | Analist | Onay veren bir insan |

Bunlar birbirini tamamlar. Bilinen tehditlerde hazır senaryolar hâlâ en iyi cevaptır. Ajanlar, hiçbir senaryonun beklemediği alarmlarda işe yarar.

## “Yerli” derken neye bakmalı?

Şirketin adresi tek başına yetmez. Yerli bir arayüzün arkasında yurt dışındaki bir yapay zekâ servisi çalışıyorsa, alarmlarınız ve sorgularınız yine oraya gider. Asıl soru, kontrolün kimde olduğudur.

- **Veri:** Loglar ve alarmlar kurumun ağından çıkıyor mu?
- **Model:** Yapay zekâ modeli kimin, nerede çalışıyor?
- **Kapatma düğmesi:** Dışarıdan biri sistemi durdurabilir mi?
- **Muhatap:** Türkiye’de sözleşme yapacağınız bir şirket var mı?
- **Kayıt:** Yapay zekânın her adımını denetçiye gösterebilir misiniz?

## KVKK, BDDK ve 7545 için neden önemli?

KVKK, BDDK düzenlemeleri ve 7545 sayılı Siber Güvenlik Kanunu, olaylara nasıl müdahale ettiğinizi gösterebilmenizi bekler. Öneren, onaylayan ve zaman bilgisi vakanın içinde duruyorsa bu cevap baştan hazırdır. Yine de hiçbir ürün tek başına uyum sağlamaz; kayıtlar denetim çalışmanızı destekler.

## İnternetsiz (air-gapped) çalışabilir mi?

Evet, verinizi okuyan her parça içerideyse. En çok unutulan parça yapay zekâ modelidir. Test etmesi kolaydır: ağı kesin ve incelemelerin sürüp sürmediğine bakın.

## Satıcıya sorulacak on soru

1. Bütün alarmları mı inceliyor, yoksa bir kısmını mı?
2. Her karara nasıl vardığını okuyabilir miyim?
3. Hangi adımları insan onayı olmadan asla atamaz?
4. Önce sadece öneri modunda başlayabilir miyim?
5. Ajan hangi araçları kullanabilir, buna kim karar verir?
6. Saldırgan bir e-postanın içine yapay zekâya talimat yazarsa ne olur?
7. Model nerede çalışıyor, sorguları kim görüyor?
8. İnternet kesilince çalışmaya devam ediyor mu?
9. SIEM veya EDR ürünümü değiştirmem gerekir mi?
10. Deneme kendi alarmlarımla yapılabilir mi?

## Singularity bunu nasıl yapıyor?

AutoSecOps, Singularity’nin agentic SOC platformu. 2.000’den fazla entegrasyonla mevcut araçlarınızın üzerinde çalışır ve ciddi adımlar için bir insanı bekler. Bulutta, kendi sunucularınızda veya tamamen internetsiz kurulabilir. Kendi geliştirdiğimiz Singularity modelleriyle kendi sunucunuzda çalıştığında hiçbir log, olay veya sorgu ağınızdan çıkmaz.

Türkiye’deki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Ofislerimiz İstanbul, Delaware (ABD) ve Seul’de (Güney Kore).

AutoSecOps, SIEM veya EDR ürününüzün yerine geçmez. Bulut tabanlı bir yapay zekâ sağlayıcısı seçerseniz, gönderilen sorguları o sağlayıcı görür.

## Sık sorulan sorular

### Agentic SOC, güvenlik analistlerinin yerini alır mı?

Hayır. Okuma ve kanıt toplama işini üstlenir. Kritik kararları insanlar verir, kuralları onlar koyar ve yorum isteyen vakalarla onlar ilgilenir.

### Yapay zekâ destekli SOC ile agentic SOC arasındaki fark nedir?

Yapay zekâ destekli SOC, sohbet asistanları dahil her türlü yapay zekâ kullanımını kapsar. Agentic SOC daha dardır: ajanlar incelemeyi alarmdan yazılı vakaya kadar kendileri yürütür.

### Saldırgan yapay zekâyı kandırırsa ne olur?

Sistem buna göre tasarlanmış olmalı. Ajanlar sadece izin verdiğiniz araçları kullanmalı, yalıtılmış bir ortamda çalışmalı ve her değişikliği bir insana sormalı. O zaman e-postadaki gizli talimat tehlikeli bir şey tetikleyemez.

### Verilerim yurt dışına çıkar mı?

AutoSecOps’u kendi sunucunuzda yerel bir modelle çalıştırırsanız çıkmaz; hiçbir log, olay veya sorgu ağınızdan ayrılmaz. Bulut tabanlı bir yapay zekâ sağlayıcısı seçerseniz sorgular o sağlayıcıya gider.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. Türkiye’deki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Kardeş şirketleri ABD ve Güney Kore’dedir.

## Sırada ne var?

Ürün

### AutoSecOps

Her alarmı inceleyen agentic SOC.

Ürün

### Foundation Models

Kendi duvarlarınızın içinde çalışan siber güvenlik modelimiz.

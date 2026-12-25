---
title: "Yapay zekâ güvenliği nedir? Riskler ve çözümler"
description: "Yapay zekâ güvenliği; prompt injection, veri sızıntısı ve kontrolden çıkan ajanlara karşı korumadır. Beş temel risk, alınacak önlemler ve kontrol listesi."
url: https://www.singularityrd.com/yapay-zeka-guvenligi.html
---

# Yapay zekâ güvenliği nedir, nasıl sağlanır?

Yapay zekâ güvenliği, kurumda kullanılan yapay zekâ araçlarını ve ajanlarını kandırılmaya, veri sızdırmaya ve zararlı iş yapmaya karşı korumaktır.

AI security · rehber

Kısaca

Üç şeyi koruyun: yapay zekâya giden veriyi, yapay zekâya gelen talimatı ve yapay zekânın yaptığı işi. En kritik olan üçüncüsüdür.

[Read in English](https://www.singularityrd.com/ai-security.html)

[한국어로 읽기](https://www.singularityrd.com/ko-ai-agent-security.html)

Eskiden yapay zekâ sadece cevap yazıyordu. Bugün ajanlar dosya siliyor, komut çalıştırıyor, e-posta gönderiyor. Yanlış bir cevap can sıkar. Yanlış bir işlem üretimi durdurur.

## İki ayrı konu: yapay zekânın güvenliği, yapay zekâ ile güvenlik

Bu iki kavram sık karışır. **Yapay zekânın güvenliği**, kullandığınız yapay zekâyı korumaktır ve bu sayfanın konusudur. **Yapay zekâ ile güvenlik** ise saldırıları yapay zekâyla yakalamaktır. Onun için [agentic SOC rehberine](https://www.singularityrd.com/yerli-agentic-soc.html) bakın.

## Beş temel risk

| Risk | Nasıl görünür | İlk önlem |
| --- | --- | --- |
| Prompt injection | E-postaya, web sayfasına veya dosyaya gizlenen talimat ajanı yönlendirir | Dış içeriği veri say, işlemi çalışmadan önce denetle |
| Veri sızıntısı | Çalışan müşteri listesini sohbet sitesine yapıştırır | Kişisel veriyi tarayıcıda maskele |
| Aşırı yetki | Ajan, kullanan kişinin bütün yetkileriyle çalışır | En az yetki, geri alınamaz işte insan onayı |
| Gölge yapay zekâ | BT’nin bilmediği araçlar ve kişisel hesaplar | Önce envanter çıkar |
| Zehirli araçlar | Zararsız görünen bir MCP sunucusu sonradan davranış değiştirir | İzinli araç listesi, değişince yeniden onay |

## Prompt injection nasıl önlenir?

Tek bir filtreyle önlenmez. Model, iyi yazılmış bir talimata er ya da geç kanabilir. Bu yüzden asıl soru “ajan kanarsa ne olur?” olmalıdır. Kandırılan bir ajanın zararlı işlemi, çalışmadan hemen önce durdurulabiliyorsa saldırı sonuç vermez.

1. Dışarıdan gelen her metni talimat değil, veri kabul edin.
2. Her komutu, dosya yazımını ve web isteğini çalışmadan önce kurala göre denetleyin.
3. Silme, ödeme ve yayına alma gibi işlemlerde insan onayı isteyin.
4. Onayı ajanın dışında tutun. Ajan kendi kendine izin verememeli.
5. Her kararı, sonradan değiştirilemeyecek şekilde kaydedin.

## ChatGPT’yi yasaklamak çözüm mü?

Genelde değil. Yasak, kullanımı bitirmez, telefona taşır ve görünmez yapar. Daha iyi yol, çalışanın aracı kullanmasına izin verip kişisel veriyi yola çıkmadan maskelemektir.

## Bu hafta yapabileceğiniz kontrol listesi

- Hangi ekip hangi yapay zekâ aracını kullanıyor, listeleyin.
- Kod yazan ajanların hangi yetkilerle çalıştığına bakın.
- Bağlı MCP sunucularını sayın, tanımadığınızı kaldırın.
- Canlı sistem şifrelerini ajanların erişebildiği yerlerden çıkarın.
- Geri alınamaz işlemleri yazın ve onaya bağlayın.
- Kendi sohbet botunuza saldırı testi yapın.

## KVKK ve 7545 açısından

Çalışanın yapay zekâya yazdığı kişisel veri de kişisel veridir. Nereye gittiğini ve kimin izin verdiğini gösterebilmeniz gerekir. 7545 sayılı Siber Güvenlik Kanunu ve BDDK düzenlemeleri de kayıt ve kontrol bekler. Hiçbir ürün tek başına uyum sağlamaz, ama kaydı olmayan bir kurum soruya cevap veremez.

## Singularity bunu nasıl yapıyor?

[AIDR](https://www.singularityrd.com/aidr.html)

, yapay zekâ ajanlarının her işlemini çalışmadan önce denetler. Güvenli iş geçer, zararlı adım durur, geri alınamaz işlem bir insanı bekler. Claude Code, Codex, OpenCode, OpenClaw ve MCP araçlarıyla çalışır. Cursor ve VS Code Copilot desteği önizlemededir.

Tarayıcıda ise ad, T.C. kimlik numarası, IBAN ve anahtarlar ChatGPT, Gemini, Claude ve Copilot’a gitmeden maskelenir. AIDR bulutta, kendi sunucunuzda veya internetsiz ağda çalışır. Kendi sunucunuzda bize hiç veri gönderilmez.

Kendi yapay zekâ uygulamanızı yayına almadan önce saldırıyla denemek için [Breakpoint](https://www.singularityrd.com/breakpoint.html)’e bakın. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### Yapay zekâ güvenliği ile siber güvenlik aynı şey mi?

Hayır. Siber güvenlik bütün sistemleri korur. Yapay zekâ güvenliği, modellere, ajanlara ve onlara verilen veriye özgü riskleri ele alır. Klasik güvenlik araçları gizli bir talimatı tanımaz.

### Prompt injection tamamen engellenebilir mi?

Bugün hiçbir yöntem tam engel sözü veremez. Zararı engellemek mümkündür: işlem çalışmadan önce denetlenirse kandırılan ajan zararlı adımı atamaz.

### Yapay zekâ ajanlarına hangi yetkiler verilmeli?

İşi yapmaya yeten en az yetki. Silme, ödeme, yayına alma ve yetki değiştirme gibi geri alınması zor işlemler her zaman insan onayına bağlanmalı.

### Verilerimiz ChatGPT’ye gitmeden korunabilir mi?

Evet. AIDR ad, T.C. kimlik numarası, IBAN ve anahtarları tarayıcıdan çıkmadan maskeler ve cevabı yalnızca çalışanın ekranında geri açar.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### AIDR

Ajanların her işlemini çalışmadan önce denetler.

Rehber

### Yapay zekâ ile sızma testi

Uygulamanıza saldırgandan önce siz saldırın.

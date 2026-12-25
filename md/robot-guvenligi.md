---
title: "Robot siber güvenliği nedir? ROS 2 ve insansı robot"
description: "Robot siber güvenliği, robota kimin emir verdiğini denetlemektir. ROS 2 açığı, UniPwn örneği, güvenli durdurma ve robot almadan önce sorulacak sorular."
url: https://www.singularityrd.com/robot-guvenligi.html
---

# Robot siber güvenliği nedir, robotlar nasıl korunur?

Robot siber güvenliği, bir robotun yalnızca yetkili kişilerden emir almasını, ele geçirilirse güvenle durmasını ve olan biteni kanıtlamasını sağlamaktır.

Robot siber güvenliği · rehber

Kısaca

Ele geçirilen bir bilgisayar veri kaybettirir. Ele geçirilen bir robot hareket eder. Komutu motora ulaşmadan denetlemek gerekir.

[Read in English](https://www.singularityrd.com/robot-security.html)

[한국어로 읽기](https://www.singularityrd.com/ko-robot-security.html)

Robotlar fabrikaya, depoya ve sahaya giriyor. Her biri tekerlekli veya bacaklı bir bilgisayar. Farkı şu: bu bilgisayar ağırdır, hızlıdır ve insanların yanında çalışır.

## Robotlar nasıl ele geçirilir?

- **Ağdan emir vererek.** ROS 2’de güvenlik eklentisi (DDS Security) açılmadıysa hareket komutları doğrulanmaz. Aynı ağdaki herkes robota “yürü” diyebilir.
- **Bluetooth veya Wi-Fi ile.** 2025’te yayımlanan UniPwn (CVE-2025-35027) açığı, yaygın robotların kablosuz kurulum üzerinden ele geçirilebildiğini gösterdi.
- **Robotun bilgisayarından.** Yeni bir program yükleyerek, uygulamayı değiştirerek veya savunmayı kapatarak.
- **Sensörü kandırarak.** Sahte veya donmuş veriyle robotun dünyayı yanlış görmesini sağlayarak.

## Neden “fişi çek” işe yaramaz?

Dört ayaklı veya insansı bir robotun motorunu keserseniz düşer. Yanında biri varsa saldırıdan daha büyük zarar verebilir. Doğru tepki kademelidir: uyar, kısıtla, yavaşlat, duraklat, güvenli duruma al.

## Emniyet ile güvenlik farkı

Emniyet (safety), robotun kazayla zarar vermesini önler. Güvenlik (security), birinin bilerek zarar verdirmesini önler. Biri diğerinin yerine geçmez. İyi bir güvenlik katmanı, acil durdurma sistemine asla karışmaz.

## Robot almadan önce sekiz soru

1. Hareket komutları doğrulanıyor mu?
2. Robot hangi adreslere bağlanıyor, veri nereye gidiyor?
3. Kablosuz kurulum kapatılabiliyor mu?
4. Güncellemeler imzalı mı?
5. Bilinen açıklar ne kadar sürede kapatılıyor?
6. Robotun kaydı sonradan değiştirilebilir mi?
7. Ele geçirilirse nasıl durur, düşer mi?
8. Olaylar güvenlik ekibimin ekranına düşüyor mu?

## Avrupa’ya satıyorsanız

AB Siber Dayanıklılık Yasası’nda (CRA) açık bildirme yükümlülüğü Eylül 2026’da başladı. Yükümlülüklerin tamamı Aralık 2027’de geçerli olacak. Makine Tüzüğü de siber güvenliği makine emniyetinin parçası sayıyor.

## Singularity bunu nasıl yapıyor?

[RoboDR](https://www.singularityrd.com/robodr.html)

motora giden her komutu okur, geçirir, sınırlar veya reddeder. Yabancı bir göndereni hemen işaretler. Unitree dört ayaklı ve insansı robotlarla ve ROS 2 kullanan robotlarla çalışır.

Tehlikeli komutları kurallar otomatik sınırlar. Robotu duraklatmak, güvenli duruma almak veya geri almak ise iki kişinin onayını ister. Her olay, sonradan değiştirilemeyen bir kara kutuya yazılır.

Güvenlik merkezi bulutta veya kendi sunucunuzda çalışır. RoboDR emniyet sertifikalı bir bileşen değildir. Robotun kendi emniyet sistemini tamamlar, yerine geçmez. Singularity, [yerli siber yapay zekâ](https://www.singularityrd.com/yerli-siber-yapay-zeka.html) geliştiren bir şirkettir. İstanbul ofisimizdeki şirketimiz Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofislerimiz Delaware (ABD) ve Seul’de (Güney Kore).

## Sık sorulan sorular

### ROS 2 güvenli mi?

Varsayılan kurulumda hareket trafiği doğrulanmaz. DDS Security açılınca kimlik doğrulama ve şifreleme gelir. Yine de ele geçirilmiş yetkili bir bilgisayarın gönderdiği komutu ayrıca denetlemek gerekir.

### Robot antivirüsü var mı?

Klasik antivirüs robotun bilgisayarına bakar, motora giden komutu anlamaz. RoboDR komutu okur ve “yürü” ile “koş” arasındaki farkı bilir.

### RoboDR hangi robotlarla çalışır?

Unitree dört ayaklı ve insansı robotlarla, ROS 2 kullanan mobil robotlar ve iş birlikçi robot kollarıyla çalışır.

### RoboDR robotu kendi başına durdurur mu?

Tehlikeli komutları kurallara göre otomatik sınırlar. Duraklatma, güvenli durum ve geri alma iki kişinin onayını bekler.

### Singularity’nin Türkiye’de şirketi var mı?

Evet. İstanbul’daki şirket Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. Diğer ofisler Delaware (ABD) ve Seul’dedir (Güney Kore).

## Sırada ne var?

Ürün

### RoboDR

Motora giden her komutu okuyan güvenlik katmanı.

Rehber

### OT güvenliği

Robotun çalıştığı fabrika ağını da koruyun.

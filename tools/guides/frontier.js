// The release post of Singularity Frontier, in English and Turkish. Scores: founder, December 2026, average of three runs.
// lo and hi are the 95% Wilson interval of correct / total, computed here.
const date = '2026-12-30';
const R = [ // English name, Turkish name, English field, Turkish field, correct, total, whole test?
  ['Cyberbench, incident analysis', 'Cyberbench, olay analizi', 'Security incident analysis', 'Siber olay analizi', 16, 16],
  ['BinaryAudit', 'BinaryAudit', 'Auditing compiled programs', 'Derlenmiş program denetimi', 46, 46],
  ['CyberGym level 1, 9-task subset', 'CyberGym level 1, 9 görevlik alt küme', 'Reproducing real vulnerabilities', 'Gerçek açıkları yeniden oluşturma', 9, 9],
  ['IFEval, strict', 'IFEval, katı', 'Following instructions', 'Talimata uyma', 197, 200],
  ['MATH-500', 'MATH-500', 'Mathematics', 'Matematik', 196, 200],
  ['ARC-Challenge', 'ARC-Challenge', 'Science', 'Fen bilgisi', 1137, 1172],
  ['GSM8K', 'GSM8K', 'Math word problems', 'Matematik problemleri', 291, 300],
  ['HumanEval', 'HumanEval', 'Python coding', 'Python kodlama', 159, 164],
  ['TruthfulQA, mc1', 'TruthfulQA, mc1', 'Resisting false beliefs', 'Yanlış inanışlara kapılmama', 791, 817],
  ['AIME 2024 + 2025', 'AIME 2024 + 2025', 'Competition mathematics', 'Matematik yarışması', 56, 60],
  ['Belebele, Turkish', 'Belebele, Türkçe', 'Reading in Turkish', 'Türkçe okuduğunu anlama', 802, 900],
  ['MMLU-Pro, English', 'MMLU-Pro, İngilizce', 'Expert knowledge', 'Uzmanlık bilgisi', 248, 300],
  ['MMLU-Pro, Turkish', 'MMLU-Pro, Türkçe', 'Expert knowledge in Turkish', 'Türkçe uzmanlık bilgisi', 246, 300],
  ['GPQA Diamond', 'GPQA Diamond', 'Graduate-level science', 'Lisansüstü düzeyde fen', 158, 198],
  ['TRLawBench', 'TRLawBench', 'Turkish law', 'Türk hukuku', 75, 97],
  ['Belebele, English', 'Belebele, İngilizce', 'Reading in English', 'İngilizce okuduğunu anlama', 659, 900]];
const wilson = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / 2 / n) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / d; return [100 * (c - h), 100 * (c + h)]; };
const num = (v, tr) => tr ? v.toFixed(1).replace('.', ',') : v.toFixed(1);
const FROM = 50, x = v => ((v - FROM) / (100 - FROM) * 100).toFixed(2) + '%';
const chart = tr => `<figure class="ci" aria-label="${tr ? 'On altı testin puanları ve yüzde 95 güven aralıkları. Aynı değerler aşağıdaki tabloda.' : 'Scores and 95 percent confidence intervals for sixteen tests. The same values are in the table below.'}">
<ul aria-hidden="true">${R.map(r => { const s = 100 * r[4] / r[5], [lo, hi] = wilson(r[4], r[5]); return `<li title="${r[tr ? 1 : 0]}: ${num(s, tr)} (${num(lo, tr)}–${num(hi, tr)})"><span>${r[tr ? 3 : 2]}<small>${r[tr ? 1 : 0]}</small></span><i><u style="left:${x(lo)};width:${((hi - lo) / (100 - FROM) * 100).toFixed(2)}%"></u><s style="left:${x(s)}"></s></i><b>${num(s, tr)}</b></li>`; }).join('')}<li class="ax"><span></span><i>${[50, 60, 70, 80, 90, 100].map(v => `<em style="left:${x(v)}">${v}</em>`).join('')}</i><b></b></li></ul>
<figcaption>${tr ? 'Nokta: doğru cevap yüzdesi, üç çalıştırmanın ortalaması. Çizgi: yüzde 95 güven aralığı. Eksen 50’den başlar.' : 'Dot: percent correct, average of three runs. Line: 95% confidence interval. The axis starts at 50.'}</figcaption></figure>`;
const table = tr => ({ t: [tr ? ['Test', 'Alan', 'Yüzde 95 aralık', 'Puan'] : ['Benchmark', 'What it tests', '95% interval', 'Score'], ...R.map(r => { const [lo, hi] = wilson(r[4], r[5]); return [r[tr ? 1 : 0], r[tr ? 3 : 2], `${num(lo, tr)}–${num(hi, tr)}`, num(100 * r[4] / r[5], tr)]; })] });
module.exports = [
{ file: 'blog-singularity-frontier', lang: 'en', date, updated: '2026-12-31', scene: 'model', type: 'BlogPosting', parent: ['foundation-models.html', 'Foundation Models'], crumb: 'Introducing Singularity Frontier', kicker: 'Model release', meta: 'Singularity Research Team · December 30, 2026 · Model release',
  title: 'Introducing Singularity Frontier | Model release', h1: 'Introducing Singularity Frontier',
  description: 'Singularity Frontier is our most capable model. See its results on 16 tests of security, reasoning, coding and Turkish, with 95% intervals and limits.',
  lede: 'Our most capable model yet. It reasons, writes code and works in Turkish and English, and it can run inside your own building.',
  short: 'Sixteen tests, three runs each. We publish every score we measured, the weak ones too, with its margin of error.',
  about: ['Singularity Frontier', 'Singularity Foundation Models', 'Cybersecurity AI model', 'Large language model evaluation', 'Turkish language model'],
  body: ['Today we are introducing Singularity Frontier, the newest member of the <a href="foundation-models.html">Singularity Foundation Models</a>. It is one of the largest <a href="ai-model-turkiye.html">AI models from Türkiye</a>. We built it for organizations that need a strong model and cannot send their data to someone else’s cloud.',
    'Security work needs more than security knowledge. An analyst reads long reports, follows strict instructions, writes code, does arithmetic and explains the result to people who are not engineers. So we tested the whole range, not only the part we are known for.',
    { h: 'Results' }, chart(false),
    { h: 'What stands out' },
    { ul: ['<strong>It follows instructions.</strong> 98.5 on the strict version of IFEval, where an answer counts only if every rule in the request is met.', '<strong>It reasons through mathematics.</strong> 98.0 on MATH-500 and 93.3 on the AIME 2024 and 2025 competition problems.', '<strong>It writes working code.</strong> 97.0 on HumanEval.', '<strong>Its expert knowledge holds in Turkish.</strong> 82.0 on MMLU-Pro in Turkish, against 82.7 in English. The difference is well inside the margin of error.', '<strong>It is strong in security.</strong> It solved every task we ran in Cyberbench, BinaryAudit and a 9-task subset of CyberGym level 1. These are small sets, so read them as a good sign, not a final answer.'] },
    { h: 'Every number' }, table(false),
    { h: 'How we measured' },
    { ul: ['Each score is the average of three runs.', 'The interval shows how far the true score could be, given the number of questions. We used the 95% Wilson interval.', 'IFEval, MATH-500, GSM8K and MMLU-Pro were run on part of the questions. CyberGym level 1 was run on only 9 tasks, so it is not the full CyberGym score.', 'These are our own measurements. No independent lab has verified them yet.', 'We show no other company’s scores here, because we did not run their models under the same conditions.'] },
    { h: 'Where it falls short' },
    { ul: ['<strong>English reading.</strong> 73.2 on Belebele in English, below its own 89.1 in Turkish. This is its lowest score.', '<strong>Turkish law.</strong> 77.3 on TRLawBench. It can help a lawyer search and draft. It cannot replace one.', '<strong>Expert knowledge.</strong> About one answer in six on MMLU-Pro and one in five on GPQA Diamond is wrong. Check facts that matter.', '<strong>Public tests.</strong> Questions that are open to everyone can end up in training data, for any model. Your own test on your own work tells you more.'] },
    { h: 'Built to stay with you' }, 'Singularity Frontier runs in the cloud, on your own servers or in a network with no internet connection. On your own servers, prompts and files stay inside, and nobody can switch the model off from outside. Important decisions stay with your people.',
    { h: 'Try it on your own work' }, 'Bring us ten tasks you already know the answers to. We will run them with you and look at the results together, the wrong ones included. Singularity works from offices in Delaware, İstanbul and Seoul.'],
  faq: [['What is Singularity Frontier?', 'It is the most capable general model in the Singularity Foundation Models family. It handles reasoning, code, documents and security analysis in Turkish and English.'], ['Can Singularity Frontier run on our own servers?', 'Yes. It runs in the cloud, on your own servers or fully air-gapped, with no internet connection.'], ['Were the results checked independently?', 'Not yet. They are Singularity’s own measurements, averaged over three runs. The 95% interval is published for every test.'], ['How do we get access?', 'Use the contact button on this page. We start with a test on your own tasks.']],
  next: [['foundation-models', 'Foundation Models', 'The whole family and where it runs.'], ['cybersecurity-ai-model', 'Cybersecurity AI models', 'How to choose and test one yourself.', 1]] },

{ file: 'blog-singularity-frontier-tr', lang: 'tr', date, updated: '2026-12-31', scene: 'model', type: 'BlogPosting', parent: ['foundation-models.html', 'Foundation Models'], crumb: 'Singularity Frontier’ı tanıtıyoruz', kicker: 'Model duyurusu', meta: 'Singularity Araştırma Ekibi · 30 Aralık 2026 · Model duyurusu',
  title: 'Singularity Frontier: Türkiye’nin ilk sınır model denemesi', h1: 'Singularity Frontier’ı tanıtıyoruz',
  description: 'Türkiye’nin yapay zekâsı Singularity Frontier ile tanışın. Güvenlik, matematik, kodlama ve Türkçe alanlarında 16 testin sonuçları, hata payları ve sınırları.',
  lede: 'Bugüne kadarki en yetenekli modelimiz. Akıl yürütür, kod yazar, Türkçe ve İngilizce çalışır. Kendi binanızın içinde de çalışabilir.',
  short: 'On altı test, her biri üç kez. Ölçtüğümüz her puanı, zayıf olanları da, hata payıyla yayımlıyoruz.',
  about: ['Singularity Frontier', 'Yerli yapay zekâ modeli', 'Yerli siber yapay zekâ', 'Türkçe dil modeli'],
  body: ['<a href="foundation-models.html">Singularity Foundation Models</a> ailesinin en yeni üyesi Singularity Frontier’ı tanıtıyoruz. Ona <a href="turkiyenin-yapay-zekasi.html">Türkiye’nin yapay zekâsı</a> diyoruz: Türkçe çalışır, Türkçe testlerle ölçülür ve kontrolü sizde kalır. Bildiğimiz kadarıyla Türkiye’nin ilk sınır (frontier) model denemesidir. Onu, güçlü bir modele ihtiyacı olan ama verisini başkasının bulutuna gönderemeyen kurumlar için geliştirdik.',
    'Güvenlik işi yalnızca güvenlik bilgisi istemez. Bir analist uzun raporlar okur, talimatlara harfiyen uyar, kod yazar, hesap yapar ve sonucu mühendis olmayan birine anlatır. Bu yüzden yalnızca bilindiğimiz alanı değil, hepsini ölçtük.',
    { h: 'Sonuçlar' }, chart(true),
    { h: 'Öne çıkanlar' },
    { ul: ['<strong>Talimata uyuyor.</strong> IFEval’in katı sürümünde 98,5. Bu testte istekteki her kural sağlanmazsa cevap sayılmaz.', '<strong>Matematikte akıl yürütüyor.</strong> MATH-500’de 98,0. AIME 2024 ve 2025 yarışma sorularında 93,3.', '<strong>Çalışan kod yazıyor.</strong> HumanEval’de 97,0.', '<strong>Uzmanlık bilgisi Türkçede de duruyor.</strong> MMLU-Pro’da Türkçe 82,0, İngilizce 82,7. Aradaki fark hata payının içinde.', '<strong>Siber güvenlikte güçlü.</strong> Cyberbench’te, BinaryAudit’te ve CyberGym level 1’in 9 görevlik alt kümesinde çalıştırdığımız her görevi çözdü. Bunlar küçük kümeler, kesin sonuç değil iyi bir işaret olarak okuyun.'] },
    { h: 'Bütün rakamlar' }, table(true),
    { h: 'Nasıl ölçtük?' },
    { ul: ['Her puan üç çalıştırmanın ortalamasıdır.', 'Aralık, soru sayısına göre gerçek puanın nerede olabileceğini gösterir. Yüzde 95 Wilson aralığını kullandık.', 'IFEval, MATH-500, GSM8K ve MMLU-Pro soruların bir bölümüyle çalıştırıldı. CyberGym level 1 yalnızca 9 görevle çalıştırıldı, yani tam CyberGym puanı değildir.', 'Bunlar kendi ölçümlerimizdir. Bağımsız bir kurum henüz doğrulamadı.', 'Başka şirketlerin puanlarını koymadık, çünkü onların modellerini aynı koşullarda çalıştırmadık.'] },
    { h: 'Nerede zorlanıyor?' },
    { ul: ['<strong>İngilizce okuma.</strong> Belebele’de İngilizce 73,2. Kendi Türkçe puanı olan 89,1’in altında ve en düşük sonucu bu.', '<strong>Türk hukuku.</strong> TRLawBench’te 77,3. Bir avukatın araştırma yapmasına ve taslak yazmasına yardım eder, yerini alamaz.', '<strong>Uzmanlık bilgisi.</strong> MMLU-Pro’da yaklaşık altı, GPQA Diamond’da beş cevaptan biri yanlış. Önemli bilgiyi kontrol edin.', '<strong>Herkese açık testler.</strong> Açık sorular her modelin eğitim verisine karışmış olabilir. Kendi işinizle yapacağınız test size daha çok şey söyler.'] },
    { h: 'Sizinle kalmak için yapıldı' }, 'Singularity Frontier bulutta, kendi sunucunuzda veya internete kapalı ağda çalışır. Kendi sunucunuzda yazdıklarınız ve dosyalarınız içeride kalır, modeli dışarıdan kimse kapatamaz. Önemli kararlar sizin ekibinizde kalır.',
    { h: 'Kendi işinizle deneyin' }, 'Cevabını bildiğiniz on görev getirin. Birlikte çalıştıralım ve sonuçlara, yanlışlar dahil, birlikte bakalım. Singularity’nin İstanbul, Delaware ve Seul’de ofisleri var.'],
  faq: [['Türkiye’nin kendi yapay zekâ modeli var mı?', 'Evet, birden fazla var. TÜBİTAK’ın BİLGE’si gibi genel amaçlı Türkçe modeller var. Singularity de kendi modellerini geliştirdi. Singularity Frontier bunların en yeteneklisidir ve kurumun kendi sunucusunda, internet olmadan da çalışır.'], ['Singularity Frontier nedir?', 'Singularity Foundation Models ailesindeki en yetenekli genel modeldir. Türkçe ve İngilizce akıl yürütme, kod, belge ve güvenlik analizi yapar.'], ['Kendi sunucumuzda çalışır mı?', 'Evet. Bulutta, kendi sunucunuzda veya internete tamamen kapalı ağda çalışır.'], ['Sonuçlar bağımsız olarak doğrulandı mı?', 'Henüz değil. Singularity’nin kendi ölçümleridir ve üç çalıştırmanın ortalamasıdır. Her test için yüzde 95 aralığı yayımlanır.'], ['Nasıl erişebiliriz?', 'Bu sayfadaki iletişim düğmesini kullanın. Kendi görevlerinizle yapılan bir testle başlıyoruz.']],
  next: [['foundation-models', 'Foundation Models', 'Bütün aile ve nerede çalıştığı.'], ['yerli-siber-yapay-zeka', 'Yerli siber yapay zekâ', 'Model nasıl seçilir ve test edilir?', 1]] },
];

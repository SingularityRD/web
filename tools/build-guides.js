// Builds the search guides from tools/guides/*.js:   node tools/build-guides.js .
// A guide answers one search, first in one sentence, then in full, and ends with what our product does.
// Turkish and Korean guides never name a competitor. English ones may, with a link to the vendor's own page and a date.
const fs = require('fs'), path = require('path');
const { SITE, esc, head, nav, foot } = require('./chrome.js');
const root = process.argv[2] || '.', dir = path.join(__dirname, 'guides');
const guides = fs.readdirSync(dir).filter(f => f.endsWith('.js')).flatMap(f => require(path.join(dir, f)));
const W = { tr: { faq: 'Sık sorulan sorular', short: 'Kısaca', next: 'Sırada ne var?', demo: 'Demo planlayın', other: 'Read in English', g: 'rehber', prod: 'Ürün', guide: 'Rehber' }, en: { faq: 'Questions people ask', short: 'The short version', next: 'Where to go next', demo: 'Book a demo', other: 'Türkçe oku', g: 'guide', prod: 'Product', guide: 'Guide' } };
W.ko = { faq: '자주 묻는 질문', short: '한 줄 요약', next: '다음으로 볼 내용', demo: '데모 신청', other: '', g: '안내', prod: '제품', guide: '안내' };
// The same subject in other languages. Every page names all of its versions (hreflang).
const GROUPS = [
  { en: 'sovereign-ai', tr: 'yerli-yapay-zeka' }, { en: 'cybersecurity-ai-model', tr: 'yerli-siber-yapay-zeka', ko: 'ko-cyber-ai-model' },
  { en: 'air-gapped-soc', tr: 'kapali-ag-yapay-zeka-soc', ko: 'ko-ai-soc' }, { en: 'ai-security', tr: 'yapay-zeka-guvenligi', ko: 'ko-ai-agent-security' },
  { en: 'ai-penetration-testing', tr: 'yapay-zeka-sizma-testi', ko: 'ko-ai-pentest' }, { en: 'crypto-inventory-cbom', tr: 'kriptografik-envanter', ko: 'ko-crypto-inventory' },
  { en: 'ot-security', tr: 'ot-guvenligi', ko: 'ko-ot-security' }, { en: 'robot-security', tr: 'robot-guvenligi', ko: 'ko-robot-security' },
  { en: 'security-for-ai-and-with-ai', tr: 'yapay-zeka-icin-ve-yapay-zeka-ile-guvenlik', ko: 'ko-ai-security' }, { tr: 'yapay-zeka-it-operasyonlari', ko: 'ko-aiops' },
  { en: 'ai-model-turkiye', tr: 'turkiyenin-yapay-zekasi' },
  { en: 'blog-singularity-frontier', tr: 'blog-singularity-frontier-tr' },
  { en: 'vulnerability-research', tr: 'guvenlik-acigi-arastirmasi' }];
const READ = { en: 'Read in English', tr: 'Türkçe oku', ko: '한국어로 읽기' };
const cell = (c, i, t) => t ? `<th scope="col">${c}</th>` : `<td>${c}</td>`;
const block = b => typeof b === 'string' ? (b[0] === '<' ? b : `<p>${b}</p>`) : b.h ? `<h2${b.id ? ` id="${b.id}"` : ''}>${b.h}</h2>` : b.ul ? `<ul>${b.ul.map(x => `<li>${x}</li>`).join('')}</ul>` : b.ol ? `<ol>${b.ol.map(x => `<li>${x}</li>`).join('')}</ol>`
  : `<div class="tw${b.t[0].length > 4 ? ' wide' : ''}${b.cls ? ' ' + b.cls : ''}"><table><thead><tr>${b.t[0].map((c, i) => cell(c, i, 1)).join('')}</tr></thead><tbody>${b.t.slice(1).map(r => `<tr>${r.map((c, i) => cell(c, i)).join('')}</tr>`).join('')}</tbody></table></div>`;
const file = f => f.endsWith('.html') ? f : f + '.html';

for (const g of guides) {
  const w = W[g.lang], url = `${SITE}/${g.file}.html`, group = GROUPS.find(x => x[g.lang] === g.file) || {}, langs = Object.keys(group);
  const alternates = langs.length ? langs.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}/${group[l]}.html" />\n`).join('') + (group.en ? `<link rel="alternate" hreflang="x-default" href="${SITE}/${group.en}.html" />\n` : '') : '';
  const feed = g.lang === 'ko' ? `<link rel="alternate" type="application/rss+xml" title="싱귤래리티 코리아" href="${SITE}/rss.xml" />\n` : '';
  const org = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'Singularity Research and Development Inc.', url: SITE + '/' }, L = { tr: 'tr-TR', ko: 'ko-KR', en: 'en-US' }[g.lang];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': g.type || 'TechArticle', '@id': url + '#article', headline: g.h1, description: g.description, url, mainEntityOfPage: url, image: SITE + '/assets/og-v4.jpg', datePublished: g.date, dateModified: g.updated || g.date, inLanguage: L, about: g.about, author: { '@id': SITE + '/#organization' }, publisher: org },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Singularity', item: SITE + '/' }, ...(g.parent ? [{ '@type': 'ListItem', position: 2, name: g.parent[1], item: `${SITE}/${g.parent[0]}` }] : []), { '@type': 'ListItem', position: g.parent ? 3 : 2, name: g.h1, item: url }] },
    ...(g.items ? [{ '@type': 'ItemList', '@id': url + '#list', name: g.h1, itemListElement: g.items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, url: /^https/.test(u) ? u : `${SITE}/${u}` })) }] : []),
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: L, mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
  const html = `<!doctype html>
<html lang="${g.lang}">
<head>
${head({ ...g, file: g.file + '.html', share: g.title, type: 'article', alternates: alternates + feed })}
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
</head>
<body class="doc" data-scene="${g.scene}">

${nav(g.file + '.html', g.lang)}

<main id="main">
<div class="show" id="top" data-tone="dark">
  <div class="sky"><canvas id="c-show" aria-hidden="true"></canvas></div>
  <section class="wrap" id="lead">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Singularity</a><i>/</i>${g.parent ? `<a href="${g.parent[0]}">${g.parent[1]}</a><i>/</i>` : ''}<span aria-current="page">${esc(g.crumb)}</span></nav>
    <h1>${esc(g.h1)}</h1>
    <p class="lede">${esc(g.lede)}</p>
    <p class="meta">${g.meta ? esc(g.meta) : `${esc(g.kicker)} · ${w.g}`}</p>
  </section>
</div>
<article class="read" data-tone="white" aria-label="${esc(g.crumb)}"><div class="wrap cols2">
<aside><p class="post-meta">${w.short}</p><p>${g.short}</p>${g.toc ? `<nav class="toc" aria-label="${g.lang === 'tr' ? 'Bu sayfada' : 'On this page'}">${g.body.filter(b => b.id).map(b => `<a href="#${b.id}">${b.h}</a>`).join('')}</nav>` : ''}${langs.filter(l => l !== g.lang).map(l => `<p><a href="${group[l]}.html" hreflang="${l}" lang="${l}">${READ[l]}</a></p>`).join('')}</aside>
<div class="prose">
${g.body.map(block).join('\n')}
<h2>${w.faq}</h2>
${g.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}
<button class="pill solid" data-contact="demo">${w.demo}</button>
</div>
</div></article>
<section class="sec night" data-tone="dark"><div class="wrap"><div class="head"><h2>${w.next}</h2></div><div class="two">${g.next.map(([f, n, t, k]) => `<article><a href="${file(f)}"><small>${k ? w.guide : w.prod}</small><h3>${n}</h3><p>${t}</p></a></article>`).join('')}</div></div></section>
</main>

${foot(g.lang)}
</body>
</html>
`;
  fs.writeFileSync(path.join(root, g.file + '.html'), html);
}
console.log(guides.length + ' guides');

// Builds the search guides from tools/guides/*.js:   node tools/build-guides.js .
// A guide answers one search, first in one sentence, then in full, and ends with what our product does.
// Turkish guides never name a competitor. English ones may, with a link to the vendor's own page and a date.
const fs = require('fs'), path = require('path');
const { SITE, esc, head, nav, foot } = require('./chrome.js');
const root = process.argv[2] || '.', dir = path.join(__dirname, 'guides');
const guides = fs.readdirSync(dir).filter(f => f.endsWith('.js')).flatMap(f => require(path.join(dir, f)));
const W = { tr: { faq: 'Sık sorulan sorular', short: 'Kısaca', next: 'Sırada ne var?', demo: 'Demo planlayın', other: 'Read in English', g: 'rehber', prod: 'Ürün', guide: 'Rehber' }, en: { faq: 'Questions people ask', short: 'The short version', next: 'Where to go next', demo: 'Book a demo', other: 'Türkçe oku', g: 'guide', prod: 'Product', guide: 'Guide' } };
const cell = (c, i, t) => t ? `<th scope="col">${c}</th>` : `<td>${c}</td>`;
const block = b => typeof b === 'string' ? (b[0] === '<' ? b : `<p>${b}</p>`) : b.h ? `<h2>${b.h}</h2>` : b.ul ? `<ul>${b.ul.map(x => `<li>${x}</li>`).join('')}</ul>` : b.ol ? `<ol>${b.ol.map(x => `<li>${x}</li>`).join('')}</ol>`
  : `<div class="tw${b.t[0].length > 4 ? ' wide' : ''}"><table><thead><tr>${b.t[0].map((c, i) => cell(c, i, 1)).join('')}</tr></thead><tbody>${b.t.slice(1).map(r => `<tr>${r.map((c, i) => cell(c, i)).join('')}</tr>`).join('')}</tbody></table></div>`;
const file = f => f.endsWith('.html') ? f : f + '.html';

for (const g of guides) {
  const w = W[g.lang], url = `${SITE}/${g.file}.html`, pair = g.pair && file(g.pair), en = g.lang === 'en' ? g.file + '.html' : pair, tr = g.lang === 'tr' ? g.file + '.html' : pair;
  const alternates = pair ? `<link rel="alternate" hreflang="en" href="${SITE}/${en}" />\n<link rel="alternate" hreflang="tr" href="${SITE}/${tr}" />\n<link rel="alternate" hreflang="x-default" href="${SITE}/${en}" />\n` : '';
  const org = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'Singularity Research and Development Inc.', url: SITE + '/' }, L = g.lang === 'tr' ? 'tr-TR' : 'en-US';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'TechArticle', '@id': url + '#article', headline: g.h1, description: g.description, url, mainEntityOfPage: url, image: SITE + '/assets/og-v4.jpg', datePublished: g.date, dateModified: g.updated || g.date, inLanguage: L, about: g.about, author: { '@id': SITE + '/#organization' }, publisher: org },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Singularity', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: g.h1, item: url }] },
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: L, mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
  const html = `<!doctype html>
<html lang="${g.lang}">
<head>
${head({ ...g, file: g.file + '.html', share: g.title, type: 'article', alternates })}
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
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Singularity</a><i>/</i><span aria-current="page">${esc(g.crumb)}</span></nav>
    <h1>${esc(g.h1)}</h1>
    <p class="lede">${esc(g.lede)}</p>
    <p class="meta">${esc(g.kicker)} · ${w.g}</p>
  </section>
</div>
<article class="read" data-tone="white" aria-label="${esc(g.crumb)}"><div class="wrap cols2">
<aside><p class="post-meta">${w.short}</p><p>${g.short}</p>${pair ? `<p><a href="${pair}" hreflang="${g.lang === 'tr' ? 'en' : 'tr'}" lang="${g.lang === 'tr' ? 'en' : 'tr'}">${w.other}</a></p>` : ''}</aside>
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

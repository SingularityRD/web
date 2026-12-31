// Builds the eight product pages as stories, from the files in tools/pages:
//   <slug>.json        title, description, name, fit (meta and "built for")
//   <slug>.story.json  hook, stake, scene, chapters, shift, limits, pilot, objections, close
//   <slug>.caps.json   the full feature list and spec table (shown folded)
//   <slug>.extra.html  sections of their own for the two flagships
//   live.json          the 3D scene, the callout and the product window of every page
// The menu, footer and contact form come from tools/chrome.js.
// Usage (from the repository root): node tools/build-pages.js .
const fs = require('fs');
const path = require('path');
const { SITE, CAL, esc, head, nav, foot, PRODUCTS } = require('./chrome.js');
const GUIDES = {"autosecops": [["blog-singularity-frontier", "The model behind it: Singularity Frontier"], ["agentic-soc-tools", "Agentic SOC tools compared"], ["yerli-agentic-soc", "Türkçe rehber"], ["air-gapped-soc", "Air-gapped AI SOC"], ["kapali-ag-yapay-zeka-soc", "Türkçe: kapalı ağda SOC"], ["ko-ai-soc", "한국어 안내"]], "aidr": [["what-is-aidr", "What is AIDR?"], ["ai-security", "AI security tools compared"], ["yapay-zeka-guvenligi", "Türkçe rehber"], ["claude-code-security", "Claude Code security"], ["ko-ai-agent-security", "한국어 안내"]], "breakpoint": [["ai-penetration-testing", "AI pentest tools compared"], ["yapay-zeka-sizma-testi", "Türkçe rehber"], ["prompt-injection-testing", "Prompt injection testing"], ["vulnerability-research", "Our vulnerability research"], ["ko-ai-pentest", "한국어 안내"]], "fennec": [["kod-guvenligi-taramasi", "Türkçe rehber"], ["crypto-inventory-cbom", "CBOM and crypto inventory"], ["kriptografik-envanter", "Türkçe: kriptografik envanter"], ["ko-crypto-inventory", "한국어 안내"]], "sonar": [["ot-security", "OT security tools compared"], ["ot-guvenligi", "Türkçe rehber"], ["ko-ot-security", "한국어 안내"]], "robodr": [["robot-security", "Robot security guide"], ["robot-guvenligi", "Türkçe rehber"], ["ko-robot-security", "한국어 안내"]], "it-ops": [["yapay-zeka-it-operasyonlari", "Türkçe rehber"]], "foundation-models": [["blog-singularity-frontier", "Singularity Frontier: the brain of the AI SOC"], ["ai-model-turkiye", "Türkiye’s AI model"], ["turkiyenin-yapay-zekasi", "Türkiye’nin yapay zekâsı"], ["sovereign-ai", "What is sovereign AI?"], ["yerli-yapay-zeka", "Türkçe rehber"], ["cybersecurity-ai-model", "How to choose a cybersecurity AI model"], ["yerli-siber-yapay-zeka", "Türkçe: yerli siber yapay zekâ"], ["ko-cyber-ai-model", "한국어 안내"]]};
const site = process.argv[2] || '.', dir = path.join(__dirname, 'pages');
const must = (c, m) => { if (!c) { console.error('FAIL: ' + m); process.exit(1); } };
const read = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const live = read('live.json');
const ORDER = ['foundation-models', 'autosecops', 'aidr', 'breakpoint', 'it-ops', 'fennec', 'sonar', 'robodr'];
const NUM = { 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six' };
// One-sentence section titles carry no full stop; the page headline always does.
const title = s => { s = String(s).trim(); return /[.!?]\s/.test(s) ? s : s.replace(/\.$/, ''); };
const headline = s => { s = String(s).trim(); return /[.!?]$/.test(s) ? s : s + '.'; };

const pages = ORDER.map(slug => {
  const d = read(slug + '.json'), s = d.story = read(slug + '.story.json'); d.caps = read(slug + '.caps.json'); d.live = live[slug];
  must(d.slug === slug && s.slug === slug && d.live, 'slug in ' + slug);
  must(s.scene.without.length === s.scene.with.length && s.chapters.length >= 4 && s.objections.length >= 5 && s.pilot.steps.length >= 3 && s.limits.items.length >= 2 && s.shift.rows.length >= 3, 'story shape in ' + slug);
  const ef = path.join(dir, slug + '.extra.html');
  d.extra = fs.existsSync(ef) ? fs.readFileSync(ef, 'utf8').replace(/\r\n/g, '\n').trim() + '\n' : '';
  d.short = slug === 'foundation-models' ? 'the models' : d.name;
  return d;
});

function page(d) {
  const s = d.story, c = d.caps, L = d.live, file = d.slug + '.html', url = `${SITE}/${file}`, isModel = d.slug === 'foundation-models';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: d.title, description: d.description, inLanguage: 'en', isPartOf: { '@id': SITE + '/#website' }, breadcrumb: { '@id': url + '#breadcrumb' }, mainEntity: { '@id': url + '#product' }, primaryImageOfPage: SITE + '/assets/og-v4.jpg' },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Singularity', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Products', item: SITE + '/#products' }, { '@type': 'ListItem', position: 3, name: d.name, item: url } ] },
    { '@type': 'SoftwareApplication', '@id': url + '#product', name: d.name, alternateName: isModel ? undefined : 'Singularity ' + d.name, description: s.hook.lede, url,
      applicationCategory: isModel ? 'Artificial intelligence model' : 'SecurityApplication', featureList: c.groups.flatMap(g => g.items),
      publisher: { '@type': 'Organization', '@id': SITE + '/#organization', name: 'Singularity Research and Development Inc.', url: SITE + '/' } },
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: s.objections.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) } ] };
  const next = pages[(pages.indexOf(d) + 1) % pages.length], off = 'Without ' + d.short, on = 'With ' + d.short;
  const works = d.fit.works && d.fit.works.length, count = c.groups.reduce((n, g) => n + g.items.length, 0), W = s.scene.without, long = v => v.length > 6 ? ' class="long"' : '';
  const chips = a => esc(a.join(', '));
  return `<!doctype html>
<html lang="en">
<head>
${head({ ...d, file, share: `${d.name}: ${s.hook.kicker}` })}
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
</head>
<body data-scene="${L.scene}" data-next="${next.live.scene}">

${nav(file)}

<main id="main">
<div class="show" id="top" data-tone="dark">
  <div class="sky"><canvas id="c-show" aria-hidden="true"></canvas><div class="call" id="pcall" data-say="${esc(JSON.stringify(L.call))}" aria-hidden="true"><b></b><span></span></div></div>
  <section class="wrap" id="lead">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Singularity</a><i>/</i><a href="index.html#products">Products</a><i>/</i><span aria-current="page">${esc(d.name)}</span></nav>
    <h1><span>${esc(d.name)}: ${esc(s.hook.kicker)}<i class="sr">.</i></span> ${esc(headline(s.hook.h1))}</h1>
    <p class="lede">${esc(s.hook.lede)}</p>
    <div class="acts2"><a class="pill white" href="${CAL}" target="_blank" rel="noopener">Book a demo</a><a class="pill" href="#story">Watch it happen</a></div>
  </section>
${s.stake ? `  <section class="wrap" id="stake" aria-label="Key fact"><b${long(s.stake.value)}>${esc(s.stake.value)}</b><p>${esc(s.stake.label)}<small>${esc(s.stake.source)}</small></p></section>
` : ''}  <section class="pin" id="story" style="--len:${(W.length + 2) * 95}" aria-labelledby="scene-h">
    <div class="stick acts">
      <article><div class="in"><h2 id="scene-h">${esc(title(s.scene.title))}</h2><p class="set">${esc(s.scene.setup)}</p></div></article>
${W.map((b, i) => `      <article><div class="in"><time${long(b.t)}>${esc(b.t)}</time><dl><div class="off"><dt>${esc(off)}</dt><dd>${esc(b.p)}</dd></div><div class="with"><dt>${esc(on)}</dt><dd>${esc(s.scene.with[i].p)}</dd></div></dl></div></article>`).join('\n')}
      <article class="last"><div class="in"><dl><div class="off"><dt>${esc(off)}</dt><dd><h3>${esc(s.scene.end.without)}</h3></dd></div><div class="with"><dt>${esc(on)}</dt><dd><h3>${esc(s.scene.end.with)}</h3></dd></div></dl></div></article>
      <ol id="times" aria-hidden="true">${W.map(b => `<li>${esc(b.t)}</li>`).join('')}<li>The end</li></ol>
    </div>
  </section>
</div>

<section class="sec night" id="live" data-tone="dark" aria-labelledby="live-h">
  <div class="wrap">
    <div class="head"><h2 id="live-h">${esc(L.h)}</h2><p>${esc(L.p)}</p></div>
    <div class="live">
      <div class="runs" role="tablist" aria-label="Situations">${L.runs.map((r, i) => `<button role="tab" id="t${i}" aria-controls="r${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}><b>${esc(r.t)}</b><span>${esc(r.s)}</span></button>`).join('')}</div>
      <div class="win"><p>${esc(d.name)}, an example</p>
${L.runs.map((r, i) => `        <div class="run" role="tabpanel" id="r${i}" aria-labelledby="t${i}"${i ? ' hidden' : ''}><ol>${r.rows.map(x => `<li><i>${esc(x[0])}</i> <span>${esc(x[1])}</span> <em class="tag ${x[2]}" style="font-style:normal">${esc(x[3])}</em></li>`).join('')}</ol><p class="end">${esc(r.end)}</p></div>`).join('\n')}
      </div>
    </div>
  </div>
</section>
${d.extra ? '\n' + d.extra : ''}
<section class="sec white" data-tone="white" aria-labelledby="case-h">
  <div class="wrap why">
    <div><h2 id="case-h">${NUM[s.chapters.length]} reasons to choose ${esc(d.short)}</h2><canvas id="c-light" aria-hidden="true"></canvas></div>
    <div>
${s.chapters.map(ch => `      <article class="rise"><h3>${esc(title(ch.h))}</h3><p>${esc(ch.p)}</p><details class="more"><summary>${esc(ch.tag)} in detail</summary><ul class="ticksl">${ch.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details></article>`).join('\n')}
    </div>
  </div>
</section>

<section class="sec shift" data-tone="cobalt" aria-labelledby="shift-h">
  <div class="wrap">
    <h2 id="shift-h">${esc(title(s.shift.title))}</h2>
    <table><thead><tr><th scope="col"><span class="sr">What changes</span></th><th scope="col">Before</th><th scope="col">${esc(on)}</th></tr></thead><tbody>
${s.shift.rows.map(r => `      <tr class="rise"><th scope="row">${esc(r.k)}</th><td>${esc(r.before)}</td><td>${esc(r.after)}</td></tr>`).join('\n')}
    </tbody></table>
  </div>
</section>

<section class="sec night" data-tone="dark" aria-labelledby="pilot-h">
  <div class="wrap">
    <h2 id="pilot-h">${esc(title(s.pilot.title))}</h2>
    <ol class="steps" style="--n:${s.pilot.steps.length}">${s.pilot.steps.map(x => `<li class="rise"><h3>${esc(title(x.h))}</h3><p>${esc(x.p)}</p></li>`).join('')}</ol>
    <div class="lim"><h2 id="limits">${esc(title(s.limits.title))}</h2><ul>${s.limits.items.map(x => `<li><h3>${esc(title(x.h))}</h3><p>${esc(x.p)}</p></li>`).join('')}</ul></div>
  </div>
</section>

<section class="sec white" id="faq" data-tone="white" aria-labelledby="faq-h">
  <div class="wrap" style="display:block">
    <div class="faqs"><h2 id="faq-h">Straight answers about ${esc(d.short)}</h2>
      <div>${s.objections.map((q, i) => `
        <details${i ? '' : ' open'}><summary><h3>${esc(q.q)}</h3></summary><p>${esc(q.a)}</p></details>`).join('')}
      </div>
    </div>
    <p class="fine">Read more: ${GUIDES[d.slug].map(([f, n]) => `<a href="${f}.html"${/^Türkçe/.test(n) ? ' hreflang="tr" lang="tr"' : /^한국어/.test(n) ? ' hreflang="ko" lang="ko"' : ''}>${n}</a>`).join(' · ')}</p>
    <details class="sheet" id="features">
      <summary><div><h2>Every feature of ${esc(d.short)}</h2><p>For your evaluation team: ${count} capabilities in ${c.groups.length} groups.</p></div></summary>
      <div class="caps">${c.groups.map(g => `<section><h3>${esc(g.h)}</h3><ul class="ticksl">${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>
      <dl class="spec">${[...c.specs, { k: 'Built for', v: null, a: d.fit.who }, ...(works ? [{ k: 'Works with', v: null, a: d.fit.works }] : [])].map(x => `<div><dt>${esc(x.k)}</dt><dd>${x.a ? chips(x.a) : esc(x.v)}</dd></div>`).join('')}</dl>
    </details>
  </div>
</section>

<section class="sec fin" id="demo" data-tone="dark" aria-labelledby="demo-h">
  <div class="wrap"><h2 id="demo-h">${esc(title(s.close.h))}</h2><p>${esc(s.close.p)}</p>
    <div class="acts2"><a class="pill white" href="${CAL}" target="_blank" rel="noopener">Book a demo</a><button class="pill" data-contact="brief">Request the technical brief</button></div>
    <p class="note">Architecture, deployment and integration details are shared under NDA.</p></div>
</section>

<a class="nextp" data-tone="dark" href="${next.slug}.html"><canvas id="c-next" aria-hidden="true"></canvas><div class="wrap"><small>Next</small><b${next.name.length > 10 ? ' class="long"' : ''}>${esc(next.name)}</b><span>${esc(next.story.hook.kicker)}</span><i class="pill" style="font-style:normal">Meet ${esc(next.name)}</i></div></a>
<nav class="family" data-tone="dark" aria-label="All products"><ul class="wrap">${PRODUCTS.filter(p => p[0] !== d.slug && p[0] !== next.slug).map(p => `<li><a href="${p[0]}.html"><b>${p[1]}</b><span>${p[2]}</span></a></li>`).join('')}<li><a href="why-singularity.html"><b>Why Singularity</b><span>The proof and the comparison</span></a></li><li><a href="customer-success.html"><b>Customers</b><span>Two teams, before and after</span></a></li></ul></nav>
</main>

${foot()}
</body>
</html>
`;
}

for (const d of pages) {
  const html = page(d);
  JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  fs.writeFileSync(path.join(site, d.slug + '.html'), html.replace(/\n/g, '\r\n'));
  console.log('wrote', d.slug + '.html', html.length);
}

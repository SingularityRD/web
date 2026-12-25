// Scores what search and answer engines can read, without running any script.
// Usage: node tools/seo-audit.js [folder] [--list]
const fs = require('fs'), path = require('path');
const root = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : '.', list = process.argv.includes('--list');
const SITE = 'https://www.singularityrd.com/', read = f => fs.readFileSync(path.join(root, f), 'utf8'), has = f => fs.existsSync(path.join(root, f));
const plain = s => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\u2011/g, '-').replace(/\s+/g, ' ');
const pages = [...read('sitemap.xml').matchAll(/<loc>([^<]+)/g)].map(m => m[1].replace(SITE, '') || 'index.html'), home = plain(read('index.html').replace(/[\s\S]*?<body/, '<body')), titles = {}, out = [];
const check = (page, name, ok) => out.push({ page, name, ok: !!ok });

for (const p of pages) {
  const s = read(p), head = s.slice(0, s.indexOf('</head>')), meta = k => (head.match(new RegExp(`(?:name|property)="${k}"\\s+content="([^"]*)"`)) || [])[1] || '';
  const ko = /<html lang="ko"/.test(s); // Korean says the same in about half the characters
  const title = plain((head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').trim(), text = plain(s.slice(s.indexOf('<body')));
  check(p, 'title of 30-65 characters', title.length >= (ko ? 18 : 30) && title.length <= 65); check(p, 'title used once', !titles[title]); titles[title] = 1;
  check(p, 'description of 70-160 characters', meta('description').length >= (ko ? 45 : 70) && meta('description').length <= 160);
  check(p, 'canonical matches the sitemap', head.includes(`rel="canonical" href="${SITE}${p === 'index.html' ? '' : p}"`));
  check(p, 'one h1', (s.match(/<h1[\s>]/g) || []).length === 1);
  check(p, 'share title, text, address and card', meta('og:title') && meta('og:description') && meta('og:url') && meta('twitter:card'));
  const img = meta('og:image').replace(SITE, ''); check(p, 'share image exists', img && has(img));
  check(p, 'pictures have alt text', !/<img(?![^>]*\balt=)[^>]*>/.test(s));
  const nodes = [...s.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => { const d = JSON.parse(m[1]); return d['@graph'] || [d]; });
  check(p, 'structured data', nodes.length);
  const faq = nodes.filter(n => n['@type'] === 'FAQPage').flatMap(n => n.mainEntity), clean = t => plain(t).trim();
  check(p, 'answers in the data are visible on the page', faq.every(q => text.includes(clean(q.name)) && text.includes(clean(q.acceptedAnswer.text).slice(0, 80))));
  check(p, 'questions and answers', faq.length >= 3 || /^(blog|customer)/.test(p));
  if (has('llms.txt')) check(p, 'listed in llms.txt', p === 'index.html' || read('llms.txt').includes(p));
}
/* can a reader without scripts learn what we do from the homepage alone? */
for (const w of ['sovereign cyber AI', 'agentic SOC', 'agentic SecOps', 'AI model', 'AI pentester', 'AI agent security', 'air-gapped', 'AutoSecOps', 'AIDR', 'Breakpoint', 'Foundation Models']) check('index.html', `says "${w}"`, home.toLowerCase().includes(w.toLowerCase()));
const org = [...read('index.html').matchAll(/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])['@graph'] || []).find(n => /Organization/.test(n['@type'])) || {};
check('index.html', 'official profiles linked', (org.sameAs || []).length >= 2); check('index.html', 'told apart from other Singularity products', org.disambiguatingDescription);
for (const b of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'Google-Extended']) check('robots.txt', `${b} is not blocked`, !new RegExp(`User-agent: ${b}[^]*?\\nDisallow: /\\s*(\\n|$)`, 'i').test(read('robots.txt').split(/\n\s*\n/).find(x => x.includes(b)) || ''));

const bad = out.filter(c => !c.ok); if (list) bad.forEach(c => console.log(`  ${c.page}: ${c.name}`));
console.log(`${out.length - bad.length} of ${out.length} checks pass (${Math.round((1 - bad.length / out.length) * 100)}%), ${pages.length} pages, ${home.split(' ').length} readable words on the homepage`);

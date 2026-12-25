// Writes rss.xml, the feed of the Korean pages for Naver Search Advisor:   node tools/build-rss.js .
const fs = require('fs'), path = require('path'), { SITE, esc } = require('./chrome.js'), dir = path.join(__dirname, 'guides');
const g = fs.readdirSync(dir).filter(f => f.endsWith('.js')).flatMap(f => require(path.join(dir, f))).filter(x => x.lang === 'ko'), day = d => new Date(d + 'T00:00:00Z').toUTCString();
const text = b => typeof b === 'string' ? `<p>${b}</p>` : b.h ? `<h2>${b.h}</h2>` : b.ul || b.ol ? `<ul>${(b.ul || b.ol).map(x => `<li>${x}</li>`).join('')}</ul>` : '';
const abs = h => h.replace(/href="(?!https?:|mailto:|\/)/g, `href="${SITE}/`);
fs.writeFileSync(path.join(process.argv[2] || '.', 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>싱귤래리티 코리아</title><link>${SITE}/singularity-korea.html</link><description>사이버 보안 AI, AI 보안관제, AI 에이전트 보안 안내</description><language>ko</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
${g.map(x => `<item><title>${esc(x.title)}</title><link>${SITE}/${x.file}.html</link><guid isPermaLink="true">${SITE}/${x.file}.html</guid><pubDate>${day(x.updated || x.date)}</pubDate><description>${esc(abs(`<p>${x.lede}</p>` + x.body.map(text).join('')))}</description></item>`).join('\n')}
</channel></rss>
`);
console.log('rss.xml', g.length, 'items');

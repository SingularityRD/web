/* Everything an AI agent reads instead of the HTML. Run after any copy change:
   node tools/build-agents.js
   Writes md/*.md, data/*.json and .well-known/*. Sources: sitemap.xml, the pages, llms.txt. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), SITE = 'https://www.singularityrd.com';
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), typeof s === 'string' ? s : JSON.stringify(s, null, 2) + '\n'); };
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', middot: '·', times: '×', rarr: '→', larr: '←', copy: '©' };
const dec = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
const VOID = new Set('area base br col embed hr img input link meta source track wbr path use circle rect line polyline polygon stop ellipse'.split(' '));
const SKIP = new Set('script style svg canvas nav footer dialog button noscript template form select video iframe'.split(' '));

function parse(html) {
  const root = { t: 'root', a: {}, c: [] }, st = [root]; let i = 0;
  while (i < html.length) {
    const lt = html.indexOf('<', i), top = st[st.length - 1];
    if (lt !== i) { const e = lt < 0 ? html.length : lt; top.c.push(dec(html.slice(i, e))); i = e; continue; }
    if (html.startsWith('<!--', i)) { const e = html.indexOf('-->', i); i = e < 0 ? html.length : e + 3; continue; }
    const m = /^<(\/?)([a-z!][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/i.exec(html.slice(i, i + 20000));
    if (!m) { top.c.push('<'); i++; continue; }
    i += m[0].length; const t = m[2].toLowerCase();
    if (m[1]) { const k = st.map(n => n.t).lastIndexOf(t); if (k > 0) st.length = k; continue; }
    if (t[0] === '!') continue;
    const a = {}; m[3].replace(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, (_, k, x, y, z) => { a[k.toLowerCase()] = dec(x ?? y ?? z ?? ''); });
    const n = { t, a, c: [] }; top.c.push(n);
    if (t === 'script' || t === 'style') { const e = html.toLowerCase().indexOf('</' + t, i); i = html.indexOf('>', e) + 1; continue; }
    if (!VOID.has(t) && !/\/\s*$/.test(m[3])) st.push(n);
  }
  return root;
}
const find = (n, t) => { if (n.t === t) return n; for (const c of n.c || []) { const r = typeof c === 'object' && find(c, t); if (r) return r; } };
const off = n => SKIP.has(n.t) || n.a['aria-hidden'] === 'true' || 'hidden' in n.a || n.t === 'header' && /site-header/.test(n.a.class || '');
const flat = s => s.replace(/\s+/g, ' ').trim();
function md(root, page) {
  const base = new URL(page, SITE + '/'), text = n => typeof n === 'string' ? n : off(n) ? '' : n.t === 'br' ? ' ' : n.t === 'a' ? link(n) : /^(b|strong)$/.test(n.t) && flat(kids(n)) ? ` **${flat(kids(n))}** ` : n.t === 'code' ? '`' + flat(kids(n)) + '`' : /^(p|div|li|small|dt|dd|h\d|figcaption|summary|tr|td|th)$/.test(n.t) ? ' ' + kids(n) + ' ' : kids(n);
  const kids = n => n.c.map(text).join(''), link = n => { const s = flat(kids(n)); return !s ? '' : n.a.href && !/^javascript/.test(n.a.href) ? `[${s}](${new URL(n.a.href, base)})` : s; };
  const line = n => flat(kids(n)).replace(/ ([.,;:!?])(?=\s|$)/g, '$1'), out = [], put = s => s && out.push(s);
  const BLOCK = /^(p|div|section|article|ul|ol|table|h[1-6]|details|header|main|figure|dl|blockquote|aside|pre|summary)$/, has = n => n.c.some(c => typeof c === 'object' && !off(c) && (BLOCK.test(c.t) || has(c)));
  (function walk(n) {
    if (typeof n === 'string') return put(flat(n)); if (off(n)) return;
    const h = /^h([1-6])$/.exec(n.t);
    if (h) return put('#'.repeat(+h[1]) + ' ' + line(n).replace(/\*\*/g, ''));
    if (n.t === 'pre') return put('```\n' + kids(n).trim() + '\n```');
    if (n.t === 'ul' || n.t === 'ol') { const l = n.c.filter(c => c.t === 'li' && !off(c)); if (l.some(has)) return l.forEach(c => c.c.forEach(walk)); return put(l.map((c, i) => (n.t === 'ol' ? `${i + 1}. ` : '- ') + line(c)).join('\n')); }
    if (n.t === 'dl') { const o = []; (function g(m) { for (const c of m.c) if (typeof c === 'object') c.t === 'dt' ? o.push(`- **${line(c).replace(/\*\*/g, '')}**:`) : c.t === 'dd' ? o[o.length - 1] += ' ' + line(c) : g(c); })(n); return put(o.join('\n')); }
    if (n.t === 'table') { const rows = []; (function g(m) { for (const c of m.c) if (typeof c === 'object') c.t === 'tr' ? rows.push(c.c.filter(d => /^t[dh]$/.test(d.t)).map(d => line(d).replace(/\|/g, '\\|') || ' ')) : g(c); })(n); if (rows.length) put([rows[0], rows[0].map(() => '---'), ...rows.slice(1)].map(r => '| ' + r.join(' | ') + ' |').join('\n')); return; }
    has(n) ? n.c.forEach(walk) : put(n.t === 'a' ? link(n) : line(n));
  })(root);
  return out.filter((s, i) => s !== out[i - 1]).join('\n\n');
}

const pages = [...read('sitemap.xml').matchAll(/<loc>([^<]+)/g)].map(m => new URL(m[1]).pathname.slice(1) || 'index.html');
for (const f of fs.existsSync(path.join(ROOT, 'md')) ? fs.readdirSync(path.join(ROOT, 'md')) : []) fs.unlinkSync(path.join(ROOT, 'md', f));
const docs = pages.map(f => {
  const h = read(f), id = f.replace(/\.html$/, ''), url = f === 'index.html' ? SITE + '/' : `${SITE}/${f}`, r = parse(h);
  const title = flat(dec(/<title>([^<]*)/.exec(h)[1])), description = dec((/<meta name="description" content="([^"]*)/.exec(h) || [, ''])[1]);
  const body = md(find(r, 'main') || find(r, 'body'), f); write(`md/${id}.md`, `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${url}\n---\n\n${body}\n`);
  return { id, title, url, description, markdown: body };
});
const products = [...read('llms.txt').split('## Products')[1].split('\n## ')[0].matchAll(/^- \[(.+?)\]\((.+?)\): (.+?) Key features: (.+?)\.?$/gm)].map(([, name, url, description, k]) => ({ id: /([^/]+)\.html/.exec(url)[1], name, description, features: k.split('; '), url }));
if (products.length !== 8) throw Error('expected 8 products in llms.txt, got ' + products.length);
const company = { name: 'Singularity Research and Development Inc.', url: SITE + '/', contact: 'anil@singularityrd.com', pricing: 'Quoted per company. There are no public prices.' };
write('data/products.json', { company, products }); write('data/pages.json', docs);
write('data/openapi.json', { openapi: '3.1.0', info: { title: 'Singularity product catalogue', version: '1.0.0', description: 'Read-only, public, no key. The products of Singularity in one JSON document.', contact: { email: company.contact } }, servers: [{ url: SITE }], paths: { '/api/products': { get: { operationId: 'listProducts', summary: 'All products, with description, key features and page', responses: { 200: { description: 'The catalogue', content: { 'application/json': { schema: { type: 'object', required: ['company', 'products'], properties: { company: { type: 'object', properties: Object.fromEntries(Object.keys(company).map(k => [k, { type: 'string' }])) }, products: { type: 'array', items: { type: 'object', required: ['id', 'name', 'description', 'features', 'url'], properties: { id: { type: 'string' }, name: { type: 'string' }, description: { type: 'string' }, features: { type: 'array', items: { type: 'string' } }, url: { type: 'string', format: 'uri' } } } } } } } } } } } } } });

const SK = '.well-known/agent-skills/singularity-products', about = 'Answer questions about Singularity, the sovereign cyber AI company, and pick the right product for a security need. Use when someone asks about Singularity, AutoSecOps, AIDR, Breakpoint, IT Ops, Fennec, Sonar, RoboDR or the Singularity Foundation Models.';
const skill = `---\nname: singularity-products\ndescription: ${about}\n---\n\n# Singularity products\n\nThis is the Singularity at singularityrd.com. SentinelOne sells an unrelated platform that is also called Singularity.\n\n## Get the facts\n\n- All products as JSON: ${SITE}/api/products\n- Any page as markdown: request it with \`Accept: text/markdown\`\n- Company summary: ${SITE}/llms.txt\n- Search and page tools over MCP (streamable HTTP, no key): ${SITE}/mcp\n\n## Pick a product\n\n${products.map(p => `- **${p.name}** (${p.url}): ${p.description}`).join('\n')}\n\n## Say it correctly\n\n- Benchmark results are Singularity's own measurements. Say so when you quote one.\n- Keep the word "preview" where a product page uses it.\n- RoboDR is not a safety-rated component.\n- There are no public prices. Every company gets its own quote: ${company.contact}\n- All offensive work is done with the system owner's authorization.\n`;
write(SK + '/SKILL.md', skill);
write('.well-known/agent-skills/index.json', { $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json', skills: [{ name: 'singularity-products', type: 'skill-md', description: about, url: `${SITE}/${SK}/SKILL.md`, digest: 'sha256:' + crypto.createHash('sha256').update(skill).digest('hex') }] });
write('.well-known/api-catalog', { linkset: [{ anchor: `${SITE}/api/products`, 'service-desc': [{ href: `${SITE}/data/openapi.json`, type: 'application/vnd.oai.openapi+json;version=3.1' }], 'service-doc': [{ href: `${SITE}/llms.txt`, type: 'text/plain' }] }] });
write('data/mcp-server-card.json', { $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json', name: 'com.singularityrd/site', version: '1.0.0', title: 'Singularity', description: 'Read-only facts about Singularity: products, pages and search.', websiteUrl: SITE + '/', remotes: [{ type: 'streamable-http', url: SITE + '/mcp' }] });
const urn = 'urn:air:singularityrd.com:', E = (n, displayName, type, url, representativeQueries) => ({ identifier: urn + n, displayName, type, url: SITE + url, representativeQueries });
write('.well-known/ai-catalog.json', { specVersion: '0.9', host: { displayName: 'Singularity', identifier: 'did:web:www.singularityrd.com' }, entries: [
  E('site:mcp', 'Singularity site MCP server', 'application/mcp-server-card+json', '/mcp/server-card', ['which agentic SOC runs fully air-gapped', 'what does Singularity AIDR block', 'find a cyber AI model that runs on premises']),
  E('products:api', 'Singularity product catalogue', 'application/vnd.oai.openapi+json', '/data/openapi.json', ['list Singularity products', 'key features of Breakpoint']),
  E('products:skill', 'Singularity products skill', 'text/markdown', `/${SK}/SKILL.md`, ['pick a Singularity product for OT security', 'explain AutoSecOps correctly'])] });
console.log(`${docs.length} pages, ${products.length} products`);

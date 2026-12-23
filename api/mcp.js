/* Public, read-only MCP server (streamable HTTP, stateless). It can only return what the website already says.
   Data comes from tools/build-agents.js. */
const { company, products } = require('../data/products.json'), pages = require('../data/pages.json');
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const obj = (properties = {}, required = []) => ({ type: 'object', properties, required, additionalProperties: false }), ann = { readOnlyHint: true, openWorldHint: false };
const TOOLS = [
  { name: 'list_products', title: 'List products', description: 'All Singularity products with a description, key features and page URL.', inputSchema: obj(), annotations: ann, run: () => JSON.stringify({ company, products }, null, 1) },
  { name: 'get_page', title: 'Read a page', description: 'One page of singularityrd.com as markdown. Product ids are also page ids.', inputSchema: obj({ id: { type: 'string', enum: pages.map(p => p.id) } }, ['id']), annotations: ann, run: ({ id }) => { const p = pages.find(p => p.id === id); if (!p) throw Error('Unknown page id. Known ids: ' + pages.map(p => p.id).join(', ')); return `Source: ${p.url}\n\n${p.markdown}`; } },
  { name: 'search_site', title: 'Search the site', description: 'Find the pages that best match a few words. Returns titles, URLs and a short passage.', inputSchema: obj({ query: { type: 'string', maxLength: 200 } }, ['query']), annotations: ann, run: ({ query }) => {
    if (typeof query !== 'string') throw Error('query must be a string');
    const words = [...new Set(query.slice(0, 200).toLowerCase().match(/[\p{L}\p{N}]{2,}/gu) || [])], count = (s, w) => s.split(w).length - 1;
    const hits = pages.map(p => { const head = (p.title + ' ' + p.description).toLowerCase(), body = p.markdown.toLowerCase(); let score = 0; for (const w of words) score += count(head, w) * 5 + Math.min(count(body, w), 8); const para = p.markdown.split('\n\n').map(s => [words.filter(w => s.toLowerCase().includes(w)).length, s]).sort((a, b) => b[0] - a[0])[0]; return { id: p.id, title: p.title, url: p.url, score, passage: para ? para[1].slice(0, 400) : '' }; }).filter(h => h.score).sort((a, b) => b.score - a.score).slice(0, 5);
    return hits.length ? JSON.stringify(hits.map(({ score, ...h }) => h), null, 1) : 'No page matches these words.';
  } }];
function answer(m) {
  const err = (code, message) => ({ jsonrpc: '2.0', id: m?.id ?? null, error: { code, message } });
  if (!m || typeof m !== 'object' || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return m && m.jsonrpc === '2.0' && ('result' in m || 'error' in m) ? null : err(-32600, 'Invalid request');
  if (m.id === undefined) return null;
  const ok = result => ({ jsonrpc: '2.0', id: m.id, result }), p = m.params || {};
  switch (m.method) {
    case 'initialize': return ok({ protocolVersion: VERSIONS.includes(p.protocolVersion) ? p.protocolVersion : VERSIONS[0], capabilities: { tools: {} }, serverInfo: { name: 'com.singularityrd/site', title: 'Singularity', version: '1.0.0' }, instructions: 'Read-only facts from singularityrd.com. Benchmark results are Singularity\'s own measurements; say so when you quote them.' });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: TOOLS.map(({ run, ...t }) => t) });
    case 'tools/call': { const t = TOOLS.find(t => t.name === p.name); if (!t) return err(-32602, 'Unknown tool'); try { return ok({ content: [{ type: 'text', text: t.run(p.arguments || {}) }] }); } catch (e) { return ok({ content: [{ type: 'text', text: e.message }], isError: true }); } }
    default: return err(-32601, 'Method not found');
  }
}
module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, Mcp-Protocol-Version, Mcp-Session-Id'); res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST, OPTIONS'); return res.status(405).json({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'This MCP server answers POST only' } }); }
  let b; try { b = req.body; if (typeof b === 'string') b = JSON.parse(b); } catch { return res.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
  if (Array.isArray(b)) { if (!b.length || b.length > 20) return res.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Send 1 to 20 messages' } }); const r = b.map(answer).filter(Boolean); return r.length ? res.status(200).json(r) : res.status(202).end(); }
  const r = answer(b); return r ? res.status(r.error?.code === -32600 ? 400 : 200).json(r) : res.status(202).end();
};

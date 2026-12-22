// Screenshots of the v3 homepage with the GPU on (the painting is WebGL).
// Drives headless Edge over the DevTools protocol, so it can scroll and click.
// Usage: node tools/shot-gl.js <url> <width> <height> <name> [selector@viewports ...]
//   node tools/shot-gl.js http://localhost:4321/ 1440 860 v3 top "#work@0.4" "#demo@0"
const { spawn } = require('child_process'), fs = require('fs'), path = require('path');
const [url, w, h, name, ...stops] = process.argv.slice(2), out = path.join(__dirname, 'shots');
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', port = 9333, phone = +w < 760;
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const p = spawn(edge, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + path.join(__dirname, 'edge-profile', 'gl'), '--no-first-run', '--hide-scrollbars', '--use-angle=d3d11', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
  try {
    let t; for (let i = 0; i < 40 && !t; i++) { await wait(250); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch (e) { /* not up yet */ } }
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
    let id = 0; const wai = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (wai[d.id]) wai[d.id](d.result || d.error); else if (d.method === 'Runtime.exceptionThrown') console.log('PAGE ERROR', d.params.exceptionDetails.exception.description); else if (d.method === 'Runtime.consoleAPICalled' && /error|warning/.test(d.params.type)) console.log('console:', d.params.args.map(a => a.value).join(' ')); };
    const send = (method, params) => new Promise(r => { wai[++id] = r; ws.send(JSON.stringify({ id, method, params: params || {} })); });
    const run = async e => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result.value;
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: phone ? 2 : 1, mobile: phone });
    if (process.env.CALM) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await send('Page.navigate', { url }); await wait(3500);
    for (const [i, s] of (stops.length ? stops : ['top']).entries()) {
      const [sel, k, js] = s.split('@');
      if (sel !== 'top') await run(`document.documentElement.style.scrollBehavior='auto';scrollTo(0,document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect().top+scrollY+innerHeight*${k || 0})`);
      if (js) console.log(sel, await run(js));
      await wait(1900);
      const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(out, `${name}-${i}.png`), Buffer.from(r.data, 'base64'));
    }
    console.log('wide:', await run('document.documentElement.scrollWidth+"/"+innerWidth'), 'fps:', await run('new Promise(r=>{let n=0,s=performance.now();(function f(){n++;performance.now()-s<1500?requestAnimationFrame(f):r(Math.round(n/1.5))})()})'), JSON.stringify(await run('window.__living&&__living.stats()')));
    ws.close();
  } finally { p.kill(); }
})();

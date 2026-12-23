/* Set this to the URL that should receive contact form posts (JSON).
   While it is empty, the form hands the message to the visitor's email app. */
const CONTACT_ENDPOINT = '', CONTACT_EMAIL = 'anil@singularityrd.com';

{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp01 = v => Math.max(0, Math.min(1, v)), ease = v => { v = clamp01(v); return v * v * (3 - 2 * v); }, lerp = (a, b, k) => a + (b - a) * k;
  const small = () => innerWidth < 900;
  const S = (a, b, v) => ease((v - a) / (b - a));
  const { t: Tr, s: Sc, rx, ry, rz, chain } = M4;
  const HOT = { lo: [1, .2, .1], hi: [1, .62, .48] };
  /* scroll position inside a pinned section, eased so wheels and trackpads both feel heavy */
  const progress = el => { const r = el.getBoundingClientRect(), v = clamp01(-r.top / Math.max(1, r.height - innerHeight)); el._p = reduced || el._p === undefined || Math.abs(v - el._p) > .3 ? v : el._p + (v - el._p) * .12; return el._p; };
  /* scenes are modelled a few milliseconds at a time, the nearest one first, so the page never waits for them.
     Every scene starts from its own seed: the order they are built in does not change how they look. */
  const jobs = [], later = (id, seed, make) => jobs.push({ el: $(id), seed, make }), gap = j => { const r = j.el.getBoundingClientRect(); return r.top > innerHeight ? r.top - innerHeight : Math.max(0, -r.bottom); };
  let job = null; const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 400 }) : f => setTimeout(f, 24);
  const next = () => {
    const end = performance.now() + 6; building = true;
    do {
      if (!job) { if (!jobs.length) { building = false; return; } job = jobs.reduce((a, b) => gap(b) < gap(a) ? b : a); jobs.splice(jobs.indexOf(job), 1); seedState = job.seed; job.run = job.make(); }
      if (job.run.next().done) job = null;
    } while (performance.now() < end);
    building = false; gap(job || jobs[0] || { el: document.body }) < innerHeight ? setTimeout(next, 4) : idle(next);
  };

  /* show act i of a pinned scene, f = 0..1 inside it */
  const act = (arts, i, f, tail = .74) => arts.forEach((a, j) => { const lastOne = j === arts.length - 1, o = j !== i ? 0 : (j === 0 ? 1 : S(0, .14, f)) * (lastOne ? 1 : 1 - S(tail - .12, tail, f)); a.style.opacity = o; a.style.visibility = o > .01 ? 'visible' : 'hidden'; a.style.transform = `translateY(${(1 - o) * (f > .5 ? -24 : 24)}px)`; });

  /* a label tied by a line to a point in the scene */
  const callout = el => { const b = el.querySelector('b'), q = el.querySelector('span'); let was = '';
    return (o, title, text, ok, xy, s, dx = 100, dy = -110) => {
      el.style.opacity = o; if (o <= 0) return; const key = title + text; if (key !== was) { was = key; b.textContent = title; q.textContent = text; el.classList.toggle('ok', ok); }
      const W = el.offsetWidth, H = el.offsetHeight, [x, y] = xy, X = Math.max(14, Math.min(x + dx, s.w - W - (small() ? 14 : +el.dataset.pad || 14))), Y = Math.max(small() && +el.dataset.top || 84, Math.min(y + dy, s.h - H - 14)), sx = x < X ? 0 : x > X + W ? W : Math.max(0, x - X), sy = x < X || x > X + W ? 24 : y > Y ? H : 0, ux = x - X - sx, uy = y - Y - sy;
      el.style.transform = `translate(${X}px,${Y}px)`; el.style.setProperty('--x', sx + 'px'); el.style.setProperty('--y', sy + 'px'); el.style.setProperty('--l', Math.hypot(ux, uy) + 'px'); el.style.setProperty('--r', Math.atan2(uy, ux) + 'rad');
    }; };

  /* a run of objects: each is solid at rest and travels to the next as particles */
  const cast = function* (st, geos, { N = 60000, rest = .22, size = .5, share = .35, opts = [] } = {}) {
    const K = [], solids = []; for (const g of geos) { K.push(g instanceof Geo ? g.sample(N, share) : g); yield; } for (const [i, g] of geos.entries()) { solids.push(g instanceof Geo ? st.solid({ mesh: g.mesh(), diss: 0, ...opts[i] }) : null); yield; }
    const c = st.add({ a: K[0], b: K[0], size, swirl: 1 });
    return { K, solids, c, set(i, j, k, M) {
      c.a = K[i]; c.b = K[j]; c.k = k; c.M = M; const out = solids[i] ? 1 - S(0, .3, k) : 0, inn = solids[j] ? S(.68, 1, k) : 0;
      solids.forEach((q, n) => { if (q) { q.M = M; q.diss = n === i && i === j ? 1 : n === i ? out : n === j ? inn : 0; } });
      const ra = solids[i] ? rest : 1, rb = solids[j] ? rest : 1; c.alpha = k < .3 ? lerp(ra, 1, S(0, .12, k)) : lerp(1, rb, S(.8, 1, k));
    } };
  };
  const dartCloud = (st, n, from, o) => { let f; return st.add({ a: pts(n, i => { if (i % 100 === 0) f = [...from(), rnd(), rnd()]; return [f[3], f[4], 0, f[0], f[1], f[2], rnd() ** .7]; }), mode: 7, size: 1, fixed: true, gain: 2.4, ...o }); };
  const shellCloud = (st, n, ell, o) => { const d = new Geo().geodesic([0, 0, 0], 1, -2, 4).sample(n, .9); for (let i = 0; i < d.length; i += 8) for (let j = 0; j < 3; j++) d[i + j] *= ell[j]; return st.add({ a: d, mode: 8, size: .7, ell, alpha: 0, ...o }); };

  /* ---------- hero: assemble, attacked, weak point found, closed; scrolling flies into it ---------- */
  later('#top', 7, function* () {
    const st = new Stage($('#c-hero')); yield; const geo = Models.craft(); yield; const box = $('#top'), say = callout($('#hcall')), steps = $$('#hsteps li'), WEAK = [[-.35, .12, .2], [.95, .13, .08], [-1.1, .16, -.74], [-1.1, .16, .74]], LOOP = 13;
    const lines = (n, per) => { let y, z; return pts(n, i => { if (i % per === 0) { const a = rnd() * TAU, r = .1 + rnd() * 1.9; y = Math.sin(a) * r * .8; z = Math.cos(a) * r; } return [0, y, z]; }); };
    const streak = st.add({ a: Models.streaks(6000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .5 }); yield; const flow = st.add({ a: lines(70000, 260), mode: 1, size: .6, clear: .75 }); yield;
    const cone = st.add({ a: pts(20000, i => i % 3 ? [2.07, rnd() * TAU, .36] : [.5, rnd() * TAU, .3]), mode: 2, size: .55, alpha: .6, clear: .7 });
    yield; const N = 60000, body = st.solid({ mesh: geo.mesh(), diss: 0, panel: 6 }); yield; const cloud = Models.scatter(N, 3.4); yield; const dust = st.add({ a: cloud, b: geo.sample(N, .5), size: .5, swirl: .9 });
    yield; const fire = st.add({ a: pts(26000, () => [rnd() < .5 ? .74 : -.74, Math.sqrt(rnd()), rnd() * TAU]), mode: 3, size: .7, gain: 2.6 });
    yield; const darts = dartCloud(st, 6000, () => { const a = rnd() * TAU; return [rnd() * 3 + .5, Math.sin(a) * 1.6 + (rnd() - .25) * 2.6, Math.cos(a) * 4.6]; }, { ...HOT, clear: .8 }); yield; const shell = shellCloud(st, 26000, [2.45, .98, 1.7]);
    let mx = 0, my = 0, born = null, t0 = 0, turn = 0, clock = 0; $('#again').addEventListener('click', () => { if (born !== null) { t0 = clock - .9; turn++; st.dirty = true; } });
    st.frame = (t, s) => {
      clock = t; if (born === null) { born = t; t0 = reduced ? t - 8 : t + 1.8; }
      const build = reduced ? 1 : clamp01((t - born) / 2.6); if (!reduced && t - t0 > LOOP) { t0 = t; turn++; }
      const T = t - t0, fp = WEAK[turn % 4], p = progress(box), g = s.goal[0] > 5 ? [0, 0] : s.goal; mx += (g[0] - mx) * .04; my += (g[1] - my) * .04;
      const m = small(), d = S(.12, 1, p), hurt = S(1.9, 2.5, T) * (1 - S(11.4, 12.4, T)), seal = clamp01((T - 5.6) / 1.9), calm = 1 - S(11.6, 12.6, T), shake = hurt * (1 - seal) * .012;
      const R = chain(rz(.1 + Math.sin(t * .5) * .02), rx(.42 - my * .1), ry(3.76 + mx * .2 + d * .5), rx(Math.sin(t * .6) * .06 + mx * .12)), w = M4.apply(R, [...fp, 1]);
      const at = [(m ? .1 : 1.12) + Math.sin(t * 61) * shake, (m ? -.75 : -.05) + Math.sin(t * .7) * .05 + Math.cos(t * 53) * shake, m ? -10.6 : -6.5], to = [-w[0], -w[1], -w[2] - .42], q = d * d;
      const M = chain(Tr(lerp(at[0], to[0], d), lerp(at[1], to[1], d), lerp(at[2], to[2], 1 - (1 - q) * (1 - d * .35))), R);
      for (const c of [flow, cone, body, dust, fire, darts, shell]) { c.M = M; c.fp = fp; }
      dust.k = Math.min(1, build * 1.15); dust.alpha = lerp(1, .16, S(.8, 1, build)); dust.erode = build < 1 ? 0 : 2.4; body.diss = S(.55, 1, build);
      const live = S(.75, 1, build); flow.alpha = live * .55 * (1 - d); cone.alpha = .5 * live * (1 - .7 * seal * calm) * (1 - d); fire.alpha = live * (1 - d * .8); streak.M = chain(rz(t * .01), ry(-mx * .05)); streak.swirl = d * .4;
      for (const c of [body, dust]) { c.flaw = Math.max(hurt, d); c.wide = d > .02 ? lerp(26 - 25 * S(2, 5.4, T), 14, d) : 26 - 25 * S(2, 5.4, T); c.seal = seal * (1 - S(0, .15, d)); }
      darts.alpha = S(.2, 1.1, T) * calm * (1 - d); darts.seal = seal; shell.seal = seal; shell.alpha = (seal > 0 ? .9 : 0) * calm * (1 - S(0, .3, d));
      Object.assign(s.env, { orbit: 1, orbY: 1.7 + d * 2, sun: [.62 + mx * .03, .12, -.8], sunI: 1, gi: .3, gp: [.3, 0] }); s.post.flash = S(.9, 1, p) * .5; s.post.dots = .42; s.dof = d * 2.2; s.focus = -at[2] * (1 - d) + d * .6;
      const step = T < 1.9 ? 0 : T < 5.6 ? 1 : T < 7.8 ? 2 : 3; if (box.dataset.n !== step + '') { box.dataset.n = step; steps.forEach((l, i) => l.classList.toggle('on', i === step)); } const from = [0, 1.9, 5.6, 7.8][step], until = [1.9, 5.6, 7.8, 13][step]; steps[step].style.setProperty('--p', clamp01((T - from) / (until - from)) * 100 + '%');
      const atk = T < 5.8; say((T > 2 && T < 11.8 ? 1 : 0) * (1 - S(.05, .15, p)), atk ? 'Weak point found' : 'Closed', atk ? 'By us, before a real attacker' : 'And guarded by our own AI', !atk, s.project(M, fp), s, m ? 10 : 90, m ? 70 : -150);
      const ui = 1 - S(.04, .26, p); $('#hui').style.opacity = ui; $('#hui').style.visibility = ui > .01 ? 'visible' : 'hidden';
    };
  });

  /* ---------- we secure nations ---------- */
  later('#c-nations', 1095831142, function* () {
    const sec = $('#nations'), arts = $$('#acts article'), N = 80000, st = new Stage($('#c-nations')), face = '600 SIZE Inter, "Helvetica Neue", Arial, sans-serif'; yield;
    st.add({ a: Models.streaks(4000, 40, 2.4), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .35 });
    const word = () => Models.words(N, small() ? ['We secure', 'nations.'] : ['We secure nations.'], face, small() ? 2.35 : 5.6), CITY = 1.5, YC = [0, -.95, 0], tw = Models.towers().fit(CITY, YC); yield; const w0 = word(); yield; const qc = Models.quantum().fit(.98); yield; const tk = Models.tokamak().fit(.92); yield; const cp = Models.chip().fit(.98); yield;
    const C = yield* cast(st, [w0, qc, tk, cp, tw], { N, size: .52, opts: [0, { panel: 0, tone: [.16, .2, .26] }, { panel: 4 }, { panel: 7 }, { win: 15, gloss: .55, panel: 0, tone: [.004, .012, .03], mirror: .8 }] });
    document.fonts.load('600 200px Inter').then(() => { const keep = seedState; C.K[0] = word(); seedState = keep; st.dirty = true; }).catch(() => { });
    const plasma = st.solid({ mesh: Models.plasma().fit(.92).mesh(), diss: 0, panel: 0, tone: [.25, .6, 1.2], emis: 1 }); yield; const ground = st.solid({ mesh: Models.ground(1.5).fit(CITY, YC).mesh(), panel: 0, tone: [.004, .014, .035], gloss: .16, diss: 0 }); yield; const dome = st.add({ a: Models.dome(1.42).fit(CITY, YC).sample(46000, .8), mode: 8, size: .6, fp: [0, 1.2, 0], alpha: 0 }); yield;
    const darts = dartCloud(st, 2400, () => { const a = rnd() * TAU; return [Math.cos(a) * 5, 3 + rnd() * 2, Math.sin(a) * 4 - 1]; }, { ...HOT, ell: [2.15, 2.15, 2.15], seal: 1, alpha: 0 });
    st.frame = (t, s) => {
      const p = progress(sec) * 4.999, i = Math.min(4, p | 0), f = p - i, k = i < 4 ? S(.62, 1, f) : 0, m = small(), q = i + k, w = 1 - Math.min(1, q), end = clamp01(q - 3), pan = m ? 0 : 1.3 * (1 - w) * (1 - end), zz = m ? -(8 + 1.6 * w) * Math.max(1, .55 / s.asp) : -6.6;
      const M = chain(Tr(pan, m ? .75 * (1 - w) :   .1 * w + .66 * end, zz - end * 1.1), rx((1 - w) * lerp(i === 1 && !k ? .12 : .42, .2, end)), ry((1 - w) * (t * .16 + q) + w * Math.sin(t * .4) * .14));
      C.set(i, Math.min(4, i + 1), k, M); C.c.size = .52 + .14 * w; if (i === 0 && k < .5) C.c.gain = 1.15; else C.c.gain = 1.5;
      plasma.M = ground.M = dome.M = M; plasma.diss = C.solids[2].diss; plasma.off = plasma.diss < .02; ground.diss = C.solids[4].diss; dome.alpha = S(.55, 1, end) * .8; dome.seal = i === 4 ? S(0, .34, f) : S(.75, 1, end) * .02; darts.M = chain(M, Tr(0, YC[1], 0)); darts.alpha = i === 4 ? S(.12, .3, f) : 0;
      Object.assign(s.env, { M, h: 1.03, gi: 1.1 - end * .9, gp: [m ? 0 : .3 * (1 - w) * (1 - end), .05], pl: S(.4, 1, end), wave: .16, hz: end * .9, cloud: end * .8, speed: 0, orbit: 0 });
      s.post.dots = .5; act(arts, i, f, .66);
    };
  });

  /* ---------- proof: one device becomes five billion, then a billion people ---------- */
  later('#c-proof', 1632133786, function* () {
    const sec = $('#proof'), box = $('#count'), num = box.querySelector('b'), lab = box.querySelector('span'), N = 90000, st = new Stage($('#c-proof')); yield;
    st.add({ a: Models.streaks(4000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .3 });
    const earth = Models.globe(N, 0); yield; const crowd = Models.crowd(); yield; const C = yield* cast(st, [earth, crowd], { N, size: .5, rest: .95, share: 0, opts: [0, { panel: 0, gloss: .3, tone: [.07, .22, .56], emis: .04, mirror: .6 }] });
    const one = st.add({ a: pts(2600, i => { const a = rnd() * TAU, q = i % 4 ? rnd() ** 2 * .05 : .075 + (i % 8 ? 0 : .03); return [Math.cos(a) * q, Math.sin(a) * q, 1.32, 0, 0, 0, 1]; }), size: .28, gain: 2.6, fixed: true });
    /* counts by powers of ten, so every digit gets its moment */
    const count = (v, max) => Math.round(v >= 1 ? max : max ** (v * v * (3 - 2 * v))).toLocaleString('en-US') + (v >= 1 ? '+' : '');
    st.frame = (t, s) => {
      const p = progress(sec), m = small(), out = S(.04, .4, p), k = S(.5, .66, p), back = S(.6, .9, p), e = 1 - (1 - out) ** 2;
      const G = chain(Tr(0, lerp(0, m ? .5 : .5, e), -1.32 - .55 * (m ? 11 : 7.6) ** e), rx(e * .3), ry(e * -2.2 + t * .05 * e)), P = chain(Tr(0, lerp(-1.15, m ? -.35 : -.5, back), lerp(-3.6, m ? -11 : -7.8, back)), rx(lerp(.02, .2, back)), ry(Math.sin(t * .2) * .1));
      C.set(k < 1 ? 0 : 1, 1, k < 1 ? k : 0, k < .5 ? G : P); if (k <= 0) C.set(0, 0, 0, G); C.c.gain = lerp(lerp(1.2, 1.7, e), 4.5, k); C.c.size = lerp(.5, .62, k); one.M = G; one.alpha = (1 - S(.2, .4, p)) * (.75 + .25 * Math.sin(t * 3));
      s.dof = (1 - e) * 1.6; s.focus = .6; Object.assign(s.env, { M: P, h: .01, pl: S(.5, 1, k), wave: .04, hz: k * .7, cloud: k * .4, gi: 1 - k * .5, gp: [0, .15] }); s.post.dots = .45;
      const people = k > .45, txt = count(clamp01((people ? (p - .58) / .26 : (p - .05) / .35)), people ? 1e9 : 5e9);
      if (num.textContent !== txt) { num.textContent = txt; lab.textContent = people ? (txt === '1' ? 'person uses that software' : 'people use that software') : txt === '1' ? 'device runs software we helped secure' : 'devices run software we helped secure'; }
      const o = Math.max(1 - S(.1, .4, k), S(.55, .85, k)); box.style.opacity = o; box.classList.toggle('full', txt.endsWith('+'));
    };
  });

  /* ---------- products: three cards drive one scene ---------- */
  const PRODUCTS = [
    { cat: 'Agentic SecOps and SOC', line: 'AI agents open every alarm, gather the evidence and write the case. A person makes the big decision.', fact: ['2,000+', 'ready-made integrations'], steps: ['Plugs into the tools you already have', 'Opens every alarm', 'Merges duplicates, gathers evidence', 'Asks a person before it acts', 'Keeps a record no one can alter'] },
    { cat: 'AI agent security', line: 'A bodyguard between your people, their AI and your data. It says stop before harm is done.', fact: ['Works with', 'Claude Code, Codex, OpenCode and OpenClaw'], steps: ['Hides secrets before an AI sees them', 'Checks every action an agent takes', 'Blocks the harmful ones before they run', 'Asks a person when it is unsure', 'Signs every decision'] },
    { cat: 'AI pentester', line: 'A friendly burglar that tries every door, every day. It shows you which one opened, and the lock to fit.', fact: ['Every finding', 'proven before you see it'], steps: ['Attacks the way a real hacker would', 'Finds the door that opens', 'Proves it by doing it again', 'Hands you the fix', 'Attacks once more to be sure'] }];
  let pick = () => { };
  {
    const tabs = $$('#trio button'), list = $('#steps'), ui = $('#pinfo'), STEP = 3.2; let cur = 0, from = 0, at = -99, zero = 0, now = 0, shown = -1, lis = [], st = null, touched = false;
    const write = i => { const P = PRODUCTS[i]; $('#pname').textContent = tabs[i].querySelector('b').textContent; $('#pcat').textContent = P.cat; $('#pline').textContent = P.line; $('#pmore').href = ['autosecops', 'aidr', 'breakpoint'][i] + '.html'; $('#pfact').innerHTML = `<b>${P.fact[0]}</b> ${P.fact[1]}`; list.innerHTML = P.steps.map(s => `<li><button type="button"><span>${s}</span></button></li>`).join(''); lis = [...list.children]; shown = -1; lis.forEach((l, n) => l.firstChild.onclick = () => { touched = true; zero = now - n * STEP - .01; if (st) st.dirty = true; }); ui.classList.remove('in'); void ui.offsetWidth; ui.classList.add('in'); };
    pick = (i, user) => { touched = touched || !!user; tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); $('#stage').setAttribute('aria-labelledby', 'tab' + i); if (i !== cur) { from = cur; cur = i; at = now; } zero = now + (reduced ? -STEP * 2.6 : .9); write(i); if (st) st.dirty = true; };
    tabs.forEach((b, i) => { b.onclick = () => { pick(i, true); const r = $('#stage').getBoundingClientRect(); if (r.top > innerHeight * .55) scrollBy({ top: Math.min(r.top - innerHeight * .3, $('#trio').getBoundingClientRect().top - 90), behavior: reduced ? 'auto' : 'smooth' }); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 3) % 3; tabs[n].focus(); pick(n, true); } }; });
    write(0);

    later('#c-product', 1912861514, function* () {
      const N = 60000, say = callout($('#pcall')); st = new Stage($('#c-product')); yield;
      st.add({ a: Models.streaks(3000, 40, 2.4), mode: 4, size: .6, M: Tr(0, 0, 0), alpha: .25 });
      const Y0 = [0, -1.15, 0], city = Models.towers(1.3, 13).fit(1.5, Y0); yield; const head = Models.head().fit(1.05, [0, .28, 0]); yield; const C = yield* cast(st, [city, head, Models.lock().fit(1.45, [0, .35, 0])], { N, size: .5, rest: .14, opts: [{ win: 15, gloss: .55, panel: 0, tone: [.004, .012, .03], mirror: .8 }, { panel: 3.4, tone: [.05, .09, .15], mirror: .5 }, { panel: 2.4, tone: [.05, .09, .15], mirror: .5 }] });
      yield; const ground = st.solid({ mesh: Models.ground(1.62).fit(1.5, Y0).mesh(), panel: 0, tone: [.004, .014, .035], gloss: .16, diss: 0 }), visor = st.solid({ mesh: Models.visor().fit(1.05, [0, .28, 0]).mesh(), panel: 0, diss: 0, emis: 1 }), hole = st.solid({ mesh: Models.keyhole().fit(1.45, [0, .35, 0]).mesh(), panel: 0, diss: 0, emis: 1 });
      const dome = st.add({ a: Models.dome(1.5).fit(1.5, Y0).sample(40000, .8), mode: 8, size: .55, fp: [0, 1.1, 0], alpha: 0 }); yield;
      /* alarms stand on rooftops; number 3 is the real one, 0 repeats it */
      const A = [[-1.2, .5], [.9, 1.1], [1.3, -.5], [.25, .55], [-.6, -1], [-1.3, -.4], [.1, 1.45]], beams = A.map(([x, z]) => { let top = -1; for (const { a, b, c } of city.T) if (Math.hypot((a[0] + b[0] + c[0]) / 3 - x, (a[2] + b[2] + c[2]) / 3 - z) < .16) top = Math.max(top, a[1]); return st.add({ a: pts(1500, i => { if (i % 3) { const u = rnd(); return [x + (rnd() - .5) * .025, top + u * u * 1.15, z + (rnd() - .5) * .025, 0, 0, 0, 1 - u]; } const a = rnd() * TAU, r = .07 + (i % 2) * .06; return [x + Math.cos(a) * r, top + .02, z + Math.sin(a) * r, 0, 0, 0, 1]; }), size: .8, gain: 3, fixed: true, alpha: 0, fp: [x, top, z] }); });
      const agents = st.add({ a: pts(6400, i => [i % 8, 0, 0, 0, 0, 0, rnd()]), mode: 9, size: .75, gain: 1.7, fixed: true, alpha: 0 });
      const side = (sx, sy, sz) => () => { const a = rnd() * TAU, r = 1 + rnd(); return [sx + Math.cos(a) * r * .9, sy + Math.sin(a) * r * .8, sz + (rnd() - .5) * 3]; };
      yield; const talk = dartCloud(st, 3600, side(4.2, .8, -1), { alpha: 0, lo: PAL.lo, hi: PAL.hi, gain: 2, fp: [.62, .5, 0] }), bad = dartCloud(st, 4200, side(3.8, .8, 1), { ...HOT, alpha: 0, ell: [1.5, 1.55, 1.7], fp: [.62, .5, 0] }), hack = dartCloud(st, 6000, () => [(rnd() - .5) * 7, (rnd() - .4) * 4.6, 2.5 + rnd() * 2.4], { ...HOT, alpha: 0, ell: [1.4, 1.8, 1.2] });
      yield; const guard = shellCloud(st, 24000, [1.5, 1.55, 1.7], { fp: [1.4, .5, 0] }); yield; const wall = shellCloud(st, 24000, [1.4, 1.8, 1.2], { fp: [0, 0, 1.1] });
      const KEY = [0, -.28, .36], BLUE = [.08, .32, .8], RED = [1.5, .22, .08]; let mx = 0;
      st.frame = (t, s) => {
        now = t; if (at === -99) { at = t - 9; zero = reduced ? t - STEP * 2.6 : t + .4; }
        const k = reduced ? 1 : clamp01((t - at) / 1.7), full = STEP * 5 + 1; let T = t - zero; if (T > full && !reduced) { if (!touched) { pick((cur + 1) % 3); T = -.9; } else { zero = t; T = 0; } }
        const n = Math.max(0, Math.min(4, T / STEP | 0)), u = clamp01(T / STEP - n), v = Math.max(0, T / STEP); if (n !== shown) { shown = n; lis.forEach((l, j) => { l.classList.toggle('on', j === n); l.classList.toggle('done', j < n); }); } lis[n].style.setProperty('--p', clamp01(u) * 100 + '%');
        const m = small(), g = s.goal[0] > 5 ? 0 : s.goal[0]; mx += (g - mx) * .05; const vis = i => i === cur ? S(.7, 1, k) : i === from && k < 1 ? 1 - S(0, .2, k) : 0, yaw = [t * .07 + mx * .3, -.95 + Math.sin(t * .35) * .22 + mx * .4, Math.sin(t * .4) * .3 + .32 + mx * .4], tilt = [.4, .07, .08];
        const i0 = k < 1 ? from : cur, e = ease(k), M = chain(Tr(m ? 0 : 1.3, m ? lerp([2.2, 1.55, 1.5][i0], [2.2, 1.55, 1.5][cur], e) : lerp([.3, -.05, -.1][i0], [.3, -.05, -.1][cur], e), (m ? -12.6 : -6.6) - lerp([1.5, 0, 0][i0], [1.5, 0, 0][cur], e)), ry(m ? 0 : -.18), rx(lerp(tilt[i0], tilt[cur], e)), ry(lerp(yaw[i0], yaw[cur], e)));
        C.set(i0, cur, k < 1 ? k : 0, M); if (k >= 1) C.set(cur, cur, 0, M); const [a, b, c] = [vis(0), vis(1), vis(2)];
        for (const q of [ground, visor, hole, dome, agents, talk, bad, hack, guard, wall, ...beams]) q.M = M; ground.diss = C.solids[0].diss; visor.diss = C.solids[1].diss; hole.diss = C.solids[2].diss;
        for (const q of C.solids) q.flaw = q.seal = 0;
        /* AutoSecOps */
        const real = beams[3], sealed = S(3.5, 3.95, v), solved = [2.35, 2.2, 2.5, 9, 2.65, 2.8, 2.05];
        beams.forEach((q, j) => { const on = S(1.05 + j * .09, 1.15 + j * .09, v), off = j === 3 ? sealed : S(solved[j], solved[j] + .15, v), calm = j === 3 ? sealed : S(solved[j] - .3, solved[j], v); q.alpha = a * on * (1 - off) * (.75 + .25 * Math.sin(t * 7 + j)); q.lo = calm > .5 ? PAL.lo : HOT.lo; q.hi = calm > .5 ? PAL.hi : HOT.hi; });
        const visit = v < 1.4 ? [0, .7, 0] : v < 2.05 ? beams[6].fp : v < 2.2 ? beams[1].fp : v < 2.35 ? beams[0].fp : v < 2.5 ? beams[2].fp : v < 2.65 ? beams[4].fp : v < 2.8 ? beams[5].fp : real.fp; agents.at = (agents.at || [0, .7, 0]).map((q, j) => q + (visit[j] - q) * .14); agents.fp = agents.at; agents.alpha = a * S(0, .25, v); agents.seal = S(0, .8, v); if (v < .02) agents.at = [0, .7, 0];
        if (cur === 0 && k > .9) { const q = C.solids[0]; q.fp = real.fp; q.flaw = S(2.9, 3.05, v); q.wide = 5; q.seal = S(3.5, 4.1, v); } dome.alpha = a * S(3.95, 4.1, v) * .7; dome.seal = S(3.95, 4.7, v);
        /* AIDR */
        visor.tone = BLUE; talk.alpha = b * .9; bad.alpha = b * (S(1.7, 2, v) * (1 - S(3, 3.3, v))); bad.seal = 1; guard.alpha = b * S(.9, 1, v) * .75; guard.seal = S(.95, 1.6, v);
        /* Breakpoint */
        const fix = S(3.1, 3.7, v), hurt = S(1, 1.2, v); hole.tone = BLUE.map((q, j) => lerp(q, RED[j], hurt * (1 - fix))); hack.alpha = c * (1 - S(2.9, 3.05, v) + S(4.05, 4.2, v)); hack.seal = v > 3.5 ? 1 : 0; hack.fp = KEY; wall.alpha = c * S(3.9, 4.1, v) * .8; wall.seal = S(3.9, 4.5, v);
        if (cur === 2 && k > .9) { const q = C.solids[2], sh = S(2, 2.1, v) * (1 - S(2.9, 3, v)) * .014; q.fp = KEY; q.flaw = hurt; q.wide = lerp(7, 1.6, S(2, 2.9, v)); q.seal = fix; if (sh) q.M = hole.M = C.c.M = chain(Tr(Math.sin(t * 67) * sh, Math.cos(t * 59) * sh, 0), M); }
        const pl = a, hy = lerp([1.23, 1.6, 1.3][i0], [1.23, 1.6, 1.3][cur], e); Object.assign(s.env, { M, h: hy, pl: .25 + .75 * pl, wave: .12, hz: .35 + .55 * pl, cloud: .25 + .55 * pl, gi: .9 - .5 * pl, gp: [m ? 0 : .36, .1] }); s.post.dots = .5;
        /* what is happening, in words */
        const L = [
          [[0, .7, 0], 'AI agents on duty', 'Reading every tool you own', 1], [real.fp, 'Alarm', 'Most alarms are never opened', 0], [u < .85 ? agents.at : real.fp, u < .85 ? 'Checking' : 'This one is real', u < .85 ? 'Same alarm twice? Merged' : 'Evidence collected', u < .85], [real.fp, u < .5 ? 'Shut this account?' : 'Approved', u < .5 ? 'Waiting for a person' : 'By a human, then done', u >= .5], [[0, 1.1, 0], 'Case closed', 'Who, what, when and why', 1],
          [[2.1, .6, 0], u < .5 ? 'Card 4543 1187 2204' : 'Card [hidden]', u < .5 ? 'Pasted into an AI chat' : 'Masked before it leaves', u >= .5], [[1.5, .6, 0], 'Read the file', 'Checked, allowed', 1], [[1.5, .6, 0], '“Delete everything”', u < .4 ? 'Hidden inside a document' : 'Blocked before it ran', u >= .4], [[1.5, .6, 0], 'Send this file outside?', 'Held until a person says yes', 1], [[.6, .5, 0], 'Signed', 'Every decision, on record', 1],
          [[0, .35, .36], 'Trying every door', 'With your written permission', 0], [KEY, 'This one opens', 'Weak point found', 0], [KEY, 'In again', 'Repeated, so it is real', 0], [KEY, u < .5 ? 'Here is the fix' : 'Patched', 'Closing the hole', 1], [[.4, .9, 1.1], 'Attacked again', 'It holds', 1]][cur * 5 + n];
        say(T > .3 && k >= 1 ? 1 : 0, L[1], L[2], !!L[3], s.project(M, L[0]), s, m ? 20 : 120, m ? -120 : -130);
      };
    });

    /* the three cards share one strip of glass */
    later('#c-trio', 1655020541, function* () {
      const box = $('#trio'), g = new Stage($('#c-trio'), { fov: .5, host: box }), N = 9000; yield; const G = [Models.towers(1.1, 7).fit(.82, [0, -.5, 0]), Models.head().fit(.86, [0, .24, 0]), Models.lock().fit(1.2, [0, .2, 0])], over = [0, 0, 0]; let hov = -1; yield;
      const O = []; for (const [i, q] of G.entries()) { O.push({ q: g.solid({ mesh: q.mesh(), panel: i ? 3.4 : 0, win: i ? 0 : 11, tone: i ? [.06, .1, .17] : [.006, .016, .04] }), c: g.add({ a: Models.scatter(N, 1.5), b: q.sample(N, .5), size: .45, swirl: .5 }) }); yield; } const ex = [g.solid({ mesh: Models.visor().fit(.86, [0, .24, 0]).mesh(), panel: 0, emis: 1, tone: [.2, .55, 1.1] }), g.solid({ mesh: Models.keyhole().fit(1.2, [0, .2, 0]).mesh(), panel: 0, emis: 1, tone: [1.4, .2, .07] })];
      tabs.forEach((b, i) => { b.addEventListener('pointerenter', () => { hov = i; }); b.addEventListener('pointerleave', () => { hov = -1; }); });
      g.frame = (t, s) => {
        const R = box.getBoundingClientRect(), tf = Math.tan(.25), Z = 10; Object.assign(s.env, { gi: .55, gp: [(cur - 1) * .66, 0] }); s.post.dots = .35;
        O.forEach(({ q, c }, i) => { const r = tabs[i].querySelector('i').getBoundingClientRect(), x = ((r.left + r.width / 2 - R.left) / R.width * 2 - 1) * s.asp * tf * Z, y = (1 - (r.top + r.height / 2 - R.top) / R.height * 2) * tf * Z, sc = r.height / R.height * tf * Z * .84, on = i === cur || i === hov ? 1 : 0; over[i] += (on - over[i]) * .07; const w = over[i];
          const M = chain(Tr(x, y, -Z), ry(-Math.atan2(x, Z)), Sc(sc * (.92 + w * .1)), rx(i ? .1 : .32), ry([t * .3, -.95 + Math.sin(t * .6) * .35, .4 + Math.sin(t * .5 + 1) * .45][i])); q.M = c.M = M; if (i) { ex[i - 1].M = M; ex[i - 1].tone = i === 1 ? [.2, .55, 1.1].map(v => v * (.5 + w)) : [1.4, .2, .07].map((v, j) => lerp(v, [.2, .55, 1.1][j], .5 + .5 * Math.sin(t * 1.4))); }
          const br = .5 + .5 * Math.sin(t * 1.1 + i * 2); c.k = .86 + .1 * br - w * .08; c.alpha = .3 + w * .5; if (!i) { q.fp = [.2, 0, .3]; q.flaw = clamp01(Math.sin(t * 1.3)) * (.4 + w); q.wide = 5; } });
      };
    });
  }
  $$('[data-open]').forEach(a => a.addEventListener('click', () => pick(+a.dataset.open, true)));

  /* ---------- our own model: data becomes a mind, it finds what is weak, it stays indoors ---------- */
  later('#c-model', 656194258, function* () {
    const sec = $('#model'), arts = $$('#mind article'), tick = $$('#mindt i'), N = 64000, st = new Stage($('#c-model')); yield; const g = Models.brain(); yield;
    const body = st.solid({ mesh: g.mesh(), diss: 0, panel: 0, gloss: .8, tone: [.05, .13, .27] }); yield; const far = Models.scatter(N, 3.6); yield; const c = st.add({ a: far, b: g.sample(N, .2), size: .5, swirl: 1.1 }); yield;
    const data = dartCloud(st, 5000, () => { const a = rnd() * TAU, y = rnd() * 2 - 1, q = Math.sqrt(1 - y * y); return [Math.cos(a) * q * 4.6, y * 3.2, Math.sin(a) * q * 4.6]; }, { size: .8 }), shell = shellCloud(st, 26000, [1.75, 1.5, 1.5]), spark = [[.7, .35, .75], [-.5, .5, .7], [.2, .62, .5], [-.9, .1, .5]];
    st.frame = (t, s) => {
      const p = progress(sec) * 2.999, i = Math.min(2, p | 0), f = p - i, m = small(), build = reduced ? 1 : S(-.12, .3, p), M = chain(Tr(m ? 0 : 1.3, (m ? .42 : .05) + Math.sin(t * .6) * .04, m ? -9.4 : -5.9), rx(.2), ry(-.5 + Math.sin(t * .22) * .32 + p * .25));
      for (const q of [body, c, data, shell]) q.M = M;
      const u = t * .5 % 4, n = u | 0, hunt = S(1, 1.2, p) * (1 - S(1.9, 2.05, p)), fp = spark[n]; body.fp = c.fp = fp; body.wide = c.wide = 9; body.flaw = c.flaw = hunt * S(0, .15, u - n); body.seal = c.seal = clamp01((u - n - .5) / .5);
      c.k = build; body.diss = S(.75, 1, build); c.alpha = lerp(1, .42 + .12 * Math.sin(t * 1.6), S(.8, 1, build)); data.fp = [0, 0, 0]; data.alpha = (1 - S(.75, 1.05, p)) * .9; shell.fp = [0, -1, 0]; shell.seal = reduced && i === 2 ? 1 : S(2.02, 2.4, p); shell.alpha = S(2, 2.1, p) * .75;
      s.env.bright = 0; s.post.dots = .35; s.post.bloom = .6; act(arts, i, f, .8); tick.forEach((x, j) => x.style.setProperty('--p', clamp01(p - j) * 100 + '%'));
    };
  });

  /* ---------- governable ---------- */
  later('#c-govern', 427793121, function* () {
    const sec = $('#govern'), arts = $$('#gov article'), tick = $$('#govt i'), N = 64000, st = new Stage($('#c-govern')); yield;
    const keep = Models.keep(), all = keep.T, open = new Geo(); open.T = all.filter(q => Math.abs(len3(sub(q.a, [0, -.4, 0])) - 1.25) > .02);
    yield; const paper = scale(Models.ingest(N), .8, [.12, 0, 0]); yield; const mesh = Models.lattice(N); yield; const C = yield* cast(st, [keep, paper, mesh], { N, size: .54, rest: .75, opts: [{ panel: 7, tone: [.1, .22, .42] }] }); C.solids[0].mesh = open.mesh(); C.c.lo = cssRGB('--azure', .2); C.c.hi = [1, 1, 1];
    st.frame = (t, s) => { const p = progress(sec) * 2.999, i = Math.min(2, p | 0), f = p - i, k = i < 2 ? S(.62, 1, f) : 0, m = small(), q = i + k, j = Math.min(2, i + 1), spin = [t * .16 % TAU, Math.sin(t * .3) * .3, .5 + Math.sin(t * .25) * .45]; C.set(i, j, k, chain(Tr(m ? 0 : 1.35, m ? -.1 : .05, m ? -9.6 : -6.5), rx(.34 - .12 * q), ry(lerp(spin[i], spin[j], k)))); s.env.bright = 1; s.post.dots = .35; s.post.bloom = .5; act(arts, i, f, .7); tick.forEach((x, n) => x.style.setProperty('--p', clamp01(p - n) * 100 + '%')); };
  });

  /* ---------- fleet: every machine in the place it works ---------- */
  later('#c-fleet', 1740657261, function* () {
    const sec = $('#fleet'), arts = $$('#sectors article'), rail = $$('#rail li'), say = callout($('#call')), N = 70000, st = new Stage($('#c-fleet')), head = $('#fleet h2');
    const E0 = { orbit: 0, orbY: 2.4, pl: 0, h: .6, wave: .1, speed: 0, hz: 0, cloud: 0, gi: .8, sunI: 0 };
    const F = [
      { g: 'satellite', fp: [.2, -.42, .25], y: .5, x: .3, z: 0, k: .95, n: 'Unsigned command link', o: 'Commands now verified on board', e: { orbit: 1, orbY: 1.5, sunI: 1, gi: .2 } },
      { g: 'frigate', fp: [.26, 1.05, 0], y: .72, x: .13, z: 0, k: 1.05, n: 'Position signal can be spoofed', o: 'False positions rejected', e: { pl: 1, h: .06, wave: .75, speed: .25, hz: .8, cloud: .9, gi: .2 } },
      { g: 'train', fp: [1.5, .02, .3], y: -.72, x: .12, z: 0, k: 1, n: 'Brake network open to maintenance port', o: 'Port sealed, traffic signed', e: { pl: 1, h: .62, wave: .05, speed: 2.4, hz: .7, cloud: .4, gi: .3 } },
      { g: 'uav', fp: [.95, -.1, .1], y: -.75, x: .42, z: -.1, k: 1, n: 'Camera feed accepts forged frames', o: 'Every frame authenticated', e: { orbit: 0, h: 3, pl: .6, wave: .5, speed: .8, hz: 1, cloud: 1, gi: .3 } },
      { g: 'car', fp: [-.2, .62, 0], y: -.7, x: .15, z: 0, k: 1.15, n: 'Update server trusts any key', o: 'Keys pinned, rollback blocked', e: { pl: 1, h: .6, wave: .05, speed: 2, hz: .6, cloud: .3, gi: .4 } }];
    st.add({ a: Models.streaks(6000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .35 }); yield;
    F.forEach(f => { f.fp = f.fp.map(v => v * f.k); }); const kinds = []; for (const f of F) { kinds.push(Models[f.g]().fit(f.k)); yield; } kinds.push(Models.globe(N)); yield; const C = yield* cast(st, kinds, { N, size: .5, rest: .12, opts: F.map(f => ({ panel: f.g === 'satellite' ? 7 : 5, mirror: f.e.pl === 1 ? .7 : 0 })) });
    st.frame = (t, s) => {
      const p = progress(sec) * 5.999, i = Math.min(5, p | 0), f = p - i, k = i < 5 ? S(.68, 1, f) : 0, m = small(), rest = { x: .25, y: 0, z: 0, e: { gi: 1 } }, A = F[i] || rest, B = F[i + 1] || rest, end = i === 5 ? 1 : i === 4 ? k : 0, ea = { ...E0, ...A.e }, eb = { ...E0, ...B.e };
      const sway = Math.sin(t * .35) * .12 + (f - .4) * .55 * (1 - end), bob = i === 1 || i === 3 ? Math.sin(t * .9) * .03 : 0, M = chain(Tr(m ? 0 : .5 * (1 - end), (m ? .35 : .12) + .5 * end + bob, (m ? -12.6 : -7) - end * 1.4 * !m), rx(lerp(A.x, B.x, k)), ry(lerp(A.y, B.y, k) + sway + end * (-1.9 + Math.sin(t * .1) * .7)), rz(lerp(A.z, B.z, k)));
      C.set(i, Math.min(5, i + 1), k, M); C.c.erode = i > 1 && i < 5 && !k ? 2 : 0; const seal = i < 5 ? clamp01((f - .36) / .26) : 0;
      for (const q of [C.c, C.solids[i]]) if (q) { q.fp = A.fp || [0, 0, 0]; q.flaw = i < 5 ? S(.04, .16, f) * (.75 + .25 * Math.sin(t * 6)) * (1 - k) : 0; q.seal = seal; q.wide = 6; }
      for (const n in E0) s.env[n] = lerp(ea[n], eb[n], k); s.env.M = M; s.env.sun = [.6, .12, -.8]; s.env.gp = [m ? 0 : .15, .05]; s.post.dots = .45;
      head.style.opacity = 1 - end; act(arts, i, f, .72); rail.forEach((l, j) => l.classList.toggle('on', j === Math.round(i + k * .98)));
      const ok = seal > .12; say(i < 5 ? S(.1, .18, f) * (1 - S(.64, .7, f)) : 0, A.n || '', ok ? A.o : 'Found', ok, A.fp ? s.project(M, A.fp) : [0, 0], s, m ? 20 : 90, i === 3 ? -190 : -120);
    };
  });

  /* ---------- destiny cards ---------- */
  later('#c-d0', 779053277, function* () {
    const blue = PAL.light, view = function* (id, make) { const st = new Stage($(id), { fov: .6, dark: false, size: 1.3 }); let born = null, h = 0; yield; const go = yield* make(st); st.frame = (t, s) => { if (born === null) born = t; h += ((s.goal[0] > 5 ? 0 : s.goal[0]) - h) * .06; go(t, reduced ? 1 : clamp01((t - born) / 2.4), h); }; };
    const body = function* (st, g, n, o) { const q = st.solid({ mesh: g.mesh(), diss: 0, ...o }); yield; const c = st.add({ a: Models.scatter(n), b: g.sample(n, .85, { even: true }), size: .46, swirl: .6, ...blue }); yield; return (M, k) => { q.M = c.M = M; c.k = k; q.diss = S(.55, 1, k); c.alpha = lerp(1, .3, S(.8, 1, k)); }; };
    yield* view('#c-d0', function* (st) { const b = yield* body(st, Models.station(), 18000), d = yield* body(st, Models.dish(), 6000, { panel: 0 }), w = st.add({ a: pts(9000, () => { const r = Math.ceil(rnd() * 5) / 5, a = rnd() * TAU, z = .35 + r * 2.4; return [z, Math.sin(a) * r * .62, Math.cos(a) * r * .62, 0, 0, 0, 1 - r * .6]; }), size: .5, mode: 6, ...blue }); return (t, k, h) => { const M = chain(Tr(.4, .05, -6.9), rx(.2), ry(-.45 + Math.sin(t * .25) * .22 + h * .5)), D = chain(M, Tr(-1.35, -.18, 0), ry(t * .45)); b(M, k); d(D, k); w.M = chain(D, rz(.555)); w.alpha = .75 * S(.8, 1, k); }; });
    yield* view('#c-d1', function* (st) { const e = st.add({ a: Models.globe(34000, 0), size: .62, ...blue }); yield; const c = yield* body(st, Models.satellite(), 14000, { panel: 7 }), q = st.add({ a: pts(6000, () => { const y = rnd(), a = rnd() * TAU, r = y * .75 * (rnd() < .5 ? 1 : Math.sqrt(rnd())); return [Math.cos(a) * r, -.6 - Math.floor(y * 22) / 22 * 2, Math.sin(a) * r, 0, 0, 0, 1 - y * .7]; }), mode: 6, size: .5, ...blue }); return (t, k, h) => { e.M = chain(Tr(0, -3.75, -7.4), rx(.75), ry(t * .1), Sc(2.1)); const M = chain(Tr(Math.sin(t * .4) * .14, .62 + Math.sin(t * .8) * .06, -6.6), rz(-.14 + Math.sin(t * .5) * .05), rx(.12), ry(.42 + Math.sin(t * .3) * .3 + h * .6), Sc(.82)); c(M, k); q.M = M; q.alpha = .7 * S(.8, 1, k); }; });
    yield* view('#c-d2', function* (st) { const p = yield* body(st, Models.flagpole(), 10000, { panel: 0 }), f = st.add({ a: Models.flag(44000), mode: 5, size: .5, fp: [-.88, 0, 0], ...blue }); return (t, k, h) => { const M = chain(Tr(-.05, -.02, -6.3), rx(.05), ry(-.25 + h * .55)); p(M, k); const q = S(.35, 1, k); f.M = chain(M, Tr(-.88, 0, 0), Sc(Math.max(.01, q), 1, 1), Tr(.88, 0, 0)); f.alpha = q; }; });
  });

  /* ---------- beliefs ---------- */
  later('#c-belief', 23815586, function* () {
    const N = 60000, st = new Stage($('#c-belief')); yield; const lock = Models.lock().fit(1.12, [0, .28, 0]), eye = Models.eye(N); yield; const C = yield* cast(st, [lock, eye, Models.key()], { N, size: .56, opts: [{ panel: 2.4, tone: [.05, .09, .15] }, 0, { panel: 3, tone: [.05, .09, .15] }] }), qs = $$('#quotes p'); let i = 0, from = 0, at = -9, now = 0, touched = false;
    st.add({ a: Models.streaks(4000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .35 });
    const go = (n, user) => { touched = touched || user; from = i; i = (n + 3) % 3; at = now; qs.forEach((q, j) => q.classList.toggle('on', j === i)); $('#qn').textContent = `${i + 1} of 3`; st.dirty = true; }; go(0);
    $('#qp').onclick = () => go(i - 1, true); $('#qx').onclick = () => go(i + 1, true);
    st.frame = (t, s) => { now = t; const k = reduced ? 1 : clamp01((t - at) / 1.9), m = small(); if (!touched && !reduced && t - at > 7) go(i + 1); const mx = s.goal[0] > 5 ? 0 : s.goal[0], M = chain(Tr(m ? 0 : 1.55, m ? 1.15 : 0, m ? -11 : -6.6), rx(.08), ry(Math.sin(t * .4) * .45 + mx * .3)); if (k >= 1 || from === i) C.set(i, i, 0, M); else C.set(from, i, k, M); s.env.gp = [m ? 0 : .45, m ? .3 : 0]; };
  });

  /* ---------- choice, city, footer ---------- */
  later('#c-choice', 1986720809, function* () {
    /* sunrise over a planet under one shield */
    const st = new Stage($('#c-choice')), R = 17.55; yield; const sh = new Geo().geodesic([0, 0, 0], R, .72, 6); yield; const c = st.add({ a: sh.sample(70000, .97, { jitter: .012 }), mode: 8, size: .6, alpha: .55, fp: [3, 17, 0], gain: 1.6 }), dust = st.add({ a: Models.streaks(3000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .3 });
    st.frame = (t, s) => { const r = $('#choice').getBoundingClientRect(), v = clamp01((innerHeight - r.top) / (innerHeight + r.height)), rise = S(.15, .7, v), Y = small() ? 3 : 2.3; c.M = chain(Tr(-2.2, -17 - Y, -10.5), rx(.3), ry(t * .012)); c.seal = rise * 2.4; Object.assign(s.env, { orbit: 1, orbY: Y, sun: [small() ? .1 : .42, -.2 + rise * .22, -.86], sunI: S(.2, .55, v) * (small() ? .35 : 1), gi: .15 }); s.post.dots = .42; };
    yield; const ct = new Stage($('#c-city'), { fov: .6 }); yield; const g = Models.city(0); yield; const b = ct.solid({ mesh: g.mesh(), win: 11, panel: 0, tone: [.004, .012, .03], mirror: .8 }); yield; const w = ct.add({ a: g.sample(50000, .7), size: .5, alpha: .4 });
    ct.frame = (t, s) => { const m = s.goal[0] > 5 ? 0 : s.goal[0], M = chain(Tr(small() ? -1.6 : 1.5, -1.05, -6.4), rx(.13), ry(Math.sin(t * .12) * .12 + m * .05)); b.M = w.M = M; Object.assign(s.env, { M, h: .01, pl: 1, wave: .22, hz: 1, cloud: 1, gi: .2 }); };
    yield; const fo = new Stage($('#c-foot'), { fov: .9 }); yield; const z = fo.add({ a: Models.streaks(26000, 70, 1.4, 12), mode: 4, size: .8, M: Tr(0, 0, 0) }); fo.frame = (t, s) => { z.M = rz(t * .02); Object.assign(s.env, { gi: 1, gp: [0, -.9] }); };
  });

  /* ---------- nav, dialog ---------- */
  {
    const nav = $('#nav'), zones = $$('[data-tone]').filter(e => e !== nav), burger = $('#burger'), menu = $('#menu');
    const tone = () => { const z = zones.find(e => { const r = e.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; }); if (z) nav.dataset.tone = z.dataset.tone; nav.classList.toggle('stuck', scrollY > 60); }; addEventListener('scroll', tone, { passive: true }); tone();
    const show = o => { menu.classList.toggle('show', o); burger.setAttribute('aria-expanded', o); }; burger.onclick = () => show(!menu.classList.contains('show')); menu.onclick = () => show(false); addEventListener('keydown', e => e.key === 'Escape' && show(false));
    const dlg = $('#contact'), form = $('#cform'), out = $('#fout');
    $$('[data-contact]').forEach(b => b.addEventListener('click', () => { if (b.dataset.contact) $('#f-topic').value = b.dataset.contact; out.textContent = ''; dlg.showModal(); }));
    dlg.querySelector('.x').onclick = () => dlg.close(); dlg.addEventListener('click', e => e.target === dlg && dlg.close());
    form.addEventListener('submit', async e => {
      e.preventDefault(); let ok = true;[...form.elements].forEach(f => { if (!f.name) return; const v = f.checkValidity(); f.setAttribute('aria-invalid', !v); if (!v && ok) { f.focus(); ok = false; } }); if (!ok) { out.textContent = 'Please check the highlighted fields.'; return; }
      if (!CONTACT_ENDPOINT) { const d = Object.fromEntries(new FormData(form)); out.textContent = `Your email app should open with this message. If it does not, write to ${CONTACT_EMAIL}.`; location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent($('#f-topic').selectedOptions[0].text)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.org}\n${d.email}`)}`; return; }
      out.textContent = 'Sending…'; try { const r = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }); if (!r.ok) throw 0; form.reset(); out.textContent = 'Received. We will write back to you.'; } catch { out.textContent = 'That did not go through. Please try again.'; }
    });
  }
  const linked = ['#autosecops', '#aidr'].indexOf(location.hash); if (linked > 0) pick(linked, true);
  next();
}

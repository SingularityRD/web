/* Shared by the homepage and every inner page: helpers for the scenes, the build queue, the menu and the contact form. */
/* Set this to the URL that should receive contact form posts (JSON).
   While it is empty, the form hands the message to the visitor's email app. */
const TR = document.documentElement.lang === 'tr', KO = document.documentElement.lang === 'ko', CONTACT_ENDPOINT = '', CONTACT_EMAIL = 'anil@singularityrd.com';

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

/* ---------- nav, dialog ---------- */
{
  const nav = $('#nav'), zones = $$('[data-tone]').filter(e => e !== nav), burger = $('#burger'), menu = $('#menu');
  const tone = () => { const z = zones.find(e => { const r = e.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; }); if (z) nav.dataset.tone = z.dataset.tone; nav.classList.toggle('stuck', scrollY > 60); }; addEventListener('scroll', tone, { passive: true }); tone();
  const show = o => { menu.classList.toggle('show', o); burger.setAttribute('aria-expanded', o); }; burger.onclick = () => show(!menu.classList.contains('show')); menu.onclick = e => { if (e.target.closest('a')) show(false); }; addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); $$('#menu [open]').forEach(d => { d.open = false; }); } });
  addEventListener('click', e => $$('#menu [open]').forEach(d => { if (!d.contains(e.target) || e.target.closest('a')) d.open = false; }));
  const dlg = $('#contact'), form = $('#cform'), out = $('#fout');
  $$('[data-contact]').forEach(b => b.addEventListener('click', () => { if (b.dataset.contact) $('#f-topic').value = b.dataset.contact; out.textContent = ''; dlg.showModal(); }));
  dlg.querySelector('.x').onclick = () => dlg.close(); dlg.addEventListener('click', e => e.target === dlg && dlg.close());
  form.addEventListener('submit', async e => {
    e.preventDefault(); let ok = true;[...form.elements].forEach(f => { if (!f.name) return; const v = f.checkValidity(); f.setAttribute('aria-invalid', !v); if (!v && ok) { f.focus(); ok = false; } }); if (!ok) { out.textContent = TR ? 'Lütfen işaretli alanları kontrol edin.' : KO ? '표시된 항목을 확인해 주세요.' : 'Please check the highlighted fields.'; return; }
    if (!CONTACT_ENDPOINT) { const d = Object.fromEntries(new FormData(form)); out.textContent = TR ? `E-posta uygulamanız bu mesajla açılmalı. Açılmazsa ${CONTACT_EMAIL} adresine yazın.` : KO ? `메일 앱이 이 내용으로 열립니다. 열리지 않으면 ${CONTACT_EMAIL}로 메일을 보내 주세요.` : `Your email app should open with this message. If it does not, write to ${CONTACT_EMAIL}.`; location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent($('#f-topic').selectedOptions[0].text)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.org}\n${d.email}`)}`; return; }
    out.textContent = TR ? 'Gönderiliyor…' : KO ? '보내는 중…' : 'Sending…'; try { const r = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }); if (!r.ok) throw 0; form.reset(); out.textContent = TR ? 'Aldık. Size döneceğiz.' : KO ? '접수했습니다. 곧 답변드리겠습니다.' : 'Received. We will write back to you.'; } catch { out.textContent = TR ? 'Gönderilemedi. Lütfen yeniden deneyin.' : KO ? '보내지 못했습니다. 다시 시도해 주세요.' : 'That did not go through. Please try again.'; }
  });
}

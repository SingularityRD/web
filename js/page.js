/* Inner pages. One stage follows the visitor from the headline through the story: the object of the page is
   attacked, turns red where it is weak, and is closed again by the product. <body data-scene data-next>. */
{
  const STEEL = [.05, .09, .15], BLUE = [.08, .32, .8], RED = [1.5, .22, .08], ICE = [.35, .75, 1.7], mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const from = (x, y, z, w = 1) => () => { const a = rnd() * TAU, r = (1 + rnd()) * w; return [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .8, z + (rnd() - .5) * 3]; };
  const all = (r, y = .7) => () => { const a = rnd() * TAU, h = rnd() * 2 - 1, q = Math.sqrt(1 - h * h); return [Math.cos(a) * q * r, h * r * y, Math.sin(a) * q * r]; };
  const rings = (n, r0, gap, y, flat) => pts(n, () => { const k = Math.ceil(rnd() * 6), r = r0 + k * gap, a = rnd() * TAU; return flat ? [Math.cos(a) * r, y, Math.sin(a) * r, 0, 0, 0, 1.1 - k * .13] : [Math.cos(a) * r, y + Math.sin(a) * r, -.6, 0, 0, 0, 1.05 - k * .13]; });
  /* geo: the object. fps: its weak points. ell: the shield. h: height above the water. pose: how it sits and moves */
  const SCENES = {
    soc: { geo: () => Models.towers(1.3, 13).fit(1.5, [0, -1.15, 0]), o: { win: 15, gloss: .55, panel: 0, tone: [.004, .012, .03], mirror: .8 }, rest: .14, fps: [[.25, .1, .55], [-.6, 0, .3], [.7, .1, -.1], [0, .5, .1]], ell: [2, 1.9, 2], h: 1.23, z: -7.6, y: .1, from: from(3.6, 1.6, 0), pose: (t, x) => [rx(.34), ry(t * .06 + x * .3)],
      more: function* (a) { a.solid(Models.ground(1.62).fit(1.5, [0, -1.15, 0]), { tone: [.004, .014, .035], gloss: .16 }); yield; a.cloud({ a: pts(6400, i => [i % 8, 0, 0, 0, 0, 0, rnd()]), mode: 9, size: .75, gain: 1.7, fixed: true, follow: 1 }); } },
    aidr: { geo: () => Models.head().fit(1.05, [0, .28, 0]), o: { panel: 3.4, tone: STEEL, mirror: .5 }, rest: .14, fps: [[.62, .5, 0], [.5, .95, .3], [.55, .1, .25], [.3, 1.1, 0]], ell: [1.5, 1.55, 1.7], h: 1.6, from: from(3.8, .8, 1), pose: (t, x) => [rx(.07), ry(-.95 + Math.sin(t * .35) * .2 + x * .4)], more: function* (a) { a.solid(Models.visor().fit(1.05, [0, .28, 0]), { tone: BLUE, emis: 1 }); } },
    itops: { geo: () => X.racks(), o: { panel: 0, tone: STEEL, mirror: .6 }, rest: .16, fps: [[0, .18, .7], [.96, .5, .5], [-.96, -.3, .5], [0, .18, .7]], ell: [2, 1.75, 1.4], h: 1.27, from: all(4.4), pose: (t, x) => [rx(.12), ry(-.48 + Math.sin(t * .3) * .12 + x * .3)], more: function* (a) { a.solid(X.bad(), { tone: RED, emis: 1, hot: 1 }); yield; a.solid(X.rackLeds(), { tone: [.2, .6, 1.4], emis: 1 }); yield; a.cloud({ a: pts(5000, i => [i % 8, 0, 0, 0, 0, 0, rnd()]), mode: 9, size: .7, gain: 1.7, fixed: true, follow: 1 }); } },
    lock: { geo: () => Models.lock().fit(1.45, [0, .35, 0]), o: { panel: 2.4, tone: STEEL, mirror: .5 }, rest: .14, fps: [[0, -.28, .36], [.6, .2, .3], [-.65, -.4, .3], [0, -.28, .36]], ell: [1.4, 1.8, 1.2], h: 1.3, from: () => [(rnd() - .5) * 7, (rnd() - .4) * 4.6, 2.5 + rnd() * 2.4], pose: (t, x) => [rx(.08), ry(.32 + Math.sin(t * .4) * .3 + x * .4)], more: function* (a) { a.solid(Models.keyhole().fit(1.45, [0, .35, 0]), { tone: BLUE, emis: 1, hot: 1 }); } },
    fennec: { geo: () => X.fox(), o: { panel: 0, tone: [.05, .11, .2], gloss: .8, mirror: .5 }, rest: .5, fps: [[.35, .1, .4], [-.4, .9, 0], [0, -.2, .8], [.5, .9, 0]], ell: [1.45, 1.75, 1.45], h: 1.35, y: -.1, from: all(4.2), pose: (t, x) => [rx(.06), ry(-.5 + Math.sin(t * .4) * .22 + x * .4)], more: function* (a) { a.solid(X.foxIn(), { tone: [.05, .2, .5], emis: .5 }); a.solid(X.foxEyes(), { tone: ICE, emis: 1 }); yield; a.cloud({ a: rings(26000, .8, .42, -.1), mode: 6, size: .5, alpha: .5 }); } },
    sonar: { geo: () => X.plant(), o: { panel: 5, tone: STEEL, mirror: .6 }, rest: .16, fps: [[.95, .3, .35], [-.9, .1, .55], [1.75, .2, .5], [1.02, .7, .2]], ell: [2.9, 2.1, 1.8], h: .6, z: -7.8, y: -.1, k: .92, km: .7, lk: .74, from: from(-3.6, 1.4, 1), pose: (t, x) => [rx(.24), ry(-.45 + Math.sin(t * .25) * .16 + x * .3)], more: function* (a) { a.cloud({ a: rings(46000, .2, .55, -.585, true), mode: 6, size: .5, alpha: .5 }); } },
    robodr: { geo: () => X.dog(), o: { panel: 0, tone: STEEL, mirror: .6 }, rest: .16, fps: [[1.2, .4, .15], [.3, .6, 0], [-.6, .3, .3], [.68, .1, .4]], ell: [1.75, 1.2, 1.05], h: .86, y: -.05, k: 1.05, lk: 1.3, from: from(3.6, 1.4, 0), pose: (t, x) => [rx(.12), ry(-.62 + Math.sin(t * .3) * .2 + x * .4)], more: function* (a) { a.solid(X.dogEye(), { tone: ICE, emis: 1 }); } },
    model: { geo: () => Models.brain(), o: { panel: 0, gloss: .8, tone: [.05, .13, .27] }, rest: .45, fps: [[.7, .35, .75], [-.5, .5, .7], [.2, .62, .5], [-.9, .1, .5]], ell: [1.75, 1.5, 1.5], sea: 0, from: all(4.6), pose: (t, x) => [rx(.2), ry(-.5 + Math.sin(t * .22) * .32 + x * .4)] },
    craft: { geo: () => Models.craft(), o: { panel: 5, tone: STEEL }, rest: .14, fps: [[-.35, .12, .2], [.95, .13, .08], [-1.1, .16, -.74], [-1.1, .16, .74]], ell: [2.1, .95, 1.5], sea: 0, y: .1, from: from(4, 1.4, 1), pose: (t, x) => [rx(.38), ry(-.55 + Math.sin(t * .3) * .16 + x * .4), rz(Math.sin(t * .5) * .05)] },
    keep: { geo: () => Models.keep(), o: { panel: 7, tone: [.1, .22, .42] }, rest: .75, fps: [[.7, .2, .6], [-.6, .1, .7], [.2, .5, .5], [0, 0, 1]], ell: [1.9, 1.5, 1.9], sea: 0, y: .1, from: all(4.4), pose: (t, x) => [rx(.34), ry(t * .1 + x * .4)] },
  };

  const parts = (st, extra) => { const P = []; return { P, solid: (g, o) => P.push(st.solid({ mesh: g.mesh(), panel: 0, diss: 0, ...o, ...extra })), cloud: o => P.push(st.add({ fixed: true, ...o, a0: o.alpha ?? 1 })) }; };

  /* ---------- the object of this page ---------- */
  const show = $('#top'), C = SCENES[document.body.dataset.scene];
  if (show && C) later('#top', 7, function* () {
    const st = new Stage($('#c-show')), tale = $('#story'), acts = tale ? $$('#story article') : [], marks = $$('#times li'), say = $('#pcall') && callout($('#pcall')), W = $('#pcall') ? JSON.parse($('#pcall').dataset.say) : []; yield;
    st.add({ a: Models.streaks(4000), mode: 4, size: .7, M: Tr(0, 0, 0), alpha: .32 }); yield;
    const geo = C.geo(); yield; const body = st.solid({ mesh: geo.mesh(), diss: 0, ...C.o }); yield; const N = 50000, far = Models.scatter(N, 3.4); yield; const dust = st.add({ a: far, b: geo.sample(N, .35), size: .5, swirl: 1 }); yield;
    const X2 = parts(st, {}); if (C.more) yield* C.more(X2); yield;
    const darts = dartCloud(st, 5200, C.from, { ...HOT, ell: C.ell, alpha: 0 }); yield; const shell = shellCloud(st, 24000, C.ell); yield;
    let mx = 0, born = null, t0 = 0, turn = 0; const LOOP = 12;
    st.frame = (t, s) => {
      if (born === null) { born = t; t0 = reduced ? t - 7 : t + 1.4; } const build = reduced ? 1 : clamp01((t - born) / 2.2); if (!reduced && t - t0 > LOOP) { t0 = t; turn++; }
      const m = small(), T = t - t0; mx += ((s.goal[0] > 5 ? 0 : s.goal[0]) - mx) * .05;
      let hurt = S(1.6, 2.4, T) * (1 - S(10.4, 11.4, T)), seal = clamp01((T - 4.8) / 1.7), rain = S(.2, 1, T) * (1 - S(10.4, 11.4, T)), fp = C.fps[turn % C.fps.length], deep = 0, talk = 1, wide = 26 - 23 * S(1.8, 4.6, T), inside = false;
      if (tale) {
        const top = tale.getBoundingClientRect().top; inside = top < innerHeight * .55; talk = 1 - S(-.05, .12, 1 - $('#lead').getBoundingClientRect().bottom / innerHeight);
        if (inside) { const n = acts.length, p = progress(tale) * (n - .001), i = Math.min(n - 1, p | 0), f = p - i, end = i === n - 1; act(acts, i, f, .93); acts[i].style.setProperty('--w', end ? 1 : S(.36, .54, f)); marks.forEach((l, j) => { l.classList.toggle('on', j === i - 1); l.style.setProperty('--p', clamp01(p - j - 1) * 100 + '%'); });
          fp = C.fps[Math.max(0, i - 1) % C.fps.length]; hurt = end ? 1 : i ? S(.02, .16, f) * (1 - S(.9, 1, f)) : 0; seal = end ? 1 : i ? S(.36, .62, f) : 0; rain = i ? 1 : S(.35, 1, f); wide = end ? 5 : 9 - 6.5 * S(.02, .34, f); deep = i / n; if (!i) seal = hurt = 0; }
      }
      const M = chain(Tr(m ? 0 : 1.65, (C.y || 0) + (m ? 1.45 : 0) + Math.sin(t * .6) * .025, m ? -12.4 : (C.z || -6.8) + deep * .5), rz(hurt * (1 - seal) * Math.sin(t * 57) * .004), Sc(m && C.km || C.k || 1), ...C.pose(t, mx));
      for (const q of [body, dust, darts, shell, ...X2.P]) q.M = M;
      dust.k = Math.min(1, build * 1.15); dust.alpha = lerp(1, C.rest, S(.8, 1, build)); body.diss = S(.55, 1, build); const live = S(.75, 1, build);
      for (const q of [body, dust, darts, shell]) q.fp = fp; for (const q of [body, dust]) { q.flaw = hurt; q.seal = seal; q.wide = wide; }
      for (const q of X2.P) if ('diss' in q) { q.diss = body.diss; if (q.hot) q.tone = mix3(BLUE, RED, hurt * (1 - seal)); } else { q.alpha = q.a0 * live; if (q.follow) { q.at = (q.at || fp).map((v, i) => v + (fp[i] - v) * .06); q.fp = q.at; q.seal = S(.1, .6, hurt); } }
      darts.alpha = rain * live; darts.seal = seal > .1 ? 1 : 0; shell.seal = seal; shell.alpha = seal > 0 ? .8 * Math.min(1, hurt * 2) : 0;
      Object.assign(s.env, C.sea === 0 ? { M, gi: .95, gp: [m ? 0 : .42, .05], pl: 0 } : { M, h: C.h, pl: 1, wave: .1, hz: .5, cloud: .75, gi: .4, gp: [m ? 0 : .36, .1] }); s.post.dots = .42;
      if (say) { const ok = seal > .15, w = W[ok ? 1 : 0]; say(!inside && T > 2 && T < 10.6 ? talk : 0, w[0], w[1], ok, s.project(M, fp), s, m ? 10 : 110, m ? 60 : -150); }
    };
  });

  /* ---------- small stages: the object in porcelain, and the next page's object ---------- */
  const still = (id, name, light) => { const c = $(id), K = SCENES[name]; if (!c || !K) return; later(id, 7, function* () {
    const st = new Stage(c, light ? { fov: .6, dark: false, size: 1.3 } : {}), g = K.geo(); yield; const q = st.solid({ mesh: g.mesh(), diss: 0, ...(light ? { panel: K.o.panel } : K.o) }); yield; const n = light ? 20000 : 50000, a = Models.scatter(n); yield;
    const d = st.add({ a, b: g.sample(n, light ? .85 : .35, { even: light }), size: light ? .46 : .5, swirl: .8, ...(light ? PAL.light : {}) }); yield; const E = parts(st, {}); if (K.more && !light) yield* K.more(E); let born = null, mx = 0;
    st.frame = (t, s) => { if (born === null) born = t; const k = reduced ? 1 : clamp01((t - born) / 2.2), m = small(); mx += ((s.goal[0] > 5 ? 0 : s.goal[0]) - mx) * .06;
      const M = chain(Tr(light || m ? 0 : 1.3, (K.y || 0) + (light ? -.05 : m ? .9 : 0), light ? -6.4 : m ? -11 : K.z || -6.8), Sc(light ? K.lk || .95 : m && K.km || K.k || 1), ...K.pose(t, mx)); q.M = d.M = M; d.k = k; q.diss = S(.55, 1, k); d.alpha = lerp(1, light ? .3 : K.rest, S(.8, 1, k));
      for (const e of E.P) { e.M = M; if ('diss' in e) { e.diss = q.diss; if (e.hot) e.tone = BLUE; } else { e.alpha = e.a0 * k; e.fp = K.fps[0]; e.seal = 1; } }
      if (!light) { Object.assign(s.env, K.sea === 0 ? { M, gi: .9, gp: [m ? 0 : .35, 0] } : { M, h: K.h, pl: 1, wave: .1, hz: .55, cloud: .8, gi: .4 }); s.post.dots = .42; } };
  }); };
  still('#c-light', document.body.dataset.scene, true); still('#c-next', document.body.dataset.next, false);

  /* ---------- live product window: choose a situation, watch it handled ---------- */
  $$('.live').forEach(box => {
    const runs = [...box.querySelectorAll('.run')], tabs = [...box.querySelectorAll('.runs button')], GAP = 950; let cur = 0, timer = 0, seen = false, touched = false;
    const play = i => { clearTimeout(timer); cur = i; tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); runs.forEach((r, j) => { r.hidden = j !== i; });
      const rows = [...runs[i].querySelectorAll('li,.end')]; if (reduced) return; rows.forEach(r => r.classList.remove('in')); let n = 0;
      const step = () => { if (n < rows.length) { rows[n++].classList.add('in'); timer = setTimeout(step, n === rows.length ? 5200 : GAP); } else if (!touched) play((cur + 1) % runs.length); }; timer = setTimeout(step, 250); };
    tabs.forEach((b, i) => { b.onclick = () => { touched = true; play(i); }; b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const k = (i + d + runs.length) % runs.length; touched = true; tabs[k].focus(); play(k); } }; });
    if (!reduced) box.classList.add('anim'); new IntersectionObserver(es => { const on = es.at(-1).isIntersecting; if (on && !seen) { seen = true; play(0); } else if (!on) { clearTimeout(timer); seen = false; } }, { threshold: .25 }).observe(box);
  });

  /* numbers and bars arrive when they are read */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 }); if (!reduced) $$('.rise').forEach(e => { e.classList.add('wait'); io.observe(e); });
  /* page.html#contact opens the form, page.html#features unfolds the list */
  const go = () => { const e = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!e) return; if (e.tagName === 'DIALOG') e.open || e.showModal(); else if (e.tagName === 'DETAILS') e.open = true; }; go(); addEventListener('hashchange', go);
  next();
}

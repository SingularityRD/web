/* v3 homepage behaviour: header, the reader switch, the three-line problem and
 * the small simulations. The markup is complete without it. */
(function () {
  'use strict';
  var root = document.documentElement, body = document.body, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }

  /* Header */
  var hd = $('.hd'), menu = $('.hd-menu');
  function openMenu(o) { hd.classList.toggle('open', o); menu.setAttribute('aria-expanded', String(o)); $('main').inert = o; $('footer').inert = o; }
  menu.addEventListener('click', function () { openMenu(!hd.classList.contains('open')); });
  $$('.hd-nav a').forEach(function (a) { a.addEventListener('click', function () { openMenu(false); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('open')) { openMenu(false); menu.focus(); } });

  /* Three lines, each lit as the reader reaches it */
  var three = $('.three'), lines = $$('.ln'), asked = false;
  function onScroll() {
    asked = false;
    hd.classList.toggle('on', scrollY > 40);
    var r = three.getBoundingClientRect(), p = (innerHeight * 0.45 - r.top) / (r.height - innerHeight * 0.75);
    lines.forEach(function (l, i) { l.style.setProperty('--k', Math.max(0, Math.min(1, (p - i * 0.24) / 0.18)).toFixed(3)); });
  }
  addEventListener('scroll', function () { if (!asked) { asked = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* One switch for the whole page: who is reading? */
  var LENS = [['all', 'Anyone'], ['sec', 'Security'], ['inv', 'Investor']];
  function setLens(v) { body.setAttribute('data-lens', v); $$('.lens button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === v)); }); }
  $$('.lens').forEach(function (g) {
    LENS.forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.value = l[0]; b.textContent = l[1]; b.addEventListener('click', function () { setLens(l[0]); }); g.appendChild(b); });
  });
  setLens('all');

  /* Tabs */
  var tabs = $$('[role="tab"]');
  function pick(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
    if (focus) t.focus();
    if (t.id === 't1') play();
  }
  tabs.slice(1).forEach(function (t) { $('#' + t.getAttribute('aria-controls')).hidden = true; });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } });
  });

  /* AutoSecOps: the night, step by step, then your decision */
  var d1 = $('#d1'), ask = $('.ask', d1), askHTML = ask.innerHTML, steps = $$('.steps li', d1), timers = [];
  function play() {
    timers.forEach(clearTimeout); timers = [];
    ask.innerHTML = askHTML;
    if (still) return;
    d1.classList.add('playing');
    steps.concat(ask).forEach(function (el, i) { el.classList.remove('s'); timers.push(setTimeout(function () { el.classList.add('s'); }, 350 + i * 1050)); });
  }
  d1.addEventListener('click', function (e) {
    if (e.target.closest('[data-replay]')) { play(); return; }
    var yes = e.target.closest('[data-yes]'), no = e.target.closest('[data-no]');
    if (!yes && !no) return;
    ask.innerHTML = yes
      ? '<p class="ask-r y" tabindex="-1"><b>Account suspended. Go back to sleep.</b>The stolen password no longer works. The case records that you approved it, and when.</p>'
      : '<p class="ask-r" tabindex="-1"><b>Nothing changed. It waits for you.</b>AutoSecOps never takes this step alone. The case stays open with all the evidence.</p>';
    ask.firstChild.focus({ preventScroll: true });
  });
  if ('IntersectionObserver' in window && !still) {
    d1.classList.add('playing');
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.35 });
    io.observe(d1);
  }

  /* AIDR: the check that comes before the action */
  var V = {
    ok: ['Allowed', 'Safe work goes straight through.'],
    ask: ['Waiting for a person', 'This cannot be undone, so AIDR holds it until someone approves.'],
    no: ['Blocked', 'The keys never leave. The attempt is signed and logged.']
  }, vd = $('.verdict');
  $$('[data-act]').forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      $$('[data-act]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var v = V[b.dataset.act]; vd.dataset.v = b.dataset.act; $('b', vd).textContent = v[0]; $('span', vd).textContent = v[1];
    });
  });

  /* The model: pull the plug */
  var plug = $('[data-plug]'), cloud = $('[data-cloud]');
  plug.addEventListener('click', function () {
    var on = plug.getAttribute('aria-checked') !== 'true';
    plug.setAttribute('aria-checked', String(on)); $('span', plug).textContent = on ? 'Internet: connected' : 'Internet: unplugged';
    cloud.textContent = on ? 'answering' : 'no connection'; cloud.classList.toggle('cut', !on);
  });

  /* Anyone can hold the picture still */
  var mo = $('[data-motion]'), paused = false;
  if (!still && window.__living) {
    mo.hidden = false;
    mo.addEventListener('click', function () { paused = !paused; window.__living.pause(paused); mo.textContent = paused ? 'Resume motion' : 'Pause motion'; });
  }

  /* Tonight: who is next? One pass through the list, then it rests. */
  var rot = $$('.rot span');
  function turn(i) { rot.forEach(function (r, k) { r.classList.toggle('on', k === i); }); }
  if (!still && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      ro.disconnect();
      var n = 0, iv = setInterval(function () { if (paused || document.hidden) return; n++; turn(n % rot.length); if (n === rot.length) clearInterval(iv); }, 1500);
    }, { threshold: 0.5 });
    ro.observe($('.rot'));
  }
})();

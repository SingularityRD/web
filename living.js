/* The living painting (v3 homepage).
 *
 * One fixed canvas holds tens of thousands of marks in real 3D space, drawn as
 * fine grains of light on deep navy, like a stipple engraving that breathes.
 * Six scenes are composed from the same marks: a black hole, the gate, the
 * lighthouse, the dome, the model inside a hall, and dawn. A scene always
 * appears finished and then lives; scrolling carries the dust, like wind,
 * from one finished picture to the next.
 *
 * No library and no image files. Plain WebGL2: each stroke is one instanced
 * quad whose place, colour and motion are read from a texture. Strokes are laid
 * back to front, as a painter would, so there is no depth buffer.
 *
 * Page contract: <canvas id="living">, sections with data-scene="0..5". Without
 * WebGL2 the page keeps its CSS backdrop (body.no-gl). With reduced motion the
 * pictures stand still and change without wind. */
(function () {
  'use strict';
  var cv = document.getElementById('living');
  if (!cv) return;
  var gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  function off() { document.body.classList.add('no-gl'); }
  if (!gl) { off(); return; }

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = Math.min(innerWidth, screen.width || innerWidth) < 760;
  var N = phone ? 34048 : 76800, Q = N / 76800;
  function reach() { return !phone ? 3.5 : innerWidth > innerHeight ? 3.2 : 1.7; }
  var XR = reach();
  var TAU = Math.PI * 2, HALF = Math.PI / 2;

  /* ── Shaders ─────────────────────────────────────────────────────────── */
  var VS = `#version 300 es
  precision highp float; precision highp sampler2D;
  uniform sampler2D uA, uB;
  uniform float uT, uTime, uAspect, uSkip;
  uniform vec3 uCam, uPush; uniform vec2 uShift; uniform float uTall;
  out vec2 vUv; out vec4 vCol; out vec3 vKind; out float vSeed; out vec2 vPx;
  const float F = 2.414, TAU = 6.2831853;
  float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
  struct S { vec3 p; float a; vec3 c; float al; vec2 sz; vec3 k; };
  vec2 pr(vec3 p) { return (p.xy - uCam.xy) / max(uCam.z - p.z, 0.05); }
  S pose(sampler2D tx, int i, float seed) {
    ivec2 b = ivec2((i % 256) * 4, i / 256);
    vec4 q0 = texelFetch(tx, b, 0), q1 = texelFetch(tx, b + ivec2(1, 0), 0), q2 = texelFetch(tx, b + ivec2(2, 0), 0), q3 = texelFetch(tx, b + ivec2(3, 0), 0);
    S s; s.p = q0.xyz; s.a = q0.w; s.c = q1.rgb; s.al = q1.a; s.sz = q2.xy;
    int ty = int(q2.z + 0.5), kd = int(q2.w + 0.5);
    s.k = vec3(kd == 1 || kd == 2 ? 1. : 0., kd == 2 ? 1. : 0., kd == 3 ? 1. : 0.);
    vec3 p2 = s.p; bool tan2 = false;
    if (ty == 0) { s.a += 0.035 * sin(uTime * 0.7 + seed * TAU); }
    else if (ty == 1 || ty == 10) {                       /* the disk: orbit in a tilted plane */
      float R = q3.x, ph = q3.y + uTime * q3.z, fade = 1.;
      if (ty == 10) { float g = fract(uTime * 0.035 + seed); R = mix(q3.x, q0.w * 1.2, g); ph += g * 5.; fade = sin(3.14159 * g); }
      float st = sin(q3.w), ct = cos(q3.w), cr = 0.974, sr = -0.225;
      vec3 l = vec3(R * cos(ph), R * sin(ph) * st, R * sin(ph) * ct);
      vec3 m = vec3(R * cos(ph + 0.03), R * sin(ph + 0.03) * st, R * sin(ph + 0.03) * ct);
      l.xy = vec2(l.x * cr - l.y * sr, l.x * sr + l.y * cr); m.xy = vec2(m.x * cr - m.y * sr, m.x * sr + m.y * cr);
      s.p = q0.xyz + l; p2 = q0.xyz + m; tan2 = true;
      if (l.z < 0.) s.al *= smoothstep(1., 1.16, length(pr(s.p) - pr(q0.xyz)) * (uCam.z - q0.z) / q0.w);
      s.sz.x *= mix(0.5, 1., abs(sin(ph)));
      s.c *= 0.96 - 0.3 * cos(ph); s.al *= fade;
    }
    else if (ty == 2) { s.p.x += q3.x * sin(uTime * q3.y + q3.z); s.p.y += q3.w * sin(uTime * q3.y * 1.3 + q3.z); }
    else if (ty == 3) { s.al *= 0.5 + 0.5 * sin(uTime * q3.x + q3.y); }
    else if (ty == 4) {                                   /* a beam that turns about an upright axis */
      float th = q3.z + uTime * q3.w; vec3 d = vec3(cos(th), 0., sin(th));
      s.p = q0.xyz + d * q3.x + vec3(-d.z, 0., d.x) * (hash(seed * 91.) - .5) * q3.x * 0.13 + vec3(0., q3.y * q3.x, 0.);
      p2 = s.p + d * 0.05 + vec3(0., q3.y * 0.05, 0.); tan2 = true;
      s.sz.x *= 0.35 + 0.65 * abs(d.x); s.al *= 1. + 1.1 * max(d.z, 0.);
      s.al *= smoothstep(0.35, 1.1, uCam.z - s.p.z);
    }
    else if (ty == 5) { float w = 0.5 + 0.5 * sin(uTime * q3.x + q3.y); s.al *= 0.25 + 0.75 * w * w; s.p.x += 0.012 * sin(uTime * 0.8 + q3.y); }
    else if (ty == 6) {                                   /* a ring in the picture plane: light bent over the hole */
      float ph = q3.y + uTime * q3.z;
      s.p = q0.xyz + vec3(q3.x * cos(ph), q3.x * sin(ph) * q3.w, 0.); p2 = q0.xyz + vec3(q3.x * cos(ph + .03), q3.x * sin(ph + .03) * q3.w, 0.); tan2 = true;
      s.al *= mix(q0.w, 1., smoothstep(-0.35, 0.55, sin(ph))); s.c *= 1. - 0.3 * cos(ph);
    }
    else if (ty == 7) {                                   /* a strike: flies in, stops at the shield */
      float f = fract(uTime * q3.w + q0.w), h = f * 2.2 - seed * 0.3;
      s.al *= h > 0. && h < 1. ? smoothstep(0., .35, h) : 0.;
      s.p = mix(q0.xyz, q3.xyz, clamp(h, 0., 1.)); p2 = s.p + (q3.xyz - q0.xyz) * 0.02; tan2 = true;
    }
    else if (ty == 8) {                                   /* its impact */
      float f = fract(uTime * q3.y + q3.x) * 2.2 - 0.98, g = f > 0. ? exp(-f * 4.5) : 0.;
      s.al *= g; s.p += vec3(cos(q0.w), sin(q0.w), 0.4) * q3.z * (1. - exp(-f * 5.)) * step(0., f);
    }
    else if (ty == 9) {                                   /* the dome, turning */
      float ph = q3.z + uTime * q3.w, R = q3.x, h = q3.y, rr = sqrt(R * R + h * h);
      s.p = q0.xyz + vec3(R * cos(ph), h, R * sin(ph)); tan2 = true;
      if (q0.w < 0.5) p2 = q0.xyz + vec3(R * cos(ph + .04), h, R * sin(ph + .04));
      else { float h2 = min(h + 0.02, rr), R2 = sqrt(max(rr * rr - h2 * h2, 0.)); p2 = q0.xyz + vec3(R2 * cos(ph), h2, R2 * sin(ph)); }
      s.al *= mix(0.22, 1., smoothstep(-0.5, 0.6, sin(ph)));
    }
    if (tan2) { vec2 d = pr(p2) - pr(s.p); s.a = atan(d.y, d.x + 1e-6); }
    return s;
  }
  void main() {
    int i = gl_InstanceID * int(uSkip); float seed = hash(float(i) * 0.013 + 1.7);
    vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2. - 1.;
    S s = pose(uA, i, seed);
    if (uT > 0.001) {
      S e = pose(uB, i, seed);
      float t = clamp(uT * 1.7 - seed * 0.7, 0., 1.); t = t * t * (3. - 2. * t);
      float w = sin(3.14159 * t);
      vec3 m = mix(s.p, e.p, t);
      m += w * vec3(0.34 * sin(m.y * 3.1 + seed * 5. + uTime * .3), 0.26 * sin(m.x * 2.3 + seed * 6.), 0.55 * (hash(seed * 77.) - 0.25));
      float da = mod(e.a - s.a + 1.5707963, 3.1415927) - 1.5707963;
      s.p = m; s.a += da * t + w * 0.9 * (hash(seed * 31.) - .5); s.c = mix(s.c, e.c, t); s.al = mix(s.al, e.al, t); s.k = mix(s.k, e.k, t);
      s.sz = mix(s.sz, e.sz, t); float big = max(s.sz.x, s.sz.y); if (big > 0.6) s.al *= 1. - w;
    }
    float dz = uCam.z - s.p.z, cs = cos(s.a), sn = sin(s.a);
    vec2 o = c * s.sz * 0.5; if (uSkip > 1.5 && s.sz.x > s.sz.y * 1.5) o.y *= 1.7; o = vec2(o.x * cs - o.y * sn, o.x * sn + o.y * cs);
    vec2 n = (s.p.xy - uCam.xy + o) * F / max(dz, 0.05);
    /* the dust gives way to the pointer and curls around it */
    vec2 at = vec2(n.x / uAspect + uShift.x, n.y + uShift.y), dm = (at - uPush.xy) * vec2(uAspect, 1.); float pw = uPush.z * exp(-dot(dm, dm) * 13.);
    n += (normalize(dm + 1e-4) * (.08 + .16 * seed) + vec2(-dm.y, dm.x) * 1.1) * pw;
    vPx = c * s.sz * 0.25 * F / max(dz, 0.05) * uTall;
    vUv = c; vCol = vec4(s.c, s.al); vKind = s.k; vSeed = seed;
    gl_Position = dz < 0.3 || s.al < 0.004 ? vec4(3., 3., 0., 1.) : vec4(n.x / uAspect + uShift.x, n.y + uShift.y, 0., 1.);
  }`;
  var FS = `#version 300 es
  precision highp float;
  uniform float uGrain, uTime, uGain;
  in vec2 vUv; in vec4 vCol; in vec3 vKind; in float vSeed; in vec2 vPx; out vec4 o;
  const vec3 NIGHT = vec3(.016, .012, .141);
  vec3 h3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
  void main() {
    float r = length(vUv); vec2 e = abs(vUv);
    float body = (1. - smoothstep(.74, 1., e.x)) * (1. - smoothstep(.66, 1., e.y));
    float shape = body * (1. - vKind.y - vKind.z) + pow(max(1. - r, 0.), 2.2) * vKind.y + (1. - smoothstep(.975, .995, r)) * vKind.z;
    if (shape < .004) discard;
    /* tone becomes the number of grains, as in a stipple engraving */
    float lum = min(1., dot(vCol.rgb, vec3(.34, .5, .16)) * uGain), warm = clamp((vCol.r - vCol.b) * 1.5 - .12, 0., 1.);
    float many = pow(lum, 1.5) * 1.6 * shape * mix(1., vCol.a * .95, vKind.x);
    float tn = vSeed * 6.3, cs = cos(tn), sn = sin(tn); vec2 g = vec2(vPx.x * cs - vPx.y * sn, vPx.x * sn + vPx.y * cs) / uGrain + vSeed * vec2(917., 431.), c = floor(g); vec3 h = h3(c);
    float rad = mix(.2, .5, h.z * h.z + lum * .25);
    float dt = step(h.x, many) * (1. - smoothstep(rad - .2, rad + .08, length(fract(g) - .5 - (h.yz - .5) * .5)));
    dt *= .72 + .28 * sin(uTime * (.6 + h.y * 2.2) + h.z * 40.);
    vec3 ink = mix(vec3(.45, .5, .94), vec3(.95, .95, 1.), smoothstep(.1, .52, lum));
    ink = mix(ink, vec3(.98, .7, .6), warm * .72 * (1. - smoothstep(.72, .98, lum) * .75));
    float ground = shape * vCol.a * (1. - vKind.x);
    vec3 base = mix(NIGHT, ink, .02 + .2 * smoothstep(.5, .8, lum) + .6 * smoothstep(.8, .97, lum));
    o = vec4(ink * dt + base * ground * (1. - dt) + ink * vKind.y * shape * vCol.a * .16, max(ground, dt * (1. - vKind.x * .6)));
  }`;
  var BV = `#version 300 es
  out vec2 v; void main() { v = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;
  var BF = `#version 300 es
  precision mediump float; uniform vec3 uG[4]; in vec2 v; out vec4 o;
  void main() { float y = 1. - v.y; vec3 c = y < .34 ? mix(uG[0], uG[1], y / .34) : y < .67 ? mix(uG[1], uG[2], (y - .34) / .33) : mix(uG[2], uG[3], (y - .67) / .33); o = vec4(mix(vec3(.016, .012, .141), c, .12), 1.); }`;
  function prog(v, f) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (q) {
      var s = gl.createShader(q[0]); gl.shaderSource(s, q[1]); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && window.console) console.error('living: ' + gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  var P = prog(VS, FS), G = prog(BV, BF);
  if (!P || !G) { off(); return; }
  var U = {};
  ['uA', 'uB', 'uT', 'uTime', 'uAspect', 'uSkip', 'uCam', 'uPush', 'uGain', 'uTall', 'uGrain', 'uShift'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); });
  var uG = gl.getUniformLocation(G, 'uG');
  gl.bindVertexArray(gl.createVertexArray());

  /* ── One seeded hand ─────────────────────────────────────────────────── */
  var sd = 7;
  function R() { sd = sd + 0x6D2B79F5 | 0; var t = Math.imul(sd ^ sd >>> 15, 1 | sd); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function rr(a, b) { return a + (b - a) * R(); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { t = cl(t, 0, 1); return t * t * (3 - 2 * t); }
  function C(h) { return typeof h === 'string' ? [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)] : h; }
  function mix(a, b, t) { a = C(a); b = C(b); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function vary(c, k) { c = C(c); var d = (R() - .5) * k; return [c[0] + d + (R() - .5) * k * .7, c[1] + d + (R() - .5) * k * .7, c[2] + d + (R() - .5) * k * .7]; }
  function ramp(st, t) { t = cl(t, 0, 1); for (var i = 1; i < st.length; i++) if (t <= st[i][0]) return mix(st[i - 1][1], st[i][1], ease((t - st[i - 1][0]) / ((st[i][0] - st[i - 1][0]) || 1))); return C(st[st.length - 1][1]); }
  var tab = []; for (var ti = 0; ti < 256; ti++) tab.push(R());
  function n1(x) { var k = Math.floor(x), f = x - k; return lerp(tab[k & 255], tab[(k + 1) & 255], ease(f)); }
  function fbm(x) { return n1(x) * .55 + n1(x * 2.13 + 19.1) * .28 + n1(x * 4.37 + 47.7) * .17; }

  /* ── The painter ─────────────────────────────────────────────────────── */
  var D, I;
  var STILL = 0, DISK = 1, DRIFT = 2, TWINKLE = 3, BEAM = 4, WATER = 5, RING = 6, STRIKE = 7, IMPACT = 8, DOME = 9, INFALL = 10;
  var LIGHT = 1, GLOW = 2, SOLID = 3;
  function dab(x, y, z, a, len, w, c, al, kind, type, a0, a1, a2, a3) {
    if (I >= N) return;
    var o = I++ * 16; c = C(c);
    D[o] = x; D[o + 1] = y; D[o + 2] = z; D[o + 3] = a;
    D[o + 4] = cl(c[0], 0, 255) / 255; D[o + 5] = cl(c[1], 0, 255) / 255; D[o + 6] = cl(c[2], 0, 255) / 255; D[o + 7] = al;
    D[o + 8] = len; D[o + 9] = w; D[o + 10] = type || 0; D[o + 11] = kind || 0;
    D[o + 12] = a0 || 0; D[o + 13] = a1 || 0; D[o + 14] = a2 || 0; D[o + 15] = a3 || 0;
  }
  function times(n, f) { n = Math.round(n * Q); for (var k = 0; k < n; k++) f(k, n); }
  function glow(x, y, z, r, c, al, sp) { dab(x, y, z, 0, r * 2, r * 2, c, al, GLOW, sp ? TWINKLE : STILL, sp || 0, 1); }
  /* Sky: level strokes, bent around a centre of gravity when there is one. */
  function sky(st, n, y0, y1, o) {
    o = o || {}; var z = -1.5, s = 1.62;
    times(n, function (k, m) {
      var x = rr(-XR, XR) * 1.35, y = lerp(y1, y0, (k + R()) / m), t = (y1 - y) / (y1 - y0), a = rr(-.09, .09), c = ramp(st, t + rr(-.05, .05)), len = rr(.12, .42), w = rr(.018, .046);
      if (o.g) {
        var dx = x - o.g[0] * s, dy = y - o.g[1] * s, d = Math.hypot(dx, dy) / s, pull = Math.exp(-Math.max(0, d - o.g[2]) * 2.1), tn = Math.atan2(dy, dx) + HALF;
        if (Math.cos(tn) < 0) tn += Math.PI;
        a += Math.atan2(Math.sin(tn), Math.cos(tn)) * pull; c = mix(c, o.warm, pull * .42); len *= 1 - pull * .35;
      }
      dab(x, y, z, a, len, w, vary(c, 17), rr(.5, .95));
    });
  }
  function stars(n, y0, y1) { times(n, function () { var s = rr(.004, .015); dab(rr(-XR, XR) * 1.3, y0 + (y1 - y0) * Math.pow(R(), .7), -1.4, 0, s * 1.7, s * 1.7, vary('#fff3dc', 30), rr(.4, 1), GLOW, TWINKLE, rr(.4, 1.8), rr(0, 6)); times(1, function () {}); }); }
  function bands(y, sp, n, c, al, z) { times(n, function () { dab(rr(-XR, XR) * 1.2, y + rr(-1, 1) * sp, z == null ? -1.2 : z, rr(-.03, .03), rr(.25, .9), rr(.01, .03), vary(c, 18), rr(.25, 1) * al, 0, DRIFT, rr(.05, .16), rr(.04, .1), rr(0, 6), 0); }); }
  function cloud(cx, cy, z, w, h, pal, n) {
    var ps = [], k; for (k = 0; k < 34; k++) { var up = Math.pow(R(), 1.5), sx = R() + R() - 1; ps.push([cx + sx * .62 * w * (1 - up * .55), cy + up * h * (1 - Math.abs(sx) * .5), lerp(w * .13, w * .06, up) * rr(.6, 1.35) * (1 - Math.abs(sx) * .35)]); }
    ps.sort(function (a, b) { return b[1] - a[1]; });
    ps.forEach(function (q) { times(n / 34, function () {
      var a = R() * TAU, d = Math.sqrt(R()), nx = Math.cos(a), ny = Math.sin(a), t = cl(.5 + .5 * (nx * pal[3] + ny * pal[4]) * d * 1.2 + rr(-.12, .12), 0, 1);
      dab(q[0] + nx * d * q[2], q[1] + ny * d * q[2] * .84, z, a + HALF + rr(-.5, .5), q[2] * rr(.4, .95), rr(.014, .034), vary(t > .8 ? mix(pal[0], pal[2], (t - .8) * 5) : mix(pal[1], pal[0], t / .8), 14), rr(.6, .95), 0, DRIFT, .07, .06, cx, .008);
    }); });
  }
  /* Hills: solid strokes under a crest that catches the light. */
  function ridge(y0, amp, fq, off, z, n, dark, lite, rimc, o) {
    o = o || {}; var X = XR * (1 - z * .3) + .2, lo = o.lo == null ? -1.55 : o.lo;
    function crest(x) { return y0 + amp * (o.shape ? o.shape(x) : fbm((x + 8) * fq + off)); }
    times(n, function (k, m) {
      var x = rr(-X, X), t = k < m * .55 ? R() : Math.pow(R(), 2.2), c = crest(x), w = lerp(.085, .032, k / m), y = lerp(c - w * .55, Math.min(lo, c - .2), t), sl = (crest(x + .04) - crest(x - .04)) / .08;
      dab(x, y, z, Math.atan(sl) * (1 - t) + rr(-.2, .2), rr(.1, .3), w, vary(mix(lite, dark, cl(t * 2.6 + rr(-.25, .25), 0, 1)), 11), 1);
    });
    if (rimc) times(n * .13, function () { var x = rr(-X, X), sl = (crest(x + .03) - crest(x - .03)) / .06; dab(x, crest(x) - rr(0, .014), z, Math.atan(sl) + rr(-.1, .1), rr(.03, .1), rr(.006, .014), vary(rimc, 16), rr(.35, .9)); });
    return crest;
  }
  /* A level plane of ground or water running toward the viewer. */
  function plane(y, z0, z1, n, col, wd) { times(n, function (k, m) { var z = lerp(z0, z1, Math.pow((k + R()) / m, 1.15)), x = rr(-1, 1) * XR * (1.25 - z * .32), s = 1 - z * .1; dab(x, y + rr(-.004, .004), z, rr(-.025, .025), rr(.12, .42) * s, rr(.012, .03) * (wd || 1), vary(col((z - z0) / (z1 - z0), x), 13), rr(.7, 1)); }); }
  function inside(p, x, y) { var c = false, i, j; for (i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  function poly(p, z, n, col, len, w, ang) {
    var x0 = 9, x1 = -9, y0 = 9, y1 = -9; p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    times(n, function () { for (var g = 0; g < 14; g++) { var x = rr(x0, x1), y = rr(y0, y1); if (inside(p, x, y)) { dab(x, y, z, ang + rr(-.1, .1), len * rr(.6, 1.3), w * rr(.7, 1.3), vary(typeof col === 'function' ? col((x - x0) / (x1 - x0), (y - y0) / (y1 - y0)) : col, 10), 1); return; } } });
  }
  function box(x0, y0, x1, y1, z, n, dark, lite) {
    var w = x1 - x0, h = y1 - y0; times(n, function () { var u = R(), v = R(), sw = Math.min(w * .3, .03), sl = Math.min(h * .4, .16); dab(lerp(x0 + sw / 2, x1 - sw / 2, u), lerp(y0 + sl / 2, y1 - sl / 2, v), z, HALF + rr(-.03, .03), sl * rr(.8, 1.2), sw * rr(.9, 1.3), vary(mix(lite, dark, cl(u * 1.3 + rr(-.2, .2), 0, 1)), 9), 1); });
  }
  function edge(x0, y0, x1, y1, z, n, c, w, al) { var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); times(n, function () { var t = R(); dab(lerp(x0, x1, t), lerp(y0, y1, t), z, a + rr(-.04, .04), Math.min(L, rr(.03, .09)), w * rr(.6, 1.3), vary(c, 16), rr(.45, 1) * (al || 1)); }); }
  function city(x0, x1, base, h0, h1, z, dark, win, lit, dens, hf) {
    var x = x0; while (x < x1) {
      var w = rr(.05, .13), h = rr(h0, h1) * (hf ? hf((x + w / 2)) : 1), k, cN = Math.max(2, Math.round(w / .026)), rN = Math.max(2, Math.round(h / .034));
      box(x, base - .02, x + w, base + h, z, dens * (w * h) / .02, dark, mix(dark, '#8fa0d8', .13));
      for (k = 0; k < cN * rN; k++) if (R() < lit) dab(x + ((k % cN) + .5) * w / cN, base + ((k / cN | 0) + .7) * h / rN, z + .002, 0, rr(.009, .014), rr(.009, .015), vary(win, 30), rr(.7, 1), 0, R() < .12 ? TWINKLE : STILL, rr(.2, .6), rr(0, 6));
      x += w + rr(-.006, .016);
    }
  }
  function person(x, y, z, k, rimc, fill) {
    fill = fill || '#04040b';
    var b = [[-7, 0], [-9, -30], [-7, -52], [-3, -58], [3, -58], [7, -52], [9, -30], [7, 0], [2, 0], [0, -24], [-2, 0]].map(function (q) { return [x + q[0] * k, y - q[1] * k]; });
    poly(b, z, 210, fill, 11 * k, 4.4 * k, HALF);
    dab(x, y + 66 * k, z, 0, 14 * k, 14 * k, fill, 1, SOLID);
    if (rimc) { edge(b[5][0], b[5][1], b[6][0], b[6][1], z, 22, rimc, 1.6 * k, .9); edge(b[6][0], b[6][1], b[7][0], b[7][1], z, 22, rimc, 1.5 * k, .8); edge(b[2][0], b[2][1], b[1][0], b[1][1], z, 14, rimc, 1.2 * k, .5); }
  }
  /* The singularity: a black disc, its turning disk, and the light bent over it. */
  function hole(x, y, z, r, n, tilt, reach) {
    glow(x, y, z - .02, r * 6.5, '#d9785c', .2); glow(x, y, z - .02, r * 2.6, '#ffcf9e', .3);
    /* light bent up and over from behind */
    times(n * .27, function () { var f = Math.pow(R(), 1.7), q = r * (1.05 + f * .95); dab(x, y, z, .3, r * rr(.22, .6), rr(.007, .018) * (r / .3), vary(mix('#ffe9c4', '#c95f4e', f * 1.15), 20), rr(.1, .42) * (1 - f * .8), R() < .5 ? LIGHT : 0, RING, q, R() * TAU, .34 * Math.pow(r / q, 1.2), 1); });
    dab(x, y, z, 0, r * 2, r * 2, '#030309', 1, SOLID);
    times(n * .03, function () { var a = R() * TAU, d = Math.sqrt(R()) * r * .8; dab(x + Math.cos(a) * d, y + Math.sin(a) * d, z, a + HALF, r * rr(.1, .35), .02 * (r / .3), vary([9, 9, 24], 8), rr(.2, .55)); });
    times(n * .08, function () { dab(x, y, z, .8, r * rr(.12, .34), rr(.005, .011) * (r / .3), vary('#fff6e2', 10), rr(.35, .8), LIGHT, RING, r * rr(1, 1.022), R() * TAU, .5, 1); });
    /* the disk itself, white hot inside, ember outside */
    times(n * .56, function () {
      var f = Math.pow(R(), 1.35), q = r * (1.32 + f * reach), c = f < .22 ? mix('#fff0d2', '#ffbf7a', f / .22) : f < .55 ? mix('#ffbf7a', '#d95f48', (f - .22) / .33) : mix('#d95f48', '#4f2a70', (f - .55) / .45), li = R() < .2;
      dab(x, y, z, r, r * rr(.22, .75) * (1 + f * .8), rr(.007, .02) * (r / .3) * (1 + f * .7), vary(mix(c, '#1a0f33', li ? 0 : R() * .55), 24), li ? rr(.12, .42) * (1 - f * .6) : rr(.45, .95) * (1 - f * .5), li ? LIGHT : 0, DISK, q, R() * TAU, .42 * Math.pow(r * 1.32 / q, 1.4), tilt);
    });
    times(n * .06, function () { dab(x, y, z, r, rr(.03, .1) * (r / .3), rr(.004, .01) * (r / .3), vary('#ffcf9c', 30), rr(.5, 1), LIGHT, INFALL, r * (reach + rr(1, 3)), R() * TAU, .12, tilt + rr(-.12, .12)); });
  }

  /* ── The six pictures ────────────────────────────────────────────────── */
  var SCENES = [
    /* 0. The singularity, over still water. One person looks at it. */
    { bg: ['#040616', '#0f1240', '#4c2f6c', '#0a0a22'], at: [.44, .05], ph: [0, .34], cam: [0, .02, 2.5], push: [0, .05, -.34], paint: function () {
      sky([[0, '#040616'], [.3, '#0c1038'], [.58, '#2c2262'], [.78, '#7d4a7c'], [.92, '#d98873'], [1, '#f6c795']], 23000, -.62, 1.85, { g: [0, .2, .3], warm: '#f0a27e' });
      stars(420, .1, 1.8);
      bands(-.5, .16, 700, '#f0a98c', .5);
      hole(0, .24, -.35, .3, 25000, -.17, 3.1);
      ridge(-.6, .34, .9, 3.1, -.95, 3600, '#17123a', '#513a80', '#f7b48c', { lo: -.72 });
      ridge(-.66, .26, 1.2, 11.4, -.6, 3000, '#0c0a26', '#2f2560', '#c98494', { lo: -.72 });
      plane(-.62, -.6, 1.3, 9000, function (t, x) { var w = Math.exp(-x * x * (2.6 - t)) * (1 - t * .55); return mix(mix('#2b2158', '#070818', cl(t * 1.5, 0, 1)), '#e08a68', w * .62); });
      times(2600, function () { var t = Math.pow(R(), .8), z = lerp(-.6, 1.2, t); dab(rr(-1, 1) * (.14 + t * .34), -.615, z, rr(-.03, .03), rr(.05, .2), rr(.006, .015), vary('#ffcf9a', 22), rr(.12, .5) * (1 - t * .6), LIGHT, WATER, rr(.6, 2.2), rr(0, 6)); });
      var g = ridge(-1.02, .52, 1, 0, .62, 4200, '#030309', '#14112e', '#d98e72', { shape: function (x) { return ease((-.14 - x) / .34) * (.74 + .16 * fbm(x * 3 + 9)) + .1 * fbm(x * 2 + 3); }, lo: -1.9 });
      person(-.52, g(-.52) - .008, .63, .0021, '#ffffff', '#d9d6f0');
    } },
    /* 1. The gate: a wall, and the way in that was opened for us. */
    { bg: ['#03040f', '#0a0f2c', '#141a40', '#07070f'], at: [.4, 0], ph: [0, .3], cam: [0, .02, 2.55], push: [.02, .02, -.5], paint: function () {
      sky([[0, '#040616'], [.6, '#101a48'], [1, '#2f4c84']], 9000, .55, 1.9);
      stars(300, .8, 1.85);
      var kx = 0, ky = .17, r = .17, z = -.35;
      function lit(x, y) { return Math.exp(-Math.hypot(x - kx, (y - ky + .16) * .8) * 1.75); }
      times(7000, function () { var x = rr(-XR, XR) * 1.2, y = rr(-.75, .84); dab(x, y, z, rr(-.03, .03), rr(.12, .3), rr(.03, .06), vary(mix('#070919', '#4a2c2e', lit(x, y)), 8), 1); });
      for (var row = 0; row < 21; row++) (function (y, odd) { var x = -XR * 1.2 - odd * .1; while (x < XR * 1.2) { var w = rr(.15, .24), l = lit(x + w / 2, y), sh = mix(mix('#1a2350', '#0c1230', R()), '#ffb27a', cl(l * 1.05 - .05, 0, .85)); for (var k = 0; k < (phone ? 3 : 5); k++) dab(x + w / 2 + rr(-.012, .012), y + rr(-.018, .018), z + .001, rr(-.03, .03), w * rr(.7, .98), rr(.018, .034), vary(sh, 15), rr(.55, 1)); x += w + .012; } })(-.66 + row * .073, row % 2);
      for (var m = -30; m < 30; m++) if (Math.abs(m * .15) < XR * 1.2) { box(m * .15, .8, m * .15 + .085, .9, z, 34, '#0c1230', '#2b3a74'); edge(m * .15, .9, m * .15 + .085, .9, z, 5, '#9db4ec', .008); }
      glow(kx, ky - .16, z, 1.5, '#ff9a52', .42); glow(kx, ky - .1, z, .62, '#ffe2ab', .5);
      var kh = [], a; for (a = -62; a <= 242; a += 8) kh.push([kx + Math.cos(a / 57.3) * r * .9, ky + Math.sin(a / 57.3) * r * .84]); kh.push([kx - r * 1.02, -.62], [kx + r * 1.02, -.62]);
      dab(kx, ky, z + .008, 0, r * 2.02, r * 2.02, '#fff3d6', 1, SOLID);
      poly(kh, z + .01, 5200, function (u, v) { return mix('#fff8e6', '#ffcf86', Math.abs(u - .5) * 1.7); }, .07, .017, HALF);
      times(2600, function () { var t = Math.pow(R(), .7), an = rr(0, TAU), s = .12 + t * 1.5; dab(kx + Math.cos(an) * s, ky - .16 + Math.sin(an) * s * .8, lerp(z, .7, t), an, rr(.12, .5), rr(.006, .02), vary('#ffd9a0', 20), rr(.03, .12) * (1 - t * .7), LIGHT, TWINKLE, rr(.2, .7), rr(0, 6)); });
      plane(-.63, -.35, 1.35, 11000, function (t, x) { var w = Math.exp(-Math.pow(x / (.16 + t * .75), 2)) * (1 - t * .5); return mix(mix('#10142e', '#040409', cl(t * 1.3, 0, 1)), '#f0a765', w * .85); }, 1.25);
      times(3000, function () { var t = Math.pow(R(), .8); dab(rr(-1, 1) * (.13 + t * .6), -.625, lerp(-.34, 1.2, t), rr(-.02, .02), rr(.08, .28), rr(.006, .018), vary('#ffd296', 18), rr(.06, .3) * (1 - t * .6), LIGHT, WATER, rr(.3, 1), rr(0, 6)); });
      times(700, function () { var t = R(); dab(-.02 + t * -.1 + rr(-.035, .035) * (1 + t), -.622, lerp(.36, 1.2, t), HALF, rr(.05, .12), rr(.02, .04), '#050409', .75 * (1 - t * .5)); });
      person(-.03, -.63, .34, .0026, '#ffd9a4');
    } },
    /* 2. AutoSecOps: the lighthouse that watches a sleeping city. */
    { bg: ['#020a14', '#07222f', '#1f5a58', '#03101a'], at: [.42, 0], ph: [0, .3], cam: [0, .06, 2.55], push: [.1, .06, -.22], gain: 1.15, paint: function () {
      sky([[0, '#020912'], [.38, '#06202e'], [.66, '#12444c'], [.86, '#3f8a7c'], [1, '#a9dcb8']], 21000, -.62, 1.85);
      stars(420, .1, 1.8);
      var pal = ['#3f857d', '#0b2a33', '#c8eed4', .75, -.35];
      cloud(-1.7, .38, -1.1, 1.1, .34, pal, 3400); cloud(1.35, .78, -1.2, .8, .22, pal, 2100); cloud(-.62, .86, -1.25, .6, .16, pal, 1500);
      city(-XR * 1.15, -.42, -.5, .05, .34, -.8, '#04121a', '#ffd58c', .26, 190); city(.5, XR * 1.15, -.5, .03, .15, -.95, '#061820', '#ffd58c', .2, 120);
      plane(-.5, -.8, 1.4, 11000, function (t, x) { return mix(mix('#5fae98', '#0c3a42', cl(t * 2.6, 0, 1)), '#020c13', cl(t * 1.35 - .2, 0, 1)); });
      times(2600, function () { var t = Math.pow(R(), .8); dab(rr(-1, 1) * XR, -.495, lerp(-.75, 1.2, t), rr(-.02, .02), rr(.05, .22), rr(.005, .013), vary('#d9ffe9', 20), rr(.12, .5) * (1 - t * .7), LIGHT, WATER, rr(.5, 1.8), rr(0, 6)); });
      var g = ridge(-1.02, .66, 1, 0, .02, 6200, '#020709', '#12353b', '#9adcbe', { shape: function (x) { return ease((x + .5) / .5) * (1 - .55 * ease((x - .5) / 1.3)) * (.86 + .1 * fbm(x * 4 + 5)); }, lo: -1.7 });
      var b = g(0) - .03, top = b + 1.02, z = .05, w0 = .105, w1 = .064;
      function X(t, s) { return s * lerp(w0, w1, t); }
      poly([[-w0, b], [-w1, top], [w1, top], [w0, b]], z, 1900, function (u) { return mix('#f4f0e0', '#33505a', cl(u * 1.5 - .25, 0, 1)); }, .055, .016, HALF);
      [[.16, .32], [.5, .66]].forEach(function (q) { poly([[X(q[0], -1), lerp(b, top, q[0])], [X(q[1], -1), lerp(b, top, q[1])], [X(q[1], 1), lerp(b, top, q[1])], [X(q[0], 1), lerp(b, top, q[0])]], z, 720, function (u) { return mix('#e2604e', '#5b1c22', cl(u * 1.5 - .25, 0, 1)); }, .05, .016, HALF); });
      times(9, function (k) { dab(0, lerp(b, top, .4), z, HALF, .05, .022, '#ffd98a', 1); dab(0, lerp(b, top, .8), z, HALF, .04, .018, '#ffd98a', 1); });
      box(-.098, top, .098, top + .022, z, 90, '#071519', '#1c3b42');
      var lamp = top + .075;
      poly([[-.05, top + .02], [-.05, top + .13], [.05, top + .13], [.05, top + .02]], z, 330, '#fff3c4', .05, .015, HALF);
      poly([[-.075, top + .13], [0, top + .205], [.075, top + .13]], z, 200, '#0a1c21', .04, .014, 0);
      [0, Math.PI].forEach(function (o) { times(4600, function () { var d = Math.pow(R(), .62) * 3.6; dab(0, lamp, z, 0, rr(.14, .5), rr(.008, .03) * (.5 + d * .55), vary('#ffeeb8', 16), rr(.012, .1) * (1 - d / 4) * (d < .5 ? 1.5 : 1), LIGHT, BEAM, d + .04, (R() + R() - 1) * .085, o + .5, .24); }); });
      glow(0, lamp, z, .8, '#ffe9a8', .34, 0); glow(0, lamp, z, .24, '#fff6da', .8, 0);
    } },
    /* 3. AIDR: a city under glass. What comes for it stops at the shield. */
    { bg: ['#060417', '#170f42', '#53347e', '#070516'], at: [.4, .02], ph: [0, .32], cam: [0, .1, 2.55], push: [-.08, .08, -.3], paint: function () {
      sky([[0, '#060417'], [.36, '#170f42'], [.64, '#3d2972'], [.84, '#93589f'], [1, '#f2adc3']], 21000, -.62, 1.85);
      stars(420, .1, 1.8);
      var pal = ['#8a62b8', '#23154e', '#f7c6d9', -.7, .4]; cloud(1.75, .5, -1.1, .9, .3, pal, 2600); cloud(-1.9, .62, -1.15, .8, .24, pal, 2100);
      ridge(-.52, .22, .8, 4.2, -.9, 3400, '#170d36', '#533384', '#f2adc3');
      plane(-.5, -.75, 1.4, 9000, function (t, x) { var w = Math.exp(-x * x * 1.1) * Math.exp(-t * 2.2); return mix(mix('#2f1f5c', '#05040f', cl(t * 1.7, 0, 1)), '#7fe0bd', w * .34); }, 1.2);
      var cy = -.5, r = .86;
      function hf(x) { var q = 1 - Math.pow(x / .74, 2); return .4 + .75 * Math.max(0, q); }
      glow(0, cy + .25, -.3, 1.25, '#8ff2c4', .2);
      city(-.62, .62, cy, .16, .42, -.22, '#0c0826', '#ffdca6', .42, 210, hf); city(-.7, .7, cy, .06, .22, .1, '#080519', '#ffdca6', .5, 230, hf);
      times(1300, function () { var a = R() * TAU, q = r * rr(.98, 1.05); dab(Math.cos(a) * q, cy + .004, Math.sin(a) * q * .8, 0, rr(.05, .16), rr(.006, .014), vary('#7fe8bf', 16), rr(.1, .45), LIGHT, WATER, rr(.4, 1.2), a * 3); });
      /* glass: latitudes, meridians, and a rim that faces us */
      [.12, .3, .48, .64, .78, .9].forEach(function (f) { var q = r * Math.sqrt(1 - f * f); times(1000 * Math.sqrt(1 - f * f), function () { dab(0, cy, 0, 0, rr(.05, .15), rr(.004, .01), vary(mix('#6fe0b0', '#a48cf0', R()), 18), rr(.04, .19), LIGHT, DOME, q, r * f, R() * TAU, .07); }); });
      for (var k = 0; k < 16; k++) times(290, function () { var f = Math.sin(R() * HALF); dab(0, cy, 0, 1, rr(.05, .13), rr(.004, .009), vary('#7fe6ba', 18), rr(.04, .19), LIGHT, DOME, r * Math.sqrt(1 - f * f), r * f, k / 16 * TAU, .07); });
      times(3000, function () { var a = R() * Math.PI, q = r * rr(.99, 1.018); dab(Math.cos(a) * q, cy + Math.sin(a) * q, 0, a + HALF, rr(.05, .16), rr(.006, .017), vary(mix('#8ff2c4', '#c9b6ff', R()), 16), rr(.06, .3), LIGHT); });
      [[2.35, 2.1, 0], [.72, 1.9, .22], [1.45, 1.6, .47], [2.8, 2.3, .63], [.32, 2.2, .83]].forEach(function (s, j) {
        var ex = Math.cos(s[0]) * r, ey = cy + Math.sin(s[0]) * r, sx = Math.cos(s[0] - .12) * (r + s[1]), sy = cy + Math.sin(s[0] - .12) * (r + s[1]) + .5, sp = .115;
        times(420, function () { dab(sx + rr(-.05, .05), sy + rr(-.05, .05), rr(-.05, .05), s[2], rr(.08, .28), rr(.007, .02), vary(R() < .2 ? '#ffb090' : '#ff4a3a', 24), rr(.12, .5), LIGHT, STRIKE, ex, ey, 0, sp); });
        times(170, function () { var a = R() * TAU; dab(ex, ey, 0, a, rr(.03, .13), rr(.005, .013), vary(R() < .5 ? '#ff9478' : '#9fffd6', 24), rr(.3, .9), LIGHT, IMPACT, s[2], sp, rr(.03, .34), 0); });
        for (var g2 = 0; g2 < 2; g2++) dab(ex, ey, 0, 0, .7 - g2 * .4, .7 - g2 * .4, g2 ? '#ffffff' : '#ff7a5e', .75, GLOW, IMPACT, s[2], sp, 0, 0);
      });
    } },
    /* 4. The model: the singularity, inside your own walls. */
    { bg: ['#03040f', '#0a0e2c', '#1a1a48', '#050510'], at: [.41, .02], ph: [0, .44], cam: [0, .06, 2.6], push: [0, .05, -.62], gain: 1.75, paint: function () {
      sky([[0, '#040616'], [.45, '#0e1440'], [.8, '#2c2f6e'], [1, '#6a5a94']], 17000, -.6, 1.85);
      stars(480, .1, 1.8);
      ridge(-.5, .24, .8, 6.6, -1, 2600, '#0a0c26', '#232a5c', '#8e8fc8');
      plane(-.52, -.7, 1.4, 7500, function (t, x) { var w = Math.exp(-Math.pow(x / (.3 + t * .7), 2)) * (1 - t * .7); return mix(mix('#151a40', '#040409', cl(t * 1.5, 0, 1)), '#f3a67e', w * .62); }, 1.2);
      var W = .86, f = -.4, ct = .34, z = -.12;
      box(-W, f, W, ct, -.62, 3000, '#0a0716', '#1b1030');
      times(1200, function () { var x = rr(-W, W), y = rr(f, ct), d = Math.hypot(x, y + .01); dab(x, y, -.6, Math.atan2(y, x) + HALF, rr(.06, .16), rr(.014, .03), vary(mix('#c4694e', '#25123a', cl(d * 1.5, 0, 1)), 16), rr(.3, .8)); });
      glow(0, -.02, -.5, .95, '#f08a5a', .5);
      hole(0, -.02, -.42, .17, 17000, -.2, 2.3);
      /* the hall in front of it */
      [0, 1, 2, 3].forEach(function (s) { var hw = 1.14 - s * .06, y = -.55 + s * .038; box(-hw, y - .02, hw, y + .036, z + .12 - s * .03, 420, '#080a1e', '#262c5a'); edge(-hw, y + .036, hw, y + .036, z + .125 - s * .03, 200, '#f0a880', .008, .75); });
      for (var c = 0; c < 6; c++) { var x = [-.8, -.57, -.34, .34, .57, .8][c], cw = .043; box(x - cw, f, x + cw, ct, z, 370, '#070919', '#2a3164'); var sd2 = x < 0 ? cw : -cw; edge(x + sd2, f, x + sd2, ct, z + .01, 62, '#ffc596', .012, 1); box(x - cw * 1.4, ct - .03, x + cw * 1.4, ct + .01, z, 60, '#0b0e26', '#333b74'); box(x - cw * 1.35, f - .01, x + cw * 1.35, f + .03, z, 60, '#0b0e26', '#333b74'); }
      box(-.95, ct, .95, ct + .1, z + .01, 900, '#0a0d24', '#2f376e'); edge(-.95, ct + .003, .95, ct + .003, z + .015, 170, '#f7b48c', .008, .7); edge(-.95, ct + .1, .95, ct + .1, z + .015, 150, '#aab6ee', .007, .7);
      var ped = [[-1, ct + .1], [0, ct + .42], [1, ct + .1]]; poly(ped, z + .01, 1500, function (u) { return mix('#333c78', '#0c1029', cl(u * 1.2, 0, 1)); }, .12, .026, 0);
      edge(-1, ct + .1, 0, ct + .42, z + .02, 210, '#c3cdf8', .012); edge(0, ct + .42, 1, ct + .1, z + .02, 150, '#7f8cc8', .01);
      times(1900, function () { var t = Math.pow(R(), .8), a = rr(-.62, .62); dab(Math.sin(a) * (.2 + t * 1.6), -.515, lerp(.05, 1.3, t), rr(-.02, .02), rr(.06, .22), rr(.006, .017), vary('#ffc08a', 20), rr(.06, .34) * (1 - t * .6), LIGHT, WATER, rr(.3, 1.1), rr(0, 6)); });
      person(.24, -.52, .42, .0016, '#ffffff', '#c9c6e8');
    } },
    /* 5. Dawn: the three of us, and a city that slept through it. */
    { bg: ['#0d1238', '#3f3a80', '#d98a7a', '#0a0818'], at: [.3, -.04], ph: [0, .22], cam: [0, .06, 2.55], push: [0, .1, -.2], paint: function () {
      sky([[0, '#0a1034'], [.3, '#2b2c70'], [.56, '#7a568f'], [.76, '#e08d7a'], [.9, '#fac08c'], [1, '#ffe9bd']], 23000, -.6, 1.85, { g: [.1, -.2, .12], warm: '#ffd9a0' });
      stars(160, .9, 1.85);
      glow(.1, -.2, -1.1, 2.3, '#ff9e62', .42); glow(.1, -.2, -1.1, .8, '#fff0c8', .7);
      times(1500, function () { var a = R() * TAU, d = Math.sqrt(R()) * .2; dab(.1 + Math.cos(a) * d, -.2 + Math.sin(a) * d, -1.1, a + HALF, rr(.05, .13), rr(.012, .024), vary(mix('#ffffff', '#ffe9b0', d * 5), 8), rr(.5, .9), LIGHT); });
      times(1100, function () { var a = rr(0, Math.PI), d = rr(.3, 2); dab(.1 + Math.cos(a) * d, -.2 + Math.sin(a) * d, -1.08, a, rr(.2, .7), rr(.008, .024), vary('#ffe2b0', 16), rr(.05, .2) * (1 - d / 2.4), LIGHT, TWINKLE, rr(.2, .5), rr(0, 6)); });
      var pal = ['#d18a96', '#4a3678', '#ffe0b8', .3, -.7]; cloud(-1.7, .42, -1.05, 1.1, .3, pal, 3300); cloud(1.6, .62, -1.1, .9, .24, pal, 2500); cloud(.3, 1.02, -1.15, .7, .16, pal, 1500);
      bands(-.36, .12, 700, '#ffcfa0', .5, -1);
      ridge(-.56, .3, .8, 2.2, -.9, 3400, '#4a3468', '#a2688a', '#ffd9a8');
      city(-1.1, 1.4, -.5, .05, .27, -.62, '#251a44', '#ffe0a0', .2, 170);
      ridge(-.76, .28, 1, 8.4, -.45, 3300, '#1f1538', '#5a3a68', '#f7b48e');
      times(700, function () { var a = R() * Math.PI, q = .27 * rr(.985, 1.02); dab(.62 + Math.cos(a) * q, -.5 + Math.sin(a) * q, -.6, a + HALF, rr(.03, .08), rr(.004, .01), vary('#c9ffe6', 12), rr(.1, .4), LIGHT); });
      var g = ridge(-1.05, .6, 1, 0, .3, 6000, '#06050f', '#261a3c', '#f7b083', { shape: function (x) { return ease((x + .72) / .7) * .56 * (1 - .7 * ease((x - .35) / 1)) + .1 * fbm(x * 2.4 + 3); }, lo: -1.9 });
      [[-.02, .00205], [.11, .0022], [.225, .00195]].forEach(function (q) { person(q[0], g(q[0]) - .008, .31, q[1], '#ffffff', '#d9d6f0'); });
    } }
  ];

  var ready = [];
  function build(k) {
    if (ready[k]) return ready[k];
    var s = SCENES[k], b0 = performance.now(); sd = 911 + k * 131; D = new Float32Array(N * 16); I = 0; s.paint();
    if (I >= N && window.console) console.warn('living: scene ' + k + ' is full');
    s.used = I;
    /* Spare strokes wait unseen behind the picture until the wind takes them. */
    for (var j = I; j < N; j++) { var o = j * 16, q = (R() * I | 0) * 16; D[o] = rr(-XR, XR); D[o + 1] = rr(-1, 1.2); D[o + 2] = rr(-1, .2); D[o + 4] = D[q + 4]; D[o + 5] = D[q + 5]; D[o + 6] = D[q + 6]; D[o + 8] = .1; D[o + 9] = .012; }
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 1024, N / 256, 0, gl.RGBA, gl.FLOAT, D);
    ['MIN_FILTER', 'MAG_FILTER'].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + p], gl.NEAREST); });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    s.g = s.bg.map(function (c) { return C(c).map(function (v) { return v / 255; }); });
    s.ms = Math.round(performance.now() - b0); D = null; return (ready[k] = t);
  }

  /* ── Scroll, camera, frame ───────────────────────────────────────────── */
  var stops = [].slice.call(document.querySelectorAll('[data-scene]')), covers = [].slice.call(document.querySelectorAll('[data-cover]'));
  var q = /[?&]still=([\d.]+)/.exec(location.search), frozen = q ? +q[1] : null;
  var dpr = Math.min(devicePixelRatio || 1, phone ? 1.75 : 1.5), W = 0, H = 0, mx = 0, my = 0, qx = 0, qy = 0, wet = 0, px = 0, py = 0, t0 = performance.now(), last = 0, slow = 0, skip = 1, level = 0, settled = false, mean = 16, before = 0, trial = 0, dead = false, held = 0, holdAt = 0, full = dpr, seenT = 0, seenPair = '', shown = false;
  function size() { W = Math.max(2, Math.round(cv.clientWidth * dpr)); H = Math.max(2, Math.round(cv.clientHeight * dpr)); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } }
  addEventListener('resize', function () { size(); if (reach() !== XR) { XR = reach(); ready.forEach(function (t) { gl.deleteTexture(t); }); ready = []; } if (still) ask(); });
  addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') { var ox = mx, oy = my; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; wet = Math.min(1, wet + Math.hypot(mx - ox, my - oy) * 1.6); } }, { passive: true });
  function where() {
    var vh = innerHeight, k = 0, r = stops.map(function (s) { return s.getBoundingClientRect(); });
    for (var j = 0; j < r.length; j++) if (r[j].top < vh * .92) k = j;
    var a = k ? +stops[k - 1].dataset.scene : +stops[0].dataset.scene, b = +stops[k].dataset.scene, t = k ? cl((vh * .92 - r[k].top) / (vh * .78), 0, 1) : 1;
    function prog(i) { return cl(-r[i].top / Math.max(vh * .6, r[i].height - vh * .4), 0, 1); }
    return { a: a, b: b, t: a === b ? 1 : t, pa: k ? prog(k - 1) : 0, pb: prog(k) };
  }
  function covered() { var vh = innerHeight; return covers.some(function (c) { var r = c.getBoundingClientRect(); return r.top <= 0 && r.bottom >= vh; }); }
  function camOf(s, p) { var wide = W / H > .9, back = wide ? 0 : .5; return [s.cam[0] + s.push[0] * p, s.cam[1] + s.push[1] * p, s.cam[2] + s.push[2] * p + back, wide ? s.at[0] : s.ph[0], wide ? s.at[1] : s.ph[1]]; }
  function draw(now) {
    var w = where(), pair = w.a + '>' + w.b, tm = frozen != null ? frozen : still ? 9 : ((holdAt || now) - t0 - held) / 1000 + 6;
    if (still) w.t = w.t < .5 ? 0 : 1;
    if (pair !== seenPair) { seenPair = pair; seenT = w.t; } else seenT += (w.t - seenT) * (still || frozen != null ? 1 : .16);
    var t = seenT, A = SCENES[w.a], B = SCENES[w.b], ta, tb, m = t;
    if (t > .998) { ta = tb = build(w.b); A = B; m = 0; w.pa = w.pb; } else if (t < .002) { ta = tb = build(w.a); B = A; m = 0; w.pb = w.pa; } else { ta = build(w.a); tb = build(w.b); }
    size(); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
    var e = ease(m), g = []; for (var i = 0; i < 4; i++) for (var j = 0; j < 3; j++) g.push(lerp(A.g[i][j], B.g[i][j], e));
    gl.useProgram(G); gl.uniform3fv(uG, g); gl.drawArrays(gl.TRIANGLES, 0, 3);
    px += (mx - px) * .05; py += (my - py) * .05;
    var ca = camOf(A, w.pa), cb = camOf(B, w.pb), c = ca.map(function (v, k) { return lerp(v, cb[k], e); });
    var sway = still ? 0 : Math.sin(tm * .17) * .035;
    gl.useProgram(P);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ta); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tb);
    gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1);
    gl.uniform1f(U.uT, m); gl.uniform1f(U.uTime, tm); gl.uniform1f(U.uAspect, W / H); gl.uniform1f(U.uSkip, skip);
    wet *= .965; qx += (mx - qx) * .16; qy += (my - qy) * .16;
    gl.uniform3f(U.uPush, qx, -qy, still ? 0 : wet); gl.uniform1f(U.uTall, H); gl.uniform1f(U.uGain, lerp(A.gain || 1, B.gain || 1, e)); gl.uniform1f(U.uGrain, Math.max(1.7, 1.95 * dpr));
    gl.uniform3f(U.uCam, c[0] + px * .11 + sway, c[1] - py * .05, c[2]); gl.uniform2f(U.uShift, c[3], c[4]);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N / skip | 0);
    windows(tm);
    if (!shown) { shown = true; requestAnimationFrame(function () { cv.classList.add('on'); }); }
  }
  /* Cards that open onto a scene: the same picture, seen through a smaller frame. */
  var trio = document.querySelector('[data-trio]'), panes = [].slice.call(document.querySelectorAll('[data-window]'));
  function windows(tm) {
    if (!trio) return;
    var T = trio.getBoundingClientRect(), ch = cv.clientHeight, vh = innerHeight; document.body.classList.toggle('bare', T.top < vh * .5 && T.bottom > vh * .5); if (T.bottom < 0 || T.top > vh) return;
    function frame(r) { var x = Math.round(r.left * dpr), y = Math.round((ch - r.bottom) * dpr), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr); gl.viewport(x, y, w, h); gl.scissor(x, y, w, h); }
    gl.enable(gl.SCISSOR_TEST); frame(T); gl.clearColor(.016, .012, .141, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    panes.forEach(function (el, i) {
      var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh || r.width < 2) return;
      var k = +el.dataset.window, s = SCENES[k], tx = build(k), as = r.width / r.height;
      el.__n = (el.__n || 0) + ((el.parentNode.matches(':hover, :focus-visible') ? 1 : 0) - (el.__n || 0)) * .07;
      frame(r); gl.disable(gl.BLEND); gl.useProgram(G); gl.uniform3fv(uG, [].concat.apply([], s.g)); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND); gl.useProgram(P); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.uniform1f(U.uT, 0); gl.uniform1f(U.uTime, tm); gl.uniform1f(U.uAspect, as); gl.uniform1f(U.uSkip, 2); gl.uniform3f(U.uPush, 0, 0, 0); gl.uniform1f(U.uTall, r.height * dpr); gl.uniform1f(U.uGain, (s.gain || 1) * 1.45); gl.uniform1f(U.uGrain, Math.max(1.5, 1.6 * dpr));
      gl.uniform3f(U.uCam, px * .16 + (still ? 0 : Math.sin(tm * .3 + i * 2) * .06), .08 - py * .06, (as > 1.1 ? (phone ? 2.1 : 2.9) : 3.55) - el.__n * .5); gl.uniform2f(U.uShift, 0, as > 1.1 ? .12 : .2);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N / 2 | 0);
    });
    gl.disable(gl.SCISSOR_TEST);
  }
  var asked = false;
  function ask() { if (!asked) { asked = true; requestAnimationFrame(function (n) { asked = false; draw(n); }); } }
  /* Quality steps: fewer pixels first, then fewer and broader marks. A step is
     kept only if it made frames faster; a screen that simply runs at 30 frames
     a second gets its full picture back. */
  var STEPS = [[1, 1], [.8, 1], [.62, 1], [.62, 2], [.45, 2]];
  function step(k) { level = k; dpr = full * STEPS[k][0]; skip = STEPS[k][1]; }
  function pace(dt) {
    if (settled || dt > 400) return;
    mean += (dt - mean) * .08;
    if (trial) { if (--trial === 0 && mean > before * .88) { step(level - 1); settled = true; } return; }
    slow = mean > 27 ? slow + 1 : 0;
    if (slow > 30) { slow = 0; if (level === STEPS.length - 1) settled = true; else { before = mean; step(level + 1); trial = 45; } }
  }
  function loop(now) {
    if (dead) return;
    requestAnimationFrame(loop);
    if (document.hidden || covered()) { last = 0; return; }
    if (last) pace(now - last);
    last = now; draw(now);
  }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); dead = true; off(); cv.classList.remove('on'); });
  if (still) { addEventListener('scroll', ask, { passive: true }); ask(); } else requestAnimationFrame(loop);
  /* The other pictures are prepared in quiet moments, before they are needed. */
  var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 200); };
  (function next(k) { if (k < SCENES.length) idle(function () { build(k); next(k + 1); }, { timeout: 2500 }); })(1);
  window.__living = { pause: function (p) { var n = performance.now(); if (p && !holdAt) holdAt = n; else if (!p && holdAt) { held += n - holdAt; holdAt = 0; } }, stats: function () { return { dpr: dpr, skip: skip, w: W, h: H, used: SCENES.map(function (s) { return [s.used, s.ms]; }), n: N }; } };
})();

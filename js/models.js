/* Every object on the site is modelled here in code, then sampled into points.
   Vehicles run along x with the nose at +x, y is up. */

let seedState = 7;
const rnd = () => { const q = seedState / 127773 | 0, v = 16807 * (seedState - q * 127773) - 2836 * q; seedState = v > 0 ? v : v + 2147483647; return seedState / 2147483647; };   // seed * 16807 mod 2^31-1, in integers
const PI = Math.PI, TAU = PI * 2;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len3 = a => Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]);
const unit = a => { const l = len3(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const mid = (...p) => p.reduce((a, b) => add3(a, b), [0, 0, 0]).map(v => v / p.length);

class Geo {
  constructor() { this.T = []; this.E = []; this.w = 1; }
  tri(a, b, c, ctr) { let n = cross(sub(b, a), sub(c, a)); const A = len3(n) / 2; if (A < 1e-8) return; n = unit(n); if (ctr && dot3(n, sub(mid(a, b, c), ctr)) < 0) n = n.map(v => -v); this.T.push({ a, b, c, n, A: A * this.w }); }
  fit(k, o = [0, 0, 0]) { const f = p => [p[0] * k + o[0], p[1] * k + o[1], p[2] * k + o[2]]; this.T = this.T.map(t => ({ ...t, a: f(t.a), b: f(t.b), c: f(t.c), A: t.A * k * k })); this.E = this.E.map(e => ({ a: f(e.a), b: f(e.b), L: e.L * k })); return this; }
  quad(a, b, c, d, ctr) { this.tri(a, b, c, ctr); this.tri(a, c, d, ctr); return this; }
  line(a, b, w = 1) { const L = len3(sub(b, a)); if (L > 1e-6) this.E.push({ a, b, L: L * w }); return this; }
  poly(p, close, w) { for (let i = 0; i < p.length - (close ? 0 : 1); i++) this.line(p[i], p[(i + 1) % p.length], w); return this; }
  hex(p, edges = true) { const c = mid(...p);[[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(f => this.quad(...f.map(i => p[i]), c)); if (edges) { this.poly(p.slice(0, 4), 1); this.poly(p.slice(4), 1); for (let i = 0; i < 4; i++) this.line(p[i], p[i + 4]); } return this; }
  box(x, y, z, w, h, d, edges) { const X = w / 2, Y = h / 2, Z = d / 2; return this.hex([[x - X, y - Y, z - Z], [x + X, y - Y, z - Z], [x + X, y - Y, z + Z], [x - X, y - Y, z + Z], [x - X, y + Y, z - Z], [x + X, y + Y, z - Z], [x + X, y + Y, z + Z], [x - X, y + Y, z + Z]], edges); }
  loft(R, { cap = true, rings = 0, long = 0 } = {}) {
    for (let i = 0; i < R.length - 1; i++) { const A = R[i], B = R[i + 1], c = mid(...A, ...B); for (let j = 0; j < A.length; j++) { const n = (j + 1) % A.length; this.quad(A[j], A[n], B[n], B[j], c); } }
    if (cap) [[R[0], R[1]], [R[R.length - 1], R[R.length - 2]]].forEach(([r, o]) => { const c = mid(...r), k = mid(...o); r.forEach((p, j) => this.tri(c, p, r[(j + 1) % r.length], k)); });
    if (rings) R.forEach((r, i) => i % rings === 0 && this.poly(r, 1, .6));
    if (long) for (let j = 0; j < R[0].length; j += long) this.poly(R.map(r => r[j]), 0, .8);
    return this;
  }
  tube(p, q, r0, r1 = r0, n = 18, o = {}) { const d = unit(sub(q, p)), u = unit(cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), v = cross(d, u); const ring = (c, r) => Array.from({ length: n }, (_, i) => add3(add3(c, u, Math.cos(i / n * TAU) * r), v, Math.sin(i / n * TAU) * r)); return this.loft([ring(p, r0), ring(q, r1)], { rings: 1, ...o }); }
  ball(c, r, n = 14, sy = 1) { const R = []; for (let i = 0; i <= n; i++) { const a = i / n * PI, q = Math.max(Math.sin(a), .01) * r; R.push(Array.from({ length: n * 2 }, (_, j) => [c[0] + Math.cos(j / n * PI) * q, c[1] + Math.cos(a) * r * sy, c[2] + Math.sin(j / n * PI) * q])); } return this.loft(R, { cap: false }); }
  torus(c, R, r, n = 60, m = 12, from = 0, to = TAU, up = false) { const Q = []; for (let i = 0; i <= n; i++) { const a = from + (to - from) * i / n; Q.push(Array.from({ length: m }, (_, j) => { const b = j / m * TAU, q = R + Math.cos(b) * r; return up ? [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q, c[2] + Math.sin(b) * r] : [c[0] + Math.cos(a) * q, c[1] + Math.sin(b) * r, c[2] + Math.sin(a) * q]; })); } return this.loft(Q, { cap: to - from < TAU - .01 }); }
  ring(c, r, n = 64, plane = 'xz', w) { return this.poly(Array.from({ length: n }, (_, i) => { const a = i / n * TAU, u = Math.cos(a) * r, v = Math.sin(a) * r; return plane === 'xz' ? [c[0] + u, c[1], c[2] + v] : plane === 'xy' ? [c[0] + u, c[1] + v, c[2]] : [c[0], c[1] + u, c[2] + v]; }), 1, w); }
  dish(c, dir, r, depth) { const d = unit(dir), u = unit(cross(d, [0.01, 1, .02])), v = cross(d, u), R = []; for (let i = 0; i <= 7; i++) { const q = Math.max(i / 7, .02); R.push(Array.from({ length: 32 }, (_, j) => add3(add3(add3(c, d, q * q * depth), u, Math.cos(j / 16 * PI) * r * q), v, Math.sin(j / 16 * PI) * r * q))); } this.loft(R, { cap: false, rings: 2, long: 4 }); const f = add3(c, d, depth * 2.6);[0, 11, 22].forEach(j => this.line(R[7][j], f)); return this.ball(f, r * .07, 5); }
  geodesic(c, r, cut = -.2, sub2 = 2) {
    const g = (1 + Math.sqrt(5)) / 2, V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(unit);
    let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map(f => f.map(i => V[i]));
    for (let i = 1; i < sub2; i++) F = F.flatMap(([a, b, d]) => { const x = unit(mid(a, b)), y = unit(mid(b, d)), z = unit(mid(d, a)); return [[a, x, z], [x, b, y], [z, y, d], [x, y, z]]; });
    const seen = new Set(), P = p => add3(c, p, r);
    F.forEach(f => { if (f.some(p => p[1] < cut)) return; this.tri(P(f[0]), P(f[1]), P(f[2]), c); f.forEach((p, i) => { const q = f[(i + 1) % 3], k = [p, q].map(v => v.map(x => x.toFixed(3)).join()).sort().join('|'); if (!seen.has(k)) { seen.add(k); this.line(P(p), P(q)); } }); });
    return this;
  }
  /* triangles with normals smoothed wherever faces meet at a shallow angle */
  mesh(crease = .72) {
    const T = this.T, n3 = T.length * 3, o = new Float32Array(n3 * 6), at = new Map(), id = new Int32Array(n3), next = new Int32Array(n3).fill(-1), first = [], last = [], r = v => Math.round(v * 800) + 65536;
    for (let i = 0; i < n3; i++) { const t = T[i / 3 | 0], p = i % 3 === 0 ? t.a : i % 3 === 1 ? t.b : t.c, k = (r(p[0]) * 131072 + r(p[1])) * 131072 + r(p[2]); let g = at.get(k); if (g === undefined) { at.set(k, g = first.length); first.push(i); } else next[last[g]] = i; last[g] = i; id[i] = g; }
    for (let i = 0; i < n3; i++) {
      const t = T[i / 3 | 0], p = i % 3 === 0 ? t.a : i % 3 === 1 ? t.b : t.c, n = t.n; let x = 0, y = 0, z = 0;
      for (let q = first[id[i]]; q >= 0; q = next[q]) { const u = T[q / 3 | 0], m = u.n; if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] > crease) { x += m[0] * u.A; y += m[1] * u.A; z += m[2] * u.A; } }
      const l = Math.sqrt(x * x + y * y + z * z) || 1, w = i * 6; o[w] = p[0]; o[w + 1] = p[1]; o[w + 2] = p[2]; o[w + 3] = x / l; o[w + 4] = y / l; o[w + 5] = z / l;
    }
    return o;
  }
  /* N points: a share on the edges (always bright), the rest over the surfaces by area */
  sample(N, share = .3, { bright = .95, even = false, jitter = .004 } = {}) {
    const out = new Float32Array(N * 8), cum = (L, k) => { const c = new Float64Array(L.length); let s = 0; for (let i = 0; i < c.length; i++) c[i] = s += L[i][k]; return c; }, ct = cum(this.T, 'A'), ce = cum(this.E, 'L'), total = ce[ce.length - 1];
    const pick = (c, r) => { let lo = 0, hi = c.length - 1; r *= c[hi]; while (lo < hi) { const m = lo + hi >> 1; if (c[m] < r) lo = m + 1; else hi = m; } return lo; };
    if (!this.T.length) share = 1; if (!this.E.length) share = 0;
    for (let i = 0, w = 0; i < N; i++, w += 8) {
      if (rnd() < share) {
        const r = even ? ((i * .61803398875) % 1) : rnd(), j = pick(ce, r), { a, b, L } = this.E[j], u = even ? (r * total - (j ? ce[j - 1] : 0)) / L : rnd();
        for (let k = 0; k < 3; k++) out[w + k] = a[k] + (b[k] - a[k]) * u + (rnd() - .5) * jitter; out[w + 6] = bright;
      } else {
        const { a, b, c, n } = this.T[pick(ct, rnd())]; let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
        for (let k = 0; k < 3; k++) { out[w + k] = a[k] + (b[k] - a[k]) * u + (c[k] - a[k]) * v; out[w + 3 + k] = n[k]; } out[w + 6] = .55 + rnd() * .45;
      }
      out[w + 7] = rnd();
    }
    return out;
  }
}
/* superellipse cross-section at x */
const sec = (x, y, rz, ry, pw = 2, n = 24) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), q = 2 / pw; return [x, y + Math.sign(s) * Math.abs(s) ** q * ry, Math.sign(c) * Math.abs(c) ** q * rz]; });
const pts = (N, f) => { const o = new Float32Array(N * 8); for (let i = 0; i < N; i++) { const p = f(i, i / N); const w = i * 8; o[w] = p[0]; o[w + 1] = p[1]; o[w + 2] = p[2]; o[w + 3] = p[3] || 0; o[w + 4] = p[4] || 0; o[w + 5] = p[5] || 0; o[w + 6] = p[6] ?? .8; o[w + 7] = rnd(); } return o; };
const scale = (d, k, o = [0, 0, 0]) => { for (let i = 0; i < d.length; i += 8) for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * k + o[j]; return d; };

const Models = {
  /* the one craft: a hypersonic delta with chines, two nacelles and canted fins */
  craft() {
    const g = new Geo(), S = [[2.05, 0, .012, .01], [1.7, 0, .075, .05], [1.3, .01, .16, .085], [.95, .035, .25, .12], [.6, .04, .33, .125], [.1, .03, .4, .115], [-.5, .02, .42, .1], [-1.1, .01, .36, .085], [-1.7, 0, .22, .055], [-2.05, 0, .05, .02]];
    g.loft(S.map(([x, y, a, b]) => sec(x, y, a, b, 1.45, 28)), { rings: 1, long: 7 });
    for (const m of [1, -1]) {
      const w = (x, y, z) => [x, y, z * m];
      g.hex([w(.35, -.012, .3), w(-1.75, -.012, .28), w(-1.62, -.006, 1.32), w(-1.18, -.006, 1.34), w(.35, .02, .3), w(-1.75, .015, .28), w(-1.62, .004, 1.32), w(-1.18, .004, 1.34)]);
      for (let i = 1; i < 5; i++) { const u = i / 5; g.line(w(.35 - 1.53 * u, .022 - .016 * u, .3 + 1.04 * u), w(-1.75 + .13 * u, .018 - .012 * u, .28 + 1.04 * u), .5); }
      g.loft([[.52, .012], [.2, .075], [.05, .13], [-.3, .15], [-1.2, .15], [-1.75, .12], [-1.95, .09]].map(([x, r]) => sec(x, .015, r, r, 2, 20).map(p => [p[0], p[1], (p[2] + .74) * m])), { rings: 1, long: 5 });
      g.hex([w(-.95, .13, .72), w(-1.75, .11, .72), w(-1.88, .56, .55), w(-1.5, .56, .55), w(-.95, .13, .75), w(-1.75, .11, .75), w(-1.88, .56, .565), w(-1.5, .56, .565)]);
    }
    g.poly([[1.32, .085, .05], [1.1, .13, .075], [.92, .15, .06], [.92, .15, -.06], [1.1, .13, -.075], [1.32, .085, -.05]], 1, 2);
    return g;
  },
  satellite() {
    const g = new Geo(); g.box(0, 0, 0, .62, .8, .62); g.box(0, .47, 0, .4, .14, .4); g.tube([0, .54, 0], [0, .95, 0], .02, .01, 6); g.ball([0, 1, 0], .05, 6);
    for (let i = -1; i < 2; i++) g.line([-.31, i * .22, .315], [.31, i * .22, .315]);
    for (const m of [1, -1]) {
      g.tube([.31 * m, 0, 0], [.62 * m, 0, 0], .035, .035, 8);
      for (let i = 0; i < 3; i++) { const x = m * (.93 + i * .56); g.box(x, 0, 0, .52, .74, .02); for (let k = 1; k < 4; k++) g.line([x - .26 + k * .13, -.37, .012], [x - .26 + k * .13, .37, .012], .7); for (let k = 1; k < 4; k++) g.line([x - .26, -.37 + k * .185, .012], [x + .26, -.37 + k * .185, .012], .7); }
    }
    g.dish([0, -.42, 0], [0, -1, .25], .44, .17); return g;
  },
  frigate() {
    const g = new Geo(), H = [[2.1, .02, .3], [1.6, .15, .24], [1, .27, .18], [.2, .32, .14], [-1, .32, .14], [-1.9, .28, .15]];
    g.loft(H.map(([x, w, d]) => [[x, d, w], [x, -.05, w * .82], [x, -.24, w * .3], [x, -.24, -w * .3], [x, -.05, -w * .82], [x, d, -w]]), { rings: 1, long: 1 });
    const pr = (x0, x1, y0, y1, w0, w1, sl = .07) => g.hex([[x0, y0, -w0], [x1, y0, -w0], [x1, y0, w0], [x0, y0, w0], [x0 + sl, y1, -w1], [x1 - sl, y1, -w1], [x1 - sl, y1, w1], [x0 + sl, y1, w1]]);
    pr(-.35, .85, .15, .45, .29, .2); pr(.02, .62, .45, .68, .19, .13); pr(-1.15, -.5, .14, .4, .27, .2); pr(.12, .4, .68, .98, .1, .04);
    g.tube([.26, .98, 0], [.26, 1.4, 0], .018, .006, 6); g.ball([-.82, .52, 0], .1, 8); g.line([.12, 1.16, 0], [.4, 1.16, 0]); g.line([.26, 1.05, -.16], [.26, 1.05, .16]);
    g.box(1.25, .25, 0, .22, .13, .16); g.tube([1.36, .28, 0], [1.75, .34, 0], .018, .014, 6); g.ring([-1.5, .165, 0], .2, 32, 'xz', 1.4); g.line([-1.56, .165, -.09], [-1.56, .165, .09]); g.line([-1.44, .165, -.09], [-1.44, .165, .09]); g.line([-1.56, .165, 0], [-1.44, .165, 0]);
    for (let i = 0; i < 5; i++) g.line([.1 + i * .11, .58, .165], [.17 + i * .11, .58, .165], 3);
    return g;
  },
  train() {
    const g = new Geo(), S = [[2.3, -.2, .04, .03], [2.15, -.17, .13, .08], [1.8, -.09, .23, .17], [1.35, 0, .29, .26], [.9, .04, .31, .3], [-.6, .04, .31, .3], [-2.3, .04, .31, .3]];
    g.loft(S.map(([x, y, a, b]) => sec(x, y, a, b, 3, 28)), { rings: 1, long: 7 });
    for (const z of [.315, -.315]) { for (let i = 0; i < 12; i++) { const x = .75 - i * .25; if (i === 4 || i === 9) { g.poly([[x, -.2, z], [x + .15, -.2, z], [x + .15, .22, z], [x, .22, z]], 1); continue; } g.poly([[x, .05, z], [x + .17, .05, z], [x + .17, .19, z], [x, .19, z]], 1, 1.3); } g.line([1.5, -.08, z * .9], [-2.3, -.08, z], 1.5); }
    g.poly([[1.72, .1, .1], [1.4, .24, .15], [1.4, .24, -.15], [1.72, .1, -.1]], 1, 2);
    g.w = .5; g.box(0, -.36, 0, 5.4, .1, .4); for (const x of [-1.9, 0, 1.9]) g.hex([[x - .12, -1.1, -.14], [x + .12, -1.1, -.14], [x + .12, -1.1, .14], [x - .12, -1.1, .14], [x - .2, -.41, -.2], [x + .2, -.41, -.2], [x + .2, -.41, .2], [x - .2, -.41, .2]]); return g;
  },
  uav() {
    const g = new Geo(), S = [[1.35, .06, .03, .03], [1.2, .08, .13, .13], [.9, .1, .16, .19], [.4, .05, .13, .14], [-.4, .02, .12, .12], [-1.1, .02, .1, .1], [-1.35, .02, .05, .05]];
    g.loft(S.map(([x, y, a, b]) => sec(x, y, a, b, 2.2, 22)), { rings: 1, long: 11 }); g.ball([1, -.13, 0], .085, 9);
    for (const m of [1, -1]) {
      g.hex([[.22, .03, .1 * m], [-.2, .03, .1 * m], [-.14, .1, 2.3 * m], [.03, .1, 2.3 * m], [.22, .065, .1 * m], [-.2, .055, .1 * m], [-.14, .11, 2.3 * m], [.03, .115, 2.3 * m]]);
      for (let i = 1; i < 7; i++) g.line([.22 - .19 * i / 7, .066 + .05 * i / 7, (.1 + 2.2 * i / 7) * m], [-.2 + .06 * i / 7, .056 + .055 * i / 7, (.1 + 2.2 * i / 7) * m], .6);
      g.hex([[-.85, .06, .05 * m], [-1.2, .06, .05 * m], [-1.35, .5, .48 * m], [-1.12, .5, .48 * m], [-.85, .08, .04 * m], [-1.2, .08, .04 * m], [-1.35, .515, .47 * m], [-1.12, .515, .47 * m]]);
      g.tube([.3, -.1, .55 * m], [-.25, -.1, .55 * m], .035, .03, 8); g.line([0, -.07, .55 * m], [0, .05, .55 * m]);
    }
    g.ring([-1.42, .02, 0], .3, 48, 'yz', 1.4); g.line([-1.42, -.28, 0], [-1.42, .32, 0], 2); return g;
  },
  car() {
    const g = new Geo(), S = [[1.65, -.12, .5, .1], [1.45, -.08, .62, .16], [.95, -.03, .67, .22], [.55, .02, .67, .26], [0, .02, .67, .27], [-.8, .03, .67, .28], [-1.35, .02, .64, .26], [-1.65, .02, .55, .18]];
    g.loft(S.map(([x, y, a, b]) => sec(x, y, a, b, 4.5, 28)), { rings: 1, long: 7 });
    g.loft([[.72, .22, .52, .03], [.25, .33, .5, .17], [-.2, .37, .49, .2], [-.8, .34, .48, .16], [-1.4, .24, .46, .04]].map(([x, y, a, b]) => sec(x, y, a, b, 3.5, 24)), { rings: 1, long: 6 });
    for (const x of [1.03, -1.02]) for (const m of [1, -1]) { g.tube([x, -.24, .5 * m], [x, -.24, .7 * m], .28, .28, 28); g.ring([x, -.24, .705 * m], .17, 32, 'xy'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; g.line([x, -.24, .705 * m], [x + Math.cos(a) * .26, -.24 + Math.sin(a) * .26, .705 * m], 1.5); } }
    g.line([1.64, -.06, -.4], [1.64, -.06, .4], 3); g.line([-1.64, .08, -.48], [-1.64, .08, .48], 3); g.tube([-.2, .57, 0], [-.2, .66, 0], .09, .08, 14); return g;
  },
  /* globe of land dots inside a geodesic shield */
  globe(N, shield = .3) {
    const bits = Uint8Array.from(atob(LAND), c => c.charCodeAt(0)), L = [];
    for (let i = 0; i < 16000; i++) if (bits[i >> 3] >> (i & 7) & 1) { const y = 1 - 2 * (i + .5) / 16000, r = Math.sqrt(1 - y * y), a = i * 2.399963229728653; L.push([Math.cos(a) * r, y, -Math.sin(a) * r]); }
    const sh = new Geo().geodesic([0, 0, 0], 1.62, -2, 4).sample(Math.ceil(N * shield) + 1, .96);
    return pts(N, i => {
      if (i % 100 < shield * 100) { const j = (i % Math.ceil(N * shield)) * 8; return [sh[j], sh[j + 1], sh[j + 2], sh[j + 3], sh[j + 4], sh[j + 5], .5]; }
      if (rnd() < .16) { const y = rnd() * 2 - 1, a = rnd() * TAU, r = Math.sqrt(1 - y * y); const p = [Math.cos(a) * r, y, Math.sin(a) * r]; return [p[0] * 1.3, p[1] * 1.3, p[2] * 1.3, p[0], p[1], p[2], .3]; }
      const p = L[rnd() * L.length | 0], q = unit([p[0] + (rnd() - .5) * .022, p[1] + (rnd() - .5) * .022, p[2] + (rnd() - .5) * .022]); return [q[0] * 1.31, q[1] * 1.31, q[2] * 1.31, q[0], q[1], q[2], 4];
    });
  },
  /* dilution refrigerator: the gold chandelier of a quantum computer */
  quantum() {
    const g = new Geo(), L = [[1.35, .95], [.85, .82], [.35, .68], [-.12, .54], [-.52, .42]];
    L.forEach(([y, r], i) => { g.tube([0, y - .025, 0], [0, y + .025, 0], r, r, 48); g.ring([0, y + .026, 0], r * .72); const nx = L[i + 1]; if (nx) for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + i * .3; g.tube([Math.cos(a) * nx[1] * .85, y, Math.sin(a) * nx[1] * .85], [Math.cos(a) * nx[1] * .85, nx[0], Math.sin(a) * nx[1] * .85], .022, .022, 7); } if (nx) for (let j = 0; j < 14; j++) { const a = j / 14 * TAU, q = []; for (let s = 0; s <= 26; s++) { const u = s / 26; q.push([Math.cos(a) * nx[1] * .5 + Math.cos(u * TAU * 3) * .045 * Math.sin(u * PI), y + (nx[0] - y) * u, Math.sin(a) * nx[1] * .5 + Math.sin(u * TAU * 3) * .045 * Math.sin(u * PI)]); } g.poly(q, 0, .55); } });
    g.tube([0, -.52, 0], [0, -1.15, 0], .22, .2, 28); g.box(0, -1.25, 0, .22, .2, .22); g.ring([0, -.8, 0], .23); for (let j = 0; j < 8; j++) { const a = j / 8 * TAU; g.line([Math.cos(a) * .3, -.52, Math.sin(a) * .3], [Math.cos(a) * .22, -1.1, Math.sin(a) * .22]); }
    return g;
  },
  /* tokamak, cut open so the plasma shows */
  tokamak() {
    const g = new Geo(); for (let k = 0; k < 9; k++) { const q = []; for (let i = 0; i <= 240; i++) { const a = i / 240 * TAU * 3, b = a / 3 + k / 9 * TAU, r = .98 + Math.cos(b * 2) * .225; q.push([Math.cos(a) * r, Math.sin(b * 2) * .225, Math.sin(a) * r]); } g.poly(q, 0, .9); } g.w = 1; g.tube([0, -.95, 0], [0, .95, 0], .24, .24, 24);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, c = Math.cos(a), s = Math.sin(a); if (i > 1 && i < 6) continue; for (const w of [-.045, .045]) { const q = [], q2 = []; for (let j = 0; j <= 36; j++) { const b = j / 36 * TAU, r = 1 + Math.cos(b) * .62 * (1 - .08 * Math.cos(b)), y = Math.sin(b) * .84, r2 = 1 + Math.cos(b) * .5, y2 = Math.sin(b) * .7; q.push([c * r - s * w, y, s * r + c * w]); q2.push([c * r2 - s * w, y2, s * r2 + c * w]); } g.poly(q, 0, 1); g.poly(q2, 0, .6); for (let j = 0; j < 36; j++) g.quad(q[j], q[j + 1], q2[j + 1], q2[j], [0, 0, 0]); } }
    [-.62, .62].forEach(y => g.torus([0, y * 1.35, 0], 1.62, .045, 80, 8)); [-.3, .3].forEach(y => g.torus([0, y, 0], 1.78, .045, 80, 8)); return g;
  },
  chip() {
    const g = new Geo(); g.box(0, 0, 0, 2.5, .1, 2.5); g.box(0, .12, 0, 1.3, .14, 1.3); g.box(0, .24, 0, .78, .08, .78);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (rnd() > .25) g.poly([[-.35 + i * .1, .285, -.35 + j * .1], [-.27 + i * .1, .285, -.35 + j * .1], [-.27 + i * .1, .285, -.27 + j * .1], [-.35 + i * .1, .285, -.27 + j * .1]], 1, .7);
    for (let s = 0; s < 4; s++) { const R = p => { let [x, y, z] = p; for (let q = 0; q < s; q++) [x, z] = [-z, x]; return [x, y, z]; }; for (let i = 0; i < 17; i++) { const o = -1.12 + i * .14; g.poly([[1.25, 0, o], [1.42, 0, o], [1.42, -.12, o], [1.56, -.12, o]].map(R), 0, 1.4); if (i > 1 && i < 15) { const u = (i - 8) * .075; g.poly([[.66, .06, u], [.8 + Math.abs(i - 8) * .035, .06, u], [.95 + Math.abs(i - 8) * .02, .06, o * .9], [1.22, .06, o]].map(R), 0, .8); } } for (const z of [-.42, 0, .42]) g.box(...R([.92, .1, z]), .2, .1, .2); }
    return g;
  },
  /* a capital city: towers thicken toward the centre */
  towers(R = 1.15, n = 11) {
    const g = new Geo(), st = R * 2 / n; seedState = 4242;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = -R + st * (i + .5), z = -R + st * (j + .5), d = Math.hypot(x, z) / R; if (d > .96 || rnd() < .1) continue;
      const c = Math.exp(-d * d * 3.2), h = .1 + rnd() * .2 + c * (.18 + rnd() * .85), w = st * (.5 + rnd() * .26), e = st * (.5 + rnd() * .26); g.box(x, h / 2, z, w, h, e);
      if (h > .5) { g.box(x, h + .04, z, w * .62, .08, e * .62); if (rnd() < .5) g.tube([x, h + .08, z], [x, h + .24, z], .006, .003, 5); }
    }
    return g;
  },
  /* people standing in rows, one in front */
  crowd() {
    const g = new Geo(), ring = (x, y, z, a, b) => Array.from({ length: 12 }, (_, i) => { const q = i / 12 * TAU; return [x + Math.cos(q) * a, y, z + Math.sin(q) * b]; });
    const person = (x, z, h) => {
      const y = v => v * h, w = .9 + rnd() * .2, P = (a, b, c) => [x + a * w, y(b), z + c];
      g.loft([[.84, .135, .085], [1, .125, .08], [1.2, .155, .095], [1.38, .185, .09], [1.45, .13, .07], [1.49, .055, .055], [1.56, .05, .05]].map(([v, a, b]) => ring(x, y(v), z, a * w, b)));
      for (const m of [1, -1]) { g.tube(P(.075 * m, .86, 0), P(.085 * m, .45, .01), .078, .055, 9); g.tube(P(.085 * m, .45, .01), P(.09 * m, .04, 0), .055, .038, 9); g.tube(P(.19 * m, 1.38, 0), P(.235 * m, 1.08, -.01), .05, .04, 8); g.tube(P(.235 * m, 1.08, -.01), P(.225 * m, .8, .05), .04, .028, 8); g.box(x + .09 * m * w, .03, z + .04, .075, .06, .2, false); }
      g.ball([x, y(1.66), z], .095, 7, 1.25);
    };
    person(0, 0, 1); for (let j = 1; j < 9; j++) { const n = 3 + j * 2; for (let i = 0; i < n; i++) person((i - (n - 1) / 2) * .92 + (rnd() - .5) * .3, -j * 1.05 + (rnd() - .5) * .35, .93 + rnd() * .13); }
    return g;
  },
  dome(r = 1.42) { const g = new Geo().geodesic([0, 0, 0], r, -.04, 3); for (const q of [r, r * 1.03, r * 1.06]) g.ring([0, 0, 0], q, 120, 'xz', 3); return g; },
  ground(r = 1.5) { const g = new Geo(); g.tube([0, -.05, 0], [0, 0, 0], r, r, 72); return g; },
  /* the customer's own AI, as a face */
  head() {
    const g = new Geo(), ring = (y, rx, rz, cx = 0, pw = 2.6, n = 40) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), q = 2 / pw; return [cx + Math.sign(c) * Math.abs(c) ** q * rx, y, Math.sign(s) * Math.abs(s) ** q * rz]; });
    g.loft([[-.86, .2, .24, .1], [-.8, .3, .34, .12], [-.6, .42, .46, .09], [-.3, .53, .56, .05], [0, .6, .6, .02], [.3, .64, .62, 0], [.55, .62, .6, -.02], [.78, .52, .5, -.04], [.94, .34, .33, -.05], [1.01, .12, .12, -.05]].map(q => ring(...q)), { long: 5, rings: 2 });
    g.loft([[-1.32, .3, .3, -.1], [-1.1, .23, .24, -.08], [-.78, .23, .25, -.04]].map(q => ring(...q, 2, 28)), { rings: 1 });
    g.loft([[-1.72, .5, 1.25, -.14], [-1.58, .48, 1.16, -.14], [-1.4, .36, .74, -.12], [-1.28, .27, .34, -.1]].map(q => ring(...q, 2.8, 40)), { rings: 1, long: 5 });
    for (const m of [1, -1]) { g.tube([0, .12, .58 * m], [0, .12, .72 * m], .19, .17, 32); g.tube([0, .12, .72 * m], [0, .12, .76 * m], .1, .09, 24); }
    return g;
  },
  visor() { const g = new Geo(), arc = (y, r) => Array.from({ length: 25 }, (_, i) => { const a = (i / 24 - .5) * 1.9, q = 2 / 2.6, c = Math.cos(a), s = Math.sin(a); return [.012 + Math.sign(c) * Math.abs(c) ** q * r * 1.02, y, Math.sign(s) * Math.abs(s) ** q * r]; }); const R = [[.1, .625], [.15, .637], [.25, .642], [.3, .642]].map(q => arc(...q)); for (let i = 0; i < 3; i++) for (let j = 0; j < 24; j++) g.quad(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j], [0, .2, 0]); return g; },
  plasma() { return new Geo().torus([0, 0, 0], .98, .2, 90, 16); },
  sphere(r) { return new Geo().ball([0, 0, 0], r, 40); },
  keyhole() { const g = new Geo(); g.tube([0, -.36, .235], [0, -.36, .262], .125, .125, 30); g.hex([[-.055, -.42, .235], [.055, -.42, .235], [.055, -.42, .262], [-.055, -.42, .262], [-.095, -.78, .235], [.095, -.78, .235], [.095, -.78, .262], [-.095, -.78, .262]]); return g; },
  /* a walled keep under a dome, separate from everything outside its border */
  keep() {
    const g = new Geo(); for (let i = -2; i < 3; i++) for (let j = -1; j < 2; j++) { const h = .5 + ((i * 7 + j * 3 + 20) % 4) * .1; g.box(i * .27, h / 2 - .4, j * .42, .17, h, .3); for (let k = 1; k < 6; k++) g.line([i * .27 - .085, -.4 + k * h / 6, j * .42 + .152], [i * .27 + .085, -.4 + k * h / 6, j * .42 + .152], .8); }
    g.w = .25; g.geodesic([0, -.4, 0], 1.25, -.12, 3); g.w = 1; [1.42, 1.5].forEach(r => g.ring([0, -.4, 0], r, 90, 'xz', 1.6)); for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; g.line([Math.cos(a) * 1.42, -.4, Math.sin(a) * 1.42], [Math.cos(a) * 1.42, -.24, Math.sin(a) * 1.42]); } g.ring([0, -.24, 0], 1.42, 90);
    for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; g.line([Math.cos(a) * 1.85, -.4, Math.sin(a) * 1.85], [Math.cos(a) * (2 + (i % 3) * .14), -.4, Math.sin(a) * (2 + (i % 3) * .14)], .5); } return g;
  },
  /* loose documents on the left settle into an ordered lattice on the right */
  ingest(N) {
    return pts(N, () => { const u = rnd(); if (u < .45) { const i = rnd() * 7 | 0, j = rnd() * 7 | 0, k = rnd() * 7 | 0, e = rnd() * 3 | 0, v = [i, j, k]; if (rnd() < .5) v[e] = Math.min(v[e] + rnd(), 6); return [.55 + v[0] * .22, -.66 + v[1] * .22, -.66 + v[2] * .22, 0, 0, 0, .95]; } if (u < .75) { const j = rnd() * 7 | 0, k = rnd() * 7 | 0, x = rnd(), q = 1 - x, s = Math.sin(j * 4.1 + k * 2.3); return [-1.7 + x * 2.25, (-.66 + j * .22) * (1 - q * .2) + s * q * q * .8, (-.66 + k * .22) + Math.cos(j * 2.7 + k * 5) * q * q * .8, 0, 0, 0, .35 + x * .4]; } const f = rnd() * 16 | 0, a = f * 2.4, e = rnd() < .6, x = rnd() * .3, y = rnd() * .4, z = f * .09; const X = e ? (rnd() < .5 ? x : (rnd() < .5 ? 0 : .3)) : x, Y = e ? (X === x ? (rnd() < .5 ? 0 : .4) : y) : Math.round(y * 14) / 14; return [-2 + Math.cos(a) * .32 + X * Math.cos(z), Math.sin(a * 1.7) * .85 + Y - .2, Math.sin(a) * .8 + X * Math.sin(z), 0, 0, 0, e ? 1 : .5]; });
  },
  /* a layered model, denser toward its core */
  lattice(N) {
    const L = [3, 5, 6, 5, 3].map((n, i) => { const o = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) o.push([(i - 2) * .72, (a - (n - 1) / 2) * .34, (b - (n - 1) / 2) * .34]); return o; }), g = new Geo();
    L.forEach((A, i) => { A.forEach(p => g.ball(p, .055, 6)); if (L[i + 1]) for (let k = 0; k < 95; k++) g.line(A[rnd() * A.length | 0], L[i + 1][rnd() * L[i + 1].length | 0], .22); }); return g.sample(N, .5, { bright: .6, jitter: .006 });
  },
  /* a brain, folds and all; the front of it points at +x */
  brain() {
    const g = new Geo(), U = 150, V = 76, P = [];
    for (let j = 0; j <= V; j++) { const v = j / V * PI, row = []; for (let i = 0; i < U; i++) { const u = i / U * TAU, x = Math.sin(v) * Math.cos(u), y = Math.cos(v), z = Math.sin(v) * Math.sin(u);
      const w = Math.sin(x * 7 + Math.sin(y * 6 + Math.abs(z) * 3) * 1.5 + 1) + Math.sin(y * 8 + Math.sin(x * 6 - Math.abs(z) * 5) * 1.6) * .9 + Math.sin(Math.abs(z) * 9 + x * 4) * .5, fold = 1 - Math.exp(-w * w * 1.7), cleft = Math.exp(-z * z * 90) * Math.max(0, y + .25), side = Math.exp(-((y + .22 - x * .28) ** 2) * 16) * Math.min(1, Math.abs(z) * 1.6) / (1 + Math.exp(-(x + .45) * 9)), q = .9 + .1 * fold - .2 * cleft - .07 * side;
      row.push([x, y, z, q]); } P.push(row); }
    for (let k = 0; k < 3; k++) { const Q = P.map((r, j) => r.map((p, i) => (p[3] * 2 + r[(i + 1) % U][3] + r[(i + U - 1) % U][3] + P[Math.max(0, j - 1)][i][3] + P[Math.min(V, j + 1)][i][3]) / 6)); P.forEach((r, j) => r.forEach((p, i) => { p[3] = Q[j][i]; })); }
    P.forEach(r => r.forEach((p, i) => { const [x, y, z, q] = p; r[i] = [x * 1.28 * q, (y < 0 ? y * .66 : y * .92) * q, z * .98 * q]; }));
    for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) { const n = (i + 1) % U; g.quad(P[j][i], P[j][n], P[j + 1][n], P[j + 1][i], [0, 0, 0]); }
    const B = []; for (let j = 0; j <= 26; j++) { const v = j / 26 * PI, k = .93 + .07 * Math.cos(j * 2.4); B.push(Array.from({ length: 40 }, (_, i) => { const u = i / 40 * TAU; return [-.78 + Math.sin(v) * Math.cos(u) * .42 * k, -.6 + Math.cos(v) * .27, Math.sin(v) * Math.sin(u) * .6 * k]; })); }
    for (let j = 0; j < 26; j++) for (let i = 0; i < 40; i++) { const n = (i + 1) % 40; g.quad(B[j][i], B[j][n], B[j + 1][n], B[j + 1][i], [-.78, -.6, 0]); }
    g.tube([-.36, -.45, 0], [-.5, -1.12, 0], .2, .02, 24); return g;
  },
  lock() {
    const g = new Geo(); g.loft([-.24, -.18, .18, .24].map((z, i) => Array.from({ length: 40 }, (_, j) => { const a = j / 40 * TAU, q = i % 3 ? 1 : .94, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** .4 * .78 * q, -.45 + Math.sign(s) * Math.abs(s) ** .4 * .62 * q, z]; })), { rings: 1 });
    g.torus([0, .15, 0], .47, .1, 40, 14, 0, PI, true); for (const x of [-.47, .47]) g.tube([x, .16, 0], [x, -.1, 0], .1, .1, 14); g.ring([0, -.36, .25], .13, 40, 'xy', 3); g.poly([[-.055, -.47, .25], [-.09, -.78, .25], [.09, -.78, .25], [.055, -.47, .25]], 0, 3); return g;
  },
  eye(N) {
    return pts(N, () => { const u = rnd(), a = rnd() * TAU; if (u < .3) { const x = rnd() * 2 - 1, s = rnd() < .5 ? 1 : -1; return [x * 1.55, s * .82 * (1 - x * x) ** .8 + (rnd() - .5) * .03, -x * x * .35, 0, 0, 0, 1]; } if (u < .42) { const x = rnd() * 1.9 - .95, q = rnd(); return [x * 1.6, .82 * (1 - x * x) ** .8 + .16 + q * .22 * (1 - x * x), -x * x * .35, 0, 0, 0, .5 - q * .3]; } if (u < .88) { const r = .24 + Math.sqrt(rnd()) * .36, f = Math.round(a * 14) / 14 + (rnd() - .5) * .05; return [Math.cos(f) * r, Math.sin(f) * r, .12 * (1 - r), 0, 0, 0, r > .56 ? 1 : .45 + rnd() * .5]; } const r = .24 + (rnd() - .5) * .02; return [Math.cos(a) * r, Math.sin(a) * r, .1, 0, 0, 0, 1]; });
  },
  key() {
    const g = new Geo(); g.torus([-.95, 0, 0], .44, .11, 50, 14, 0, TAU, true); g.tube([-.42, 0, 0], [1.4, 0, 0], .085, .085, 18, { long: 3 }); g.box(1.2, -.22, 0, .12, .34, .1); g.box(.92, -.18, 0, .12, .26, .1); g.box(1.06, -.12, 0, .1, .14, .1); g.tube([-.32, 0, 0], [-.22, 0, 0], .13, .13, 18); return g;
  },
  station() {
    const g = new Geo(); g.w = .3; g.box(.2, -.78, 0, 2.5, .44, .9); g.box(-1.35, -.86, 0, .7, .28, .7); g.geodesic([.45, -.15, 0], .72, -.55, 3); g.tube([.45, -.6, 0], [.45, -.5, 0], .72, .66, 40);
    for (let i = 0; i < 9; i++) g.line([-.9 + i * .26, -.95, .452], [-.9 + i * .26, -.62, .452]); g.line([-.9, -.78, .452], [1.2, -.78, .452]); g.line([-2.1, -1, .6], [2, -1, .6]); g.line([-2.1, -1, -.6], [2, -1, -.6]); g.tube([-1.35, -.72, 0], [-1.35, -.3, 0], .12, .06, 14); return g;
  },
  dish() { return new Geo().dish([0, 0, 0], [1, .62, 0], .55, .2); },
  flagpole() { const g = new Geo(); g.tube([-.9, -1.1, 0], [-.9, 1.3, 0], .025, .018, 8); g.ball([-.9, 1.34, 0], .05, 7); g.box(-.9, -1.12, 0, .4, .1, .4); g.box(-.9, -1.2, 0, .7, .08, .7); for (let r = 0; r < 9; r++) { const q = []; for (let i = 0; i <= 60; i++) { const a = (i / 60 - .5) * 1.1; q.push([Math.sin(a) * 4.4, -5.65 + Math.cos(a) * 4.4 - Math.abs(r - 4) ** 2 * .02, (r - 4) * .3]); } g.poly(q, 0, .5); } return g; },
  flag(N) { return pts(N, i => { let x = rnd() * 2.1, y = rnd() * 1.2; if (i % 5 === 0) { const s = rnd() * 6.6; x = s < 2.1 ? s : s < 3.3 ? 2.1 : s < 5.4 ? s - 3.3 : 0; y = s < 2.1 ? 0 : s < 3.3 ? s - 2.1 : s < 5.4 ? 1.2 : s - 5.4; } const dx = x - 1.05, dy = y - .6, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy), ray = Math.abs(Math.sin(a * 6)), on = r < .34 && r > .08 && ray < .25 + .5 * (.34 - r); return [-.88 + x, .02 + y, 0, 0, 0, 0, on ? 1.5 : i % 5 === 0 ? 1.2 : .28]; }); },
  /* a city on a river at night */
  city(N) {
    const g = new Geo(); for (let i = 0; i < 230; i++) { const x = (rnd() - .5) * 15, z = -rnd() * 7, c = Math.exp(-((x - 1.8) ** 2) / 7), h = .12 + rnd() * .35 + c * rnd() * 1.7 - (x < -1.6 ? c * 1.2 + rnd() * .2 : 0), w = .14 + rnd() * .2; if (Math.abs(z + 2.6 + Math.sin(x * .5) * .7) < .55) continue; if (h < .06) continue; g.box(x, h / 2, z, w, h, w); if (h > .9) { g.line([x, h, z], [x, h + .3, z]); for (let k = 1; k < 9; k++) g.line([x - w / 2, k * h / 9, z + w / 2 + .003], [x + w / 2, k * h / 9, z + w / 2 + .003], .7); } }
    for (let r = 0; r < 26; r++) { const q = []; for (let i = 0; i <= 50; i++) { const x = -8 + i * .32; q.push([x, .01, -2.6 - Math.sin(x * .5) * .7 + (r / 25 - .5) * .9]); } g.poly(q, 0, .35); }
    for (let r = 0; r < 5; r++) { const q = []; for (let i = 0; i <= 90; i++) { const x = -9 + i * .2; q.push([x, .5 + r * .16 + Math.sin(x * .7 + r) * .28 + Math.sin(x * 1.9 + r * 2) * .1, -8 - r * .7]); } g.poly(q, 0, 1); } return N ? g.sample(N) : g;
  },
  streaks(N, per = 60, near = 1.6, far = 11) { const o = new Float32Array(N * 8); let a, r, z, l, b; for (let i = 0; i < N; i++) { if (i % per === 0) { a = rnd() * TAU; r = near + rnd() * far; z = rnd() * 36; l = .5 + rnd() * 3.4; b = .25 + rnd() * .75; } const u = rnd(); o.set([a + (rnd() - .5) * .012, r + (rnd() - .5) * .05, z + u * l, 0, 0, 0, b * (.25 + u * .75), rnd()], i * 8); } return o; },
  scatter(N, r = 3) { return pts(N, () => { const y = rnd() * 2 - 1, a = rnd() * TAU, q = Math.sqrt(1 - y * y), R = r * (.5 + rnd() * .6); return [Math.cos(a) * q * R, y * R, Math.sin(a) * q * R, 0, 0, 0, .4]; }); },
  /* words, rasterised and read back as points */
  words(N, lines, font, width) {
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), S = 200; c.width = 1800; c.height = S * lines.length * 1.05; g.font = font.replace('SIZE', S + 'px'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
    const m = Math.max(...lines.map(l => g.measureText(l).width)), f = Math.min(1, 1760 / m); lines.forEach((l, i) => { g.save(); g.translate(900, S * (i + .5) * 1.05); g.scale(f, f); g.fillText(l, 0, 0); g.restore(); });
    const d = g.getImageData(0, 0, c.width, c.height).data, P = []; for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 120) P.push([x, y]);
    const k = width / (m * f); return pts(N, () => { const [x, y] = P[rnd() * P.length | 0]; return [(x + rnd() * 2 - 900) * k, (c.height / 2 - y - rnd() * 2) * k, (rnd() - .5) * .05, 0, 0, 0, .75 + rnd() * .5]; });
  },
};

/* The objects of the product pages, on top of models.js: server racks, a fennec, a plant and a robot dog. */
const X = {
  rbox(g, x, y, z, w, h, d, r = .08, n = 5, long = 0) { // box with rounded vertical outline (front view)
    const sec = (q, zz) => { const o = [], W = w / 2 - q, H = h / 2 - q; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI], [1, -1, PI * 1.5]]) for (let i = 0; i <= n; i++) { const a = a0 + i / n * PI / 2; o.push([x + sx * (W - r) + Math.cos(a) * r, y + sy * (H - r) + Math.sin(a) * r, zz]); } return o; };
    return g.loft([sec(.03, z - d / 2), sec(0, z - d / 2 + .03), sec(0, z + d / 2 - .03), sec(.03, z + d / 2)], { rings: 1, long });
  },
  racks() { const g = new Geo(); for (let r = -1; r < 2; r++) { const x = r * .96, z = -Math.abs(r) * .1; X.rbox(g, x, 0, z, .84, 2.5, .95, .04, 3); for (let i = 0; i < 13; i++) { const y = -1.09 + i * .182; if (r === 0 && i === 7) continue; g.box(x, y, z + .48, .7, .145, .05); for (let k = 0; k < 5; k++) g.line([x - .28 + k * .09, y - .04, z + .508], [x - .28 + k * .09, y + .04, z + .508], .5); } } return g; },
  bad() { return new Geo().box(0, -1.09 + 7 * .182, .62, .7, .145, .36); },
  rackLeds() { const g = new Geo(); for (let r = -1; r < 2; r++) for (let i = 0; i < 13; i++) { if (r === 0 && i === 7) continue; const n = 1 + (i * 7 + r * 5 + 10) % 3; for (let k = 0; k < n; k++) g.box(r * .96 + .29 - k * .065, -1.09 + i * .182, -Math.abs(r) * .1 + .51, .032, .032, .012, false); } return g; },
  fox() {
    const g = new Geo(), n = 26, ring = (z, y, rx, ry, p = 2.2) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), q = 2 / p; return [Math.sign(c) * Math.abs(c) ** q * rx, y + Math.sign(s) * Math.abs(s) ** q * ry * (s < 0 ? .82 : 1), z]; });
    g.loft([[1.02, -.33, .06, .05], [.96, -.31, .1, .085], [.8, -.27, .145, .12], [.6, -.21, .19, .165], [.42, -.12, .29, .25], [.24, -.03, .43, .36], [.02, .03, .53, .43], [-.22, .05, .53, .45], [-.44, .02, .43, .4], [-.6, -.04, .25, .27]].map(q => ring(...q)), { long: 13, rings: 0 });
    g.ball([0, -.29, 1.02], .062, 8);
    for (const s of [-1, 1]) { const E = (u, w, d) => { const x = s * (.27 + u * .4), y = .28 + u * 1.12, z = -.1 - u * .1; const o = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; o.push([x + Math.cos(a) * w * .96, y + Math.cos(a) * -s * w * .3, z + Math.sin(a) * d]); } return o; };
      g.loft([E(-.08, .2, .13), E(.12, .27, .13), E(.35, .29, .11), E(.58, .23, .085), E(.8, .13, .055), E(.95, .05, .03), E(1, .008, .008)], { long: 8 }); }
    g.loft([[-.02, -1.35, .5, .36], [-.06, -.98, .4, .33], [-.12, -.6, .32, .28], [-.16, -.25, .3, .26]].map(([z, y, rx, rz]) => Array.from({ length: 24 }, (_, i) => { const a = i / 24 * TAU; return [Math.cos(a) * rx, y, z - .1 + Math.sin(a) * rz]; })), { long: 6 }); return g;
  },
  foxIn() { const g = new Geo(); for (const s of [-1, 1]) { const P = [[.02, .13], [.2, .17], [.42, .17], [.62, .12], [.8, .055], [.9, .01]].map(([u, w]) => [s * (.27 + u * .4), .28 + u * 1.12, .035 - u * .085 + (1 - u) * .02, w]); for (let i = 0; i < P.length - 1; i++) { const [a, b, c, w] = P[i], [d, e, f, v] = P[i + 1]; g.quad([a - w, b + s * w * .3, c], [a + w, b - s * w * .3, c], [d + v, e - s * v * .3, f], [d - v, e + s * v * .3, f], [a, b, -2]); } } return g; },
  foxEyes() { const g = new Geo(); for (const s of [-1, 1]) g.ball([s * .235, .0, .415], .062, 10, .72); return g; },
  plant() { const g = new Geo(); g.box(-.5, -.2, 0, 1.9, .8, 1.1); for (let i = 0; i < 4; i++) { const x = -1.45 + i * .475; g.hex([[x, .2, -.55], [x + .475, .2, -.55], [x + .475, .2, .55], [x, .2, .55], [x, .52, -.55], [x + .02, .52, -.55], [x + .02, .52, .55], [x, .52, .55]]); }
    g.box(.95, 0, -.1, .8, 1.2, .9); g.box(1.02, .72, -.1, .4, .24, .5); for (const [x, h] of [[-1.15, 1.7], [-.75, 1.45]]) { g.tube([x, .1, -.75], [x, h, -.75], .13, .085, 26); g.ring([x, h - .06, -.75], .1, 26); g.ring([x, h - .3, -.75], .108, 26); }
    for (const [x, z, r, h] of [[1.75, .25, .27, .75], [1.75, -.45, .27, .95], [2.3, -.1, .24, .6]]) { g.tube([x, -.6, z], [x, -.6 + h, z], r, r, 30); g.ball([x, -.6 + h, z], r, 12, .4); }
    for (const y of [-.25, -.1]) g.tube([1.3, y, .5], [2.35, y, .5], .025, .025, 8); g.tube([1.5, -.1, .5], [1.5, .5, .5], .025, .025, 8); g.tube([-.2, -.6, .85], [-.2, .1, .85], .02, .02, 8); return g; },
  dog() { const g = new Geo();
    const S = (x, w, h, y = .28) => { const o = [], n = 28; for (let i = 0; i < n; i++) { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), q = 2 / 4.2; o.push([x, y + Math.sign(s) * Math.abs(s) ** q * h, Math.sign(c) * Math.abs(c) ** q * w]); } return o; };
    g.loft([S(-1.02, .16, .1), S(-.96, .24, .16), S(-.6, .28, .2), S(0, .29, .21), S(.55, .28, .2), S(.88, .23, .16, .3), S(.96, .15, .1, .3)], { long: 7, rings: 1 });
    g.box(-.1, .53, 0, .7, .09, .34); g.tube([.28, .5, 0], [.28, .7, 0], .11, .11, 28); g.tube([.28, .7, 0], [.28, .74, 0], .125, .1, 28);
    g.loft([S(.98, .13, .09, .36), S(1.08, .2, .14, .38), S(1.3, .19, .13, .38), S(1.38, .12, .08, .37)], { rings: 1 });
    const leg = (x, z, a, b) => { const s = Math.sign(z), hip = [x, .2, z], k = [x - Math.sin(a) * .62, .2 - Math.cos(a) * .62, z + s * .05], f = [k[0] + Math.sin(b) * .66, k[1] - Math.cos(b) * .66, z + s * .04]; g.tube([x, .2, z - s * .13], [x, .2, z + s * .13], .155, .155, 26); g.tube(hip, k, .115, .075, 18); g.tube([k[0], k[1], k[2] - .07], [k[0], k[1], k[2] + .07], .088, .088, 20); g.tube(k, f, .06, .034, 16); g.ball(f, .062, 10); };
    leg(.68, .36, .72, .62); leg(.68, -.36, .42, .86); leg(-.7, .36, .5, .82); leg(-.7, -.36, .82, .5); return g; },
  dogEye() { const g = new Geo(); g.box(1.375, .385, 0, .03, .055, .24, false); return g; }
};

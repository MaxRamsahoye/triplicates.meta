// Thirty drawings, each made of the same 99 points on a 100 x 100 field.
// drawFigures()[triplicate][0..2] is a list of [x, y, marked]; marked points are orange.
function drawFigures() {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, G = 2.39996, TAU = Math.PI * 2;
  const seq = (n, f) => Array.from({ length: n }, (_, k) => f(k, n > 1 ? k / (n - 1) : 0));
  const disc = (x, y, r, n, m) => seq(n, k => { const q = r * Math.sqrt((k + .5) / n); return [x + q * Math.cos(k * G), y + q * Math.sin(k * G), m]; });
  const arc = (x, y, rx, ry, a, b, n, m) => seq(n, (k, t) => [x + rx * Math.cos(a + (b - a) * t), y + ry * Math.sin(a + (b - a) * t), m]);
  const ring = (x, y, r, n, m) => seq(n, k => [x + r * Math.cos(k / n * TAU), y + r * Math.sin(k / n * TAU), m]);
  const line = (a, b, c, d, n, m) => seq(n, (k, t) => [a + (c - a) * t, b + (d - b) * t, m]);
  const grid = (c, r, x, y, dx, dy, hex) => seq(c * r, k => { const j = Math.floor(k / c); return [x + (k % c) * dx + (hex && j % 2 ? dx / 2 : 0), y + j * dy]; });
  const rings = f => [34, 28, 22].flatMap(r => seq(33, k => f(r, k / 33 * TAU, k)));
  const inGap = k => k >= 1 && k <= 6;
  let lx = 1, ly = 1, lz = 20; const lor = [];
  for (let k = 0; k < 40000; k++) { const h = .008, a = 10 * (ly - lx), b = lx * (28 - lz) - ly, c = lx * ly - 8 / 3 * lz; lx += a * h; ly += b * h; lz += c * h; const p = [50 + lx * 2.1, 96 - lz * 1.9]; if (k >= 600 && lor.length < 99 && lor.every(o => Math.hypot(o[0] - p[0], o[1] - p[1]) > 3.1)) lor.push(p); }
  let sp = [[50, 48]]; [20, 10, 5, 2.5].forEach(q => { sp = sp.flatMap(([x, y]) => [[x, y - q], [x - q * .95, y + q * .7], [x + q * .95, y + q * .7]]); });
  const nine = seq(9, k => [50 + 32 * Math.cos(k / 9 * TAU - 1.57), 50 + 32 * Math.sin(k / 9 * TAU - 1.57)]);
  return [
    [rings((r, a) => [50 + r * Math.cos(a), 50 + r * Math.sin(a)]),
     rings((r, a, k) => inGap(k) ? [50 + r * .5 + rnd() * 26, 92 - rnd() * 7, 1] : [50 + r * Math.cos(a), 50 + r * Math.sin(a)]),
     (() => { let g = 0; return rings((r, a, k) => { if (!inGap(k)) return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; const q = 9 * Math.sqrt((g + .5) / 18), b = g++ * G; return [50 + q * Math.cos(b), 50 + q * Math.sin(b), 1]; }); })()],
    [[...disc(50, 50, 7, 12, 1), ...seq(87, k => { const a = k * G, q = 20 + 25 * Math.sqrt(rnd()); return [50 + q * Math.cos(a), 50 + q * Math.sin(a)]; })],
     [...disc(24, 28, 13, 33), ...seq(33, (k, t) => [32 + 36 * t, 34 + 32 * t + 9 * Math.sin(t * TAU), 1]), ...disc(76, 72, 13, 33)],
     grid(9, 11, 16, 17, 8, 6.6, true)],
    [seq(99, k => { const a = (k % 11) / 11 * TAU + (rnd() - .5) * .3, q = 5 + 42 * Math.pow(Math.floor(k / 11) / 8, 1.4) + rnd() * 3; return [50 + q * Math.cos(a), 50 + q * Math.sin(a), k < 11 ? 1 : 0]; }),
     grid(9, 11, 36, 32.5, 3.5, 3.5).map((d, k) => k === 49 ? [d[0], d[1], 1] : d),
     seq(99, k => { const c = k % 11 - 5, t = Math.floor(k / 11) / 8; return t === 1 ? [50, 14, 1] : [50 + c * 7.6 * Math.pow(1 - t, .6), 88 - 70 * t]; })],
    [grid(33, 3, 6, 78, 2.75, 5), grid(9, 11, 18, 30, 8, 4.6), [38, 31, 24].flatMap((r, k) => arc(50, 62, r, r, Math.PI, TAU, 33, k ? 0 : 1))],
    [[...arc(50, 72, 45, 45, -2.55, -.59, 33), ...arc(50, 22, 45, 45, .59, 2.55, 33), ...disc(50, 47, 13, 33, 1)], disc(50, 50, 27, 99),
     [...line(18, 38, 82, 26, 25), ...line(50, 32, 50, 82, 20), ...disc(18, 53, 10, 40), ...disc(82, 38, 6, 14, 1)]],
    [disc(50, 50, 40, 99), [...disc(50, 19, 8, 20, 1), ...line(50, 31, 50, 58, 25), ...line(50, 36, 26, 54, 12), ...line(50, 36, 74, 54, 12), ...line(49, 60, 34, 90, 15), ...line(51, 60, 66, 90, 15)],
     [...ring(50, 50, 25, 33), ...seq(48, k => { const a = Math.floor(k / 4) / 12 * TAU, u = k % 2 ? .07 : -.07, q = k % 4 < 2 ? 30 : 35; return [50 + q * Math.cos(a + u), 50 + q * Math.sin(a + u)]; }), ...ring(50, 50, 9, 18, 1)]],
    [grid(33, 3, 9.2, 47, 2.55, 3), [...ring(34, 38, 17, 33), ...ring(68, 34, 15, 33), ...ring(56, 68, 18, 33, 1)], lor],
    [[...ring(50, 50, 38, 39), ...seq(30, k => [50 + 17 * Math.cos(k / 30 * TAU), 50 + 38 * Math.sin(k / 30 * TAU)]), ...line(14, 50, 86, 50, 18), ...line(22, 27, 78, 27, 6), ...line(22, 73, 78, 73, 6)],
     seq(9, k => disc(20 + (k % 3) * 30, 20 + Math.floor(k / 3) * 30, 7, 11)).flat(),
     [...nine.flatMap(([x, y]) => disc(x, y, 5.5, 7)), ...nine.flatMap(([x, y]) => [.3, .48, .66, .84].map(t => [50 + (x - 50) * (t - .12), 50 + (y - 50) * (t - .12), 1]))]],
    [[[20, 50, 1], ...disc(66, 50, 20, 98)], [[34, 50, 1], ...disc(60, 50, 10, 40), ...ring(50, 50, 32, 58)], [[42, 50, 1], ...disc(55, 50, 5, 14), ...ring(50, 50, 16, 24), ...ring(50, 50, 28, 30), ...ring(50, 50, 40, 30, 1)]],
    [[...disc(50, 30, 17, 55, 1), ...seq(44, k => { const t = rnd(); return [50 + (rnd() - .5) * (14 + 76 * t), 52 + 40 * t]; })],
     seq(99, k => { const a = .97 + (k % 11) / 10 * 1.2, q = 5 + 9.2 * Math.floor(k / 11); return [50 + q * Math.cos(a), 12 + q * Math.sin(a), k < 11 ? 1 : 0]; }),
     [...sp, ...sp.slice(0, 18)]]
  ];
}

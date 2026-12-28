// Thirty drawings, each made of the same 99 points on a 100 x 100 field.
// The last three belong to the About page. drawFigures()[page][0..2] is a list of [x, y, marked]; marked points are orange.
function drawFigures() {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, G = 2.39996, TAU = Math.PI * 2;
  const seq = (n, f) => Array.from({ length: n }, (_, k) => f(k, n > 1 ? k / (n - 1) : 0));
  const disc = (x, y, r, n, m) => seq(n, k => { const q = r * Math.sqrt((k + .5) / n); return [x + q * Math.cos(k * G), y + q * Math.sin(k * G), m]; });
  const arc = (x, y, rx, ry, a, b, n, m) => seq(n, (k, t) => [x + rx * Math.cos(a + (b - a) * t), y + ry * Math.sin(a + (b - a) * t), m]);
  const ring = (x, y, r, n, m, a = 0) => seq(n, k => [x + r * Math.cos(a + k / n * TAU), y + r * Math.sin(a + k / n * TAU), m]);
  const line = (a, b, c, d, n, m) => seq(n, (k, t) => [a + (c - a) * t, b + (d - b) * t, m]);
  const grid = (c, r, x, y, dx, dy) => seq(c * r, k => [x + (k % c) * dx, y + Math.floor(k / c) * dy]);
  const rings = f => [34, 28, 22].flatMap(r => seq(33, k => f(r, k / 33 * TAU, k)));
  const inGap = k => k >= 1 && k <= 6;
  let lx = 1, ly = 1, lz = 20; const lor = [];
  for (let k = 0; k < 40000; k++) { const h = .008, a = 10 * (ly - lx), b = lx * (28 - lz) - ly, c = lx * ly - 8 / 3 * lz; lx += a * h; ly += b * h; lz += c * h; const p = [50 + lx * 2.1, 96 - lz * 1.9]; if (k >= 600 && lor.length < 99 && lor.every(o => Math.hypot(o[0] - p[0], o[1] - p[1]) > 3.1)) lor.push(p); }
  let sp = [[50, 48]]; [20, 10, 5, 2.5].forEach(q => { sp = sp.flatMap(([x, y]) => [[x, y - q], [x - q * .95, y + q * .7], [x + q * .95, y + q * .7]]); });
  const nine = seq(9, k => [50 + 32 * Math.cos(k / 9 * TAU - 1.57), 50 + 32 * Math.sin(k / 9 * TAU - 1.57)]);
  // Post-Transition: six open petals.
  const flower = [...seq(6, i => { const a = i / 6 * TAU - Math.PI / 2; return seq(15, k => { const b = k / 15 * TAU, u = 26.4 + 15.4 * Math.cos(b), v = 9.68 * Math.sin(b); return [50 + u * Math.cos(a) - v * Math.sin(a), 50 + u * Math.sin(a) + v * Math.cos(a)]; }); }).flat(), ...disc(50, 50, 6.16, 9, 1)];
  // Alignment: eleven separate groups, all heading the same way.
  const headings = [[26, 14], [50, 8], [74, 14], [14, 38], [38, 34], [62, 34], [86, 38], [26, 62], [50, 58], [74, 62], [50, 82]].flatMap(([x, y]) => [[x, y, 1], ...[2.5, -2.5].flatMap(b => seq(4, k => [x + (k + 1) * 3 * Math.cos(b - Math.PI / 2), y + (k + 1) * 3 * Math.sin(b - Math.PI / 2)]))]);
  // Structure and Superstructure: one temple, standing on the lowest line of Infrastructure.
  const columns = (n, m) => seq(6, i => line(12 + i * 15.2, 82, 12 + i * 15.2, 50, n, m)).flat();
  const edge = (a, b, c, d, n) => seq(n, k => [a + (c - a) * k / n, b + (d - b) * k / n, 1]);
  const roof = [...edge(5, 43, 50, 15, 10), ...edge(50, 15, 95, 43, 10), ...edge(95, 43, 5, 43, 16)];
  // Nature: a tree, each branch dividing in two as the trunk did.
  const tree = [], grow = (x, y, a, d) => {
    for (let k = 0; k < [10, 6, 5, 4][d]; k++) { x += [3, 3, 2.9, 2.7][d] * Math.cos(a); y += [3, 3, 2.9, 2.7][d] * Math.sin(a); tree.push([x, y]); }
    for (const e of [-1, 1].map(q => a + q * [.62, .42, .36, .5][d])) if (d < 3) grow(x, y, e, d + 1); else tree.push([x + 3.2 * Math.cos(e), y + 3.2 * Math.sin(e), 1]);
  };
  grow(50, 88, -Math.PI / 2, 0); tree.push(...line(26, 91, 74, 91, 99 - tree.length));
  // Man: half in the circle of nature, half in a made square.
  const man = [...arc(50, 50, 41, 41, Math.PI / 2, Math.PI * 1.5, 19), ...line(56, 9, 91, 9, 5, 1), ...line(91, 16.5, 91, 83.5, 10, 1), ...line(91, 91, 56, 91, 5, 1),
    ...ring(50, 22, 5.6, 12), ...line(46.6, 32, 46.6, 53, 7), ...line(53.4, 32, 53.4, 53, 7), ...line(43, 33, 20, 27, 7), ...line(57, 33, 80, 27, 7), ...line(45.8, 56.5, 37, 84, 10), ...line(54.2, 56.5, 63, 84, 10)];
  // Complicated: two gears whose teeth meet.
  const gear = (x, y, r, body, n, a, m) => [...ring(x, y, r, body, m, a), ...seq(n, i => [-1.6, 1.6].map(o => { const b = a + i / n * TAU + o / (r + 3.6); return [x + (r + 3.6) * Math.cos(b), y + (r + 3.6) * Math.sin(b), m]; })).flat()];
  const gx = 33 + 41 * Math.cos(.62), gy = 38 + 41 * Math.sin(.62), gears = [...gear(33, 38, 21.5, 36, 12, .62), ...ring(33, 38, 3, 4), ...gear(gx, gy, 12.5, 20, 7, .62 + Math.PI + Math.PI / 7, 1), [gx, gy, 1]];
  // Emergence: scattered parts, no two touching, and the whole above them.
  const parts = []; s = 2066931524;
  for (let k = 0; k < 9000 && parts.length < 60; k++) { const t = Math.pow(rnd(), 1.6), x = 50 + (rnd() * 2 - 1) * 43 * (1 - .62 * t), y = 92 - 34 * t; if (parts.every(o => Math.hypot(o[0] - x, o[1] - y) > 3.6)) parts.push([x, y]); }
  const whole = ring(50, 31, 22, 99 - parts.length, 1); s = 7;
  return [
    [rings((r, a, k) => [50 + r * Math.cos(a), 50 + r * Math.sin(a), inGap(k)]),   // marked: what falls away in the next
     rings((r, a, k) => inGap(k) ? [50 + r * .5 + rnd() * 26, 92 - rnd() * 7, 1] : [50 + r * Math.cos(a), 50 + r * Math.sin(a)]),
     (() => { let g = 0; return rings((r, a, k) => { if (!inGap(k)) return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; const q = 9 * Math.sqrt((g + .5) / 18), b = g++ * G; return [50 + q * Math.cos(b), 50 + q * Math.sin(b), 1]; }); })()],
    [[...disc(50, 50, 7, 12, 1), ...seq(87, k => { const a = k * G, q = 20 + 25 * Math.sqrt(rnd()); return [50 + q * Math.cos(a), 50 + q * Math.sin(a)]; })],
     [...disc(24, 28, 13, 33), ...seq(33, (k, t) => [32 + 36 * t, 34 + 32 * t + 9 * Math.sin(t * TAU), 1]), ...disc(76, 72, 13, 33)],
     flower],
    [seq(99, k => { const a = (k % 11) / 11 * TAU + (rnd() - .5) * .3, q = 5 + 42 * Math.pow(Math.floor(k / 11) / 8, 1.4) + rnd() * 3; return [50 + q * Math.cos(a), 50 + q * Math.sin(a), k < 11 ? 1 : 0]; }),
     grid(9, 11, 36, 32.5, 3.5, 3.5).map((d, k) => k === 49 ? [d[0], d[1], 1] : d),
     headings],
    [grid(33, 3, 6, 78, 2.75, 5).map((d, k) => [...d, k < 33]), [...line(6, 88, 94, 88, 33), ...columns(11, 1)], [...line(6, 88, 94, 88, 27), ...columns(6), ...roof]],
    [[...arc(50, 72, 45, 45, -2.55, -.59, 33), ...arc(50, 22, 45, 45, .59, 2.55, 33), ...disc(50, 47, 13, 33, 1)], disc(50, 50, 27, 99).map(([x, y], k) => [x, y, k < 14]),
     [...line(18, 38, 82, 26, 25), ...line(50, 32, 50, 82, 20), ...disc(18, 53, 10, 40), ...disc(82, 38, 6, 14, 1)]],
    [tree, man,
     [...ring(50, 50, 25, 33), ...seq(48, k => { const a = Math.floor(k / 4) / 12 * TAU, u = k % 2 ? .07 : -.07, q = k % 4 < 2 ? 30 : 35; return [50 + q * Math.cos(a + u), 50 + q * Math.sin(a + u)]; }), ...ring(50, 50, 9, 18, 1)]],
    [[...disc(20, 50, 15, 43), ...line(37.5, 50, 62.5, 50, 10), ...disc(80, 50, 15, 46, 1)], gears, lor.map(([x, y]) => [x, y, x < 50])],   // one of its two wings
    [[...ring(50, 50, 38, 39), ...seq(30, k => [50 + 17 * Math.cos(k / 30 * TAU), 50 + 38 * Math.sin(k / 30 * TAU)]), ...line(14, 50, 86, 50, 18, 1), ...line(22, 27, 78, 27, 6), ...line(22, 73, 78, 73, 6)],
     seq(9, k => disc(20 + (k % 3) * 30, 20 + Math.floor(k / 3) * 30, 7, 11).map(([x, y], n) => [x, y, !n])).flat(),   // each with a centre of its own
     [...nine.flatMap(([x, y]) => disc(x, y, 5.5, 7)), ...nine.flatMap(([x, y]) => [.3, .48, .66, .84].map(t => [50 + (x - 50) * (t - .12), 50 + (y - 50) * (t - .12), 1]))]],
    [[[20, 50, 1], ...disc(66, 50, 20, 98)], [[34, 50, 1], ...disc(60, 50, 10, 40), ...ring(50, 50, 32, 58)], [[42, 50, 1], ...disc(55, 50, 5, 14), ...ring(50, 50, 16, 24), ...ring(50, 50, 28, 30), ...ring(50, 50, 40, 30, 1)]],
    [[...whole, ...parts],
     seq(99, k => { const a = .97 + (k % 11) / 10 * 1.2, q = 5 + 9.2 * Math.floor(k / 11); return [50 + q * Math.cos(a), 12 + q * Math.sin(a), k < 11 ? 1 : 0]; }),
     (sp => [...sp, ...sp.slice(0, 18)])(sp.map(([x, y], k) => [x, y, k < 27]))],   // marked: the whole again, in a part of itself
// About: the same points as one, as two and as three, the latest in orange.
    [disc(50, 50, 24, 99, 1), [...disc(29, 50, 17, 49), ...disc(71, 50, 17, 50, 1)], [...disc(28, 67, 14, 33), ...disc(72, 67, 14, 33), ...disc(50, 29, 14, 33, 1)]]
  ];
}

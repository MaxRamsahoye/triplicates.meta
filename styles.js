// The two other art styles. Each has a drawing for every concept, in the order of the triplicates, then
// the three for About, then the M on Max's card.

// Ninety-nine squares, eleven across and nine down: # lit, b lit in the accent colour, . a small point.
const squareArt = () => `
...#####.../..#######../.###...###./.##.....##./.##.....bb./.##.....bb./.###...bbb./..####bbb../...###bb...
...#####.../..#######../.###...###./.##.....##./.##......../.##......../.###.....b./..####..b../...###.b.bb
...#####.../..#######../.###...###./.##..b..##./.##.bbb..../.##..b...../.###......./..####...../...###.....
.#..#.#..#./#..#...#..#/..#..#..#../#....b....#/.#..bbb..#./#....b....#/..#..#..#../#..#...#..#/.#..#.#..#.
###......../###......../###b......./...bb....../....bbb..../......bb.../.......b###/........###/........###
....###..../....###..../.##..#..##./.###.b.###./....bbb..../.###.b.###./.##..#..##./....###..../....###....
#....#....#/.#...#...#./..#..#..#../....bbb..../####bbb####/....bbb..../..#..#..#../.#...#...#./#....#....#
..#######../..#######../..#######../..#######../..###b###../..#######../..#######../..#######../..#######..
.....b...../....#.#..../..b.....b../.#.#...#.#./.....b...../....#.#..../..b.....b../.#.#...#.#./...........
.........../.........../.........../.........../.........../.........../..bbbbbbb../.#########./###########
.........../.........../.........../.b.b.b.b.b./.b.b.b.b.b./.b.b.b.b.b./.b.b.b.b.b./.#########./###########
.....b...../...bbbbb.../.bbbbbbbbb./.#.#.#.#.#./.#.#.#.#.#./.#.#.#.#.#./.#.#.#.#.#./.#########./###########
.........../...#####.../.##.....##./#...bbb...#/#..bbbbb..#/#...bbb...#/.##.....##./...#####.../...........
...#####.../..#######../.#########./.####b####./.###bbb###./.####b####./.#########./..#######../...#####...
.........bb/.......##bb/....###..../.###.#...../###..#...../###..#...../###..#...../.....#...../...#####...
...bbbbb.../..bbbbbbb../.bbb#b#bbb./.bbbb#bbbb./..bbb#bbb../.....#...../.....#...../.....#...../..#######..
bbbbbbbbbbb/b...###...b/b...###...b/b.........b/b#########b/b...###...b/b...#.#...b/b..##.##..b/bbb##b##bbb
....#.#..../..#######../..##...##../.##..b..##./..#.bbb.#../.##..b..##./..##...##../..#######../....#.#....
.........../.........../.........../###.....bbb/########bbb/###.....bbb/.........../.........../...........
..#.#....../.#####...../##...##..../.#.#.#...../##...#b.b.b/.#####.bbb./..#.#.bb.bb/.......bbb./......b.b.b
bb.......##/bbb.....###/b.bb...##.#/b..bb.##..#/bb..b##..##/.bbbb.####./..bb.#.##../..bbb.###../...b...#...
...#####.../..#..#..#../.#...#...#./.#...#...#./.bbbbbbbbb./.#...#...#./.#...#...#./..#..#..#../...#####...
#b#.#b#.#b#/#b#.#b#.#b#/.........../#b#.#b#.#b#/#b#.#b#.#b#/.........../#b#.#b#.#b#/#b#.#b#.#b#/...........
##..###..##/#b...b...b#/..b..b..b../...b.b.b.../##bbbbbbb##/...b.b.b.../..b..b..b../#b...b...b#/##..###..##
.........../.....####../....######./....######./b...######./....######./....######./.....####../...........
...#####.../..#.....#../.#.......#./.#...###.#./.#.b.###.#./.#...###.#./.#.......#./..#.....#../...#####...
..bbbbbbb../.b.......b./b..#####..b/b.#.....#.b/b.#.b.#.#.b/b.#.....#.b/b..#####..b/.b.......b./..bbbbbbb..
....bbb..../...bbbbb.../...bbbbb.../....bbb..../.........../.....#...../...#.#.#.../.#.#.#.#.#./#.#.#.#.#.#
.....b...../.........../....###..../.........../...#####.../.........../..#######../.........../.#########.
.###bbb###./.#.#b.b#.#./.###bbb###./.###...###./.#.#...#.#./.###...###./.#########./.#.##.##.#./.#########.
.........../.........../....bbb..../...bbbbb.../...bbbbb.../...bbbbb.../....bbb..../.........../...........
.........../.........../.........../.###...bbb./.###...bbb./.###...bbb./.........../.........../...........
.........../....bbb..../....bbb..../....bbb..../.........../.###...###./.###...###./.###...###./...........
##.......##/##b.....b##/##bb...bb##/##.bb.bb.##/##..bbb..##/##...b...##/##.......##/##.......##/##.......##
`.trim().split('\n').map(drawing => [...drawing.replaceAll('/', '')].map((c, n) => [6.25 + n % 11 * 8.75, 15 + Math.floor(n / 11) * 8.75, c]));

// The countdown's 3, 2 and 1 as squares: the same ninety-nine, nine across and eleven down.
const squareNumbers = () => `
########./bbbbbbbb#/#######b#/......#b#/..#####b#/..bbbbbb#/..#####b#/......#b#/#######b#/bbbbbbbb#/########.
########./bbbbbbbb#/#######b#/......#b#/.######b#/#bbbbbbb#/#b######./#b#....../#b#######/#bbbbbbbb/.########
...###.../..##b#.../.#bbb#.../.###b#.../...#b#.../...#b#.../...#b#.../...#b#.../.###b###./.bbbbbbb./.#######.
`.trim().split('\n').map(number => [...number.replaceAll('/', '')].map((c, n) => [6 + n % 9 * 11, 15 + Math.floor(n / 9) * 11, c]));

// Engraving: solid things lit from the top left. A shape answers, for any point, how bright it is there (0 to 1),
// or null outside it. A drawing is a list of shapes, the front ones first, each plain or in the accent colour.
const engravedArt = () => {
  const { hypot, sqrt, max, min, abs, sin, cos, atan2, PI } = Math;
  const round = (across, lit) => abs(across) > 1 ? null : max(.12, .78 * sqrt(1 - across * across) + .6 * lit);
  const ball = (cx, cy, r) => (x, y) => { const u = (x - cx) / r, v = (y - cy) / r, d = hypot(u, v); return d > 1 ? null : max(.1, .72 * sqrt(1 - d * d) - .5 * (u + v)); };
  const oval = (cx, cy, a, b, turn) => (x, y) => { const c = cos(turn), s = sin(turn), u = ((x - cx) * c + (y - cy) * s) / a, v = ((y - cy) * c - (x - cx) * s) / b, d = hypot(u, v); return d > 1 ? null : max(.1, .72 * sqrt(1 - d * d) - .5 * (u * c - v * s + u * s + v * c)); };
  const rod = (x1, y1, x2, y2, w, end = w) => (x, y) => {
    const dx = x2 - x1, dy = y2 - y1, k = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy))), r = w + (end - w) * k, u = (x - x1 - k * dx) / r, v = (y - y1 - k * dy) / r;
    return round(hypot(u, v), -.7 * (u + v));
  };
  const ring = (cx, cy, r, w, only = () => true) => (x, y) => { const u = x - cx, v = y - cy, d = hypot(u, v), n = (d - r) / w; return abs(n) > 1 || !only(atan2(v, u)) ? null : round(n, -.7 * n * (u + v) / d); };
  const loop = (cx, cy, a, b, turn, w) => (x, y) => { const c = cos(turn), s = sin(turn), u = ((x - cx) * c + (y - cy) * s) / a, v = ((y - cy) * c - (x - cx) * s) / b, d = hypot(u, v), n = (d - 1) * min(a, b) / w; return d ? round(n, -.6 * n * (u * c - v * s + u * s + v * c) / d) : null; };
  const box = (x1, y1, x2, y2, tone = .5) => (x, y) => x < x1 || x > x2 || y < y1 || y > y2 ? null : typeof tone === 'function' ? tone(x, y) : tone;
  const poly = (points, tone) => (x, y) => { let inside = false; points.forEach(([a, b], i) => { const [c, d] = points.at(i - 1); if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) inside = !inside; }); return inside ? typeof tone === 'function' ? tone(x, y) : tone : null; };
  const gear = (cx, cy, hole, r, tip, teeth, shift = 0) => (x, y) => {
    const u = x - cx, v = y - cy, d = hypot(u, v), a = (atan2(v, u) + PI / 2) / (2 * PI / teeth) + shift, m = abs(a - Math.round(a));
    if (d < hole || d > (m < .19 ? tip : m < .29 ? tip - (m - .19) / .1 * (tip - r) : r)) return null;
    const lit = -(u + v) / d * .7, k = (d - hole) / (r - hole);
    return k < .3 ? .45 - .4 * lit : k > .7 ? .5 + .45 * lit : .4;
  };
  const line = (points, w) => { const parts = points.slice(1).map((p, i) => rod(...points[i], ...p, w)); return (x, y) => parts.reduce((t, part) => { const s = part(x, y); return s === null ? t : max(t ?? 0, s); }, null); };
  const without = (shape, hole) => (x, y) => hole(x, y) ? null : shape(x, y);
  const around = (n, f, start = 0) => Array.from({ length: n }, (_, i) => f(start + i * 2 * PI / n, i));
  const at = (cx, cy, r, a) => [cx + r * cos(a), cy + r * sin(a)];
  const plain = (...shapes) => shapes.flat().map(s => [s, 0]), blue = (...shapes) => shapes.flat().map(s => [s, 1]);

  const broken = a => a < -.02 || a > 1.75;   // the ring, open at the lower right
  const steps = [[16, 76], [12, 82], [8, 88]].map(([x, y]) => box(x, y, 100 - x, y + 5.9, (a, b) => b - y < 2 ? 1 : .55 - .003 * a));
  const pillars = [20, 35, 50, 65, 80].map(x => box(x - 4.5, 41, x + 4.5, 76, a => round((a - x) / 4.6, -.6 * (a - x) / 4.6)));
  const crowd = around(22, (a, i) => ball(...at(50, 50, [29, 40, 34][i % 3], a + (i % 2) * .09), [4.2, 3.2, 4.8, 3.6][i % 4]));
  const triangles = (x, y, size, depth) => depth ? [[x, y], [x - size / 4, y + size * .433], [x + size / 4, y + size * .433]].flatMap(([a, b]) => triangles(a, b, size / 2, depth - 1))
    : [poly([[x, y], [x + size / 2, y + size * .866], [x - size / 2, y + size * .866]], a => a < x ? .95 : .4)];
  const lens = (cx, cy, r, h) => (x, y) => max(hypot(x - cx, y - cy - h), hypot(x - cx, y - cy + h)) - r;
  const eye = lens(50, 50, 55, 32);
  const bird = (x, y, s = 1) => [...blue(ball(x, y, 4 * s)), ...plain(rod(x, y, x - 11 * s, y + 13 * s, 3.4 * s, 1.8), rod(x, y, x + 11 * s, y + 13 * s, 3.4 * s, 1.8))];
  const heap = [5, 4, 3, 1].flatMap((n, row) => Array.from({ length: n + 2 - (row === 3) }, (_, i) => ball(50 + (i - (n + 1 - (row === 3)) / 2) * 12.6, 90 - row * 9.4, 6.4))).reverse();
  const join = (...shapes) => (x, y) => shapes.reduce((t, shape) => { const s = shape(x, y); return s === null ? t : max(t ?? 0, s); }, null);
  const tube = number => [...blue(number(2.6)), ...plain(number(9.5))];   // with a stripe along it
  const M = [[10, 90], [10, 10], [30, 10], [50, 40], [70, 10], [90, 10], [90, 90], [70, 90], [70, 46], [50, 74], [30, 46], [30, 90]];

  return [
    // Pre-Tragic, Tragic, Post-Tragic
    [...plain(ring(50, 50, 31, 12, broken)), ...blue(ring(50, 50, 31, 12))],
    [...plain(ring(50, 50, 31, 12, broken)), ...blue(ball(72, 82, 5.5), ball(84, 74, 4), ball(86, 88, 4.6), ball(62, 90, 3.4), ball(93, 82, 2.8))],
    [...plain(ring(50, 50, 31, 12, broken)), ...blue(ball(50, 50, 11))],
    // Triage, Transition, Post-Transition
    [...blue(ball(50, 50, 11)), ...plain(crowd)],
    [...plain(ball(22, 24, 16), ball(78, 76, 16)), ...blue(line(Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [26 + 48 * t, 30 + 40 * t + 13 * sin(t * 2 * PI)]; }), 3.4))],
    [...blue(ball(50, 50, 9.5)), ...plain(around(6, a => oval(...at(50, 50, 28, a), 16, 9.5, a), -PI / 2))],
    // Catastrophe, Dystopia, Alignment
    [...blue(ball(50, 50, 11)), ...plain(around(14, (a, i) => rod(...at(50, 50, 16, a), ...at(50, 50, [46, 34, 42, 30][i % 4], a), 3.8, .7), .2), around(9, (a, i) => ball(...at(50, 50, [40, 45][i % 2], a), 2.2), .45))],
    [...blue(box(47, 43.5, 54, 50, -.9)), ...plain(box(24, 8, 64, 92, (x, y) => (x - 24) % 10 > 3 && (y - 8) % 10.5 > 4 && y < 89 ? .12 : .8), poly([[64.2, 8], [77, 15], [77, 92], [64.2, 92]], .24))],
    [[50, 9], [22, 22], [78, 22], [50, 39], [22, 52], [78, 52], [50, 69], [22, 80, .9], [78, 80, .9]].flatMap(b => bird(...b)),
    // Infrastructure, Structure, Superstructure
    [...blue(steps[0]), ...plain(steps)],
    [...plain(steps), ...blue(pillars)],
    [...plain(steps, pillars), ...blue(poly([[50, 12], [92, 40], [8, 40]], (x, y) => y > 36 || (y - 12) / 28 * 42 - abs(x - 50) < 5 ? .95 : .3))],
    // Phenomenology, Ontology, Axiology
    [...plain(ball(46, 46, 3)), ...blue(ring(50, 50, 13, 6.5)), ...plain((x, y) => eye(x, y) > 0 ? null : eye(x, y) > -3.4 ? -1 : hypot(x - 50, y - 50) < 20 ? null : -.28)],
    [...blue(ball(50, 50, 13)), ...plain(ball(50, 50, 40))],
    [...plain(ball(18, 54, 14)), ...blue(ball(86, 24, 8)), ...plain(ball(50, 34, 4.5), rod(14, 42, 88, 31.5, 2.4), rod(50, 34, 50, 88, 2.8), box(32, 88, 68, 93, .8))],
    // Nature, Man, Machine
    [...blue(ball(50, 46, 14), ball(50, 26, 18), ball(33, 42, 16), ball(67, 42, 16)), ...plain(rod(50, 50, 50, 84, 4), rod(50, 82, 50, 90, 4, 6.5), box(18, 91, 82, 94, .6))],
    [...plain(ball(50, 23, 8.5), rod(50, 39, 50, 57, 6.5), rod(48, 38, 23, 29, 3.4), rod(52, 38, 77, 29, 3.4), rod(48, 58, 38, 88, 4), rod(52, 58, 62, 88, 4), (x, y) => x < 50 && hypot(x - 50, y - 50) < 43 ? -.25 : null), ...blue(box(50, 7, 93, 93, -.31))],
    [...blue(ball(50, 50, 11)), ...plain(gear(50, 50, 17, 33, 43, 12))],
    // Simple, Complicated, Complex
    [...plain(ball(21, 50, 17)), ...blue(ball(79, 50, 17)), ...plain(rod(30, 50, 70, 50, 3))],
    [...plain(ball(37, 37, 5), gear(37, 37, 11, 24, 32, 12)), ...blue(gear(75.5, 73, 7, 14, 21, 9, .32))],
    [...blue(loop(29, 43, 27, 14, 1.05, 3), loop(30, 45, 16.5, 6.5, 1.05, 2.4)), ...plain(loop(71, 43, 27, 14, -1.05, 3), loop(70, 45, 16.5, 6.5, -1.05, 2.4))],
    // Globalism, Localism, Cosmo-Localism
    [...blue((x, y) => abs(y - 50) < 3.6 ? ball(50, 50, 42)(x, y) : null), ...plain(without(ball(50, 50, 42), (x, y) => { const v = (y - 50) / 42, w = sqrt(max(0, 1 - v * v)) * 42, u = abs(x - 50); return u < .9 || abs(u - w * .55) < 1 || [-.5, 0, .5].some(k => abs(v - k) < .03); }))],
    [4.6, 10.5].flatMap((r, whole) => (whole ? plain : blue)([20, 50, 80].flatMap(y => [20, 50, 80].map(x => ball(x, y, r))))),
    [...blue(ball(50, 50, 11)), ...plain(around(8, a => ball(...at(50, 50, 37, a), 8.5))), ...blue(around(8, a => rod(50, 50, ...at(50, 50, 34, a), 1.6)))],
    // First-order, Second-order, Third-order
    [...blue(ball(10, 50, 4.5)), ...plain(ball(64, 50, 29))],
    [...blue(ball(28, 50, 4)), ...plain(ball(62, 50, 15), ring(50, 50, 40, 3.4))],
    [...blue(ball(38, 50, 3.4)), ...plain(ball(56, 50, 7.5), ring(50, 50, 20, 2.6), ring(50, 50, 32, 2.6)), ...blue(ring(50, 50, 44, 3))],
    // Emergence, Emanation, Recursion
    [...blue(ball(50, 27, 21)), ...plain(heap)],
    [...blue(ball(50, 10, 7)), ...plain([24, 38, 53, 69, 85].map((r, i) => ring(50, 8, r, 2.4 + i * .5, a => abs(a - PI / 2) < .56)))],
    triangles(50, 10, 92, 3).map((t, i) => [t, i < 9 ? 1 : 0]),
    // About, and the M
    blue(ball(50, 50, 27)),
    [...plain(ball(26, 50, 19)), ...blue(ball(74, 50, 19))],
    [...blue(ball(50, 27, 16)), ...plain(ball(27, 69, 16), ball(73, 69, 16))],
    [...blue(poly([[30, 10], [50, 40], [70, 10], [70, 46], [50, 74], [30, 46]], (x, y) => x < 50 ? .85 : .5)), ...plain(poly(M, x => (x < 50 ? x < 20 : x < 80) ? .95 : .55))],
    // The countdown: 3, 2, 1
    tube(w => join(ring(50, 39, 27, w, a => a > -2.75 && a < 1.7), rod(25, 28.7, 25.1, 28.7, w), ring(50, 97, 31, w, a => a > -1.7 && a < 2.75), rod(21.3, 108.8, 21.4, 108.8, w), rod(42, 66, 50, 66, w))),
    tube(w => join(ring(50, 41, 30, w, a => a > -2.9 && a < .67), rod(20.9, 33.8, 21, 33.8, w), rod(73.7, 59.4, 20, 128, w), rod(20, 128, 82, 128, w))),
    tube(w => join(rod(52, 12, 52, 128, w), rod(52, 12, 27, 34, w), rod(24, 128, 80, 128, w))),
  ];
};
// The brightness of a drawing along level lines, `gap` apart: a plain list and an accent one, 0 where there is nothing.
// On a light page the ink is the shadow, not the light, so it is the other way round;
// a negative number is a flat tint, the same on both.
const engrave = (shapes, gap, light, height = 96) => {
  const rows = Math.floor(height / gap), tones = [new Float32Array(rows * ACROSS), new Float32Array(rows * ACROSS)];
  for (let r = 0; r < rows; r++) for (let c = 0; c < ACROSS; c++) {
    for (const [shape, marked] of shapes) {
      const tone = shape(1 + c / 2, 2 + (r + .5) * gap);
      if (tone === null) continue;
      tones[marked][r * ACROSS + c] = tone < 0 ? -tone : light ? 1 - .75 * Math.min(1, tone) : .1 + .9 * Math.min(1, tone);
      break;
    }
  }
  return tones;
};
const ACROSS = 197;
// Those lines as one outline: thick or thin by those numbers. A larger `skip` is quicker and coarser.
const engraved = (tones, gap, skip = 1) => {
  const rows = tones.length / ACROSS, half = gap * .4;
  let d = '';
  for (let r = 0; r < rows; r++) {
    const y = 2 + (r + .5) * gap;
    let top = '', under = '';
    for (let c = 0; c < ACROSS + skip; c += skip) {
      const t = c < ACROSS ? tones[r * ACROSS + c] : 0;
      if (t > .02) {
        const x = 1 + c / 2, h = t * half;
        top += (top ? 'L' : 'M') + x + ' ' + (y - h).toFixed(2);
        under = 'L' + x + ' ' + (y + h).toFixed(2) + under;
      } else if (top) {
        d += top + under + 'Z';
        top = under = '';
      }
    }
  }
  return d;
};
// Draws an engraving on two paths. Its lines swell and thin from what is there to what is asked for; with nothing asked for, they thin away.
const etcher = (paths, gap) => {
  let now, frame;
  const lay = (tones, skip) => tones.forEach((t, m) => paths[m].setAttribute('d', engraved(t, gap, skip)));
  return (to, atOnce) => {
    if (!to && !now) return;
    cancelAnimationFrame(frame);
    const end = () => { now = to; if (to) lay(to); else paths.forEach(path => path.removeAttribute('d')); };
    if (atOnce) return end();
    const blank = new Float32Array((to || now)[0].length), from = now || [blank, blank], start = performance.now(), length = to ? 900 : 450;
    const step = time => {
      const k = Math.max(0, (time - start) / length), e = k * k * (3 - 2 * k);
      if (k >= 1) return end();
      now = from.map((f, m) => f.map((t, n) => t + ((to ? to[m][n] : 0) - t) * e));
      lay(now, 2);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
};

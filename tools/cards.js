// Draws the link preview cards, and writes a small page for each triplicate that carries its card and
// then opens it on the site. Run after changing a name or a drawing: node tools/cards.js (needs Playwright).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://maxramsahoye.github.io/triplicates.meta/';
const DESCRIPTION = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').match(/name="description" content="([^"]*)"/)[1];

const template = `<!DOCTYPE html><meta charset="utf-8"><base href="file://${ROOT}/"><link rel="stylesheet" href="site.css"><style>
body { display: flex; flex-direction: column; width: 1200px; height: 630px; min-height: 0; background: #131313; color: #f1efea; font-family: "ET Bembo"; }
main { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); align-content: center; gap: 34px 24px; padding: 0 40px; text-align: center; }
svg { width: 262px; margin: 0 auto; fill: none; stroke: #f1efea; stroke-width: 2.3; stroke-linecap: round; overflow: visible; }
.marked { stroke: #4f9dff; }
b { font-weight: 400; font-size: 52px; line-height: 1; letter-spacing: -.01em; white-space: nowrap; }
footer { display: flex; align-items: baseline; justify-content: space-between; padding: 24px 48px 26px; background: #99c6ff; color: #111; font-size: 42px; line-height: 1; }
footer span { font-size: 29px; }
.home main { gap: 40px 24px; }
.home b { grid-column: 1 / -1; font-size: 124px; }
.home svg { width: 210px; }
</style><body><main></main><footer></footer><script src="triplicates.js"></script><script src="figures.js"></script>`;

(async () => {
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const file = path.join(ROOT, 'tools', '.card.html');
  fs.writeFileSync(file, template);
  await page.goto('file://' + file);
  fs.mkdirSync(path.join(ROOT, 'cards'), { recursive: true });
  const sets = await page.evaluate(() => TRIPLICATES.map(t => t.map(p => p.term)));
  for (let i = 0; i <= sets.length; i++) {
    const home = i === sets.length, names = home ? ['Triplicates'] : sets[i], slug = names.join('-').toLowerCase();
    await page.evaluate(({ i, home, names }) => {
      const dots = (set, on) => set.filter(d => !!d[2] === on).map(([x, y]) => `M${x.toFixed(2)} ${y.toFixed(2)}h.01`).join('');
      const drawings = drawFigures()[i].map(set => `<svg viewBox="0 0 100 100"><path d="${dots(set, false)}"/><path class="marked" d="${dots(set, true)}"/></svg>`).join('');
      const words = names.map(name => `<b>${name}</b>`).join('');
      document.body.className = home ? 'home' : '';
      document.querySelector('main').innerHTML = drawings + words;
      document.querySelector('footer').innerHTML = home ? '<span>10 triplicates, 30 concepts, drawn with ninety-nine dots.</span><span>Max Ramsahoye</span>' : 'Triplicates<span>Max Ramsahoye</span>';
    }, { i, home, names });
    await page.evaluate(() => document.fonts.ready);
    const tight = await page.evaluate(() => [...document.querySelectorAll('b')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent));
    if (tight.length) throw Error('Too wide for the card: ' + tight);
    await page.screenshot({ path: path.join(ROOT, 'cards', (home ? 'triplicates' : slug) + '.png') });
    if (home) continue;
    const title = names.join(', '), url = SITE + slug + '/';
    fs.mkdirSync(path.join(ROOT, slug), { recursive: true });
    fs.writeFileSync(path.join(ROOT, slug, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
<title>${title} | Triplicates</title>
<meta name="description" content="${DESCRIPTION}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Triplicates">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${DESCRIPTION}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}cards/${slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}, each drawn with ninety-nine dots">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon-blue.svg" type="image/svg+xml">
<script>location.replace('../#${slug}');</script>
</head>
<body><p><a href="../#${slug}">${title}</a></p></body>
</html>
`);
  }
  fs.unlinkSync(file);
  await browser.close();
})();

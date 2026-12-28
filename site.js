{
  const SVG = 'http://www.w3.org/2000/svg';
  const START = 6; // Simple, Complicated, Complex
  const figures = drawFigures();
  const slug = t => t.map(p => p.term.toLowerCase()).join('-');
  const PAGES = [...TRIPLICATES, ABOUT.parts], LAST = TRIPLICATES.length;   // the last page is About
  const slugs = [...TRIPLICATES.map(slug), 'about'];
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  // Three panels, whose 99 circles are kept and moved, never redrawn.
  const panels = [0, 1, 2].map(() => {
    const panel = make('article');
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    const dots = Array.from({ length: 99 }, () => {
      const c = document.createElementNS(SVG, 'circle');
      c.setAttribute('r', '1.15');
      svg.append(c);
      return c;
    });
    const term = make('h2'), subtitle = make('p', 'subtitle'), text = make('p');
    term.setAttribute('aria-live', 'polite');
    const words = make('div');
    words.append(term, subtitle, text);
    panel.append(svg, words);
    document.getElementById('triplicate').append(panel);
    return { dots, words, term, subtitle, text };
  });

  const links = PAGES.map((t, i) => {
    const a = make('a');
    a.href = '#' + slugs[i];
    (i === LAST ? ['About'] : t.map(p => p.term)).forEach(name => a.append(make('span', '', name)));
    document.getElementById('all').append(a);
    return a;
  });

  const write = (panel, entry) => {
    for (const part of ['term', 'subtitle', 'text']) panel[part].textContent = entry[part];
    if (entry.link) {
      const a = make('a', '', entry.link.text), [before, after] = entry.text.split(entry.link.text);
      a.href = entry.link.href;
      panel.text.replaceChildren(before, a, after);
    }
  };

  const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  let current = -1;
  const show = i => {
    if (i === current) return;
    current = i;
    panels.forEach((panel, k) => {
      write(panel, PAGES[i][k]);
      figures[i][k].forEach(([x, y, marked], n) => {
        panel.dots[n].style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
        panel.dots[n].classList.toggle('marked', !!marked);
      });
    });
    links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    document.getElementById('info').setAttribute('aria-current', i === LAST);
    const menu = document.getElementById('all'), item = links[i];   // (kept in view where the menu scrolls)
    menu.scrollTo({ left: item.offsetLeft - (menu.clientWidth - item.offsetWidth) / 2, behavior: motion() });
    document.querySelector('h1 a').textContent = i === LAST ? ABOUT.title : 'Triplicates';
    document.title = (i === LAST ? 'About' : PAGES[i].map(p => p.term).join(', ')) + ' | Triplicates';
  };

  const route = () => {
    const i = slugs.indexOf(location.hash.slice(1));
    show(i < 0 ? START : i);
  };
  // A reader well down the cards (as on a phone) is taken back to the first of the new ones.
  addEventListener('hashchange', () => {
    route();
    const cards = document.getElementById('triplicate'), { top, height } = cards.getBoundingClientRect();
    if (top < -height / 4) cards.scrollIntoView({ behavior: motion() });
  });
  addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const n = PAGES.length, i = (current + step + n) % n;
    if (links.includes(document.activeElement)) links[i].focus({ preventScroll: true });
    location.hash = slugs[i];
    show(i); // at once, so that quick presses each count
  });
  route();

  // Side by side, the cards keep the height of the longest entry, so that the list below stays put.
  let width = 0;
  const level = () => {
    width = innerWidth;
    panels.forEach(p => { p.words.style.minHeight = ''; });
    if (matchMedia('(max-width: 560px)').matches) return;
    let tallest = 0;
    panels.forEach((panel, k) => {
      PAGES.forEach(t => {
        write(panel, t[k]);
        tallest = Math.max(tallest, panel.words.offsetHeight);
      });
      write(panel, PAGES[current][k]);
    });
    panels.forEach(p => { p.words.style.minHeight = tallest + 'px'; });
  };
  level();
  document.fonts.ready.then(level);
  // Each option is a button that is either on or off; the choice is kept for the next visit.
  const root = document.documentElement;
  document.querySelectorAll('#options button').forEach(button => {
    const { option, on, off } = button.dataset;
    const mark = () => button.setAttribute('aria-pressed', root.dataset[option] === on);
    mark();
    button.addEventListener('click', () => {
      root.dataset[option] = root.dataset[option] === on ? off : on;
      try { localStorage.setItem('triplicates-' + option, root.dataset[option]); } catch {}
      mark();
      if (option === 'font') { level(); document.fonts.ready.then(level); }
    });
  });
  addEventListener('resize', () => { if (innerWidth !== width) level(); });
}

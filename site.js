{
  const SVG = 'http://www.w3.org/2000/svg';
  const figures = drawFigures();
  const slug = t => t.map(p => p.term.toLowerCase()).join('-');
  const PAGES = [...TRIPLICATES, ABOUT.parts], LAST = TRIPLICATES.length;   // the last page, About, is also the homepage
  const slugs = [...TRIPLICATES.map(slug), ''], HOME = location.pathname + location.search;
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
    a.href = i === LAST ? './' : '#' + slugs[i];
    (i === LAST ? ['About'] : t.map(p => p.term)).forEach(name => a.append(make('span', '', name)));
    document.getElementById('all').append(a);
    return a;
  });

  const write = (panel, entry) => {
    for (const part of ['term', 'subtitle', 'text']) panel[part].textContent = entry[part];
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
    document.title = i === LAST ? 'Triplicates' : PAGES[i].map(p => p.term).join(', ') + ' | Triplicates';
  };

  const route = () => {
    const i = slugs.indexOf(location.hash.slice(1));
    show(i < 0 ? LAST : i);
  };
  // A reader well down the cards (as on a phone) is taken back to the first of the new ones.
  const arrive = () => {
    route();
    const cards = document.getElementById('triplicate'), { top, height } = cards.getBoundingClientRect();
    if (top < -height / 4) cards.scrollIntoView({ behavior: motion() });
  };
  addEventListener('hashchange', arrive);
  // The homepage has no # of its own, so links to it change the address without loading the page again.
  const home = () => {
    if (location.hash) history.pushState(null, '', HOME);
    arrive();
  };
  document.querySelectorAll('a[href="./"]').forEach(a => a.addEventListener('click', e => {
    if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    home();
  }));
  addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const n = PAGES.length, i = (current + step + n) % n;
    if (links.includes(document.activeElement)) links[i].focus({ preventScroll: true });
    if (i === LAST) home(); else location.hash = slugs[i];
    show(i); // at once, so that quick presses each count
  });
  if (location.hash === '#about') history.replaceState(null, '', HOME);   // its old address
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
  // Each option is on or off, or goes round a list of settings; the choice is kept for the next visit.
  const root = document.documentElement;
  document.querySelectorAll('#options [data-option]').forEach(button => {
    const { option, on, off, cycle } = button.dataset, all = cycle ? cycle.split(' ') : [on, off];
    const mark = () => {
      if (cycle) button.setAttribute('aria-label', 'Band colour: ' + root.dataset[option]);
      else button.setAttribute('aria-pressed', root.dataset[option] === on);
    };
    mark();
    button.addEventListener('click', () => {
      root.dataset[option] = all[(all.indexOf(root.dataset[option]) + 1) % all.length];
      try { localStorage.setItem('triplicates-' + option, root.dataset[option]); } catch {}
      mark();
      if (option === 'font') { level(); document.fonts.ready.then(level); }
    });
  });
  // The options tuck themselves away after two seconds, and come back on hover, focus or a tap on the dots.
  const options = document.getElementById('options'), more = document.getElementById('more');
  const mouse = matchMedia('(hover: hover)');
  let timer;
  const open = on => {
    clearTimeout(timer);
    options.classList.toggle('closed', !on);
    more.setAttribute('aria-expanded', on);
  };
  const closeIn = ms => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if ((mouse.matches && options.matches(':hover')) || options.querySelector(':focus-visible')) return;
      open(false);
    }, ms);
  };
  options.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(true); });
  options.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') closeIn(2000); });
  options.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) open(true); });
  options.addEventListener('focusout', () => closeIn(2000));
  options.addEventListener('click', e => {
    if (mouse.matches) return;
    const shut = more.contains(e.target) && !options.classList.contains('closed');
    open(!shut);
    if (!shut) closeIn(4000);   // a finger needs a little longer
  });
  closeIn(2000);
  addEventListener('resize', () => { if (innerWidth !== width) level(); });
}

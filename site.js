{
  const SVG = 'http://www.w3.org/2000/svg';
  const figures = drawFigures();
  // The drawings come in three styles: ninety-nine dots, ninety-nine squares, or an engraving. The other two are worked out when first asked for.
  const art = () => document.documentElement.dataset.art;
  const once = f => { let made; return () => made ??= f(); };
  const squares = once(squareArt), engravings = once(engravedArt), etched = new Map();
  const etching = (n, gap) => {
    const light = document.documentElement.dataset.theme === 'light', key = [n, gap, light].join();
    if (!etched.has(key)) etched.set(key, engrave(engravings()[n], gap, light));
    return etched.get(key);
  };
  const DRAWN = {
    dots: ['with ninety-nine dots', 'The drawings all use the same ninety-nine dots, which move into place when you switch.'],
    squares: ['with ninety-nine squares', 'The drawings all use the same ninety-nine squares, which grow and shrink when you switch.'],
    engraving: ['in engraved lines', 'The drawings are made of level lines, which thicken and thin when you switch.'],
  };
  const slug = t => t.map(p => p.term.toLowerCase()).join('-');
  const PAGES = [...TRIPLICATES, ABOUT.parts], LAST = TRIPLICATES.length;   // the last page, About, is also the homepage
  const slugs = [...TRIPLICATES.map(slug), ''], HOME = location.pathname + location.search;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  // Three panels, whose 99 dots are kept and moved, never redrawn.
  const panels = [0, 1, 2].map(() => {
    const panel = make('article');
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    const dots = Array.from({ length: 99 }, () => {
      const c = document.createElementNS(SVG, 'rect');   // a square with round corners, or without
      for (const [k, v] of Object.entries({ x: -1.15, y: -1.15, width: 2.3, height: 2.3 })) c.setAttribute(k, v);
      svg.append(c);
      return c;
    });
    const lines = ['', 'marked'].map(cls => {
      const path = document.createElementNS(SVG, 'path');
      if (cls) path.setAttribute('class', cls);
      svg.append(path);
      return path;
    });
    const term = make('h2'), subtitle = make('p', 'subtitle'), text = make('p');
    term.setAttribute('aria-live', 'polite');
    const words = make('div');
    words.append(term, subtitle, text);
    panel.append(svg, words);
    document.getElementById('triplicate').append(panel);
    return { dots, lines, words, term, subtitle, text };
  });

  const links = PAGES.map((t, i) => {
    const a = make('a');
    a.href = i === LAST ? './' : '#' + slugs[i];
    (i === LAST ? ['About'] : t.map(p => p.term)).forEach(name => a.append(make('span', '', name)));
    a.style.setProperty('--step-along', i / LAST);
    document.getElementById('all').append(a);
    return a;
  });

  // The menu page. Its small drawings are drawn when it is first opened, and again in another style.
  const card = (href, n, count, names) => {
    const a = make('a'), drawings = make('div');
    a.href = href;
    for (let k = 0; k < count; k++) {
      const svg = document.createElementNS(SVG, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('aria-hidden', 'true');
      small[n + k] = svg;
      drawings.append(svg);
    }
    a.append(drawings, ...names.map(name => make('span', '', name)));
    return a;
  };
  const small = [];
  const entries = PAGES.map((t, i) => card(links[i].getAttribute('href'), i * 3, 3, i === LAST ? ['About'] : t.map(p => p.term)));
  // Max's own card: the M of civilisationtheory.map, as ninety-nine dots along its outline.
  const corners = [[10, 90], [10, 10], [30, 10], [50, 40], [70, 10], [90, 10], [90, 90], [70, 90], [70, 46], [50, 74], [30, 46], [30, 90], [10, 90]];
  const sides = corners.slice(1).map((to, i) => [corners[i], to, Math.hypot(to[0] - corners[i][0], to[1] - corners[i][1])]);
  const around = sides.reduce((sum, side) => sum + side[2], 0);
  const letter = Array.from({ length: 99 }, (_, n) => {
    let along = n / 99 * around, k = 0;
    while (along > sides[k][2]) along -= sides[k++][2];
    const [from, to, length] = sides[k], at = j => from[j] + (to[j] - from[j]) * along / length;
    return [at(0), at(1), k === 2 || k === 3 || k === 8 || k === 9];
  });
  const max = card('https://maxramsahoye.github.io/max/', 33, 1, ['Max Ramsahoye']);
  const dotted = [...figures.flat(), letter];
  let drawn;
  const drawSmall = () => {
    const look = art() + (art() === 'engraving' ? document.documentElement.dataset.theme : '');
    if (drawn === look || !document.body.classList.contains('listing')) return;
    drawn = look;
    const style = art();
    small.forEach((svg, n) => {
      const at = (list, size) => list.map(([x, y]) => size ? `M${(x - size / 2).toFixed(1)} ${y}h${size}` : `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join('');
      const paths = style === 'engraving' ? etching(n, 3.2).map(tones => engraved(tones, 3.2))
        : style === 'squares' ? ['#', 'b', '.'].map(kind => at(squares()[n].filter(s => s[2] === kind), kind === '.' ? 0 : 7.4))
        : [false, true].map(marked => at(dotted[n].filter(d => !!d[2] === marked)));
      svg.setAttribute('class', style);
      svg.replaceChildren(...paths.map((d, i) => {
        const path = document.createElementNS(SVG, 'path');
        path.setAttribute('d', d);
        if (i) path.setAttribute('class', ['', 'marked', 'off'][i]);
        return path;
      }));
    });
  };
  // Each item's number, in the corner of its box, is also its key: 1 to 9, 0 for the tenth, and A for About.
  const keys = PAGES.map((_, i) => i === LAST ? 'A' : String((i + 1) % 10));
  [links, entries].forEach(list => list.forEach((a, i) => {
    a.dataset.number = i === LAST ? 'A' : i + 1;
    a.setAttribute('aria-keyshortcuts', keys[i]);
  }));
  document.getElementById('index').append(entries[LAST], max, make('hr'), ...entries.slice(0, LAST));   // About and Max first, above a line

  const write = (panel, entry) => {
    for (const part of ['term', 'subtitle', 'text']) panel[part].textContent = entry[part].replace('{how}', DRAWN[art()][1]);
  };

  const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  let current = -1;
  // Where the menu scrolls sideways, the current item is kept in view.
  const centre = behavior => {
    const menu = document.getElementById('all'), item = links[current];
    menu.scrollTo({ left: item.offsetLeft - (menu.clientWidth - item.offsetWidth) / 2, behavior });
  };
  // The same triplicate's entry on civilisationtheory.map: its address there is the same but for one. About goes to the list of them.
  const MAP = 'https://maxramsahoye.github.io/civilisationtheory.map/#', ELSEWHERE = { 'first-order-second-order-third-order': 'first-second-third-order-perspectives' };
  // The words fade out, change, and fade in, while the dots move. Pressed quickly, the last entry asked for is the one written.
  const cards = document.getElementById('triplicate');
  let changing;
  const words = () => panels.forEach((panel, k) => write(panel, PAGES[current][k]));
  const change = () => {
    cards.classList.add('changing');
    changing ??= setTimeout(() => { changing = undefined; words(); cards.classList.remove('changing'); }, 220);
  };
  // An engraving's lines swell and thin from what is there to what is asked for; with nothing asked for, they thin away.
  const GAP = 1.9;
  const etch = (panel, to) => {
    if (!to && !panel.tones) return;
    cancelAnimationFrame(panel.frame);
    const lay = (tones, skip) => tones.forEach((t, m) => panel.lines[m].setAttribute('d', engraved(t, GAP, skip)));
    const end = () => { panel.tones = to; if (to) lay(to); else panel.lines.forEach(l => l.removeAttribute('d')); };
    if (motion() === 'auto' || document.documentElement.classList.contains('loading')) return end();
    const blank = new Float32Array((to || panel.tones)[0].length), from = panel.tones || [blank, blank], start = performance.now(), length = to ? 900 : 450;
    const step = now => {
      const k = Math.max(0, (now - start) / length), e = k * k * (3 - 2 * k);
      if (k >= 1) return end();
      panel.tones = from.map((f, m) => f.map((t, n) => t + ((to ? to[m][n] : 0) - t) * e));
      lay(panel.tones, 2);
      panel.frame = requestAnimationFrame(step);
    };
    panel.frame = requestAnimationFrame(step);
  };
  const draw = () => panels.forEach((panel, k) => {
    const n = current * 3 + k, grid = art() === 'squares';
    (grid ? squares()[n] : figures[current][k]).forEach(([x, y, kind], d) => {
      const off = grid && kind === '.', dot = panel.dots[d];
      dot.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${grid ? off ? .6 : 3.217 : 1})`;
      dot.setAttribute('class', off ? 'off' : (grid ? kind === 'b' : kind) ? 'marked' : '');
    });
    etch(panel, art() === 'engraving' ? etching(n, GAP) : null);
  });
  const show = (i, atOnce) => {
    if (i === current) return;
    const first = current < 0;
    current = i;
    if (first || atOnce || motion() === 'auto') words(); else change();
    draw();
    [links, entries].forEach(list => list.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    const names = link => [...link.children].map(name => name.textContent).join(', ');
    document.querySelectorAll('[data-step]').forEach(a => {
      const to = links[(i + +a.dataset.step + PAGES.length) % PAGES.length];
      a.setAttribute('href', to.getAttribute('href'));
      a.title = (a.dataset.step < 0 ? 'Previous: ' : 'Next: ') + names(to);
      a.setAttribute('aria-label', a.title);
    });
    document.getElementById('here').textContent = names(links[i]);
    const map = document.getElementById('map');
    map.href = MAP + (i === LAST ? 'triplicates' : ELSEWHERE[slugs[i]] || slugs[i]);
    map.title = (i === LAST ? 'Triplicates' : PAGES[i].map(p => p.term).join(', ')) + ' on the Civilisation Theory Map';
    map.setAttribute('aria-label', map.title);
    centre(motion());
  };
  const route = () => {
    const menu = location.hash === '#menu', was = document.body.classList.contains('listing'), i = slugs.indexOf(location.hash.slice(1));
    document.body.classList.toggle('listing', menu);
    if (!menu || current < 0) show(i < 0 ? LAST : i, was);
    if (was && !menu) settle();
    drawSmall();
    // On the menu page the same icon closes it, going back to the triplicate that was open.
    const burger = document.getElementById('burger');
    burger.setAttribute('href', menu ? links[current].getAttribute('href') : '#menu');
    burger.title = menu ? 'Close menu' : 'Menu';
    burger.setAttribute('aria-label', burger.title);
    document.getElementById('info').setAttribute('aria-current', current === LAST && !menu);
    document.title = menu ? 'Menu | Triplicates' : current === LAST ? 'Triplicates' : PAGES[current].map(p => p.term).join(', ') + ' | Triplicates';
    if (menu || was) scrollTo(0, 0);
  };
  // A reader well down the cards (as on a phone) is taken back to the first of the new ones.
  const arrive = () => {
    // Between the cards and the menu page, one fades into the other.
    const listing = document.body.classList.contains('listing');
    if (listing !== (location.hash === '#menu')) {
      if (!document.startViewTransition || motion() === 'auto') return route();
      const fade = document.startViewTransition(route);
      [fade.ready, fade.finished].forEach(p => p.catch(() => {}));   // cut short by another, which is fine
      return;
    }
    route();
    if (listing) return;
    const { top, height } = cards.getBoundingClientRect();
    if (top < -height / 4) cards.scrollIntoView({ behavior: motion() });
  };
  addEventListener('keydown', e => {
    const i = keys.indexOf(e.key.toUpperCase());
    if (i < 0 || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    if (i === LAST) home(); else location.hash = slugs[i];
  });
  addEventListener('hashchange', arrive);
  // The homepage has no # of its own, so links to it change the address without loading the page again.
  const home = () => {
    if (location.hash) history.pushState(null, '', HOME);
    arrive();
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('a[href="./"]') || e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    home();
  });
  addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const n = PAGES.length, i = (current + step + n) % n;
    if (links.includes(document.activeElement)) links[i].focus({ preventScroll: true });
    if (i === LAST) home(); else location.hash = slugs[i];
    if (!document.body.classList.contains('listing')) show(i); // at once, so that quick presses each count
  });
  if (location.hash === '#about') history.replaceState(null, '', HOME);   // its old address

  // Leaving for the map: this page fades into the colour of that one, which follows the system's setting. The map
  // is fetched as soon as the pointer or the keyboard reaches the icon, so that there is little left to wait for.
  const map = document.getElementById('map');
  const fetchMap = () => {
    if (document.querySelector('link[rel="prefetch"]')) return;
    const link = make('link');
    link.rel = 'prefetch';
    link.href = MAP.slice(0, -1);
    document.head.append(link);
  };
  ['pointerenter', 'focus', 'touchstart'].forEach(type => map.addEventListener(type, fetchMap, { passive: true }));
  map.addEventListener('click', e => {
    if (e.button || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || motion() === 'auto') return;
    e.preventDefault();
    document.documentElement.classList.add('leaving');
    setTimeout(() => { location.href = map.href; }, 450);
  });
  addEventListener('pageshow', () => document.documentElement.classList.remove('leaving'));   // on coming back

  // Side by side, the cards keep the height of the longest entry, so that the list below stays put.
  let width = 0;
  const level = () => {
    width = innerWidth;
    panels.forEach(p => { p.words.style.minHeight = ''; });
    if (document.body.classList.contains('listing')) return;   // measured on leaving the menu page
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
  const settle = () => { level(); centre('auto'); };
  route();
  settle();
  document.fonts.ready.then(settle);
  document.fonts.addEventListener('loadingdone', settle);   // a font first used later on

  // Each option is on or off, or goes round a list of settings; the choice is kept for the next visit.
  const root = document.documentElement, buttons = [...document.querySelectorAll('#options [data-option]')];
  const refresh = () => {
    buttons.forEach(button => {
      const { option, on, cycle, label } = button.dataset, value = root.dataset[option];
      if (cycle) button.setAttribute('aria-label', label + ': ' + { menu: 'menu', both: 'menu and header', header: 'header', none: 'none', accent: 'accent', plain: 'grey', clear: 'none', off: 'none', on: 'connected', short: 'separate', dots: 'dots', squares: 'squares', engraving: 'engraving' }[value]);
      else button.setAttribute('aria-pressed', value === on);
    });
    document.getElementById('drawn').textContent = DRAWN[art()][0];
    const icon = document.querySelector('link[rel="icon"]'), file = root.dataset.accent === 'blue' ? 'icon-blue.svg' : 'icon.svg';
    if (icon.getAttribute('href') !== file) icon.setAttribute('href', file);
  };
  const set = (option, value) => {
    root.dataset[option] = value;
    try { localStorage.setItem('triplicates-' + option, value); } catch {}
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const { option, on, off, cycle } = button.dataset, values = cycle ? cycle.split(' ') : [on, off];
    const { band } = root.dataset;
    if (option === 'menu' && (band === 'header' || band === 'none')) {   // a coloured menu needs its band
      set('band', band === 'header' ? 'both' : 'menu');
      set('menu', 'accent');
    } else {
      set(option, values[(values.indexOf(root.dataset[option]) + 1) % values.length]);
    }
    refresh();
    if (option === 'font') settle();
    if (option === 'art') { words(); settle(); }
    if (option === 'art' || (option === 'theme' && art() === 'engraving')) { draw(); drawSmall(); }
  }));
  refresh();

  // The display options are tucked into the palette. They come out on hover, focus or a tap on it, and go back after a second.
  const fold = document.getElementById('fold'), more = document.getElementById('more');
  const mouse = matchMedia('(hover: hover)');
  let timer;
  const open = on => {
    clearTimeout(timer);
    fold.classList.toggle('closed', !on);
    more.setAttribute('aria-expanded', on);
  };
  const closeIn = ms => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if ((mouse.matches && fold.matches(':hover')) || fold.querySelector(':focus-visible')) return;
      open(false);
    }, ms);
  };
  fold.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(true); });
  fold.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') closeIn(1000); });
  fold.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) open(true); });
  fold.addEventListener('focusout', () => closeIn(1000));
  fold.addEventListener('click', e => {
    if (mouse.matches) return;
    const shut = more.contains(e.target) && !fold.classList.contains('closed');
    open(!shut);
    if (!shut) closeIn(4000);   // a finger needs a little longer
  });

  // The menu fades four seconds after the page opens, comes back on hover, focus or a tap, and then fades after two.
  const foot = document.getElementById('foot');
  let footTimer;
  const showMenu = ms => {
    clearTimeout(footTimer);
    foot.classList.remove('closed');
    if (ms) footTimer = setTimeout(() => {
      if ((mouse.matches && foot.matches(':hover')) || foot.querySelector(':focus-visible')) return;
      foot.classList.add('closed');
    }, ms);
  };
  foot.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showMenu(); });
  foot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') showMenu(2000); });
  foot.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) showMenu(); });
  foot.addEventListener('focusout', () => showMenu(2000));
  foot.addEventListener('click', () => { if (!mouse.matches) showMenu(4000); });
  // A click leaves nothing focused; otherwise the next key pressed would hold the menu or the options open.
  [fold, foot].forEach(part => part.addEventListener('click', e => { if (e.detail) e.target.closest('a, button')?.blur(); }));
  // Changing a setting brings the menu back for a moment, to show what it does there. (The accent only shows on a coloured menu.)
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.option === 'art') return;   // not in the menu
    if (button.dataset.option !== 'accent' || root.dataset.menu === 'accent') showMenu(2000);
  }));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('listing')) document.getElementById('burger').click();
  });

  // The loading screen stays for its three-second countdown, and until the fonts are in (four seconds at most).
  const wait = ms => new Promise(done => setTimeout(done, ms));
  Promise.all([wait(motion() === 'auto' ? 0 : 3000), Promise.race([document.fonts.ready, wait(4000)])]).then(() => {
    root.classList.remove('loading');
    showMenu(4000);
  });

  // Each option has a letter, shown when the pointer rests on its icon.
  addEventListener('keydown', e => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const button = buttons.find(b => b.getAttribute('aria-keyshortcuts') === e.key.toUpperCase());
    if (!button) return;
    button.click();
    if (fold.contains(button)) { open(true); closeIn(1000); }   // so that the change can be seen
  });
  addEventListener('resize', () => { if (innerWidth !== width) level(); });
}

# triplicates.meta
https://maxramsahoye.github.io/triplicates.meta

Ten sets of three concepts that form one framework. All thirty are drawn with the same ninety-nine points, or, if the reader chooses, ninety-nine squares or an engraving (`styles.js`).

It is a static site with no build step: open `index.html`, or serve the folder from any static host.

- `triplicates.js`: the terms, their subtitles and texts. Edit the wording here.
- `figures.js`: the thirty drawings, in the same order.
- `site.js`, `site.css`: the page itself.
- `fonts/`: ET Bembo (published as ET Book, MIT License) and Inter Tight (SIL Open Font License).

Each triplicate has its own link, such as `#simple-complicated-complex`. The homepage is the About page; its wording is at the end of `triplicates.js`. The left and right arrow keys move between them all. So do the number keys, matching the number in the corner of each menu item (0 for the tenth), and A for About.

The icons at the top right, some of which are tucked into the palette, switch the art style, the serif font, the dividing lines, the bands, the coloured menu, the accent colour (blue or orange) and the dark theme. The defaults (dark, no lines, no menu colour, blue, serif) are set on the `<html>` tag in `index.html`. Each also has a letter: S (art style: dots, squares or engraving), F (font), L (lines: none, connected or separate), B (bands), M (menu colour: accent, grey or none), C (accent colour) and T (theme).

The three-line icon opens the menu page (`#menu`). On wide screens the bottom menu fades after four seconds, returns on hover, and fades again two seconds after the pointer leaves; under 1100px it is replaced by a bar with the previous and next triplicates and a link to the menu page.

`cards/` holds the link preview images. Apps ignore the part of a link after `#`, so each triplicate also has a small page, such as `simple-complicated-complex/`, that carries its own preview and then opens the site at that triplicate. After changing a name or a drawing, run `node tools/cards.js` to make them again.

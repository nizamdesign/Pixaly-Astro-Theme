# Styling and theming

The theme uses plain CSS, not Tailwind:

- `src/styles/normalize.css`, `src/styles/framework.css`: base and component framework styles (`w-*` classes: navbar, dropdown, forms, background video, rich text); don't edit.
- `src/styles/pixaly.css`: all theme styles. Design tokens are CSS variables at the top (`:root { --colors--…; --font-family--… }`): the indigo brand colour, the dark blue surfaces, white text shades and the two fonts.

Imported once in `BaseLayout.astro`, bundled by Astro into one stylesheet.

## Changing colours and fonts

- Colours: edit the `--colors--*` variables in `:root` of `pixaly.css`.
- Fonts: Geist (body and headings) and Instrument Serif (the italic accent words, `.main-span`) load from Google Fonts in `BaseLayout.astro`. Change the `<link>` and the font variables together.

## Backgrounds and glows

Section glows are CSS (`.section-glow`, `.primary-glow`). The CTA and pricing star backgrounds are `cta.svg`, `CTA_star.svg` and `pricing_star.svg`, referenced from `pixaly.css` as `/images/...`.

## Breakpoints

Desktop (default), plus `min-width: 1280px`, `1440px` and `1920px` for large screens, and `max-width: 991px` (tablet), `767px` (mobile landscape), `479px` (mobile portrait). Add overrides in the matching `@media` blocks of `pixaly.css`.

## Animations

Animations come from the interaction runtime in `public/js/interactions.js`, bound to `data-w-id` attributes and the page id. Keep those attributes when editing markup. Removing an element's inline start style (`opacity:0; transform…`) makes it visible without animating. Lottie animations (`data-animation-type="lottie"`) load their JSON from `public/documents/`.

## Dark mode

The design is dark by default and has no light mode; the theme doesn't add a switch.

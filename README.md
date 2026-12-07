# Chinelo Ekenta: Order, with a little sugar

A one-page personal site built with Astro (static output, TypeScript strict, no UI framework).
Every section is an item on Chinelo's to-do list and gets ticked off as you reach it.

## Run it locally

Needs Node 22.12 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # regenerates og-image.png and icons, type-checks, then builds to dist/
npm run preview    # serves dist/ locally
```

Set `SITE_URL` to the live address before building so the canonical link, Open Graph tags and JSON-LD point at the right domain:

```bash
SITE_URL=https://www.example.com npm run build
```

## Deploy

`dist/` is plain static HTML, CSS, JS, fonts and images. It runs on any static host.

- **Airpanel (or any server with a web root):** upload the contents of `dist/` (not the folder itself) into the site's public web root, for example `public_html/`. `index.html` must sit at the top level. No server-side code, database or rewrites are needed.
- **Netlify:** `netlify.toml` is included, so importing this repository in Netlify needs no extra settings.
- **Anywhere else:** run the build and point the host at `dist/`.

## Where things live

```
src/data/        all copy (site, sections, stickers, brief, recipe, tickets, receipt, climb, saturday, kindWords, sayHi)
src/components/  one component per section, plus Header, ListOverlay, Intro, Cursor, SoundToggle, Tick and the SVG illustrations
src/scripts/     ticks.ts (section tracking), sound.ts (Web Audio), drag.ts (stickers), spinner.ts, reveal.ts
src/styles/      tokens.css, base.css, type.css
src/assets/photos/hero.jpg and brief.jpg   the two portraits (served as AVIF and WebP)
scripts/og-image.mjs   builds public/og-image.png, favicon and apple-touch-icon with sharp
```

To change a portrait, replace `src/assets/photos/hero.jpg` or `brief.jpg` with a new file of the same name and rebuild.

Copy markers in the data files: `*italic*`, `==highlighter==`, `((hand-drawn circle))`.

## Keyboard

On desktop: 1 to 9 jump to sections, M opens the list, S toggles sound, Escape closes the list.

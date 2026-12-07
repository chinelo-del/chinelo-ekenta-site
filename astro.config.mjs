import { defineConfig } from 'astro/config';

// Set SITE_URL to the live domain before building for a new host (for example Airpanel),
// so the canonical link, Open Graph URLs and JSON-LD point at the right place.
const site = process.env.SITE_URL || 'https://chinelo-ekenta.space.fast';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always', format: 'file' },
  image: { responsiveStyles: false },
  scopedStyleStrategy: 'class',
  devToolbar: { enabled: false },
});

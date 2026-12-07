// Builds public/og-image.png (1200x630), the PNG favicons and apple-touch-icon from SVG with sharp.
// Fonts are taken from the installed @fontsource packages through a temporary fontconfig file.
import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import wawoff2 from 'wawoff2';
const { decompress } = wawoff2;
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
mkdirSync(pub, { recursive: true });

const confDir = join(tmpdir(), 'chinelo-og-fonts');
const fontDir = join(confDir, 'fonts');
rmSync(confDir, { recursive: true, force: true });
mkdirSync(fontDir, { recursive: true });
// only the latin subsets, so the renderer cannot pick a symbols-only file by mistake
for (const d of ['@fontsource-variable/bodoni-moda/files', '@fontsource-variable/hanken-grotesk/files']) {
  const dir = join(root, 'node_modules', d);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) if (/(bodoni-moda-latin-standard|hanken-grotesk-latin-wght)-(normal|italic)\.woff2$/.test(f))
    writeFileSync(join(fontDir, f.replace('.woff2', '.ttf')), await decompress(readFileSync(join(dir, f))));
}
const fontDirs = [fontDir];
const conf = join(confDir, 'fonts.conf');
writeFileSync(
  conf,
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>${fontDirs
    .map((d) => `<dir>${d}</dir>`)
    .join('')}<include ignore_missing="yes">/etc/fonts/fonts.conf</include><cachedir>${confDir}</cachedir></fontconfig>`,
);
process.env.FONTCONFIG_FILE = conf;
const { default: sharp } = await import('sharp');

const heart = (x, y, s, fill) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M12 21.2c-.4 0-.8-.2-1.1-.4C6 17 2.2 13.6 2.2 9.1 2.2 6 4.6 3.6 7.5 3.6c1.9 0 3.5 1 4.5 2.5 1-1.5 2.6-2.5 4.5-2.5 2.9 0 5.3 2.4 5.3 5.5 0 4.5-3.8 7.9-8.7 11.7-.3.2-.7.4-1.1.4z"/>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4F6"/><stop offset="1" stop-color="#FBE0E7"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#s)"/>
  <circle cx="930" cy="430" r="90" fill="#FFE9A8"/>
  <path d="M0 470C120 400 240 390 340 430 440 380 560 390 700 470 760 520 780 580 790 630H0z" fill="#D9C8F5"/>
  <path d="M520 630C600 520 700 410 820 380c70-18 140 0 200 50 70 60 140 140 180 200z" fill="#F9CFD9"/>
  <ellipse cx="1004" cy="408" rx="34" ry="20" fill="#EAA7BB"/><ellipse cx="1010" cy="378" rx="22" ry="14" fill="#F3B9C8"/>
  <path d="M0 630V540c120-50 260-40 380 20 40 20 60 50 70 70z" fill="#FF7EB0" opacity=".8"/>
  <text x="96" y="250" font-family="Bodoni Moda" font-style="italic" font-weight="500" font-size="176" letter-spacing="-4" fill="#2E0F22">chinelo</text>
  ${heart(612, 208, 1.9, '#FF7EB0')}
  <text x="102" y="330" font-family="Hanken Grotesk" font-weight="600" font-size="40" fill="#5B2C45">Project Delivery Lead &amp; Web Designer</text>
  <path d="M104 352c120-8 260-10 420-4" stroke="#FF7EB0" stroke-width="5" fill="none" stroke-linecap="round"/>
</svg>`;

const icon = (size, pad = 0.18) => {
  const s = (size * (1 - pad * 2)) / 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="#F9CFD9"/>${heart(size * pad, size * pad + size * 0.02, s, '#FF7EB0')}</svg>`;
};

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(join(pub, 'og-image.png'));
await sharp(Buffer.from(icon(180, 0.16).replace(/rx="[^"]+"/, 'rx="0"'))).png().toFile(join(pub, 'apple-touch-icon.png'));
await sharp(Buffer.from(icon(32))).png().toFile(join(pub, 'favicon-32.png'));
writeFileSync(join(pub, 'favicon.svg'), icon(64).replace('width="64" height="64" ', ''));
console.log('og-image.png, apple-touch-icon.png, favicon-32.png and favicon.svg written to public/');

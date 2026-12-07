export interface Sticker {
  text: string;
  /** starting position inside the portrait stage, in percent */
  x: number;
  y: number;
  rotate: number;
  tone: 'bubblegum' | 'ballet' | 'lilac' | 'mint' | 'butter' | 'cherry' | 'plum';
  shape: 'pill' | 'tag' | 'blob' | 'star';
}

export const hello = {
  eyebrow: ['Project Delivery Lead & Web Designer', 'Seahawk Media', 'Jos, Nigeria'],
  first: 'Chinelo',
  last: 'Ekenta',
  headline: "I take websites from *we have an idea* to *we're live*, and keep everyone calm on the way.",
  support: 'WordPress, Elementor, Astro and AI-assisted builds, delivered with order and a little sugar.',
  ctaPrimary: { label: 'Read the brief', href: '#brief' },
  ctaSecondary: { label: 'Send a sweet message', href: '#say-hi' },
  note: 'psst, the stickers move.',
  tidy: 'I like things in order. Tidy up?',
  tidied: 'Much better.',
  stickersSentence: 'Stickers around the portrait read: ',
  portraitAlt: 'Chinelo Ekenta smiling, in a portrait photograph',
};

export const stickers: Sticker[] = [
  { text: 'Order', x: -6, y: 6, rotate: -9, tone: 'bubblegum', shape: 'star' },
  { text: 'WordPress', x: 64, y: 2, rotate: 7, tone: 'lilac', shape: 'pill' },
  { text: 'Elementor', x: -14, y: 30, rotate: 5, tone: 'mint', shape: 'tag' },
  { text: 'Astro', x: 78, y: 22, rotate: -6, tone: 'plum', shape: 'blob' },
  { text: 'Claude Code', x: 70, y: 44, rotate: 8, tone: 'butter', shape: 'pill' },
  { text: 'QA queen', x: -10, y: 52, rotate: -7, tone: 'cherry', shape: 'tag' },
  { text: 'Jos girl', x: 76, y: 64, rotate: -4, tone: 'ballet', shape: 'blob' },
  { text: 'Brief writer', x: -12, y: 74, rotate: 6, tone: 'lilac', shape: 'pill' },
  { text: 'Plain-English SEO', x: 46, y: 84, rotate: -5, tone: 'mint', shape: 'pill' },
  { text: 'Good cook (quarterly)', x: 2, y: 92, rotate: 4, tone: 'butter', shape: 'tag' },
];

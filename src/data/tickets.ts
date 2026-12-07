export interface Ticket {
  table: string;
  title: string;
  detail: string;
  stamp: string;
}

export const rail = {
  heading: 'On the rail',
  intro: 'Real orders from my kitchen. Names kept off the tickets, because client work belongs to clients.',
  swipe: 'swipe for more',
  prev: 'Previous ticket',
  next: 'Next ticket',
  trackLabel: 'Order tickets. Use the arrow keys to scroll.',
};

export const tickets: Ticket[] = [
  { table: 'TABLE 01', title: 'A jewellery shop.', detail: 'WooCommerce, with a lot of sparkle and a fast checkout.', stamp: 'IN THE OVEN' },
  { table: 'TABLE 02', title: 'A five-page telemedicine site.', detail: 'Built with Elementor and an AI-assisted workflow.', stamp: 'PLATED' },
  { table: 'TABLE 03', title: 'A trail race series.', detail: 'Race pages that all pull from one tidy data system.', stamp: 'IN THE OVEN' },
  { table: 'TABLE 04', title: 'A medical textbook site.', detail: 'A big rebuild where structure matters more than sparkle.', stamp: 'PREPPING' },
  { table: 'TABLE 05', title: 'A wills and trusts firm in the UK.', detail: 'Quiet, trustworthy and written in British English.', stamp: 'IN THE OVEN' },
  { table: 'TABLE 06', title: "A therapist's practice.", detail: 'Calm copy and a clear next step on every page.', stamp: 'PLATED' },
  { table: 'TABLE 07', title: 'A credentialing software brand.', detail: 'Three homepage directions to choose from.', stamp: 'PLATED' },
  { table: 'TABLE 08', title: 'Pre-launch QA on dozens of sites.', detail: 'Broken links are scared of me.', stamp: 'ALWAYS ON' },
];

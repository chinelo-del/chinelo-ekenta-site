export const site = {
  name: 'Chinelo Ekenta',
  firstName: 'Chinelo',
  lastName: 'Ekenta',
  role: 'Project Delivery Lead & Web Designer',
  company: 'Seahawk Media',
  locality: 'Jos',
  country: 'Nigeria',
  email: 'chineloekenta65@gmail.com',
  mailSubject: 'Hello from your website',
  linkedin: 'https://www.linkedin.com/in/chinelo-ekenta/',
  linkedinRecommendations: 'https://www.linkedin.com/in/chinelo-ekenta/details/recommendations/',
  x: 'https://x.com/ResoluteAda',
  xHandle: '@ResoluteAda',
  meta: {
    title: 'Chinelo Ekenta · Project Delivery Lead & Web Designer',
    description:
      'Chinelo Ekenta runs client website projects end to end at Seahawk Media: WordPress, Astro and AI-assisted builds, delivered with order and a little sugar.',
    ogImage: '/og-image.png',
    ogAlt: 'The chinelo. wordmark above the words Project Delivery Lead & Web Designer, with a pink hill horizon.',
  },
  ui: {
    skip: 'Skip to content',
    myList: 'My list',
    soundOff: 'Sound off',
    soundOn: 'Sound on',
    progress: (n: number, total: number) => `${n} of ${total} ticked`,
    listTitle: 'My list',
    listClose: 'Close list',
    shortcuts: 'KEYS 1 TO 9 JUMP · M OPENS THIS LIST · S TOGGLES SOUND · ESC CLOSES',
    backToTop: 'Back to the top',
  },
} as const;

export const intro = {
  title: "Today's list:",
  lines: ['wake up', 'ship a website', 'meet you'],
  withSound: "Let's begin, with sound",
  quietly: 'Begin quietly',
  skip: 'Skip',
};

export const footer = {
  middle: 'Designed with order and a little sugar in Jos. Built with Astro.',
  copyright: '© 2026 Chinelo Ekenta',
  allDone: 'All done. 9 of 9 ticked. You are officially organised.',
  climbBack: 'Climb back up',
};

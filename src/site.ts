// Everything the site says about you lives here.
// YEARS, INDUSTRY and the experience list are still to fill in from LinkedIn. While empty,
// the dev server shows a highlighted placeholder and the published site hides them.

export const NAME = 'G Fernandez';
export const ROLE = 'Software engineer';
export const LINKEDIN = 'https://www.linkedin.com/in/gcvfernandez/';
export const YEARS = ''; // e.g. '5'
export const INDUSTRY = ''; // the industry you want to lead with
export const GITHUB = 'https://github.com/gcvfernandez';

export const STACK = ['TypeScript', 'Node', 'Python', 'Java', 'PostgreSQL', 'Next.js', 'Swift', 'n8n', 'Google Cloud'];

export const codexo = {
  name: 'Codexo Digital',
  role: 'Founder',
  line: 'Software development studio. Custom software for growing businesses, AI-ready from day one.',
  url: 'https://codexodigital.com',
  services: ['Custom software', 'Payroll and HR systems', 'Integrations and automation', 'AI features', 'Hosting and support'],
};

// Fill from LinkedIn, newest first.
export type Role = { title: string; company: string; dates: string; summary?: string };
export const experience: Role[] = [];

export type Project = {
  name: string;
  line: string;
  status: string;
  image: string;
  alt: string;
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: 'Tuck',
    line: 'Focus app for iPhone and Mac. Your apps lock at your desk and unlock when you walk away.',
    status: 'On the App Store',
    image: '/assets/work/tuck.jpg',
    alt: 'Tuck on a MacBook and an iPhone, with the hedgehog mascot',
    link: { href: 'https://www.tuckapp.live', label: 'tuckapp.live' },
  },
  {
    name: 'Kubri',
    line: 'Type a scene and get a 3D blockout you can direct, for iPhone and iPad.',
    status: 'In development',
    image: '/assets/work/kubri.jpg',
    alt: 'A Kubri blockout: two clay figures at a doorway',
  },
  {
    name: "Cookie's Cards",
    line: 'A gift app: tap a printed NFC card to open one memory of Cookie a day.',
    status: 'Personal project',
    image: '/assets/work/cookie-cards.jpg',
    alt: "The printed Cookie's Cards card next to the app's open-a-pack screen",
    link: { href: 'https://github.com/gcvfernandez/cookie-cards', label: 'GitHub' },
  },
  {
    name: 'Project Hub',
    line: 'Local dashboard that shows which of your projects aren’t backed up to GitHub.',
    status: 'Open source',
    image: '/assets/work/project-hub.jpg',
    alt: 'Project Hub listing demo projects with their git status',
    link: { href: 'https://github.com/gcvfernandez/project-hub', label: 'GitHub' },
  },
];

export const more = [
  { name: 'telegram-expense-bot', body: 'Telegram bot that logs expenses to Google Sheets.', href: 'https://github.com/gcvfernandez/telegram-expense-bot' },
  { name: 'logo-formatter-tool', body: 'Crops and resizes logos to brand specs in the browser.', href: 'https://github.com/gcvfernandez/logo-formatter-tool' },
  { name: 'cloud-nlp-sentiment-analysis', body: 'Review sentiment scoring with Google Cloud Natural Language.', href: 'https://github.com/gcvfernandez/cloud-nlp-sentiment-analysis' },
  { name: 'koba_eats', body: 'Swipe on restaurants with friends to decide where to eat.', href: 'https://github.com/gcvfernandez/koba_eats', earlier: true },
  { name: 'mobile-movie-app', body: 'Movie browser on the TMDB API. Learning project.', href: 'https://github.com/gcvfernandez/mobile-movie-app', earlier: true },
];

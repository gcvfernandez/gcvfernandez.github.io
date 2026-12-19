// Everything the site says about you lives here.
// Two details are still to fill in: LINKEDIN and YEARS. While they are empty,
// the dev server shows a highlighted placeholder and the published site hides them.

export const NAME = 'G Fernandez';
export const ROLE = 'Software engineer';
export const LINKEDIN = ''; // e.g. 'https://www.linkedin.com/in/your-name'
export const YEARS = ''; // e.g. '5'
export const GITHUB = 'https://github.com/gcvfernandez';

export const STACK = ['Swift', 'SwiftUI', 'TypeScript', 'Next.js', 'Node', 'Python', 'PostgreSQL', 'n8n', 'Google Cloud'];

export type Work = {
  name: string;
  line: string;
  body: string;
  status: string;
  image: string;
  alt: string;
  link?: { href: string; label: string };
  stack: string[];
};

export const apps: Work[] = [
  {
    name: 'Tuck',
    line: 'Apps lock at your desk. Walk away and they unlock.',
    body: 'A focus app for iPhone and Mac. Pick the apps that pull you away, start a session on your Mac, and they stay locked on your iPhone while it’s at your desk.',
    status: 'Free on the App Store and Mac App Store',
    image: '/assets/work/tuck.jpg',
    alt: 'Tuck on a MacBook and an iPhone, with the hedgehog mascot',
    link: { href: 'https://www.tuckapp.live', label: 'Visit tuckapp.live' },
    stack: ['Swift', 'SwiftUI', 'Screen Time APIs'],
  },
  {
    name: 'Kubri',
    line: 'Type a scene. Direct it in 3D.',
    body: 'An iPhone and iPad app that turns a typed scene into a clay blockout you can direct: people walk, sit and use props, framed with four cameras, then handed off to AI video.',
    status: 'In development',
    image: '/assets/work/kubri.jpg',
    alt: 'A Kubri blockout: two clay figures at a doorway',
    stack: ['Swift', 'RealityKit'],
  },
];

export const projects: Work[] = [
  {
    name: "Cookie's Cards",
    line: 'One memory a day, opened with a tap.',
    body: 'A personal project, made as a gift: family and friends tap a printed NFC card and open one memory of Cookie a day, with a cartoon front drawn by Gemini and the real photo or video on the back.',
    status: 'Personal project',
    image: '/assets/work/cookie-cards.jpg',
    alt: "The printed Cookie's Cards card next to the app's open-a-pack screen",
    link: { href: 'https://github.com/gcvfernandez/cookie-cards', label: 'View on GitHub' },
    stack: ['Node', 'PostgreSQL', 'Gemini', 'NFC'],
  },
  {
    name: 'Project Hub',
    line: 'Know what’s backed up, at a glance.',
    body: 'A local dashboard for your projects folder: what’s safe on GitHub and what isn’t, clean-up advice, a board and todos. Zero dependencies.',
    status: 'Open source',
    image: '/assets/work/project-hub.jpg',
    alt: 'Project Hub listing demo projects with their git status',
    link: { href: 'https://github.com/gcvfernandez/project-hub', label: 'View on GitHub' },
    stack: ['Node', 'JavaScript', 'git', 'GitHub CLI'],
  },
];

export const more = [
  { name: 'telegram-expense-bot', body: 'Text a Telegram bot, and the expense lands in Google Sheets under the right month.', href: 'https://github.com/gcvfernandez/telegram-expense-bot' },
  { name: 'logo-formatter-tool', body: 'Auto-crops, resizes and pads logos to brand specs, right in the browser.', href: 'https://github.com/gcvfernandez/logo-formatter-tool' },
  { name: 'cloud-nlp-sentiment-analysis', body: 'Scores customer reviews with the Google Cloud Natural Language API.', href: 'https://github.com/gcvfernandez/cloud-nlp-sentiment-analysis' },
  { name: 'koba_eats', body: 'Expo app for deciding where to eat: swipe on restaurants, with filters and group sessions.', href: 'https://github.com/gcvfernandez/koba_eats', earlier: true },
  { name: 'mobile-movie-app', body: 'Expo movie browser on the TMDB API. A learning project.', href: 'https://github.com/gcvfernandez/mobile-movie-app', earlier: true },
];

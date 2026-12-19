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
    line: 'Your apps lock at your desk and unlock when you walk away.',
    body: 'A focus app for iPhone and Mac. You pick the apps you open when you should be working, start a session on your Mac, and Tuck keeps them locked on your iPhone while it sits on your desk.',
    status: 'Free on the App Store and Mac App Store',
    image: '/assets/work/tuck.jpg',
    alt: 'Tuck on a MacBook and an iPhone, with the hedgehog mascot',
    link: { href: 'https://www.tuckapp.live', label: 'Visit tuckapp.live' },
    stack: ['Swift', 'SwiftUI', 'Screen Time APIs'],
  },
  {
    name: 'Kubri',
    line: 'Type a scene and direct it in 3D.',
    body: 'You type a scene into this iPhone and iPad app and get a clay blockout of it. Your figures walk, sit and use props, and you frame the shots with four cameras before you hand the result to an AI video model.',
    status: 'In development',
    image: '/assets/work/kubri.jpg',
    alt: 'A Kubri blockout: two clay figures at a doorway',
    stack: ['Swift', 'RealityKit'],
  },
];

export const projects: Work[] = [
  {
    name: "Cookie's Cards",
    line: 'Tap the card and you open one memory a day.',
    body: 'I made this as a gift. Family and friends tap a printed NFC card to open one memory of Cookie a day. Gemini draws the cartoon on the front, and the real photo or video sits on the back.',
    status: 'Personal project',
    image: '/assets/work/cookie-cards.jpg',
    alt: "The printed Cookie's Cards card next to the app's open-a-pack screen",
    link: { href: 'https://github.com/gcvfernandez/cookie-cards', label: 'View on GitHub' },
    stack: ['Node', 'PostgreSQL', 'Gemini', 'NFC'],
  },
  {
    name: 'Project Hub',
    line: 'See which projects you’d lose if your laptop died.',
    body: 'It scans your projects folder and your GitHub account, flags the work you haven’t pushed, and hands you the commands to back it up. It runs on Node with zero dependencies.',
    status: 'Open source',
    image: '/assets/work/project-hub.jpg',
    alt: 'Project Hub listing demo projects with their git status',
    link: { href: 'https://github.com/gcvfernandez/project-hub', label: 'View on GitHub' },
    stack: ['Node', 'JavaScript', 'git', 'GitHub CLI'],
  },
];

export const more = [
  { name: 'telegram-expense-bot', body: 'You text the bot an expense, and it adds a row to that month’s tab in Google Sheets.', href: 'https://github.com/gcvfernandez/telegram-expense-bot' },
  { name: 'logo-formatter-tool', body: 'Crops, resizes and pads a logo to your brand’s sizes in the browser.', href: 'https://github.com/gcvfernandez/logo-formatter-tool' },
  { name: 'cloud-nlp-sentiment-analysis', body: 'Scores a file of customer reviews with the Google Cloud Natural Language API.', href: 'https://github.com/gcvfernandez/cloud-nlp-sentiment-analysis' },
  { name: 'koba_eats', body: 'You and your friends swipe on restaurants until you agree where to eat.', href: 'https://github.com/gcvfernandez/koba_eats', earlier: true },
  { name: 'mobile-movie-app', body: 'I built this movie browser on the TMDB API while I learned Expo.', href: 'https://github.com/gcvfernandez/mobile-movie-app', earlier: true },
];

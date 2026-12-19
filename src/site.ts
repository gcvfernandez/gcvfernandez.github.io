// Everything the site says about you lives here.

export const NAME = 'Gian Fernandez';
export const ROLE = 'Payments tech lead';
export const EMPLOYER = 'Google Operations Center';
export const WORKED_AT = ['Google Operations Center', 'Albertsons Companies', 'Deltek'];
export const HEADLINE =
  'I’ve spent 6+ years in payments and now lead a 13-person team that brings new payment partners onto Google’s payments platform, behind products like Play and YouTube. I also run Codexo Digital, a software studio for growing businesses.';
export const LINKEDIN = 'https://www.linkedin.com/in/gcvfernandez/';
export const GITHUB = 'https://github.com/gcvfernandez';

export const STACK = ['Java', 'REST APIs', 'TypeScript', 'Node', 'Python', 'PostgreSQL', 'Next.js', 'Selenium', 'n8n', 'Google Cloud'];

export const codexo = {
  name: 'Codexo Digital',
  role: 'Founder',
  line: 'Software development studio. Custom software for growing businesses, AI-ready from day one.',
  url: 'https://codexodigital.com',
  services: ['Custom software', 'Payroll and HR systems', 'Integrations and automation', 'AI features', 'Hosting and support'],
};

export type Project = {
  name: string;
  line: string;
  body: string;
  points: string[];
  status: string;
  stack: string[];
  image: string;
  alt: string;
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: 'Tuck',
    line: 'A focus app for iPhone and Mac.',
    body: 'Start a session on your Mac and the apps you picked stay locked on your iPhone while it sits at your desk. Walk away from your desk and they unlock.',
    points: ['Native iPhone and Mac apps that share one session', 'App blocking through Apple’s Screen Time frameworks', 'Live Activity timer on the iPhone Lock Screen'],
    status: 'Free on the App Store and Mac App Store',
    stack: ['Swift', 'SwiftUI', 'Screen Time API'],
    image: '/assets/work/tuck.jpg',
    alt: 'Tuck on a MacBook and an iPhone, with the hedgehog mascot',
    link: { href: 'https://www.tuckapp.live', label: 'tuckapp.live' },
  },
  {
    name: 'Kubri',
    line: 'Type a scene and direct it in 3D.',
    body: 'Kubri turns a typed scene into a clay blockout on iPhone and iPad. Figures walk, sit and use props, and you frame the shots with four cameras before you hand them to an AI video model.',
    points: ['Scene planner that turns a story into exact blocking', 'Motion library for walking, sitting and prop use', 'RealityKit stage with four cameras'],
    status: 'In development',
    stack: ['Swift', 'RealityKit', 'TypeScript'],
    image: '/assets/work/kubri.jpg',
    alt: 'A Kubri blockout: two clay figures at a doorway',
  },
  {
    name: "Cookie's Cards",
    line: 'A gift app: one memory of Cookie a day.',
    body: 'Family and friends tap a printed NFC card to open one memory a day. Gemini draws the cartoon on the front, and the real photo or video sits on the back.',
    points: ['Daily draw per person, with no duplicates', 'Admin studio for uploads, cartoons and titles', 'Printed card with an NFC sticker'],
    status: 'Personal project',
    stack: ['Node', 'Express', 'PostgreSQL', 'Gemini'],
    image: '/assets/work/cookie-cards.jpg',
    alt: "The printed Cookie's Cards card next to the app's open-a-pack screen",
    link: { href: 'https://github.com/gcvfernandez/cookie-cards', label: 'GitHub' },
  },
  {
    name: 'Project Hub',
    line: 'See which projects you’d lose if your laptop died.',
    body: 'A local dashboard for your projects folder. It checks every repo against GitHub and shows the work you haven’t pushed, with the commands to back it up.',
    points: ['Git status, remotes and unpushed commits for every folder', 'Board, todos and notes per project', 'Zero dependencies, runs on localhost'],
    status: 'Open source',
    stack: ['Node', 'JavaScript', 'GitHub CLI'],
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

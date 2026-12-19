// Everything the site says about you lives here.
// Experience comes from LinkedIn (linkedin.com/in/gcvfernandez), newest first.

export const NAME = 'G Fernandez';
export const ROLE = 'Software engineer';
export const LINKEDIN = 'https://www.linkedin.com/in/gcvfernandez/';
export const YEARS = '6+';
export const INDUSTRY = 'Payments integrations at Google Operations Center';
export const GITHUB = 'https://github.com/gcvfernandez';

export const STACK = ['Java', 'REST APIs', 'TypeScript', 'Node', 'Python', 'PostgreSQL', 'Next.js', 'Selenium', 'n8n', 'Google Cloud'];

export const codexo = {
  name: 'Codexo Digital',
  role: 'Founder',
  line: 'Software development studio. Custom software for growing businesses, AI-ready from day one.',
  url: 'https://codexodigital.com',
  services: ['Custom software', 'Payroll and HR systems', 'Integrations and automation', 'AI features', 'Hosting and support'],
};

// Fill from LinkedIn, newest first.
export type Role = { title: string; company: string; dates: string; summary?: string };
export const experience: Role[] = [
  { title: 'Founder', company: 'Codexo Digital', dates: 'Jun 2026 – Present', summary: 'Software development studio building custom software, payroll and HR systems, and integrations.' },
  { title: 'Technical Lead, 1P/3P Payments Integrations', company: 'Google Operations Center', dates: 'May 2026 – Present', summary: 'Lead a team of technical analysts who onboard new payment partners and configure monetization for Google products.' },
  { title: 'Tech Process Specialist, Google Standard Payments', company: 'Google Operations Center', dates: 'Sep 2024 – May 2026', summary: 'Led a team integrating third-party payment processors for Play, YouTube, Ads, Cloud, Workspace and other Google products.' },
  { title: 'Tech Process Senior Associate, Payments Operations APAC & EMEA', company: 'Google Operations Center', dates: 'Mar 2022 – Sep 2024', summary: 'Onboarded new forms of payment (tokenized, cash, card and banking) to Google Standard Payments, and helped launch the company’s first RPA project, which cut MTRT cost by 40%.' },
  { title: 'Associate Quality Engineer', company: 'Deltek', dates: 'Aug 2021 – Mar 2022', summary: 'Wrote test automation for Deltek Talent Management that cut manual test-data setup time by up to 98%.' },
  { title: 'Associate Software Engineer', company: 'Safeway Philtech', dates: 'May 2020 – Aug 2021', summary: 'Supported the loyalty and digital offers platform for Albertsons and Safeway supermarkets in the US.' },
  { title: 'Automation Cadet (internship)', company: 'Deltek', dates: 'Oct 2019 – Mar 2020' },
];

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

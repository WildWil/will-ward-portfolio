// Every fact the pages share. Change it here and it changes everywhere.
export const phone = { tel: '+18439014691', shown: '843-901-4691' };
export const email = 'warwil533@gmail.com';

// "?&body=" is the form both iPhone and Android accept.
export const sms = (words) => `sms:${phone.tel}?&body=${encodeURIComponent(words)}`;

// What the Text button starts the message with, unless a page has its own.
export const hello = 'Hi Will, I found your website.';

export const links = {
  google: 'https://share.google/nxhCQB9l7DoTD76EQ',
  linkedin: 'https://www.linkedin.com/in/william-ward-8a24b33a4/',
  instagram: 'https://www.instagram.com/will.240sx/',
  nextdoor: 'https://nextdoor.com/profile/01KfmYx2Xg9G9ywT4',
  github: 'https://github.com/WildWil',
  hardware: 'https://www.youtube.com/@WillHardware',
  garage: 'https://www.youtube.com/@WillWardo',
  piShort: 'https://www.youtube.com/shorts/gbg5mz-HSvY',
  enginePull: 'https://youtu.be/yJVUKEMYEjo',
};

export const pages = [
  { href: '/websites/', name: 'Websites' },
  { href: '/computer-help/', name: 'Computer help' },
  { href: '/marketing/', name: 'Marketing' },
  { href: '/about/', name: 'About' },
];

export const tiers = [
  {
    name: 'Starter', price: '$299', unit: 'one-time',
    say: 'A clean, professional presence for a new business.',
    short: '3 pages for a new business.',
    has: ['3 pages (Home, About, Contact)', 'Mobile-friendly design', 'Contact info + Google Maps', 'Ready in about 1 week'],
  },
  {
    name: 'Standard', price: '$549', unit: 'one-time', tag: 'Most popular',
    say: 'More room for services, photos, and getting found on Google.',
    short: 'Up to 5 pages, a contact form, and a photo gallery.',
    has: ['Up to 5 pages', 'Contact form', 'Photo gallery', 'Basic SEO setup', 'Ready in 1 to 2 weeks'],
  },
  {
    name: 'Custom', price: '$899+', unit: 'starting at',
    say: 'Booking, online store, or custom features built to fit.',
    short: 'Booking, online store, or custom features built to fit.',
    has: ['Unlimited pages', 'Online booking or store', 'Custom functionality', 'Priority support'],
  },
];

export const carePlan = {
  name: 'Care Plan', price: '$30/mo', unit: 'optional add-on',
  say: 'Domain, SSL, small content updates, and ongoing maintenance after launch.',
};

export const steps = [
  {
    name: 'Tell me about your business',
    say: 'We chat by text, call, or email. You tell me what you do, who your customers are, and what you need the site to accomplish. I’ll ask questions until I have a clear picture.',
  },
  {
    name: 'I design and build it',
    say: 'I put together a custom design and build it from scratch. You get a preview link to review before anything goes live.',
  },
  {
    name: 'Your site goes live',
    say: 'Once you’re happy, I launch the site and hand over everything you need: your domain, your files, your login. No lock-in.',
  },
];

export const repairs = [
  {
    name: 'Drop-off repair',
    say: 'Bring in your laptop or desktop and I’ll diagnose and fix it. Virus removal, overheating, slow performance, hardware issues.',
    short: 'Bring in your laptop or desktop and I’ll diagnose and fix it.',
  },
  {
    name: 'Remote support',
    say: 'Screen share and I’ll fix it without you leaving the house. Good for software problems, setup help, and anything that doesn’t need a physical fix.',
    short: 'Screen share and I’ll fix it without you leaving the house.',
  },
  {
    name: 'Upgrades',
    say: 'Add more RAM, swap to an SSD, or speed up an older machine. Most upgrades take an hour and make a noticeable difference.',
    short: 'Add more RAM, swap to an SSD, or speed up an older machine.',
  },
];

// Google reviews, as they were on the old site. Never reword them.
export const reviews = [
  { name: 'Linda Kaufmann', text: 'Will is brilliant, polite, and extremely knowledgeable. He patiently makes sure you understand what he’s doing. The most informed and reasonably priced repair technician in Mount Pleasant, and he is quick, very quick. I highly recommend him.' },
  { name: 'Ben Mueller', text: 'Will is a very professional and hard working individual. I strongly recommend him to anyone with computer troubles, from small problems like WiFi not working to big things like putting a computer together. He is honest with everything and prices accordingly.' },
  { name: 'Betsy Karpf', text: 'Will is a skilled and knowledgeable computer specialist. He recently shredded some old hard drives for us using state of the art technology. His services are reasonably priced. We highly recommend Will for all your computer needs.' },
  { name: 'Robert Baldwin', text: 'Reasonable price. Fixed a finicky printer in record time. Highly recommend!' },
  { name: 'Aiden Stokes', text: 'Will is very reliable.' },
  { name: 'Jacob Watts', text: 'Very good business. Will is such a nice kid.' },
];

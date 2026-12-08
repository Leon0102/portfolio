// All the words and links on the page live here.
const shot = (name) => `${import.meta.env.BASE_URL}shots/${name}.jpg`;

export const cv = `${import.meta.env.BASE_URL}CV-NguyenLeHoangLinh.pdf`;
export const email = 'linhnlh2001@gmail.com';
export const github = 'https://github.com/Leon0102';

export const heroShots = [shot('deskquant-watch'), shot('cay-but-chi'), shot('leonia')];

export const stats = [
  { to: 2, label: 'products live' },
  { to: 5, label: 'client platforms' },
  { to: 4, label: 'years shipping' },
];

export const band = [
  'NestJS / GraphQL federation / Kafka / PostgreSQL / Redis / Elasticsearch / gRPC / RabbitMQ /',
  'React / Next.js / Angular / Tailwind / TanStack / Docker / nginx / Playwright /',
];

export const products = [
  {
    name: 'Leonia',
    status: 'Live',
    desc: 'Three small tools for shops and creators who have no designer: a link-in-bio page that takes VietQR payments, a 5-second promo video maker for Reels and TikTok, and a finder that reads the colors and fonts of any website. In English and Vietnamese.',
    built: 'Hub, three apps, email-code sign-in, a one-time pass paid by bank transfer or card, licenses issued by webhook, an admin page, end-to-end tests in CI.',
    stack: ['Next.js 16', 'React 19', 'Vite', 'Tailwind 4', 'Node + SQLite', 'Docker', 'Playwright'],
    href: 'https://leonia.page',
    link: 'leonia.page',
    screens: [
      { tab: 'Home', url: 'leonia.page', src: shot('leonia'), alt: 'Leonia home page: Make your shop look like a real brand' },
      { tab: 'Page', url: 'page.leonia.page', src: shot('leonia-page'), alt: 'Leonia Page, the link-in-bio builder' },
      { tab: 'Clip', url: 'clip.leonia.page', src: shot('leonia-clip'), alt: 'Leonia Clip, the promo video maker' },
      { tab: 'Look', url: 'look.leonia.page', src: shot('leonia-look'), alt: 'Leonia Look, the color and font finder' },
    ],
  },
  {
    name: 'DeskQuant',
    status: 'Live, being reworked',
    warn: true,
    dark: true,
    desc: 'Two tools for SaaS teams. Watch checks competitor pricing pages on a schedule and sends only the lines that changed. AI audits how a site shows up in AI search and writes the fixes.',
    built: 'A NestJS API with scheduled crawls and page diffing, a Next.js front end served on three subdomains, plans and billing, a help chat that answers from the docs, backups and uptime checks.',
    stack: ['NestJS 12', 'Next.js 16', 'PostgreSQL 16', 'Python', 'Docker', 'Cloudflare'],
    href: 'https://deskquant.online',
    link: 'deskquant.online',
    screens: [
      { tab: 'Watch', url: 'watch.deskquant.online', src: shot('deskquant-watch'), alt: 'DeskQuant Watch: get told when a competitor changes their pricing page' },
      { tab: 'AI', url: 'ai.deskquant.online', src: shot('deskquant-ai'), alt: 'DeskQuant AI, the AI search audit' },
      { tab: 'Overview', url: 'deskquant.online', src: shot('deskquant'), alt: 'DeskQuant overview page' },
    ],
  },
];

export const pages = [
  {
    name: 'Cây Bút Chì, bookstore and café',
    desc: 'A two-branch bookshop in Da Nang. Brand story, shelves, an interactive drinks menu, directions for each branch, in Vietnamese and English, with a dark mode.',
    stack: ['Next.js 15', 'React 19'],
    href: 'https://caybutchi.vercel.app/en',
    cta: 'Visit',
    src: shot('cay-but-chi'),
  },
  {
    name: 'Mềm, a squishy you can squeeze',
    desc: 'A 3D toy in the browser. Pick a shape and a material, then pull, poke or press it and watch it spring back with soft-body physics.',
    stack: ['React Three Fiber', 'Three.js', 'Vite'],
    href: 'https://mem-squishy.vercel.app',
    cta: 'Try it',
    src: shot('mem-squishy'),
  },
];

export const clients = [
  {
    name: 'IMB',
    what: 'Product platform for beauty clinics and hospitals',
    tag: 'Savvycom',
    did: [
      'Federated GraphQL API: an Apollo gateway in front of NestJS services for identity, content, media and search.',
      'Search service on Elasticsearch, with Kafka events between services.',
      'Media pipeline with FFmpeg and Sharp, queued through Redis.',
      'React 18 admin console for hospitals, products and content moderation.',
    ],
    stack: ['NestJS', 'Apollo Federation', 'PostgreSQL', 'Prisma', 'Elasticsearch', 'Kafka', 'Redis', 'React 18'],
  },
  {
    name: 'GGT',
    what: 'Vehicle marketplace with payments and chat',
    tag: 'Enlab',
    did: [
      'Modular REST API in NestJS with CQRS: auth, KYC, payments and chat.',
      'Omise checkout with webhooks, plus Twilio and Firebase notifications.',
      'Real-time messaging on Socket.IO and Prometheus metrics.',
      'Admin console in React 19 with TanStack Router, Query and Table.',
    ],
    stack: ['NestJS', 'PostgreSQL', 'TypeORM', 'Redis', 'Socket.IO', 'React 19', 'AWS S3', 'GitLab CI'],
  },
  {
    name: 'MEP',
    what: 'Platform for delivering educational content',
    tag: 'Microservices',
    did: [
      'Domain-driven design across services in a Turbo monorepo.',
      'IAM service, with authorization enforced at the Kong gateway.',
      'gRPC and RabbitMQ between services, Redis for hot data.',
    ],
    stack: ['NestJS', 'gRPC', 'RabbitMQ', 'Redis', 'PostgreSQL', 'Kong'],
  },
  {
    name: 'Link-in-bio builder',
    what: 'Quick website builder for creators',
    tag: 'Full stack',
    did: [
      'CMS API and its Angular interface.',
      'Sign-in with Google and Facebook, password reset, roles.',
      'Visitor counting and push notifications from the CMS.',
    ],
    stack: ['NestJS', 'Angular', 'PostgreSQL', 'Firebase', 'AWS S3, SES, Beanstalk'],
  },
  {
    name: 'EGP',
    what: 'App backend for an R/C hobby store in Hong Kong',
    tag: 'Backend',
    did: [
      'Set up the NestJS code base for users, challenges, activities, vehicles and a marketplace.',
      'Worked with the web and mobile developers on API integration.',
    ],
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'Redis', 'PostgreSQL'],
  },
];

export const path = [
  {
    when: '05/2024 to now',
    title: 'Full-stack developer, Savvycom Software',
    text: 'GraphQL federation, Kafka and Elasticsearch services, and React admin consoles for medical, beauty and education products.',
  },
  {
    when: '05/2022 to 05/2024',
    title: 'Full-stack developer, Enlab Software',
    text: 'Marketplace MVPs: payment webhooks, Socket.IO chat, PostgreSQL schemas and the React front ends on top.',
  },
  {
    when: '09/2019 to 06/2023',
    title: 'B.Sc. Information Technology, Da Nang University of Technology',
    text: 'GPA 3.52.',
  },
];

export const kit = [
  { name: 'Backend', text: 'NestJS, Node.js, .NET 8, REST, GraphQL federation, gRPC, Kafka, RabbitMQ, domain-driven design' },
  { name: 'Front end', text: 'React, Next.js, Angular, TanStack, Tailwind, shadcn/ui, Material UI' },
  { name: 'Data', text: 'PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, Prisma, TypeORM' },
  { name: 'Shipping', text: 'Docker, Linux, nginx, AWS, Cloudflare, GitLab CI, GitHub Actions, Jest, Playwright, Cypress' },
];

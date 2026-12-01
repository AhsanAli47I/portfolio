// ── Projects ──────────────────────────────────────────────────────────────────
// s: 'pub' | 'priv' | 'wip' | 'demo'
// group: 'Career' | 'Personal'
export const PROJECTS = [
  {
    t: 'Tcheede',
    cat: 'Web App / E-commerce',
    group: 'Career',
    s: 'pub',
    l: 'Public',
    d: 'Multi-store e-commerce platform with a web panel where multiple stores are managed in one system.',
    stack: ['Node.js', 'EJS', 'PostgreSQL'],
    link: 'https://tcheede.com',
    vid: '',
    short: 0,
  },
  {
    t: 'SuperCoin',
    cat: 'Web App / Trading Simulator',
    group: 'Personal',
    s: 'demo',
    l: 'Demo',
    d: 'Demo trading platform where students learn and practice trading without using real assets.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: 'https://supercoin.trade/',
    vid: '',
    short: 0,
  },
  {
    t: 'Tcheede App',
    cat: 'Mobile App',
    group: 'Career',
    s: 'pub',
    l: 'Live',
    d: 'Mobile app for the Tcheede platform, connected to the Node.js backend.',
    stack: ['React Native', 'Node.js', 'PostgreSQL'],
    link: 'https://play.google.com/store/apps/details?id=com.tcheede',
    vid: '',
    short: 0,
  },
  {
    t: 'MS Traders',
    cat: 'Web App / Business',
    group: 'Career',
    s: 'pub',
    l: 'Live',
    d: 'Business website for MS Traders, built and deployed with a custom domain.',
    stack: ['WordPress', 'Cloud Hosting'],
    link: 'https://ms-traders.pk',
    vid: '',
    short: 0,
  },
];

// ── Tools marquee ──────────────────────────────────────────────────────────────
export const TOOLS = [
  'MongoDB', 'Express', 'React', 'Node.js', 'Laravel', 'PHP',
  'JavaScript', 'React Native', 'Supabase', 'PostgreSQL', 'MySQL',
  'WordPress', 'EJS', 'AWS', 'Cloud Hosting', 'REST APIs',
  'Git', 'GitHub', 'Postman',
];

// ── Console lines ──────────────────────────────────────────────────────────────
export const CP = [
  ['init-project --stack mern', 'Backend scaffolded. Database connected. Ready to build.'],
  ['build --target mobile', 'React Native app compiled. API connected.'],
  ['deploy --env production', 'Cloud server configured. Domain, DNS and SSL set. Live.'],
  ['status', 'All systems running. Monitoring active.'],
];

// ── JD matcher keywords ────────────────────────────────────────────────────────
export const SKS = [
  'node.js', 'express', 'react', 'mongodb', 'laravel', 'php',
  'react native', 'postgresql', 'mysql', 'supabase', 'aws',
  'rest api', 'api', 'javascript', 'wordpress', 'git',
  'cloud hosting', 'full-stack', 'backend', 'frontend', 'sql',
  'ejs', 'web development', 'mobile app', 'deployment',
  'domain', 'dns', 'ssl',
];

// ── Experience ─────────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role: 'Full-Stack Developer',
    org: 'Freelance',
    start: 'Jan 2024',
    end: 'Present',
    summary: 'Building and deploying complete web and mobile systems for clients, from backend and database design to cloud hosting. Delivered a multi-store e-commerce platform, a trading practice platform and a React Native mobile app. Handle domains, DNS, SSL and server management end to end.',
    tags: ['MERN', 'Laravel', 'React Native', 'Supabase', 'PostgreSQL', 'Cloud Hosting'],
  },
];

// ── Skills ─────────────────────────────────────────────────────────────────────
export const SKILLS = [
  { name: 'Node.js / Express', level: 88, note: 'REST APIs, production backends' },
  { name: 'React / MERN', level: 85, note: 'Full-stack web apps' },
  { name: 'Cloud Hosting & Deployment', level: 85, note: 'Servers, domains, DNS, SSL' },
  { name: 'WordPress', level: 85, note: 'Custom sites and maintenance' },
  { name: 'Laravel / PHP', level: 80, note: 'Web apps, auth, APIs' },
  { name: 'PostgreSQL / MongoDB', level: 80, note: 'Database design and queries' },
  { name: 'React Native', level: 78, note: 'Cross-platform mobile apps' },
  { name: 'Supabase', level: 78, note: 'Auth, database, storage' },
];

// ── Process steps ──────────────────────────────────────────────────────────────
export const PROCESS = [
  { n: '01', title: 'Discovery', desc: 'Understand client needs and goals' },
  { n: '02', title: 'Planning', desc: 'Decide structure, database and tech stack' },
  { n: '03', title: 'Build', desc: 'Backend, frontend and app development' },
  { n: '04', title: 'Test', desc: 'Fix bugs and check performance' },
  { n: '05', title: 'Deploy', desc: 'Cloud hosting, domain, DNS and SSL' },
  { n: '06', title: 'Support', desc: 'Post-launch maintenance and updates' },
];

// ── Achievements ───────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  { title: 'NAVTTAC', type: 'Course / Certificate', desc: '' },
  { title: 'EWARENET', type: 'Internship', desc: '' },
];

// ── Lab: Before / After ────────────────────────────────────────────────────────
export const LAB_BEFORE = `"We want an online platform where multiple vendors can sell their products, manage their own stores and get orders. We also need a mobile app and it should be live on a proper domain."`;
export const LAB_AFTER = `"Multi-store web panel with a Node.js backend, a React Native mobile app sharing the same PostgreSQL database, secure auth, and cloud hosting with domain, DNS and SSL configured. Live and maintained."`;

// ── Hero stats ─────────────────────────────────────────────────────────────────
export const STATS = [
  { value: '2+', label: 'Years Experience' },
  { value: '4', label: 'Featured Projects' },
  { value: '5+', label: 'Technologies' },
];

// ── 30-second brief ────────────────────────────────────────────────────────────
export const BRIEF = {
  text: 'Full-stack developer with 2 years of experience building and deploying complete web and mobile systems. Specialise in MERN stack, Laravel and React Native. Have delivered a live multi-store e-commerce platform, a trading simulator and a cross-platform mobile app. Handle everything from backend and database to cloud hosting, domains and SSL.',
  tags: ['MERN', 'Laravel', 'React Native', 'PostgreSQL', 'Cloud Hosting', 'REST APIs'],
};

// ── YouTube (not used) ─────────────────────────────────────────────────────────
export const YT_CHANNEL_ID = '';
export const GH_USER = '';
export const V = [];
export const S = [];
export const PL = [];
export const TOPICS = { all: 'All' };

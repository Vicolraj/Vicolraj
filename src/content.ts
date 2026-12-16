// Everything the site says lives in this file.
// Anything written as [TO FILL: ...] shows up highlighted on the site until you replace it.
// Search this file for "TO FILL" to find every gap.

export type RoleId = 'frontend' | 'fullstack' | 'backend' | 'pm';
export const ROLE_IDS: RoleId[] = ['frontend', 'fullstack', 'backend', 'pm'];
export const DEFAULT_ROLE: RoleId = 'fullstack';

// Started building for the web on 10 June 2022. Years are counted from that date, so they update every June.
export const STARTED = new Date(2022, 5, 10);
export const YEARS = (() => {
  const now = new Date();
  const passed = now.getMonth() > 5 || (now.getMonth() === 5 && now.getDate() >= 10);
  return now.getFullYear() - STARTED.getFullYear() - (passed ? 0 : 1);
})();

export const PERSON = {
  name: 'Victor Raji',
  fullName: 'Victor Oluwapelumi Raji',
  handle: 'Vicolraj',
  email: 'vicolraj@gmail.com',
  phone: '+234 912 426 9869',
  base: 'Ondo State, Nigeria',
  work: 'Remote or on-site',
  since: 2022,
  site: 'vicolraj.vercel.app',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vicolraj' },
    { label: 'GitHub', href: 'https://github.com/vicolraj' },
    { label: 'X', href: 'https://x.com/Vicolraj' },
    { label: 'Instagram', href: 'https://instagram.com/Vicolraj' },
    { label: 'YouTube', href: 'https://youtube.com/@Vicolraj' },
  ],
};

export type Service = { title: string; body: string };
export type Role = {
  id: RoleId;
  tab: string;
  title: string; // used in "Hi, I'm Victor Raji, a ___."
  passTitle: string;
  passCode: string;
  pitch: string;
  pass: [string, string][];
  marquee: string[];
  selected: string[]; // project ids shown on the home page
  services: Service[];
  process: 'build' | 'pm';
  cta: { title: string; body: string };
  aboutIntro: string;
  stack: { name: string; use: string; icon?: string }[];
};

export const ROLES: Record<RoleId, Role> = {
  frontend: {
    id: 'frontend',
    tab: 'Frontend',
    title: 'frontend developer',
    passTitle: 'Frontend Developer',
    passCode: 'VR-FE-26',
    pitch:
      'I turn designs into React and Blazor interfaces, with motion where it actually helps. A lot of my work starts as a static concept, an Instagram post or a Figma file, and ends as a live site you can scroll through.',
    pass: [
      ['Building for the web', `${YEARS}+ years`],
      ['Main tools', 'React, TypeScript, GSAP'],
    ],
    marquee: ['React', 'TypeScript', 'Next.js', 'Blazor', 'GSAP', 'Rive', 'Framer Motion', 'Three.js', 'Tailwind CSS', 'Figma'],
    selected: ['infinix-hot-60', 'vicautos', 'smoothie-juicy', 'previous-portfolio'],
    services: [
      { title: 'Landing pages that move', body: 'Product and marketing pages with scroll animation that still load fast on a phone.' },
      { title: 'Design to code', body: 'Figma files, Dribbble shots or Instagram concepts turned into working React or Blazor.' },
      { title: 'Interactive animation', body: 'Rive state machines, GSAP timelines, Framer Motion and Lottie.' },
      { title: '3D on the web', body: 'Three.js and React Three Fiber scenes for pages that need depth.' },
      { title: 'Fixes and polish', body: 'Layout bugs, slow pages and broken mobile views on sites that already exist.' },
      { title: 'Reusable components', body: 'Typed React components your team can drop into the next page without copying code.' },
    ],
    process: 'build',
    cta: { title: 'Got a design you want built?', body: 'Send me the Figma file, a screenshot or a rough idea, and I will tell you how I would build it.' },
    aboutIntro:
      'I build frontends. Most days that means React and TypeScript, sometimes Blazor, and a lot of time spent on motion with Rive, GSAP and Framer Motion.',
    stack: [
      { name: 'React', use: 'Interfaces', icon: 'react' },
      { name: 'TypeScript', use: 'Language', icon: 'typescript' },
      { name: 'GSAP', use: 'Scroll and timeline motion', icon: 'gsap' },
      { name: 'Rive', use: 'Interactive animation', icon: 'rive' },
      { name: 'Three.js', use: '3D on the web', icon: 'threedotjs' },
      { name: 'Figma', use: 'Reading designs', icon: 'figma' },
    ],
  },
  fullstack: {
    id: 'fullstack',
    tab: 'Fullstack',
    title: 'fullstack developer',
    passTitle: 'Fullstack Developer',
    passCode: 'VR-FS-26',
    pitch:
      'I build web apps end to end: React on the front, C# or Node behind it, a real database underneath and a deploy that works. I have taken a half-finished product to MVP and fixed live sites that would not deploy.',
    pass: [
      ['Building for the web', `${YEARS}+ years`],
      ['Main tools', 'React, ASP.NET Core, Supabase'],
    ],
    marquee: ['React', 'Next.js', 'TypeScript', 'C#', 'ASP.NET Core', 'Blazor', 'Node.js', 'Express', 'Supabase', 'SQL Server', 'Firebase', 'AWS Lightsail', 'Vercel'],
    selected: ['arcane', 'futa-quiz', 'praypersian', 'isimemen'],
    services: [
      { title: 'MVPs from scratch', body: 'From idea to a working product: interface, API, database, login and deploy.' },
      { title: 'Production fixes', body: 'Broken API calls, failing builds and deploys that will not go through.' },
      { title: 'Apps with real data', body: 'Dashboards and tools on Supabase, Firebase, SQL Server or Neon.' },
      { title: '.NET and Blazor apps', body: 'C# from front to back when your team already works on the Microsoft stack.' },
      { title: 'Marketing sites with motion', body: 'Fast landing pages with animation that supports what the page is saying.' },
      { title: 'Deploys and hosting', body: 'Vercel, Firebase Hosting and AWS Lightsail, set up so the next deploy is boring.' },
    ],
    process: 'build',
    cta: { title: 'Got something to build?', body: 'An MVP from scratch or a fix for what is broken in production. Tell me what you need.' },
    aboutIntro:
      'I build both halves of web apps. React or Blazor on the front, ASP.NET Core or Express behind it, and whichever database fits the job.',
    stack: [
      { name: 'React', use: 'Frontend', icon: 'react' },
      { name: 'Next.js', use: 'Full apps', icon: 'nextdotjs' },
      { name: 'ASP.NET Core', use: 'APIs in C#', icon: 'dotnet' },
      { name: 'Node.js', use: 'APIs in JavaScript', icon: 'nodedotjs' },
      { name: 'Supabase', use: 'Database and auth', icon: 'supabase' },
      { name: 'Vercel', use: 'Deploys', icon: 'vercel' },
    ],
  },
  backend: {
    id: 'backend',
    tab: 'Backend',
    title: 'backend developer',
    passTitle: 'Backend Developer',
    passCode: 'VR-BE-26',
    pitch:
      'I work on the parts users never see: APIs in ASP.NET Core and Node, data in SQL Server, Supabase and Firebase, and servers on AWS Lightsail. I have shipped an MVP with automated database cleanup and repaired broken API integrations on live client sites.',
    pass: [
      ['Building for the web', `${YEARS}+ years`],
      ['Main tools', 'C#, ASP.NET Core, SQL'],
    ],
    marquee: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'REST APIs', 'Node.js', 'Express', 'SQL Server', 'PostgreSQL', 'Supabase', 'Firebase', 'AWS Lightsail', 'PM2'],
    selected: ['arcane', 'praypersian', 'isimemen', 'futa-quiz'],
    services: [
      { title: 'REST APIs', body: 'ASP.NET Core or Express, with validation, clear errors and endpoints that make sense.' },
      { title: 'Database work', body: 'Schemas and queries in SQL Server, Postgres through Supabase or Neon, and Firebase.' },
      { title: 'Integrations', body: 'Connecting CMSs like Sanity and third-party APIs without leaking keys to the browser.' },
      { title: 'Production debugging', body: 'Tracing failing requests and broken deploys back to the line that caused them.' },
      { title: 'Servers and jobs', body: 'AWS Lightsail instances, PM2 processes and scheduled cleanup jobs.' },
      { title: 'APIs shaped for the UI', body: 'I build frontends too, so the data comes back in the shape the screen needs.' },
    ],
    process: 'build',
    cta: { title: 'Need a backend that holds up?', body: 'Tell me what the data looks like and who needs it, and we can go from there.' },
    aboutIntro:
      'On the backend I mostly write C# with ASP.NET Core and Entity Framework, with Node and Express when the project is JavaScript all the way down.',
    stack: [
      { name: 'C#', use: 'Main backend language', icon: 'dotnet' },
      { name: 'ASP.NET Core', use: 'APIs', icon: 'dotnet' },
      { name: 'Express', use: 'Node APIs', icon: 'express' },
      { name: 'SQL Server', use: 'Relational data' },
      { name: 'Supabase', use: 'Postgres and auth', icon: 'supabase' },
      { name: 'AWS Lightsail', use: 'Servers' },
    ],
  },
  pm: {
    id: 'pm',
    tab: 'Tech PM',
    title: 'technical project manager',
    passTitle: 'Technical Project Manager',
    passCode: 'VR-PM-26',
    pitch:
      'I study project management at FUTA and I write code, which turns out to be a useful mix. I just finished a technical project management internship at X3Lab. Before that I built frontends on student and startup teams, so I know what a good ticket looks like from both sides.',
    pass: [
      ['Studying', 'B.Tech Project Management, FUTA'],
      ['Latest role', 'Technical PM intern, X3Lab'],
    ],
    marquee: ['Scoping', 'User stories', 'Sprint planning', 'Agile and Scrum', 'Risk management', 'Trello', 'Stand-ups', 'QA', 'Release notes', 'Stakeholder updates'],
    selected: ['x3lab-pm', 'aluta-market', 'arcane', 'student-complaints'],
    services: [
      { title: 'Scoping and specs', body: 'Turning loose ideas into a written scope, user stories and acceptance criteria.' },
      { title: 'Sprint planning', body: 'Backlogs, estimates and priorities the team actually agrees with.' },
      { title: 'Delivery tracking', body: 'Boards, stand-ups and status updates that show where things really are.' },
      { title: 'Translating for stakeholders', body: 'Explaining technical trade-offs to people who do not write code.' },
      { title: 'Risk and QA', body: 'Spotting risks early, test passes before release and a clear bug triage.' },
      { title: 'Reports and docs', body: 'Trackers, reports and handover documents in Word, Excel and Google Sheets.' },
    ],
    process: 'pm',
    cta: { title: 'Need someone to get it shipped?', body: 'I am open to technical project management roles and project coordination work.' },
    aboutIntro:
      'I am a developer who also runs projects. I study Project Management Technology at FUTA and recently finished a technical project management internship at X3Lab.',
    stack: [
      { name: 'Trello', use: 'Boards and sprints', icon: 'trello' },
      { name: 'GitHub', use: 'Issues and pull requests', icon: 'github' },
      { name: 'Figma', use: 'Design reviews', icon: 'figma' },
      { name: 'Excel', use: 'Trackers and reports' },
      { name: 'Google Sheets', use: 'Shared trackers', icon: 'googlesheets' },
      { name: '[TO FILL: tool you used at X3Lab]', use: '[TO FILL: what for]' },
    ],
  },
};

export type Project = {
  id: string;
  title: string;
  year: string;
  summary: string;
  roles: RoleId[];
  stack: string[];
  image?: string;
  live?: string;
  code?: string;
  tint: string; // background for projects without a screenshot
  angle?: Partial<Record<RoleId, string>>; // what to say for a given role
};

export const PROJECTS: Project[] = [
  {
    id: 'x3lab-pm',
    title: '[TO FILL: project you managed at X3Lab]',
    year: '2026',
    summary: '[TO FILL: what the team built, how big the team was, and what you were responsible for]',
    roles: ['pm'],
    stack: ['[TO FILL: tools]'],
    tint: '#cfe9da',
  },
  {
    id: 'arcane',
    title: 'Arcane',
    year: '[TO FILL: year]',
    summary:
      'A web app that monitors MetaTrader 5 trading accounts. I picked up the existing codebase, added the missing features, deployed it on an AWS Lightsail instance with an AWS database and automated the database cleanup.',
    roles: ['fullstack', 'backend', 'pm'],
    stack: ['React', 'Recharts', 'AWS Lightsail', 'AWS database', 'PM2', 'C++'],
    tint: '#1d3a2c',
    angle: {
      backend: 'Deployed on AWS Lightsail with PM2 and an AWS database, then automated the database cleanup so it does not fill up.',
      pm: 'Took an unfinished product to MVP: worked out what was missing, built it and got it deployed.',
    },
  },
  {
    id: 'praypersian',
    title: 'PrayPersian',
    year: '2026',
    summary:
      'A live site I took over with a broken deploy. I fixed the deployment errors and corrected how the frontend was calling its APIs.',
    roles: ['fullstack', 'backend'],
    stack: ['React', 'Sanity', 'Supabase', 'Vercel'],
    image: '/work/praypersian.webp',
    live: 'https://praypersian.com',
    tint: '#20121f',
  },
  {
    id: 'isimemen',
    title: 'Isimemen',
    year: '2026',
    summary:
      'Another existing codebase with the same kind of problem: deploys failing and API data not coming through. I fixed both and got it live.',
    roles: ['fullstack', 'backend'],
    stack: ['React', 'Sanity', 'Supabase', 'Vercel'],
    image: '/work/isimemen.webp',
    live: 'https://www.isimemen.com',
    tint: '#f1d9e4',
  },
  {
    id: 'futa-quiz',
    title: 'FUTA Quiz',
    year: '[TO FILL: year]',
    summary: 'A quiz and test-prep app for 100 and 200 level students at FUTA, written in C# with Blazor WebAssembly.',
    roles: ['fullstack', 'backend', 'frontend'],
    stack: ['Blazor WebAssembly', 'C#', 'JavaScript', 'Firebase Hosting'],
    image: '/work/futa-quiz.webp',
    live: 'https://futaquiz.web.app',
    tint: '#2a2e33',
  },
  {
    id: 'infinix-hot-60',
    title: 'Infinix Hot 60',
    year: '2025',
    summary: 'A product landing page for the Infinix Hot 60 phone, with scroll-triggered motion throughout.',
    roles: ['frontend'],
    stack: ['React', 'Motion (Framer Motion)', 'Vite'],
    image: '/work/infinix-hot-60.webp',
    live: 'https://infinixhot60.vercel.app/',
    code: 'https://github.com/Vicolraj/Infinixhot60',
    tint: '#cfe5c8',
  },
  {
    id: 'vicautos',
    title: 'VicAutos',
    year: '2024',
    summary: 'A car dealership concept I found on Instagram, rebuilt as a working, installable web app.',
    roles: ['frontend', 'fullstack'],
    stack: ['Blazor WebAssembly', 'C#', 'PWA'],
    image: '/work/vicautos.webp',
    live: 'https://vicolraj.github.io/VicAutos',
    code: 'https://github.com/Vicolraj/VicAutos',
    tint: '#e9c9de',
  },
  {
    id: 'smoothie-juicy',
    title: 'Smoothie Juicy',
    year: '2025',
    summary: 'An animation-heavy drinks marketing concept, rebuilt as a live site you can actually use.',
    roles: ['frontend'],
    stack: ['React', 'Vite', 'CSS animation'],
    image: '/work/smoothie-juicy.webp',
    live: 'https://smoothie-juicy.vercel.app/',
    code: 'https://github.com/Vicolraj/SmoothieJuicy',
    tint: '#e9c9a0',
  },
  {
    id: 'previous-portfolio',
    title: 'My previous portfolio',
    year: '2026',
    summary: 'A hero built on a Three.js grid-scan effect with bloom and webcam face tracking (adapted from React Bits), plus a custom cursor.',
    roles: ['frontend'],
    stack: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Rive', 'Framer Motion'],
    image: '/work/previous-portfolio.webp',
    live: 'https://vicolraj.vercel.app',
    code: 'https://github.com/vicolraj/vicolraj',
    tint: '#111',
  },
  {
    id: 'aluta-market',
    title: 'Aluta Market',
    year: '2025',
    summary:
      'A team project at X3Lab. I built React interfaces and components that pulled their data from Google Sheets through OpenSheet, working in an Agile setup with Git.',
    roles: ['pm', 'frontend', 'fullstack'],
    stack: ['React', 'Google Sheets', 'OpenSheet', 'Git'],
    tint: '#f3e3b5',
    angle: { pm: 'My first time on a structured Agile team at X3Lab: sprints, shared components and Git reviews.' },
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    year: '[TO FILL: year]',
    summary: 'A campus startup. I turned the UI/UX design into the full frontend and wired it to the REST API.',
    roles: ['frontend', 'fullstack'],
    stack: ['React', 'TypeScript', 'REST APIs', 'Git'],
    tint: '#d7e3f4',
  },
  {
    id: 'student-complaints',
    title: 'Student Complaint System',
    year: '[TO FILL: year]',
    summary:
      'The end-of-session project for my software development class at FUTA. I was class rep for 48 students and led the group that built it.',
    roles: ['pm'],
    stack: ['[TO FILL: stack]'],
    tint: '#e4ddf3',
  },
  {
    id: 'de-emeralds',
    title: 'De Emeralds',
    year: '[TO FILL: year]',
    summary: '[TO FILL: who De Emeralds is and what you built for them]',
    roles: ['frontend'],
    stack: ['React', 'TypeScript', 'Framer Motion'],
    image: '/work/de-emeralds.webp',
    tint: '#cfe5d3',
  },
];

export type Job = {
  title: string;
  org: string;
  when: string;
  where: string;
  points: string[];
  roles: RoleId[];
};

export const EXPERIENCE: Job[] = [
  {
    title: 'Technical Project Manager (intern)',
    org: 'X3Lab',
    when: '[TO FILL: start month] – [TO FILL: end month] 2026',
    where: '[TO FILL: remote or on-site]',
    points: ['[TO FILL: what you managed, the team size, and one result]'],
    roles: ['pm', 'fullstack', 'frontend', 'backend'],
  },
  {
    title: 'Freelance developer',
    org: 'Self-employed',
    when: '[TO FILL: start year] – now',
    where: 'Remote',
    points: [
      'Took the Arcane trading-account monitor to MVP and deployed it on AWS Lightsail.',
      'Fixed deployments and API calls on two live client sites, PrayPersian and Isimemen.',
    ],
    roles: ['fullstack', 'backend', 'frontend', 'pm'],
  },
  {
    title: 'Fullstack developer',
    org: 'X3Lab, Aluta Market project',
    when: 'Feb – Jul 2025',
    where: 'FUTA, Akure',
    points: ['Built React interfaces and shared components backed by Google Sheets, in an Agile team using Git.'],
    roles: ['fullstack', 'frontend', 'backend', 'pm'],
  },
  {
    title: 'Frontend developer',
    org: 'Campus Connect (startup)',
    when: '[TO FILL: dates]',
    where: 'FUTA, Akure',
    points: ['Turned the full UI/UX design into a React and TypeScript frontend connected to the REST API.'],
    roles: ['frontend', 'fullstack', 'backend'],
  },
  {
    title: 'Class rep and group team lead',
    org: 'Software development class (ENT 302), Computer Resource Center, FUTA',
    when: '[TO FILL: dates]',
    where: 'FUTA, Akure',
    points: ['Represented a class of 48 students and led the team that built the Student Complaint System.'],
    roles: ['pm'],
  },
];

export const PROCESS = {
  build: [
    { title: 'Get the brief straight', body: 'What it has to do, who it is for and when it is due. I ask a lot of questions here so there are fewer surprises later.', out: ['Questions answered', 'Scope', 'Timeline'] },
    { title: 'Plan the structure', body: 'Pages, components, data and the shape of the API, sketched out before much code gets written.', out: ['Page map', 'Data model', 'API outline'] },
    { title: 'Build in slices', body: 'You get a working link early and watch it grow, instead of one big reveal at the end.', out: ['Preview link', 'Working features', 'Git history'] },
    { title: 'Add the motion', body: 'Animation goes in once things work, and only where it helps someone see what is happening.', out: ['Transitions', 'Scroll effects', 'Micro-interactions'] },
    { title: 'Test on real devices', body: 'Different screens, slow networks, keyboard only. Then I fix what breaks.', out: ['Device checks', 'Bug fixes', 'Speed checks'] },
    { title: 'Ship and hand over', body: 'Deploy, a short write-up of how it all fits together, and fixes if something comes up.', out: ['Live deploy', 'Handover notes', 'Support'] },
  ],
  pm: [
    { title: 'Scope it', body: 'Turn the idea into a written scope everyone agrees on: what is in, what is out, and what done looks like.', out: ['Scope doc', 'Success criteria', 'Risks'] },
    { title: 'Break it down', body: 'Split the work into tickets small enough to estimate, each with acceptance criteria.', out: ['User stories', 'Estimates', 'Backlog'] },
    { title: 'Plan the sprint', body: 'Order the work by value and risk, then match it to who is actually available.', out: ['Sprint plan', 'Owners', 'Dates'] },
    { title: 'Track and unblock', body: 'Short stand-ups, a board that is up to date, and chasing blockers before they cost a week.', out: ['Stand-ups', 'Board', 'Status updates'] },
    { title: 'Review and test', body: 'Demos, QA passes and stakeholder feedback before anything goes out.', out: ['Demo', 'QA pass', 'Bug triage'] },
    { title: 'Release and look back', body: 'Ship it, write the release notes, run a retro and carry the lessons into the next cycle.', out: ['Release notes', 'Retro', 'Next steps'] },
  ],
};

export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [
  {
    quote: '[TO FILL: one or two lines from your X3Lab supervisor, a client or a teammate, in their exact words]',
    name: '[TO FILL: their name]',
    role: '[TO FILL: their title and company]',
  },
];

export const ABOUT = {
  story: [
    'I live in Ondo State, Nigeria, where I am finishing a B.Tech in Project Management Technology at the Federal University of Technology, Akure. I have been building for the web since June 2022, when I started with a web design basics course.',
    'Since then I have built a quiz app for first and second year students at FUTA, frontends for a campus startup and an X3Lab team project, and fixes for live client sites. Motion is the part I enjoy most, so Rive, GSAP and Framer Motion end up in most of what I make.',
    '[TO FILL: one or two sentences in your own words about what the X3Lab PM internship taught you]',
  ],
  outside: '[TO FILL: what you do when you are not working]',
  stats: [
    { n: YEARS, suffix: '+', label: 'years building for the web' },
    { n: 15, suffix: '+', label: 'projects shipped' },
  ],
  facts: [
    ['Based in', 'Ondo State, Nigeria'],
    ['Studying', 'B.Tech Project Management Technology, FUTA (GPA 3.76/5)'],
    ['Languages', 'Yoruba, English'],
    ['Certificates', 'Free Introduction to PMP (PMI), Jobberman Soft Skills Training, Foundational C# with Microsoft'],
    ['Community', 'Google Developer Group on Campus, SUI On Campus Student Club'],
  ] as [string, string][],
};

export const SITE_URL = 'https://vicolraj.vercel.app';

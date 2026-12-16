// All portfolio content lives here. Edit this file to update the site.

export const SITE = {
  email: 'bhavin17.panchal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/panchal-bhavin',
  github: 'https://github.com/Bhavin17041998',
  upwork: 'https://www.upwork.com/freelancers/~019dcf4dacab3ccf46', // shows Upwork links and points "Hire me" at Upwork
  calendly: '', // set a URL to show the "Book a call" card
  since: '2021-03-01', // career start, used for the live years-of-experience counters
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const ROLES = [
  'Vue.js and Nuxt.js front ends',
  'Node.js and Laravel back ends',
  'REST APIs and SQL tuning',
  'Dashboards and admin panels',
]

export const SERVICES = [
  {
    emo: '🧩', cls: 'e1', title: 'Web app development', meta: 'Typical: 4 to 12 weeks',
    text: 'From idea to launch for new products and MVPs.',
    items: ['Database and API design', 'Back end and user interface', 'Authentication and roles', 'Deployment and handover'],
    svc: 'Web app development',
  },
  {
    emo: '⚙️', cls: 'e6', title: 'Back end and APIs', meta: 'Typical: 2 to 6 weeks',
    text: 'Reliable server-side logic in Node.js, Laravel and PHP.',
    items: ['REST API design and build', 'SQL schema and query tuning', 'Third-party integrations', 'Secure login and permissions'],
    svc: 'Back end or API',
  },
  {
    emo: '🎨', cls: 'e3', title: 'Front end with Vue.js, Nuxt.js or React', meta: 'Typical: 2 to 6 weeks',
    text: 'Fast, responsive interfaces your users enjoy.',
    items: ['Dashboards and admin panels', 'Reusable components', 'Responsive, accessible layouts', 'API integration'],
    svc: 'Front end (Vue.js or React)',
  },
  {
    emo: '🛠️', cls: 'e4', title: 'Fix, upgrade and maintain', meta: 'Typical: 1 to 4 weeks, or ongoing',
    text: 'Take over a codebase and make it healthy.',
    items: ['Bug fixing and cleanup', 'Laravel and PHP upgrades', 'Performance and SQL tuning', 'Ongoing support'],
    svc: 'Fix, upgrade or maintain',
  },
]

export const PROCESS = [
  { emo: '🔍', cls: 'e1', title: 'Discover', text: 'Understand your goals, users and constraints.', you: 'share goals, references and constraints. We agree on a short call and a rough scope.' },
  { emo: '🗺️', cls: 'e2', title: 'Plan', text: 'Define the flows, data model and technical approach.', you: 'review the plan and key flows, and approve scope before build starts.' },
  { emo: '💻', cls: 'e3', title: 'Develop', text: 'Build clean, modular, maintainable software in small increments.', you: 'see regular demos or updates and answer questions within agreed windows.' },
  { emo: '🧪', cls: 'e4', title: 'Test', text: 'Check functionality, performance and responsiveness.', you: 'try the build and log feedback in a shared list.' },
  { emo: '🚀', cls: 'e5', title: 'Deploy', text: 'Release to production and support the launch.', you: 'provide the hosting, domain or account access needed for go-live.' },
  { emo: '🔄', cls: 'e6', title: 'Improve', text: 'Fix issues, maintain and plan the next iteration.', you: 'prioritise fixes and enhancements for the next round.' },
]

export interface Project {
  id: string
  num: string
  title: string
  kind: string
  dl: { dt: string; dd: string; res?: boolean }[]
  links?: { href: string; label: string; primary?: boolean }[]
  bullets: string[]
  tags: string[]
  /** skill keys used by the tech-stack filter */
  k: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'vrisa', num: '01 — Live project', title: 'Vrisa India',
    kind: 'LED lighting and automation company · website with admin panel',
    dl: [
      { dt: 'About', dd: 'Website for a customised LED lighting manufacturer that also offers smart home and office automation.' },
      { dt: 'My role', dd: 'Laravel development with a Filament admin panel, so content such as projects is managed from a back office.' },
    ],
    links: [{ href: 'https://vrisaindia.com', label: 'Visit vrisaindia.com ↗', primary: true }],
    bullets: ['Home, About, Products, Services, Projects and Contact pages', 'Free quote request form and automation plans', 'Client testimonials and latest products', 'Filament admin panel for managing content, plus SEO files such as robots.txt'],
    tags: ['Laravel', 'Filament', 'PHP'],
    k: ['laravel', 'php', 'filament'],
  },
  {
    id: 'pest', num: '02 — Live project', title: 'PestPredators',
    kind: 'Pest control company · Thane and Mumbai',
    dl: [
      { dt: 'About', dd: 'Website for a pest control company serving homes, offices and industrial sites.' },
      { dt: 'My role', dd: 'Built the website end to end with Laravel 11, Bootstrap 5 and jQuery.' },
    ],
    links: [{ href: 'https://pestpredators.in', label: 'Visit pestpredators.in ↗', primary: true }],
    bullets: ['Service pages such as general pest control and termite treatment', 'Pricing tables by apartment size, with single-service and annual plans', 'Get Quote buttons, testimonials and a project gallery', 'Responsive on all devices, with SEO-friendly metadata'],
    tags: ['Laravel 11', 'Bootstrap 5', 'jQuery'],
    k: ['laravel', 'php', 'bootstrap', 'jquery', 'javascript', 'html', 'css'],
  },
  {
    id: 'viksat', num: '03 — Live project', title: 'VIKSAT',
    kind: 'Non-profit organisation · admin panel and front end',
    dl: [
      { dt: 'About', dd: 'Website and admin panel for VIKSAT (Vikram Sarabhai Centre for Development Interaction), a non-profit in Ahmedabad working on sustainable development.' },
      { dt: 'My role', dd: 'Admin panel and front end development.' },
    ],
    links: [
      { href: 'https://viksat.org', label: 'Front end: viksat.org ↗', primary: true },
      { href: 'https://viksat.com', label: 'Admin panel: viksat.com ↗' },
    ],
    bullets: ['Public website covering focus areas, impact counters, partners and resources', 'Newsletter signup, donate and get-in-touch calls to action', 'Admin panel with a secure login on a separate site'],
    tags: ['Admin panel', 'Front end', 'Responsive website'],
    k: [],
  },
  {
    id: 'houzeo', num: '04 — Case study', title: 'Houzeo platform',
    kind: 'Listings and seller dashboards · employer product',
    dl: [
      { dt: 'Problem', dd: 'Scale the features of an online home listings platform, including seller dashboards and the services around them.' },
      { dt: 'My role', dd: 'Sr. full stack developer: I own features end to end, from requirements and architecture to release and production support.' },
      { dt: 'Result', dd: '30+ major features and modules delivered, page and API load time down 12%, production bugs down 38%.', res: true },
    ],
    bullets: ['Full stack features with Vue.js, Nuxt.js, Node.js, REST APIs and SQL', 'Business analytics: dashboards, reports and tracking for listings, user activity, conversions and revenue', 'Database performance work through indexing and query optimisation', 'Sprint planning, code reviews and release ownership with product, QA and marketing'],
    tags: ['Vue.js', 'Nuxt.js', 'Node.js', 'TypeScript', 'SQL', 'AWS'],
    k: ['vue', 'nuxt', 'node', 'javascript', 'typescript', 'rest apis', 'sql', 'mysql', 'html', 'css', 'bootstrap', 'git', 'aws'],
  },
  {
    id: 'tmbrella', num: '05 — Case study', title: 'Tmbrella',
    kind: 'E-commerce management platform · client work at Acquaint Softtech',
    dl: [
      { dt: 'Problem', dd: 'Manage products and operations across several e-commerce channels from one place.' },
      { dt: 'My role', dd: 'Jr. software developer: product and inventory features, the admin panel, MySQL design, REST APIs, plus client calls and release support.' },
      { dt: 'Result', dd: 'Products and inventory synced between the platform and sales channels, with dashboards, filters and reports delivered faster using Filament.', res: true },
    ],
    bullets: ['Product management, inventory tracking and stock updates', 'Filament admin panel: dashboards, CRUD modules, filters and reports', 'MySQL tables and optimised queries for products, orders and inventory', 'REST APIs created and consumed for syncing with e-commerce channels'],
    tags: ['Laravel', 'Filament', 'MySQL', 'REST APIs', 'jQuery'],
    k: ['laravel', 'php', 'filament', 'mysql', 'jquery', 'javascript', 'bootstrap', 'html', 'css', 'rest apis', 'git'],
  },
  {
    id: 'playwink', num: '06 — Case study', title: 'Playwink',
    kind: 'Multi-tenant sports turf booking · client work at LTTRBX Technolabs',
    dl: [
      { dt: 'Problem', dd: 'Sports clubs and turf owners needed to manage cricket, football and other turf slots online.' },
      { dt: 'My role', dd: 'Junior Laravel developer: slot booking features, dashboards, MySQL tables and queries, responsive UI, testing and deployment support.' },
      { dt: 'Result', dd: 'One shared system where each club manages its own turfs, pricing, timings and bookings, with double-booking prevention.', res: true },
    ],
    bullets: ['Multi-tenant architecture, one system for many clubs', 'Turf and sport selection, availability, booking and cancellation', 'Admin and club dashboards', 'Responsive interface with Bootstrap and jQuery'],
    tags: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery'],
    k: ['laravel', 'php', 'mysql', 'bootstrap', 'html', 'css', 'jquery', 'rest apis', 'git'],
  },
]

export const STACK = [
  { title: 'Front end', tags: [['Vue.js', 1], ['Nuxt.js', 1], ['JavaScript', 0], ['TypeScript', 0], ['React', 0], ['HTML5', 0], ['CSS3', 0], ['Bootstrap', 0], ['Tailwind CSS', 0]] },
  { title: 'Back end', tags: [['Node.js', 1], ['Laravel', 1], ['PHP', 1], ['REST APIs', 1]] },
  { title: 'Database', tags: [['SQL', 1], ['MySQL', 1]] },
  { title: 'Cloud and tools', tags: [['AWS', 1], ['Git and GitHub', 0]] },
] as { title: string; tags: [string, number][] }[]

export const ALSO_WORKED = 'jQuery, Filament, Statamic, Flutter, Python, Express.js, PHPUnit, Composer'

export const FAQ = [
  { q: 'Which time zone do you work in?', a: 'India Standard Time (UTC+5:30). We can agree overlap hours that suit your team before starting.' },
  { q: 'How do we get started?', a: 'Send me a short brief using the form above. We then have a short call, I send a plan with milestones and price, and work begins once you approve it.' },
  { q: 'How do payments work?', a: 'Pricing and payment milestones are agreed in the proposal before any work starts.' },
  { q: 'Can you work with my existing codebase?', a: 'Yes. I regularly work on Laravel and PHP back ends and Vue.js, Nuxt.js or React front ends, including upgrades, bug fixes and cleanup.' },
  { q: 'Do you sign an NDA, and who owns the code?', a: 'I am happy to sign an NDA. Code ownership and handover terms are agreed in writing before work starts.' },
  { q: 'Do you offer support after launch?', a: 'Yes. Post-launch fixes and ongoing maintenance can be agreed as part of the project or as a separate arrangement.' },
]

export const CONTACT_OPTIONS = {
  need: ['Web app development', 'Back end or API', 'Front end (Vue.js or React)', 'Fix, upgrade or maintain', 'Not sure yet'],
  timeline: ['Flexible', 'Within 1 month', 'Within 2 to 3 months', 'As soon as possible'],
  notes: [
    ['Designs are ready', 'Designs are ready'],
    ['Existing codebase', 'Existing codebase'],
    ['Third-party integrations needed', 'Integrations needed'],
    ['Ongoing support wanted', 'Ongoing support'],
    ['Needs a signed NDA', 'NDA needed'],
  ] as [string, string][],
}

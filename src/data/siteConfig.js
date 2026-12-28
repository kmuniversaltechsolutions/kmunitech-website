/**
 * Single source of truth for KM UniTech content.
 * Update verified contact info, metrics, and team/partner details here
 * without modifying any page components.
 */

export function getSavedCmsContent() {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem('km_unitech_admin_content');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export const SITE = {
  name: 'KM UniTech',
  legalName: 'KM UniTech Solutions',
  tagline: 'All Domains One Destination',
  summary:
    'ISO 9001:2015 certified MSME technology startup building dependable software systems, in-house platforms, and community programs.',
  location: 'India', // TODO: Add city/state/full office address
  email: 'kmunitech@gmail.com',
  phone: null, // TODO: Add official business phone number (e.g. '+91 XXXXX XXXXX')
  founded: 'July 2025',
  certifications: [
    { label: 'ISO 9001:2015', detail: 'Certified Quality Management' },
    { label: 'MSME — Udyam', detail: 'Registered Indian Startup' },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/km-unitech/',
    instagram: 'https://www.instagram.com/km_unitech10?igsh=ZXQ5OTVxaXowcTVi',
    youtube: 'https://youtube.com/@kmunitech?si=11HJryBrXI_wkuDC',
    whatsapp: 'https://chat.whatsapp.com/GRFj50vFglk5T7uIlfAGX2',
  },
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Collaboration', to: '/collaboration' },
  { label: 'Social Impact', to: '/social-impact' },
  { label: 'Contact', to: '/contact' },
  { label: 'About', to: '/about' },
];

/**
 * Grounded, internally consistent metrics.
 * Replace or extend once verified delivery/client totals are finalized.
 */
export const METRICS = [
  {
    value: '8+',
    label: 'Partner Organizations',
    note: 'Active startup & ecosystem collaborators',
  },
  {
    value: '5',
    label: 'In-House Platforms',
    note: 'UniVerse, UniLink, Nivora, Phamverse & Unity Hub',
  },
  {
    value: '10',
    label: 'Core Team Members',
    note: 'Engineering, ops & community specialists',
  },
  {
    value: '6',
    label: 'Service Domains',
    note: 'End-to-end delivery under one roof',
  },
];

export const SERVICES = [
  {
    id: 'software-development',
    index: '01',
    title: 'Software Development',
    short: 'Custom backend systems, internal tools, and maintainable architectures built for long-term scale.',
    details:
      'From requirements scoping to production rollout, we engineer modular applications with clean APIs, automated checks, and documented handoffs.',
    deliverables: ['Custom APIs & Microservices', 'Internal Workflow Systems', 'Legacy Modernization'],
    tag: 'APIs',
    icon: 'Code2',
  },
  {
    id: 'web-solutions',
    index: '02',
    title: 'Web Solutions',
    short: 'Fast, accessible marketing sites, client portals, and full-stack web applications.',
    details:
      'Responsive interfaces built on modern web standards with strong Core Web Vitals, clean SEO structure, and reliable deployment pipelines.',
    deliverables: ['SaaS Web Applications', 'Corporate Websites & Portals', 'Performance & SEO Audits'],
    tag: 'Full-Stack',
    icon: 'Globe',
  },
  {
    id: 'mobile-apps',
    index: '03',
    title: 'Mobile Apps',
    short: 'Cross-platform and native mobile experiences tailored for reliability on real devices.',
    details:
      'Pragmatic mobile engineering focused on offline resilience, smooth interaction patterns, and clean release management across Android and iOS.',
    deliverables: ['Cross-Platform Mobile Apps', 'Companion Utility Apps', 'App Store Release Support'],
    tag: 'iOS · Android',
    icon: 'Smartphone',
  },
  {
    id: 'cloud-services',
    index: '04',
    title: 'Cloud Services',
    short: 'Pragmatic hosting, CI/CD automation, and cost-aware infrastructure across cloud providers.',
    details:
      'We set up repeatable environments, monitoring alerts, and backup policies so teams spend less time fighting deployments and more time shipping.',
    deliverables: ['Cloud Architecture & Setup', 'CI/CD Deployment Pipelines', 'Observability & Backups'],
    tag: 'CI/CD',
    icon: 'Cloud',
  },
  {
    id: 'cybersecurity',
    index: '05',
    title: 'Cybersecurity',
    short: 'Security hardening, authentication reviews, and practical risk checks for growing products.',
    details:
      'Before launch or scale, we audit access controls, dependency vulnerabilities, and data handling practices to keep user trust intact.',
    deliverables: ['App & API Security Reviews', 'Auth & Access Hardening', 'Secure Deployment Checklists'],
    tag: 'Hardening',
    icon: 'ShieldCheck',
  },
  {
    id: 'data-analytics',
    index: '06',
    title: 'Data Analytics',
    short: 'Structured reporting pipelines, operational dashboards, and actionable product metrics.',
    details:
      'Turn scattered operational data into clear, decision-ready views that help founders and educators track what actually moves the needle.',
    deliverables: ['KPI & Operations Dashboards', 'Data Cleaning & Pipelines', 'Analytics Instrumentation'],
    tag: 'Dashboards',
    icon: 'BarChart3',
  },
];

export const PILLARS = [
  {
    label: 'Mission',
    title: 'Ship dependable technology across domains',
    body: 'Provide startups, institutions, and teams with practical engineering execution without fragmented vendor overhead.',
  },
  {
    label: 'Vision',
    title: 'Bridge engineering craft with real opportunity',
    body: 'Build a sustainable multi-domain tech ecosystem where commercial growth directly funds learning and community support.',
  },
  {
    label: 'Purpose',
    title: 'Create measurable value beyond software',
    body: 'Pair reliable product delivery with structured workshops, mentorship, and transparent social-impact contributions.',
  },
  {
    label: 'Values',
    title: 'Integrity, clarity, and steady execution',
    body: 'Favor honest timelines, clean documentation, and collaborative ownership over hype or shortcuts.',
  },
];

export const PRODUCTS = [
  {
    id: 'universe',
    name: 'UniVerse',
    category: 'EdTech Platform',
    status: 'LIVE',
    statusTone: 'live',
    version: 'v1.0',
    tagline: 'The future of education, built for real student workflows.',
    description:
      'An educational technology platform designed to connect learners with structured resources, practical workshops, and skill-building pathways in one focused workspace.',
    capabilities: [
      'Structured learning tracks & curated resources',
      'Workshop coordination for students & institutions',
      'Accessible web-first experience across devices',
      'Built and operated directly by KM UniTech',
    ],
    ctaLabel: 'Open UniVerse',
    ctaHref: 'https://universe.kmunitech.in/',
    external: true,
    specs: [
      { key: 'Domain', value: 'Education Technology' },
      { key: 'Availability', value: 'Live in Production' },
      { key: 'Host', value: 'universe.kmunitech.in' },
    ],
  },
  {
    id: 'unilink',
    name: 'UniLink',
    category: 'Networking Platform',
    status: 'IN DEVELOPMENT',
    statusTone: 'dev',
    version: 'preview',
    tagline: 'Connect, collaborate, and grow alongside verified builders.',
    description:
      'A focused networking and collaboration platform tailored for startups, student talent, and partner teams looking to move from introductions to active projects.',
    capabilities: [
      'Curated startup, mentor, and talent discovery',
      'Structured collaboration & community spaces',
      'Project-first profiles instead of noisy social feeds',
      'Early-access rollout planned with partner organizations',
    ],
    ctaLabel: 'Join Early Access',
    ctaHref: '/contact?topic=unilink',
    external: false,
    specs: [
      { key: 'Domain', value: 'Professional Networking' },
      { key: 'Availability', value: 'In Active Development' },
      { key: 'Access', value: 'Waitlist Open' },
    ],
  },
  {
    id: 'nivora',
    name: 'Nivora',
    category: 'Digital Platform',
    status: 'IN DEVELOPMENT',
    statusTone: 'dev',
    version: 'preview',
    tagline: 'An intelligent digital platform for modern teams.',
    description:
      'Nivora is an in-development digital platform designed to bring focused workflows, collaboration, and operational insight into one dependable workspace.',
    capabilities: ['Unified team workflows', 'Actionable operational views', 'Flexible platform integrations', 'Secure role-based access'],
    ctaLabel: 'Join Early Access',
    ctaHref: '/contact?topic=nivora',
    external: false,
    specs: [
      { key: 'Domain', value: 'Digital Operations' },
      { key: 'Availability', value: 'In Active Development' },
      { key: 'Access', value: 'Waitlist Open' },
    ],
  },
  {
    id: 'phamverse',
    name: 'Phamverse',
    category: 'Pharmaceutical Platform',
    status: 'IN DEVELOPMENT',
    statusTone: 'dev',
    version: 'preview',
    tagline: 'A connected ecosystem for pharmaceutical workflows.',
    description:
      'Phamverse is being developed as a structured pharmaceutical platform for discovery, coordination, and clearer management of digital health operations.',
    capabilities: ['Structured product information', 'Partner coordination tools', 'Digital workflow management', 'Data-focused reporting'],
    ctaLabel: 'Request Information',
    ctaHref: '/contact?topic=phamverse',
    external: false,
    specs: [
      { key: 'Domain', value: 'Pharmaceutical Technology' },
      { key: 'Availability', value: 'In Active Development' },
      { key: 'Access', value: 'Partner Preview' },
    ],
  },
  {
    id: 'unity-connecting-hub',
    name: 'Unity Connecting Hub',
    category: 'Community Platform',
    status: 'IN DEVELOPMENT',
    statusTone: 'dev',
    version: 'preview',
    tagline: 'Where communities, people, and opportunities connect.',
    description:
      'Unity Connecting Hub is a collaboration platform for communities and organizations to connect members, share opportunities, and coordinate meaningful initiatives.',
    capabilities: ['Community member discovery', 'Opportunity sharing', 'Program coordination', 'Organization collaboration'],
    ctaLabel: 'Join Early Access',
    ctaHref: '/contact?topic=unity-connecting-hub',
    external: false,
    specs: [
      { key: 'Domain', value: 'Community Networking' },
      { key: 'Availability', value: 'In Active Development' },
      { key: 'Access', value: 'Waitlist Open' },
    ],
  },
];

export const PARTNERS = [
  { name: 'Hyper Hub', sector: 'Startup Community', code: 'HH' },
  { name: 'U Grade', sector: 'Education', code: 'UG' },
  { name: 'Combo Square', sector: 'Technology', code: 'CS' },
  { name: 'Eagles Eye', sector: 'Advisory & Ops', code: 'EE' },
  { name: 'Build Buddies', sector: 'Student Builders', code: 'BB' },
  { name: 'Habits Harvesting', sector: 'Personal Growth', code: 'HHV' },
  { name: 'Witercients Academy', sector: 'Learning & Skills', code: 'WA' },
  { name: 'People School', sector: 'Learning Community', code: 'PS' },
];

export const TESTIMONIALS = [
  {
    quote:
      'KM UniTech works like a real learning and execution hub where students pick up practical skills and build meaningful industry connections.',
    author: 'Selva Bharathi',
    role: 'CEO & Founder, Hyper Hub',
    initials: 'SB',
  },
  {
    quote:
      'Strong coordination, steady consistency, and a genuine commitment to building a supportive student community across every session.',
    author: 'Tamil Neyan S',
    role: 'CEO & Founder, People School',
    initials: 'TN',
  },
  {
    quote:
      'I gladly recommend KM UniTech to students looking for focused workshops, practical expert sessions, and dedicated leadership from Pradhosh KM.',
    author: 'Saranya M',
    role: 'Founder, Build Buddies',
    initials: 'SM',
  },
];

/**
 * Note: Original LinkedIn URL for Nivetha S was missing "https://"; fixed here.
 * Original role "Founded" for Pradhosh KM corrected to "Founder".
 */
export const TEAM = [
  {
    name: 'Pradhosh KM',
    role: 'Founder',
    focus: 'Direction, engineering & partnerships',
    initials: 'PK',
    image: '/pradhosh-km.jpeg',
    email: 'pradhosh10.kmu@gmail.com',
    linkedin: null,
  },
  {
    name: 'Nivetha S',
    role: 'Co-Founder',
    focus: 'Strategy & organizational growth',
    initials: 'NS',
    email: 'nivethas.kmu@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nivetha-s-312837342',
  },
  {
    name: 'Vishant N',
    role: 'Deputy CEO',
    focus: 'Execution & cross-team alignment',
    initials: 'VN',
    image: '/vishant-n.jpeg',
    email: 'nvishant.kmu@gmail.com',
    linkedin: null,
  },

];

export const TEAM_MEMBERS = [
  {
    name: 'Sanajay Prasath S',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'SP',
    image: '/sanajay-prasath-s.jpeg',
  },
  {
    name: 'Partheesh D',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'PD',
    image: '/partheesh-d.jpeg',
  },
  {
    name: 'Periyannan Ratish N',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'PR',
    image: '/periyannan-ratish-n.jpeg',
  },
  {
    name: 'Suhail Hussain A',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'SH',
    image: '/suhail-hussain-a.jpeg',
  },
  {
    name: 'Santhosh R',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'SR',
    image: '/santhosh-r.jpeg',
  },
  {
    name: 'Vignesh D',
    role: 'Team Member',
    focus: 'Supporting KM UniTech programs and delivery.',
    initials: 'VD',
    image: '/vignesh-d.jpeg',
  },
];

/**
 * Consistent ISO-style dates (YYYY-MM) to avoid DD/MM/YY vs DD/M/YY confusion.
 * Note: Original site listed milestones through August 2026.
 */
export const TIMELINE = [
  {
    date: '2025-07',
    title: 'KM UniTech Founded',
    detail: 'Established to unify software delivery, product engineering, and community-backed initiatives under one organization.',
    tag: 'Milestone',
  },
  {
    date: '2026-05',
    title: 'ISO 9001:2015 Certification',
    detail: 'Formalized quality management standards across project scoping, execution, and documentation.',
    tag: 'Compliance',
  },
  {
    date: '2026-07',
    title: 'kmunitech.in Platform Launch',
    detail: 'Released the company web presence to centralize service capabilities, partner onboarding, and public updates.',
    tag: 'Launch',
  },
  {
    date: '2026-08',
    title: 'UniVerse EdTech Rollout',
    detail: 'Shipped the first in-house product to production at universe.kmunitech.in while initiating UniLink development.',
    tag: 'Product',
  },
];

export const IMPACT_PILLARS = [
  {
    id: 'education',
    index: '01',
    title: 'Education',
    summary: 'Workshops, study materials, and practical learning access for students building technical foundations.',
  },
  {
    id: 'healthcare',
    index: '02',
    title: 'Healthcare',
    summary: 'Direct contributions supporting local community health initiatives through partner trusts.',
  },
  {
    id: 'environment',
    index: '03',
    title: 'Environment',
    summary: 'Backing practical local sustainability efforts alongside community organizations.',
  },
  {
    id: 'innovation',
    index: '04',
    title: 'Innovation',
    summary: 'Mentorship and open collaboration spaces for early-stage student builders and ideas.',
  },
];

export const IMPACT_INITIATIVES = [
  {
    id: 'ngo-support',
    index: '01',
    title: 'NGO Support',
    category: 'Community Partnership',
    description:
      'A dedicated share of KM UniTech operating profits is directed to vetted local NGOs and trust initiatives focused on everyday community welfare.',
    highlights: [
      'Direct coordination with grassroots organizations',
      'Ongoing commitment tied to company revenue',
      'Documented outreach and transparent handoffs',
    ],
  },
  {
    id: 'resource-distribution',
    index: '02',
    title: 'Resource Distribution',
    category: 'Direct Aid',
    description:
      'Organizing essential supply drives and physical resource handovers directly to families and community centers that need immediate support.',
    highlights: [
      'On-ground volunteer participation by team members',
      'Needs-first distribution coordinated with local leads',
      'Zero intermediary friction on direct donations',
    ],
  },
  {
    id: 'educational-assistance',
    index: '03',
    title: 'Educational Assistance',
    category: 'Skills & Access',
    description:
      'Supporting students with workshops, expert sessions, documentation guidance, and learning resources that bridge classroom theory and real engineering work.',
    highlights: [
      'Practical hands-on sessions with partner communities',
      'Mentorship pathways through Hyper Hub, People School & Build Buddies',
      'Direct tie-in to the UniVerse learning platform',
    ],
  },
];

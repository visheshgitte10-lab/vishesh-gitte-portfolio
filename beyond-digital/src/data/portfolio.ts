export interface TechSkill {
  name: string;
  category: 'Languages' | 'Web & Data' | 'Tools' | 'AI / ML';
  shortTag: string;
  focus: string;
  accent: string;
  orbitRing: number;
  orbitAngle: number;
}

export interface JourneyMilestone {
  phase: string;
  index: string;
  title: string;
  summary: string;
  tags: string[];
  accent: string;
}

export const PROFILE = {
  brand: 'VISHESH GITTE',
  tagline: 'Beyond Digital',
  title: 'VISHESH GITTE — Beyond Digital',
  identityLine: 'BCA Student | Aspiring Software Engineer | AI Enthusiast',
  heroHeadlineTop: 'Building the',
  heroHeadlineMain1: 'FUTURE OF',
  heroHeadlineMain2: 'INTELLIGENCE.',
  heroSupport:
    'Exploring technology, creating intelligent digital experiences, and turning ambitious ideas into meaningful projects.',
  bioShort:
    "Hi! I'm Vishesh Gitte, a BCA student exploring software engineering, artificial intelligence, and modern creative technology to turn ambitious ideas into purposeful systems.",
  location: 'India · IST',
  availability: 'Open to Internships & Collaborations',
  year: '2026',
  socials: {
    github: 'https://github.com/visheshgitte10-lab',
    linkedin: 'https://www.linkedin.com/in/vishesh-gitte-51bb63381/',
  },
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PILLARS = [
  {
    code: '01',
    title: 'Software Craft',
    description:
      'Building strong foundations in core programming, structured problem-solving, databases, and clean engineering workflows through my BCA journey.',
    accent: '#8B5CF6',
  },
  {
    code: '02',
    title: 'Artificial Intelligence',
    description:
      'Exploring how AI and machine learning fundamentals can turn raw data and geospatial signals into clear, human-centered intelligence.',
    accent: '#38BDF8',
  },
  {
    code: '03',
    title: 'Creative Systems',
    description:
      'Blending thoughtful design, expressive typography, and interactive web engineering to make software feel alive and memorable.',
    accent: '#A855F7',
  },
  {
    code: '04',
    title: 'Entrepreneurial Mindset',
    description:
      'Drawn to real-world problems where technology, clarity, and execution can create practical value for communities.',
    accent: '#C084FC',
  },
];

export const TECH_STACK: TechSkill[] = [
  {
    name: 'Python',
    category: 'Languages',
    shortTag: 'PY',
    focus: 'Scripting, data workflows & AI/ML foundations',
    accent: '#38BDF8',
    orbitRing: 1,
    orbitAngle: 20,
  },
  {
    name: 'Java',
    category: 'Languages',
    shortTag: 'JV',
    focus: 'Object-oriented programming & core structures',
    accent: '#A855F7',
    orbitRing: 2,
    orbitAngle: 145,
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    shortTag: 'JS',
    focus: 'Interactive web interfaces & modern ES syntax',
    accent: '#8B5CF6',
    orbitRing: 1,
    orbitAngle: 130,
  },
  {
    name: 'C',
    category: 'Languages',
    shortTag: 'C',
    focus: 'Memory concepts, logic & procedural fundamentals',
    accent: '#67E8F9',
    orbitRing: 3,
    orbitAngle: 255,
  },
  {
    name: 'C++',
    category: 'Languages',
    shortTag: 'C++',
    focus: 'Algorithmic thinking & performance basics',
    accent: '#C084FC',
    orbitRing: 3,
    orbitAngle: 35,
  },
  {
    name: 'HTML',
    category: 'Web & Data',
    shortTag: 'HTML',
    focus: 'Semantic document structure & accessibility',
    accent: '#38BDF8',
    orbitRing: 2,
    orbitAngle: 230,
  },
  {
    name: 'CSS',
    category: 'Web & Data',
    shortTag: 'CSS',
    focus: 'Responsive layouts, motion & glassmorphic UI',
    accent: '#A855F7',
    orbitRing: 2,
    orbitAngle: 310,
  },
  {
    name: 'MySQL',
    category: 'Web & Data',
    shortTag: 'SQL',
    focus: 'Relational schema design & structured querying',
    accent: '#60A5FA',
    orbitRing: 3,
    orbitAngle: 110,
  },
  {
    name: 'Docker',
    category: 'Tools',
    shortTag: 'DKR',
    focus: 'Container concepts & reproducible environments',
    accent: '#38BDF8',
    orbitRing: 3,
    orbitAngle: 190,
  },
  {
    name: 'Git',
    category: 'Tools',
    shortTag: 'GIT',
    focus: 'Version control, branching & clean history',
    accent: '#8B5CF6',
    orbitRing: 1,
    orbitAngle: 255,
  },
  {
    name: 'GitHub',
    category: 'Tools',
    shortTag: 'GH',
    focus: 'Collaborative hosting & open project workflows',
    accent: '#F5F5F7',
    orbitRing: 2,
    orbitAngle: 65,
  },
  {
    name: 'AI / ML Fundamentals',
    category: 'AI / ML',
    shortTag: 'AI',
    focus: 'Core concepts, data thinking & applied exploration',
    accent: '#A855F7',
    orbitRing: 1,
    orbitAngle: 325,
  },
];

export const DISASTERLENS_PROJECT = {
  id: 'disasterlens-ai',
  code: 'PROJECT 01 · CONCEPT & ACTIVE BUILD',
  name: 'DISASTERLENS AI',
  subtitle: 'AI-Powered Disaster Intelligence & Geospatial Monitoring Platform',
  status: 'In Development',
  description:
    'An AI-powered disaster intelligence, risk analysis, geospatial monitoring, and emergency response coordination platform — designed to synthesize fragmented spatial signals into clear, actionable situational awareness.',
  note:
    'Currently under active development. Conceptual architecture visuals are shown below while core modules are being designed and engineered. No live deployment or repository link is claimed yet.',
  tags: [
    'AI Risk Analysis',
    'Geospatial Monitoring',
    'Emergency Coordination',
    'Python',
    'MySQL',
    'Docker',
    'Web Interface',
  ],
  slides: [
    {
      id: 'vision',
      label: 'Orbital Vision',
      caption: 'Conceptual 3D terrain & orbital hazard visualization',
      image: './images/disasterlens-hero.jpg',
    },
    {
      id: 'radar',
      label: 'Risk Field Concept',
      caption: 'Conceptual flood & storm vector field monitoring view',
      image: './images/disasterlens-radar.jpg',
    },
  ],
  tabs: {
    overview: {
      heading: 'Mission & Problem Focus',
      body:
        'During severe weather and natural hazards, critical updates often sit scattered across disconnected feeds. DisasterLens AI is being conceived as a unified workspace that pairs geospatial context with AI-assisted risk framing so teams can interpret evolving conditions faster.',
      bullets: [
        'Geospatial terrain & hazard-zone visualization concept',
        'Structured risk-signal triage to reduce information overload',
        'Coordination workflows designed around clarity under pressure',
      ],
    },
    architecture: {
      heading: 'Planned System Layers',
      body:
        'The platform architecture is being planned in modular layers so each capability can be learned, prototyped, and validated step by step.',
      bullets: [
        'Data Layer — Structured ingestion pipelines & MySQL storage schemas',
        'Intelligence Layer — Python-based AI/ML risk analysis experiments',
        'Presentation Layer — Responsive web interface with map-first storytelling',
      ],
    },
    roadmap: {
      heading: 'Development Stages',
      body:
        'Honest stage-by-stage progression focused on solid engineering fundamentals before claiming production readiness.',
      bullets: [
        'Stage 1 (Active): Concept framing, visual identity & system design',
        'Stage 2 (Planned): Core backend data models & prototype ingestion',
        'Stage 3 (Planned): Risk-scoring exploration & interactive map UI',
      ],
    },
  },
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    index: '01',
    phase: 'Foundation',
    title: 'Learning Programming',
    summary:
      'Started building core computational thinking with C, C++, Python, and Java — focusing on syntax, logic, loops, and structured problem solving.',
    tags: ['C', 'C++', 'Python', 'Java'],
    accent: '#38BDF8',
  },
  {
    index: '02',
    phase: 'Engineering',
    title: 'Exploring Software Development',
    summary:
      'Connected programming fundamentals with how real web interfaces and relational databases fit together using HTML, CSS, JavaScript, and MySQL.',
    tags: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    accent: '#8B5CF6',
  },
  {
    index: '03',
    phase: 'Creation',
    title: 'Building Projects',
    summary:
      'Shifted from passive tutorials to active creation — conceiving DisasterLens AI and crafting expressive interactive web experiences like this portfolio.',
    tags: ['DisasterLens AI', 'Interactive Web', 'UI/UX'],
    accent: '#A855F7',
  },
  {
    index: '04',
    phase: 'Workflow',
    title: 'Learning Modern Tools',
    summary:
      'Adopted disciplined developer workflows including Git version control, GitHub collaboration, and foundational containerization concepts with Docker.',
    tags: ['Git', 'GitHub', 'Docker'],
    accent: '#67E8F9',
  },
  {
    index: '05',
    phase: 'Intelligence',
    title: 'Exploring AI',
    summary:
      'Diving into AI and machine learning fundamentals while experimenting with AI-assisted creative development to amplify speed and visual ambition.',
    tags: ['AI / ML Fundamentals', 'Creative AI', 'Geospatial'],
    accent: '#C084FC',
  },
  {
    index: '06',
    phase: 'Growth',
    title: 'Developing Professional Skills',
    summary:
      'Sharpening communication, documentation, consistency, and entrepreneurial thinking through coursework, assignments like InAmigos Foundation, and public learning.',
    tags: ['Problem Solving', 'Documentation', 'Leadership'],
    accent: '#8B5CF6',
  },
];

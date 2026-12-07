export const personalInfo = {
  name: 'Anas Furqan',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'Real-Time Systems Builder',
    'AI-Focused Developer',
    'Hackathon Lead',
    'Systems Engineer',
    'Competitive Programmer',
  ],
  tagline: 'Building production systems at the intersection of performance, real-time collaboration, and AI.',
  location: 'Karachi, Pakistan',
  email: 'anasfurqan643@gmail.com',
  phone: '+92 317 4724801',
  github: 'https://github.com/Anas-Furqan',
  linkedin: 'https://www.linkedin.com/in/anas-furqan/',
  whatsapp: 'https://wa.me/923174724801',
  bio: 'I build real-time web apps and AI tools. CS student at FAST-NUCES, Karachi.',
};

/* ════════════════════════════════════════
   PROJECTS — `id` is the URL slug (/projects/[id])
════════════════════════════════════════ */

export interface Project {
  id: string;
  name: string;
  /** One line, shown on cards */
  tagline: string;
  /** Short paragraph, shown on the project page */
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
  category: string;
  featured: boolean;
  event?: string;
  role?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: 'ligma',
    name: 'LIGMA',
    tagline: 'Real-time collaborative whiteboard with CRDT sync and AI task extraction.',
    description:
      'Teams brainstorm together on an infinite canvas. Edits sync live between clients and merge without conflicts, and an AI pass turns notes into action items.',
    tech: ['Next.js', 'TypeScript', 'Socket.IO', 'Yjs', 'Excalidraw', 'Zustand', 'PostgreSQL', 'MinIO', 'Express.js', 'JWT'],
    demo: 'https://ligma-dd.vercel.app/',
    category: 'Real-Time',
    featured: true,
    event: 'DevDay Hackathon',
    role: 'Full-stack lead',
    highlights: [
      'Conflict-free concurrent editing with Yjs (CRDT)',
      'Socket.IO delta sync, debounced to 50 ms',
      'Per-element access control enforced on the server',
      'Append-only event log for session replay',
    ],
  },
  {
    id: 'ai-interview-coach',
    name: 'AI Interview Coach',
    tagline: 'Practice interviews with live AI feedback and a 3D interviewer.',
    description:
      'Interview practice app with real-time AI feedback, a 3D scene, PDF resume export and Firebase-backed sessions. Built at the Build With AI hackathon.',
    tech: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'Firebase', 'MUI', 'Recharts'],
    demo: 'https://ai-interview-bwai.vercel.app/',
    category: 'AI',
    featured: true,
    event: 'Build With AI',
  },
  {
    id: 'psl-nexus',
    name: 'PSL Nexus',
    tagline: 'On-chain cricket predictions for the Pakistan Super League.',
    description:
      'Fans connect a wallet, make predictions on Ethereum and explore matches in 3D.',
    tech: ['Next.js', 'TypeScript', 'Wagmi', 'Viem', 'RainbowKit', 'React Three Fiber', 'GSAP', 'TanStack Query'],
    github: 'https://github.com/Anas-Furqan/PSL-Nexus',
    demo: 'https://psl-nexus-jet.vercel.app/',
    category: 'Web3',
    featured: true,
  },
  {
    id: 'competiconnect',
    name: 'CompetiConnect',
    tagline: 'Matches competitors with the right competitions.',
    description:
      'Built with the team that won the Web Development track at AI FEST 5.0. Matching, leaderboards and event management in one place.',
    tech: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/owaisrafiq05/CompetiConnect-Frontend-NED',
    demo: 'https://competi-connect-frontend-ned.vercel.app',
    category: 'Web',
    featured: true,
    event: 'AI FEST winner',
  },
  {
    id: 'national-tax',
    name: 'National Tax Law Associates',
    tagline: 'Website and CMS for a tax consultancy firm.',
    description:
      'Client site for a tax consultancy with a React front end, Node.js API and MongoDB-backed content.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'HeroUI', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Anas-Furqan/National-Tax-Frontend-TECHWON',
    demo: 'https://nationaltaxassociates.com',
    image: '/projects/national.webp',
    category: 'Full Stack',
    featured: true,
    event: 'Client work',
  },
  {
    id: 'khata-app',
    name: 'Cloth Inventory Manager',
    tagline: 'Ledger, billing and inventory for a cloth business.',
    description:
      'Tracks customer ledgers, generates bills, follows up on outstanding dues and manages stock.',
    tech: ['Laravel', 'PHP', 'React', 'Inertia.js', 'MySQL'],
    github: 'https://github.com/Anas-Furqan/khata-app',
    image: '/projects/khata-app.webp',
    category: 'Full Stack',
    featured: false,
  },
  {
    id: 'decorvista',
    name: 'Decor Vista',
    tagline: 'E-commerce store for home decor.',
    description: 'Product management, cart and orders for a home decor brand.',
    tech: ['Laravel', 'PHP', 'Bootstrap', 'MySQL'],
    github: 'https://github.com/Anas-Furqan/DecorVIsta',
    image: '/projects/decorvista.webp',
    category: 'Full Stack',
    featured: false,
  },
  {
    id: 'thebook',
    name: 'The Book',
    tagline: 'Publishing platform where authors list their books.',
    description: 'Authors register and publish books; readers browse and discover. Includes an admin panel.',
    tech: ['Laravel', 'PHP', 'Bootstrap', 'MySQL'],
    github: 'https://github.com/Anas-Furqan/TheBook',
    image: '/projects/thebook.webp',
    category: 'Full Stack',
    featured: false,
  },
  {
    id: 'plantnest',
    name: 'Plant Nest',
    tagline: 'E-commerce store for plants and accessories.',
    description: 'Online plant shop with ordering and product management.',
    tech: ['Laravel', 'PHP', 'Bootstrap', 'MySQL'],
    github: 'https://github.com/Anas-Furqan/PlantNest',
    image: '/projects/plantnest.webp',
    category: 'Full Stack',
    featured: false,
  },
  {
    id: 'nail-art',
    name: 'Nail Art Studio',
    tagline: 'Landing page for a nail art studio.',
    description: 'Responsive, animated landing page in plain HTML, CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Anas-Furqan/Nail-Art',
    demo: 'https://anas-furqan.github.io/Nail-Art/',
    image: '/projects/nail-art.webp',
    category: 'Frontend',
    featured: false,
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    tagline: 'This site.',
    description: 'Personal portfolio built with Next.js, TypeScript and Tailwind CSS.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Anas-Furqan/Portfolio',
    demo: 'https://portfolio-anasfurqan.vercel.app',
    category: 'Frontend',
    featured: false,
  },
];

export const getProject = (id: string) => projects.find((p) => p.id === id);
export const featuredProjects = projects.filter(p => p.featured);
export const moreProjects = projects.filter(p => !p.featured);

/* ════════════════════════════════════════
   EXPERIENCE
════════════════════════════════════════ */

export const experiences = [
  {
    role: 'Hackathon Head',
    org: "Developers' Day — ACM NUCES",
    type: 'Leadership',
    period: 'Feb 2026 – Present',
    location: 'Karachi, Pakistan',
    current: true,
    points: [
      "Leading the Hackathon module for Developers' Day (FAST-NUCES flagship annual event)",
      'Managing end-to-end execution: problem statements, judge coordination, team logistics',
      'Overseeing 100+ participant hackathon operations',
    ],
    color: '#6366f1',
  },
  {
    role: 'AI Competitions Module Co-Head',
    org: "PROCOM'26 — FAST-NUCES Karachi",
    type: 'Leadership',
    period: 'Nov 2025 – Present',
    location: 'Karachi, Pakistan',
    current: true,
    points: [
      "Co-headed the AI Grand Prix module at PROCOM'26",
      'Designed AI challenges and ran event operations',
    ],
    color: '#8b5cf6',
  },
  {
    role: 'Hackathon Co-Head',
    org: 'ACM NUCES KHI',
    type: 'Leadership',
    period: 'Oct 2025 – Present',
    location: 'Karachi, Pakistan',
    current: true,
    points: [
      'Led hackathon competition execution for the ACM chapter',
      'Coordinated participants, mentors, judges, and event flow',
    ],
    color: '#06b6d4',
  },
  {
    role: 'Backend Developer',
    org: 'Techwon',
    type: 'Freelance',
    period: 'Feb 2026 – Present',
    location: 'Remote',
    current: true,
    points: [
      'Building backend APIs and scalable web systems for client projects',
      'Contributing to production-grade client solutions',
    ],
    color: '#10b981',
  },
  {
    role: 'Laravel Developer (Intern)',
    org: 'DriesTech',
    type: 'Internship',
    period: 'Aug 2024 – Oct 2024',
    location: 'Karachi, Pakistan',
    current: false,
    points: [
      'Built and maintained Laravel-based production applications',
      'Collaborated with senior developers on real client deliverables',
    ],
    color: '#f59e0b',
  },
];

/* ════════════════════════════════════════
   EDUCATION
════════════════════════════════════════ */

export const education = [
  {
    degree: 'B.S. Computer Science',
    institution: 'FAST-NUCES',
    period: 'July 2025 – Present',
    note: '100% Merit Scholarship — 2nd position across Karachi (BIEK)',
    status: 'In Progress',
    color: '#6366f1',
  },
  {
    degree: 'Advanced Diploma in Software Engineering',
    institution: 'Aptech Learning Center',
    period: '2022 – 2025',
    note: 'Distinction — comprehensive 3-year full-stack engineering program',
    status: 'Completed',
    color: '#8b5cf6',
  },
  {
    degree: 'Intermediate — Computer Science',
    institution: 'Bahria College Karsaz',
    period: '2023 – 2025',
    note: '2nd Position — BIEK Board, Karachi',
    status: 'Completed',
    color: '#06b6d4',
  },
  {
    degree: 'Matriculation — Computer Science',
    institution: 'Al-Badar Higher Secondary School',
    period: '2021 – 2023',
    note: 'Foundation in computer science and mathematics',
    status: 'Completed',
    color: '#10b981',
  },
];

/* ════════════════════════════════════════
   TECH STACK (REAL only)
════════════════════════════════════════ */

export const techStack = {
  Frontend: [
    { name: 'React',           level: 'Expert' },
    { name: 'Next.js',         level: 'Expert' },
    { name: 'TypeScript',      level: 'Advanced' },
    { name: 'Tailwind CSS',    level: 'Expert' },
    { name: 'Framer Motion',   level: 'Advanced' },
    { name: 'GSAP',            level: 'Intermediate' },
    { name: 'Three.js / R3F',  level: 'Intermediate' },
    { name: 'Excalidraw',      level: 'Intermediate' },
    { name: 'Zustand',         level: 'Advanced' },
    { name: 'MUI',             level: 'Intermediate' },
  ],
  'Real-Time': [
    { name: 'Socket.IO',   level: 'Advanced' },
    { name: 'Yjs (CRDT)',  level: 'Advanced' },
    { name: 'WebRTC',      level: 'Intermediate' },
    { name: 'y-socket.io', level: 'Advanced' },
    { name: 'y-webrtc',    level: 'Intermediate' },
  ],
  Backend: [
    { name: 'Node.js',     level: 'Advanced' },
    { name: 'Express.js',  level: 'Advanced' },
    { name: 'Laravel',     level: 'Advanced' },
    { name: 'PHP',         level: 'Advanced' },
    { name: 'JWT Auth',    level: 'Advanced' },
    { name: 'REST APIs',   level: 'Expert' },
  ],
  Database: [
    { name: 'PostgreSQL',  level: 'Advanced' },
    { name: 'MySQL',       level: 'Advanced' },
    { name: 'MongoDB',     level: 'Intermediate' },
    { name: 'MinIO',       level: 'Intermediate' },
    { name: 'Firebase',    level: 'Intermediate' },
  ],
  Blockchain: [
    { name: 'Wagmi',       level: 'Intermediate' },
    { name: 'Viem',        level: 'Intermediate' },
    { name: 'RainbowKit',  level: 'Intermediate' },
    { name: 'Ethereum/EVM',level: 'Intermediate' },
  ],
};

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
  /** Shown as "Context" on the project page, and on cards */
  event?: string;
  role?: string;
  year?: string;
  /** e.g. "24 hours" or "27–29 Jan 2026"; shown with the year */
  timeline?: string;
  team?: string;
  award?: string;
  /** Project page "Overview": 2–3 short paragraphs (problem → what was built → result). Falls back to description. */
  overview?: string[];
  highlights?: { title: string; text: string }[];
  /** Extra screenshots; the gallery shows when there is more than one image in total */
  gallery?: string[];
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
    image: '/projects/ligma.webp',
    category: 'Real-Time',
    featured: true,
    event: 'DevDay Hackathon',
    role: 'Full-stack lead',
    highlights: [
      { title: 'Conflict-free editing', text: 'Concurrent edits merge without conflicts using Yjs (CRDT).' },
      { title: 'Delta sync', text: 'Socket.IO sends only changes, debounced to 50 ms.' },
      { title: 'Server-side permissions', text: 'Per-element access control enforced on the server.' },
      { title: 'Session replay', text: 'An append-only event log lets a session be replayed.' },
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
    image: '/projects/ai-interview-coach.webp',
    category: 'AI',
    featured: true,
    event: 'Build With AI hackathon',
    year: '2026',
    timeline: '24 hours',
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
    image: '/projects/psl-nexus.webp',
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
    image: '/projects/competiconnect.webp',
    category: 'Web',
    featured: true,
    event: 'AI FEST 5.0, NED University',
    year: '2026',
    timeline: '27–29 Jan 2026',
    award: 'Winner, Web Development track',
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
    image: '/projects/national-tax.webp',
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
    image: '/projects/portfolio.webp',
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

export interface Role {
  title: string;
  type?: string;
  period: string;
  note?: string;
  current?: boolean;
}

export interface Org {
  org: string;
  meta?: string;
  roles: Role[];
}

export const work: Org[] = [
  {
    org: 'BytesPak',
    meta: 'Karachi · On-site',
    roles: [
      {
        title: 'Full Stack Engineer',
        type: 'Full-time',
        period: 'Aug 2026 – Sep 2026',
        note: 'Worked on real-world web development tasks and application features with the team.',
      },
      {
        title: 'Full Stack Developer Intern',
        type: 'Internship',
        period: 'Jun 2026 – Jul 2026',
        note: 'Hands-on full-stack development on real projects.',
      },
    ],
  },
  {
    org: 'Driestech',
    meta: 'Remote',
    roles: [{ title: 'Back End Developer', type: 'Freelance', period: 'Jul 2025 – Sep 2025' }],
  },
  {
    org: 'Tech Xperts',
    meta: 'Karachi · Hybrid',
    roles: [
      {
        title: 'Laravel Developer',
        type: 'Internship',
        period: 'Aug 2024 – Oct 2024',
        note: 'Web development and team projects in Laravel.',
      },
    ],
  },
];

export const leadership: Org[] = [
  {
    org: 'ACM NUCES KHI',
    roles: [
      {
        title: 'Assistant Director of Technology',
        period: 'Sep 2026 – Present',
        current: true,
        note: 'Coordinating technical requirements for events and competitions.',
      },
      {
        title: 'Hackathon Co-Head',
        period: 'Oct 2025 – Sep 2026',
        note: 'Led the hackathon: teams, mentors and event operations.',
      },
    ],
  },
  {
    org: "Developers' Day — ACM NUCES",
    roles: [
      {
        title: 'Hackathon Head',
        period: 'Feb 2026 – Apr 2026',
        note: 'Led the DevDay hackathon from planning to execution.',
      },
    ],
  },
  {
    org: 'PROCOM — FAST-NUCES',
    roles: [
      { title: 'Head of Development Competitions', period: 'Sep 2026 – Present', current: true },
      {
        title: 'AI Competitions Module Co-Head',
        period: 'Nov 2025 – Sep 2026',
        note: 'Planned and ran the AI Grand Prix module.',
      },
    ],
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
    note: '100% merit scholarship',
    status: 'In Progress',
    certId: 'fast-scholarship',
  },
  {
    degree: 'Advanced Diploma in Software Engineering',
    institution: 'Aptech Learning Center',
    period: '2022 – 2025',
    note: 'Graduated with Distinction',
    certId: 'aptech-diploma',
    status: 'Completed',
  },
  {
    degree: 'Intermediate — Computer Science',
    institution: 'Bahria College Karsaz',
    period: '2023 – 2025',
    note: '2nd position in Karachi, BIEK 2025',
    certId: 'board-top-group',
    status: 'Completed',
  },
  {
    degree: 'Matriculation — Computer Science',
    institution: 'Al-Badar Higher Secondary School',
    period: '2021 – 2023',
    note: '',
    status: 'Completed',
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

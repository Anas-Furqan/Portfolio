export type AchievementType =
  | 'hackathon-win'
  | 'hackathon-runner'
  | 'competition'
  | 'certificate'
  | 'scholarship'
  | 'recognition'
  | 'academic'
  | 'group';

export interface Achievement {
  id: string;
  type: AchievementType;
  title: string;
  issuer: string;
  date: string;
  description: string;
  certUrl?: string;
  pdfUrl?: string;
  shieldUrl?: string;
  medalUrl?: string;
  groupedShields?: { url: string; label: string }[];
  projectName?: string;
  projectDemo?: string;
  projectGithub?: string;
  tags?: string[];
  highlighted?: boolean;
  /** Lower = shown first */
  order: number;
}

export const achievements: Achievement[] = [
  /* ──────────────────────────────────
     1. SCHOLARSHIP (highest prestige)
  ────────────────────────────────── */
  {
    id: 'fast-scholarship',
    type: 'scholarship',
    title: '100% Merit Scholarship',
    issuer: 'FAST-NUCES',
    date: '2025',
    description: '100% merit scholarship for the BS Computer Science program, awarded for 2nd position in the BIEK HSSC (Science General) exams.',
    certUrl: '/certificates/merit-scholarship.png',
    tags: ['Scholarship', 'Academic', 'FAST-NUCES'],
    highlighted: true,
    order: 1,
  },

  /* ──────────────────────────────────
     2. BOARD TOPPER
  ────────────────────────────────── */
  {
    id: 'board-top-group',
    type: 'group',
    title: 'BIEK 2nd Position & Academic Awards',
    issuer: 'BIEK · Bahria College · VMA',
    date: '2023 – 2025',
    description:
      '2nd position in Karachi in the BIEK HSC (Science General) 2025 exams, plus awards for HSSC-I (2023–24) and Matric (2023).',
    certUrl: '/certificates/1st-year.png',
    groupedShields: [
      { url: '/shields/board-top-1.png',      label: 'High Achievers 2025' },
      { url: '/shields/board-top-2.png',      label: 'Bahria HSC 2025'     },
      { url: '/shields/board-top-3.png',      label: 'VMA Inter 2025'      },
      { url: '/shields/vma-matric-shield.png', label: 'VMA Matric 2023'    },
      { url: '/shields/vma-matric-medal.png',  label: 'VMA Medal'          },
      { url: '/shields/1st-year-medal.png',    label: 'HSSC-I 2023–24'     },
    ],
    tags: ['Board Exam', 'Top Position', 'Academic', 'BIEK'],
    highlighted: true,
    order: 2,
  },

  /* ──────────────────────────────────
     3. MAJOR HACKATHON WINS
  ────────────────────────────────── */
  {
    id: 'aifest-winner',
    type: 'hackathon-win',
    title: 'Winner — AI FEST 5.0 (Web Development)',
    issuer: 'AI Club · NED University',
    date: '2026',
    description:
      'Won the Web Development track at AI FEST 5.0 (27–29 Jan 2026) with CompetiConnect, a platform that matches competitors with competitions.',
    certUrl: '/certificates/aifest-hackathon.png',
    shieldUrl: '/shields/aifest-shield.png',
    projectName: 'CompetiConnect',
    projectDemo: 'https://competi-connect-frontend-ned.vercel.app',
    projectGithub: 'https://github.com/owaisrafiq05/CompetiConnect-Frontend-NED',
    tags: ['Hackathon', 'Winner', 'AI'],
    highlighted: true,
    order: 3,
  },
  {
    id: 'smec-runner',
    type: 'hackathon-runner',
    title: "Runner Up — SMEC'26 Hackathon",
    issuer: 'Sir Syed University (SSUET)',
    date: '2026',
    description:
      "Runner up in the SMEC'26 hackathon (14–15 Jan 2026).",
    certUrl: '/certificates/smec-hackathon.png',
    shieldUrl: '/shields/smec-shield.png',
    tags: ['Hackathon', 'Runner Up'],
    highlighted: true,
    order: 4,
  },

  /* ──────────────────────────────────
     4. LEADERSHIP ACHIEVEMENTS
  ────────────────────────────────── */
  {
    id: 'procom-modulecohead',
    type: 'recognition',
    title: 'AI Competitions Module Co-Head',
    issuer: 'PROCOM · FAST-NUCES Karachi',
    date: '2025',
    description:
      'Co-headed the AI Grand Prix competition module at PROCOM — one of Pakistan\'s largest tech fests. Designed AI-focused challenges and coordinated the full event pipeline.',
    shieldUrl: '/shields/procom-modulecohead-shield.png',
    tags: ['Leadership', 'PROCOM', 'AI'],
    highlighted: false,
    order: 5,
  },
  {
    id: 'devday-sp',
    type: 'recognition',
    title: "Star Performer — Developers' Day '26",
    issuer: 'ACM NUCES · FAST-NUCES Karachi',
    date: '2026',
    description:
      "Recognised as Star Performer for work on Developers' Day '26, FAST-NUCES Karachi's annual tech event.",
    shieldUrl: '/shields/devday-sp-shield.png',
    tags: ['DevDay', 'ACM', 'Star Performer'],
    highlighted: false,
    order: 6,
  },

  /* ──────────────────────────────────
     5. OTHER COMPETITION ACHIEVEMENTS
  ────────────────────────────────── */
  {
    id: 'procom-astera',
    type: 'hackathon-win',
    title: "Winner — Astera AgentX, PROCOM'26",
    issuer: 'PROCOM · FAST-NUCES Karachi',
    date: '2026',
    description:
      "Won the Astera AgentX competition at PROCOM'26.",
    pdfUrl: '/certificates/procom-astera.pdf',
    shieldUrl: '/shields/astera-winner-shield.png',
    tags: ['PROCOM', 'AgentX', 'Winner'],
    highlighted: true,
    order: 5,
  },
  {
    id: 'procom-ba',
    type: 'recognition',
    title: "2nd Best Brand Ambassador — PROCOM'26",
    issuer: 'PROCOM · FAST-NUCES Karachi',
    date: '2026',
    description:
      "Served as a Brand Ambassador for PROCOM'26 and placed 2nd among ambassadors.",
    pdfUrl: '/certificates/procom-ba.pdf',
    shieldUrl: '/shields/procom-ba-shield.png',
    tags: ['PROCOM', 'Brand Ambassador'],
    highlighted: false,
    order: 7,
  },
  {
    id: 'coderscup',
    type: 'competition',
    title: "Coders Cup '25 — Competitive Programming",
    issuer: 'ACM NUCES · FAST-NUCES Karachi',
    date: '2025',
    description:
      "Competed in the competitive programming track at ACM Coders Cup '25. Also co-headed the team hackathon at the same event.",
    pdfUrl: '/certificates/coderscup.pdf',
    shieldUrl: '/shields/coderscup-shield.png',
    tags: ['Competitive Programming', 'CodersCup'],
    highlighted: false,
    order: 9,
  },
  {
    id: 'bwai',
    type: 'competition',
    title: 'Build With AI 24-Hour Hackathon',
    issuer: 'GDG on Campus · DHA Suffa University',
    date: '2026',
    description:
      'Built AI Interview Coach, an AI interview practice app, during the 24-hour BWAI Series hackathon.',
    certUrl: '/certificates/bwai-hackathon.png',
    projectName: 'AI Interview Coach',
    projectDemo: 'https://ai-interview-bwai.vercel.app/',
    projectGithub: 'https://github.com/Anas-Furqan/AI-Interview-Coach-BWAI-Frontend',
    tags: ['Hackathon', 'AI', 'BuildWithAI'],
    highlighted: false,
    order: 10,
  },
  {
    id: 'aptech-diploma',
    type: 'certificate',
    title: 'Advanced Diploma in Software Engineering — Distinction',
    issuer: 'Aptech Learning Center',
    date: '2025',
    description:
      'Completed the 3-year Advanced Diploma in Software Engineering with Distinction (awarded October 2025).',
    certUrl: '/certificates/aptech-diploma.png',
    tags: ['Diploma', 'Software Engineering', 'Distinction'],
    highlighted: false,
    order: 11,
  },

  /* ──────────────────────────────────
     6. VORTEX (last by priority)
  ────────────────────────────────── */
  {
    id: 'vortex-winner',
    type: 'hackathon-win',
    title: "Winner — Al-Khwarizmi's Arithmetic, Vortex",
    issuer: 'Bahria College Karsaz',
    date: '2024',
    description:
      "Won the Al-Khwarizmi's Arithmetic module (team Logic League) at Vortex, Bahria College's science olympiad.",
    certUrl: '/certificates/vortex-winner.png',
    shieldUrl: '/shields/vortex-winner-sheild.png',
    tags: ['Competition', 'Winner', 'Inter-College'],
    highlighted: false,
    order: 12,
  },
  {
    id: 'vortex-ba',
    type: 'recognition',
    title: 'Best Brand Ambassador — Vortex',
    issuer: 'Bahria College Karsaz',
    date: '2024',
    description:
      'Named Best Brand Ambassador at Vortex, Bahria College Karsaz.',
    certUrl: '/certificates/vortex-ba.png',
    shieldUrl: '/shields/vortex-ba-shield.png',
    tags: ['Vortex', 'Brand Ambassador', 'Inter-College'],
    highlighted: false,
    order: 13,
  },
];

export const sortedAchievements = [...achievements].sort((a, b) => a.order - b.order);
export const highlightedAchievements = sortedAchievements.filter(a => a.highlighted);
export const regularAchievements = sortedAchievements.filter(a => !a.highlighted);

export type AchievementTypeConfig = {
  label: string;
  color: string;
  tagClass: string;
};

export const achievementTypeConfig: Record<AchievementType, AchievementTypeConfig> = {
  'hackathon-win':    { label: 'Winner 🏆',      color: '#fbbf24', tagClass: 'tag-amber'   },
  'hackathon-runner': { label: 'Runner Up 🥈',   color: '#38bdf8', tagClass: 'tag-cyan'    },
  competition:        { label: 'Competition',    color: '#818cf8', tagClass: 'tag-indigo'  },
  certificate:        { label: 'Certificate',    color: '#34d399', tagClass: 'tag-emerald' },
  scholarship:        { label: 'Scholarship ⭐', color: '#34d399', tagClass: 'tag-emerald' },
  recognition:        { label: 'Recognition',    color: '#c084fc', tagClass: 'tag-violet'  },
  academic:           { label: 'Academic',       color: '#38bdf8', tagClass: 'tag-cyan'    },
  group:              { label: 'Collection 🎖️', color: '#fbbf24', tagClass: 'tag-amber'   },
};

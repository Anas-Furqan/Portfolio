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
  /** Show the award photo first, the certificate as secondary */
  primaryMedia?: 'shield';
  medalUrl?: string;
  groupedShields?: { url: string; label: string }[];
  projectName?: string;
  /** Slug of a page under /projects */
  projectSlug?: string;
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
    certUrl: '/certificates/merit-scholarship.webp',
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
    title: '2nd Position — BIEK Karachi',
    issuer: 'BIEK · Bahria College · VMA',
    date: '2023 – 2025',
    description:
      '2nd position in Karachi in the BIEK HSC (Science General) 2025 exams, plus awards for HSSC-I (2023–24) and Matric (2023).',
    certUrl: '/certificates/1st-year.webp',
    groupedShields: [
      { url: '/shields/board-top-1.webp',      label: 'High Achievers 2025' },
      { url: '/shields/board-top-2.webp',      label: 'Bahria HSC 2025'     },
      { url: '/shields/board-top-3.webp',      label: 'VMA Inter 2025'      },
      { url: '/shields/vma-matric-shield.webp', label: 'VMA Matric 2023'    },
      { url: '/shields/vma-matric-medal.webp',  label: 'VMA Medal'          },
      { url: '/shields/1st-year-medal.webp',    label: 'HSSC-I 2023–24'     },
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
    certUrl: '/certificates/aifest-hackathon.webp',
    shieldUrl: '/shields/aifest-shield.webp',
    primaryMedia: 'shield',
    projectName: 'CompetiConnect',
    projectSlug: 'competiconnect',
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
    certUrl: '/certificates/smec-hackathon.webp',
    shieldUrl: '/shields/smec-shield.webp',
    primaryMedia: 'shield',
    tags: ['Hackathon', 'Runner Up'],
    highlighted: true,
    order: 4,
  },

  /* ──────────────────────────────────
     4. LEADERSHIP ACHIEVEMENTS
  ────────────────────────────────── */
  {
    id: 'devday-sp',
    type: 'recognition',
    title: "Star Performer — Developers' Day '26",
    issuer: 'ACM NUCES · FAST-NUCES Karachi',
    date: '2026',
    description:
      "Recognised as Star Performer for work on Developers' Day '26, FAST-NUCES Karachi's annual tech event.",
    shieldUrl: '/shields/devday-sp-shield.webp',
    tags: ['DevDay', 'ACM', 'Star Performer'],
    highlighted: true,
    order: 6,
  },

  /* ──────────────────────────────────
     5. OTHER COMPETITION ACHIEVEMENTS
  ────────────────────────────────── */
  {
    id: 'devday-head',
    type: 'recognition',
    title: "Hackathon Head — Developers' Day, ACM NUCES",
    issuer: 'ACM NUCES · FAST-NUCES Karachi',
    date: '2026',
    description: "Shield for leading the Developers' Day '26 hackathon (Development & Design), 30 April 2026.",
    shieldUrl: '/shields/devday-head-shield.webp',
    tags: ['DevDay', 'ACM', 'Leadership'],
    highlighted: false,
    order: 6.5,
  },
  {
    id: 'procom-star-performer',
    type: 'recognition',
    title: "Star Performer — PROCOM'26",
    issuer: 'PROCOM · FAST-NUCES Karachi',
    date: '2026',
    description: "Recognised as a Star Performer for work on PROCOM'26.",
    shieldUrl: '/shields/procom-sp-shield.webp',
    tags: ['PROCOM', 'Star Performer'],
    highlighted: false,
    order: 7.5,
  },
  {
    id: 'procom-astera',
    type: 'hackathon-win',
    title: "Winner — Astera AgentX, PROCOM'26",
    issuer: 'PROCOM · FAST-NUCES Karachi',
    date: '2026',
    description:
      "Won the Astera AgentX competition at PROCOM'26.",
    certUrl: '/certificates/procom-astera.webp',
    pdfUrl: '/certificates/procom-astera.pdf',
    shieldUrl: '/shields/astera-winner-shield.webp',
    primaryMedia: 'shield',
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
    certUrl: '/certificates/procom-ba.webp',
    pdfUrl: '/certificates/procom-ba.pdf',
    shieldUrl: '/shields/procom-ba-shield.webp',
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
    certUrl: '/certificates/coderscup.webp',
    pdfUrl: '/certificates/coderscup.pdf',
    shieldUrl: '/shields/coderscup-shield.webp',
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
    certUrl: '/certificates/bwai-hackathon.webp',
    projectName: 'AI Interview Coach',
    projectSlug: 'ai-interview-coach',
    projectDemo: 'https://ai-interview-bwai.vercel.app/',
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
    certUrl: '/certificates/aptech-diploma.webp',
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
    certUrl: '/certificates/vortex-winner.webp',
    shieldUrl: '/shields/vortex-winner-sheild.webp',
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
    certUrl: '/certificates/vortex-ba.webp',
    shieldUrl: '/shields/vortex-ba-shield.webp',
    tags: ['Vortex', 'Brand Ambassador', 'Inter-College'],
    highlighted: false,
    order: 13,
  },
];

export const sortedAchievements = [...achievements].sort((a, b) => a.order - b.order);
export const highlightedAchievements = sortedAchievements.filter(a => a.highlighted);
export const regularAchievements = sortedAchievements.filter(a => !a.highlighted);

export const achievementTypeLabel: Record<AchievementType, string> = {
  'hackathon-win':    'Winner',
  'hackathon-runner': 'Runner-up',
  competition:        'Competition',
  certificate:        'Certificate',
  scholarship:        'Scholarship',
  recognition:        'Recognition',
  academic:           'Academic',
  group:              'Academic',
};

export const getAchievement = (id: string) => achievements.find((a) => a.id === id);

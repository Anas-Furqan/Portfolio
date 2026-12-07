import { personalInfo, projects, techStack, work, leadership, education } from '@/data/content';
import { sortedAchievements } from '@/data/achievements';

/* ── Shared output primitives ───────────────────────────────── */

function Block({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-1 font-mono text-sm leading-relaxed">
      {children}
    </div>
  );
}

function SectionHeader({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 mb-3 mt-1">
      <span style={{ color: 'var(--accent)' }}>──</span>
      <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--accent)' }}>{text}</span>
      <span style={{ color: 'var(--accent)' }}>{'─'.repeat(Math.max(0, 30 - text.length))}</span>
    </div>
  );
}

function KV({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="flex items-baseline gap-3 py-0.5">
      <span className="font-mono text-xs w-20 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className="font-mono text-sm" style={{ color: accent ?? 'var(--text)' }}>{value}</span>
    </div>
  );
}

/* ── Command outputs ────────────────────────────────────────── */

export function HelpOutput() {
  const cmds = [
    { cmd: 'about',        desc: 'Who I am' },
    { cmd: 'skills',       desc: 'Tech stack by category' },
    { cmd: 'projects',     desc: 'List all projects' },
    { cmd: 'achievements', desc: 'Awards & certifications' },
    { cmd: 'education',    desc: 'Education & experience' },
    { cmd: 'contact',      desc: 'Get in touch' },
    { cmd: 'clear',        desc: 'Clear terminal' },
    { cmd: 'exit',         desc: 'Back to the main site' },
  ];
  return (
    <Block>
      <SectionHeader text="Available Commands" />
      <div className="space-y-1">
        {cmds.map(({ cmd, desc }) => (
          <div key={cmd} className="flex items-baseline gap-4">
            <span className="font-mono text-sm w-28 flex-shrink-0" style={{ color: 'var(--accent)' }}>{cmd}</span>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{desc}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
        ↑/↓ history · Tab autocomplete · Click commands in guide panel
      </div>
    </Block>
  );
}

export function AboutOutput() {
  return (
    <Block>
      <SectionHeader text="About" />
      <div className="mb-4 p-4 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}>
        <p className="font-mono text-lg font-bold" style={{ color: 'var(--text)' }}>{personalInfo.name}</p>
        <p className="font-mono text-sm mt-0.5" style={{ color: 'var(--accent)' }}>{personalInfo.title}</p>
        <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{personalInfo.location}</p>
      </div>
      <p className="text-sm leading-relaxed mb-4 max-w-lg" style={{ color: 'var(--text-muted)' }}>{personalInfo.bio}</p>
      <KV label="email"    value={personalInfo.email}              accent="var(--accent)" />
      <KV label="github"   value="github.com/Anas-Furqan"          accent="var(--accent)" />
      <KV label="linkedin" value="linkedin.com/in/anas-furqan"     accent="var(--accent)" />
    </Block>
  );
}

export function SkillsOutput() {
  return (
    <Block>
      <SectionHeader text="Tech Stack" />
      <div className="space-y-4">
        {Object.keys(techStack).map(cat => {
          const items = techStack[cat as keyof typeof techStack] ?? [];
          return (
            <div key={cat}>
              <p className="font-mono text-xs mb-1.5" style={{ color: 'var(--accent)' }}>[ {cat} ]</p>
              <div className="flex flex-wrap gap-1.5 pl-2">
                {items.map(item => (
                  <span key={item.name} className="font-mono text-xs px-2 py-0.5 rounded-md"
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Block>
  );
}

/**
 * Projects output — shows LIST ONLY.
 * Clicking a project calls onSelect(project) to open a modal.
 */
export function ProjectsOutput({ onSelect }: { onSelect: (id: string) => void }) {
  const allProjects = projects;

  return (
    <Block>
      <SectionHeader text={`Projects (${allProjects.length})`} />
      <div className="space-y-2">
        {allProjects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg group transition-all duration-150"
            style={{ background: 'var(--surface)', border: '1px solid transparent' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
              (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
            }}
          >
            <span className="font-mono text-xs w-6 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex-1 min-w-0">
              <span className="font-mono text-sm font-semibold" style={{ color: 'var(--text)' }}>{p.name}</span>
              <span className="font-mono text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{p.tagline}</span>
            </div>
            <span className="font-mono text-xs flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: 'var(--accent)' }}>
              → view
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
        Click a project to open its page
      </p>
    </Block>
  );
}

export function AchievementsOutput({ onView }: { onView: (id: string) => void }) {
  return (
    <Block>
      <SectionHeader text={`Achievements (${sortedAchievements.length})`} />
      <div className="space-y-2">
        {sortedAchievements.map((a, i) => {
          return (
            <button
              key={a.id}
              onClick={() => onView(a.id)}
              className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg group transition-all duration-150"
              style={{ background: 'var(--surface)', border: '1px solid transparent' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
                (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
              }}
            >
              <span className="font-mono text-xs w-6 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-mono text-sm" style={{ color: 'var(--text)' }}>{a.title}</span>
                <span className="font-mono text-xs ml-2" style={{ color: 'var(--accent)' }}>{a.issuer}</span>
              </div>
              <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{a.date}</span>
              <span className="font-mono text-xs flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: 'var(--accent)' }}>
                → view
              </span>
            </button>
          );
        })}
      </div>
    </Block>
  );
}

export function EducationOutput() {
  return (
    <Block>
      <SectionHeader text="Education" />
      <div className="space-y-4 mb-6">
        {education.map(edu => (
          <div key={edu.institution} className="pl-2 border-l" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono text-sm font-bold" style={{ color: 'var(--text)' }}>{edu.degree}</p>
            <KV label="school" value={edu.institution} accent="var(--accent)" />
            <KV label="period" value={edu.period} />
            {edu.note && <KV label="note" value={edu.note} />}
          </div>
        ))}
      </div>

      <SectionHeader text="Experience" />
      <div className="space-y-4">
        {[...work, ...leadership].map(o => (
          <div key={o.org} className="pl-2 border-l" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono text-sm font-bold" style={{ color: 'var(--text)' }}>{o.org}</p>
            {o.roles.map(r => (
              <div key={r.title} className="flex items-center gap-2 mt-1">
                {r.current && (
                  <span className="font-mono text-xs px-1.5 py-px rounded"
                    style={{ background: 'var(--surface)', color: 'var(--accent)', border: '1px solid var(--border-strong)' }}>
                    current
                  </span>
                )}
                <KV label="role" value={`${r.title} · ${r.period}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Block>
  );
}

export function ContactOutput() {
  return (
    <Block>
      <SectionHeader text="Contact" />
      <p className="font-mono text-sm mb-4 max-w-md" style={{ color: 'var(--text-muted)' }}>
        Open to full-stack roles, hackathon collabs, and interesting problems.
      </p>
      <KV label="email"    value={personalInfo.email}               accent="var(--accent)" />
      <KV label="github"   value="github.com/Anas-Furqan"           accent="var(--accent)" />
      <KV label="linkedin" value="linkedin.com/in/anas-furqan"      accent="var(--accent)" />
      <KV label="whatsapp" value={personalInfo.phone}               />
      <KV label="location" value={personalInfo.location}            />
    </Block>
  );
}

export function NotFoundOutput({ cmd }: { cmd: string }) {
  return (
    <div className="font-mono text-sm" style={{ color: 'var(--danger)' }}>
      command not found: <span style={{ color: 'var(--text)' }}>{cmd}</span>
      <span className="ml-3" style={{ color: 'var(--text-muted)' }}>— type 'help' for commands</span>
    </div>
  );
}

export const COMMAND_LIST = [
  'about', 'skills', 'projects', 'achievements', 'education', 'contact', 'help', 'clear', 'exit',
];

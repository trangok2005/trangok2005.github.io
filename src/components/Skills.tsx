import {
  Atom,
  Braces,
  Cloud,
  CodeXml,
  Container,
  Database,
  FileText,
  GitBranch,
  KeyRound,
  Layers,
  Palette,
  Radio,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TestTubeDiagonal,
  Wrench,
  Workflow,
  Boxes,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillGroups } from '../data/skills';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons: Record<string, LucideIcon> = {
  braces: Braces,
  server: Server,
  shield: ShieldCheck,
  key: KeyRound,
  database: Database,
  boxes: Boxes,
  cloud: Cloud,
  sparkles: Sparkles,
  radio: Radio,
  container: Container,
  git: GitBranch,
  workflow: Workflow,
  send: Send,
  file: FileText,
  code: CodeXml,
  layers: Layers,
  atom: Atom,
  smartphone: Smartphone,
  palette: Palette,
  test: TestTubeDiagonal,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-section">
      <div className="page-container">
        <Reveal>
          <div id="skills-heading">
            <SectionHeading
              eyebrow="02 / Skills"
              title="Tools I use to"
              accent="ship backends."
              description="Grouped by how I use them, not by arbitrary percentages."
              centered
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const GroupIcon = icons[group.icon] ?? Layers;
            return (
              <Reveal key={group.title} delay={groupIndex * 0.06}>
                <article className="glass-card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-violet-brand">
                      <GroupIcon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-bold tracking-tight">{group.title}</h3>
                      <p className="mono-label mt-0.5 text-muted">{group.skills[0]?.level ?? 'Used in projects'}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const Icon = icons[skill.icon] ?? Server;
                      return (
                        <span key={skill.name} className="skill-chip">
                          <Icon size={13} className="text-violet-brand" aria-hidden="true" />
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

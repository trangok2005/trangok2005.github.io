import { Award, Boxes, GraduationCap, MapPin, Sparkles, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { aboutEducation, aboutInfo, aboutStats, aboutTooling } from '../data/about';
import { site } from '../data/site';
import CountUp from './CountUp';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons: Record<string, LucideIcon> = {
  mapPin: MapPin,
  graduationCap: GraduationCap,
  award: Award,
  sparkles: Sparkles,
  boxes: Boxes,
  workflow: Workflow,
};

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-section">
      <div className="page-container grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-6">
          <div id="about-heading">
            <SectionHeading eyebrow="01 / About" title="Building backends" accent="that matter." />
          </div>
          <p className="mt-7 text-base leading-relaxed text-muted sm:text-lg">{site.about}</p>

          <div className="glass-card mt-8 p-5">
            <div className="flex gap-4">
              <div className="flex flex-col items-center" aria-hidden="true">
                <span className="bg-violet-brand h-3 w-3 rounded-full" />
                <span className="mt-2 w-px flex-1 bg-line" />
              </div>
              <div>
                <p className="font-semibold">{aboutEducation.school}</p>
                <p className="mt-1 text-sm text-muted">{aboutEducation.degree}</p>
                <p className="mono-label mt-3 text-muted">{aboutEducation.period}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-6">
          {aboutInfo.map((card, index) => {
            const Icon = icons[card.icon] ?? Sparkles;
            return (
              <Reveal key={card.label} delay={index * 0.06}>
                <div className="glass-card h-full p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-violet-brand">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <p className="mono-label mt-4 text-muted">{card.label}</p>
                  <p className="mt-1.5 text-sm font-semibold leading-snug">{card.value}</p>
                </div>
              </Reveal>
            );
          })}

          {aboutStats.map((stat) => {
            const Icon = icons[stat.icon] ?? Boxes;
            return (
              <Reveal key={stat.label} delay={0.24}>
                <div className="glass-card h-full p-5">
                  <Icon size={20} aria-hidden="true" />
                  <p className="mt-4 text-4xl font-extrabold tracking-tight">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mono-label mt-1 text-muted">{stat.label}</p>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <div className="glass-card h-full p-5">
              <Workflow size={20} aria-hidden="true" />
              <p className="mono-label mt-4 text-muted">{aboutTooling.label}</p>
              <p className="mt-1.5 text-sm font-semibold leading-snug">{aboutTooling.value}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

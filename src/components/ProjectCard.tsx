import type { MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '../data/projects';
import GitHubIcon from './GitHubIcon';

type ProjectCardProps = {
  project: Project;
  onOpen: () => void;
};

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const linkClass =
    'relative z-20 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-strong px-4 py-2 font-mono text-xs font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-violet-brand';

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className={`glass-card group relative h-full overflow-hidden ${
        project.featured ? 'lg:grid lg:grid-cols-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open details for ${project.title}`}
        className="absolute inset-0 z-10 rounded-[inherit]"
      />

      <div
        className={`relative overflow-hidden ${
          project.featured ? 'h-52 lg:h-full lg:min-h-[24rem]' : 'h-48'
        }`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f1a]/70 via-transparent to-transparent" aria-hidden="true" />
        {project.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-violet-brand px-3 py-1 font-mono text-[11px] font-semibold text-button-text shadow-lg">
            {project.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col p-6">
        <p className="mono-label font-semibold text-violet-brand">{project.role}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.usageLine && <p className="mt-3 text-sm font-semibold">{project.usageLine}</p>}

        <ul className="mt-5 space-y-2.5">
          {(project.featured ? project.highlights : project.highlights.slice(0, 3)).map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm leading-snug text-muted">
              <span className="bg-violet-brand mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer noopener" className={linkClass}>
              Live Demo
              <ExternalLink size={13} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {project.links.source && (
            <a href={project.links.source} target="_blank" rel="noreferrer noopener" className={linkClass}>
              Source Code
              <GitHubIcon size={13} />
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <button
            type="button"
            onClick={onOpen}
            className="relative z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-xs font-semibold text-muted transition-colors hover:text-ink"
          >
            Details
            <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

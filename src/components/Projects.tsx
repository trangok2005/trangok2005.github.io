import { useCallback, useState } from 'react';
import { projectFilters, projects, type Project, type ProjectCategory } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

type Filter = 'All' | ProjectCategory;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-section">
      <div className="page-container">
        <Reveal>
          <div id="projects-heading">
            <SectionHeading
              eyebrow="03 / Projects"
              title="Real projects,"
              accent="real usage."
              description="From internal tools at work to AI-assisted platforms and team-built learning systems."
              centered
            />
          </div>
        </Reveal>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition duration-300 ${
                activeFilter === filter
                  ? 'primary-button'
                  : 'border border-line bg-surface text-muted hover:border-violet-brand hover:text-ink'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div key={activeFilter} className="mt-9 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.08}
              className={project.featured ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} onOpen={() => setSelectedProject(project)} />
            </Reveal>
          ))}
        </div>

        <ProjectModal project={selectedProject} onClose={closeModal} />
      </div>
    </section>
  );
}

import { ArrowUpRight, Mail } from 'lucide-react';
import { site } from '../data/site';
import CvButton from './CvButton';
import GitHubIcon from './GitHubIcon';

export default function Footer() {
  return (
    <footer className="relative border-t border-line/70 py-14">
      <div className="page-container flex flex-col gap-9 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mono-label mb-3 font-semibold text-violet-brand">Let&apos;s build something</p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Have an internship role in mind? <span className="text-violet-brand">Let&apos;s talk.</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Backend Developer Intern · {site.location} · {site.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-violet-brand"
          >
            <Mail size={16} aria-hidden="true" />
            Email
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-violet-brand"
          >
            <GitHubIcon size={16} />
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <CvButton />
        </div>
      </div>

      <div className="page-container mt-10 border-t border-line/60 pt-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.name}.
      </div>
    </footer>
  );
}

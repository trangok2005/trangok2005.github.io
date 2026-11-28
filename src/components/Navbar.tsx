import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, sectionIds, site } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import CvButton from './CvButton';
import GitHubIcon from './GitHubIcon';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/75 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="page-container flex h-[4.5rem] items-center justify-between gap-4"
      >
        <a href="#home" className="flex items-center gap-3 rounded-lg" aria-label={`${site.name}, back to top`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-brand text-sm font-extrabold text-button-text">
            TVT
          </span>
          <span className="hidden text-sm font-bold tracking-tight sm:block">{site.name}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && <span className="gradient-bg absolute -bottom-0.5 inset-x-0 h-0.5 rounded-full" />}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-card flex h-10 w-10 items-center justify-center rounded-full transition duration-300"
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <CvButton className="hidden sm:inline-flex" />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="glass-card flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="glass-card absolute inset-x-4 top-[calc(100%+0.5rem)] p-5 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={activeSection === link.id ? 'location' : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === link.id ? 'primary-button' : 'text-ink hover:bg-surface-strong'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <CvButton className="w-full" />
              <div className="mt-3 flex items-center justify-center gap-5 text-muted">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="transition-colors hover:text-ink"
                >
                  <GitHubIcon size={19} />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.name}`}
                  className="transition-colors hover:text-ink"
                >
                  <Mail size={19} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

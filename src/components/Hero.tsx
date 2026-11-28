import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { site } from '../data/site';
import { useTypingEffect } from '../hooks/useTypingEffect';
import CvButton from './CvButton';
import GitHubIcon from './GitHubIcon';
import OrbitSkills from './OrbitSkills';

const nameWords = ['Tran', 'Van', 'Trang'];

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const typedText = useTypingEffect(site.typingPhrases, !reducedMotion);

  const slideIn = (delay: number) => ({
    initial: reducedMotion ? false : { opacity: 0, x: 38 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="home" className="relative flex min-h-screen items-start pb-20 pt-24 md:items-center md:pt-28">
      <div className="page-container grid items-center gap-10 md:grid-cols-2 md:gap-8">
        <div className="flex justify-center md:justify-start">
          <OrbitSkills />
        </div>

        <div className="text-center md:text-left">
          <motion.div {...slideIn(0.62)}>
            <div className="glass-card mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium sm:text-sm">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
              Open to internship
            </div>
          </motion.div>

          <motion.p {...slideIn(0.68)} className="mono-label mb-2 font-semibold text-muted">
            Hi, I&apos;m
          </motion.p>

          <h1 className="flex flex-wrap justify-center text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.05] tracking-tight md:justify-start">
            {nameWords.map((word, index) => (
              <motion.span
                key={word}
                className={index === nameWords.length - 1 ? 'gradient-text' : 'mr-[0.25em]'}
                initial={reducedMotion ? false : { opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.74 + index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...slideIn(0.9)}
            className="mt-4 min-h-[2.6em] text-lg font-semibold text-ink sm:min-h-[1.8em] sm:text-2xl"
          >
            <span className="sr-only">{site.typingPhrases.join('. ')}</span>
            <span aria-hidden="true">
              {typedText}
              <span className="bg-violet-brand ml-1 inline-block h-[1em] w-[3px] animate-pulse translate-y-[2px] rounded-full" />
            </span>
          </motion.p>

          <motion.p
            {...slideIn(0.98)}
            className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base md:mx-0"
          >
            {site.heroIntro}
          </motion.p>

          <motion.div {...slideIn(1.06)} className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="primary-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <CvButton variant="outline" />
          </motion.div>

          <motion.div {...slideIn(1.14)} className="mt-7 flex items-center justify-center gap-5 md:justify-start">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition duration-300 hover:-translate-y-0.5 hover:border-violet-brand hover:text-ink"
            >
              <GitHubIcon size={19} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition duration-300 hover:-translate-y-0.5 hover:border-violet-brand hover:text-ink"
            >
              <Mail size={19} aria-hidden="true" />
            </a>
            <span className="hidden h-px w-16 bg-line sm:block" aria-hidden="true" />
            <span className="hidden font-mono text-xs text-muted sm:block">{site.location}</span>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted transition-colors hover:text-ink md:flex"
      >
        <span className="mono-label text-[10px]">Scroll</span>
        <span className="animate-arrow">
          <ArrowDown size={16} aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}

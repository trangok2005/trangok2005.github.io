export type ProjectCategory = 'Backend' | 'AI' | 'Fullstack';

export type Project = {
  id: string;
  title: string;
  description: string;
  role: string;
  highlights: readonly string[];
  tags: readonly string[];
  stack: readonly string[];
  image: string;
  imageAlt: string;
  categories: readonly ProjectCategory[];
  featured?: boolean;
  badge?: string;
  usageLine?: string;
  links: {
    live?: string;
    source?: string;
  };
};

export const projectFilters: readonly ('All' | ProjectCategory)[] = ['All', 'Backend', 'AI', 'Fullstack'];

export const projects: readonly Project[] = [
  {
    id: 'hoanh-thanh-counter',
    title: 'Hoành Thánh Counter',
    description:
      'A mobile-first web app I built for my part-time job to close sales shifts: count items sold, log revenue by payment channel, record expenses and cancellations, generate a Zalo report, save shifts to the cloud and review full-day totals.',
    role: 'Sole developer',
    highlights: [
      'Google OAuth (PKCE) + email allowlist via RPC, with RLS owner/member permissions',
      'RPC saves with optimistic concurrency and conflict dialog; drafts stay on device offline',
      'Vision order scanning with validated images and atomic daily quota consumed only after success',
      'Pure TypeScript domain layer tested with Vitest',
    ],
    tags: ['Next.js 16', 'TypeScript strict', 'Supabase', 'Vercel'],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript strict',
      'Supabase (PostgreSQL, RLS, RPC)',
      'Zustand',
      'Tailwind CSS 4',
      'Vitest',
      'Vercel',
    ],
    image: '/projects/hoanh-thanh.webp',
    imageAlt: 'Illustration of a mobile-first shift counter dashboard with daily totals',
    categories: ['Fullstack', 'Backend', 'AI'],
    featured: true,
    badge: 'In real use',
    usageLine: 'Used by 11 staff · live app is invite-only',
    links: {
      live: 'https://hoanh-thanh-counter.vercel.app/',
      source: 'https://github.com/trangok2005/hoanh-thanh-counter',
    },
  },
  {
    id: 'semantic-job-platform',
    title: 'Semantic Job Platform',
    description:
      'A full-stack job portal that matches CVs to jobs with AI. It combines semantic search, explainable match scores and background email processing.',
    role: 'Full-stack developer',
    highlights: [
      'Service-selector-view architecture',
      'Match Score blending vector similarity, skills, experience and education',
      'Semantic search with keyword fallback',
      'Email state machine, QStash background jobs, JWT + Google OAuth and GitHub Actions CI',
    ],
    tags: ['Django REST Framework', 'pgvector', 'Gemini API', 'Next.js'],
    stack: [
      'Django REST Framework',
      'PostgreSQL + pgvector',
      'Next.js',
      'Gemini API',
      'Upstash QStash',
      'GitHub Actions',
    ],
    image: '/projects/semantic-job.webp',
    imageAlt: 'Illustration of an AI job matching interface with a match score',
    categories: ['Fullstack', 'Backend', 'AI'],
    links: {
      live: 'https://it-job-portal-xi.vercel.app',
      source: 'https://github.com/trangok2005/Semantic-Job-Platform',
    },
  },
  {
    id: 'ai-code-reviewer',
    title: 'AI Code Reviewer',
    description:
      'A Python code-review tool combining Bandit, Ruff, custom AST detectors and an LLM to find, verify and suggest fixes for bugs and security issues. My part was the benchmark suite and the Chrome extension.',
    role: 'Benchmark & Chrome Extension · Team project',
    highlights: [
      'Manifest V3 extension with right-click menu, side panel, GitHub file loading and request cancellation',
      'Benchmark of 30 labeled Python samples across all five review modes',
      'Precision, recall, F1 and clean-file false-positive reporting with summary JSON and charts',
      'Playwright UI tests, prompt-injection scoring and three-layer static + LLM pipeline',
    ],
    tags: ['Python', 'Chrome Extension', 'Playwright', 'pytest'],
    stack: ['JavaScript', 'Chrome Extension (Manifest V3)', 'Playwright', 'Python', 'pytest'],
    image: '/projects/ai-code-reviewer.webp',
    imageAlt: 'Illustration of a code review panel with findings and benchmark scores',
    categories: ['AI'],
    badge: 'Team project',
    links: {
      source: 'https://github.com/kimnganvvv/Toolit_AI-Code-Reviewer',
    },
  },
  {
    id: 'learning-management-system',
    title: 'Learning Management System',
    description:
      'Backend for an online learning platform paired with a React Native app, built with a two-person team.',
    role: 'Team Leader · 2-person team',
    highlights: [
      'RBAC with 3 roles: Admin, Teacher, Student',
      'Realtime notifications with Django Channels',
      'AI analysis of test results with study-path suggestions',
      'Swagger API documentation',
    ],
    tags: ['Django REST Framework', 'MySQL', 'Django Channels', 'React Native'],
    stack: ['Django REST Framework', 'MySQL', 'Django Channels', 'React Native', 'Swagger'],
    image: '/projects/lms.webp',
    imageAlt: 'Illustration of online course cards and realtime notifications',
    categories: ['Backend', 'Fullstack'],
    links: {
      source: 'https://github.com/trangok2005/lms',
    },
  },
];

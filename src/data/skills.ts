export type Skill = {
  name: string;
  level: 'Daily use' | 'Used in projects' | 'Learning';
  icon: string;
};

export type SkillGroup = {
  title: string;
  icon: string;
  skills: readonly Skill[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Language & Backend',
    icon: 'server',
    skills: [
      { name: 'Python', level: 'Used in projects', icon: 'braces' },
      { name: 'JavaScript', level: 'Used in projects', icon: 'code' },
      { name: 'TypeScript', level: 'Used in projects', icon: 'code' },
      { name: 'Django', level: 'Used in projects', icon: 'server' },
      { name: 'Django REST Framework', level: 'Used in projects', icon: 'shield' },
      { name: 'JWT', level: 'Used in projects', icon: 'key' },
      { name: 'OAuth2', level: 'Used in projects', icon: 'key' },
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', level: 'Used in projects', icon: 'database' },
      { name: 'pgvector', level: 'Used in projects', icon: 'boxes' },
      { name: 'MySQL', level: 'Used in projects', icon: 'database' },
      { name: 'Supabase', level: 'Used in projects', icon: 'cloud' },
    ],
  },
  {
    title: 'AI & Async',
    icon: 'sparkles',
    skills: [
      { name: 'Gemini API', level: 'Used in projects', icon: 'sparkles' },
      { name: 'Upstash QStash', level: 'Used in projects', icon: 'radio' },
      { name: 'Django Channels', level: 'Used in projects', icon: 'radio' },
    ],
  },
  {
    title: 'Testing & Tools',
    icon: 'wrench',
    skills: [
      { name: 'Docker', level: 'Used in projects', icon: 'container' },
      { name: 'Git', level: 'Used in projects', icon: 'git' },
      { name: 'GitHub Actions', level: 'Used in projects', icon: 'workflow' },
      { name: 'Postman', level: 'Used in projects', icon: 'send' },
      { name: 'Swagger', level: 'Used in projects', icon: 'file' },
      { name: 'pytest', level: 'Used in projects', icon: 'test' },
    ],
  },
  {
    title: 'Also used',
    icon: 'layers',
    skills: [
      { name: 'Next.js', level: 'Used in projects', icon: 'layers' },
      { name: 'React', level: 'Used in projects', icon: 'atom' },
      { name: 'React Native (Expo)', level: 'Used in projects', icon: 'smartphone' },
      { name: 'Tailwind CSS', level: 'Used in projects', icon: 'palette' },
      { name: 'Vitest', level: 'Used in projects', icon: 'test' },
    ],
  },
];

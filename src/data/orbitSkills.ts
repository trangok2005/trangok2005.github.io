export type OrbitSkill = {
  name: string;
  icon: string;
};

export type OrbitRing = {
  id: string;
  duration: number;
  direction: 1 | -1;
  radiusRatio: number;
  skills: readonly OrbitSkill[];
};

export const innerOrbitSkills: readonly OrbitSkill[] = [
  { name: 'Python', icon: 'braces' },
  { name: 'Django', icon: 'server' },
  { name: 'PostgreSQL', icon: 'database' },
  { name: 'JWT', icon: 'key' },
];

export const outerOrbitSkills: readonly OrbitSkill[] = [
  { name: 'Docker', icon: 'container' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub Actions', icon: 'workflow' },
  { name: 'Supabase', icon: 'cloud' },
  { name: 'Gemini API', icon: 'sparkles' },
];

export const mobileOrbitSkills: readonly OrbitSkill[] = [
  innerOrbitSkills[0]!,
  innerOrbitSkills[1]!,
  innerOrbitSkills[2]!,
  outerOrbitSkills[0]!,
  outerOrbitSkills[1]!,
];

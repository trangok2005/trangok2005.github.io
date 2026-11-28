import type { IconType } from 'react-icons';
import {
  SiDjango,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiGooglegemini,
  SiJsonwebtokens,
  SiPostgresql,
  SiPython,
  SiSupabase,
} from 'react-icons/si';

export type OrbitSkill = {
  name: string;
  Icon: IconType;
  color: string;
};

export type OrbitRing = {
  id: string;
  duration: number;
  direction: 1 | -1;
  radiusRatio: number;
  skills: readonly OrbitSkill[];
};

export const innerOrbitSkills: readonly OrbitSkill[] = [
  { name: 'Python', Icon: SiPython, color: '#f7c73b' },
  { name: 'Django', Icon: SiDjango, color: '#44b78b' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#60a5fa' },
  { name: 'JWT', Icon: SiJsonwebtokens, color: '#f59e0b' },
];

export const outerOrbitSkills: readonly OrbitSkill[] = [
  { name: 'Docker', Icon: SiDocker, color: '#38bdf8' },
  { name: 'Git', Icon: SiGit, color: '#f97316' },
  { name: 'GitHub Actions', Icon: SiGithubactions, color: '#a78bfa' },
  { name: 'Supabase', Icon: SiSupabase, color: '#3ecf8e' },
  { name: 'Gemini API', Icon: SiGooglegemini, color: '#c9806a' },
];

export const mobileOrbitSkills: readonly OrbitSkill[] = [
  innerOrbitSkills[0]!,
  innerOrbitSkills[1]!,
  innerOrbitSkills[2]!,
  outerOrbitSkills[0]!,
  outerOrbitSkills[1]!,
];

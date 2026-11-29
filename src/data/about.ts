import { site } from './site';

export const aboutInfo = [
  { label: 'Location', value: site.location, icon: 'mapPin' },
  { label: 'Expected graduation', value: site.graduationYear, icon: 'graduationCap' },
  { label: 'GPA', value: site.gpa, icon: 'award' },
  { label: 'Currently exploring', value: site.currentlyExploring.join(' · '), icon: 'sparkles' },
] as const;

export const aboutEducation = {
  school: site.university,
  degree: site.degree,
  period: site.studyPeriod,
} as const;

export const aboutStats = [{ value: 4, label: 'projects', icon: 'boxes' }] as const;

export const aboutTooling = { label: 'CI/CD', value: 'GitHub Actions', icon: 'workflow' } as const;

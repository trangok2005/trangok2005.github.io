export const site = {
  name: 'Tran Van Trang',
  role: 'Backend Developer Intern',
  email: 'trangok005@gmail.com',
  github: 'https://github.com/trangok2005',
  linkedin: null,
  availability: null,
  cvUrl: '/TranVanTrang_Intern_CV.pdf',
  cvFileName: 'TranVanTrang_Intern_CV.pdf',
  avatar: '/images/avatar.webp',
  location: 'Ho Chi Minh City, Vietnam',
  university: 'Ho Chi Minh City Open University',
  degree: 'B.Sc. Information Technology',
  studyPeriod: '2023 - 2027',
  graduationYear: '2027',
  gpa: '3.42/4.0',
  heroIntro:
    'Fourth-year IT student building REST APIs with role-based access control, async processing and AI integration.',
  about:
    'I am a fourth-year IT student at Ho Chi Minh City Open University, aiming for a career in Backend Development. I build REST APIs with RBAC, asynchronous processing and AI integration, and I like shipping things that real people actually use.',
  currentlyExploring: ['Event-driven architecture', 'Semantic search', 'AI integration'],
  typingPhrases: [
    'Backend Developer Intern',
    'Python · Django REST Framework',
    'Building APIs people actually use',
  ],
} as const;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
] as const;

export const sectionIds = navLinks.map((link) => link.id);

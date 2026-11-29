export const site = {
  name: 'Tran Van Trang',
  role: 'Software Engineer Intern',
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
  gpa: '3.41 / 4.0',
  heroIntro:
    'Fourth-year IT student building REST APIs with role-based access control, asynchronous processing and AI-integrated apps, from database design to deployment.',
  about:
    'I am a fourth-year Information Technology student at Ho Chi Minh City Open University, looking for a Software Engineer internship. I build software end to end: REST APIs with role-based access control, asynchronous processing and AI-integrated apps, from database design and backend services to web interfaces and deployment. I want to join a team where I can learn professional engineering practices and contribute to real-world products.',
  currentlyExploring: ['Event-driven architecture', 'Semantic search', 'AI integration'],
  typingPhrases: [
    'Software Engineer Intern',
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

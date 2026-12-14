export type Language = 'en' | 'es';
export type PortfolioPage = 'home' | 'projects';

const paths = {
  en: { home: '/', projects: '/projects' },
  es: { home: '/es/', projects: '/es/projects' },
} satisfies Record<Language, Record<PortfolioPage, string>>;

export const pagePath = (language: Language, page: PortfolioPage) => paths[language][page];
export const otherLanguage = (language: Language): Language => (language === 'en' ? 'es' : 'en');
export const pathKey = (path: string) => path.replace(/\/$/, '') || '/';

export const labels = {
  en: {
    home: 'Home',
    darkMode: 'Dark mode',
    officialResult: 'Contest result',
    localBenchmark: 'Local benchmark',
    certificate: 'Official certificate',
    projects: 'Projects',
    about: 'About',
    interests: 'Interests and tools',
    education: 'Education',
    selected: 'Selected work',
    teamProjects: 'Selected team projects',
    projectsMeta: 'Selected team projects in machine learning and software systems.',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    menu: 'Toggle navigation menu',
    profileLinks: 'Profile links',
    introduction: 'Introduction',
    more: 'More about me',
    skills: 'Skills & Interests',
    reviewProjects: 'View projects',
    reviewCV: 'Open CV (PDF)',
    featuredProject: 'Featured project',
    featuredLink: 'View code and evaluation',
    reserved: 'All rights reserved.',
    built: 'Built with',
    demo: 'Live Demo',
    source: 'Source',
    photo: 'Photo of',
    languageName: 'English',
  },
  es: {
    home: 'Inicio',
    darkMode: 'Modo oscuro',
    officialResult: 'Resultado del torneo',
    localBenchmark: 'Prueba local',
    certificate: 'Certificado oficial',
    projects: 'Proyectos',
    about: 'Sobre mí',
    interests: 'Intereses y herramientas',
    education: 'Formación',
    selected: 'Proyectos destacados',
    teamProjects: 'Selección de proyectos en equipo',
    projectsMeta:
      'Selección de proyectos en equipo sobre aprendizaje automático y sistemas informáticos.',
    skip: 'Saltar al contenido',
    navigation: 'Navegación principal',
    menu: 'Abrir o cerrar el menú',
    profileLinks: 'Enlaces de perfil',
    introduction: 'Presentación',
    more: 'Más sobre mí',
    skills: 'Competencias e intereses',
    reviewProjects: 'Ver proyectos',
    reviewCV: 'Abrir CV (PDF)',
    featuredProject: 'Proyecto destacado',
    featuredLink: 'Ver código y evaluación',
    reserved: 'Todos los derechos reservados.',
    built: 'Hecho con',
    demo: 'Demo',
    source: 'Código fuente',
    photo: 'Foto de',
    languageName: 'Español',
  },
} as const;

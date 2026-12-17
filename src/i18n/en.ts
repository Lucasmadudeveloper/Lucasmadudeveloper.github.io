import type { Translations } from './pt'

// Site texts in English.
// The "Translations" type makes TypeScript check that no key is missing.
export const en: Translations = {
  meta: {
    title: 'Lucas Madureira | Developer',
  },
  nav: {
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'OutSystems & Full Stack Developer',
    viewProjects: 'View projects',
    contact: 'Contact',
  },
  sections: {
    about: 'About me',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience & education',
    contact: 'Contact',
    comingSoon: 'Coming soon.',
  },
  footer: {
    madeWith: 'Built with React + TypeScript.',
  },
  a11y: {
    mainMenu: 'Main menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLightTheme: 'Switch to light theme',
    toDarkTheme: 'Switch to dark theme',
    switchLanguage: 'Mudar para português',
  },
}

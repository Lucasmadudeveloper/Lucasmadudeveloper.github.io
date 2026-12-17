// Textos do site em português.
// Este arquivo também define o "formato" dos textos: o en.ts precisa
// ter exatamente as mesmas chaves, senão o TypeScript acusa erro.
export const pt = {
  meta: {
    title: 'Lucas Madureira | Desenvolvedor',
  },
  nav: {
    about: 'Sobre',
    skills: 'Habilidades',
    projects: 'Projetos',
    experience: 'Experiência',
    contact: 'Contato',
  },
  hero: {
    greeting: 'Olá, eu sou',
    role: 'Desenvolvedor OutSystems & Full Stack',
    viewProjects: 'Ver projetos',
    contact: 'Contato',
  },
  sections: {
    about: 'Sobre mim',
    skills: 'Habilidades',
    projects: 'Projetos',
    experience: 'Experiência e formação',
    contact: 'Contato',
    comingSoon: 'Em breve.',
  },
  footer: {
    madeWith: 'Feito com React + TypeScript.',
  },
  a11y: {
    mainMenu: 'Menu principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    toLightTheme: 'Ativar tema claro',
    toDarkTheme: 'Ativar tema escuro',
    switchLanguage: 'Switch to English',
  },
}

// "typeof pt" cria um tipo a partir do objeto acima.
export type Translations = typeof pt

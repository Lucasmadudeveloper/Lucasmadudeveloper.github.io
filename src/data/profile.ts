// Dados que não mudam com o idioma: links, contatos e tecnologias.
// Os textos traduzidos ficam em src/i18n/pt.ts e src/i18n/en.ts.

const GITHUB_USER = 'Lucasmadudeveloper'

export const profile = {
  name: 'Lucas Madureira',
  email: 'lucasmadudeveloper@gmail.com',
  whatsappUrl: 'https://wa.me/5531992880137',
  linkedinUrl: 'https://www.linkedin.com/in/lucas-madureira-753a1a254/',
  githubUrl: `https://github.com/${GITHUB_USER}`,
  // Arquivos da pasta public/ ficam na raiz do site.
  cvUrl: '/cv/Lucas_Madureira_CV.pdf',
  fittrackVideoUrl: '/videos/fittrack-demo.mp4',
  fittrackDemoUrl: 'https://personal-jsn6tju7.outsystemscloud.com/FitTrack_UI/Login',
}

export function repoUrl(name: string) {
  return `https://github.com/${GITHUB_USER}/${name}`
}

// Tecnologias de cada projeto em destaque (os nomes não se traduzem).
export const projectTech = {
  fittrack: ['OutSystems 11', 'Reactive Web', 'OutSystems UI', 'SQL', 'CSS'],
  portfolio: ['React', 'TypeScript', 'Vite', 'CSS', 'GitHub Pages'],
}

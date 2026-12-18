// Textos do site em português.
// Este arquivo também define o "formato" dos textos: o en.ts precisa
// ter exatamente as mesmas chaves, senão o TypeScript acusa erro.
export const pt = {
  meta: {
    title: 'Lucas Madureira | Desenvolvedor Full Stack',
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
    role: 'Desenvolvedor Full Stack · OutSystems · React · TypeScript · Node.js · .NET · SQL',
    tagline:
      'Desenvolvedor Full Stack com 3 anos de experiência em aplicações corporativas, do banco de dados à interface. Atuo com OutSystems (Traditional, Reactive e Mobile) e com high-code em React, TypeScript, Node.js e .NET, além de SQL e integração de APIs.',
    viewProjects: 'Ver projetos',
    contact: 'Contato',
    downloadCv: 'Baixar currículo',
    photoAlt: 'Foto de Lucas Madureira sorrindo',
  },
  about: {
    title: 'Sobre mim',
    paragraphs: [
      'Sou desenvolvedor de software em Belo Horizonte (MG), formado em Análise e Desenvolvimento de Sistemas pelo Centro Universitário UNA. Trabalho com desenvolvimento, evolução e manutenção de aplicações corporativas em OutSystems (Traditional, Reactive e Mobile), com SQL, integrações de APIs e desenvolvimento web.',
      'Antes da tecnologia, passei anos em gestão de negócios, vendas e liderança de equipe. Essa bagagem me ajuda a entender o problema do cliente antes de escrever a primeira linha de código.',
      'Também uso Inteligência Artificial no dia a dia do desenvolvimento: integro modelos e ferramentas por APIs e por MCP (Model Context Protocol) e monto fluxos de trabalho apoiados por IA. Além do low-code, desenvolvo em high-code com React, TypeScript, Node.js e .NET.',
      'Meu objetivo é continuar evoluindo, técnica e profissionalmente. Estou aberto a novas oportunidades e desafios em que eu possa contribuir com a minha experiência, aprender com times fortes e crescer junto com a empresa, seja com OutSystems ou em projetos Full Stack.',
    ],
    highlights: [
      { value: '3 anos', label: 'desenvolvendo com OutSystems' },
      { value: 'ADS', label: 'formado pela UNA' },
      { value: 'BH · MG', label: 'trabalho remoto ou híbrido' },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      {
        title: 'Front-end',
        items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Layout responsivo', 'Acessibilidade'],
      },
      {
        title: 'Back-end',
        items: ['Node.js', 'C# e .NET', 'APIs REST', 'Integração de sistemas'],
      },
      {
        title: 'Banco de dados',
        items: ['SQL', 'Modelagem de dados', 'Criação e otimização de queries'],
      },
      {
        title: 'Low-code',
        items: ['OutSystems 11', 'Traditional', 'Reactive', 'Mobile', 'OutSystems UI', 'Forge', 'Arquitetura em camadas'],
      },
      {
        title: 'Inteligência Artificial',
        items: ['Integração de modelos via API', 'MCP (Model Context Protocol)', 'Automação de fluxos com IA'],
      },
      {
        title: 'Ferramentas e práticas',
        items: ['Git', 'GitHub', 'GitHub Pages', 'Metodologias ágeis', 'Regras de negócio', 'Documentação técnica'],
      },
    ],
  },
  projects: {
    title: 'Projetos',
    featured: 'Projeto em destaque',
    techLabel: 'Tecnologias',
    storyLabel: 'Como foi construir',
    highlightsLabel: 'Destaques técnicos',
    repoLink: 'Ver no GitHub',
    videoCaption: 'Demonstração do FitTrack em funcionamento.',
    videoFallback: 'Seu navegador não conseguiu reproduzir o vídeo.',
    fittrack: {
      name: 'FitTrack: diário de treinos HYROX',
      summary:
        'Aplicativo web para atletas de HYROX registrarem treinos, corridas e estações, acompanharem a evolução e se prepararem para a prova.',
      story: [
        'Criei o FitTrack do zero em OutSystems 11 (Reactive Web) unindo duas coisas que gosto: desenvolvimento e treino funcional. A ideia era sair do "tutorial" e montar um app completo, com regras de negócio de verdade.',
        'Organizei o app em três camadas: dados (Core Services), regras de negócio (Business Logic) e telas (UI). A tela só conversa com a camada de regras, que valida tudo e devolve mensagens claras ao usuário. Foi o projeto em que mais aprendi sobre arquitetura, modelagem de dados e a disciplina de publicar cada camada na ordem certa.',
      ],
      features: [
        'Login e cadastro próprios, com validações',
        'Painel com indicadores de progresso do atleta',
        'Sessões de treino: simulados, estações, intervalados e brick sessions',
        'Corridas e as 8 estações do HYROX, com tempo, pace, carga e RPE',
        'Totais recalculados automaticamente a cada alteração',
        'Perfil com divisão, tempo-alvo de prova e foto',
      ],
      demo: {
        title: 'Teste o FitTrack ao vivo',
        text: 'O app está publicado e aberto para testes: crie sua conta na tela de login, cadastre um treino e navegue à vontade.',
        note: 'Versão de demonstração hospedada no ambiente pessoal (gratuito) da OutSystems. O primeiro acesso pode levar alguns segundos, e os dados cadastrados servem apenas para teste.',
        button: 'Abrir o FitTrack',
      },
    },
    portfolio: {
      name: 'Este portfólio',
      summary:
        'Site pessoal bilíngue que reúne meu currículo e meus projetos, desenvolvido do zero com React, TypeScript e Vite, versionado com Git e publicado no GitHub Pages.',
      highlights: [
        'Componentes React reutilizáveis, com props tipadas em TypeScript',
        'Site em português e inglês com Context API, sem bibliotecas extras',
        'Tema claro e escuro com hook próprio e preferência salva',
        'Layout responsivo com CSS puro e variáveis',
        'Build com Vite e publicação no GitHub Pages',
        'Acessibilidade: navegação por teclado e rótulos para leitores de tela',
      ],
    },
    othersTitle: 'Outros projetos no GitHub',
    others: [
      { repo: 'api-rest-node-typescript', name: 'API REST com Node.js', description: 'API REST em Node.js, primeiro passo no back-end com JavaScript.' },
      { repo: 'Programa-de-vendas', name: 'Programa de vendas', description: 'Aplicação em C# para registrar e calcular vendas.' },
      { repo: 'Verificador-de-senha', name: 'Verificador de senha', description: 'Programa em C# que avalia a força de uma senha.' },
      { repo: 'Calculadora-', name: 'Calculadora', description: 'Calculadora simples feita em C#.' },
      { repo: 'calculador-de-media', name: 'Calculador de média', description: 'Script em Python para calcular médias.' },
      { repo: 'metas', name: 'Metas', description: 'App em JavaScript para organizar metas.' },
      { repo: 'qr-code', name: 'Gerador de QR Code', description: 'Página em HTML para gerar QR Codes.' },
      { repo: 'pagina-curriculo', name: 'Página currículo', description: 'Minha primeira página pessoal, em HTML e CSS.' },
    ],
  },
  experience: {
    title: 'Experiência e formação',
    jobsTitle: 'Experiência profissional',
    jobs: [
      {
        role: 'Analista de Desenvolvimento Júnior',
        company: 'Nimbi S/A',
        period: 'abr/2025 – dez/2026 · Remoto',
        description:
          'Desenvolvimento e manutenção de aplicações OutSystems (Traditional, Reactive e Mobile) com metodologias ágeis. Automações e integrações com serviços de Inteligência Artificial, incluindo conexões via MCP entre sistemas, ferramentas e modelos de IA.',
      },
      {
        role: 'Desenvolvedor de Sistemas OutSystems',
        company: 'Vallourec South America',
        period: 'jan/2024 – abr/2025 · Belo Horizonte, híbrido',
        description:
          'Aplicações corporativas com fluxos lógicos complexos. Construção e otimização de consultas SQL, integração de APIs internas e externas e uso de componentes da Forge, em Reactive, Mobile e Traditional.',
      },
      {
        role: 'Gestão de negócios',
        company: 'Autônomo',
        period: 'ago/2019 – jan/2024',
        description: 'Gestão do negócio, atendimento ao cliente, administração financeira e gerenciamento de equipe.',
      },
      {
        role: 'Subgerente e vendedor',
        company: 'Polo Wear',
        period: 'nov/2016 – mai/2019 · Belo Horizonte',
        description: 'Supervisão da equipe de vendas, gestão de estoque e caixa, treinamento de pessoal e atendimento ao cliente.',
      },
      {
        role: 'Auxiliar de escritório',
        company: 'São Geraldo Diesel LTDA',
        period: 'jun/2014 – out/2016',
        description: 'Suporte administrativo e atendimento ao cliente.',
      },
    ],
    educationTitle: 'Formação',
    education: {
      course: 'Análise e Desenvolvimento de Sistemas',
      school: 'Centro Universitário UNA',
      period: 'fev/2023 – jun/2025',
    },
    certificationsTitle: 'Certificações',
    certifications: [
      { name: 'Modelos, métodos e técnicas da engenharia de software', issuer: 'UNA', date: 'dez/2024' },
      { name: 'Inovação, sustentabilidade e competitividade empresarial', issuer: 'UNA', date: 'jun/2024' },
      { name: 'Usabilidade, desenvolvimento web, mobile e jogos', issuer: 'UNA', date: 'abr/2024' },
      { name: 'Versionamento de código com Git e GitHub', issuer: 'DIO', date: 'nov/2023' },
      { name: 'Linguagem de programação Python: básico', issuer: 'Fundação Bradesco', date: 'mai/2023' },
      { name: 'HTML e CSS na prática', issuer: 'Fundação Bradesco', date: 'mai/2023' },
      { name: 'Crie um site simples usando HTML, CSS e JavaScript', issuer: 'Fundação Bradesco', date: 'mai/2023' },
    ],
  },
  contact: {
    title: 'Contato',
    text: 'Estou aberto a novas oportunidades como desenvolvedor OutSystems ou Full Stack. Vamos conversar?',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    whatsappAction: 'Enviar mensagem',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Currículo (PDF, em português)',
    cvAction: 'Baixar',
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

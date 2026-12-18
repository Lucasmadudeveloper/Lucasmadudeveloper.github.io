import type { Translations } from './pt'

// Site texts in English.
// The "Translations" type makes TypeScript check that no key is missing.
export const en: Translations = {
  meta: {
    title: 'Lucas Madureira | Full Stack Developer',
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
    role: 'Full Stack Developer · OutSystems · React · TypeScript · Node.js · .NET · SQL',
    tagline:
      'Full Stack Developer with 3 years of experience building enterprise applications, from the database to the user interface. I work with OutSystems (Traditional, Reactive and Mobile) and with high-code in React, TypeScript, Node.js and .NET, as well as SQL and API integration.',
    viewProjects: 'View projects',
    contact: 'Contact',
    downloadCv: 'Download resume',
    photoAlt: 'Photo of Lucas Madureira smiling',
  },
  about: {
    title: 'About me',
    paragraphs: [
      "I'm a software developer based in Belo Horizonte, Brazil, with a degree in Systems Analysis and Development from Centro Universitário UNA. I build, evolve and maintain enterprise applications with OutSystems (Traditional, Reactive and Mobile), SQL, API integrations and web development.",
      'Before tech, I spent years in business management, sales and team leadership. That background helps me understand the customer’s problem before writing the first line of code.',
      "I also use Artificial Intelligence in my daily development work: I integrate models and tools through APIs and MCP (Model Context Protocol) and build AI-assisted workflows. Beyond low-code, I also develop high-code solutions with React, TypeScript, Node.js and .NET.",
      "My goal is to keep growing, both technically and professionally. I'm open to new opportunities and challenges where I can contribute with my experience, learn from strong teams and grow along with the company, whether with OutSystems or on Full Stack projects.",
    ],
    highlights: [
      { value: '3 years', label: 'building with OutSystems' },
      { value: 'Degree', label: 'Systems Analysis, UNA' },
      { value: 'Brazil', label: 'open to remote or hybrid' },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        title: 'Front end',
        items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Responsive layout', 'Accessibility'],
      },
      {
        title: 'Back end',
        items: ['Node.js', 'C# & .NET', 'REST APIs', 'Systems integration'],
      },
      {
        title: 'Databases',
        items: ['SQL', 'Data modeling', 'Query writing and optimization'],
      },
      {
        title: 'Low-code',
        items: ['OutSystems 11', 'Traditional', 'Reactive', 'Mobile', 'OutSystems UI', 'Forge', 'Layered architecture'],
      },
      {
        title: 'Artificial Intelligence',
        items: ['Model integration via API', 'MCP (Model Context Protocol)', 'AI workflow automation'],
      },
      {
        title: 'Tools & practices',
        items: ['Git', 'GitHub', 'GitHub Pages', 'Agile methodologies', 'Business rules', 'Technical documentation'],
      },
    ],
  },
  projects: {
    title: 'Projects',
    featured: 'Featured project',
    techLabel: 'Tech stack',
    storyLabel: 'Building it',
    highlightsLabel: 'Technical highlights',
    repoLink: 'View on GitHub',
    videoCaption: 'FitTrack demo.',
    videoFallback: 'Your browser could not play this video.',
    fittrack: {
      name: 'FitTrack: HYROX training log',
      summary:
        'A web app for HYROX athletes to log workouts, runs and stations, track their progress and prepare for race day.',
      story: [
        'I built FitTrack from scratch in OutSystems 11 (Reactive Web), combining two things I enjoy: software development and functional training. The goal was to go beyond tutorials and ship a complete app with real business rules.',
        'The app is split into three layers: data (Core Services), business rules (Business Logic) and screens (UI). Screens only talk to the business layer, which validates everything and returns clear messages to the user. It taught me a lot about architecture, data modeling and the discipline of publishing each layer in the right order.',
      ],
      features: [
        'Custom sign-up and login with validations',
        'Dashboard with athlete progress indicators',
        'Workout sessions: simulations, station work, intervals and brick sessions',
        'Runs and all 8 HYROX stations, with time, pace, load and RPE',
        'Totals recalculated automatically on every change',
        'Profile with division, target race time and photo',
      ],
      demo: {
        title: 'Try FitTrack live',
        text: 'The app is published and open for testing: create an account on the login screen, log a workout and explore freely.',
        note: "Demo version hosted on OutSystems' free personal environment. The first load may take a few seconds, and any data you enter is for testing only. The app's interface is in Portuguese.",
        button: 'Open FitTrack',
      },
    },
    portfolio: {
      name: 'This portfolio',
      summary:
        'A bilingual personal website that brings together my resume and projects, built from scratch with React, TypeScript and Vite, versioned with Git and published on GitHub Pages.',
      highlights: [
        'Reusable React components with TypeScript-typed props',
        'Portuguese and English versions with the Context API, no extra libraries',
        'Light and dark theme with a custom hook and saved preference',
        'Responsive layout with plain CSS and custom properties',
        'Built with Vite and published on GitHub Pages',
        'Accessibility: keyboard navigation and screen reader labels',
      ],
    },
    othersTitle: 'More projects on GitHub',
    others: [
      { repo: 'api-rest-node-typescript', name: 'REST API with Node.js', description: 'A REST API in Node.js, my first step into back-end JavaScript.' },
      { repo: 'Programa-de-vendas', name: 'Sales program', description: 'A C# application to record and calculate sales.' },
      { repo: 'Verificador-de-senha', name: 'Password checker', description: 'A C# program that rates password strength.' },
      { repo: 'Calculadora-', name: 'Calculator', description: 'A simple calculator built in C#.' },
      { repo: 'calculador-de-media', name: 'Average calculator', description: 'A Python script to calculate averages.' },
      { repo: 'metas', name: 'Goals', description: 'A JavaScript app to organize goals.' },
      { repo: 'qr-code', name: 'QR Code generator', description: 'An HTML page to generate QR codes.' },
      { repo: 'pagina-curriculo', name: 'Resume page', description: 'My first personal page, in HTML and CSS.' },
    ],
  },
  experience: {
    title: 'Experience & education',
    jobsTitle: 'Work experience',
    jobs: [
      {
        role: 'Junior Development Analyst',
        company: 'Nimbi S/A',
        period: 'Apr 2025 – Dec 2026 · Remote',
        description:
          'Built and maintained OutSystems applications (Traditional, Reactive and Mobile) using agile methodologies. Developed automations and integrations with Artificial Intelligence services, including MCP connections between systems, tools and AI models.',
      },
      {
        role: 'OutSystems Developer',
        company: 'Vallourec South America',
        period: 'Jan 2024 – Apr 2025 · Belo Horizonte, hybrid',
        description:
          'Enterprise applications with complex logic flows. Built and optimized SQL queries, integrated internal and external APIs and used Forge components, across Reactive, Mobile and Traditional apps.',
      },
      {
        role: 'Business management',
        company: 'Self-employed',
        period: 'Aug 2019 – Jan 2024',
        description: 'Business management, customer service, financial administration and team management.',
      },
      {
        role: 'Assistant manager and sales associate',
        company: 'Polo Wear',
        period: 'Nov 2016 – May 2019 · Belo Horizonte',
        description: 'Supervised the sales team, managed inventory and cash, trained staff and served customers.',
      },
      {
        role: 'Office assistant',
        company: 'São Geraldo Diesel LTDA',
        period: 'Jun 2014 – Oct 2016',
        description: 'Administrative support and customer service.',
      },
    ],
    educationTitle: 'Education',
    education: {
      course: 'Systems Analysis and Development (associate degree)',
      school: 'Centro Universitário UNA',
      period: 'Feb 2023 – Jun 2025',
    },
    certificationsTitle: 'Certifications',
    certifications: [
      { name: 'Software engineering models, methods and techniques', issuer: 'UNA', date: 'Dec 2024' },
      { name: 'Innovation, sustainability and business competitiveness', issuer: 'UNA', date: 'Jun 2024' },
      { name: 'Usability, web, mobile and game development', issuer: 'UNA', date: 'Apr 2024' },
      { name: 'Code versioning with Git and GitHub', issuer: 'DIO', date: 'Nov 2023' },
      { name: 'Python programming: basics', issuer: 'Fundação Bradesco', date: 'May 2023' },
      { name: 'HTML and CSS in practice', issuer: 'Fundação Bradesco', date: 'May 2023' },
      { name: 'Build a simple website with HTML, CSS and JavaScript', issuer: 'Fundação Bradesco', date: 'May 2023' },
    ],
  },
  contact: {
    title: 'Contact',
    text: "I'm open to new opportunities as an OutSystems or Full Stack developer. Let's talk!",
    email: 'Email',
    whatsapp: 'WhatsApp',
    whatsappAction: 'Send a message',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Resume (PDF, in Portuguese)',
    cvAction: 'Download',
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

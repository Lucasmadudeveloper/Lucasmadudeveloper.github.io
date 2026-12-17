# Lucas Madureira | Portfólio

Site pessoal bilíngue (português e inglês) com meu currículo, projetos e contato.

**Acesse:** https://lucasmadudeveloper.github.io

## Funcionalidades

- Versões em **português e inglês**, com botão PT | EN e preferência salva no navegador
- **Tema claro e escuro**, seguindo o sistema do visitante até ele escolher
- Layout **responsivo** para computador e celular
- Projeto em destaque com **vídeo de demonstração** (FitTrack, feito em OutSystems)
- Linha do tempo de experiência, certificações e **currículo em PDF** para download
- Acessibilidade: navegação por teclado e rótulos para leitores de tela

## Tecnologias

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) para desenvolvimento e build
- CSS puro com variáveis (sem framework)
- GitHub Actions + GitHub Pages para publicação automática

## Estrutura

```
src/
├── components/   # Seções e partes da página (Header, Hero, Projects...)
├── hooks/        # useTheme: tema claro e escuro
├── i18n/         # Textos em pt.ts e en.ts + Context de idioma
├── data/         # Links e dados que não mudam com o idioma
└── index.css     # Estilos, temas e layout responsivo
```

## Rodando localmente

Requer [Node.js](https://nodejs.org) (versão LTS).

```bash
npm install
npm run dev
```

O site abre em http://localhost:5173.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist/` |
| `npm run preview` | Mostra localmente a versão final |
| `npm run lint` | Verifica o código com o Oxlint |

## Publicação

Cada push na branch `main` dispara o workflow [`deploy.yml`](.github/workflows/deploy.yml), que gera o build e publica no GitHub Pages.

## Autor

**Lucas Madureira**: [LinkedIn](https://www.linkedin.com/in/lucas-madureira-753a1a254/) · [GitHub](https://github.com/Lucasmadudeveloper)

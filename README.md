# Portfólio — Jonathan RK

Portfólio pessoal em **React + TypeScript (Vite)**, com a identidade visual "Sinal" descrita em [docs/proposta-design.md](docs/proposta-design.md).

## Rodar localmente

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm test` | Testes (Vitest + Testing Library) |
| `npm run test:coverage` | Testes com relatório de cobertura |
| `npm run resume:pdf` | Gera `public/curriculo.pdf` a partir da página `/curriculo` (precisa de Chrome/Chromium; use `CHROME_PATH` se não for encontrado) |

## Onde editar o conteúdo

| Conteúdo | Arquivo |
|---|---|
| Textos da interface (PT/EN) | `src/i18n/strings.ts` |
| Projetos e estudos de caso | `src/data/projects.ts` |
| Jornada | `src/data/journey.ts` |
| Contato, links e stack | `src/data/profile.ts` |
| Currículo | `src/data/resume.ts` → depois rode `npm run resume:pdf` |
| Cores, tipografia e espaçamentos | `src/styles/tokens.css` |

## Rotas

- `/`: página inicial (Projetos, Sobre, Jornada, Contato)
- `/projetos/ordemo` e `/projetos/chamou`: estudos de caso
- `/curriculo`: currículo para imprimir (o PDF fica em `/curriculo.pdf`)

## Deploy

O Netlify usa o `netlify.toml`: build `npm run build`, pasta `dist`, com redirecionamento das rotas para o `index.html`.

# Proposta de design — Portfólio Jonathan RK

> Status: **aguardando aprovação**. Nada foi programado. Arquivo Figma:
> [Portfólio Jonathan RK — Versões A, B e C](https://www.figma.com/design/mlLiBU5mskhN0wvGrqB7aD).
>
> **Já está no Figma:** página **Design System — Sinal** com os fundamentos: cores (variáveis), tipografia (estilos de texto), espaçamento, raios, elevação (estilos de efeito) e grades.
> **Ainda falta no Figma:** os componentes e os layouts de desktop, tablet e mobile. O plano Starter do Figma atingiu o limite de chamadas da integração (MCP) no meio da etapa 6.

---

## Etapa 1 — Pesquisa: o que a pesquisa mostrou

**Quem lê um portfólio de dev e como lê**

- Recrutadores e líderes técnicos **escaneiam**, não leem. Uma pesquisa com 74 recrutadores (Uxfolio) fala em 3 a 5 minutos por portfólio, e 65% gastam menos de 4 minutos na primeira visita. É um dado de fornecedor, então serve como ordem de grandeza.
- O NN/g ouviu 204 gestores de contratação. Eles querem ver **o processo**: problema, papel, restrições, decisões, iterações, impacto e aprendizado. Recomendam **3 a 5 projetos aprofundados**, em vez de muitos rasos, e alertam contra mostrar só telas finais.
- Em portfólios técnicos, cada estudo de caso deve responder: qual era a tarefa, qual foi a sua contribuição, que alternativas você considerou e o que a implementação demonstra (Colorlib).

**Tendências de 2026, filtradas pelo que serve a um portfólio**

| Tendência | Veredito para este projeto | Por quê |
|---|---|---|
| Bento grid | **Adotar, com cuidado** | Organiza bem informações curtas. No mobile, a ordem do DOM precisa ser a ordem de importância: leitor de tela e foco de teclado seguem o DOM (WCAG 2.2, sequência significativa). |
| Modo escuro + paletas sóbrias | **Adotar** | Combina com público técnico e com prints de projetos. Exige um modo claro equivalente. |
| Tipografia grande e expressiva | **Adotar** | Dá personalidade sem custar desempenho, ao contrário de vídeo ou 3D. |
| Animação ligada à rolagem | **Testar, só o mínimo** | Animar só `transform`/`opacity` via CSS. Respeitar `prefers-reduced-motion`. Nada de sequestrar a rolagem. |
| 3D, vídeo no hero (ex.: Bruno Simon) | **Evitar** | É memorável, mas pesado (LCP) e tira o foco da informação que o recrutador procura. |
| Neo-brutalismo | **Evitar como base** | Funciona como ousadia (versão C), mas atrapalha leitura e conversão. Vale guardar só um toque dele: os rótulos em fonte mono. |

**Acessibilidade obrigatória (WCAG 2.2 AA)**

- Contraste de 4,5:1 para texto comum e 3:1 para texto grande e elementos de interface.
- Alvo de toque com pelo menos 24×24 px (2.5.8). Nesta proposta, usamos 44 px em botões e links de navegação.
- Foco visível em todos os elementos interativos (anel de 2 px na cor de destaque, com 2 px de afastamento).
- Qualquer movimento automático acima de 5 s precisa de pausa. Por isso a faixa animada da versão C não entra.

## Etapa 2 — Análise das referências

| Referência | O que funciona | O que aproveitamos | O que não copiamos |
|---|---|---|---|
| **Brittany Chiang** (portfólio dev, escuro e minimalista) | Nome, cargo e frase de valor acima da dobra. Lista de experiência fácil de escanear. Ao passar o mouse, os itens vizinhos ficam esmaecidos. | Hero com identidade em 3 segundos. Efeito de "esmaecer vizinhos" na lista de projetos. | A coluna lateral fixa: ela é a assinatura dela. |
| **Paco Coursey** (design engineer na Linear, ex-Vercel) | Texto em primeiro lugar, sem animações competindo. Hierarquia feita só com tipografia e tons de cinza. | Contenção: uma cor de destaque, cinzas bem calibrados, espaço em branco como estrutura. | O minimalismo extremo: para um júnior, precisamos de mais prova visual. |
| **Linear / Vercel** (linguagem de produto) | Superfícies escuras em camadas, bordas de 1 px em vez de sombras pesadas, microinterações rápidas (150 a 200 ms). | Sistema de elevação por **borda + luz sutil no topo**, e durações curtas de transição. | O "brilho" de marketing (gradientes grandes atrás de tudo). |
| **Awwwards: portfólios premiados 2025-26** | Tipografia gigante como elemento gráfico. Um único "momento assinatura" por página. | Um título grande e expressivo no hero, e só ele. | Cursores customizados, transições de página longas, preloaders. |
| **Versão B (editorial), deste arquivo** | Projetos contados como estudos de caso, com ficha técnica. Lista de estudos fácil de ler. | A ficha (papel, stack, status) e a lista de "outros projetos". | O fundo claro como padrão: o escuro ficou como padrão, mas o claro existe como modo. |
| **Versões A e C, deste arquivo** | A: continuidade da marca azul. C: personalidade de dev com rótulos mono e terminal. | O azul, agora com um tom único e mais preciso, e os rótulos mono como detalhe. | Gradientes em excesso (A) e a faixa animada infinita (C). |

## Etapa 3 — Direção visual: "Sinal"

**Ideia central:** um portfólio que lê como um bom produto de software. É calmo, preciso e escaneável, com **um** sinal de cor guiando o olho até o que importa: projetos e contato.

- **Personalidade:** técnico, mas humano; confiante sem exagero.
- **Assinatura visual:**
  1. Título do hero em **Bricolage Grotesque**, uma grotesca com caráter, longe do "Inter em tudo".
  2. Rótulos em **JetBrains Mono** (ex.: `01 — Projetos`), o detalhe de dev.
  3. Cards com **luz de borda no topo**, o que dá profundidade realista sem sombra pesada.
- **O que evitamos de propósito:** gradiente em todo lugar, glassmorphism, ícones genéricos coloridos, contadores animados com números inventados e qualquer animação que atrase a leitura.

## Etapa 4 — Arquitetura da informação

**Mudanças em relação ao site atual**

- **"Skills" deixa de ser seção própria** e entra em "Sobre". Lista de tecnologias não convence sozinha; a prova está nos projetos.
- **"My SaaS" e "Studies" viram "Projetos"**, com dois níveis: *em destaque* (estudos de caso) e *outros* (lista compacta com filtro).
- **Os contadores "0 anos / 0 projetos" saem.** Hoje aparecem zerados no HTML; se o JavaScript falhar, mostram zero. Entram fatos verificáveis.
- **Nova página: estudo de caso** (modelo aplicado ao Ordemo). Atende ao que o NN/g diz que os gestores querem ver.
- **Botão "Currículo (PDF)" no cabeçalho.** É a ação que o recrutador mais quer e hoje não existe.

**Mapa do site**

```
Início (página única com âncoras)
├── Cabeçalho fixo: logo · Projetos · Sobre · Jornada · Contato · PT/EN · [Currículo]
├── 1. Hero: nome, cargo, proposta de valor, disponibilidade, CTAs
├── 2. Projetos em destaque: Ordemo, Chamou (cards de estudo de caso)
├── 3. Outros projetos: lista com filtro (React · JavaScript · Landing pages)
├── 4. Sobre: bio + stack + soft skills (bento, ordem do DOM = ordem de leitura)
├── 5. Jornada: linha do tempo
├── 6. Contato: copiar e-mail em 1 clique, LinkedIn, GitHub, WhatsApp
└── Rodapé
Estudo de caso (/projetos/ordemo)
├── Navegação de volta + ficha técnica
├── Problema → Meu papel → Processo e decisões → Resultado → Aprendizados
└── Próximo projeto
```

**Finalidade de cada seção**

| Seção | Pergunta do visitante que ela responde | Como ajuda na experiência |
|---|---|---|
| Hero | "Quem é, o que faz, está disponível?" | Responde em menos de 5 s. CTA primário leva aos projetos; secundário baixa o currículo. |
| Projetos em destaque | "Ele entrega coisas reais?" | Prova social mais forte (SaaS reais) logo após o hero. Cada card mostra problema, papel ("Projeto próprio · do zero ao deploy") e status. |
| Outros projetos | "Qual a amplitude técnica?" | Lista densa e escaneável. O filtro reduz a busca. |
| Sobre | "Como ele pensa? Encaixa no time?" | Mistura bio curta, stack agrupada e soft skills. |
| Jornada | "Qual a formação?" | Linha do tempo curta: atual em destaque, formação abaixo. |
| Contato | "Como falo com ele agora?" | Copiar o e-mail num clique dispensa abrir o app de e-mail. Canais alternativos ao lado. |

## Etapa 5 — Esboço visual

Será desenhado no Figma, página **Proposta final — Sinal** (pendente por causa do limite do plano):

- Início em desktop (1440), tablet (834) e mobile (390).
- Menu mobile aberto.
- Estudo de caso do Ordemo em desktop.

**Comportamento responsivo**

| Elemento | Desktop ≥1200 | Tablet 768–1199 | Mobile <768 |
|---|---|---|---|
| Grade | 12 colunas, margem 120, gutter 24 | 8 colunas, margem 48, gutter 20 | 4 colunas, margem 20, gutter 16 |
| Navegação | Links visíveis + Currículo | Links visíveis, sem rótulo PT/EN extenso | Botão de menu (44×44) → painel em tela cheia |
| Hero | Texto 7 col + foto 5 col | Texto em cima, foto menor ao lado | Foto pequena (avatar) + texto, CTAs em largura total |
| Projetos em destaque | 2 colunas | 1 coluna, imagem ao lado do texto | 1 coluna, imagem em cima |
| Outros projetos | Linha com miniatura | Linha sem descrição longa | Cartão compacto, miniatura em cima |
| Bento "Sobre" | 3 colunas | 2 colunas | 1 coluna, na ordem do DOM |

## Etapa 6 — Design System

Está no Figma, página **Design System — Sinal**. As cores e as medidas viraram **variáveis**: grupos `escuro/*` e `claro/*` na coleção "Sinal / Cores", porque o plano Starter só permite um modo por coleção, e espaçamentos e raios em "Sinal / Medidas". As fontes viraram **estilos de texto** `Sinal/Desktop/*`, `Sinal/Mobile/*` e `Sinal/Base/*`, e as elevações viraram **estilos de efeito** `Sinal/e1–e3`.

**Cores** (contraste medido sobre o fundo do mesmo modo)

| Token | Escuro | Claro | Uso |
|---|---|---|---|
| `bg` | #0C0D10 | #FAFAF7 | Fundo da página |
| `surface` | #14161B | #FFFFFF | Cards |
| `surface-2` | #1C1F26 | #F2F2EE | Tags, campos, hover |
| `border` | #262A33 | #E4E4DE | Contornos 1 px |
| `text` | #F2F3F5 | #111318 | Texto principal |
| `text-muted` | #9BA1AD | #5B616E | Texto secundário (≥4,5:1) |
| `accent` | #6E8BFF | #2F5BEA | Links, CTA, foco: a cor "sinal" |
| `on-accent` | #0C0D10 | #FFFFFF | Texto sobre o accent |
| `success` | #4ADE80 | #15803D | Status "No ar", "Disponível" |
| `warning` | #FBBF24 | #B45309 | Status "Em desenvolvimento" |

**Tipografia** (escala de razão ~1,25, com tamanhos fluidos via `clamp()` no código)

| Estilo | Fonte | Desktop | Mobile | Altura de linha |
|---|---|---|---|---|
| Display | Bricolage Grotesque SemiBold | 80 | 44 | 100% |
| H1 | Bricolage Grotesque SemiBold | 56 | 36 | 105% |
| H2 | Bricolage Grotesque SemiBold | 40 | 30 | 110% |
| H3 | Inter Semi Bold | 24 | 20 | 130% |
| Corpo L | Inter Regular | 20 | 18 | 160% |
| Corpo | Inter Regular | 16 | 16 | 160% |
| Pequeno | Inter Medium | 14 | 14 | 150% |
| Rótulo | JetBrains Mono Medium | 13 | 12 | 140%, espaçamento +4% |

**Espaçamento:** base 4 → 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Entre seções: 128 (desktop), 96 (tablet), 72 (mobile).

**Raios:** 6 (tags) · 10 (botões, campos) · 16 (cards) · 24 (blocos grandes) · 999 (pílulas de status).

**Elevação** (no modo escuro, profundidade vem de luz, não de sombra preta)

- `e0`: só borda.
- `e1`: borda + luz interna no topo (1 px branco a 6%).
- `e2`: e1 + sombra 0 8 24 / 30%, para cards em hover.
- `e3`: e2 + sombra 0 24 64 / 40%, para menu e diálogos.

**Botões:** Primário, Secundário e Fantasma, cada um com estados Padrão, Hover, Pressionado, Foco e Desabilitado. Altura de 44 px, padding de 20 px, transição de 150 ms. O foco é sempre um anel de 2 px no `accent`, com 2 px de afastamento.

**Movimento**

- Duração de 150 ms (hover) a 240 ms (entrada).
- Curva `cubic-bezier(.2,.7,.2,1)`.
- Ao entrar na tela, só opacidade (0→1) e deslocamento de 8 px.
- Com `prefers-reduced-motion`, tudo instantâneo.

## Etapa 7 — Revisão crítica

Os problemas encontrados e o que fiz com cada um:

1. **Alguns números estavam inventados.** As versões A, B e C usavam "8 projetos / 12 tecnologias". **Na proposta final saíram**: só aparecem fatos verificáveis (2+ anos, 2 SaaS, 6 estudos).
2. **Faltava o currículo.** Nenhuma versão tinha. **Adicionado** no cabeçalho e no hero.
3. **O site atual tinha "Colaborativo (+1)" sem explicação.** **Trocado** pela ficha "Papel: Projeto próprio · do zero ao deploy" no Ordemo e no Chamou (confirmado: os dois aparecem como projetos que o Jonathan fez). Isso valoriza mais os projetos: mostra iniciativa de produto, não só execução.
4. **O bento quebrava no mobile.** **Resolvido** definindo a ordem do DOM = ordem de leitura e empilhando em 1 coluna.
5. **Excesso de CTAs no hero da versão A (3 ações + stats).** **Reduzido** para 1 primário e 1 secundário.
6. **Contraste de textos de apoio.** Os cinzas `#64748B` da versão A sobre o fundo escuro ficavam perto de 3,9:1. **Corrigido** com `text-muted` #9BA1AD (≈7:1).
7. **Confirmado com você:**
   - Papel nos dois SaaS: projetos que ele fez, do zero ao deploy (antes: "desenvolvedor e fundador").
   - Currículo: [Currículo – Jonathan Redmerski Kalinoski](https://claude.ai/artifact/RxvbvjrYGz5DCSW9FydHKv). Para recrutadores abrirem, ele precisa estar compartilhado publicamente. O ideal é ter também uma versão em PDF hospedada no próprio site (`/curriculo.pdf`), para o botão baixar o arquivo direto.
   - WhatsApp continua público, no bloco de contato.
8. **Ainda falta:** textos reais dos estudos de caso (problema, decisões, resultado e números do Ordemo e do Chamou).

## Etapa 8 — Para aprovar

- [ ] Direção "Sinal": escuro por padrão, um azul de destaque, Bricolage + Inter + JetBrains Mono.
- [ ] Nova arquitetura: Skills dentro de Sobre, Projetos em dois níveis, página de estudo de caso.
- [ ] Design system (tokens, escala, componentes).
- [ ] Layouts de desktop, tablet e mobile.

Com a aprovação, o próximo passo é implementar no código atual (HTML/CSS/JS), trocando os tokens no `css/styles.css`.

---

### Fontes

- [NN/g — UX design portfolios (pesquisa com 204 gestores)](https://www.nngroup.com/articles/ux-design-portfolios/)
- [NN/g — UX Portfolios: What Hiring Managers Look For](https://www.nngroup.com/videos/ux-portfolios-hiring/)
- [Uxfolio — UX Portfolio Playbook 2026](https://blog.uxfol.io/ux-portfolio-playbook/)
- [Netguru — Web design trends 2026: adopt, test or skip](https://www.netguru.com/blog/top-web-design-trends)
- [Figma — Web design trends](https://www.figma.com/resource-library/web-design-trends/)
- [Line25 — Web Design Trends 2026](https://line25.com/articles/web-design-trends-2026/)
- [Bubble — Web Design Trends 2026](https://bubble.io/blog/web-design-trends/)
- [W3C — What's New in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [W3C — Understanding Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/understanding/target-size-minimum.html)
- [Awwwards — Portfolio category](https://www.awwwards.com/websites/website_category_portfolio/)
- [Awwwards — Developer inspiration](https://www.awwwards.com/inspiration_search/developer/)
- [Colorlib — Developer portfolios](https://colorlib.com/wp/developer-portfolios/)
- [CareerFoundry — Software engineer portfolio guide](https://careerfoundry.com/blog/web-development/software-engineer-portfolio)
- [Codrops — Case study: Stefan Vitasović portfolio](https://tympanus.net/codrops/?p=88357)

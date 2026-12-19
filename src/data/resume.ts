/**
 * Resume content, taken from the document "Currículo – Jonathan Redmerski Kalinoski"
 * plus Ordemo and Chamou as projects Jonathan built.
 * The resume is Portuguese-only, like the source document.
 */
export const RESUME = {
  headline: "Desenvolvedor Front-end Júnior | Suporte Técnico em TI | Atendimento ao Cliente",
  summary:
    "Técnico em Desenvolvimento de Sistemas (SENAI) com foco em desenvolvimento front-end com React, JavaScript e TypeScript, além de conhecimentos em back-end com Python, MySQL e Prisma ORM. Criou e desenvolveu do zero dois SaaS, o Ordemo e o Chamou. Experiência em atendimento ao cliente e em liderança de equipe no Exército Brasileiro, coordenando a rotina de um pelotão de 30 militares. Perfil proativo, pontual e orientado a resultados, com facilidade para resolver problemas sob pressão e aprender novas tecnologias, incluindo ferramentas de Inteligência Artificial. Ingressando na graduação em Segurança Cibernética pela UNIASSELVI em fevereiro de 2027.",
  skills: [
    { area: "Desenvolvimento Front-end", items: "React, JavaScript, TypeScript, HTML, CSS, interfaces responsivas" },
    { area: "Back-end e Banco de Dados", items: "Python, MySQL, SQL, Prisma ORM" },
    {
      area: "Inteligência Artificial e Automação",
      items: "IA generativa, engenharia de prompt, automação de processos com Python",
    },
    { area: "Design", items: "design gráfico, Canva" },
    {
      area: "Comportamentais",
      items:
        "liderança de equipe, trabalho sob pressão, resolução de problemas, comunicação, trabalho em equipe, proatividade, pontualidade",
    },
  ],
  projects: [
    {
      title: "Ordemo — Projeto próprio",
      meta: "SaaS · ordemo.app · no ar",
      bullets: [
        "Sistema de agendamento e gestão para prestadores de serviço, com foco em automação e facilidade de uso",
        "Desenvolvimento do produto de ponta a ponta: interface, regras de negócio, autenticação e pagamentos",
      ],
    },
    {
      title: "Chamou — Projeto próprio",
      meta: "SaaS · em desenvolvimento",
      bullets: ["Plataforma que conecta empresas a freelancers por chamados de serviço, pensada para performance e escala"],
    },
  ],
  experience: [
    {
      title: "Xerife de Pelotão",
      org: "Exército Brasileiro",
      period: "mar/2026 – atual (término previsto: fev/2027)",
      bullets: [
        "Liderança direta de um pelotão de 30 militares, coordenando a rotina diária e assegurando organização, disciplina e cumprimento rigoroso de horários e normas",
        "Elo de comunicação entre o comando e a tropa, transmitindo ordens e instruções com clareza e acompanhando sua execução até a conclusão",
        "Controle diário do efetivo, com conferência de presenças e apresentação da tropa em formação",
        "Execução de missões sob pressão e com prazos curtos, mantendo alto padrão de responsabilidade e confiabilidade",
        "Tomada de decisão rápida e resolução de imprevistos, garantindo a continuidade das atividades do pelotão",
      ],
    },
    {
      title: "Atendente e Repositor",
      org: "Hortifrúti · Joinville – SC",
      period: "jul/2024 – mar/2025",
      bullets: [
        "Atendimento ao cliente presencial, com foco em satisfação e fidelização",
        "Reposição de mercadorias e controle de estoque, qualidade e validade dos produtos",
        "Organização e exposição de produtos no ponto de venda",
        "Trabalho em equipe para manter o fluxo de atendimento nos horários de pico",
      ],
    },
  ],
  education: [
    {
      title: "Graduação em Segurança Cibernética (Tecnólogo)",
      detail: "UNIASSELVI · Matriculado · início: fev/2027 · conclusão prevista: ago/2029",
    },
    { title: "Curso Técnico em Desenvolvimento de Sistemas", detail: "SENAI · 2024 – 2025" },
    { title: "Ensino Médio", detail: "Completo" },
  ],
} as const;

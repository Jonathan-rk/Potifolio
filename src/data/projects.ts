import type { Localized } from "../i18n/types";

export type ProjectStatus = "live" | "building";
export type ProjectCategory = "react" | "javascript" | "sites";

export interface FeaturedProject {
  slug: string;
  name: string;
  image: string;
  status: ProjectStatus;
  url?: string;
  category: Localized;
  summary: Localized;
  role: Localized;
  focus: Localized;
  caseStudy: {
    context: Localized;
    built: Localized<string[]>;
    principles: Localized<string[]>;
    next: Localized;
  };
}

export interface StudyProject {
  id: string;
  name: string;
  image: string;
  demo: string;
  category: ProjectCategory;
  tags: string;
  summary: Localized;
}

const ROLE: Localized = { pt: "Projeto próprio · do zero ao deploy", en: "Personal project · idea to deploy" };

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: "ordemo",
    name: "Ordemo",
    image: "/images/ordemo.png",
    status: "live",
    url: "https://ordemo.app",
    category: { pt: "SaaS · Agendamento e gestão", en: "SaaS · Scheduling & management" },
    summary: {
      pt: "Agendamento e gestão para prestadores de serviço que cansaram do papel e do caos no WhatsApp.",
      en: "Scheduling and management for service providers tired of paper and WhatsApp chaos.",
    },
    role: ROLE,
    focus: { pt: "Automação · Facilidade de uso · Pagamentos", en: "Automation · Ease of use · Payments" },
    caseStudy: {
      context: {
        pt: "Muitos prestadores de serviço ainda organizam a agenda no papel ou em conversas soltas no WhatsApp. Isso gera horários perdidos, retrabalho e pouca visão do próprio faturamento. O Ordemo nasceu para concentrar agenda e gestão num só lugar.",
        en: "Many service providers still run their schedule on paper or scattered WhatsApp chats. That means missed slots, rework and little visibility into revenue. Ordemo was born to bring scheduling and management into one place.",
      },
      built: {
        pt: [
          "Agenda online para organizar atendimentos sem troca infinita de mensagens.",
          "Painel de gestão com visão financeira do negócio.",
          "Planos de assinatura com período de teste gratuito, autenticação e pagamentos integrados.",
          "Landing page focada em conversão, explicando o valor em poucos segundos.",
        ],
        en: [
          "Online scheduling to organize appointments without endless messaging.",
          "Management dashboard with a financial view of the business.",
          "Subscription plans with a free trial, authentication and integrated payments.",
          "Conversion-focused landing page that explains the value in seconds.",
        ],
      },
      principles: {
        pt: [
          "Automação primeiro: o sistema faz o trabalho repetitivo, não o usuário.",
          "Fácil de usar para quem não é da área de tecnologia.",
          "Experiência premium: rápida, clara e consistente em qualquer tela.",
        ],
        en: [
          "Automation first: the system does the repetitive work, not the user.",
          "Easy to use for non-technical people.",
          "Premium experience: fast, clear and consistent on any screen.",
        ],
      },
      next: {
        pt: "Evoluir as automações e medir o uso real para priorizar as próximas funcionalidades.",
        en: "Expand automations and measure real usage to prioritize upcoming features.",
      },
    },
  },
  {
    slug: "chamou",
    name: "Chamou",
    image: "/images/chamou.png",
    status: "building",
    category: { pt: "SaaS · Marketplace de serviços", en: "SaaS · Services marketplace" },
    summary: {
      pt: "Plataforma que conecta empresas a freelancers por chamados de serviço, pensada para performance e escala.",
      en: "A platform connecting companies with freelancers through service requests, built for performance and scale.",
    },
    role: ROLE,
    focus: { pt: "Performance · Escalabilidade", en: "Performance · Scalability" },
    caseStudy: {
      context: {
        pt: "Empresas precisam de profissionais para demandas pontuais, e freelancers precisam de oportunidades confiáveis. O Chamou aproxima os dois lados com chamados de serviço simples de abrir e de responder.",
        en: "Companies need professionals for one-off jobs, and freelancers need reliable opportunities. Chamou brings both sides together with service requests that are easy to open and answer.",
      },
      built: {
        pt: [
          "Fluxo de chamados: a empresa descreve a demanda e os freelancers respondem.",
          "Perfis e cadastro para os dois lados da plataforma.",
          "Landing page com proposta de valor clara para cada público.",
        ],
        en: [
          "Request flow: companies describe the job and freelancers respond.",
          "Profiles and sign-up for both sides of the platform.",
          "Landing page with a clear value proposition for each audience.",
        ],
      },
      principles: {
        pt: [
          "Performance desde o início, para escalar sem reescrever.",
          "Poucos passos entre a necessidade e o profissional certo.",
        ],
        en: ["Performance from day one, to scale without rewrites.", "Few steps between a need and the right professional."],
      },
      next: {
        pt: "Concluir o MVP e abrir para os primeiros usuários.",
        en: "Finish the MVP and open it to the first users.",
      },
    },
  },
];

export const STUDY_PROJECTS: readonly StudyProject[] = [
  {
    id: "design-fusion",
    name: "Design Fusion",
    image: "/images/DesignFusion.PNG",
    demo: "https://designfusionl.netlify.app",
    category: "react",
    tags: "React · CSS Modules",
    summary: { pt: "Redesign de site corporativo: UX, performance e SEO.", en: "Corporate site redesign: UX, performance and SEO." },
  },
  {
    id: "coffee-craft",
    name: "Coffee Craft",
    image: "/images/coffe.PNG",
    demo: "https://coffecraftl.netlify.app",
    category: "javascript",
    tags: "JavaScript · UI/UX",
    summary: { pt: "E-commerce de cafeteria com lógica de pedidos.", en: "Coffee shop e-commerce with ordering logic." },
  },
  {
    id: "sabor-natural",
    name: "Sabor Natural",
    image: "/images/sabor-natural.png",
    demo: "https://sabor-naturall.netlify.app",
    category: "javascript",
    tags: "HTML · CSS · JavaScript",
    summary: { pt: "Receitas e ingredientes com CRUD e busca.", en: "Recipes and ingredients with CRUD and search." },
  },
  {
    id: "solida",
    name: "Sólida Construção",
    image: "/images/solida-construcoes.png",
    demo: "https://solidaconstrucoes.netlify.app",
    category: "sites",
    tags: "Landing page · SEO",
    summary: { pt: "Landing page institucional focada em conversão.", en: "Corporate landing page focused on conversion." },
  },
  {
    id: "corte-fino",
    name: "Corte Fino",
    image: "/images/CorteFino.png",
    demo: "https://cortefinoo.netlify.app",
    category: "sites",
    tags: "Design responsivo",
    summary: { pt: "Landing page de barbearia, totalmente responsiva.", en: "Fully responsive barbershop landing page." },
  },
  {
    id: "taverna",
    name: "Taverna Medieval",
    image: "/images/taverna.png",
    demo: "https://taverna-medieval.netlify.app",
    category: "sites",
    tags: "Design criativo",
    summary: { pt: "Site temático com interface imersiva.", en: "Themed site with an immersive interface." },
  },
];

export function findFeaturedProject(slug: string | undefined): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.slug === slug);
}

export function filterStudyProjects(
  projects: readonly StudyProject[],
  category: ProjectCategory | "all",
): StudyProject[] {
  return category === "all" ? [...projects] : projects.filter((p) => p.category === category);
}

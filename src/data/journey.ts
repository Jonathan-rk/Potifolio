import type { Localized } from "../i18n/types";

export interface JourneyItem {
  id: string;
  period: Localized;
  title: Localized;
  org: Localized;
  description: Localized;
  current?: boolean;
}

/** Source of truth: the resume (Currículo – Jonathan Redmerski Kalinoski). Newest first. */
export const JOURNEY: readonly JourneyItem[] = [
  {
    id: "saas",
    period: { pt: "2026 — atual", en: "2026 — present" },
    title: { pt: "Projetos próprios", en: "Personal projects" },
    org: { pt: "Ordemo e Chamou", en: "Ordemo and Chamou" },
    description: {
      pt: "Criação de dois SaaS do zero: produto, UX, arquitetura e desenvolvimento, incluindo autenticação e pagamentos.",
      en: "Building two SaaS products from scratch: product, UX, architecture and development, including auth and payments.",
    },
    current: true,
  },
  {
    id: "army",
    period: { pt: "mar/2026 — fev/2027", en: "Mar 2026 — Feb 2027" },
    title: { pt: "Xerife de Pelotão", en: "Platoon Sergeant" },
    org: { pt: "Exército Brasileiro", en: "Brazilian Army" },
    description: {
      pt: "Liderança direta de 30 militares: rotina, comunicação entre comando e tropa e decisões rápidas sob pressão.",
      en: "Direct leadership of 30 soldiers: daily routine, communication between command and troops, and fast decisions under pressure.",
    },
    current: true,
  },
  {
    id: "senai",
    period: { pt: "2024 — 2025", en: "2024 — 2025" },
    title: { pt: "Técnico em Desenvolvimento de Sistemas", en: "Systems Development Technician" },
    org: { pt: "SENAI", en: "SENAI" },
    description: {
      pt: "Lógica de programação, banco de dados e desenvolvimento de software.",
      en: "Programming logic, databases and software development.",
    },
  },
  {
    id: "uniasselvi",
    period: { pt: "fev/2027 — ago/2029", en: "Feb 2027 — Aug 2029" },
    title: { pt: "Tecnólogo em Segurança Cibernética", en: "Cybersecurity degree (Technologist)" },
    org: { pt: "UNIASSELVI · matriculado", en: "UNIASSELVI · enrolled" },
    description: {
      pt: "Graduação para aprofundar segurança de aplicações e infraestrutura.",
      en: "Degree to deepen application and infrastructure security.",
    },
  },
];

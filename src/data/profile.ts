export const PROFILE = {
  name: "Jonathan Redmerski Kalinoski",
  shortName: "Jonathan RK",
  email: "jonathanrk07@gmail.com",
  phoneDisplay: "(47) 99979-0495",
  whatsappNumber: "554799790495",
  linkedin: "https://www.linkedin.com/in/jonathan-redmerski-kalinoski-7830aa2b0/",
  github: "https://github.com/Jonathan-rk",
  resumePdf: "/curriculo.pdf",
  resumePage: "/curriculo",
  photo: "/images/perfil.jpg",
} as const;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const STACK = {
  front: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  back: ["Node.js", "Python", "MySQL", "PostgreSQL", "Prisma ORM"],
  tools: ["Git", "GitHub", "Figma", "VS Code", "IA generativa"],
} as const;

import { Code2, Globe, Server, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Modelo de um serviço apresentado na seção de soluções.
export interface Service {
  title: string;
  text: string;
  icon: LucideIcon;
}

// Modelo de um projeto exibido na seleção principal.
export interface Project {
  title: string;
  description: string;
  problem: string;
  decisions: string;
  stack: string[];
  github?: string;
  site?: string;
  library?: string;
  status: string;
  type: string;
  role: string;
  impact: string;
  preview: string;
  mobilePreview?: string;
}

// Serviços oferecidos e áreas de atuação do desenvolvedor.
export const services: Service[] = [
  {
    title: "Sites e landing pages",
    text: "Estruturas modernas e claras para apresentar ideias, produtos e experiências digitais.",
    icon: Globe,
  },
  {
    title: "Interfaces de produtos",
    text: "Fluxos intuitivos, dashboards e telas pensadas para facilitar uso e acelerar decisões.",
    icon: Smartphone,
  },
  {
    title: "Desenvolvimento web",
    text: "Implementação com React, TypeScript e arquitetura organizada para crescer com o projeto.",
    icon: Code2,
  },
  {
    title: "Sistemas e dashboards",
    text: "Painéis e aplicações para organizar dados, acompanhar indicadores e apoiar decisões.",
    icon: Server,
  },
];

// Projetos destacados com seus links, tecnologias e contexto profissional.
export const projects: Project[] = [
  {
    title: "CITI-DE",
    description:
      "Portal institucional da Secretaria de Ciência, Tecnologia, Inovação e Desenvolvimento Econômico de Patos.",
    problem:
      "Reunir serviços, programas e informações institucionais em um portal fácil de percorrer por cidadãos, empresas e instituições.",
    decisions:
      "A interface separa acessos rápidos, serviços e programas, e apresenta caminhos para cidadãos, empresas e instituições.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS 4"],
    github: "https://github.com/otavio2019/CITI-DE",
    site: "https://citi-de.vercel.app/",
    status: "Projeto publicado",
    type: "Interface web",
    role: "Repaginação da interface e reorganização da hierarquia visual.",
    impact:
      "Conteúdo institucional estruturado para facilitar a descoberta de serviços e iniciativas municipais.",
    preview: "/images/cases/citi-de-desktop.png",
    mobilePreview: "/images/cases/citi-de-mobile.png",
  },
  {
    title: "CidUp",
    description:
      "Sistema colaborativo de denúncias urbanas para aproximar moradores e órgãos responsáveis pela cidade.",
    problem:
      "Registrar problemas urbanos com localização e protocolo, e permitir que a pessoa acompanhe o andamento da solicitação.",
    decisions:
      "O produto combina mapa público, protocolo e notificações para dar contexto ao acompanhamento, com fluxos distintos para cidadãos e responsáveis.",
    stack: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    github: "https://github.com/otavio2019/cidup",
    site: "https://cidup.vercel.app/login",
    status: "Projeto publicado",
    type: "Sistema web colaborativo",
    role:
      "Minha contribuição: mapa público e notificações; fluxos de localização e assistência por IA na denúncia; recuperação de acesso por e-mail; arquivamento e tratamento de status.",
    impact:
      "Contribuições em recursos de registro e acompanhamento de denúncias, sem atribuir a mim a autoria do sistema completo.",
    preview: "/images/cases/cidup-desktop.png",
    mobilePreview: "/images/cases/cidup-mobile.png",
  },
];

// Indicadores rápidos exibidos na apresentação inicial.
export const stats = [
  { value: "+3", label: "anos de estudo e prática" },
  { value: "13", label: "repositórios públicos" },
  { value: "100%", label: "foco em qualidade e clareza" },
];

// Tecnologias agrupadas por área de conhecimento.
export const technologyGroups = [
  { title: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind"] },
  {
    title: "Backend e dados",
    items: ["Node.js", "Express", "Python", "MySQL", "Supabase"],
  },
  { title: "Ferramentas e deploy", items: ["GitHub", "Git", "Vercel", "Cloudflare"] },
];

// Links exibidos na navegação interna da Home.
export const homeNavigation = [
  ["Início", "top"],
  ["Sobre mim", "sobre"],
  ["O que eu desenvolvo", "servicos"],
  ["Tecnologias", "tecnologias"],
  ["Projetos", "projetos"],
  ["Contato", "contato"],
] as const;

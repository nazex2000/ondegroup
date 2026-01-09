import type {
  NavItem,
  Service,
  Testimonial,
  ContactInfo,
  CompanyValue,
  WorkProcess,
  ServiceDetailed,
} from "@/types";

// =====================================================
// AD VALUE - CONSTANTES E TEXTOS INSTITUCIONAIS
// =====================================================

/**
 * Informações gerais da empresa
 */
export const COMPANY = {
  name: "Ad Value",
  fullName: "Ad Value Comunicação Estratégica, Lda.",
  tagline: "Das ideias aos resultados",
  description:
    "Comunicação estratégica, criativa e orientada a impacto.",
} as const;

/**
 * Navegação principal
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Sobre Nós", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Contactos", href: "/contactos" },
];

/**
 * Textos da secção Hero
 */
export const HERO_CONTENT = {
  title: "Das ideias aos resultados",
  subtitle: "Comunicação estratégica, criativa e orientada a impacto.",
  description:
    "Planeamos, criamos e implementamos acções de comunicação e marketing institucional com rigor, sensibilidade ao contexto moçambicano e foco em resultados.",
  ctaPrimary: "Agendar uma consulta",
  ctaSecondary: "Saiba mais",
} as const;

/**
 * Textos da secção Sobre Nós (teaser)
 */
export const ABOUT_TEASER = {
  title: "Sobre Nós",
  text: "O sucesso dos nossos clientes é o maior valor do nosso trabalho. Somos uma equipa multidisciplinar de consultores especializados em comunicação estratégica.",
  cta: "Conhecer a Ad Value",
} as const;

/**
 * Lista de serviços principais (6 serviços)
 */
export const SERVICES: Service[] = [
  {
    id: "comunicacao-institucional",
    title: "Comunicação Institucional",
    description:
      "Planeamento e execução de estratégias de comunicação alinhadas aos objectivos organizacionais.",
    icon: "Building2",
    href: "/servicos#comunicacao-institucional",
  },
  {
    id: "marketing-institucional",
    title: "Marketing Institucional",
    description:
      "Campanhas e acções para reforço de imagem, reputação e posicionamento.",
    icon: "TrendingUp",
    href: "/servicos#marketing-institucional",
  },
  {
    id: "assessoria-imprensa",
    title: "Assessoria de Imprensa",
    description:
      "Gestão estratégica da informação noticiável e relacionamento com os media.",
    icon: "Newspaper",
    href: "/servicos#assessoria-imprensa",
  },
  {
    id: "producao-conteudos",
    title: "Produção de Conteúdos",
    description:
      "Conteúdos informativos e promocionais para imprensa, plataformas digitais e redes sociais.",
    icon: "FileText",
    href: "/servicos#producao-conteudos",
  },
  {
    id: "gestao-crise",
    title: "Gestão de Crise",
    description:
      "Prevenção e gestão de situações críticas com impacto reputacional.",
    icon: "Shield",
    href: "/servicos#gestao-crise",
  },
  {
    id: "marketing-digital",
    title: "Marketing Digital",
    description:
      "Estruturação e gestão de plataformas digitais e presença online.",
    icon: "Globe",
    href: "/servicos#marketing-digital",
  },
];

// =====================================================
// PÁGINA SERVIÇOS
// =====================================================

/**
 * Hero da página Serviços
 */
export const SERVICES_HERO = {
  title: "Serviços de comunicação estratégica orientados a resultados",
  subtitle:
    "Soluções integradas de comunicação, marketing institucional e gestão de reputação, ajustadas ao contexto e às necessidades de cada organização.",
} as const;

/**
 * Introdução estratégica
 */
export const SERVICES_INTRO = {
  text: [
    "Cada organização enfrenta desafios específicos de comunicação, reputação e posicionamento.",
    "Na Ad Value, desenvolvemos soluções à medida, combinando estratégia, criatividade e execução rigorosa, com acompanhamento permanente e foco em resultados mensuráveis.",
  ],
} as const;

/**
 * Lista completa de serviços (6 serviços)
 */
export const ALL_SERVICES: ServiceDetailed[] = [
  {
    id: "comunicacao-institucional",
    title: "Comunicação Institucional",
    shortDescription:
      "Planeamento e execução de estratégias de comunicação alinhadas aos objectivos organizacionais.",
    fullDescription:
      "Planeamento meticuloso, criatividade e inovação para comunicar de forma eficaz, no momento certo e ao público adequado. Encaramos a comunicação como uma ferramenta de gestão orientada a resultados.",
    icon: "Building2",
    includes: [
      "Estratégia de marca",
      "Identidade visual",
      "Planos de comunicação",
      "Suportes institucionais",
    ],
  },
  {
    id: "marketing-institucional",
    title: "Marketing Institucional",
    shortDescription:
      "Campanhas e acções para reforço de imagem, reputação e posicionamento.",
    fullDescription:
      "Desenvolvimento e implementação de campanhas e acções estratégicas para fortalecer a imagem institucional, consolidar a reputação e optimizar o posicionamento no mercado.",
    icon: "TrendingUp",
    includes: [
      "Campanhas institucionais",
      "Gestão de marca",
      "Posicionamento estratégico",
      "Acções de notoriedade",
    ],
  },
  {
    id: "assessoria-imprensa",
    title: "Assessoria de Imprensa",
    shortDescription:
      "Gestão estratégica da informação noticiável e relacionamento com os media.",
    fullDescription:
      "Gestão profissional do relacionamento com os órgãos de comunicação social, incluindo produção de conteúdos noticiáveis, organização de eventos de imprensa e monitoria mediática.",
    icon: "Newspaper",
    includes: [
      "Comunicados de imprensa",
      "Media training",
      "Clipping e análise",
      "Conferências de imprensa",
    ],
  },
  {
    id: "producao-conteudos",
    title: "Produção de Conteúdos",
    shortDescription:
      "Conteúdos informativos e promocionais para imprensa, plataformas digitais e redes sociais.",
    fullDescription:
      "Criação de conteúdos escritos e multimédia de alta qualidade, adaptados a diferentes canais e públicos, sempre alinhados à estratégia de comunicação.",
    icon: "FileText",
    includes: [
      "Copywriting institucional",
      "Conteúdos para redes sociais",
      "Artigos e reportagens",
      "Newsletters e publicações",
    ],
  },
  {
    id: "gestao-crise",
    title: "Gestão de Crise",
    shortDescription:
      "Prevenção e gestão de situações críticas com impacto reputacional.",
    fullDescription:
      "Preparação, prevenção e gestão de crises de comunicação e reputação, com protocolos de resposta rápida e estratégias de recuperação de imagem.",
    icon: "Shield",
    includes: [
      "Planos de contingência",
      "Protocolos de resposta",
      "Comunicação de crise",
      "Recuperação reputacional",
    ],
  },
  {
    id: "marketing-digital",
    title: "Marketing Digital",
    shortDescription:
      "Estruturação e gestão de plataformas digitais e presença online.",
    fullDescription:
      "Desenvolvimento e gestão da presença digital, incluindo websites, redes sociais e campanhas online, com foco em resultados e optimização contínua.",
    icon: "Globe",
    includes: [
      "Gestão de redes sociais",
      "SEO e SEM",
      "Campanhas digitais",
      "Análise de métricas",
    ],
  },
];

/**
 * CTA da página Serviços
 */
export const SERVICES_CTA = {
  title: "Precisa de uma solução de comunicação?",
  text: "Precisa de uma solução de comunicação ajustada ao seu contexto?",
  button: "Agendar uma consulta",
} as const;

/**
 * Textos da secção CTA
 */
export const CTA_CONTENT = {
  title: "Agendar uma consulta",
  text: "Precisa de orientação ou quer conhecer melhor os nossos serviços? Agende uma consulta connosco.",
  button: "Agendar agora",
} as const;

/**
 * Textos da secção de testemunhos
 */
export const TESTIMONIALS_CONTENT = {
  title: "Clientes e Depoimentos",
  subtitle:
    "Trabalhamos com marcas e instituições que valorizam estratégia, rigor e resultados.",
} as const;

/**
 * Testemunhos de clientes (placeholder - devem ser validados)
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "A Ad Value demonstrou um profissionalismo exemplar na gestão da nossa comunicação institucional. Os resultados superaram as expectativas.",
    author: "João Silva",
    role: "Director de Comunicação",
    company: "Empresa ABC",
  },
  {
    id: "2",
    quote:
      "Uma equipa comprometida e criativa que entende verdadeiramente o contexto moçambicano. Recomendo vivamente.",
    author: "Maria Santos",
    role: "Gestora de Marketing",
    company: "Organização XYZ",
  },
  {
    id: "3",
    quote:
      "Parceria de confiança há vários anos. A Ad Value é sinónimo de qualidade e resultados mensuráveis.",
    author: "Pedro Machava",
    role: "CEO",
    company: "Grupo Delta",
  },
];

/**
 * Textos do formulário de contacto
 */
export const CONTACT_FORM = {
  title: "Fale Connosco",
  subtitle: "Envie-nos uma mensagem e responderemos brevemente.",
  fields: {
    name: "Nome",
    email: "E-mail",
    phone: "Telefone",
    message: "Mensagem",
  },
  submit: "Enviar mensagem",
  success: "Obrigado. A sua mensagem foi enviada.",
  error: "Ocorreu um erro. Por favor, tente novamente.",
} as const;

/**
 * Informações de contacto
 */
export const CONTACT_INFO: ContactInfo = {
  address: "Av. Julius Nyerere, Campus da UEM – Incubadora de Negócios",
  city: "Maputo",
  country: "Moçambique",
  phone: "+258 87 882 0595",
  email: "contacto@advalue.co.mz",
  hours: "Segunda a Sexta, 08:00–17:30",
};

/**
 * Valores da empresa
 */
export const COMPANY_VALUES: CompanyValue[] = [
  { id: "profissionalismo", title: "Profissionalismo e brio" },
  { id: "rigor", title: "Rigor estratégico" },
  { id: "criatividade", title: "Criatividade com propósito" },
  { id: "adaptacao", title: "Adaptação ao contexto" },
  { id: "parceria", title: "Parceria e acompanhamento" },
  { id: "sustentabilidade", title: "Sustentabilidade" },
];

/**
 * Processo de trabalho
 */
export const WORK_PROCESS: WorkProcess[] = [
  {
    id: "diagnostico",
    step: 1,
    title: "Diagnóstico",
    description: "Análise do contexto, necessidades e desafios específicos.",
  },
  {
    id: "estrategia",
    step: 2,
    title: "Estratégia",
    description: "Definição de objectivos, mensagens e abordagens.",
  },
  {
    id: "criacao",
    step: 3,
    title: "Criação e Produção",
    description: "Desenvolvimento de conteúdos e soluções alinhadas à estratégia.",
  },
  {
    id: "implementacao",
    step: 4,
    title: "Implementação",
    description: "Execução rigorosa e acompanhamento próximo.",
  },
  {
    id: "monitoria",
    step: 5,
    title: "Monitoria e Optimização",
    description: "Avaliação de resultados e ajustes contínuos.",
  },
];

// =====================================================
// PÁGINA SOBRE NÓS
// =====================================================

/**
 * Conteúdo do Hero da página Sobre Nós
 */
export const ABOUT_HERO = {
  title: "Comunicação estratégica com rigor e propósito",
  subtitle:
    "Consultoria especializada em comunicação institucional, imagem e marketing estratégico.",
} as const;

/**
 * Secção Quem Somos
 */
export const WHO_WE_ARE = {
  title: "Quem Somos",
  paragraphs: [
    "A Ad Value Comunicação Estratégica, Lda. é uma empresa especializada em comunicação estratégica, dedicada à concepção e implementação de estratégias de comunicação, imagem e marketing institucional.",
    "Somos uma amálgama de consultores com larga experiência e sensibilidade à realidade moçambicana, capazes de desenvolver soluções realistas, objectivas, personalizadas, eficazes e sustentáveis.",
  ],
} as const;

/**
 * Missão, Visão e Valores
 */
export const MISSION_VISION_VALUES = {
  mission: {
    title: "Missão",
    text: "Conceber e implementar estratégias de comunicação e imagem que acrescentem valor às organizações e produzam resultados mensuráveis.",
  },
  vision: {
    title: "Visão",
    text: "Ser uma referência nacional em comunicação estratégica e marketing institucional, reconhecida pela criatividade, rigor e impacto.",
  },
  values: {
    title: "Valores",
    items: [
      "Profissionalismo e brio",
      "Rigor estratégico",
      "Criatividade com propósito",
      "Parceria e acompanhamento",
    ],
  },
} as const;

/**
 * Secção Como Trabalhamos
 */
export const HOW_WE_WORK = {
  title: "Como Trabalhamos",
  subtitle: "Um processo estruturado para resultados consistentes.",
} as const;

/**
 * Equipa (placeholder)
 */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Nome do Membro",
    role: "Director Executivo",
  },
  {
    id: "2",
    name: "Nome do Membro",
    role: "Directora de Estratégia",
  },
  {
    id: "3",
    name: "Nome do Membro",
    role: "Gestor de Projectos",
  },
  {
    id: "4",
    name: "Nome do Membro",
    role: "Consultor de Comunicação",
  },
];

export const TEAM_SECTION = {
  title: "A Nossa Equipa",
  subtitle: "Profissionais dedicados à excelência em comunicação.",
} as const;

/**
 * CTA da página Sobre Nós
 */
export const ABOUT_CTA = {
  title: "Quer trabalhar connosco?",
  text: "Quer trabalhar connosco ou conhecer melhor a nossa abordagem?",
  button: "Agendar uma consulta",
} as const;

/**
 * Textos do rodapé
 */
export const FOOTER_CONTENT = {
  description:
    "Comunicação estratégica, criativa e orientada a impacto. Das ideias aos resultados.",
  copyright: `© ${new Date().getFullYear()} Ad Value Comunicação Estratégica, Lda. Todos os direitos reservados.`,
  links: {
    privacy: "Política de Privacidade",
    terms: "Termos de Utilização",
    cookies: "Cookies",
  },
} as const;


import type {
  NavItem,
  Service,
  Testimonial,
  ContactInfo,
  CompanyValue,
  WorkProcess,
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
  { label: "Portfólio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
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
 * Lista de serviços principais
 */
export const SERVICES: Service[] = [
  {
    id: "comunicacao-institucional",
    title: "Comunicação Institucional Estratégica",
    description:
      "Planeamento meticuloso, criatividade e inovação para comunicar bem, no momento certo e ao público-alvo adequado.",
    icon: "Building2",
    href: "/servicos#comunicacao-institucional",
  },
  {
    id: "comunicacao-social",
    title: "Comunicação Social",
    description:
      "Gestão da comunicação com stakeholders, garantindo coerência, clareza e timing estratégico.",
    icon: "Users",
    href: "/servicos#comunicacao-social",
  },
  {
    id: "marketing-institucional",
    title: "Marketing Institucional",
    description:
      "Campanhas e acções para reforçar imagem, reputação e posicionamento institucional.",
    icon: "TrendingUp",
    href: "/servicos#marketing-institucional",
  },
  {
    id: "marketing-social",
    title: "Marketing Social",
    description:
      "Comunicação orientada a causas e mudança de comportamento com impacto social.",
    icon: "Heart",
    href: "/servicos#marketing-social",
  },
  {
    id: "producao-conteudos",
    title: "Produção de Conteúdos",
    description:
      "Criação de conteúdos escritos e audiovisuais para imprensa, web e redes sociais.",
    icon: "FileText",
    href: "/servicos#producao-conteudos",
  },
  {
    id: "assessoria-imprensa",
    title: "Assessoria de Imprensa",
    description:
      "Gestão estratégica da informação noticiável, comunicados, briefings e clipping mensal.",
    icon: "Newspaper",
    href: "/servicos#assessoria-imprensa",
  },
];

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
  { id: "diagnostico", step: 1, title: "Diagnóstico" },
  { id: "estrategia", step: 2, title: "Estratégia" },
  { id: "criacao", step: 3, title: "Criação e produção" },
  { id: "implementacao", step: 4, title: "Implementação" },
  { id: "monitoria", step: 5, title: "Monitoria e optimização" },
];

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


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
 * Informações gerais da empresa (Onde Group)
 */
export const COMPANY = {
  name: "Onde Group",
  fullName: "Onde Group",
  tagline: "Where innovation connects",
  description:
    "Intelligent software ecosystems built for growth.",
} as const;

/** Textos do Header (Onde Group) */
export const HEADER = {
  topBarTagline: "Intelligent Software Ecosystems",
  ctaLabel: "Explore Our Solutions",
  ctaHref: "/servicos",
} as const;

/**
 * Navegação principal
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", dropdown: "about" },
  { label: "Solutions", href: "/services", dropdown: "solutions" },
  { label: "Contact", href: "/contact" },
];

/**
 * Links do mega-menu About (secções da página)
 */
export const ABOUT_NAV_SECTIONS = [
  { label: "Who We Are", href: "/about#who-we-are" },
  { label: "Mission & Vision", href: "/about#mission-vision" },
  { label: "How We Work", href: "/about#how-we-work" },
  { label: "Our Team", href: "/about#team" },
] as const;

/**
 * Textos da secção Hero (Onde Group)
 */
export const HERO_CONTENT = {
  headlinePrefix: "We Are",
  headlineSuffix: "the Future",
  rotatingWords: ["Engineering", "Building", "Scaling", "Automating", "Transforming"],
  subheadline:
    "From enterprise platforms to custom software solutions, we architect systems that grow with you.",
  description:
    "Onde Group delivers intelligent software ecosystems built for growth.",
  ctaPrimary: "Explore Our Solutions",
  ctaSecondary: "Where we work",
} as const;

/**
 * Métricas animadas do Hero (Onde Group)
 */
export const HERO_METRICS = [
  { label: "Projects Delivered", value: 50, suffix: "+" },
  { label: "Industries Served", value: 12 },
  { label: "Uptime", value: 99.9, suffix: "%" },
] as const;

/**
 * Textos da secção About Teaser (Onde Group)
 */
export const ABOUT_TEASER = {
  eyebrow: "The way we build",
  headline: "We don't ship features. We ship systems.",
  subline: "Onde Group designs and builds software ecosystems that grow with you—from enterprise platforms and custom products to the infrastructure that runs them. Engineering with intent.",
  cta: "See how we work",
  stat: { value: "01", label: "Approach" },
} as const;

/**
 * Textos da secção Serviços (home) — Onde Group
 */
export const SERVICES_SECTION = {
  eyebrow: "What we do",
  title: "From idea to production.",
  subtitle: "Custom platforms, scalable architecture, and the engineering to run them.",
  cta: "View all solutions",
} as const;

/**
 * Lista de serviços principais (6 serviços) — Onde Group
 */
export const SERVICES: Service[] = [
  {
    id: "enterprise-platforms",
    title: "Enterprise Platforms",
    description:
      "End-to-end platforms built for scale—from core systems to customer-facing products that grow with your business.",
    icon: "Layers",
    href: "/services#enterprise-platforms",
  },
  {
    id: "custom-software",
    title: "Custom Software",
    description:
      "Tailored applications and product development. We ship clean, maintainable code and iterate with you.",
    icon: "Code2",
    href: "/services#custom-software",
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    description:
      "Design, migration, and operation of cloud-native systems. Reliability and performance by default.",
    icon: "Cloud",
    href: "/services#cloud-infrastructure",
  },
  {
    id: "api-integrations",
    title: "API & Integrations",
    description:
      "Connect your systems and data. APIs, event-driven architecture, and integrations that stay stable at scale.",
    icon: "Database",
    href: "/services#api-integrations",
  },
  {
    id: "security-compliance",
    title: "Security & Compliance",
    description:
      "Secure by design. We help you meet compliance requirements and harden systems without slowing delivery.",
    icon: "Shield",
    href: "/services#security-compliance",
  },
  {
    id: "performance-optimization",
    title: "Performance & Optimization",
    description:
      "Make it fast and efficient. Audits, refactoring, and optimization so your software performs under load.",
    icon: "Zap",
    href: "/services#performance-optimization",
  },
];

// =====================================================
// PÁGINA SERVIÇOS
// =====================================================

/**
 * Hero da página Serviços
 */
export const SERVICES_HERO = {
  title: "Solutions that scale.",
  subtitle:
    "From enterprise platforms and custom software to cloud, APIs, and performance—we build systems that grow with you.",
} as const;

/**
 * Introdução estratégica
 */
export const SERVICES_INTRO = {
  text: [
    "Cada organização enfrenta desafios específicos de comunicação, reputação e posicionamento.",
    "At Onde Group, we build solutions that scale—combining strategy, execution, and ongoing partnership with a focus on measurable results.",
  ],
} as const;

/**
 * Lista completa de serviços (6 serviços) — Onde Group
 */
export const ALL_SERVICES: ServiceDetailed[] = [
  {
    id: "enterprise-platforms",
    title: "Enterprise Platforms",
    shortDescription:
      "End-to-end platforms built for scale—from core systems to customer-facing products that grow with your business.",
    fullDescription:
      "We design and build platforms that handle real load and real complexity. Architecture reviews, greenfield builds, and modernisation of legacy systems—with clear documentation and handover.",
    icon: "Layers",
    includes: [
      "Platform architecture",
      "Core systems & APIs",
      "Admin & operator tools",
      "Documentation & runbooks",
    ],
  },
  {
    id: "custom-software",
    title: "Custom Software",
    shortDescription:
      "Tailored applications and product development. We ship clean, maintainable code and iterate with you.",
    fullDescription:
      "From MVPs to full product builds, we work in short cycles with clear deliverables. Code reviews, tests, and CI/CD from day one so you can own and extend what we build.",
    icon: "Code2",
    includes: [
      "Web & mobile applications",
      "Product development",
      "Technical discovery",
      "Ongoing iteration",
    ],
  },
  {
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    shortDescription:
      "Design, migration, and operation of cloud-native systems. Reliability and performance by default.",
    fullDescription:
      "Whether you're moving to the cloud or optimising what you have, we focus on security, cost, and operability. Infrastructure as code, monitoring, and incident response that scales.",
    icon: "Cloud",
    includes: [
      "Cloud migration",
      "Kubernetes & containers",
      "CI/CD pipelines",
      "Monitoring & alerting",
    ],
  },
  {
    id: "api-integrations",
    title: "API & Integrations",
    shortDescription:
      "Connect your systems and data. APIs, event-driven architecture, and integrations that stay stable at scale.",
    fullDescription:
      "We design APIs that are consistent, versioned, and documented. Event-driven systems, third-party integrations, and data pipelines that don't become technical debt.",
    icon: "Database",
    includes: [
      "API design & implementation",
      "Event-driven systems",
      "Third-party integrations",
      "Data pipelines",
    ],
  },
  {
    id: "security-compliance",
    title: "Security & Compliance",
    shortDescription:
      "Secure by design. We help you meet compliance requirements and harden systems without slowing delivery.",
    fullDescription:
      "Security reviews, penetration testing, and compliance readiness (e.g. data protection, industry standards). We build security into the process, not as an afterthought.",
    icon: "Shield",
    includes: [
      "Security assessments",
      "Compliance readiness",
      "Secure development practices",
      "Incident response",
    ],
  },
  {
    id: "performance-optimization",
    title: "Performance & Optimization",
    shortDescription:
      "Make it fast and efficient. Audits, refactoring, and optimization so your software performs under load.",
    fullDescription:
      "We identify bottlenecks, improve query and API performance, and refactor critical paths. Load testing and capacity planning so you know where you stand before it matters.",
    icon: "Zap",
    includes: [
      "Performance audits",
      "Database & query optimization",
      "Caching strategies",
      "Load testing",
    ],
  },
];

/**
 * CTA da página Serviços
 */
export const SERVICES_CTA = {
  title: "Ready to build?",
  text: "From discovery to production—tell us your goals and we'll help you get there. No pitch deck, just a conversation.",
  button: "Get in touch",
  href: "/contact",
} as const;

/**
 * Textos da secção CTA (Onde Group)
 */
export const CTA_CONTENT = {
  title: "Let's build something.",
  text: "From concept to production—tell us your goals and we'll help you get there. No pitch deck, just a conversation.",
  button: "Get in touch",
  href: "/contact",
} as const;

/**
 * Textos da secção de testemunhos (Onde Group)
 */
export const TESTIMONIALS_CONTENT = {
  eyebrow: "What people say",
  title: "Trusted by product and engineering teams.",
  subtitle:
    "We partner with organisations that care about quality, scale, and delivery.",
} as const;

/**
 * Testemunhos (Onde Group — placeholders)
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Onde Group delivered a platform that actually scales. Clean architecture, clear communication, and they stayed until we were confident in production.",
    author: "Sarah Chen",
    role: "VP Engineering",
    company: "TechScale",
  },
  {
    id: "2",
    quote:
      "We needed a partner who could move fast without cutting corners. They understood our stack, our constraints, and shipped on time.",
    author: "Marcus Okonkwo",
    role: "CTO",
    company: "Flow Finance",
  },
  {
    id: "3",
    quote:
      "From discovery to deployment, the team was professional and technical. Our internal team learned a lot working alongside them.",
    author: "Elena Vasquez",
    role: "Head of Product",
    company: "DataFirst",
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
  email: "contact@ondegroup.com",
  hours: "Segunda a Sexta, 08:00–17:30",
};

/** Centro do mapa (Maputo) — [lng, lat] para Mapbox */
export const MAP_CENTER: [number, number] = [32.601296, -25.948438];

/** Página Contact — Onde Group */
export const CONTACT_PAGE = {
  heroTitle: "Get in touch",
  heroSubtitle: "Tell us your goals. We'll help you get there—no pitch deck, just a conversation.",
  formTitle: "Send a message",
  formSubtitle: "We usually reply within 24 hours.",
  infoTitle: "Contact info",
  mapTitle: "Find us",
  fields: {
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
  },
  submit: "Send message",
  submitting: "Sending...",
  success: "Thanks. We'll get back to you soon.",
  error: "Something went wrong. Please try again.",
} as const;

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
    id: "discover",
    step: 1,
    title: "Discover",
    description: "Understand your context, constraints, and goals. We align on scope, architecture, and success criteria before writing code.",
  },
  {
    id: "design",
    step: 2,
    title: "Design",
    description: "System design, APIs, and technical approach. We document decisions and get your team on the same page.",
  },
  {
    id: "build",
    step: 3,
    title: "Build",
    description: "Iterative development with clear milestones. Code reviews, tests, and documentation as we go.",
  },
  {
    id: "deploy",
    step: 4,
    title: "Deploy & Operate",
    description: "Safe rollout, monitoring, and support. We ensure production is stable and you're confident to own it.",
  },
  {
    id: "iterate",
    step: 5,
    title: "Iterate",
    description: "Continuous improvement based on real usage. We leave your systems and processes in better shape.",
  },
];

// =====================================================
// PÁGINA SOBRE NÓS
// =====================================================

/**
 * Conteúdo do Hero da página Sobre Nós
 */
export const ABOUT_HERO = {
  title: "We build systems. We ship.",
  subtitle:
    "Engineering-led teams, clear process, and a focus on what runs in production—not just what looks good in a deck.",
} as const;

/**
 * Secção Quem Somos
 */
export const WHO_WE_ARE = {
  title: "Who we are",
  headline: "Engineering-first teams. Delivery-focused.",
  paragraphs: [
    "Onde Group is a team of engineers, designers, and product people who build software that scales. We work with organisations that care about architecture, quality, and what actually runs in production.",
    "We don't do body-shop outsourcing. We embed, we own outcomes, and we leave your codebase and processes in better shape than we found them.",
  ],
  stats: [
    { value: "99.9%", label: "Uptime" },
    { value: "100%", label: "On-time delivery" },
    { value: "24/7", label: "Support" },
  ],
} as const;

/**
 * Missão, Visão e Valores
 */
export const MISSION_VISION_VALUES = {
  eyebrow: "What we stand for",
  mission: {
    title: "Mission",
    text: "Build software that scales and lasts. We help organisations ship reliable systems, from platform design to production—without the usual shortcuts.",
  },
  vision: {
    title: "Vision",
    text: "To be the partner engineering and product teams choose when they need to move fast without breaking things. Known for delivery, quality, and clear communication.",
  },
  values: {
    title: "Values",
    items: [
      "Engineering rigor over quick fixes",
      "Own outcomes, not just tasks",
      "Clear communication and documentation",
      "Security and performance by default",
    ],
  },
} as const;

/**
 * Secção Como Trabalhamos
 */
export const HOW_WE_WORK = {
  eyebrow: "How we work",
  title: "From discovery to production.",
  subtitle: "A clear process so you always know where we are and what comes next.",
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
  { id: "1", name: "Adérito Lipangue", role: "CEO", image: "al" },
  { id: "2", name: "Shamir Hassane", role: "COO", image: "sh" },
  { id: "3", name: "Nazário Zandamela", role: "CTO", image: "nz" },
  { id: "4", name: "Irchades Facuze", role: "CMO", image: "if" },
];

export const TEAM_SECTION = {
  eyebrow: "The team",
  title: "Leadership",
  subtitle: "The people behind Onde Group—focused on delivery, quality, and long-term partnerships.",
} as const;

/**
 * CTA da página Sobre Nós
 */
export const ABOUT_CTA = {
  title: "Ready to build?",
  text: "Tell us what you're working on. We'll get back with a clear view of how we can help—no fluff.",
  button: "Get in touch",
  href: "/contact",
} as const;

/**
 * Textos do rodapé
 */
export const FOOTER_CONTENT = {
  description:
    "Intelligent software ecosystems built for growth. From enterprise platforms to custom products.",
  copyright: `© ${new Date().getFullYear()} Onde Group. All rights reserved.`,
  navTitle: "Navigation",
  servicesTitle: "Solutions",
  contactTitle: "Contact",
  links: {
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookies",
  },
} as const;

/** Estrutura de secção para páginas legais */
export type LegalSection = { heading: string; content: string[] };

/** Privacy Policy — Onde Group */
export const LEGAL_PRIVACY = {
  title: "Privacy Policy",
  subtitle: "How we collect, use, and protect your personal data.",
  lastUpdated: "January 2025",
  sections: [
    {
      heading: "Who we are",
      content: [
        "Onde Group (“we”, “us”) operates this website and is responsible for the processing of your personal data in connection with it. Our contact details are available on the Contact page.",
      ],
    },
    {
      heading: "Data we collect",
      content: [
        "We may collect information you provide when you contact us (name, email, phone, message content), technical data (IP address, browser type, device information), and usage data (pages visited, time spent) to improve our services.",
      ],
    },
    {
      heading: "How we use your data",
      content: [
        "We use your data to respond to your enquiries, improve our website and services, send relevant updates if you have agreed to them, and comply with legal obligations. We do not sell your personal data to third parties.",
      ],
    },
    {
      heading: "Legal basis and retention",
      content: [
        "We process your data on the basis of your consent, our legitimate interests (e.g. improving our services), or to perform a contract. We retain data only for as long as necessary for these purposes or as required by law.",
      ],
    },
    {
      heading: "Your rights",
      content: [
        "Depending on applicable law, you may have the right to access, rectify, erase, restrict processing, object, or port your data. You may also withdraw consent or lodge a complaint with a supervisory authority. To exercise these rights, contact us using the details on the Contact page.",
      ],
    },
    {
      heading: "Changes",
      content: [
        "We may update this policy from time to time. The “Last updated” date at the top will be revised. We encourage you to review this page periodically.",
      ],
    },
  ] as LegalSection[],
} as const;

/** Terms of Use — Onde Group */
export const LEGAL_TERMS = {
  title: "Terms of Use",
  subtitle: "Terms governing your use of our website and services.",
  lastUpdated: "January 2025",
  sections: [
    {
      heading: "Acceptance",
      content: [
        "By accessing or using this website, you agree to these Terms of Use. If you do not agree, please do not use the site.",
      ],
    },
    {
      heading: "Use of the website",
      content: [
        "You may use this website for lawful purposes only. You must not use it in any way that could damage, disable, or impair the site or interfere with others’ use. You must not attempt to gain unauthorised access to any systems or data.",
      ],
    },
    {
      heading: "Intellectual property",
      content: [
        "Content on this site (text, graphics, logos, software) is owned by Onde Group or its licensors and is protected by intellectual property laws. You may not copy, modify, or distribute it without our prior written consent.",
      ],
    },
    {
      heading: "Disclaimer",
      content: [
        "The information on this website is provided for general purposes only. We do not guarantee that it is complete, accurate, or up to date. Professional advice should be sought where appropriate.",
      ],
    },
    {
      heading: "Limitation of liability",
      content: [
        "To the fullest extent permitted by law, Onde Group shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or any content on it.",
      ],
    },
    {
      heading: "Changes and governing law",
      content: [
        "We may change these terms at any time. Continued use of the site after changes constitutes acceptance. These terms are governed by the laws of Mozambique, unless otherwise stated.",
      ],
    },
  ] as LegalSection[],
} as const;

/** Cookie Policy — Onde Group */
export const LEGAL_COOKIES = {
  title: "Cookie Policy",
  subtitle: "How we use cookies and similar technologies on this website.",
  lastUpdated: "January 2025",
  sections: [
    {
      heading: "What are cookies",
      content: [
        "Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences, improve performance, and understand how the site is used.",
      ],
    },
    {
      heading: "Cookies we use",
      content: [
        "We may use strictly necessary cookies (required for the site to function), performance and analytics cookies (to understand usage and improve the site), and functional cookies (to remember choices you make).",
      ],
    },
    {
      heading: "Third-party cookies",
      content: [
        "Some cookies may be set by third-party services we use (e.g. maps, analytics). These are subject to the respective providers’ privacy and cookie policies.",
      ],
    },
    {
      heading: "Managing cookies",
      content: [
        "You can control or delete cookies via your browser settings. Disabling certain cookies may affect how the website works. For more information, see your browser’s help or the relevant third-party policies.",
      ],
    },
    {
      heading: "Updates",
      content: [
        "We may update this cookie policy from time to time. The “Last updated” date will be revised. We recommend checking this page periodically.",
      ],
    },
  ] as LegalSection[],
} as const;


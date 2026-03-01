// =====================================================
// AD VALUE - TIPOS TYPESCRIPT
// =====================================================

/**
 * Dados de um serviço
 */
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

/**
 * Dados de um testemunho/depoimento
 */
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
}

/**
 * Dados de um cliente
 */
export interface Client {
  id: string;
  name: string;
  logo?: string;
}

/**
 * Item de navegação
 */
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  /** Key for mega-menu content: 'about' | 'solutions' */
  dropdown?: "about" | "solutions";
}

/**
 * Dados do formulário de contacto
 */
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * Dados do formulário de agendamento
 */
export interface BookingFormData extends ContactFormData {
  organization: string;
}

/**
 * Informações de contacto da empresa
 */
export interface ContactInfo {
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  hours: string;
}

/**
 * Redes sociais
 */
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

/**
 * Valor/princípio da empresa
 */
export interface CompanyValue {
  id: string;
  title: string;
  description?: string;
}

/**
 * Etapa do processo de trabalho
 */
export interface WorkProcess {
  id: string;
  step: number;
  title: string;
  description?: string;
}

/**
 * Serviço detalhado com sub-serviços
 */
export interface ServiceDetailed {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  includes?: string[];
}


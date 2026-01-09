import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  COMPANY,
  NAV_ITEMS,
  CONTACT_INFO,
  FOOTER_CONTENT,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-advalue-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-block font-heading font-bold text-2xl mb-4"
            >
              <span className="text-gold-400">Ad</span>
              <span className="text-white">Value</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-gold-400">
              Navegação
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-gold-400">
              Serviços
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/servicos#comunicacao-institucional"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                Comunicação Institucional
              </Link>
              <Link
                href="/servicos#marketing-institucional"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                Marketing Institucional
              </Link>
              <Link
                href="/servicos#assessoria-imprensa"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                Assessoria de Imprensa
              </Link>
              <Link
                href="/servicos#producao-conteudos"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                Produção de Conteúdos
              </Link>
            </nav>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4 text-gold-400">
              Contactos
            </h3>
            <div className="flex flex-col gap-3">
              <ContactItem icon={MapPin}>
                {CONTACT_INFO.address}
                <br />
                {CONTACT_INFO.city}, {CONTACT_INFO.country}
              </ContactItem>
              <ContactItem icon={Phone}>{CONTACT_INFO.phone}</ContactItem>
              <ContactItem icon={Mail}>{CONTACT_INFO.email}</ContactItem>
              <ContactItem icon={Clock}>{CONTACT_INFO.hours}</ContactItem>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50 text-center md:text-left">
              {FOOTER_CONTENT.copyright}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacidade"
                className="text-xs text-white/50 hover:text-white/70 transition-colors"
              >
                {FOOTER_CONTENT.links.privacy}
              </Link>
              <Link
                href="/termos"
                className="text-xs text-white/50 hover:text-white/70 transition-colors"
              >
                {FOOTER_CONTENT.links.terms}
              </Link>
              <Link
                href="/cookies"
                className="text-xs text-white/50 hover:text-white/70 transition-colors"
              >
                {FOOTER_CONTENT.links.cookies}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface ContactItemProps {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}

function ContactItem({ icon: Icon, children }: ContactItemProps) {
  return (
    <div className="flex items-start gap-3 text-sm text-white/70">
      <Icon className="w-4 h-4 mt-0.5 text-gold-400 shrink-0" />
      <span>{children}</span>
    </div>
  );
}


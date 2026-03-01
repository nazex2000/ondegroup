import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import {
  NAV_ITEMS,
  CONTACT_INFO,
  FOOTER_CONTENT,
  SERVICES,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#0D1117] text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-baseline font-bold text-2xl mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              <span className="text-white">Onde</span>
              <span className="text-indigo-400"> Group</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-semibold text-sm uppercase tracking-wider text-indigo-400 mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {FOOTER_CONTENT.navTitle}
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

          {/* Solutions */}
          <div>
            <h3
              className="font-semibold text-sm uppercase tracking-wider text-indigo-400 mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {FOOTER_CONTENT.servicesTitle}
            </h3>
            <nav className="flex flex-col gap-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={service.href}
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-semibold text-sm uppercase tracking-wider text-indigo-400 mb-4"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {FOOTER_CONTENT.contactTitle}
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

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50 text-center md:text-left">
              {FOOTER_CONTENT.copyright}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-white/50 hover:text-white/70 transition-colors"
              >
                {FOOTER_CONTENT.links.privacy}
              </Link>
              <Link
                href="/terms"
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
      <Icon className="w-4 h-4 mt-0.5 text-indigo-400 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

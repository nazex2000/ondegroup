"use client";

import Link from "next/link";
import {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
  ArrowRight,
} from "lucide-react";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { SERVICES, SERVICES_SECTION } from "@/lib/constants";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
};

export function ServicesSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {SERVICES_SECTION.eyebrow}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {SERVICES_SECTION.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={120}>
            <p className="text-lg text-gray-600 leading-relaxed">
              {SERVICES_SECTION.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Grid 3x2 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <ScrollAnimate variant="fade-up" delay={400}>
          <div className="mt-14 text-center">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors group"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {SERVICES_SECTION.cta}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Layers;

  return (
    <ScrollAnimate variant="fade-up" delay={index * 80}>
      <Link href={service.href} className="block group">
        <div className="h-full rounded-2xl border border-gray-200/80 bg-white p-6 lg:p-8 transition-all duration-300 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-5 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
            <Icon className="w-6 h-6" />
          </div>
          <h3
            className="text-xl font-bold text-gray-900 mb-3 tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {service.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            {service.description}
          </p>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
            Learn more
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </ScrollAnimate>
  );
}

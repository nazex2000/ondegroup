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
import { ALL_SERVICES } from "@/lib/constants";
import { ScrollAnimate } from "@/components/ui/scroll-animate";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
};

export function ServicesCardsSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-14 md:mb-18">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              What we offer
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Our solutions
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={120}>
            <p className="text-gray-600 leading-relaxed">
              End-to-end delivery from discovery to production—pick what you need.
            </p>
          </ScrollAnimate>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] ?? Layers;
            return (
              <ScrollAnimate
                key={service.id}
                variant="fade-up"
                delay={index * 80}
              >
                <Link
                  href={`#${service.id}`}
                  className="group block h-full rounded-2xl border border-gray-200/80 bg-white p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 relative overflow-hidden"
                >
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 text-indigo-600 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <h3
                    className="text-lg font-bold text-gray-900 mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  <span className="inline-flex items-center text-sm font-medium text-indigo-600 group-hover:text-indigo-700">
                    View details
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </ScrollAnimate>
            );
          })}
        </div>
      </div>
    </section>
  );
}

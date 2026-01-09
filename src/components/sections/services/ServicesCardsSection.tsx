"use client";

import Link from "next/link";
import {
  Building2,
  TrendingUp,
  FileText,
  Newspaper,
  Shield,
  Globe,
  ArrowRight,
} from "lucide-react";
import { ALL_SERVICES } from "@/lib/constants";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  TrendingUp,
  Newspaper,
  FileText,
  Shield,
  Globe,
};

export function ServicesCardsSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <ScrollAnimate variant="fade-up">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Os nossos serviços
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Soluções integradas para todos os desafios de comunicação institucional
            </p>
          </div>
        </ScrollAnimate>

        {/* Services Grid - 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Building2;
            
            return (
              <ScrollAnimate
                key={service.id}
                variant="fade-up"
                delay={index * 100}
              >
                <Link
                  href={`#${service.id}`}
                  className={cn(
                    "group block h-full bg-white rounded-xl p-6",
                    "border border-gray-100 hover:border-gold-200",
                    "shadow-sm hover:shadow-lg",
                    "transition-all duration-300",
                    "relative overflow-hidden"
                  )}
                >
                  {/* Bottom border accent on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-400 to-gold-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-lg bg-advalue-50 flex items-center justify-center group-hover:bg-gold-50 transition-colors">
                      <IconComponent className="h-6 w-6 text-advalue-600 group-hover:text-gold-600 transition-colors" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-heading font-bold text-foreground mb-2 group-hover:text-advalue-700 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.shortDescription}
                  </p>

                  {/* Link */}
                  <div className="flex items-center text-sm font-medium text-gold-600 group-hover:text-gold-700">
                    <span>Ver detalhes</span>
                    <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </ScrollAnimate>
            );
          })}
        </div>
      </div>
    </section>
  );
}

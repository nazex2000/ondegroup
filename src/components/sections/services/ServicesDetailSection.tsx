"use client";

import Image, { StaticImageData } from "next/image";
import {
  Building2,
  TrendingUp,
  FileText,
  Newspaper,
  Shield,
  Globe,
  Check,
} from "lucide-react";
import { ALL_SERVICES } from "@/lib/constants";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { cn } from "@/lib/utils";

// Import images
import serviceComunicacao from "@/assets/images/service-comunicacao.avif";
import serviceMarketingSocial from "@/assets/images/service-marketing-social.webp";
import serviceGestaoCrise from "@/assets/images/service-gestao-crise.jpg";
import serviceAudiovisuais from "@/assets/images/service-audiovisuais.jpg";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  TrendingUp,
  Newspaper,
  FileText,
  Shield,
  Globe,
};

// Map service IDs to their images (only some services have images)
const serviceImages: Record<string, StaticImageData> = {
  "comunicacao-institucional": serviceComunicacao,
  "marketing-institucional": serviceMarketingSocial,
  "gestao-crise": serviceGestaoCrise,
  "marketing-digital": serviceAudiovisuais,
};

export function ServicesDetailSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <ScrollAnimate variant="fade-up">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
              Conheça cada serviço em detalhe
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-gold-400 to-gold-500 mx-auto rounded-full" />
          </div>
        </ScrollAnimate>

        {/* Services List */}
        <div className="space-y-16 md:space-y-24">
          {ALL_SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Building2;
            const isEven = index % 2 === 0;
            const serviceImage = serviceImages[service.id];

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-32"
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                  {/* Content */}
                  <div
                    className={cn(
                      "lg:col-span-3",
                      !isEven && "lg:order-2"
                    )}
                  >
                    <ScrollAnimate variant={isEven ? "fade-right" : "fade-left"}>
                      {/* Service number */}
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-5xl md:text-6xl font-heading font-bold text-gray-100">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center">
                          <IconComponent className="h-5 w-5 text-gold-600" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.fullDescription}
                      </p>

                      {/* Includes list */}
                      {service.includes && service.includes.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">
                            Inclui
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.includes.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <Check className="h-4 w-4 text-gold-500 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </ScrollAnimate>
                  </div>

                  {/* Image */}
                  {serviceImage && (
                    <div
                      className={cn(
                        "lg:col-span-2 hidden lg:block",
                        !isEven && "lg:order-1"
                      )}
                    >
                      <ScrollAnimate variant={isEven ? "fade-left" : "fade-right"}>
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                          <Image
                            src={serviceImage}
                            alt={service.title}
                            fill
                            className="object-cover"
                          />
                          {/* Subtle overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-advalue-900/20 to-transparent" />
                        </div>
                      </ScrollAnimate>
                    </div>
                  )}
                </div>

                {/* Separator */}
                {index < ALL_SERVICES.length - 1 && (
                  <div className="mt-16 md:mt-20 border-b border-gray-100" />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

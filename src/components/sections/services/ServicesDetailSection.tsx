"use client";

import Image, { StaticImageData } from "next/image";
import {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
  Check,
} from "lucide-react";
import { ALL_SERVICES } from "@/lib/constants";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import service1 from "@/assets/images/service1.png";
import service2 from "@/assets/images/service2.jpg";
import service3 from "@/assets/images/service3.jpg";
import service4 from "@/assets/images/service4.jpg";
import service5 from "@/assets/images/service5.png";
import service6 from "@/assets/images/service6.png";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
};

const serviceImages: Record<string, StaticImageData> = {
  "enterprise-platforms": service1,
  "custom-software": service2,
  "cloud-infrastructure": service3,
  "api-integrations": service4,
  "security-compliance": service5,
  "performance-optimization": service6,
};

export function ServicesDetailSection() {
  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <ScrollAnimate variant="fade-up">
          <div className="max-w-3xl mb-16 md:mb-20">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Deep dive
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Service details
            </h2>
          </div>
        </ScrollAnimate>

        <div className="space-y-20 md:space-y-28">
          {ALL_SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.icon] ?? Layers;
            const isEven = index % 2 === 0;
            const serviceImage = serviceImages[service.id];
            const hasImage = Boolean(serviceImage);

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-32"
              >
                <div
                  className={
                    hasImage
                      ? "grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center"
                      : ""
                  }
                >
                  {/* Content */}
                  <div
                    className={
                      hasImage
                        ? `lg:col-span-3 ${!isEven ? "lg:order-2" : ""}`
                        : "max-w-3xl"
                    }
                  >
                    <ScrollAnimate variant={isEven ? "fade-right" : "fade-left"}>
                      <div className="flex items-center gap-4 mb-4">
                        <span
                          className="text-5xl md:text-6xl font-bold text-gray-200 select-none"
                          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                          <IconComponent className="h-5 w-5" />
                        </div>
                      </div>

                      <h3
                        className="text-xl md:text-2xl font-bold text-gray-900 mb-4"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {service.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed mb-6">
                        {service.fullDescription}
                      </p>

                      {service.includes && service.includes.length > 0 && (
                        <div>
                          <h4
                            className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500 mb-3"
                            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                          >
                            Includes
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.includes.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-center gap-2 text-sm text-gray-600"
                              >
                                <Check className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </ScrollAnimate>
                  </div>

                  {/* Image — 4:3 aspect, dimensioned for sidebar */}
                  {hasImage && (
                    <div
                      className={`lg:col-span-2 ${!isEven ? "lg:order-1" : ""} w-full max-w-md mx-auto lg:mx-0`}
                    >
                      <ScrollAnimate variant={isEven ? "fade-left" : "fade-right"}>
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
                          <Image
                            src={serviceImage}
                            alt={service.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover object-center"
                          />
                        </div>
                      </ScrollAnimate>
                    </div>
                  )}
                </div>

                {index < ALL_SERVICES.length - 1 && (
                  <div className="mt-20 md:mt-28 border-b border-gray-200" />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

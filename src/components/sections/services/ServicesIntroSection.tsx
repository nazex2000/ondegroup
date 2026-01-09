"use client";

import { SERVICES_INTRO } from "@/lib/constants";
import { ScrollAnimate } from "@/components/ui/scroll-animate";

export function ServicesIntroSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollAnimate variant="fade-up">
            <div className="space-y-6 text-center">
              {SERVICES_INTRO.text.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg md:text-xl text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}


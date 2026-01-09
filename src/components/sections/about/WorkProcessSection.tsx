"use client";

import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { HOW_WE_WORK, WORK_PROCESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function WorkProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              Metodologia
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-4">
              {HOW_WE_WORK.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg text-muted-foreground">
              {HOW_WE_WORK.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Timeline - Desktop */}
        <div className="hidden lg:block relative">
          {/* Connecting Line */}
          <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

          <div className="grid grid-cols-5 gap-4">
            {WORK_PROCESS.map((step, index) => (
              <ScrollAnimate key={step.id} variant="fade-up" delay={index * 100}>
                <div className="relative flex flex-col items-center text-center">
                  {/* Step Number */}
                  <div className="relative z-10 w-32 h-32 rounded-full bg-white border-4 border-gold-400 flex items-center justify-center shadow-lg mb-6">
                    <span className="text-4xl font-heading font-bold text-advalue-800">
                      {String(step.step).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-heading font-bold text-advalue-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>

        {/* Timeline - Mobile/Tablet */}
        <div className="lg:hidden relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400 via-gold-400 to-transparent" />

          <div className="space-y-12">
            {WORK_PROCESS.map((step, index) => (
              <ScrollAnimate key={step.id} variant="fade-right" delay={index * 100}>
                <div className="relative flex gap-6 items-start">
                  {/* Step Number */}
                  <div className="relative z-10 w-16 h-16 rounded-full bg-white border-4 border-gold-400 flex items-center justify-center shadow-lg shrink-0">
                    <span className="text-xl font-heading font-bold text-advalue-800">
                      {String(step.step).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="pt-3">
                    <h3 className="text-xl font-heading font-bold text-advalue-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


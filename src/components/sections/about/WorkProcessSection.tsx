"use client";

import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { HOW_WE_WORK, WORK_PROCESS } from "@/lib/constants";

export function WorkProcessSection() {
  return (
    <section id="how-we-work" className="py-24 md:py-32 bg-white overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {HOW_WE_WORK.eyebrow}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {HOW_WE_WORK.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={120}>
            <p className="text-lg text-gray-600 leading-relaxed">
              {HOW_WE_WORK.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          <div
            className="absolute top-14 left-0 right-0 h-px"
            style={{
              background: "linear-gradient(to right, transparent, rgba(99,102,241,0.3) 10%, rgba(99,102,241,0.3) 90%, transparent)",
            }}
          />

          <div className="grid grid-cols-5 gap-6">
            {WORK_PROCESS.map((step, index) => (
              <ScrollAnimate key={step.id} variant="fade-up" delay={index * 80}>
                <div className="relative flex flex-col items-center text-center">
                  <div
                    className="relative z-10 w-28 h-28 rounded-full flex items-center justify-center mb-5 text-white font-bold text-2xl shadow-lg shadow-indigo-500/20"
                    style={{
                      fontFamily: "var(--font-space-grotesk), sans-serif",
                      background: "linear-gradient(135deg, rgb(99, 102, 241), rgb(129, 140, 248))",
                    }}
                  >
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <h3
                    className="text-base font-bold text-gray-900 mb-2"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative">
          <div
            className="absolute left-[31px] top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom, rgba(99,102,241,0.4), rgba(99,102,241,0.2) 80%, transparent)",
            }}
          />

          <div className="space-y-10">
            {WORK_PROCESS.map((step, index) => (
              <ScrollAnimate key={step.id} variant="fade-right" delay={index * 60}>
                <div className="relative flex gap-5 items-start">
                  <div
                    className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-md shadow-indigo-500/15"
                    style={{
                      fontFamily: "var(--font-space-grotesk), sans-serif",
                      background: "linear-gradient(135deg, rgb(99, 102, 241), rgb(129, 140, 248))",
                    }}
                  >
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <div className="pt-1">
                    <h3
                      className="text-lg font-bold text-gray-900 mb-2"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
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

"use client";

import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { WHO_WE_ARE } from "@/lib/constants";

export function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="py-24 md:py-32 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <ScrollAnimate variant="fade-up">
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {WHO_WE_ARE.title}
              </span>
            </ScrollAnimate>

            <ScrollAnimate variant="fade-up" delay={80}>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-8 tracking-tight"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {WHO_WE_ARE.headline}
              </h2>
            </ScrollAnimate>

            <div className="space-y-6">
              {WHO_WE_ARE.paragraphs.map((paragraph, index) => (
                <ScrollAnimate key={index} variant="fade-up" delay={120 + index * 80}>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {paragraph}
                  </p>
                </ScrollAnimate>
              ))}
            </div>

            {/* Stats as bolas */}
            <ScrollAnimate variant="fade-up" delay={320}>
              <div className="mt-12 flex flex-wrap gap-6">
                {WHO_WE_ARE.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center gap-3"
                  >
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/25 transition-transform hover:scale-105"
                      style={{
                        fontFamily: "var(--font-space-grotesk), sans-serif",
                        background:
                          "linear-gradient(135deg, rgb(99, 102, 241), rgb(129, 140, 248))",
                      }}
                    >
                      {stat.value}
                    </div>
                    <span className="text-sm font-medium text-gray-600">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollAnimate>
          </div>

          {/* Orbs animados */}
          <ScrollAnimate variant="fade-left" delay={200}>
            <div className="relative aspect-square max-w-lg mx-auto lg:max-w-none select-none pointer-events-none">
              {/* Orb grande central — float + pulse + glow */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full who-orb-float-1 who-orb-pulse who-orb-glow"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, rgba(167,139,250,0.5), rgba(99,102,241,0.8) 40%, rgba(79,70,229,0.6))",
                  boxShadow:
                    "0 0 60px rgba(99,102,241,0.25), inset 0 0 40px rgba(255,255,255,0.05)",
                }}
              />
              {/* Orb média superior direita */}
              <div
                className="absolute top-[15%] right-[10%] w-[45%] h-[45%] rounded-full who-orb-float-2 opacity-80"
                style={{
                  background:
                    "radial-gradient(circle at 40% 40%, rgba(129,140,248,0.6), rgba(99,102,241,0.4))",
                  boxShadow: "0 0 40px rgba(99,102,241,0.2)",
                }}
              />
              {/* Orb média inferior esquerda */}
              <div
                className="absolute bottom-[10%] left-[5%] w-[40%] h-[40%] rounded-full who-orb-float-3 opacity-75"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.5), rgba(79,70,229,0.35))",
                  boxShadow: "0 0 35px rgba(79,70,229,0.2)",
                }}
              />
              {/* Bolas pequenas — pulse */}
              <div
                className="absolute top-[25%] left-[20%] w-[18%] h-[18%] rounded-full bg-indigo-400/70 who-orb-small-pulse"
                style={{ boxShadow: "0 0 25px rgba(99,102,241,0.3)" }}
              />
              <div
                className="absolute bottom-[25%] right-[25%] w-[14%] h-[14%] rounded-full bg-violet-400/60 who-orb-small-pulse-2"
                style={{ boxShadow: "0 0 20px rgba(139,92,246,0.25)" }}
              />
              <div
                className="absolute top-[55%] right-[15%] w-[12%] h-[12%] rounded-full bg-indigo-300/50 who-orb-small-pulse-3"
                style={{ boxShadow: "0 0 15px rgba(99,102,241,0.2)" }}
              />
              {/* Anel sutil — rotação lenta */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] rounded-full border border-indigo-400/20 who-orb-ring"
                aria-hidden
              />
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

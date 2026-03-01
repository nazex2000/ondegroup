"use client";

import { Target, Eye, Zap, Check } from "lucide-react";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { MISSION_VISION_VALUES } from "@/lib/constants";

export function MissionVisionValuesSection() {
  const { mission, vision, values } = MISSION_VISION_VALUES;

  return (
    <section id="mission-vision" className="py-24 md:py-32 bg-[#0D1117] text-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {MISSION_VISION_VALUES.eyebrow}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Mission, vision & values
            </h2>
          </ScrollAnimate>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <ScrollAnimate variant="fade-up" delay={100}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:p-8 h-full hover:border-indigo-500/30 hover:bg-white/[0.06] transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-5 text-indigo-400">
                <Target className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {mission.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {mission.text}
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate variant="fade-up" delay={200}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:p-8 h-full hover:border-indigo-500/30 hover:bg-white/[0.06] transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-5 text-indigo-400">
                <Eye className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {vision.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {vision.text}
              </p>
            </div>
          </ScrollAnimate>

          <ScrollAnimate variant="fade-up" delay={300}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:p-8 h-full hover:border-indigo-500/30 hover:bg-white/[0.06] transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-5 text-indigo-400">
                <Zap className="w-6 h-6" />
              </div>
              <h3
                className="text-lg font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {values.title}
              </h3>
              <ul className="space-y-2.5">
                {values.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

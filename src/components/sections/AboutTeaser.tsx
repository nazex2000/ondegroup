"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { ABOUT_TEASER } from "@/lib/constants";

export function AboutTeaser() {
  return (
    <section className="py-24 md:py-32 bg-[#0D1117] text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: big number + headline + copy */}
          <div className="lg:col-span-7 space-y-8">
            <ScrollAnimate variant="fade-up">
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {ABOUT_TEASER.eyebrow}
              </span>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={80}>
              <div className="flex items-baseline gap-6">
                <span
                  className="text-[clamp(4rem,12vw,8rem)] font-bold leading-[0.85] text-white/10 select-none"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {ABOUT_TEASER.stat.value}
                </span>
                <span
                  className="text-sm font-medium uppercase tracking-widest text-indigo-400/80"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {ABOUT_TEASER.stat.label}
                </span>
              </div>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={120}>
              <h2
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight text-white"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {ABOUT_TEASER.headline}
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={160}>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
                {ABOUT_TEASER.subline}
              </p>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={200}>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-indigo-400/60 text-indigo-300 hover:bg-indigo-500/15 hover:border-indigo-400 hover:text-white bg-transparent group"
              >
                <Link href="/sobre">
                  {ABOUT_TEASER.cta}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </ScrollAnimate>
          </div>

          {/* Right: visual block — grid / code vibe */}
          <ScrollAnimate variant="fade-left" delay={200} className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
              {/* Gradient orbs */}
              <div
                className="absolute top-1/4 right-0 w-3/4 h-1/2 rounded-full blur-[100px] opacity-40"
                style={{ background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)" }}
              />
              <div
                className="absolute bottom-0 left-1/4 w-1/2 h-1/3 rounded-full blur-[80px] opacity-30"
                style={{ background: "radial-gradient(circle, rgba(129,140,248,0.35) 0%, transparent 70%)" }}
              />
              {/* Grid */}
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)
                  `,
                  backgroundSize: "32px 32px",
                }}
              />
              {/* Fake code lines — decorative */}
              <div
                className="absolute inset-4 md:inset-6 flex flex-col gap-3 font-mono text-left text-xs sm:text-sm text-white/25"
                style={{ fontFamily: "ui-monospace, monospace" }}
              >
                <span><span className="text-indigo-400/60">const</span> system = {"\"scalable\""};</span>
                <span><span className="text-indigo-400/60">let</span> growth = <span className="text-emerald-400/50">true</span>;</span>
                <span><span className="text-indigo-400/60">return</span> build();</span>
              </div>
              {/* Corner label */}
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
                  Engineering
                </span>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

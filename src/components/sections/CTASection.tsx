"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { CTA_CONTENT } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0D1117]">
      {/* Base gradient */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 120%, rgba(99,102,241,0.25) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 0%, rgba(79,70,229,0.2) 0%, transparent 50%)",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vmax] h-[60vmax] rounded-full blur-[120px] opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 60%)" }}
      />
      <div
        className="absolute top-0 right-0 w-[40vmax] h-[40vmax] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(129,140,248,0.5) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[35vmax] h-[35vmax] rounded-full blur-[90px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full blur-[80px] opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(167,139,250,0.4) 0%, transparent 70%)" }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Top/bottom edge glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollAnimate variant="fade-up">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {CTA_CONTENT.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              {CTA_CONTENT.text}
            </p>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 group border-0"
            >
              <Link href={CTA_CONTENT.href}>
                {CTA_CONTENT.button}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

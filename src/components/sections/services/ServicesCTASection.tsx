"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { SERVICES_CTA } from "@/lib/constants";

export function ServicesCTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-[#0D1117]">
      {/* Gradient orbs */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vmax] h-[50vmax] rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 60%)" }}
      />
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[80px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(129,140,248,0.5) 0%, transparent 70%)" }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollAnimate variant="fade-up">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {SERVICES_CTA.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              {SERVICES_CTA.text}
            </p>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 border-0 group"
            >
              <Link href={SERVICES_CTA.href}>
                {SERVICES_CTA.button}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

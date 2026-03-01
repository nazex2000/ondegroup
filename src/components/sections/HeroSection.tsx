"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_CONTENT } from "@/lib/constants";
import { ParticleNetwork } from "./hero/ParticleNetwork";
import { HeroMetrics } from "./hero/HeroMetrics";

const ROTATE_WORD_INTERVAL_MS = 2200;

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % HERO_CONTENT.rotatingWords.length);
    }, ROTATE_WORD_INTERVAL_MS);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const currentWord = HERO_CONTENT.rotatingWords[
    prefersReducedMotion ? 0 : wordIndex
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-onde-bg"
      style={{ background: "var(--color-onde-bg, #0D1117)" }}
    >
      <div className="absolute inset-0 z-0">
        {/* Névoa animada (vinho / roxo) atrás das partículas — animação em classes CSS */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
          <div
            className="hero-fog-anim-1 absolute w-[70vmax] h-[70vmax] rounded-full blur-[80px]"
            style={{
              left: "5%",
              top: "10%",
              background: "radial-gradient(circle at 50% 50%, rgba(126, 34, 206, 0.38) 0%, rgba(88, 28, 135, 0.16) 45%, transparent 75%)",
            }}
          />
          <div
            className="hero-fog-anim-2 absolute w-[65vmax] h-[65vmax] rounded-full blur-[70px]"
            style={{
              right: "-5%",
              bottom: "5%",
              background: "radial-gradient(circle at 50% 50%, rgba(67, 56, 202, 0.35) 0%, rgba(49, 46, 129, 0.14) 50%, transparent 75%)",
            }}
          />
          <div
            className="hero-fog-anim-3 absolute w-[55vmax] h-[55vmax] rounded-full blur-[60px]"
            style={{
              left: "35%",
              bottom: "20%",
              background: "radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.32) 0%, rgba(79, 10, 79, 0.12) 50%, transparent 72%)",
            }}
          />
          <div
            className="hero-fog-anim-4 absolute w-[50vmax] h-[50vmax] rounded-full blur-[55px]"
            style={{
              right: "20%",
              top: "5%",
              background: "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.28) 0%, rgba(30, 27, 75, 0.1) 48%, transparent 75%)",
            }}
          />
        </div>
        <ParticleNetwork />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(13, 17, 23, 0.4) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 flex flex-col items-center flex-1">
        <div className="max-w-3xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/5 backdrop-blur-sm rounded-full border border-white/10"
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "var(--color-onde-accent, #6366f1)" }}
            />
            <span className="text-sm font-medium text-white/80">
              Onde Group — Intelligent Software Ecosystems
            </span>
          </motion.div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {HERO_CONTENT.headlinePrefix}{" "}
            </motion.span>
            <span className="inline-block align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWord}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, var(--color-onde-accent-light, #818cf8), var(--color-onde-accent, #6366f1))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                  }}
                >
                  {currentWord}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {HERO_CONTENT.headlineSuffix}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-lg md:text-xl text-white/85 font-medium mb-4"
          >
            {HERO_CONTENT.subheadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-10"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden rounded-lg border-0 px-6 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] focus-visible:ring-2 focus-visible:ring-[var(--color-onde-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-onde-accent-light, #818cf8), var(--color-onde-accent, #6366f1))",
                backgroundSize: "200% 200%",
              }}
            >
              <Link href="/servicos" className="flex items-center gap-2">
                {HERO_CONTENT.ctaPrimary}
                <motion.span
                  className="inline-flex"
                  initial={false}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 text-white/90 bg-white/5 hover:bg-white/10 hover:border-white/50 hover:text-white backdrop-blur-sm"
            >
              <Link href="/sobre">{HERO_CONTENT.ctaSecondary}</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-16 md:mt-24 w-full"
        >
          <HeroMetrics />
        </motion.div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        aria-hidden
      >
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-white/50" />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { HERO_METRICS } from "@/lib/constants";

const DURATION_MS = 1800;

function useCountUp(
  value: number,
  suffix: string | undefined,
  isInView: boolean,
  prefersReducedMotion: boolean
) {
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    startRef.current = performance.now();

    const tick = (now: number) => {
      const start = startRef.current ?? now;
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION_MS, 1);
      const eased = 1 - (1 - t) ** 2;
      setDisplay(value * eased);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, isInView, prefersReducedMotion]);

  const formatted =
    value % 1 !== 0
      ? display.toFixed(1)
      : Math.round(display).toString();
  return `${formatted}${suffix ?? ""}`;
}

function MetricItem({
  label,
  value,
  suffix,
  isInView,
  prefersReducedMotion,
}: {
  label: string;
  value: number;
  suffix?: string;
  isInView: boolean;
  prefersReducedMotion: boolean;
}) {
  const text = useCountUp(value, suffix, isInView, prefersReducedMotion);
  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-bold font-[var(--font-space-grotesk)] text-white tabular-nums">
        {text}
      </div>
      <div className="text-sm text-white/60 mt-1">{label}</div>
    </div>
  );
}

export function HeroMetrics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-3 gap-8 md:gap-12 max-w-2xl mx-auto px-4"
    >
      {HERO_METRICS.map((m) => (
        <MetricItem
          key={m.label}
          label={m.label}
          value={m.value}
          suffix={"suffix" in m ? m.suffix : undefined}
          isInView={isInView}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}

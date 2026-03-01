import Link from "next/link";
import { ABOUT_HERO } from "@/lib/constants";

export function AboutHeroSection() {
  return (
    <section className="relative min-h-[50vh] lg:min-h-[60vh] flex items-center overflow-hidden bg-[#0D1117]">
      {/* Gradient orbs */}
      <div
        className="absolute top-0 right-0 w-[50vmax] h-[50vmax] rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 60%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[40vmax] h-[40vmax] rounded-full blur-[100px] opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(129,140,248,0.4) 0%, transparent 70%)" }}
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

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link href="/" className="hover:text-white/80 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-indigo-400">About</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {ABOUT_HERO.title}
          </h1>

          <p className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-2xl">
            {ABOUT_HERO.subtitle}
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="w-12 h-0.5 bg-indigo-500 rounded-full" />
            <div className="w-2 h-2 bg-indigo-400 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

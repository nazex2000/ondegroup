import Link from "next/link";
import { SERVICES_HERO } from "@/lib/constants";

export function ServicesHeroSection() {
  return (
    <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-advalue-900 via-advalue-800 to-advalue-900" />

      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-advalue-500/10 rounded-full blur-3xl" />

      {/* Decorative line */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 md:w-32 h-px bg-gradient-to-r from-gold-500 to-transparent" />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">
              Início
            </Link>
            <span>/</span>
            <span className="text-gold-400">Serviços</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
            {SERVICES_HERO.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-2xl">
            {SERVICES_HERO.subtitle}
          </p>

          {/* Decorative element */}
          <div className="mt-10 flex items-center gap-4">
            <div className="w-12 h-1 bg-gold-500 rounded-full" />
            <div className="w-3 h-3 bg-gold-500 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

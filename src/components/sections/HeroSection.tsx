import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_CONTENT } from "@/lib/constants";
import heroImage from "@/assets/images/hero.avif";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden -mt-[120px]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Ad Value - Comunicação Estratégica"
          fill
          priority
          placeholder="blur"
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay gradiente para legibilidade do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-advalue-900/95 via-advalue-900/80 to-advalue-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-advalue-900/60 via-transparent to-advalue-900/30" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gold-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-advalue-400/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-32 md:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 mt-8 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 animate-fade-in">
            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white/90">
              Comunicação Estratégica em Moçambique
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6 animate-fade-in-up">
            <span className="text-white">{HERO_CONTENT.title.split(" ")[0]} </span>
            <span className="text-white">{HERO_CONTENT.title.split(" ")[1]} </span>
            <span className="text-white">{HERO_CONTENT.title.split(" ")[2]} </span>
            <span className="text-gold-400">{HERO_CONTENT.title.split(" ")[3]}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 font-medium mb-4 animate-fade-in-up animation-delay-100">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-white/70 max-w-2xl mb-10 animate-fade-in-up animation-delay-200">
            {HERO_CONTENT.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-4 animate-fade-in-up animation-delay-300">
            <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-white group">
              <Link href="/agendar">
                {HERO_CONTENT.ctaPrimary}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-gold-400 text-gold-400 hover:bg-gold-400/10 hover:border-gold-300 hover:text-gold-300"
            >
              <Link href="/sobre">{HERO_CONTENT.ctaSecondary}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-white/60" />
      </div>
    </section>
  );
}

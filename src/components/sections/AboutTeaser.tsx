import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { ABOUT_TEASER } from "@/lib/constants";

export function AboutTeaser() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <ScrollAnimate variant="fade-up">
              <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
                {ABOUT_TEASER.title}
              </span>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-6 leading-tight">
                O sucesso dos nossos clientes é o{" "}
                <span className="gradient-gold">maior valor</span> do nosso trabalho
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={200}>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {ABOUT_TEASER.text}
              </p>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={300}>
              <Button asChild variant="outline" className="group">
                <Link href="/sobre">
                  {ABOUT_TEASER.cta}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </ScrollAnimate>
          </div>

          {/* Video Placeholder */}
          <ScrollAnimate variant="fade-left" delay={200} className="order-1 lg:order-2">
            <div className="relative aspect-video bg-gradient-to-br from-advalue-100 to-advalue-200 rounded-2xl overflow-hidden shadow-xl">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-advalue-800/5" />
              
              {/* Pattern Overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, #1a5f9e 1px, transparent 0)`,
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  className="group flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                  aria-label="Reproduzir vídeo institucional"
                >
                  <Play className="w-8 h-8 text-advalue-600 ml-1 group-hover:text-gold-500 transition-colors" />
                </button>
              </div>

              {/* Video Label */}
              <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg">
                <span className="text-sm font-medium text-advalue-700">
                  Vídeo institucional
                </span>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

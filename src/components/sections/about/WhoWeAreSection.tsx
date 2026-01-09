import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { WHO_WE_ARE } from "@/lib/constants";
import teamWorkImage from "@/assets/images/team-work.avif";

export function WhoWeAreSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <ScrollAnimate variant="fade-right">
              <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
                {WHO_WE_ARE.title}
              </span>
            </ScrollAnimate>

            <ScrollAnimate variant="fade-right" delay={100}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-advalue-800 mb-8">
                Uma equipa comprometida com a{" "}
                <span className="text-gold-600">excelência</span>
              </h2>
            </ScrollAnimate>

            <div className="space-y-6">
              {WHO_WE_ARE.paragraphs.map((paragraph, index) => (
                <ScrollAnimate key={index} variant="fade-right" delay={200 + index * 100}>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                </ScrollAnimate>
              ))}
            </div>

            {/* Stats or highlights */}
            <ScrollAnimate variant="fade-right" delay={400}>
              <div className="mt-10 pt-10 border-t border-border">
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-3xl font-heading font-bold text-advalue-800">10+</p>
                    <p className="text-sm text-muted-foreground mt-1">Anos de experiência</p>
                  </div>
                  <div>
                    <p className="text-3xl font-heading font-bold text-advalue-800">50+</p>
                    <p className="text-sm text-muted-foreground mt-1">Projectos realizados</p>
                  </div>
                  <div>
                    <p className="text-3xl font-heading font-bold text-advalue-800">100%</p>
                    <p className="text-sm text-muted-foreground mt-1">Compromisso</p>
                  </div>
                </div>
              </div>
            </ScrollAnimate>
          </div>

          {/* Team Image */}
          <ScrollAnimate variant="fade-left" delay={200}>
            <div className="relative">
              {/* Main image */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative shadow-xl">
                <Image
                  src={teamWorkImage}
                  alt="Equipa Ad Value em contexto de trabalho"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gold-500/20 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-advalue-200 rounded-2xl -z-10" />
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}


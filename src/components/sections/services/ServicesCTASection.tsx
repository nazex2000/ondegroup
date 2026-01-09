import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { SERVICES_CTA } from "@/lib/constants";

export function ServicesCTASection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-advalue-900 via-advalue-800 to-advalue-900" />

      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-0 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-advalue-500/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollAnimate variant="zoom-in">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-500/20 rounded-2xl mb-8">
              <Briefcase className="w-8 h-8 text-gold-400" />
            </div>
          </ScrollAnimate>

          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              {SERVICES_CTA.title}
            </h2>
          </ScrollAnimate>

          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              {SERVICES_CTA.text}
            </p>
          </ScrollAnimate>

          <ScrollAnimate variant="fade-up" delay={300}>
            <Button
              asChild
              size="lg"
              className="bg-gold-500 hover:bg-gold-600 text-white group"
            >
              <Link href="/agendar">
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

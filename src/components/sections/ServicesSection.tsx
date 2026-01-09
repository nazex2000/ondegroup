import Link from "next/link";
import {
  Building2,
  TrendingUp,
  FileText,
  Newspaper,
  Shield,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { SERVICES } from "@/lib/constants";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  TrendingUp,
  Newspaper,
  FileText,
  Shield,
  Globe,
};

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white to-advalue-50/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              Os Nossos Serviços
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-6">
              Soluções de comunicação{" "}
              <span className="gradient-gold">à medida</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg text-muted-foreground">
              Estratégia, criatividade e execução com rigor para resultados
              mensuráveis.
            </p>
          </ScrollAnimate>
        </div>

        {/* Services Grid - 3x2 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>

        {/* View All CTA */}
        <ScrollAnimate variant="fade-up" delay={400}>
          <div className="text-center mt-12">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-advalue-600 hover:text-advalue-700 font-medium transition-colors group"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: Service;
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Building2;

  return (
    <ScrollAnimate variant="fade-up" delay={index * 100}>
      <Link href={service.href}>
        <Card className="group h-full border-border/50 hover:border-gold-400/50 hover:shadow-lg transition-all duration-300 cursor-pointer bg-white">
          <CardHeader className="pb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-advalue-100 to-advalue-200 flex items-center justify-center mb-4 group-hover:from-gold-100 group-hover:to-gold-200 transition-colors">
              <Icon className="w-6 h-6 text-advalue-600 group-hover:text-gold-600 transition-colors" />
            </div>
            <CardTitle className="text-xl font-heading font-semibold text-advalue-800 group-hover:text-advalue-700 transition-colors">
              {service.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {service.description}
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-advalue-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span>Saber mais</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </ScrollAnimate>
  );
}

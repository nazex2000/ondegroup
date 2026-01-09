import { Target, Eye, Heart, CheckCircle } from "lucide-react";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { MISSION_VISION_VALUES } from "@/lib/constants";

export function MissionVisionValuesSection() {
  return (
    <section className="py-20 md:py-28 bg-advalue-50/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              O Que Nos Define
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800">
              Missão, Visão e Valores
            </h2>
          </ScrollAnimate>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Mission Card */}
          <ScrollAnimate variant="fade-up" delay={100}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border/50 h-full">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-advalue-100 to-advalue-200 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-advalue-600" />
              </div>
              <h3 className="text-xl font-heading font-bold text-advalue-800 mb-4">
                {MISSION_VISION_VALUES.mission.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {MISSION_VISION_VALUES.mission.text}
              </p>
            </div>
          </ScrollAnimate>

          {/* Vision Card */}
          <ScrollAnimate variant="fade-up" delay={200}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border/50 h-full">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-gold-600" />
              </div>
              <h3 className="text-xl font-heading font-bold text-advalue-800 mb-4">
                {MISSION_VISION_VALUES.vision.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {MISSION_VISION_VALUES.vision.text}
              </p>
            </div>
          </ScrollAnimate>

          {/* Values Card */}
          <ScrollAnimate variant="fade-up" delay={300}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-border/50 h-full">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-advalue-100 to-advalue-200 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-advalue-600" />
              </div>
              <h3 className="text-xl font-heading font-bold text-advalue-800 mb-4">
                {MISSION_VISION_VALUES.values.title}
              </h3>
              <ul className="space-y-3">
                {MISSION_VISION_VALUES.values.items.map((value, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}


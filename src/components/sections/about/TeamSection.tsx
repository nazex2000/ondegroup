import { User } from "lucide-react";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { TEAM_SECTION, TEAM_MEMBERS } from "@/lib/constants";

export function TeamSection() {
  return (
    <section className="py-20 md:py-28 bg-advalue-50/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              Equipa
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-4">
              {TEAM_SECTION.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg text-muted-foreground">
              {TEAM_SECTION.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <ScrollAnimate key={member.id} variant="fade-up" delay={index * 100}>
              <div className="group">
                {/* Photo Placeholder */}
                <div className="aspect-[3/4] bg-gradient-to-br from-advalue-100 to-advalue-200 rounded-2xl overflow-hidden relative mb-4">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle at 2px 2px, #1a5f9e 1px, transparent 0)`,
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <User className="w-20 h-20 text-advalue-300" />
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-advalue-900/0 group-hover:bg-advalue-900/10 transition-colors duration-300" />
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-lg font-heading font-semibold text-advalue-800 group-hover:text-advalue-700 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>

        {/* Note */}
        <ScrollAnimate variant="fade-up" delay={500}>
          <p className="text-center text-sm text-muted-foreground mt-12">
            * Imagens da equipa em actualização
          </p>
        </ScrollAnimate>
      </div>
    </section>
  );
}


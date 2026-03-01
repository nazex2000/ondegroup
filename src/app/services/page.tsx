import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  ServicesHeroSection,
  ServicesIntroSection,
  ServicesCardsSection,
  ServicesDetailSection,
  ServicesCTASection,
} from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Solutions | Onde Group",
  description:
    "Serviços de comunicação estratégica orientados a resultados. Soluções integradas de comunicação, marketing institucional e gestão de reputação.",
};

export default function ServicosPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHeroSection />
        <ServicesCardsSection />
        <ServicesDetailSection />
        <ServicesCTASection />
      </main>
      <Footer />
    </>
  );
}


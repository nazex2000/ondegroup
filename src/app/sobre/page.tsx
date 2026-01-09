import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import {
  AboutHeroSection,
  WhoWeAreSection,
  MissionVisionValuesSection,
  WorkProcessSection,
  TeamSection,
  AboutCTASection,
} from "@/components/sections/about";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a Ad Value Comunicação Estratégica. Uma equipa especializada em comunicação institucional, imagem e marketing estratégico em Moçambique.",
  openGraph: {
    title: "Sobre Nós | Ad Value",
    description:
      "Conheça a Ad Value Comunicação Estratégica. Uma equipa especializada em comunicação institucional, imagem e marketing estratégico.",
  },
};

export default function SobrePage() {
  return (
    <>
      <Header />
      <main>
        <AboutHeroSection />
        <WhoWeAreSection />
        <MissionVisionValuesSection />
        <WorkProcessSection />
        <TeamSection />
        <AboutCTASection />
      </main>
      <Footer />
    </>
  );
}


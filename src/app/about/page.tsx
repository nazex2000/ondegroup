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
  title: "About Us",
  description:
    "Meet Onde Group. Engineering-first teams, delivery-focused. We build software that scales.",
  openGraph: {
    title: "About Us | Onde Group",
    description:
      "Meet Onde Group. Engineering-first teams, delivery-focused. We build software that scales.",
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


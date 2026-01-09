import { Header, Footer } from "@/components/layout";
import {
  HeroSection,
  AboutTeaser,
  ServicesSection,
  CTASection,
  TestimonialsSection,
  ContactFormSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutTeaser />
        <ServicesSection />
        <CTASection />
        <TestimonialsSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}

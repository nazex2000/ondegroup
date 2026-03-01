import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { ContactHeroSection, ContactContentSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact | Onde Group",
  description:
    "Get in touch with Onde Group. Tell us your goals—we'll help you get there. From enterprise platforms to custom software.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHeroSection />
        <ContactContentSection />
      </main>
      <Footer />
    </>
  );
}

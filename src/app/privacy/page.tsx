import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { LegalPageLayout, LegalSections } from "@/components/sections/legal";
import { LEGAL_PRIVACY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Onde Group",
  description: "How Onde Group collects, uses, and protects your personal data.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <LegalPageLayout
          title={LEGAL_PRIVACY.title}
          subtitle={LEGAL_PRIVACY.subtitle}
          breadcrumbLabel="Privacy"
        >
          <LegalSections
            sections={LEGAL_PRIVACY.sections}
            lastUpdated={LEGAL_PRIVACY.lastUpdated}
          />
        </LegalPageLayout>
      </main>
      <Footer />
    </>
  );
}

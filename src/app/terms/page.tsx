import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { LegalPageLayout, LegalSections } from "@/components/sections/legal";
import { LEGAL_TERMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use | Onde Group",
  description: "Terms governing your use of the Onde Group website and services.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <LegalPageLayout
          title={LEGAL_TERMS.title}
          subtitle={LEGAL_TERMS.subtitle}
          breadcrumbLabel="Terms"
        >
          <LegalSections
            sections={LEGAL_TERMS.sections}
            lastUpdated={LEGAL_TERMS.lastUpdated}
          />
        </LegalPageLayout>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { LegalPageLayout, LegalSections } from "@/components/sections/legal";
import { LEGAL_COOKIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy | Onde Group",
  description: "How Onde Group uses cookies and similar technologies on this website.",
};

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main>
        <LegalPageLayout
          title={LEGAL_COOKIES.title}
          subtitle={LEGAL_COOKIES.subtitle}
          breadcrumbLabel="Cookies"
        >
          <LegalSections
            sections={LEGAL_COOKIES.sections}
            lastUpdated={LEGAL_COOKIES.lastUpdated}
          />
        </LegalPageLayout>
      </main>
      <Footer />
    </>
  );
}

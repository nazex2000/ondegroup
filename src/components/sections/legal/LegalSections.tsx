import type { LegalSection } from "@/lib/constants";
import Link from "next/link";

export function LegalSections({
  sections,
  lastUpdated,
}: {
  sections: readonly LegalSection[];
  lastUpdated: string;
}) {
  return (
    <>
      <p className="text-sm text-gray-500 mb-10">Last updated: {lastUpdated}</p>
      {sections.map((section, i) => (
        <div key={i} className="mb-10">
          <h2
            className="text-xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {section.heading}
          </h2>
          <div className="space-y-3">
            {section.content.map((para, j) => (
              <p key={j} className="text-gray-700">
                {para}
              </p>
            ))}
          </div>
        </div>
      ))}
      <p className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-500">
        Questions?{" "}
        <Link href="/contact" className="text-indigo-600 hover:text-indigo-700">
          Contact us
        </Link>
        .
      </p>
    </>
  );
}

import Link from "next/link";

interface LegalPageLayoutProps {
  title: string;
  subtitle?: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  subtitle,
  breadcrumbLabel,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <section className="relative py-16 md:py-24 overflow-hidden bg-[#0D1117]">
        <div
          className="absolute top-0 right-0 w-[40vmax] h-[40vmax] rounded-full blur-[100px] opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)" }}
        />
        <div className="relative container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-indigo-400">{breadcrumbLabel}</span>
          </div>
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 text-white/60 text-lg">{subtitle}</p>
          )}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <article className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

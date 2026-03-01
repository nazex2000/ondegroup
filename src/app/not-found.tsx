import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-24 md:pt-28 flex flex-col items-center justify-center bg-[#0D1117] relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vmax] h-[50vmax] rounded-full blur-[100px] opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 60%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <p
            className="text-8xl sm:text-9xl font-bold text-white/10 select-none leading-none"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            404
          </p>
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-4 mb-3 tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Page not found
          </h1>
          <p className="text-white/60 max-w-md mx-auto mb-10">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
            >
              <Link href="/" className="inline-flex items-center gap-2">
                <Home className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white/90 bg-white/5 hover:bg-white/10 hover:border-white/30"
            >
              <Link href="/contact" className="inline-flex items-center gap-2">
                Contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { Manrope, Inter, Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ad Value | Comunicação Estratégica",
    template: "%s | Ad Value",
  },
  description:
    "Das ideias aos resultados. Comunicação estratégica, criativa e orientada a impacto. Planeamos, criamos e implementamos acções de comunicação e marketing institucional com rigor.",
  keywords: [
    "comunicação estratégica",
    "marketing institucional",
    "assessoria de imprensa",
    "Moçambique",
    "Maputo",
    "produção de conteúdos",
    "relações públicas",
  ],
  authors: [{ name: "Ad Value Comunicação Estratégica" }],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Ad Value",
    title: "Ad Value | Comunicação Estratégica",
    description:
      "Das ideias aos resultados. Comunicação estratégica, criativa e orientada a impacto.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${inter.variable} ${poppins.variable} font-body antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

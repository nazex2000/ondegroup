import type { Metadata } from "next";
import { Manrope, Inter, Poppins, Space_Grotesk } from "next/font/google";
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

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Onde Group | Intelligent Software Ecosystems",
    template: "%s | Onde Group",
  },
  description:
    "Intelligent software ecosystems built for growth. From enterprise platforms to custom software, we architect systems that scale.",
  keywords: [
    "software",
    "engineering",
    "platforms",
    "Moçambique",
    "Maputo",
    "Onde Group",
    "custom software",
    "enterprise",
  ],
  authors: [{ name: "Onde Group" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Onde Group",
    title: "Onde Group | Intelligent Software Ecosystems",
    description:
      "Intelligent software ecosystems built for growth. From enterprise platforms to custom software.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${inter.variable} ${poppins.variable} ${spaceGrotesk.variable} font-body antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

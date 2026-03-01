"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS, CONTACT_INFO, HEADER, ABOUT_NAV_SECTIONS, SERVICES } from "@/lib/constants";
import { NavMegaMenu } from "@/components/layout/NavMegaMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "solutions" | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isScrolled) setOpenDropdown(null);
  }, [isScrolled]);

  const atTop = !isScrolled;
  const isLight = isScrolled;

  return (
    <>
      {/* Top Bar — escuro, alinhado ao Hero Onde Group */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300",
          isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10",
          atTop && "bg-[#0D1117] border-b border-white/5"
        )}
      >
        <div className="container mx-auto px-4 h-full">
          <div className="flex items-center justify-between h-full text-sm">
            <div className="hidden sm:flex items-center gap-6">
              <span className="text-white/60">{HEADER.topBarTagline}</span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-white/80 hover:text-indigo-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{CONTACT_INFO.phone}</span>
              </a>
              <span className="text-white/30">|</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-white/80 hover:text-indigo-300 transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header — escuro no topo (como Hero), branco após scroll */}
      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "top-0 bg-white shadow-lg" : "top-10 bg-[#0D1117] border-b border-white/5"
        )}
      >
        <div className="container mx-auto px-4">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              isScrolled ? "h-16" : "h-20"
            )}
          >
            {/* Logo Onde Group */}
            <Link href="/" className="relative group flex items-center gap-1">
              <div className="flex items-center" style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}>
                <span
                  className={cn(
                    "font-bold text-2xl md:text-3xl tracking-tight transition-colors",
                    isLight ? "text-gray-900" : "text-white"
                  )}
                >
                  Onde
                </span>
                <span
                  className={cn(
                    "font-bold text-2xl md:text-3xl tracking-tight transition-colors",
                    isLight
                      ? "text-indigo-600"
                      : "text-indigo-300"
                  )}
                >
                  {" "}Group
                </span>
              </div>
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-0.5 transition-all duration-300 group-hover:w-full",
                  isLight ? "bg-indigo-500" : "bg-indigo-400"
                )}
                style={{ width: 0 }}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0">
              {NAV_ITEMS.map((item) => {
                if (item.dropdown) {
                  return (
                    <NavMegaMenu
                      key={item.href}
                      variant={item.dropdown}
                      isLight={isLight}
                      isOpen={openDropdown === item.dropdown}
                      onOpen={() => item.dropdown && setOpenDropdown(item.dropdown)}
                      onClose={() => setOpenDropdown(null)}
                      topOffset={isScrolled ? "4rem" : "7.5rem"}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "relative px-4 py-2 text-sm font-medium transition-colors group inline-flex items-center gap-1",
                          isLight
                            ? "text-gray-700 hover:text-gray-900"
                            : "text-white/90 hover:text-white"
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            openDropdown === item.dropdown && "rotate-180"
                          )}
                        />
                        <span
                          className={cn(
                            "absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-3/4",
                            isLight ? "bg-indigo-500" : "bg-indigo-400"
                          )}
                        />
                      </Link>
                    </NavMegaMenu>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium transition-colors group",
                      isLight
                        ? "text-gray-700 hover:text-gray-900"
                        : "text-white/90 hover:text-white"
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-3/4",
                        isLight ? "bg-indigo-500" : "bg-indigo-400"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                asChild
                className={cn(
                  "text-white shadow-lg group transition-all duration-300",
                  isLight
                    ? "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/25"
                    : "bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-sm"
                )}
              >
                <Link href={HEADER.ctaHref}>
                  {HEADER.ctaLabel}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={cn(
                "lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg transition-colors",
                isLight ? (isMenuOpen ? "bg-gray-100" : "hover:bg-gray-100") : (isMenuOpen ? "bg-white/20" : "hover:bg-white/10")
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              <span className="sr-only">{isMenuOpen ? "Fechar" : "Abrir"} menu</span>
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className={cn(
                    "block h-0.5 transition-all duration-300 origin-center",
                    isLight ? "bg-gray-800" : "bg-white",
                    isMenuOpen && "rotate-45 translate-y-[7px]"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 transition-all duration-300",
                    isLight ? "bg-gray-800" : "bg-white",
                    isMenuOpen && "opacity-0 scale-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 transition-all duration-300 origin-center",
                    isLight ? "bg-gray-800" : "bg-white",
                    isMenuOpen && "-rotate-45 -translate-y-[7px]"
                  )}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden absolute left-0 right-0 shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
            isMenuOpen ? "max-h-[90vh] overflow-y-auto border-t border-gray-200" : "max-h-0",
            "bg-white"
          )}
        >
          <div className="container mx-auto px-4">
            <nav className="py-6 space-y-1">
              {NAV_ITEMS.map((item, index) => {
                const delay = index * 50;
                if (item.dropdown === "about") {
                  return (
                    <div
                      key={item.href}
                      className={cn(
                        "opacity-0 translate-x-4",
                        isMenuOpen && "opacity-100 translate-x-0"
                      )}
                      style={{ transitionDelay: isMenuOpen ? `${delay}ms` : "0ms" }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                        <ArrowRight className="w-4 h-4 text-indigo-400" />
                      </Link>
                      <div className="pl-4 ml-2 border-l-2 border-gray-100 space-y-0.5">
                        {ABOUT_NAV_SECTIONS.map((sec) => (
                          <Link
                            key={sec.href}
                            href={sec.href}
                            className="flex px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-lg"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {sec.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }
                if (item.dropdown === "solutions") {
                  return (
                    <div
                      key={item.href}
                      className={cn(
                        "opacity-0 translate-x-4",
                        isMenuOpen && "opacity-100 translate-x-0"
                      )}
                      style={{ transitionDelay: isMenuOpen ? `${delay}ms` : "0ms" }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                        <ArrowRight className="w-4 h-4 text-indigo-400" />
                      </Link>
                      <div className="pl-4 ml-2 border-l-2 border-gray-100 space-y-0.5">
                        {SERVICES.map((svc) => (
                          <Link
                            key={svc.id}
                            href={svc.href}
                            className="flex px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-gray-50 rounded-lg"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {svc.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all",
                      "opacity-0 translate-x-4",
                      isMenuOpen && "opacity-100 translate-x-0"
                    )}
                    style={{
                      transitionDelay: isMenuOpen ? `${delay}ms` : "0ms",
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                    <ArrowRight className="w-4 h-4 text-indigo-400" />
                  </Link>
                );
              })}
            </nav>

            <div
              className={cn(
                "pb-6 px-4 opacity-0 translate-y-4 transition-all duration-300",
                isMenuOpen && "opacity-100 translate-y-0"
              )}
              style={{
                transitionDelay: isMenuOpen ? `${NAV_ITEMS.length * 50 + 100}ms` : "0ms",
              }}
            >
              <Button
                asChild
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg"
                size="lg"
              >
                <Link href={HEADER.ctaHref} onClick={() => setIsMenuOpen(false)}>
                  {HEADER.ctaLabel}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div
              className={cn(
                "pb-6 border-t border-gray-100 pt-4 opacity-0 translate-y-4 transition-all duration-300",
                isMenuOpen && "opacity-100 translate-y-0"
              )}
              style={{
                transitionDelay: isMenuOpen ? `${NAV_ITEMS.length * 50 + 200}ms` : "0ms",
              }}
            >
              <div className="flex flex-col gap-3 px-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer — fundo escuro no topo para não mostrar branco do body */}
      <div
        className={cn(
          "transition-all duration-300",
          isScrolled ? "h-16 bg-white" : "h-[120px] bg-[#0D1117]"
        )}
      />
    </>
  );
}

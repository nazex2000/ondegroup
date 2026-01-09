"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS, CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-advalue-900 text-white transition-all duration-300",
          isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10"
        )}
      >
        <div className="container mx-auto px-4 h-full">
          <div className="flex items-center justify-between h-full text-sm">
            <div className="hidden sm:flex items-center gap-6">
              <span className="text-white/70">Comunicação Estratégica em Moçambique</span>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-white/90 hover:text-gold-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{CONTACT_INFO.phone}</span>
              </a>
              <span className="text-white/30">|</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-white/90 hover:text-gold-400 transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "top-0 bg-white shadow-lg"
            : "top-10 bg-white/95 backdrop-blur-md"
        )}
      >
        <div className="container mx-auto px-4">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              isScrolled ? "h-16" : "h-20"
            )}
          >
            {/* Logo */}
            <Link href="/" className="relative group flex items-center gap-1">
              <div className="flex items-center">
                <span className="font-heading font-extrabold text-2xl md:text-3xl text-gold-500 tracking-tight">
                  Ad
                </span>
                <span className="font-heading font-extrabold text-2xl md:text-3xl text-advalue-800 tracking-tight">
                  Value
                </span>
              </div>
              {/* Hover underline effect */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-gold-400 to-gold-500 transition-all duration-300 group-hover:w-full" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center">
              {NAV_ITEMS.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-advalue-700 hover:text-advalue-900 transition-colors group"
                >
                  {item.label}
                  {/* Active/hover indicator */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-3/4" />
                </Link>
              ))}
            </nav>

            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white shadow-lg shadow-gold-500/25 group"
              >
                <Link href="/agendar">
                  Agendar consulta
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={cn(
                "lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg transition-colors",
                isMenuOpen ? "bg-advalue-100" : "hover:bg-advalue-50"
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              <span className="sr-only">{isMenuOpen ? "Fechar" : "Abrir"} menu</span>
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className={cn(
                    "block h-0.5 bg-advalue-800 transition-all duration-300 origin-center",
                    isMenuOpen && "rotate-45 translate-y-[7px]"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 bg-advalue-800 transition-all duration-300",
                    isMenuOpen && "opacity-0 scale-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 bg-advalue-800 transition-all duration-300 origin-center",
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
            "lg:hidden absolute left-0 right-0 bg-white shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
            isMenuOpen ? "max-h-[500px] border-t border-border" : "max-h-0"
          )}
        >
          <div className="container mx-auto px-4">
            <nav className="py-6 space-y-1">
              {NAV_ITEMS.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 text-base font-medium text-advalue-700 hover:text-advalue-900 hover:bg-advalue-50 rounded-xl transition-all",
                    "opacity-0 translate-x-4",
                    isMenuOpen && "opacity-100 translate-x-0"
                  )}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                  <ArrowRight className="w-4 h-4 text-advalue-400" />
                </Link>
              ))}
            </nav>

            {/* Mobile CTA */}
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
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white shadow-lg"
                size="lg"
              >
                <Link href="/agendar" onClick={() => setIsMenuOpen(false)}>
                  Agendar consulta
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Contact */}
            <div
              className={cn(
                "pb-6 border-t border-border pt-4 opacity-0 translate-y-4 transition-all duration-300",
                isMenuOpen && "opacity-100 translate-y-0"
              )}
              style={{
                transitionDelay: isMenuOpen ? `${NAV_ITEMS.length * 50 + 200}ms` : "0ms",
              }}
            >
              <div className="flex flex-col gap-3 px-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-advalue-600 hover:text-gold-600 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed header */}
      <div className={cn("transition-all duration-300", isScrolled ? "h-16" : "h-[120px]")} />
    </>
  );
}

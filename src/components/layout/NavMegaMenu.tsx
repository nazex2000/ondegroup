"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
  ArrowRight,
  Users,
  Target,
  GitBranch,
  UserCircle,
} from "lucide-react";
import { ABOUT_NAV_SECTIONS, SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const serviceIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Cloud,
  Database,
  Shield,
  Zap,
};

const aboutSectionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Who We Are": Users,
  "Mission & Vision": Target,
  "How We Work": GitBranch,
  "Our Team": UserCircle,
};

type DropdownVariant = "about" | "solutions";

interface NavMegaMenuProps {
  variant: DropdownVariant;
  isLight: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  /** CSS value for top offset (e.g. "4rem" when header is compact, "7.5rem" when with top bar) */
  topOffset: string;
  children: React.ReactNode;
  className?: string;
}

export function NavMegaMenu({
  variant,
  isLight,
  isOpen,
  onOpen,
  onClose,
  topOffset,
  children,
  className,
}: NavMegaMenuProps) {
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const show = isOpen || isHovered;

  const clearTimeout = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handleOpen = () => {
    clearTimeout();
    timeoutRef.current = window.setTimeout(() => {
      onOpen();
      setIsHovered(true);
    }, 120);
  };

  const handleClose = () => {
    clearTimeout();
    timeoutRef.current = window.setTimeout(() => {
      setIsHovered(false);
      onClose();
    }, 150);
  };

  useEffect(() => {
    return () => clearTimeout();
  }, []);

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
    >
      {children}
      {/* Panel: fixed to viewport so it never escapes in x */}
      <div
        ref={panelRef}
        className={cn(
          "fixed left-0 right-0 pt-2 px-4 transition-all duration-200 ease-out z-50",
          show ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
        style={{ top: topOffset }}
      >
        <div
          className={cn(
            "mx-auto max-w-5xl rounded-2xl border shadow-2xl overflow-hidden",
            isLight
              ? "bg-white border-gray-200/80"
              : "bg-[#161b22] border-white/10"
          )}
          onMouseEnter={handleOpen}
          onMouseLeave={handleClose}
        >
          {variant === "about" && (
            <div className="grid md:grid-cols-2 gap-0">
              <Link
                href="/about"
                className={cn(
                  "p-8 md:p-10 flex flex-col justify-center group",
                  isLight ? "bg-gray-50/80 hover:bg-gray-100/80" : "bg-white/[0.03] hover:bg-white/[0.06]"
                )}
              >
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-[0.2em] mb-3",
                    isLight ? "text-indigo-600" : "text-indigo-400"
                  )}
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  About Onde Group
                </span>
                <h3
                  className={cn(
                    "text-xl md:text-2xl font-bold mb-2",
                    isLight ? "text-gray-900" : "text-white"
                  )}
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  Who we are & how we work
                </h3>
                <p
                  className={cn(
                    "text-sm mb-4 max-w-sm",
                    isLight ? "text-gray-600" : "text-white/70"
                  )}
                >
                  Mission, values, process, and the people behind the systems we build.
                </p>
                <span className="inline-flex items-center text-sm font-medium text-indigo-600 group-hover:text-indigo-700">
                  View full page
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              <div className={cn("p-8 md:p-10 border-t md:border-t-0 md:border-l", isLight ? "border-gray-200/60" : "border-white/10")}>
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-[0.2em] mb-4 block",
                    isLight ? "text-gray-500" : "text-white/50"
                  )}
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  Jump to section
                </span>
                <nav className="flex flex-col gap-1">
                  {ABOUT_NAV_SECTIONS.map((section) => {
                    const Icon = aboutSectionIcons[section.label];
                    return (
                      <Link
                        key={section.href}
                        href={section.href}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                          isLight
                            ? "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        {Icon && (
                          <span
                            className={cn(
                              "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0",
                              isLight ? "bg-indigo-100 text-indigo-600" : "bg-white/10 text-indigo-400"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                        )}
                        {section.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>
          )}

          {variant === "solutions" && (
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICES.map((service) => {
                  const Icon = serviceIconMap[service.icon] ?? Layers;
                  return (
                    <Link
                      key={service.id}
                      href={service.href}
                      className={cn(
                        "group flex gap-4 p-4 rounded-xl transition-colors",
                        isLight
                          ? "hover:bg-gray-50"
                          : "hover:bg-white/[0.06]"
                      )}
                    >
                      <div
                        className={cn(
                          "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0",
                          isLight ? "bg-indigo-100 text-indigo-600" : "bg-indigo-500/20 text-indigo-400"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span
                          className={cn(
                            "font-bold block mb-0.5",
                            isLight ? "text-gray-900 group-hover:text-indigo-700" : "text-white group-hover:text-indigo-300"
                          )}
                          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                        >
                          {service.title}
                        </span>
                        <p
                          className={cn(
                            "text-sm line-clamp-2",
                            isLight ? "text-gray-600" : "text-white/60"
                          )}
                        >
                          {service.description}
                        </p>
                        <span className="inline-flex items-center text-xs font-medium text-indigo-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          View details
                          <ArrowRight className="ml-0.5 h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className={cn("mt-4 pt-4 border-t flex justify-center", isLight ? "border-gray-200/60" : "border-white/10")}>
                <Link
                  href="/services"
                  className={cn(
                    "text-sm font-medium",
                    isLight ? "text-indigo-600 hover:text-indigo-700" : "text-indigo-400 hover:text-indigo-300"
                  )}
                >
                  View all solutions →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

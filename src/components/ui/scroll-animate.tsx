"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

type AnimationVariant = 
  | "fade-up" 
  | "fade-down" 
  | "fade-left" 
  | "fade-right" 
  | "fade" 
  | "zoom-in"
  | "zoom-out";

type ScrollAnimateAs = "div" | "section" | "article" | "span" | "header" | "footer" | "main" | "aside";

interface ScrollAnimateProps {
  children: React.ReactNode;
  className?: string;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  as?: ScrollAnimateAs;
}

const variantClasses: Record<AnimationVariant, { initial: string; animate: string }> = {
  "fade-up": {
    initial: "opacity-0 translate-y-8",
    animate: "opacity-100 translate-y-0",
  },
  "fade-down": {
    initial: "opacity-0 -translate-y-8",
    animate: "opacity-100 translate-y-0",
  },
  "fade-left": {
    initial: "opacity-0 translate-x-8",
    animate: "opacity-100 translate-x-0",
  },
  "fade-right": {
    initial: "opacity-0 -translate-x-8",
    animate: "opacity-100 translate-x-0",
  },
  "fade": {
    initial: "opacity-0",
    animate: "opacity-100",
  },
  "zoom-in": {
    initial: "opacity-0 scale-95",
    animate: "opacity-100 scale-100",
  },
  "zoom-out": {
    initial: "opacity-0 scale-105",
    animate: "opacity-100 scale-100",
  },
};

export function ScrollAnimate({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 600,
  threshold = 0.1,
  as: Component = "div",
}: ScrollAnimateProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({ threshold });
  const { initial, animate } = variantClasses[variant];

  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={cn(
        "transition-all ease-out",
        isVisible ? animate : initial,
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </Component>
  );
}

// Componente para animar múltiplos filhos com stagger
interface ScrollAnimateGroupProps {
  children: React.ReactNode;
  className?: string;
  variant?: AnimationVariant;
  staggerDelay?: number;
  duration?: number;
  threshold?: number;
}

export function ScrollAnimateGroup({
  children,
  className,
  variant = "fade-up",
  staggerDelay = 100,
  duration = 600,
  threshold = 0.1,
}: ScrollAnimateGroupProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold });
  const { initial, animate } = variantClasses[variant];

  const childArray = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      {childArray.map((child, index) => (
        <div
          key={index}
          className={cn(
            "transition-all ease-out",
            isVisible ? animate : initial
          )}
          style={{
            transitionDuration: `${duration}ms`,
            transitionDelay: `${index * staggerDelay}ms`,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}


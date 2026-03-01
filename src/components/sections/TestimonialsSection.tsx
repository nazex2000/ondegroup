"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { TESTIMONIALS, TESTIMONIALS_CONTENT } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const t = TESTIMONIALS[activeIndex];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {TESTIMONIALS_CONTENT.eyebrow}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {TESTIMONIALS_CONTENT.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={120}>
            <p className="text-lg text-gray-600 leading-relaxed">
              {TESTIMONIALS_CONTENT.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Carousel */}
        <ScrollAnimate variant="fade-up" delay={160}>
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-2xl border border-gray-200/80 bg-gray-50/50 p-8 md:p-12 overflow-hidden">
              {/* Quote mark - decorative */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8 text-indigo-500/10">
                <Quote className="w-24 h-24 md:w-32 md:h-32" strokeWidth={1} />
              </div>

              <div className="relative">
                <blockquote
                  className="text-xl md:text-2xl text-gray-800 font-medium leading-relaxed mb-8 pr-4"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.author}</p>
                      <p className="text-sm text-gray-500">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>

                  {/* Nav */}
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={prevTestimonial}
                      className="rounded-full border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                      {TESTIMONIALS.map((_, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            index === activeIndex
                              ? "w-8 bg-indigo-600"
                              : "w-2 bg-gray-300 hover:bg-gray-400"
                          )}
                          aria-label={`Go to testimonial ${index + 1}`}
                        />
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={nextTestimonial}
                      className="rounded-full border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}

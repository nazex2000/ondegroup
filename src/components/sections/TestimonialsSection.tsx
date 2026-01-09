"use client";

import { useState } from "react";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { TESTIMONIALS, TESTIMONIALS_CONTENT } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Importar logos dos clientes
import logo1 from "@/assets/images/logo1.png";
import logo2 from "@/assets/images/logo2.png";
import logo3 from "@/assets/images/logo3.png";
import logo4 from "@/assets/images/logo4.png";

const CLIENT_LOGOS = [
  { id: 1, src: logo1, alt: "Cliente 1" },
  { id: 2, src: logo2, alt: "Cliente 2" },
  { id: 3, src: logo3, alt: "Cliente 3" },
  { id: 4, src: logo4, alt: "Cliente 4" },
];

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

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollAnimate variant="fade-up">
            <span className="inline-block text-sm font-semibold text-gold-600 uppercase tracking-wider mb-4">
              Testemunhos
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-advalue-800 mb-6">
              {TESTIMONIALS_CONTENT.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="text-lg text-muted-foreground">
              {TESTIMONIALS_CONTENT.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        {/* Testimonials Carousel */}
        <ScrollAnimate variant="zoom-in" delay={300}>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-500 rounded-full flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Testimonial Card */}
              <div className="bg-gradient-to-br from-advalue-50 to-gold-50/30 rounded-2xl p-8 md:p-12 pt-12">
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-gold-400 fill-gold-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-advalue-700 text-center font-medium leading-relaxed mb-8">
                  "{TESTIMONIALS[activeIndex].quote}"
                </blockquote>

                {/* Author */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-advalue-200 to-advalue-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xl font-bold text-advalue-700">
                      {TESTIMONIALS[activeIndex].author.charAt(0)}
                    </span>
                  </div>
                  <p className="font-heading font-semibold text-advalue-800">
                    {TESTIMONIALS[activeIndex].author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {TESTIMONIALS[activeIndex].role} •{" "}
                    {TESTIMONIALS[activeIndex].company}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevTestimonial}
                  className="rounded-full border-advalue-200 hover:border-advalue-400 hover:bg-advalue-50"
                  aria-label="Testemunho anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "w-2.5 h-2.5 rounded-full transition-all",
                        index === activeIndex
                          ? "bg-gold-500 w-8"
                          : "bg-advalue-200 hover:bg-advalue-300"
                      )}
                      aria-label={`Ir para testemunho ${index + 1}`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextTestimonial}
                  className="rounded-full border-advalue-200 hover:border-advalue-400 hover:bg-advalue-50"
                  aria-label="Próximo testemunho"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </ScrollAnimate>

        {/* Client Logos */}
        <div className="mt-16 pt-16 border-t border-border">
          <ScrollAnimate variant="fade-up">
            <p className="text-center text-sm text-muted-foreground mb-8">
              Clientes que confiam em nós
            </p>
          </ScrollAnimate>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
            {CLIENT_LOGOS.map((logo, index) => (
              <ScrollAnimate key={logo.id} variant="fade-up" delay={index * 100}>
                <div className="relative h-12 w-28 md:h-14 md:w-32 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 112px, 128px"
                  />
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

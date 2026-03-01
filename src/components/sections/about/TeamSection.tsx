"use client";

import Image from "next/image";
import { ScrollAnimate } from "@/components/ui/scroll-animate";
import { TEAM_SECTION, TEAM_MEMBERS } from "@/lib/constants";
import shImage from "@/assets/images/sh.png";
import nzImage from "@/assets/images/nz.png";
import alImage from "@/assets/images/al.png";
import ifImage from "@/assets/images/if.png";

const TEAM_IMAGES: Record<string, typeof shImage> = {
  sh: shImage,
  nz: nzImage,
  al: alImage,
  if: ifImage,
};

export function TeamSection() {
  return (
    <section id="team" className="py-24 md:py-32 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16 md:mb-20">
          <ScrollAnimate variant="fade-up">
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {TEAM_SECTION.eyebrow}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={80}>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              {TEAM_SECTION.title}
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={120}>
            <p className="text-lg text-gray-600 leading-relaxed">
              {TEAM_SECTION.subtitle}
            </p>
          </ScrollAnimate>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, index) => {
            const photoSrc = member.image ? TEAM_IMAGES[member.image] : null;
            return (
              <ScrollAnimate key={member.id} variant="fade-up" delay={index * 80}>
                <div className="group">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-100 to-indigo-200/80 border border-indigo-200/50 mb-4 relative">
                    {photoSrc ? (
                      <Image
                        src={photoSrc}
                        alt={member.name}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="text-3xl font-bold text-indigo-700"
                          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                        >
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="text-center">
                    <h3
                      className="text-lg font-bold text-gray-900"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm text-indigo-600 font-medium mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>
              </ScrollAnimate>
            );
          })}
        </div>
      </div>
    </section>
  );
}

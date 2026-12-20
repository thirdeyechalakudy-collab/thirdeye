"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const HIGHLIGHTS = [
  {
    num: "01",
    title: "CCTV & AI Surveillance",
    caption: "IP, AI color, analog & WiFi camera setups",
  },
  {
    num: "02",
    title: "Automated Gate Drives",
    caption: "Foxtek sliding & swing gates, shutters & docks",
  },
  {
    num: "03",
    title: "Smart Home & VDP",
    caption: "Touch panels, motorized curtains & video intercoms",
  },
  {
    num: "04",
    title: "Solar & Full Support",
    caption: "Rooftop PV systems, neat wiring & local service",
  },
] as const;

export default function WhatWeDo() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const artworkRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;

    const updateParallax = () => {
      const frame = frameRef.current;
      const artwork = artworkRef.current;
      if (!frame || !artwork) return;

      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      const shiftY = clamped * -18;
      artwork.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(1.06)`;
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <section
      id="overview"
      className="pt-0 pb-0 md:py-14 lg:py-20 bg-white text-[#062838]"
    >
      {/* Mobile-Only (< md): Seamless Full-Bleed Edge-Feathered Illustration */}
      <div className="md:hidden relative w-full overflow-hidden bg-white mb-2">
        <img
          src="/images/wtwe.png"
          alt="Third Eye Security Systems architectural installation"
          style={{
            maskImage:
              "radial-gradient(ellipse 92% 84% at 50% 50%, #000 48%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 84% at 50% 50%, #000 48%, transparent 100%)",
          }}
          className="w-full h-56 sm:h-64 object-cover object-center opacity-85 mix-blend-multiply block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-white/80"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left: Inline-Bar Subheading -> Service Copy -> 4 Service Points (md+) */}
          <div className="lg:col-span-7">
            <SectionHeading title="Why Third Eye" />

            <Reveal delay={60}>
              <p className="mt-4 sm:mt-5 text-xs sm:text-sm lg:text-base text-[#475569] leading-relaxed max-w-xl">
                Complete sales, neat concealed installation, system configuration, and responsive after-sales service across CCTV surveillance, Foxtek automated gates, smart home panels, VDP intercoms, and rooftop solar systems.
              </p>
            </Reveal>

            {/* 4 Service Highlights (Hidden on Mobile, Staggered Reveal on md+) */}
            <div className="grid grid-cols-2 gap-4 mt-6 sm:mt-8">
              {HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 65}>
                  <div className="h-full p-4 rounded-xl bg-[#F8FAFC] border border-[#E2ECF2] hover:border-[#0CB8F6]/60 hover:-translate-y-0.5 transition-all duration-300">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0284C7]">
                      {item.num}
                    </span>
                    <h3 className="mt-1 text-xs sm:text-sm font-semibold text-[#062838] leading-snug">
                      {item.title}
                    </h3>
                    <p className="hidden md:flex mt-0.5 text-[11px] sm:text-xs text-[#64748B] leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Dedicated SVG Showcase with Subtle Scroll Parallax */}
          <Reveal delay={100} className="lg:col-span-5">
            <div
              ref={frameRef}
              className="relative aspect-[520/380] w-full rounded-xl overflow-hidden border border-[#E2ECF2] bg-[#F8FAFC] shadow-xs"
            >
              <img
                ref={artworkRef}
                src="/images/security-architecture.svg"
                alt="Third Eye Security Systems integrated CCTV, gate automation, smart VDP and solar architecture"
                className="w-full h-full object-cover will-change-transform block"
                style={{ transform: "translate3d(0, 0, 0) scale(1.06)" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

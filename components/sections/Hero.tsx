"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import SplitText from "@/components/ui/SplitText";
import { RollingText } from "@/components/ui/RollingLink";

export default function Hero() {
  const { hero } = SITE_CONFIG;
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      const section = sectionRef.current;
      const media = mediaWrapRef.current;
      const content = contentRef.current;
      if (!section || !media) return;

      const rect = section.getBoundingClientRect();
      const height = rect.height || window.innerHeight || 700;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / height);

      const imageShiftY = progress * 48;
      media.style.transform = `translate3d(0, ${imageShiftY.toFixed(2)}px, 0)`;

      if (content) {
        const textShiftY = -progress * 18;
        const textOpacity = Math.max(0.55, 1 - progress * 0.45);
        content.style.transform = `translate3d(0, ${textShiftY.toFixed(2)}px, 0)`;
        content.style.opacity = textOpacity.toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="bg-white p-2 sm:p-2.5 lg:p-3.5 h-[100svh] min-h-[540px] lg:min-h-[680px]"
    >
      <div className="relative w-full h-full flex items-end overflow-hidden rounded-sm sm:rounded-md bg-black text-white">
        {/* Full-Bleed Architectural Hero Images with Mini Scroll Parallax */}
        <div className="absolute inset-0 overflow-hidden rounded-lg sm:rounded-xl">
          <div
            ref={mediaWrapRef}
            className="absolute inset-x-0 -top-12 bottom-0 will-change-transform"
          >
            <img
              src={hero.mobileImage}
              alt="Residential villa CCTV installation in Chalakudy by Third Eye Security Systems"
              className="w-full h-full object-cover object-center lg:hidden"
            />
            <img
              src={hero.image}
              alt="Third Eye Security Systems CCTV and gate automation showcase"
              className="hidden lg:block w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/22 to-black/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/15 to-transparent pointer-events-none" />
        </div>

        {/* Elevated Bottom Editorial Layout */}
        <div
          ref={contentRef}
          className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-28 sm:pt-32 pb-19 sm:pb-24 lg:pb-24 will-change-transform"
        >
          <div className="max-w-3xl flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-white/95 mb-3 sm:mb-4">
              <span className="w-5 h-px bg-white/80" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="text-[clamp(1.9rem,8.4vw,2.75rem)] sm:text-5xl lg:text-[64px] xl:text-[74px] font-medium tracking-wide leading-[1.2] text-white">
              <SplitText
                text={hero.headlineLine1}
                animateOnMount
                staggerMs={20}
                className="whitespace-nowrap"
              />
              <br />
              <SplitText
                text={hero.headlineLine2}
                animateOnMount
                delay={280}
                staggerMs={20}
                className="whitespace-nowrap"
              />
            </h1>

            {/* CTA Buttons (Compact on Mobile, Full Size on Desktop) */}
            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-[#041B27] bg-[#0CB8F6] hover:bg-[#38BDF8] transition-colors"
              >
                <RollingText text={hero.primaryCta} />
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-white bg-white/12 hover:bg-white/20 border border-white/30 backdrop-blur-md transition-colors"
              >
                <RollingText text={hero.secondaryCta} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

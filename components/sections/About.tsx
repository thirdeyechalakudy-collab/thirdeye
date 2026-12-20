"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";

export default function About() {
  const { about } = SITE_CONFIG;
  const mediaRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateParallax = () => {
      const el = mediaRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      setParallax(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="py-8 sm:py-14 lg:py-20 bg-white overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Left Column: Minimal SplitText Subheading + Underline, Description, 4 Points, Founder */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading title="About Us" />

            <Reveal delay={60}>
              <div className="space-y-3 text-sm text-[#475569] leading-relaxed">
                <p>{about.description}</p>
                <p>{about.extendedDescription}</p>
              </div>
            </Reveal>

            {/* 4 Key Points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {about.stats.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 60}>
                  <div className="h-full p-3.5 sm:p-4 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] hover:-translate-y-0.5 transition-all duration-300">
                    <p className="text-lg font-semibold text-[#062838] line-clamp-1">
                      {stat.value}
                    </p>
                    <p className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B] mt-1">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Founder / Proprietor Card */}
            <Reveal delay={180}>
              <div className="p-5 sm:p-6 rounded-xl bg-[#F4F8FB] text-[#062838] border border-[#DCE7EE]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.18em] text-[#0284C7]">
                    Founder &amp; Proprietor
                  </p>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-medium text-[#062838]/75">
                    <Star className="w-3 h-3 text-[#F59E0B] fill-current" />
                    5.0 Rated
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold mt-1.5">
                  {SITE_CONFIG.proprietor}
                </h3>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Single Main Office Image with Subtle Scroll Parallax */}
          <div ref={mediaRef} className="lg:col-span-6 relative">
            <div
              style={{ transform: `translate3d(0, ${parallax * -8}px, 0)` }}
              className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#F4F8FB] shadow-md transition-transform duration-150 ease-out will-change-transform"
            >
              <img
                src={about.image}
                alt="Third Eye Security Systems office premises on Aryankala Canal Rd Bypass, Chalakudy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

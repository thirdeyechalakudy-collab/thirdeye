"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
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
    <section className="py-14 sm:py-18 lg:py-22 bg-white overflow-x-clip">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading (No Subheading), Description, 4 Points, Founder */}
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              title={about.heading}
              align="left"
              className="mb-5 lg:mb-8"
            />

            <div className="space-y-3 text-sm text-[#475569] leading-relaxed">
              <p>{about.description}</p>
              <p>{about.extendedDescription}</p>
            </div>

            {/* 4 Key Points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 sm:p-4 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE]"
                >
                  <p className="text-lg font-semibold text-[#062838] line-clamp-1">
                    {stat.value}
                  </p>
                  <p className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Founder / Proprietor Card */}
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

          {/* Right Column: Layered Dual Images with Scroll Parallax */}
          <div
            ref={mediaRef}
            className="lg:col-span-6 relative pb-10 sm:pb-14 pl-5 sm:pl-10"
          >
            {/* Full Main Office Image */}
            <div
              style={{ transform: `translate3d(0, ${parallax * -10}px, 0)` }}
              className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#F4F8FB] shadow-md transition-transform duration-150 ease-out will-change-transform"
            >
              <img
                src={about.image}
                alt="Third Eye Security Systems office premises on Aryankala Canal Rd Bypass, Chalakudy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Smaller Overlapping Foreground Photo */}
            <div
              style={{ transform: `translate3d(0, ${parallax * 14}px, 0)` }}
              className="absolute bottom-0 left-0 w-[48%] sm:w-[44%] aspect-[16/10] rounded-xl overflow-hidden border-4 border-white bg-[#F4F8FB] shadow-2xl transition-transform duration-150 ease-out will-change-transform"
            >
              <img
                src={about.signboardImage}
                alt="Third Eye Security Systems Chalakudy signboard showing contact numbers and services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

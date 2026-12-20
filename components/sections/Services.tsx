"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RollingText } from "@/components/ui/RollingLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

export default function Services({ showViewAll = true }: { showViewAll?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const services = SITE_CONFIG.services;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastActive = 0;

    const updateHorizontalScroll = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const heading = headingRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1200;
      const viewportWidth = viewport?.clientWidth || vw;
      const maxScroll = Math.max(1, rect.height - vh);
      const progress = clamp(-rect.top / maxScroll, 0, 1);

      const lastCard = track.lastElementChild as HTMLElement | null;
      const totalTrackWidth = lastCard
        ? lastCard.offsetLeft + lastCard.offsetWidth
        : track.scrollWidth;
      const maxTranslateX = Math.max(0, totalTrackWidth - viewportWidth);
      const trackX = -progress * maxTranslateX;
      track.style.transform = `translate3d(${trackX.toFixed(1)}px, 0, 0)`;

      if (heading) {
        const headingShiftX = -progress * (vw * 0.55);
        heading.style.transform = `translate3d(${headingShiftX.toFixed(1)}px, -50%, 0)`;
      }

      const nextIdx = Math.min(
        services.length - 1,
        Math.round(progress * (services.length - 1))
      );
      if (nextIdx !== lastActive) {
        lastActive = nextIdx;
        setActiveIndex(nextIdx);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateHorizontalScroll);
    };

    updateHorizontalScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [services.length]);

  const scrollToService = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
    const targetY =
      sectionTop + (idx / Math.max(1, services.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative h-[360vh] bg-white text-[#062838]"
    >
      {/* Sticky Full-Screen Horizontal Viewport */}
      <div className="sticky top-0 h-screen flex flex-col justify-between overflow-hidden pt-[clamp(4.5rem,10.5vh,6.25rem)] pb-[clamp(2.25rem,5vh,3.5rem)]">
        {/* Background Heading Moving Slower Than Service Cards */}
        <h2
          ref={headingRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-6 sm:left-10 top-[52%] z-0 -translate-y-1/2 select-none whitespace-nowrap text-[20vw] sm:text-[16vw] lg:text-[12vw] font-semibold leading-none text-[#062838]/[0.035] will-change-transform"
          style={{ transform: "translate3d(0px, -50%, 0px)" }}
        >
          Third Eye Security &amp; Automation
        </h2>

        {/* Single Top Brand-Colored SplitText Subheading + Underline */}
        <div className="relative z-10 shrink-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-[clamp(0.75rem,2vh,1.5rem)] flex items-end justify-between gap-4">
          <SectionHeading title="Our Services" />

          {showViewAll && (
            <Link
              href="/services"
              className="hidden sm:inline-flex group items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#062838] hover:text-[#0284C7] transition-colors"
            >
              <RollingText text="All Services" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Horizontal 4-Card Track Aligned to Container Width with Smooth Overflow Visible */}
        <div className="relative z-10 flex-1 min-h-0 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={viewportRef} className="w-full overflow-visible py-1 -my-1">
              <div
                ref={trackRef}
                className="flex w-full items-stretch gap-6 sm:gap-8 lg:gap-10 will-change-transform"
                style={{ transform: "translate3d(0px, 0px, 0px)" }}
              >
                {services.map((service, idx) => {
                  const num = `0${idx + 1}`;
                  return (
                    <article
                      key={service.slug}
                      className="w-full shrink-0 rounded-xl border border-[#DCE7EE] bg-white p-4 sm:p-6 lg:p-8 shadow-xs"
                    >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-[clamp(0.85rem,2.4vh,2.25rem)] h-full">
                    {/* Left: Light Gray Index + Black Heading + Description + CTA */}
                    <div className="lg:col-span-6">
                      <span className="block font-mono-tech text-[clamp(1.5rem,4vh,2.75rem)] font-medium tracking-tight text-[#CBD5E1] leading-none mb-[clamp(0.4rem,1.4vh,1rem)]">
                        {num}
                      </span>

                      <h3 className="mb-[clamp(0.45rem,1.6vh,1rem)] text-[clamp(1.35rem,min(5.6vw,4vh),2.75rem)] font-semibold tracking-tight leading-[1.12] text-[#062838]">
                        {service.title}
                      </h3>

                      <p className="text-[clamp(0.75rem,1.7vh,0.98rem)] leading-relaxed text-[#475569] line-clamp-2 sm:line-clamp-3">
                        {service.tagline}
                      </p>

                      <div className="mt-[clamp(0.6rem,1.8vh,1.25rem)] flex flex-wrap gap-1.5 sm:gap-2">
                        {service.highlights.map((item) => (
                          <span
                            key={item}
                            className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-sm border border-[#E2ECF2] bg-[#F8FAFC] font-mono-tech text-[clamp(0.56rem,1.05vh,0.68rem)] uppercase tracking-[0.14em] text-[#475569]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="mt-[clamp(0.75rem,2.2vh,1.5rem)]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="group inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-sm sm:rounded-md font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-[#041B27] bg-[#0CB8F6] hover:bg-[#062838] hover:text-white transition-colors"
                        >
                          <RollingText text="Explore Service" />
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Right: Framed Service Image Inside Same Bordered Card */}
                    <div className="lg:col-span-6">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group relative h-[clamp(165px,31vh,260px)] sm:h-[clamp(230px,42vh,380px)] lg:h-[clamp(270px,48vh,430px)] w-full rounded-lg overflow-hidden border border-[#E2ECF2] bg-[#041B27] block"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                        <span className="absolute bottom-3 left-3.5 font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-white">
                          {service.badge}
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress Dots */}
        <div className="relative z-10 shrink-0 flex justify-center gap-2.5 sm:gap-3 pt-[clamp(0.65rem,1.8vh,1.25rem)]">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => scrollToService(idx)}
                aria-label={`View service ${idx + 1}: ${service.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-8 bg-[#0284C7]"
                    : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

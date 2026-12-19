"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";

export default function Services({ showViewAll = true }: { showViewAll?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SITE_CONFIG.services[activeIndex] ?? SITE_CONFIG.services[0];

  return (
    <section
      id="services"
      className="py-14 sm:py-20 lg:py-24 bg-white text-[#062838] border-y border-[#E2ECF2]"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Integrated Security & Automation"
            align="left"
            className="mb-0"
          />

          {showViewAll && (
            <Link
              href="/services"
              className="hidden lg:inline-flex group items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white bg-[#062838] hover:bg-[#0CB8F6] hover:text-[#041B27] transition-colors shrink-0"
            >
              <RollingText text="All Services" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </Reveal>

        {/* Mobile Interactive Accordion: Number + Name -> Image + Description */}
        <div className="lg:hidden">
          <div className="rounded-xl border border-[#DCE7EE] overflow-hidden divide-y divide-[#DCE7EE]">
            {SITE_CONFIG.services.map((service, idx) => {
              const num = `0${idx + 1}`;
              const isExpanded = activeIndex === idx;

              return (
                <div
                  key={service.slug}
                  className={`transition-all duration-300 ${
                    isExpanded ? "bg-[#F4F8FB] shadow-md text-[#062838]" : "bg-white text-[#062838]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isExpanded}
                    className={`w-full px-4 py-3.5 flex items-center gap-3 text-left cursor-pointer transition-colors ${
                      isExpanded ? "border-b border-[#DCE7EE]" : "hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] shrink-0 text-[#0284C7]">
                      {num}
                    </span>
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em]">
                      {service.title}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="p-4 space-y-3.5">
                      <Link
                        href={`/services/${service.slug}`}
                        className="block aspect-[16/10] w-full rounded-lg overflow-hidden border border-[#DCE7EE] bg-[#062838]"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </Link>

                      <p className="text-xs text-[#475569] leading-relaxed">
                        {service.tagline}
                      </p>

                      <div>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#062838] hover:text-[#0284C7] transition-colors"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#0284C7]" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Minimal 2-Column Editorial Layout: Number + Title + Description */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[#E2ECF2] border-y border-[#E2ECF2]">
            {SITE_CONFIG.services.map((service, idx) => {
              const num = `0${idx + 1}`;
              const isActive = idx === activeIndex;

              return (
                <Reveal key={service.slug} delay={idx * 65}>
                  <div
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`py-6 px-3 transition-colors ${
                      isActive ? "bg-[#F4F8FB]" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="text-left flex-1 cursor-pointer focus:outline-none"
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#0284C7]">
                            {num}
                          </span>
                        </div>

                        <h3
                          className={`text-xl lg:text-2xl font-semibold tracking-tight transition-colors ${
                            isActive ? "text-[#0284C7]" : "text-[#062838]"
                          }`}
                        >
                          {service.title}
                        </h3>

                        <p className="mt-1.5 text-sm text-[#475569] leading-relaxed max-w-xl">
                          {service.tagline}
                        </p>
                      </button>

                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`Open ${service.title}`}
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors shrink-0 mt-1 ${
                          isActive
                            ? "bg-[#0CB8F6] border-[#0CB8F6] text-[#041B27]"
                            : "bg-white border-[#DCE7EE] text-[#062838] hover:bg-[#0CB8F6] hover:border-[#0CB8F6] hover:text-[#041B27]"
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-xl overflow-hidden border border-[#DCE7EE] bg-white shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#041B27]">
                <img
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/75 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-1 rounded-md bg-[#041B27]/85 border border-white/15 text-[#0CB8F6]">
                  0{activeIndex + 1}
                </div>
              </div>

              <div className="p-6">
                <p className="text-base font-semibold text-[#062838]">
                  {activeService.title}
                </p>
                <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                  {activeService.tagline}
                </p>
                <Link
                  href={`/services/${activeService.slug}`}
                  className="group mt-4 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#0284C7] hover:text-[#062838] transition-colors"
                >
                  <RollingText text="Explore Service" />
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

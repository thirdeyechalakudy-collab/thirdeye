"use client";

import { useEffect, useRef, useState } from "react";
import { Fancybox } from "@fancyapps/ui";
import { Play, Image as ImageIcon, Film, MapPin, Expand } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildFancyboxCaption } from "@/lib/gallery-helpers";

const FILTER_TABS = [
  "All",
  "Photos",
  "Videos",
  "CCTV",
  "Automated Gates",
  "Home Automation",
  "Solar",
] as const;

export default function GalleryView() {
  const [activeTab, setActiveTab] =
    useState<(typeof FILTER_TABS)[number]>("All");
  const containerRef = useRef<HTMLDivElement>(null);

  const items = SITE_CONFIG.gallery.filter((item) => {
    if (activeTab === "All") return true;
    if (activeTab === "Photos") return item.type === "image";
    if (activeTab === "Videos") return item.type === "video";
    return item.category === activeTab;
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    Fancybox.bind(el, "[data-fancybox='full-gallery']", {
      Carousel: {
        infinite: true,
      },
    });
    return () => {
      Fancybox.unbind(el);
    };
  }, [activeTab]);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        {/* Filter Bar (Horizontal Scroll Without Line Wrapping) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 mb-7 sm:mb-9">
          <div className="flex items-center gap-2 overflow-x-auto flex-nowrap pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? "bg-transparent border-[#062838] text-[#062838] font-semibold"
                      : "bg-transparent text-[#475569] border-[#DCE7EE] hover:border-[#0CB8F6] hover:text-[#062838]"
                  }`}
                >
                  {tab === "Photos" && <ImageIcon className="w-3.5 h-3.5 shrink-0" />}
                  {tab === "Videos" && <Film className="w-3.5 h-3.5 shrink-0" />}
                  <span>{tab}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[11px] font-medium text-[#64748B] shrink-0">
            {items.length} installation{items.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Fancybox Media Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 6) * 45}>
              <a
                href={item.src}
                data-fancybox="full-gallery"
                data-caption={buildFancyboxCaption(item)}
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] hover:border-[#0CB8F6] hover:shadow-lg transition-all block text-left"
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-[1.04] transition-transform duration-700"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/88 via-[#041B27]/15 to-[#041B27]/35" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-transparent border border-white/45 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-white">
                  {item.type === "video" ? (
                    <Play className="w-3 h-3 fill-current" />
                  ) : (
                    <ImageIcon className="w-3 h-3" />
                  )}
                  <span>{item.category}</span>
                </div>

                <span className="absolute top-3 right-3 w-7 h-7 rounded-md bg-[#041B27]/75 border border-white/15 text-white/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>

                {item.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="w-11 h-11 rounded-lg bg-[#0CB8F6]/90 text-[#041B27] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </span>
                )}

                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <p className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-1 group-hover:text-[#0CB8F6] transition-colors">
                    {item.title}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/75">
                    <MapPin className="w-3 h-3 text-[#0CB8F6]" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

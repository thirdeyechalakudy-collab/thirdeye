"use client";

import { useState } from "react";
import { Play, Image as ImageIcon, Film, MapPin, Expand } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import { SITE_CONFIG, GalleryItem } from "@/lib/site-config";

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
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items = SITE_CONFIG.gallery.filter((item) => {
    if (activeTab === "All") return true;
    if (activeTab === "Photos") return item.type === "image";
    if (activeTab === "Videos") return item.type === "video";
    return item.category === activeTab;
  });

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        {/* Filter Bar: Image Gallery, Video Gallery & Categories */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-9">
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-[#062838] text-[#0CB8F6]"
                      : "bg-[#F4F8FB] text-[#334155] border border-[#DCE7EE] hover:border-[#0CB8F6]"
                  }`}
                >
                  {tab === "Photos" && <ImageIcon className="w-3.5 h-3.5" />}
                  {tab === "Videos" && <Film className="w-3.5 h-3.5" />}
                  <span>{tab}</span>
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-medium text-[#64748B]">
            Showing {items.length} installation{items.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 6) * 45}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] hover:border-[#0CB8F6] hover:shadow-lg transition-all cursor-pointer block text-left"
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

                <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/90 via-[#041B27]/15 to-transparent" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#041B27]/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#0CB8F6]">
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
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-white/75">
                    <MapPin className="w-3 h-3 text-[#0CB8F6]" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <GalleryLightbox
        item={lightboxItem}
        items={items}
        onClose={() => setLightboxItem(null)}
        onSelect={setLightboxItem}
      />
    </section>
  );
}

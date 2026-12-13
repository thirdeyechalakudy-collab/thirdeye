"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, MapPin, Expand } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import GalleryLightbox from "@/components/ui/GalleryLightbox";
import { SITE_CONFIG, GalleryItem } from "@/lib/site-config";

export default function GalleryPreview() {
  const photos = SITE_CONFIG.gallery.filter((g) => g.type === "image").slice(0, 5);
  const featuredVideo = SITE_CONFIG.gallery.find((g) => g.type === "video");
  const previewItems = featuredVideo ? [...photos, featuredVideo] : photos;

  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 lg:py-20 bg-[#062838] text-white overflow-hidden"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="REAL INSTALLATIONS"
            title="Recent Chalakudy Projects & Site Gallery"
            description="Click any photo or video below to inspect the installation in full detail and connect with the matching service."
            align="left"
            dark
            className="mb-0"
          />

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-[#041B27] bg-[#0CB8F6] hover:bg-[#38BDF8] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {previewItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-[#041B27] block shadow-lg text-left cursor-pointer"
              >
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-[1.04] transition-transform duration-700"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    loading="lazy"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/90 via-[#041B27]/20 to-transparent" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#041B27]/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#0CB8F6]">
                  {item.type === "video" && <Play className="w-3 h-3 fill-current" />}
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
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-white/70">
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
        item={selectedItem}
        items={previewItems}
        onClose={() => setSelectedItem(null)}
        onSelect={setSelectedItem}
      />
    </section>
  );
}

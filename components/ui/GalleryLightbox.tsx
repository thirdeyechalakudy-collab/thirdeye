"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, MapPin, ArrowUpRight } from "lucide-react";
import { GalleryItem, SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_TO_SERVICE: Record<GalleryItem["category"], string> = {
  CCTV: "/services/cctv-systems",
  "Automated Gates": "/services/automated-gates",
  "Home Automation": "/services/home-automation",
  Solar: "/services/solar-solutions",
  Premises: "/contact",
};

interface GalleryLightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export default function GalleryLightbox({
  item,
  items,
  onClose,
  onSelect,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && items.length > 1) {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx !== -1) onSelect(items[(idx + 1) % items.length]);
      }
      if (e.key === "ArrowLeft" && items.length > 1) {
        const idx = items.findIndex((i) => i.id === item.id);
        if (idx !== -1) onSelect(items[(idx - 1 + items.length) % items.length]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);
  const serviceHref = CATEGORY_TO_SERVICE[item.category] ?? "/services";
  const whatsappUrl = getGeneralWhatsAppUrl(
    `Hi ${SITE_CONFIG.name}, I saw "${item.title}" in your gallery and would like a quote for a similar installation.`
  );

  const navigate = (dir: 1 | -1) => {
    if (items.length <= 1 || currentIndex === -1) return;
    onSelect(items[(currentIndex + dir + items.length) % items.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] bg-[#041B27]/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full rounded-xl bg-[#062838] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#0CB8F6]">
              <span>{item.category}</span>
              {currentIndex !== -1 && (
                <span className="text-white/45">
                  • {currentIndex + 1} / {items.length}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              {item.title}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Viewport */}
        <div className="relative bg-black flex items-center justify-center max-h-[68vh] min-h-[260px]">
          {item.type === "video" ? (
            <video
              key={item.src}
              src={item.src}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[68vh] object-contain"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              className="w-full max-h-[68vh] object-contain"
            />
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Previous gallery item"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#041B27]/85 border border-white/15 hover:bg-[#0CB8F6] text-white hover:text-[#041B27] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate(1)}
                aria-label="Next gallery item"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-[#041B27]/85 border border-white/15 hover:bg-[#0CB8F6] text-white hover:text-[#041B27] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Caption & Service Actions */}
        <div className="px-4 sm:px-5 py-3 border-t border-white/10 bg-[#041B27]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-white/75">
            <MapPin className="w-3.5 h-3.5 text-[#0CB8F6]" />
            <span>{item.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={serviceHref}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
            >
              <span>View Service</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-[#041B27] bg-[#0CB8F6] hover:bg-[#38BDF8] transition-colors"
            >
              <span>Enquire Setup</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

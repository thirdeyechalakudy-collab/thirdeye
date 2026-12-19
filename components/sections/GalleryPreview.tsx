"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Fancybox } from "@fancyapps/ui";
import { ArrowUpRight, Play, MapPin, Expand } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildFancyboxCaption } from "@/lib/gallery-helpers";

import "swiper/css";
import "swiper/css/effect-coverflow";

const emptySubscribe = () => () => {};

export default function GalleryPreview() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const swiperRef = useRef<SwiperType | null>(null);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const allItems = SITE_CONFIG.gallery;

  useEffect(() => {
    return () => {
      Fancybox.close();
    };
  }, []);

  const openLightbox = useCallback(
    (startIndex: number) => {
      const swiper = swiperRef.current;
      swiper?.autoplay?.stop();

      const slides = allItems.map((item) => ({
        src: item.src,
        caption: buildFancyboxCaption(item),
        ...(item.type === "video" ? { type: "html5video" as const } : {}),
      }));

      Fancybox.show(slides, {
        startIndex,
        placeFocusBack: false,
        Hash: false,
        Carousel: {
          infinite: true,
        },
        on: {
          destroy: () => {
            const activeSwiper = swiperRef.current;
            if (activeSwiper && !activeSwiper.destroyed) {
              activeSwiper.update();
              activeSwiper.autoplay?.start();
            }
          },
        },
      });
    },
    [allItems]
  );

  return (
    <section
      id="gallery"
      className="py-14 sm:py-20 lg:py-24 bg-white overflow-x-clip"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="PROJECT ARCHIVE"
            title="Verified Installations & Videos"
            align="left"
            className="mb-0"
          />

          <Link
            href="/gallery"
            className="hidden lg:inline-flex group items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white bg-[#062838] hover:bg-[#0CB8F6] hover:text-[#041B27] transition-colors shrink-0"
          >
            <RollingText text="Full Gallery" />
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>

        {/* 3D Coverflow Gallery Slider (All Photos & Videos) */}
        <div className="w-full py-2 sm:py-4">
          {mounted && (
            <Swiper
              modules={[EffectCoverflow, Autoplay]}
              onSwiper={(instance) => {
                swiperRef.current = instance;
              }}
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              loop={true}
              slidesPerView="auto"
              watchSlidesProgress={true}
              observer={true}
              observeParents={true}
              speed={750}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              coverflowEffect={{
                rotate: 14,
                stretch: 0,
                depth: 130,
                modifier: 1.25,
                slideShadows: false,
              }}
              className="w-full !overflow-visible"
            >
              {allItems.map((item, idx) => (
                <SwiperSlide
                  key={item.id}
                  className="!w-[270px] sm:!w-[390px] lg:!w-[460px]"
                >
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      pointerDownPos.current = { x: e.clientX, y: e.clientY };
                    }}
                    onClick={(e) => {
                      if (pointerDownPos.current) {
                        const dx = Math.abs(e.clientX - pointerDownPos.current.x);
                        const dy = Math.abs(e.clientY - pointerDownPos.current.y);
                        pointerDownPos.current = null;
                        if (dx > 8 || dy > 8) return;
                      }
                      openLightbox(idx);
                    }}
                    className="group relative aspect-[3/4] sm:aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#041B27] hover:border-[#0CB8F6] shadow-xl transition-colors block text-left cursor-pointer"
                  >
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover opacity-85"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/88 via-[#041B27]/15 to-[#041B27]/35 pointer-events-none" />

                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-transparent border border-white/45 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-white">
                      {item.type === "video" && <Play className="w-3 h-3 fill-current" />}
                      <span>{item.category}</span>
                    </div>

                    <span className="absolute top-3 right-3 w-7 h-7 rounded-md bg-[#041B27]/75 border border-white/15 text-white/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Expand className="w-3.5 h-3.5" />
                    </span>

                    {item.type === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-11 h-11 rounded-lg bg-[#0CB8F6]/90 text-[#041B27] flex items-center justify-center shadow-lg">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                      </span>
                    )}

                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <p className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-1 group-hover:text-[#0CB8F6] transition-colors">
                        {item.title}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 font-mono-tech text-[10px] text-white/70">
                        <MapPin className="w-3 h-3 text-[#0CB8F6]" />
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </div>
    </section>
  );
}

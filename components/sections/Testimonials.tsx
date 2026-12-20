"use client";

import { useState, useSyncExternalStore } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Star, ChevronLeft, ChevronRight, MapPin, ExternalLink } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/lib/site-config";

import "swiper/css";
import "swiper/css/navigation";

const emptySubscribe = () => () => {};

export default function Testimonials() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <section
      id="testimonials"
      className="py-8 sm:py-14 lg:py-20 bg-white text-[#062838] overflow-x-clip"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-10">
          <SectionHeading title="Testimonials" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Google Maps Rating Card (Uniform Fixed Height) */}
          <Reveal className="lg:col-span-4">
            <div className="h-[250px] sm:h-[270px] rounded-xl bg-white border border-[#DCE7EE] shadow-xs p-6 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>Google Maps Reviews</span>
                </div>

                <div className="mt-3 flex items-center gap-2 sm:gap-2.5 flex-nowrap">
                  <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#062838] leading-none shrink-0">
                    {SITE_CONFIG.googleRating}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#F59E0B] shrink-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-wider text-[#475569] whitespace-nowrap shrink-0">
                    {SITE_CONFIG.googleReviewCount} Verified Clients
                  </span>
                </div>

                <h2 className="mt-3.5 text-lg sm:text-xl font-semibold tracking-tight text-[#062838] leading-snug">
                  Trusted Across Chalakudy
                </h2>
              </div>

              <div className="pt-3.5 border-t border-[#E2ECF2] flex items-center justify-between gap-3">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#062838] hover:text-[#0284C7] transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => swiperInstance?.slidePrev()}
                    className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-[#DCE7EE] hover:bg-[#062838] hover:text-white hover:border-[#062838] flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperInstance?.slideNext()}
                    className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-[#DCE7EE] hover:bg-[#062838] hover:text-white hover:border-[#062838] flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Fixed-Height Clean Quote Slider */}
          <Reveal delay={90} className="lg:col-span-8 min-w-0 flex items-center">
            {mounted && (
              <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={16}
                slidesPerView={1.1}
                onSwiper={setSwiperInstance}
                autoplay={{
                  delay: 5000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  768: { slidesPerView: 2 },
                }}
                className="w-full !overflow-visible lg:!overflow-hidden"
              >
                {SITE_CONFIG.testimonials.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div className="h-[200px] sm:h-[215px] p-5 rounded-xl bg-white border border-[#DCE7EE] hover:border-[#94A3B8] shadow-xs transition-colors flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-0.5 text-[#F59E0B] mb-2.5">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed line-clamp-3">
                          &ldquo;{item.review}&rdquo;
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E2ECF2] flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-[#062838]">
                            {item.name}
                          </p>
                          <p className="font-mono-tech text-[10px] text-[#475569] mt-0.5">
                            {item.role}
                          </p>
                        </div>
                        <span className="font-mono-tech text-[10px] font-medium text-[#64748B]">
                          {item.date}
                        </span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

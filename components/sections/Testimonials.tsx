"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2ECF2] overflow-hidden"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <SectionHeading
            eyebrow="CLIENT REVIEWS (5.0★ GOOGLE & JUSTDIAL)"
            title="What Chalakudy Customers Say"
            description="Verified public feedback highlighting punctual timing, clean cabling, and clear walkthroughs."
            align="left"
            className="mb-0"
          />

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              className="w-9 h-9 rounded-lg border border-[#DCE7EE] hover:border-[#0CB8F6] hover:bg-[#0CB8F6]/10 flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              className="w-9 h-9 rounded-lg border border-[#DCE7EE] hover:border-[#0CB8F6] hover:bg-[#0CB8F6]/10 flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={18}
          slidesPerView={1}
          onSwiper={setSwiperInstance}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {SITE_CONFIG.testimonials.map((item) => (
            <SwiperSlide key={item.id} className="h-auto">
              <div className="h-full p-5 sm:p-6 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] flex flex-col justify-between hover:border-[#0CB8F6]/60 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-0.5 text-[#F59E0B]">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#0CB8F6]/30" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mb-5">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#DCE7EE] flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#062838]">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-[#64748B]">{item.role}</p>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0284C7] bg-[#0CB8F6]/10 px-2 py-0.5 rounded-md shrink-0">
                    {item.date}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

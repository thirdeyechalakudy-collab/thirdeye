"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";

import "swiper/css";
import "swiper/css/navigation";

const emptySubscribe = () => () => {};

export default function FeaturedProducts() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const products = SITE_CONFIG.products;

  return (
    <section
      id="products"
      className="py-14 sm:py-20 lg:py-24 bg-[#F4F8FB] border-b border-[#E2ECF2] overflow-x-clip"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="PRODUCTS"
            title="Featured Products"
            align="left"
            className="mb-0"
          />

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous products"
              className="w-9 h-9 rounded-lg bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] hover:bg-[#0CB8F6]/10 flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next products"
              className="w-9 h-9 rounded-lg bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] hover:bg-[#0CB8F6]/10 flex items-center justify-center text-[#062838] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <Link
              href="/products"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white bg-[#062838] hover:bg-[#0CB8F6] hover:text-[#041B27] transition-colors ml-1"
            >
              <RollingText text="All Products" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {mounted && (
          <Swiper
            modules={[Autoplay, Navigation]}
            onSwiper={setSwiperInstance}
            spaceBetween={14}
            slidesPerView={1.2}
            rewind={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2.2, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 18 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
              1536: { slidesPerView: 5, spaceBetween: 22 },
            }}
            className="w-full !overflow-visible [&_.swiper-wrapper]:items-stretch"
          >
            {products.map((product) => (
              <SwiperSlide key={product.slug} className="!h-auto flex">
                <Link
                  href={`/products/${product.slug}`}
                  className="group w-full h-full rounded-xl bg-white border border-[#DCE7EE] overflow-hidden hover:border-[#0CB8F6] hover:shadow-md transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#062838] border-b border-[#E2ECF2] shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[#0284C7] truncate">
                        {product.category}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold text-[#062838] leading-snug line-clamp-2 min-h-[2.5rem] group-hover:text-[#0284C7] transition-colors">
                        {product.name}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1 pt-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#062838] group-hover:text-[#0284C7] transition-colors">
                      <span>Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { SITE_CONFIG, type HeroMediaAsset } from "@/lib/site-config";
import SplitText from "@/components/ui/SplitText";
import { RollingText } from "@/components/ui/RollingLink";

import "swiper/css";

const emptySubscribe = () => () => {};

function isPlaceholderSrc(src: string): boolean {
  const trimmed = src.trim();
  return !trimmed || trimmed === "/";
}

function resolveIsVideo(asset: HeroMediaAsset): boolean {
  if (isPlaceholderSrc(asset.src)) return false;
  if (/\.(png|jpe?g|webp|avif|gif|svg)(\?|#|$)/i.test(asset.src)) {
    return false;
  }
  if (
    /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(asset.src) ||
    asset.src.includes("/video/")
  ) {
    return true;
  }
  return asset.type === "video";
}

function HeroMediaSlot({
  asset,
  alt,
  className,
  onMediaReady,
}: {
  asset: HeroMediaAsset;
  alt: string;
  className: string;
  onMediaReady?: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  const isVideo = resolveIsVideo(asset);

  useEffect(() => {
    if (isPlaceholderSrc(asset.src) && onMediaReady) {
      onMediaReady();
    }
  }, [asset.src, onMediaReady]);

  useEffect(() => {
    if (!isVideo) return;
    const videoEl = videoRef.current;
    if (videoEl && videoEl.readyState >= 2) {
      const id = requestAnimationFrame(() => {
        setVideoReady(true);
        onMediaReady?.();
      });
      return () => cancelAnimationFrame(id);
    }
  }, [isVideo, asset.src, onMediaReady]);

  if (isPlaceholderSrc(asset.src)) {
    return <div className={`${className} bg-[#041B27]`} />;
  }

  if (isVideo) {
    const handleVideoReady = () => {
      setVideoReady(true);
      onMediaReady?.();
    };

    return (
      <div className={`relative overflow-hidden ${className}`}>
        {asset.poster && (
          <img
            src={asset.poster}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <video
          ref={videoRef}
          src={asset.src}
          poster={asset.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={alt}
          onLoadedMetadata={onMediaReady}
          onLoadedData={handleVideoReady}
          onCanPlay={handleVideoReady}
          onPlaying={handleVideoReady}
          className={`relative z-[1] w-full h-full object-cover object-center transition-opacity duration-300 ${
            asset.poster && !videoReady ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={alt}
      onLoad={onMediaReady}
      className={className}
    />
  );
}

export default function Hero() {
  const { hero } = SITE_CONFIG;
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const readyDispatchedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlide = hero.slides[activeIndex] ?? hero.slides[0];
  const progressPercent = ((activeIndex + 1) / hero.slides.length) * 100;

  const notifyHeroMediaReady = (viewportTarget: "mobile" | "desktop") => {
    if (readyDispatchedRef.current) return;
    if (typeof window === "undefined") return;
    const isDesktop = window.innerWidth >= 1024;
    if (
      (viewportTarget === "desktop" && isDesktop) ||
      (viewportTarget === "mobile" && !isDesktop)
    ) {
      readyDispatchedRef.current = true;
      window.dispatchEvent(new Event("hero-media-ready"));
    }
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      const section = sectionRef.current;
      const media = mediaWrapRef.current;
      const content = contentRef.current;
      if (!section || !media) return;

      const rect = section.getBoundingClientRect();
      const height = rect.height || window.innerHeight || 700;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / height);

      const imageShiftY = progress * 145;
      media.style.transform = `translate3d(0, ${imageShiftY.toFixed(2)}px, 0)`;

      if (content) {
        const textShiftY = -progress * 30;
        const textOpacity = Math.max(0.45, 1 - progress * 0.55);
        content.style.transform = `translate3d(0, ${textShiftY.toFixed(2)}px, 0)`;
        content.style.opacity = textOpacity.toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const ensureActiveVideoPlaying = (swiper: SwiperType) => {
    const activeSlideEl = swiper.slides?.[swiper.activeIndex];
    if (!activeSlideEl) return;
    const videos = activeSlideEl.querySelectorAll("video");
    videos.forEach((videoEl) => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    });
  };

  const firstSlide = hero.slides[0];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full min-h-[520px] h-[88svh] lg:h-screen lg:min-h-[680px] flex items-end overflow-hidden rounded-b-xl lg:rounded-b-none bg-[#041B27] text-white"
    >
      {/* Full-Bleed Hero Slider (Exact Video or Image Without Poster Fallback Before Load) */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={mediaWrapRef}
          className="absolute inset-x-0 -top-40 -bottom-8 will-change-transform"
        >
          {mounted ? (
            <Swiper
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
                ensureActiveVideoPlaying(swiper);
              }}
              slidesPerView={1}
              loop={true}
              speed={850}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              className="hero-swiper w-full h-full"
            >
              {hero.slides.map((slide, idx) => (
                <SwiperSlide key={slide.id} className="relative w-full h-full">
                  <HeroMediaSlot
                    asset={slide.mobile}
                    alt={slide.alt}
                    onMediaReady={
                      idx === 0
                        ? () => notifyHeroMediaReady("mobile")
                        : undefined
                    }
                    className="w-full h-full object-cover object-center lg:hidden"
                  />
                  <HeroMediaSlot
                    asset={slide.desktop}
                    alt={slide.alt}
                    onMediaReady={
                      idx === 0
                        ? () => notifyHeroMediaReady("desktop")
                        : undefined
                    }
                    className="hidden lg:block w-full h-full object-cover object-center"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <>
              <HeroMediaSlot
                asset={firstSlide.mobile}
                alt={firstSlide.alt}
                onMediaReady={() => notifyHeroMediaReady("mobile")}
                className="w-full h-full object-cover object-center lg:hidden"
              />
              <HeroMediaSlot
                asset={firstSlide.desktop}
                alt={firstSlide.alt}
                onMediaReady={() => notifyHeroMediaReady("desktop")}
                className="hidden lg:block w-full h-full object-cover object-center"
              />
            </>
          )}
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/70 via-black/28 to-black/35 pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none" />
      </div>

      {/* Bottom Data (Left: Subheading + Highlighted Heading + Description + Buttons, Right: Bare Prev/Next & Counter) */}
      <div
        ref={contentRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-28 pb-12 sm:pb-16 lg:pb-20 will-change-transform pointer-events-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
          <div
            key={activeSlide.id}
            className="max-w-4xl flex flex-col items-start text-left"
          >
            <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-white/95 mb-3.5 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0CB8F6]" />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="text-[clamp(2.1rem,8.8vw,3rem)] sm:text-[54px] lg:text-[68px] xl:text-[78px] font-semibold tracking-tight leading-[1.2] text-white">
              <SplitText
                text={activeSlide.headlineLine1}
                animateOnMount
                staggerMs={18}
                className="whitespace-nowrap"
              />
              <br />
              <SplitText
                text={activeSlide.headlineLine2}
                animateOnMount
                delay={220}
                staggerMs={18}
                className="whitespace-nowrap text-[#0CB8F6]"
              />
            </h1>

            <p className="mt-4 sm:mt-5 text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-xl line-clamp-2">
              {activeSlide.description}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3 pointer-events-auto">
              <Link
                href={activeSlide.ctaHref}
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-sm sm:rounded-md font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-[#041B27] bg-[#0CB8F6] hover:bg-[#38BDF8] transition-colors"
              >
                <RollingText text={activeSlide.ctaLabel} />
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-3 rounded-sm sm:rounded-md font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-white bg-white/12 hover:bg-white/20 border border-white/30 backdrop-blur-md transition-colors"
              >
                <RollingText text={hero.secondaryCta} />
              </Link>
            </div>
          </div>

          {/* Right: Minimal Slide Counter + Normal Unbordered Prev/Next Arrows */}
          <div className="flex items-center gap-3.5 sm:gap-5 sm:pr-14 lg:pr-16 pointer-events-auto">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-medium tracking-[0.18em]">
              <span className="text-white">0{activeIndex + 1}</span>
              <span className="relative w-12 sm:w-16 h-px bg-white/30 overflow-hidden">
                <span
                  className="absolute inset-y-0 left-0 bg-white transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </span>
              <span className="text-white/55">0{hero.slides.length}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous slide"
                className="p-1.5 text-white/75 hover:text-white bg-transparent transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next slide"
                className="p-1.5 text-white/75 hover:text-white bg-transparent transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

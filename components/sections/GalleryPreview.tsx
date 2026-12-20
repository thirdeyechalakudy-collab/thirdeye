"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RollingText } from "@/components/ui/RollingLink";

const FEATURED_GALLERY = [
  {
    id: "koesia-1",
    heading: "Verified Villa CCTV",
    src: "/images/11.webp",
    alt: "Modern villa CCTV coverage installed in Chalakudy",
  },
  {
    id: "koesia-2",
    heading: "Automated Gate Drives",
    src: "/images/39.webp",
    alt: "Motorized dual-swing driveway gate installation in Chalakudy",
  },
  {
    id: "koesia-3",
    heading: "Perimeter Security",
    src: "/images/10.webp",
    alt: "Outdoor architectural bullet camera setup by Third Eye Security Systems",
  },
  {
    id: "koesia-4",
    heading: "Video Intercom Systems",
    src: "/images/36.webp",
    alt: "Video door phone intercom installation in Chalakudy",
  },
  {
    id: "koesia-5",
    heading: "Rooftop Solar Backup",
    src: "/images/2.webp",
    alt: "Tiled roof solar panel installation in Chalakudy",
  },
] as const;

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

export default function GalleryPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLImageElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastActive = 0;

    const updateScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, rect.height - vh);
      const progress = clamp(-rect.top / maxScroll, 0, 1);
      const totalTransitions = FEATURED_GALLERY.length - 1;
      const timeline = progress * totalTransitions;

      const nextActive = Math.min(
        FEATURED_GALLERY.length - 1,
        Math.floor(timeline + 0.45)
      );
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActiveIndex(nextActive);
      }

      FEATURED_GALLERY.forEach((_, idx) => {
        const layer = layerRefs.current[idx];
        const media = mediaRefs.current[idx];
        const dim = dimRefs.current[idx];
        if (!layer || !media) return;

        if (idx === 0) {
          const exitT = clamp(timeline, 0, 1);
          const scale = 1.03 - exitT * 0.03;
          const driftY = -exitT * 24;
          media.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          if (dim) dim.style.opacity = (0.2 * exitT).toFixed(3);
          return;
        }

        const enterT = clamp(timeline - (idx - 1), 0, 1);
        const exitT =
          idx < FEATURED_GALLERY.length - 1
            ? clamp(timeline - idx, 0, 1)
            : 0;

        const topClip = (1 - enterT) * 100;
        layer.style.clipPath = `inset(${topClip.toFixed(2)}% 0 0 0)`;

        const scale = 1.09 - enterT * 0.09;
        const driftY = -exitT * 24;
        media.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        if (dim) dim.style.opacity = (0.2 * exitT).toFixed(3);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentItem = FEATURED_GALLERY[activeIndex] ?? FEATURED_GALLERY[0];
  const progressPercent = ((activeIndex + 1) / FEATURED_GALLERY.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative h-[380vh] sm:h-[420vh] lg:h-[480vh] bg-white text-[#062838]"
    >
      {/* Sticky Full-Viewport Container: Header Above, Blank Image Middle, Title Below */}
      <div className="sticky top-0 h-[100svh] sm:h-screen w-full flex flex-col justify-between bg-white pt-20 sm:pt-24 pb-4 sm:pb-6">
        {/* Top Row Above Image: Subheading, Heading ('Our Gallery') & Underlined View Full Gallery */}
        <div className="shrink-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#0284C7]">
                Gallery
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#062838] leading-tight">
                Our Gallery
              </h2>
            </div>

            <Link
              href="/gallery"
              className="group inline-flex items-center gap-1.5 sm:gap-2 pb-1 border-b border-[#062838] hover:border-[#0284C7] font-mono-tech text-[10px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#062838] hover:text-[#0284C7] transition-colors shrink-0"
            >
              <RollingText text="View Full Gallery" />
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Middle Row: 100% Blank Clean Full-Bleed Image Transition Container */}
        <div className="flex-1 min-h-0 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative w-full h-full overflow-hidden rounded-lg sm:rounded-xl bg-[#041B27]">
            {FEATURED_GALLERY.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  layerRefs.current[idx] = el;
                }}
                style={
                  idx === 0
                    ? undefined
                    : { clipPath: "inset(100% 0 0 0)", willChange: "clip-path" }
                }
                className="absolute inset-0 overflow-hidden"
              >
                <img
                  ref={(el) => {
                    mediaRefs.current[idx] = el;
                  }}
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center will-change-transform"
                  style={{
                    transform: idx === 0 ? "scale(1.03)" : "scale(1.09)",
                  }}
                />
                <div
                  ref={(el) => {
                    dimRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 bg-black pointer-events-none opacity-0"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row Below Image: Active Image Name (Left) & Hero-Style Frame Indicator (Right) */}
        <div className="shrink-0 container mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 sm:pt-4">
          <div className="flex items-center justify-between gap-4 pr-14 sm:pr-16">
            <p
              key={currentItem.id}
              className="text-sm sm:text-base font-medium tracking-tight text-[#062838] truncate"
            >
              {currentItem.heading}
            </p>

            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-medium tracking-[0.18em] shrink-0">
              <span className="text-[#062838] font-semibold">
                0{activeIndex + 1}
              </span>
              <span className="relative w-12 sm:w-16 h-px bg-[#CBD5E1] overflow-hidden">
                <span
                  className="absolute inset-y-0 left-0 bg-[#0284C7] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </span>
              <span className="text-[#94A3B8]">0{FEATURED_GALLERY.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

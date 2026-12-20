import Reveal from "@/components/ui/Reveal";

const HIGHLIGHTS = [
  {
    num: "01",
    title: "Clean Concealed Wiring",
    caption: "Neat conduits & weatherproof finish",
  },
  {
    num: "02",
    title: "Foxtek Gate Systems",
    caption: "Motorized sliding & swing drives",
  },
  {
    num: "03",
    title: "5.0★ Chalakudy Trust",
    caption: "56+ verified Google reviews",
  },
  {
    num: "04",
    title: "End-to-End Service",
    caption: "Sales, setup & prompt support",
  },
] as const;

export default function WhatWeDo() {
  return (
    <section
      id="overview"
      className="py-12 sm:py-16 lg:py-20 bg-white text-[#062838]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Subheading, Heading, Short Intro & 4 Small Points */}
          <Reveal className="lg:col-span-7">
            <span className="font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#0284C7]">
              WHY THIRD EYE
            </span>

            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[42px] font-semibold tracking-tight text-[#062838] leading-[1.15]">
              Third Eye Security builds it to last.
            </h2>

            <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-base text-[#475569] leading-relaxed max-w-xl">
              Led by Nirmal Wilson in Chalakudy, we handle complete site survey, clean installation, and responsive after-sales service across homes and businesses.
            </p>

            {/* 4 Compact Highlights */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.num}
                  className="p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border border-[#E2ECF2] hover:border-[#0CB8F6]/60 transition-colors"
                >
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0284C7]">
                    {item.num}
                  </span>
                  <h3 className="mt-1 text-xs sm:text-sm font-semibold text-[#062838] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[#64748B] leading-snug">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Dedicated SVG Showcase Slot (Mobile & Laptop Responsive) */}
          <Reveal delay={100} className="lg:col-span-5">
            <div className="w-full max-w-md lg:max-w-none mx-auto">
              <img
                src="/images/security-architecture.svg"
                alt="Third Eye Security Systems integrated CCTV, gate automation, smart VDP and solar architecture"
                className="w-full h-auto rounded-xl border border-[#E2ECF2] shadow-xs"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

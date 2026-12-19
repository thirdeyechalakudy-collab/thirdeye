import Link from "next/link";
import { Sliders, ShieldCheck, Cpu, Headphones, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

const ICON_MAP = {
  Sliders,
  ShieldCheck,
  Cpu,
  Headphones,
} as const;

export default function WhyChooseUs() {
  const { whyChooseUs } = SITE_CONFIG;

  return (
    <section className="py-14 sm:py-18 lg:py-22 bg-[#F4F8FB] border-t border-[#E2ECF2]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-9 sm:mb-12">
          <SectionHeading
            eyebrow={whyChooseUs.eyebrow}
            title={whyChooseUs.heading}
            align="left"
            className="mb-0"
          />

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white bg-[#062838] hover:bg-[#0CB8F6] hover:text-[#041B27] transition-colors shrink-0"
          >
            <span>Book Site Inspection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {whyChooseUs.benefits.map((benefit, idx) => {
              const Icon = ICON_MAP[benefit.iconName];
              return (
                <Reveal key={benefit.id} delay={idx * 70}>
                  <div className="h-full p-5 sm:p-6 rounded-xl bg-white border border-[#DCE7EE] hover:border-[#CBD5E1] shadow-xs transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-[#F4F8FB] border border-[#E2ECF2] text-[#062838] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#062838]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="scale" delay={140} className="lg:col-span-5">
            <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] shadow-sm">
              <img
                src={whyChooseUs.image}
                alt="Multi-camera split-screen CCTV monitoring configured by Third Eye Security Systems"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.18em] text-[#0CB8F6]">
                  Verified Workmanship
                </p>
                <p className="text-xs sm:text-sm font-medium mt-1 text-white/95">
                  Clean multi-camera monitoring &amp; thorough walkthroughs on every site
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

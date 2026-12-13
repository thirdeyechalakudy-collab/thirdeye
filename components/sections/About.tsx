import { CheckCircle2, MapPin, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

export default function About() {
  const { about } = SITE_CONFIG;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.heading}
              description={about.description}
              align="left"
              className="mb-0"
            />

            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {about.extendedDescription}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-lg bg-[#F4F8FB] border border-[#DCE7EE]"
                >
                  <p className="text-base sm:text-lg font-semibold text-[#062838]">
                    {stat.value}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-medium text-[#64748B] mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              {about.valuePoints.map((point) => (
                <div
                  key={point.title}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#062838]">
                      {point.title}
                    </h3>
                    <p className="text-xs text-[#475569] mt-0.5 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="scale" delay={120} className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] shadow-lg">
              <img
                src={about.image}
                alt="Third Eye Security Systems office premises on Aryankala Canal Rd Bypass, Chalakudy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#0CB8F6]" />
                  <span>{SITE_CONFIG.shortAddress}</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#041B27]/85 border border-white/15 text-[10px] font-semibold text-[#FBBF24]">
                  <Star className="w-3 h-3 fill-current" />
                  5.0 Rated
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838]">
                <img
                  src={about.signboardImage}
                  alt="Third Eye Security Systems Chalakudy signboard showing contact numbers and services"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-[#062838] text-white border border-[#0CB8F6]/25 h-full flex flex-col justify-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0CB8F6]">
                  Independent Chalakudy Office
                </p>
                <h3 className="text-sm sm:text-base font-semibold mt-1">
                  Proprietor: {SITE_CONFIG.proprietor}
                </h3>
                <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                  Serving Chalakudy and nearby residential and commercial sites directly from near St. James Hospital since {SITE_CONFIG.activeSince}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

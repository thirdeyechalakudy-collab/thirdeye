import Link from "next/link";
import { ArrowRight, Camera, DoorOpen, Cpu, Sun } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

const ICON_MAP = {
  Camera,
  DoorOpen,
  Cpu,
  Sun,
} as const;

export default function Services({ showViewAll = true }: { showViewAll?: boolean }) {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-[#F4F8FB] border-y border-[#E2ECF2]"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="OUR CORE SERVICES"
            title="Integrated Security, Gate Automation & Solar"
            description="Engineered solutions for residential villas and commercial properties across Chalakudy & nearby areas."
            align="left"
            className="mb-0"
          />

          {showViewAll && (
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>All Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
            </Link>
          )}
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SITE_CONFIG.services.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.slug} delay={idx * 80}>
                <article className="group h-full rounded-xl bg-white border border-[#DCE7EE] overflow-hidden hover:border-[#0CB8F6] hover:shadow-lg transition-all duration-300 flex flex-col">
                  <Link
                    href={`/services/${service.slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-[#062838] block"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/80 via-[#041B27]/15 to-transparent" />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#041B27]/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#0CB8F6]">
                      <Icon className="w-3 h-3" />
                      <span>{service.badge}</span>
                    </div>
                  </Link>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#062838] tracking-tight group-hover:text-[#0284C7] transition-colors">
                        <Link href={`/services/${service.slug}`}>
                          {service.title}
                        </Link>
                      </h3>

                      <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {service.innerServices.map((inner) => (
                          <Link
                            key={inner.slug}
                            href={`/services/${service.slug}/${inner.slug}`}
                            className="inline-flex items-center text-[10px] sm:text-[11px] font-medium text-[#062838] bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] hover:text-[#0284C7] px-2.5 py-1 rounded-md transition-colors"
                          >
                            {inner.title}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E2ECF2] flex items-center justify-between">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#062838] hover:text-[#0284C7] transition-colors"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6] transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

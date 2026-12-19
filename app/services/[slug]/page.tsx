import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Reveal from "@/components/ui/Reveal";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return SITE_CONFIG.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SITE_CONFIG.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SITE_CONFIG.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const whatsappUrl = getGeneralWhatsAppUrl(
    `Hi ${SITE_CONFIG.name}, I would like a quote for ${service.title} in Chalakudy.`
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title={service.title}
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Service Overview */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Reveal className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#0284C7]">
                  <span className="w-5 h-px bg-[#0CB8F6]" />
                  <span>{service.badge}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold text-[#062838] tracking-tight leading-[1.15]">
                  {service.tagline}
                </h2>

                <p className="text-sm text-[#475569] leading-relaxed">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {service.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] text-xs font-medium text-[#062838]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#062838]/75 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span>Request Quote</span>
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#062838] bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal direction="scale" delay={120} className="lg:col-span-6">
                <div className="h-64 sm:h-80 lg:h-[380px] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#F4F8FB] shadow-sm">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Inner Services List (Fixed-Height object-cover Cards) */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F4F8FB] border-t border-[#E2ECF2]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-8 sm:mb-10">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#0284C7]">
                <span className="w-5 h-px bg-[#0CB8F6]" />
                <span>Solutions Under {service.title}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#062838] mt-1.5 tracking-tight">
                {service.innerServices.length} Specialized Systems
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {service.innerServices.map((inner, idx) => (
                <Reveal key={inner.slug} delay={idx * 65}>
                  <article className="group h-full rounded-xl bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] overflow-hidden hover:shadow-md transition-all flex flex-col">
                    <Link
                      href={`/services/${service.slug}/${inner.slug}`}
                      className="block h-48 sm:h-52 w-full bg-[#F4F8FB] border-b border-[#E2ECF2] overflow-hidden shrink-0"
                    >
                      <img
                        src={inner.image}
                        alt={inner.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                        loading="lazy"
                      />
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-[#0284C7]">
                          System 0{idx + 1}
                        </p>
                        <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors leading-snug">
                          <Link href={`/services/${service.slug}/${inner.slug}`}>
                            {inner.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
                          {inner.tagline}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E2ECF2]">
                        <Link
                          href={`/services/${service.slug}/${inner.slug}`}
                          className="group/link inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#062838] hover:text-[#0284C7] transition-colors"
                        >
                          <RollingText text="Specifications" />
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

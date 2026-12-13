import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Reveal from "@/components/ui/Reveal";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return SITE_CONFIG.services.map((s) => ({ slug: s.slug }));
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
    description: service.tagline,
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
          subtitle={service.tagline}
          image={service.image}
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Service Overview */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <Reveal className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                  <span className="w-5 h-px bg-[#0CB8F6]" />
                  <span>{service.badge}</span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#062838] tracking-tight leading-[1.2]">
                  Engineered for Homes &amp; Businesses in Chalakudy
                </h2>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {service.description}
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {service.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 p-3 rounded-lg bg-[#F4F8FB] border border-[#DCE7EE] text-xs font-semibold text-[#062838]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span>Request Quote</span>
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#062838] bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal direction="scale" delay={120} className="lg:col-span-6">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] shadow-lg">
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

        {/* Inner Services List */}
        <section className="py-12 sm:py-16 bg-[#F4F8FB] border-t border-[#E2ECF2]">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <Reveal className="mb-7 sm:mb-9">
              <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                <span className="w-5 h-px bg-[#0CB8F6]" />
                <span>Specialized Solutions Under {service.title}</span>
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#062838] mt-1.5">
                Explore {service.innerServices.length} Inner Services
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {service.innerServices.map((inner, idx) => (
                <Reveal key={inner.slug} delay={idx * 70}>
                  <article className="group h-full rounded-xl bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] overflow-hidden hover:shadow-lg transition-all flex flex-col sm:flex-row">
                    <Link
                      href={`/services/${service.slug}/${inner.slug}`}
                      className="sm:w-2/5 aspect-[16/10] sm:aspect-auto bg-[#062838] overflow-hidden shrink-0 block"
                    >
                      <img
                        src={inner.image}
                        alt={inner.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      />
                    </Link>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors">
                          <Link href={`/services/${service.slug}/${inner.slug}`}>
                            {inner.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                          {inner.tagline}
                        </p>
                      </div>

                      <Link
                        href={`/services/${service.slug}/${inner.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#062838] hover:text-[#0284C7] transition-colors"
                      >
                        <span>View Specifications</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
                      </Link>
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

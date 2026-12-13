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
  return SITE_CONFIG.services.flatMap((service) =>
    service.innerServices.map((inner) => ({
      slug: service.slug,
      innerSlug: inner.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; innerSlug: string }>;
}): Promise<Metadata> {
  const { slug, innerSlug } = await params;
  const service = SITE_CONFIG.services.find((s) => s.slug === slug);
  const inner = service?.innerServices.find((i) => i.slug === innerSlug);
  if (!service || !inner) return { title: "Service Not Found" };
  return {
    title: `${inner.title} — ${service.title}`,
    description: inner.tagline,
  };
}

export default async function InnerServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string; innerSlug: string }>;
}) {
  const { slug, innerSlug } = await params;
  const service = SITE_CONFIG.services.find((s) => s.slug === slug);
  const inner = service?.innerServices.find((i) => i.slug === innerSlug);
  if (!service || !inner) notFound();

  const siblings = service.innerServices.filter((i) => i.slug !== inner.slug);
  const whatsappUrl = getGeneralWhatsAppUrl(
    `Hi ${SITE_CONFIG.name}, I would like details and pricing for ${inner.title} (${service.title}).`
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title={inner.title}
          subtitle={inner.tagline}
          image={inner.image}
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title, href: `/services/${service.slug}` },
            { label: inner.title },
          ]}
        />

        <section className="py-12 sm:py-16 bg-white">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <Reveal className="lg:col-span-6 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                    <span className="w-5 h-px bg-[#0CB8F6]" />
                    <span>{service.title}</span>
                  </span>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#062838] mt-2 leading-[1.2]">
                    Overview &amp; Technical Capabilities
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {inner.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                    Key Features Included
                  </h3>
                  {inner.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F4F8FB] border border-[#DCE7EE]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[#062838]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-2">
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {inner.idealFor.map((useCase) => (
                      <span
                        key={useCase}
                        className="px-3 py-1 rounded-md bg-[#062838] text-white text-[11px] font-medium"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span>Enquire on WhatsApp</span>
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

              <Reveal direction="scale" delay={120} className="lg:col-span-6 space-y-5">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#062838] shadow-lg">
                  <img
                    src={inner.image}
                    alt={inner.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE]">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#062838] mb-3">
                    Technical Specifications
                  </h3>
                  <div className="divide-y divide-[#DCE7EE]">
                    {inner.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="font-medium text-[#64748B]">
                          {spec.label}
                        </span>
                        <span className="font-semibold text-[#062838] text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Related Inner Services */}
        <section className="py-12 sm:py-16 bg-[#F4F8FB] border-t border-[#E2ECF2]">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <h2 className="text-lg sm:text-xl font-semibold text-[#062838] mb-5">
              Other Options in {service.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {siblings.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${service.slug}/${item.slug}`}
                  className="group p-4 sm:p-5 rounded-xl bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                    <span>Inspect Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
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

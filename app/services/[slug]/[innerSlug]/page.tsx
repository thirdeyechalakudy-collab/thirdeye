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
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title, href: `/services/${service.slug}` },
            { label: inner.title },
          ]}
        />

        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: Capabilities & Applications */}
              <Reveal className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#0284C7]">
                    <span className="w-5 h-px bg-[#0CB8F6]" />
                    <span>{service.title}</span>
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#062838] mt-2 tracking-tight leading-[1.15]">
                    {inner.tagline}
                  </h2>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {inner.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
                    Key Capabilities
                  </h3>
                  {inner.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#062838]/75 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[#062838]">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B] mb-2.5">
                    Ideal Applications
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {inner.idealFor.map((useCase) => (
                      <span
                        key={useCase}
                        className="px-3 py-1.5 rounded-lg bg-[#F4F8FB] border border-[#DCE7EE] text-[#062838] text-xs font-medium"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span>Enquire on WhatsApp</span>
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

              {/* Right: Fixed-Height Service Photo & Technical Specs */}
              <Reveal direction="scale" delay={120} className="lg:col-span-6 space-y-5">
                <div className="h-64 sm:h-80 lg:h-[380px] w-full rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#F4F8FB] shadow-sm">
                  <img
                    src={inner.image}
                    alt={inner.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE]">
                  <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] text-[#0284C7] mb-3.5">
                    Technical Specifications
                  </h3>
                  <div className="divide-y divide-[#DCE7EE]">
                    {inner.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#64748B]">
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

        {/* Related Inner Services (Fixed-Height object-cover Cards) */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F4F8FB] border-t border-[#E2ECF2]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#062838] mb-6 tracking-tight">
              More Under {service.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {siblings.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${service.slug}/${item.slug}`}
                  className="group h-full rounded-xl bg-white border border-[#DCE7EE] hover:border-[#0CB8F6] overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="h-44 sm:h-48 w-full bg-[#F4F8FB] border-b border-[#E2ECF2] overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
                        {item.tagline}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#062838] group-hover:text-[#0284C7] transition-colors">
                      <RollingText text="Specifications" />
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
                    </span>
                  </div>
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

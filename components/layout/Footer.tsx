import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#041B27] text-white pt-12 sm:pt-16 pb-7 border-t border-white/10">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-[#062838] p-1 border border-[#0CB8F6]/30 flex items-center justify-center shrink-0">
                <img
                  src="/logo/logo2.png"
                  alt="Third Eye Security Systems logo"
                  className="w-full h-full object-contain rounded-sm"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-lg tracking-tight text-white leading-none">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-[#0CB8F6] mt-1">
                  {SITE_CONFIG.subtitle}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
              Trusted residential and commercial supplier for CCTV surveillance, Foxtek automated gates, smart home panels, and rooftop solar systems in Chalakudy.
            </p>

            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-white/8 hover:bg-white/15 border border-white/15 transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3 text-[#0CB8F6]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4">
            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0CB8F6]">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="hover:text-[#0CB8F6] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0CB8F6]">
                Divisions
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-white/70">
                {SITE_CONFIG.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#0CB8F6] transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0CB8F6]">
              Chalakudy Office
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0CB8F6] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0CB8F6] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay} ({SITE_CONFIG.proprietor})
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0CB8F6] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0CB8F6] shrink-0 mt-0.5" />
                <div>
                  <p>{SITE_CONFIG.hours.weekdays}</p>
                  <p className="text-white/55">{SITE_CONFIG.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/50">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}, Chalakudy. All rights reserved.
          </p>
          <p>Proprietor: {SITE_CONFIG.proprietor} • 5.0 Rated on Google Maps</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink, ChevronDown } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import RollingLink, { RollingText } from "@/components/ui/RollingLink";

const WORDMARK_GROUPS = ["THIRD", "EYE", "SECURITY", "SYSTEMS"].reduce<
  { word: string; chars: { ch: string; delayMs: number }[] }[]
>((groups, word) => {
  const prevCount = groups.reduce((acc, g) => acc + g.chars.length, 0);
  groups.push({
    word,
    chars: word.split("").map((ch, idx) => ({
      ch,
      delayMs: (prevCount + idx) * 85,
    })),
  });
  return groups;
}, []);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openAccordion, setOpenAccordion] = useState<
    "menus" | "services" | "location" | "contact" | null
  >("menus");

  const toggleAccordion = (
    key: "menus" | "services" | "location" | "contact"
  ) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="relative overflow-hidden bg-[#041B27] text-white pt-10 sm:pt-14 lg:pt-16 pb-0 lg:pb-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Mobile & Tablet (< 1024px) Single-Line Brand + Accordion List */}
        <div className="lg:hidden pb-8">
          <Link href="/" className="inline-flex items-center justify-center w-full gap-2.5 sm:gap-3 mb-6">
            <div className="w-20 h-20  rounded-lg bg-[#062838] p-1.5 border border-[#0CB8F6]/35 flex items-center justify-center shrink-0">
              <img
                src="/logo/logo2.png"
                alt="Third Eye Security Systems logo"
                className="w-full h-full object-contain rounded-sm"
              />
            </div>
            {/* <span className="font-semibold text-[13px] sm:text-base tracking-tight uppercase leading-none whitespace-nowrap text-white">
              {SITE_CONFIG.shortName}{" "}
              <span className="text-[#0CB8F6]">{SITE_CONFIG.subtitle}</span>
            </span> */}
          </Link>

          <div className="divide-y divide-white/25">
            {/* Menus Accordion (Open by Default, 2-Column Grid) */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("menus")}
                aria-expanded={openAccordion === "menus"}
                className="w-full py-3.5 flex items-center justify-between text-left text-sm sm:text-base font-medium text-white cursor-pointer"
              >
                <span>Menus</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/90 transition-transform duration-200 ${
                    openAccordion === "menus" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "menus" && (
                <ul className="pb-4 pt-1 grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/75">
                  {SITE_CONFIG.navLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="block hover:text-[#0CB8F6] transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("services")}
                aria-expanded={openAccordion === "services"}
                className="w-full py-3.5 flex items-center justify-between text-left text-sm sm:text-base font-medium text-white cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/90 transition-transform duration-200 ${
                    openAccordion === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "services" && (
                <ul className="pb-4 pt-1 space-y-2.5 text-xs sm:text-sm text-white/75">
                  {SITE_CONFIG.services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="block hover:text-[#0CB8F6] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Location Accordion */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("location")}
                aria-expanded={openAccordion === "location"}
                className="w-full py-3.5 flex items-center justify-between text-left text-sm sm:text-base font-medium text-white cursor-pointer"
              >
                <span>Location</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/90 transition-transform duration-200 ${
                    openAccordion === "location" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "location" && (
                <div className="pb-4 pt-1 space-y-2.5 text-xs sm:text-sm text-white/75">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0CB8F6] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0CB8F6] shrink-0 mt-0.5" />
                    <div>
                      <p>{SITE_CONFIG.hours.weekdays}</p>
                      <p className="text-white/55">{SITE_CONFIG.hours.sunday}</p>
                    </div>
                  </div>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0CB8F6] hover:underline pt-1"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Contact Us Accordion */}
            <div>
              <button
                type="button"
                onClick={() => toggleAccordion("contact")}
                aria-expanded={openAccordion === "contact"}
                className="w-full py-3.5 flex items-center justify-between text-left text-sm sm:text-base font-medium text-white cursor-pointer"
              >
                <span>Contact Us</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/90 transition-transform duration-200 ${
                    openAccordion === "contact" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openAccordion === "contact" && (
                <div className="pb-4 pt-1 space-y-2.5 text-xs sm:text-sm text-white/75">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0CB8F6] shrink-0" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#0CB8F6] shrink-0" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pt-1 text-xs font-medium text-[#25D366] hover:underline"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop (lg+): Exact Original Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 pb-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-[#062838] p-1.5 border border-[#0CB8F6]/35 flex items-center justify-center shrink-0">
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
                <span className="font-mono-tech text-[9px] font-medium tracking-[0.22em] uppercase text-[#0CB8F6] mt-1">
                  {SITE_CONFIG.subtitle}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-sm">
              Sales, installation, configuration &amp; service across CCTV, Foxtek gates, shutters, curtains, VDP, boom barriers, dock equipment &amp; rooftop solar.
            </p>

          

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
                <RollingText text="WhatsApp" />
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-white bg-white/8 hover:bg-[#0CB8F6] hover:text-[#041B27] border border-white/15 hover:border-[#0CB8F6] transition-colors"
              >
                <RollingText text="Directions" />
                <ExternalLink className="w-3 h-3 text-[#0CB8F6] group-hover:text-[#041B27]" />
              </a>
            </div>
          </div>

          {/* 2-Column Mobile Grid: Menus & Services */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:gap-10">
            {/* Menus */}
            <div className="space-y-4">
              <h4 className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.2em] text-[#0CB8F6]">
                Menus
              </h4>
              <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/75">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.name}>
                    <RollingLink
                      href={link.href}
                      label={link.name}
                      className="hover:text-[#0CB8F6] transition-colors"
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h4 className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.2em] text-[#0CB8F6]">
                Services
              </h4>
              <ul className="space-y-2.5 text-[13px] sm:text-sm text-white/75">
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

          {/* Chalakudy Office */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.2em] text-[#0CB8F6]">
              Chalakudy Office
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/75">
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
                  {SITE_CONFIG.phoneDisplay}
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

      </div>

      {/* Full-Width Responsive Animated Architectural Wordmark (px-4 Mobile, px-6 Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full px-4 sm:px-6 pb-6 sm:py-12 lg:py-10 relative z-10 overflow-x-clip"
      >
        <div
          style={{ containerType: "inline-size" }}
          className="w-full flex justify-center"
        >
          <span className="inline-flex items-center justify-center gap-x-[0.24em] font-semibold tracking-[-0.03em] leading-none whitespace-nowrap text-[6.05cqw] py-[0.2em]">
            {WORDMARK_GROUPS.map((group) => (
              <span key={group.word} className="inline-flex whitespace-nowrap">
                {group.chars.map((item, idx) => (
                  <span
                    key={`${group.word}-${idx}`}
                    className="footer-wave-char"
                    style={{ animationDelay: `${item.delayMs}ms` }}
                  >
                    {item.ch}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Bottom Copyright & ZYWEBS Credit Row */}
        <div className="border-t border-white/10 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-[10.5px] sm:text-xs uppercase tracking-[0.04em] sm:tracking-[0.12em] text-white/60 text-center sm:text-left">
          <p className="whitespace-nowrap">
            &copy; {currentYear} {SITE_CONFIG.name} &bull; {SITE_CONFIG.proprietor}
          </p>
          <p className="whitespace-nowrap">
            Designed &amp; Developed by{" "}
            <a
              href="https://zywebs.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 hover:text-[#0CB8F6] underline underline-offset-4 decoration-white/30 hover:decoration-[#0CB8F6] transition-colors font-semibold"
            >
              ZYWEBS
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

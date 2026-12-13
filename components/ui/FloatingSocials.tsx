"use client";

import { Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingSocials() {
  const whatsappUrl = getGeneralWhatsAppUrl();

  return (
    <aside
      aria-label="Quick contact links"
      className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2 select-none"
    >
      <a
        href={`tel:${SITE_CONFIG.phoneRaw}`}
        aria-label={`Call ${SITE_CONFIG.name}`}
        className="group relative flex h-10 w-10 items-center justify-center rounded-lg bg-[#062838] border border-[#0CB8F6]/35 text-[#0CB8F6] shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#0CB8F6] hover:text-[#041B27]"
      >
        <Phone className="w-4 h-4" />
        <span className="pointer-events-none absolute right-full mr-2.5 hidden whitespace-nowrap rounded-md bg-[#041B27] px-2.5 py-1 text-[11px] font-medium text-white shadow-md md:group-hover:block">
          Call {SITE_CONFIG.phoneDisplay}
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${SITE_CONFIG.name} on WhatsApp`}
        className="group relative flex h-10 w-10 items-center justify-center rounded-lg bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#20ba59]"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
        <span className="pointer-events-none absolute right-full mr-2.5 hidden whitespace-nowrap rounded-md bg-[#041B27] px-2.5 py-1 text-[11px] font-medium text-white shadow-md md:group-hover:block">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}

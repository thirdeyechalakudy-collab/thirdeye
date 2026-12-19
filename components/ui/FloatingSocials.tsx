"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingSocials() {
  const whatsappUrl = getGeneralWhatsAppUrl();

  return (
    <aside
      aria-label="WhatsApp quick contact"
      className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-40 select-none"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${SITE_CONFIG.name} on WhatsApp`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#20ba59]"
      >
        <FontAwesomeIcon icon={faWhatsapp} className="w-7 h-7 text-[28px]" />
      </a>
    </aside>
  );
}

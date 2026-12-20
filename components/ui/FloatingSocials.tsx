"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FloatingSocials() {
  const whatsappUrl = getGeneralWhatsAppUrl();
  const instagramUrl = SITE_CONFIG.instagramUrl || "#";
  const hasExternalInstagram = instagramUrl !== "#";

  return (
    <aside
      aria-label="Quick social contact"
      className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-40 flex flex-col items-center gap-2 sm:gap-2.5 select-none"
    >
      <a
        href={instagramUrl}
        target={hasExternalInstagram ? "_blank" : undefined}
        rel={hasExternalInstagram ? "noopener noreferrer" : undefined}
        aria-label={`Follow ${SITE_CONFIG.name} on Instagram`}
        className="group relative flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-lg transition-transform duration-200 hover:scale-105"
      >
        <FontAwesomeIcon
          icon={faInstagram}
          className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[18px] sm:text-[22px] lg:text-[25px]"
        />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${SITE_CONFIG.name} on WhatsApp`}
        className="group relative flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#20ba59]"
      >
        <FontAwesomeIcon
          icon={faWhatsapp}
          className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-[20px] sm:text-[24px] lg:text-[28px]"
        />
      </a>
    </aside>
  );
}

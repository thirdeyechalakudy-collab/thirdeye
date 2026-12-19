"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <SectionHeading
                eyebrow="TECHNICAL FAQ"
                title="Clear Answers Before Your Site Visit"
                align="left"
                className="mb-0 lg:mb-5"
              />

              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex group items-center gap-2 px-4 py-2.5 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-white bg-[#062838] hover:bg-[#0CB8F6] hover:text-[#041B27] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <RollingText text="Ask Nirmal Wilson" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#DCE7EE] border-y border-[#DCE7EE]">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={faq.id} delay={idx * 45}>
                  <div className="bg-white">
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 sm:py-5 px-2 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-[10px] text-[#0284C7] shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0284C7] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pl-8 pr-4 pb-5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

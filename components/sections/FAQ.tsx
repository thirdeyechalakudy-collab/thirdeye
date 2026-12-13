"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-20 bg-[#F4F8FB]">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Clear Answers Before Your Site Visit"
              description="Everything Chalakudy homeowners and business owners commonly ask about CCTV cameras, automated gates, and solar systems."
              align="left"
              className="mb-5"
            />

            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#0CB8F6]" />
              <span>Ask Nirmal Wilson</span>
            </a>
          </Reveal>

          <div className="lg:col-span-7 space-y-2.5">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={faq.id} delay={idx * 45}>
                  <div
                    className={`rounded-xl border transition-colors ${
                      isOpen
                        ? "bg-white border-[#0CB8F6] shadow-xs"
                        : "bg-white border-[#DCE7EE] hover:border-[#0CB8F6]/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-[#062838]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0284C7] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E2ECF2]/70 pt-3">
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

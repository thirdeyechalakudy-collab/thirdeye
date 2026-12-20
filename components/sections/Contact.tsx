"use client";

import { useState } from "react";
import { Phone, Mail, Send } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  createWhatsAppUrl,
  getGeneralWhatsAppUrl,
  ContactFormData,
} from "@/lib/whatsapp";

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    phoneNumber: "",
    propertyType: "Independent House / Villa",
    serviceRequired: "CCTV System Service (IP / AI / Analog / WiFi)",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = "Please enter your name.";
    }
    if (!formData.phoneNumber.trim() || formData.phoneNumber.trim().length < 8) {
      errors.phoneNumber = "Please enter a valid phone number.";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = createWhatsAppUrl(formData);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left: Clean White Professional Contact Cards (Flex 2-up layout) */}
          <Reveal className="lg:col-span-5">
            <div className="p-5 sm:p-7 rounded-xl bg-white border border-[#DCE7EE] shadow-sm space-y-5">
              <div>
                <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#0284C7]">
                  Chalakudy Office
                </span>
                <h2 className="text-[24px] sm:text-2xl font-semibold text-[#062838] mt-1 tracking-tight">
                  Speak With {SITE_CONFIG.proprietor}
                </h2>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#DCE7EE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                      Phone Call
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#062838] mt-0.5">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#25D366] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                      WhatsApp
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#062838] mt-0.5">
                      {SITE_CONFIG.phoneLocal}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#DCE7EE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                      Email
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#062838] mt-0.5 truncate">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl || "#"}
                  target={
                    SITE_CONFIG.instagramUrl && SITE_CONFIG.instagramUrl !== "#"
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    SITE_CONFIG.instagramUrl && SITE_CONFIG.instagramUrl !== "#"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#DCE7EE] text-[#062838] flex items-center justify-center shrink-0">
                    <FontAwesomeIcon icon={faInstagram} className="text-base" />
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                      Instagram
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#062838] mt-0.5">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Clean Enquiry Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 rounded-xl bg-white border border-[#DCE7EE] shadow-sm space-y-4"
            >
              <div>
                <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#0284C7]">
                  Free Site Survey
                </span>
                <h3 className="text-[24px] sm:text-2xl font-semibold text-[#062838] mt-1 tracking-tight">
                  Send Your Requirements via WhatsApp
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#062838] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, fullName: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#DCE7EE] bg-[#F4F8FB] px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:bg-white focus:border-[#0CB8F6] focus:outline-none"
                  />
                  {formErrors.fullName && (
                    <p className="mt-1 text-[11px] text-red-600">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#062838] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phoneNumber: e.target.value }))
                    }
                    placeholder="+91 94972 04143"
                    className="w-full rounded-lg border border-[#DCE7EE] bg-[#F4F8FB] px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:bg-white focus:border-[#0CB8F6] focus:outline-none"
                  />
                  {formErrors.phoneNumber && (
                    <p className="mt-1 text-[11px] text-red-600">
                      {formErrors.phoneNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#062838] mb-1.5">
                    Property Type
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, propertyType: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#DCE7EE] bg-[#F4F8FB] px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:bg-white focus:border-[#0CB8F6] focus:outline-none"
                  >
                    <option>Independent House / Villa</option>
                    <option>Shop / Commercial Showroom</option>
                    <option>Office / Clinic / Hospital</option>
                    <option>Warehouse / Institution</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#062838] mb-1.5">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceRequired}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        serviceRequired: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[#DCE7EE] bg-[#F4F8FB] px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:bg-white focus:border-[#0CB8F6] focus:outline-none"
                  >
                    <option>CCTV System Service (IP / AI / Analog / WiFi)</option>
                    <option>Automatic Gate / Shutter / Boom Barrier / Loading Dock</option>
                    <option>Home Automation / Automatic Curtains / VDP Intercom</option>
                    <option>Rooftop Solar / Inverters &amp; Solar Water Heater</option>
                    <option>Sales, Configuration &amp; Service Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#062838] mb-1.5">
                  Location &amp; Project Notes
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Share camera count, gate type, location in Chalakudy/nearby town..."
                  className="w-full rounded-lg border border-[#DCE7EE] bg-[#F4F8FB] px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:bg-white focus:border-[#0CB8F6] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#041B27] bg-[#0CB8F6] hover:bg-[#062838] hover:text-white transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          </Reveal>
        </div>

        {/* Bottom Embedded Google Maps Location Iframe (Direct Absolute Fill for Responsive Mobile/Resize Stability) */}
        <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[420px] rounded-xl overflow-hidden border border-[#DCE7EE] bg-[#F4F8FB] shadow-sm">
          <iframe
            title="Third Eye Security Systems Chalakudy Location Map"
            src="https://maps.google.com/maps?cid=18274035554373995395&z=16&output=embed"
            width="100%"
            height="100%"
            className="absolute inset-0 w-full h-full border-0 block"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

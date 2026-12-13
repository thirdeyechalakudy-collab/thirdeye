"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ExternalLink } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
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
    serviceRequired: "CCTV & Surveillance Systems",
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
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left: Direct Business & Location Details */}
          <Reveal className="lg:col-span-5">
            <div className="p-5 sm:p-7 rounded-xl bg-[#062838] text-white border border-[#0CB8F6]/20 shadow-lg space-y-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0CB8F6]">
                  Chalakudy Office
                </span>
                <h2 className="text-lg sm:text-xl font-semibold mt-1">
                  Speak With {SITE_CONFIG.proprietor}
                </h2>
                <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                  Request a site survey, CCTV blind-spot evaluation, Foxtek gate automation estimate, or rooftop solar consultation across Chalakudy &amp; nearby areas.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/8 border border-white/10 hover:border-[#0CB8F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#0CB8F6]/15 text-[#0CB8F6] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                      Phone Call
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.phoneAlt}
                    </p>
                  </div>
                </a>

                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 rounded-lg bg-[#25D366]/15 border border-[#25D366]/35 hover:bg-[#25D366]/25 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                      WhatsApp Business
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      Chat Instantly ({SITE_CONFIG.phoneLocal})
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/8 border border-white/10 hover:border-[#0CB8F6] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#0CB8F6]/15 text-[#0CB8F6] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                      Email
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-white/8 border border-white/10">
                  <div className="w-9 h-9 rounded-lg bg-[#0CB8F6]/15 text-[#0CB8F6] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                      Address
                    </span>
                    <p className="text-xs text-white/90 leading-relaxed mt-0.5">
                      {SITE_CONFIG.address}
                    </p>
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-1 text-[11px] font-semibold text-[#0CB8F6] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-white/8 border border-white/10">
                  <div className="w-9 h-9 rounded-lg bg-[#0CB8F6]/15 text-[#0CB8F6] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60">
                      Business Hours
                    </span>
                    <p className="text-xs text-white mt-0.5">
                      {SITE_CONFIG.hours.weekdays}
                    </p>
                    <p className="text-xs text-white/70">{SITE_CONFIG.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive Enquiry Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-7 rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] space-y-4"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                  Free Site Survey &amp; Quote
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#062838] mt-1">
                  Send Your Requirements via WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] mt-1">
                  Enter your property details to open a structured enquiry directly with {SITE_CONFIG.proprietor}.
                </p>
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
                    className="w-full rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:border-[#0CB8F6] focus:outline-none"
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
                    className="w-full rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:border-[#0CB8F6] focus:outline-none"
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
                    className="w-full rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:border-[#0CB8F6] focus:outline-none"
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
                    className="w-full rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:border-[#0CB8F6] focus:outline-none"
                  >
                    <option>CCTV &amp; Surveillance Systems</option>
                    <option>IP / AI / WiFi / Analog Cameras</option>
                    <option>Automated Gate Systems (Foxtek)</option>
                    <option>Home Automation &amp; Video Door Phone</option>
                    <option>Rooftop Solar / Solar Water Heater</option>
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
                  className="w-full rounded-lg border border-[#DCE7EE] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#062838] focus:border-[#0CB8F6] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[#0CB8F6]" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

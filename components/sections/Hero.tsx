"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  DoorClosed,
  Cpu,
  Sun,
  Star,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const DEVICE_ICONS = {
  cctv: Camera,
  gate: DoorClosed,
  automation: Cpu,
  solar: Sun,
} as const;

export default function Hero() {
  const { hero } = SITE_CONFIG;
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({
    cctv: true,
    gate: true,
    automation: true,
    solar: true,
  });

  const toggleDevice = (id: string) => {
    setActiveMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="home"
      className="pt-18 sm:pt-20 pb-6 sm:pb-8 lg:h-screen lg:min-h-[660px] lg:max-h-[960px] lg:flex lg:flex-col bg-white overflow-hidden"
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 lg:flex-1 lg:flex">
        <div className="relative w-full lg:h-full rounded-xl overflow-hidden bg-[#041B27] text-white border border-white/10 shadow-xl flex flex-col justify-between">
          {/* Architectural Background Photo + Layered Glass Blend */}
          <div className="absolute inset-0">
            <img
              src={hero.image}
              alt="Residential villa CCTV security installation in Chalakudy by Third Eye Security Systems"
              className="w-full h-full object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041B27]/95 via-[#062838]/78 to-[#062838]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041B27]/90 via-transparent to-[#041B27]/45" />
          </div>

          {/* Subtle Top Meta Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-8 lg:px-12 pt-5 sm:pt-7">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#0CB8F6]">
              <span className="w-5 h-px bg-[#0CB8F6]" />
              <span>Chalakudy • 5.0 Rated (56+ Reviews)</span>
            </div>

            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/8 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/85 hover:bg-white/15 transition-colors"
            >
              <MapPin className="w-3 h-3 text-[#0CB8F6]" />
              <span>Near St. James Hospital, Chalakudy</span>
            </a>
          </div>

          {/* Main Editorial Split Body */}
          <div className="relative z-10 px-4 sm:px-8 lg:px-12 py-7 sm:py-10 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <h1 className="text-2xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-semibold tracking-tight leading-[1.12] text-white mb-3 sm:mb-4">
                {hero.headlineLine1}
                <br />
                <span className="text-[#0CB8F6]">{hero.headlineLine2}</span>
              </h1>

              <p className="text-xs sm:text-sm lg:text-[15px] text-white/75 leading-relaxed max-w-lg mb-5 sm:mb-7">
                {hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#041B27] bg-[#0CB8F6] hover:bg-[#38BDF8] transition-colors"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 transition-colors"
                >
                  <span>{hero.secondaryCta}</span>
                </Link>
              </div>

              <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center gap-4 text-[11px] sm:text-xs text-white/75 w-full max-w-md">
                <div className="inline-flex items-center gap-1.5">
                  <div className="flex items-center text-[#FBBF24]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-white">5.0</span>
                  <span>Google &amp; Justdial</span>
                </div>
                <span className="text-white/25">|</span>
                <span>
                  Lead Contact:{" "}
                  <strong className="font-semibold text-white">
                    {SITE_CONFIG.proprietor}
                  </strong>
                </span>
              </div>
            </div>

            {/* Bottom-Right Translucent Device Widget */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-sm rounded-xl bg-[#041B27]/72 backdrop-blur-xl border border-white/15 p-4 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-white tracking-wide uppercase">
                    System Control
                  </span>
                  <Link
                    href="/services"
                    className="text-[11px] font-medium text-[#0CB8F6] hover:underline"
                  >
                    All Divisions
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {hero.devices.map((device) => {
                    const Icon =
                      DEVICE_ICONS[device.id as keyof typeof DEVICE_ICONS] ?? Camera;
                    const isOn = activeMap[device.id];

                    return (
                      <div
                        key={device.id}
                        className={`group rounded-lg p-2.5 sm:p-3 border transition-all duration-200 ${
                          isOn
                            ? "bg-white/10 border-[#0CB8F6]/40"
                            : "bg-white/5 border-white/10 opacity-75"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`text-[10px] font-medium uppercase tracking-wider ${
                              isOn ? "text-[#0CB8F6]" : "text-white/55"
                            }`}
                          >
                            {isOn ? "Active" : "Standby"}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleDevice(device.id)}
                            aria-label={`Toggle ${device.label} preview`}
                            className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                              isOn
                                ? "bg-[#0CB8F6] text-[#041B27]"
                                : "bg-white/15 text-white/75 hover:bg-white/25"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <Link
                          href={device.href}
                          className="block group-hover:translate-x-0.5 transition-transform"
                        >
                          <p className="text-xs font-semibold text-white leading-tight">
                            {device.label}
                          </p>
                          <p className="text-[10px] text-white/60 mt-0.5 truncate">
                            {device.status}
                          </p>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

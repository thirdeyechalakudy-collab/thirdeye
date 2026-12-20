"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import RollingLink, { RollingText } from "@/components/ui/RollingLink";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredServiceSlug, setHoveredServiceSlug] = useState<string | null>(
    null
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExpandedServiceSlug, setMobileExpandedServiceSlug] = useState<
    string | null
  >(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  const isTransparentHeroTop =
    pathname === "/" && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !servicesOpen) return;

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
        setServicesOpen(false);
        setHoveredServiceSlug(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setServicesOpen(false);
        setHoveredServiceSlug(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen, servicesOpen]);

  useEffect(() => {
    return () => {
      if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const openServicesDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setServicesOpen(true);
  };

  const closeServicesDropdown = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    dropdownTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
      setHoveredServiceSlug(null);
    }, 140);
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 lg:hidden bg-[#041B27]/35 backdrop-blur-[2px] transition-opacity"
        />
      )}

      {/* Fixed Rounded Header (White Rounded Bar Always; Hero Top Bar Shown Only Before Scroll) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-[padding] duration-300 ${
          pathname === "/" && !scrolled
            ? "pt-4 sm:pt-5 lg:pt-6"
            : "pt-2.5 sm:pt-3.5"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          

          <div
            ref={navContainerRef}
            className={`pointer-events-auto relative rounded-2xl border transition-all duration-300 ${
              isTransparentHeroTop
                ? "bg-transparent border-transparent text-white"
                : mobileMenuOpen
                  ? "bg-white border-[#DCE7EE] shadow-2xl text-[#062838]"
                  : "bg-white border-[#E2ECF2] shadow-sm text-[#062838]"
            }`}
          >
            <div
              className={`flex items-center justify-between gap-4 py-2.5 sm:py-3 transition-all duration-300 ${
                isTransparentHeroTop ? "px-0" : "px-3.5 sm:px-5"
              }`}
            >
              {/* Left: Brand Logo */}
              <Link
                href="/"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setServicesOpen(false);
                }}
                className="flex items-center gap-2.5 group focus:outline-none shrink-0"
              >
                <div className="w-9 h-9 sm:w-9 sm:h-9 rounded-sm sm:rounded-lg bg-[#041B27] p-1 border border-[#0CB8F6]/40 flex items-center justify-center transition-transform group-hover:scale-[1.03]">
                  <img
                    src="/logo/logo2.png"
                    alt="Third Eye Security Systems logo"
                    className="w-full h-full object-contain rounded-sm"
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className={`font-semibold text-sm sm:text-base tracking-wide leading-none ${
                      isTransparentHeroTop ? "text-white" : "text-[#062838]"
                    }`}
                  >
                    {SITE_CONFIG.shortName}
                  </span>
                  <span
                    className={`font-mono-tech text-[7px] sm:text-[9px] font-medium tracking-[0.22em] uppercase mt-1 ${
                      isTransparentHeroTop ? "text-white/90" : "text-[#0284C7]"
                    }`}
                  >
                    {SITE_CONFIG.subtitle}
                  </span>
                </div>
              </Link>

              {/* Center (lg+): Menu Links */}
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-6 xl:gap-8"
              >
                <RollingLink
                  href="/"
                  label="Home"
                  className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors py-1 ${
                    isActive("/")
                      ? isTransparentHeroTop
                        ? "text-[#0CB8F6]"
                        : "text-[#0284C7]"
                      : isTransparentHeroTop
                        ? "text-white/90 hover:text-[#0CB8F6]"
                        : "text-[#334155] hover:text-[#0284C7]"
                  }`}
                />

                <RollingLink
                  href="/about"
                  label="About"
                  className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors py-1 ${
                    isActive("/about")
                      ? isTransparentHeroTop
                        ? "text-[#0CB8F6]"
                        : "text-[#0284C7]"
                      : isTransparentHeroTop
                        ? "text-white/90 hover:text-[#0CB8F6]"
                        : "text-[#334155] hover:text-[#0284C7]"
                  }`}
                />

                {/* Services Dropdown: Sub-Services Open on Hover */}
                <div
                  className="relative"
                  onMouseEnter={openServicesDropdown}
                  onMouseLeave={closeServicesDropdown}
                >
                  <div className="inline-flex items-center gap-1 py-1">
                    <RollingLink
                      href="/services"
                      label="Services"
                      className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                        isActive("/services")
                          ? isTransparentHeroTop
                            ? "text-[#0CB8F6]"
                            : "text-[#0284C7]"
                          : isTransparentHeroTop
                            ? "text-white/90 hover:text-[#0CB8F6]"
                            : "text-[#334155] hover:text-[#0284C7]"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      aria-label="Toggle services dropdown"
                      className={`p-0.5 rounded transition-colors cursor-pointer ${
                        isTransparentHeroTop
                          ? "text-white/75 hover:text-[#0CB8F6]"
                          : "text-[#475569] hover:text-[#0284C7]"
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#0CB8F6]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {servicesOpen && (
                    <div
                      onMouseEnter={openServicesDropdown}
                      onMouseLeave={() => {
                        closeServicesDropdown();
                        setHoveredServiceSlug(null);
                      }}
                      className="absolute left-0 top-full pt-3 z-50"
                    >
                      <div className="relative flex items-start">
                        <div className="w-72 rounded-xl bg-white border border-[#DCE7EE] shadow-xl p-2 text-[#062838] divide-y divide-[#F1F5F9]">
                          {SITE_CONFIG.services.map((service) => {
                            const isHovered = hoveredServiceSlug === service.slug;
                            return (
                              <div
                                key={service.slug}
                                onMouseEnter={() =>
                                  setHoveredServiceSlug(service.slug)
                                }
                              >
                                <Link
                                  href={`/services/${service.slug}`}
                                  onClick={() => {
                                    setServicesOpen(false);
                                    setHoveredServiceSlug(null);
                                  }}
                                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                                    isHovered
                                      ? "bg-[#F4F8FB] text-[#0284C7]"
                                      : "text-[#062838] hover:bg-[#F4F8FB] hover:text-[#0284C7]"
                                  }`}
                                >
                                  <span>{service.title}</span>
                                  <ChevronRight
                                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                      isHovered
                                        ? "text-[#0284C7] translate-x-0.5"
                                        : "text-[#94A3B8]"
                                    }`}
                                  />
                                </Link>
                              </div>
                            );
                          })}
                        </div>

                        {hoveredServiceSlug && (() => {
                          const activeService = SITE_CONFIG.services.find(
                            (s) => s.slug === hoveredServiceSlug
                          );
                          if (!activeService) return null;
                          return (
                            <div className="pl-2 w-72">
                              <div className="rounded-xl bg-white border border-[#DCE7EE] shadow-xl p-2 text-[#062838]">
                                <div className="px-3 py-1.5 border-b border-[#F1F5F9] mb-1">
                                  <span className="font-mono-tech text-[9px] font-medium uppercase tracking-[0.18em] text-[#0284C7]">
                                    {activeService.title}
                                  </span>
                                </div>
                                <div className="divide-y divide-[#F1F5F9]">
                                  {activeService.innerServices.map((inner) => (
                                    <Link
                                      key={inner.slug}
                                      href={`/services/${activeService.slug}/${inner.slug}`}
                                      onClick={() => {
                                        setServicesOpen(false);
                                        setHoveredServiceSlug(null);
                                      }}
                                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#062838] hover:bg-[#F4F8FB] hover:text-[#0284C7] transition-colors"
                                    >
                                      <span>{inner.title}</span>
                                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                </div>

                {/* Products: Direct Link */}
                <RollingLink
                  href="/products"
                  label="Products"
                  className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors py-1 ${
                    isActive("/products")
                      ? isTransparentHeroTop
                        ? "text-[#0CB8F6]"
                        : "text-[#0284C7]"
                      : isTransparentHeroTop
                        ? "text-white/90 hover:text-[#0CB8F6]"
                        : "text-[#334155] hover:text-[#0284C7]"
                  }`}
                />

                <RollingLink
                  href="/gallery"
                  label="Gallery"
                  className={`font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] transition-colors py-1 ${
                    isActive("/gallery")
                      ? isTransparentHeroTop
                        ? "text-[#0CB8F6]"
                        : "text-[#0284C7]"
                      : isTransparentHeroTop
                        ? "text-white/90 hover:text-[#0CB8F6]"
                        : "text-[#334155] hover:text-[#0284C7]"
                  }`}
                />
              </nav>

              {/* Right: Contact Us (Transparent on Hero Top, Brand Color When Scrolled/Internal) */}
              <div className="flex items-center gap-2.5 shrink-0">
                <Link
                  href="/contact"
                  className={`hidden lg:inline-flex group items-center gap-1.5 px-4 py-2 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] border transition-colors ${
                    isTransparentHeroTop
                      ? "text-white border-white/35 bg-transparent hover:bg-[#0CB8F6] hover:text-[#041B27] hover:border-[#0CB8F6]"
                      : "text-[#041B27] bg-[#0CB8F6] border-[#0CB8F6] hover:bg-[#062838] hover:text-white hover:border-[#062838]"
                  }`}
                >
                  <RollingText text="Contact Us" />
                  <ArrowUpRight className="w-3.5 h-3.5 transition-colors" />
                </Link>

                {/* Mobile Right Menu Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle mobile menu"
                  className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    isTransparentHeroTop
                      ? "text-white border-white/35 bg-transparent hover:border-[#0CB8F6]"
                      : "text-[#062838] border-[#CBD5E1] bg-white hover:border-[#0CB8F6]"
                  }`}
                >
                  {mobileMenuOpen ? (
                    <X className="w-3.5 h-3.5" />
                  ) : (
                    <Menu className="w-3.5 h-3.5" />
                  )}
                  <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
                </button>
              </div>
            </div>

            {/* Clean Airy Mobile Menu List */}
            {mobileMenuOpen && (
              <div className="lg:hidden border-t border-[#F1F5F9] bg-white text-[#062838] rounded-b-2xl px-4 sm:px-5 pt-3.5 pb-5 max-h-[78svh] overflow-y-auto">
                <div className="space-y-1">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                      isActive("/")
                        ? "bg-[#0CB8F6]/10 font-semibold text-[#0284C7]"
                        : "font-medium text-[#062838] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    <span>Home</span>
                    {isActive("/") && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    )}
                  </Link>

                  <Link
                    href="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                      isActive("/about")
                        ? "bg-[#0CB8F6]/10 font-semibold text-[#0284C7]"
                        : "font-medium text-[#062838] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    <span>About Us</span>
                    {isActive("/about") && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    )}
                  </Link>

                  {/* Services Dropdown in Mobile: Refined Card Accordion */}
                  <div>
                    <div
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-colors ${
                        isActive("/services")
                          ? "bg-[#0CB8F6]/10 text-[#0284C7]"
                          : "hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <Link
                        href="/services"
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex-1 py-0.5 text-[15px] transition-colors ${
                          isActive("/services")
                            ? "font-semibold text-[#0284C7]"
                            : "font-medium text-[#062838] hover:text-[#0284C7]"
                        }`}
                      >
                        Services
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        aria-expanded={mobileServicesOpen}
                        aria-label="Toggle services list"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                          mobileServicesOpen
                            ? "bg-[#0284C7] text-white"
                            : "bg-[#F4F8FB] text-[#0284C7] hover:bg-[#0CB8F6]/15"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="mt-1.5 mb-2 rounded-xl bg-[#F8FAFC] border border-[#E2ECF2] p-2.5 space-y-2">
                        {SITE_CONFIG.services.map((service, sIdx) => {
                          const isExpanded =
                            mobileExpandedServiceSlug === service.slug;
                          const serviceActive = isActive(
                            `/services/${service.slug}`
                          );
                          return (
                            <div
                              key={service.slug}
                              className="rounded-lg bg-white border border-[#E2ECF2]/80 overflow-hidden"
                            >
                              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                                <Link
                                  href={`/services/${service.slug}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className={`flex-1 flex items-center gap-2.5 text-[13px] font-semibold transition-colors ${
                                    serviceActive
                                      ? "text-[#0284C7]"
                                      : "text-[#062838] hover:text-[#0284C7]"
                                  }`}
                                >
                                  <span className="font-mono-tech text-[10px] text-[#0284C7]/75">
                                    0{sIdx + 1}
                                  </span>
                                  <span>{service.title}</span>
                                </Link>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileExpandedServiceSlug((prev) =>
                                      prev === service.slug
                                        ? null
                                        : service.slug
                                    )
                                  }
                                  aria-expanded={isExpanded}
                                  aria-label={`Toggle ${service.title} sub-services`}
                                  className="w-7 h-7 rounded-md bg-[#F4F8FB] hover:bg-[#0CB8F6]/15 text-[#0284C7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                                >
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>
                              </div>
                              {isExpanded && (
                                <div className="border-t border-[#F1F5F9] bg-[#FBFDFF] px-3 py-2 space-y-1">
                                  {service.innerServices.map((inner) => (
                                    <Link
                                      key={inner.slug}
                                      href={`/services/${service.slug}/${inner.slug}`}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                                        isActive(
                                          `/services/${service.slug}/${inner.slug}`
                                        )
                                          ? "bg-[#0CB8F6]/10 text-[#0284C7] font-semibold"
                                          : "text-[#475569] hover:bg-white hover:text-[#0284C7]"
                                      }`}
                                    >
                                      <span>{inner.title}</span>
                                      <ArrowUpRight className="w-3 h-3 text-[#0284C7] shrink-0" />
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                      isActive("/products")
                        ? "bg-[#0CB8F6]/10 font-semibold text-[#0284C7]"
                        : "font-medium text-[#062838] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    <span>Products</span>
                    {isActive("/products") && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    )}
                  </Link>

                  <Link
                    href="/gallery"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                      isActive("/gallery")
                        ? "bg-[#0CB8F6]/10 font-semibold text-[#0284C7]"
                        : "font-medium text-[#062838] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    <span>Gallery</span>
                    {isActive("/gallery") && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    )}
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-[15px] transition-colors ${
                      isActive("/contact")
                        ? "bg-[#0CB8F6]/10 font-semibold text-[#0284C7]"
                        : "font-medium text-[#062838] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    <span>Contact Us</span>
                    {isActive("/contact") && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    )}
                  </Link>
                </div>

                <div className="mt-4 pt-4 border-t border-[#F1F5F9] grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#DCE7EE] bg-[#F8FAFC] hover:border-[#0284C7] text-[13px] font-semibold text-[#062838] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0284C7]" />
                    <span>Call</span>
                  </a>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-[13px] font-semibold shadow-xs transition-colors"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-base" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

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
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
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
          className="fixed inset-0 z-40 lg:hidden bg-black/15"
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
          {isTransparentHeroTop && (
            <div className="pointer-events-auto flex items-center justify-between gap-2 pb-2 sm:pb-2.5 mb-1 sm:mb-2 border-b border-white/15 text-[10px] sm:text-xs text-white">
              <div className="flex items-center gap-3 lg:gap-5 min-w-0">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group inline-flex items-center gap-1.5 sm:gap-2 text-white/95 hover:text-white transition-colors font-normal min-w-0"
                >
                  <span className="w-[18px] h-[18px] sm:w-6.5 sm:h-6.5 rounded-sm bg-transparent border border-white/50 group-hover:border-white group-hover:bg-white/10 text-white flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="group hidden lg:inline-flex items-center gap-2 text-white/95 hover:text-white transition-colors font-normal shrink-0"
                >
                  <span className="w-6.5 h-6.5 rounded-sm bg-transparent border border-white/50 group-hover:border-white group-hover:bg-white/10 text-white flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-[18px] h-[18px] sm:w-7 sm:h-7 rounded-sm bg-transparent border border-white/50 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="text-[9px] sm:text-xs" />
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
                  aria-label="Instagram"
                  className="w-[18px] h-[18px] sm:w-7 sm:h-7 rounded-sm bg-transparent border border-white/50 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                >
                  <FontAwesomeIcon icon={faInstagram} className="text-[9px] sm:text-xs" />
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  aria-label="Call Us"
                  className="w-[18px] h-[18px] sm:w-7 sm:h-7 rounded-sm bg-transparent border border-white/50 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                >
                  <Phone className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                </a>
              </div>
            </div>
          )}

          <div
            ref={navContainerRef}
            className={`pointer-events-auto relative rounded-xl border transition-all duration-300 ${
              isTransparentHeroTop
                ? "bg-transparent border-transparent text-white"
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

            {/* Clean Normal Mobile Menu List */}
            {mobileMenuOpen && (
              <div className="lg:hidden border-t border-[#E2ECF2] bg-white text-[#062838] rounded-b-xl px-4 py-3 divide-y divide-[#E2ECF2]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-sm transition-colors ${
                    isActive("/")
                      ? "font-semibold text-[#0284C7]"
                      : "font-medium text-[#062838] hover:text-[#0284C7]"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-sm transition-colors ${
                    isActive("/about")
                      ? "font-semibold text-[#0284C7]"
                      : "font-medium text-[#062838] hover:text-[#0284C7]"
                  }`}
                >
                  About Us
                </Link>

                {/* Services Dropdown in Mobile: Division Headings Only */}
                <div className="py-2.5">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/services"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-sm transition-colors ${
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
                      aria-label="Toggle services list"
                      className="p-1 text-[#0284C7] cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {mobileServicesOpen && (
                    <div className="mt-2 pl-3 border-l border-[#DCE7EE] space-y-1.5">
                      {SITE_CONFIG.services.map((service) => {
                        const isExpanded =
                          mobileExpandedServiceSlug === service.slug;
                        return (
                          <div key={service.slug}>
                            <div className="flex items-center justify-between gap-2">
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block py-1 text-xs transition-colors ${
                                  isActive(`/services/${service.slug}`)
                                    ? "font-semibold text-[#0284C7]"
                                    : "font-medium text-[#475569] hover:text-[#0284C7]"
                                }`}
                              >
                                {service.title}
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileExpandedServiceSlug((prev) =>
                                    prev === service.slug ? null : service.slug
                                  )
                                }
                                aria-label={`Toggle ${service.title} sub-services`}
                                className="p-1 text-[#64748B] hover:text-[#0284C7] cursor-pointer"
                              >
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform ${
                                    isExpanded ? "rotate-180 text-[#0284C7]" : ""
                                  }`}
                                />
                              </button>
                            </div>
                            {isExpanded && (
                              <div className="mt-1 mb-1.5 pl-3 border-l border-[#E2ECF2] space-y-1">
                                {service.innerServices.map((inner) => (
                                  <Link
                                    key={inner.slug}
                                    href={`/services/${service.slug}/${inner.slug}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block py-0.5 text-[11px] font-medium text-[#64748B] hover:text-[#0284C7] transition-colors"
                                  >
                                    {inner.title}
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
                  className={`block py-2.5 text-sm transition-colors ${
                    isActive("/products")
                      ? "font-semibold text-[#0284C7]"
                      : "font-medium text-[#062838] hover:text-[#0284C7]"
                  }`}
                >
                  Products
                </Link>
                <Link
                  href="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-sm transition-colors ${
                    isActive("/gallery")
                      ? "font-semibold text-[#0284C7]"
                      : "font-medium text-[#062838] hover:text-[#0284C7]"
                  }`}
                >
                  Gallery
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-sm transition-colors ${
                    isActive("/contact")
                      ? "font-semibold text-[#0284C7]"
                      : "font-medium text-[#062838] hover:text-[#0284C7]"
                  }`}
                >
                  Contact Us
                </Link>

                <div className="pt-3 flex items-center gap-2">
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE7EE] text-xs font-medium text-[#062838]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Call</span>
                  </a>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-sm" />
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

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs py-2.5"
          : "bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]/70 py-3"
      }`}
    >
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#062838] p-1 border border-[#0CB8F6]/30 flex items-center justify-center transition-transform group-hover:scale-[1.03]">
              <img
                src="/logo/logo2.png"
                alt="Third Eye Security Systems logo"
                className="w-full h-full object-contain rounded-sm"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm sm:text-base tracking-tight text-[#062838] leading-none">
                {SITE_CONFIG.shortName}
              </span>
              <span className="text-[8px] sm:text-[9px] font-semibold tracking-[0.22em] uppercase text-[#0284C7] mt-1">
                {SITE_CONFIG.subtitle}
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {SITE_CONFIG.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors py-1 relative ${
                    active
                      ? "text-[#0284C7]"
                      : "text-[#334155] hover:text-[#062838]"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#0CB8F6]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-[#062838] hover:text-[#0284C7] px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7] transition-colors active:scale-95"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-[#062838] bg-[#F4F8FB] border border-[#DCE7EE] hover:border-[#0CB8F6] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden mt-3 p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xl space-y-3">
            <nav className="flex flex-col space-y-1">
              {SITE_CONFIG.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? "bg-[#0CB8F6]/10 text-[#0284C7]"
                        : "text-[#334155] hover:bg-[#F4F8FB] hover:text-[#062838]"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-[#062838] bg-[#F4F8FB] rounded-lg border border-[#DCE7EE]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

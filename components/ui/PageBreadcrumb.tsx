"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SplitText from "@/components/ui/SplitText";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  title: string;
  subtitle?: string;
  items?: BreadcrumbItem[];
  image?: string;
}

function formatSegmentLabel(segment: string): string {
  return decodeURIComponent(segment)
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function PageBreadcrumb({
  title,
  items,
}: PageBreadcrumbProps) {
  const pathname = usePathname();

  const resolvedItems = useMemo<BreadcrumbItem[]>(() => {
    if (items && items.length > 0) return items;

    const segments = pathname.split("/").filter(Boolean);
    const derived: BreadcrumbItem[] = [{ label: "Home", href: "/" }];

    segments.forEach((seg, idx) => {
      const href = `/${segments.slice(0, idx + 1).join("/")}`;
      const isLast = idx === segments.length - 1;
      derived.push({
        label: isLast ? title : formatSegmentLabel(seg),
        href: isLast ? undefined : href,
      });
    });

    return derived;
  }, [items, pathname, title]);

  return (
    <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-white text-[#062838] overflow-hidden border-b border-[#E2ECF2]">
      {/* Right-Aligned Security Camera Watermark PNG */}
      <div className="pointer-events-none select-none absolute inset-y-0 right-0 w-[85%] sm:w-[62%] lg:w-[50%] flex items-center justify-end overflow-hidden">
        <img
          src="/images/cctvbreadcrump.png"
          alt=""
          aria-hidden="true"
          className="h-full max-h-[340px] sm:max-h-[420px] w-auto object-contain object-right opacity-45 sm:opacity-65 mix-blend-multiply translate-y-2 sm:translate-y-4"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/55 to-transparent sm:via-transparent" />
      </div>

      {/* Left-Aligned Route Trail (Home / Page) + Title Only */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 sm:mb-4 flex flex-nowrap items-center gap-2 overflow-hidden whitespace-nowrap font-mono-tech text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#64748B]"
        >
          {resolvedItems.map((item, idx) => {
            const isLast = idx === resolvedItems.length - 1;
            return (
              <span
                key={`${item.label}-${idx}`}
                className={
                  isLast
                    ? "inline-flex items-center gap-2 min-w-0"
                    : "inline-flex items-center gap-2 shrink-0"
                }
              >
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#0284C7] font-semibold shrink-0">
                    /
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#0284C7] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#062838] font-semibold truncate line-clamp-1">
                    {item.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        <h1 className="max-w-2xl text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-tight text-[#062838] leading-[1.08]">
          <SplitText text={title} animateOnMount staggerMs={16} />
        </h1>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  title: string;
  subtitle?: string;
  items: BreadcrumbItem[];
  image?: string;
}

export default function PageBreadcrumb({
  title,
  subtitle,
  items,
  image = "/images/11.webp",
}: PageBreadcrumbProps) {
  return (
    <section className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 bg-[#041B27] text-white overflow-hidden border-b border-white/10">
      {/* Blended Background Image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-28 mix-blend-luminosity scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#041B27]/95 via-[#062838]/85 to-[#041B27]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041B27] via-transparent to-[#041B27]/60" />
      </div>

      <div className="container mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 sm:mb-4 flex flex-wrap items-center gap-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.16em] text-white/65"
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3 h-3 text-[#0CB8F6]" />}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#0CB8F6] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#0CB8F6] font-semibold">{item.label}</span>
                )}
              </span>
            );
          })}
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-[1.15]">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-lg text-xs sm:text-sm text-white/75 leading-relaxed md:text-right">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

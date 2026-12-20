"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { RollingText } from "@/components/ui/RollingLink";
import { SITE_CONFIG } from "@/lib/site-config";

const CATEGORIES = [
  "All",
  "CCTV Cameras",
  "Gate Automation",
  "Smart Access",
  "Solar & Power",
] as const;

export default function ProductsCatalog() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? SITE_CONFIG.products
      : SITE_CONFIG.products.filter((p) => p.category === activeCategory);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8 sm:mb-10 overflow-x-auto flex-nowrap pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-lg font-mono-tech text-[11px] font-medium uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? "bg-transparent border-[#062838] text-[#062838] font-semibold"
                    : "bg-transparent text-[#475569] border-[#DCE7EE] hover:border-[#0CB8F6] hover:text-[#062838]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 55}>
              <article className="group h-full rounded-xl bg-white border border-[#DCE7EE] overflow-hidden hover:border-[#0CB8F6] hover:shadow-md transition-all flex flex-col">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-40 sm:h-44 w-full overflow-hidden bg-[#F4F8FB] block border-b border-[#E2ECF2] shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    loading="lazy"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.16em] text-[#0284C7]">
                        {product.category}
                      </p>
                      <span className="font-mono-tech text-[10px] text-[#64748B]">
                        {product.badge}
                      </span>
                    </div>
                    <h2 className="mt-1.5 text-base sm:text-lg font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors leading-snug">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-2">
                      {product.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2ECF2]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="group/link inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#062838] hover:text-[#0284C7] transition-colors"
                    >
                      <RollingText text="Specifications" />
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

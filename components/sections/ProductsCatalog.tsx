"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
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
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 mb-7 sm:mb-9">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-[#062838] text-[#0CB8F6]"
                    : "bg-[#F4F8FB] text-[#334155] border border-[#DCE7EE] hover:border-[#0CB8F6]"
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
              <article className="group h-full rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] overflow-hidden hover:border-[#0CB8F6] hover:bg-white hover:shadow-lg transition-all flex flex-col">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#062838] block border-b border-[#DCE7EE]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#041B27]/85 text-[10px] font-semibold uppercase tracking-wider text-[#0CB8F6] border border-white/15">
                    {product.badge}
                  </span>
                </Link>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                      {product.category}
                    </p>
                    <h2 className="mt-1 text-base sm:text-lg font-semibold text-[#062838] group-hover:text-[#0284C7] transition-colors">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE7EE]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#062838] hover:text-[#0284C7] transition-colors"
                    >
                      <span>View Product Specs</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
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

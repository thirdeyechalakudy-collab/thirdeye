import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/site-config";

export default function FeaturedProducts() {
  const featured = SITE_CONFIG.products.slice(0, 6);

  return (
    <section id="products" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-3 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <SectionHeading
            eyebrow="FEATURED PRODUCTS"
            title="Dependable Security & Automation Hardware"
            description="Cameras, Foxtek gate drives, Panasonic intercoms, and rooftop solar hardware installed neatly by our engineers."
            align="left"
            className="mb-0"
          />

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider text-white bg-[#062838] hover:bg-[#0284C7] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>All Products</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#0CB8F6]" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featured.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 60}>
              <article className="group h-full rounded-xl bg-[#F4F8FB] border border-[#DCE7EE] overflow-hidden hover:border-[#0CB8F6] hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col">
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#062838] block border-b border-[#DCE7EE]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#041B27]/85 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-[#0CB8F6] border border-white/15">
                    {product.badge}
                  </span>
                </Link>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#062838] leading-snug group-hover:text-[#0284C7] transition-colors">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DCE7EE]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#062838] hover:text-[#0284C7] transition-colors"
                    >
                      <span>View Specs</span>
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

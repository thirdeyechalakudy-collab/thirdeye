import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import ProductsCatalog from "@/components/sections/ProductsCatalog";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore CCTV IP/AI/WiFi cameras, Foxtek automated gate drives, Panasonic video door phones, rooftop solar kits, and NVR server racks.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title="Security & Automation Products"
          subtitle="Field-proven cameras, Foxtek gate drives, Panasonic intercoms, and solar systems supplied and supported in Chalakudy."
          image="/images/35.webp"
          items={[{ label: "Home", href: "/" }, { label: "Products" }]}
        />
        <ProductsCatalog />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

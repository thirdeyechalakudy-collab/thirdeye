import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Third Eye Security Systems in Chalakudy led by Nirmal Wilson — 5.0★ rated for CCTV cameras, Foxtek automated gates, home automation, and solar systems.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title="About Third Eye Security Systems"
          subtitle="5.0-star security, automated gate, home automation, and solar specialists serving Chalakudy since November 2023."
          image="/images/1.webp"
          items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />
        <About />
        <WhyChooseUs />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

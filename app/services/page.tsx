import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Services from "@/components/sections/Services";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore CCTV & Surveillance (IP, AI, Analog, WiFi cameras), Automated Gate Systems (Foxtek), Home Automation, and Solar Solutions in Chalakudy.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title="Our Services"
          subtitle="Four specialized security, automation, and solar divisions — select any division or sub-service to view specifications."
          image="/images/12.webp"
          items={[{ label: "Home", href: "/" }, { label: "Services" }]}
        />
        <Services showViewAll={false} />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

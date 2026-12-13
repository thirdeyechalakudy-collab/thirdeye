import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Third Eye Security Systems at House No. 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy. Call +91 94972 04143 for a site visit.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title="Contact Us"
          subtitle="House No. 158, Aryankala Canal Rd Bypass, Near St. James Hospital, Chalakudy, Kerala 680307."
          image="/images/16.webp"
          items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        />
        <Contact />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

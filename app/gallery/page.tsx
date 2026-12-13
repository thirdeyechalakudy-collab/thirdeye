import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import GalleryView from "@/components/sections/GalleryView";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and installation videos from Third Eye Security Systems across Chalakudy — CCTV monitors, IP/AI cameras, Foxtek gates, smart panels & rooftop solar.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <PageBreadcrumb
          title="Installation Gallery"
          subtitle="Browse verified photos and project videos across CCTV surveillance, motorized gates, smart home panels, and rooftop solar installations."
          image="/images/39.webp"
          items={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        />
        <GalleryView />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

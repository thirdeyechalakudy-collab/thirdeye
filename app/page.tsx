import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Services from "@/components/sections/Services";
import VideoShowcase from "@/components/sections/VideoShowcase";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";
import FloatingSocials from "@/components/ui/FloatingSocials";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhatWeDo />
        <Services />
        <VideoShowcase />
        <FeaturedProducts />
        <GalleryPreview />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
}

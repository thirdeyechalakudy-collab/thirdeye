import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import SmoothScroll from "@/components/smooth-scroll";
import "./globals.css";

config.autoAddCss = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Third Eye Security Systems | CCTV, Automated Gates & Solar in Chalakudy",
    template: "%s | Third Eye Security Systems",
  },
  description:
    "Third Eye Security Systems in Chalakudy, Kerala — IP & AI CCTV surveillance, Foxtek automated gates, home automation, video door phones, and rooftop solar installations. Rated 5.0/5 across 56+ Google reviews.",
  keywords: [
    "Third Eye Security Systems Chalakudy",
    "CCTV installation Chalakudy",
    "IP cameras Chalakudy",
    "AI security cameras Kerala",
    "Automated gate installation Chalakudy",
    "Foxtek gate automation Kerala",
    "Home automation Thrissur",
    "Solar installation Chalakudy",
  ],
  icons: {
    icon: [{ url: "/logo/logo2.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#475569] antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

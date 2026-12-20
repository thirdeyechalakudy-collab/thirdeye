import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import SmoothScroll from "@/components/smooth-scroll";
import PageLoader from "@/components/ui/PageLoader";
import "./globals.css";

config.autoAddCss = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Third Eye Security Systems | CCTV, Gate Automation & Solar in Chalakudy",
    template: "%s | Third Eye Security Systems",
  },
  description:
    "Third Eye Security Systems in Chalakudy, Kerala — IP, AI, Analog & WiFi CCTV cameras, automatic gates, curtains & shutters, video intercom (VDP), boom barriers, loading dock equipment, home automation & rooftop solar. Sales, installation, configuration & service.",
  keywords: [
    "Third Eye Security Systems Chalakudy",
    "CCTV installation Chalakudy",
    "IP AI Analog WiFi cameras",
    "Automatic gate Foxtek Chalakudy",
    "Automatic curtains shutter boom barrier Kerala",
    "Video intercom VDP installation",
    "Loading dock equipment Kerala",
    "Home automation Solar Chalakudy",
  ],
  icons: {
    icon: [{ url: "/logo/logo2.png", type: "image/png" }],
    shortcut: [{ url: "/logo/logo2.png", type: "image/png" }],
    apple: [{ url: "/logo/logo2.png", type: "image/png" }],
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
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#475569] antialiased">
        <PageLoader />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import IntroTour from "@/components/IntroTour";
import Navbar from "@/components/Navbar";
import PrequalWidget from "@/components/PrequalWidget";
import { DOMAIN, IMG } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: "PT. Green Cold | MEP Engineering Contractor in Indonesia: HVAC, Cleanroom, Refrigeration",
    template: "%s | PT. Green Cold",
  },
  description:
    "PT Green Cold designs, installs and commissions HVAC, chilled-water, cleanroom, refrigeration and electrical systems for data centres, pharmaceutical, food and industrial plants in Indonesia.",
  icons: { icon: `${IMG}/logo/transparan.png` },
  openGraph: { type: "website", siteName: "PT. Green Cold" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
      </head>
      <body>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <PrequalWidget />
        <ChatWidget />
        <IntroTour />
      </body>
    </html>
  );
}

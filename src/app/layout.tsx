import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { site } from "@/content/site";
import { organisationSchema } from "@/lib/schema";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: {
    default: `${site.name} | End-to-End Logistics & Supply Chain Solutions in India`,
    template: `%s | ${site.name}`,
  },
  description:
    `${site.name} delivers end-to-end logistics and supply chain solutions: freight ` +
    `forwarding, warehousing, transportation, cold chain, specialised cargo handling, ` +
    `courier, reverse logistics, procurement and vendor management. ` +
    `Excellence in every delivery.`,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.baseUrl,
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#1E223D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

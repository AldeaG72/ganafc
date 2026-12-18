import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import CookieConsent from "@/components/CookieConsent";
import { MotionProvider } from "@/components/Motion";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });
const serif = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ganaaccounting.ro"),
  title: {
    default: "Contabilitate și consultanță fiscală în București | GANA F&A",
    template: "%s | GANA F&A",
  },
  description:
    "Contabilitate, consultanță fiscală, HR și salarizare pentru firme și PFA-uri din București și din toată țara. Experți contabili CECCAR. Cere o ofertă gratuită.",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://ganaaccounting.ro",
    siteName: "GANA F&A",
    title: "GANA F&A — Contabilitate și consultanță fiscală",
    description:
      "Contabilitate, consultanță fiscală, resurse umane și salarizare pentru firme care vor să crească fără griji administrative.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GANA F&A — Contabilitate și consultanță fiscală",
    description:
      "Contabilitate, consultanță fiscală, resurse umane și salarizare pentru firme care vor să crească fără griji administrative.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${sans.variable} ${serif.variable}`}>
      <body className="pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
        {/* Fără JavaScript, conținutul animat rămâne vizibil. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <Header />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
          <MobileBar />
          <CookieConsent />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}

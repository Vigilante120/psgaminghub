import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getSessionInfo } from "@/lib/supabase/server";
import JsonLd from "@/components/JsonLd";
import { SITE_JSON_LD, SITE_URL } from "@/lib/seo";
import { STORE_NAME } from "@/lib/store";
import { AdminProvider } from "@/components/AdminEdit";
import GtaCountdown from "@/components/GtaCountdown";

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const DESCRIPTION =
  "PS5 and PS4 games at prices that make sense. Primary slot on your own account, Secondary slot played from an ID we provide (online only), or rent for 30 days. Pay with UPI, delivery on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "PS GAMING HUB — PS5 & PS4 Games in India, Prices That Make Sense", template: "%s · PS GAMING HUB" },
  description: DESCRIPTION,
  applicationName: STORE_NAME,
  keywords: [
    "PS5 games",
    "PS4 games",
    "buy PS5 games India",
    "PS5 digital games",
    "PS4 digital games",
    "PS5 primary account",
    "PS5 secondary account",
    "rent PS5 games",
    "PS5 games UPI",
  ],
  openGraph: { type: "website", siteName: STORE_NAME, locale: "en_IN", url: "/", description: DESCRIPTION },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Paste the code from Google Search Console's "HTML tag" method into this env var on Vercel.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

// Next.js also adds width=device-width by default; viewportFit lets env(safe-area-inset-*) work on notched phones.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05060a",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await getSessionInfo();

  return (
    <html lang="en" className={`${chakra.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <JsonLd data={SITE_JSON_LD} />
        <CartProvider>
          <AnnouncementBar />
          <Header signedIn={Boolean(user)} isAdmin={isAdmin} />
          <main className="min-h-[60vh]">
            <AdminProvider isAdmin={isAdmin}>{children}</AdminProvider>
          </main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
          <GtaCountdown />
        </CartProvider>
      </body>
    </html>
  );
}

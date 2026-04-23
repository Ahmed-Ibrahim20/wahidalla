import type { Metadata } from "next";
import { Playfair_Display, Inter, Aref_Ruqaa, Cairo } from "next/font/google";

import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/wahed/Navbar";
import Footer from "@/components/wahed/Footer";
import WhatsAppFAB from "@/components/wahed/WhatsAppFAB";



const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const arefRuqaa = Aref_Ruqaa({
  variable: "--font-aref",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wahidalla.com"),
  title: {

    default: "وحد الله | Wahed Bellah — Luxury Handcrafted Prayer Beads",
    template: "%s | وحد الله — Wahed Bellah",
  },
  description:
    "Premium handcrafted prayer beads (Sebha/Misbaha) made with rare Faturan, Baltic Amber, Yusr, and exotic woods. 21+ years of Ottoman luxury craftsmanship.",
  keywords: [
    "سبح", "مسبحة", "فاتوران", "كهرمان", "يُسر", "sebha", "misbaha", "prayer beads",
    "turkish craftsmanship", "wahed bellah", "luxury beads", "handmade tasbih"
  ],
  authors: [{ name: "Wahed Bellah" }],
  creator: "Wahed Bellah",
  publisher: "Wahed Bellah",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "وحد الله | Wahed Bellah — Luxury Handcrafted Prayer Beads",
    description: "Premium handcrafted prayer beads made with rare materials. 21+ years of Ottoman luxury craftsmanship.",
    url: "https://wahidalla.com", // Assuming domain
    siteName: "وحد الله",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Wahed Bellah - Imperial Ottoman Luxury",
      },
    ],
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "وحد الله | Wahed Bellah",
    description: "Premium handcrafted prayer beads made with rare materials.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://wahidalla.com",
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


import ClientInteractivity from "@/components/wahed/ClientInteractivity";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} ${arefRuqaa.variable} ${cairo.variable} antialiased`}
        style={{ background: "#0A0A0A", color: "#F5F5F5" }}
      >
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFAB />
          <ClientInteractivity />
        </CartProvider>
      </body>
    </html>
  );
}


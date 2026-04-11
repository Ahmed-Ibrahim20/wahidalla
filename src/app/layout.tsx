import type { Metadata } from "next";
import { Playfair_Display, Inter, Aref_Ruqaa, Cairo } from "next/font/google";
import "./globals.css";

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
  title: "وحد الله | Wahed Bellah — Luxury Handcrafted Prayer Beads",
  description:
    "Premium handcrafted prayer beads (Sebha/Misbaha) made with rare Faturan, Baltic Amber, Yusr, and exotic woods. 21+ years of Ottoman luxury craftsmanship.",
  keywords: [
    "سبح",
    "مسبحة",
    "فاتوران",
    "كهرمان",
    "يُسر",
    "sebha",
    "misbaha",
    "prayer beads",
    "turkish craftsmanship",
    "wahed bellah",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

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
        {children}
      </body>
    </html>
  );
}

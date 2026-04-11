import type { Metadata } from "next";
import { Amiri, Cairo } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  variable: "--font-amiri",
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
  title: "وحد الله | إرث من العراقة والصناعة اليدوية الفاخرة",
  description:
    "سبح فاتوران وكهرمان ويُسر مصنوعة يدويًا بأعلى معايير الحرفية التركية العثمانية. أكثر من 21 عامًا من الخبرة في صناعة المسبحات الفاخرة.",
  keywords: [
    "سبح",
    "فاتیوران",
    "كهرمان",
    "يُسر",
    "مسبحة",
    "سبحة يدوية",
    "Wahed Bellah",
    "صناعة يدوية",
    "حرفية تركية",
  ],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "وحد الله | إرث من العراقة والصناعة اليدوية الفاخرة",
    description: "سبح فاتوران وكهرمان ويُسر مصنوعة يدويًا بأعلى معايير الحرفية التركية العثمانية.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={`${amiri.variable} ${cairo.variable} antialiased`}
        style={{ background: "#0A0A0A", color: "#F5F0E8" }}
      >
        {children}
      </body>
    </html>
  );
}

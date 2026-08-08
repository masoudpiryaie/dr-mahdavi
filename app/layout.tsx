import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Arabic, Vazirmatn } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drmahdavi-ent.com";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const vazirmatn = Vazirmatn({ subsets: ["arabic"], variable: "--font-vazirmatn" });
const notoArabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-noto-arabic" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dr. Mahdavi Medical Practice Website", template: "%s | Dr. Mahdavi" },
  description: "ENT and facial aesthetic care with a calm, evidence-aware and patient-first approach.",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dr. Mahdavi Medical Practice",
    title: "Dr. Mahdavi — ENT & Facial Aesthetic Surgeon",
    description: "Specialist ENT care and facial aesthetic consultation.",
  },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F8B8D",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${vazirmatn.variable} ${notoArabic.variable} antialiased`}>{children}</body>
    </html>
  );
}

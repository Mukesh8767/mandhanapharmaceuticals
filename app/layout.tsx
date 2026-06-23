import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  // CSS variable so Tailwind's font-sans can reference it
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mandhana Pharmaceuticals | Trusted Medicine Exporter & Distributor",
    template: "%s | Mandhana Pharmaceuticals",
  },
  description:
    "Mandhana Pharmaceuticals is a leading ISO 9001:2015 & WHO-GMP certified global pharmaceutical distributor, supplying high-quality generic and branded formulations.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
  alternates: { canonical: "/" },
  keywords: [
    "pharmaceutical distributor",
    "medicine exporter",
    "generic medicines",
    "WHO-GMP certified",
    "Mandhana Pharmaceuticals",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body
        className={`${inter.className} min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased`}
      >
        <Suspense fallback={<div className="h-16 bg-white border-b border-slate-100" />}>
          <Navbar />
        </Suspense>
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

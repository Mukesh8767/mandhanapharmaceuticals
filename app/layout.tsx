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
    default: "Mandhana Pharmaceuticals | Nagpur | Pharma Distributor Since 1989",
    template: "%s | Mandhana Pharmaceuticals",
  },
  description:
    "Mandhana Pharmaceuticals, Nagpur – established 1989. WHO-GMP compliant distributor & contract manufacturer of tablets, capsules, ointments, eye/ear drops. Antibiotics, Antifungals, NSAIDs, Cardiovascular & more.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL && !process.env.NEXT_PUBLIC_BASE_URL.includes("localhost")
      ? process.env.NEXT_PUBLIC_BASE_URL
      : "https://www.mandhanapharma.in"
  ),
  alternates: { canonical: "/" },
  keywords: [
    "Mandhana Pharmaceuticals Nagpur",
    "pharmaceutical distributor Nagpur",
    "contract manufacturing pharma",
    "WHO-GMP certified Maharashtra",
    "antibiotics antifungals NSAIDs supplier",
    "tablets capsules ointments manufacturer",
  ],
  verification: {
    google: "google48567361785e98f7",
  },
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

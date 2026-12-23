import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap"
});

const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Krishore Kumar Vasudevan — Data & AI Engineer",
  description: "A senior data engineer building dependable cloud data platforms, applied AI systems, and knowledge-graph solutions for complex business challenges.",
  applicationName: "Krishore Kumar Vasudevan — Portfolio",
  keywords: ["Data Engineering", "Azure Databricks", "Apache Spark", "Applied AI", "AI Agents", "Knowledge Graphs"],
  openGraph: {
    title: "Krishore Kumar Vasudevan — Data & AI Engineer",
    description: "Enterprise data platforms, applied AI, and knowledge graphs—engineered for dependable outcomes.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#101112",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishore Kumar Vasudevan — Data & AI Engineer",
  description: "Senior Data Engineer and AI Engineer building intelligent data platforms, AI agents, and knowledge graph solutions.",
  applicationName: "Krishore Kumar Vasudevan — Portfolio",
  openGraph: {
    title: "Krishore Kumar Vasudevan — Data & AI Engineer",
    description: "Data platforms, AI agents, and knowledge graphs.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#050607",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}

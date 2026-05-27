import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.company.name} | ${siteConfig.company.tagline}`,
  description:
    "Premium frontend website for solar installation, battery storage, commercial solar, and clean energy lead generation.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: `${siteConfig.company.name} | ${siteConfig.company.tagline}`,
    description:
      "Professional solar panel installation, battery backup systems, and renewable energy solutions.",
    images: ["/assets/sunvolt-hero.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

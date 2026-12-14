import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const display = localFont({
  src: "../fonts/source-serif-4-latin.woff2",
  weight: "500 600",
  style: "normal",
  variable: "--font-display-face",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const sans = localFont({
  src: "../fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-sans-face",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url),
  title: {
    default: `Smart Homes in Abuja & Port Harcourt | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.name,
    url: site.url,
    title: `Smart Homes in Abuja & Port Harcourt | ${site.name}`,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — Real Estate & Luxury Homes in Abuja`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Smart Homes in Abuja & Port Harcourt | ${site.name}`,
    description: site.description,
    images: [site.ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/media/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <JsonLd data={siteGraph()} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}

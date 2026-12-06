import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./brand.css";
import "./globals.css";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

const siteUrl = resolveSiteUrl();

// Geist (headings 600, body 400) and Geist Mono (labels 500), self-hosted via next/font/local.

const title = "HL Stack — Your one-stop digital agency";
const description =
  "HL Stack is a one-stop digital agency: web development, progressive web apps, automation, AI, cloud and cybersecurity from one trusted partner.";
const ogImage = `${siteUrl}/brand/hl-og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "HL Stack",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/hl-favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/brand/hl-apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/brand/hl-site.webmanifest",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "HL Stack",
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630, alt: "HL Stack — Build · Automate · Secure · Scale" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

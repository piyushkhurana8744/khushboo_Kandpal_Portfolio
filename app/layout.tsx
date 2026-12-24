import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { copy, person } from "@/data/portfolio";
import "./globals.css";

const display = localFont({ src: "../public/fonts/anton.woff2", variable: "--display", weight: "400", display: "swap" });
const text = localFont({ src: "../public/fonts/figtree.woff2", variable: "--text", weight: "300 900", display: "swap" });
const hand = localFont({ src: "../public/fonts/grace.woff2", variable: "--hand", weight: "400", display: "swap" });

const host = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const title = `${person.name}, ${person.role.toLowerCase()} in ${person.city}`;
const description = copy.metaDescription;

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: person.name, type: "profile", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#fbc4d2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}

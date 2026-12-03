import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import "./public-design.css";

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
});

const newsreader = localFont({
  src: "../node_modules/@fontsource/newsreader/files/newsreader-latin-500-normal.woff2",
  weight: "500",
  variable: "--newsreader",
  adjustFontFallback: "Times New Roman",
});

const newsreaderItalic = localFont({
  src: "../node_modules/@fontsource/newsreader/files/newsreader-latin-500-italic.woff2",
  weight: "500",
  style: "italic",
  preload: false,
  variable: "--newsreader-italic",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: { default: "My Room Holiday Homes | Furnished monthly stays in Dubai", template: "%s | My Room Holiday Homes" },
  description: "Explore furnished monthly homes, compare rental costs and plan your stay in Dubai.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${manrope.variable} ${newsreader.variable} ${newsreaderItalic.variable}`}><body>{children}</body></html>;
}

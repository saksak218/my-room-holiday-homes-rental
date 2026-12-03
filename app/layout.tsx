import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/index.css";
import "@fontsource/dm-serif-display/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "My Room Holiday Homes | Furnished monthly stays in Dubai", template: "%s | My Room Holiday Homes" },
  description: "Explore furnished monthly homes, compare rental costs and plan your stay in Dubai.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

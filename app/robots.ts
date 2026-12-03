import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  // Public demo routes must be crawlable for search engines to see their noindex headers.
  return {
    rules: { userAgent: "*", disallow: ["/admin", "/api/"] },
    sitemap: new URL("sitemap.xml", publicSiteUrl).href,
  };
}

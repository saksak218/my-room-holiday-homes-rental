import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return process.env.VERCEL_ENV === "production" ? [{ url: publicSiteUrl }] : [];
}

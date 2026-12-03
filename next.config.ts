import type { NextConfig } from "next";
import { publicSiteUrl } from "./lib/site";

const config: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["pg", "sharp"],
  async redirects() {
    return [{ source: "/review", destination: "/", permanent: false }];
  },
  async headers() {
    const noIndex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    const publicHost = new URL(publicSiteUrl).hostname.replaceAll(".", "\\.");
    const indexingHeaders = process.env.VERCEL_ENV === "production"
      ? [
          { source: "/:path+", headers: noIndex },
          { source: "/", missing: [{ type: "host" as const, value: publicHost }], headers: noIndex },
        ]
      : [{ source: "/:path*", headers: noIndex }];

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      },
      ...indexingHeaders,
    ];
  }
};

export default config;

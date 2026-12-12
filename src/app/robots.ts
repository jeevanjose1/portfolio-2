import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";

export default function robots(): MetadataRoute.Robots {
  return siteConfig.domain
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: new URL("/sitemap.xml", siteConfig.domain).href,
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}

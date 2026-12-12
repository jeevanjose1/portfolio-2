import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { projects } from "@/features/projects/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const { domain } = siteConfig;
  if (!domain) return [];

  return [
    "/",
    "/about",
    "/work",
    ...projects.map(({ slug }) => `/work/${slug}`),
  ].map((path) => ({ url: new URL(path, domain).href }));
}

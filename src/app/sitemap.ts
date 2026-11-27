import type { MetadataRoute } from "next";
import { SEO_ROUTES, SITE_URL } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return Object.values(SEO_ROUTES).map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.path === "/" ? 1 : route.path.startsWith("/products") ? 0.9 : 0.8,
  }));
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getVisibleProjects } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const pages = ["", "/produkter", "/laboratoriet", ...(siteConfig.services.enabled ? ["/tjenester"] : []), "/om", "/kontakt"].map((path) => ({
    url: `${base}${path}/`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const products = getVisibleProjects().map((p) => ({
    url: `${base}/produkter/${p.slug}/`,
    changeFrequency: "monthly" as const,
    priority: p.featured ? 0.9 : 0.8,
  }));
  return [...pages, ...products];
}

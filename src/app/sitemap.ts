import type { MetadataRoute } from "next";
import { buildSitemapEntries } from "@/core/seo";
import { getSeoContentIndex } from "@/registry/seo";

/** `/sitemap.xml`: every public page in both locales with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries(getSeoContentIndex()).map((entry) => ({
    url: entry.url,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: { languages: { ...entry.languages } }
  }));
}

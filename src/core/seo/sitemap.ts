import { listSeoPageSegments } from "./pages";
import {
  SEO_LOCALES,
  type SeoContentIndex,
  type SeoSitemapEntry,
  type SitemapChangeFrequency
} from "./types";
import { buildCanonicalUrl, buildHreflangAlternates, segmentsToPath } from "./urls";

interface SitemapWeight {
  readonly priority: number;
  readonly changeFrequency: SitemapChangeFrequency;
}

/** Shallower pages are hubs that change more often as assets get added. */
function weightFor(segments: readonly string[]): SitemapWeight {
  if (segments.length === 0) {
    return { priority: 1, changeFrequency: "weekly" };
  }
  if (segments.length === 1) {
    return { priority: 0.8, changeFrequency: "weekly" };
  }
  if (segments[0] === "components") {
    return { priority: segments.length === 2 ? 0.6 : 0.5, changeFrequency: "monthly" };
  }
  return { priority: 0.7, changeFrequency: "monthly" };
}

/**
 * One sitemap entry per page per locale, each carrying the full hreflang set.
 * No `lastmod` is emitted: assets carry no reliable modification date and a
 * fake one makes search engines distrust the whole file.
 */
export function buildSitemapEntries(index: SeoContentIndex): readonly SeoSitemapEntry[] {
  const seen = new Set<string>();
  const entries: SeoSitemapEntry[] = [];

  for (const segments of listSeoPageSegments(index)) {
    const path = segmentsToPath(segments);
    if (seen.has(path)) {
      continue;
    }
    seen.add(path);

    const languages = buildHreflangAlternates(path);
    const weight = weightFor(segments);
    for (const locale of SEO_LOCALES) {
      entries.push({ url: buildCanonicalUrl(locale, path), languages, ...weight });
    }
  }

  return entries;
}

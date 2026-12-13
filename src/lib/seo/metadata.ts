import type { Metadata } from "next";
import {
  buildCanonicalUrl,
  buildHreflangAlternates,
  OG_LOCALE_BY_LOCALE,
  SEO_LOCALES,
  toAbsoluteUrl,
  type SeoLocale,
  type SeoPageDescriptor
} from "@/core/seo";
import { SITE_NAME, SITE_ORIGIN } from "@/core/site";
import type { AppLocale } from "@/i18n/routing";

/** Compile-time guard: the SEO engine must know every routed locale. */
const ROUTED_LOCALES_ARE_SEO_LOCALES: readonly SeoLocale[] = [] as readonly AppLocale[];
void ROUTED_LOCALES_ARE_SEO_LOCALES;

/** Pages that must stay out of search results (preview canvases, utility views). */
export const NOINDEX_METADATA: Metadata = {
  robots: { index: false, follow: true }
};

function siteVerification(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  if (!google && !bing) {
    return undefined;
  }
  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {})
  };
}

/**
 * Site-wide defaults set once in `[locale]/layout.tsx`. Canonical and hreflang
 * are intentionally absent here: every page sets its own, and an inherited
 * canonical would point all pages at the home page.
 */
export function buildRootMetadata(home: SeoPageDescriptor): Metadata {
  return {
    metadataBase: new URL(SITE_ORIGIN),
    applicationName: SITE_NAME,
    title: { default: home.title, template: `%s | ${SITE_NAME}` },
    description: home.description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE_BY_LOCALE[home.locale],
      images: [home.image]
    },
    twitter: { card: "summary_large_image", images: [home.image.url] },
    formatDetection: { telephone: false, email: false, address: false },
    verification: siteVerification()
  };
}

/** Full per-page metadata: title, description, canonical, hreflang, social cards, robots. */
export function buildPageMetadata(page: SeoPageDescriptor | undefined): Metadata {
  if (!page) {
    return NOINDEX_METADATA;
  }

  const canonical = buildCanonicalUrl(page.locale, page.path);
  const title = page.absoluteTitle ? { absolute: page.title } : page.title;

  return {
    ...(page.noindex ? NOINDEX_METADATA : {}),
    title,
    description: page.description,
    ...(page.keywords && page.keywords.length > 0 ? { keywords: [...page.keywords] } : {}),
    alternates: {
      canonical,
      languages: { ...buildHreflangAlternates(page.path) },
      ...(page.markdownPath ? { types: { "text/markdown": toAbsoluteUrl(page.markdownPath) } } : {})
    },
    openGraph: {
      type: page.kind === "detail" ? "article" : "website",
      url: canonical,
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      locale: OG_LOCALE_BY_LOCALE[page.locale],
      alternateLocale: SEO_LOCALES.filter((locale) => locale !== page.locale).map(
        (locale) => OG_LOCALE_BY_LOCALE[locale]
      ),
      images: [page.image]
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [page.image.url]
    }
  };
}

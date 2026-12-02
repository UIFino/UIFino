import { SITE_NAME, SITE_ORIGIN } from "@/core/site";
import type { SeoPageDescriptor } from "./types";
import { buildCanonicalUrl, HREFLANG_BY_LOCALE } from "./urls";

export type JsonLdNode = Readonly<Record<string, unknown>>;

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
/** Raster brand mark rendered by `src/app/apple-icon.tsx`. */
const LOGO_URL = `${SITE_ORIGIN}/apple-icon`;

function organizationNode(): JsonLdNode {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    logo: { "@type": "ImageObject", url: LOGO_URL, width: 180, height: 180 }
  };
}

function websiteNode(page: SeoPageDescriptor): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_ORIGIN,
    name: SITE_NAME,
    description: page.description,
    inLanguage: Object.values(HREFLANG_BY_LOCALE),
    publisher: { "@id": ORGANIZATION_ID }
  };
}

function breadcrumbNode(page: SeoPageDescriptor, url: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: page.breadcrumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: buildCanonicalUrl(page.locale, crumb.path)
    }))
  };
}

function collectionNode(page: SeoPageDescriptor, url: string): JsonLdNode {
  return {
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: HREFLANG_BY_LOCALE[page.locale],
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...(page.listItems.length > 0
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: page.listItems.length,
            itemListElement: page.listItems.map((item, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: item.name,
              url: buildCanonicalUrl(page.locale, item.path)
            }))
          }
        }
      : {})
  };
}

function detailNode(page: SeoPageDescriptor, url: string): JsonLdNode {
  const name = page.breadcrumbs.at(-1)?.name ?? page.title;
  const base: Record<string, unknown> = {
    "@type": page.schemaType,
    "@id": `${url}#main`,
    url,
    name,
    description: page.description,
    image: page.image.url,
    inLanguage: HREFLANG_BY_LOCALE[page.locale],
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID }
  };
  if (page.keywords && page.keywords.length > 0) {
    base.keywords = page.keywords.join(", ");
  }
  if (page.schemaType === "TechArticle") {
    base.headline = page.title;
    base.author = { "@id": ORGANIZATION_ID };
  }
  if (page.schemaType === "WebApplication") {
    base.applicationCategory = "DesignApplication";
    base.operatingSystem = "Web";
    base.offers = { "@type": "Offer", price: "0", priceCurrency: "USD" };
  }
  if (page.markdownPath) {
    base.encoding = {
      "@type": "MediaObject",
      encodingFormat: "text/markdown",
      contentUrl: `${SITE_ORIGIN}${page.markdownPath}`
    };
  }
  return base;
}

/** schema.org graph for one page: site identity on home, breadcrumbs + main entity elsewhere. */
export function buildPageJsonLd(page: SeoPageDescriptor | undefined): readonly JsonLdNode[] {
  if (!page) {
    return [];
  }
  if (page.kind === "home") {
    return [organizationNode(), websiteNode(page)];
  }

  const url = buildCanonicalUrl(page.locale, page.path);
  const main =
    page.schemaType === "CollectionPage" ? collectionNode(page, url) : detailNode(page, url);
  return [breadcrumbNode(page, url), main];
}

/**
 * Serializes a JSON-LD graph for an inline `<script type="application/ld+json">`.
 * `<` is escaped so registry text can never close the script tag early.
 */
export function serializeJsonLd(nodes: readonly JsonLdNode[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(
    /</g,
    "\\u003c"
  );
}

import { buildPageJsonLd, serializeJsonLd, type SeoPageDescriptor } from "@/core/seo";

/**
 * Inline schema.org graph for one page. Rendered on the server so crawlers that
 * skip JavaScript (most AI crawlers) still read it.
 */
export function PageJsonLd({ page }: { readonly page: SeoPageDescriptor | undefined }) {
  const nodes = buildPageJsonLd(page);
  if (nodes.length === 0) {
    return null;
  }
  return (
    <script
      type="application/ld+json"
      // serializeJsonLd escapes "<", so registry text cannot break out of the script tag.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(nodes) }}
    />
  );
}

import { buildCanonicalUrl } from "@/core/seo";
import { notFoundTextResponse, textFileResponse } from "@/lib/seo/responses";
import { findSeoMarkdownDocument, isMarkdownChannel } from "@/registry/seo";

const MARKDOWN_SUFFIX = ".md";

/**
 * Raw DESIGN.md twin of a catalog brand or UI style, e.g. `/md/catalog/stripe.md`.
 * The `Link: rel="canonical"` header points search engines at the HTML page so
 * the Markdown copy never competes with it in results.
 */
export async function GET(
  _request: Request,
  context: { readonly params: Promise<{ channel: string; file: string }> }
) {
  const { channel, file } = await context.params;
  if (!isMarkdownChannel(channel) || !file.endsWith(MARKDOWN_SUFFIX)) {
    return notFoundTextResponse("Unknown Markdown document.");
  }

  const doc = findSeoMarkdownDocument(channel, file.slice(0, -MARKDOWN_SUFFIX.length));
  if (!doc) {
    return notFoundTextResponse("Unknown Markdown document.");
  }

  return textFileResponse(doc.markdown, "text/markdown", {
    Link: `<${buildCanonicalUrl("en", doc.pagePath)}>; rel="canonical"`
  });
}

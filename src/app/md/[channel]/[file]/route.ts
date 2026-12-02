import { buildCanonicalUrl } from "@/core/seo";
import { notFoundTextResponse, textFileResponse } from "@/lib/seo/responses";
import {
  findAiMarkdownDocument,
  isAiMarkdownChannel,
  listAiMarkdownTargets
} from "@/registry/ai/markdown";
import {
  findSeoMarkdownDocument,
  getAllSeoMarkdownDocuments,
  isMarkdownChannel
} from "@/registry/seo";

const MARKDOWN_SUFFIX = ".md";

export const dynamic = "force-static";

/** Every twin is known at build time, so each one is generated once and served from the cache. */
export function generateStaticParams() {
  const specs = getAllSeoMarkdownDocuments().map((doc) => {
    const [, , channel = "", file = ""] = doc.markdownPath.split("/");
    return { channel, file };
  });
  const aiTwins = listAiMarkdownTargets().map((target) => ({
    channel: target.channel,
    file: `${target.id}${MARKDOWN_SUFFIX}`
  }));
  return [...specs, ...aiTwins];
}

/**
 * Raw Markdown twin of a page: `/md/catalog/stripe.md` is the brand's
 * DESIGN.md, `/md/components/<id>.md` a component brief with its source,
 * `/md/guides/setup.md` instructions an agent can follow. The
 * `Link: rel="canonical"` header points search engines at the HTML page so the
 * Markdown copy never competes with it in results.
 */
export async function GET(
  _request: Request,
  context: { readonly params: Promise<{ channel: string; file: string }> }
) {
  const { channel, file } = await context.params;
  if (!file.endsWith(MARKDOWN_SUFFIX)) {
    return notFoundTextResponse("Unknown Markdown document.");
  }
  const id = file.slice(0, -MARKDOWN_SUFFIX.length);

  const doc = isAiMarkdownChannel(channel)
    ? await findAiMarkdownDocument(channel, id)
    : isMarkdownChannel(channel)
      ? findSeoMarkdownDocument(channel, id)
      : undefined;
  if (!doc) {
    return notFoundTextResponse("Unknown Markdown document.");
  }

  return textFileResponse(doc.markdown, "text/markdown", {
    Link: `<${buildCanonicalUrl("en", doc.pagePath)}>; rel="canonical"`
  });
}

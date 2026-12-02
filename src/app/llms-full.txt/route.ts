import { buildLlmsFullTxt } from "@/core/seo";
import { textFileResponse } from "@/lib/seo/responses";
import { getAllSeoMarkdownDocuments, getSeoContentIndex } from "@/registry/seo";

export const dynamic = "force-static";

/** `/llms-full.txt`: every brand and style DESIGN.md concatenated for one-shot ingestion. */
export function GET() {
  return textFileResponse(
    buildLlmsFullTxt(getSeoContentIndex(), getAllSeoMarkdownDocuments()),
    "text/plain"
  );
}

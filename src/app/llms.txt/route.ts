import { buildLlmsTxt } from "@/core/seo";
import { textFileResponse } from "@/lib/seo/responses";
import { getSeoContentIndex } from "@/registry/seo";

export const dynamic = "force-static";

/** `/llms.txt`: AI-readable index of every page (https://llmstxt.org). */
export function GET() {
  return textFileResponse(buildLlmsTxt(getSeoContentIndex()), "text/plain");
}
